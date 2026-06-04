import { Router } from "express";
import * as salesController from "../controllers/ventas.controller.js";

const router = Router();

// Definimos las rutas para ventas (Req 4e y Req 3)

// /ventas GET: Devuelve todas las ventas almacenadas en ventas.json (Req 4e)
router.get("/ventas", salesController.getSales);

// /venta POST: Guarda los datos para realizar una nueva venta (Req 3)
router.post("/venta", salesController.createSale);

export default router;