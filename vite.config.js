import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// host: true lets tablets and phones on the same Wi-Fi open the app. Their API
// calls go through this server, so no device needs to know the API's address.
const server = {
  host: true,
  port: 5173,
  strictPort: true,
  proxy: { '/api': 'http://localhost:5000' },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server,
  preview: server,
});
