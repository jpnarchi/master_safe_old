import { usePrefs } from '../lib/prefs';
import { zones } from '../data/blindaje';

// "Características de seguridad" de la portada (punto 2 de AST-11).
// Recuadros compactos: ícono y nombre en una línea, descripción debajo.
// El ícono brilla al pasar el cursor. Los textos salen de src/data/blindaje.ts.

const FeatureGrid = () => {
  const { t } = usePrefs();

  return (
    <section className="py-20 bg-brand-green-dark">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <div className="mx-auto mb-8 h-px w-16 bg-white/40" />
          <h2 className="text-3xl brand-heading mb-6">
            {t('CARACTERÍSTICAS DE SEGURIDAD', 'SAFETY FEATURES')}
          </h2>
          <p className="text-lg brand-subheading max-w-2xl mx-auto">
            {t(
              'Seis puntos críticos del vehículo, protegidos sin alterar su diseño original.',
              'Six critical points of the vehicle, protected without altering its original design.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
          {zones.map((feature) => (
            <div
              key={feature.id}
              className="group bg-brand-green-dark p-6 md:p-7 transition-colors duration-200 hover:bg-brand-green"
            >
              <div className="mb-3 flex items-center gap-3">
                <feature.icon
                  size={22}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="flex-shrink-0 text-white/70 transition-[color,filter] duration-200 group-hover:text-white group-hover:[filter:drop-shadow(0_0_6px_rgba(255,255,255,0.85))]"
                />
                <h3 className="text-base brand-heading">{t(...feature.title)}</h3>
              </div>
              <p className="brand-text text-sm leading-relaxed">{t(...feature.description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
