import type {Player} from "../types/Joueur.ts";

type Props = {
    manche: number;
    total?: number;
    players: Player[];
    joueurActif: Player | null;
    devineur: Player | null;
    playerId: number;
};

export default function StatusPanel({
                                        manche,
                                        total = 13,
                                        players,
                                        joueurActif,
                                        devineur,
                                        playerId,
                                    } : Props){
    const aideurs = players.filter(p => p.id !== devineur?.id);

    const PlayerName = ({ p }: { p: Player }) => (
        <span className={p.id === playerId ? "font-bold text-indigo-700" : "text-gray-700"}>
            {p.pseudo}
        </span>
    );

    return (
        <div className="fixed top-4 right-4 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-56 z-50 text-sm">

            <div className="mb-4">
                <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Manche</p>
                <span className="font-bold text-indigo-600">{manche} / {total}</span>
            </div>

            <div className="mb-3">
                <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Choix du mot</p>
                {joueurActif ? <PlayerName p={joueurActif} /> : <span className="text-gray-400">—</span>}
            </div>

            <div className="mb-3">
                <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Aideurs</p>
                <ul className="space-y-0.5">
                    {aideurs.map(p => <li key={p.id}><PlayerName p={p} /></li>)}
                </ul>
            </div>

            <div>
                <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Devineur</p>
                {devineur ? <PlayerName p={devineur} /> : <span className="text-gray-400">—</span>}
            </div>
        </div>
    );
}