/* =========================================================
   KADEMELİ KISA OKUMA PARÇALARI (Reading Lab)
   Yol haritasının ilk aşamaları için A2 → B2 seviyesinde kısa metinler.
   Şema, BUILTIN_READING ile aynıdır.
   ========================================================= */
export const GRADED_READING = [
  {
    id: 'gr-a2-market', type: 'reading', title: 'A Saturday at the Market', level: 'A2 · Kısa okuma (~170 kelime)', builtin: true, minutes: 8,
    content: `Every Saturday morning, Elena goes to the market in the centre of her town. The market opens at seven o'clock and closes at two in the afternoon. Elena usually arrives at about nine, when it is not too crowded.

She always buys fruit and vegetables from the same stall. The man who works there is called Marco, and he grows everything on his family's farm outside the town. His tomatoes are more expensive than the tomatoes in the supermarket, but Elena thinks they taste much better.

Last Saturday was different. It was raining heavily, so there were not many people at the market. Some stalls were closed. Marco was there, but he did not have any strawberries because the rain had damaged them. Elena bought potatoes, onions and a big bag of apples instead.

After shopping, Elena usually has a coffee at a small café next to the market. She likes sitting by the window and watching people. Next month, the market is going to move to a new building, and Elena hopes it will still have the same friendly atmosphere.`,
    questions: [
      { id: 'q1', type: 'tfng', group: 'Questions 1–4: TRUE / FALSE / NOT GIVEN', prompt: 'The market is open in the afternoon until four o’clock.' },
      { id: 'q2', type: 'tfng', prompt: 'Marco’s tomatoes cost more than supermarket tomatoes.' },
      { id: 'q3', type: 'tfng', prompt: 'Marco’s family farm is in another country.' },
      { id: 'q4', type: 'tfng', prompt: 'Elena paid by card last Saturday.' },
      { id: 'q5', type: 'mcq', group: 'Questions 5–6: Choose the correct letter, A, B or C.', prompt: 'Why did Marco have no strawberries last Saturday?', options: ['He sold them all early.', 'The rain had damaged them.', 'It was not the season for strawberries.'] },
      { id: 'q6', type: 'gap', group: 'Question 7: Write ONE WORD ONLY.', prompt: 'After shopping, Elena drinks a coffee and sits by the ______.' }
    ],
    answerKey: { q1: 'FALSE', q2: 'TRUE', q3: 'FALSE', q4: 'NOT GIVEN', q5: 'B', q6: 'window' },
    explanations: {
      q1: '“closes at two in the afternoon” → saat dörde kadar değil, ikiye kadar açık.',
      q2: '“His tomatoes are more expensive than the tomatoes in the supermarket” → TRUE.',
      q3: '“on his family’s farm outside the town” → başka bir ülke değil, kasabanın dışında.',
      q4: 'Metinde ödeme şekli hiç geçmiyor → NOT GIVEN.',
      q5: '“because the rain had damaged them” → B.',
      q6: '“She likes sitting by the window” → window.'
    }
  },
  {
    id: 'gr-b1-sleep-teens', type: 'reading', title: 'Why Teenagers Stay Up Late', level: 'B1 · Kısa okuma (~280 kelime)', builtin: true, minutes: 12,
    content: `A. Many parents complain that their teenage children go to bed too late and find it almost impossible to get up in the morning. For a long time, this behaviour was blamed on laziness or on the use of phones and computers late at night. However, scientists now believe that biology plays a much bigger role than was previously thought.

B. During adolescence, the body begins to produce melatonin, the hormone that makes us feel sleepy, about two hours later in the evening than it does in younger children or adults. As a result, a typical sixteen-year-old does not feel tired until around eleven o'clock at night, even if he or she has had a busy day.

C. Teenagers still need between eight and ten hours of sleep a night, but most schools start early in the morning. This means that many students are regularly sleeping only six or seven hours. Research has linked this lack of sleep to lower grades, poor concentration and a higher risk of car accidents among young drivers.

D. Some schools in the United States have experimented with starting the school day later. In one study, when a school changed its start time from 7.30 to 8.45, students slept on average 45 minutes longer, and attendance improved. Teachers also reported that students were more alert in morning lessons.

E. Not everyone supports the idea, however. Later start times can cause problems for parents who need to go to work, and they can make it harder for students to take part in sports and other activities after school. Nevertheless, an increasing number of education authorities are now considering the change.`,
    questions: [
      { id: 'q1', type: 'match', group: 'Questions 1–3: Which paragraph contains the following information? Write A–E.', prompt: 'the results of changing the time lessons begin', options: ['A', 'B', 'C', 'D', 'E'] },
      { id: 'q2', type: 'match', prompt: 'a biological explanation for late bedtimes', options: ['A', 'B', 'C', 'D', 'E'] },
      { id: 'q3', type: 'match', prompt: 'some disadvantages of a proposed change', options: ['A', 'B', 'C', 'D', 'E'] },
      { id: 'q4', type: 'tfng', group: 'Questions 4–6: TRUE / FALSE / NOT GIVEN', prompt: 'Scientists used to think that technology was the only reason teenagers slept late.' },
      { id: 'q5', type: 'tfng', prompt: 'Teenagers produce melatonin earlier in the evening than adults do.' },
      { id: 'q6', type: 'tfng', prompt: 'In the study, attendance improved after the later start time was introduced.' },
      { id: 'q7', type: 'gap', group: 'Questions 7–8: Write NO MORE THAN TWO WORDS AND/OR A NUMBER.', prompt: 'Teenagers need ______ hours of sleep a night.' },
      { id: 'q8', type: 'gap', prompt: 'Lack of sleep has been linked to car accidents among ______.' }
    ],
    answerKey: { q1: 'D', q2: 'B', q3: 'E', q4: 'NOT GIVEN', q5: 'FALSE', q6: 'TRUE', q7: 'eight to ten|8-10|8 to 10|between eight and ten', q8: 'young drivers' },
    explanations: {
      q1: 'Paragraf D: başlangıç saati 7.30’dan 8.45’e alınınca uyku ve devam oranı arttı.',
      q2: 'Paragraf B: melatonin hormonu ergenlikte iki saat geç salgılanıyor.',
      q3: 'Paragraf E: ebeveynlerin işi ve okul sonrası etkinlikler için sorunlar.',
      q4: 'Metin “laziness or … phones” diyor ama bunun TEK sebep sanıldığını söylemiyor; “only” iddiası metinde yok → NOT GIVEN.',
      q5: '“about two hours later … than it does in younger children or adults” → daha erken değil, daha geç → FALSE.',
      q6: '“students slept on average 45 minutes longer, and attendance improved” → TRUE.',
      q7: '“between eight and ten hours of sleep a night”.',
      q8: '“a higher risk of car accidents among young drivers”.'
    }
  },
  {
    id: 'gr-b2-plastic', type: 'reading', title: 'The Hidden Life of Plastic Bottles', level: 'B2 · Orta uzunlukta okuma (~420 kelime)', builtin: true, minutes: 15,
    content: `A. Every minute, roughly one million plastic bottles are sold around the world. The vast majority are made from polyethylene terephthalate, or PET, a material valued by manufacturers because it is light, strong and transparent. Yet the qualities that make PET so useful also make it remarkably persistent once it is thrown away: estimates of how long a bottle takes to break down in the natural environment range from several decades to more than four centuries.

B. In theory, PET is one of the easiest plastics to recycle. Bottles can be collected, washed, shredded into flakes and melted down to make new products, from carpets to clothing. In practice, however, global recycling rates remain disappointingly low. According to industry figures, fewer than one in three bottles is collected for recycling, and only a small proportion of those is turned back into new bottles. The rest is converted into lower-value products which cannot themselves be recycled, a process critics call 'downcycling'.

C. Countries that have introduced deposit return schemes offer a striking contrast. Under such schemes, consumers pay a small extra charge when they buy a drink and receive the money back when they return the empty container. Germany, which introduced its scheme in 2003, now collects around 98 per cent of eligible bottles. Norway reports similar figures. Supporters argue that the financial incentive changes behaviour far more effectively than information campaigns alone.

D. Manufacturers have responded to public pressure in a variety of ways. Some have reduced the amount of plastic in each bottle, while others have committed to using a minimum percentage of recycled material. A few companies have experimented with plant-based plastics, although these are not necessarily easier to dispose of and may require industrial composting facilities that many cities lack.

E. Environmental groups maintain that recycling, however efficient, cannot solve the problem on its own. They point out that the most sustainable bottle is the one that is never produced, and they call for greater investment in public drinking fountains and refill stations. Several European cities have already installed hundreds of such fountains, and early surveys suggest that residents use them regularly when they are conveniently located.

F. Whether these measures will be enough remains uncertain. Global demand for bottled drinks continues to rise, particularly in countries where tap water is not considered safe to drink. In such places, the debate is less about consumer habits than about basic infrastructure, and solutions are likely to take considerably longer to implement.`,
    questions: [
      { id: 'q1', type: 'tfng', group: 'Questions 1–5: TRUE / FALSE / NOT GIVEN', prompt: 'PET is chosen by manufacturers partly because it is see-through.' },
      { id: 'q2', type: 'tfng', prompt: 'Experts agree on exactly how long a PET bottle takes to break down.' },
      { id: 'q3', type: 'tfng', prompt: 'Most collected bottles are made into new bottles.' },
      { id: 'q4', type: 'tfng', prompt: 'Germany’s deposit scheme was the first of its kind in Europe.' },
      { id: 'q5', type: 'tfng', prompt: 'Plant-based plastics may need facilities that are not available everywhere.' },
      { id: 'q6', type: 'gap', group: 'Questions 6–8: Write ONE WORD ONLY from the passage.', prompt: 'Turning bottles into lower-value products that cannot be recycled again is called ______.' },
      { id: 'q7', type: 'gap', prompt: 'Supporters of deposit schemes believe a financial ______ is more effective than information campaigns.' },
      { id: 'q8', type: 'gap', prompt: 'Residents use public fountains regularly when they are conveniently ______.' },
      { id: 'q9', type: 'mcq', group: 'Question 9: Choose the correct letter, A, B, C or D.', prompt: 'What is the writer’s main point in paragraph F?', options: ['Bottled drinks will soon become less popular.', 'In some countries the problem depends on access to safe tap water.', 'Recycling technology will solve the problem within a few years.', 'Consumers in all countries need to change their habits.'] }
    ],
    answerKey: { q1: 'TRUE', q2: 'FALSE', q3: 'FALSE', q4: 'NOT GIVEN', q5: 'TRUE', q6: 'downcycling', q7: 'incentive', q8: 'located', q9: 'B' },
    explanations: {
      q1: '“light, strong and transparent” → transparent = see-through.',
      q2: '“estimates … range from several decades to more than four centuries” → uzmanlar anlaşamıyor → FALSE.',
      q3: '“only a small proportion of those is turned back into new bottles” → FALSE.',
      q4: 'Almanya’nın 2003’te başladığı söyleniyor; ilk olduğu hiç söylenmiyor → NOT GIVEN.',
      q5: '“may require industrial composting facilities that many cities lack” → TRUE.',
      q6: 'Paragraf B: “a process critics call ‘downcycling’”.',
      q7: 'Paragraf C: “the financial incentive changes behaviour far more effectively”.',
      q8: 'Paragraf E: “when they are conveniently located”.',
      q9: 'Paragraf F: “the debate is less about consumer habits than about basic infrastructure” → B.'
    }
  }
];
