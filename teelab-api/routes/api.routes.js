const express = require('express');
const router = express.Router();

const camisetasCtrl = require('../controllers/camisetas.controller');
const comandasCtrl = require('../controllers/comandas.controller');

router.get('/camisetas', camisetasCtrl.listar);
router.get('/camisetas/:id', camisetasCtrl.detalle);

router.post('/comandas', comandasCtrl.crear);
router.get('/comandas', comandasCtrl.listar);
router.get('/comandas/:id', comandasCtrl.detalle);

module.exports = router;