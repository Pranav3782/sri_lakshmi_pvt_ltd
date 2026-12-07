import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import inquiryHandler from './api/send-inquiry';

// Load .env.local and .env for local API middleware
dotenv.config({ path: path.resolve(__dirname, '.env.local') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

function localApiPlugin(): Plugin {
  return {
    name: 'local-inquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/send-inquiry', async (req, res, next) => {
        if (req.url && req.url !== '/' && req.url !== '') {
          next();
          return;
        }
        dotenv.config({ path: path.resolve(__dirname, '.env.local'), override: true });
        dotenv.config({ path: path.resolve(__dirname, '.env'), override: true });
        await inquiryHandler(req, res);
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
