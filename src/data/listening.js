/* listening.js — IELTS Listening testleri (uygulamaya özgü, özgün içerik)
   Her test 4 bölüm (Part), her bölüm 10 soru: gerçek sınav düzeni.
     Part 1: günlük konuşma (form / not doldurma)
     Part 2: tek kişilik bilgilendirme konuşması (çoktan seçmeli + eşleştirme)
     Part 3: akademik bağlamda 2–3 kişilik tartışma (çoktan seçmeli + eşleştirme)
     Part 4: akademik ders anlatımı (not doldurma)

   Bölüm şeması:
     id, n (1–4), title, context (sınavdaki giriş cümlesi),
     speakers: { A: { name, voice: 'f' | 'm' }, ... }
     script: [[konuşmacı, metin], ...]   — tarayıcının konuşma sentezi satır satır okur
     questions: Reading ile aynı soru şeması (gap | mcq | match); 'box' eşleştirme seçeneklerinin listesi
     answerKey: { qN: 'cevap|alternatif' }, explanations: { qN: 'Türkçe açıklama' }
   Soru kimlikleri test içinde q1–q40 (gerçek numaralar). */

export const LISTENING_BANDS = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];

/* Sınavdaki hazırlık süreleri (saniye) */
export const READ_SECONDS = 30;     // her bölüm öncesi soruları okuma
export const CHECK_SECONDS = 120;   // son bölümden sonra cevapları kontrol (bilgisayarlı sınav)

const T1P1 = {
  id: 'l1-p1', n: 1, title: 'Cooking course enrolment',
  context: 'You will hear a man phoning a community centre to enrol on an evening course.',
  speakers: { A: { name: 'Receptionist', voice: 'f' }, B: { name: 'Daniel', voice: 'm' } },
  script: [
    ['A', 'Good afternoon, Riverside Community Centre. How can I help you?'],
    ['B', 'Hi. I saw that you run evening cooking courses, and I would like to enrol on one, if there are still places.'],
    ['A', 'Of course. Which course were you interested in?'],
    ['B', 'The Italian cooking one, for beginners.'],
    ['A', 'Lovely. There are still a few places left. Can I take your name, please?'],
    ['B', 'Yes, it is Daniel Hartley.'],
    ['A', 'Could you spell your surname for me?'],
    ['B', 'Sure. H, A, R, T, L, E, Y.'],
    ['A', 'Thank you. And what is your postcode?'],
    ['B', 'It is B S 6, 4 Q T.'],
    ['A', 'B S 6, 4 Q T. Great. Now, the beginners group used to meet on Tuesdays, but that group is completely full. We have opened a second group on Thursdays. Would that suit you?'],
    ['B', 'Thursday is fine, actually. Better than Tuesday for me.'],
    ['A', 'Good. Classes start at seven o clock. Oh, sorry, I am looking at last term. This term they start at half past seven, and finish at half past nine.'],
    ['B', 'Half past seven. That gives me time to get there after work.'],
    ['A', 'Last term the course ran for ten weeks, but this time it is a little shorter. It lasts eight weeks in total.'],
    ['B', 'And how much is it?'],
    ['A', 'The full price is one hundred and twenty pounds. But do you live in the city?'],
    ['B', 'Yes, I do.'],
    ['A', 'Then you get a twenty per cent discount for residents, so you would pay ninety six pounds altogether.'],
    ['B', 'That is very reasonable. Do I need to bring anything?'],
    ['A', 'All the ingredients are provided. Most people bring their own apron, and you should also bring a container, because you will want to take home whatever you cook.'],
    ['B', 'Good idea. Is there anywhere to park?'],
    ['A', 'The car park at the front is quite small, so we ask students to use the car park behind the library. It is free after six o clock.'],
    ['B', 'Behind the library. Got it.'],
    ['A', 'Can I ask how you heard about the course? We are trying to find out which advertising works.'],
    ['B', 'I looked at your website a few months ago, but it was the newsletter that came through my door last week that reminded me.'],
    ['A', 'So the newsletter. Thank you. And finally, do you have any allergies or dietary requirements?'],
    ['B', 'I am fine with dairy and gluten, but I cannot eat nuts.'],
    ['A', 'No nuts. I will let the tutor know. That is all done, Mr Hartley. You will receive a confirmation email this evening.']
  ],
  questions: [
    { id: 'q1', type: 'gap', group: 'Questions 1–10: Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.', prompt: 'Surname: ______' },
    { id: 'q2', type: 'gap', prompt: 'Postcode: ______' },
    { id: 'q3', type: 'gap', prompt: 'Day of the class: ______' },
    { id: 'q4', type: 'gap', prompt: 'Start time: ______ pm' },
    { id: 'q5', type: 'gap', prompt: 'Length of course: ______ weeks' },
    { id: 'q6', type: 'gap', prompt: 'Total fee (with resident discount): £ ______' },
    { id: 'q7', type: 'gap', prompt: 'Bring: an apron and a ______' },
    { id: 'q8', type: 'gap', prompt: 'Parking: use the car park behind the ______' },
    { id: 'q9', type: 'gap', prompt: 'Heard about the course from: the ______' },
    { id: 'q10', type: 'gap', prompt: 'Dietary requirement: no ______' }
  ],
  answerKey: { q1: 'Hartley', q2: 'BS6 4QT', q3: 'Thursday|Thursdays', q4: '7.30|7:30|half past seven|seven thirty', q5: '8|eight', q6: '96|£96|ninety six|ninety-six', q7: 'container', q8: 'library', q9: 'newsletter', q10: 'nuts|nut' },
  explanations: {
    q1: 'Soyadı harf harf okunur: H-A-R-T-L-E-Y. Part 1’de isimler genelde böyle verilir; yazım hatası puan kaybettirir.',
    q2: '“B S 6, 4 Q T” → BS6 4QT. Harf ve rakamları sırasıyla yaz.',
    q3: 'Tuesday grubu dolu (çeldirici); yeni grup “on Thursdays”.',
    q4: 'Önce “seven o’clock” denir, ama hemen düzeltilir: “this term they start at half past seven”. Düzeltilen bilgiye dikkat.',
    q5: 'Geçen dönem 10 hafta (çeldirici); “It lasts eight weeks in total.”',
    q6: '120 £ tam fiyat; %20 indirimle “you would pay ninety six pounds altogether”.',
    q7: '“you should also bring a container” — yemeği eve götürmek için.',
    q8: '“use the car park behind the library”.',
    q9: 'Web sitesi çeldirici; asıl hatırlatan “it was the newsletter”.',
    q10: '“I cannot eat nuts.” Süt ürünleri ve gluten sorun değil.'
  }
};

