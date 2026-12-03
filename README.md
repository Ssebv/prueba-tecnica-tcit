# Prueba técnica TCIT — Posts

Aplicación para gestionar posts: React + Redux en el frontend, API JSON en Node.js (Express) y PostgreSQL.

## Estructura

```
backend/    API JSON (Express + pg)
frontend/   React + Redux Toolkit (Vite)
db/         Esquema SQL de la base de datos
```

## Requisitos

- Node.js 24
- Docker (para PostgreSQL)

## Cómo levantarlo

```bash
npm install
cp backend/.env.example backend/.env
npm run db:up      # PostgreSQL en localhost:5433
npm run dev        # API en :3001 y web en :5173
```

Abrir http://localhost:5173.

## Pruebas

```bash
npm test
```
