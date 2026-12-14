import { ArrowRight } from 'lucide-react';
import { usePrefs } from '../lib/prefs';

// Sección "Conoce más": tarjetas con foto que llevan a otras páginas.
// Va al final de Servicios, Niveles, Seminuevos, Arrendamiento y Nosotros.

const pages = {
  servicios: {
    image: '/drive/cayenne-coupe-trasera.jpg',
    title: ['Servicios', 'Services'],
    text: ['Blindaje, mantenimiento y servicio postventa.', 'Armoring, maintenance and after-sales service.'],
  },
  niveles: {
    image: '/drive/cayenne-puerta.jpg',
    title: ['Niveles de blindaje', 'Armoring levels'],
    text: ['Conoce los seis niveles de protección.', 'Explore the six protection levels.'],
  },
  seminuevos: {
    image: '/drive/tahoe-frente-34.jpg',
    title: ['Seminuevos', 'Pre-owned'],
    text: ['Unidades blindadas listas para entrega.', 'Armored units ready for delivery.'],
  },
  arrendamiento: {
    image: '/drive/escalade-lateral.jpg',
    title: ['Arrendamiento', 'Leasing'],
    text: ['Vehículos blindados para particulares y empresas.', 'Armored vehicles for individuals and companies.'],
  },
  garantias: {
    image: '/drive/tahoe-detalle-high-country.jpg',
    title: ['Garantías', 'Warranty'],
    text: ['Cómo respaldamos cada blindaje.', 'How we stand behind every armoring.'],
  },
} satisfies Record<string, { image: string; title: [string, string]; text: [string, string] }>;

export type ConoceMasPage = keyof typeof pages;

const ConoceMas = ({ items }: { items: ConoceMasPage[] }) => {
  const { t } = usePrefs();

  return (
    <div className="py-24 bg-brand-green-dark">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-8 h-px w-16 bg-white/40" />
        <h2 className="text-3xl brand-heading mb-12">{t('Conoce más', 'Learn more')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((key) => {
            const item = pages[key];
            return (
              <a
                key={key}
                href={`#${key}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-200 hover:border-white/30"
              >
                <div className="aspect-[16/9] lg:aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out-strong group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="mb-2 flex items-center justify-between gap-4 text-lg lg:text-base xl:text-lg brand-heading">
                    {t(...item.title)}
                    <ArrowRight size={18} strokeWidth={1.5} className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </h3>
                  <p className="brand-text text-sm">{t(...item.text)}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ConoceMas;
