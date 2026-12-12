/** @type {import('tailwindcss').Config} */
// الثيم بياخد قيمه من توكنز الهوية نفسها (src/styles/tokens.css) عن طريق قنوات RGB،
// فمفيش نظام ألوان تاني. الـpreflight مقفول عن قصد: المشروع فيه صفحات قديمة
// ليها CSS خاص بيها، وإحنا في تسليم الـlanding بس.
export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    corePlugins: { preflight: false },
    theme: {
        extend: {
            colors: {
                paper: 'rgb(var(--nx-rgb-bg) / <alpha-value>)',
                surface: 'rgb(var(--nx-rgb-surface) / <alpha-value>)',
                ink: {
                    DEFAULT: 'rgb(var(--nx-rgb-ink) / <alpha-value>)',
                    2: 'rgb(var(--nx-rgb-ink-2) / <alpha-value>)',
                },
                muted: 'rgb(var(--nx-rgb-muted) / <alpha-value>)',
                line: 'rgb(var(--nx-rgb-line) / <alpha-value>)',
                accent: {
                    DEFAULT: 'rgb(var(--nx-rgb-accent) / <alpha-value>)',
                    2: 'rgb(var(--nx-rgb-accent-2) / <alpha-value>)',
                    strong: 'rgb(var(--nx-rgb-accent-strong) / <alpha-value>)',
                    pressed: 'rgb(var(--nx-rgb-accent-pressed) / <alpha-value>)',
                    soft: 'rgb(255 237 232 / <alpha-value>)',
                },
                ok: 'rgb(var(--nx-rgb-ok) / <alpha-value>)',
            },
            fontFamily: {
                cairo: ['NxDigits', 'Cairo', 'SF Arabic', 'Geeza Pro', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
            },
            borderRadius: { xl: '14px', '2xl': '18px', '3xl': '24px', '4xl': '30px' },
            boxShadow: {
                card: '0 2px 10px rgba(11,18,32,.06)',
                soft: '0 10px 30px rgba(11,18,32,.10)',
                lift: '0 18px 40px -14px rgba(11,18,32,.30)',
            },
        },
    },
    plugins: [],
};
