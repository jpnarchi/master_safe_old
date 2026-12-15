import React from 'react';
import { Layers, Cog, Car } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { PageCta } from '../components/PageParts';
import { BalisticaNivel } from '../components/TablaBalistica';
import ConoceMas from '../components/ConoceMas';
import ShieldBadge from '../components/ShieldBadge';
import { usePrefs } from '../lib/prefs';

// Página "Niveles de blindaje" (punto 8 de AST-11).
// Datos de Bruno (2-dic): materiales, espesor de cristales y tiempo de entrega
// de cada nivel. Si un nivel no trae tiempo de entrega se muestra "A consultar".

type Material = 'aramida' | 'acero' | 'dyneema';

const materialNames: Record<Material, [string, string]> = {
  aramida: ['Aramida', 'Aramid'],
  acero: ['Acero balístico', 'Ballistic steel'],
  dyneema: ['Dyneema', 'Dyneema'],
};

export interface Level {
  id: string;
  name: [string, string];
  badge: string;          // lo que va dentro del escudo
  materials: Material[];
  glass: [number, number]; // espesor mínimo y máximo, en mm
  weeks: number | null;    // tiempo de entrega; null = a consultar
}

const levels: Level[] = [
  { id: '3', name: ['Nivel 3', 'Level 3'], badge: '3', materials: ['aramida', 'acero', 'dyneema'], glass: [18, 21], weeks: 6 },
  { id: '3m', name: ['Nivel 3 Master', 'Level 3 Master'], badge: '3M', materials: ['dyneema', 'acero'], glass: [23, 23], weeks: null },
  { id: '4', name: ['Nivel 4', 'Level 4'], badge: '4', materials: ['acero', 'dyneema'], glass: [29, 29], weeks: 8 },
  { id: '5', name: ['Nivel 5', 'Level 5'], badge: '5', materials: ['acero', 'dyneema'], glass: [40, 42], weeks: 8 },
  { id: '5p', name: ['Nivel 5 Plus', 'Level 5 Plus'], badge: '5+', materials: ['acero', 'dyneema'], glass: [42, 42], weeks: 8 },
  { id: 'ul10', name: ['Nivel UL10', 'Level UL10'], badge: 'UL10', materials: ['acero'], glass: [79, 79], weeks: 8 },
];

// El cristal más grueso (UL10) llena la barra; los demás, en proporción.
const MAX_GLASS = Math.max(...levels.map((l) => l.glass[1]));

const pillars: { icon: React.ElementType; title: [string, string]; text: [string, string] }[] = [
  {
    icon: Layers,
    title: ['Materiales de alta calidad', 'High-quality materials'],
    text: [
      'Aramida, acero balístico y Dyneema, combinados según el nivel de protección.',
      'Aramid, ballistic steel and Dyneema, combined according to the protection level.'
    ]
  },
  {
    icon: Cog,
    title: ['Ingeniería aplicada', 'Applied engineering'],
    text: [
      'Cada nivel se diseña e integra a la medida de cada modelo.',
      'Each level is designed and fitted to the measure of each model.'
    ]
  },
  {
    icon: Car,
    title: ['Estética original', 'Original look'],
    text: [
      'El blindaje se integra conservando la apariencia original del vehículo.',
      'The armoring is integrated while preserving the vehicle’s original appearance.'
    ]
  }
];

