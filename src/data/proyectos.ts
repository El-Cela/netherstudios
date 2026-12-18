// Datos cortos de cada proyecto. Las páginas completas de cada caso llegan en las historias de Portafolio.
// Para cambiar los destacados de Inicio, cambia `destacado` (1 = grande, 2 y 3 = chicos; sin número = no aparece).

export interface Proyecto {
  slug: string;
  titulo: string;
  /** Frase corta que va bajo el título. */
  resumen: string;
  tecnologias: string[];
  imagen?: string;
  alt?: string;
  destacado?: 1 | 2 | 3;
}

export const proyectos: Proyecto[] = [
  {
    slug: "meta-explorer",
    titulo: "Meta Explorer",
    resumen: "Realidad aumentada para Volvo",
    tecnologias: ["Unity", "Realidad aumentada"],
    destacado: 1,
  },
  {
    slug: "klickk",
    titulo: "KLICK'K",
    resumen: "Sitio para una agencia de branding",
    tecnologias: ["PHP", "JavaScript", "CSS"],
    destacado: 2,
  },
  {
    slug: "meisy",
    titulo: "MEISY",
    resumen: "Sitio web para jabones de miel",
    tecnologias: ["PHP", "JavaScript", "CSS"],
    destacado: 3,
  },
  {
    slug: "tervi",
    titulo: "TERVI",
    resumen: "Terapia física hecha juego",
    tecnologias: ["Unity", "Realidad virtual", "Blender"],
  },
];

export const destacados = proyectos
  .filter((p) => p.destacado)
  .sort((a, b) => (a.destacado ?? 9) - (b.destacado ?? 9));
