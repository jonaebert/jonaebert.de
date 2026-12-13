# syntax=docker/dockerfile:1
# Production-Image für jonaebert.de (SvelteKit + adapter-node).
# Enthält bewusst keine Variablenwerte. Wird von GitHub Actions gebaut (.github/workflows/docker-image.yml) und von Coolify nur noch gepullt.

FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json .npmrc ./
RUN npm ci --ignore-scripts
COPY . .
# Keine Konfigurationswerte im Build: API-, CMS-, n8n-URL und Turnstile-Key werden
# zur Laufzeit aus der Container-Umgebung gelesen. gen:api entfällt, da openapi.ts
# nur Typen enthält, die beim Build entfernt werden.
RUN npx svelte-kit sync && npx vite build

FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci --omit=dev --ignore-scripts

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/build ./build
COPY package.json ./
USER node
EXPOSE 3000
CMD ["node", "build"]
