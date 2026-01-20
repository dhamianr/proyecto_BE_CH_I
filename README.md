# Backend Ecommerce - Primera Entrega

API REST para gestión de productos y carritos de compra usando Node.js y Express.

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Crear carpeta de datos
mkdir data

# Iniciar servidor
npm start

# O en modo desarrollo (con nodemon)
npm run dev
```

El servidor estará disponible en `http://localhost:8080`

## 📋 Estructura de Archivos

```
proyecto/
├── app.js                    # Servidor principal
├── ProductManager.js         # Gestor de productos
├── CartManager.js           # Gestor de carritos
├── package.json
├── routes/
│   ├── products.router.js   # Rutas de productos
│   └── carts.router.js      # Rutas de carritos
└── data/
    ├── products.json        # Base de datos de productos
    └── carts.json          # Base de datos de carritos
```

## 🛣️ Endpoints

### Productos (`/api/products`)

#### Listar todos los productos

```http
GET /api/products
```

**Respuesta:**

```json
{
  "status": "success",
  "payload": [...]
}
```

#### Obtener producto por ID

```http
GET /api/products/:pid
```

**Ejemplo:** `GET /api/products/1`

#### Crear nuevo producto

```http
POST /api/products
Content-Type: application/json

{
  "title": "Laptop Dell",
  "description": "Laptop profesional de alto rendimiento",
  "code": "DELL-001",
  "price": 1200,
  "stock": 15,
  "category": "Electrónica",
  "thumbnails": ["img1.jpg", "img2.jpg"]
}
```

**Campos:**

- `title` (String) - Requerido
- `description` (String) - Requerido
- `code` (String) - Requerido, único
- `price` (Number) - Requerido
- `stock` (Number) - Requerido
- `category` (String) - Requerido
- `thumbnails` (Array) - Opcional
- `status` (Boolean) - Opcional, por defecto `true`

#### Actualizar producto

```http
PUT /api/products/:pid
Content-Type: application/json

{
  "price": 1100,
  "stock": 20
}
```

**Nota:** No se puede actualizar el `id`

#### Eliminar producto

```http
DELETE /api/products/:pid
```

### Carritos (`/api/carts`)

#### Crear nuevo carrito

```http
POST /api/carts
```

**Respuesta:**

```json
{
  "status": "success",
  "payload": {
    "id": 1,
    "products": []
  }
}
```

#### Obtener productos de un carrito

```http
GET /api/carts/:cid
```

**Ejemplo:** `GET /api/carts/1`

#### Agregar producto al carrito

```http
POST /api/carts/:cid/product/:pid
```

**Ejemplo:** `POST /api/carts/1/product/3`

Si el producto ya existe en el carrito, se incrementa su `quantity` en 1.

## 🧪 Ejemplos de Prueba con Postman

### 1. Crear productos

```http
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "title": "Mouse Logitech",
  "description": "Mouse inalámbrico ergonómico",
  "code": "LOGI-001",
  "price": 45,
  "stock": 100,
  "category": "Accesorios"
}
```

### 2. Crear un carrito

```http
POST http://localhost:8080/api/carts
```

### 3. Agregar productos al carrito

```http
POST http://localhost:8080/api/carts/1/product/1
```

### 4. Ver el carrito

```http
GET http://localhost:8080/api/carts/1
```

## 📦 Formato de Datos

### Producto

```json
{
  "id": 1,
  "title": "Producto",
  "description": "Descripción",
  "code": "PROD-001",
  "price": 100,
  "status": true,
  "stock": 50,
  "category": "Categoría",
  "thumbnails": []
}
```

### Carrito

```json
{
  "id": 1,
  "products": [
    {
      "product": 1,
      "quantity": 2
    },
    {
      "product": 3,
      "quantity": 1
    }
  ]
}
```

## ⚠️ Manejo de Errores

Todas las respuestas de error siguen este formato:

```json
{
  "status": "error",
  "message": "Descripción del error"
}
```

Códigos de estado HTTP:

- `200` - Éxito
- `201` - Creado
- `400` - Error en la solicitud
- `404` - No encontrado
- `500` - Error del servidor

## 📝 Notas

- Los IDs se autogeneran y no pueden repetirse
- La persistencia se maneja con archivos JSON
