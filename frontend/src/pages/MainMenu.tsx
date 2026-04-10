import GameHistory from "../components/GameHistory.tsx";
import JSLogo from "../assets/title_no_back.svg";
import { BigButton } from "../components/BigButton.tsx";
import SmallLink from "../components/SmallLink.tsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import RulesModal from "../components/Rules.tsx";

export default function MainMenu() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const playerId = Number(localStorage.getItem("playerId"));
    const [games, setGames] = useState<any[]>([]);
    const [showRules, setShowRules] = useState(false);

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
            <img src={JSLogo} className="logo" alt="Just One logo" />
            <BigButton text="Lancer une partie" onClick={() => navigate("/game/join")} />
            <div className="fixed right-6 top-1/2 -translate-y-1/2  ">
                <div className="flex items-end flex-wrap flex-col">
                    <SmallLink id={1} text={"Règles"} className='text-[2rem]'  inversed={true} onClick={() => setShowRules(true)}/>
                    <SmallLink id={2} text={"Historique"}  className='text-[2rem]' inversed={true}  onClick={() => navigate("/history")}  />
                    <SmallLink id={3} text={"Statistiques"} className='text-[2rem]'  inversed={true} onClick={() => navigate("/leaderboard")}  />
                    <SmallLink id={4} text={"Paramètres"} className='text-[2rem]' inversed={true} onClick={() => navigate("/settings")} />
                </div>
            </div>

            {showRules && <RulesModal onClose={() => setShowRules(false)} />}

            <div className="fixed left-6 top-1/2 -translate-y-1/2  bg-[#83591E]">
                <h1 className="text-2xl mb-4">Parties en cours</h1>

                <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
                    {games.filter(game => game.status === "EN_COURS").length === 0 ? (
                        <p className="opacity-60">Aucune partie en cours</p>
                    ) : (
                        games
                            .filter(game => game.status === "EN_COURS")
                            .map(game => (
                                <GameHistory
                                    key={game.id}
                                    name={game.nomPartie}
                                    onJoin={() => navigate(`/game/${game.codePartie}`)}
                                />
                            ))
                    )}
                </div>
                <p>{error}</p>
            </div>

        </>
    );
}
