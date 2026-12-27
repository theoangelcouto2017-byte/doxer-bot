// sources/instagram.js
const axios = require("axios");
async function lookupInstagram(handle) {
  try {
    const { data } = await axios.get(process.env.IDENTITY_API_URL, {
      params: { type: "instagram", q: handle },
      headers: { Authorization: `Bearer ${process.env.IDENTITY_API_KEY}` },
    });
    return { fuente: "instagram", handle, ...data };
  } catch (e) {
    return { fuente: "instagram", handle, error: e.message };
  }
}
module.exports = { lookupInstagram };
