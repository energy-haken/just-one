import type { Request, Response } from 'express';
import {prisma} from "../prisma.js";
import bcrypt from "bcrypt";

// =====================
// Créer un joueur (pseudo, email, password, role (PLAYER/ADMIN/IA))
// To create an ADMIN Player ; a Secret hash is needed
// =====================
export async function create_user(req: Request, res: Response) {
    const { pseudo, password, email, role, adminSecret } = req.body;

    if (!pseudo || !password || !email) {
        return res.status(400).json({ error: "Champs manquants" });
    }

    if (role && !["PLAYER", "ADMIN", "IA"].includes(role)) {
        return res.status(400).json({ error: "Rôle invalide" });
    }


    let finalRole: "PLAYER" | "ADMIN" | "IA" = "PLAYER";

    if (role === "ADMIN") {
        if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET_HASH) {
            return res.status(403).json({ error: "Secret ADMIN invalide" });
        }
        finalRole = "ADMIN";
    } else if (role === "IA") {
        finalRole = "IA";
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const player = await prisma.player.create({
            data: {
                pseudo,
                email,
                password: hashedPassword,
                role: finalRole
            },
            select: {
                id: true,
                pseudo: true,
                email: true,
                role: true
            }
        });

        return res.status(201).json(player);

    } catch (error: any) {
        console.error("Erreur create_user:", error);

        if (error.code === "P2002") {
            return res.status(409).json({ error: "Pseudo ou email déjà utilisé" });
        }

        return res.status(500).json({
            error: "Impossible de créer l'utilisateur",
            details: error.message,
            code: error.code
        });
    }
}


export async function get_all(req: Request, res: Response) {
    try {
        const users = await prisma.player.findMany({
            select: {
                id: true,
                pseudo: true,
                email: true,
            }
        });
        res.json(users);
    } catch (error) {
        console.error('get_all error:', error);
        res.status(500).json({ error: 'Failed to fetch player', details: error });
    } finally {
        await prisma.$disconnect();
    }
}

