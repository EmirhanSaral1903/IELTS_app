/* =========================================================
   CEFR C1 — İleri seviye dilbilgisi
   (Konu biçimi için a1.js başlığına bakın.)
   ========================================================= */
export const C1 = {
  id: 'C1',
  name: 'C1 · İleri',
  desc: 'Devrik yapılar, vurgu cümleleri, resmî kipler, ileri koşullar ve akademik üslup.',
  topics: [
    {
      id: 'c1-inversion-negative', t: 'Inversion after negative & limiting adverbials', s: 'Never have I…, Not only…, Hardly… when, Only then…',
      u: [
        'Olumsuz veya kısıtlayıcı bir zarf cümlenin başına alındığında özne ile yardımcı fiil yer değiştirir (soru sırası). Bu yapı resmî, vurgulu ve yazı diline özgüdür.',
        'Yardımcı fiil yoksa do / does / did eklenir: “Rarely do we see such talent.”',
        '“Only” ile kurulan ifadelerde (only after, only when, only if, only by) devrik yapı ana cümlede olur: “Only when I got home did I realise I had lost my phone.”'
      ],
      tb: [
        { c: 'Yaygın yapılar', h: ['İfade', 'Örnek'], r: [
          ['Never (before)', 'Never have I seen such a beautiful sunset.'], ['Rarely / Seldom', 'Seldom does she complain.'],
          ['Not only … but (also)', 'Not only did he win, but he also broke the record.'], ['Hardly / Scarcely … when', 'Hardly had we arrived when it started to rain.'],
          ['No sooner … than', 'No sooner had I sat down than the phone rang.'], ['Under no circumstances', 'Under no circumstances should you open this door.'],
          ['At no time', 'At no time did they inform us.'], ['Little', 'Little did she know what was about to happen.'],
          ['Not until', 'Not until the results were published did we relax.'], ['Only + zaman/koşul', 'Only then did I understand.']
        ] }
      ],
      ex: ['Not only is the city beautiful, but it is also affordable.', 'Rarely have scientists observed such behaviour.', 'No sooner had the film started than the power went off.', 'Under no circumstances are passengers allowed to smoke.', 'Little did they realise the danger they were in.', 'Only by working together can we solve this problem.'],
      m: [
        ['Never I have seen this.', 'Never have I seen this.', 'Olumsuz zarftan sonra devrik sıra.'],
        ['Not only he plays piano, but…', 'Not only does he play the piano, but…', 'Do/does/did eklenir.'],
        ['Only when I arrived I realised…', 'Only when I arrived did I realise…', 'Devrik yapı ana cümlede.']
      ],
      qs: [
        ['Never ___ such an amazing performance.', ['I have seen', 'have I seen', 'I saw'], 1, 'Never + devrik sıra.'],
        ['Hardly ___ the house when it began to snow.', ['we had left', 'had we left', 'did we leave'], 1, 'Hardly had … when.'],
        ['Not only ___ late, but she also forgot her notes.', ['she arrived', 'did she arrive', 'arrived she'], 1, 'Not only + did + özne.'],
        ['Only after the meeting ___ the truth.', ['I learned', 'did I learn', 'had learned I'], 1, 'Devrik yapı ana cümlede.'],
        ['No sooner had he finished his speech ___ the audience applauded. (tek kelime)', 'than', 'No sooner … than.']
      ]
    },
    {
      id: 'c1-cleft', t: 'Cleft sentences (It is … that / What … is)', s: 'Cümlenin bir öğesini öne çıkararak vurgu yapma.',
      u: [
        'Cleft (yarık) cümleler, bilginin bir kısmını vurgulamak için cümleyi ikiye böler.',
        'It-cleft: “It + be + vurgulanan öğe + that/who + cümlenin geri kalanı”: “It was Mary who called you.” (John değil, Mary.)',
        'Wh-cleft (pseudo-cleft): “What + özne + fiil + be + vurgulanan öğe”: “What I need is a holiday.” Eylemi vurgulamak için: “What she did was (to) call the police.” Diğer kalıplar: The thing that…, The reason why…, All I want is…'
      ],
      tb: [
        { c: 'Dönüşümler', h: ['Normal cümle', 'Cleft cümle'], r: [
          ['Tom broke the window.', 'It was Tom who broke the window.'], ['I met her in Paris.', 'It was in Paris that I met her.'],
          ['I need more time.', 'What I need is more time.'], ['He left without saying goodbye.', 'What he did was leave without saying goodbye.'],
          ['I only want peace.', 'All I want is peace.'], ['The noise annoys me.', 'The thing that annoys me is the noise.'], ['I came to apologise.', 'The reason (why) I came is to apologise.']
        ] }
      ],
      ex: ['It was only last year that I started learning Spanish.', 'What surprised me most was her calm reaction.', 'It’s not the money that matters; it’s the principle.', 'What we should do is ask for advice.', 'All he ever talks about is football.', 'The place where we first met was a small café.'],
      m: [
        ['It was John which helped me.', 'It was John who helped me.', 'Kişi vurgulanırken who/that.'],
        ['What I need it is a break.', 'What I need is a break.', 'Fazladan “it” kullanılmaz.'],
        ['What she did was she called me.', 'What she did was (to) call me.', 'What … did + be + (to) V1.']
      ],
      qs: [
        ['___ was my sister who found the solution.', ['That', 'It', 'What'], 1, 'It-cleft.'],
        ['___ I really want is a quiet weekend.', ['That', 'It', 'What'], 2, 'Wh-cleft: What I want is…'],
        ['It was in 2015 ___ they got married.', ['which', 'that', 'when that'], 1, 'Zaman vurgusu: It was … that.'],
        ['What he did ___ resign immediately.', ['was', 'did', 'had'], 0, 'What he did was (to) + V1.'],
        ['___ I want is some peace and quiet. (tek kelime: “sadece”)', 'All', 'All I want is…']
      ]
    },
    {
      id: 'c1-reporting-passive', t: 'Impersonal & reporting passive (It is said that / is believed to have)', s: 'Kaynağı belirtmeden nesnel aktarım.',
      u: [
        'Akademik ve haber dilinde bir bilgiyi mesafeli aktarmak için reporting passive kullanılır. İki yapı vardır.',
        'Yapı 1: It + be + V3 (said, believed, thought, reported, known, expected) + that + cümle: “It is believed that the painting is genuine.”',
        'Yapı 2: Özne + be + V3 + to-infinitive: “The painting is believed to be genuine.” Geçmişe dair: to have + V3 (“He is thought to have left the country.”); süren eylem: to be + -ing (“She is said to be working on a new novel.”).'
      ],
      tb: [
        { c: 'Dönüşüm', h: ['It yapısı', 'Kişisel yapı', 'Zaman ilişkisi'], r: [
          ['It is said that he lives in Rome.', 'He is said to live in Rome.', 'Aynı zaman → to + V1'],
          ['It is believed that he lived in Rome.', 'He is believed to have lived in Rome.', 'Önceki zaman → to have + V3'],
          ['It is reported that they are negotiating.', 'They are reported to be negotiating.', 'Süren eylem → to be + -ing'],
          ['It was thought that the ship had sunk.', 'The ship was thought to have sunk.', 'Önceki zaman → to have + V3']
        ] }
      ],
      ex: ['It is widely accepted that exercise improves mental health.', 'The suspect is thought to be hiding abroad.', 'The castle is said to have been built in the 12th century.', 'It has been suggested that the policy should be reviewed.', 'Prices are expected to rise further next year.', 'The minister is reported to have resigned.'],
      m: [
        ['He is said that he is rich.', 'He is said to be rich. / It is said that he is rich.', 'İki yapı karıştırılmaz.'],
        ['She is believed to leave last week.', 'She is believed to have left last week.', 'Geçmiş eylem → to have + V3.'],
        ['It is known as the water boils at 100°C.', 'It is known that water boils at 100°C.', 'It + be + V3 + that.']
      ],
      qs: [
        ['The thief is believed ___ the country last night.', ['to leave', 'to have left', 'leaving'], 1, 'Geçmiş eylem → to have + V3.'],
        ['___ is said that the house is haunted.', ['There', 'It', 'This'], 1, 'It + be + said + that.'],
        ['The company is reported ___ new staff at the moment.', ['to hire', 'to be hiring', 'to have hired'], 1, 'Süren eylem → to be + -ing.'],
        ['The ruins are thought ___ over 3,000 years old.', ['being', 'to be', 'that are'], 1, 'Aynı zaman → to be.'],
        ['It is expected ___ the results will be announced tomorrow. (tek kelime)', 'that', 'It is expected that…']
      ]
    },
    {
      id: 'c1-subjunctive', t: 'Subjunctive & formal structures (insist that he be)', s: 'Resmî talep, öneri ve zorunluluk bildirirken yalın fiil.',
      u: [
        'Resmî İngilizcede bazı fiil, sıfat ve isimlerden sonra gelen “that” cümleciğinde fiil yalın hâlde kullanılır (tüm öznelerle, -s almadan): “The committee recommends that he be dismissed.”',
        'Tetikleyiciler: fiiller (suggest, recommend, insist, demand, request, propose, require), sıfatlar (essential, vital, important, necessary, imperative), isimler (the suggestion that, the requirement that).',
        'İngiliz İngilizcesinde “should + V1” de kullanılır: “They insisted that she should apply.” Olumsuz: “that he not be…”. Kalıplaşmış ifadeler: God save the Queen, Be that as it may, Suffice it to say.'
      ],
      tb: [
        { c: 'Yapı', h: ['Tetikleyici', 'Örnek'], r: [
          ['insist / demand that', 'She insisted that he apologise.'], ['recommend / suggest that', 'I suggest that the meeting be postponed.'],
          ['It is essential / vital that', 'It is essential that every student attend.'], ['It is imperative that', 'It is imperative that the data not be shared.'],
          ['should alternatifi (BrE)', 'They recommended that she should rest.']
        ] }
      ],
      ex: ['The doctor recommended that he stop smoking.', 'It is vital that the patient be kept warm.', 'The law requires that every driver carry a licence.', 'We demand that the decision be reversed.', 'It is important that she not miss the deadline.', 'Be that as it may, we must continue.'],
      m: [
        ['I suggest that he goes home.', 'I suggest that he go home. / …that he should go home.', 'Resmî subjunctive: yalın fiil.'],
        ['It is essential that she is present.', 'It is essential that she be present.', 'Be fiili yalın hâliyle.'],
        ['They insisted that he doesn’t leave.', 'They insisted that he not leave.', 'Olumsuz subjunctive: not + V1.']
      ],
      qs: [
        ['The manager insisted that every employee ___ the training.', ['attends', 'attend', 'attended'], 1, 'Subjunctive → yalın fiil.'],
        ['It is essential that the documents ___ signed by Friday.', ['are', 'be', 'were'], 1, 'Be (subjunctive).'],
        ['The committee recommended that the project ___ postponed.', ['be', 'is', 'will be'], 0, 'Recommend that + be.'],
        ['It is important that he ___ be late again.', ['doesn’t', 'not', 'won’t'], 1, 'Olumsuz subjunctive: not + V1.'],
        ['The law requires that each passenger ___ (wear) a seatbelt.', 'wear|should wear', 'Subjunctive: wear.']
      ]
    },
    {
      id: 'c1-advanced-conditionals', t: 'Advanced conditionals (inversion, but for, provided, supposing)', s: 'If yerine kullanılan resmî ve alternatif koşul yapıları.',
      u: [
        'Resmî dilde “if” atılıp devrik yapı kullanılabilir: Should + özne + V1 (first), Were + özne + to V1 / Were + özne (second), Had + özne + V3 (third). Olumsuzda kısaltma yapılmaz: “Had it not been for…”',
        'Alternatif bağlaçlar: provided / providing (that), as long as, on condition that (şartıyla); supposing / suppose, what if (varsayalım); unless (-medikçe); otherwise (aksi takdirde).',
        '“But for + isim” ve “If it weren’t / hadn’t been for + isim” = “… olmasaydı”: “But for your help, I would have failed.”'
      ],
      tb: [
        { c: 'Devrik koşul', h: ['If yapısı', 'Devrik yapı'], r: [
          ['If you should need help, call me.', 'Should you need help, call me.'], ['If I were rich, I would travel.', 'Were I rich, I would travel.'],
          ['If the government raised taxes, …', 'Were the government to raise taxes, …'], ['If I had known, I would have come.', 'Had I known, I would have come.'],
          ['If it hadn’t been for the rain, …', 'Had it not been for the rain, … / But for the rain, …']
        ] },
        { c: 'Alternatif bağlaçlar', h: ['Bağlaç', 'Anlam', 'Örnek'], r: [['provided (that) / as long as', 'şartıyla', 'You can go provided you finish your work.'], ['on condition that', 'şartıyla (resmî)', 'He was released on condition that he report weekly.'], ['supposing / what if', 'varsayalım', 'Supposing you lost your job, what would you do?'], ['otherwise', 'aksi hâlde', 'Leave now; otherwise you’ll be late.'], ['in case', 'ihtimaline karşı', 'Take a map in case you get lost.']] }
      ],
      ex: ['Should you have any questions, please contact us.', 'Were I in your position, I would accept the offer.', 'Had we left earlier, we would have avoided the traffic.', 'But for the doctor’s quick action, he would have died.', 'You can borrow my car as long as you drive carefully.', 'Supposing it rains tomorrow, will the event be cancelled?'],
      m: [
        ['Had I not knew…', 'Had I not known…', 'Had + V3.'],
        ['Hadn’t it been for you…', 'Had it not been for you…', 'Devrik olumsuzda kısaltma yok.'],
        ['Take an umbrella if it rains. (önlem anlamı)', 'Take an umbrella in case it rains.', 'Önlem → in case.']
      ],
      qs: [
        ['___ you require further assistance, please call our helpline.', ['If', 'Should', 'Were'], 1, 'Should + özne + V1.'],
        ['___ I known about the problem, I would have helped.', ['Had', 'Have', 'Should'], 0, 'Had + özne + V3.'],
        ['___ your support, the project would have failed.', ['Unless', 'But for', 'Provided'], 1, 'But for + isim.'],
        ['You can stay here ___ you keep the room tidy.', ['unless', 'provided that', 'otherwise'], 1, 'Şartıyla → provided that.'],
        ['___ it not been for the storm, the flight would have left on time. (tek kelime)', 'Had', 'Had it not been for…']
      ]
    },
    {
      id: 'c1-modal-nuances', t: 'Modal nuances (needn’t have vs didn’t need to, be bound to, might as well)', s: 'İnce anlam farkları olan modal ve yarı-modal yapılar.',
      u: [
        '“Didn’t need to + V1” = gerek yoktu (ve muhtemelen yapmadık). “Needn’t have + V3” = gerek yoktu ama yaptık: “I needn’t have cooked; they had already eaten.”',
        '“Be bound to / be sure to + V1” = kesinlikle olacak: “It’s bound to rain.” “Be likely / unlikely to” = olası / olası değil.',
        '“Might as well / may as well + V1” = başka iyi seçenek olmadığı için yapalım. “Could have + V3” = yapabilirdin (eleştiri): “You could have told me!” “Would rather + V1 / would rather + özne + past” = tercih.'
      ],
      tb: [
        { c: 'Karşılaştırmalar', h: ['Yapı', 'Anlam', 'Örnek'], r: [
          ['didn’t need to + V1', 'gerek yoktu (yapılmadı)', 'I didn’t need to wait; the bus came at once.'], ['needn’t have + V3', 'gerek yoktu (ama yapıldı)', 'You needn’t have paid; it was free.'],
          ['be bound to + V1', 'kesin olacak', 'She’s bound to find out.'], ['might / may as well + V1', 'en iyisi bu, yapalım', 'The bus has gone; we might as well walk.'],
          ['could have + V3', 'yapabilirdi (eleştiri / olasılık)', 'You could have warned me!'], ['would rather + özne + past', 'başkasının yapmasını tercih', 'I’d rather you didn’t smoke here.'],
          ['be supposed to + V1', 'beklenen / kural', 'You’re supposed to wear a helmet.']
        ] }
      ],
      ex: ['We needn’t have hurried; the train was delayed.', 'I didn’t need to buy a ticket because my friend had a spare one.', 'With his talent, he’s bound to succeed.', 'There’s nothing on TV, so we may as well go to bed.', 'I’d rather you didn’t tell anyone.', 'You were supposed to be here an hour ago!'],
      m: [
        ['I needn’t to go.', 'I needn’t go. / I don’t need to go.', 'Modal needn’t + yalın fiil.'],
        ['I’d rather you don’t come.', 'I’d rather you didn’t come.', 'Would rather + özne + past.'],
        ['He is bound to winning.', 'He is bound to win.', 'Bound to + V1.']
      ],
      qs: [
        ['We ___ taken a taxi; the hotel was just around the corner.', ['didn’t need to', 'needn’t have', 'mustn’t have'], 1, 'Yapıldı ama gereksizdi.'],
        ['The shop is closed. We ___ go home.', ['might as well', 'are bound to', 'needn’t have'], 0, 'Başka seçenek yok → might as well.'],
        ['Don’t worry, she’s ___ to call you back.', ['bound', 'supposed', 'rather'], 0, 'Kesin → bound to.'],
        ['I’d rather you ___ the windows open at night.', ['don’t leave', 'didn’t leave', 'not leave'], 1, 'Would rather + özne + past.'],
        ['You ___ (could / tell) me earlier! Now it’s too late.', 'could have told', 'Eleştiri → could have + V3.']
      ]
    },
    {
      id: 'c1-emphasis', t: 'Emphasis (emphatic do, auxiliary stress, the very, -self)', s: 'Vurgu ve duygu yoğunluğu katan dilbilgisi araçları.',
      u: [
        'Olumlu cümlede do / does / did eklenerek karşıt bir beklentiye vurgu yapılır: “I do like your dress!”, “He did call you, I promise.” Emir cümlesinde: “Do sit down.”',
        'Dönüşlü zamirler vurgu için kullanılabilir: “The president himself attended.” Ekstra sözcükler: the very (tam da), at all, whatsoever, by far, such, so.',
        'Vurgu yapıları: “What on earth…?”, “Why ever…?”, ikilemeler (“They talked and talked.”), sıfat tekrarı (“a long, long time”).'
      ],
      tb: [
        { c: 'Araçlar', h: ['Araç', 'Örnek'], r: [
          ['emphatic do', 'I do understand your concerns.'], ['emphatic did (geçmiş)', 'She did send the email; check your spam folder.'],
          ['-self (vurgu)', 'I painted the house myself.'], ['the very + isim', 'That’s the very book I was looking for.'],
          ['at all / whatsoever', 'I have no idea whatsoever.'], ['by far + superlative', 'It’s by far the best option.'], ['on earth / ever', 'What on earth are you doing?']
        ] }
      ],
      ex: ['I don’t eat much meat, but I do eat fish.', 'Do be careful on the icy roads.', 'The manager herself came to apologise.', 'At that very moment, the lights went out.', 'There’s no evidence at all to support his claim.', 'Why ever did you agree to that?'],
      m: [
        ['I do likes it.', 'I do like it.', 'Emphatic do + yalın fiil.'],
        ['She did called you.', 'She did call you.', 'Did + yalın fiil.'],
        ['It’s by far better.', 'It’s far better. / It’s by far the best.', 'By far genelde superlative ile.']
      ],
      qs: [
        ['“You never listen to me!” — “I ___ listen to you!”', ['am', 'do', 'did to'], 1, 'Emphatic do.'],
        ['He ___ apologise, but she didn’t accept it.', ['did', 'was', 'had'], 0, 'Geçmiş vurgu → did + V1.'],
        ['This is ___ the most difficult exam I’ve ever taken.', ['very', 'by far', 'so'], 1, 'By far + superlative.'],
        ['She found the ___ ring she had lost years ago.', ['very', 'by far', 'such'], 0, 'The very + isim.'],
        ['The CEO ___ (kendisi) answered my email.', 'himself|herself', 'Vurgu için dönüşlü zamir.']
      ]
    },
    {
      id: 'c1-future-in-past', t: 'Future in the past (was going to, was to, was about to)', s: 'Geçmişten bakınca gelecek olan olaylar.',
      u: [
        'Geçmişteki bir andan bakıldığında “gelecek” olan şeyler için gelecek yapılarının geçmiş biçimleri kullanılır.',
        '“Was / were going to + V1” gerçekleşmeyen planlar için çok yaygındır: “I was going to call you, but I forgot.” “Would + V1” geçmişten bakılan tahmin: “I knew she would win.”',
        '“Was / were to + V1” resmî anlatımda kader veya plan: “He was to become president ten years later.” Gerçekleşmeyen plan: “was to have + V3”. “Was about to + V1” = tam yapmak üzereydi.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Anlam', 'Örnek'], r: [
          ['was going to + V1', 'plan / niyet (çoğu zaman gerçekleşmedi)', 'We were going to travel, but we ran out of money.'], ['would + V1', 'geçmişten bakılan gelecek', 'He promised he would help.'],
          ['was / were to + V1', 'resmî plan / kader', 'The meeting was to take place at noon.'], ['was to have + V3', 'gerçekleşmeyen resmî plan', 'She was to have opened the show, but she fell ill.'],
          ['was about to + V1', 'tam yapmak üzereydi', 'I was about to leave when you called.'], ['was on the point of + -ing', 'tam … üzereydi', 'They were on the point of giving up.']
        ] }
      ],
      ex: ['I was going to email you, but my laptop crashed.', 'Little did they know that they were to meet again twenty years later.', 'She said she would be home by six.', 'The bridge was to have been finished in 2020.', 'We were about to give up when we found the answer.', 'I thought it would rain, so I took an umbrella.'],
      m: [
        ['I will call you yesterday but I forgot.', 'I was going to call you yesterday, but I forgot.', 'Geçmişteki plan → was going to.'],
        ['He said he will come.', 'He said he would come.', 'Geçmişten bakılan gelecek → would.'],
        ['I was about leaving.', 'I was about to leave.', 'Be about to + V1.']
      ],
      qs: [
        ['I ___ buy you a present, but the shop was closed.', ['will', 'was going to', 'am going to'], 1, 'Gerçekleşmeyen plan.'],
        ['She was ___ to leave when the phone rang.', ['about', 'going', 'bound'], 0, 'Was about to.'],
        ['In 1990 he moved to London, where he ___ meet his future wife.', ['was to', 'will', 'is to'], 0, 'Kader/sonraki olay → was to.'],
        ['I knew you ___ like this film.', ['will', 'would', 'are going'], 1, 'Geçmişten bakılan tahmin → would.'],
        ['The minister was to ___ (give) a speech, but it was cancelled. (gerçekleşmeyen)', 'have given', 'Was to have + V3.']
      ]
    },
    {
      id: 'c1-nominalisation', t: 'Nominalisation & noun phrases', s: 'Fiil ve sıfatları isme çevirerek akademik yoğunluk sağlama.',
      u: [
        'Nominalisation, eylem ve nitelikleri isim öbeklerine dönüştürür. Akademik metinlerde nesnelliği ve bilgi yoğunluğunu artırır: “The government decided to raise taxes.” → “The government’s decision to raise taxes…”',
        'İsim öbekleri ön ve son niteleyicilerle zenginleşir: “a significant increase in the number of international students”.',
        'Dönüştürürken eşlik eden fiil ve edat değişir: increase → an increase in, reduce → a reduction in, fail → a failure to, depend → dependence on.'
      ],
      tb: [
        { c: 'Dönüşümler', h: ['Fiil / sıfat cümlesi', 'İsimleştirilmiş'], r: [
          ['Unemployment rose sharply.', 'There was a sharp rise in unemployment.'], ['Because the population is ageing…', 'Because of the ageing of the population… / Due to population ageing…'],
          ['They analysed the data carefully.', 'A careful analysis of the data…'], ['The city expanded rapidly, so traffic got worse.', 'The rapid expansion of the city led to a deterioration in traffic.'],
          ['People are not aware of the risks.', 'There is a lack of awareness of the risks.']
        ] },
        { c: 'İsim + edat eşleşmeleri', h: ['İsim', 'Edat'], r: [['increase / decrease / rise / fall', 'in'], ['effect / impact / influence', 'on'], ['reason / need / demand', 'for'], ['solution / approach / access', 'to'], ['awareness / knowledge / lack', 'of']] }
      ],
      ex: ['The introduction of the new law resulted in a reduction in crime.', 'There has been growing concern about the impact of social media on teenagers.', 'The failure to act quickly worsened the crisis.', 'Increased investment in public transport would reduce congestion.', 'The development of renewable energy is essential.', 'A lack of affordable housing has forced many families to leave the city.'],
      m: [
        ['an increase of crime', 'an increase in crime', 'Increase in + isim.'],
        ['the impact to the environment', 'the impact on the environment', 'Impact on.'],
        ['The decide of the government', 'The decision of the government / The government’s decision', 'İsim biçimi: decision.']
      ],
      qs: [
        ['There has been a significant ___ in the number of tourists.', ['increase', 'increasing', 'increased'], 0, 'Article + adj + isim.'],
        ['Social media has a strong influence ___ young people.', ['to', 'on', 'for'], 1, 'Influence on.'],
        ['“The city grew rapidly.” → “The rapid ___ of the city…”', ['grow', 'growth', 'growing'], 1, 'Grow → growth.'],
        ['There is a growing demand ___ online courses.', ['of', 'for', 'in'], 1, 'Demand for.'],
        ['“They failed to respond.” → “Their ___ to respond…”', 'failure', 'Fail → failure.']
      ]
    },
    {
      id: 'c1-ellipsis-substitution', t: 'Ellipsis & substitution (so, not, do so, one)', s: 'Tekrardan kaçınmak için kelime atma ve yerine koyma.',
      u: [
        'Substitution: tekrar eden ifadenin yerine kısa bir sözcük konur. “One / ones” isimlerin, “do / do so” fiil öbeklerinin, “so / not” cümleciklerin yerine geçer: “I think so.”, “I hope not.”',
        'Ellipsis: anlam açıkken kelimeler atılır. Yardımcı fiil tekrar edilir, geri kalan atılır: “She can speak French and I can too.” “to”dan sonra fiil atılabilir: “I didn’t want to go, but I had to.”',
        '“So / neither + yardımcı fiil + özne” ile katılma: “I love jazz.” — “So do I.” / “I can’t swim.” — “Neither can I.”'
      ],
      tb: [
        { c: 'Araçlar', h: ['Araç', 'Yerini tuttuğu', 'Örnek'], r: [
          ['one / ones', 'sayılabilir isim', 'I don’t like the red shirt; I prefer the blue one.'], ['do / do so', 'fiil öbeği', 'He promised to call, and he did so.'],
          ['so / not', 'cümlecik (think, hope, believe, expect, suppose, be afraid)', 'Is it going to rain? — I hope not.'],
          ['yardımcı fiil', 'fiil öbeği', 'I haven’t finished, but Sarah has.'], ['to (infinitive ellipsis)', 'tekrar eden fiil', 'You can come if you want to.'],
          ['So / Neither + aux + özne', 'katılma', 'I’m tired. — So am I.']
        ] }
      ],
      ex: ['“Will she come?” — “I expect so.”', '“Is he coming?” — “I’m afraid not.”', 'These shoes are too small; I need bigger ones.', 'She said she would finish the report, and she did.', 'He doesn’t eat meat, and neither does his wife.', 'I’d like to help, but I’m not able to.'],
      m: [
        ['I think it.', 'I think so.', 'Cümlecik yerine so.'],
        ['I don’t hope so.', 'I hope not.', 'Hope ile olumsuz: I hope not.'],
        ['I can’t swim. — Neither I can.', 'Neither can I.', 'Devrik sıra: Neither + aux + özne.']
      ],
      qs: [
        ['“Is the shop open on Sunday?” — “I don’t think ___.”', ['it', 'so', 'not'], 1, 'I don’t think so.'],
        ['“Will it rain tomorrow?” — “I hope ___.” (yağmasın)', ['not', 'no', 'don’t'], 0, 'I hope not.'],
        ['This phone is old. I need a new ___.', ['it', 'one', 'ones'], 1, 'Tekil isim yerine one.'],
        ['“I’ve never been to Japan.” — “Neither ___ I.”', ['have', 'do', 'am'], 0, 'Present perfect → have.'],
        ['I wanted to go, but I wasn’t able ___. (tek kelime)', 'to', 'Infinitive ellipsis.']
      ]
    },
    {
      id: 'c1-hedging', t: 'Hedging & distancing (seem to, tend to, it appears that)', s: 'Akademik temkin ve kesinliği ayarlama.',
      u: [
        'Akademik yazıda iddialar genellikle temkinli (hedged) ifade edilir; bu, okuyucuya karşı dürüstlük ve bilimsel tutum göstergesidir. IELTS Writing Task 2’de görüşü yumuşatmak için de idealdir.',
        'Araçlar: modal fiiller (may, might, could), fiiller (seem, appear, tend, suggest, indicate), zarflar (possibly, arguably, largely, to some extent), sıfatlar (likely, possible), mesafe yapıları (It would appear that…, There is evidence to suggest that…).',
        '“Seem / appear + to-infinitive” biçimleri: seem to be, seem to have + V3, appear to be + -ing.'
      ],
      tb: [
        { c: 'Kesinlikten temkine', h: ['Kesin', 'Temkinli'], r: [
          ['Social media causes depression.', 'Social media may contribute to depression.'], ['This proves that…', 'This suggests / indicates that…'],
          ['People prefer cities.', 'People tend to prefer cities.'], ['The policy failed.', 'The policy appears to have failed.'],
          ['It is true that…', 'It could be argued that… / It would appear that…'], ['All experts agree.', 'Most experts would agree.']
        ] }
      ],
      ex: ['There seems to be a link between diet and memory.', 'Young people tend to rely heavily on smartphones.', 'The results appear to support the hypothesis.', 'It would seem that the original plan was too ambitious.', 'This is arguably the most important issue facing cities today.', 'To some extent, the problem lies in poor planning.'],
      m: [
        ['It seems that the data to be wrong.', 'It seems that the data is wrong. / The data seems to be wrong.', 'İki yapı karıştırılmaz.'],
        ['He appears to leave already.', 'He appears to have left already.', 'Önceki eylem → to have + V3.'],
        ['People are tending to live longer.', 'People tend to live longer.', 'Tend genelde basit zamanda.']
      ],
      qs: [
        ['The new drug ___ to be effective in early trials.', ['seems', 'is seem', 'seeming'], 0, 'Seem + to be.'],
        ['The evidence ___ that the climate is changing faster than expected.', ['proves definitely', 'suggests', 'is suggest'], 1, 'Temkinli fiil → suggests.'],
        ['The company appears ___ its targets last year.', ['to miss', 'to have missed', 'missing'], 1, 'Önceki zaman → to have + V3.'],
        ['Teenagers ___ to spend more time online than adults.', ['tend', 'are tend', 'tending'], 0, 'Tend to + V1.'],
        ['It could be ___ that tourism does more harm than good. (fiil)', 'argued', 'It could be argued that…']
      ]
    },
    {
      id: 'c1-advanced-relatives', t: 'Advanced relative structures (whereby, in which, whoever, whatever)', s: 'Edatlı ilgi zamirleri ve -ever zamirleri.',
      u: [
        'Resmî dilde edat ilgi zamirinin önüne alınır: “the person to whom I spoke”, “the extent to which”, “the conditions under which”. Gündelik dilde edat sona gelir: “the person I spoke to”.',
        '“Whereby” = by which / through which (bir sistem, yöntem): “a system whereby students can borrow laptops”.',
        '“Whoever / whatever / whichever / wherever / whenever” = kim/ne/hangi … olursa olsun ya da … olan kişi/şey: “Whoever wins will get a prize.”, “Take whatever you need.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Örnek'], r: [
          ['edat + whom', 'The colleague with whom I share an office is on leave.'], ['edat + which', 'This is the issue about which we disagree.'],
          ['the extent to which', 'It is unclear to what extent the policy has worked.'], ['whereby', 'They introduced a scheme whereby employees can work from home.'],
          ['whoever / whatever', 'Whatever you decide, I’ll support you.'], ['whichever', 'Choose whichever option suits you best.'], ['what (= the thing that)', 'What she said surprised me.']
        ] }
      ],
      ex: ['The speed at which technology changes is remarkable.', 'The method by which the data were collected is described below.', 'Whoever left the door open should close it.', 'You can sit wherever you like.', 'He has two sons, neither of whom lives at home.', 'The government launched a programme whereby small businesses receive grants.'],
      m: [
        ['The man to who I spoke…', 'The man to whom I spoke…', 'Edattan sonra whom.'],
        ['The house in where I grew up…', 'The house in which / where I grew up…', '“In where” yanlış.'],
        ['Which you decide is fine.', 'Whatever you decide is fine.', '“Ne olursa olsun” → whatever.']
      ],
      qs: [
        ['The person ___ I addressed the letter never replied.', ['to who', 'to whom', 'whom to'], 1, 'Edat + whom.'],
        ['It is a process ___ waste is turned into energy.', ['whereby', 'whereas', 'wherever'], 0, 'Whereby = by which.'],
        ['___ arrives first should turn on the lights.', ['Whoever', 'Whatever', 'Who'], 0, 'Kim olursa → whoever.'],
        ['It is difficult to know the extent to ___ the law has helped.', ['that', 'which', 'what'], 1, 'The extent to which.'],
        ['You can order ___ you like from the menu. (ne istersen)', 'whatever', 'Whatever.']
      ]
    }
  ]
};
