import { useEffect, useState } from "react";
import UserFirstSVG from "../assets/user_first.svg";
import UserSecondSVG from "../assets/user_second.svg";
import UserThirdSVG from "../assets/user_third.svg";
import UserSVG from "../assets/user.svg"
import BackButton from "../components/BackButton.tsx";
import type {Player} from "../types/Joueur.ts";

const MEDAL = {
    1: { label: "1er", color: "#FFDF00", border: "border-[#FFDF00]", shadow: "shadow-[0_0_16px_#FFDF0088]", bg: "bg-[#FFF8DC]", text: "text-[#B8860B]", icon: UserFirstSVG, size: "w-20 h-20", height: "mt-0" },
    2: { label: "2e",  color: "#C0C0C0", border: "border-[#C0C0C0]", shadow: "shadow-[0_0_12px_#C0C0C088]", bg: "bg-[#F5F5F5]", text: "text-[#808080]", icon: UserSecondSVG, size: "w-16 h-16", height: "mt-6" },
    3: { label: "3e",  color: "#ED8E1C", border: "border-[#ED8E1C]", shadow: "shadow-[0_0_10px_#ED8E1C88]", bg: "bg-[#FFF0E0]", text: "text-[#8B4513]", icon: UserThirdSVG, size: "w-14 h-14", height: "mt-10" },
} as const;

function getRankBorderClass(rank: number): string {
    if (rank === 1) return "border-2 border-[#FFDF00] shadow-[0_0_12px_#FFDF0066]";
    if (rank === 2) return "border-2 border-[#C0C0C0] shadow-[0_0_10px_#C0C0C066]";
    if (rank === 3) return "border-2 border-[#ED8E1C] shadow-[0_0_8px_#ED8E1C66]";
    return "border border-[#6B4423]";
}

function getAvatarSrc(rank: number) {
    if (rank === 1) return UserFirstSVG;
    if (rank === 2) return UserSecondSVG;
    if (rank === 3) return UserThirdSVG;
    return UserSVG;
}

function PodiumCard({ player, rank }: { player: Player; rank: 1 | 2 | 3 }) {
    const m = MEDAL[rank];
    return (
        <div className={`flex flex-col items-center gap-2 ${m.height} bg-[#A7A4A4] `}>

            <div className={`${m.size} rounded-full border-4 ${m.border} ${m.shadow} overflow-hidden flex items-center justify-center bg-[#FFC97D]`}>
                <img src={m.icon} alt={`Joueur ${rank}`} className="w-full h-full object-cover" />
            </div>
            <p className={`font-semibold text-[${m.color}] text-sm text-center max-w-[90px] truncate stroke-1`}>
                {player.pseudo}
            </p>
            <p className={`text-xs font-bold ${m.text}`}>
                 {player.nbVictoires} victoire{player.nbVictoires !== 1 ? "s" : ""}
            </p>
            <p className={`text-xs font-bold ${m.text}`}>
                {player.nbPoints} point{player.nbPoints !== 1 ? "s" : ""}
            </p>

            <p className={`text-xs font-bold ${m.text}`}>
                {player.nbIndiceValide} indice{player.nbIndiceValide !== 1 ? "s" : ""} non éliminé
            </p>
            <p className={`text-xs font-bold ${m.text}`}>
                {player.nbMotsTrouve} mot{player.nbMotsTrouve !== 1 ? "s" : ""} trouvé
            </p>
        </div>
    );
}

