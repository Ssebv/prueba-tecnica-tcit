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

## API

| Método | Ruta              | Cuerpo                         | Respuesta                        |
| ------ | ----------------- | ------------------------------ | -------------------------------- |
| GET    | `/api/posts`      | —                              | `200` lista de todos los posts   |
| POST   | `/api/posts`      | `{ "name", "description" }`    | `201` post creado                |
| DELETE | `/api/posts/:id`  | —                              | `200` post eliminado · `404` si no existe |

Un post tiene la forma `{ "id", "name", "description", "createdAt" }`. Los errores de validación responden `400` con `{ "errors": [...] }`.

## Ejemplo de uso

Con la base y la API levantadas (`npm run db:up` y `npm run dev -w backend`):

```bash
# crear un post
curl -H 'Content-Type: application/json' \
  -d '{"name":"POST 1","description":"Hola como estás"}' \
  localhost:3001/api/posts

# ver todos
curl localhost:3001/api/posts

# eliminar el post 1
curl -X DELETE localhost:3001/api/posts/1
```

También se puede ver la lista abriendo http://localhost:3001/api/posts en el navegador.
