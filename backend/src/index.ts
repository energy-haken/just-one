import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import * as mots from "./request_handler/mots.ts"
import * as parties from "./request_handler/partie.ts"
import cors from "cors"
import 'dotenv/config'


const app = express();
const port = 3000;
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
    console.log('DATABASE_URL =', process.env.DATABASE_URL)

});

app.get('/dico/:theme', mots.get_dictionnaire)

app.get("/carte" , mots.get_random_carte);

app.get("/deck" , mots.get_deck) ;

app.post("/parties/new", parties.create_partie)