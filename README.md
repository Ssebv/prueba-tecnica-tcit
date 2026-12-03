# Prueba técnica TCIT — Posts

[![Abrir en GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/Ssebv/prueba-tecnica-tcit)

Aplicación para gestionar posts: React + Redux en el frontend, API JSON en Node.js (Express) y PostgreSQL.

## Estructura

```
backend/    API JSON (Express + pg)
frontend/   React + Redux Toolkit (Vite)
db/         Esquema SQL de la base de datos
```

## Requisitos

- Node.js 24 (la versión está fijada en `.nvmrc`)
- Docker (para PostgreSQL 16)

Con [fnm](https://github.com/Schniz/fnm) o [nvm](https://github.com/nvm-sh/nvm) se usa la versión correcta así:

```bash
fnm use    # o: nvm use
```

`npm install` falla a propósito si la versión de Node no es la 24.

## Cómo levantarlo

```bash
npm install
npm run db:up      # PostgreSQL en localhost:5433
npm run dev        # API en :3001 y web en :5173
```

Abrir http://localhost:5173.

Funciona igual en macOS, Linux y Windows (con Docker Desktop). La API ya trae la conexión a la base por defecto; para cambiarla, copiar `backend/.env.example` a `backend/.env`.

## Probarlo sin instalar nada

Con el botón **Abrir en GitHub Codespaces** de arriba se abre el proyecto en el navegador con Node y PostgreSQL listos. Al terminar de cargar se levantan la API y la web, y se abre la página sola.

Si la página responde con error 401, en la pestaña **Ports** de VS Code cambiar la visibilidad del puerto 5173 a **Public** (clic derecho → Port Visibility → Public).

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
