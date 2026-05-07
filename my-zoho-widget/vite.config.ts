import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        // Single JS bundle — required for Zoho widget upload
        inlineDynamicImports: true,
        entryFileNames: 'widget.js',
        assetFileNames: 'widget.[ext]',
        chunkFileNames: 'widget-[name].js',
      },
    },
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  },
  server: {
    port: 5173,
    open: true,
  },
})
