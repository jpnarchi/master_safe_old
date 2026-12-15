import { Check } from 'lucide-react';
import { usePrefs } from '../lib/prefs';
import { fichaPorNivel, Arma, Amenaza } from '../data/tablaBalistica';

// Parte balística de cada tarjeta de nivel en la página de Niveles:
// normas y lo que detiene. Datos en src/data/tablaBalistica.ts.

const armaNames: Record<Arma, [string, string]> = {
  pistola: ['Pistola', 'Handgun'],
  revolver: ['Revólver', 'Revolver'],
  fusil: ['Fusil', 'Rifle'],
};

export interface LevelInfo {
  id: string;
  name: [string, string];
  glass: [number, number];
}

const ThreatList = ({ items }: { items: Amenaza[] }) => {
  const { t } = usePrefs();
  return (
    <ul className="space-y-3.5">
      {items.map((a) => (
        <li key={a.calibre[0] + a.velocidad} className="flex items-start gap-3">
          <Check size={16} strokeWidth={2} className="mt-1 flex-shrink-0 text-white/70" aria-hidden="true" />
          <div className="leading-relaxed">
            <p className="text-white">
              <span className="font-semibold">{t(...a.calibre)}</span>
              <span className="text-white/60">, {t(...armaNames[a.arma]).toLowerCase()}</span>
            </p>
            <p className="text-sm text-white/50 tabular-nums">
              {a.velocidad} m/s · {a.energia} J
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

/** Normas y lo que detiene un nivel. `levels` sirve para nombrar el nivel anterior. */
export const BalisticaNivel = ({ level, levels }: { level: LevelInfo; levels: LevelInfo[] }) => {
  const { t } = usePrefs();
  const ficha = fichaPorNivel[level.id];
  if (!ficha) return null;

  const label = 'mb-3 text-xs uppercase tracking-[0.2em] text-white/60';
  const glassText = (l: LevelInfo) =>
    l.glass[0] === l.glass[1] ? `${l.glass[0]}\u00a0mm` : `${l.glass[0]} ${t('a', 'to')} ${l.glass[1]}\u00a0mm`;
  const ref = ficha.relacion ? levels.find((l) => l.id === ficha.relacion?.de) : undefined;
  const thicker = ref ? level.glass[0] > ref.glass[1] : false;

  const heading = !ficha.relacion || !ref
    ? t('Detiene:', 'Stops:')
    : ficha.relacion.tipo === 'acumula'
      ? `${t('Todo lo del', 'Everything in')} ${t(...ref.name)}, ${t('además de:', 'plus:')}`
      : thicker
        ? `${t('Lo mismo que el', 'The same as')} ${t(...ref.name)}, ${t('con mayor espesor de cristal', 'with thicker glass')} (${glassText(level)}):`
        : `${t('Lo mismo que el', 'The same as')} ${t(...ref.name)}, ${t('con cristal de', 'with glass of')} ${glassText(level)}:`;

  return (
    <>
      <p className={label}>{t('Normas', 'Standards')}</p>
      <ul className="mb-8 flex flex-wrap gap-2">
        {ficha.normas.map((norma) => (
          <li key={norma} className="rounded-full border border-white/25 px-3 py-1 text-sm text-white whitespace-nowrap">
            {norma}
          </li>
        ))}
      </ul>

      <p className="mb-4 font-semibold text-white">{heading}</p>
      <ThreatList items={ficha.detiene} />
    </>
  );
};
