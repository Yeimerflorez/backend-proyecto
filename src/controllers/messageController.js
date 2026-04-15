const Message = require('../models/Message');

// Crear mensaje
const createMessage = async (req, res) => {
  try {
    const { contenido, proyecto } = req.body;

    const mensaje = new Message({
      contenido,
      proyecto,
      autor: req.usuario.id
    });

    await mensaje.save();
    res.status(201).json({ mensaje: 'Mensaje enviado correctamente ', mensaje });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al enviar mensaje', error });
  }
};

// Obtener mensajes por proyecto
const getMessagesByProject = async (req, res) => {
  try {
    const mensajes = await Message.find({ proyecto: req.params.projectId })
      .populate('autor', 'nombre correo')
      .sort({ createdAt: 1 });

    res.json(mensajes);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener mensajes', error });
  }
};

// Eliminar mensaje
const deleteMessage = async (req, res) => {
  try {
    const mensaje = await Message.findByIdAndDelete(req.params.id);

    if (!mensaje) {
      return res.status(404).json({ mensaje: 'Mensaje no encontrado' });
    }

    res.json({ mensaje: 'Mensaje eliminado correctamente ' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar mensaje', error });
  }
};

module.exports = { createMessage, getMessagesByProject, deleteMessage };
