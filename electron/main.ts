
import { app, BrowserWindow, ipcMain, dialog, shell } from "electron";
import { writeFile, access } from "node:fs/promises";
import { execFile } from "node:child_process";
import * as XLSX from "xlsx";
import { readFile } from "node:fs/promises";
import {
  randomUUID,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { dirname, join, resolve } from "node:path";
import { mkdirSync } from "node:fs";
import { registerExaminationHandlers } from "./database/examination.handlers";
import { registerPrescriptionHandlers } from "./database/prescription.handlers";
import { registerOrderHandlers } from "./database/order.handlers";
import { registerFrameHandlers } from "./database/frame.handlers";
import { registerBillingHandlers } from "./database/billing.handlers";
import { registerShopProfileHandlers } from "./database/shop-profile.handlers";
import { registerInvoiceSettingsHandlers } from "./database/invoice-settings.handlers";
import { registerHistoryHandlers } from "./database/history.handlers";
import { registerDashboardHandlers } from "./database/dashboard.handlers";
import { registerAppointmentHandlers } from "./database/appointment.handlers";
import { registerLaboratoryHandlers } from "./database/laboratory.handlers";
import { registerLensPurchaseHandlers } from "./database/lens-purchase.handlers";
import { registerGeneralSettingsHandlers } from "./database/general-settings.handlers";
import { registerDataManagementHandlers } from "./database/data-management.handlers.js";
import { registerOrderNumberSettingsHandlers } from "./database/order-number-settings.handlers";

// Set the application name before resolving the permanent userData path.
app.setName("OptiMate");

// Separate Development and Production databases.
const databasePath = app.isPackaged
  ? join(app.getPath("userData"), "production.db")
  : resolve(process.cwd(), "dev.db");

// Ensure the database directory exists.
mkdirSync(dirname(databasePath), { recursive: true });

const normalizedDatabasePath = databasePath.replace(/\\/g, "/");
const execFileAsync = promisify(execFile);

let prisma!: PrismaClient;

// AUTHENTICATION
const scryptAsync = promisify(scrypt);

const authenticatedWindows = new Set<number>();

let mainWindow: BrowserWindow | null = null;

const originalIpcHandle = ipcMain.handle.bind(ipcMain);

function isMainWindow(event: Electron.IpcMainInvokeEvent) {
  return (
    mainWindow !== null &&
    !mainWindow.isDestroyed() &&
    event.sender === mainWindow.webContents
  );
}

function requireAuthenticated(event: Electron.IpcMainInvokeEvent) {
  if (!isMainWindow(event)) {
    throw new Error("Unauthorized application window.");
  }

  if (!authenticatedWindows.has(event.sender.id)) {
    throw new Error("Please log in to use OptiMate.");
  }
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");

  const derivedKey = (await scryptAsync(
    password,
    salt,
    64
  )) as Buffer;

  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split("$");

  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const salt = parts[1];
  const storedKey = Buffer.from(parts[2], "hex");

  if (!salt || storedKey.length !== 64) {
    return false;
  }

  const derivedKey = (await scryptAsync(
    password,
    salt,
    64
  )) as Buffer;

  return timingSafeEqual(derivedKey, storedKey);
}

function validatePassword(password: unknown) {
  if (typeof password !== "string" || password.length < 8) {
    throw new Error("Password must contain at least 8 characters.");
  }
}

// Generate a secure, one-time-display administrator recovery code.
function generateRecoveryCode(): string {
  const randomCode = randomBytes(16).toString("hex").toUpperCase();

  return randomCode.match(/.{1,4}/g)!.join("-");
}

// Normalize the recovery code entered by the administrator.
function normalizeRecoveryCode(code: unknown): string {
  if (typeof code !== "string") {
    throw new Error("Please enter your recovery code.");
  }

  const normalized = code.replace(/[\s-]/g, "").toUpperCase();

  if (!/^[A-F0-9]{32}$/.test(normalized)) {
    throw new Error("Invalid recovery code.");
  }

  return normalized;
}

function initializePrisma() {
  const adapter = new PrismaBetterSqlite3({
    url: `file:${normalizedDatabasePath}`,
  });

  prisma = new PrismaClient({ adapter });
}

initializePrisma();

// AUTHENTICATION IPC HANDLERS

// Check whether initial administrator setup is required.
originalIpcHandle("auth:getStatus", async (event) => {
  if (!isMainWindow(event)) {
    throw new Error("Unauthorized application window.");
  }

  const administratorCount = await prisma.administrator.count();

  return {
    setupRequired: administratorCount === 0,
    authenticated: authenticatedWindows.has(event.sender.id),
  };
});

// Get administrator security overview.
// Only an authenticated administrator can access this information.
originalIpcHandle("auth:getSecurityOverview", async (event) => {
  requireAuthenticated(event);

  const administrator = await prisma.administrator.findFirst();

  if (!administrator) {
    throw new Error("Administrator account not found.");
  }

  return {
    username: administrator.username,
    authenticationEnabled: true,
    sessionAuthenticated: authenticatedWindows.has(event.sender.id),
    recoveryCodeConfigured: Boolean(administrator.recoveryCodeHash),
    passwordChangedAt: administrator.passwordChangedAt,
  };
});

// First-time administrator setup.
originalIpcHandle(
  "auth:setup",
  async (
    event,
    data: { username: string; password: string }
  ) => {
    if (!isMainWindow(event)) {
      throw new Error("Unauthorized application window.");
    }

    const administratorCount = await prisma.administrator.count();

    if (administratorCount > 0) {
      throw new Error("Administrator account already exists.");
    }

    const username =
      typeof data?.username === "string"
        ? data.username.trim().toLowerCase()
        : "";

    const password = data?.password;

    if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
      throw new Error(
        "Username must be 3–30 characters and contain only letters, numbers, dots, underscores or hyphens."
      );
    }

    validatePassword(password);

    const passwordHash = await hashPassword(password);

    await prisma.administrator.create({
      data: {
        username,
        passwordHash,
      },
    });

    authenticatedWindows.add(event.sender.id);

    return { success: true };
  }
);

