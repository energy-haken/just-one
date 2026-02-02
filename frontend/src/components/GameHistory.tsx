export default function GameHistoryItem({ name, onJoin }: { name: string; onJoin: () => void }) {
    return (
        <div className="flex items-center justify-between gap-3 w-64">
            <span
                className="truncate max-w-[10rem] text-lg"
                title={name}
            >
                {name}
            </span>
            <button
                onClick={onJoin}
                className="px-3 py-1 text-sm rounded bg-white text-black hover:bg-gray-200 transition"
            >
                Rejoindre
            </button>
        </div>
    );
}
