import type { Request, Response } from 'express';
import {prisma} from "../../prisma.js";
import {applyPointsIndice, applyPointsToPartie} from "./points.js"
import natural from "natural";

// =====================
// Choisir un mot sur la carte affiché
// =====================
export async function choose_word(req: Request, res: Response) {
    const playerId = Number(req.headers["x-player-id"]);
    const { codePartie, motId } = req.body;

    if (!playerId)
        return res.status(401).json({ error: "Player non authentifié" });

    const partie = await prisma.partie.findUnique({
        where: { codePartie },
        include: { manches: { orderBy: { numero: "asc" } } }
    });

    if (!partie)
        return res.status(404).json({ error: "Partie introuvable" });

    if (!partie.manches || partie.manches.length === 0)
        return res.status(400).json({ error: "Aucune manche trouvée pour cette partie" });

    const manche = partie.manches[partie.manches.length - 1];

    if (!manche)
        return res.status(400).json({ error: "Impossible de récupérer la dernière manche" });

    if (manche.joueurActifId !== playerId)
        return res.status(403).json({ error: "Ce n'est pas ton tour" });

    await prisma.manche.update({
        where: { id: manche.id },
        data: { motMystereId: motId, status: "CHOIX_INDICE" }
    });

    return res.json({ message: "Mot choisi avec succès" });
}

async function eliminateDuplicates(mancheId: number) {
    const indices = await prisma.indice.findMany({
        where: { mancheId }
    });

    const map = new Map<string, number[]>();

    indices.forEach(i => {
        const key = i.contenu.trim().toLowerCase();
        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(i.id);
    });

    for (const ids of map.values()) {
        if (ids.length > 1) {
            await prisma.indice.updateMany({
                where: { id: { in: ids }},
                data: { elimine: true }
            });
        }
    }
}


// =====================
// Passer le tour (joueur devinant)
// A update avec les phases de manches
// =====================
export async function skip_turn(req: Request, res: Response) {
    const { codePartie } = req.body;

    if (!codePartie) return res.status(400).json({ error: "codePartie manquant" });

    try {
        const partie = await prisma.partie.findUnique({
            where: { codePartie },
            include: {
                manches: { orderBy: { id: "desc" }, take: 1 }
            }
        });

        if (!partie || !partie.manches.length)
            return res.status(404).json({ error: "Manche introuvable" });

        const manche = partie.manches[0];

        if (!manche) {
            return res.status(400).json({ error: "Manche introuvable" });
        }

        if (manche.status !== "DEVINEUR")
            return res.status(400).json({ error: "Ce n'est pas la phase de devination" });

        await prisma.manche.update({
            where: { id: manche.id },
            data: { status: "TERMINE", motPropose: null, estCorrect: false }
        });

        // -1 sur les points des joueurs (pénalité skip)
        await applyPointsToPartie(partie.id, -1);

        return res.json({ message: "Tour passé, manche terminée" });

    } catch (err: any) {
        console.error("Erreur skip_turn:", err);
        return res.status(500).json({ error: "Erreur serveur" });
    }
}


export async function choose_indice(req: Request, res: Response) {
    const playerId = Number(req.headers["x-player-id"]);
    const { codePartie, indice } = req.body;

    if (!playerId) return res.status(401).json({ error: "Player non authentifié" });
    if (!indice || !codePartie) return res.status(400).json({ error: "Données manquantes" });

    const partie = await prisma.partie.findUnique({
        where: { codePartie },
        include: { manches: { orderBy: { numero: "asc" } } }
    });

    if (!partie || !partie.manches.length) return res.status(404).json({ error: "Manche introuvable" });

    const manche = partie.manches[partie.manches.length - 1];

    if (!manche) {
        return res.status(400).json({ error: "Manche introuvable" });
    }

    if (manche.devineurId === playerId)
        return res.status(403).json({ error: "Le devineur ne peut pas donner d'indice" });

    const newIndice = await prisma.indice.create({
        data: {
            contenu: indice.toLowerCase(),
            auteurId: playerId,
            mancheId: manche.id
        }
    });
    console.log("Nouvel indice créé :", newIndice);
    return res.json(newIndice);
}



