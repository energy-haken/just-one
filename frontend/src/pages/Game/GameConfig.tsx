import { useState } from "react";
import BackButton from "../../components/BackButton.tsx";
import SmallLink from "../../components/SmallLink.tsx";
import BackgroundTriangles from "../../components/BackTriangles.tsx";
import {useNavigate} from "react-router-dom";

export default function GameConfig() {
    const [nomPartie, setNomPartie] = useState("");
    const [nbJoueurs, setNbJoueurs] = useState(7);
    const [mode, setMode] = useState("synchrone");
    const [visibility, setVisibility] = useState("private");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("http://localhost:3000/parties/new", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nomPartie,
                    nbJoueurs,
                    mode: mode === "synchrone" ? 0 : 1,
                    visibility: visibility === "public" ? 1 : 0,
                    joueurIa: 0
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(`Erreur: ${data.error}`);
            } else {
               // alert(`Partie créée ! Code partie: ${data.codePartie}`);
                navigate(`/game/${data.codePartie}`);
                console.log(data);
            }

        } catch (err) {
            console.error(err);
            alert("Erreur réseau, impossible de créer la partie");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <BackButton text={"Retour"} />
            <BackgroundTriangles count={20} positioning={"aligned"} />
            <SmallLink id={1} text={"Configuration"} className="text-[4rem] absolute left-50 top-2.5" textcolor={"#7C4A0E"} />

            <form onSubmit={handleSubmit} className="flex flex-col flex-wrap gap-4 bg-[#151212]/30 rounded-3xl p-6 w-[80rem]">
                <div className="flex flex-row flex-wrap gap-4 items-center">
                    <SmallLink id={1} text={"Nom de la partie"} textcolor={"white"} strokeColor={"#7C4A0E"} stroke className="text-[2rem]" />
                    <input type="text" className="border border-black bg-white rounded-xl w-[20rem] h-15 text-black" value={nomPartie} onChange={e => setNomPartie(e.target.value)}/>
                </div>

                <div className="flex flex-row flex-wrap gap-4 items-center">
                    <SmallLink id={2} text={"Nombre de joueurs"} textcolor={"white"} strokeColor={"#7C4A0E"} stroke className="text-[2rem]" />
                    <input type="number" className="border border-black bg-white rounded-xl w-16 h-15 text-black text-center" value={nbJoueurs} onChange={e => setNbJoueurs(Number(e.target.value))}/>
                </div>

                <div className="flex flex-row flex-wrap gap-4">
                    <SmallLink id={3} text={"Mode de jeu"} textcolor={"white"} strokeColor={"#7C4A0E"} stroke className="text-[2rem]" />
                    <select className="border-black border-2 bg-white rounded-xl w-30 h-15 text-black text-center"  value={mode}  onChange={e => setMode(e.target.value)}>
                        <option value="synchrone">Synchrone</option>
                        <option value="asynchrone">Asynchrone</option>
                    </select>
                </div>

                <div className="flex flex-row flex-wrap gap-4">
                    <SmallLink id={4} text={"Visibilité"} textcolor={"white"} strokeColor={"#7C4A0E"} stroke className="text-[2rem]" />
                    <select className="border-black border-2 bg-white rounded-xl w-30 h-15 text-black text-center" value={visibility} onChange={e => setVisibility(e.target.value)}>
                        <option value="private">Privée</option>
                        <option value="public">Publique</option>
                    </select>
                </div>

                <button type="submit" disabled={loading} className="bg-[#26821F]! border-white border-3 absolute bottom-20 left-1/2 -translate-x-1/2">
                    {loading ? "Création..." : "Créer"}
                </button>
            </form>
        </>
    );
}
