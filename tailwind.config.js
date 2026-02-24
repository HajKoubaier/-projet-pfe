/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./App.tsx",
    ],
    theme: {
        extend: {
            colors: {
                cni: {
                    blue: '#0055a4',
                },
                primary: {
                    50: '#f0f7ff',
                    100: '#e0effe',
                    200: '#bae0fd',
                    300: '#7cc7fb',
                    400: '#38a9f8',
                    500: '#0085ff',
                    600: '#006ed4',
                    700: '#0055a4', // The CNI Blue
                    800: '#003f7a',
                    900: '#002951',
                    950: '#00152b',
                },
                secondary: {
                    50: '#fff1f1',
                    100: '#ffdfdf',
                    200: '#ffc5c5',
                    300: '#ff9d9d',
                    400: '#ff6666',
                    500: '#e31e24', // Tunisian Red
                    600: '#ba181d',
                    700: '#941317',
                    800: '#710e11',
                    900: '#520a0c',
                    950: '#330607',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif', 'Noto Kufi Arabic'],
            },
        },
    },
    plugins: [],
}
