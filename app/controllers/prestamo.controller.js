const db = require("../models");
const Prestamo = db.prestamo;
const Libro = db.libro;
const Estudiante = db.estudiante;
const Op = db.Sequelize.Op;

exports.create = async (req, res) => {
  const { libroId, estudianteId, fechaPrestamo } = req.body;

  if (!libroId || !estudianteId || !fechaPrestamo) {
    res.status(400).send({ message: "Datos incompletos para el préstamo." });
    return;
  }

  try {
    const libro = await Libro.findByPk(libroId);
    if (!libro || !libro.disponible) {
      return res.status(400).send({ message: "El libro no está disponible para préstamo." });
    }

    const prestamo = await Prestamo.create({ libroId, estudianteId, fechaPrestamo });
    await libro.update({ disponible: false });

    res.send(prestamo);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

exports.findByEstudiante = (req, res) => {
  const id = req.params.id;

  Prestamo.findAll({
    where: { estudianteId: id },
    include: [{ model: Libro }]
  })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.markAsReturned = async (req, res) => {
  const id = req.params.id;
  const { fechaDevolucion } = req.body;

  try {
    const prestamo = await Prestamo.findByPk(id);
    if (!prestamo) {
      return res.status(404).send({ message: "Préstamo no encontrado." });
    }

    await prestamo.update({ fechaDevolucion });

    const libro = await Libro.findByPk(prestamo.libroId);
    await libro.update({ disponible: true });

    res.send({ message: "Libro marcado como devuelto." });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
