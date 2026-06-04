import { readJSON, writeJSON } from "../utils/fileManager.js";

const PRODUCTS_FILE = "productos.json";

// OBTENER TODOS LOS PRODUCTOS (Req 4a)
export const getAllProducts = async () => {
    return await readJSON(PRODUCTS_FILE);
};

// OBTENER UN PRODUCTO POR ID (Auxiliar, útil para Controllers) 
export const getProductById = async (id) => {
    const products = await getAllProducts();
    // Buscamos el producto con el ID correspondiente
    return products.find(p => p.id === id);
};

// AGREGAR UN PRODUCTO (Req 4b) 
export const addProduct = async (newProductData) => {
    const products = await getAllProducts();

    // Estructura básica de producto esperada (id, name, price, stock)
    const newProduct = {
        // En un proyecto real, generaríamos el ID aquí si no viene del front
        id: newProductData.id, 
        name: newProductData.name,
        price: Number(newProductData.price), // Aseguramos número
        stock: Number(newProductData.stock)  // Aseguramos número
    };

    products.push(newProduct);
    const success = await writeJSON(PRODUCTS_FILE, products);
    return success ? newProduct : null; // Devolvemos el producto creado o null
};

// ACTUALIZAR UN PRODUCTO (Req 4c) 
export const updateProduct = async (id, updatedData) => {
    const products = await getAllProducts();
    // Buscamos el índice del producto
    const index = products.findIndex(p => p.id === id);

    if (index === -1) return null; // No encontrado

    // Actualizamos los campos recibidos, manteniendo el ID y campos no enviados
    products[index] = {
        ...products[index], // Datos viejos
        name: updatedData.name || products[index].name,
        price: Number(updatedData.price) || products[index].price,
        stock: Number(updatedData.stock) || products[index].stock
    };

    const success = await writeJSON(PRODUCTS_FILE, products);
    return success ? products[index] : null; // Devolvemos el producto actualizado o null
};

// ELIMINAR UN PRODUCTO (Req 4d) 
export const deleteProduct = async (id) => {
    const products = await getAllProducts();
    const initialLength = products.length;

    // Filtramos para mantener todos EXCEPTO el que queremos borrar
    const updatedProducts = products.filter(p => p.id !== id);

    if (updatedProducts.length === initialLength) return false; // No encontrado

    const success = await writeJSON(PRODUCTS_FILE, updatedProducts);
    return success; // Devolvemos true si se escribió exitosamente
};

//  DISMINUIR STOCK (Para Ventas) 
// Recibe el ID del producto y la cantidad a disminuir
export const reduceStock = async (id, quantity) => {
    const products = await getAllProducts();
    const index = products.findIndex(p => p.id === id);

    if (index === -1) return false; // Producto no encontrado

    // Verificamos si hay suficiente stock
    if (products[index].stock < quantity) {
        return false; // Stock insuficiente
    }

    // Disminuimos el stock
    products[index].stock -= quantity;

    // Guardamos los cambios en productos.json
    const success = await writeJSON(PRODUCTS_FILE, products);
    return success; // True si se actualizó correctamente
};