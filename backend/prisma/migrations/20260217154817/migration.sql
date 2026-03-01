-- DropForeignKey
ALTER TABLE "Manche" DROP CONSTRAINT "Manche_motMystereId_fkey";

-- AlterTable
ALTER TABLE "Manche" ALTER COLUMN "motMystereId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Manche" ADD CONSTRAINT "Manche_motMystereId_fkey" FOREIGN KEY ("motMystereId") REFERENCES "Mot"("id") ON DELETE SET NULL ON UPDATE CASCADE;
