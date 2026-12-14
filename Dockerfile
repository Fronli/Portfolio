# ============================================================================
# Stage 1: Build Vite + React + TypeScript bundle with Bun
# ============================================================================
FROM oven/bun:1-alpine AS builder

WORKDIR /app

# Install dependencies first for optimal Docker layer caching
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copy application source, content JSON, and local assets
COPY . .

# Vite build-time environment variables injected from .env via docker-compose
ARG VITE_APP_TITLE
ARG VITE_APP_SHORT_TITLE
ARG VITE_APP_SITE_NAME
ARG VITE_APP_AUTHOR
ARG VITE_APP_DESCRIPTION
ARG VITE_SITE_URL
ARG VITE_GITHUB_USERNAME
ARG VITE_GITHUB_CONTRIBUTIONS_API_URL
ARG VITE_GITHUB_CONTRIBUTIONS_DOCS_URL
ARG VITE_CONTACT_EMAIL
ARG VITE_GITHUB_URL
ARG VITE_LINKEDIN_URL
ARG VITE_INSTAGRAM_URL
ARG VITE_INSTAGRAM_HANDLE
ARG VITE_PROJECT_HOMELAB_URL
ARG VITE_PROJECT_TICKETA_URL
ARG VITE_PROJECT_HEAP_URL

RUN bun run build

# ============================================================================
# Stage 2: Production runtime with lightweight Nginx Alpine
# ============================================================================
FROM nginx:1.27-alpine AS runner

# Only substitute ${PORT} in nginx.conf.template so Nginx variables ($uri, etc.) stay intact
ENV NGINX_ENVSUBST_FILTER=^PORT$

# Copy Nginx dynamic template and compiled static assets
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/dist /usr/share/nginx/html

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q --spider "http://127.0.0.1:${PORT}/healthz" || exit 1

CMD ["nginx", "-g", "daemon off;"]
