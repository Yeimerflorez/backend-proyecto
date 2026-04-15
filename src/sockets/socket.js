module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Usuario conectado ', socket.id);

    // Unirse a un proyecto
    socket.on('joinProject', (projectId) => {
      socket.join(projectId);
      console.log(`Usuario ${socket.id} se unió al proyecto ${projectId}`);
    });

    // Nuevo avance registrado
    socket.on('newAdvance', (data) => {
      io.to(data.projectId).emit('advanceReceived', data);
    });

    // Nuevo documento subido
    socket.on('newDocument', (data) => {
      io.to(data.projectId).emit('documentReceived', data);
    });

    // Chat interno del proyecto
    socket.on('sendMessage', (data) => {
      io.to(data.projectId).emit('messageReceived', data);
    });

    // Desconexión
    socket.on('disconnect', () => {
      console.log('Usuario desconectado ❌', socket.id);
    });
  });
};