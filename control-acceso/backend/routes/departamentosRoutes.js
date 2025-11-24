const express = require('express');
const router = express.Router();
const { createDepartamento, listDepartamentos } = require('../controllers/departamentosController');

router.post('/', createDepartamento);
router.get('/', listDepartamentos);

module.exports = router;
