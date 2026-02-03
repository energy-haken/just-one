-- CreateTable
CREATE TABLE "_PartieToPlayer" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PartieToPlayer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_PartieToPlayer_B_index" ON "_PartieToPlayer"("B");

-- AddForeignKey
ALTER TABLE "_PartieToPlayer" ADD CONSTRAINT "_PartieToPlayer_A_fkey" FOREIGN KEY ("A") REFERENCES "Partie"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PartieToPlayer" ADD CONSTRAINT "_PartieToPlayer_B_fkey" FOREIGN KEY ("B") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;
