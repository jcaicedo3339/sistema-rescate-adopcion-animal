const express = require("express");
const router = express.Router();

const {
    listarRescates,
    obtenerRescate,
    crearRescate,
    actualizarRescate,
    eliminarRescate
} = require("../controllers/rescateController");

router.get("/", listarRescates);
router.get("/:id", obtenerRescate);
router.post("/", crearRescate);
router.put("/:id", actualizarRescate);
router.delete("/:id", eliminarRescate);

module.exports = router;
