const Project = require('../models/Project');

// Crear proyecto
const createProject = async (req, res) => {
  try {
    const { titulo, descripcion, fechaInicio, fechaFin, miembros } = req.body;

    const proyecto = new Project({
      titulo,
      descripcion,
      fechaInicio,
      fechaFin,
      miembros,
      coordinador: req.usuario.id
    });

    await proyecto.save();
    res.status(201).json({ mensaje: 'Proyecto creado correctamente ', proyecto });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear proyecto', error });
  }
};

// Obtener todos los proyectos
const getProjects = async (req, res) => {
  try {
    const proyectos = await Project.find({
      $or: [
        { coordinador: req.usuario.id },
        { miembros: req.usuario.id }
      ]
    })
    .populate('coordinador', 'nombre correo')
    .populate('miembros', 'nombre correo');

    res.json(proyectos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener proyectos', error });
  }
};

// Obtener un proyecto por ID
const getProjectById = async (req, res) => {
  try {
    const proyecto = await Project.findById(req.params.id)
      .populate('coordinador', 'nombre correo')
      .populate('miembros', 'nombre correo');

    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
    }

    res.json(proyecto);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener proyecto', error });
  }
};

// Actualizar proyecto
const updateProject = async (req, res) => {
  try {
    const proyecto = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
    }

    res.json({ mensaje: 'Proyecto actualizado correctamente ✅', proyecto });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar proyecto', error });
  }
};

// Eliminar proyecto
const deleteProject = async (req, res) => {
  try {
    const proyecto = await Project.findByIdAndDelete(req.params.id);

    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
    }

    res.json({ mensaje: 'Proyecto eliminado correctamente ' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar proyecto', error });
  }
};

module.exports = { createProject, getProjects, getProjectById, updateProject, deleteProject };