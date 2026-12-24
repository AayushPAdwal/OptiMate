
import Database from "better-sqlite3";
import { app, BrowserWindow, dialog, type IpcMain } from "electron";
import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";

function createTimestamp() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
    "-",
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0"),
  ].join("");
}

export function registerDataManagementHandlers(
  ipcMain: IpcMain,
  databasePath: string,
  disconnectDatabase: () => Promise<void>,
  reconnectDatabase: () => Promise<void> | void
) {
  // CREATE DATABASE BACKUP
  ipcMain.handle("dataManagement:createBackup", async () => {
    let source: Database.Database | null = null;

    try {
      const defaultFileName =
        `OptiMate-Backup-${createTimestamp()}.db`;

      const result = await dialog.showSaveDialog({
        title: "Save OptiMate Database Backup",
        defaultPath: defaultFileName,
        buttonLabel: "Create Backup",
        filters: [
          { name: "SQLite Database", extensions: ["db"] },
        ],
      });

      if (result.canceled || !result.filePath) {
        return {
          success: false,
          cancelled: true,
          message: "Backup cancelled.",
        };
      }

      const destinationPath = resolve(result.filePath);

      if (
        destinationPath.toLowerCase() ===
        resolve(databasePath).toLowerCase()
      ) {
        return {
          success: false,
          cancelled: false,
          message: "The backup cannot overwrite the active database.",
        };
      }

      source = new Database(databasePath, {
        readonly: true,
        fileMustExist: true,
      });

      await source.backup(destinationPath);

      return {
        success: true,
        cancelled: false,
        filePath: destinationPath,
        message: "Database backup created successfully.",
      };
    } catch (error) {
      console.error("Database backup failed:", error);

      return {
        success: false,
        cancelled: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to create database backup.",
      };
    } finally {
      source?.close();
    }
  });

  // RESTORE DATABASE BACKUP
  ipcMain.handle("dataManagement:restoreBackup", async () => {
    let selectedDatabase: Database.Database | null = null;
    let currentDatabase: Database.Database | null = null;
    let restoreDatabase: Database.Database | null = null;

    let databaseDisconnected = false;
    let safetyBackupPath = "";

    try {
      // 1. Select backup.
      const selection = await dialog.showOpenDialog({
        title: "Select OptiMate Database Backup",
        properties: ["openFile"],
        filters: [
          { name: "SQLite Database", extensions: ["db"] },
        ],
      });

      if (selection.canceled || !selection.filePaths[0]) {
        return {
          success: false,
          cancelled: true,
          message: "Restore cancelled.",
        };
      }

      const backupPath = resolve(selection.filePaths[0]);
      const activePath = resolve(databasePath);

      if (
        backupPath.toLowerCase() ===
        activePath.toLowerCase()
      ) {
        throw new Error(
          "You cannot restore the active database file."
        );
      }

      // 2. Validate backup.
      selectedDatabase = new Database(backupPath, {
        readonly: true,
        fileMustExist: true,
      });

      const integrity = selectedDatabase.pragma(
        "integrity_check"
      ) as Array<{ integrity_check: string }>;

      if (integrity[0]?.integrity_check !== "ok") {
        throw new Error(
          "The selected backup failed SQLite integrity validation."
        );
      }

      const tables = selectedDatabase
        .prepare(
          "SELECT name FROM sqlite_master WHERE type = 'table'"
        )
        .all() as Array<{ name: string }>;

      const hasCustomerTable = tables.some(
        (table) => table.name.toLowerCase() === "customer"
      );

      if (!hasCustomerTable) {
        throw new Error(
          "This file does not appear to contain an OptiMate database."
        );
      }

      selectedDatabase.close();
      selectedDatabase = null;

      // 3. Confirmation.
      const confirmation = await dialog.showMessageBox({
        type: "warning",
        title: "Confirm Database Restoration",
        message: "Are you sure you want to restore this backup?",
        detail:
          "Your current database will be replaced. " +
          "A safety backup will be created first. " +
          "The application window will reload after restoration.",
        buttons: ["Restore Database", "Cancel"],
        defaultId: 1,
        cancelId: 1,
        noLink: true,
      });

      if (confirmation.response !== 0) {
        return {
          success: false,
          cancelled: true,
          message: "Restore cancelled.",
        };
      }

      // 4. Create safety backup.
      const backupFolder = join(
        app.getPath("userData"),
        "database-backups"
      );

      await mkdir(backupFolder, { recursive: true });

      safetyBackupPath = join(
        backupFolder,
        `OptiMate-Pre-Restore-${createTimestamp()}.db`
      );

      currentDatabase = new Database(activePath, {
        readonly: true,
        fileMustExist: true,
      });

      await currentDatabase.backup(safetyBackupPath);

      currentDatabase.close();
      currentDatabase = null;

      // 5. Disconnect Prisma.
      await disconnectDatabase();
      databaseDisconnected = true;

      // 6. Restore using SQLite backup API.
      restoreDatabase = new Database(backupPath, {
        readonly: true,
        fileMustExist: true,
      });

      await restoreDatabase.backup(activePath);

      restoreDatabase.close();
      restoreDatabase = null;

      // 7. Verify restored database.
      const verificationDatabase = new Database(activePath, {
        readonly: true,
        fileMustExist: true,
      });

      try {
        const verification = verificationDatabase.pragma(
          "integrity_check"
        ) as Array<{ integrity_check: string }>;

        if (verification[0]?.integrity_check !== "ok") {
          throw new Error(
            "Restored database failed integrity validation."
          );
        }
      } finally {
        verificationDatabase.close();
      }

      // 8. Reconnect Prisma.
      await reconnectDatabase();
      databaseDisconnected = false;

      console.log(
        "OptiMate database restored and verified successfully."
      );

      // 9. Reload all application windows.
      for (const window of BrowserWindow.getAllWindows()) {
        if (!window.isDestroyed()) {
          window.webContents.reload();
        }
      }

      return {
        success: true,
        cancelled: false,
        message:
          "Database restored successfully. OptiMate has reloaded.",
        safetyBackupPath,
      };
    } catch (error) {
      console.error("Database restoration failed:", error);

      // 10. Roll back using the safety backup if necessary.
      if (databaseDisconnected && safetyBackupPath) {
        try {
          restoreDatabase?.close();
          restoreDatabase = null;

          const safetyDatabase = new Database(safetyBackupPath, {
            readonly: true,
            fileMustExist: true,
          });

          try {
            await safetyDatabase.backup(resolve(databasePath));
          } finally {
            safetyDatabase.close();
          }

          await reconnectDatabase();
          databaseDisconnected = false;

          console.log(
            "Original database successfully restored from safety backup."
          );
        } catch (rollbackError) {
          console.error(
            "CRITICAL: Database rollback failed:",
            rollbackError
          );

          return {
            success: false,
            cancelled: false,
            message:
              "Restore failed and automatic rollback also failed. " +
              "Your safety backup is located at: " +
              safetyBackupPath,
            safetyBackupPath,
          };
        }
      }

      return {
        success: false,
        cancelled: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to restore database backup.",
        safetyBackupPath: safetyBackupPath || undefined,
      };
    } finally {
      selectedDatabase?.close();
      currentDatabase?.close();
      restoreDatabase?.close();
    }
  });


  // CHECK DATABASE INTEGRITY
  ipcMain.handle("dataManagement:checkIntegrity", async () => {
    let database: Database.Database | null = null;

    try {
      database = new Database(databasePath, {
        readonly: true,
        fileMustExist: true,
      });

      // 1. Check SQLite database integrity.
      const integrityResults = database.pragma(
        "integrity_check"
      ) as Array<{ integrity_check: string }>;

      const integrityMessages = integrityResults.map(
        (result) => result.integrity_check
      );

      const integrityPassed =
        integrityMessages.length === 1 &&
        integrityMessages[0] === "ok";

      // 2. Check foreign key relationships.
      const foreignKeyErrors = database.pragma(
        "foreign_key_check"
      ) as Array<Record<string, unknown>>;

      const foreignKeysPassed =
        foreignKeyErrors.length === 0;

      // 3. Check essential application table.
      const tables = database
        .prepare(
          "SELECT name FROM sqlite_master WHERE type = 'table'"
        )
        .all() as Array<{ name: string }>;

      const hasCustomerTable = tables.some(
        (table) =>
          table.name.toLowerCase() === "customer"
      );

      const tablesPassed = hasCustomerTable;

      // 4. Return complete results.
      const success =
        integrityPassed &&
        foreignKeysPassed &&
        tablesPassed;

      return {
        success,
        checkedAt: new Date().toISOString(),

        databaseAccessible: true,

        integrity: {
          passed: integrityPassed,
          messages: integrityMessages,
        },

        foreignKeys: {
          passed: foreignKeysPassed,
          errorCount: foreignKeyErrors.length,
          errors: foreignKeyErrors,
        },

        tables: {
          passed: tablesPassed,
          total: tables.length,
          customerTableFound: hasCustomerTable,
        },

        message: success
          ? "Database integrity check passed. Your database is healthy."
          : "Database integrity check found issues. Please review the results.",
      };
    } catch (error) {
      console.error("Database integrity check failed:", error);

      return {
        success: false,
        checkedAt: new Date().toISOString(),
        databaseAccessible: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to check database integrity.",
      };
    } finally {
      database?.close();
    }
  });

}
