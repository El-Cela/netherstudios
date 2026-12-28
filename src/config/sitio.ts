// Datos generales del sitio. Cambia aquí y se actualiza en todas las páginas.

export const sitio = {
  nombre: "NetherStudios",
  frase: "De lo profundo nace lo perfecto",
  descripcionCorta:
    "Sitios web y software a la medida desde Las Choapas, Veracruz, y en remoto.",
    // Por crear "contacto@netherstudios.com.mx"
  correo: "celaempresas@gmail.com",

  // WhatsApp: 52 (México) + 10 dígitos, sin espacios ni signos.
  whatsapp: "529232318392",

  // Clave de Web3Forms para el formulario de cotización (NS-29).
  // Pídela gratis en https://web3forms.com con el correo donde quieres recibir los mensajes.
  // Es pública por diseño: va en el HTML y solo sirve para mandarte mensajes a ti.
  web3formsClave: "94763652-e786-4fc2-b63c-209ccd9d5caa",

  // Enlace de Google Calendar (NS-30).
  agendaUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1z0WwVu6yMpiL4nEvorFrbBiFV0dzBY3VsnuzlrYKH-Y4qs6avIu_BRMjbNaC5hIwibLxkyFtv?gv=true",

  // Secciones que todavía no están listas. Cambiar a true para mostrarlas en el menú y en Google.
  secciones: {
    noticias: false,
  },

  redes: {
    facebook: "", // ej. "https://www.facebook.com/netherstudios"
    tiktok: "", //   ej. "https://www.tiktok.com/@netherstudios"
  },
} as const;

export const menu: { texto: string; href: string }[] = [
  { texto: "Servicios", href: "/servicios" },
  { texto: "Portafolio", href: "/portafolio" },
  { texto: "Sobre mí", href: "/sobre-mi" },
  { texto: "Blog", href: "/blog" },
  // Noticias aparece en el menú solo cuando la actives en `secciones`
  ...(sitio.secciones.noticias ? [{ texto: "Noticias", href: "/noticias" }] : []),
];

export const mensajeWhatsAppPorDefecto =
  "Hola, vi su sitio y quiero información sobre sus servicios.";

/** Enlace de WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string = mensajeWhatsAppPorDefecto): string {
  if (!sitio.whatsapp) return "/contacto";
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
