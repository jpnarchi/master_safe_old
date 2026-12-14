// Tabla balística por nivel de Master Safe. Los datos salen de la tabla de
// PG Products que mandó Bruno el 2-dic (Daniela confirmó que se usan las de PG).
//
// Cada nivel toma la fila de la tabla que corresponde a su espesor de cristal:
//   3 (18-21 mm) y 3 Master (23 mm)  -> fila 18-23 mm
//   4 (29 mm)                         -> fila 29-31 mm
//   5 (40-42 mm) y 5 Plus (42 mm)     -> fila 38-43 mm
//   UL10 (79 mm)                      -> fila 74-79 mm
// Cada nivel detiene también lo del nivel anterior (lo pidió Angel el 2-dic):
// en "detiene" solo van las amenazas nuevas de ese nivel.
// La velocidad del .223 Rem. dice "950 - 10" en la imagen original; se escribió
// "950 ± 10", igual que las demás filas.

export type Arma = 'pistola' | 'revolver' | 'fusil';

export interface Amenaza {
  arma: Arma;
  calibre: [string, string];
  velocidad: string; // m/s
  energia: string;   // J
}

export interface FichaBalistica {
  normas: string[];
  /**
   * acumula: detiene todo lo del nivel `de`, además de `detiene`.
   * igual: detiene lo mismo que el nivel `de` (misma fila de la tabla).
   */
  relacion?: { tipo: 'acumula' | 'igual'; de: string };
  detiene: Amenaza[];
}

const nueveMm: Amenaza = { arma: 'pistola', calibre: ['9 mm Luger (9×19 mm)', '9 mm Luger (9×19 mm)'], velocidad: '426 ± 15', energia: '726' };
const magnum357: Amenaza = { arma: 'revolver', calibre: ['.357 Magnum', '.357 Magnum'], velocidad: '426', energia: '926' };
const magnum44: Amenaza = { arma: 'revolver', calibre: ['.44 Magnum', '.44 Magnum'], velocidad: '426 – 440', energia: '1416 – 1510' };
const rem223: Amenaza = { arma: 'fusil', calibre: ['.223 Rem. (5,56×45 mm)', '.223 Rem. (5.56×45 mm)'], velocidad: '950 ± 10', energia: '1805' };
const win308: Amenaza = { arma: 'fusil', calibre: ['.308 Win. (7,62×51 mm)', '.308 Win. (7.62×51 mm)'], velocidad: '830 ± 10', energia: '3289' };

/** Ficha por id de nivel (los mismos ids que en la página de Niveles). */
export const fichaPorNivel: Record<string, FichaBalistica> = {
  '3': {
    normas: ['VPAM PM 4', 'NIJ III-A', 'EN 1063 BR 4'],
    detiene: [nueveMm, magnum357, magnum44],
  },
  '3m': {
    normas: ['VPAM PM 4', 'NIJ III-A', 'EN 1063 BR 4'],
    relacion: { tipo: 'igual', de: '3' },
    detiene: [nueveMm, magnum357, magnum44],
  },
  '4': {
    normas: ['VPAM PM 6'],
    relacion: { tipo: 'acumula', de: '3m' },
    detiene: [
      { arma: 'fusil', calibre: ['7,62×39 mm', '7.62×39 mm'], velocidad: '720 ± 10', energia: '2074' },
    ],
  },
  '5': {
    normas: ['VPAM PM 7', 'NIJ III', 'EN 1063 BR 5 / BR 6'],
    relacion: { tipo: 'acumula', de: '4' },
    detiene: [rem223, win308],
  },
  '5p': {
    normas: ['VPAM PM 7', 'NIJ III', 'EN 1063 BR 5 / BR 6'],
    relacion: { tipo: 'igual', de: '5' },
    detiene: [rem223, win308],
  },
  ul10: {
    normas: ['VPAM PM 9', 'EN 1063 BR 7'],
    relacion: { tipo: 'acumula', de: '5p' },
    detiene: [
      // En la tabla de PG: FMJ/PB/HC (HC = núcleo duro).
      { arma: 'fusil', calibre: ['.308 Win. (7,62×51 mm) núcleo duro', '.308 Win. (7.62×51 mm) hard core'], velocidad: '820 ± 10', energia: '3261' },
    ],
  },
};
