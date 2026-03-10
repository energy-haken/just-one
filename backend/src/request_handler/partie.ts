import type { Request, Response } from 'express';
import {prisma} from "../prisma.js";

// =====================
// Créer une partie (Nom, NbJoueurs, Visibilité, Mode de jeu, Présence de Joueurs IA..)
// =====================
export async function create_partie(req: Request, res: Response) {
    const { nomPartie, nbJoueurs, visibility, mode, joueurIa } = req.body;

    const NB_CARTES = 13;
    const TOTAL_MOTS = NB_CARTES * 5;
    const MAX_TRIES = 10;

    if(!nomPartie) {return res.status(400).json({ error: 'nomPartie manquant' });}
    if(nbJoueurs == null) {return res.status(400).json({ error: 'nbJoueurs manquant' });}
    if(visibility == null) {return res.status(400).json({ error: 'visibility manquant' });}
    if(mode == null) {return res.status(400).json({ error: 'mode manquant' });}
    if(joueurIa == null) {return res.status(400).json({ error: 'joueurIa manquant' });}

    try {
        const mots = await prisma.$queryRaw<{ id: number }[]>
            `SELECT id FROM "Mot" ORDER BY RANDOM() LIMIT ${TOTAL_MOTS}`;

        if (mots.length < TOTAL_MOTS) {
            return res.status(500).json({ error: 'Pas assez de mots en base' });
        }

        for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
            const codePartie = Math.floor(10000 + Math.random() * 90000);

            try {
                const newGame = await prisma.partie.create({
                    data: {
                        codePartie,
                        nomPartie,
                        nombreJoueurs: nbJoueurs,
                        mode: Boolean(mode),
                        visibility: Boolean(visibility),
                        iaPlayer: Boolean(joueurIa),
                        pioche: {
                            create: {
                                cartes: {
                                    create: Array.from({ length: NB_CARTES }).map((_, i) => ({
                                        mots: {
                                            connect: mots
                                                .slice(i * 5, i * 5 + 5)
                                                .map(m => ({ id: m.id }))
                                        }
                                    }))
                                }
                            }
                        }
                    }
                });

                return res.status(201).json(newGame);

            } catch (err: any) {
                if (err.code === 'P2002' && err.meta?.target?.includes('codePartie')) {
                    console.warn(`Collision codePartie (${codePartie}), tentative ${attempt}`);
                    continue;
                }
                throw err;
            }
        }

        return res.status(500).json({
            error: 'Impossible de générer un code de partie unique'
        });

    } catch (error: any) {
        console.error('Erreur create_partie:', error);
        return res.status(500).json({
            error: 'Impossible de créer la partie',
            details: error.message
        });
    }
}

// =====================
// Rejoindre une partie (ajoute un joueur si la partie n'est pas pleine)
// Si le joueur est déjà dans la partie, ne fait rien
// =====================
export async function join_game(req: Request, res: Response) {
    const { codePartie, playerId } = req.body;

    if(codePartie == null) {return res.status(400).json({ error: 'codePartie manquant' });}
    if(playerId == null) {return res.status(400).json({ error: 'playerId manquant' });}

    try {
        const partie = await prisma.partie.findUnique({
            where: { codePartie },
            include: { players: true }
        });

        if (!partie) {
            return res.status(404).json({ error: 'Partie introuvable' });
        }

        const player = await prisma.player.findUnique({
            where: { id: playerId }
        });

        if (!player) {
            return res.status(404).json({ error: 'Joueur introuvable' });
        }

        const alreadyInGame = partie.players.some(p => p.id === playerId);

        if (alreadyInGame) {
            return res.status(200).json({
                message: 'Joueur déjà dans la partie',
                codePartie: partie.codePartie,
                joueurs: partie.players.length,
                maxJoueurs: partie.nombreJoueurs
            });
        }

        if (partie.players.length >= partie.nombreJoueurs) {
            return res.status(403).json({ error: 'Partie pleine' });
        }

        const updatedPartie = await prisma.partie.update({
            where: { id: partie.id },
            data: {
                players: {
                    connect: { id: playerId }
                }
            },
            include: { players: true }
        });

        return res.status(200).json({
            message: 'Joueur ajouté à la partie',
            codePartie: updatedPartie.codePartie,
            joueurs: updatedPartie.players.length,
            maxJoueurs: updatedPartie.nombreJoueurs
        });

    } catch (error: any) {
        console.error('Erreur join_game:', error);
        return res.status(500).json({
            error: 'Impossible de rejoindre la partie',
            details: error.message
        });
    }
}

