import React from 'react';
import { ShieldCheck, Layers, Wrench, Check, CalendarClock, BadgeCheck, ArrowRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { PageHeader, PageCta } from '../components/PageParts';
import { usePrefs } from '../lib/prefs';
import { whatsappLink } from '../lib/contact';
import { aftersales } from '../data/postventa';

// Página "Garantías" (punto 6 de AST-11). Plazos dados por Bruno el 2-dic.
// Solo datos de Master Safe: plazos de garantía y postventa (Bruno), materiales
// (página de Niveles), zonas del blindaje y tecnologías PG (portada).

const coverages: {
  icon: React.ElementType;
  years: number;
  title: [string, string];
  text: [string, string];
  note?: [string, string];
}[] = [
  {
    icon: ShieldCheck,
    years: 5,
    title: ['Blindaje opaco', 'Opaque armor'],
    text: [
      'Las placas de acero balístico, aramida y Dyneema que protegen puertas, postes, radiador y pared de fuego.',
      'The ballistic steel, aramid and Dyneema plates that protect the doors, pillars, radiator and firewall.'
    ],
  },
  {
    icon: Layers,
    years: 3,
    title: ['Cristales PG Products', 'PG Products glass'],
    text: [
      'Cristal blindado PG Products, con su tecnología Super Slim, Glass Guard y Steel Glass.',
      'PG Products armored glass, with its Super Slim, Glass Guard and Steel Glass technology.'
    ],
    note: ['Opción de extensión a 5 años', 'Optional extension to 5 years'],
  },
  {
    icon: Wrench,
    years: 3,
    title: ['Servicios de blindaje Master Safe', 'Master Safe armoring services'],
    text: [
      'Durante los primeros 3 años, los servicios de mantenimiento del blindaje se realizan sin costo.',
      'During the first 3 years, armoring maintenance services are carried out at no cost.'
    ],
  }
];

const steps: [string, string][] = [
  ['Contáctanos por WhatsApp o correo electrónico y describe la situación de tu vehículo.', 'Contact us by WhatsApp or email and describe your vehicle’s situation.'],
  ['Agendamos una revisión en nuestras instalaciones.', 'We schedule an inspection at our facilities.'],
  ['Te entregamos el diagnóstico y la solución.', 'We give you the diagnosis and the solution.'],
];

const Garantias = () => {
  const { t } = usePrefs();

  return (
    <div className="bg-brand-green min-h-screen">
      <Navigation />

      <section className="pt-16 md:pt-20">
        <PageHeader
          title={t('Garantías', 'Warranty')}
          image="/drive/tahoe-detalle-high-country.jpg"
          imagePosition="center 45%"
          subtitle={t(
            'Respaldamos cada blindaje que entregamos: materiales, cristales y servicio.',
            'We stand behind every armoring we deliver: materials, glass and service.'
          )}
        />

        {/* Las tres garantías */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-12 max-w-2xl">
              <div className="mb-8 h-px w-16 bg-white/40" />
              <h2 className="text-3xl brand-heading mb-4">{t('Nuestras garantías', 'Our warranties')}</h2>
              <p className="text-lg brand-subheading">
                {t(
                  'Tu vehículo queda respaldado en sus tres partes: el blindaje opaco, los cristales y nuestro servicio.',
                  'Your vehicle is covered in its three parts: the opaque armor, the glass and our service.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {coverages.map((item) => (
                <article
                  key={item.title[0]}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10 transition-[border-color,background-color] duration-200 hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-[0.2] bg-white/70 transition-transform duration-300 ease-out-strong group-hover:scale-x-100" />
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 text-white">
                    <item.icon size={24} strokeWidth={1.25} />
                  </div>
                  <p className="mb-3 text-white">
                    <span className="text-6xl font-light leading-none tabular-nums">{item.years}</span>
                    <span className="ml-2 text-lg font-light">{t('años', 'years')}</span>
                  </p>
                  <h3 className="text-lg brand-heading mb-4">{t(...item.title)}</h3>
                  <p className="brand-text text-sm leading-relaxed">{t(...item.text)}</p>
                  {item.note && (
                    <p className="mt-6 self-start rounded-full border border-white/25 px-3 py-1 text-sm text-white">
                      {t(...item.note)}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <p className="mt-8 text-sm brand-text">
              {t(
                'Las garantías están sujetas a los términos y condiciones de las pólizas correspondientes.',
                'Warranties are subject to the terms and conditions of the corresponding policies.'
              )}
            </p>
          </div>
        </div>

        {/* Mantenimiento durante la garantía (postventa de Bruno) */}
        <div className="py-24 bg-brand-green-dark">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-14">
              <div>
                <div className="mb-8 h-px w-16 bg-white/40" />
                <h2 className="text-3xl brand-heading mb-6">
                  {t('Mantenimiento durante tu garantía', 'Maintenance during your warranty')}
                </h2>
                <p className="text-lg brand-subheading mb-10">
                  {t(
                    'Nuestro compromiso continúa después de la entrega. Con revisiones periódicas tu blindaje conserva su calidad, funcionalidad, seguridad y comodidad.',
                    'Our commitment continues after delivery. With periodic inspections your armoring keeps its quality, functionality, safety and comfort.'
                  )}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
                  <div className="bg-brand-green-dark p-6">
                    <CalendarClock size={24} strokeWidth={1.25} className="text-white mb-4" />
                    <p className="text-white mb-2">
                      <span className="text-4xl font-light leading-none tabular-nums">6</span>
                      <span className="ml-2 font-light">{t('meses', 'months')}</span>
                    </p>
                    <p className="brand-text text-sm leading-relaxed">
                      {t('Revisión del blindaje recomendada.', 'Recommended armoring inspection.')}
                    </p>
                  </div>
                  <div className="bg-brand-green-dark p-6">
                    <BadgeCheck size={24} strokeWidth={1.25} className="text-white mb-4" />
                    <p className="text-white mb-2">
                      <span className="text-4xl font-light leading-none tabular-nums">3</span>
                      <span className="ml-2 font-light">{t('años sin costo', 'years at no cost')}</span>
                    </p>
                    <p className="brand-text text-sm leading-relaxed">
                      {t('Mantenimiento del blindaje incluido.', 'Armoring maintenance included.')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-white/10">
                <img
                  src="/drive/tahoe-interior-tablero.jpg"
                  alt={t('Interior de una unidad blindada por Master Safe', 'Interior of a unit armored by Master Safe')}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <h3 className="mb-6 text-xs uppercase tracking-[0.2em] text-white/60">
              {t('En cada servicio revisamos', 'In every service we check')}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-white/10">
              {aftersales.map((item) => (
                <li key={item[0]} className="flex items-start gap-3 border-b border-white/10 py-4 brand-text">
                  <Check size={18} strokeWidth={1.5} className="mt-1 flex-shrink-0 text-white" aria-hidden="true" />
                  {t(...item)}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappLink(t('Hola, quiero agendar un servicio de mantenimiento para mi vehículo blindado.', 'Hi, I would like to schedule a maintenance service for my armored vehicle.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-button inline-block"
              >
                {t('Agendar servicio', 'Book a service')}
              </a>
              <a href="#servicios" className="inline-flex items-center gap-2 px-2 py-3 text-white/80 transition-colors hover:text-white">
                {t('Ver servicio postventa', 'View after-sales service')}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Cómo hacerla válida */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-8 h-px w-16 bg-white/40" />
            <h2 className="text-3xl brand-heading mb-12">
              {t('Cómo hacer válida tu garantía', 'How to claim your warranty')}
            </h2>
            <ol className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <li key={step[0]} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                  <p className="mb-6 text-sm tabular-nums text-white/50">
                    {t('Paso', 'Step')} {String(index + 1).padStart(2, '0')}
                  </p>
                  <p className="text-white leading-relaxed">{t(...step)}</p>
                </li>
              ))}
            </ol>

            <a
              href={whatsappLink(t('Hola, quiero hacer válida la garantía de mi vehículo.', 'Hi, I would like to make a warranty claim for my vehicle.'))}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-button mt-12 inline-block"
            >
              {t('Escribir por WhatsApp', 'Message us on WhatsApp')}
            </a>
          </div>
        </div>

        <PageCta
          title={t('¿Tienes dudas sobre tu garantía?', 'Questions about your warranty?')}
          text={t(
            'Escríbenos y un asesor revisa tu caso.',
            'Write to us and an advisor will review your case.'
          )}
          button={t('Contáctanos', 'Contact us')}
        />
      </section>

      <Footer />
    </div>
  );
};

export default Garantias;
