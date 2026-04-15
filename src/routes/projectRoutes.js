const express = require('express');
const router = express.Router();
const { createProject, getProjects, getProjectById, updateProject, deleteProject } = require('../controllers/projectController');
const { verifyToken, isCoordinador } = require('../middlewares/auth');

// Obtener todos los proyectos
router.get('/', verifyToken, getProjects);

// Obtener proyecto por ID
router.get('/:id', verifyToken, getProjectById);

// Crear proyecto (solo coordinador)
router.post('/', verifyToken, isCoordinador, createProject);

// Actualizar proyecto (solo coordinador)
router.put('/:id', verifyToken, isCoordinador, updateProject);

// Eliminar proyecto (solo coordinador)
router.delete('/:id', verifyToken, isCoordinador, deleteProject);

module.exports = router;