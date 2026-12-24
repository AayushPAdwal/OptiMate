-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Administrator" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'admin',
    "username" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "recoveryCodeHash" TEXT,
    "passwordChangedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Administrator" ("createdAt", "id", "passwordHash", "recoveryCodeHash", "updatedAt", "username") SELECT "createdAt", "id", "passwordHash", "recoveryCodeHash", "updatedAt", "username" FROM "Administrator";
DROP TABLE "Administrator";
ALTER TABLE "new_Administrator" RENAME TO "Administrator";
CREATE UNIQUE INDEX "Administrator_username_key" ON "Administrator"("username");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
