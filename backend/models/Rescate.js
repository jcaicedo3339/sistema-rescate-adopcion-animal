const mongoose = require("mongoose");

const rescateSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, "El título es obligatorio"],
        trim: true,
        minlength: [3, "El título debe tener al menos 3 caracteres"],
        maxlength: [120, "El título no puede superar 120 caracteres"]
    },
    descripcion: {
        type: String,
        required: [true, "La descripción es obligatoria"],
        trim: true,
        minlength: [10, "La descripción debe tener al menos 10 caracteres"],
        maxlength: [2000, "La descripción no puede superar 2000 caracteres"]
    },
    categoria: {
        type: String,
        required: [true, "La categoría es obligatoria"],
        enum: {
            values: ["Perro", "Gato", "Silvestre"],
            message: "La categoría debe ser Perro, Gato o Silvestre"
        }
    },
    urgencia: {
        type: String,
        required: [true, "La urgencia es obligatoria"],
        enum: {
            values: ["Alta", "Media", "Baja"],
            message: "La urgencia debe ser Alta, Media o Baja"
        }
    },
    estado: {
        type: String,
        enum: {
            values: ["Rescatado", "En Tratamiento", "En Adopción", "Adoptado"],
            message: "El estado indicado no es válido"
        },
        default: "Rescatado"
    }
}, {
    timestamps: true,
    versionKey: false
});

// Mongoose crea automáticamente el identificador _id de MongoDB.
module.exports = mongoose.model("Rescate", rescateSchema);
