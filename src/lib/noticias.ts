// Funciones para la sección de noticias y juegos (NS-35).
import { getCollection, type CollectionEntry } from "astro:content";
import { sitio } from "../config/sitio";

export type Noticia = CollectionEntry<"noticias">;

/** true si la sección ya se puede ver: activada en sitio.ts, o siempre en `npm run dev`. */
export const noticiasVisibles = import.meta.env.DEV || sitio.secciones.noticias;

/** Noticias y juegos del más nuevo al más viejo. Vacío mientras la sección esté oculta. */
export async function obtenerNoticias(): Promise<Noticia[]> {
  if (!noticiasVisibles) return [];
  const todas = await getCollection("noticias", ({ data }) => import.meta.env.DEV || !data.borrador);
  return todas.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export const enlaceNoticia = (n: Noticia) => `/noticias/${n.id}`;
