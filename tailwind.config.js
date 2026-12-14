/** @type {import('tailwindcss').Config} */

// Los colores salen de variables CSS (src/index.css) para que el botón de
// tema del pie pueda cambiar entre oscuro y claro sin tocar las clases.
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Los efectos hover solo se aplican en dispositivos con cursor; en táctil
  // el hover se queda "pegado" después de tocar.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // "white" es el color de texto y líneas sobre el fondo de marca.
        // En tema claro se invierte (ver index.css).
        white: v('--c-fg'),
        brand: {
          // Paleta oficial (master_safe/assets/css/styles.css)
          green: v('--c-green'),
          'green-dark': v('--c-green-dark'),
          'green-mid': v('--c-green-mid'),
          light: '#f4f4f4',
          grey: '#616161',
          line: '#d8d8d8',
          error: '#7a1f1f'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
};
