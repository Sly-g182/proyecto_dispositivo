const express = require('express');
const router = express.Router();
const { registrarEvento, obtenerEventos } = require('../controllers/eventsController');

router.post('/', registrarEvento);
router.get('/', obtenerEventos);

module.exports = router;
