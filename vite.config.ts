import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/legend-arena-annex/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      '.shares.zrok.io'
    ],
  },
});
