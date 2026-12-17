
import { app, BrowserWindow, dialog, ipcMain } from "electron";
import { mkdir, copyFile, readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import type { PrismaClient } from "../../generated/prisma/client";

type ShopProfileInput = {
  shopName: string;
  address?: string | null;
  mobile1?: string | null;
  mobile2?: string | null;
  whatsapp1?: string | null;
  whatsapp2?: string | null;
  email?: string | null;
  gstin?: string | null;
};

const PROFILE_ID = "shop-profile";

const logoDirectory = () =>
  join(app.getPath("userData"), "shop-profile");

async function getProfileWithLogo(prisma: PrismaClient) {
  const profile = await prisma.shopProfile.findUnique({
    where: { id: PROFILE_ID },
  });

  if (!profile) return null;

  let logoDataUrl: string | null = null;

  if (profile.logoPath) {
    try {
      const image = await readFile(profile.logoPath);
      const extension = extname(profile.logoPath).toLowerCase();

      const mimeTypes: Record<string, string> = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
      };

      const mimeType = mimeTypes[extension];

      if (mimeType) {
        logoDataUrl = `data:${mimeType};base64,${image.toString("base64")}`;
      }
    } catch (error) {
      console.error("Unable to read shop logo:", error);
    }
  }

  return {
    ...profile,
    logoDataUrl,
  };
}

export function registerShopProfileHandlers(
  ipc: typeof ipcMain,
  prisma: PrismaClient
) {
  // GET SHOP PROFILE
  ipc.handle("shopProfile:get", async () => {
    return getProfileWithLogo(prisma);
  });

  // SAVE OR UPDATE SHOP PROFILE
  ipc.handle(
    "shopProfile:save",
    async (_event, data: ShopProfileInput) => {
      if (!data || !data.shopName?.trim()) {
        throw new Error("Shop name is required.");
      }

      await prisma.shopProfile.upsert({
        where: { id: PROFILE_ID },
        create: {
          id: PROFILE_ID,
          shopName: data.shopName.trim(),
          address: data.address?.trim() || null,
          mobile1: data.mobile1?.trim() || null,
          mobile2: data.mobile2?.trim() || null,
          whatsapp1: data.whatsapp1?.trim() || null,
          whatsapp2: data.whatsapp2?.trim() || null,
          email: data.email?.trim() || null,
          gstin: data.gstin?.trim() || null,
        },
        update: {
          shopName: data.shopName.trim(),
          address: data.address?.trim() || null,
          mobile1: data.mobile1?.trim() || null,
          mobile2: data.mobile2?.trim() || null,
          whatsapp1: data.whatsapp1?.trim() || null,
          whatsapp2: data.whatsapp2?.trim() || null,
          email: data.email?.trim() || null,
          gstin: data.gstin?.trim() || null,
        },
      });

      return getProfileWithLogo(prisma);
    }
  );

  // UPLOAD OR REPLACE SHOP LOGO
  ipc.handle("shopProfile:uploadLogo", async (event) => {
    const parentWindow = BrowserWindow.fromWebContents(event.sender);

    const options = {
      title: "Select Shop Logo",
      properties: ["openFile"] as Array<"openFile">,
      filters: [
        {
          name: "Image Files",
          extensions: ["png", "jpg", "jpeg", "webp"],
        },
      ],
    };

    const result = parentWindow
      ? await dialog.showOpenDialog(parentWindow, options)
      : await dialog.showOpenDialog(options);

    if (result.canceled || !result.filePaths.length) {
      return { canceled: true };
    }

    const sourcePath = result.filePaths[0];
    const extension = extname(sourcePath).toLowerCase();

    const allowedExtensions = [".png", ".jpg", ".jpeg", ".webp"];

    if (!allowedExtensions.includes(extension)) {
      throw new Error("Please select a PNG, JPG, JPEG or WEBP image.");
    }

    await mkdir(logoDirectory(), { recursive: true });

    const destinationPath = join(
      logoDirectory(),
      `shop-logo${extension}`
    );

    await copyFile(sourcePath, destinationPath);

    // Remove old logo file if its extension changed.
    const existing = await prisma.shopProfile.findUnique({
      where: { id: PROFILE_ID },
    });

    if (existing?.logoPath && existing.logoPath !== destinationPath) {
      const { unlink } = await import("node:fs/promises");

      try {
        await unlink(existing.logoPath);
      } catch {
        // Old logo may already be missing.
      }
    }

    await prisma.shopProfile.upsert({
      where: { id: PROFILE_ID },
      create: {
        id: PROFILE_ID,
        shopName: "Ganesh Optician",
        logoPath: destinationPath,
      },
      update: {
        logoPath: destinationPath,
      },
    });

    return {
      canceled: false,
      profile: await getProfileWithLogo(prisma),
    };
  });
}
