const User = require('./User');
const Project = require('./Project');
const Task = require('./Task');
const Advance = require('./Advance');
const Message = require('./Message');

// Usuario y Proyecto
User.hasMany(Project, { foreignKey: 'coordinadorId', as: 'proyectosCoordinados' });
Project.belongsTo(User, { foreignKey: 'coordinadorId', as: 'coordinador' });

// Miembros del proyecto (relación muchos a muchos)
User.belongsToMany(Project, { through: 'ProjectMembers', as: 'proyectos' });
Project.belongsToMany(User, { through: 'ProjectMembers', as: 'miembros' });

// Proyecto y Tareas
Project.hasMany(Task, { foreignKey: 'proyectoId', as: 'tareas' });
Task.belongsTo(Project, { foreignKey: 'proyectoId', as: 'proyecto' });

// Usuario y Tareas
User.hasMany(Task, { foreignKey: 'responsableId', as: 'tareas' });
Task.belongsTo(User, { foreignKey: 'responsableId', as: 'responsable' });

// Proyecto y Avances
Project.hasMany(Advance, { foreignKey: 'proyectoId', as: 'avances' });
Advance.belongsTo(Project, { foreignKey: 'proyectoId', as: 'proyecto' });

// Usuario y Avances
User.hasMany(Advance, { foreignKey: 'autorId', as: 'avances' });
Advance.belongsTo(User, { foreignKey: 'autorId', as: 'autor' });

// Proyecto y Mensajes
Project.hasMany(Message, { foreignKey: 'proyectoId', as: 'mensajes' });
Message.belongsTo(Project, { foreignKey: 'proyectoId', as: 'proyecto' });

// Usuario y Mensajes
User.hasMany(Message, { foreignKey: 'autorId', as: 'mensajes' });
Message.belongsTo(User, { foreignKey: 'autorId', as: 'autor' });

module.exports = { User, Project, Task, Advance, Message };