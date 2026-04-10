import type { Request, Response } from 'express';
import {prisma} from "../../prisma.js";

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
// Rejoindre une partie publique aléatoire
// =====================
export async function join_random_game(req: Request, res: Response) {
    const { playerId } = req.body;

    if (playerId == null) {
        return res.status(400).json({ error: 'playerId manquant' });
    }

    try {
        const parties = await prisma.partie.findMany({
            where: {
                visibility: true,
                status: 'EN_COURS', // adapte selon ton enum Prisma
            },
            include: { players: true }
        });

        const disponibles = parties.filter(p =>
            p.players.length < p.nombreJoueurs &&
            !p.players.some(pl => pl.id === playerId)
        );

        if (disponibles.length === 0) {
            return res.status(404).json({ error: 'Aucune partie publique disponible' });
        }

        const partie = disponibles[Math.floor(Math.random() * disponibles.length)];

        const updatedPartie = await prisma.partie.update({
            where: { id: partie.id },
            data: {
                players: { connect: { id: playerId } }
            },
            include: { players: true }
        });

        return res.status(200).json({
            message: 'Joueur ajouté à une partie aléatoire',
            codePartie: updatedPartie.codePartie,
            joueurs: updatedPartie.players.length,
            maxJoueurs: updatedPartie.nombreJoueurs
        });

    } catch (error: any) {
        console.error('Erreur join_random_game:', error);
        return res.status(500).json({
            error: 'Impossible de rejoindre une partie aléatoire',
            details: error.message
        });
    }
}


