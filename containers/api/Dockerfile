# syntax=docker/dockerfile:1

# ---------- базовая стадия ----------
FROM node:22-bookworm-slim AS base
WORKDIR /app
ENV NODE_ENV=production \
    NPM_CONFIG_UPDATE_NOTIFIER=false

# ---------- зависимости ----------
FROM base AS deps
COPY api/package.json api/package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# ---------- сборка ----------
FROM deps AS build
COPY api/tsconfig.json api/tsconfig.build.json api/nest-cli.json ./
COPY api/src ./src
RUN npm run build

# ---------- рантайм ----------
FROM base AS runtime
COPY api/package.json api/package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi
COPY --from=build /app/dist ./dist
COPY api/migrations ./migrations
EXPOSE 3000
CMD ["node", "dist/main.js"]
