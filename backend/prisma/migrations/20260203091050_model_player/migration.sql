-- CreateEnum
CREATE TYPE "PlayerType" AS ENUM ('PLAYER', 'ADMIN', 'IA');

-- CreateTable
CREATE TABLE "Player" (
    "id" SERIAL NOT NULL,
    "pseudo" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "PlayerType" NOT NULL DEFAULT 'PLAYER',
    "nbMotsTrouve" INTEGER NOT NULL,
    "nbIndiceValide" INTEGER NOT NULL,
    "nbVictoires" INTEGER NOT NULL,

    CONSTRAINT "Player_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Player_pseudo_key" ON "Player"("pseudo");

-- CreateIndex
CREATE UNIQUE INDEX "Player_email_key" ON "Player"("email");
