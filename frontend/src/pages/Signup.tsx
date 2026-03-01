import { useState } from "react";
import JSLogo from '../assets/title_no_back.svg'
import '../styles/Signup.css'
import BackgroundTriangles from '../components/BackTriangles.tsx'
import { useNavigate } from 'react-router-dom';

export default function Signup() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [pseudo, setPseudo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async () => {
    setError("");
    setSuccess("");


    if (!email || !pseudo || !password || !confirmPassword) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    try {
      const response = await fetch("http://83.192.33.222:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          pseudo,
          password,
          role: "PLAYER"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erreur lors de l'inscription");
        return;
      }

      setSuccess("Compte créé avec succès !");

      // Petite pause avant redirection
      setTimeout(() => {
        navigate("/signin");
      }, 1500);

    } catch (err) {
      console.error(err);
      setError(`Erreur serveur ${err}`);
    }
  };

  return (
      <>
        <BackgroundTriangles count={50} positioning={"random"} />

        <div className="header">
          <img src={JSLogo} className="logo" alt="Just One logo" />
          <div>
            <button
                className='btn-signin'
                onClick={() => navigate('/signin')}
            >
              Se connecter
            </button>
          </div>
        </div>

        <div className="signup-form">
          <input
              type="email"
              placeholder='Email'
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
          />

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

          <input
              type="password"
              placeholder='Confirmation du mot de passe'
              className="input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <div className="btn-create">
            <button onClick={handleSignup}>
              S'inscrire
            </button>
          </div>
        </div>
      </>
  )
}