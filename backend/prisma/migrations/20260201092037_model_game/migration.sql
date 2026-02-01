-- CreateTable
CREATE TABLE "Deck" (
    "id" SERIAL NOT NULL,

    CONSTRAINT "Deck_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Partie" (
    "id" SERIAL NOT NULL,
    "nomPartie" TEXT NOT NULL,
    "nombreJoueurs" INTEGER NOT NULL,
    "piocheId" INTEGER NOT NULL,
    "mode" BOOLEAN NOT NULL,
    "visibility" BOOLEAN NOT NULL,
    "iaPlayer" BOOLEAN NOT NULL,

    CONSTRAINT "Partie_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CarteToDeck" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CarteToDeck_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CarteToDeck_B_index" ON "_CarteToDeck"("B");

-- AddForeignKey
ALTER TABLE "Partie" ADD CONSTRAINT "Partie_piocheId_fkey" FOREIGN KEY ("piocheId") REFERENCES "Deck"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CarteToDeck" ADD CONSTRAINT "_CarteToDeck_A_fkey" FOREIGN KEY ("A") REFERENCES "Carte"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CarteToDeck" ADD CONSTRAINT "_CarteToDeck_B_fkey" FOREIGN KEY ("B") REFERENCES "Deck"("id") ON DELETE CASCADE ON UPDATE CASCADE;
