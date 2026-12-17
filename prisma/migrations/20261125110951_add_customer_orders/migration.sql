-- CreateTable
CREATE TABLE "SpectacleOrder" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderNumber" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "orderDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expectedDeliveryDate" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "subtotal" REAL NOT NULL DEFAULT 0,
    "discount" REAL NOT NULL DEFAULT 0,
    "taxAmount" REAL NOT NULL DEFAULT 0,
    "totalAmount" REAL NOT NULL DEFAULT 0,
    "advanceAmount" REAL NOT NULL DEFAULT 0,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "SpectacleOrder_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "OrderItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderId" TEXT NOT NULL,
    "prescriptionId" TEXT,
    "frameBrand" TEXT,
    "frameModel" TEXT,
    "frameColor" TEXT,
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
    CONSTRAINT "OrderItem_prescriptionId_fkey" FOREIGN KEY ("prescriptionId") REFERENCES "Prescription" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "SpectacleOrder_orderNumber_key" ON "SpectacleOrder"("orderNumber");

-- CreateIndex
CREATE INDEX "SpectacleOrder_customerId_idx" ON "SpectacleOrder"("customerId");

-- CreateIndex
CREATE INDEX "SpectacleOrder_orderDate_idx" ON "SpectacleOrder"("orderDate");

-- CreateIndex
CREATE INDEX "SpectacleOrder_status_idx" ON "SpectacleOrder"("status");

-- CreateIndex
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");

-- CreateIndex
CREATE INDEX "OrderItem_prescriptionId_idx" ON "OrderItem"("prescriptionId");
