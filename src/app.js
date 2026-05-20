import express from "express";
import {
  obtenerPaises,
  obtenerPais,
  obtenerPorIdioma,
  insertarPais,
  borrarPais
} from "../controller/paisesController.js";

const app = express();
app.use(express.json());

// GET /paises (todos o filtrado por idioma)
app.get("/paises", (req, res) => {
  if (req.query.idioma) {
    return obtenerPorIdioma(req, res);
  }
  return obtenerPaises(req, res);
});

// GET /paises/:nombre
app.get("/paises/:nombre", obtenerPais);

// POST /paises
app.post("/paises", insertarPais);

// DELETE /paises/:nombre
app.delete("/paises/:nombre", borrarPais);

app.listen(3000, () => {
  console.log("Servidor escuchando en http://localhost:3000");
});
