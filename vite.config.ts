import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// مشروع ثابت بالكامل: البناء بيطلع في dist، وكل الصور بتطلع ملفات منفصلة
// (assetsInlineLimit: 0) عشان الـ HTML يفضل صغير والصور تتكاش لوحدها.
export default defineConfig({
    plugins: [react()],
    build: {
        outDir: 'dist',
        assetsInlineLimit: 0,
        chunkSizeWarningLimit: 2000,
    },
});
