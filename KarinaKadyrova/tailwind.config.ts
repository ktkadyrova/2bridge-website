import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0F766E',
                secondary: '#14B8A6',
                cta: '#0369A1',
                background: '#F0FDFA',
                foreground: '#134E4A',
            },
            fontFamily: {
                heading: ['Lexend', 'sans-serif'],
                body: ['Source Sans 3', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
export default config
