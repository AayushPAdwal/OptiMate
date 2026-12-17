
import type { IpcMain } from "electron";
import { randomUUID } from "node:crypto";
import type { PrismaClient } from "../../generated/prisma/client";

function requiredText(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${field} is required.`);
  }

  return value.trim();
}

function validatePrice(value: number, field: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a valid non-negative number.`);
  }
}

function validateInteger(value: number, field: string): void {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${field} must be a non-negative whole number.`);
  }
}

function withAvailableStock<T extends {
  physicalQuantity: number;
  reservedQuantity: number;
}>(variant: T) {
  return {
    ...variant,
    availableQuantity:
      variant.physicalQuantity - variant.reservedQuantity,
  };
}

export function registerFrameHandlers(
  ipcMain: IpcMain,
  prisma: PrismaClient
) {
  // GET ALL FRAMES WITH VARIANTS
  ipcMain.handle("frames:getAll", async () => {
    const frames = await prisma.frame.findMany({
      orderBy: [
        { brand: "asc" },
        { model: "asc" },
      ],
      include: {
        variants: {
          orderBy: [
            { color: "asc" },
            { size: "asc" },
          ],
        },
      },
    });

    return frames.map((frame) => ({
      ...frame,
      variants: frame.variants.map(withAvailableStock),
    }));
  });

  // GET ONE FRAME
  ipcMain.handle("frames:getById", async (_event, id: string) => {
    const frame = await prisma.frame.findUnique({
      where: { id },
      include: {
        variants: {
          orderBy: [
            { color: "asc" },
            { size: "asc" },
          ],
        },
      },
    });

    if (!frame) return null;

    return {
      ...frame,
      variants: frame.variants.map(withAvailableStock),
    };
  });

  // CREATE FRAME
  ipcMain.handle("frames:create", async (_event, data) => {
    const brand = requiredText(data.brand, "Brand");
    const model = requiredText(data.model, "Model");

    return prisma.frame.create({
      data: {
        id: data.id || randomUUID(),
        brand,
        model,
      },
    });
  });

  // UPDATE FRAME
  ipcMain.handle("frames:update", async (_event, data) => {
    const updateData: {
      brand?: string;
      model?: string;
      isActive?: boolean;
    } = {};

    if (data.brand !== undefined) {
      updateData.brand = requiredText(data.brand, "Brand");
    }

    if (data.model !== undefined) {
      updateData.model = requiredText(data.model, "Model");
    }

    if (data.isActive !== undefined) {
      updateData.isActive = data.isActive;
    }

    return prisma.frame.update({
      where: { id: data.id },
      data: updateData,
    });
  });

  // CREATE FRAME VARIANT
  ipcMain.handle("frames:createVariant", async (_event, data) => {
    const color = requiredText(data.color, "Colour");
    const size = requiredText(data.size, "Size");

    validatePrice(data.purchasePrice, "Purchase price");
    validatePrice(data.sellingPrice, "Selling price");

    const reorderLevel = data.reorderLevel ?? 2;
    validateInteger(reorderLevel, "Reorder level");

    return prisma.frameVariant.create({
      data: {
        id: data.id || randomUUID(),
        frameId: data.frameId,
        color,
        size,
        purchasePrice: data.purchasePrice,
        sellingPrice: data.sellingPrice,
        reorderLevel,
      },
    }).then(withAvailableStock);
  });

  // UPDATE FRAME VARIANT
  ipcMain.handle("frames:updateVariant", async (_event, data) => {
    const updateData: {
      color?: string;
      size?: string;
      purchasePrice?: number;
      sellingPrice?: number;
      reorderLevel?: number;
      isActive?: boolean;
    } = {};

    if (data.color !== undefined) {
      updateData.color = requiredText(data.color, "Colour");
    }

    if (data.size !== undefined) {
      updateData.size = requiredText(data.size, "Size");
    }

    if (data.purchasePrice !== undefined) {
      validatePrice(data.purchasePrice, "Purchase price");
      updateData.purchasePrice = data.purchasePrice;
    }

    if (data.sellingPrice !== undefined) {
      validatePrice(data.sellingPrice, "Selling price");
      updateData.sellingPrice = data.sellingPrice;
    }

    if (data.reorderLevel !== undefined) {
      validateInteger(data.reorderLevel, "Reorder level");
      updateData.reorderLevel = data.reorderLevel;
    }

    if (data.isActive !== undefined) {
      updateData.isActive = data.isActive;
    }

    const variant = await prisma.frameVariant.update({
      where: { id: data.id },
      data: updateData,
    });

    return withAvailableStock(variant);
  });

  // ADD OPENING STOCK
  ipcMain.handle("frames:addOpeningStock", async (_event, data) => {
    validateInteger(data.quantity, "Opening stock quantity");

    if (data.quantity <= 0) {
      throw new Error("Opening stock quantity must be greater than zero.");
    }

    const note = data.note?.trim() || "Opening stock";

    const variant = await prisma.$transaction(async (tx) => {
      const existing = await tx.frameVariant.findUnique({
        where: { id: data.frameVariantId },
      });

      if (!existing) {
        throw new Error("Frame variant not found.");
      }

      const updated = await tx.frameVariant.update({
        where: { id: data.frameVariantId },
        data: {
          physicalQuantity: {
            increment: data.quantity,
          },
        },
      });

      await tx.frameStockMovement.create({
        data: {
          id: randomUUID(),
          frameVariantId: data.frameVariantId,
          movementType: "OPENING_STOCK",
          quantity: data.quantity,
          note,
        },
      });

      return updated;
    });

    return withAvailableStock(variant);
  });

  // ADJUST STOCK
  // Positive quantity adds stock.
  // Negative quantity removes stock.
  ipcMain.handle("frames:adjustStock", async (_event, data) => {
    if (!Number.isInteger(data.quantity) || data.quantity === 0) {
      throw new Error("Adjustment must be a non-zero whole number.");
    }

    const variant = await prisma.$transaction(async (tx) => {
      const existing = await tx.frameVariant.findUnique({
        where: { id: data.frameVariantId },
      });

      if (!existing) {
        throw new Error("Frame variant not found.");
      }

      const newPhysicalQuantity =
        existing.physicalQuantity + data.quantity;

      if (newPhysicalQuantity < existing.reservedQuantity) {
        throw new Error(
          "Cannot reduce stock below the quantity reserved for orders."
        );
      }

      if (newPhysicalQuantity < 0) {
        throw new Error("Physical stock cannot become negative.");
      }

      const updated = await tx.frameVariant.update({
        where: { id: data.frameVariantId },
        data: {
          physicalQuantity: newPhysicalQuantity,
        },
      });

      await tx.frameStockMovement.create({
        data: {
          id: randomUUID(),
          frameVariantId: data.frameVariantId,
          movementType: "ADJUSTMENT",
          quantity: data.quantity,
          note: data.note?.trim() || "Manual stock adjustment",
        },
      });

      return updated;
    });

    return withAvailableStock(variant);
  });

  // GET STOCK MOVEMENT HISTORY
  ipcMain.handle(
    "frames:getStockHistory",
    async (_event, frameVariantId: string) => {
      return prisma.frameStockMovement.findMany({
        where: { frameVariantId },
        orderBy: {
          createdAt: "desc",
        },
      });
    }
  );
}
