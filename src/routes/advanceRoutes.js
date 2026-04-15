const express = require('express');
const router = express.Router();
const { createAdvance, getAdvancesByProject, deleteAdvance } = require('../controllers/advanceController');
const { verifyToken } = require('../middlewares/auth');

// Obtener avances por proyecto
router.get('/:projectId', verifyToken, getAdvancesByProject);

// Crear avance
router.post('/', verifyToken, createAdvance);

// Eliminar avance
router.delete('/:id', verifyToken, deleteAdvance);

module.exports = router;