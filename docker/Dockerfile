# Image commune à frontend, api et bot.
# Le contexte de build est le dossier du service (client/, server/ ou bot/).
# Le code source n'est pas copié : il est monté en volume par docker-compose.yml.
FROM node:22-alpine

WORKDIR /app

# On ne tourne pas en root : les fichiers créés dans le volume
# (cache Vite, etc.) appartiendront à l'utilisateur "node".
RUN chown node:node /app
USER node

# Dépendances installées dans l'image : en cache tant que package*.json ne change pas.
COPY --chown=node:node package*.json ./
RUN npm ci