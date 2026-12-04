/* =========================================================
   CEFR B2 — Orta-üstü seviye dilbilgisi
   (Konu biçimi için a1.js başlığına bakın.)
   ========================================================= */
export const B2 = {
  id: 'B2',
  name: 'B2 · Orta-üstü',
  desc: 'Geçmişe dair koşullar, ileri edilgen yapılar, çıkarım, dilek kipleri ve akademik bağlaçlar.',
  topics: [
    {
      id: 'b2-third-conditional', t: 'Third conditional', s: 'Geçmişte gerçekleşmemiş durumlar ve sonuçları.',
      u: [
        'Third conditional (If + past perfect, would have + V3) geçmişte olmamış bir durumu ve onun hayali sonucunu anlatır: “If I had studied, I would have passed.” (Çalışmadım, geçemedim.)',
        'Pişmanlık, eleştiri ve geçmişe dair spekülasyon için kullanılır.',
        'Ana cümlede would have yerine could have (yapabilirdim) veya might have (belki yapardım) gelebilir. Kısaltmalara dikkat: If I’d known (had), I’d have come (would).'
      ],
      tb: [
        { c: 'Yapı', h: ['If cümlesi', 'Ana cümle', 'Gerçek'], r: [
          ['If she had left earlier,', 'she would have caught the train.', 'Erken çıkmadı, treni kaçırdı.'],
          ['If we hadn’t taken a taxi,', 'we might have missed the flight.', 'Taksi aldık, uçağa yetiştik.'],
          ['If you had asked me,', 'I could have helped you.', 'Sormadın, yardım edemedim.']
        ] }
      ],
      ex: ['If I had known you were in hospital, I would have visited you.', 'We wouldn’t have got lost if we had taken a map.', 'If he hadn’t been so rude, she might have forgiven him.', 'What would you have done if you had missed the exam?', 'If it hadn’t rained, the match would have taken place.', 'She could have won if she had trained harder.'],
      m: [
        ['If I would have known, I would have helped.', 'If I had known, I would have helped.', 'If cümlesinde would have kullanılmaz.'],
        ['If I had studied, I would pass. (geçmiş sınav)', 'If I had studied, I would have passed.', 'Geçmiş sonuç → would have + V3.'],
        ['If she had came…', 'If she had come…', 'Had + V3 (come).']
      ],
      qs: [
        ['If I ___ the alarm, I wouldn’t have been late.', ['heard', 'had heard', 'would hear'], 1, 'If + past perfect.'],
        ['She ___ the job if she had applied earlier.', ['would get', 'would have got', 'had got'], 1, 'Would have + V3.'],
        ['If they ___ so much noise, the neighbours wouldn’t have complained.', ['hadn’t made', 'didn’t make', 'wouldn’t make'], 0, 'Olumsuz past perfect.'],
        ['We ___ the match if our best player hadn’t been injured.', ['might have won', 'might win', 'had won'], 0, 'Might have + V3.'],
        ['If you had told me, I ___ (help) you.', 'would have helped|could have helped|’d have helped|\'d have helped', 'Would/could have + V3.'],
        ['“If I’d known” — what does ’d mean here?', ['would', 'had', 'did'], 1, 'If cümlesinde ’d = had.']
      ]
    },
    {
      id: 'b2-mixed-conditionals', t: 'Mixed conditionals', s: 'Geçmiş ile şimdiyi birbirine bağlayan koşul cümleleri.',
      u: [
        'Karma koşul cümleleri farklı zamanlara ait koşul ve sonucu birleştirir.',
        'Geçmiş koşul → şimdiki sonuç: If + past perfect, would + V1. “If I had taken the job, I would be rich now.”',
        'Şimdiki/kalıcı koşul → geçmiş sonuç: If + past simple, would have + V3. “If I were more organised, I wouldn’t have missed the deadline.”'
      ],
      tb: [
        { c: 'İki tür', h: ['Tür', 'Yapı', 'Örnek'], r: [
          ['Geçmiş → şimdi', 'If + had V3, would + V1', 'If she hadn’t moved abroad, she would live near us now.'],
          ['Şimdi → geçmiş', 'If + V2 (were), would have + V3', 'If he spoke Spanish, he would have understood the guide.']
        ] }
      ],
      ex: ['If I had studied medicine, I would be a doctor now.', 'If you weren’t so shy, you would have talked to her at the party.', 'If we had bought that house, we would be living by the sea now.', 'If I didn’t trust you, I wouldn’t have lent you the money.', 'She wouldn’t be so tired today if she had gone to bed earlier.', 'If he were taller, he would have been chosen for the team.'],
      m: [
        ['If I had saved money, I would have been rich now.', 'If I had saved money, I would be rich now.', '“Now” → şimdiki sonuç (would + V1).'],
        ['If I wasn’t afraid of flying, I would go to Japan last year.', 'If I weren’t afraid of flying, I would have gone to Japan last year.', 'Geçmiş sonuç → would have + V3.'],
        ['If I would have listened, I would know.', 'If I had listened, I would know.', 'If cümlesinde would kullanılmaz.']
      ],
      qs: [
        ['If I ___ that train, I would be at home now.', ['caught', 'had caught', 'would catch'], 1, 'Geçmiş koşul → had caught.'],
        ['If she were more careful, she ___ that mistake yesterday.', ['wouldn’t make', 'wouldn’t have made', 'hadn’t made'], 1, 'Geçmiş sonuç → wouldn’t have made.'],
        ['If they had invested in 2010, they ___ millionaires today.', ['would be', 'would have been', 'were'], 0, 'Şimdiki sonuç → would be.'],
        ['If I ___ French, I would have applied for the job in Paris.', ['spoke', 'had spoken', 'speak'], 0, 'Kalıcı şimdiki durum → spoke.'],
        ['If he hadn’t broken his leg, he ___ (play) in tonight’s match.', 'would be playing|would play', 'Şimdiki/gelecek sonuç.'],
        ['Which is a mixed conditional?', ['If I had seen it, I would have told you.', 'If I had eaten breakfast, I wouldn’t be hungry now.', 'If I eat, I’ll feel better.'], 1, 'Geçmiş koşul + şimdiki sonuç.']
      ]
    },
    {
      id: 'b2-passive-advanced', t: 'Passive: all tenses, modals and infinitives', s: 'Tüm zamanlarda edilgen yapı ve iki nesneli fiiller.',
      u: [
        'Edilgen yapının zamanı “be” fiili ile gösterilir; ana fiil her zaman V3’tür.',
        'Modal edilgen: modal + be + V3 (must be done). Geçmiş modal: modal + have been + V3 (should have been done). İnfinitif: to be + V3; -ing biçimi: being + V3.',
        'İki nesneli fiillerde (give, send, show, offer) kişi özne yapılması daha doğaldır: “I was given a prize.”'
      ],
      tb: [
        { c: 'Zamanlara göre edilgen', h: ['Zaman', 'Yapı', 'Örnek'], r: [
          ['Present continuous', 'am/is/are being + V3', 'The road is being repaired.'], ['Past continuous', 'was/were being + V3', 'I felt I was being watched.'],
          ['Present perfect', 'has/have been + V3', 'The results have been published.'], ['Past perfect', 'had been + V3', 'The house had been sold.'],
          ['Future', 'will be + V3', 'You will be contacted.'], ['Future perfect', 'will have been + V3', 'It will have been finished by May.'],
          ['Modal', 'can/must/should be + V3', 'Phones must be switched off.'], ['Modal perfect', 'should have been + V3', 'It should have been checked.'],
          ['-ing', 'being + V3', 'I hate being interrupted.'], ['infinitive', 'to be + V3', 'She expects to be promoted.']
        ] }
      ],
      ex: ['A new hospital is being built in our town.', 'All the tickets have been sold.', 'The problem will be solved soon.', 'This form must be completed in black ink.', 'He was given a second chance.', 'The meeting should have been cancelled.'],
      m: [
        ['The road is repairing now.', 'The road is being repaired now.', 'Edilgen sürekli: being + V3.'],
        ['The work must be finish today.', 'The work must be finished today.', 'Modal + be + V3.'],
        ['A prize was given me.', 'I was given a prize.', 'Kişi özne daha doğal.']
      ],
      qs: [
        ['The bridge ___ at the moment, so the road is closed.', ['is repaired', 'is being repaired', 'has repaired'], 1, 'Şu an → being + V3.'],
        ['The documents ___ already ___.', ['have / been signed', 'has / signed', 'have / signing'], 0, 'Present perfect passive.'],
        ['Children ___ be left alone in the car.', ['shouldn’t', 'shouldn’t to', 'don’t should'], 0, 'Modal passive: shouldn’t be left.'],
        ['I don’t like ___ what to do.', ['telling', 'being told', 'to tell'], 1, 'Edilgen -ing: being told.'],
        ['The results ___ (announce) next week. (will)', 'will be announced', 'Future passive.'],
        ['The letter ___ have been sent to the wrong address.', ['must', 'must be', 'must to'], 0, 'Modal perfect passive: must have been sent.']
      ]
    },
    {
      id: 'b2-causative', t: 'Causative: have / get something done', s: 'Bir işi başkasına yaptırma.',
      u: [
        '“Have / get + nesne + V3” bir işi başkasına yaptırdığımızı anlatır: “I had my hair cut.” (Saçımı kestirdim.) “Get” daha gündeliktir.',
        'Olumsuz bir olayın başımıza geldiğini anlatmak için de kullanılır: “She had her bag stolen.”',
        'Kişiye bir şey yaptırmak için: “have + kişi + V1” (I had the mechanic check the brakes) ve “get + kişi + to + V1” (I got my brother to help me).'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Örnek'], r: [['have + nesne + V3', 'We’re having the kitchen painted.'], ['get + nesne + V3', 'I need to get my car serviced.'], ['have + kişi + V1', 'The teacher had us rewrite the essay.'], ['get + kişi + to + V1', 'She got her friend to fix the laptop.'], ['have sth V3 (olumsuz olay)', 'He had his phone stolen on the bus.']] }
      ],
      ex: ['I’m going to have my eyes tested.', 'Where do you get your hair done?', 'They had a swimming pool built last year.', 'You should get that tooth checked.', 'I’ll have someone call you back.', 'We had our flight cancelled because of the strike.'],
      m: [
        ['I cut my hair at the hairdresser’s.', 'I had my hair cut at the hairdresser’s.', 'Başkasına yaptırma → causative.'],
        ['I had repaired my car.', 'I had my car repaired.', 'Kelime sırası: have + nesne + V3.'],
        ['I got him fix it.', 'I got him to fix it.', 'Get + kişi + to + V1.']
      ],
      qs: [
        ['I need to ___ my passport renewed.', ['make', 'get', 'do'], 1, 'Get + nesne + V3.'],
        ['We’re having our house ___ next week.', ['paint', 'painted', 'painting'], 1, 'Have + nesne + V3.'],
        ['She had her purse ___ on the train.', ['stole', 'stolen', 'steal'], 1, 'Olumsuz olay: had sth stolen.'],
        ['I got my sister ___ my homework.', ['check', 'to check', 'checked'], 1, 'Get + kişi + to + V1.'],
        ['Where did you have your photos ___ (print)?', 'printed', 'Have + nesne + V3.'],
        ['Which sentence means someone else did the job?', ['I repaired my bike.', 'I had my bike repaired.', 'I was repairing my bike.'], 1, 'Causative.']
      ]
    },
    {
      id: 'b2-nondefining-relatives', t: 'Non-defining relative clauses', s: 'Ek bilgi veren, virgülle ayrılan sıfat cümlecikleri.',
      u: [
        'Belirleyici olmayan sıfat cümlecikleri, zaten belli olan bir kişi ya da şey hakkında ek bilgi verir ve virgülle ayrılır: “My mother, who is a nurse, works nights.”',
        'Bu cümleciklerde “that” kullanılmaz ve zamir hiçbir zaman atılamaz.',
        '“Which” bütün bir cümleye atıfta bulunabilir: “He passed the exam, which surprised everyone.” Miktar ifadeleri: some of whom, most of which, none of which.'
      ],
      tb: [
        { c: 'Belirleyici vs belirleyici olmayan', h: ['Belirleyici', 'Belirleyici olmayan'], r: [['Virgül yok', 'Virgülle ayrılır'], ['that kullanılabilir', 'that kullanılamaz'], ['Nesne zamiri atılabilir', 'Zamir atılamaz'], ['The students who failed must retake it. (sadece kalanlar)', 'The students, who failed, must retake it. (hepsi kaldı)']] },
        { c: 'Miktar + ilgi zamiri', h: ['Yapı', 'Örnek'], r: [['some / many / all of whom', 'She has two brothers, both of whom live abroad.'], ['most / none of which', 'I read three reports, none of which was useful.'], [', which (cümleye atıf)', 'The train was late, which meant I missed the meeting.']] }
      ],
      ex: ['Istanbul, which is Turkey’s largest city, has over 15 million people.', 'My boss, whose office is next to mine, is very helpful.', 'We stayed at the Grand Hotel, where my parents had their honeymoon.', 'She didn’t call me back, which was disappointing.', 'The museum has 200 paintings, most of which were donated.', 'Mr Davies, who taught me maths, has retired.'],
      m: [
        ['Paris, that is the capital of France, is beautiful.', 'Paris, which is the capital of France, is beautiful.', 'Belirleyici olmayan cümlecikte that kullanılmaz.'],
        ['My brother who lives in Canada is a pilot. (tek kardeş)', 'My brother, who lives in Canada, is a pilot.', 'Tek kardeş varsa ek bilgi → virgüller.'],
        ['I have two cousins, both of them live abroad.', 'I have two cousins, both of whom live abroad.', 'Edattan sonra kişi için whom.']
      ],
      qs: [
        ['My car, ___ is ten years old, still runs perfectly.', ['that', 'which', 'what'], 1, 'Virgüllü cümlecik → which.'],
        ['He failed the test, ___ surprised everyone.', ['that', 'which', 'what'], 1, 'Cümleye atıf → which.'],
        ['She has three sisters, all of ___ are doctors.', ['who', 'whom', 'them'], 1, 'All of whom.'],
        ['Ankara, ___ I studied for four years, is the capital.', ['which', 'where', 'that'], 1, 'Yer → where.'],
        ['Mrs Lee, ___ son is in my class, is a lawyer.', 'whose', 'Sahiplik → whose.'],
        ['Which sentence is punctuated correctly?', ['The Nile which flows through Egypt is very long.', 'The Nile, which flows through Egypt, is very long.', 'The Nile, that flows through Egypt, is very long.'], 1, 'Ek bilgi → virgüller + which.']
      ]
    },
    {
      id: 'b2-reported-questions', t: 'Reported questions, requests & commands', s: 'Soruları, ricaları ve emirleri dolaylı aktarma.',
      u: [
        'Aktarılan sorularda kelime sırası düz cümle gibidir (özne + fiil) ve soru işareti kullanılmaz: “Where do you live?” → “She asked me where I lived.”',
        'Evet/hayır sorularında “if” veya “whether” kullanılır: “Are you ready?” → “He asked if I was ready.”',
        'Emir ve ricalar “tell / ask + kişi + (not) to + V1” ile aktarılır: “Close the door.” → “She told me to close the door.” “Please don’t smoke.” → “He asked us not to smoke.”'
      ],
      tb: [
        { c: 'Dönüşümler', h: ['Doğrudan', 'Dolaylı'], r: [['“Where are you going?”', 'She asked where I was going.'], ['“Do you like coffee?”', 'He asked if / whether I liked coffee.'], ['“What did you buy?”', 'She asked what I had bought.'], ['“Sit down.”', 'The teacher told us to sit down.'], ['“Please don’t be late.”', 'She asked me not to be late.'], ['“Can you help me?”', 'He asked me to help him. / He asked if I could help him.']] }
      ],
      ex: ['She asked me what time it was.', 'He wanted to know whether I had finished.', 'The officer asked us where we were from.', 'My mum told me to tidy my room.', 'They asked us not to take photos.', 'I wondered if she would come.'],
      m: [
        ['She asked me where did I live.', 'She asked me where I lived.', 'Aktarılan soruda düz kelime sırası.'],
        ['He asked me that I was tired.', 'He asked me if I was tired.', 'Evet/hayır sorusu → if / whether.'],
        ['She told me don’t worry.', 'She told me not to worry.', 'Olumsuz emir → not to + V1.']
      ],
      qs: [
        ['“Where is the station?” → He asked me where the station ___.', ['is it', 'was', 'did be'], 1, 'Düz sıra + zaman kayması.'],
        ['“Are you married?” → She asked ___ I was married.', ['that', 'if', 'what'], 1, 'Evet/hayır → if.'],
        ['“Don’t touch it!” → He told me ___ it.', ['don’t touch', 'not to touch', 'to not touching'], 1, 'Tell + not to + V1.'],
        ['“What are you doing?” → She asked what I ___.', ['was doing', 'am doing', 'were I doing'], 0, 'Present continuous → past continuous.'],
        ['“Please help me.” → She asked me ___ her.', 'to help', 'Ask + kişi + to + V1.'],
        ['“Have you seen my keys?” → He asked if I ___ his keys.', ['had seen', 'have seen', 'saw him'], 0, 'Present perfect → past perfect.']
      ]
    },
    {
      id: 'b2-past-deduction', t: 'Modals of deduction in the past (must have, can’t have, might have)', s: 'Geçmişe dair çıkarım ve olasılık.',
      u: [
        'Geçmiş hakkında çıkarım yaparken modal + have + V3 kullanılır.',
        '“Must have + V3” = eminim öyle oldu; “can’t / couldn’t have + V3” = eminim öyle olmadı; “may / might / could have + V3” = olmuş olabilir.',
        'Geçmişteki eleştiri ve pişmanlık için “should have / shouldn’t have + V3” kullanılır: “You should have told me.” (Bana söylemeliydin.)'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Anlam', 'Örnek'], r: [
          ['must have + V3', 'eminim oldu', 'The ground is wet. It must have rained.'], ['can’t / couldn’t have + V3', 'eminim olmadı', 'She can’t have seen me; she didn’t wave.'],
          ['might / may / could have + V3', 'olmuş olabilir', 'He might have missed the bus.'], ['should have + V3', 'yapmalıydı (yapmadı)', 'I should have studied harder.'],
          ['shouldn’t have + V3', 'yapmamalıydı (yaptı)', 'You shouldn’t have eaten so much.'], ['needn’t have + V3', 'gerek yoktu (ama yaptı)', 'You needn’t have brought a gift.']
        ] }
      ],
      ex: ['The lights are off. They must have gone to bed.', 'He can’t have finished already; he only started ten minutes ago.', 'I can’t find my keys. I might have left them at work.', 'She could have taken the wrong bus.', 'We should have booked a table.', 'You shouldn’t have said that to her.'],
      m: [
        ['He must went home.', 'He must have gone home.', 'Modal + have + V3.'],
        ['She mustn’t have seen it. (eminim görmedi)', 'She can’t have seen it.', 'Olumsuz kesin çıkarım → can’t have.'],
        ['I should studied more.', 'I should have studied more.', 'Should have + V3.']
      ],
      qs: [
        ['Her eyes are red. She ___ crying.', ['must have been', 'can’t have been', 'should have been'], 0, 'Güçlü çıkarım (geçmiş).'],
        ['He ___ stolen the money; he was with me all evening.', ['must have', 'can’t have', 'might have'], 1, 'İmkânsız → can’t have.'],
        ['I’m not sure where she is. She ___ gone shopping.', ['might have', 'must', 'can’t have'], 0, 'Belirsiz → might have.'],
        ['You failed because you didn’t study. You ___ studied.', ['must have', 'should have', 'could'], 1, 'Eleştiri → should have.'],
        ['The door is open. Someone ___ (forget) to lock it. (must)', 'must have forgotten', 'Must have + V3.'],
        ['We took umbrellas, but it didn’t rain. We ___ taken them.', ['needn’t have', 'mustn’t have', 'can’t have'], 0, 'Gerek yoktu ama yaptık → needn’t have.']
      ]
    },
    {
      id: 'b2-future-perfect-continuous', t: 'Future continuous & future perfect', s: 'Gelecekte süren ve gelecekte tamamlanmış olacak eylemler.',
      u: [
        'Future continuous (will be + -ing) gelecekte belirli bir anda devam ediyor olacak eylemi anlatır: “This time tomorrow I’ll be flying to Rome.” Kibar plan sorularında da kullanılır: “Will you be using the car tonight?”',
        'Future perfect (will have + V3) gelecekteki bir zamandan önce tamamlanmış olacak eylemi anlatır: “By 2030, I will have finished my PhD.”',
        'Future perfect continuous (will have been + -ing) gelecekteki bir ana kadar geçen süreyi vurgular: “By June, I’ll have been working here for ten years.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Zaman', 'Yapı', 'Örnek'], r: [['Future continuous', 'will be + -ing', 'At 9 p.m. I’ll be watching the match.'], ['Future perfect', 'will have + V3', 'By Friday, we’ll have finished the project.'], ['Future perfect continuous', 'will have been + -ing', 'By 6, she’ll have been driving for 8 hours.']] },
        { c: 'Zaman ifadeleri', h: ['Yapı', 'İfadeler'], r: [['Future continuous', 'this time next week, at 10 tomorrow, in a year’s time'], ['Future perfect', 'by + zaman, by the time, before, in two years’ time']] }
      ],
      ex: ['Don’t call at 8; we’ll be having dinner.', 'This time next month, I’ll be lying on a beach.', 'By the time you arrive, I’ll have cooked dinner.', 'She will have left by midnight.', 'Will you be going to the supermarket later?', 'In July, they’ll have been living here for five years.'],
      m: [
        ['By next year, I will finish my degree.', 'By next year, I will have finished my degree.', '“By” + tamamlanma → future perfect.'],
        ['At 10 tomorrow I will work.', 'At 10 tomorrow I will be working.', 'Belirli anda süren eylem → future continuous.'],
        ['By the time he will arrive, we will have left.', 'By the time he arrives, we will have left.', 'Zaman bağlacından sonra present simple.']
      ],
      qs: [
        ['This time next week I ___ on a beach in Bodrum.', ['will lie', 'will be lying', 'will have lain'], 1, 'Gelecekte belirli anda süren eylem.'],
        ['By 2030, scientists ___ a cure for this disease.', ['will find', 'will have found', 'will be finding'], 1, 'By + gelecek zaman → future perfect.'],
        ['Don’t phone at 7. I ___ my favourite show.', ['will watch', 'will be watching', 'will have watched'], 1, 'O anda sürecek eylem.'],
        ['By the time we get there, the film ___.', ['will start', 'will have started', 'starts'], 1, 'Biz varmadan önce başlamış olacak.'],
        ['By next June, I ___ (work) here for ten years. (continuous)', 'will have been working|’ll have been working|\'ll have been working', 'Süre vurgusu.'],
        ['___ you be using the printer this afternoon? (kibar soru)', ['Will', 'Are', 'Do'], 0, 'Future continuous kibar soru.']
      ]
    },
    {
      id: 'b2-wish', t: 'Wish / if only', s: 'Şimdiki, geçmiş ve gelecekle ilgili dilek ve pişmanlıklar.',
      u: [
        'Şimdiki durumdan memnuniyetsizlik: wish / if only + past simple (be → were): “I wish I had more time.” (Ama yok.)',
        'Geçmişle ilgili pişmanlık: wish / if only + past perfect: “I wish I hadn’t said that.”',
        'Başkasının davranışından şikâyet veya değişim isteği: wish + would + V1: “I wish you would stop talking.” (Kendimiz için would kullanılmaz.) Yetenek için could: “I wish I could swim.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Zaman', 'Yapı', 'Örnek', 'Gerçek'], r: [
          ['Şimdi', 'wish + past simple / were', 'I wish I lived by the sea.', 'Deniz kenarında yaşamıyorum.'],
          ['Şimdi (yetenek)', 'wish + could', 'I wish I could drive.', 'Araba kullanamıyorum.'],
          ['Geçmiş', 'wish + past perfect', 'I wish I had studied harder.', 'Çok çalışmadım.'],
          ['Başkasının davranışı', 'wish + would', 'I wish it would stop raining.', 'Yağmur durmuyor (rahatsızım).']
        ] }
      ],
      ex: ['I wish I knew the answer.', 'If only I were taller!', 'She wishes she hadn’t sold her old car.', 'I wish you wouldn’t leave your clothes on the floor.', 'If only we had left earlier, we wouldn’t have missed the plane.', 'He wishes he could speak Japanese.'],
      m: [
        ['I wish I have a car.', 'I wish I had a car.', 'Şimdiki dilek → past simple.'],
        ['I wish I didn’t eat so much last night.', 'I wish I hadn’t eaten so much last night.', 'Geçmiş pişmanlık → past perfect.'],
        ['I wish I would be rich.', 'I wish I were rich.', 'Kendimiz için would kullanılmaz.']
      ],
      qs: [
        ['I wish I ___ more free time. I’m always busy.', ['have', 'had', 'would have'], 1, 'Şimdi → past simple.'],
        ['I wish I ___ to the concert last night. Everyone says it was amazing.', ['went', 'had gone', 'would go'], 1, 'Geçmiş pişmanlık → past perfect.'],
        ['I wish my neighbours ___ so much noise.', ['wouldn’t make', 'didn’t made', 'won’t make'], 0, 'Başkasının davranışı → wouldn’t.'],
        ['If only I ___ play the guitar!', ['can', 'could', 'would'], 1, 'Yetenek dileği → could.'],
        ['I wish I ___ (be) on holiday right now.', 'were|was', 'Şimdi → were (was da kabul).'],
        ['She regrets her decision. She wishes she ___ the job offer.', ['accepted', 'had accepted', 'would accept'], 1, 'Geçmiş → had accepted.']
      ]
    },
    {
      id: 'b2-participle-clauses', t: 'Participle clauses (-ing / -ed clauses)', s: 'Cümleleri kısaltıp akıcılaştıran ortaç yapıları.',
      u: [
        'Ortaç cümlecikleri iki cümleyi bağlayıp metni daha yoğun ve akademik yapar. Ana cümleyle aynı özneye sahip olmalıdır.',
        'Present participle (-ing) etken anlam taşır ve eş zamanlı ya da ardışık eylemi, nedeni anlatır: “Feeling tired, I went to bed.”',
        'Past participle (V3) edilgen anlam taşır: “Built in 1890, the bridge is a symbol of the city.” Önceki eylem: “Having finished the report, she left.” Sıfat cümleciği kısaltması: “The man sitting next to me…”'
      ],
      tb: [
        { c: 'Türler', h: ['Tür', 'Anlam', 'Örnek'], r: [
          ['-ing', 'etken, eş zamanlı / neden', 'Walking home, I saw an accident.'], ['V3', 'edilgen', 'Written in simple English, the book is easy to read.'],
          ['Having + V3', 'daha önceki eylem', 'Having lost my key, I couldn’t get in.'], ['Kısaltılmış sıfat cümleciği', 'who/which atılır', 'Students wishing to apply should register.'],
          ['Bağlaç + ortaç', 'zaman/koşul', 'While waiting, I read a magazine. / If heated, ice melts.']
        ] }
      ],
      ex: ['Not knowing what to do, she called her mother.', 'Located in the city centre, the hotel is ideal for tourists.', 'Having worked there for years, he knew everyone.', 'The woman wearing the red coat is my aunt.', 'Most of the goods made in this factory are exported.', 'After finishing the exam, we went for coffee.'],
      m: [
        ['Walking down the street, the rain started.', 'Walking down the street, I got caught in the rain.', 'Özne uyuşmazlığı (dangling participle): yağmur yürümüyor.'],
        ['Building in 1900, the house is old.', 'Built in 1900, the house is old.', 'Edilgen anlam → V3.'],
        ['Finished my homework, I went out.', 'Having finished my homework, I went out.', 'Önceki etken eylem → having + V3.']
      ],
      qs: [
        ['___ in 1889, the Eiffel Tower attracts millions of visitors.', ['Completing', 'Completed', 'Having completing'], 1, 'Edilgen → V3.'],
        ['___ the news, she started to cry.', ['Hearing', 'Heard', 'To hear'], 0, 'Etken, eş zamanlı → -ing.'],
        ['___ all his money, he couldn’t pay the rent.', ['Spending', 'Having spent', 'Spent'], 1, 'Daha önceki eylem → having + V3.'],
        ['The man ___ to the manager is my father.', ['talking', 'talked', 'is talking'], 0, 'Kısaltılmış sıfat cümleciği.'],
        ['Not ___ (know) the way, we asked a police officer.', 'knowing', 'Olumsuz ortaç: not + -ing.'],
        ['Which sentence is correct?', ['Arriving at the hotel, the room was ready.', 'Arriving at the hotel, we found the room ready.', 'Arrived at the hotel, we found the room.'], 1, 'Öznesi ortaçla uyumlu olmalı.']
      ]
    },
    {
      id: 'b2-contrast-linkers', t: 'Linking words: contrast & concession', s: 'although, despite, however, whereas… doğru yapılarla.',
      u: [
        'Bağlaçların arkasından gelen yapı farklıdır: although / even though / though + cümle; despite / in spite of + isim / -ing; however / nevertheless + yeni cümle (noktalı virgül ya da nokta sonrası, virgüllü).',
        '“Whereas / while” iki durumu karşılaştırır: “I love tea, whereas my brother prefers coffee.”',
        '“Despite the fact that / in spite of the fact that” + cümle: “Despite the fact that it was raining, we went out.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Bağlaç', 'Yapı', 'Örnek'], r: [
          ['although / even though', '+ özne + fiil', 'Although it was late, she kept working.'], ['despite / in spite of', '+ isim / -ing', 'Despite the rain, we played. Despite being tired, he ran.'],
          ['however', 'Cümle. However, cümle.', 'The plan was good. However, it was too expensive.'], ['nevertheless / nonetheless', 'resmî “however”', 'The risks are high; nevertheless, we will proceed.'],
          ['whereas / while', 'karşılaştırma', 'Urban areas grew, whereas rural ones declined.'], ['but / yet', 'gündelik bağlaç', 'It’s cheap, yet it’s good quality.']
        ] }
      ],
      ex: ['Although he is rich, he lives simply.', 'In spite of having a cold, she went to work.', 'The hotel was lovely. However, the food was disappointing.', 'Some people love winter, while others can’t stand it.', 'Even though I studied hard, I failed the test.', 'Despite the fact that prices rose, sales increased.'],
      m: [
        ['Despite it was raining, we went out.', 'Although it was raining, we went out. / Despite the rain…', 'Despite + isim / -ing.'],
        ['Although it was cold, but we swam.', 'Although it was cold, we swam.', 'Although ve but birlikte kullanılmaz.'],
        ['He was tired, however he continued.', 'He was tired; however, he continued.', 'However yeni cümle başlatır; noktalama önemli.']
      ],
      qs: [
        ['___ the heavy traffic, we arrived on time.', ['Although', 'Despite', 'However'], 1, 'İsim → despite.'],
        ['___ she was ill, she took the exam.', ['In spite of', 'Even though', 'Despite'], 1, 'Cümle → even though.'],
        ['The phone is expensive. ___, it’s very popular.', ['Although', 'However', 'Despite'], 1, 'Yeni cümle → However.'],
        ['My sister is outgoing, ___ I am quite shy.', ['whereas', 'despite', 'in spite'], 0, 'Karşılaştırma → whereas.'],
        ['In spite ___ (be) tired, he finished the race.', 'of being', 'In spite of + -ing.'],
        ['Which sentence is correct?', ['Despite of the cost, we bought it.', 'Despite the cost, we bought it.', 'Despite the cost, but we bought it.'], 1, '“Despite of” diye bir yapı yok.']
      ]
    },
    {
      id: 'b2-narrative-tenses', t: 'Narrative tenses (incl. past perfect continuous)', s: 'Hikâye anlatırken geçmiş zamanları birlikte kullanma.',
      u: [
        'Hikâye anlatımında dört geçmiş zaman birlikte kullanılır: past simple (ana olaylar), past continuous (arka plan), past perfect (daha önceki olaylar), past perfect continuous (daha önceki olaydan önce süregelen eylem).',
        'Past perfect continuous (had been + -ing) geçmişteki bir andan önce bir süredir devam eden eylemi ve süresini vurgular: “She was exhausted because she had been working all night.”',
        'Ardışık ana olaylar past simple ile sıralanır: “He opened the door, looked around and walked in.”'
      ],
      tb: [
        { c: 'Anlatıdaki görevleri', h: ['Zaman', 'Görev', 'Örnek'], r: [['Past simple', 'ana olaylar', 'I opened the letter.'], ['Past continuous', 'arka plan / sahne', 'It was raining and people were hurrying home.'], ['Past perfect', 'daha önce olan', 'Someone had left a note on my desk.'], ['Past perfect continuous', 'önceki süreç / süre', 'I had been waiting for an hour when he finally arrived.']] }
      ],
      ex: ['When I got to the airport, my flight had already left.', 'It was a cold night and snow was falling.', 'They had been driving for six hours when the car broke down.', 'Her hands were dirty because she had been gardening.', 'He switched off the light and went to bed.', 'By the time the ambulance arrived, the man had stopped breathing.'],
      m: [
        ['I was tired because I worked all day. (vurgu: süreç)', 'I was tired because I had been working all day.', 'Önceki süreç → past perfect continuous.'],
        ['When we arrived, they were leaving already. (önceden gitmişlerdi)', 'When we arrived, they had already left.', 'Daha önce biten → past perfect.'],
        ['She had been knowing him for years.', 'She had known him for years.', 'Durum fiilleri sürekli yapı almaz.']
      ],
      qs: [
        ['The ground was wet because it ___ all morning.', ['rained', 'had been raining', 'was raining'], 1, 'Önceki süreç → had been raining.'],
        ['While I ___ dinner, the phone rang.', ['cooked', 'was cooking', 'had cooked'], 1, 'Arka plan → past continuous.'],
        ['When I arrived at the party, most guests ___.', ['left', 'had left', 'were left'], 1, 'Önce gitmişlerdi → had left.'],
        ['She ___ for two hours when the bus finally came.', ['waited', 'had been waiting', 'has waited'], 1, 'Önceki süre → past perfect continuous.'],
        ['He picked up his bag, ___ (lock) the door and left.', 'locked', 'Ardışık ana olaylar → past simple.'],
        ['They were out of breath because they ___.', ['had been running', 'ran', 'have run'], 0, 'Görünür sonuç + önceki süreç.']
      ]
    },
    {
      id: 'b2-articles-advanced', t: 'Articles: advanced uses', s: 'Coğrafi adlar, kurumlar, genel anlam ve sayılamayan isimlerde tanımlık.',
      u: [
        'Coğrafi adlar: nehir, deniz, okyanus, sıradağ, çoğul ülke adları ve “Republic / Kingdom” içerenler “the” alır (the Nile, the Alps, the USA, the UK). Tekil ülke, şehir, göl ve tek dağ adları almaz (Turkey, Lake Van, Mount Ararat).',
        'Kurumlar (school, hospital, prison, church, university): asıl amaçla gidiliyorsa tanımlık yok (go to hospital = hasta olarak), bina kastediliyorsa “the” (go to the hospital to visit someone).',
        'Bir türü genel olarak temsil ederken “the + tekil isim” (The tiger is endangered) veya tanımlıksız çoğul (Tigers are endangered) kullanılır. “The + sıfat” bir grubu anlatır: the rich, the elderly, the unemployed.'
      ],
      tb: [
        { c: 'Coğrafi adlar', h: ['the alır', 'the almaz'], r: [['the Atlantic, the Mediterranean', 'Europe, Asia'], ['the Thames, the Danube', 'Lake Como'], ['the Himalayas, the Alps', 'Mount Everest'], ['the Netherlands, the Philippines', 'Germany, Japan'], ['the United States, the Czech Republic', 'France, Istanbul']] },
        { c: 'Diğer kurallar', h: ['Kural', 'Örnek'], r: [['the + sıfat = grup', 'the poor, the young'], ['the + üstünlük / sıra', 'the best, the first'], ['tanımlıksız: genel çoğul / sayılamayan', 'Education is important.'], ['the: belirli sayılamayan', 'The education I received was excellent.'], ['the + müzik aleti', 'play the violin'], ['tanımlıksız: by + ulaşım', 'by car, by train']] }
      ],
      ex: ['The Danube flows into the Black Sea.', 'She climbed Mount Kilimanjaro last year.', 'He was taken to hospital after the accident.', 'We visited my grandfather in the hospital.', 'The government should do more for the elderly.', 'Technology has changed the way we live.'],
      m: [
        ['the Turkey', 'Turkey', 'Tekil ülke adı tanımlık almaz.'],
        ['the society is changing (genel)', 'Society is changing', 'Genel anlamdaki soyut isim → tanımlık yok.'],
        ['the rich people are… (grup)', 'the rich are…', 'The + sıfat zaten çoğul grubu anlatır.']
      ],
      qs: [
        ['We sailed across ___ Pacific Ocean.', ['—', 'the', 'a'], 1, 'Okyanus → the.'],
        ['She lives in ___ Netherlands.', ['—', 'the', 'a'], 1, 'Çoğul ülke adı → the.'],
        ['He went to ___ prison for five years. (mahkûm olarak)', ['the', '—', 'a'], 1, 'Asıl amaç → tanımlık yok.'],
        ['___ unemployed often find it hard to get loans.', ['The', 'An', '—'], 0, 'The + sıfat = grup.'],
        ['We took a boat trip on ___ Danube. (tek kelime)', 'the', 'Nehir adları “the” alır.'],
        ['Which is correct?', ['I love the nature.', 'I love nature.', 'I love a nature.'], 1, 'Genel anlamda nature → tanımlıksız.']
      ]
    },
    {
      id: 'b2-reporting-verbs', t: 'Reporting verbs & verb patterns (suggest, advise, deny)', s: 'Say/tell dışındaki aktarma fiilleri ve aldıkları yapılar.',
      u: [
        'Aktarma fiilleri, söylenen sözün işlevini (öneri, ret, söz, uyarı) daha doğru ifade eder ve Writing/Speaking’de çeşitlilik sağlar.',
        'Her fiilin kendine özgü kalıbı vardır: verb + to-infinitive (agree, refuse, promise, offer, threaten), verb + kişi + to-infinitive (advise, warn, remind, persuade, encourage), verb + -ing (deny, admit, suggest, recommend), verb + edat + -ing (apologise for, insist on, accuse sb of, blame sb for).',
        '“Suggest” kişi + to-infinitive almaz: “He suggested going / He suggested that we (should) go.”'
      ],
      tb: [
        { c: 'Kalıplar', h: ['Kalıp', 'Fiiller', 'Örnek'], r: [
          ['+ to + V1', 'agree, refuse, offer, promise, threaten', 'She refused to answer.'], ['+ kişi + to + V1', 'advise, warn, remind, persuade, encourage, invite', 'He advised me to rest.'],
          ['+ -ing', 'deny, admit, suggest, recommend', 'He denied taking the money.'], ['+ edat + -ing', 'apologise for, insist on, accuse sb of, blame sb for, congratulate sb on', 'She apologised for being late.'],
          ['+ that + cümle', 'explain, claim, complain, admit, suggest', 'He claimed that he was innocent.']
        ] }
      ],
      ex: ['“I’ll help you.” → She offered to help me.', '“Don’t swim here.” → The guard warned us not to swim there.', '“I didn’t break it.” → He denied breaking it.', '“Let’s go out.” → She suggested going out.', '“You stole my bag!” → She accused him of stealing her bag.', '“Sorry I’m late.” → He apologised for being late.'],
      m: [
        ['She suggested me to go.', 'She suggested that I go / suggested going.', 'Suggest + kişi + to kullanılmaz.'],
        ['He denied to steal it.', 'He denied stealing it.', 'Deny + -ing.'],
        ['They accused him for lying.', 'They accused him of lying.', 'Accuse sb of + -ing.']
      ],
      qs: [
        ['“I won’t sign it.” → He refused ___ it.', ['signing', 'to sign', 'sign'], 1, 'Refuse + to.'],
        ['“You should see a doctor.” → She advised me ___ a doctor.', ['seeing', 'to see', 'that see'], 1, 'Advise + kişi + to.'],
        ['“I cheated in the exam.” → He admitted ___ in the exam.', ['to cheat', 'cheating', 'cheat'], 1, 'Admit + -ing.'],
        ['“Why don’t we take a taxi?” → She suggested ___ a taxi.', ['to take', 'taking', 'us to take'], 1, 'Suggest + -ing.'],
        ['“Sorry I broke your vase.” → He apologised ___ breaking the vase.', 'for', 'Apologise for + -ing.'],
        ['“Remember to call your mum.” → He reminded me ___ my mum.', ['calling', 'to call', 'call'], 1, 'Remind + kişi + to.']
      ]
    }
  ]
};
