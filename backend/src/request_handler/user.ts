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
                email: false,
                nbIndiceValide: true,
                nbMotsTrouve: true,
                nbVictoires: true,
                nbPoints: true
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

export async function get_one(req: Request, res: Response) {
    const playerId = Number(req.headers["x-player-id"]);

    try {
        const user = await prisma.player.findUnique({
            where: {id: playerId},
            select: {
                id: true,
                pseudo: true,
                email: true,
                password: false,
                role: true,
                nbIndiceValide: true,
                nbMotsTrouve: true,
                nbVictoires: true
            }
        });

        res.json(user);
    }
    catch (error: any) {
        console.error('get_one error:', error);
    }
}

// =====================
// Se connecter a un compte, renvoie l'id du compte (potentiellement a changé)
// =====================
export async function connect(req: Request, res: Response) {
    const { pseudo, password } = req.body;

    if (!pseudo || !password) {
        return res.status(400).json({ error: "Champs manquants" });
    }

    try {
        const user = await prisma.player.findUnique({
            where: { pseudo },
            select: {
                id: true,
                password: true
            }
        });

        if (!user) {
            return res.status(401).json({ error: "Pseudo ou mot de passe incorrect" });
        }

        const isValid = await bcrypt.compare(password, user.password);

        if (!isValid) {
            return res.status(401).json({ error: "Pseudo ou mot de passe incorrect" });
        }

        return res.status(200).json({ id: user.id });

    } catch (error: any) {
        console.error("Erreur connect:", error);
        return res.status(500).json({
            error: "Erreur serveur",
            details: error.message
        });
    }
}

export async function modify_user(req: Request, res: Response) {
    const playerId = Number(req.headers["x-player-id"]);

    if (!playerId)
        return res.status(400).json({ error: "playerId manquant" });

    const { pseudo, email, password } = req.body;

    try {
        const user = await prisma.player.findUnique({
            where: { id: playerId },
        });

        if (!user) {
            return res.status(404).json({ error: "Utilisateur introuvable" });
        }

        const dataToUpdate: any = {};

        if (pseudo) dataToUpdate.pseudo = pseudo;

        if (email) dataToUpdate.email = email.toLowerCase();

        if (password) {
            const hashedPassword = await bcrypt.hash(password, 10);
            dataToUpdate.password = hashedPassword;
        }

        const updatedUser = await prisma.player.update({
            where: { id: playerId },
            data: dataToUpdate,
        });

        return res.json({
            message: "Utilisateur modifié",
            user: updatedUser,
        });

    } catch (error: any) {
        console.error(error);

        if (error.code === "P2002") {
            return res.status(400).json({
                error: "Email déjà utilisé",
            });
        }

        return res.status(500).json({ error: "Erreur serveur" });
    }
}