// Administrator login.
originalIpcHandle(
  "auth:login",
  async (
    event,
    data: { username: string; password: string }
  ) => {
    if (!isMainWindow(event)) {
      throw new Error("Unauthorized application window.");
    }

    const username =
      typeof data?.username === "string"
        ? data.username.trim().toLowerCase()
        : "";

    const password = data?.password;

    if (!username || typeof password !== "string") {
      throw new Error("Enter your username and password.");
    }

    const administrator = await prisma.administrator.findUnique({
      where: { username },
    });

    if (
      !administrator ||
      !(await verifyPassword(password, administrator.passwordHash))
    ) {
      throw new Error("Incorrect username or password.");
    }

    authenticatedWindows.add(event.sender.id);

    return { success: true };
  }
);

// Logout.
originalIpcHandle("auth:logout", async (event) => {
  if (!isMainWindow(event)) {
    throw new Error("Unauthorized application window.");
  }

  authenticatedWindows.delete(event.sender.id);

  return { success: true };
});



// Change administrator password.
originalIpcHandle(
  "auth:changePassword",
  async (
    event,
    data: {
      currentPassword: string;
      newPassword: string;
    }
  ) => {
    requireAuthenticated(event);

    const administrator = await prisma.administrator.findFirst();

    if (!administrator) {
      throw new Error("Administrator account not found.");
    }

    if (
      !(await verifyPassword(
        data.currentPassword,
        administrator.passwordHash
      ))
    ) {
      throw new Error("Current password is incorrect.");
    }

    validatePassword(data.newPassword);

    const passwordHash = await hashPassword(data.newPassword);

    await prisma.administrator.update({
      where: { id: administrator.id },
      data: {
  passwordHash,
  passwordChangedAt: new Date(),
},
    });

    return { success: true };
  }
);

// Generate or replace the administrator recovery code.
// This operation requires the administrator to be logged in.
originalIpcHandle("auth:generateRecoveryCode", async (event) => {
  requireAuthenticated(event);

  const administrator = await prisma.administrator.findFirst();

  if (!administrator) {
    throw new Error("Administrator account not found.");
  }

  const recoveryCode = generateRecoveryCode();
  const recoveryCodeHash = await hashPassword(
    normalizeRecoveryCode(recoveryCode)
  );

  await prisma.administrator.update({
    where: { id: administrator.id },
    data: { recoveryCodeHash },
  });

  return {
    success: true,
    recoveryCode,
  };
});

// Recover a forgotten administrator username.
originalIpcHandle(
  "auth:forgotUsername",
  async (
    event,
    data: { recoveryCode: string }
  ) => {
    if (!isMainWindow(event)) {
      throw new Error("Unauthorized application window.");
    }

    const administrator = await prisma.administrator.findFirst();

    if (!administrator || !administrator.recoveryCodeHash) {
      throw new Error("Recovery code has not been configured.");
    }

    const recoveryCode = normalizeRecoveryCode(data?.recoveryCode);

    const validCode = await verifyPassword(
      recoveryCode,
      administrator.recoveryCodeHash
    );

    if (!validCode) {
      throw new Error("Incorrect recovery code.");
    }

    return {
      success: true,
      username: administrator.username,
    };
  }
);

