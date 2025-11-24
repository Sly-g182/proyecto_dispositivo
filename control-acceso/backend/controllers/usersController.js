const db = require('../db');
const bcrypt = require('bcrypt');

async function createUser(req, res) {
    try {
        const { nombre, email, password, estado = 'ACTIVO', otros_datos = null, id_departamento = null, role = 'OPERADOR' } = req.body;
        const password_hash = await bcrypt.hash(password, 10);

        const [result] = await db.query(
        'INSERT INTO usuarios (nombre, email, password_hash, estado, otros_datos, role) VALUES (?, ?, ?, ?, ?, ?)',
        [nombre, email, password_hash, estado, otros_datos, role]
        );

        res.json({ ok: true, id_usuario: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error creando usuario' });
    }
    }

    async function listUsers(req, res) {
    try {
        const [rows] = await db.query('SELECT id_usuario, nombre, email, estado, otros_datos, role FROM usuarios');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error servidor' });
    }
}

module.exports = { createUser, listUsers };
