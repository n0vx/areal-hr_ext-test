# syntax=docker/dockerfile:1

# ---------- сборка статики ----------
FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NPM_CONFIG_UPDATE_NOTIFIER=false

COPY app/package.json app/package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY app/ ./
RUN npm run build

# ---------- раздача через nginx ----------
FROM nginx:1.27-alpine AS runtime
COPY containers/app/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
