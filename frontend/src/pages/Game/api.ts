const API_IP = "83.192.33.222";
const BASE_URL = `http://${API_IP}:3000`;


// =====================
// Rejoindre la partie
// Necessite le code partie et le playerId (potentiellement a changer)
// =====================
export async function joinGame(codePartie: number, playerId: number) {
    const res = await fetch(`${BASE_URL}/parties/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codePartie, playerId }),
    });
    return res.json();
}
// =====================
// Récupérer la manche en cours ou créer la première si possible
// =====================
export async function getManche(codePartie: number) {
    const res = await fetch(`${BASE_URL}/parties/get-manche`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codePartie }),
    });
    if (!res.ok) throw new Error(`getManche failed: ${res.status}`);
    return res.json();
}

// Actions lors des phases

// =====================
// Choisir le mot parmis les 5 de la carte. Pour le moment , seul un joueur choisi pour tous le monde (potentiellement a changer)
// =====================
export async function chooseWord(codePartie: number, playerId: number, motId: number) {
    const res = await fetch(`${BASE_URL}/parties/choose-word`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-player-id": String(playerId),
        },
        body: JSON.stringify({ codePartie, motId }),
    });
    if (!res.ok) throw new Error(`chooseWord failed: ${res.status}`);
    return res.json();
}

// =====================
// Envoie l'indice concerné
// =====================
export async function sendIndice(codePartie: number, playerId: number, indice: string) {
    console.log("api.sendIndice called", { codePartie, playerId, indice });
    const res = await fetch(`${BASE_URL}/parties/choose-indice`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-player-id": String(playerId),
        },
        body: JSON.stringify({ codePartie, indice }),
    });
    console.log("api.sendIndice response", res.status);
    const data = await res.json();
    console.log("api.sendIndice data", data);
    if (!res.ok) throw new Error(data.error ?? `sendIndice failed: ${res.status}`);
    return data;
}

// =====================
// Envoie le mot du devineur
// =====================
export async function submitProposition(codePartie: number, playerId: number, proposition: string) {
    const res = await fetch(`${BASE_URL}/parties/check-word`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-player-id": String(playerId),
        },
        body: JSON.stringify({ codePartie, proposition }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? `submitProposition failed: ${res.status}`);
    return data as { correct: boolean; delta: number };
}


export async function skipTurn(codePartie: number) {
    const res = await fetch(`${BASE_URL}/parties/skip`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codePartie }),
    });
    return res.json();
}