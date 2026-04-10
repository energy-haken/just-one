import { useEffect } from "react";

export default function RulesModal({ onClose }: { onClose: () => void }) {

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl w-full max-w-md overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-[#E8197D] px-6 py-5 flex items-center justify-between">
                    <h2 className="text-white font-medium text-xl m-0">
                        Comment jouer à Just One
                    </h2>
                    <button onClick={onClose} className="text-white opacity-80 hover:opacity-100">
                        ✕
                    </button>
                </div>

                {/* Steps */}
                <div className="max-h-[70vh] overflow-y-auto p-6 flex flex-col gap-5">
                    {/* Étape 1 */}
                    <div className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-[#7F77DD] flex items-center justify-center shrink-0">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="8" r="3.5" stroke="white" strokeWidth="1.8"/>
                                <path d="M5 19c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-[15px] mb-1">1. Choisir un devineur</p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Un joueur devient le devineur pour la manche. Le rôle tourne à chaque manche pour que tout le monde joue.
                            </p>
                        </div>
                    </div>

                    {/* Étape 2 */}
                    <div className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-[#EF9F27] flex items-center justify-center shrink-0">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8"/>
                                <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="1.8" strokeDasharray="2 3"/>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-[15px] mb-1">2. Révéler le mot secret</p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Tous les joueurs sauf le devineur voient le mot secret. Le devineur ne doit pas regarder l'écran !
                            </p>
                        </div>
                    </div>

                    {/* Étape 3 */}
                    <div className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-[#378ADD] flex items-center justify-center shrink-0">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                <path d="M8 12h8M8 8h5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                                <rect x="4" y="4" width="16" height="16" rx="3" stroke="white" strokeWidth="1.8"/>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-[15px] mb-1">3. Écrire un indice en un mot</p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Chaque joueur écrit exactement un mot comme indice. Les indices doivent être :
                            </p>
                            <ul className="mt-1.5 ml-4 text-sm text-gray-500 leading-relaxed list-disc">
                                <li>Un seul mot (pas de trait d'union, pas de chiffres)</li>
                                <li>En lien avec le mot secret</li>
                                <li>Pas le mot secret lui-même ou une variante</li>
                            </ul>
                        </div>
                    </div>

                    {/* Étape 4 */}
                    <div className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-[#E24B4A] flex items-center justify-center shrink-0">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-[15px] mb-1">4. Éliminer les doublons</p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Avant que le devineur voie les indices, tous les mots identiques sont retirés. C'est le twist principal : soyez originaux !
                            </p>
                        </div>
                    </div>

                    {/* Étape 5 */}
                    <div className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-[#639922] flex items-center justify-center shrink-0">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                                <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="1.8"/>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-[15px] mb-1">5. Deviner !</p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Le devineur voit tous les indices restants et fait une unique tentative. Si c'est correct, l'équipe marque un point !
                            </p>
                        </div>
                    </div>

                    {/* Objectif */}
                    <div className="bg-[#EEEDFE] rounded-xl p-4 border border-[#AFA9EC]">
                        <p className="font-medium text-[14px] text-[#3C3489] mb-1">Objectif</p>
                        <p className="text-[13px] text-[#534AB7] leading-relaxed">
                            Travaillez ensemble pour marquer un maximum de points ! La communication et la créativité sont essentielles — trouvez des indices que les autres ne penseront pas à donner.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}