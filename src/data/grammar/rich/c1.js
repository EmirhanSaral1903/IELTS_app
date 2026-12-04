/* =========================================================
   C1 ZENGİN ANLATIM KATMANI
   Alanlar: lg, wn, f, x (G · A · W1 · W2 · R), c, mx
   ========================================================= */
export const RICH_C1 = {
  'c1-inversion-negative': {
    lg: 'Olumsuz veya sınırlayıcı bir zarf cümle başına alındığında (Never, Rarely, Not only, Little, Under no circumstances, Only when…), özne ile yardımcı fiil soru cümlesindeki gibi yer değiştirir. Bu devrik yapı vurgu ve resmiyet katar; akademik yazıda ve konuşmalarda dikkat çekici bir üslup aracıdır. Task 2’de bir makalede bir-iki kez doğru kullanılması Grammatical Range’i belirgin biçimde yükseltir; aşırı kullanımı ise yapay görünür. Yardımcı fiil yoksa do / does / did eklenir.',
    wn: ['Vurgulu olumsuzluk: Never have I seen such a mess.', 'Ekleme vurgusu: Not only is it cheap, but it is also fast.', 'Zaman vurgusu: No sooner had we arrived than it started to rain.', 'Koşul / kısıtlama: Only by working together can we solve this.'],
    f: [
      ['Never / Rarely / Seldom', 'Zarf + yardımcı fiil + özne + fiil', 'Rarely do governments admit their mistakes.'],
      ['Not only … but also', 'Not only + yardımcı + özne + fiil, but + özne + also + fiil', 'Not only does cycling reduce pollution, but it also improves health.'],
      ['No sooner / Hardly', 'No sooner had + özne + V3 + than / Hardly had … when', 'Hardly had the law been passed when protests began.'],
      ['Only + zaman / yol', 'Only when / Only after / Only by + …, yardımcı + özne + fiil', 'Only when prices rise do people change their habits.'],
      ['Under no circumstances / At no time', '+ yardımcı + özne + fiil', 'Under no circumstances should children be left alone.']
    ],
    x: [
      ['G', 'Never have I eaten such delicious food.'],
      ['A', 'Seldom has a single discovery had such a profound effect on medicine.'],
      ['W2', 'Not only does tourism create jobs, but it also encourages cultural exchange.'],
      ['W2', 'Only by investing in education can developing countries break the cycle of poverty.'],
      ['W2', 'At no time should economic growth come at the expense of public health.'],
      ['R', 'No sooner had the treaty been signed than fighting broke out again.']
    ],
    c: [
      { t: 'Normal vs devrik', h: ['Normal sıra', 'Devrik (vurgulu)'], r: [['I have never seen such waste.', 'Never have I seen such waste.'], ['People rarely question this.', 'Rarely do people question this.'], ['We can solve it only by cooperation.', 'Only by cooperation can we solve it.'], ['It is not only cheap but also fast.', 'Not only is it cheap, but it is also fast.']], k: 'Devrik yapı yalnızca olumsuz / sınırlayıcı zarf cümle BAŞINDA olduğunda kurulur.' },
      { t: '“Only” konumu', h: ['Cümle', 'Devrik mi?'], r: [['Only then did I understand.', 'Evet (Only + zaman başta)'], ['Only Ali understood.', 'Hayır (Only özneyi niteliyor)']], k: '“Only” özneyi niteliyorsa devrik yapı olmaz.' }
    ],
    mx: [
      ['Not only it is cheap, but also it is fast.', 'Not only is it cheap, but it is also fast.', 'Devrik yapı unutulmuş.'],
      ['Rarely people admit their mistakes.', 'Rarely do people admit their mistakes.', 'Yardımcı fiil “do” gerekir.'],
      ['No sooner had we left when it rained.', 'No sooner had we left than it rained.', '“No sooner … than”, “Hardly … when”.']
    ]
  },
  'c1-cleft': {
    lg: 'Cleft (bölünmüş) cümleler, bilginin bir kısmını öne çıkarıp vurgulamak için cümleyi ikiye böler. “It is / was + vurgulanan öğe + that / who …” (it-cleft) yeni veya karşıt bilgiyi vurgular: “It was the government that caused the crisis (not the banks).” “What + cümle + is / was + vurgulanan öğe” (wh-cleft) dinleyiciyi ana noktaya hazırlar: “What concerns me most is the cost.” Task 2’de argümanın odağını netleştirir ve Coherence’ı güçlendirir.',
    wn: ['Karşıtlık / düzeltme: It is not money but time that people lack.', 'Ana noktayı öne çıkarma: What matters most is consistency.', 'Sebep vurgusu: It was only after 2010 that cycling became popular.', 'Task 2 tez cümlesi: What I would argue is that…'],
    f: [
      ['It-cleft', 'It is / was + vurgulanan + that / who + cümlenin geri kalanı', 'It is young people who suffer most.'],
      ['Wh-cleft', 'What + özne + fiil + is / was + vurgulanan', 'What the data shows is a clear decline.'],
      ['Ters wh-cleft', 'Vurgulanan + is / was + what …', 'Education is what reduces inequality in the long term.'],
      ['All / The thing / The reason', 'All / The only thing / The reason (why) + … + is', 'The reason why cycling grew is that cities built bike lanes.'],
      ['Olumsuz / karşıt', 'It is not X but Y that…', 'It is not technology itself but how we use it that matters.']
    ],
    x: [
      ['G', 'It was my sister who told me the news, not my brother.'],
      ['A', 'What distinguishes humans from other primates is the capacity for complex language.'],
      ['W1', 'It was not until 2015 that train use overtook bus use.'],
      ['W2', 'What many people fail to realise is that fast fashion has a huge environmental cost.'],
      ['W2', 'It is the responsibility of governments, rather than individuals, to regulate pollution.'],
      ['R', 'It was this discovery that finally explained the bird’s migration route.']
    ],
    c: [
      { t: 'It-cleft vs wh-cleft', h: ['', 'It-cleft', 'Wh-cleft'], r: [['Odak', 'Bir öğeyi (kişi, zaman, sebep) diğerlerine karşı vurgular', 'Bir fikri hazırlayıp sona yerleştirir'], ['Örnek', 'It was in 2010 that prices peaked.', 'What happened in 2010 was that prices peaked.'], ['Tipik kullanım', 'Düzeltme, karşıtlık', 'Tez, ana nokta']], k: 'Kimin/neyin olduğunu vurgularken it-cleft; ne olduğunu açıklarken wh-cleft.' }
    ],
    mx: [
      ['It is the young people that they suffer most.', 'It is young people who suffer most.', 'Özne tekrar edilmez; kişiler için “who”.'],
      ['What I need it is more time.', 'What I need is more time.', 'Wh-cleft’te gereksiz zamir yok.'],
      ['It was not until 2015 when train use rose.', 'It was not until 2015 that train use rose.', '“It was not until … that” kalıbı.']
    ]
  },
  'c1-reporting-passive': {
    lg: 'Kişisel olmayan (impersonal) edilgen yapılar, bir bilginin kaynağını belirtmeden yaygın bir inanç, iddia veya tahmini aktarır: “It is believed that…”, “He is said to be…”. Akademik ve gazetecilik dilinin temel bir aracıdır: bilgiyi nesnel, mesafeli ve temkinli sunar. Geçmişe ait bilgi için “to have + V3” kullanılır: “The city is thought to have been founded in 600 BC.” Reading pasajlarında çok sık görülür; Task 2’de genel görüşleri aktarırken “It is widely believed that…” Band 7+ bir yapıdır.',
    wn: ['Yaygın inanç: It is widely believed that…', 'Raporlanan bilgi: The suspect is said to be dangerous.', 'Tarihsel tahmin: The temple is thought to have been built in the 5th century.', 'Bilimsel tahmin: Prices are expected to rise.'],
    f: [
      ['It + passive + that', 'It is said / believed / thought / known / estimated + that + cümle', 'It is estimated that 40% of food is wasted.'],
      ['Özne + passive + to V1 (şimdi)', 'Özne + is / are + said / believed + to + V1', 'Exercise is known to reduce stress.'],
      ['Özne + passive + to be V-ing', 'Özne + is said + to be + V-ing (süren)', 'The company is reported to be planning job cuts.'],
      ['Özne + passive + to have V3 (geçmiş)', 'Özne + is / was + thought + to have + V3', 'The fire is believed to have started in the kitchen.'],
      ['There + passive + to be', 'There is / are + said / thought + to be + isim', 'There are thought to be over a million species of insects.']
    ],
    x: [
      ['G', 'The new restaurant is said to be excellent.'],
      ['A', 'Sleep is known to play a crucial role in memory consolidation.'],
      ['W2', 'It is widely accepted that a balanced diet improves concentration.'],
      ['W2', 'Social media is often thought to contribute to anxiety among teenagers.'],
      ['R', 'The manuscript is believed to have been written by a monk in the 12th century.'],
      ['R', 'There are estimated to be fewer than 4,000 tigers left in the wild.']
    ],
    c: [
      { t: 'İki yapının dönüşümü', h: ['It + passive + that', 'Özne + passive + to'], r: [['It is said that he is rich.', 'He is said to be rich.'], ['It is believed that the city was founded in 600 BC.', 'The city is believed to have been founded in 600 BC.'], ['It is reported that they are negotiating.', 'They are reported to be negotiating.']], k: 'Bilgi geçmişe aitse “to have + V3”, süren bir eylemse “to be + V-ing”.' },
      { t: 'Kesinlik derecesi', h: ['Fiil', 'Ton'], r: [['It is known that…', 'kanıtlanmış'], ['It is believed / thought that…', 'yaygın inanç'], ['It is claimed / alleged that…', 'tartışmalı, mesafeli'], ['It is estimated / expected that…', 'tahmin']], k: 'Fiil seçimi bilgiye ne kadar güvendiğini gösterir.' }
    ],
    mx: [
      ['The city is believed to be founded in 600 BC.', 'The city is believed to have been founded in 600 BC.', 'Geçmiş edilgen olay: to have been + V3.'],
      ['He is said that he is rich.', 'He is said to be rich. / It is said that he is rich.', 'İki yapı karıştırılmaz.'],
      ['People are known to living longer.', 'People are known to be living longer.', '“to” sonrası “be + V-ing”.']
    ]
  },
  'c1-subjunctive': {
    lg: 'Subjunctive (dilek kipi), resmi İngilizcede istek, öneri ve zorunluluk bildiren fiil ve sıfatlardan sonra gelen “that” cümleciğinde fiilin YALIN halinin kullanılmasıdır: “I suggest that he be informed.” Özne üçüncü tekil olsa da -s eklenmez ve “be” çekimlenmez. İngiliz İngilizcesinde “should + V1” alternatifi de kabul edilir. Task 2 öneri cümlelerinde (It is essential that every child have access to…) son derece resmi ve akademik bir ton yaratır; doğru kullanıldığında Band 8 düzeyinin işaretidir.',
    wn: ['Öneri ve talep fiilleri: suggest, recommend, insist, demand, propose, request + that.', 'Zorunluluk sıfatları: essential, vital, crucial, imperative, important + that.', 'Kalıplaşmış ifadeler: Long live the king. If need be…', 'Task 2 resmi öneri cümleleri.'],
    f: [
      ['Fiil + that + yalın fiil', 'suggest / recommend / insist / demand / propose + that + özne + V1', 'Experts recommend that every adult exercise daily.'],
      ['Sıfat + that + yalın fiil', 'It is essential / vital / crucial / imperative + that + özne + V1', 'It is vital that the law be enforced.'],
      ['Olumsuz', 'that + özne + not + V1', 'The doctor insisted that he not return to work.'],
      ['Edilgen', 'that + özne + be + V3', 'The committee proposed that the fee be abolished.'],
      ['İngiliz alternatifi', 'that + özne + should + V1', 'They recommended that she should rest.']
    ],
    x: [
      ['G', 'My parents insisted that I be home by midnight.'],
      ['A', 'The ethics board required that all participants give written consent.'],
      ['W2', 'It is essential that every child have access to free, high-quality education.'],
      ['W2', 'I would recommend that governments impose a tax on sugary drinks.'],
      ['W2', 'It is crucial that this issue not be ignored any longer.'],
      ['R', 'The report demanded that the factory be closed immediately.']
    ],
    c: [
      { t: 'Normal çekim vs subjunctive', h: ['Normal', 'Subjunctive'], r: [['He arrives on time.', 'It is vital that he arrive on time.'], ['She is informed.', 'I suggest that she be informed.'], ['He doesn’t smoke.', 'The doctor insisted that he not smoke.']], k: 'Subjunctive cümlede “-s” yok, “be” çekimlenmez, “do” ile olumsuz yapılmaz.' }
    ],
    mx: [
      ['I suggest him to go.', 'I suggest that he go. / I suggest that he should go.', '“suggest” + that + yalın fiil.'],
      ['It is important that every student has a laptop.', 'It is important that every student have a laptop.', 'Resmi subjunctive: yalın fiil (has kabul edilir ama daha az resmi).'],
      ['They demanded that the law is changed.', 'They demanded that the law be changed.', 'Edilgen subjunctive “be + V3”.']
    ]
  },
  'c1-advanced-conditionals': {
    lg: 'İleri koşul yapıları “if” dışındaki bağlaçlarla ve devrik biçimlerle koşul kurar. Devrik koşullar “if”i atar ve yardımcı fiili başa alır: “Should you need help, call me” (= If you should need), “Were the tax abolished, …” (= If the tax were), “Had I known, …” (= If I had known). “Provided / providing (that), as long as, on condition that” koşulu sınırlar; “but for / without” bir şeyin yokluğunu; “supposing / suppose, what if” varsayım; “otherwise” ise koşulun gerçekleşmemesinin sonucunu anlatır. Task 2’de resmi ve çeşitli bir üslup sağlar.',
    wn: ['Resmi devrik koşul: Should you require assistance, please contact us.', 'Sınırlı koşul: Provided that funding is available, the project will continue.', 'Yokluk koşulu: But for the volunteers, the event would have failed.', 'Varsayım: Supposing the economy collapsed, what would happen?'],
    f: [
      ['Should-inversion (1. tip)', 'Should + özne + V1, …', 'Should prices continue to rise, demand will fall.'],
      ['Were-inversion (2. tip)', 'Were + özne + to V1 / sıfat / isim, …', 'Were governments to ban cars, cities would be quieter.'],
      ['Had-inversion (3. tip)', 'Had + özne + V3, …', 'Had the dam been maintained, it would not have failed.'],
      ['provided / as long as / on condition that', '+ present (gelecek anlamında)', 'Provided that taxes are used wisely, people accept them.'],
      ['but for / without', 'But for / Without + isim, would (have) …', 'Without the internet, remote work would be impossible.'],
      ['otherwise', 'Cümle; otherwise, sonuç', 'We must act now; otherwise, the damage will be irreversible.']
    ],
    x: [
      ['G', 'Should you have any questions, feel free to ask.'],
      ['A', 'But for the discovery of penicillin, millions more would have died of infection.'],
      ['W2', 'Were university education free, more talented students from poor families would attend.'],
      ['W2', 'Renewable energy can meet our needs, provided that sufficient investment is made.'],
      ['W2', 'Governments must regulate social media; otherwise, misinformation will continue to spread.'],
      ['R', 'Had the expedition carried more supplies, it might have reached the coast.']
    ],
    c: [
      { t: '“if” vs devrik koşul', h: ['if', 'Devrik'], r: [['If you should need help…', 'Should you need help…'], ['If the tax were abolished…', 'Were the tax abolished…'], ['If I had known…', 'Had I known…'], ['If it were not for…', 'Were it not for…']], k: 'Devrik koşulda olumsuz kısaltma yapılmaz: ✗ Hadn’t I known → ✓ Had I not known.' },
      { t: 'Koşul bağlaçlarının anlamları', h: ['Bağlaç', 'Anlam'], r: [['unless', 'eğer … değilse'], ['provided / providing / as long as', 'yalnızca şu şartla'], ['in case', 'ihtimaline karşı (koşul değil, önlem)'], ['even if', 'olsa bile (sonuç değişmez)'], ['supposing / what if', 'varsayalım ki']], k: '“even if” sonucu değiştirmez; “if” değiştirir.' }
    ],
    mx: [
      ['Should you will need help, call us.', 'Should you need help, call us.', 'Devrik should sonrası yalın fiil.'],
      ['Hadn’t the government acted, the crisis would have worsened.', 'Had the government not acted, the crisis would have worsened.', 'Devrik yapıda “not” sonra gelir.'],
      ['Provided that it will rain, we will cancel.', 'Provided that it rains, we will cancel.', 'Koşul bağlaçlarından sonra will yok.']
    ]
  },
  'c1-modal-nuances': {
    lg: 'C1 düzeyinde modallar ince anlam farklarıyla kullanılır. “Needn’t have + V3” gereksiz yere yapılmış bir eylemi (yaptım ama gerek yokmuş), “didn’t need to + V1” gereksiz olduğu için yapılmamış eylemi anlatır. “Be bound to” kesin gerçekleşecek bir sonucu, “might as well” daha iyi bir seçenek olmadığı için yapılan şeyi, “should have + V3” geçmişe dair eleştiriyi, “could have + V3” kaçırılmış fırsatı bildirir. Task 2’de geçmiş politikaları değerlendirmek ve sonuçları güçlü biçimde tahmin etmek için kullanışlıdır.',
    wn: ['Gereksiz yere yapılan: I needn’t have cooked – they had already eaten.', 'Kesin tahmin: Prices are bound to rise.', 'Geçmiş eleştiri: The government should have acted sooner.', 'Mantıklı tek seçenek: The bus is late; we might as well walk.'],
    f: [
      ['needn’t have + V3', 'yapıldı ama gereksizdi', 'We needn’t have booked – the hall was half empty.'],
      ['didn’t need to + V1', 'gereksizdi (muhtemelen yapılmadı)', 'We didn’t need to book, so we didn’t.'],
      ['should / ought to have + V3', 'yapılmalıydı ama yapılmadı', 'Authorities should have listened to the warnings.'],
      ['be bound / sure / certain to + V1', 'kesinlikle olacak', 'Such a policy is bound to be unpopular.'],
      ['might / may as well + V1', 'daha iyi seçenek yok', 'If the damage is done, we might as well start again.'],
      ['could have + V3', 'mümkündü ama olmadı', 'Many deaths could have been prevented.']
    ],
    x: [
      ['G', 'You needn’t have bought flowers, but thank you!'],
      ['G', 'There’s nothing on TV – we might as well go to bed.'],
      ['A', 'Earlier studies should have controlled for age and income.'],
      ['W2', 'Banning cars without improving public transport is bound to cause resentment.'],
      ['W2', 'Many environmental disasters could have been avoided with stricter regulation.'],
      ['R', 'The engineers needn’t have worried; the bridge withstood the storm.']
    ],
    c: [
      { t: '“needn’t have” vs “didn’t need to”', h: ['Cümle', 'Yapıldı mı?'], r: [['I needn’t have taken an umbrella.', 'Evet, aldım ama gereksizdi.'], ['I didn’t need to take an umbrella.', 'Muhtemelen hayır; gerek yoktu.']], k: 'Gereksiz yere yapılan iş için “needn’t have + V3”.' },
      { t: 'Geçmiş modallar özeti', h: ['Yapı', 'Anlam'], r: [['should have + V3', 'eleştiri / pişmanlık'], ['could have + V3', 'kaçırılmış olasılık'], ['must have + V3', 'kesin çıkarım'], ['might have + V3', 'olasılık'], ['needn’t have + V3', 'gereksiz eylem']], k: 'Hepsinde “have + V3” vardır; anlam modalla belirlenir.' }
    ],
    mx: [
      ['The government should acted earlier.', 'The government should have acted earlier.', 'Geçmiş eleştiri “should have + V3”.'],
      ['Prices are bound to rising.', 'Prices are bound to rise.', '“bound to + V1”.'],
      ['I needn’t to have worried.', 'I needn’t have worried.', '“needn’t” modal olarak “to” almaz.']
    ]
  },
  'c1-emphasis': {
    lg: 'Vurgu yapıları bir bilgiyi güçlendirir veya karşıtlık kurar. Emphatic “do / does / did” olumlu bir cümleyi vurgular, özellikle beklentiye karşı çıkarken: “I did call you!” “The very + isim” tam olarak o şeyi işaret eder: “the very people who need help”. Dönüşlü zamirler (itself, themselves) vurgu için kullanılır: “The problem itself is simple.” “Indeed, by far, the + superlative, at all, whatsoever” gibi yoğunlaştırıcılar da vurguyu artırır. Task 2’de karşı argümanı kabul edip ana görüşü güçlendirirken çok etkilidir.',
    wn: ['Karşıtlığa vurgu: Technology does have some drawbacks.', 'Tam isabet: These are the very skills employers want.', 'Konunun kendisi: The idea itself is not new.', 'Olumsuzu güçlendirme: There is no evidence whatsoever.'],
    f: [
      ['Emphatic do', 'Özne + do / does / did + V1', 'Online learning does offer real advantages.'],
      ['the very', 'the very + isim', 'This is the very problem we need to solve.'],
      ['Dönüşlü vurgu', 'isim + itself / themselves / özne + kendisi', 'The technology itself is neutral.'],
      ['Yoğunlaştırıcılar', 'by far + superlative / at all / whatsoever / indeed', 'Cars were by far the most popular mode.'],
      ['Önleme vurgusu', 'It is + sıfat + that… / Cleft', 'It is this lack of funding that worries teachers.']
    ],
    x: [
      ['G', 'I do understand your concern, but we have no choice.'],
      ['A', 'The very act of observing a particle changes its behaviour.'],
      ['W1', 'Heating was by far the largest category in both years.'],
      ['W2', 'Admittedly, social media does have some benefits. However, its harms outweigh them.'],
      ['W2', 'The internet itself is not harmful; it is how we use it that matters.'],
      ['R', 'There was no evidence whatsoever of human activity on the island.']
    ],
    c: [
      { t: 'Vurgusuz vs vurgulu', h: ['Normal', 'Vurgulu'], r: [['Technology has drawbacks.', 'Technology does have drawbacks.'], ['These people need help most.', 'These are the very people who need help most.'], ['Cars were the most popular.', 'Cars were by far the most popular.'], ['There is no evidence.', 'There is no evidence whatsoever.']], k: 'Vurgu yapılarını argümanın en önemli noktası için sakla.' }
    ],
    mx: [
      ['Technology does has advantages.', 'Technology does have advantages.', 'Emphatic do sonrası yalın fiil.'],
      ['Cars were far the most popular.', 'Cars were by far the most popular.', 'Superlative ile “by far”.'],
      ['The problem itselfs is simple.', 'The problem itself is simple.', 'Tekil isim: itself.']
    ]
  },
  'c1-future-in-past': {
    lg: 'Future in the past, geçmişteki bir noktadan bakıldığında “gelecek” olan şeyleri anlatır. “Was / were going to” geçmişteki planı (çoğu zaman gerçekleşmemiş), “would” geçmişteki tahmini (o zaman ne olacağını düşündükleri), “was / were to + V1” resmi plan veya kaderi (sonradan gerçekleşen), “was / were about to + V1” tam olmak üzere olan eylemi anlatır. Reading pasajlarındaki biyografik ve tarihsel anlatılarda “He was to become the first…” yapısı çok yaygındır.',
    wn: ['Gerçekleşmemiş plan: I was going to call you, but I forgot.', 'Geçmiş tahmin: She knew she would succeed.', 'Kader / resmi plan: He was to become president ten years later.', 'Eşik anı: We were about to leave when the phone rang.'],
    f: [
      ['was / were going to + V1', 'geçmişteki plan / niyet', 'The council was going to build a bridge, but the money ran out.'],
      ['would + V1', 'geçmişteki tahmin', 'Few people thought the internet would change society so much.'],
      ['was / were to + V1', 'resmi plan / kader', 'The meeting was to take place on Monday.'],
      ['was / were to have + V3', 'gerçekleşmemiş resmi plan', 'The bridge was to have opened in 2020.'],
      ['was / were about to + V1', 'tam olmak üzereydi', 'The species was about to disappear when conservation began.']
    ],
    x: [
      ['G', 'I was going to buy that jacket, but it sold out.'],
      ['G', 'We were just about to start dinner when you called.'],
      ['A', 'Early economists assumed that population growth would eventually stop.'],
      ['R', 'Darwin set off on a voyage that was to change biology forever.'],
      ['R', 'The railway was to have reached the coast by 1900, but the project was abandoned.'],
      ['W2', 'Twenty years ago, few predicted that smartphones would dominate our lives.']
    ],
    c: [
      { t: 'Geçmişteki gelecek yapıları', h: ['Yapı', 'Gerçekleşti mi?', 'Örnek'], r: [['was going to', 'çoğunlukla hayır', 'I was going to call…'], ['would', 'bağlama göre', 'I knew it would rain.'], ['was to', 'evet (kader)', 'He was to die young.'], ['was to have + V3', 'hayır', 'She was to have married him.'], ['was about to', 'kesilmiş olabilir', 'I was about to leave.']], k: 'Reading’de “was to become” bir olayın gerçekten olduğunu gösterir.' }
    ],
    mx: [
      ['I thought it will rain.', 'I thought it would rain.', 'Geçmiş bakış açısından gelecek “would”.'],
      ['He was about leaving when…', 'He was about to leave when…', '“about to + V1”.'],
      ['She was going to visited us.', 'She was going to visit us.', '“going to + V1”.']
    ]
  },
  'c1-nominalisation': {
    lg: 'Nominalisation (isimleştirme), fiil veya sıfatla anlatılan bir süreci isim öbeğine çevirmektir: “Prices increased rapidly” → “The rapid increase in prices”. Akademik İngilizcenin en belirgin özelliğidir: bilgiyi yoğunlaştırır, nesnel bir ton yaratır ve bir önceki cümlenin fikrini yeni cümlenin öznesi yaparak tutarlılık sağlar. Task 1’de “there was a sharp rise in…”, Task 2’de “The expansion of cities has led to…” yapıları Band 7+ Lexical Resource ve Grammatical Range’in işaretidir. Ancak aşırı kullanım metni ağırlaştırır.',
    wn: ['Süreci özne yapma: The development of technology has changed work.', 'Bilgiyi yoğunlaştırma: The government’s failure to act…', 'Bir önceki fikri özetleme: This growth…', 'Task 1: a significant decline in…'],
    f: [
      ['Fiil → isim', 'increase → an increase in / develop → the development of', 'Cities developed → the development of cities'],
      ['Sıfat → isim', 'important → importance / able → ability / likely → likelihood', 'the importance of education'],
      ['Cümle → isim öbeği', 'özne + fiil + zarf → the + sıfat + isim + of + özne', 'Unemployment rose sharply → the sharp rise in unemployment'],
      ['İsim öbeği özne', 'The + isim + of + … + has led to / results in / contributes to', 'The growth of tourism has led to higher prices.'],
      ['Olumsuz', 'failure to / lack of / absence of', 'The lack of affordable housing forces young people to leave.']
    ],
    x: [
      ['G', '(Gündelik dilde az) The cancellation of the flight ruined our plans.'],
      ['A', 'The rapid expansion of urban areas has resulted in a loss of biodiversity.'],
      ['W1', 'There was a dramatic decline in arrivals in 2020, following a period of steady growth.'],
      ['W2', 'The widespread use of smartphones has transformed the way people communicate.'],
      ['W2', 'The government’s failure to invest in public transport has worsened congestion.'],
      ['R', 'The introduction of the printing press led to an increase in literacy.']
    ],
    c: [
      { t: 'Fiil merkezli vs isim merkezli', h: ['Fiil merkezli (konuşma dili)', 'İsim merkezli (akademik)'], r: [['Because people use cars more, the air is dirtier.', 'Increased car use has led to a decline in air quality.'], ['When cities grow quickly, problems appear.', 'Rapid urban growth creates a number of problems.'], ['The government didn’t act, so things got worse.', 'Government inaction worsened the situation.']], k: 'Her paragrafta birkaç isimleştirme yeterli; anlaşılırlığı koru.' },
      { t: 'Sık isimleştirmeler', h: ['Fiil / sıfat', 'İsim'], r: [['grow', 'growth'], ['reduce', 'reduction'], ['decide', 'decision'], ['fail', 'failure'], ['able', 'ability'], ['available', 'availability'], ['accessible', 'accessibility']], k: 'İsimden sonra genellikle “of” veya “in” gelir: growth in sales, reduction of waste.' }
    ],
    mx: [
      ['The increase of prices was sharp.', 'The increase in prices was sharp.', '“increase / rise / fall / decline in”.'],
      ['The develop of technology…', 'The development of technology…', 'Doğru isim biçimi.'],
      ['The rapidly growth of cities…', 'The rapid growth of cities…', 'İsmi sıfat niteler.']
    ]
  },
  'c1-ellipsis-substitution': {
    lg: 'Ellipsis (eksiltme) ve substitution (yerine koyma), tekrarı önleyerek metni akıcı ve tutarlı kılar. Substitution’da tekrarlanacak öğenin yerine kısa bir kelime konur: one / ones (isim), do / does / did / do so (fiil öbeği), so / not (cümle: I think so / I hope not). Ellipsis’te öğe tamamen atılır, okuyucu bağlamdan anlar: “Some students passed, others didn’t (pass).” Bu yapılar Coherence & Cohesion puanının “referencing and substitution” bileşenini doğrudan karşılar.',
    wn: ['İsim tekrarını önleme: I prefer the red car to the blue one.', 'Fiil öbeğini önleme: Many people want to cycle, but few do so.', 'Cümle yerine: Will prices rise? – Experts believe so.', 'Eksiltme: She can speak French, but I can’t.'],
    f: [
      ['one / ones', 'sıfat / the + one(s) (sayılabilir isim yerine)', 'Older cars pollute more than newer ones.'],
      ['do so / do / did', 'fiil öbeği yerine', 'Governments should invest in rail, and some already do so.'],
      ['so / not', 'think / hope / believe / expect / suppose + so / not', 'Will the policy succeed? I suspect not.'],
      ['Ellipsis (yardımcı fiil)', 'özne + yardımcı fiil (gerisi düşer)', 'Some countries have reduced emissions; others have not.'],
      ['that / those (karşılaştırma)', 'that of / those of', 'The cost in urban areas is double that in rural areas.']
    ],
    x: [
      ['G', 'Do you need a bag? – No, I’ve got one.'],
      ['A', 'Some participants improved significantly; others did not.'],
      ['W1', 'Train use rose steadily, as did cycling.'],
      ['W2', 'Many people say they want to reduce their carbon footprint, but few actually do so.'],
      ['W2', 'Will robots replace teachers? I believe not, at least not in the near future.'],
      ['R', 'The northern colonies survived the winter, but the southern ones did not.']
    ],
    c: [
      { t: 'Tekrar vs substitution', h: ['Tekrarlı', 'Daha doğal'], r: [['Car use fell and bus use also fell.', 'Car use fell, as did bus use.'], ['I don’t think that it will rain.', 'I don’t think so.'], ['Big cities are more polluted than small cities.', 'Big cities are more polluted than small ones.'], ['Some people recycle; other people don’t recycle.', 'Some people recycle; others don’t.']], k: 'Okuyucu neyin kastedildiğini net anlayabiliyorsa tekrar etme.' }
    ],
    mx: [
      ['I think yes.', 'I think so.', '“think” ile “so”.'],
      ['I don’t hope so.', 'I hope not.', '“hope” olumsuzu “not” ile.'],
      ['Car prices rose, and so rose house prices.', 'Car prices rose, and so did house prices.', '“so + yardımcı fiil + özne”.']
    ]
  },
  'c1-hedging': {
    lg: 'Hedging (temkinli dil), bir iddianın kesinlik derecesini kanıtla uyumlu hale getirir. Akademik yazının temel bir özelliğidir: “X causes Y” yerine “X appears to contribute to Y” demek, yazarın kanıtın sınırlarının farkında olduğunu gösterir. Araçlar: modal fiiller (may, might, could), fiiller (seem, appear, tend, suggest, indicate), zarflar (possibly, probably, arguably, generally), sıfatlar (likely, possible) ve miktar sınırlayıcıları (some, many, in most cases). Task 2’de aşırı genellemeyi önler ve Task Response’u güçlendirir; ancak her cümleyi hedge etmek de görüşü belirsizleştirir.',
    wn: ['Kanıt sınırlı olduğunda: These results suggest that…', 'Genellemeyi yumuşatma: Young people tend to…', 'Görüş bildirirken: It could be argued that…', 'Task 1’de sebep yorumlama: This may be due to…'],
    f: [
      ['Modal', 'may / might / could + V1', 'This may reflect changes in consumer behaviour.'],
      ['Seem / appear / tend', 'Özne + seem / appear / tend + to V1', 'Older people tend to be less comfortable with technology.'],
      ['It + fiil + that', 'It seems / appears / is likely / could be argued + that…', 'It could be argued that tourism benefits local communities.'],
      ['Zarflar', 'possibly / probably / arguably / generally / to some extent', 'This is arguably the most important factor.'],
      ['Miktar sınırlayıcı', 'some / many / most / in many cases / to a certain extent', 'In many cases, remote work increases productivity.']
    ],
    x: [
      ['G', 'It might be a good idea to leave early.'],
      ['A', 'The data appear to indicate a link between diet and mood.'],
      ['W1', 'The sharp fall in 2020 was probably the result of travel restrictions.'],
      ['W2', 'Children who spend long hours online tend to have shorter attention spans.'],
      ['W2', 'To some extent, governments are responsible for public health; however, individuals also play a role.'],
      ['R', 'The decline in bee populations is likely to have several causes.']
    ],
    c: [
      { t: 'Kesin vs temkinli', h: ['Kesin (riskli)', 'Temkinli (akademik)'], r: [['Social media causes depression.', 'Social media may contribute to depression.'], ['All teenagers are addicted to phones.', 'Many teenagers appear to be overly dependent on phones.'], ['This proves that…', 'This suggests / indicates that…'], ['Everyone agrees that…', 'It is widely accepted that…']], k: 'Kesinlik derecesi kanıtına uygun olsun; kendi görüşünü ise net söyle.' },
      { t: 'Hedging ölçeği', h: ['Derece', 'İfadeler'], r: [['yüksek', 'clearly, undoubtedly, it is certain that'], ['orta–yüksek', 'probably, likely, it seems that'], ['orta', 'may, might, could, possibly'], ['düşük', 'it is unlikely that, there is little evidence that']], k: 'Aynı paragrafta dereceleri tutarlı kullan.' }
    ],
    mx: [
      ['This prove that technology is bad.', 'This suggests that technology can have negative effects.', 'Aşırı kesinlik + uyum hatası.'],
      ['People are tend to work longer.', 'People tend to work longer.', '“tend” bir fiildir; “be” almaz.'],
      ['It seems that maybe probably prices will rise.', 'It seems likely that prices will rise.', 'Aşırı hedging anlamı belirsizleştirir.']
    ]
  },
  'c1-advanced-relatives': {
    lg: 'İleri relative yapılar, akademik metinde bilgiyi kesin ve resmi biçimde bağlar. “Whereby” (by which, aracılığıyla) bir sistemi veya yöntemi tanımlar; “in which / to which / for which” gibi edat + which yapıları resmi üsluptur; “whom” edatlardan sonra kişiler için kullanılır; “whoever / whatever / whichever” “her kim / her ne” anlamında belirsiz bir grup bildirir; “of which / of whom” miktar ifadeleriyle birleşir. Task 2’de bir mekanizmayı veya politikayı tanımlarken (a system whereby…) Band 8 düzeyinde bir yapıdır.',
    wn: ['Sistem / yöntem tanımlama: a scheme whereby customers receive refunds.', 'Resmi edatlı relative: the extent to which…, the conditions under which…', 'Belirsiz özne: Whoever wins will face a difficult task.', 'Miktar: 300 students, half of whom…'],
    f: [
      ['whereby', 'isim + whereby + cümle (= by which)', 'a deposit system whereby consumers are paid for returning bottles'],
      ['Edat + which / whom', 'isim + in / on / to / under + which / whom', 'the extent to which technology helps learning'],
      ['Miktar + of + which / whom', 'some / most / half / none + of which / whom', 'Five proposals were made, none of which were adopted.'],
      ['whoever / whatever / whichever', 'belirsiz özne veya nesne', 'Whatever the government decides will be controversial.'],
      ['Sonuç bildiren which', 'cümle, + as a result of which / in which case', 'Prices may rise, in which case demand will fall.']
    ],
    x: [
      ['G', 'You can invite whoever you like.'],
      ['A', 'Photosynthesis is the process whereby plants convert light energy into chemical energy.'],
      ['W1', 'The survey covered 2,000 adults, most of whom used the internet daily.'],
      ['W2', 'Governments could introduce a scheme whereby households are rewarded for recycling.'],
      ['W2', 'The extent to which technology improves education depends on how it is used.'],
      ['R', 'The treaty established conditions under which the land could be sold.']
    ],
    c: [
      { t: 'Resmi vs gündelik relative', h: ['Gündelik', 'Resmi'], r: [['the house I grew up in', 'the house in which I grew up'], ['the people I spoke to', 'the people to whom I spoke'], ['a system where people pay', 'a system whereby people pay'], ['Anyone who…', 'Whoever…']], k: 'Edat başa alındığında “that / who” kullanılamaz: ✗ to who, ✗ in that.' }
    ],
    mx: [
      ['the people to who I spoke', 'the people to whom I spoke', 'Edattan sonra “whom”.'],
      ['the year in that it happened', 'the year in which it happened', 'Edattan sonra “that” olmaz.'],
      ['50 people took part, most of them were women.', '50 people took part, most of whom were women.', 'Bağlaçsız iki cümle birleşmez.']
    ]
  }
};
