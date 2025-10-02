/*
  Warnings:

  - You are about to drop the column `desc` on the `Idea` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Idea" DROP COLUMN "desc",
ADD COLUMN     "content" TEXT;
