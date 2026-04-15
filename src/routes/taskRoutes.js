const express = require('express');
const router = express.Router();
const { createTask, getTasksByProject, updateTask, deleteTask } = require('../controllers/taskController');
const { verifyToken, isCoordinador } = require('../middlewares/auth');

// Obtener tareas por proyecto
router.get('/:projectId', verifyToken, getTasksByProject);

// Crear tarea (solo coordinador)
router.post('/', verifyToken, isCoordinador, createTask);

// Actualizar tarea
router.put('/:id', verifyToken, updateTask);

// Eliminar tarea (solo coordinador)
router.delete('/:id', verifyToken, isCoordinador, deleteTask);

module.exports = router;