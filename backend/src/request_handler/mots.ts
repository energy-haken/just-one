import type { Request, Response } from 'express';
import isWord from 'is-word';
import {prisma} from "../prisma.js";

// =====================
// Créer un mot
// =====================
export async function create_mot(req: Request, res: Response) {
    const { mot, theme } = req.body;
    if (!mot) return res.status(400).json({ error: 'mot manquant' });
    if(!theme) return res.status(400).json({ error: 'theme manquant' });

    try {
        const newMot = await prisma.mot.create({
            data: { mot, theme }
        });
        res.status(201).json(newMot);
    } catch (error: any) {
        console.error('Erreur create_mot:', error);
        res.status(500).json({ error: 'Impossible de créer le mot', details: error.message });
    }
}

// =====================
// Créer une carte (5 mots)
// =====================
export async function create_carte(req: Request, res: Response) {
    const { mots } = req.body;
    if (!Array.isArray(mots) || mots.length !== 5) {
        return res.status(400).json({ error: 'Une carte doit contenir exactement 5 mots' });
    }

    try {
        const newCarte = await prisma.carte.create({
            data: {
                mots: { create: mots.map((m: string) => ({ mot: m })) }
            },
            include: { mots: true }
        });
        res.status(201).json(newCarte);
    } catch (error: any) {
        console.error('Erreur create_carte:', error);
        res.status(500).json({ error: 'Impossible de créer la carte', details: error.message });
    }
}

// =====================
// Récupérer une carte aléatoire
// =====================
export async function get_random_carte(req: Request, res: Response) {
    try {
        const cartes = await prisma.carte.findMany({ include: { mots: true } });
        if (cartes.length === 0) return res.status(404).json({ error: 'Aucune carte disponible' });
        const randomIndex = Math.floor(Math.random() * cartes.length);
        res.json(cartes[randomIndex]);
    } catch (error: any) {
        console.error('Erreur get_random_carte:', error);
        res.status(500).json({ error: 'Impossible de récupérer une carte aléatoire', details: error.message });
    }
}

// =====================
// Récupérer un deck de cartes mélangé
// =====================
// Nouveau model Deck -> À changer pour create_deck, etc.. (pour pouvoir avoir les mêmes cartes quand on quitte une partie et la rejoins a nouveau)
export async function get_deck(req: Request, res: Response) {
    try {
        const cartes = await prisma.carte.findMany({
            include: {
                mots: {
                    select: {
                        id: true,
                        mot: true,
                        themes: {
                            select: {
                                nom: true
                            }
                        }
                        }
                }
            }
        });

        if (cartes.length === 0) {
            return res.status(404).json({ error: 'Aucune carte disponible' });
        }

        // Mélange
        for (let i = 0 ; i < cartes.length ; i++) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = cartes[i]!;
            cartes[i] = cartes[j]!;
            cartes[j] = temp;
        }

        res.json(cartes);
    } catch (error: any) {
        console.error('Erreur get_deck:', error);
        res.status(500).json({
            error: 'Impossible de récupérer le deck',
            details: error.message
        });
    }
}

// =====================
// Récupérer le dictionnaire d'un thème
// =====================
export async function get_dictionnaire(req: Request, res: Response) {
    try {
        const { theme } = req.params;
        if (!theme) return res.status(400).json({ error: 'Theme manquant' });

        const mots = await prisma.mot.findMany({
            where: { themes: { nom: theme } },
            include: { themes: true },
        });

        res.json(mots.map(m => ({
            mot: m.mot,
            theme: m.themes.nom
        })));
    } catch (error: any) {
        console.error('Erreur get_dictionnaire:', error);
        res.status(500).json({
            error: 'Impossible de récupérer le dictionnaire',
            details: error.message
        });
    }
}



// pas sur de laisser ca dans le backend , peut être vérif dans le front, avec un envoie plus tard et laisser les joueurs choisirs après
export function verifier_indice(req: Request, res: Response) {
    const french = isWord('french');
    const { indice, motMystere } = req.body;

    if (!indice || !motMystere) return res.status(400).json({ error: 'indice et motMystere requis' });
    if(indice == motMystere) {return res.status(403).json({ error: 'indice doit être différent du motMystere' });}
    if (!french.check(indice)) return res.json({ valide: false, reason: 'Mot non français' });

    res.json({ valide: true });
}
