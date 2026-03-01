-- CreateEnum
CREATE TYPE "MancheStatus" AS ENUM ('CHOIX_MOT', 'CHOIX_INDICE', 'DEVINEUR', 'TERMINE');

-- AlterTable
ALTER TABLE "Manche" ADD COLUMN     "status" "MancheStatus" NOT NULL DEFAULT 'CHOIX_MOT';
