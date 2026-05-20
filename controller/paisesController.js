import fs from "fs";
import path from "path";

const archivoPath = path.join(process.cwd(), "data", "data.json");

function leerJSON() {
  const raw = fs.readFileSync(archivoPath, "utf8");
  return JSON.parse(raw);
}

function escribirJSON(data) {
  fs.writeFileSync(archivoPath, JSON.stringify(data, null, 2));
}

// 1. GET /paises
export const obtenerPaises = (req, res) => {
  const paises = leerJSON();
  res.json(paises);
};

// 2. GET /paises/:nombre
export const obtenerPais = (req, res) => {
  const { nombre } = req.params;
  const paises = leerJSON();

  const pais = paises.find(
    p => p.pais.toLowerCase() === nombre.toLowerCase()
  );

  if (!pais) {
    return res.status(404).json({ error: "País no encontrado" });
  }

  res.json(pais);
};

// 3. GET /paises?idioma=italiano
export const obtenerPorIdioma = (req, res) => {
  const { idioma } = req.query;
  const paises = leerJSON();

  const filtrados = paises.filter(p =>
    p.idioma.map(i => i.toLowerCase()).includes(idioma.toLowerCase())
  );

  res.json(filtrados);
};

// 4. POST /paises
export const insertarPais = (req, res) => {
  const nuevoPais = req.body;
  const paises = leerJSON();

  paises.push(nuevoPais);
  escribirJSON(paises);

  res.status(201).json({
    mensaje: "País agregado",
    data: nuevoPais
  });
};

// 5. DELETE /paises/:nombre
export const borrarPais = (req, res) => {
  const { nombre } = req.params;
  const paises = leerJSON();

  const filtrados = paises.filter(
    p => p.pais.toLowerCase() !== nombre.toLowerCase()
  );

  if (filtrados.length === paises.length) {
    return res.status(404).json({ error: "País no encontrado" });
  }

  escribirJSON(filtrados);
  res.json({ mensaje: "País eliminado" });
};
