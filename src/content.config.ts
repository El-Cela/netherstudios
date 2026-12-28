// Colecciones de contenido (NS-24).
// Agregar un proyecto = crear un archivo .md en src/content/proyectos/.
// Si un campo falta o está mal escrito, `npm run dev` y `npm run build` te avisan cuál.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      /** Frase corta bajo el título en las tarjetas. */
      resumen: z.string(),
      /** Para los filtros del Portafolio (NS-25). "escolar" no tiene filtro: solo marca el origen del proyecto. */
      categorias: z.array(z.enum(["web", "software", "realidad-virtual", "escolar"])).min(1),
      /** Línea bajo el título en la página del caso. */
      descripcion: z.string(),
      cliente: z.string().optional(),
      /** Tu rol en pocas palabras: "Desarrollador móvil". */
      rol: z.string(),
      tecnologias: z.array(z.string()),
      /** El caso en frases cortas (NS-26). */
      reto: z.string(),
      solucion: z.string(),
      /** Qué hiciste tú, en primera persona. */
      miParte: z.string(),
      resultado: z.string(),
      /** Enlace al proyecto en línea, si existe. */
      enlace: z.string().url().optional(),
      /** true si fue trabajo en equipo; el caso lo menciona. */
      equipo: z.boolean().default(false),
      /** Imagen principal, guardada junto al .md (por ejemplo ./meisy/portada.webp). */
      portada: image().optional(),
      portadaAlt: z.string().default(""),
      /** Video corto en /public (por ejemplo /proyectos/meta-explorer.mp4). Si existe, va en lugar de la portada en el caso. */
      video: z.string().optional(),
      /** Forma de la imagen o video principal del caso. 9/16 para videos de celular. */
      proporcion: z.enum(["4/3", "4/5", "9/16", "16/9"]).default("4/3"),
      /** Capturas extra del caso (se recomiendan 2). */
      galeria: z.array(z.object({ imagen: image(), alt: z.string() })).default([]),
      /** 1 = tarjeta grande en Inicio, 2 y 3 = chicas. Sin número no aparece en Inicio. */
      destacado: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
      /** Orden en el Portafolio: menor número va primero. */
      orden: z.number().default(99),
      /** true = se ve en `npm run dev` pero no se publica. */
      borrador: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      /** Resumen de 1 o 2 frases. Lo usa Google en los resultados de búsqueda. */
      descripcion: z.string().max(170),
      /** Fecha de publicación: 2027-04-12 */
      fecha: z.coerce.date(),
      actualizado: z.coerce.date().optional(),
      /** Las mismas categorías que los servicios. */
      categoria: z.enum(["sitios-web", "software", "automatizacion"]),
      portada: image().optional(),
      portadaAlt: z.string().default(""),
      /** true = se ve en `npm run dev` pero no se publica. */
      borrador: z.boolean().default(false),
    }),
});

// NS-35 · Sección futura de noticias y juegos. Está oculta: no sale en el menú y Google no la indexa
// hasta que actives `secciones.noticias` en src/config/sitio.ts.
const noticias = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/noticias" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string().max(170),
      fecha: z.coerce.date(),
      /** "noticia" para novedades; "juego" para un juego que hiciste o recomiendas. */
      tipo: z.enum(["noticia", "juego"]).default("noticia"),
      /** Solo para juegos: dónde se juega o descarga (itch.io, Play Store, etc.). */
      enlace: z.string().url().optional(),
      plataformas: z.array(z.string()).default([]),
      portada: image().optional(),
      portadaAlt: z.string().default(""),
      borrador: z.boolean().default(false),
    }),
});

export const collections = { proyectos, blog, noticias };
