# Proyecto RESTWEB

El objetivo es crear una serie de tareas usando Arquitectura Limpia con TypeScript

# dev
1. Clonar el archivo env.template a .env
2. Configurar variables de entorno
3. Ejecutar ```npm install```
4. Levantar las bases de datos con ```docker compose up -d```
5. Ejecutar ```npm run dev```
```
PORT=
MAILER_EMAIL=
MAILER_SECRET_KEY=
```

# generar bbdd en postgres
1. ```npm run contract:emit```
2. ```npx prisma migration plan --name add_completed```
3. ```npx prisma db migrate```
4. ```npx prisma migration status```
