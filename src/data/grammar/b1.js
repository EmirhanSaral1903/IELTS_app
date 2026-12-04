/* =========================================================
   CEFR B1 — Orta seviye dilbilgisi
   (Konu biçimi için a1.js başlığına bakın.)
   ========================================================= */
export const B1 = {
  id: 'B1',
  name: 'B1 · Orta',
  desc: 'Zamanları karşılaştırma, koşul cümleleri, edilgen yapı, aktarılan konuşma ve olasılık.',
  topics: [
    {
      id: 'b1-pp-vs-past', t: 'Present perfect vs past simple', s: 'Zamanı belli geçmiş ile şimdiyle bağlantılı geçmişi ayırt etme.',
      u: [
        'Past simple, geçmişte bitmiş ve zamanı belli (veya bağlamdan anlaşılan) eylemler içindir: “I visited Rome in 2018.”',
        'Present perfect, zamanı belirtilmeyen deneyimler, hâlâ süren dönemler (today, this week, this year) ve şimdiki sonucu olan eylemler içindir: “I’ve visited Rome twice.”',
        'Bir konuya present perfect ile giriş yapılır, ayrıntılar past simple ile verilir: “I’ve been to Japan. I went there in 2019 and stayed for a month.”'
      ],
      tb: [
        { c: 'Karşılaştırma', h: ['Past simple', 'Present perfect'], r: [
          ['yesterday, last week, in 2010, ago, when…?', 'ever, never, just, already, yet, so far, recently'],
          ['Bitmiş dönem: I worked a lot last month.', 'Bitmemiş dönem: I’ve worked a lot this month.'],
          ['Ölmüş kişi / bitmiş kariyer: Picasso painted…', 'Hâlâ süren kariyer: She has written five novels.'],
          ['When did you arrive?', 'How long have you been here?']
        ] }
      ],
      ex: ['I’ve lost my keys. I can’t get in.', 'I lost my keys yesterday, but I found them later.', 'Have you seen the new Bond film? — Yes, I saw it last week.', 'She has lived here since 2015.', 'She lived in Paris for two years, then moved to Lyon.', 'We’ve had three tests this term.'],
      m: [
        ['I have finished it two days ago.', 'I finished it two days ago.', '“Ago” → past simple.'],
        ['When have you started your job?', 'When did you start your job?', '“When” soruları past simple ile.'],
        ['I live here for five years.', 'I have lived here for five years.', 'Hâlâ süren durum + for → present perfect.']
      ],
      qs: [
        ['I ___ him since we were at school.', ['know', 'knew', 'have known'], 2, '“Since” + hâlâ süren durum → present perfect.'],
        ['They ___ married in 2015.', ['have got', 'got', 'have been'], 1, 'Belirli zaman → past simple.'],
        ['“___ you ever ___ a horse?” — “Yes, once.”', ['Did / ride', 'Have / ridden', 'Have / rode'], 1, 'Deneyim → Have you ever ridden.'],
        ['___ did you buy that jacket?', ['When', 'How long', 'Since when have'], 0, 'Zaman sorusu past simple: When did…?'],
        ['I ___ (drink) three cups of coffee today, and it’s only 10 a.m.', 'have drunk|’ve drunk|\'ve drunk', 'Bitmemiş dönem (today) → present perfect.'],
        ['Shakespeare ___ many plays.', ['has written', 'wrote', 'has wrote'], 1, 'Yaşamı bitmiş kişi → past simple.']
      ]
    },
    {
      id: 'b1-pp-continuous', t: 'Present perfect continuous & for / since', s: 'Geçmişte başlayıp süren eylemler ve süre vurgusu.',
      u: [
        'Present perfect continuous (have / has been + -ing) geçmişte başlayıp şimdiye kadar süren (ve hâlâ devam eden) eylemlerin süresini vurgular: “I’ve been waiting for an hour.”',
        'Yakın zamanda bitmiş ama izi görünen eylemler için de kullanılır: “You’re out of breath. Have you been running?”',
        '“For” süre (for two hours, for ages), “since” başlangıç noktası (since 9 o’clock, since 2020, since I was a child) bildirir. Sonuç / miktar vurgulanıyorsa present perfect simple tercih edilir: “I’ve written three emails.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Olumlu', 'Olumsuz', 'Soru'], r: [['She has been working.', 'She hasn’t been working.', 'Has she been working?'], ['They have been studying.', 'They haven’t been studying.', 'How long have they been studying?']] },
        { c: 'Simple mi continuous mu?', h: ['Present perfect simple', 'Present perfect continuous'], r: [['Sonuç / miktar: I’ve read 50 pages.', 'Süreç / süre: I’ve been reading for two hours.'], ['Durum fiilleri: I’ve known her for years.', 'Eylem fiilleri: I’ve been learning English for years.'], ['Tamamlanmış: I’ve painted the room.', 'Bitmemiş olabilir: I’ve been painting the room.']] }
      ],
      ex: ['It’s been raining since this morning.', 'How long have you been learning English?', 'I’ve been working here for six months.', 'Your eyes are red. Have you been crying?', 'She’s been trying to call you all day.', 'We haven’t been sleeping well recently.'],
      m: [
        ['I am waiting here since 2 o’clock.', 'I have been waiting here since 2 o’clock.', 'Geçmişte başlayıp süren → present perfect continuous.'],
        ['I’ve been knowing him for years.', 'I’ve known him for years.', 'Know durum fiilidir.'],
        ['since three years', 'for three years', 'Süre → for.']
      ],
      qs: [
        ['She has been working here ___ 2019.', ['for', 'since', 'from'], 1, 'Başlangıç noktası → since.'],
        ['I’ve been studying ___ four hours. I need a break.', ['since', 'for', 'during'], 1, 'Süre → for.'],
        ['How long ___ you been waiting?', ['are', 'have', 'did'], 1, 'Have you been waiting.'],
        ['I ___ three chapters so far.', ['have been writing', 'have written', 'am writing'], 1, 'Miktar (three chapters) → simple.'],
        ['You’re covered in paint! What have you ___ (do)?', 'been doing', 'Görünür iz → have you been doing.'],
        ['We ___ each other since primary school.', ['have been knowing', 'have known', 'know'], 1, 'Know durum fiili → simple.']
      ]
    },
    {
      id: 'b1-past-perfect', t: 'Past perfect (had done)', s: 'Geçmişteki bir olaydan daha önce olanları anlatma.',
      u: [
        'Past perfect (had + V3), geçmişteki bir noktadan daha önce gerçekleşmiş eylemi gösterir: “When I arrived, the film had started.” (Film ben gelmeden önce başlamıştı.)',
        'Olay sırası net değilse veya hikâyede geriye dönüş yapılıyorsa kullanılır. Sıra “before / after” ile zaten belliyse past simple da kullanılabilir.',
        'Sık kullanılan ifadeler: already, just, never … before, by the time, when, after, because.'
      ],
      tb: [
        { c: 'Yapı ve anlam', h: ['Cümle', 'Olay sırası'], r: [['When we got to the station, the train left.', 'Biz vardık → sonra tren kalktı (gördük).'], ['When we got to the station, the train had left.', 'Tren önce kalkmıştı → sonra biz vardık.'], ['By the time she called, I had gone to bed.', 'Yatmıştım → sonra aradı.']] }
      ],
      ex: ['I had never seen snow before I moved to Erzurum.', 'She was nervous because she hadn’t flown before.', 'By the time the police arrived, the thief had escaped.', 'Had you met him before the party?', 'After they had eaten, they went for a walk.', 'He realised he had left his wallet at home.'],
      m: [
        ['When I arrived, the meeting already finished.', 'When I arrived, the meeting had already finished.', 'Daha önce biten eylem → past perfect.'],
        ['I had went there before.', 'I had gone there before.', 'Had + V3.'],
        ['Yesterday I had visited my aunt. (tek olay)', 'Yesterday I visited my aunt.', 'Önceki bir olayla ilişki yoksa past simple.']
      ],
      qs: [
        ['When I got home, my brother ___ all the cake.', ['ate', 'had eaten', 'has eaten'], 1, 'Ben gelmeden önce yemişti.'],
        ['She ___ to Paris before, so she knew the city well.', ['had been', 'has been', 'was'], 0, 'Geçmişteki bir andan önceki deneyim.'],
        ['By the time we arrived, the film ___.', ['started', 'had started', 'has started'], 1, 'By the time → past perfect.'],
        ['I couldn’t pay because I ___ my wallet.', ['had lost', 'have lost', 'lose'], 0, 'Ödeyemeden önce kaybetmişti.'],
        ['They ___ (never / see) the sea before that holiday.', 'had never seen', 'Had + never + V3.'],
        ['After she ___ her homework, she watched TV.', ['had finished', 'has finished', 'finishes'], 0, 'After + past perfect.']
      ]
    },
    {
      id: 'b1-zero-first-conditional', t: 'Zero & first conditional', s: 'Genel gerçekler ve gerçekçi gelecek koşulları.',
      u: [
        'Zero conditional (If + present simple, present simple) her zaman doğru olan sonuçları ve genel gerçekleri anlatır: “If you heat ice, it melts.” “If” yerine “when” kullanılabilir.',
        'First conditional (If + present simple, will + V1) gelecekte gerçekleşmesi mümkün durumları ve sonuçlarını anlatır: “If it rains, we’ll stay at home.”',
        '“If” cümlesinde “will” kullanılmaz. “Unless” = if not. Sonuç kısmında will yerine can, may, might, should veya emir cümlesi gelebilir.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Tür', 'If cümlesi', 'Ana cümle', 'Örnek'], r: [
          ['Zero', 'present simple', 'present simple', 'If you press this button, the machine stops.'],
          ['First', 'present simple', 'will / can / may + V1', 'If you study, you’ll pass.'],
          ['First + emir', 'present simple', 'imperative', 'If you see Tom, tell him to call me.'],
          ['Unless', 'unless + present', 'will + V1', 'Unless you hurry, you’ll miss the bus.']
        ] }
      ],
      ex: ['If you mix red and blue, you get purple.', 'If I finish early, I’ll call you.', 'We won’t go to the beach if it’s cold.', 'If you don’t water plants, they die.', 'Unless you leave now, you’ll be late.', 'If you need help, just ask.'],
      m: [
        ['If it will rain, we will stay home.', 'If it rains, we will stay home.', 'If cümlesinde will kullanılmaz.'],
        ['Unless you don’t study, you’ll fail.', 'Unless you study, you’ll fail.', 'Unless zaten olumsuz anlam taşır.'],
        ['If I will see her, I tell her.', 'If I see her, I’ll tell her.', 'Will ana cümleye gelir.']
      ],
      qs: [
        ['If you ___ water to 100°C, it boils.', ['heat', 'will heat', 'heated'], 0, 'Zero conditional: present simple.'],
        ['If she ___ the bus, she’ll be late.', ['will miss', 'misses', 'missed'], 1, 'If + present simple.'],
        ['I’ll lend you the book if you ___ it.', ['want', 'will want', 'wanted'], 0, 'If + present simple.'],
        ['___ you hurry, you won’t catch the train.', ['If', 'Unless', 'When'], 1, 'Unless = if not.'],
        ['If it ___ (be) sunny tomorrow, we’ll have a picnic.', 'is|’s', 'If + present simple.'],
        ['If you ___ any problems, call me.', ['have', 'will have', 'had'], 0, 'If + present; ana cümle emir.']
      ]
    },
    {
      id: 'b1-second-conditional', t: 'Second conditional', s: 'Şimdiki/gelecek hayali veya olasılığı düşük durumlar.',
      u: [
        'Second conditional (If + past simple, would + V1) gerçek dışı ya da olasılığı düşük şimdiki/gelecek durumları anlatır: “If I had more time, I would learn Italian.” (Ama zamanım yok.)',
        'Geçmiş zaman biçimi kullanılsa da anlam şimdi veya gelecektir. “Be” fiilinde, özellikle resmî dilde, tüm öznelerle “were” kullanılır: “If I were you, I’d apologise.”',
        'Sonuç kısmında would yerine could (yapabilirdim) veya might (yapabilirdim, belki) gelebilir.'
      ],
      tb: [
        { c: 'First vs second', h: ['First (gerçekçi)', 'Second (hayali / düşük olasılık)'], r: [['If I get the job, I’ll move to London.', 'If I got the job, I’d move to London.'], ['If it’s sunny, we’ll go out.', 'If I won the lottery, I’d travel the world.'], ['Mümkün görülüyor', 'Pek mümkün görülmüyor ya da gerçek dışı']] },
        { c: 'Kalıplar', h: ['Kalıp', 'Kullanım'], r: [['If I were you, I’d…', 'tavsiye'], ['What would you do if…?', 'varsayımsal soru'], ['If + past, could / might + V1', 'yetenek / olasılık']] }
      ],
      ex: ['If I lived near the sea, I’d swim every day.', 'What would you do if you found a wallet in the street?', 'If I were you, I wouldn’t tell her.', 'She would buy a house if she had enough money.', 'If we had a car, we could visit more places.', 'I wouldn’t do that if I were you.'],
      m: [
        ['If I would have money, I would buy it.', 'If I had money, I would buy it.', 'If cümlesinde would kullanılmaz.'],
        ['If I was you, I’d go. (resmî)', 'If I were you, I’d go.', 'Tavsiye kalıbında “were” standarttır.'],
        ['If I won the lottery, I will buy a house.', 'If I won the lottery, I would buy a house.', 'Second conditional → would.']
      ],
      qs: [
        ['If I ___ a millionaire, I would build a school.', ['am', 'were', 'will be'], 1, 'Hayali durum → were.'],
        ['What ___ you do if you lost your passport?', ['will', 'would', 'did'], 1, 'Varsayımsal soru → would.'],
        ['If she spoke French, she ___ apply for the job in Paris.', ['could', 'can', 'will'], 0, 'Second conditional + could.'],
        ['If I ___ you, I’d see a doctor.', ['was being', 'were', 'am'], 1, 'If I were you.'],
        ['If we ___ (have) more time, we would visit the museum.', 'had', 'If + past simple.'],
        ['Choose the second conditional:', ['If it rains, I’ll stay in.', 'If it rained, I’d stay in.', 'If it rains, I stay in.'], 1, 'If + past, would + V1.']
      ]
    },
    {
      id: 'b1-passive', t: 'Passive voice (present & past simple)', s: 'Eylemi yapan yerine eylemin kendisine odaklanma.',
      u: [
        'Edilgen yapı (be + V3) eylemi yapanın bilinmediği, önemsiz olduğu ya da açıkça belli olduğu durumlarda kullanılır: “The bridge was built in 1890.”',
        'Present simple passive: am / is / are + V3. Past simple passive: was / were + V3.',
        'Eylemi yapan önemliyse “by” ile eklenir: “Guernica was painted by Picasso.” Sadece nesne alan (geçişli) fiiller edilgen yapılabilir.'
      ],
      tb: [
        { c: 'Etken → edilgen', h: ['Zaman', 'Etken', 'Edilgen'], r: [['Present simple', 'They make cars here.', 'Cars are made here.'], ['Past simple', 'Someone stole my bike.', 'My bike was stolen.'], ['Olumsuz', 'They didn’t invite us.', 'We weren’t invited.'], ['Soru', 'Do they speak English here?', 'Is English spoken here?']] }
      ],
      ex: ['Coffee is grown in Brazil.', 'The letters are delivered every morning.', 'My car was repaired last week.', 'The Mona Lisa was painted by Leonardo da Vinci.', 'Were you told about the change?', 'This room isn’t cleaned very often.'],
      m: [
        ['The house built in 1990.', 'The house was built in 1990.', 'Be fiili eksik.'],
        ['English is speak here.', 'English is spoken here.', 'Be + V3.'],
        ['The accident was happened at night.', 'The accident happened at night.', 'Happen geçişsizdir; edilgen olmaz.']
      ],
      qs: [
        ['Rice ___ in many Asian countries.', ['grows', 'is grown', 'is growing'], 1, 'Edilgen present simple: is grown.'],
        ['The window ___ by the kids yesterday.', ['broke', 'was broken', 'is broken'], 1, 'Yesterday → was broken.'],
        ['These shoes ___ in Italy.', ['are made', 'made', 'are make'], 0, 'Are + V3.'],
        ['___ the tickets sold online?', ['Do', 'Are', 'Did'], 1, 'Edilgen soru: Are … sold?'],
        ['The novel ___ (write) by Orhan Pamuk.', 'was written', 'Past passive: was written.'],
        ['Which sentence is correct?', ['The meeting was taken place on Monday.', 'The meeting took place on Monday.', 'The meeting is took place.'], 1, 'Take place geçişsizdir.']
      ]
    },
    {
      id: 'b1-relative-defining', t: 'Defining relative clauses (who, which, that, where, whose)', s: 'Kimden veya neden bahsedildiğini belirleyen sıfat cümlecikleri.',
      u: [
        'Belirleyici sıfat cümlecikleri, bahsedilen kişi ya da şeyin hangisi olduğunu belirtir ve virgülle ayrılmaz: “The woman who lives next door is a doctor.”',
        'Kişiler için who / that, nesneler için which / that, yerler için where, sahiplik için whose kullanılır.',
        'Zamir cümleciğin nesnesi ise (öznesi değilse) atılabilir: “The book (that) I read was great.” Özne ise atılamaz: “The man who called…”'
      ],
      tb: [
        { c: 'İlgi zamirleri', h: ['Zamir', 'Kullanım', 'Örnek'], r: [
          ['who / that', 'kişi', 'The teacher who taught me French retired.'], ['which / that', 'nesne / hayvan', 'The phone which I bought broke.'],
          ['where', 'yer', 'That’s the café where we met.'], ['whose', 'sahiplik', 'She’s the girl whose bike was stolen.'], ['when', 'zaman', 'I remember the day when we moved.']
        ] }
      ],
      ex: ['A dentist is a person who looks after your teeth.', 'This is the restaurant where I had my birthday dinner.', 'The film (that) we watched last night was boring.', 'I know a man whose wife is a pilot.', 'Do you have anything that can help with a headache?', 'The students who passed the test received a certificate.'],
      m: [
        ['The man which called you…', 'The man who called you…', 'Kişi → who/that.'],
        ['The hotel where we stayed in it was nice.', 'The hotel where we stayed was nice.', 'Zamir zaten nesnenin yerini tutar; “it” tekrarlanmaz.'],
        ['The woman lives next door is nice.', 'The woman who lives next door is nice.', 'Özne konumundaki zamir atılamaz.']
      ],
      qs: [
        ['The girl ___ won the race is my cousin.', ['which', 'who', 'where'], 1, 'Kişi → who.'],
        ['Is this the bus ___ goes to the airport?', ['that', 'who', 'whose'], 0, 'Nesne → that / which.'],
        ['That’s the house ___ I grew up.', ['which', 'where', 'whose'], 1, 'Yer → where.'],
        ['He’s the writer ___ books are famous worldwide.', ['who', 'whose', 'which'], 1, 'Sahiplik → whose.'],
        ['The cake ___ you made was delicious. (zamir atılabilir; which/that)', 'that|which', 'Nesne konumunda; that/which ya da hiç.'],
        ['In which sentence can the relative pronoun be omitted?', ['The man who lives here is kind.', 'The car that I bought is red.', 'The dog which bit me ran away.'], 1, 'Zamir nesne konumunda (I bought) → atılabilir.']
      ]
    },
    {
      id: 'b1-reported-statements', t: 'Reported speech (statements)', s: 'Başkasının söylediğini aktarma: zaman kayması ve ifade değişiklikleri.',
      u: [
        'Bir sözü dolaylı aktarırken (say / tell ile) zaman genellikle bir adım geriye kayar: present → past, past → past perfect, will → would.',
        '“Say” doğrudan nesne almaz (He said that…), “tell” kişi nesnesi alır (He told me that…). “That” atılabilir.',
        'Zaman ve yer ifadeleri değişir: today → that day, tomorrow → the next day, yesterday → the day before, here → there, now → then. Söylenen hâlâ doğruysa kayma zorunlu değildir.'
      ],
      tb: [
        { c: 'Zaman kayması', h: ['Doğrudan', 'Dolaylı'], r: [['“I am tired.”', 'She said she was tired.'], ['“I’m working.”', 'He said he was working.'], ['“I saw it.” / “I have seen it.”', 'She said she had seen it.'], ['“I will help.”', 'He said he would help.'], ['“I can swim.”', 'She said she could swim.'], ['“I must go.”', 'He said he had to go.']] },
        { c: 'İfade değişiklikleri', h: ['Doğrudan', 'Dolaylı'], r: [['today', 'that day'], ['tomorrow', 'the next day / the following day'], ['yesterday', 'the day before / the previous day'], ['next week', 'the following week'], ['this', 'that'], ['here', 'there']] }
      ],
      ex: ['“I like jazz.” → She said (that) she liked jazz.', '“We’re leaving tomorrow.” → They told me they were leaving the next day.', '“I lost my phone.” → He said he had lost his phone.', '“I’ll call you.” → She said she would call me.', '“The Earth is round.” → The teacher said the Earth is round. (hâlâ doğru)', '“I can’t come.” → Tom said he couldn’t come.'],
      m: [
        ['She said me that she was ill.', 'She told me that she was ill. / She said that she was ill.', 'Say kişi nesnesi almaz.'],
        ['He said he will come tomorrow.', 'He said he would come the next day.', 'Will → would; tomorrow → the next day.'],
        ['She told that she was busy.', 'She said that she was busy.', 'Tell bir kişi nesnesi ister.']
      ],
      qs: [
        ['“I’m hungry.” → He said he ___ hungry.', ['is', 'was', 'has been'], 1, 'Present → past.'],
        ['“I will finish it.” → She said she ___ finish it.', ['will', 'would', 'had'], 1, 'Will → would.'],
        ['She ___ me that she had a new job.', ['said', 'told', 'spoke'], 1, 'Tell + kişi.'],
        ['“I met him yesterday.” → She said she had met him ___.', ['yesterday', 'the day before', 'tomorrow'], 1, 'Yesterday → the day before.'],
        ['“I can’t swim.” → He said he ___ swim.', 'couldn’t|could not|couldnt', 'Can → could.'],
        ['“We have finished.” → They said they ___ finished.', ['have', 'had', 'were'], 1, 'Present perfect → past perfect.']
      ]
    },
    {
      id: 'b1-modals-possibility', t: 'May / might / could & must / can’t (present deduction)', s: 'Olasılık ve çıkarım bildiren modal fiiller.',
      u: [
        '“May, might, could + V1” bir şeyin olası olduğunu ama emin olunmadığını gösterir: “She might be at home.” Olumsuz: may not / might not (couldn’t farklı anlam taşır).',
        'Güçlü çıkarım: “must” (eminim ki öyle): “He must be tired; he’s been working all day.” “Can’t” (eminim ki öyle değil): “That can’t be Tom; he’s in Spain.”',
        'Şimdi devam eden eylem için “must / might / can’t + be + -ing” kullanılır: “They must be sleeping.”'
      ],
      tb: [
        { c: 'Kesinlik ölçeği', h: ['Kesinlik', 'Yapı', 'Örnek'], r: [['%95 evet', 'must + V1', 'It must be expensive.'], ['%50', 'may / might / could + V1', 'It might be expensive.'], ['%50 hayır', 'may not / might not + V1', 'It might not be open.'], ['%95 hayır', 'can’t / couldn’t + V1', 'It can’t be true.']] }
      ],
      ex: ['Take an umbrella. It might rain later.', 'She isn’t answering. She may be in a meeting.', 'You’ve been travelling all day. You must be exhausted.', 'That can’t be the right answer. It doesn’t make sense.', 'He could be at the gym; he usually goes on Tuesdays.', 'They must be having dinner; the lights are on in the kitchen.'],
      m: [
        ['He mustn’t be at home. (eminim evde değil)', 'He can’t be at home.', 'Olumsuz çıkarım → can’t.'],
        ['She might comes later.', 'She might come later.', 'Modal + yalın fiil.'],
        ['Maybe she is might be late.', 'She might be late. / Maybe she is late.', 'Maybe ve might birlikte gereksiz.']
      ],
      qs: [
        ['He’s been running for an hour. He ___ be tired.', ['must', 'can’t', 'might not'], 0, 'Güçlü çıkarım → must.'],
        ['That ___ be Sarah. She’s on holiday in Brazil.', ['must', 'can’t', 'may'], 1, 'Mümkün değil → can’t.'],
        ['I’m not sure. It ___ be in the drawer.', ['might', 'must', 'can’t'], 0, 'Emin değilim → might.'],
        ['The lights are off. They ___ be at home.', ['mustn’t', 'can’t', 'couldn’t to'], 1, 'Olumsuz çıkarım → can’t.'],
        ['Take a coat. It ___ (olasılık) be cold tonight.', 'might|may|could', 'Olasılık: might / may / could.'],
        ['Listen! Someone is singing. It ___ be our neighbour.', ['must', 'is must', 'musts'], 0, 'Modal + yalın fiil.']
      ]
    },
    {
      id: 'b1-used-to', t: 'Used to / be used to / get used to', s: 'Geçmiş alışkanlıklar ve bir şeye alışık olma / alışmak.',
      u: [
        '“Used to + V1” artık devam etmeyen geçmiş alışkanlık ve durumları anlatır: “I used to smoke.” (Artık içmiyorum.) Olumsuz: didn’t use to; soru: Did you use to…?',
        '“Be used to + isim / -ing” bir şeye alışık olmak demektir: “I’m used to getting up early.”',
        '“Get used to + isim / -ing” alışmak (süreç): “You’ll get used to the cold weather.” Bu iki yapıda “to” bir edattır; ardından -ing gelir.'
      ],
      tb: [
        { c: 'Karşılaştırma', h: ['Yapı', 'Anlam', 'Örnek'], r: [['used to + V1', 'eskiden (artık değil)', 'She used to live in Rome.'], ['be used to + -ing / isim', 'alışık olmak', 'He is used to working at night.'], ['get used to + -ing / isim', 'alışmak', 'I’m getting used to my new job.'], ['would + V1', 'geçmiş tekrar eden eylem (durum değil)', 'Every summer we would go to the village.']] }
      ],
      ex: ['I used to play the piano when I was a child.', 'Did you use to have long hair?', 'We didn’t use to have a car.', 'She’s used to driving on the left now.', 'It took me months to get used to the noise.', 'I’m not used to such spicy food.'],
      m: [
        ['I use to go there every day. (geçmiş)', 'I used to go there every day.', 'Olumluda “used to”.'],
        ['I’m used to get up early.', 'I’m used to getting up early.', 'Be used to + -ing.'],
        ['Did you used to live here?', 'Did you use to live here?', 'Did sonrası “use to”.']
      ],
      qs: [
        ['When I was young, I ___ climb trees.', ['used to', 'am used to', 'use to'], 0, 'Geçmiş alışkanlık → used to.'],
        ['She’s a nurse, so she’s used to ___ nights.', ['work', 'working', 'worked'], 1, 'Be used to + -ing.'],
        ['___ you use to live in Ankara?', ['Were', 'Did', 'Do'], 1, 'Did you use to…?'],
        ['Don’t worry, you’ll soon ___ used to the new system.', ['be', 'get', 'use'], 1, 'Alışma süreci → get used to.'],
        ['We ___ (not) use to have a TV.', 'didn’t|did not|didnt', 'Olumsuz: didn’t use to.'],
        ['I’ve lived here for years, so I ___ the traffic.', ['used to', 'am used to', 'use to'], 1, 'Alışkın → am used to.']
      ]
    },
    {
      id: 'b1-gerund-infinitive', t: 'Gerunds & infinitives (stop, remember, try)', s: 'Anlamı değişen fiiller ve özne olarak -ing.',
      u: [
        'Bazı fiiller hem -ing hem to-infinitive alır ama anlam değişir: remember, forget, stop, try, regret.',
        'Remember / forget + -ing = geçmişte yapılan bir şeyi hatırlamak/unutmak; + to = yapılması gereken şeyi hatırlamak/unutmak. Stop + -ing = bir şeyi bırakmak; stop + to = bir şey yapmak için durmak.',
        'Try + to = yapmaya çalışmak (zor); try + -ing = deneme amaçlı yapmak. Cümle öznesi olarak -ing kullanılır: “Swimming is good exercise.” Amaç bildirirken to-infinitive: “I came here to learn.”'
      ],
      tb: [
        { c: 'Anlamı değişen fiiller', h: ['Fiil', '+ -ing', '+ to + V1'], r: [
          ['remember', 'I remember meeting her. (karşılaştığımı hatırlıyorum)', 'Remember to lock the door. (kilitlemeyi unutma)'],
          ['forget', 'I’ll never forget seeing the ocean.', 'I forgot to buy milk.'],
          ['stop', 'He stopped smoking. (sigarayı bıraktı)', 'He stopped to smoke. (sigara içmek için durdu)'],
          ['try', 'Try restarting the computer. (deneme)', 'I tried to open the jar. (uğraştım)'],
          ['regret', 'I regret saying that. (söylediğime pişmanım)', 'We regret to inform you… (resmî duyuru)']
        ] }
      ],
      ex: ['I stopped drinking coffee last year.', 'We stopped to buy some petrol.', 'Did you remember to send the email?', 'I remember visiting this place as a child.', 'If the TV doesn’t work, try unplugging it.', 'Learning a language takes time.'],
      m: [
        ['Remember buying bread on your way home!', 'Remember to buy bread on your way home!', 'Yapılacak iş → remember to.'],
        ['To swim is my hobby.', 'Swimming is my hobby.', 'Özne olarak -ing daha doğal.'],
        ['I came here for learning English.', 'I came here to learn English.', 'Amaç → to-infinitive.']
      ],
      qs: [
        ['I’ll never forget ___ the Eiffel Tower for the first time.', ['to see', 'seeing', 'see'], 1, 'Geçmiş anı → forget + -ing.'],
        ['Don’t forget ___ the lights off when you leave.', ['turning', 'to turn', 'turn'], 1, 'Yapılacak iş → forget to.'],
        ['We stopped ___ a photo of the view.', ['taking', 'to take', 'take'], 1, 'Bir şey yapmak için durmak → stop to.'],
        ['He’s trying ___ weight, but it’s hard.', ['losing', 'to lose', 'lose'], 1, 'Çabalamak → try to.'],
        ['___ (Smoke) is bad for your health.', 'Smoking', 'Özne → -ing.'],
        ['I regret ___ to the party. It was awful.', ['going', 'to go', 'go'], 0, 'Geçmiş eylemden pişmanlık → regret + -ing.']
      ]
    },
    {
      id: 'b1-question-tags', t: 'Question tags (isn’t it? / did you?)', s: 'Onay isteyen kuyruk sorular.',
      u: [
        'Kuyruk sorular onay almak ya da sohbeti sürdürmek için cümle sonuna eklenir. Olumlu cümleye olumsuz, olumsuz cümleye olumlu kuyruk eklenir.',
        'Kuyrukta cümledeki yardımcı fiil tekrar edilir; yardımcı fiil yoksa do / does / did kullanılır. Özne zamir olarak tekrarlanır.',
        'İstisnalar: I am → aren’t I?; Let’s → shall we?; emir → will you?; never / nobody gibi olumsuz kelimeler içeren cümleler olumlu kuyruk alır.'
      ],
      tb: [
        { c: 'Örnekler', h: ['Cümle', 'Kuyruk'], r: [['It’s cold today,', 'isn’t it?'], ['You don’t like fish,', 'do you?'], ['She went home,', 'didn’t she?'], ['They have finished,', 'haven’t they?'], ['He can swim,', 'can’t he?'], ['I’m late,', 'aren’t I?'], ['Let’s go,', 'shall we?'], ['Nobody called,', 'did they?']] }
      ],
      ex: ['You’re coming tonight, aren’t you?', 'She doesn’t eat meat, does she?', 'They’ve met before, haven’t they?', 'He never listens, does he?', 'Pass me the salt, will you?', 'There’s a bank near here, isn’t there?'],
      m: [
        ['She likes tea, isn’t it?', 'She likes tea, doesn’t she?', 'Present simple → does; özne she.'],
        ['I’m right, am not I?', 'I’m right, aren’t I?', 'İstisna: aren’t I.'],
        ['He never calls, doesn’t he?', 'He never calls, does he?', 'Never olumsuz anlam verir → olumlu kuyruk.']
      ],
      qs: [
        ['You’re a student, ___?', ['aren’t you', 'are you', 'don’t you'], 0, 'Olumlu + be → aren’t you.'],
        ['He didn’t call, ___?', ['didn’t he', 'did he', 'does he'], 1, 'Olumsuz → olumlu kuyruk.'],
        ['They can speak Spanish, ___?', ['can’t they', 'don’t they', 'can they'], 0, 'Can → can’t they.'],
        ['Let’s order pizza, ___?', ['shall we', 'will we', 'don’t we'], 0, 'Let’s → shall we.'],
        ['She lives in London, ___ she?', 'doesn’t|does not|doesnt', 'Present simple olumlu → doesn’t she.'],
        ['I’m invited, ___?', ['am not I', 'aren’t I', 'isn’t I'], 1, 'İstisna: aren’t I.']
      ]
    },
    {
      id: 'b1-indefinite-pronouns', t: 'Indefinite pronouns (someone, anything, nowhere)', s: 'some- / any- / no- / every- ile kurulan belgisiz zamirler.',
      u: [
        '“Some-” olumlu cümlelerde ve tekliflerde; “any-” olumsuz cümlelerde ve sorularda; “no-” olumlu fiille olumsuz anlam vermek için; “every-” “herkes / her şey” anlamında kullanılır.',
        'Ekler: -one / -body (kişi), -thing (şey), -where (yer). Bu zamirler tekil fiil alır: “Everyone is here.”',
        'Tek cümlede iki olumsuzluk kullanılmaz: “I didn’t see anybody.” = “I saw nobody.” Olumlu cümlede “any-” = “herhangi biri”: “Anyone can learn this.”'
      ],
      tb: [
        { c: 'Tablo', h: ['', 'kişi', 'şey', 'yer'], r: [['some-', 'someone / somebody', 'something', 'somewhere'], ['any-', 'anyone / anybody', 'anything', 'anywhere'], ['no-', 'no one / nobody', 'nothing', 'nowhere'], ['every-', 'everyone / everybody', 'everything', 'everywhere']] }
      ],
      ex: ['Someone left their bag here.', 'Is there anything I can do?', 'I looked everywhere for my glasses.', 'Nobody knows the answer.', 'I didn’t buy anything at the market.', 'Would you like something to drink?'],
      m: [
        ['I didn’t see nobody.', 'I didn’t see anybody. / I saw nobody.', 'Çift olumsuzluk yok.'],
        ['Everybody are happy.', 'Everybody is happy.', 'Tekil fiil.'],
        ['Is there someone at home? (genel soru)', 'Is there anyone at home?', 'Soruda genellikle any-.']
      ],
      qs: [
        ['There’s ___ at the door. Can you open it?', ['anyone', 'someone', 'no one'], 1, 'Olumlu → someone.'],
        ['I can’t find my phone ___.', ['anywhere', 'somewhere', 'nowhere'], 0, 'Olumsuz → anywhere.'],
        ['___ was at the party. Even my grandma came!', ['Nobody', 'Everybody', 'Anybody'], 1, 'Herkes → everybody.'],
        ['I’m bored. There’s ___ to do here.', ['anything', 'nothing', 'something'], 1, 'Olumlu fiil + olumsuz anlam → nothing.'],
        ['Did ___ call me while I was out? (kimse)', 'anyone|anybody', 'Soru → anyone / anybody.'],
        ['Everyone ___ excited about the trip.', ['are', 'is', 'were being'], 1, 'Everyone tekil fiil alır.']
      ]
    },
    {
      id: 'b1-so-such', t: 'So / such; so … that, such … that', s: 'Vurgu ve sonuç bildirme.',
      u: [
        '“So” sıfat veya zarftan önce gelir: “so beautiful, so quickly”. “Such” (a/an) + (sıfat) + isimden önce gelir: “such a beautiful day, such nice people”.',
        'Sonuç bildirmek için “so … that” ve “such … that” kullanılır: “It was so cold that we stayed inside.”',
        '“So much / so many / so few / so little” miktarlarla kullanılır: “There were so many people!”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Örnek'], r: [['so + sıfat / zarf', 'The film was so boring.'], ['such a/an + (sıfat) + tekil isim', 'It was such a boring film.'], ['such + (sıfat) + çoğul / sayılamayan isim', 'They are such kind people. It was such good weather.'], ['so many / much + isim', 'I have so much work.'], ['so / such … that + sonuç', 'He spoke so fast that I couldn’t understand.']] }
      ],
      ex: ['You’re so kind!', 'It was such a long journey.', 'The coffee was so hot that I burned my tongue.', 'She had such a bad cold that she stayed in bed.', 'There were so many people that we couldn’t get in.', 'They have such beautiful children.'],
      m: [
        ['It was so a nice day.', 'It was such a nice day.', 'İsimden önce such.'],
        ['She is such clever.', 'She is so clever.', 'Sıfat tek başına → so.'],
        ['such many people', 'so many people', 'Many/much ile so.']
      ],
      qs: [
        ['It was ___ interesting book that I read it in one day.', ['so', 'such an', 'such'], 1, 'Such an + sıfat + tekil isim.'],
        ['The test was ___ difficult that nobody passed.', ['so', 'such', 'such a'], 0, 'Sıfat → so.'],
        ['They are ___ friendly neighbours.', ['so', 'such', 'such a'], 1, 'Çoğul isim → such.'],
        ['I’ve got ___ homework tonight!', ['so much', 'such much', 'so many'], 0, 'Sayılamayan → so much.'],
        ['It was ___ a hot day that we went swimming.', 'such', 'Such a + sıfat + isim.'],
        ['He drives ___ carefully.', ['such', 'so', 'such a'], 1, 'Zarf → so.']
      ]
    },
    {
      id: 'b1-future-continuous-perfect-intro', t: 'Future forms review (will, going to, present continuous, might)', s: 'Gelecek zaman yapılarını bağlama göre seçme.',
      u: [
        'Gelecekten söz ederken yapı seçimi anlama göre yapılır: kesin düzenleme (present continuous), niyet/kanıt (going to), anlık karar/tahmin/söz (will), olasılık (might / may), tarife (present simple).',
        'Zaman bağlaçlarından (when, as soon as, after, before, until) sonra gelecek anlamı için present simple kullanılır: “I’ll call you when I arrive.”',
        '“Be about to + V1” çok yakın gelecekte olacak bir şeyi anlatır: “Hurry, the train is about to leave.”'
      ],
      tb: [
        { c: 'Seçim rehberi', h: ['Anlam', 'Yapı', 'Örnek'], r: [['Kesin düzenleme', 'present continuous', 'I’m meeting Ali at 8.'], ['Niyet / plan', 'going to', 'I’m going to start a diet.'], ['Kanıta dayalı tahmin', 'going to', 'Look, it’s going to rain.'], ['Görüşe dayalı tahmin', 'will', 'I think you’ll like it.'], ['Anlık karar / teklif / söz', 'will', 'I’ll help you.'], ['Olasılık', 'might / may', 'I might go out later.'], ['Tarife', 'present simple', 'The class starts at 9.'], ['Çok yakın gelecek', 'be about to', 'The film is about to start.']] }
      ],
      ex: ['I’ll text you as soon as I get home.', 'We might go camping this weekend; it depends on the weather.', 'She’s having a baby in May.', 'The concert starts at 8 p.m.', 'Quick! The shop is about to close.', 'I’m going to apply for a scholarship.'],
      m: [
        ['I’ll call you when I will arrive.', 'I’ll call you when I arrive.', 'Zaman bağlacından sonra present simple.'],
        ['I meet my boss tomorrow at 10. (düzenleme)', 'I’m meeting my boss tomorrow at 10.', 'Düzenleme → present continuous.'],
        ['Maybe I will might come.', 'I might come.', 'Olasılık → might.']
      ],
      qs: [
        ['I’ll tell him the news as soon as he ___.', ['arrives', 'will arrive', 'is arriving'], 0, 'Zaman bağlacı + present simple.'],
        ['I’m not sure what to do tonight. I ___ watch a film.', ['might', 'am watching', 'am going'], 0, 'Belirsiz plan → might.'],
        ['Hurry up! The bus is ___ leave.', ['about to', 'going', 'will'], 0, 'Be about to.'],
        ['“The phone’s ringing.” — “I ___ answer it.”', ['’ll', '’m going to', '’m answering'], 0, 'Anlık karar → will.'],
        ['Wait here until I ___ (come) back.', 'come', 'Until + present simple.'],
        ['We ___ dinner with the Smiths on Friday; it’s all arranged.', ['have', 'are having', 'will have'], 1, 'Kesin düzenleme → present continuous.']
      ]
    }
  ]
};
