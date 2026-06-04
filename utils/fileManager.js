import fs from "fs/promises";
import path from "path";

//FUNCIÓN para obtener la ruta a la carpeta data
const getDataFilePath = (fileName) => {
    return path.resolve("./data", fileName);
};

//FUNCIÓN PARA LEER UN JSON (.json)
export const readJSON = async (fileName) => {
    try {
        const filePath = getDataFilePath(fileName);
        const data = await fs.readFile(filePath, "utf-8");
        //convertir el texto Json a in arreglo/objeto JS
    
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error al leer el archivo ${fileName}: `, error.message);
        return []; 
    }
};

// FUNCIÓN PARA ESCRIBIR EN UN JSON 
export const writeJSON = async (fileName, data) => {
    try {
        const filePath = getDataFilePath(fileName);
        // Convertimos la data JS a texto JSON ordenado
        const jsonData = JSON.stringify(data, null, 2);
        await fs.writeFile(filePath, jsonData, 'utf-8');
        return true; // Éxito

    } catch (error) {
        console.error(`Error escribiendo en ${fileName}:`, error.message);
        return false; // Fallo
    }
};

     
