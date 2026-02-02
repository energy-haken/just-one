export abstract class Joueur{
    private _pseudo : string
    private _email : string
    private _motDePasse : string

    constructor(pseudo = "Player", email = "", mdp = ""){
        this._pseudo = pseudo;
        this._email = email;
        this._motDePasse = mdp;
    }
    
    get pseudo(){
        return this._pseudo;
    }

    get email(){
        return this._email;
    }

    get motDePasse(){
        return this._motDePasse;
    }
    set pseudo (newPseudo : string){
        this._pseudo = newPseudo;
    }
    set motDePasse(newMotDePasse : string){
        this._motDePasse = newMotDePasse;
    }
    // chercherUnePartiePublique? : () => void
    // chercherUnePartiePrivee? : (idPartie : number) => void
    // proposerIndice? : () => string
    
}

