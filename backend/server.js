
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const conectarDB = require("./config/database");
const rescateRoutes = require("./routes/rescateRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(express.json({ limit: "20kb" }));

const origenPermitido = process.env.FRONTEND_ORIGIN;

app.use(cors({
    origin: origenPermitido
        ? origenPermitido.split(",").map(item => item.trim())
        : false
}));

app.use("/rescates", rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        mensaje: "Demasiadas solicitudes. Intente más tarde."
    }
}));

app.get("/", (req, res) => {
    res.status(200).json({
        mensaje: "API del Sistema de Control de Rescate Animal activa",
        estado: "Servidor funcionando"
    });
});

app.use("/rescates", rescateRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        console.log("Iniciando conexión con MongoDB...");

        await conectarDB();

        console.log("Conexión con MongoDB establecida.");

        const servidor = app.listen(PORT, () => {
            console.log(`Servidor activo en http://localhost:${PORT}`);
        });

        servidor.on("error", error => {
            console.error("Error al iniciar Express:", error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error("ERROR AL INICIAR EL BACKEND");
        console.error("Tipo:", error.name);
        console.error("Código:", error.code || "No disponible");
        console.error("Mensaje:", error.message);

        process.exit(1);
    }
}

iniciarServidor();
