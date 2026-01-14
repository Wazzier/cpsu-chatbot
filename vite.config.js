import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: true, // keep if you need debugging
  },
  esbuild: {
    // Important: ignore problematic source map parsing
    logOverride: {
      'syntax-error': 'silent', // or 'warning' if you want to see but not fail
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      // This is the key line for many Firebase issues
      target: 'es2020',
      sourcemap: false, // disable sourcemap during dep optimization
    },
  },
})