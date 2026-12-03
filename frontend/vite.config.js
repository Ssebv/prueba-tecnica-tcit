import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // En Codespaces (DEV_HOST="::") escucha en todas las interfaces; en local solo en localhost.
    host: process.env.DEV_HOST || 'localhost',
    allowedHosts: ['.app.github.dev'],
    proxy: { '/api': 'http://localhost:3001' },
  },
});