function RankRow({ player, rank, isConnected }: { player: Player; rank: number; isConnected: boolean }) {
    return (
        <div className={`flex items-center gap-4 rounded-xl px-5 py-4 w-full transition-all
            ${getRankBorderClass(rank)}
            ${isConnected ? "bg-[#C3A631]" : "bg-[#504949]"}
        `}>
            <span className={`text-lg font-bold w-6 shrink-0 text-center
                ${rank === 1 ? "text-[#FFDF00] " : rank === 2 ? "text-[#C0C0C0]" : rank === 3 ? "text-[#ED8E1C]" : "text-white opacity-60 "}
            `}>
                {rank}
            </span>

            <div className="w-9 h-9 rounded-full bg-[#83591E] border-2 border-[#FFC97D] overflow-hidden shrink-0 flex items-center justify-center">
                <img src={getAvatarSrc(rank)} alt="avatar" className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col text-left flex-1 min-w-0">
                <span className={`font-semibold text-sm truncate ${isConnected ? "text-black" : "text-white"}`}>
                    {player.pseudo} {isConnected && <span className="text-xs opacity-60">(vous)</span>}
                </span>
                <div className="flex gap-3 text-xs opacity-70 mt-0.5 flex-wrap">
                    <span>{player.nbVictoires} victoire{player.nbVictoires !== 1 ? "s" : ""}</span>
                    <span>{player.nbPoints} point{player.nbPoints !== 1 ? "s" : ""}</span>
                    <span>{player.nbMotsTrouve} mots</span>
                    <span>{player.nbIndiceValide} indices</span>

                </div>
            </div>
        </div>
    );
}

export default function Leaderboard() {
    const [players, setPlayers] = useState<Player[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const playerId = Number(localStorage.getItem("playerId"));

    useEffect(() => {
        const fetchPlayers = async () => {
            try {
                const response = await fetch("http://83.192.33.222:3000/users");
                if (!response.ok) throw new Error("Erreur serveur");
                const data: Player[] = await response.json();
                const sorted = [...data].sort((a, b) => b.nbVictoires - a.nbVictoires);
                setPlayers(sorted);
                console.log(sorted);
            } catch (err) {
                console.error(err);
                setError("Impossible de charger le classement");
            } finally {
                setLoading(false);
            }
        };

        fetchPlayers();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center w-full py-20">
                <p className="text-white opacity-60 animate-pulse">Chargement du classement...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center w-full py-20">
                <p className="text-red-300">{error}</p>
            </div>
        );
    }

    const top3 = players.slice(0, 3);
    const next2 = players.slice(3, 5); // rangs 4 et 5

    const connectedRank = players.findIndex(p => p.id === playerId) + 1; // 1-indexed
    const connectedPlayer = players.find(p => p.id === playerId);
    const connectedInTop5 = connectedRank >= 1 && connectedRank <= 5;

    return (
        <div className="flex flex-col items-center gap-8 w-full px-4 py-6 bg-[#83591E] min-h-screen">
            <BackButton />



            {/* PODIUM TOP 3 — ordre : 2e | 1er | 3e */}
            {top3.length > 0 && (
                <div className="flex items-end justify-center gap-6 w-full max-w-md">
                    {top3[1] && <PodiumCard player={top3[1]} rank={2} />}
                    {top3[0] && <PodiumCard player={top3[0]} rank={1} />}
                    {top3[2] && <PodiumCard player={top3[2]} rank={3} />}
                </div>
            )}

            {/* LISTE rangs 4 et 5 */}
            <div className="flex flex-col gap-3 w-full max-w-md">
                {next2.map((player, i) => (
                    <RankRow
                        key={player.id}
                        player={player}
                        rank={4 + i}
                        isConnected={player.id === playerId}
                    />
                ))}

                {/* Joueur connecté hors top 5 → affiché séparé en bas */}
                {!connectedInTop5 && connectedPlayer && (
                    <>
                        <div className="flex items-center gap-2 px-2">
                            <div className="flex-1 border-t border-white opacity-20" />
                            <span className="text-xs text-white opacity-40">···</span>
                            <div className="flex-1 border-t border-white opacity-20" />
                        </div>
                        <RankRow
                            player={connectedPlayer}
                            rank={connectedRank}
                            isConnected={true}
                        />
                    </>
                )}
            </div>
        </div>
    );
}