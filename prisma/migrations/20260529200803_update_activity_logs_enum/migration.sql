/*
  Warnings:

  - Added the required column `module` to the `ActivityLog` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "ActivityLogAction" ADD VALUE 'STATUS_CHANGED';

-- AlterTable
ALTER TABLE "ActivityLog" ADD COLUMN     "ipAddress" TEXT,
ADD COLUMN     "module" TEXT NOT NULL,
ADD COLUMN     "userAgent" TEXT;

-- CreateIndex
CREATE INDEX "ActivityLog_module_idx" ON "ActivityLog"("module");
