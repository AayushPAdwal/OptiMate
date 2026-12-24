-- CreateTable
CREATE TABLE "LensSupplier" (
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
CREATE TABLE "LensPurchase" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "purchaseNumber" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "orderItemId" TEXT NOT NULL,
    "supplierId" TEXT,
    "lensBrand" TEXT,
    "lensModel" TEXT,
    "lensType" TEXT,
    "lensIndex" TEXT,
    "lensCoating" TEXT,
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
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unitCost" REAL NOT NULL DEFAULT 0,
    "totalCost" REAL NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'Not Ordered',
    "orderDate" DATETIME,
    "expectedArrivalDate" DATETIME,
    "receivedDate" DATETIME,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LensPurchase_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "SpectacleOrder" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "LensPurchase_orderItemId_fkey" FOREIGN KEY ("orderItemId") REFERENCES "OrderItem" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "LensPurchase_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "LensSupplier" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LensSupplierBill" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "billNumber" TEXT NOT NULL,
    "invoiceNumber" TEXT NOT NULL,
    "supplierId" TEXT NOT NULL,
    "billDate" DATETIME NOT NULL,
    "dueDate" DATETIME,
    "subtotal" REAL NOT NULL DEFAULT 0,
    "taxAmount" REAL NOT NULL DEFAULT 0,
    "totalAmount" REAL NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'Draft',
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LensSupplierBill_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "LensSupplier" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LensSupplierBillPurchase" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "billId" TEXT NOT NULL,
    "purchaseId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitCost" REAL NOT NULL,
    "totalCost" REAL NOT NULL,
    CONSTRAINT "LensSupplierBillPurchase_billId_fkey" FOREIGN KEY ("billId") REFERENCES "LensSupplierBill" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "LensSupplierBillPurchase_purchaseId_fkey" FOREIGN KEY ("purchaseId") REFERENCES "LensPurchase" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LensSupplierPayment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "billId" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "paymentMethod" TEXT NOT NULL,
    "paymentDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "transactionReference" TEXT,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "LensSupplierPayment_billId_fkey" FOREIGN KEY ("billId") REFERENCES "LensSupplierBill" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "LensSupplier_name_idx" ON "LensSupplier"("name");

-- CreateIndex
CREATE INDEX "LensSupplier_isActive_idx" ON "LensSupplier"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "LensPurchase_purchaseNumber_key" ON "LensPurchase"("purchaseNumber");

-- CreateIndex
CREATE INDEX "LensPurchase_orderId_idx" ON "LensPurchase"("orderId");

-- CreateIndex
CREATE INDEX "LensPurchase_orderItemId_idx" ON "LensPurchase"("orderItemId");

-- CreateIndex
CREATE INDEX "LensPurchase_supplierId_idx" ON "LensPurchase"("supplierId");

-- CreateIndex
CREATE INDEX "LensPurchase_status_idx" ON "LensPurchase"("status");

-- CreateIndex
CREATE INDEX "LensPurchase_orderDate_idx" ON "LensPurchase"("orderDate");

-- CreateIndex
CREATE INDEX "LensSupplierBill_supplierId_idx" ON "LensSupplierBill"("supplierId");

-- CreateIndex
CREATE INDEX "LensSupplierBill_billDate_idx" ON "LensSupplierBill"("billDate");

-- CreateIndex
CREATE INDEX "LensSupplierBill_status_idx" ON "LensSupplierBill"("status");

-- CreateIndex
CREATE UNIQUE INDEX "LensSupplierBill_supplierId_invoiceNumber_key" ON "LensSupplierBill"("supplierId", "invoiceNumber");

-- CreateIndex
CREATE UNIQUE INDEX "LensSupplierBill_billNumber_key" ON "LensSupplierBill"("billNumber");

-- CreateIndex
CREATE INDEX "LensSupplierBillPurchase_purchaseId_idx" ON "LensSupplierBillPurchase"("purchaseId");

-- CreateIndex
CREATE UNIQUE INDEX "LensSupplierBillPurchase_billId_purchaseId_key" ON "LensSupplierBillPurchase"("billId", "purchaseId");

-- CreateIndex
CREATE INDEX "LensSupplierPayment_billId_idx" ON "LensSupplierPayment"("billId");

-- CreateIndex
CREATE INDEX "LensSupplierPayment_paymentDate_idx" ON "LensSupplierPayment"("paymentDate");
