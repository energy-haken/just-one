import JSLogo from "../assets/title_no_back.svg";
import BackButton from "../components/BackButton";
import { useNavigate } from 'react-router-dom';


export default function PreGame() {
    const navigate = useNavigate();
    return(
        <>
        <BackButton text="Retour"/>
        <img src={JSLogo} className="logo" alt="Just One logo" />
            <div className="flex flex-row justify-center items-center gap-2.5 p-6">
                <input type="text" placeholder='Code de partie' className="input" />
                <button className='w-40!' >Rejoindre</button>
            </div>
            <div className="flex flex-col flex-wrap items-center gap-5">
            <button >Rejoindre Partie Aléatoire</button>
            <button className='bg-[#26821F]!'   onClick={() => navigate('/game')} >Creer une partie</button>
            </div>
        </>
    )
}