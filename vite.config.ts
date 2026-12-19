import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Anima is a static, local-first web app: no backend, no network calls at runtime.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
