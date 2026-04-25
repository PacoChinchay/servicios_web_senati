# Demo REST API — Products

API REST construida con **Node.js**, **TypeScript**, **Express** y **Prisma** (SQLite).  
Arquitectura en capas: Router → Controller → Service → Repository.

## Requisitos

- Node.js v18+
- npm

## Instalación y ejecución

```bash
npm install
npm run db:push
npm run dev
```

El servidor corre en `http://localhost:3000`

---

## Endpoints

### Base URL
```
http://localhost:3000
```

---

### GET /
Verifica que el servidor está activo.

**Response `200`**
```json
{
  "status": "ok",
  "message": "Demo API is running"
}
```

---

### POST /products
Crea un nuevo producto.

**Body (JSON)**
```json
{
  "name": "Laptop Gamer",
  "description": "Laptop con RTX 4060",
  "price": 1299.99,
  "stock": 10
}
```

| Campo | Tipo | Requerido | Reglas |
|-------|------|-----------|--------|
| name | string | ✅ | min 2, max 100 caracteres |
| description | string | ❌ | max 500 caracteres |
| price | number | ✅ | positivo |
| stock | integer | ❌ | mínimo 0, default 0 |

**Response `201`**
```json
{
  "data": {
    "id": 1,
    "name": "Laptop Gamer",
    "description": "Laptop con RTX 4060",
    "price": 1299.99,
    "stock": 10,
    "created_at": "2026-04-25T17:08:41.844Z",
    "updated_at": "2026-04-25T17:08:41.844Z"
  }
}
```

---

### GET /products
Lista todos los productos con paginación.

**Query params**
| Param | Tipo | Default | Máximo |
|-------|------|---------|--------|
| page | integer | 1 | — |
| size | integer | 10 | 100 |

**Ejemplo:** `GET /products?page=1&size=5`

**Response `200`**
```json
{
  "items": [
    {
      "id": 1,
      "name": "Laptop Gamer",
      "description": "Laptop con RTX 4060",
      "price": 1299.99,
      "stock": 10,
      "created_at": "2026-04-25T17:08:41.844Z",
      "updated_at": "2026-04-25T17:08:41.844Z"
    }
  ],
  "total_items": 1,
  "total_pages": 1
}
```

---

### GET /products/:id
Obtiene un producto por su ID.

**Ejemplo:** `GET /products/1`

**Response `200`**
```json
{
  "data": {
    "id": 1,
    "name": "Laptop Gamer",
    "description": "Laptop con RTX 4060",
    "price": 1299.99,
    "stock": 10,
    "created_at": "2026-04-25T17:08:41.844Z",
    "updated_at": "2026-04-25T17:08:41.844Z"
  }
}
```

**Response `404`**
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Product not found"
}
```

---

### PATCH /products/:id
Actualiza parcialmente un producto. Solo envía los campos que quieres cambiar.

**Ejemplo:** `PATCH /products/1`

**Body (JSON)**
```json
{
  "price": 999.99,
  "stock": 5
}
```

| Campo | Tipo | Requerido | Reglas |
|-------|------|-----------|--------|
| name | string | ❌ | min 2, max 100 caracteres |
| description | string | ❌ | max 500 caracteres |
| price | number | ❌ | positivo |
| stock | integer | ❌ | mínimo 0 |

> Al menos un campo debe estar presente en el body.

**Response `200`**
```json
{
  "data": {
    "id": 1,
    "name": "Laptop Gamer",
    "description": "Laptop con RTX 4060",
    "price": 999.99,
    "stock": 5,
    "created_at": "2026-04-25T17:08:41.844Z",
    "updated_at": "2026-04-25T17:08:53.326Z"
  }
}
```

---

### DELETE /products/:id
Elimina un producto por su ID.

**Ejemplo:** `DELETE /products/1`

**Response `200`**
```json
{
  "message": "Product deleted successfully"
}
```

**Response `404`**
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Product not found"
}
```

---

## Respuestas de error comunes

### 400 — Validación fallida
```json
{
  "statusCode": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "validation": {
    "body": {
      "keys": ["price"],
      "message": "\"price\" must be a positive number"
    }
  }
}
```

### 404 — Recurso no encontrado
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Product not found"
}
```

### 500 — Error interno
```json
{
  "status": "error",
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## Stack técnico

| Capa | Tecnología |
|------|-----------|
| Runtime | Node.js |
| Lenguaje | TypeScript |
| Framework | Express |
| ORM | Prisma |
| Base de datos | SQLite |
| Validación | Celebrate + Joi |
