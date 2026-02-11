import { Mot } from "./Mot";

export class Dictionnaire{
    private _theme : string;
    private _listeMots : Mot[];

    constructor (theme : string){
        this._theme = theme;
        this._listeMots = [];
    }

    get theme(){
        return this._theme;
    }

    get liste(){
        return this._listeMots;
    }

    set theme(theme : string){
        this._theme = theme;
    }

    set liste(liste : Mot[]){
        this._listeMots = liste;
    }
}