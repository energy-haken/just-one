-- AlterTable
ALTER TABLE "Partie" ADD COLUMN     "score" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "Manche" (
    "id" SERIAL NOT NULL,
    "partieId" INTEGER NOT NULL,
    "carteId" INTEGER NOT NULL,
    "motMystereId" INTEGER NOT NULL,
    "joueurActifId" INTEGER NOT NULL,
    "motPropose" TEXT,
    "estCorrect" BOOLEAN,
    "numero" INTEGER NOT NULL,

    CONSTRAINT "Manche_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Indice" (
    "id" SERIAL NOT NULL,
    "contenu" TEXT NOT NULL,
    "elimine" BOOLEAN NOT NULL DEFAULT false,
    "auteurId" INTEGER NOT NULL,
    "mancheId" INTEGER NOT NULL,

    CONSTRAINT "Indice_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Manche" ADD CONSTRAINT "Manche_partieId_fkey" FOREIGN KEY ("partieId") REFERENCES "Partie"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Manche" ADD CONSTRAINT "Manche_carteId_fkey" FOREIGN KEY ("carteId") REFERENCES "Carte"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Manche" ADD CONSTRAINT "Manche_motMystereId_fkey" FOREIGN KEY ("motMystereId") REFERENCES "Mot"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Manche" ADD CONSTRAINT "Manche_joueurActifId_fkey" FOREIGN KEY ("joueurActifId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Indice" ADD CONSTRAINT "Indice_auteurId_fkey" FOREIGN KEY ("auteurId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Indice" ADD CONSTRAINT "Indice_mancheId_fkey" FOREIGN KEY ("mancheId") REFERENCES "Manche"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
