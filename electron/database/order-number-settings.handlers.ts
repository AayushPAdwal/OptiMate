
import { ipcMain } from "electron";
import { PrismaClient } from "../../generated/prisma/client";

const SETTINGS_ID = "default";

const DEFAULT_SETTINGS = {
  id: SETTINGS_ID,
  prefix: "ORD",
  numberDigits: 4,
  startingNumber: 1,
};

export function registerOrderNumberSettingsHandlers(
  ipc: typeof ipcMain,
  prisma: PrismaClient
) {
  ipc.handle("orderNumberSettings:get", async () => {
    const settings = await prisma.orderNumberSettings.findUnique({
      where: { id: SETTINGS_ID },
    });

    return settings ?? DEFAULT_SETTINGS;
  });

  ipc.handle(
    "orderNumberSettings:save",
    async (
      _event,
      data: {
        prefix: string;
        numberDigits: number;
        startingNumber: number;
      }
    ) => {
      const prefix =
        typeof data?.prefix === "string"
          ? data.prefix.trim().toUpperCase()
          : "";

      if (!/^[A-Z0-9-]{1,10}$/.test(prefix)) {
        throw new Error(
          "Prefix must contain 1–10 letters, numbers or hyphens."
        );
      }

      if (
        !Number.isInteger(data.numberDigits) ||
        data.numberDigits < 1 ||
        data.numberDigits > 8
      ) {
        throw new Error(
          "Number of digits must be between 1 and 8."
        );
      }

      if (
        !Number.isSafeInteger(data.startingNumber) ||
        data.startingNumber < 1
      ) {
        throw new Error(
          "Starting number must be a positive whole number."
        );
      }

      return prisma.orderNumberSettings.upsert({
        where: { id: SETTINGS_ID },
        create: {
          id: SETTINGS_ID,
          prefix,
          numberDigits: data.numberDigits,
          startingNumber: data.startingNumber,
        },
        update: {
          prefix,
          numberDigits: data.numberDigits,
          startingNumber: data.startingNumber,
        },
      });
    }
  );
}
