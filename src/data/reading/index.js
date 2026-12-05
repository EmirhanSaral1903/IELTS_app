/* Tüm hazır reading metinleri: seviye bankaları + eski hazır metinler.
   Her öğede `lv` (A1–C2) alanı bulunur; liste seviyeye göre sıralıdır. */
import { READING_LEVELS } from './build.js';
import { READ_A1 } from './a1.js';
import { READ_A2 } from './a2.js';
import { READ_B1 } from './b1.js';
import { READ_B2A } from './b2a.js';
import { READ_B2B } from './b2b.js';
import { READ_C1A } from './c1a.js';
import { READ_C1B } from './c1b.js';
import { READ_C2A } from './c2a.js';
import { READ_C2B } from './c2b.js';
import { GRADED_READING } from '../reading-graded.js';
import { BUILTIN_READING } from '../practice.js';

export { READING_LEVELS };

/* Eski metinlerin seviyesi: "A2 · …" önekinden; akademik pasajlar C1 */
const legacy = [
  ...GRADED_READING.map(s => ({ ...s, lv: s.level.split(' · ')[0] })),
  ...BUILTIN_READING.map(s => ({ ...s, lv: 'C1', level: `C1 · ${s.level}` }))
];

const ORDER = Object.fromEntries(READING_LEVELS.map((l, i) => [l, i]));

export const ALL_READING = [
  ...READ_A1, ...READ_A2, ...READ_B1, ...READ_B2A, ...READ_B2B,
  ...READ_C1A, ...READ_C1B, ...READ_C2A, ...READ_C2B, ...legacy
].sort((a, b) => ORDER[a.lv] - ORDER[b.lv]);

export const READING_BY_ID = Object.fromEntries(ALL_READING.map(s => [s.id, s]));
