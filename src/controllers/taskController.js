const Task = require('../models/Task');

// Crear tarea
const createTask = async (req, res) => {
  try {
    const { titulo, descripcion, responsable, fechaLimite, proyecto } = req.body;

    const tarea = new Task({
      titulo,
      descripcion,
      responsable,
      fechaLimite,
      proyecto
    });

    await tarea.save();
    res.status(201).json({ mensaje: 'Tarea creada correctamente ', tarea });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear tarea', error });
  }
};

// Obtener tareas por proyecto
const getTasksByProject = async (req, res) => {
  try {
    const tareas = await Task.find({ proyecto: req.params.projectId })
      .populate('responsable', 'nombre correo');

    res.json(tareas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener tareas', error });
  }
};

// Actualizar tarea
const updateTask = async (req, res) => {
  try {
    const tarea = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!tarea) {
      return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    res.json({ mensaje: 'Tarea actualizada correctamente ', tarea });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar tarea', error });
  }
};

// Eliminar tarea
const deleteTask = async (req, res) => {
  try {
    const tarea = await Task.findByIdAndDelete(req.params.id);

    if (!tarea) {
      return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    res.json({ mensaje: 'Tarea eliminada correctamente ' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar tarea', error });
  }
};

module.exports = { createTask, getTasksByProject, updateTask, deleteTask };