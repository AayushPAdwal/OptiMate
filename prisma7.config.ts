import { defineConfig } from "prisma/config";

const databaseUrl = (
  globalThis as {
    process?: {
      env?: {
        DATABASE_URL?: string;
      };
    };
  }
).process?.env?.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: databaseUrl ?? "file:./dev.db",
  },
});