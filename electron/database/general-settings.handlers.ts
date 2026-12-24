
import { ipcMain } from "electron";
import type { PrismaClient } from "../../generated/prisma/client";

const SETTINGS_ID = "default";

export type GeneralSettingsInput = {
  dateFormat: string;
  appointmentDurationMinutes: number;
  lowStockThreshold: number;
  dashboardDateRange: string;
};

const DEFAULT_SETTINGS: GeneralSettingsInput = {
  dateFormat: "DD/MM/YYYY",
  appointmentDurationMinutes: 30,
  lowStockThreshold: 3,
  dashboardDateRange: "THIS_MONTH",
};

function validateSettings(data: GeneralSettingsInput) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid general settings.");
  }

  if (!["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"].includes(data.dateFormat)) {
    throw new Error("Invalid date format.");
  }

  if (
    !Number.isInteger(data.appointmentDurationMinutes) ||
    ![15, 30, 45, 60].includes(data.appointmentDurationMinutes)
  ) {
    throw new Error("Invalid appointment duration.");
  }

  if (
    !Number.isInteger(data.lowStockThreshold) ||
    data.lowStockThreshold < 0 ||
    data.lowStockThreshold > 999
  ) {
    throw new Error("Low-stock threshold must be between 0 and 999.");
  }

  if (
    !["TODAY", "THIS_WEEK", "THIS_MONTH", "THIS_YEAR"].includes(
      data.dashboardDateRange
    )
  ) {
    throw new Error("Invalid dashboard date range.");
  }
}

export function registerGeneralSettingsHandlers(
  ipc: typeof ipcMain,
  prisma: PrismaClient
) {
  // GET GENERAL SETTINGS
  ipc.handle("generalSettings:get", async () => {
    const settings = await prisma.generalSettings.findUnique({
      where: { id: SETTINGS_ID },
    });

    return settings ?? {
      id: SETTINGS_ID,
      ...DEFAULT_SETTINGS,
    };
  });

  // SAVE OR UPDATE GENERAL SETTINGS
  ipc.handle(
    "generalSettings:save",
    async (_event, data: GeneralSettingsInput) => {
      validateSettings(data);

      return prisma.generalSettings.upsert({
        where: { id: SETTINGS_ID },
        create: {
          id: SETTINGS_ID,
          ...data,
        },
        update: {
          ...data,
        },
      });
    }
  );
}
