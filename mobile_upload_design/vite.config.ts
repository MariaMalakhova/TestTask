import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { PluginOption } from 'vite';

const apiProxy = {
  '/api': {
    target: 'http://127.0.0.1:3001',
    changeOrigin: true,
  },
} as const;

export default defineConfig({
  plugins: [react() as PluginOption],
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
});
