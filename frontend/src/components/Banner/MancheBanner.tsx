import Banner, { BannerBox, BannerText } from "./Banner.tsx";

export default function MancheBanner({
                                         phase,
                                         icon,
                                         background = "#FFDF20",
                                         border     = "#F0B100",
                                         textColor  = "#7A6000",
                                     }: {
    phase: string;
    icon?: React.ReactNode;
    background?: string;
    border?: string;
    textColor?: string;
}) {
    const hasLeft =  icon !== undefined;

    return (
        <Banner
            background={background}
            border={border}
            position="top-left"
            width="240px"
            left={hasLeft
                ? <BannerBox color={border} size={56}>
                    {icon}
                </BannerBox>
                : undefined
            }
        >
            <BannerText
                title={phase}
                color={textColor}
                align={hasLeft ? "left" : "center"}
            />
        </Banner>
    );
}