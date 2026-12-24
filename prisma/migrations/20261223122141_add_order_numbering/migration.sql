-- CreateTable
CREATE TABLE "OrderNumberSettings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "prefix" TEXT NOT NULL DEFAULT 'ORD',
    "numberDigits" INTEGER NOT NULL DEFAULT 4,
    "startingNumber" INTEGER NOT NULL DEFAULT 1,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "OrderNumberSequence" (
    "financialYear" TEXT NOT NULL PRIMARY KEY,
    "nextNumber" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
