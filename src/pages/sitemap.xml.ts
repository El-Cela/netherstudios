// NS-39 · Mapa del sitio para Google: /sitemap.xml
// Se genera solo con cada build: incluye las páginas, los proyectos y los artículos publicados (no los borradores).
import type { APIRoute } from "astro";
import { obtenerProyectos } from "../lib/proyectos";
import { obtenerArticulos } from "../lib/blog";
import { obtenerNoticias } from "../lib/noticias";

const paginas = ["/", "/servicios/", "/portafolio/", "/sobre-mi/", "/blog/", "/contacto/", "/aviso-de-privacidad/"];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://netherstudios.com.mx");
  const [proyectos, articulos, noticias] = await Promise.all([obtenerProyectos(), obtenerArticulos(), obtenerNoticias()]);

  const urls: { ruta: string; fecha?: Date }[] = [
    ...paginas.map((ruta) => ({ ruta })),
    ...proyectos.map((p) => ({ ruta: `/portafolio/${p.id}/` })),
    ...articulos.map((a) => ({ ruta: `/blog/${a.id}/`, fecha: a.data.actualizado ?? a.data.fecha })),
    ...(noticias.length ? [{ ruta: "/noticias/" }] : []),
    ...noticias.map((n) => ({ ruta: `/noticias/${n.id}/`, fecha: n.data.fecha })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${new URL(u.ruta, base).href}</loc>${u.fecha ? `<lastmod>${u.fecha.toISOString().slice(0, 10)}</lastmod>` : ""}</url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
