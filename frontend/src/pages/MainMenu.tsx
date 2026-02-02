import GameHistory from "../components/GameHistory.tsx";
import JSLogo from "../assets/title_no_back.svg";
import { BigButton } from "../components/BigButton.tsx";
import SmallLink from "../components/SmallLink.tsx";
import {useNavigate} from "react-router-dom";




export default function MainMenu() {
    const navigate = useNavigate();
    const mockGames = [
        { id: 1, name: "OnVaGagnerCettePartie" },
        { id: 2, name: "PartieTest42" },
        { id: 3, name: "DonjonHardcoreAvecPaulEtJulie" },
    ];

    return (
        <>
            <img src={JSLogo} className="logo" alt="Just One logo" />
            <BigButton text="Lancer une partie" onClick={() => navigate("/game/join")} />
            <div className="fixed right-6 top-1/2 -translate-y-1/2  ">
                <div className="flex items-end flex-wrap flex-col">
                    <SmallLink id={1} text={"Règles"} className='text-[2rem]'  inversed={true} />
                    <SmallLink id={2} text={"Historique"}  className='text-[2rem]' inversed={true}  />
                    <SmallLink id={3} text={"Statistiques"} className='text-[2rem]'  inversed={true}  />
                    <SmallLink id={4} text={"Paramètres"} className='text-[2rem]' inversed={true} />
                </div>
            </div>

            <div className="fixed left-6 top-1/2 -translate-y-1/2  bg-[#83591E]">
                <h1 className="text-2xl mb-4">Parties en cours</h1>

                <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
                    {mockGames.length === 0 ? (
                        <p className="opacity-60">Aucune partie en cours</p>
                    ) : (
                        mockGames.map(game => (
                            <GameHistory
                                key={game.id}
                                name={game.name}
                                onJoin={() => console.log("Rejoindre", game.id)}
                            />
                        ))
                    )}
                </div>
            </div>

        </>
    );
}
