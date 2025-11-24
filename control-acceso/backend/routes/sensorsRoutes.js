const express = require('express');
const router = express.Router();
const {
    listSensors,
    addSensor,
    toggleSensor,
    getSensorByCode
} = require('../controllers/sensorsController');

// listar
router.get('/', listSensors);
// agregar
router.post('/', addSensor);
// toggle (activar/inactivar)
router.post('/:id/toggle', toggleSensor);

// buscar por código (opcional)
router.get('/code/:codigo', getSensorByCode);

module.exports = router;
