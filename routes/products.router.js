import { Router } from "express";

const router = Router();

const productsRouter = (productManager) => {
  // GET / - Listar todos los productos
  router.get("/", async (req, res) => {
    try {
      const products = await productManager.getProducts();
      res.json({ status: "success", payload: products });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  });

  // GET /:pid - Obtener producto por ID
  router.get("/:pid", async (req, res) => {
    try {
      const product = await productManager.getProductById(req.params.pid);

      if (!product) {
        return res.status(404).json({
          status: "error",
          message: "Producto no encontrado",
        });
      }

      res.json({ status: "success", payload: product });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  });

  // POST / - Agregar nuevo producto
  router.post("/", async (req, res) => {
    try {
      const { title, description, code, price, stock, category, thumbnails } =
        req.body;

      // Validar campos requeridos
      if (!title || !description || !code || !price || !stock || !category) {
        return res.status(400).json({
          status: "error",
          message: "Todos los campos son requeridos excepto thumbnails",
        });
      }

      const productData = {
        title,
        description,
        code,
        price: Number(price),
        status: true, // Por defecto true
        stock: Number(stock),
        category,
        thumbnails: thumbnails || [],
      };

      const newProduct = await productManager.addProduct(productData);
      res.status(201).json({ status: "success", payload: newProduct });
    } catch (error) {
      res.status(400).json({ status: "error", message: error.message });
    }
  });

  // PUT /:pid - Actualizar producto
  router.put("/:pid", async (req, res) => {
    try {
      const { id, ...updateData } = req.body; // Excluir id del body
      const updatedProduct = await productManager.updateProduct(
        req.params.pid,
        updateData
      );

      if (!updatedProduct) {
        return res.status(404).json({
          status: "error",
          message: "Producto no encontrado",
        });
      }

      res.json({ status: "success", payload: updatedProduct });
    } catch (error) {
      res.status(400).json({ status: "error", message: error.message });
    }
  });

  // DELETE /:pid - Eliminar producto
  router.delete("/:pid", async (req, res) => {
    try {
      const deleted = await productManager.deleteProduct(req.params.pid);

      if (!deleted) {
        return res.status(404).json({
          status: "error",
          message: "Producto no encontrado",
        });
      }

      res.json({
        status: "success",
        message: "Producto eliminado correctamente",
      });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  });

  return router;
};

export default productsRouter;
