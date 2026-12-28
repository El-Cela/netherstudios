// Funciones para leer los artículos del blog (NS-32).
import { getCollection, type CollectionEntry } from "astro:content";

export type Articulo = CollectionEntry<"blog">;

export const categorias = [
  { id: "sitios-web", texto: "Sitios web" },
  { id: "software", texto: "Software" },
  { id: "automatizacion", texto: "Automatización" },
] as const;

export const nombreCategoria = (id: string) => categorias.find((c) => c.id === id)?.texto ?? id;

/** Artículos del más nuevo al más viejo. Los borradores solo aparecen en desarrollo. */
export async function obtenerArticulos(): Promise<Articulo[]> {
  const todos = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.borrador);
  return todos.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

/** Minutos de lectura, a 200 palabras por minuto. */
export function minutosLectura(a: Articulo): number {
  const palabras = (a.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

/** "12 de abril de 2027". Se usa UTC para que la fecha no se recorra un día. */
export function formatearFecha(fecha: Date): string {
  return fecha.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** "2027-04-12", para el atributo datetime. */
export const fechaISO = (fecha: Date) => fecha.toISOString().slice(0, 10);

export const enlaceArticulo = (a: Articulo) => `/blog/${a.id}`;
