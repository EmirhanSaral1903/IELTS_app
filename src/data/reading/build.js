/* =========================================================
   READING BANKASI: kısa yazım biçimini uygulama şemasına çevirir
   passage(level, id, title, content, qs)
   Soru biçimleri (qs dizisinin öğeleri):
     ['tf',  'ifade', 'T' | 'F' | 'NG', 'açıklama']   → TRUE / FALSE / NOT GIVEN
     ['yn',  'ifade', 'Y' | 'N' | 'NG', 'açıklama']   → YES / NO / NOT GIVEN
     ['mc',  'soru', ['seçenek', …], 'B', 'açıklama'] → çoktan seçmeli (harf)
     ['gap', 'cümle ______', 'cevap|alternatif', 'açıklama']
     ['para','bilgi', 'C', 'açıklama']               → hangi paragrafta? (A, B, C…)
   Ardışık aynı tipteki sorular otomatik olarak gruplanır ve
   "Questions 1–4: …" başlığı üretilir.
   ========================================================= */

export const READING_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const LEVEL_INFO = {
  A1: { label: 'Başlangıç okuma', minutes: 6, gap: 'Write ONE WORD ONLY.' },
  A2: { label: 'Kısa okuma', minutes: 8, gap: 'Write ONE WORD ONLY.' },
  B1: { label: 'Kısa okuma', minutes: 12, gap: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER.' },
  B2: { label: 'Orta uzunlukta okuma', minutes: 15, gap: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER.' },
  C1: { label: 'Akademik pasaj', minutes: 18, gap: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER.' },
  C2: { label: 'İleri akademik pasaj', minutes: 20, gap: 'Write NO MORE THAN THREE WORDS AND/OR A NUMBER.' }
};

const TF = { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' };
const YN = { Y: 'YES', N: 'NO', NG: 'NOT GIVEN' };
const LETTERS = 'ABCDEFGHIJ';

export const wordsIn = (s) => (String(s).match(/[A-Za-z0-9’'-]+/g) || []).length;

/* "A. …" biçiminde başlayan paragrafların harfleri */
export const paragraphLetters = (content) => String(content).split(/\n\s*\n/)
  .map(p => (p.trim().match(/^([A-J])\.\s/) || [])[1]).filter(Boolean);

const groupTitle = (type, from, to, extra) => {
  const range = from === to ? `Question ${from}` : `Questions ${from}–${to}`;
  if (type === 'tf') return `${range}: TRUE / FALSE / NOT GIVEN`;
  if (type === 'yn') return `${range}: YES / NO / NOT GIVEN (Do the statements agree with the views of the writer?)`;
  if (type === 'mc') return `${range}: Choose the correct letter, ${extra}.`;
  if (type === 'gap') return `${range}: Complete the sentences. ${extra}`;
  if (type === 'para') return `${range}: Which paragraph contains the following information? Write the correct letter, ${extra}.`;
  return range;
};

export const passage = (level, id, title, content, qs, opts = {}) => {
  const info = LEVEL_INFO[level];
  const letters = paragraphLetters(content);
  const questions = [];
  const answerKey = {};
  const explanations = {};
  qs.forEach((q, i) => {
    const qid = `q${i + 1}`;
    const [type] = q;
    const item = { id: qid, prompt: q[1] };
    if (type === 'tf') { item.type = 'tfng'; answerKey[qid] = TF[q[2]]; explanations[qid] = q[3]; }
    else if (type === 'yn') { item.type = 'ynng'; answerKey[qid] = YN[q[2]]; explanations[qid] = q[3]; }
    else if (type === 'mc') { item.type = 'mcq'; item.options = q[2]; answerKey[qid] = q[3]; explanations[qid] = q[4]; }
    else if (type === 'gap') { item.type = 'gap'; answerKey[qid] = q[2]; explanations[qid] = q[3]; }
    else if (type === 'para') { item.type = 'match'; item.options = letters; answerKey[qid] = q[2]; explanations[qid] = q[3]; }
    item._t = type;
    questions.push(item);
  });
  /* grup başlıkları */
  let start = 0;
  while (start < questions.length) {
    let end = start;
    while (end + 1 < questions.length && questions[end + 1]._t === questions[start]._t) end++;
    const t = questions[start]._t;
    const extra = t === 'mc' ? (() => { const n = questions[start].options.length; return LETTERS.slice(0, n - 1).split('').join(', ') + ' or ' + LETTERS[n - 1]; })()
      : t === 'gap' ? info.gap
        : t === 'para' ? `${letters[0]}–${letters[letters.length - 1]}` : '';
    questions[start].group = groupTitle(t, start + 1, end + 1, extra);
    start = end + 1;
  }
  questions.forEach(q => { delete q._t; });
  const words = wordsIn(content);
  return {
    id, type: 'reading', title, builtin: true, lv: level,
    level: `${level} · ${info.label} (~${Math.round(words / 10) * 10} kelime)`,
    minutes: opts.minutes || info.minutes,
    topic: opts.topic || '',
    content, questions, answerKey, explanations
  };
};
