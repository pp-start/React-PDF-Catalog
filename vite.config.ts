import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import nodePolyfills from 'rollup-plugin-node-polyfills'
import type { Plugin } from 'vite' 

// Ensure type of nodePolyfills is Plugin
const nodePolyfillsPlugin: Plugin = nodePolyfills() as unknown as Plugin

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const appPath = env.VITE_APP_PATH

  return {
    plugins: [react()],
    server: {
      proxy: {
        [appPath]: {
          target: 'http://localhost',
          changeOrigin: true,
          rewrite: path => path,
        },
      },
    },
    optimizeDeps: {
      esbuildOptions: {
        define: {
          global: 'globalThis',
        },
      },
    },
    build: {
      rollupOptions: {
        plugins: [nodePolyfillsPlugin], // ✅ flat array of Plugin
      },
    },
  }
})
