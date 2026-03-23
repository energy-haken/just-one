import {prisma} from "../../prisma.js";

export async function applyPointsToPartie(partieId: number, points: number) {
    const partie = await prisma.partie.findUnique({
        where: { id: partieId },
        include: { players: true },
    });

    if (!partie) throw new Error("Partie introuvable");

    return Promise.all(
        partie.players.map((player) =>
            prisma.player.update({
                where: { id: player.id },
                data: { nbPoints: { increment: points } },
            })
        )
    );
}


export async function applyPointsIndice(indiceId: number) {
    const indice = await prisma.indice.findUnique({
        where: { id: indiceId },
    });

    if (!indice || indice.elimine) return;

    await prisma.player.update({
        where: { id: indice.auteurId },
        data: {
            nbPoints: { increment: 1 },
            nbIndiceValide: { increment: 1 },
        },
    });
}