// Reset a forgotten administrator password.
originalIpcHandle(
  "auth:resetPassword",
  async (
    event,
    data: {
      recoveryCode: string;
      newPassword: string;
    }
  ) => {
    if (!isMainWindow(event)) {
      throw new Error("Unauthorized application window.");
    }

    const administrator = await prisma.administrator.findFirst();

    if (!administrator || !administrator.recoveryCodeHash) {
      throw new Error("Recovery code has not been configured.");
    }

    const recoveryCode = normalizeRecoveryCode(data?.recoveryCode);

    const validCode = await verifyPassword(
      recoveryCode,
      administrator.recoveryCodeHash
    );

    if (!validCode) {
      throw new Error("Incorrect recovery code.");
    }

    validatePassword(data?.newPassword);

    const passwordHash = await hashPassword(data.newPassword);

    // Generate a replacement code so the old code cannot be reused.
    const newRecoveryCode = generateRecoveryCode();

    const newRecoveryCodeHash = await hashPassword(
      normalizeRecoveryCode(newRecoveryCode)
    );

    await prisma.administrator.update({
      where: { id: administrator.id },
      data: {
  passwordHash,
  recoveryCodeHash: newRecoveryCodeHash,
  passwordChangedAt: new Date(),
},
    });

    // Make sure the user must log in again.
    authenticatedWindows.delete(event.sender.id);

    return {
      success: true,
      recoveryCode: newRecoveryCode,
    };
  }
);

// Protect all application IPC handlers registered after this point.
// Authentication handlers above remain accessible without login.

ipcMain.handle = ((
  channel: string,
  listener: (
    event: Electron.IpcMainInvokeEvent,
    ...args: any[]
  ) => any
) => {
  return originalIpcHandle(
    channel,
    async (event, ...args) => {
      requireAuthenticated(event);

      return listener(event, ...args);
    }
  );
}) as typeof ipcMain.handle;

