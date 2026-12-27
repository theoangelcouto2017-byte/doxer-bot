// sources/nombre.js
const axios = require("axios");
async function lookupNombre(nombreCompleto) {
  try {
    const { data } = await axios.get(process.env.IDENTITY_API_URL, {
      params: { type: "nombre", q: nombreCompleto },
      headers: { Authorization: `Bearer ${process.env.IDENTITY_API_KEY}` },
    });
    return { fuente: "nombre", consulta: nombreCompleto, ...data };
  } catch (e) {
    return { fuente: "nombre", consulta: nombreCompleto, error: e.message };
  }
}
module.exports = { lookupNombre };
