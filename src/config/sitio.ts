// Datos generales del sitio. Cambia aquí y se actualiza en todas las páginas.

export const sitio = {
  nombre: "NetherStudios",
  frase: "De lo profundo nace lo perfecto",
  descripcionCorta:
    "Sitios web y software a la medida desde Las Choapas, Veracruz, y en remoto.",
  correo: "contacto@netherstudios.com.mx",

  // WhatsApp: 52 (México) + tus 10 dígitos, sin espacios ni signos.
  // Ejemplo: "529231234567". Mientras esté vacío, los botones llevan a /contacto.
  whatsapp: "",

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
