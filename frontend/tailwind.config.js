/** @type {import('tailwindcss').Config} */
import textStroke from "@designbycode/tailwindcss-text-stroke";

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
            extend: {
            colors: {
                'brownColor' : "#83591E",
                back: "#F49018",
                validate: "#3E9B37",
                gameRed: "#FB2C36",
                gameRedStroke: "#C10007",
                gamePurple: "#C27AFF",
                gamePurpleStroke: "#9810FA",
                gameYellow: "#FFDF20",
                gameYellowStroke: "#F0B100",
                gameGreen: "#05DF72",
                gameGreenStroke: "#00A63E"


            },
        },
    },
    plugins: [textStroke],
}
