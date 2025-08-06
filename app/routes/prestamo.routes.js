module.exports = app => {
  const prestamos = require("../controllers/prestamo.controller.js");
  const router = require("express").Router();

  router.post("/create", prestamos.create); // Asignar libro a estudiante
  router.get("/estudiante/:id", prestamos.findByEstudiante); // Consultar libros prestados a un estudiante
  router.put("/devolver/:id", prestamos.markAsReturned); // Marcar libro como devuelto

  app.use("/api/prestamos", router);
};
