import type {Player} from "./Joueur.ts";
import type {Mot, Indice} from "./Mot.ts";
export type GamePhase =
    | "LOADING"
    | "CHOIX_MOT"
    | "CHOIX_INDICE"
    | "DEVINEUR"
    | "TERMINE"
    | "PARTIE_TERMINEE"
    | "RESULTAT"
    | "ERROR";

export interface Manche {
    nombreJoueurs: number;
    devineurId: number;
    numero: number;
    joueurActif: Player;
    devineur: Player | null;
    players: Player[];
    mots: { id: number; mot: string }[];
    motChoisi: Mot | null;
    indices: Indice[];
    status: GamePhase;
}

export interface GameState {
    phase: GamePhase;
    manche: Manche | null;
    error: string | null;
    partieResult?: {
        score: number;
        scoreMax: number;
        victoire: boolean;
        message: string;
    } | null;
}

export interface GuessResult {
    correct: boolean;
    delta: number;
    motMystere?: string;
}

