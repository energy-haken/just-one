/*
  Warnings:

  - Added the required column `dictionnaireId` to the `Mot` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Mot" ADD COLUMN     "dictionnaireId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Mot" ADD CONSTRAINT "Mot_dictionnaireId_fkey" FOREIGN KEY ("dictionnaireId") REFERENCES "Dictionnaire"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
