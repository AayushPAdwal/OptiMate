
import type { IpcMain } from "electron";
import { randomUUID } from "node:crypto";
import type { PrismaClient } from "../../generated/prisma/client";

function requiredText(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${field} is required.`);
  }

  return value.trim();
}

function optionalText(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) {
    return null;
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

function validateFrameType(value: unknown): string {
  const frameType = String(value ?? "SD").trim().toUpperCase();

  if (!["SD", "RIMLESS", "SUPRA"].includes(frameType)) {
    throw new Error("Frame type must be SD, Rimless or Supra.");
  }

  return frameType;
}

function parseDate(value: unknown, field: string): Date {
  let date: Date;

  if (value === undefined || value === null || value === "") {
    date = new Date();
  } else if (value instanceof Date) {
    date = value;
  } else if (typeof value === "string" || typeof value === "number") {
    date = new Date(value);
  } else {
    throw new Error(`${field} must be a valid date.`);
  }

  if (Number.isNaN(date.getTime())) {
    throw new Error(`${field} must be a valid date.`);
  }

  return date;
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
        
      ],
      include: {
        variants: {
          orderBy: [
  { model: "asc" },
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
  const frameType = validateFrameType(data.frameType);

  return prisma.frame.create({
    data: {
      id: data.id || randomUUID(),
      brand,
      frameType,
    },
  });
});

 // UPDATE FRAME
ipcMain.handle("frames:update", async (_event, data) => {
  const updateData: {
    brand?: string;
    frameType?: string;
    isActive?: boolean;
  } = {};

  if (data.brand !== undefined) {
    updateData.brand = requiredText(data.brand, "Brand");
  }

  if (data.frameType !== undefined) {
    updateData.frameType = validateFrameType(data.frameType);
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
  const model = requiredText(data.model, "Model number");
  const color = requiredText(data.color, "Colour");
  const size = requiredText(data.size, "Size");

  validatePrice(data.purchasePrice, "Purchase price");
  validatePrice(data.sellingPrice, "Selling price");

  const reorderLevel = data.reorderLevel ?? 2;
  validateInteger(reorderLevel, "Reorder level");

  return prisma.frameVariant.create({
    data: {
      id: data.id || randomUUID(),
      frameId: requiredText(data.frameId, "Frame"),
      model,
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
    model?: string;
    color?: string;
    size?: string;
    purchasePrice?: number;
    sellingPrice?: number;
    reorderLevel?: number;
    isActive?: boolean;
  } = {};

  if (data.model !== undefined) {
    updateData.model = requiredText(data.model, "Model number");
  }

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

  // ============================================================
  // FRAME SUPPLIERS
  // ============================================================

  // GET SUPPLIERS
  ipcMain.handle("frames:getSuppliers", async (_event, activeOnly = false) => {
    return prisma.frameSupplier.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      orderBy: { name: "asc" },
    });
  });

  // CREATE SUPPLIER
  ipcMain.handle("frames:createSupplier", async (_event, data) => {
    const name = requiredText(data.name, "Supplier name");

    return prisma.frameSupplier.create({
      data: {
        id: data.id || randomUUID(),
        name,
        contactPerson: optionalText(data.contactPerson),
        phone: optionalText(data.phone),
        email: optionalText(data.email),
        address: optionalText(data.address),
        gstin: optionalText(data.gstin),
        notes: optionalText(data.notes),
      },
    });
  });

  // UPDATE SUPPLIER
  ipcMain.handle("frames:updateSupplier", async (_event, data) => {
    const updateData: {
      name?: string;
      contactPerson?: string | null;
      phone?: string | null;
      email?: string | null;
      address?: string | null;
      gstin?: string | null;
      notes?: string | null;
      isActive?: boolean;
    } = {};

    if (data.name !== undefined) {
      updateData.name = requiredText(data.name, "Supplier name");
    }

    if (data.contactPerson !== undefined) {
      updateData.contactPerson = optionalText(data.contactPerson);
    }

    if (data.phone !== undefined) {
      updateData.phone = optionalText(data.phone);
    }

    if (data.email !== undefined) {
      updateData.email = optionalText(data.email);
    }

    if (data.address !== undefined) {
      updateData.address = optionalText(data.address);
    }

    if (data.gstin !== undefined) {
      updateData.gstin = optionalText(data.gstin);
    }

    if (data.notes !== undefined) {
      updateData.notes = optionalText(data.notes);
    }

    if (data.isActive !== undefined) {
      updateData.isActive = data.isActive;
    }

    return prisma.frameSupplier.update({
      where: { id: data.id },
      data: updateData,
    });
  });

  // ============================================================
  // FRAME PURCHASES
  // ============================================================

  // CREATE PURCHASE
  // Purchase record, stock update and stock movement are atomic.
  ipcMain.handle("frames:createPurchase", async (_event, data) => {
    const frameId = requiredText(data.frameId, "Frame");
    const frameVariantId = requiredText(
      data.frameVariantId,
      "Frame variant"
    );
    const supplierId = requiredText(data.supplierId, "Supplier");

    validateInteger(data.quantity, "Purchase quantity");

    if (data.quantity <= 0) {
      throw new Error("Purchase quantity must be greater than zero.");
    }

    const unitCost = data.unitCost ?? 0;
    validatePrice(unitCost, "Unit cost");

    const totalCost = data.quantity * unitCost;
    validatePrice(totalCost, "Total purchase cost");

    const purchaseDate = parseDate(data.purchaseDate, "Purchase date");
    const invoiceNumber = optionalText(data.invoiceNumber);
    const notes = optionalText(data.notes);

    const purchaseNumber =
      optionalText(data.purchaseNumber) ||
      `FP-${Date.now()}-${randomUUID().slice(0, 6).toUpperCase()}`;

    return prisma.$transaction(async (tx) => {
      const variant = await tx.frameVariant.findUnique({
        where: { id: frameVariantId },
        include: { frame: true },
      });

      if (!variant) {
        throw new Error("Frame variant not found.");
      }

      if (variant.frameId !== frameId) {
        throw new Error(
          "The selected frame variant does not belong to this frame."
        );
      }

      const supplier = await tx.frameSupplier.findUnique({
        where: { id: supplierId },
      });

      if (!supplier) {
        throw new Error("Supplier not found.");
      }

      if (!supplier.isActive) {
        throw new Error("This supplier is inactive.");
      }

      const purchase = await tx.framePurchase.create({
        data: {
          id: data.id || randomUUID(),
          purchaseNumber,
          frameId,
          frameVariantId,
          supplierId,
          purchaseDate,
          invoiceNumber,
          quantity: data.quantity,
          unitCost,
          totalCost,
          notes,
        },
        include: {
          frame: true,
          frameVariant: true,
          supplier: true,
        },
      });

      await tx.frameVariant.update({
        where: { id: frameVariantId },
        data: {
          physicalQuantity: {
            increment: data.quantity,
          },
          // Keep the existing purchasePrice field updated
          // with the latest recorded purchase cost.
          purchasePrice: unitCost,
        },
      });

      await tx.frameStockMovement.create({
        data: {
          id: randomUUID(),
          frameVariantId,
          movementType: "PURCHASE",
          quantity: data.quantity,
          note: `Purchase ${purchaseNumber}${invoiceNumber ? ` | Invoice ${invoiceNumber}` : ""}`,
          referenceId: purchase.id,
        },
      });

      return purchase;
    });
  });

  // GET PURCHASE HISTORY
  ipcMain.handle("frames:getPurchases", async (_event, filters = {}) => {
    const where: {
      frameId?: string;
      frameVariantId?: string;
      supplierId?: string;
    } = {};

    if (filters.frameId) {
      where.frameId = filters.frameId;
    }

    if (filters.frameVariantId) {
      where.frameVariantId = filters.frameVariantId;
    }

    if (filters.supplierId) {
      where.supplierId = filters.supplierId;
    }

    return prisma.framePurchase.findMany({
      where,
      include: {
        frame: true,
        frameVariant: true,
        supplier: true,
      },
      orderBy: [
        { purchaseDate: "desc" },
        { createdAt: "desc" },
      ],
    });
  });

  // GET ONE PURCHASE
  ipcMain.handle("frames:getPurchaseById", async (_event, id: string) => {
    return prisma.framePurchase.findUnique({
      where: { id },
      include: {
        frame: true,
        frameVariant: true,
        supplier: true,
      },
    });
  });

  // ============================================================
  // FRAME SALES HISTORY
  // Sales are read from existing OrderItem records.
  // No duplicate sales records are created.
  // ============================================================

 ipcMain.handle(
  "frames:getSalesHistory",
  async (_event, filters: {
    frameVariantId?: string;
    frameId?: string;
  } = {}) => {
    const where = filters.frameVariantId
      ? { frameVariantId: filters.frameVariantId }
      : filters.frameId
        ? {
            frameVariant: {
              is: { frameId: filters.frameId },
            },
          }
        : {
            frameVariantId: { not: null },
          };

    const items = await prisma.orderItem.findMany({
      where,
      include: {
        order: {
          include: {
            customer: true,
          },
        },
        frameVariant: {
          include: {
            frame: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return items.map((item) => ({
      id: item.id,
      orderId: item.orderId,
      orderNumber: item.order.orderNumber,
      orderDate: item.order.orderDate,
      orderStatus: item.order.status,
      customerId: item.order.customer.id,
      customerName: item.order.customer.name,
      customerPhone: item.order.customer.phone,
      frameVariantId: item.frameVariantId,
      frameBrand: item.frameBrand ?? item.frameVariant?.frame.brand ?? "",
      frameModel: item.frameModel ?? item.frameVariant?.model ?? "",
      frameType: item.frameVariant?.frame.frameType ?? "",
      color: item.frameColor ?? item.frameVariant?.color ?? "",
      size: item.frameSize ?? item.frameVariant?.size ?? "",
      quantity: item.quantity,
      sellingPrice: item.frameUnitPrice,
      totalPrice: item.frameTotal,
    }));
  }
);
}