function createWindow() {
  const window = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 650,
    webPreferences: {
      preload: join(import.meta.dirname, "preload.mjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  mainWindow = window;

  // Capture the ID before the window is destroyed.
  const windowId = window.webContents.id;

  window.on("closed", () => {
    // Use the saved ID instead of accessing destroyed webContents.
    authenticatedWindows.delete(windowId);

    if (mainWindow === window) {
      mainWindow = null;
    }
  });

  if (app.isPackaged) {
    window.loadFile(join(app.getAppPath(), "dist", "index.html"));
  } else {
    const devServerUrl = process.env.VITE_DEV_SERVER_URL;

    if (devServerUrl) {
      window.loadURL(devServerUrl);
    } else {
      window.loadFile(join(app.getAppPath(), "dist", "index.html"));
    }
  }
}

// Get all customers
ipcMain.handle("customers:getAll", async () => {
  try {
    console.log("Starting Prisma findMany...");

    const result = await prisma.customer.findMany({
  orderBy: { createdAt: "desc" },
  include: {
    registerReferences: {
      orderBy: {
        orderDate: "desc",
      },
    },
  },
});

    console.log("Prisma query successful:", result);

    return result;
  } catch (error) {
    console.error("FULL PRISMA ERROR:", error);
    console.error(
      "ERROR STACK:",
      error instanceof Error ? error.stack : error
    );

    throw error;
  }
});

// Add a customer
ipcMain.handle("customers:create", async (_event, data) => {
  return prisma.customer.create({
    data: {
      id: data.id,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      dob: data.dob || null,
      gender: data.gender || null,
      address: data.address || null,
      notes: data.notes || null,
    },
  });
});

// Update a customer
ipcMain.handle("customers:update", async (_event, data) => {
  return prisma.customer.update({
    where: { id: data.id },
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      dob: data.dob || null,
      gender: data.gender || null,
      address: data.address || null,
      notes: data.notes || null,
    },
  });
});

ipcMain.handle("customers:addRegisterReference", async (_event, data) => {
  try {
    const customerId = String(data?.customerId ?? "").trim();
    const financialYear = String(data?.financialYear ?? "").trim();
    const serialNo = Number(data?.serialNo);
    const orderDateValue = String(data?.orderDate ?? "").trim();

    if (!customerId) {
      throw new Error("Customer is required.");
    }

    if (!/^\d{4}-\d{2}$/.test(financialYear)) {
      throw new Error("Invalid financial year. Use a format like 2025-26.");
    }

    const startYear = Number(financialYear.slice(0, 4));
    const endYear = Number(financialYear.slice(5, 7));

    if (endYear !== (startYear + 1) % 100) {
      throw new Error("Invalid financial year.");
    }

    if (!Number.isInteger(serialNo) || serialNo <= 0) {
      throw new Error("Register serial number must be a positive integer.");
    }

    const orderDate = new Date(orderDateValue);

    if (Number.isNaN(orderDate.getTime())) {
      throw new Error("Please enter a valid order date.");
    }

    const orderYear = orderDate.getUTCFullYear();
    const orderMonth = orderDate.getUTCMonth();

    const belongsToFinancialYear =
      (orderYear === startYear && orderMonth >= 3) ||
      (orderYear === startYear + 1 && orderMonth <= 2);

    if (!belongsToFinancialYear) {
      throw new Error("The order date does not belong to the selected financial year.");
    }

    const reference = await prisma.customerRegisterReference.create({
      data: {
        id: randomUUID(),
        customerId,
        financialYear,
        serialNo,
        orderDate,
      },
    });

    return {
      success: true,
      reference,
    };
  } catch (error: any) {
    if (error?.code === "P2002") {
      throw new Error(
        "This serial number already exists in the selected financial year."
      );
    }

    if (error?.code === "P2003") {
      throw new Error("The selected customer could not be found.");
    }

    console.error("customers:addRegisterReference error:", error);

    throw new Error(error?.message || "Failed to save register reference.");
  }
});

ipcMain.handle(
  "historicalRegister:selectAndPreview",
  async (_event, financialYear: string) => {
    try {
      if (!/^\d{4}-\d{2}$/.test(financialYear)) {
        throw new Error("Please select a valid financial year.");
      }

      const startYear = Number(financialYear.slice(0, 4));
      const endYear = Number(financialYear.slice(5, 7));

      if (endYear !== (startYear + 1) % 100) {
        throw new Error("Invalid financial year.");
      }

      const result = await dialog.showOpenDialog({
        title: "Select Historical Register Excel File",
        properties: ["openFile"],
        filters: [
          {
            name: "Excel Workbook",
            extensions: ["xlsx", "xls"],
          },
        ],
      });

      if (result.canceled || result.filePaths.length === 0) {
        return {
          cancelled: true,
          rows: [],
        };
      }

      const fileBuffer = await readFile(result.filePaths[0]);

      const workbook = XLSX.read(fileBuffer, {
        type: "buffer",
        cellDates: true,
      });

      const sheet = workbook.Sheets["DAILY REGISTER"];

      if (!sheet) {
        throw new Error(
          'The selected workbook does not contain a "DAILY REGISTER" sheet.'
        );
      }

      const rawRows = XLSX.utils.sheet_to_json<
        Record<string, unknown>
      >(sheet, {
        defval: "",
        raw: false,
      });

      const importedRows = rawRows.map((row, index) => ({
        sourceRow: index + 2,
        serialNo:
          row["Register Serial No."] ??
          row["Serial No."] ??
          row["Serial Number"] ??
          "",
        customerName: String(
          row["Customer Name"] ?? row["Name"] ?? ""
        ).trim(),
        phone:
          row["Mobile Number"] ??
          row["Phone"] ??
          "",
        orderDate:
          row["Original Order Date"] ??
          row["Order Date"] ??
          row["Date"] ??
          "",
      }));

      // Load existing customers for matching.
      const existingCustomers = await prisma.customer.findMany({
        select: {
          id: true,
          name: true,
          phone: true,
        },
      });

      // Check whether register serial numbers already exist
      // in the selected financial year.
      const serialNumbers = [
        ...new Set(
          importedRows
            .map((row) => Number(String(row.serialNo).trim()))
            .filter(
              (serial) =>
                Number.isInteger(serial) && serial > 0
            )
        ),
      ];

      const existingReferences =
        serialNumbers.length > 0
          ? await prisma.customerRegisterReference.findMany({
              where: {
                financialYear,
                serialNo: {
                  in: serialNumbers,
                },
              },
              select: {
                serialNo: true,
                customerId: true,
              },
            })
          : [];

      const existingReferenceMap = new Map(
        existingReferences.map((reference) => [
          reference.serialNo,
          reference.customerId,
        ])
      );

      // Normalize names and phone numbers for comparison.
      const normalizeName = (value: unknown) =>
        String(value ?? "")
          .trim()
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, " ")
          .trim()
          .replace(/\s+/g, " ");

      const normalizePhone = (value: unknown) =>
        String(value ?? "").replace(/\D/g, "");

      const rows = importedRows.map((row) => {
        const serialNo = Number(
          String(row.serialNo).trim()
        );

        const importedName = normalizeName(row.customerName);
        const importedPhone = normalizePhone(row.phone);

        const nameMatches = importedName
          ? existingCustomers.filter(
              (customer) =>
                normalizeName(customer.name) === importedName
            )
          : [];

        const phoneMatches = importedPhone
          ? existingCustomers.filter(
              (customer) =>
                normalizePhone(customer.phone) === importedPhone
            )
          : [];

        const possibleCustomers = [
          ...new Map(
            [...nameMatches, ...phoneMatches].map(
              (customer) => [customer.id, customer]
            )
          ).values(),
        ];

        const exactMatches = possibleCustomers.filter(
          (customer) =>
            normalizeName(customer.name) === importedName &&
            importedPhone !== "" &&
            normalizePhone(customer.phone) === importedPhone
        );

        let matchStatus:
          | "EXISTING_MATCH"
          | "POSSIBLE_MATCH"
          | "NEW_CUSTOMER";

        let matchedCustomer:
          | {
              id: string;
              name: string;
              phone: string;
            }
          | null = null;

        if (exactMatches.length === 1) {
          matchStatus = "EXISTING_MATCH";
          matchedCustomer = exactMatches[0];
        } else if (possibleCustomers.length > 0) {
          matchStatus = "POSSIBLE_MATCH";
        } else {
          matchStatus = "NEW_CUSTOMER";
        }

        const duplicateCustomerId =
          Number.isInteger(serialNo)
            ? existingReferenceMap.get(serialNo) ?? null
            : null;

        return {
          ...row,
          phone: String(row.phone ?? ""),
          orderDate: String(row.orderDate ?? ""),
          matchStatus,
          matchedCustomer,
          possibleMatches: possibleCustomers.map(
            (customer) => ({
              id: customer.id,
              name: customer.name,
              phone: customer.phone,
            })
          ),
          duplicateReference: duplicateCustomerId !== null,
          duplicateCustomerId,
        };
      });

      return {
        cancelled: false,
        fileName: result.filePaths[0].split(/[\\/]/).pop(),
        financialYear,
        rows,
      };
    } catch (error) {
      console.error(
        "Historical register preview error:",
        error
      );

      throw new Error(
        error instanceof Error
          ? error.message
          : "Unable to read the Excel workbook."
      );
    }
  }
);


