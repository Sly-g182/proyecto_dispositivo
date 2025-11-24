const express = require("express");
const router = express.Router();
const { validarAcceso } = require("../controllers/accessController");

router.post("/", validarAcceso);

module.exports = router;
