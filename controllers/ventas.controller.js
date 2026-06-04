import * as salesService from "../services/ventas.service.js";

// CONTROLADOR: OBTENER TODAS LAS VENTAS (Req 4e) 
export const getSales = async (req, res) => {
    try {
        const sales = await salesService.getAllSales();
        // Respondemos con 200 OK
        res.status(200).json(sales);
    } catch (error) {
        // Req 2: Manejo de errores 
        console.error("Error en getSales controller:", error.message);
        // Req 5: Códigos de estado (500 Internal Server Error)
        res.status(500).json({ "error": "Error interno del servidor al obtener ventas" });
    }
};

// CONTROLADOR: CREAR UNA NUEVA VENTA (Req 3 + Lógica Inventario) 
export const createSale = async (req, res) => {
    try {
        // Asumimos que el front envía un JSON en el body con la estructura (Req 3):
        // { "items": [ { "id": "p1", "quantity": 2 }, { "id": "p2", "quantity": 1 } ] }
        const itemsToBuy = req.body.items;

        // Validación básica : verificar que vengan ítems
        if (!itemsToBuy || !Array.isArray(itemsToBuy) || itemsToBuy.length === 0) {
            // Req 5: Código 400 Bad Request (Faltan datos)
            return res.status(400).json({ "error": "Faltan ítems para la venta o el formato es incorrecto" });
        }

        // Llamamos a la lógica de negocio (service) que hace la magia del inventario y UUID
        const result = await salesService.createSale(itemsToBuy);

        if (result.error) {
            // Si el servicio devuelve un error (ej: falta stock o ID no encontrado)
            // Respondemos con 400 Bad Request y el mensaje específico
            return res.status(400).json({ "error": result.error });
        }

        // Si la venta fue exitosa
        // Req 5: Código 201 Created (Registró nueva POST /venta)
        res.status(201).json(result);
    } catch (error) {
        // Req 2: Manejo de errores 
        console.error("Error en createSale controller:", error.message);
        // Req 5: Códigos de estado (500)
        res.status(500).json({ "error": "Error interno del servidor al procesar la venta" });
    }
};