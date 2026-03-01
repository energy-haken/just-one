type BannerProps = {
    background: string;
    border: string;
    left?: React.ReactNode;
    children: React.ReactNode;
    right?: React.ReactNode;
    position?: "bottom-center" | "top-left" | "top-right" | "top-center";
    width?: string;
};

const POSITIONS: Record<string, React.CSSProperties> = {
    "bottom-center": { bottom: 24, left: "50%", transform: "translateX(-50%)" },
    "top-left":      { top: 24, left: 24 },
    "top-right":     { top: 24, right: 24 },
    "top-center":    { top: 24, left: "50%", transform: "translateX(-50%)" },
};

export default function Banner({
                                   background,
                                   border,
                                   left,
                                   children,
                                   right,
                                   position = "bottom-center",
                                   width = "min(640px, 90vw)",
                               }: BannerProps) {
    return (
        <div style={{ position: "fixed", zIndex: 50, width, ...POSITIONS[position] }}>
            <div style={{
                borderRadius: "44px",
                border: `6px solid ${border}`,
                background,
                padding: "0 28px",
                height: "88px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }}>
                {left  && <div style={{ flexShrink: 0 }}>{left}</div>}
                <div style={{ flex: 1 }}>{children}</div>
                {right && <div style={{ flexShrink: 0 }}>{right}</div>}
            </div>
        </div>
    );
}


export function BannerBox({
                              children,
                              color,
                              size = 56,
                          }: {
    children: React.ReactNode;
    color: string;
    size?: number;
}) {
    return (
        <div style={{
            width: size, height: size,
            borderRadius: size * 0.32,
            border: `5px solid ${color}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: size * 0.45,
            color,
            flexShrink: 0,
        }}>
            {children}
        </div>
    );
}


export function BannerCircle({
                                 children,
                                 background = "rgba(255,255,255,0.3)",
                                 color = "white",
                                 size = 40,
                             }: {
    children: React.ReactNode;
    background?: string;
    color?: string;
    size?: number;
}) {
    return (
        <div style={{
            width: size, height: size,
            borderRadius: "50%",
            background,
            display: "flex", alignItems: "center", justifyContent: "center",
            color, fontWeight: 700, fontSize: size * 0.28,
            flexShrink: 0,
        }}>
            {children}
        </div>
    );
}


export function BannerText({
                               title,
                               subtitle,
                               color,
                               align = "left",
                           }: {
    title: string;
    subtitle?: string;
    color: string;
    align?: "left" | "center";
}) {
    return (
        <div style={{ textAlign: align }}>
            <p style={{ margin: 0, fontWeight: 800, fontSize: "1rem", color, lineHeight: 1.2 }}>
                {title}
            </p>
            {subtitle && (
                <p style={{ margin: "3px 0 0", fontWeight: 400, fontSize: "0.82rem", color, opacity: 0.7 }}>
                    {subtitle}
                </p>
            )}
        </div>
    );
}