ipcMain.handle(
  "historicalRegister:import",
  async (
    _event,
    data: {
      financialYear: string;
      rows: {
        sourceRow: number;
        serialNo: string | number;
        customerName: string;
        phone: string | number;
        orderDate: string;
      }[];
    }
  ) => {
    const financialYear = String(data?.financialYear ?? "").trim();
    const rows = data?.rows;

    if (!/^\d{4}-\d{2}$/.test(financialYear)) {
      throw new Error("Invalid financial year.");
    }

    const startYear = Number(financialYear.slice(0, 4));
    const endYear = Number(financialYear.slice(5, 7));

    if (endYear !== (startYear + 1) % 100) {
      throw new Error("Invalid financial year.");
    }

    if (!Array.isArray(rows) || rows.length === 0) {
      throw new Error("There are no historical entries to import.");
    }

    if (rows.length > 2000) {
      throw new Error("A maximum of 2,000 entries can be imported at once.");
    }

    const normalizeName = (value: unknown) =>
      String(value ?? "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .replace(/\s+/g, " ");

    const normalizePhone = (value: unknown) =>
      String(value ?? "").replace(/\D/g, "");

    // The register workbook displays dates as M/D/YY.
    const parseRegisterDate = (value: unknown): Date => {
      const text = String(value ?? "").trim();

      const match = text.match(
        /^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/
      );

      if (!match) {
        throw new Error(`Invalid order date: ${text}`);
      }

      const month = Number(match[1]);
      const day = Number(match[2]);

      let year = Number(match[3]);

      if (match[3].length === 2) {
        year += year >= 50 ? 1900 : 2000;
      }

      const date = new Date(Date.UTC(year, month - 1, day));

      if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) {
        throw new Error(`Invalid calendar date: ${text}`);
      }

      const belongsToFinancialYear =
        (year === startYear && month >= 4) ||
        (year === startYear + 1 && month <= 3);

      if (!belongsToFinancialYear) {
        throw new Error(
          `Order date ${text} does not belong to ${financialYear}.`
        );
      }

      return date;
    };

    // Validate the complete workbook before writing anything.
    const preparedRows = rows.map((row, index) => {
      const serialNo = Number(String(row.serialNo ?? "").trim());
      const customerName = String(row.customerName ?? "").trim();
      const phone = normalizePhone(row.phone);

      if (!Number.isInteger(serialNo) || serialNo <= 0) {
        throw new Error(
          `Invalid serial number at Excel row ${row.sourceRow ?? index + 2}.`
        );
      }

      if (!customerName) {
        throw new Error(
          `Customer name is missing at Excel row ${row.sourceRow ?? index + 2}.`
        );
      }

      if (phone && phone.length !== 10) {
        throw new Error(
          `Invalid mobile number at Excel row ${row.sourceRow ?? index + 2}.`
        );
      }

      return {
        sourceRow: row.sourceRow,
        serialNo,
        customerName,
        phone,
        orderDate: parseRegisterDate(row.orderDate),
      };
    });

    const serialSet = new Set<number>();

    for (const row of preparedRows) {
      if (serialSet.has(row.serialNo)) {
        throw new Error(
          `Serial number ${row.serialNo} appears more than once in the workbook.`
        );
      }

      serialSet.add(row.serialNo);
    }

    try {
      return await prisma.$transaction(async (tx) => {
        const existingCustomers = await tx.customer.findMany({
          select: {
            id: true,
            name: true,
            phone: true,
          },
        });

        const existingReferences =
          await tx.customerRegisterReference.findMany({
            where: {
              financialYear,
              serialNo: {
                in: preparedRows.map((row) => row.serialNo),
              },
            },
            select: {
              serialNo: true,
            },
          });

        const existingSerials = new Set(
          existingReferences.map((reference) => reference.serialNo)
        );

        let createdCustomers = 0;
        let createdReferences = 0;
        let reusedCustomers = 0;
        let skippedReferences = 0;

        const customerCache = new Map<string, string>();

        for (const row of preparedRows) {
          // Never import a reference already present in this FY.
          if (existingSerials.has(row.serialNo)) {
            skippedReferences++;
            continue;
          }

          const importedName = normalizeName(row.customerName);
          const importedPhone = row.phone;

          const candidates = existingCustomers.filter((customer) => {
            const sameName =
              normalizeName(customer.name) === importedName;

            const samePhone =
              importedPhone !== "" &&
              normalizePhone(customer.phone) === importedPhone;

            return sameName || samePhone;
          });

          const exactMatches = candidates.filter(
            (customer) =>
              normalizeName(customer.name) === importedName &&
              importedPhone !== "" &&
              normalizePhone(customer.phone) === importedPhone
          );

          if (exactMatches.length > 1) {
            throw new Error(
              `Multiple exact customer matches found for ${row.customerName}. Manual review is required.`
            );
          }

          if (exactMatches.length === 0 && candidates.length > 0) {
            throw new Error(
              `A possible existing customer was found for ${row.customerName}. Manual review is required before importing.`
            );
          }

          // Reuse an imported customer only when a mobile number
// is available as a reliable matching identifier.
const cacheKey = importedPhone
  ? `${importedName}|${importedPhone}`
  : null;

let customerId = cacheKey
  ? customerCache.get(cacheKey)
  : undefined;

          if (!customerId && exactMatches.length === 1) {
            customerId = exactMatches[0].id;
            reusedCustomers++;
          }

          if (!customerId) {
            customerId = `OPT-${randomUUID()
              .replace(/-/g, "")
              .slice(0, 12)
              .toUpperCase()}`;

            await tx.customer.create({
              data: {
                id: customerId,
                name: row.customerName,
                phone: row.phone,
              },
            });

            createdCustomers++;
          }

          // Do not cache entries without a mobile number.
// This prevents uncertain customer profiles from being merged.
if (cacheKey) {
  customerCache.set(cacheKey, customerId);
}

          await tx.customerRegisterReference.create({
            data: {
              id: randomUUID(),
              customerId,
              financialYear,
              serialNo: row.serialNo,
              orderDate: row.orderDate,
            },
          });

          createdReferences++;
        }

        return {
          success: true,
          financialYear,
          totalEntries: preparedRows.length,
          createdCustomers,
          reusedCustomers,
          createdReferences,
          skippedReferences,
        };
      });
    } catch (error: any) {
      console.error("Historical register import error:", error);

      if (error?.code === "P2002") {
        throw new Error(
          "A register reference already exists. No import changes were saved."
        );
      }

      throw new Error(
        error instanceof Error
          ? error.message
          : "Historical register import failed. No import changes were saved."
      );
    }
  }
);


