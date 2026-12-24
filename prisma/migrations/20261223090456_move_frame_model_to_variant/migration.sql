
/*
  Move model number from Frame to FrameVariant.
  Preserve existing model numbers and inventory data.
*/

PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;

-- Recreate Frame without the old model column.
CREATE TABLE "new_Frame" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "brand" TEXT NOT NULL,
    "frameType" TEXT NOT NULL DEFAULT 'SD',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

INSERT INTO "new_Frame"
    ("brand", "createdAt", "frameType", "id", "isActive", "updatedAt")
SELECT
    "brand", "createdAt", "frameType", "id", "isActive", "updatedAt"
FROM "Frame";

-- Recreate FrameVariant with the new model column.
CREATE TABLE "new_FrameVariant" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "frameId" TEXT NOT NULL,
    "model" TEXT NOT NULL,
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
    CONSTRAINT "FrameVariant_frameId_fkey"
        FOREIGN KEY ("frameId") REFERENCES "Frame" ("id")
        ON DELETE RESTRICT ON UPDATE CASCADE
);

-- IMPORTANT: Copy each parent's old model number to its variants.
INSERT INTO "new_FrameVariant" (
    "id",
    "frameId",
    "model",
    "color",
    "size",
    "purchasePrice",
    "sellingPrice",
    "physicalQuantity",
    "reservedQuantity",
    "reorderLevel",
    "isActive",
    "createdAt",
    "updatedAt"
)
SELECT
    V."id",
    V."frameId",
    F."model",
    V."color",
    V."size",
    V."purchasePrice",
    V."sellingPrice",
    V."physicalQuantity",
    V."reservedQuantity",
    V."reorderLevel",
    V."isActive",
    V."createdAt",
    V."updatedAt"
FROM "FrameVariant" V
INNER JOIN "Frame" F ON F."id" = V."frameId";

-- Replace original tables only after data has been copied.
DROP TABLE "FrameVariant";
DROP TABLE "Frame";

ALTER TABLE "new_Frame" RENAME TO "Frame";
ALTER TABLE "new_FrameVariant" RENAME TO "FrameVariant";

-- Recreate indexes.
CREATE INDEX "Frame_brand_idx" ON "Frame"("brand");
CREATE INDEX "Frame_frameType_idx" ON "Frame"("frameType");

CREATE INDEX "FrameVariant_frameId_idx" ON "FrameVariant"("frameId");
CREATE INDEX "FrameVariant_model_idx" ON "FrameVariant"("model");
CREATE INDEX "FrameVariant_color_idx" ON "FrameVariant"("color");
CREATE INDEX "FrameVariant_size_idx" ON "FrameVariant"("size");

CREATE UNIQUE INDEX "FrameVariant_frameId_model_color_size_key"
ON "FrameVariant"("frameId", "model", "color", "size");

PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
