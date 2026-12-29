// Middleware centralizado para responder errores en formato JSON.
function errorHandler(error, req, res, next) {
    console.error(error);

    if (error.name === "ValidationError") {
        const errores = Object.values(error.errors).map((item) => item.message);
        return res.status(400).json({ mensaje: "Error de validación", errores });
    }

    if (error.name === "CastError") {
        return res.status(400).json({ mensaje: "Identificador o dato no válido" });
    }

    res.status(500).json({
        mensaje: "Error interno del servidor",
        ...(process.env.NODE_ENV !== "production" && { detalle: error.message })
    });
}

module.exports = errorHandler;
