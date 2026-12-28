// NS-40 · Datos estructurados (schema.org) que Google lee para entender el negocio y los artículos.
import { negocio } from "../config/negocio";
import { sitio } from "../config/sitio";

const limpiar = <T extends Record<string, unknown>>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0)));

export function esquemaNegocio(site: URL) {
  const url = new URL("/", site).href;
  return {
    "@context": "https://schema.org",
    "@graph": [
      limpiar({
        "@type": "ProfessionalService",
        "@id": `${url}#negocio`,
        name: negocio.nombre,
        description: negocio.descripcion,
        slogan: sitio.frase,
        url,
        logo: new URL("/brand/netherstudios-logo-512.png", site).href,
        image: new URL("/og-netherstudios.jpg", site).href,
        email: sitio.correo,
        telephone: negocio.telefono,
        address: limpiar({
          "@type": "PostalAddress",
          streetAddress: negocio.calle,
          postalCode: negocio.codigoPostal,
          addressLocality: negocio.ciudad,
          addressRegion: negocio.estado,
          addressCountry: negocio.pais,
        }),
        geo: { "@type": "GeoCoordinates", latitude: negocio.latitud, longitude: negocio.longitud },
        areaServed: negocio.zonas.map((z) => ({ "@type": "Place", name: z })),
        founder: { "@type": "Person", name: negocio.responsable, url: new URL("/sobre-mi/", site).href },
        knowsAbout: ["Desarrollo web", "Software a la medida", "Automatización", "Realidad virtual", "Realidad aumentada"],
        openingHoursSpecification: negocio.horario.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.dias,
          opens: h.abre,
          closes: h.cierra,
        })),
        sameAs: [sitio.redes.facebook, sitio.redes.tiktok].filter(Boolean),
      }),
      {
        "@type": "WebSite",
        "@id": `${url}#sitio`,
        name: negocio.nombre,
        url,
        inLanguage: "es-MX",
        publisher: { "@id": `${url}#negocio` },
      },
    ],
  };
}

export function esquemaArticulo(
  site: URL,
  a: { titulo: string; descripcion: string; ruta: string; publicado: Date; modificado?: Date; imagen?: string },
) {
  return limpiar({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titulo,
    description: a.descripcion,
    url: new URL(a.ruta, site).href,
    mainEntityOfPage: new URL(a.ruta, site).href,
    datePublished: a.publicado.toISOString(),
    dateModified: (a.modificado ?? a.publicado).toISOString(),
    inLanguage: "es-MX",
    image: a.imagen ?? new URL("/og-netherstudios.jpg", site).href,
    author: { "@type": "Person", name: negocio.responsable, url: new URL("/sobre-mi/", site).href },
    publisher: {
      "@type": "Organization",
      name: negocio.nombre,
      logo: { "@type": "ImageObject", url: new URL("/brand/netherstudios-logo-512.png", site).href },
    },
  });
}
