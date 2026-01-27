/*
  Warnings:

  - A unique constraint covering the columns `[nom]` on the table `Dictionnaire` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `nom` to the `Dictionnaire` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Dictionnaire" ADD COLUMN     "nom" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Dictionnaire_nom_key" ON "Dictionnaire"("nom");
