import { useState, useEffect } from "react";
import BackButton from "../components/BackButton.tsx";
import SmallLink from "../components/SmallLink.tsx";

import UserSVG from "../assets/user.svg"
export default function Settings() {
    const [email, setEmail] = useState("");
    const [pseudo, setPseudo] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const playerId = Number(localStorage.getItem("playerId"));

    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch("http://83.192.33.222:3000/users/" + playerId, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "x-player-id": playerId.toString(),
                    },
                });

                const data = await res.json();

                if (!res.ok) {
                    setError(data.error || "Erreur récupération utilisateur");
                    return;
                }

                setEmail(data.email);
                setPseudo(data.pseudo);

            } catch (err) {
                setError("Erreur serveur");
            }
        }

        fetchUser();
    }, [playerId]);


    async function handleModify() {
        setError("");
        setSuccess("");

        try {
            const res = await fetch("http://localhost:3000/users/" + playerId, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "x-player-id": playerId.toString(),
                },
                body: JSON.stringify({
                    email,
                    pseudo,
                    password: password || undefined, // évite d'envoyer vide
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Erreur modification");
                return;
            }

            setSuccess("Profil mis à jour ✅");
            setPassword(""); // reset champ password

        } catch (err) {
            setError("Erreur serveur");
        }
    }

    return (
        <>
            <BackButton />
            <div className="absolute top-1 left-40">
                <SmallLink id={4} text={"Paramètres"} className='text-[4rem]' />
            </div >

            <div className="p-6">
                <img src={UserSVG} alt="User SVG" />
            </div>



            <div className="signup-form">
                <input
                    type="email"
                    placeholder={email}
                    className="input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="text"
                    placeholder={pseudo}
                    className="input"
                    value={pseudo}
                    onChange={(e) => setPseudo(e.target.value)}
                />

                <input
                    type="password"
                    placeholder='Mot de passe'
                    className="input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                <div className="btn-create">
                    <button onClick={handleModify}>
                        Modifier le profil
                    </button>
                </div>
            </div>
            </>
    );
};