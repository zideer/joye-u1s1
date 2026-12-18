import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-u1s1/
export default defineConfig({
  base: '/joye-u1s1/',
  server: {
    port: 5197,
    open: false
  },
  preview: {
    port: 4197
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