// Delete a customer

// Delete customer only when no related records exist.

// Delete customer only when no related records exist.
ipcMain.handle("customers:delete", async (_event, id: string) => {
  if (!id) {
    throw new Error("Customer ID is required.");
  }

  return prisma.$transaction(async (tx) => {
    const customer = await tx.customer.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            eyeExaminations: true,
            prescriptions: true,
            orders: true,
            bills: true,
            appointments: true,
            registerReferences: true,
          },
        },
      },
    });

    if (!customer) {
      throw new Error("Customer not found.");
    }

    const {
      eyeExaminations,
      prescriptions,
      orders,
      bills,
      appointments,
      registerReferences,
    } = customer._count;

    const linkedRecords: string[] = [];

    if (eyeExaminations > 0) {
      linkedRecords.push(`${eyeExaminations} eye examination(s)`);
    }

    if (prescriptions > 0) {
      linkedRecords.push(`${prescriptions} prescription(s)`);
    }

    if (orders > 0) {
      linkedRecords.push(`${orders} order(s)`);
    }

    if (bills > 0) {
      linkedRecords.push(`${bills} bill(s)`);
    }

    if (appointments > 0) {
      linkedRecords.push(`${appointments} appointment(s)`);
    }

    if (registerReferences > 0) {
      linkedRecords.push(
        `${registerReferences} historical register reference(s)`
      );
    }

    if (linkedRecords.length > 0) {
      throw new Error(
        `This customer cannot be deleted because they have ${linkedRecords.join(", ")}. Preserve their records or archive the customer instead.`
      );
    }

    return tx.customer.delete({
      where: { id },
    });
  });
});



