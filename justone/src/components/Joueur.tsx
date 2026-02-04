import { useState } from "react";
import { Joueur } from "../types/Joueur";

export default function PageJoueur({joueur} : PageProps){
        const [isModifying, setIsModifying] = useState(false);
        const jPseudo = joueur.pseudo;
        const jEmail = joueur.email;
        const jMdp = joueur.motDePasse;

        return <>
                <div>
                        <h1>
                                Votre compte
                                <button onClick={() => setIsModifying(!isModifying)}>
                                        {isModifying ? "Confirmer les modifications" : "Modifier les informations"}
                                </button>
                        </h1>
                        <label htmlFor="pseudo">Nouveau pseudo : </label><br />
                        <input type="text" name="pseudo" placeholder={jPseudo}/><br />
                        <label htmlFor="email">Nouvel email : </label><br />
                        <input type="email" name="email" placeholder={jEmail}/><br />
                        <div className="modifyPassword" hidden={!isModifying}>
                                <label htmlFor="motDePasse">Nouveau mot de passe : </label><br />
                                <input type="password" name="motDePasse" placeholder={jMdp}/><br />
                                <label htmlFor="confirmerMotDePasse">Confirmer le nouveau mot de passe : </label><br />
                                <input type="password" name="confirmerMotDePasse" placeholder={jMdp}/>
                        </div>
                </div>
        </>
}

export interface PageProps{
        joueur : Joueur
}