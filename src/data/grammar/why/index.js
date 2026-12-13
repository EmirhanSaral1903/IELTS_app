/* Grammar soruları için ayrıntılı "neden" açıklamaları (seviye dosyalarında).
   Soru kimliği → açıklama. Burada olmayan sorularda veri dosyasındaki kısa açıklama kullanılır. */
import { WHY_A1 } from './a1.js';
import { WHY_A2 } from './a2.js';
import { WHY_B1 } from './b1.js';
import { WHY_B2 } from './b2.js';
import { WHY_C1 } from './c1.js';
import { WHY_C2 } from './c2.js';

export const WHY = { ...WHY_A1, ...WHY_A2, ...WHY_B1, ...WHY_B2, ...WHY_C1, ...WHY_C2 };
