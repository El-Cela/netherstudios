# NetherStudios

Sitio web de NetherStudios: sitios web y software a la medida desde Las Choapas, Veracruz.

> De lo profundo nace lo perfecto.

Hecho con [Astro](https://astro.build) 6, TypeScript y [Tailwind CSS](https://tailwindcss.com) 4.

## Requisitos

- **Node.js 22.12.0 o más reciente** (por ejemplo, 22 LTS). Astro 6 ya no funciona con Node 18 ni 20. Revisa tu versión con `node -v`.

### Instalar Node en Ubuntu con nvm

No uses el `nodejs` de `apt`: suele traer una versión vieja. Con nvm instalas la versión exacta y la cambias cuando quieras.

```bash
sudo apt update && sudo apt install -y curl git
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
# cierra y vuelve a abrir la terminal
nvm install 22
nvm alias default 22
node -v   # debe decir v22.algo, 22.12 o más
```

Dentro de la carpeta del proyecto, `nvm use` toma la versión de `.nvmrc`.
- **Git** y una cuenta de **GitHub**.
- Recomendado: Visual Studio Code con las extensiones de Astro y Tailwind (el proyecto te las sugiere al abrirlo).

## Primeros pasos

```bash
npm install      # instala Astro y Tailwind
npm run dev      # abre el sitio en http://localhost:4321
```

Otros comandos:

| Comando           | Qué hace                                         |
| ----------------- | ------------------------------------------------ |
| `npm run build`   | Compila el sitio final en la carpeta `dist/`     |
| `npm run preview` | Muestra en local el sitio ya compilado           |
| `npm run check`   | Revisa errores de TypeScript en los `.astro`     |

**Criterio de NS-15:** `npm run build` debe terminar sin errores.

## Subir a GitHub

1. En GitHub crea un repositorio vacío llamado `netherstudios` (sin README ni .gitignore, porque ya vienen aquí).
2. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "NS-15: proyecto base Astro + Tailwind"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/netherstudios.git
git push -u origin main
```

## Estructura

```
netherstudios/
├── public/                  Archivos que se sirven tal cual
│   ├── favicon.svg          Isotipo lila para la pestaña
│   └── brand/               Isotipo en lila, morado, blanco y negro
├── src/
│   ├── components/          Botones, tarjetas, encabezado, pie… (NS-18 y NS-19)
│   ├── content/
│   │   ├── proyectos/       Un archivo .md por proyecto del portafolio (NS-24)
│   │   ├── blog/            Un archivo .md por artículo (NS-32)
│   │   └── noticias/        Noticias y juegos, fase 2 (NS-35)
│   ├── layouts/
│   │   └── BaseLayout.astro Estructura común de todas las páginas
│   ├── pages/
│   │   └── index.astro      Página temporal "en construcción"
│   └── styles/
│       └── global.css       Tailwind + tokens del sistema de diseño (NS-16)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Si `npm run build` falla con un error de Tailwind

Con Astro 6 hay un error conocido: si npm instala una versión de Vite distinta a la que usa Astro, la compilación falla con un mensaje parecido a `Missing field tsconfigPaths`. Hay dos soluciones:

**Opción A: usar la versión de Vite de Astro.** Agrega esto a `package.json` y vuelve a correr `npm install`:

```json
"overrides": {
  "vite": "^7"
}
```

**Opción B: usar Tailwind con PostCSS.**

```bash
npm uninstall @tailwindcss/vite
npm install @tailwindcss/postcss
```

Crea `postcss.config.mjs`:

```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

Y en `astro.config.mjs` borra la línea `import tailwindcss…` y el bloque `vite: { plugins: [...] }`.

## Backlog

El plan completo está en la hoja "Backlog – Sitio web NetherStudios". Este proyecto cubre **NS-15**; lo siguiente es **NS-16** (tokens de diseño en Tailwind y fuentes autoalojadas) y **NS-17** (publicación automática en un sitio de prueba).
