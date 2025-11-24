const db = require('../db');

async function listSensors(req, res) {
    try {
        const [rows] = await db.query('SELECT * FROM sensores');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al listar sensores' });
    }
    }

    async function addSensor(req, res) {
    try {
        const { codigo, tipo, departamento } = req.body;
        if (!codigo || !tipo || !departamento) return res.status(400).json({ error: 'Faltan campos' });

        const [result] = await db.query(
        'INSERT INTO sensores (codigo_sensor, tipo, estado, id_departamento) VALUES (?, ?, "ACTIVO", ?)',
        [codigo, tipo, departamento]
        );
        const [sensorRows] = await db.query('SELECT * FROM sensores WHERE id_sensor = ?', [result.insertId]);
        res.json({ ok: true, sensor: sensorRows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error creando sensor' });
    }
    }

    async function toggleSensor(req, res) {
    try {
        const id = req.params.id;
        const [rows] = await db.query('SELECT estado FROM sensores WHERE id_sensor = ?', [id]);
        if (!rows.length) return res.status(404).json({ error: 'Sensor no existe' });

        const current = rows[0].estado;
        const next = current === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO';
        await db.query('UPDATE sensores SET estado = ? WHERE id_sensor = ?', [next, id]);
        res.json({ ok: true, estado: next });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error toggling sensor' });
    }
    }

    async function getSensorByCode(req, res) {
    try {
        const codigo = req.params.codigo;
        const [rows] = await db.query('SELECT * FROM sensores WHERE codigo_sensor = ?', [codigo]);
        if (!rows.length) return res.status(404).json({ error: 'No encontrado' });
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error' });
    }
}

module.exports = { listSensors, addSensor, toggleSensor, getSensorByCode };
