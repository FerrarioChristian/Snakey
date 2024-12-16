# Usa un'immagine Node come base
FROM node:22-alpine
WORKDIR /

# --- Installazione Backend ---
# Copia i file del backend e installa le dipendenze
ARG backendDir="backend"
COPY $backendDir/package.json $backendDir/yarn.lock ./backend/
WORKDIR /backend
RUN yarn install --frozen-lockfile

WORKDIR /

# --- Installazione e Build Frontend ---
# Copia i file del frontend e installa le dipendenze
ARG frontendDir="frontend"
COPY $frontendDir/package.json $frontendDir/yarn.lock ./frontend/
WORKDIR /frontend
RUN yarn install --frozen-lockfile

WORKDIR /

# Copia il codice sorgente
COPY $backendDir ./backend
COPY $frontendDir ./frontend

# Esponi le porte necessarie
EXPOSE 3000 5173

# Avvia il server backend e il server frontend
CMD cd /backend && node index.js & cd /frontend && yarn dev
