# syntax=docker/dockerfile:1

# Astro needs Node >= 22.23.4; bun is the project's package manager (bun.lock).
FROM node:24-slim AS base
WORKDIR /usr/src/app
COPY --from=oven/bun:1.4.5 /usr/local/bin/bun /usr/local/bin/bun

# --- Build the site ---------------------------------------------------------
FROM base AS build
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .

# Build-time values. SITE_URL ends up in the sitemap and in the canonical links
# of prerendered pages, so set it to the public address of the site:
#   docker build --build-arg SITE_URL=https://example.com .
ARG SITE_URL=https://epikfilm.com
ARG PUBLIC_PROJECT_NAME="epik film"
ENV SITE_URL=$SITE_URL
ENV PUBLIC_PROJECT_NAME=$PUBLIC_PROJECT_NAME
RUN bun run build

# --- Runtime dependencies only ----------------------------------------------
FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

# --- Runtime image ----------------------------------------------------------
FROM node:24-slim
WORKDIR /usr/src/app
ENV NODE_ENV=production
# Listen on all interfaces. Cloud Run injects its own PORT (8080 by default);
# this is the fallback for a plain `docker run`.
ENV HOST=0.0.0.0
ENV PORT=8080
# Booking backend for the workshop registrations (the EPIK CASTING service).
# Override it on the Cloud Run service when that service moves to its own domain.
ENV BOOKING_API_URL=https://marangoz-git-xdj7w2i4nq-ew.a.run.app

COPY package.json ./
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist

USER node
EXPOSE 8080
CMD [ "node", "./dist/server/entry.mjs" ]
