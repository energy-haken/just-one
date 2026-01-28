import CardFront from "../assets/card_front.svg";

interface CardProps {
    word1: string;
    word2: string;
    word3: string;
    word4: string;
    word5: string;
    className?: string;
}

export default function Card({
                                 word1,
                                 word2,
                                 word3,
                                 word4,
                                 word5,
                                 className = "",
                             }: CardProps) {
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
                <Word text={word1} position={1} />
                <Word text={word2} position={2} />
                <Word text={word3} position={3} />
                <Word text={word4} position={4} />
                <Word text={word5} position={5} />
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