registerExaminationHandlers(ipcMain, prisma);
registerPrescriptionHandlers(ipcMain, prisma);
registerOrderHandlers(ipcMain, prisma);
registerFrameHandlers(ipcMain, prisma);
registerBillingHandlers(ipcMain, prisma);
registerShopProfileHandlers(ipcMain, prisma);
registerInvoiceSettingsHandlers(ipcMain, prisma);
registerOrderNumberSettingsHandlers(ipcMain, prisma);
registerHistoryHandlers(ipcMain, prisma);
registerDashboardHandlers(ipcMain, prisma);
registerAppointmentHandlers(ipcMain, prisma);
registerLaboratoryHandlers(ipcMain, prisma);
registerLensPurchaseHandlers(ipcMain, prisma);
registerGeneralSettingsHandlers(ipcMain, prisma);
registerDataManagementHandlers(
  ipcMain,
  databasePath,
  async () => {
    await prisma.$disconnect();
  },
  async () => {
    initializePrisma();
  }
);

ipcMain.handle(
  "billing:exportPdf",
  async (event, data: { html: string; fileName: string }) => {
    if (!data?.html || typeof data.html !== "string") {
      throw new Error("Invoice content is missing.");
    }

    const safeFileName = (data.fileName || "Invoice")
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_")
      .replace(/\.pdf$/i, "");

    const parentWindow = BrowserWindow.fromWebContents(event.sender);

    const saveOptions = {
  title: "Save Invoice as PDF",
  defaultPath: `${safeFileName}.pdf`,
  buttonLabel: "Save PDF",
  filters: [{ name: "PDF Files", extensions: ["pdf"] }],
};

const saveResult = parentWindow
  ? await dialog.showSaveDialog(parentWindow, saveOptions)
  : await dialog.showSaveDialog(saveOptions);

const { canceled, filePath } = saveResult;

    if (canceled || !filePath) {
      return { canceled: true };
    }

    const pdfWindow = new BrowserWindow({
      show: false,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    try {
      await pdfWindow.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(data.html)}`
      );

      const pdfBuffer = await pdfWindow.webContents.printToPDF({
        pageSize: "A4",
        printBackground: true,
        landscape: false,
        margins: {
          top: 0.4,
          bottom: 0.4,
          left: 0.4,
          right: 0.4,
        },
        preferCSSPageSize: true,
      });

      await writeFile(filePath, pdfBuffer);

      return {
        canceled: false,
        filePath,
      };
    } finally {
      if (!pdfWindow.isDestroyed()) {
        pdfWindow.close();
      }
    }
  }
);


// GENERATE TEMPORARY INVOICE PDF FOR WHATSAPP
ipcMain.handle(
  "billing:generateWhatsAppPdf",
  async (_event, data: { html: string; fileName: string }) => {
    if (!data?.html || typeof data.html !== "string") {
      throw new Error("Invoice content is missing.");
    }

    const safeFileName = (data.fileName || "Invoice")
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_")
      .replace(/\.pdf$/i, "");

    const filePath = join(
      app.getPath("temp"),
      `${safeFileName}-${randomUUID()}.pdf`
    );

    const pdfWindow = new BrowserWindow({
      show: false,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    try {
      await pdfWindow.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(data.html)}`
      );

      const pdfBuffer = await pdfWindow.webContents.printToPDF({
        pageSize: "A4",
        printBackground: true,
        landscape: false,
        preferCSSPageSize: true,
        margins: {
          top: 0.4,
          bottom: 0.4,
          left: 0.4,
          right: 0.4,
        },
      });

      await writeFile(filePath, pdfBuffer);

      return {
        success: true,
        filePath,
      };
    } finally {
      if (!pdfWindow.isDestroyed()) {
        pdfWindow.close();
      }
    }
  }
);

