/*
  Warnings:

  - A unique constraint covering the columns `[codePartie]` on the table `Partie` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `codePartie` to the `Partie` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Partie" ADD COLUMN     "codePartie" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Partie_codePartie_key" ON "Partie"("codePartie");
