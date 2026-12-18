// Los 3 servicios. Se usan en Inicio (resumen) y en Servicios (fichas completas).

export interface Servicio {
  id: string;
  numero: string;
  nombre: string;
  /** El problema que resuelve, como título de la ficha. */
  problema: string;
  /** Frase corta para Inicio. */
  frase: string;
  descripcion: string;
  incluye: string[];
  cotizar: string;
  mensajeWhatsApp: string;
}

export const servicios: Servicio[] = [
  {
    id: "sitios-web",
    numero: "01",
    nombre: "Sitios web",
    problema: "Que te encuentren en Google",
    frase: "Que te encuentren.",
    descripcion: "Un sitio a la medida, pensado primero para el celular.",
    incluye: ["Diseño propio", "Versión móvil", "WhatsApp", "Mapa", "Google"],
    cotizar: "Cotizar mi sitio web",
    mensajeWhatsApp: "Hola, quiero cotizar un sitio web para mi negocio.",
  },
  {
    id: "software",
    numero: "02",
    nombre: "Software a la medida",
    problema: "Adiós a las libretas y al Excel",
    frase: "Adiós a las libretas y al Excel.",
    descripcion: "Un sistema hecho para cómo trabajas tú.",
    incluye: ["Usuarios", "Base de datos", "Reportes", "Panel de control"],
    cotizar: "Cotizar mi sistema",
    mensajeWhatsApp: "Hola, quiero cotizar un sistema a la medida para mi negocio.",
  },
  {
    id: "automatizacion",
    numero: "03",
    nombre: "Automatización",
    problema: "Tareas que se hacen solas",
    frase: "Tareas que se hacen solas.",
    descripcion: "Conectamos tus herramientas para que tú atiendas a tus clientes.",
    incluye: ["Formularios conectados", "Recordatorios", "Reportes automáticos"],
    cotizar: "Cotizar una automatización",
    mensajeWhatsApp: "Hola, quiero automatizar tareas de mi negocio.",
  },
];

export const pasos = ["Platicamos", "Te proponemos", "Diseñamos", "Construimos", "Entregamos"];

export const preguntas = [
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta: "Depende de lo que necesites. Te enviamos el costo antes de empezar.",
  },
  {
    pregunta: "¿Cuánto tarda?",
    respuesta: "Te damos los tiempos en la propuesta y ves avances cada semana.",
  },
  {
    pregunta: "¿Trabajan fuera de Las Choapas?",
    respuesta: "Sí. Nos reunimos por videollamada y todo se entrega en línea.",
  },
  {
    pregunta: "¿Qué necesito para empezar?",
    respuesta: "Solo contarnos qué hace tu negocio y qué quieres lograr.",
  },
];
