const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'SECRETO';

async function login(req, res) {
    try {
        const { email, password } = req.body;
        const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        if (!rows.length) return res.status(401).json({ error: 'Credenciales inválidas' });

        const user = rows[0];
        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) return res.status(401).json({ error: 'Credenciales inválidas' });

        const token = jwt.sign({ id_usuario: user.id_usuario, email: user.email }, JWT_SECRET, { expiresIn: '8h' });

        res.json({ token, role: user.role || 'OPERADOR', name: user.nombre });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error del servidor' });
    }
}

module.exports = { login };
