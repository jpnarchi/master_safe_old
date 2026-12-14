// Páginas del sitio, en el orden en que salen en el menú y en el pie.
// Inicio y Nosotros van siempre primero; Contacto, siempre al final.
// Para agregar una página: ponerla aquí y agregar su caso en src/App.tsx.

export interface PageLink {
  hash: string;
  es: string;
  en: string;
}

export const PAGES: PageLink[] = [
  { hash: '', es: 'Inicio', en: 'Home' },
  { hash: 'nosotros', es: 'Nosotros', en: 'About us' },
  { hash: 'servicios', es: 'Servicios', en: 'Services' },
  { hash: 'niveles', es: 'Niveles de blindaje', en: 'Armoring levels' },
  { hash: 'seminuevos', es: 'Seminuevos', en: 'Pre-owned' },
  { hash: 'arrendamiento', es: 'Arrendamiento', en: 'Leasing' },
  { hash: 'garantias', es: 'Garantías', en: 'Warranty' },
  { hash: 'galeria', es: 'Galeria', en: 'Gallery' },
  { hash: 'contacto', es: 'Contacto', en: 'Contact' },
];