// =====================
// Verifie que l'indice choisie est valide (=/ mot_choisie, =/ d'un autre indice, ..)
// A update pour tous les checks possible
// =====================
export async function check_indice(req: Request, res: Response) {
    const { codePartie } = req.body;
    if (!codePartie) return res.status(400).json({ error: "codePartie manquant" });

    const partie = await prisma.partie.findUnique({
        where: { codePartie },
        include: { manches: { orderBy: { numero: "asc" }, take: 1, include: { indices: true } } }
    });

    if (!partie || !partie.manches.length) return res.status(404).json({ error: "Manche introuvable" });

    const manche = partie.manches[0];
    if (!manche) {
        return res.status(400).json({ error: "Manche introuvable" });
    }
    await eliminateDuplicates(manche.id);

    const validIndices = await prisma.indice.findMany({
        where: { mancheId: manche.id, elimine: false }
    });



    return res.json(validIndices);
}

export async function eliminateIndice(mancheId: number) {
    /*
    const indices = await prisma.indice.findMany({
        where: { mancheId }
    });
    */

    const indicesTest = [{id:1 , contenu:"Rature", elimine:Boolean(0)} ,{id:2 , contenu:"non valide", elimine:Boolean(0)}, {id:3 , contenu:"Voiture", elimine:Boolean(0)}]

    for (const indice of indicesTest) {
        const multipleWords = indice.contenu.split(' ' )
        console.log(multipleWords)
        if (multipleWords.length !=1 ) indice.elimine = true;
        const motChercheTest = {id:1 , mot:"Voiture"}
        const distance = natural.LevenshteinDistance(indice.contenu.toLowerCase(), motChercheTest.mot.toLowerCase());
        console.log(distance)
        if(distance < 3){
            
        }


    }
}


// =====================
// Valide le mot du devineur par rapport au mot choisi
// =====================
export async function check_valid_word(req: Request, res: Response) {
    const playerId = Number(req.headers["x-player-id"]);
    const { codePartie, proposition } = req.body;

    if (!playerId) return res.status(401).json({ error: "Player non authentifié" });

    try {
        const partie = await prisma.partie.findUnique({
            where: { codePartie },
            include: {
                manches: {
                    orderBy: { id: "desc" },
                    take: 1,
                    include: { motMystere: true }
                }
            }
        });

        if (!partie || !partie.manches.length)
            return res.status(404).json({ error: "Manche introuvable" });

        const manche = partie.manches[0];

        if (!manche) {
            return res.status(400).json({ error: "Manche introuvable" });
        }

        if (manche.devineurId !== playerId)
            return res.status(403).json({ error: "Tu n'es pas le devineur" });

        if (manche.status !== "DEVINEUR")
            return res.status(400).json({ error: "Ce n'est pas la phase de devination du mot" });

        const correct =
            proposition.toLowerCase().trim() ===
            manche.motMystere?.mot.toLowerCase().trim();

        const points = correct ? 1 : -2;

        if (correct) {
            await prisma.partie.update({
                where: { id: partie.id },
                data: { score: { increment: 1 } }
            });
        }

        await prisma.manche.update({
            where: { id: manche.id },
            data: { motPropose: proposition, estCorrect: correct }
        });

        await applyPointsToPartie(partie.id, points);

        if (correct) {
            await prisma.player.update({
                where: { id: playerId },
                data: { nbMotsTrouve: { increment: 1 } },
            });
        }


        if (!correct) {
            await prisma.manche.update({
                where: { id: manche.id },
                data: { status: "TERMINE" }
            });

            await prisma.manche.create({
                data: {
                    numero: manche.numero + 1,
                    status: "TERMINE",
                    partie:      { connect: { id: partie.id } },
                    carte:       { connect: { id: manche.carteId } },
                    joueurActif: { connect: { id: manche.joueurActifId } },
                    devineurId:  manche.devineurId,
                }
            });
        }

        return res.json({ correct, points });

    } catch (err) {
        console.error("Erreur check_valid_word:", err);
        return res.status(500).json({ error: "Erreur validation" });
    }
}

