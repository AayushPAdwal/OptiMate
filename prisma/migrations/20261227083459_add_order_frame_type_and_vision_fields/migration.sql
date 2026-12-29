-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN "frameType" TEXT;
ALTER TABLE "OrderItem" ADD COLUMN "visionLeft" TEXT;
ALTER TABLE "OrderItem" ADD COLUMN "visionRight" TEXT;

-- AlterTable
ALTER TABLE "Prescription" ADD COLUMN "visionLeft" TEXT;
ALTER TABLE "Prescription" ADD COLUMN "visionRight" TEXT;
