
import { ipcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";

const SETTINGS_ID = "default";

export type InvoiceSettingsInput = {
  defaultGstRate: number;
  defaultPaymentMethod: string;
  paperSize: string;
  showPaymentHistory: boolean;
  showPrescriptionPrint: boolean;
  footerText: string;
  termsAndConditions: string;
  paymentInstructions: string;
  billNumberPrefix: string;
  billNumberFormat: string;
};

const DEFAULT_SETTINGS: InvoiceSettingsInput = {
  defaultGstRate: 0,
  defaultPaymentMethod: "Cash",
  paperSize: "A4",
  showPaymentHistory: true,
  showPrescriptionPrint: true,
  footerText: "Thank you for your visit!",
  termsAndConditions: "",
  paymentInstructions: "",
  billNumberPrefix: "BILL",
  billNumberFormat: "SHORT",
};

function validateSettings(data: InvoiceSettingsInput) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid invoice settings.");
  }

  if (
    !Number.isFinite(data.defaultGstRate) ||
    data.defaultGstRate < 0 ||
    data.defaultGstRate > 100
  ) {
    throw new Error("GST rate must be between 0 and 100.");
  }

  if (!["Cash", "UPI", "Card", "Bank Transfer"].includes(data.defaultPaymentMethod)) {
    throw new Error("Invalid default payment method.");
  }

  if (!["A4", "A5"].includes(data.paperSize)) {
    throw new Error("Invalid invoice paper size.");
  }

  if (typeof data.showPaymentHistory !== "boolean") {
    throw new Error("Invalid payment history setting.");
  }

  if (typeof data.showPrescriptionPrint !== "boolean") {
  throw new Error("Invalid prescription print setting.");
}

  if (
    typeof data.footerText !== "string" ||
    typeof data.termsAndConditions !== "string" ||
    typeof data.paymentInstructions !== "string"
  ) {
    throw new Error("Invalid invoice text settings.");
  }

  if (
    typeof data.billNumberPrefix !== "string" ||
    !data.billNumberPrefix.trim()
  ) {
    throw new Error("Bill number prefix is required.");
  }

  if (!["SHORT", "DATE"].includes(data.billNumberFormat)) {
    throw new Error("Invalid bill number format.");
  }
}

export function registerInvoiceSettingsHandlers(
  ipc: typeof ipcMain,
  prisma: PrismaClient
) {
  // GET INVOICE SETTINGS
  ipc.handle("invoiceSettings:get", async () => {
    const settings = await prisma.invoiceSettings.findUnique({
      where: { id: SETTINGS_ID },
    });

    return settings ?? {
      id: SETTINGS_ID,
      ...DEFAULT_SETTINGS,
    };
  });

  // SAVE OR UPDATE INVOICE SETTINGS
  ipc.handle(
    "invoiceSettings:save",
    async (_event, data: InvoiceSettingsInput) => {
      validateSettings(data);

      return prisma.invoiceSettings.upsert({
        where: { id: SETTINGS_ID },
        create: {
          id: SETTINGS_ID,
          ...data,
          billNumberPrefix: data.billNumberPrefix.trim(),
          footerText: data.footerText.trim(),
          termsAndConditions: data.termsAndConditions.trim(),
          paymentInstructions: data.paymentInstructions.trim(),
        },
        update: {
          ...data,
          billNumberPrefix: data.billNumberPrefix.trim(),
          footerText: data.footerText.trim(),
          termsAndConditions: data.termsAndConditions.trim(),
          paymentInstructions: data.paymentInstructions.trim(),
        },
      });
    }
  );
}
