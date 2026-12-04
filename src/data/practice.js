/* practice.js — IELTS Hazırlık Masası */


/* =========================================================
   PRATİK VERİSİ
   Soru şeması: { id, type: 'tfng'|'ynng'|'mcq'|'gap'|'match', prompt, options? }
   answerKey: { [id]: 'CEVAP' }  (alternatifler '|' ile: 'tax incentives|incentives')
   ========================================================= */
export const BUILTIN_READING = [
  {
    id: 'rd-urban-farming', type: 'reading', title: 'The Return of the City Farm', level: 'Academic · Passage 1', builtin: true,
    content: `A. Growing food in cities is hardly a new idea. During the Second World War, governments in Britain and the United States encouraged citizens to turn lawns, parks and even bomb sites into vegetable plots. These so-called 'victory gardens' were promoted as a patriotic duty, and at their peak they are estimated to have supplied a substantial share of the fresh vegetables eaten in American homes. When the war ended, however, most plots were abandoned as industrial agriculture made food cheap and plentiful, and the practice was largely forgotten for half a century.

B. Today urban agriculture is enjoying a remarkable revival. Abandoned warehouses are being converted into vertical farms, supermarkets are installing greenhouses on their roofs, and community groups are planting fruit trees along railway embankments. Advocates argue that producing food close to where it is eaten reduces the distance it travels, keeps it fresher and reconnects city dwellers with the origins of what they eat. Some also point to social benefits: in several studies, residents who took part in community gardens reported stronger relationships with their neighbours.

C. The most technologically ambitious form of urban farming is the vertical farm, in which crops are stacked in layers under LED lights and grown without soil. Nutrients are delivered either in water, a method known as hydroponics, or as a fine mist sprayed directly onto the roots, which is called aeroponics. Because the environment is completely controlled, operators claim they can harvest up to twenty times a year, use around 95 per cent less water than conventional fields and eliminate the need for pesticides. Leafy greens and herbs, which grow quickly and fetch high prices, account for the overwhelming majority of what vertical farms currently produce.

D. Critics, however, question whether these advantages justify the costs. Replacing the sun with artificial light requires enormous amounts of electricity, and unless that energy comes from renewable sources, the carbon footprint of a lettuce grown indoors may exceed that of one transported hundreds of kilometres by lorry. Staple crops such as wheat and rice are even less suitable, since they need large areas and long growing seasons and are sold at low prices. A number of high-profile vertical farming companies have gone bankrupt in recent years, suggesting that the business model remains fragile.

E. Lower-tech approaches may prove more durable. Rooftop gardens use natural sunlight and can reduce a building's energy consumption by insulating it against summer heat. Allotments and community plots require little investment and can be established on land that would otherwise remain vacant. In some cities, local authorities now offer tax incentives to property owners who allow unused lots to be cultivated, although take-up of such schemes has so far been modest.

F. Few experts believe that cities will ever feed themselves entirely. A frequently cited estimate suggests that even if every suitable rooftop in a large city were planted, it would meet only a small fraction of residents' vegetable needs. Yet supporters insist that self-sufficiency was never the goal. Instead, they see urban farming as one part of a more resilient food system, one that can provide fresh produce in neighbourhoods poorly served by supermarkets, educate children about nutrition and absorb rainwater that would otherwise overwhelm drains.`,
    questions: [
      { id: 'q1', type: 'tfng', group: 'Questions 1–5: TRUE / FALSE / NOT GIVEN', prompt: 'Victory gardens were presented as a way for citizens to serve their country.' },
      { id: 'q2', type: 'tfng', prompt: 'Most victory gardens continued to be cultivated after the war.' },
      { id: 'q3', type: 'tfng', prompt: 'Some community garden participants said they had become closer to their neighbours.' },
      { id: 'q4', type: 'tfng', prompt: 'Vertical farm operators must obtain a special government licence.' },
      { id: 'q5', type: 'tfng', prompt: 'Lettuce grown indoors always has a smaller carbon footprint than transported lettuce.' },
      { id: 'q6', type: 'mcq', group: 'Questions 6–8: Choose the correct letter, A, B, C or D.', prompt: 'According to paragraph C, vertical farms mainly produce', options: ['wheat and rice.', 'leafy greens and herbs.', 'fruit from trees.', 'root vegetables.'] },
      { id: 'q7', type: 'mcq', prompt: 'What does the writer suggest about vertical farming companies?', options: ['They are expanding rapidly.', 'Some have failed financially.', 'They depend on government subsidies.', 'Most of them use renewable energy.'] },
      { id: 'q8', type: 'mcq', prompt: 'According to paragraph E, rooftop gardens can benefit buildings by', options: ['generating electricity.', 'storing drinking water.', 'protecting them from summer heat.', 'increasing their market value.'] },
      { id: 'q9', type: 'gap', group: 'Questions 9–11: Complete the sentences. Use NO MORE THAN TWO WORDS from the passage.', prompt: 'In aeroponics, nutrients reach the roots as a ______.' },
      { id: 'q10', type: 'gap', prompt: 'Vertical farms are said to use about 95 per cent less ______ than conventional fields.' },
      { id: 'q11', type: 'gap', prompt: 'Some local authorities offer ______ to owners who let vacant lots be cultivated.' },
      { id: 'q12', type: 'match', group: 'Questions 12–13: Which paragraph, A–F, contains the following information?', prompt: 'a reason why staple crops are unsuitable for indoor farming', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
      { id: 'q13', type: 'match', prompt: 'a claim that complete self-sufficiency is not the aim of urban farming', options: ['A', 'B', 'C', 'D', 'E', 'F'] }
    ],
    answerKey: { q1: 'TRUE', q2: 'FALSE', q3: 'TRUE', q4: 'NOT GIVEN', q5: 'FALSE', q6: 'B', q7: 'B', q8: 'C', q9: 'fine mist|mist', q10: 'water', q11: 'tax incentives|incentives', q12: 'D', q13: 'F' },
    explanations: {
      q1: 'Paragraf A: “promoted as a patriotic duty” → ülkeye hizmet etmek = patriotic duty. TRUE.',
      q2: 'Paragraf A: “When the war ended, however, most plots were abandoned” → ifadenin tersi. FALSE.',
      q3: 'Paragraf B: “reported stronger relationships with their neighbours” → closer to neighbours. TRUE.',
      q4: 'Metinde lisans veya hükümet izninden hiç bahsedilmiyor. NOT GIVEN.',
      q5: 'Paragraf D: “may exceed” → bazen daha yüksek olabilir; “always smaller” ifadesiyle çelişir. FALSE.',
      q6: 'Paragraf C son cümle: “Leafy greens and herbs … account for the overwhelming majority”. B.',
      q7: 'Paragraf D: “A number of high-profile vertical farming companies have gone bankrupt”. B.',
      q8: 'Paragraf E: “insulating it against summer heat”. C. Elektrik üretiminden söz edilmiyor (A tuzak).',
      q9: 'Paragraf C: “as a fine mist sprayed directly onto the roots”. Cevap: fine mist.',
      q10: 'Paragraf C: “use around 95 per cent less water than conventional fields”. Cevap: water.',
      q11: 'Paragraf E: “offer tax incentives to property owners”. Cevap: tax incentives.',
      q12: 'Paragraf D: buğday ve pirinç “need large areas and long growing seasons and are sold at low prices”. D.',
      q13: 'Paragraf F: “supporters insist that self-sufficiency was never the goal”. F.'
    }
  },
  {
    id: 'rd-sleep-memory', type: 'reading', title: 'The Busy Sleeping Brain', level: 'Academic · Passage 2', builtin: true,
    content: `A. For most of the twentieth century, sleep was regarded as little more than a period of inactivity, a necessary pause during which the body recovered from the exertions of the day. That view has been thoroughly overturned. Research over the past three decades indicates that the sleeping brain is remarkably busy, and that much of this activity is devoted to processing information acquired while awake.

B. Sleep is not uniform. Throughout the night, the brain cycles through several stages roughly every 90 minutes. Deep, slow-wave sleep dominates the first half of the night, whereas rapid eye movement (REM) sleep, the stage most associated with vivid dreaming, becomes longer in the early morning hours. Each stage appears to make a distinct contribution to memory.

C. In one well-known type of experiment, volunteers learn a list of word pairs in the evening and are tested the following morning. Those allowed a full night's sleep consistently recall more pairs than those kept awake for the same length of time. Recordings of brain activity suggest that during slow-wave sleep, the hippocampus, a structure that temporarily stores new memories, 'replays' the day's experiences, gradually transferring them to the cortex for long-term storage.

D. REM sleep, by contrast, seems particularly important for skills and for emotional memories. Musicians practising a new piece and athletes learning a movement often perform better after sleep than immediately after practice, even without further rehearsal. Some researchers have also proposed that REM sleep helps to strip the emotional intensity from distressing memories, although this hypothesis remains controversial.

E. In my view, these findings have implications that schools and employers have been slow to recognise. Teenagers, whose internal body clocks naturally shift later during adolescence, are routinely required to start lessons at an hour when their brains would otherwise still be asleep. It seems perverse to cut short the very process that consolidates learning in order to deliver more of it.

F. None of this means that a single night of poor sleep is catastrophic. The brain is resilient, and occasional disruption is unlikely to cause lasting harm. It is chronic sleep restriction, sustained over weeks and months, that most worries researchers, not least because people who are persistently short of sleep tend to underestimate how impaired they have become.`,
    questions: [
      { id: 'q1', type: 'ynng', group: 'Questions 1–4: Do the statements agree with the claims of the writer? YES / NO / NOT GIVEN', prompt: 'The traditional view of sleep as simple rest is no longer accepted.' },
      { id: 'q2', type: 'ynng', prompt: 'Schools should take teenagers’ sleep patterns into account when setting start times.' },
      { id: 'q3', type: 'ynng', prompt: 'A single night of poor sleep is likely to cause long-term damage.' },
      { id: 'q4', type: 'ynng', prompt: 'Employers should allow staff to take naps during working hours.' },
      { id: 'q5', type: 'mcq', group: 'Questions 5–6: Choose the correct letter, A, B, C or D.', prompt: 'According to paragraph B, REM sleep', options: ['dominates the first half of the night.', 'becomes longer towards the morning.', 'lasts exactly 90 minutes.', 'rarely involves dreaming.'] },
      { id: 'q6', type: 'mcq', prompt: 'In the experiment described in paragraph C, volunteers who slept', options: ['learned the word pairs more quickly.', 'remembered more word pairs.', 'were tested twice during the night.', 'forgot the pairs more quickly.'] },
      { id: 'q7', type: 'gap', group: 'Questions 7–9: Complete the sentences. Use ONE WORD ONLY from the passage.', prompt: 'New memories are stored temporarily in the ______.' },
      { id: 'q8', type: 'gap', prompt: 'During slow-wave sleep, memories are moved to the ______ for long-term storage.' },
      { id: 'q9', type: 'gap', prompt: 'People who regularly lack sleep tend to ______ how impaired they are.' },
      { id: 'q10', type: 'match', group: 'Question 10: Which paragraph, A–F, contains the following information?', prompt: 'an example of performers improving without extra practice', options: ['A', 'B', 'C', 'D', 'E', 'F'] }
    ],
    answerKey: { q1: 'YES', q2: 'YES', q3: 'NO', q4: 'NOT GIVEN', q5: 'B', q6: 'B', q7: 'hippocampus', q8: 'cortex', q9: 'underestimate', q10: 'D' },
    explanations: {
      q1: 'Paragraf A: “That view has been thoroughly overturned.” YES.',
      q2: 'Paragraf E: yazar gençlerin erken başlatılmasını “perverse” buluyor; bu, başlangıç saatlerinin uyku düzenine göre ayarlanması gerektiği görüşünü destekler. YES.',
      q3: 'Paragraf F: “occasional disruption is unlikely to cause lasting harm”. NO.',
      q4: 'Yazar işverenlerin geç kaldığını söylüyor ama şekerleme (nap) önerisi yok. NOT GIVEN.',
      q5: 'Paragraf B: REM “becomes longer in the early morning hours”. B. (A slow-wave için doğru, tuzak.)',
      q6: 'Paragraf C: “consistently recall more pairs”. B.',
      q7: 'Paragraf C: “the hippocampus, a structure that temporarily stores new memories”.',
      q8: 'Paragraf C: “transferring them to the cortex for long-term storage”.',
      q9: 'Paragraf F: “tend to underestimate how impaired they have become”.',
      q10: 'Paragraf D: müzisyenler ve sporcular “even without further rehearsal” daha iyi performans gösteriyor. D.'
    }
  }
];

export const SEED_VOCAB = [
  { w: 'mitigate', def: 'hafifletmek, etkisini azaltmak', ex: 'Planting trees can help mitigate the effects of urban heat.', tag: 'writing', st: 'learning' },
  { w: 'resilient', def: 'dayanıklı, çabuk toparlanan', ex: 'Urban farming is part of a more resilient food system.', tag: 'reading', st: 'new' },
  { w: 'fluctuate', def: 'dalgalanmak', ex: 'Oil prices fluctuated between $60 and $80.', tag: 'writing', st: 'mastered' },
  { w: 'consolidate', def: 'pekiştirmek, sağlamlaştırmak', ex: 'Sleep helps to consolidate new memories.', tag: 'reading', st: 'new' },
  { w: 'detrimental', def: 'zararlı', ex: 'Excessive screen time can be detrimental to children’s sleep.', tag: 'writing', st: 'learning' },
  { w: 'substantial', def: 'kayda değer, büyük', ex: 'There was a substantial rise in cycling between 2010 and 2020.', tag: 'writing', st: 'mastered' },
  { w: 'corroborate', def: 'doğrulamak, desteklemek', ex: 'Later studies corroborated these early findings.', tag: 'reading', st: 'new' },
  { w: 'plummet', def: 'aniden düşmek, çakılmak', ex: 'Sales plummeted after the scandal.', tag: 'writing', st: 'learning' },
  { w: 'perverse', def: 'mantığa aykırı, ters', ex: 'It seems perverse to cut short sleep in order to learn more.', tag: 'reading', st: 'new' },
  { w: 'account for', def: '(oran) oluşturmak; açıklamak', ex: 'Heating accounted for over half of household energy use.', tag: 'writing', st: 'mastered' },
  { w: 'whereas', def: '-iken, oysa', ex: 'Car use fell, whereas cycling almost tripled.', tag: 'writing', st: 'mastered' },
  { w: 'disposable income', def: 'harcanabilir gelir', ex: 'Young people have less disposable income than before.', tag: 'writing', st: 'new' },
  { w: 'albeit', def: 'gerçi, -se de', ex: 'Sales recovered, albeit slowly.', tag: 'grammar', st: 'learning' },
  { w: 'negligible', def: 'önemsiz, ihmal edilebilir', ex: 'Only a negligible proportion of Indians were online in 2000.', tag: 'writing', st: 'new' }
];

/* ---------------- Band tabloları ---------------- */
export const READING_BANDS = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
export const toBand = (raw, table) => { for (const [min, b] of table) if (raw >= min) return b; return 0; };
export const scaleTo40 = (correct, total) => total ? Math.round((correct / total) * 40) : 0;
export const roundOverall = (avg) => Math.round(avg * 2) / 2;

/* ---------------- JSON şeması ve LLM prompt'u ---------------- */
export const SCHEMA_DOC = `{
  "type": "reading" | "vocabulary" | "study_note",
  "id": "benzersiz-kimlik",          // zorunlu, küçük harf ve tire
  "title": "Başlık",                  // zorunlu
  "content": "...",                   // reading: pasaj metni (paragraflar boş satırla ayrılır)
                                      // study_note: konu anlatımı metni
  "section": "writing" | "reading" | "grammar", // study_note için
  "instructions": "Write ONE WORD ONLY", // reading için isteğe bağlı
  "questions": [                      // reading için zorunlu
    { "id": "q1", "type": "tfng" | "ynng" | "mcq" | "gap" | "match",
      "prompt": "Soru metni (boşluk için ______)",
      "options": ["A seçeneği", "B seçeneği"],   // mcq ve match için
      "group": "Questions 1–5: ..."              // isteğe bağlı grup başlığı
    }
  ],
  "answerKey": { "q1": "TRUE", "q2": "B", "q3": "fine mist|mist" },  // '|' = kabul edilen alternatifler
  "explanations": { "q1": "Açıklama..." },   // isteğe bağlı
  "items": [                          // vocabulary için zorunlu
    { "w": "mitigate", "def": "hafifletmek", "ex": "Örnek cümle", "tag": "writing" }
  ]
}`;

export const SCHEMA_EXAMPLE = `[
  {
    "type": "reading",
    "id": "rd-coral-reefs",
    "title": "Coral Reefs Under Pressure",
    "content": "A. Coral reefs cover less than one per cent of the ocean floor, yet they support about a quarter of all marine species.\\n\\nB. Rising sea temperatures cause corals to expel the algae living in their tissues, a process known as bleaching.",
    "questions": [
      { "id": "q1", "type": "tfng", "group": "Questions 1–2: TRUE / FALSE / NOT GIVEN", "prompt": "Coral reefs cover a large part of the ocean floor." },
      { "id": "q2", "type": "gap", "prompt": "The loss of algae from coral is called ______." }
    ],
    "answerKey": { "q1": "FALSE", "q2": "bleaching" },
    "explanations": { "q1": "Paragraf A: less than one per cent." }
  },
  {
    "type": "vocabulary",
    "id": "voc-environment-1",
    "title": "Environment set 1",
    "items": [
      { "w": "deplete", "def": "tüketmek, azaltmak", "ex": "Overfishing has depleted fish stocks.", "tag": "writing" }
    ]
  },
  {
    "type": "study_note",
    "id": "note-cohesion",
    "title": "Cohesion: referencing",
    "section": "writing",
    "content": "Use this/these + noun to refer back to an idea..."
  }
]`;

export const LLM_PROMPT = `Sen deneyimli bir IELTS Academic sınav hazırlayıcısısın. Aşağıdaki JSON şemasına BİREBİR uyan içerik üret. Yalnızca geçerli JSON döndür (açıklama, markdown veya kod bloğu yok). Birden fazla öğe üretirsen bir dizi (array) döndür.

ŞEMA:
${'{SCHEMA}'}

KURALLAR:
- "type" yalnızca "reading", "vocabulary" veya "study_note" olabilir.
- Her öğenin benzersiz, küçük harfli ve tireli bir "id" değeri olsun.
- reading: 650–800 kelimelik, paragrafları A, B, C… diye başlayan özgün akademik bir pasaj yaz ("content", paragraflar arasında \\n\\n). 13 soru üret: 5 tfng veya ynng, 3 mcq (4 seçenek), 3 gap, 2 match (options: paragraf harfleri).
- tfng cevapları: "TRUE" | "FALSE" | "NOT GIVEN"; ynng cevapları: "YES" | "NO" | "NOT GIVEN"; mcq cevapları seçenek harfidir ("A"–"D"); match cevapları seçenek değerinin kendisidir.
- gap cevaplarında kabul edilebilir alternatifleri "|" ile ayır ("14|fourteenth").
- Her soru için "explanations" alanında Türkçe, metinden alıntılı kısa bir açıklama ver.
- vocabulary: "items" dizisinde 15 akademik kelime; "def" Türkçe anlam, "ex" İngilizce örnek cümle, "tag" writing/reading/grammar/general.
- study_note: "section" alanı writing/reading/grammar olsun; "content" Türkçe anlatım + İngilizce örnekler içersin.

İSTEK: [Buraya konuyu ve seviyeyi yaz, ör. "Band 7 seviyesinde, çevre konulu 1 reading pasajı ve 15 kelimelik vocabulary seti"]`;