// =====================
// Récupérer toutes les parties (en cours/terminées/...)
// =====================
export async function get_all_games(req: Request, res: Response) {
    const { status, visibility, mode } = req.query;

    try {
        const parties = await prisma.partie.findMany({
            where: {
                status: status ? status as any : undefined,
                visibility: visibility != null ? Boolean(Number(visibility)) : undefined,
                mode: mode != null ? Boolean(Number(mode)) : undefined
            },
            include: {
                players: {
                    select: {
                        id: true,
                        pseudo: true,
                        email:true,
                        role:true
                    }
                }
            },
            orderBy: {
                id: 'desc'
            }
        });

        return res.status(200).json(parties);

    } catch (error: any) {
        console.error('Erreur get_all_games:', error);
        return res.status(500).json({
            error: 'Impossible de récupérer les parties',
            details: error.message
        });
    }
}



// =====================
// Récupérer toutes les parties d'un joueur
// =====================
export async function get_games(req: Request, res: Response) {
    const { playerId } = req.params;

    if(playerId == null) {
        return res.status(400).json({ error: 'playerId manquant' });
    }

    try {
        const player = await prisma.player.findUnique({
            where: { id: Number(playerId) },
            include: {
                parties: {
                    include: {
                        players: {
                            select: {
                                id: true,
                                pseudo: true,
                                email:true,
                                role:true
                            }
                        }
                    },
                    orderBy: {
                        id: 'desc'
                    }
                }
            }
        });

        if (!player) {
            return res.status(404).json({ error: 'Joueur introuvable' });
        }

        return res.status(200).json(player.parties);

    } catch (error: any) {
        console.error('Erreur get_games:', error);
        return res.status(500).json({
            error: 'Impossible de récupérer les parties du joueur',
            details: error.message
        });
    }
}

// =====================
// Récupérer la première carte du Deck
// =====================
export async function get_first_card(req: Request, res: Response) {
    const { codePartie } = req.body;
    if (!codePartie) return res.status(400).json({ error: "codePartie manquant" });

    try {
        const partie = await prisma.partie.findUnique({
            where: { codePartie },
            include: {
                players: true,
                manches: {
                    orderBy: { numero: "asc" },
                    include: {
                        carte: { include: { mots: true } },
                        motMystere: true,
                        indices: true
                    }
                },
            },
        });

        if (!partie) return res.status(404).json({ error: "Partie introuvable" });

        const manche = partie.manches[partie.manches.length - 1];

        if (!manche) {
            return res.status(200).json({ message: "Aucune manche en cours, il faut démarrer la manche", status: "NO_MANCHES" });
        }

        return res.status(200).json({
            numero: manche.numero,
            joueurActif: {
                id: manche.joueurActifId,
                pseudo: partie.players.find(p => p.id === manche.joueurActifId)?.pseudo,
            },
            mots: manche.carte.mots.map(m => ({ id: m.id, mot: m.mot })),
            motChoisi: null,
            indices: manche.indices.map(i => ({ id: i.id, contenu: i.contenu, auteurId: i.auteurId })),
            status: manche.status,
        });

    } catch (err: any) {
        console.error("Erreur get_first_card:", err);
        return res.status(500).json({ error: err.message });
    }
}

// =====================
// Choisir un mot sur la carte affiché (get_first_card)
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
    const { mancheId } = req.body;

    const manche = await prisma.manche.findUnique({
        where: { id: mancheId }
    });

    if (!manche) return res.status(404).json({ error: "Manche introuvable" });

    await prisma.partie.update({
        where: { id: manche.partieId },
        data: { score: { decrement: 1 }}
    });

    return res.json({ message: "Tour passé (-1 point)" });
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
    await eliminateDuplicates(manche.id);

    const validIndices = await prisma.indice.findMany({
        where: { mancheId: manche.id, elimine: false }
    });

    return res.json(validIndices);
}


// =====================
// Valide le mot du devineur par rapport au mot chosie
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

        if (manche.devineurId !== playerId)
            return res.status(403).json({ error: "Tu n'es pas le devineur" });

        if (manche.status !== "DEVINEUR")
            return res.status(400).json({ error: "Ce n'est pas la phase de devination du mot" });

        const correct =
            proposition.toLowerCase().trim() ===
            manche.motMystere?.mot.toLowerCase().trim();

        const points = correct ? 1 : -2;


        await prisma.partie.update({
            where: { id: partie.id },
            data: { score: { increment: points } }
        });

        await prisma.manche.update({
            where: { id: manche.id },
            data: { motPropose: proposition, estCorrect: correct }
        });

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
                // Recharge avec carte et mots
                const mancheComplete = await prisma.manche.findUnique({
                    where: { id: nouvelleManche.id },
                    include: { carte: { include: { mots: true } }, indices: true, motMystere: true }
                });
                return res.json(format_manche_response(mancheComplete, partie.players));
            }

            return res.json({ status: "PARTIE_TERMINEE", score: partie.score });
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
        await prisma.partie.update({ where: { id: partie.id }, data: { status: "TERMINEE" } });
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