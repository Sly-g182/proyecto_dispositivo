// app.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/usersRoutes'));
app.use('/api/departamentos', require('./routes/departamentosRoutes'));
app.use('/api/sensors', require('./routes/sensorsRoutes'));
app.use('/api/events', require('./routes/eventsRoutes'));

// health
app.get('/', (req, res) => res.json({ ok: true, now: new Date() }));

module.exports = app;
