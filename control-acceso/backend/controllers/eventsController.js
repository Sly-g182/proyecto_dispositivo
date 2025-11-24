const db = require('../db');

async function registrarEvento(req, res) {
    try {
        const { id_sensor = null, id_usuario = null, tipo_evento, resultado } = req.body;
        if (!tipo_evento || !resultado) return res.status(400).json({ error: 'Faltan datos' });

        const [result] = await db.query(
        'INSERT INTO eventos_acceso (id_sensor, id_usuario, tipo_evento, resultado) VALUES (?, ?, ?, ?)',
        [id_sensor, id_usuario, tipo_evento, resultado]
        );

        res.json({ ok: true, id_evento: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error registrando evento' });
    }
    }

    async function obtenerEventos(req, res) {
    try {
        const [rows] = await db.query(
        `SELECT e.*, s.codigo_sensor, u.nombre as usuario_nombre
        FROM eventos_acceso e
        LEFT JOIN sensores s ON e.id_sensor = s.id_sensor
        LEFT JOIN usuarios u ON e.id_usuario = u.id_usuario
        ORDER BY e.fecha_hora DESC
        `
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error obteniendo eventos' });
    }
}

module.exports = { registrarEvento, obtenerEventos };
