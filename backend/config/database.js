
const mongoose = require("mongoose");

async function conectarDB() {
    if (!process.env.MONGO_URI) {
        throw new Error("Falta configurar MONGO_URI en el archivo .env");
    }

    try {
    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 30000,
        connectTimeoutMS: 30000,
        family: 4
    });

        console.log("MongoDB conectado correctamente");
    } catch (error) {
        console.error("Nombre del error:", error.name);
        console.error("Mensaje:", error.message);
        console.error("Código:", error.code || "No disponible");

        if (error.reason) {
            console.error("Detalle de conexión:", error.reason);
        }

        if (error.cause) {
            console.error("Causa:", error.cause);
        }

        throw error;
    }
}

module.exports = conectarDB;
