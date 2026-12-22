// Datos generales del sitio. Cambia aquí y se actualiza en todas las páginas.

export const sitio = {
  nombre: "NetherStudios",
  frase: "De lo profundo nace lo perfecto",
  descripcionCorta:
    "Sitios web y software a la medida desde Las Choapas, Veracruz, y en remoto.",
  correo: "contacto@netherstudios.com.mx",

  // WhatsApp: 52 (México) + tus 10 dígitos, sin espacios ni signos.
  // Ejemplo: "529231234567". Mientras esté vacío, los botones llevan a /contacto.
  whatsapp: "529232318392",

  // Clave de Web3Forms para el formulario de cotización (NS-29).
  // Pídela gratis en https://web3forms.com con el correo donde quieres recibir los mensajes.
  // Es pública por diseño: va en el HTML y solo sirve para mandarte mensajes a ti.
  web3formsClave: "94763652-e786-4fc2-b63c-209ccd9d5caa",

  // Enlace de tu página de citas de Google Calendar (NS-30).
  agendaUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1z0WwVu6yMpiL4nEvorFrbBiFV0dzBY3VsnuzlrYKH-Y4qs6avIu_BRMjbNaC5hIwibLxkyFtv?gv=true",

  redes: {
    facebook: "", // ej. "https://www.facebook.com/netherstudios"
    tiktok: "", //   ej. "https://www.tiktok.com/@netherstudios"
  },
} as const;

export const menu = [
  { texto: "Servicios", href: "/servicios" },
  { texto: "Portafolio", href: "/portafolio" },
  { texto: "Sobre mí", href: "/sobre-mi" },
  { texto: "Blog", href: "/blog" },
] as const;

export const mensajeWhatsAppPorDefecto =
  "Hola, vi su sitio y quiero información sobre sus servicios.";

/** Enlace de WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string = mensajeWhatsAppPorDefecto): string {
  if (!sitio.whatsapp) return "/contacto";
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
