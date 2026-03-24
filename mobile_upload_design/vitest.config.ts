import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import type { Vite } from 'vitest/node';

export default defineConfig({
  plugins: [react() as Vite.PluginOption],
  test: {
    pool: 'threads',
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    passWithNoTests: false,
  },
});
