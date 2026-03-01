import Banner from "./Banner.tsx";

// fais avec ia, a remplacer par les svg du figma
export default function ResultBanner({
                                         result,
                                         countdown,
                                     }: {
    result: { correct: boolean; delta: number; motMystere?: string };
    countdown: number;
}) {
    const color  = result.correct ? { bg: "#05DF72", border: "#00A63E" }
        : { bg: "#FF6467", border: "#E7000B" };

    return (
        <Banner
            background={color.bg}
            border={color.border}
            position="bottom-center"
            left={
                result.correct ? (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                        <path d="M8 22L18 32L36 12" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                ) : (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                        <path d="M12 12L32 32M32 12L12 32" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                )
            }
            right={
                <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "rgba(255,255,255,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontWeight: 700, fontSize: "1.1rem",
                }}>
                    {countdown}
                </div>
            }
        >
            <div style={{ textAlign: "center" }}>
                <p style={{ color: "white", fontWeight: 800, fontSize: "1.25rem", margin: 0, lineHeight: 1.2 }}>
                    {result.correct ? "Bonne réponse !" : "Mauvaise réponse…"}
                </p>
                <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.95rem", margin: "4px 0 0" }}>
                    Le mot était&nbsp;<strong>{result.motMystere ?? "?"}</strong>
                    &nbsp;·&nbsp;
                    {result.correct ? "+1 point" : `${result.delta} points`}
                </p>
            </div>
        </Banner>
    );
}