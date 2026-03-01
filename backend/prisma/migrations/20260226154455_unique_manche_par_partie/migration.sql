/*
  Warnings:

  - A unique constraint covering the columns `[partieId,numero]` on the table `Manche` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Manche_partieId_numero_key" ON "Manche"("partieId", "numero");
