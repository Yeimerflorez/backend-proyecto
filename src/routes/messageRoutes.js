const express = require('express');
const router = express.Router();
const { createMessage, getMessagesByProject, deleteMessage } = require('../controllers/messageController');
const { verifyToken } = require('../middlewares/auth');

// Obtener mensajes por proyecto
router.get('/:projectId', verifyToken, getMessagesByProject);

// Crear mensaje
router.post('/', verifyToken, createMessage);

// Eliminar mensaje
router.delete('/:id', verifyToken, deleteMessage);

module.exports = router;