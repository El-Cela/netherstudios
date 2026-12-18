// Funciones para leer los proyectos de la colección.
import { getCollection, type CollectionEntry } from "astro:content";

export type Proyecto = CollectionEntry<"proyectos">;

/** Todos los proyectos ordenados. Los borradores solo aparecen en desarrollo (npm run dev). */
export async function obtenerProyectos(): Promise<Proyecto[]> {
  const todos = await getCollection("proyectos", ({ data }) => import.meta.env.DEV || !data.borrador);
  return todos.sort((a, b) => a.data.orden - b.data.orden);
}

/** Los destacados de Inicio, en orden 1, 2, 3. */
export async function obtenerDestacados(): Promise<Proyecto[]> {
  const todos = await obtenerProyectos();
  return todos
    .filter((p) => p.data.destacado)
    .sort((a, b) => (a.data.destacado ?? 9) - (b.data.destacado ?? 9));
}

export const enlaceProyecto = (p: Proyecto) => `/portafolio/${p.id}`;

/** Filtros del Portafolio, en el orden en que se muestran. */
export const filtros = [
  { id: "todos", texto: "Todos" },
  { id: "web", texto: "Web" },
  { id: "software", texto: "Software" },
  { id: "realidad-virtual", texto: "Realidad virtual" },
] as const;

/** Etiqueta corta de la tarjeta: la categoría más específica del proyecto. */
export function etiquetaProyecto(p: Proyecto): string {
  const c = p.data.categorias;
  if (c.includes("realidad-virtual")) return "Realidad virtual";
  if (c.includes("web")) return "Web";
  return "Software";
}
