import { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { PageHeader, PageCta } from '../components/PageParts';
import ConoceMas from '../components/ConoceMas';
import { usePrefs } from '../lib/prefs';
import { seminuevos, Seminuevo } from '../data/seminuevos';
import { whatsappLink } from '../lib/contact';

/** Foto principal de la tarjeta, con miniaturas si la unidad tiene varias. */
const UnitPhotos = ({ unit }: { unit: Seminuevo }) => {
  const [current, setCurrent] = useState(0);
  const { t } = usePrefs();
  const name = `${unit.marca} ${unit.modelo}`;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-green-dark">
        <img
          src={unit.fotos[current]}
          alt={name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-500 ease-out-strong group-hover:scale-105 ${
            unit.vendida ? 'opacity-50' : ''
          }`}
        />
        <span className="on-photo absolute left-4 top-4 bg-brand-green-dark/90 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">
          {unit.vendida ? t('Vendida', 'Sold') : `${t('Nivel', 'Level')} ${unit.nivel}`}
        </span>
      </div>
      {unit.fotos.length > 1 && (
        <div className="flex gap-2 px-8 pt-4">
          {unit.fotos.map((foto, index) => (
            <button
              key={foto}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`${t('Ver foto', 'View photo')} ${index + 1}`}
              aria-pressed={current === index}
              className={`h-12 w-16 overflow-hidden rounded border transition-[border-color,opacity] duration-200 ${
                current === index ? 'border-white opacity-100' : 'border-white/20 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={foto} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Página "Seminuevos" (punto 7 de AST-11).
// Las unidades salen de src/data/seminuevos.ts; ahí se agregan o se quitan.

const Seminuevos = () => {
  const { t, lang } = usePrefs();
  const number = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-MX');
  const porConfirmar = t('Por confirmar', 'To be confirmed');

  return (
    <div className="bg-brand-green min-h-screen">
      <Navigation />

      <section className="pt-16 md:pt-20">
        <PageHeader
          title={t('Seminuevos', 'Pre-owned')}
          subtitle={t(
            'Unidades blindadas seminuevas, revisadas y listas para entrega.',
            'Pre-owned armored units, inspected and ready for delivery.'
          )}
        />

        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            {seminuevos.length === 0 ? (
              <p className="text-lg brand-text text-center">
                {t(
                  'Por el momento no hay unidades disponibles. Contáctanos y te avisamos cuando llegue una.',
                  'There are no units available at the moment. Contact us and we will let you know when one arrives.'
                )}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {seminuevos.map((unit) => (
                  <article
                    key={unit.id}
                    className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition-[border-color,background-color] duration-200 hover:border-white/30 hover:bg-white/[0.06]"
                  >
                    <UnitPhotos unit={unit} />

                    <div className="flex flex-1 flex-col p-8">
                      <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/60">{unit.marca}</p>
                      <h2 className="text-xl brand-heading mb-6">{unit.modelo}</h2>


                      <dl className="mb-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="brand-text">{t('Año', 'Year')}</dt>
                          <dd className={unit.anio ? 'text-white' : 'text-white/50 italic'}>
                            {unit.anio ?? porConfirmar}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="brand-text">{t('Kilometraje', 'Mileage')}</dt>
                          <dd className={unit.kilometraje !== null ? 'text-white tabular-nums' : 'text-white/50 italic'}>
                            {unit.kilometraje !== null ? `${number.format(unit.kilometraje)} km` : porConfirmar}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="brand-text">{t('Nivel de blindaje', 'Armoring level')}</dt>
                          <dd className="text-white tabular-nums">{unit.nivel}</dd>
                        </div>
                      </dl>

                      <ul className="mb-8 space-y-2 text-sm brand-text">
                        {unit.caracteristicas.map((item) => (
                          <li key={item.es} className="flex gap-3">
                            <span aria-hidden="true" className="text-white/40">—</span>
                            {t(item.es, item.en)}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex items-center justify-between gap-4">
                        <p className="text-lg text-white tabular-nums">
                          {unit.precio !== null
                            ? `$${number.format(unit.precio)} MXN`
                            : t('Precio a consultar', 'Price on request')}
                        </p>
                        {!unit.vendida && (
                          <a
                            href={whatsappLink(
                              t(
                                `Hola, me interesa el ${unit.marca} ${unit.modelo}${unit.anio ? ` ${unit.anio}` : ''} blindado nivel ${unit.nivel}.`,
                                `Hi, I’m interested in the armored ${unit.marca} ${unit.modelo}${unit.anio ? ` ${unit.anio}` : ''}, level ${unit.nivel}.`
                              )
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brand-button !px-5 inline-block"
                          >
                            WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

          </div>
        </div>

        <ConoceMas items={['niveles', 'arrendamiento', 'garantias']} />

        <PageCta
          title={t('¿Buscas una unidad en particular?', 'Looking for a specific unit?')}
          text={t(
            'Dinos qué modelo y nivel de blindaje necesitas y te avisamos cuando esté disponible.',
            'Tell us which model and armoring level you need and we will let you know when it is available.'
          )}
          button={t('Contáctanos', 'Contact us')}
        />
      </section>

      <Footer />
    </div>
  );
};

export default Seminuevos;
