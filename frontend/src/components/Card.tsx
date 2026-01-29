import CardFront from "../assets/card_front.svg";
import CardBack from "../assets/card_back.svg";
import {useState, useEffect} from "react";

interface Props {
    facecacheP : boolean;
    className : string;
}


interface ApiMot {
    id: number;
    mot: string;
}

interface CarteResponse {
    id: number;
    mots: ApiMot[];
}

export default function Card({className = "",  facecacheP}: Props) {
    const [words, setWords] = useState<string[] | null>(null);
    const [facecache, setFacecache] = useState(true);

    useEffect(() => {
        const apiLink = "http://localhost:3000/carte";

        fetch(apiLink)
            .then((res) => res.json())
            .then((data) => {
                console.log("DATA API:", data);


                const carte: CarteResponse = Array.isArray(data) ? data[0] : data;

                if (!carte?.mots || carte.mots.length < 5) {
                    console.error("Carte invalide", data);
                    return;
                }

                setWords(carte.mots.map((m) => m.mot));
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        setFacecache(facecacheP);
    }, []);


    if (!words) {
        return <div>Chargement...</div>;
    }

    if(facecache){
        return (
            <div
            className={`relative aspect-3/4 ${className}`}
            style={{ containerType: 'inline-size' }}
        >
            <img
                src={CardBack}
                alt="card"
                className="absolute inset-0"
            />

        </div>
        );
    }

    return (
        <div
            className={`relative aspect-3/4 ${className}`}
            style={{ containerType: 'inline-size' }}
        >
            <img
                src={CardFront}
                alt="card"
                className="absolute inset-0"
            />

            <div className="absolute inset-0 flex flex-col items-center py-[2%]">
                <Word text={words[0]} position={1} />
                <Word text={words[1]} position={2} />
                <Word text={words[2]} position={3} />
                <Word text={words[3]} position={4} />
                <Word text={words[4]} position={5} />
            </div>
        </div>
    );
}

interface WordProps {
    text: string;
    position: number;
}

function Word({ text }: WordProps) {
    return (
        <div
            className="w-[80%] flex items-center justify-center"
            style={{
                height: '20%',
            }}
        >
            <h1
                className="text-center font-bold text-black w-full"
                style={{
                    fontSize: 'clamp(0.5rem, 14cqi, 20rem)',
                }}
            >
                {text}
            </h1>
        </div>
    );
}