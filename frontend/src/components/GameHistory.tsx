export default function GameHistoryItem({ name, onJoin }: { name: string; onJoin: () => void }) {
    return (
        <div className="flex items-center justify-between gap-3 w-64">
            <span className="text-lg" title={name}>
                {name}
            </span>

            <button
                onClick={onJoin}
                className="px-2! !py-2 text-xs rounded bg-white text-black hover:bg-gray-200 transition w-1/2!"
            >
                Rejoindre
            </button>
        </div>
    );
}