const Niveles = () => {
  const { t } = usePrefs();

  const glassText = (level: Level) =>
    level.glass[0] === level.glass[1]
      ? `${level.glass[0]} mm`
      : `${level.glass[0]} ${t('a', 'to')} ${level.glass[1]} mm`;

  return (
    <div className="bg-brand-green min-h-screen">
      <Navigation />

      <section className="pt-16 md:pt-20">
        {/* Portada con foto grande, igual que la de Servicios */}
        <div className="on-photo relative h-[90vh] min-h-[480px] max-h-[860px] overflow-hidden bg-brand-green-dark">
          <img
            src="/drive/cayenne-puerta.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_70%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark via-brand-green-dark/80 to-brand-green-dark/30" />
          <div className="relative h-full container mx-auto px-4 md:px-8 flex flex-col justify-center">
            <div className="max-w-3xl">
              <h1 className="text-5xl sm:text-6xl md:text-8xl text-white font-light mb-6 tracking-tight uppercase">
                {t('Niveles de blindaje', 'Armoring levels')}
              </h1>
              <div className="h-1 w-32 bg-white mb-8" />
              <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide max-w-2xl">
                {t(
                  'Seis niveles de protección, cada uno con sus materiales, espesor de cristales y tiempo de entrega.',
                  'Six protection levels, each with its own materials, glass thickness and lead time.'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Un apartado por nivel */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-12 max-w-2xl">
              <div className="mb-8 h-px w-16 bg-white/40" />
              <h2 className="text-3xl brand-heading mb-4">{t('Los seis niveles', 'The six levels')}</h2>
              <p className="text-lg brand-subheading">
                {t(
                  'Materiales, cristales, tiempo de entrega y lo que detiene cada nivel. Cada nivel detiene también lo del nivel anterior.',
                  'Materials, glass, lead time and what each level stops. Each level also stops everything the previous level does.'
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
              {levels.map((level) => (
                <article
                  key={level.id}
                  id={`nivel-${level.id}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10 transition-[border-color,background-color] duration-200 ease-out-strong hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-[0.2] bg-white/70 transition-transform duration-300 ease-out-strong group-hover:scale-x-100" />

                  <div className="flex items-center gap-4 mb-8">
                    <ShieldBadge text={level.badge} />
                    <h2 className="text-xl brand-heading">{t(...level.name)}</h2>
                  </div>

                  {/* Materiales */}
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/60">
                    {t('Materiales', 'Materials')}
                  </p>
                  <ul className="mb-8 flex flex-wrap gap-2">
                    {level.materials.map((m) => (
                      <li
                        key={m}
                        className="rounded-full border border-white/25 px-3 py-1 text-sm text-white"
                      >
                        {t(...materialNames[m])}
                      </li>
                    ))}
                  </ul>

                  {/* Espesor de cristales, con barra proporcional */}
                  <div className="mb-8">
                    <div className="mb-3 flex items-baseline justify-between gap-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                        {t('Espesor de cristales', 'Glass thickness')}
                      </p>
                      <p className="text-white tabular-nums">{glassText(level)}</p>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-white/70"
                        style={{ width: `${(level.glass[1] / MAX_GLASS) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Tiempo de entrega */}
                  <div className="mb-8 flex items-baseline justify-between gap-4 border-t border-white/10 pt-3 text-sm">
                    <span className="brand-text">{t('Tiempo de entrega', 'Lead time')}</span>
                    <span className="text-white tabular-nums">
                      {level.weeks !== null
                        ? `${level.weeks} ${t('semanas', 'weeks')}`
                        : t('A consultar', 'On request')}
                    </span>
                  </div>

                  {/* Tabla balística de este nivel (PG Products) */}
                  <div className="mb-10 border-t border-white/10 pt-8">
                    <BalisticaNivel level={level} levels={levels} />
                  </div>

                  <a href="#contacto" className="brand-button mt-auto inline-block text-center">
                    {t('Cotizar', 'Get a quote')} {t(...level.name)}
                  </a>
                </article>
              ))}
            </div>

            <p className="mt-8 text-xs text-white/50">
              {t(
                'Tabla balística: PG Products. Velocidad y energía del proyectil en la prueba.',
                'Ballistic table: PG Products. Projectile velocity and energy in the test.'
              )}
            </p>
          </div>
        </div>

        {/* Qué hay detrás de cada nivel */}
        <div className="pt-24 bg-brand-green-dark">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
              {pillars.map((item) => (
                <div key={item.title[0]} className="bg-brand-green-dark p-8">
                  <item.icon size={28} strokeWidth={1.25} className="text-white mb-6" />
                  <h2 className="text-base brand-heading mb-3">{t(...item.title)}</h2>
                  <p className="brand-text text-sm leading-relaxed">{t(...item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ConoceMas items={['servicios', 'seminuevos', 'garantias']} />

        <PageCta
          title={t('¿No sabes qué nivel necesitas?', 'Not sure which level you need?')}
          text={t(
            'Cuéntanos qué vehículo tienes y cómo lo usas. Te asesoramos para elegir el nivel adecuado.',
            'Tell us which vehicle you have and how you use it. We will help you choose the right level.'
          )}
          button={t('Solicitar asesoría', 'Request advice')}
        />
      </section>

      <Footer />
    </div>
  );
};

export default Niveles;
