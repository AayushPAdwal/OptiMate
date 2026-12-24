-- CreateTable
CREATE TABLE "Laboratory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "contactPerson" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "address" TEXT,
    "notes" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "LaboratoryJob" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "jobNumber" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "orderItemId" TEXT,
    "laboratoryId" TEXT NOT NULL,
    "sentDate" DATETIME,
    "expectedReturnDate" DATETIME,
    "receivedDate" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "labCharges" REAL NOT NULL DEFAULT 0,
    "notes" TEXT,
    "qualityCheckNotes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LaboratoryJob_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "SpectacleOrder" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "LaboratoryJob_orderItemId_fkey" FOREIGN KEY ("orderItemId") REFERENCES "OrderItem" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "LaboratoryJob_laboratoryId_fkey" FOREIGN KEY ("laboratoryId") REFERENCES "Laboratory" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LaboratoryJobHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "laboratoryJobId" TEXT NOT NULL,
    "previousStatus" TEXT,
    "newStatus" TEXT NOT NULL,
    "remarks" TEXT,
    "changedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "LaboratoryJobHistory_laboratoryJobId_fkey" FOREIGN KEY ("laboratoryJobId") REFERENCES "LaboratoryJob" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Laboratory_name_idx" ON "Laboratory"("name");

-- CreateIndex
CREATE INDEX "Laboratory_isActive_idx" ON "Laboratory"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "LaboratoryJob_jobNumber_key" ON "LaboratoryJob"("jobNumber");

-- CreateIndex
CREATE INDEX "LaboratoryJob_orderId_idx" ON "LaboratoryJob"("orderId");

-- CreateIndex
CREATE INDEX "LaboratoryJob_orderItemId_idx" ON "LaboratoryJob"("orderItemId");

-- CreateIndex
CREATE INDEX "LaboratoryJob_laboratoryId_idx" ON "LaboratoryJob"("laboratoryId");

-- CreateIndex
CREATE INDEX "LaboratoryJob_status_idx" ON "LaboratoryJob"("status");

-- CreateIndex
CREATE INDEX "LaboratoryJob_sentDate_idx" ON "LaboratoryJob"("sentDate");

-- CreateIndex
CREATE INDEX "LaboratoryJob_expectedReturnDate_idx" ON "LaboratoryJob"("expectedReturnDate");

-- CreateIndex
CREATE INDEX "LaboratoryJobHistory_laboratoryJobId_idx" ON "LaboratoryJobHistory"("laboratoryJobId");

-- CreateIndex
CREATE INDEX "LaboratoryJobHistory_changedAt_idx" ON "LaboratoryJobHistory"("changedAt");
