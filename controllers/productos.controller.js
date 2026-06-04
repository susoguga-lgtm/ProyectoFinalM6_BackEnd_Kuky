import * as productService from "../services/productos.service.js";

// CONTROLADOR: OBTENER TODOS LOS PRODUCTOS (Req 4a) 
export const getProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        // Respondemos con 200 OK 
        res.status(200).json(products);
    } catch (error) {
        // Req 2: Manejo de errores
        console.error("Error en getProducts controller:", error.message);
        // Req 5: Códigos de estado (500 Internal Server Error)
        res.status(500).json({ "error": "Error interno del servidor al obtener productos" });
    }
};

// CONTROLADOR: AGREGAR UN PRODUCTO (Req 4b) 
export const createProduct = async (req, res) => {
    try {
        const newProductData = req.body; // Los datos vienen en el body de la petición

        // Validación básica: verificar campos requeridos
        if (!newProductData.id || !newProductData.name || !newProductData.price || !newProductData.stock) {
            // Req 5: Código 400 Bad Request (Faltan datos)
            return res.status(400).json({ "error": "Faltan campos requeridos (id, name, price, stock)" });
        }

        const createdProduct = await productService.addProduct(newProductData);

        if (createdProduct) {
            // Req 5: Código 201 Created 
            res.status(201).json(createdProduct);
        } else {
            res.status(500).json({ "error": "No se pudo guardar el producto" });
        }
    } catch (error) {
        // Req 2: Manejo de errores 
        console.error("Error en createProduct controller:", error.message);
        // Req 5: Códigos de estado (500)
        res.status(500).json({ "error": "Error interno del servidor al crear producto" });
    }
};

// CONTROLADOR: ACTUALIZAR UN PRODUCTO (Req 4c) 
export const updateProduct = async (req, res) => {
    try {
        const id = req.body.id; // El ID lo recibimos del body
        const updatedData = req.body;

        if (!id) {
            // Req 5: Código 400 Bad Request
            return res.status(400).json({ "error": "ID de producto requerido en el body" });
        }

        const updatedProduct = await productService.updateProduct(id, updatedData);

        if (updatedProduct) {
            // Respondemos con 200 OK
            res.status(200).json(updatedProduct);
        } else {
            // Req 5: Código 404 Not Found (Producto no encontrado)
            res.status(404).json({ "error": `Producto con ID ${id} no encontrado` });
        }
    } catch (error) {
        // Req 2: Manejo de errores
        console.error("Error en updateProduct controller:", error.message);
        // Req 5: Códigos de estado (500)
        res.status(500).json({ "error": "Error interno del servidor al actualizar producto" });
    }
};

// --- CONTROLADOR: ELIMINAR UN PRODUCTO (Req 4d) ---
export const deleteProduct = async (req, res) => {
    try {
        const id = req.body.id; // El ID lo recibimos del body (como dice el enunciado)

        if (!id) {
            // Req 5: Código 400 Bad Request
            return res.status(400).json({ "error": "ID de producto requerido en el body" });
        }

        const success = await productService.deleteProduct(id);

        if (success) {
            // Req 5: Código 200 OK (o 204 No Content, pero 200 con mensaje es más claro para el front)
            res.status(200).json({ "message": `Producto con ID ${id} eliminado exitosamente` });
        } else {
            // Req 5: Código 404 Not Found
            res.status(404).json({ "error": `Producto con ID ${id} no encontrado` });
        }
    } catch (error) {
        // Req 2: Manejo de errores
        console.error("Error en deleteProduct controller:", error.message);
        // Req 5: Códigos de estado (500)
        res.status(500).json({ "error": "Error interno del servidor al eliminar producto" });
    }
};