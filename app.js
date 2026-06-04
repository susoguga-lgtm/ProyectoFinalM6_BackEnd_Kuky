import express from "express";
// Importamos las rutas que creamos antes
import productRoutes from "./routes/productos.routes.js";
import salesRoutes from "./routes/ventas.routes.js";

// Inicializamos la aplicación Express (Paquetes npm)
const app = express();

// CONFIGURACIÓN DE MIDDLEWARE (Fundamental) 

// Req 3, 4b, 4c: Middlewere para leer JSON en el body de las peticiones 
// Sin esto, req.body llegaría undefined y nada funcionaría.
app.use(express.json()); 

//  Middleware para seguridad básica (Cors, Helmet, etc.)
// app.use(cors()); // Lo activas si necesitas conectar un frontend real en otro puerto

// CONEXIÓN DE RUTAS 

// Conectamos las rutas de productos bajo el prefijo "/api"
app.use("/api", productRoutes);
// Conectamos las rutas de ventas bajo el prefijo "/api"
app.use("/api", salesRoutes);

// Ruta base opcional para verificar que el servidor respira
app.get("/", (req, res) => {
    res.status(200).json({ "message": "API de Proyecto Final M6 (E-commerce) online" });
});

// MANEJO DE RUTAS NO ENCONTRADAS (Req 5 - 404 handling) 
app.use((req, res) => {
    // Req 5: Códigos de estado (404 Not Found)
    res.status(404).json({ "error": "Ruta no encontrada" });
});

// CONFIGURACIÓN DEL PUERTO Y INICIO DEL SERVIDOR 
const PORT = 3000;

app.listen(PORT, () => {
    
    console.log(` Servidor  escuchando en http://localhost:${PORT}`);
    

    
});