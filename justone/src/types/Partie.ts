import type { Dictionnaire } from "./Dictionnaire";
import type { Mot } from "./Mot";

export class Partie{
    private _idPartie : number;
    private _nbJoueurs : number;
    private _estPublique : boolean;
    private _estEnCours : boolean;
    private _estSynchrone : boolean;
    private _dictionnaires : Dictionnaire[];
    private _motsProposes : Mot[];
    private _motsElimines : Mot[];
    private _motsDevines : Mot[];

    constructor(nbJoueurs : number, estPublique : boolean = true, estSynchrone : boolean = true){
        this._idPartie = 0;
        this._nbJoueurs = nbJoueurs;
        this._estPublique = estPublique;
        this._estEnCours = false;
        this._estSynchrone = estSynchrone;
        this._dictionnaires = [];
        this._motsProposes = [];
        this._motsElimines = [];
        this._motsDevines = [];
    }

    get idPartie(){
        return this._idPartie;
    }

    get nbJoueurs(){
        return this._nbJoueurs;
    }

    get publique(){
        return this._estPublique;
    }

    get enCours(){
        return this._estEnCours;
    }

    get synchrone(){
        return this._estSynchrone;
    }

    get dictionnaires(){
        return this._dictionnaires;
    }
    
    get motsProposes(){
        return this._motsProposes;
    }

    get motsElimines(){
        return this._motsElimines;
    }

    get motsDevines(){
        return this._motsDevines;
    }
    
    set idPartie(newId : number){
        this._idPartie = newId;
    }


    set nbJoueurs(newNbJoueurs : number){
        this._nbJoueurs = newNbJoueurs;
    }


    set publique(estPublique : boolean){
        this._estPublique = estPublique;
    }


    set enCours(estEnCours : boolean){
        this._estEnCours = estEnCours;
    }


    set synchrone(estSynchrone : boolean){
        this._estSynchrone = estSynchrone;
    }


    set dictionnaires(newDictionnaires : Dictionnaire[]){
        this._dictionnaires = newDictionnaires;
    }
    
    set motsProposes(newPropositions : Mot[]){
        this._motsProposes = newPropositions;
    }


    set motsElimines(newEliminations : Mot[]){
        this._motsElimines = newEliminations;
    }


    set motsDevines(newDevines : Mot[]){
        this._motsDevines = newDevines;
    }    
}