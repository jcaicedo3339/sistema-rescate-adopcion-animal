const mongoose = require("mongoose");
const Rescate = require("../models/Rescate");

// GET /rescates - lista todos los casos.
exports.listarRescates = async (req, res, next) => {
    try {
        const rescates = await Rescate.find().sort({ createdAt: -1 });
        res.status(200).json({
            total: rescates.length,
            datos: rescates
        });
    } catch (error) {
        next(error);
    }
};

// GET /rescates/:id - obtiene un caso por su identificador.
exports.obtenerRescate = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: "El ID proporcionado no es válido" });
        }

        const rescate = await Rescate.findById(req.params.id);
        if (!rescate) {
            return res.status(404).json({ mensaje: "Caso de rescate no encontrado" });
        }

        res.status(200).json(rescate);
    } catch (error) {
        next(error);
    }
};

// POST /rescates - registra un nuevo caso.
exports.crearRescate = async (req, res, next) => {
    try {
        const { titulo, descripcion, categoria, urgencia, estado } = req.body;

        const nuevoRescate = await Rescate.create({
            titulo,
            descripcion,
            categoria,
            urgencia,
            ...(estado !== undefined && { estado })
        });

        res.status(201).json({
            mensaje: "Caso de rescate registrado correctamente",
            datos: nuevoRescate
        });
    } catch (error) {
        next(error);
    }
};

// PUT /rescates/:id - actualiza los datos enviados del caso.
exports.actualizarRescate = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: "El ID proporcionado no es válido" });
        }

        const camposPermitidos = ["titulo", "descripcion", "categoria", "urgencia", "estado"];
        const actualizacion = {};

        for (const campo of camposPermitidos) {
            if (req.body[campo] !== undefined) {
                actualizacion[campo] = req.body[campo];
            }
        }

        if (Object.keys(actualizacion).length === 0) {
            return res.status(400).json({ mensaje: "Debe enviar al menos un campo válido para actualizar" });
        }

        const rescateActualizado = await Rescate.findByIdAndUpdate(
            req.params.id,
            actualizacion,
            { new: true, runValidators: true }
        );

        if (!rescateActualizado) {
            return res.status(404).json({ mensaje: "Caso de rescate no encontrado" });
        }

        res.status(200).json({
            mensaje: "Caso actualizado correctamente",
            datos: rescateActualizado
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /rescates/:id - elimina un caso.
exports.eliminarRescate = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: "El ID proporcionado no es válido" });
        }

        const rescateEliminado = await Rescate.findByIdAndDelete(req.params.id);
        if (!rescateEliminado) {
            return res.status(404).json({ mensaje: "Caso de rescate no encontrado" });
        }

        res.status(200).json({ mensaje: "Caso eliminado correctamente" });
    } catch (error) {
        next(error);
    }
};
