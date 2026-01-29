import Triangle from "../assets/empty_triangle.svg";
type Props = {
    id: number;
    text: string;
    onClick?: () => void;
    className?: string;
    inversed?: boolean;
    textcolor?: string;
    stroke?: boolean;
    strokeColor?: string;
};

export default function SmallLink({text, onClick,  id, className = "", inversed, textcolor = "#83591E", stroke = false, strokeColor = "#000000"}: Props) {
    return (
        <div
            onClick={onClick}
            className={`inline-flex items-center gap-[0.6em] ${className}`}
            style={{
                ["--link-color" as any]: textcolor,
                ["--stroke-color" as any]: strokeColor,
            }}
        >
            {inversed && <Label text={text} textcolor={textcolor} stroke={stroke} strokeColor={strokeColor} bold={true} />  }

            <div className="relative w-[2.2em] aspect-square shrink-0">
                <img
                    src={Triangle}
                    className="absolute inset-0 w-full h-full"
                    alt="Triangle"
                />
                <span
                    className="
            absolute inset-0 flex items-center justify-center
            font-bold text-[0.9em]
            translate-x-[0.20em]
            text-[#83591E]
          "
                >
          {id}
        </span>
            </div>

            {!inversed && <Label text={text} textcolor={textcolor} stroke={stroke} strokeColor={strokeColor} bold={true} />  }
        </div>
    );
}


interface LabelProps {
    text: string;
    stroke?: boolean;
    bold?: boolean;
    textcolor?: string;   // remplissage
    strokeColor?: string; // contour
}

function Label({text, stroke = false, bold = true, textcolor = "#83591E", strokeColor = "#000000",}: LabelProps) {
    return (
        <span
            className={`${bold ? "font-bold" : "font-normal"} text-[1em]`}
            style={{
                color: textcolor,
                WebkitTextStroke: stroke ? `0.03em ${strokeColor}` : "0px",
            }}
        >
      {text}
    </span>
    );
}


