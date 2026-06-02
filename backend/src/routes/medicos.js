const express = require('express');
const router = express.Router();
const medicoController = require('../controllers/medicoController');

router.get('/', medicoController.listar);
router.get('/:id', medicoController.buscarPorId);
router.post('/', medicoController.criar);
router.put('/:id', medicoController.atualizar);
router.delete('/:id', medicoController.deletar);

module.exports = router;