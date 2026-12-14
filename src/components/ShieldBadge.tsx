// Escudo con el nivel adentro (3, 3M, 4, 5, 5+, UL10). Lo usan las tarjetas
// de Niveles y la tabla balística. Brilla al pasar el cursor sobre su grupo.

/** Escudo con el nivel adentro (3, 3M, 4, 5, 5+, UL10). */
const ShieldBadge = ({ text }: { text: string }) => (
  <svg
    viewBox="0 0 48 54"
    aria-hidden="true"
    className="h-14 w-12 flex-shrink-0 text-white transition-[filter] duration-200 group-hover:[filter:drop-shadow(0_0_8px_rgba(255,255,255,0.55))]"
  >
    <path
      d="M24 3 L43 9.5 V25 C43 37.5 35 46.5 24 51 C13 46.5 5 37.5 5 25 V9.5 Z"
      fill="currentColor"
      fillOpacity="0.06"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      className="transition-[fill-opacity] duration-200 group-hover:[fill-opacity:0.16]"
    />
    <text
      x="24"
      y="27"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="currentColor"
      fontSize={text.length > 2 ? 11 : 16}
      fontWeight="600"
    >
      {text}
    </text>
  </svg>
);

export default ShieldBadge;
