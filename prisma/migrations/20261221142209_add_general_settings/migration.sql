-- CreateTable
CREATE TABLE "GeneralSettings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "dateFormat" TEXT NOT NULL DEFAULT 'DD/MM/YYYY',
    "appointmentDurationMinutes" INTEGER NOT NULL DEFAULT 30,
    "lowStockThreshold" INTEGER NOT NULL DEFAULT 3,
    "dashboardDateRange" TEXT NOT NULL DEFAULT 'THIS_MONTH',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
