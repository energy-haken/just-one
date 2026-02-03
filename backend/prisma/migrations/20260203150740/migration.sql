-- CreateEnum
CREATE TYPE "PartieStatus" AS ENUM ('EN_COURS', 'TERMINE');

-- AlterTable
ALTER TABLE "Partie" ADD COLUMN     "status" "PartieStatus" NOT NULL DEFAULT 'EN_COURS';
