-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_InvoiceSettings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "defaultGstRate" REAL NOT NULL DEFAULT 0,
    "defaultPaymentMethod" TEXT NOT NULL DEFAULT 'Cash',
    "paperSize" TEXT NOT NULL DEFAULT 'A4',
    "showPaymentHistory" BOOLEAN NOT NULL DEFAULT true,
    "showPrescriptionPrint" BOOLEAN NOT NULL DEFAULT true,
    "footerText" TEXT NOT NULL DEFAULT 'Thank you for your visit!',
    "termsAndConditions" TEXT NOT NULL DEFAULT '',
    "paymentInstructions" TEXT NOT NULL DEFAULT '',
    "billNumberPrefix" TEXT NOT NULL DEFAULT 'BILL',
    "billNumberFormat" TEXT NOT NULL DEFAULT 'SHORT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_InvoiceSettings" ("billNumberFormat", "billNumberPrefix", "createdAt", "defaultGstRate", "defaultPaymentMethod", "footerText", "id", "paperSize", "paymentInstructions", "showPaymentHistory", "termsAndConditions", "updatedAt") SELECT "billNumberFormat", "billNumberPrefix", "createdAt", "defaultGstRate", "defaultPaymentMethod", "footerText", "id", "paperSize", "paymentInstructions", "showPaymentHistory", "termsAndConditions", "updatedAt" FROM "InvoiceSettings";
DROP TABLE "InvoiceSettings";
ALTER TABLE "new_InvoiceSettings" RENAME TO "InvoiceSettings";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
