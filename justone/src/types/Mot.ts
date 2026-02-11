export class Mot{
    private libelleFR : string;
    private libelleEN : string;
    private libelleDE : string;
    private libelleES : string;
    private libelleIT : string;
    
    constructor(fr : string = "", en : string = "", de : string = "", es : string = "", it : string = ""){
        this.libelleFR = fr;
        this.libelleEN = en;
        this.libelleDE = de;
        this.libelleES = es;
        this.libelleIT = it;
    }

    get fr(){
        return this.libelleFR;
    }

    get en(){
        return this.libelleEN;
    }

    get de(){
        return this.libelleDE;
    }

    get es(){
        return this.libelleES;
    }

    get it(){
        return this.libelleIT;
    }


}