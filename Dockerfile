# Stage 1: Build the Vite frontend
FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies (including devDependencies for Vite build)
COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps

# Copy application source (_v1_ref/ excluded by .dockerignore)
COPY index.html tsconfig.json vite.config.ts ./
COPY public ./public
COPY src ./src

# Pass optional build-time Firebase client config via --build-arg if not using firebase-applet-config.json
ARG VITE_FIREBASE_API_KEY
ARG VITE_FIREBASE_AUTH_DOMAIN
ARG VITE_FIREBASE_PROJECT_ID
ARG VITE_FIREBASE_STORAGE_BUCKET
ARG VITE_FIREBASE_MESSAGING_SENDER_ID
ARG VITE_FIREBASE_APP_ID

RUN npm run build

# Stage 2: Minimal production runtime serving dist/ + /api/* routes
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY package.json package-lock.json ./
RUN npm install --omit=dev --legacy-peer-deps && npm cache clean --force

COPY server.js ./
COPY server ./server
COPY --from=builder /app/dist ./dist

# Run as non-root user
USER node

EXPOSE 8080

CMD ["node", "server.js"]
