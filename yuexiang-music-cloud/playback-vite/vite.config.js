import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  cacheDir: fileURLToPath(new URL('../.vite-cache-playback', import.meta.url)),
  resolve: {
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  },
  server: {
    host: true,
    port: 5173
  }
})