// =====================
// Récupérer la manche en cours ou créer la première si possible
// =====================
export async function get_manche(req: Request, res: Response) {
    const { codePartie } = req.body;
    if (!codePartie) return res.status(400).json({ error: "codePartie manquant" });

    try {
        const partie = await prisma.partie.findUnique({
            where: { codePartie },
            include: {
                players: true,
                manches: {
                    orderBy: { id: "asc" },
                    include: {
                        carte: { include: { mots: true } },
                        indices: true,
                        motMystere: true,
                    }
                },
                pioche: { include: { cartes: true } },
            }
        });

        if (!partie) return res.status(404).json({ error: "Partie introuvable" });

        // Creation de la premiere manche
        if (!partie.manches.length) {
            const mancheCree = await start_manche_if_ready(codePartie);
            if (!mancheCree) return res.json({
                status: "WAITING_PLAYERS",
                message: `En attente des joueurs (${partie.players.length}/${partie.nombreJoueurs})`
            });
            return res.json(format_manche_response(mancheCree, partie.players));
        }

        let manche = partie.manches[partie.manches.length - 1];
        if (!manche) {
            return res.status(400).json({ error: "Manche introuvable" });
        }
        // console.log("manche retournée id:", manche.id, "| nb indices:", manche.indices.length);
        //  console.log("toutes les manches:", partie.manches.map(m => ({ id: m.id, status: m.status, numero: m.numero })));

        if (manche.status === "CHOIX_INDICE") {

            const indicesFrais = await prisma.indice.findMany({
                where: { mancheId: manche.id }
            });

            const playersToGiveIndice = partie.players.filter(p => p.id !== manche.devineurId);


            const indicesParJoueur = partie.nombreJoueurs <= 4 ? 2 : 1;
            const indicesRequis = playersToGiveIndice.length * indicesParJoueur;

            const uniqueByPlayer = new Map<number, any[]>();
            indicesFrais
                .filter(i => !i.elimine)
                .forEach(i => {
                    if (!uniqueByPlayer.has(i.auteurId)) uniqueByPlayer.set(i.auteurId, []);
                    uniqueByPlayer.get(i.auteurId)!.push(i);
                });

            // Vérifie que chaque joueur a donné assez d'indices
            const tousOntDonne = playersToGiveIndice.every(p =>
                (uniqueByPlayer.get(p.id)?.length ?? 0) >= indicesParJoueur
            );

            const totalIndices = [...uniqueByPlayer.values()].flat().length;
            console.log(`Manche ${manche.id}: ${totalIndices}/${indicesRequis} indices reçus`);

            if (tousOntDonne) {
                await eliminateDuplicates(manche.id);

                // Récupère les indices valides après élimination
                const indicesValides = await prisma.indice.findMany({
                    where: { mancheId: manche.id, elimine: false }
                });

                // Donne les points une seule fois au passage en DEVINEUR
                await Promise.all(indicesValides.map(indice => applyPointsIndice(indice.id)));

                await prisma.manche.update({
                    where: { id: manche.id },
                    data: { status: "DEVINEUR" }
                });
                manche.status = "DEVINEUR";
                manche.indices = await prisma.indice.findMany({ where: { mancheId: manche.id } });
            } else {
                manche.indices = indicesFrais;
            }
        }


        if (manche.status === "DEVINEUR" && manche.motPropose !== null) {
            await prisma.manche.update({
                where: { id: manche.id },
                data: { status: "TERMINE" }
            });
            manche.status = "TERMINE";
        }


        if (manche.status === "TERMINE") {
            const nouvelleManche = await start_manche_if_ready(codePartie);

            if (nouvelleManche) {
                const mancheComplete = await prisma.manche.findUnique({
                    where: { id: nouvelleManche.id },
                    include: { carte: { include: { mots: true } }, indices: true, motMystere: true }
                });

                if (!mancheComplete)
                    return res.status(404).json({ error: "Manche complète introuvable" });

                return res.json(format_manche_response(mancheComplete, partie.players));
            }

            const partieFinal = await prisma.partie.findUnique({
                where: { id: partie.id }
            });

            const scoreFinal = partieFinal?.score ?? 0;
            const victoire = scoreFinal > 6;

            // partie.status = celui chargé AVANT start_manche_if_ready
            // donc encore EN_COURS si c'est la première fois qu'on arrive ici
            if (partie.status === "EN_COURS") {
                await prisma.partie.update({
                    where: { id: partie.id },
                    data: { status: "TERMINE" }
                });

                if (victoire) {
                    await Promise.all(
                        partie.players.map(player =>
                            prisma.player.update({
                                where: { id: player.id },
                                data: { nbVictoires: { increment: 1 } }
                            })
                        )
                    );
                }
            }

            return res.json({
                status: "PARTIE_TERMINEE",
                score: scoreFinal,
                scoreMax: 13,
                victoire,
                message: victoire
                    ? `Victoire ! Vous avez terminé avec ${scoreFinal}/13`
                    : `Défaite. Vous avez terminé avec ${scoreFinal}/13`
            });
        }

        return res.json(format_manche_response(manche, partie.players));

    } catch (err: any) {
        console.error("Erreur get_manche:", err);
        return res.status(500).json({ error: "Erreur interne", details: err.message });
    }
}


