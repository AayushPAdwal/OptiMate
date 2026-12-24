-- CreateTable
CREATE TABLE "InvoiceSettings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "defaultGstRate" REAL NOT NULL DEFAULT 0,
    "defaultPaymentMethod" TEXT NOT NULL DEFAULT 'Cash',
    "paperSize" TEXT NOT NULL DEFAULT 'A4',
    "showPaymentHistory" BOOLEAN NOT NULL DEFAULT true,
    "footerText" TEXT NOT NULL DEFAULT 'Thank you for your visit!',
    "termsAndConditions" TEXT NOT NULL DEFAULT '',
    "paymentInstructions" TEXT NOT NULL DEFAULT '',
    "billNumberPrefix" TEXT NOT NULL DEFAULT 'BILL',
    "billNumberFormat" TEXT NOT NULL DEFAULT 'SHORT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
