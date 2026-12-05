import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  /* pdf.js (pdfjs-dist 4) modern JS kullanır; hedef es2022 */
  optimizeDeps: { esbuildOptions: { target: 'es2022' } },
  build: { outDir: 'dist', sourcemap: false, target: 'es2022', chunkSizeWarningLimit: 1500 }
});
