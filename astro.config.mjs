// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://netherstudios.com.mx",
  // NS-42: el CSS (unos 7 KB) va dentro de cada página, así no se espera una descarga extra
  build: { inlineStylesheets: "always" },

  // Fuentes autoalojadas: Astro las descarga al compilar
  // y las sirve desde el propio sitio (carpeta _astro/fonts).
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Libre Baskerville",
      cssVariable: "--font-libre-baskerville",
      weights: [400, 700],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Josefin Sans",
      cssVariable: "--font-josefin-sans",
      weights: [400, 600, 700],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
