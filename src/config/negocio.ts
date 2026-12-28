// NS-40 · Datos del negocio para Google (datos estructurados de negocio local).
// Están separados de sitio.ts para que actualizarlos no borre tu WhatsApp ni tus claves.
// Lo que dejes vacío simplemente no se manda a Google.

export const negocio = {
  nombre: "NetherStudios",
  responsable: "Carlos Ángel González Cela",
  descripcion: "Sitios web, software a la medida y automatización para pequeñas y medianas empresas.",

  // Dirección. La calle es opcional: si no quieres publicarla, déjala vacía.
  calle: "Miguel Negrete 304",
  codigoPostal: "96980",
  ciudad: "Las Choapas",
  estado: "Veracruz",
  pais: "MX",

  /** Coordenadas de Las Choapas (centro). Si das una dirección exacta, puedes poner las tuyas. */
  latitud: 17.9117,
  longitud: -94.0967,

  /** Zonas donde trabajas: primero lo local y luego todo México (en remoto). */
  zonas: ["Las Choapas", "Veracruz", "México"],

  /** Teléfono que quieres mostrar a Google, con lada: "+52 923 123 4567". Vacío = no se muestra. */
  telefono: "+52 923 231 8392",

  /**
   * Horario de atención. Vacío = no se muestra.
   * Ejemplo: [{ dias: ["Monday","Tuesday","Wednesday","Thursday","Friday"], abre: "09:00", cierra: "18:00" }]
   */
  horario: [
  { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "17:00", cierra: "20:00" },
  { dias: ["Saturday"], abre: "09:00", cierra: "14:00" },
],
};
