import {useNavigate} from "react-router-dom";

type Props = {
    text: string;
    onClick?: () => void;
};

export default function BackButton({ text, onClick }: Props) {
    const navigate = useNavigate();
    return (
        <>
            <button className="bg-[#F49018]! absolute top-5 left-5 w-30! h-10! rounded-xl! flex! items-center! justify-center! text-2xl! font-bold text-black! cursor-pointer" onClick={() => navigate(-1)}>{text}</button>
        </>
    );
}