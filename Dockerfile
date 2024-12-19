# Fase 1: Costruzione del backend
FROM node:22-alpine AS backend
WORKDIR /backend
# Copia i file del backend e installa solo le dipendenze di produzione
COPY backend/package.json backend/yarn.lock ./
RUN yarn install --frozen-lockfile --production
COPY backend ./

# Fase 2: Immagine finale con Nginx per il frontend e Node.js per il backend
FROM node:22-alpine
# Installa Nginx per servire il frontend
RUN apk add --no-cache nginx
# Copia la cartella "dist" pre-costruita dalla pipeline
COPY frontend/dist /usr/share/nginx/html
# Copia il backend dalla fase precedente
COPY --from=backend /backend /backend
# Configurazione di Nginx
COPY nginx.conf /etc/nginx/nginx.conf
# Esponi le porte necessarie
EXPOSE 80 3000
# Avvia backend e Nginx simultaneamente
CMD sh -c "node /backend/index.js & nginx -g 'daemon off;'"
