# syntax=docker/dockerfile:1
# Production-Image für jonaebert.de (SvelteKit + adapter-node).
# Wird von GitHub Actions gebaut (.github/workflows/docker-image.yml) und von Coolify nur noch gepullt.

FROM node:24-alpine AS build
WORKDIR /app

# VITE_* Variablen werden beim Build in das Bundle eingebettet; gen:api lädt
# außerdem openapi.json von VITE_JE_API_BASE_URL.
ARG VITE_JE_API_BASE_URL
ARG VITE_JE_CMS_BASE_URL
ARG VITE_JE_N8N_CONTACT_URL
ARG VITE_JE_PUBLIC_TURNSTILE_SITE_KEY
ARG VITE_JE_CMS_API_TOKEN

COPY package.json package-lock.json .npmrc ./
RUN npm ci --ignore-scripts
COPY . .
RUN npx svelte-kit sync \
    && VITE_JE_API_BASE_URL="$VITE_JE_API_BASE_URL" \
       VITE_JE_CMS_BASE_URL="$VITE_JE_CMS_BASE_URL" \
       VITE_JE_N8N_CONTACT_URL="$VITE_JE_N8N_CONTACT_URL" \
       VITE_JE_PUBLIC_TURNSTILE_SITE_KEY="$VITE_JE_PUBLIC_TURNSTILE_SITE_KEY" \
       VITE_JE_CMS_API_TOKEN="$VITE_JE_CMS_API_TOKEN" \
       npm run build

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
