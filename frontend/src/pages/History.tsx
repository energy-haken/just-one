import { useEffect, useState } from "react";
import BackButton from "../components/BackButton.tsx";
import {useNavigate} from "react-router-dom";

export default function Leaderboard() {
    const [error, setError] = useState("");
    const playerId = Number(localStorage.getItem("playerId"));
    const [games, setGames] = useState<any[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchGames = async () => {
            if (!playerId) {
                setError("Veuillez vous connecter");
                return;
            }

            try {
                const response = await fetch(`http://83.192.33.222:3000/users/${playerId}/games`);
                const data = await response.json();
                console.log(data);
                if (!response.ok) {
                    setError(data.error || "Erreur de connexion");
                    return;
                }

                setGames(data);
                localStorage.setItem("playerGames", JSON.stringify(data));
            } catch (err) {
                console.error(err);
                setError("Erreur serveur");
            }
        };

        fetchGames();
    }, [playerId]);

    return (
        <>
            <BackButton />
            <div className="container bg-[#83591E] w-full px-6 py-4">
                {error && (
                    <p className="text-red-200 mb-4">{error}</p>
                )}

                {games !== null ? (
                    games.length === 0 ? (
                        <p className="opacity-60 text-white">Aucune partie en cours</p>
                    ) : (
                        <div className="flex flex-col gap-3 w-full">
                            {games.map((game: any) => {
                                const isPublic = game.visibility === 1;
                                const isFinished = game.status === "TERMINE";

                                return (
                                    <div
                                        key={game.id}
                                        className="flex justify-between items-center bg-[#FFC97D] text-black rounded-xl px-6 py-5 w-full"
                                    >
                                        {/* LEFT CONTENT */}
                                        <div className="flex flex-col gap-2 text-left">

                                            {/* Titre */}
                                            <h2 className="text-lg font-semibold">
                                                {game.nomPartie}
                                            </h2>

                                            {/* Joueurs */}
                                            <div className="text-sm opacity-80 flex flex-wrap gap-2">
                                                {game.players.length === 0 ? (
                                                    <span>Aucun joueur</span>
                                                ) : (
                                                    game.players.map((joueur: any) => (
                                                        <span
                                                            key={joueur.id}
                                                            className=" py-1"
                                                        >
                                                            {joueur.pseudo} ,
                                                        </span>
                                                    ))
                                                )}
                                            </div>

                                            {/* Infos */}
                                            <div className="text-xs opacity-60 flex flex-row gap-4 mt-1">
                                                <span>
                                                    Statut : {isPublic ? "Publique" : "Privée"}
                                                </span>
                                                <span>
                                                    Partie : {isFinished ? "Terminée" : "En cours"}
                                                </span>
                                                <span>
                                                    Code : {game.codePartie}
                                                </span>
                                            </div>
                                        </div>

                                        {/* RIGHT BUTTON */}
                                        <div className="ml-6 shrink-0">
                                            <button
                                                className="py-2! px-5! w-50! text-sm rounded bg-[#3E9B37]! text-white hover:bg-[#2e7a2a] transition font-medium"
                                                onClick={() => navigate(`/game/${game.codePartie}`)}
                                            >
                                                {isFinished ? "Consulter" : "Rejoindre"}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                ) : (
                    <p className="opacity-60 text-white">Aucune partie trouvée</p>
                )}
            </div>
        </>
    );
}