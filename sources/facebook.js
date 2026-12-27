// sources/facebook.js
const axios = require("axios");
async function lookupFacebook(profile) {
  try {
    const { data } = await axios.get(process.env.IDENTITY_API_URL, {
      params: { type: "facebook", q: profile },
      headers: { Authorization: `Bearer ${process.env.IDENTITY_API_KEY}` },
    });
    return { fuente: "facebook", perfil: profile, ...data };
  } catch (e) {
    return { fuente: "facebook", perfil: profile, error: e.message };
  }
}
module.exports = { lookupFacebook };
