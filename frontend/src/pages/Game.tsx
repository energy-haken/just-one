import {useEffect, useMemo, useState} from "react";
import Card from "../components/Card";
import {useParams} from "react-router";


interface ApiMot {
    id: number;
    mot: string;
}

export default function Game() {
    const { codePartie: codePartieStr } = useParams();
    const codePartie = Number(codePartieStr);
    const [words, setWords] = useState<string[] | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGameData = async () => {
            try {
                const joinResponse = await fetch(
                    "http://localhost:3000/parties/join",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            codePartie: Number(codePartie),
                            playerId: 1 // TODO: dynamique plus tard
                        })
                    }
                );

                console.log(codePartie);
                const joinData = await joinResponse.json();

                if (!joinResponse.ok) {
                    throw new Error(joinData.error || "Impossible de rejoindre la partie");
                }

                console.log("Partie rejointe");
            } catch (err: any) {
                console.error(err);
                alert(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchGameData();
    }, [codePartie]);

    if (loading) return <div>Chargement de la partie...</div>;

    if (!words) return <div>Aucune carte disponible</div>;

    return (
        <div className="flex justify-center items-center h-screen">
            <Card
                words={words}
                facecache={false}
                className="w-[22rem]"
            />
        </div>
    );
}
