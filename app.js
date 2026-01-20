import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import ProductManager from "./ProductManager.js";
import CartManager from "./CartManager.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";

// Obtener __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 8080;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Inicializar managers
const productManager = new ProductManager(
  join(__dirname, "data", "products.json")
);
const cartManager = new CartManager(join(__dirname, "data", "carts.json"));

// Rutas
app.use("/api/products", productsRouter(productManager));
app.use("/api/carts", cartsRouter(cartManager));

// Ruta raíz
app.get("/", (req, res) => {
  res.json({
    message: "API de E-commerce",
    endpoints: {
      products: "/api/products",
      carts: "/api/carts",
    },
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Ruta no encontrada",
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en puerto ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