const T1P2 = {
  id: 'l1-p2', n: 2, title: 'Hollins Wood Nature Reserve',
  context: 'You will hear a volunteer guide talking to visitors at the reopening of a nature reserve.',
  speakers: { A: { name: 'Guide', voice: 'f' } },
  script: [
    ['A', 'Good morning, everyone, and welcome to Hollins Wood Nature Reserve. My name is Ruth, and I am one of the volunteer guides. As you may know, the reserve has been closed for almost two years while we carried out major improvements, so it is wonderful to see so many people here today.'],
    ['A', 'Let me start with a little background. The reserve was originally a private estate, and the woodland was used for timber. It was given to the town in nineteen seventy two, and since then it has been managed by a charity. The main reason for the recent closure was flooding. The old paths beside the lake were under water for months every winter, so we have raised them and added proper drainage.'],
    ['A', 'Most of the funding for the work came from a national lottery grant, although local businesses and many of you here today also made donations, for which we are very grateful.'],
    ['A', 'Now, the visitor centre. You will notice it looks rather different. The building itself is the same, but we have replaced the old shop with a much larger café, and the shop has moved to a small kiosk by the main gate. Inside the centre you can also pick up free maps. We used to charge for them, but we decided that everyone should be able to find their way around.'],
    ['A', 'A quick word about dogs. Dogs are very welcome on most of the reserve, but they must be kept on a lead at all times between March and July, because that is when the birds are nesting on the ground.'],
    ['A', 'Right, let me tell you about the five trails, which are all marked with coloured posts. The Lakeside Path, with the blue posts, is the one we rebuilt. It is completely flat and has a hard surface now, so it is ideal for wheelchairs and pushchairs.'],
    ['A', 'The Oak Trail is our oldest route and goes through the ancient part of the wood. It is lovely, but please be aware that a section of it crosses a stream, and that part is closed from November to February because the bridge can become dangerous in icy weather.'],
    ['A', 'If you are interested in birds, I would recommend the Heron Walk. It leads to two new hides where you can watch the lake without disturbing the wildlife, and we have recorded over sixty species there.'],
    ['A', 'The Ridge Route is for more experienced walkers. It climbs to the highest point of the reserve and gives you a fantastic view, but there are some steep sections, so you will need good boots.'],
    ['A', 'And finally, the Meadow Loop. This is a brand new trail which we opened this spring. It goes through the wildflower meadows on the eastern side of the reserve, which were farmland until quite recently. It is short, so it is a nice one for families with young children.'],
    ['A', 'Right, if anyone has any questions, I will be by the café for the next hour.']
  ],
  questions: [
    { id: 'q11', type: 'mcq', group: 'Questions 11–15: Choose the correct letter, A, B or C.', prompt: 'The reserve was closed mainly because', options: ['the woodland was being cut down for timber.', 'the paths by the lake regularly flooded.', 'the charity had run out of money.'] },
    { id: 'q12', type: 'mcq', prompt: 'Most of the money for the improvements came from', options: ['a lottery grant.', 'local businesses.', 'visitors’ donations.'] },
    { id: 'q13', type: 'mcq', prompt: 'What has changed at the visitor centre?', options: ['It has moved to a new building.', 'The café is now bigger.', 'The shop has closed permanently.'] },
    { id: 'q14', type: 'mcq', prompt: 'Maps of the reserve', options: ['are now available free of charge.', 'can only be bought at the kiosk.', 'are being redesigned.'] },
    { id: 'q15', type: 'mcq', prompt: 'Between March and July, dog owners must', options: ['keep their dogs out of the reserve.', 'stay on the Lakeside Path.', 'keep their dogs on a lead.'] },
    { id: 'q16', type: 'match', group: 'Questions 16–20: What does the guide say about each trail? Choose FIVE answers from the box and write the correct letter, A–F, next to Questions 16–20.', box: ['A  suitable for wheelchairs', 'B  partly closed in winter', 'C  best for watching birds', 'D  has steep parts', 'E  requires a guide', 'F  opened recently'], prompt: 'Lakeside Path', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q17', type: 'match', prompt: 'Oak Trail', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q18', type: 'match', prompt: 'Heron Walk', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q19', type: 'match', prompt: 'Ridge Route', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q20', type: 'match', prompt: 'Meadow Loop', options: ['A', 'B', 'C', 'D', 'E', 'F'] }
  ],
  answerKey: { q11: 'B', q12: 'A', q13: 'B', q14: 'A', q15: 'C', q16: 'A', q17: 'B', q18: 'C', q19: 'D', q20: 'F' },
  explanations: {
    q11: '“The main reason for the recent closure was flooding.” Kereste (timber) geçmişte kalan bilgi.',
    q12: '“Most of the funding … came from a national lottery grant”; işletmeler ve bağışlar ek katkı.',
    q13: '“we have replaced the old shop with a much larger café”. Bina aynı; dükkan kapanmadı, kioska taşındı.',
    q14: '“We used to charge for them, but …” → artık ücretsiz.',
    q15: '“they must be kept on a lead … between March and July”.',
    q16: 'Lakeside Path: “ideal for wheelchairs and pushchairs”.',
    q17: 'Oak Trail: dere geçen kısım “closed from November to February”.',
    q18: 'Heron Walk: “If you are interested in birds, I would recommend the Heron Walk.”',
    q19: 'Ridge Route: “there are some steep sections”.',
    q20: 'Meadow Loop: “a brand new trail which we opened this spring”. E (rehber gerekir) hiçbir patika için söylenmedi.'
  }
};

