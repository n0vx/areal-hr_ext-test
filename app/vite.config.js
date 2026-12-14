import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';

// Корневой .env лежит на уровень выше (app/..), чтобы APP_PORT/API_PORT
// были общими для фронтенда, API и docker-compose.
const envDir = fileURLToPath(new URL('..', import.meta.url));
// Quasar подставляет путь в @import, поэтому он должен быть абсолютным.
const sassVariables = fileURLToPath(
  new URL('./src/css/quasar.variables.scss', import.meta.url)
);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, '');

  return {
    envDir,
    plugins: [
      vue({ template: { transformAssetUrls } }),
      quasar({ sassVariables }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.APP_DEV_PORT ?? 9000),
      proxy: {
        // В dev-режиме Vite проксирует /api на NestJS,
        // в контейнере это делает nginx (containers/app/nginx.conf).
        '/api': {
          target: env.API_URL ?? 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: 'dist',
    },
  };
});