function format_manche_response(manche: any, players: any[]) {
    return {
        numero: manche.numero,
        joueurActif: {
            id: manche.joueurActifId,
            pseudo: players.find(p => p.id === manche.joueurActifId)?.pseudo
        },
        devineur: {
            id: manche.devineurId,
            pseudo: players.find(p => p.id === manche.devineurId)?.pseudo
        },
        mots: manche.carte?.mots?.map((m: any) => ({ id: m.id, mot: m.mot })) || [],
        motChoisi: manche.motMystere ? { id: manche.motMystere.id, mot: manche.motMystere.mot } : null,
        indices: manche.indices?.map((i: any) => ({
            id: i.id, contenu: i.contenu, auteurId: i.auteurId, elimine: i.elimine
        })) || [],
        players: players.map(p => ({ id: p.id, pseudo: p.pseudo })),
        nombreJoueurs: players.length,
        status: manche.status
    };
}
export async function start_manche_if_ready(codePartie: number) {
    const partie = await prisma.partie.findUnique({
        where: { codePartie },
        include: {
            players: true,
            manches: { orderBy: { numero: "asc" } },
            pioche: { include: { cartes: true } }
        }
    });

    if (!partie) throw new Error("Partie introuvable");


    if (partie.players.length < partie.nombreJoueurs) {
        return null;
    }

    const mancheEnCours = partie.manches.find(m => m.status !== "TERMINE");
    // console.log("start_manche_if_ready - mancheEnCours:", mancheEnCours?.id, mancheEnCours?.status);
    //  console.log("start_manche_if_ready - toutes manches:", partie.manches.map(m => ({ id: m.id, status: m.status, numero: m.numero })));
    if (mancheEnCours) return mancheEnCours;

    const mancheNumero = partie.manches.length;
    if (mancheNumero >= partie.pioche.cartes.length) {
        await prisma.partie.update({ where: { id: partie.id }, data: { status: "TERMINE" } });
        return null;
    }

    const carte = partie.pioche.cartes[mancheNumero];
    const index         = mancheNumero % partie.players.length;
    const devineurIndex = (mancheNumero + 1) % partie.players.length;
    const joueurActif   = partie.players[index];
    const devineur      = partie.players[devineurIndex];


    const alreadyExists = await prisma.manche.findFirst({
        where: { partieId: partie.id, status: { not: "TERMINE" } }
    });
    if (alreadyExists) return alreadyExists;
    // console.log("CREATION manche", mancheNumero + 1, "- stack:", new Error().stack?.split('\n')[2]);

    try {
        return await prisma.manche.create({
            data: {
                numero: mancheNumero + 1,
                status: "CHOIX_MOT",
                partie:       { connect: { id: partie.id } },
                carte:        { connect: { id: carte.id } },
                joueurActif:  { connect: { id: joueurActif.id } },
                devineurId:   devineur.id
            }
        });
    } catch (err: any) {
        //  une autre requête a déjà créé cette manche
        if (err.code === "P2002") {
            const existing = await prisma.manche.findFirst({
                where: { partieId: partie.id, status: { not: "TERMINE" } }
            });
            return existing;
        }
        throw err;
    }
}
