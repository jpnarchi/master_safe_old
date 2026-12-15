// Unidades seminuevas que se muestran en la página "Seminuevos".
//
// CÓMO ACTUALIZAR (no hay panel de administración; se edita este archivo):
//   - Agregar una unidad: copiar un bloque { ... }, cambiar sus datos y poner
//     las fotos en la carpeta public/ (la ruta empieza con "/").
//   - Quitar una unidad: borrar su bloque.
//   - Marcarla como vendida sin quitarla: vendida: true.
// La primera foto de "fotos" es la portada de la tarjeta.
//
// Campos pedidos por Bruno (2-dic): marca, modelo y versión, año, kilometraje,
// nivel de blindaje, precio, características, fotos y botón de WhatsApp.
//
// BORRADOR: las tres unidades de abajo son EJEMPLOS con fotos que ya estaban
// en el sitio. Bruno mandará por separado las unidades reales y sus fotos.

export interface Seminuevo {
  id: string;
  marca: string;
  modelo: string;             // modelo y versión, p. ej. "S 450 4MATIC"
  anio: number | null;
  nivel: string;              // nivel de blindaje, p. ej. "3", "3 Master", "5 Plus", "UL10"
  kilometraje: number | null; // en km
  precio: number | null;      // en pesos; null muestra "Precio a consultar"
  fotos: string[];
  caracteristicas: { es: string; en: string }[];
  vendida?: boolean;
}

export const seminuevos: Seminuevo[] = [
  {
    id: 'ejemplo-mercedes-s450',
    marca: 'Mercedes-Benz',
    modelo: 'S 450',
    anio: null,
    nivel: '3',
    kilometraje: null,
    precio: null,
    fotos: ['/s450_blindaje_mastersafe-scaled.webp', '/mercedes.webp'],
    caracteristicas: [
      { es: 'Cristales PG Products SUPER SLIM', en: 'PG Products SUPER SLIM glass' },
      { es: 'Run flats', en: 'Run flats' },
    ],
  },
  {
    id: 'ejemplo-suburban',
    marca: 'Chevrolet',
    modelo: 'Suburban',
    anio: null,
    nivel: '4',
    kilometraje: null,
    precio: null,
    fotos: ['/suburban.webp'],
    caracteristicas: [
      { es: 'Quinta puerta funcional', en: 'Working tailgate' },
      { es: 'Techo panorámico con aramida', en: 'Panoramic roof with aramid' },
    ],
  },
  {
    id: 'ejemplo-gmc',
    marca: 'GMC',
    modelo: 'Yukon Denali',
    anio: null,
    nivel: '5',
    kilometraje: null,
    precio: null,
    fotos: ['/gmc.webp'],
    caracteristicas: [
      { es: 'Blindaje opaco con aramida y acero balístico', en: 'Opaque armor with aramid and ballistic steel' },
      { es: 'Run flats', en: 'Run flats' },
    ],
    vendida: true,
  },
];
