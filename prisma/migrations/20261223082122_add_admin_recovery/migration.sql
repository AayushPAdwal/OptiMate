-- CreateTable
CREATE TABLE "FrameSupplier" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "contactPerson" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "address" TEXT,
    "gstin" TEXT,
    "notes" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "FramePurchase" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "purchaseNumber" TEXT NOT NULL,
    "frameId" TEXT NOT NULL,
    "frameVariantId" TEXT NOT NULL,
    "supplierId" TEXT NOT NULL,
    "purchaseDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "invoiceNumber" TEXT,
    "quantity" INTEGER NOT NULL,
    "unitCost" REAL NOT NULL DEFAULT 0,
    "totalCost" REAL NOT NULL DEFAULT 0,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "FramePurchase_frameId_fkey" FOREIGN KEY ("frameId") REFERENCES "Frame" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "FramePurchase_frameVariantId_fkey" FOREIGN KEY ("frameVariantId") REFERENCES "FrameVariant" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "FramePurchase_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "FrameSupplier" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Frame" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "frameType" TEXT NOT NULL DEFAULT 'SD',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Frame" ("brand", "createdAt", "id", "isActive", "model", "updatedAt") SELECT "brand", "createdAt", "id", "isActive", "model", "updatedAt" FROM "Frame";
DROP TABLE "Frame";
ALTER TABLE "new_Frame" RENAME TO "Frame";
CREATE INDEX "Frame_brand_idx" ON "Frame"("brand");
CREATE INDEX "Frame_model_idx" ON "Frame"("model");
CREATE INDEX "Frame_frameType_idx" ON "Frame"("frameType");
CREATE UNIQUE INDEX "Frame_brand_model_key" ON "Frame"("brand", "model");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "FrameSupplier_name_idx" ON "FrameSupplier"("name");

-- CreateIndex
CREATE INDEX "FrameSupplier_isActive_idx" ON "FrameSupplier"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "FramePurchase_purchaseNumber_key" ON "FramePurchase"("purchaseNumber");

-- CreateIndex
CREATE INDEX "FramePurchase_frameId_idx" ON "FramePurchase"("frameId");

-- CreateIndex
CREATE INDEX "FramePurchase_frameVariantId_idx" ON "FramePurchase"("frameVariantId");

-- CreateIndex
CREATE INDEX "FramePurchase_supplierId_idx" ON "FramePurchase"("supplierId");

-- CreateIndex
CREATE INDEX "FramePurchase_purchaseDate_idx" ON "FramePurchase"("purchaseDate");
