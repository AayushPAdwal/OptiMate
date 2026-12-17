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
    "frameUnitPrice" REAL NOT NULL DEFAULT 0,
    "lensUnitPrice" REAL NOT NULL DEFAULT 0,
    "frameTotal" REAL NOT NULL DEFAULT 0,
    "lensTotal" REAL NOT NULL DEFAULT 0,
    "discount" REAL NOT NULL DEFAULT 0,
    "totalPrice" REAL NOT NULL DEFAULT 0,
    "unitPrice" REAL NOT NULL DEFAULT 0,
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
INSERT INTO "new_OrderItem" ("addLeft", "addRight", "axisLeft", "axisRight", "createdAt", "cylLeft", "cylRight", "discount", "frameBrand", "frameColor", "frameModel", "frameSize", "frameVariantId", "id", "lensBrand", "lensCoating", "lensIndex", "lensType", "notes", "orderId", "pdDistance", "pdNear", "prescriptionId", "quantity", "sphLeft", "sphRight", "totalPrice", "unitPrice", "updatedAt") SELECT "addLeft", "addRight", "axisLeft", "axisRight", "createdAt", "cylLeft", "cylRight", "discount", "frameBrand", "frameColor", "frameModel", "frameSize", "frameVariantId", "id", "lensBrand", "lensCoating", "lensIndex", "lensType", "notes", "orderId", "pdDistance", "pdNear", "prescriptionId", "quantity", "sphLeft", "sphRight", "totalPrice", "unitPrice", "updatedAt" FROM "OrderItem";
DROP TABLE "OrderItem";
ALTER TABLE "new_OrderItem" RENAME TO "OrderItem";
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");
CREATE INDEX "OrderItem_prescriptionId_idx" ON "OrderItem"("prescriptionId");
CREATE INDEX "OrderItem_frameVariantId_idx" ON "OrderItem"("frameVariantId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
