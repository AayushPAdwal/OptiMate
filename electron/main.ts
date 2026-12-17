
import { app, BrowserWindow, ipcMain, dialog, shell } from "electron";
import { writeFile } from "node:fs/promises";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { join, resolve } from "node:path";
import { registerExaminationHandlers } from "./database/examination.handlers";
import { registerPrescriptionHandlers } from "./database/prescription.handlers";
import { registerOrderHandlers } from "./database/order.handlers";
import { registerFrameHandlers } from "./database/frame.handlers";
import { registerBillingHandlers } from "./database/billing.handlers";
import { registerShopProfileHandlers } from "./database/shop-profile.handlers";
import { registerHistoryHandlers } from "./database/history.handlers";
import { registerDashboardHandlers } from "./database/dashboard.handlers";

const databasePath = resolve(process.cwd(), "dev.db").replace(/\\/g, "/");

const adapter = new PrismaBetterSqlite3({
  url: `file:${databasePath}`,
});

const prisma = new PrismaClient({ adapter });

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

// Delete a customer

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
          },
        },
      },
    });

    if (!customer) {
      throw new Error("Customer not found.");
    }

    const { eyeExaminations, prescriptions, orders, bills } =
      customer._count;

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
registerHistoryHandlers(ipcMain, prisma);
registerDashboardHandlers(ipcMain, prisma);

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
ipcMain.handle(
  "billing:print",
  async (event, html: string) => {
    if (!html || typeof html !== "string") {
      throw new Error("Invoice content is missing.");
    }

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
            pageSize: "A4",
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
