const db = require('../db');

async function createDepartamento(req, res) {
    try {
        const { numero, torre, otros_datos = null } = req.body;
        const [result] = await db.query('INSERT INTO departamentos (numero, torre, otros_datos) VALUES (?, ?, ?)', [numero, torre, otros_datos]);
        res.json({ ok: true, id_departamento: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error creando departamento' });
    }
    }

    async function listDepartamentos(req, res) {
    try {
        const [rows] = await db.query('SELECT * FROM departamentos');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error servidor' });
    }
}

module.exports = { createDepartamento, listDepartamentos };
