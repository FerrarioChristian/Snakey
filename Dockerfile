# Stage 1: Build del frontend React
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package.json frontend/yarn.lock ./
RUN yarn install --frozen-lockfile

COPY frontend ./
RUN yarn build

# Stage 2: Installazione delle dipendenze di produzione del backend
FROM node:22-alpine AS backend-builder
WORKDIR /app/backend

COPY backend/package.json backend/yarn.lock ./
RUN yarn install --frozen-lockfile --production

COPY backend ./

# Stage 3: Immagine di produzione finale
FROM node:22-alpine
LABEL description="Snakey - 1v1 Multiplayer Snake Game"

# Installa Nginx e dumb-init
RUN apk add --no-cache nginx dumb-init && \
    mkdir -p /run/nginx /var/log/nginx /usr/share/nginx/html

# Configura Nginx
COPY nginx.conf /etc/nginx/nginx.conf

# Copia i file statici del frontend compilati dallo stage 1
COPY --from=frontend-builder /app/frontend/dist /usr/share/nginx/html

# Copia il backend dallo stage 2
WORKDIR /app/backend
COPY --from=backend-builder /app/backend /app/backend

# Script di entrypoint
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Esponi la porta 80 (Nginx fa da reverse proxy verso Node.js sulla porta 3000 interna)
EXPOSE 80

ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["/docker-entrypoint.sh"]
