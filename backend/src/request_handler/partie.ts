import type { Request, Response } from 'express';
import {prisma} from "../prisma.js";

// =====================
// Créer une partie (Nom, NbJoueurs, Visibilité, Mode de jeu, Présence de Joueurs IA..)
// =====================
export async function create_partie(req: Request, res: Response) {
    const {nomPartie, nbJoueurs, visibility, mode, joueurIa} = req.body;

    const NB_CARTES = 13;
    const TOTAL_MOTS = NB_CARTES * 5;

    if (!nomPartie) {return res.status(400).json({error: 'nomPartie manquant'});}
    if(!nbJoueurs) {return res.status(400).json({error: 'nbJoueurs manquant'});}
    if(!visibility == null) {return res.status(400).json({error: 'visibility manquant'});}
    if(!mode == null) {return res.status(400).json({error: 'mode manquant'});}
    if(joueurIa == null) {return res.status(400).json({error: 'joueur Ia manquant'});}

    try{
        const mots = await prisma.$queryRaw<
            { id: number }[]
        >`SELECT id FROM "Mot" ORDER BY RANDOM() LIMIT ${TOTAL_MOTS}`;

        const newGame = await prisma.partie.create({
            data: {
                nomPartie,
                nombreJoueurs: nbJoueurs,
                mode: Boolean(mode),
                visibility: Boolean(visibility),
                iaPlayer: Boolean( joueurIa),
                pioche: {
                    create: {
                        cartes: {
                            create: Array.from({ length: NB_CARTES  }).map((_, i) => ({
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
    }
    catch (error: any) {
        console.error('Erreur create_partie:', error);
        res.status(500).json({ error: 'Impossible de créer la partie', details: error.message });
    }
}
