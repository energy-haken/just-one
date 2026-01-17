import GameHistory from "../components/GameHistory.tsx";
import JSLogo from '../assets/title_no_back.svg'
import {BigButton} from "../components/BigButton.tsx";


export default function MainMenu() {
    return (
        <>
            <GameHistory/>
            <img src={JSLogo} className="logo" alt="Just One logo" />
            <BigButton text={"Lancer une partie"}></BigButton>
        </>
    );
}