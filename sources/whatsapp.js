// sources/whatsapp.js
const axios = require("axios");
async function lookupWhatsapp(phone) {
  try {
    const { data } = await axios.get(process.env.IDENTITY_API_URL, {
      params: { type: "whatsapp", q: phone },
      headers: { Authorization: `Bearer ${process.env.IDENTITY_API_KEY}` },
    });
    return { fuente: "whatsapp", telefono: phone, ...data };
  } catch (e) {
    return { fuente: "whatsapp", telefono: phone, error: e.message };
  }
}
module.exports = { lookupWhatsapp };