const T1P3 = {
  id: 'l1-p3', n: 3, title: 'Research project: library use',
  context: 'You will hear two students, Maya and Tom, discussing their research project with their tutor, Dr Patel.',
  speakers: { A: { name: 'Dr Patel', voice: 'm' }, B: { name: 'Maya', voice: 'f' }, C: { name: 'Tom', voice: 'm' } },
  script: [
    ['A', 'So, Maya, Tom, how is the project on student library use coming along?'],
    ['B', 'Quite well, I think. We have finished collecting the data, and we are starting to write it up.'],
    ['A', 'Good. Remind me why you chose this topic.'],
    ['C', 'Well, at first we wanted to look at online study habits in general, but that was far too broad. Then Maya noticed that the library was almost empty in the mornings and packed in the evenings, and we wondered why.'],
    ['B', 'Yes, it was really that observation that got us started.'],
    ['A', 'And how did you collect your data?'],
    ['B', 'We did an online questionnaire, which about two hundred students completed, and then we interviewed twelve of them in more detail.'],
    ['A', 'Two hundred is a decent number. Were there any problems?'],
    ['C', 'The main one was that almost all the people who answered the questionnaire were first year students. We sent it to every year group, but the older students just did not reply.'],
    ['A', 'That is worth mentioning as a limitation. So what did you find?'],
    ['B', 'The most surprising thing was the reason students gave for coming in the evening. We expected them to say it was because of lectures in the day, but actually the most common answer was that the library felt more sociable in the evening.'],
    ['C', 'People like being around friends, even if they are not talking to them.'],
    ['A', 'Interesting. And what about the facilities?'],
    ['C', 'The biggest complaint by far was the lack of power sockets. Noise came up quite a lot, and so did the temperature, but sockets were mentioned by more than half of the people.'],
    ['A', 'Right. Now, let us think about the structure of the report. You have sent me a draft outline. Let us go through the sections. First, the questionnaire results.'],
    ['B', 'That is the core of the report, so we want to keep all of it. But we think we need more data from the older students. We could send the questionnaire out again.'],
    ['A', 'Yes, try that. Even twenty more responses would help. What about the interviews?'],
    ['C', 'At the moment that section is about four thousand words, which is far too long.'],
    ['A', 'I agree. Pick the best quotations and cut it down to about a third of that.'],
    ['B', 'Then there is the literature review. We were going to put it at the end, but it makes more sense at the beginning, as part of the introduction.'],
    ['A', 'Definitely. Readers need that context first. And the photographs of the library?'],
    ['C', 'We took lots of photos of the different study areas. They are useful, but they break up the text too much.'],
    ['A', 'Then put them in an appendix and refer to them in the text.'],
    ['B', 'And finally the recommendations. We had a whole section, but honestly, some of them were not really supported by our data.'],
    ['C', 'I think we should just remove that section. Our project is about understanding behaviour, not telling the library what to do.'],
    ['A', 'That is a reasonable decision. You can mention one or two ideas in the conclusion instead.']
  ],
  questions: [
    { id: 'q21', type: 'mcq', group: 'Questions 21–25: Choose the correct letter, A, B or C.', prompt: 'Why did the students choose their topic?', options: ['Their tutor suggested it.', 'They noticed a pattern in library use.', 'They had already studied online learning.'] },
    { id: 'q22', type: 'mcq', prompt: 'How many students were interviewed?', options: ['twelve', 'twenty', 'two hundred'] },
    { id: 'q23', type: 'mcq', prompt: 'What problem did the students have with the questionnaire?', options: ['Too few students completed it.', 'Some questions were unclear.', 'Most responses came from one year group.'] },
    { id: 'q24', type: 'mcq', prompt: 'According to the findings, students go to the library in the evening mainly because', options: ['they have lectures during the day.', 'it feels more sociable.', 'it is quieter then.'] },
    { id: 'q25', type: 'mcq', prompt: 'The most frequent complaint about facilities was', options: ['noise.', 'the temperature.', 'the shortage of power sockets.'] },
    { id: 'q26', type: 'match', group: 'Questions 26–30: What do the students decide to do with each section of the report? Choose FIVE answers from the box and write the correct letter, A–F.', box: ['A  move it to the introduction', 'B  remove it', 'C  shorten it', 'D  collect more data for it', 'E  put it in an appendix', 'F  ask another tutor about it'], prompt: 'questionnaire results', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q27', type: 'match', prompt: 'interviews', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q28', type: 'match', prompt: 'literature review', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q29', type: 'match', prompt: 'photographs', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { id: 'q30', type: 'match', prompt: 'recommendations', options: ['A', 'B', 'C', 'D', 'E', 'F'] }
  ],
  answerKey: { q21: 'B', q22: 'A', q23: 'C', q24: 'B', q25: 'C', q26: 'D', q27: 'C', q28: 'A', q29: 'E', q30: 'B' },
  explanations: {
    q21: 'Maya kütüphanenin sabah boş, akşam dolu olduğunu fark etti: “it was really that observation that got us started.”',
    q22: '“we interviewed twelve of them”; 200 anketi dolduranların sayısı, 20 ise öğretmenin önerdiği ek yanıt sayısı.',
    q23: '“almost all the people who answered … were first year students.”',
    q24: '“the most common answer was that the library felt more sociable in the evening.” Dersler beklenen ama yanlış cevap.',
    q25: '“The biggest complaint by far was the lack of power sockets.”',
    q26: 'Anket sonuçları tutulacak ama “we need more data from the older students” → daha fazla veri.',
    q27: 'Mülakatlar 4000 kelime, çok uzun: “cut it down to about a third” → kısalt.',
    q28: '“it makes more sense at the beginning, as part of the introduction.”',
    q29: '“put them in an appendix”.',
    q30: '“I think we should just remove that section.” F (başka bir öğretmene sor) hiç geçmiyor.'
  }
};

const T1P4 = {
  id: 'l1-p4', n: 4, title: 'Lecture: the early history of the bicycle',
  context: 'You will hear part of a lecture about the history of the bicycle.',
  speakers: { A: { name: 'Lecturer', voice: 'm' } },
  script: [
    ['A', 'Today I want to look at the early history of the bicycle, a machine that changed transport, cities and even social life far more than people often realise.'],
    ['A', 'The first machine that we can call a bicycle appeared in Germany in eighteen seventeen. It was invented by Karl von Drais, and it had no pedals at all. The rider sat on it and pushed the ground with their feet. Interestingly, one theory is that Drais was looking for an alternative to the horse, because a terrible harvest had made animal feed extremely expensive.'],
    ['A', 'This running machine was made almost entirely of wood, which made it heavy, and it was quite uncomfortable to ride. It became a fashion among wealthy young men for a short time, but it soon disappeared.'],
    ['A', 'The next major step came in France in the eighteen sixties, when pedals were attached directly to the front wheel. These machines were nicknamed boneshakers, and the name tells you everything. They had iron tyres, and on the cobbled streets of the time, the ride was extremely rough.'],
    ['A', 'Now, with pedals on the front wheel, there was a problem. Each turn of the pedals produced only one turn of the wheel. So the only way to go faster was to make the front wheel bigger. And that led to the famous high wheeler, often called the penny farthing. Some front wheels were as large as one and a half metres across.'],
    ['A', 'The high wheeler was fast, but it was also very dangerous. If the front wheel hit a stone, the rider could be thrown over the handlebars, and serious injuries to the head were common. As a result, cycling was mainly a sport for daring young athletes rather than a form of everyday transport.'],
    ['A', 'Everything changed in the eighteen eighties with the arrival of the safety bicycle. It had two wheels of the same size, and the pedals drove the back wheel by means of a chain. Because of the chain and the gears, the wheels no longer needed to be huge to go fast.'],
    ['A', 'The second key invention was the air filled, or pneumatic, tyre, developed by John Dunlop in eighteen eighty eight. Dunlop was actually a vet, and he designed the tyre to make his young son’s tricycle more comfortable. Combined with the safety bicycle, it made cycling smooth and practical for ordinary people.'],
    ['A', 'The social effects were enormous. For working people, the bicycle offered cheap personal transport for the first time, which meant they could live further from the factories where they worked. And for women in particular, the bicycle brought a new sense of independence. It even influenced fashion, as long heavy skirts were impossible to cycle in, and lighter clothing became more acceptable.'],
    ['A', 'Finally, the bicycle had an unexpected effect on the development of the car. Many early car makers started out as bicycle manufacturers, and the demand from cyclists for smooth surfaces was one of the main reasons that governments began to improve the roads.']
  ],
  questions: [
    { id: 'q31', type: 'gap', group: 'Questions 31–40: Complete the notes below. Write ONE WORD ONLY for each answer.', prompt: 'The running machine (1817): invented in ______ by Karl von Drais; had no pedals.' },
    { id: 'q32', type: 'gap', prompt: 'Possibly invented because a poor harvest made food for ______ very expensive.' },
    { id: 'q33', type: 'gap', prompt: 'Made mainly of ______, so it was heavy.' },
    { id: 'q34', type: 'gap', prompt: 'The boneshaker (1860s): ______ tyres gave a rough ride on cobbled streets.' },
    { id: 'q35', type: 'gap', prompt: 'High wheeler: a larger front wheel gave more ______.' },
    { id: 'q36', type: 'gap', prompt: 'Riders often suffered injuries to the ______.' },
    { id: 'q37', type: 'gap', prompt: 'Safety bicycle (1880s): a ______ connected the pedals to the back wheel.' },
    { id: 'q38', type: 'gap', prompt: 'Dunlop’s pneumatic tyre was first made for his son’s ______.' },
    { id: 'q39', type: 'gap', prompt: 'Social effects: workers could live further from ______.' },
    { id: 'q40', type: 'gap', prompt: 'Cyclists’ demands led governments to improve the ______.' }
  ],
  answerKey: { q31: 'Germany', q32: 'horses|horse|animals', q33: 'wood', q34: 'iron', q35: 'speed', q36: 'head', q37: 'chain', q38: 'tricycle', q39: 'factories|factory|work', q40: 'roads|road' },
  explanations: {
    q31: '“appeared in Germany in eighteen seventeen”.',
    q32: '“an alternative to the horse, because a terrible harvest had made animal feed extremely expensive” → atların yemi.',
    q33: '“made almost entirely of wood, which made it heavy”.',
    q34: '“They had iron tyres … the ride was extremely rough.”',
    q35: 'Hız için ön teker büyütüldü: “the only way to go faster was to make the front wheel bigger” → speed. (Not cümlesi farklı kelimeyle yazılmış: paraphrase.)',
    q36: '“serious injuries to the head were common”.',
    q37: '“the pedals drove the back wheel by means of a chain”.',
    q38: '“to make his young son’s tricycle more comfortable”.',
    q39: '“they could live further from the factories where they worked”.',
    q40: '“one of the main reasons that governments began to improve the roads”.'
  }
};

const T2P1 = {
  id: 'l2-p1', n: 1, title: 'Joining a running club',
  context: 'You will hear a woman phoning a running club to ask about membership.',
  speakers: { A: { name: 'Club secretary', voice: 'm' }, B: { name: 'Sophie', voice: 'f' } },
  script: [
    ['A', 'Hello, Hillview Running Club, Mark speaking.'],
    ['B', 'Oh, hello. I am thinking of joining the club, and I wanted to ask a few questions first.'],
    ['A', 'Of course. Have you done much running before?'],
    ['B', 'A bit. I run on my own two or three times a week, usually about five kilometres, but I would like to train with other people.'],
    ['A', 'Then you would probably fit into our intermediate group. We have three groups: beginners, intermediate and advanced.'],
    ['B', 'And when does the intermediate group meet?'],
    ['A', 'Every Wednesday evening, and there is also a longer run on Sunday mornings for anyone who wants it. On Wednesdays we meet at six forty five outside the leisure centre.'],
    ['B', 'Outside the leisure centre. Is that the one on Station Road?'],
    ['A', 'No, that one closed. It is the new one, on Park Lane, opposite the hospital.'],
    ['B', 'Park Lane, right. And how much does membership cost?'],
    ['A', 'An adult membership is forty five pounds a year. Students pay thirty.'],
    ['B', 'I finished university last year, so I suppose I am an adult now.'],
    ['A', 'I am afraid so. Forty five pounds, then. That includes insurance and a club T-shirt.'],
    ['B', 'Lovely. What about equipment? I have got some old trainers.'],
    ['A', 'Proper running shoes are important, so if yours are old it might be worth replacing them. And in winter we ask everyone to wear something reflective, like a vest or a jacket, because some of our routes are on country roads in the dark.'],
    ['B', 'That makes sense. Do you ever take part in races?'],
    ['A', 'Yes, quite a few. The big one for us is the Coastal Ten K in September, and lots of members enter that. We also organise a relay race in May against two other clubs.'],
    ['B', 'Sounds fun. How do I actually join?'],
    ['A', 'You can come along to two sessions for free first, to see if you like it. Then just fill in the form on our website and pay online.'],
    ['B', 'And who should I ask for when I turn up?'],
    ['A', 'The intermediate coach is called Jenny Okafor. That is O, K, A, F, O, R.'],
    ['B', 'Great. And one last thing. Is there anything social, apart from running?'],
    ['A', 'Oh yes. After the Wednesday run, most people go to a café on the high street, and once a month we have a quiz night.'],
    ['B', 'Perfect. Thanks very much, Mark. I will see you on Wednesday.']
  ],
  questions: [
    { id: 'q1', type: 'gap', group: 'Questions 1–10: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.', prompt: 'Recommended group: ______' },
    { id: 'q2', type: 'gap', prompt: 'Weekly session: every ______ evening' },
    { id: 'q3', type: 'gap', prompt: 'Meeting time: ______ pm' },
    { id: 'q4', type: 'gap', prompt: 'Meeting place: the new leisure centre on ______ Lane' },
    { id: 'q5', type: 'gap', prompt: 'Annual fee for adults: £ ______' },
    { id: 'q6', type: 'gap', prompt: 'In winter, members must wear something ______' },
    { id: 'q7', type: 'gap', prompt: 'Relay race against two other clubs in ______' },
    { id: 'q8', type: 'gap', prompt: 'Before joining, people can attend ______ free sessions.' },
    { id: 'q9', type: 'gap', prompt: 'Name of coach: Jenny ______' },
    { id: 'q10', type: 'gap', prompt: 'Social events: café after running and a monthly ______ night' }
  ],
  answerKey: { q1: 'intermediate', q2: 'Wednesday|Wednesdays', q3: '6.45|6:45|quarter to seven|six forty five', q4: 'Park', q5: '45|£45|forty five|forty-five', q6: 'reflective', q7: 'May', q8: '2|two', q9: 'Okafor', q10: 'quiz' },
  explanations: {
    q1: '“you would probably fit into our intermediate group”.',
    q2: '“Every Wednesday evening”; Pazar sabahı isteğe bağlı uzun koşu.',
    q3: '“we meet at six forty five”.',
    q4: 'Station Road’daki kapandı (çeldirici): “the new one, on Park Lane”.',
    q5: 'Öğrenciler 30 £ öder (çeldirici); yetişkin “Forty five pounds”.',
    q6: '“we ask everyone to wear something reflective”.',
    q7: 'Eylül’deki yarış Coastal Ten K; bayrak yarışı “a relay race in May”.',
    q8: '“You can come along to two sessions for free first”.',
    q9: 'Harf harf: O-K-A-F-O-R.',
    q10: '“once a month we have a quiz night”.'
  }
};

const T2P2 = {
  id: 'l2-p2', n: 2, title: 'Harbour Food Festival',
  context: 'You will hear a radio presenter giving information about a local food festival.',
  speakers: { A: { name: 'Presenter', voice: 'f' } },
  script: [
    ['A', 'And now, as promised, some information about this year’s Harbour Food Festival, which takes place from Friday to Sunday next weekend.'],
    ['A', 'This is the festival’s tenth year, and the organisers tell me it has grown so much that, for the first time, it will spread beyond the harbour itself and into the old market square. That means there will be over one hundred and twenty stalls, compared with eighty last year.'],
    ['A', 'Entry to the festival is free, as always, but some of the cookery demonstrations need to be booked in advance, and those cost five pounds each. The money goes to a local children’s hospital.'],
    ['A', 'Getting there. The organisers are strongly encouraging people not to drive, because parking in the harbour area will be extremely limited. Instead, there will be a free shuttle bus running every fifteen minutes from the train station.'],
    ['A', 'Now, the organisers have tried hard to reduce waste this year. All the food stalls have agreed not to use plastic plates or cutlery, and visitors are asked to bring their own water bottles, which can be refilled at stations around the site.'],
    ['A', 'So, what is on, and when? Friday evening is the opening night, and the highlight is a street food market with music from local bands. If you have children, Saturday is the day for you, because there is a special kids’ kitchen tent, where children can make their own pizzas.'],
    ['A', 'The famous seafood tasting tour, where a local chef takes small groups along the harbour, runs on Saturday only, and it is always very popular. On Sunday you can watch the baking competition, which is open to amateur bakers from the region. The final is at three in the afternoon.'],
    ['A', 'The cookery demonstrations by well known chefs run on both Saturday and Sunday, but the most popular one, by television chef Amira Shah, is on Sunday morning, and I am told that tickets are nearly gone. And the farmers’ market, selling local cheese, vegetables and meat, runs only on Friday, in the market square.'],
    ['A', 'Finally, the festival ends on Sunday evening with a fireworks display over the water at nine o’clock. The best place to watch, I am told, is from the end of the north pier.']
  ],
  questions: [
    { id: 'q11', type: 'mcq', group: 'Questions 11–14: Choose the correct letter, A, B or C.', prompt: 'What is new about the festival this year?', options: ['It lasts for three days.', 'It also uses the market square.', 'It is free to enter.'] },
    { id: 'q12', type: 'mcq', prompt: 'Money from the cookery demonstrations will go to', options: ['the festival organisers.', 'the chefs.', 'a hospital.'] },
    { id: 'q13', type: 'mcq', prompt: 'Visitors are advised to travel to the festival by', options: ['car.', 'shuttle bus from the station.', 'bicycle.'] },
    { id: 'q14', type: 'mcq', prompt: 'To reduce waste, visitors are asked to', options: ['bring their own water bottles.', 'take their rubbish home.', 'bring their own plates.'] },
    { id: 'q15', type: 'match', group: 'Questions 15–20: On which day can visitors do each of the following? Write the correct letter, A, B or C. You may use any letter more than once.', box: ['A  Friday', 'B  Saturday', 'C  Sunday'], prompt: 'visit the street food market with live music', options: ['A', 'B', 'C'] },
    { id: 'q16', type: 'match', prompt: 'take children to make pizzas', options: ['A', 'B', 'C'] },
    { id: 'q17', type: 'match', prompt: 'go on the seafood tasting tour', options: ['A', 'B', 'C'] },
    { id: 'q18', type: 'match', prompt: 'watch the final of the baking competition', options: ['A', 'B', 'C'] },
    { id: 'q19', type: 'match', prompt: 'see Amira Shah’s demonstration', options: ['A', 'B', 'C'] },
    { id: 'q20', type: 'match', prompt: 'buy food at the farmers’ market', options: ['A', 'B', 'C'] }
  ],
  answerKey: { q11: 'B', q12: 'C', q13: 'B', q14: 'A', q15: 'A', q16: 'B', q17: 'B', q18: 'C', q19: 'C', q20: 'A' },
  explanations: {
    q11: '“for the first time, it will spread beyond the harbour itself and into the old market square”. Üç gün sürmesi ve ücretsiz olması yeni değil (“as always”).',
    q12: '“The money goes to a local children’s hospital.”',
    q13: '“there will be a free shuttle bus … from the train station”.',
    q14: '“visitors are asked to bring their own water bottles”.',
    q15: '“Friday evening … a street food market with music from local bands”.',
    q16: '“Saturday … children can make their own pizzas”.',
    q17: '“runs on Saturday only”.',
    q18: '“On Sunday you can watch the baking competition … The final is at three”.',
    q19: 'Gösteriler iki gün var, ama Amira Shah’ınki “on Sunday morning”.',
    q20: '“the farmers’ market … runs only on Friday”.'
  }
};

const T2P3 = {
  id: 'l2-p3', n: 3, title: 'Presentation on urban beekeeping',
  context: 'You will hear two environmental science students, Leah and Sam, planning a presentation on urban beekeeping.',
  speakers: { A: { name: 'Leah', voice: 'f' }, B: { name: 'Sam', voice: 'm' } },
  script: [
    ['A', 'OK, Sam, we need to plan this presentation on urban beekeeping. We have got fifteen minutes, so we cannot cover everything.'],
    ['B', 'Right. I think we should start with why it has become so popular. In London alone, the number of hives has more than doubled in the last ten years.'],
    ['A', 'Yes, but I was reading that this might actually be a problem. If there are too many honeybee hives in one area, there are not enough flowers to go round.'],
    ['B', 'So the honeybees compete with wild bees for food.'],
    ['A', 'Exactly. And wild bees are actually much more important for pollinating many plants. That was the point that surprised me most.'],
    ['B', 'Me too. I had always assumed that keeping bees was simply good for the environment. OK, so that should be the main argument of our presentation, that more hives is not automatically better.'],
    ['A', 'Agreed. Now, what about the case study? I thought we could use the rooftop hives at the city hospital.'],
    ['B', 'I looked into that, but there is not much published information. What about the community garden project in the east of the city? They have been recording bee numbers for six years, and the data is all online.'],
    ['A', 'Good point. Long term data will be much more convincing. Let us use that one.'],
    ['B', 'And for the visuals, should we include a map?'],
    ['A', 'I think a graph showing how the number of hives has changed would be clearer. Maps take ages to explain.'],
    ['B', 'Fine, a graph. Now, sources. We have got quite a mixture. What did you think of the government report?'],
    ['A', 'It has really reliable figures on hive numbers, but it is six years old now, so it is out of date in places.'],
    ['B', 'What about the article by Professor Lindqvist?'],
    ['A', 'That was the most useful thing I read. It explains the competition between honeybees and wild bees really clearly, and we should definitely quote it.'],
    ['B', 'And the beekeepers’ association website?'],
    ['A', 'Hmm. It is interesting, but they obviously want to promote beekeeping, so it is a bit one sided. We should mention that if we use it.'],
    ['B', 'The television documentary was good too, I thought.'],
    ['A', 'It was entertaining, but it was really about bees in general, not cities. I do not think it is relevant enough.'],
    ['B', 'And then there is the survey from the university’s biology department.'],
    ['A', 'It is very recent, but the sample was tiny, only fourteen gardens. So we need to be careful about drawing conclusions from it.'],
    ['B', 'OK. That gives us plenty to work with.']
  ],
  questions: [
    { id: 'q21', type: 'mcq', group: 'Questions 21–25: Choose the correct letter, A, B or C.', prompt: 'What surprised both students most?', options: ['how quickly the number of urban hives has grown', 'the importance of wild bees for pollination', 'how much honey city bees produce'] },
    { id: 'q22', type: 'mcq', prompt: 'What will be the main argument of their presentation?', options: ['Cities should ban honeybee hives.', 'Urban beekeeping should be encouraged.', 'More hives are not always better for the environment.'] },
    { id: 'q23', type: 'mcq', prompt: 'Why do they choose the community garden project as their case study?', options: ['It has data collected over several years.', 'It is the largest project in the city.', 'They know the people who run it.'] },
    { id: 'q24', type: 'mcq', prompt: 'Why did Sam reject the hospital rooftop hives as a case study?', options: ['The hives have been removed.', 'There is little information available about them.', 'They are not in the city centre.'] },
    { id: 'q25', type: 'mcq', prompt: 'What visual will they include?', options: ['a map', 'a graph', 'photographs'] },
    { id: 'q26', type: 'match', group: 'Questions 26–30: What does Leah say about each source? Choose FIVE answers from the box and write the correct letter, A–G.', box: ['A  clearly explains a key issue', 'B  is biased', 'C  is not focused on the topic', 'D  is based on too small a sample', 'E  contains some outdated information', 'F  is too technical', 'G  was recommended by the tutor'], prompt: 'the government report', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
    { id: 'q27', type: 'match', prompt: 'Professor Lindqvist’s article', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
    { id: 'q28', type: 'match', prompt: 'the beekeepers’ association website', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
    { id: 'q29', type: 'match', prompt: 'the television documentary', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
    { id: 'q30', type: 'match', prompt: 'the biology department survey', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] }
  ],
  answerKey: { q21: 'B', q22: 'C', q23: 'A', q24: 'B', q25: 'B', q26: 'E', q27: 'A', q28: 'B', q29: 'C', q30: 'D' },
  explanations: {
    q21: 'Leah: “wild bees are … much more important for pollinating … That was the point that surprised me most.” Sam: “Me too.”',
    q22: '“that more hives is not automatically better”.',
    q23: '“They have been recording bee numbers for six years … Long term data will be much more convincing.”',
    q24: '“there is not much published information”.',
    q25: '“a graph showing how the number of hives has changed would be clearer”. Harita çeldirici.',
    q26: '“it is six years old now, so it is out of date in places” → E.',
    q27: '“It explains the competition … really clearly” → A.',
    q28: '“they obviously want to promote beekeeping, so it is a bit one sided” → B (taraflı).',
    q29: '“it was really about bees in general, not cities” → C.',
    q30: '“the sample was tiny, only fourteen gardens” → D. F ve G hiç geçmiyor.'
  }
};

const T2P4 = {
  id: 'l2-p4', n: 4, title: 'Lecture: sleep and memory',
  context: 'You will hear part of a psychology lecture about the role of sleep in memory.',
  speakers: { A: { name: 'Lecturer', voice: 'f' } },
  script: [
    ['A', 'In today’s lecture I want to look at the relationship between sleep and memory, and in particular at what happens in the brain while we sleep.'],
    ['A', 'For a long time, sleep was seen as a passive state, a period when the brain simply rested. We now know that this is completely wrong. During sleep, the brain is extremely active, and one of its main jobs is to process information from the day.'],
    ['A', 'Sleep is made up of several stages, which repeat in cycles of roughly ninety minutes throughout the night. Two stages are particularly important for memory. The first is deep sleep, sometimes called slow wave sleep. The second is REM sleep, which stands for rapid eye movement, and this is when most of our dreaming happens.'],
    ['A', 'During deep sleep, a part of the brain called the hippocampus, which stores new memories temporarily, appears to replay the events of the day. These memories are then transferred to the cortex, where they can be stored for the long term. You can think of the hippocampus as a kind of inbox, and sleep as the time when the inbox is emptied and everything is filed.'],
    ['A', 'Evidence for this comes from experiments with rats. Researchers recorded the activity of brain cells while rats learned to find their way through a maze. Then, while the rats slept, exactly the same pattern of activity was repeated, but much faster.'],
    ['A', 'REM sleep seems to play a different role. It appears to be important for creativity, helping us to make connections between ideas that seem unrelated. In one well known study, participants were given a puzzle with a hidden rule. Those who slept were almost three times more likely to discover the rule the next day than those who stayed awake.'],
    ['A', 'So what are the practical implications for students? First, the common habit of staying up all night before an exam is likely to be counterproductive. Information learned without sleep afterwards is far less likely to be retained.'],
    ['A', 'Second, even short naps can help. Studies have found that a nap of around twenty minutes can improve the ability to remember facts, although longer naps may leave people feeling tired and confused for a while after waking.'],
    ['A', 'Third, regular timing matters. Going to bed and getting up at the same time each day seems to improve the quality of sleep, and therefore memory, more than simply sleeping for longer at the weekend.'],
    ['A', 'Finally, a word about screens. The blue light from phones and laptops reduces the production of melatonin, the hormone that makes us feel sleepy, so using them late at night can delay sleep and reduce the amount of deep sleep we get.']
  ],
  questions: [
    { id: 'q31', type: 'gap', group: 'Questions 31–40: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.', prompt: 'Sleep was once thought to be a ______ state.' },
    { id: 'q32', type: 'gap', prompt: 'Sleep stages repeat in cycles of about ______ minutes.' },
    { id: 'q33', type: 'gap', prompt: 'Most ______ happens during REM sleep.' },
    { id: 'q34', type: 'gap', prompt: 'In deep sleep, memories move from the hippocampus to the ______ for long-term storage.' },
    { id: 'q35', type: 'gap', prompt: 'Rat experiments: brain activity from learning a ______ was repeated during sleep.' },
    { id: 'q36', type: 'gap', prompt: 'REM sleep may support ______.' },
    { id: 'q37', type: 'gap', prompt: 'Staying awake all night before an ______ is likely to be counterproductive.' },
    { id: 'q38', type: 'gap', prompt: 'A nap of about ______ minutes can help memory for facts.' },
    { id: 'q39', type: 'gap', prompt: 'Regular ______ of sleep improves its quality.' },
    { id: 'q40', type: 'gap', prompt: 'Blue light reduces the production of a hormone called ______.' }
  ],
  answerKey: { q31: 'passive', q32: '90|ninety', q33: 'dreaming|dreams', q34: 'cortex', q35: 'maze', q36: 'creativity', q37: 'exam|examination', q38: '20|twenty', q39: 'timing|times', q40: 'melatonin' },
  explanations: {
    q31: '“sleep was seen as a passive state”.',
    q32: '“cycles of roughly ninety minutes”.',
    q33: '“this is when most of our dreaming happens”.',
    q34: '“These memories are then transferred to the cortex”.',
    q35: '“while rats learned to find their way through a maze”.',
    q36: '“It appears to be important for creativity”.',
    q37: '“staying up all night before an exam is likely to be counterproductive”.',
    q38: '“a nap of around twenty minutes”.',
    q39: '“regular timing matters”.',
    q40: '“reduces the production of melatonin”.'
  }
};

export const LISTENING_TESTS = [
  { id: 'l1', title: 'Listening Test 1', parts: [T1P1, T1P2, T1P3, T1P4] },
  { id: 'l2', title: 'Listening Test 2', parts: [T2P1, T2P2, T2P3, T2P4] }
];

/* Bölümler, Reading'deki "set" biçiminde de kullanılabilsin (Hata Defteri, soru bileşeni):
   title, content (konuşma metni), questions, answerKey, explanations */
const scriptText = (p) => p.script.map(([s, t]) => `${p.speakers[s]?.name || s}: ${t}`).join('\n\n');
/* Eşleştirme kutusu grubun ilk sorusunda tanımlı; sonraki sorular da taşır (Hata Defteri'nde tek soru gösterilirken lazım),
   ama boxInherited olanlarda soru setinde tekrar çizilmez */
const withBoxes = (qs) => { let box = null; return qs.map(q => { if (q.group) box = q.box || null; if (q.box) return q; return box ? { ...q, box, boxInherited: true } : q; }); };
export const LISTENING_PARTS = LISTENING_TESTS.flatMap(t => t.parts.map(p => ({
  ...p, questions: withBoxes(p.questions), testId: t.id, testTitle: t.title, lv: 'Listening',
  fullTitle: `${t.title} · Part ${p.n}: ${p.title}`,
  content: scriptText(p)
})));
export const PART_BY_ID = Object.fromEntries(LISTENING_PARTS.map(p => [p.id, p]));
export const TEST_BY_ID = Object.fromEntries(LISTENING_TESTS.map(t => [t.id, t]));
export const startNoOf = (part) => (part.n - 1) * 10 + 1;
