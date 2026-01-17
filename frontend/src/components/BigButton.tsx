import Triangle from '../assets/empty_triangle.svg'
import '../styles/BigButton.css'

type Props = {
    text: string;
    onClick?: () => void;
};

export function BigButton({ text, onClick }: Props) {
    return (
        <button
            onClick={onClick}
            className="whole-button"
            style={{ all: 'unset', cursor: 'pointer', display: 'inline-flex' }}
        >
            <div className="flex items-center h-28">
                <img src={Triangle} className="triangle" alt="Triangle" />
            </div>

            <div className="bg-[#1e5a6f] h-28 flex items-center px-12 -ml-20 pl-24 relative z-0">
                <span className="rectangle">
                    {text}
                </span>
            </div>

            <div
                className="w-20 h-28 bg-[#1e5a6f] -ml-1 relative z-0"
                style={{
                    clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
                }}
            />
        </button>
    );
}