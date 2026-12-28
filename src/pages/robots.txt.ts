// NS-39 · Instrucciones para buscadores: /robots.txt
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://netherstudios.com.mx");
  const texto = `User-agent: *
Allow: /
Disallow: /estilos/

Sitemap: ${new URL("/sitemap.xml", base).href}
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
