-- CreateTable
CREATE TABLE "ShopProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shopName" TEXT NOT NULL,
    "address" TEXT,
    "mobile1" TEXT,
    "mobile2" TEXT,
    "whatsapp1" TEXT,
    "whatsapp2" TEXT,
    "email" TEXT,
    "gstin" TEXT,
    "logoPath" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