// AUTOMATICALLY ATTACH INVOICE PDF TO WHATSAPP
ipcMain.handle(
  "billing:attachWhatsAppPdf",
  async (_event, filePath: string) => {
    if (!filePath || typeof filePath !== "string") {
      throw new Error("Invoice PDF path is missing.");
    }

    // Confirm that the generated PDF exists.
    await access(filePath);

    // Escape the path safely for PowerShell.
    const safePath = filePath.replace(/'/g, "''");

    const script = `
  $ErrorActionPreference = 'Stop'

  Add-Type -AssemblyName System.Windows.Forms

  # Copy the actual PDF file to the Windows clipboard.
  $files = New-Object System.Collections.Specialized.StringCollection
  [void]$files.Add('${safePath}')

  [System.Windows.Forms.Clipboard]::SetFileDropList($files)

  # Wait for WhatsApp Web to finish opening in Chrome.
  $wshell = New-Object -ComObject WScript.Shell

  $activated = $false

  for ($i = 0; $i -lt 30; $i++) {
    if ($wshell.AppActivate('WhatsApp')) {
      $activated = $true
      break
    }

    Start-Sleep -Milliseconds 500
  }

  if (-not $activated) {
    throw 'WhatsApp Web was not found in Google Chrome.'
  }

  # Allow the customer chat to finish loading.
  Start-Sleep -Seconds 3

  
Start-Sleep -Milliseconds 500

# Paste the invoice PDF using Windows Forms.
[System.Windows.Forms.SendKeys]::SendWait('^v')

Start-Sleep -Seconds 2
`;

    await execFileAsync("powershell.exe", [
      "-NoProfile",
      "-STA",
      "-ExecutionPolicy",
      "Bypass",
      "-Command",
      script,
    ]);

    return { success: true };
  }
);

ipcMain.handle(
  "reports:exportPdf",
  async (event, data: { html: string; fileName: string }) => {
    if (!data?.html || typeof data.html !== "string") {
      throw new Error("Report content is missing.");
    }

    const safeFileName = (data.fileName || "OptiMate_Report")
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_")
      .replace(/\.pdf$/i, "");

    const parentWindow = BrowserWindow.fromWebContents(event.sender);

    const saveOptions = {
      title: "Save Report as PDF",
      defaultPath: `${safeFileName}.pdf`,
      buttonLabel: "Save PDF",
      filters: [{ name: "PDF Files", extensions: ["pdf"] }],
    };

    const saveResult = parentWindow
      ? await dialog.showSaveDialog(parentWindow, saveOptions)
      : await dialog.showSaveDialog(saveOptions);

    const { canceled, filePath } = saveResult;

    if (canceled || !filePath) {
      return { canceled: true };
    }

    const pdfWindow = new BrowserWindow({
      show: false,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    try {
      await pdfWindow.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(data.html)}`
      );

      const pdfBuffer = await pdfWindow.webContents.printToPDF({
        pageSize: "A4",
        printBackground: true,
        landscape: false,
        margins: {
          top: 0.4,
          bottom: 0.4,
          left: 0.4,
          right: 0.4,
        },
        preferCSSPageSize: true,
      });

      await writeFile(filePath, pdfBuffer);

      return {
        canceled: false,
        filePath,
      };
    } finally {
      if (!pdfWindow.isDestroyed()) {
        pdfWindow.close();
      }
    }
  }
);

ipcMain.handle(
  "billing:print",
  async (event, html: string, pageSize: "A4" | "A5") => {
    if (!html || typeof html !== "string") {
      throw new Error("Invoice content is missing.");
    }

    // Accept only the supported paper sizes.
    const selectedPageSize =
      pageSize === "A5" ? "A5" : "A4";

    const printWindow = new BrowserWindow({
      show: false,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    try {
      await printWindow.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(html)}`
      );

      return await new Promise((resolve, reject) => {
        printWindow.webContents.print(
          {
            silent: false,
            printBackground: true,
            pageSize: selectedPageSize,
          },
          (success, failureReason) => {
            if (success) {
              resolve({ success: true });
            } else {
              reject(new Error(failureReason || "Printing failed."));
            }

            if (!printWindow.isDestroyed()) {
              printWindow.close();
            }
          }
        );
      });
    } catch (error) {
      if (!printWindow.isDestroyed()) {
        printWindow.close();
      }

      throw error;
    }
  }
);

// OPEN WHATSAPP WITH A PRE-FILLED CUSTOMER MESSAGE
ipcMain.handle(
  "billing:openWhatsApp",
  async (_event, data: { phone: string; message: string }) => {
    if (!data?.phone || !data?.message) {
      throw new Error("Customer phone number or message is missing.");
    }

    // Remove spaces, +, hyphens and other formatting.
    let phone = String(data.phone).replace(/\D/g, "");

    // Handle Indian mobile numbers.
    if (phone.length === 10) {
      phone = `91${phone}`;
    } else if (phone.length === 11 && phone.startsWith("0")) {
      phone = `91${phone.slice(1)}`;
    }

    if (phone.length !== 12 || !phone.startsWith("91")) {
      throw new Error(
        "Please enter a valid 10-digit Indian mobile number."
      );
    }

    const whatsappUrl =
      `https://wa.me/${phone}?text=${encodeURIComponent(data.message)}`;

    await shell.openExternal(whatsappUrl);

    return { success: true };
  }
);

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", async () => {
  await prisma.$disconnect();
});

