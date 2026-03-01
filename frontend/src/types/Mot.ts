export interface Mot {
    id: number;
    mot: string;
}

export interface Indice {
    id: number;
    contenu: string;
    auteurId: number;
    elimine?: boolean;
}
