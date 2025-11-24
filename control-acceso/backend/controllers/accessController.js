// Lista de UIDs autorizados (puedes agregar más)
const authorizedUIDs = {
    "33A7992F": { usuario: "Llavero Azul", departamento: "101" },
    "86B7B4F8": { usuario: "Tarjeta Blanca", departamento: "102" }
};

// POST /api/access
exports.validarAcceso = (req, res) => {
    const { uid, nodo } = req.body;

    if (!uid || !nodo) {
        return res.status(400).json({ error: "Faltan datos" });
    }

    const uidUpper = uid.toUpperCase();

    // Validar UIDs autorizados
    if (authorizedUIDs[uidUpper]) {
        return res.json({
            access: true,
            usuario: authorizedUIDs[uidUpper].usuario,
            departamento: authorizedUIDs[uidUpper].departamento
        });
    }

    return res.json({
        access: false,
        usuario: "DESCONOCIDO",
        departamento: "N/A"
    });
};
