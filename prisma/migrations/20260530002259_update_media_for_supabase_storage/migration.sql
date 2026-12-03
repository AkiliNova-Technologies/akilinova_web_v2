/*
  Warnings:

  - A unique constraint covering the columns `[path]` on the table `MediaAsset` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `path` to the `MediaAsset` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "MediaAsset" ADD COLUMN     "bucket" TEXT NOT NULL DEFAULT 'media',
ADD COLUMN     "path" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "MediaAsset_path_key" ON "MediaAsset"("path");
