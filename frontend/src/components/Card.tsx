import CardFront from "../assets/card_front.svg";
import CardBack from "../assets/card_back.svg";
import type {Carte} from "../types/Carte.ts";

type Props = {
    carte: Carte
    facecache?: boolean;
    className?: string;
    onWordClick?: (motId: number) => Promise<void>;
};

export default function Card({carte, facecache = true, className = "", onWordClick}: Props) {

    if (!carte.mots || carte.mots.length < 5) {
        return <div>Carte invalide</div>;
    }

    if (facecache) {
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
                {carte.mots.map((mot, index) => (
                    <Word
                        key={index}
                        text={
                           mot.mot

                        }
                        onClick={() => onWordClick?.(mot.id)}
                    />
                ))}

            </div>
        </div>
    );
}

interface WordProps {
    text: string;
    onClick?: () => void;
}

function Word({ text , onClick}: WordProps) {
    return (
        <div
            className="w-[80%] flex items-center justify-center"
            style={{
                height: '20%',
            }}
            onClick={onClick}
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
