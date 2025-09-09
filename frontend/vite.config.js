import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // ทุก request ที่ขึ้นต้นด้วย /api จะไป backend:3000
      '/api': 'http://localhost:3000',
    },
  },
});
