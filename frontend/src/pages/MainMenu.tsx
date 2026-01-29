import GameHistory from "../components/GameHistory.tsx";
import JSLogo from "../assets/title_no_back.svg";
import { BigButton } from "../components/BigButton.tsx";
import SmallLink from "../components/SmallLink.tsx";




export default function MainMenu() {


    return (
        <>
            <GameHistory />
            <img src={JSLogo} className="logo" alt="Just One logo" />
            <BigButton text="Lancer une partie" />
            <div className="fixed right-6 top-1/2 -translate-y-1/2  ">
                <div className="flex items-end flex-wrap flex-col">
                    <SmallLink id={1} text={"Règles"} className='text-[2rem]'  inversed={true} />
                    <SmallLink id={2} text={"Historique"}  className='text-[2rem]' inversed={true}  />
                    <SmallLink id={3} text={"Statistiques"} className='text-[2rem]'  inversed={true}  />
                    <SmallLink id={4} text={"Paramètres"} className='text-[2rem]' inversed={true} />
                </div>
            </div>
        </>
    );
}
