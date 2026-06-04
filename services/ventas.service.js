import { readJSON, writeJSON } from "../utils/fileManager.js";
import { reduceStock, getProductById } from "./productos.service.js"; // Importamos lógica de stock
import { v4 as uuidv4 } from "uuid"; // Paquete UUID (Req 3)

const SALES_FILE = "ventas.json";

// OBTENER TODAS LAS VENTAS (Req 4e) 
export const getAllSales = async () => {
    return await readJSON(SALES_FILE);
};

// CREAR UNA NUEVA VENTA (Req 3 + Lógica Inventario) 
export const createSale = async (itemsToBuy) => {
    const sales = await getAllSales();
    let totalSale = 0;
    const saleItems = []; // Detalle de la venta con precios y sub_totales

    // 1. Verificamos stock y calculamos totales para CADA producto
    for (const item of itemsToBuy) {
        const product = await getProductById(item.id);

        if (!product) {
            return { error: `Producto con ID ${item.id} no encontrado` };
        }

        if (product.stock < item.quantity) {
            return { error: `Stock insuficiente para ${product.name}. Disponible: ${product.stock}, Solicitado: ${item.quantity}` };
        }

        // Si hay stock, preparamos el ítem para la venta
        const subTotal = product.price * item.quantity;
        totalSale += subTotal;
        saleItems.push({
            product_id: product.id,
            product_name: product.name,
            quantity: item.quantity,
            price: product.price,
            sub_total: subTotal
        });
    }

    // 2. Si llegamos aquí, TODOS los productos tienen stock. Procedemos a disminuirlo.
    // Usamos otra iteración para asegurar que solo reducimos si TODA la venta es viable.
    for (const item of itemsToBuy) {
        const reduceSuccess = await reduceStock(item.id, item.quantity);
        if (!reduceSuccess) {
            // Esto no debería pasar si la verificación anterior funcionó, pero por seguridad lo hacemos
            return { error: `Error técnico actualizando stock para ${item.id}` };
        }
    }

    // 3. Generamos la venta final (Req 3)
    const newSale = {
        id: uuidv4(), // ID generado con UUID (Req 3 )
        items: saleItems,
        total: totalSale,
        date: new Date().toISOString() // Fecha y hora actuales
    };

    sales.push(newSale);
    const success = await writeJSON(SALES_FILE, sales);

    return success ? newSale : { error: "Error guardando la venta" }; // Devolvemos la venta creada o error
};