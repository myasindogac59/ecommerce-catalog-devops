#STAGE 1: BUILDER
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY src/ ./src/
COPY public/ ./public/
# ── STAGE 2: PRODUCTION 
FROM node:18-alpine AS production

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production && \
    npm cache clean --force

COPY --from=builder /app/src    ./src
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["node", "src/server.js"]