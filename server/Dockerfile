# --- ÉTAPE 1 : Build & Tests ---
FROM node:18-alpine AS builder

WORKDIR /app

# On copie les fichiers de dépendances
COPY package*.json ./

# Installation de TOUTES les dépendances (y compris Jest pour les tests)
RUN npm install

# Copie du code source
COPY . .

# Exécution des tests pendant le build Docker
# Si les tests échouent, le build s'arrête ici (Sécurité 5.2)
RUN npm test

# --- ÉTAPE 2 : Image de Production ---
FROM node:18-alpine

# On définit l'environnement en production
ENV NODE_ENV=production

WORKDIR /app

# On ne récupère que le nécessaire du builder
# On réinstalle uniquement les dépendances de prod pour gagner de la place
COPY package*.json ./
RUN npm install --omit=dev

# Copie du code source (sans les dossiers de tests)
COPY . .

# Sécurité (5.6) : On utilise l'utilisateur 'node' non-root
RUN chown -R node:node /app
USER node

EXPOSE 5000

CMD ["node", "server.js"]