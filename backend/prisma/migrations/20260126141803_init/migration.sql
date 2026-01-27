-- CreateTable
CREATE TABLE "Dictionnaire" (
    "id" SERIAL NOT NULL,

    CONSTRAINT "Dictionnaire_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mot" (
    "id" SERIAL NOT NULL,
    "mot" TEXT NOT NULL,
    "carteId" INTEGER,

    CONSTRAINT "Mot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Carte" (
    "id" SERIAL NOT NULL,

    CONSTRAINT "Carte_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Mot_mot_key" ON "Mot"("mot");

-- AddForeignKey
ALTER TABLE "Mot" ADD CONSTRAINT "Mot_carteId_fkey" FOREIGN KEY ("carteId") REFERENCES "Carte"("id") ON DELETE SET NULL ON UPDATE CASCADE;
