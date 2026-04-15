const Advance = require('../models/Advance');

// Crear avance
const createAdvance = async (req, res) => {
  try {
    const { descripcion, proyecto } = req.body;

    const avance = new Advance({
      descripcion,
      proyecto,
      autor: req.usuario.id
    });

    await avance.save();
    res.status(201).json({ mensaje: 'Avance registrado correctamente ', avance });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar avance', error });
  }
};

// Obtener avances por proyecto
const getAdvancesByProject = async (req, res) => {
  try {
    const avances = await Advance.find({ proyecto: req.params.projectId })
      .populate('autor', 'nombre correo')
      .sort({ createdAt: -1 });

    res.json(avances);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener avances', error });
  }
};

// Eliminar avance
const deleteAdvance = async (req, res) => {
  try {
    const avance = await Advance.findByIdAndDelete(req.params.id);

    if (!avance) {
      return res.status(404).json({ mensaje: 'Avance no encontrado' });
    }

    res.json({ mensaje: 'Avance eliminado correctamente ' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar avance', error });
  }
};

module.exports = { createAdvance, getAdvancesByProject, deleteAdvance };