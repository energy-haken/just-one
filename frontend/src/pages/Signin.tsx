import { useState } from "react";
import JSLogo from '../assets/title_no_back.svg'
import '../styles/Signin.css'
import BackgroundTriangles from '../components/BackTriangles.tsx'
import { useNavigate } from 'react-router-dom';

export default function Signin() {
  const navigate = useNavigate();

  const [pseudo, setPseudo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!pseudo || !password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    try {
      const response = await fetch("http://83.192.33.222:3000/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pseudo, password })
      });

      const text = await response.text();
      console.log("HTTP STATUS:", response.status);
      console.log("RESPONSE BODY:", text);

      const data = JSON.parse(text);

      if (!response.ok) {
        setError(data.error || "Erreur de connexion");
        return;
      }

      localStorage.setItem("playerId", data.id);
      navigate("/menu");

    } catch (err: unknown) {
      console.error("NETWORK ERROR:", err);
      setError("Erreur serveur : " + String(err));
    }
  };

  return (
      <>
        <BackgroundTriangles count={50} positioning={"random"} />

        <div className="header">
          <img src={JSLogo} className="logo" alt="Just One logo" />
          <div>
            <button
                className='btn-signup'
                onClick={() => navigate('/')}
            >
              S'inscrire
            </button>
          </div>
        </div>

        <div className="signup-form">
          <input
              type="text"
              placeholder='Pseudo'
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

          <div className="btn-create">
            <button onClick={handleLogin}>
              Se connecter
            </button>
          </div>
        </div>
      </>
  )
}