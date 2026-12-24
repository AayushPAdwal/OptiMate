-- CreateTable
CREATE TABLE "CustomerRegisterReference" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "customerId" TEXT NOT NULL,
    "serialNo" INTEGER NOT NULL,
    "orderDate" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CustomerRegisterReference_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "CustomerRegisterReference_serialNo_key" ON "CustomerRegisterReference"("serialNo");

-- CreateIndex
CREATE INDEX "CustomerRegisterReference_customerId_idx" ON "CustomerRegisterReference"("customerId");

-- CreateIndex
CREATE INDEX "CustomerRegisterReference_orderDate_idx" ON "CustomerRegisterReference"("orderDate");
