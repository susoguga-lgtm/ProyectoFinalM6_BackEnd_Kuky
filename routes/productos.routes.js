import { Router } from "express";
import * as productController from "../controllers/productos.controller.js";

const router = Router();

// Definimos las rutas usando el Router de Express 

// /productos GET: Devuelve todos los productos (Req 4a)
router.get("/productos", productController.getProducts);

// /productos POST: Almacena los datos de un nuevo producto (Req 4b)
router.post("/productos", productController.createProduct);

// /producto PUT: Recibe los datos modificados y los actualiza (Req 4c)
router.put("/producto", productController.updateProduct);

// /producto DELETE: Recibe el id y lo elimina (Req 4d)
router.delete("/producto", productController.deleteProduct);

export default router;