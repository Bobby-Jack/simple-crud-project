# Stage 1: Build avec Node
FROM node:20-alpine AS build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx vitest run  # Exécute les tests une fois
RUN npm run build


# Stage 2: Serveur de production avec Nginx
FROM nginx:stable-alpine
# On copie les fichiers compilés de Vite vers le dossier Nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html

# On remplace la config par défaut pour gérer le routage React (SPA)
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]


FROM nginx:stable-alpine
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Config Nginx avec Proxy vers le service "api" défini dans docker-compose
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        try_files $uri $uri/ /index.html; \
    } \
    location /api/ { \
        proxy_pass http://api:5000/api/; \
        proxy_http_version 1.1; \
        proxy_set_header Upgrade $http_upgrade; \
        proxy_set_header Connection "upgrade"; \
        proxy_set_header Host $host; \
        proxy_cache_bypass $http_upgrade; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]