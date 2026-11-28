import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' agar bisa di-hosting di GitHub Pages (subfolder /nama-repo/)
export default defineConfig({ base: './', plugins: [react()], build: { chunkSizeWarningLimit: 800 } }); // three.js dimuat terpisah (hanya saat mode pesawat dibuka)
