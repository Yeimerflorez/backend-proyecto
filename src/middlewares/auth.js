const jwt = require('jsonwebtoken');

// Verificar token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ mensaje: 'Acceso denegado, token no proporcionado' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ mensaje: 'Token inválido o expirado' });
  }
};

// Verificar rol de coordinador
const isCoordinador = (req, res, next) => {
  if (req.usuario.rol !== 'coordinador') {
    return res.status(403).json({ mensaje: 'Acceso denegado, se requiere rol de coordinador' });
  }
  next();
};

module.exports = { verifyToken, isCoordinador };
