/** @type {import('tailwindcss').Config} */
module.exports = {
  // Prefijo obligatorio: Bootstrap tiene clases con el mismo nombre (mt-4, gap-3, py-4, border...)
  // con otros valores y !important, que pisarían las de Tailwind.
  prefix: "tw-",
  content: ["./index.html"],
  theme: {
    extend: {
      // Los valores viven en las variables de src/input.css (una sola fuente de verdad)
      colors: {
        fondo: "var(--color-fondo)",
        "fondo-alterno": "var(--color-fondo-alterno)",
        superficie: "var(--color-superficie)",
        borde: "var(--color-borde)",
        texto: "var(--color-texto)",
        "texto-suave": "var(--color-texto-suave)",
        principal: "var(--color-principal)",
        "principal-suave": "var(--color-principal-suave)",
        secundario: "var(--color-secundario)",
        "secundario-suave": "var(--color-secundario-suave)",
        acento: "var(--color-acento)",
        "acento-suave": "var(--color-acento-suave)",
      },
    },
  },
  plugins: [],
};
