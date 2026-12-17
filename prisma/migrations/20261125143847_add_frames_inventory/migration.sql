-- CreateTable
CREATE TABLE "Frame" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "FrameVariant" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "frameId" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "size" TEXT NOT NULL,
    "purchasePrice" REAL NOT NULL DEFAULT 0,
    "sellingPrice" REAL NOT NULL DEFAULT 0,
    "physicalQuantity" INTEGER NOT NULL DEFAULT 0,
    "reservedQuantity" INTEGER NOT NULL DEFAULT 0,
    "reorderLevel" INTEGER NOT NULL DEFAULT 2,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "FrameVariant_frameId_fkey" FOREIGN KEY ("frameId") REFERENCES "Frame" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FrameStockMovement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "frameVariantId" TEXT NOT NULL,
    "movementType" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "note" TEXT,
    "referenceId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FrameStockMovement_frameVariantId_fkey" FOREIGN KEY ("frameVariantId") REFERENCES "FrameVariant" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_OrderItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderId" TEXT NOT NULL,
    "prescriptionId" TEXT,
    "frameBrand" TEXT,
    "frameModel" TEXT,
    "frameColor" TEXT,
    "frameSize" TEXT,
    "frameVariantId" TEXT,
    "lensBrand" TEXT,
    "lensType" TEXT,
    "lensIndex" TEXT,
    "lensCoating" TEXT,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unitPrice" REAL NOT NULL DEFAULT 0,
    "discount" REAL NOT NULL DEFAULT 0,
    "totalPrice" REAL NOT NULL DEFAULT 0,
    "sphRight" REAL,
    "cylRight" REAL,
    "axisRight" INTEGER,
    "addRight" REAL,
    "sphLeft" REAL,
    "cylLeft" REAL,
    "axisLeft" INTEGER,
    "addLeft" REAL,
    "pdDistance" REAL,
    "pdNear" REAL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "SpectacleOrder" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "OrderItem_prescriptionId_fkey" FOREIGN KEY ("prescriptionId") REFERENCES "Prescription" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "OrderItem_frameVariantId_fkey" FOREIGN KEY ("frameVariantId") REFERENCES "FrameVariant" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_OrderItem" ("addLeft", "addRight", "axisLeft", "axisRight", "createdAt", "cylLeft", "cylRight", "discount", "frameBrand", "frameColor", "frameModel", "id", "lensBrand", "lensCoating", "lensIndex", "lensType", "notes", "orderId", "pdDistance", "pdNear", "prescriptionId", "quantity", "sphLeft", "sphRight", "totalPrice", "unitPrice", "updatedAt") SELECT "addLeft", "addRight", "axisLeft", "axisRight", "createdAt", "cylLeft", "cylRight", "discount", "frameBrand", "frameColor", "frameModel", "id", "lensBrand", "lensCoating", "lensIndex", "lensType", "notes", "orderId", "pdDistance", "pdNear", "prescriptionId", "quantity", "sphLeft", "sphRight", "totalPrice", "unitPrice", "updatedAt" FROM "OrderItem";
DROP TABLE "OrderItem";
ALTER TABLE "new_OrderItem" RENAME TO "OrderItem";
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");
CREATE INDEX "OrderItem_prescriptionId_idx" ON "OrderItem"("prescriptionId");
CREATE INDEX "OrderItem_frameVariantId_idx" ON "OrderItem"("frameVariantId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Frame_brand_idx" ON "Frame"("brand");

-- CreateIndex
CREATE INDEX "Frame_model_idx" ON "Frame"("model");

-- CreateIndex
CREATE UNIQUE INDEX "Frame_brand_model_key" ON "Frame"("brand", "model");

-- CreateIndex
CREATE INDEX "FrameVariant_frameId_idx" ON "FrameVariant"("frameId");

-- CreateIndex
CREATE INDEX "FrameVariant_color_idx" ON "FrameVariant"("color");

-- CreateIndex
CREATE INDEX "FrameVariant_size_idx" ON "FrameVariant"("size");

-- CreateIndex
CREATE UNIQUE INDEX "FrameVariant_frameId_color_size_key" ON "FrameVariant"("frameId", "color", "size");

-- CreateIndex
CREATE INDEX "FrameStockMovement_frameVariantId_idx" ON "FrameStockMovement"("frameVariantId");

-- CreateIndex
CREATE INDEX "FrameStockMovement_movementType_idx" ON "FrameStockMovement"("movementType");

-- CreateIndex
CREATE INDEX "FrameStockMovement_createdAt_idx" ON "FrameStockMovement"("createdAt");
