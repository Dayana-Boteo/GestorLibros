module.exports = (sequelize, Sequelize) => {
  const Prestamo = sequelize.define("prestamo", {
    fechaPrestamo: {
      type: Sequelize.DATE
    },
    fechaDevolucion: {
      type: Sequelize.DATE,
      allowNull: true
    }
  });
  return Prestamo;
};
