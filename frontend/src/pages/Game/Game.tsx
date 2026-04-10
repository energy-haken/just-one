import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import Card from "../../components/Card";
import type { GameState, GamePhase, GuessResult } from "../../types/Game";
import type {Player} from "../../types/Joueur.ts"
import type {Indice} from "../../types/Mot.ts"
import ResultBanner from "../../components/Banner/ResultBanner.tsx";
import MancheBanner from "../../components/Banner/MancheBanner.tsx";
import StatusPanel from "../../components/GameStatusPanel.tsx";
import * as api from "./api.ts";
import IndiceIcon from "../../assets/Indices.svg";
import DevinerIcon from "../../assets/Deviner.svg";
import ChooseIcon from "../../assets/Choose.svg";
import {useNavigate} from "react-router-dom";
import RulesModal from "../../components/Rules.tsx";

export default function Game() {
    const { codePartie } = useParams();
    const playerId = Number(localStorage.getItem("playerId"));
    const codePartieNum = Number(codePartie);
    const navigate = useNavigate();

    const [state, setState] = useState<GameState>({
        phase: "LOADING",
        manche: null,
        error: null,
    });
    const [showRules, setShowRules] = useState(false);

    const [localPhase, setLocalPhase] = useState<GamePhase | null>(null);
    const [result, setResult] = useState<GuessResult | null>(null);
    const [indice, setIndice] = useState("");
    const [countdown, setCountdown] = useState(3);
    const [proposition, setProposition] = useState("");

    const pausePollingRef = useRef(false);

    const refresh = async () => {
        if (pausePollingRef.current) return;
        try {
            const data = await api.getManche(codePartieNum);

            if (data.status === "PARTIE_TERMINEE") {
                setState(prev => ({
                    ...prev,
                    phase: "PARTIE_TERMINEE",
                    manche: null,
                    partieResult: data, // score, victoire, message
                }));
                return;
            }

            setState(prev => ({ ...prev, manche: data, phase: data.status }));
        } catch {
            setState(prev => ({ ...prev, error: "Impossible de récupérer la manche", phase: "ERROR" }));
        }
    };

    const initGame = async () => {
        setState(prev => ({ ...prev, phase: "LOADING" }));
        try {
            await api.joinGame(codePartieNum, playerId);
            await refresh();
        } catch {
            setState(prev => ({ ...prev, error: "Impossible de rejoindre la partie", phase: "ERROR" }));
        }
    };

    const handleChooseWord = async (motId: number) => {
        try {
            await api.chooseWord(codePartieNum, playerId, motId);
            await refresh();
        } catch (err) { console.error(err); }
    };

    const handleSkip = async () => {
        try {
            await api.skipTurn(codePartieNum);
            await refresh();
        } catch (err) { console.error(err); }
    };

    const handleSendIndice = async () => {
        if (!indice.trim()) return;
        try {
            await api.sendIndice(codePartieNum, playerId, indice.trim());
            setIndice("");
            await refresh();
        } catch (err) { console.error(err); }
    };

    const handleSubmitProposition = async () => {
        if (!proposition.trim()) return;
        try {
            const data = await api.submitProposition(codePartieNum, playerId, proposition.trim());
            setResult({ ...data, motMystere: state.manche?.motChoisi?.mot });
            setProposition("");

            pausePollingRef.current = true;
            setLocalPhase("RESULTAT");
            setCountdown(3);

            let n = 3;
            const timer = setInterval(() => {
                n -= 1;
                setCountdown(n);
                if (n <= 0) {
                    clearInterval(timer);
                    setLocalPhase(null);
                    setResult(null);
                    pausePollingRef.current = false;
                    refresh();
                }
            }, 1000);
        } catch (err) { console.error(err); }
    };

    useEffect(() => {
        initGame();
        const interval = setInterval(refresh, 2000);
        return () => clearInterval(interval);
    }, []);

    if (state.phase === "LOADING") return <div>Chargement...</div>;
    if (state.phase === "ERROR")   return <div>Erreur : {state.error}</div>;

    if (state.phase === "PARTIE_TERMINEE" && state.partieResult) {
        const { score, scoreMax, victoire, message } = state.partieResult;
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-6">
                <h1 className={`text-4xl font-bold ${victoire ? "text-green-600" : "text-red-500"}`}>
                    {victoire ? "Victoire !" : "Défaite"}
                </h1>
                <p className="text-2xl">{message}</p>
                <div className="text-6xl font-bold">
                    {score} <span className="text-gray-400 text-3xl">/ {scoreMax}</span>
                </div>
                <button
                    onClick={() => navigate("/menu")}
                    className="bg-indigo-500 text-white px-6 py-3 rounded-lg text-lg"
                >
                    Retour à l'accueil
                </button>
            </div>
        );
    }



    const manche = state.manche;

    if (!manche) {
        return <div>Chargement...</div>;
    }
    const players: Player[]       = manche.players ?? [];
    const devineur: Player | null = manche.devineur ?? null;

    const isActivePlayer  = manche.joueurActif?.id === playerId;
    const isDevineur      = devineur?.id === playerId;

    const effectivePhase  = localPhase ?? state.phase;
    const isChoixMotPhase = effectivePhase === "CHOIX_MOT";
    const isIndicesPhase  = effectivePhase === "CHOIX_INDICE";
    const isDevinerPhase  = effectivePhase === "DEVINEUR" || effectivePhase === "RESULTAT";
    const isResultatPhase = effectivePhase === "RESULTAT";

    const canGiveIndice     = (localPhase === null && state.phase === "CHOIX_INDICE") && !isDevineur;
    const indicesSent = manche.indices?.filter(i => i.auteurId === playerId).length ?? 0;
    const indicesRequis = manche.nombreJoueurs <= 4 ? 2 : 1; // ou passe nombreJoueurs en prop
    const alreadyGaveIndice = indicesSent >= indicesRequis;
    const waitingForSecond = indicesSent === 1 && indicesRequis === 2;

    if (!state.manche)             return <div>Aucune manche</div>;



    return (
        <div className="flex flex-col items-center gap-6 p-6 pr-64 pb-32">

            {/*  Panneau rôles + numéro manche  */}
            <StatusPanel
                manche={manche.numero}
                total={13}
                players={players}
                joueurActif={manche.joueurActif ?? null}
                devineur={devineur}
                playerId={playerId}
            />

            <button
                className="fixed bottom-6 right-6 w-10 h-10 rounded-full bg-[#E8197D] text-white font-bold text-lg z-40"
                onClick={() => setShowRules(true)}
            >
                ?
            </button>

            {showRules && <RulesModal onClose={() => setShowRules(false)} />}

            {/*  Bannière phase de choix du mot  */}
            {isChoixMotPhase && (
                <MancheBanner
                    phase="Choix du mot"
                    border="#C10007"
                    background="#FB2C36"
                    textColor="white"
                    icon={<img src={ChooseIcon} alt="" style={{width: 32, height: 32}} />}
                />
            )}

            {/* Bannière phase indices  */}
            {isIndicesPhase && (
                <MancheBanner
                    phase="Donnez vos indices"
                    icon={<img src={IndiceIcon} alt="" style={{ width: 32, height: 32 }} />}
                    background="#FFDF20"
                    border="#F0B100"
                    textColor="white"
                />
            )}

            {/*  Bannière phase de devination */}
            {isDevinerPhase && (
                <MancheBanner
                    phase="Devinez le mot"
                    icon={<img src={DevinerIcon} alt="" style={{ width: 32, height: 32 }} />}
                    background="#C27AFF"
                    border="#9810FA"
                    textColor="white"
                />
            )}

            {/*  La carte visible pour tous sauf devineur */}
            {!isDevineur && (
                <div className={`w-full ${isIndicesPhase ? "flex justify-start" : "flex justify-center"}`}>
                    <Card
                        carte={{ mots: manche.mots }}
                        facecache={false}
                        className={isIndicesPhase ? "w-1/3" : "w-1/2"}
                        onWordClick={(isChoixMotPhase && isActivePlayer) ? handleChooseWord : undefined}
                    />
                </div>
            )}

            {/* Phase choix du mot */}
            {isChoixMotPhase && (
                isActivePlayer
                    ? <p className="text-indigo-600 font-semibold">Choisis un mot en cliquant dessus</p>
                    : <p className="text-gray-500">En attente que <strong>{manche.joueurActif?.pseudo}</strong> choisisse un mot…</p>
            )}

            {/* phase indice */}
            {isIndicesPhase && (
                <div className="flex flex-col items-center mt-4 w-full max-w-md">
                    <h2 className="text-2xl font-bold mb-4">
                        {isDevineur
                            ? <span className="text-gray-400 italic">Pas de triche, attends tes indices !</span>
                            : <>Mot choisi : <span className="text-indigo-600">{manche.motChoisi?.mot ?? "En attente…"}</span></>
                        }
                    </h2>

                    {canGiveIndice ? (
                        alreadyGaveIndice
                            ? <p className="text-green-600 font-medium">Indices envoyés, en attente des autres…</p>
                            : <>
                                {waitingForSecond && (
                                    <p className="text-blue-500 font-medium mb-2">
                                        1er indice envoyé ! Entre ton 2ème indice :
                                    </p>
                                )}
                                <input
                                    value={indice}
                                    onChange={e => setIndice(e.target.value)}
                                    onKeyDown={e => e.key === "Enter" && handleSendIndice()}
                                    placeholder="Entrer un indice (un seul mot)"
                                    className="w-full p-2 border rounded mb-2"
                                />
                                <button onClick={handleSendIndice} className="bg-blue-500 text-white px-4 py-2 rounded">
                                    Valider
                                </button>
                            </>
                    ) : isDevineur ? (
                        <p className="text-gray-500 italic">Les autres préparent leurs indices pour toi…</p>
                    ) : null}


                </div>
            )}

            {/* phase mot a deviner */}
            {isDevinerPhase && (
                <div className="flex flex-col items-center mt-4 w-full max-w-md">
                    <h3 className="font-semibold text-lg mb-3">Indices :</h3>
                    <ul className="space-y-2 mb-6 w-full text-center">
                        {manche.indices
                            ?.filter((i: Indice) => !i.elimine)
                            .map((i: Indice) => (
                                <li key={i.id} className="text-2xl font-bold text-indigo-700">
                                    {i.contenu}
                                </li>
                            ))}
                    </ul>

                    {manche.indices?.some((i: Indice) => i.elimine) && (
                        <p className="text-xs text-gray-400 mb-4">⚠️ Certains indices identiques ont été retirés</p>
                    )}

                    {isDevineur && !isResultatPhase ? (
                        <>
                            <input
                                value={proposition}
                                onChange={e => setProposition(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && handleSubmitProposition()}
                                placeholder="Quel est le mot mystère ?"
                                className="w-full p-2 border rounded mb-2 text-lg"
                                autoFocus
                            />
                            <button onClick={handleSubmitProposition} className="bg-green-500 text-white px-6 py-2 rounded text-lg">
                                Valider
                            </button>
                            <button onClick={handleSkip} className="mt-2 bg-gray-400 text-white px-6 py-2 rounded text-lg">
                                Passer
                            </button>
                        </>
                    ) : !isDevineur && !isResultatPhase ? (
                        <p className="text-gray-500 italic">
                            En attente que <strong>{devineur?.pseudo}</strong> devine…
                        </p>
                    ) : null}
                </div>
            )}


            {state.phase === "TERMINE" && !isResultatPhase && (
                <div className="text-center mt-6">
                    <p className="text-xl font-bold text-green-600">Manche terminée !</p>
                    <p className="text-gray-500 text-sm">Prochaine manche en préparation…</p>
                </div>
            )}

            {/* Bannière résultat (juste/faux , nb de points) */}
            {isResultatPhase && result && (
                <ResultBanner result={result} countdown={countdown} />
            )}


        </div>
    );
}