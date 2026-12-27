module.exports = {
  // Proveedores de "dox" — tú los eliges y pagas la API
  providers: {
    // Ejemplo: una API que dado un username/ID devuelva datos personales
    identity: process.env.IDENTITY_API_URL,
  },
  // Campos que quieres devolver siempre
  outputFields: ["nombre_completo", "dni", "direccion", "telefono", "email"],
};
