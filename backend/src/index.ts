import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import * as mots from "./request_handler/mots.ts"
import * as parties from "./request_handler/partie/partie.ts"
import * as manche from "./request_handler/partie/manche.ts"
import * as user from "./request_handler/user.ts"
import cors from "cors"
import 'dotenv/config'


const app = express();
const port = 3000;


app.use(cors({
    origin: [
        "http://localhost",
        "http://localhost:3000",
        "http://localhost:5173",
        "capacitor://localhost",
        "ionic://localhost",
        "http://83.192.33.222:3000",
        "http://83.192.33.222:5173",
        "*"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-player-id"],
    credentials: true
}));
app.options('/{*splat}', cors());

app.use(express.json());
app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.listen(port, "0.0.0.0", () => {
    console.log(`App listening on port ${port}`);
    console.log('DATABASE_URL =', process.env.DATABASE_URL)

});
app.route('/users')
    .get(user.get_all)
    .post(user.create_user)

app.route('/users/:id')
    .get(user.get_one)
    .put(user.modify_user)


app.post('/connect', user.connect)

app.get("/users/:playerId/games", parties.get_games);


app.get('/dico/:theme', mots.get_dictionnaire)

app.get("/carte" , mots.get_random_carte);

app.get("/deck" , mots.get_deck) ;

app.get("/parties/all-games" , parties.get_all_games);
app.post("/parties/new", parties.create_partie)
app.post("/parties/join", parties.join_game)

app.post("/parties/choose-word", manche.choose_word)
app.post("/parties/choose-indice", manche.choose_indice)
app.post("/parties/check-word", manche.check_valid_word)
app.post("/parties/skip", manche.skip_turn)
app.post("/parties/check-indice", manche.check_indice)
app.post("/parties/get-manche" , manche.get_manche)
app.get("/parties", parties.get_all_games)
app.post("/join/random", parties.join_random_game)