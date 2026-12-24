/*
  Warnings:

  - Added the required column `financialYear` to the `CustomerRegisterReference` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_CustomerRegisterReference" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "customerId" TEXT NOT NULL,
    "financialYear" TEXT NOT NULL,
    "serialNo" INTEGER NOT NULL,
    "orderDate" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CustomerRegisterReference_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_CustomerRegisterReference" ("createdAt", "customerId", "id", "orderDate", "serialNo") SELECT "createdAt", "customerId", "id", "orderDate", "serialNo" FROM "CustomerRegisterReference";
DROP TABLE "CustomerRegisterReference";
ALTER TABLE "new_CustomerRegisterReference" RENAME TO "CustomerRegisterReference";
CREATE INDEX "CustomerRegisterReference_customerId_idx" ON "CustomerRegisterReference"("customerId");
CREATE INDEX "CustomerRegisterReference_orderDate_idx" ON "CustomerRegisterReference"("orderDate");
CREATE UNIQUE INDEX "CustomerRegisterReference_financialYear_serialNo_key" ON "CustomerRegisterReference"("financialYear", "serialNo");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
