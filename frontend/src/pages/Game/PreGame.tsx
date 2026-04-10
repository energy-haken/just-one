import { useState } from "react";
import JSLogo from "../../assets/title_no_back.svg";
import BackButton from "../../components/BackButton.tsx";
import { useNavigate } from 'react-router-dom';

export default function PreGame() {
    const navigate = useNavigate();
    const [code, setCode] = useState("");
    const [error, setError] = useState("");

    const handleJoinByCode = async () => {
        setError("");

        if (!code) {
            setError("Veuillez entrer un code de partie");
            return;
        }

        try {
            navigate(`/game/${code}`);
        } catch (err) {
            console.error(err);
            setError("Erreur serveur");
        }
    };

    const handleRandomGame = async () => {
        setError("");

        // Récupère le playerId depuis ton contexte/localStorage selon ta gestion d'auth
        const playerId = /* useAuth().user.id  ou  */ Number(localStorage.getItem('playerId'));

        try {
            const response = await fetch(`http://83.192.33.222:3000/join/random`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ playerId })   // <- ajout
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Impossible de rejoindre une partie aléatoire");
                return;
            }

            navigate(`/game/${data.codePartie}`);

        } catch (err) {
            console.error(err);
            setError("Erreur serveur");
        }
    };

    return (
        <>
            <BackButton />
            <img src={JSLogo} className="logo" alt="Just One logo" />

            <div className="flex flex-row justify-center items-center gap-2.5 p-6">
                <input
                    type="text"
                    placeholder='Code de partie'
                    className="input"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                />
                <button
                    className='w-40!'
                    onClick={handleJoinByCode}
                >
                    Rejoindre
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            <div className="flex flex-col flex-wrap items-center gap-5">
                <button onClick={handleRandomGame}>
                    Rejoindre Partie Aléatoire
                </button>
                <button
                    className='bg-[#26821F]!'
                    onClick={() => navigate('/game')}
                >
                    Créer une partie
                </button>
            </div>
        </>
    )
}