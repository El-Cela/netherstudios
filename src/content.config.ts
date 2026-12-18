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
      cliente: z.string().optional(),
      rol: z.string(),
      tecnologias: z.array(z.string()),
      /** Enlace al proyecto en línea, si existe. */
      enlace: z.string().url().optional(),
      /** true si fue trabajo en equipo; el caso lo menciona. */
      equipo: z.boolean().default(false),
      /** Imagen principal, guardada junto al .md (por ejemplo ./meisy/portada.webp). */
      portada: image().optional(),
      portadaAlt: z.string().default(""),
      /** 1 = tarjeta grande en Inicio, 2 y 3 = chicas. Sin número no aparece en Inicio. */
      destacado: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
      /** Orden en el Portafolio: menor número va primero. */
      orden: z.number().default(99),
      /** true = se ve en `npm run dev` pero no se publica. */
      borrador: z.boolean().default(false),
    }),
});

export const collections = { proyectos };
