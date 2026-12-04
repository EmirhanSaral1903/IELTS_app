/* =========================================================
   A2 ZENGİN ANLATIM KATMANI
   Alanlar: lg (temel mantık), wn (ne zaman), f (formüller), x (bağlamlı örnekler:
   G günlük · A akademik · W1 Task 1 · W2 Task 2 · R Reading), c (karşılaştırmalar), mx (ek sınav hataları)
   ========================================================= */
export const RICH_A2 = {
  'a2-past-be': {
    lg: '“Was / were”, “be” fiilinin geçmiş halidir ve geçmişteki kimlik, durum, yer, yaş ve miktarları anlatır. Task 1’de geçmiş tarihli verileri anlatırken en çok kullanılan fiildir: “In 2000, the figure was 20%.” “There was / there were” ise geçmişte bir şeyin var olduğunu veya bir değişimin gerçekleştiğini isimle anlatır. Tekil özne ve I/he/she/it ile “was”, you/we/they ve çoğul isimlerle “were” kullanılır.',
    wn: ['Geçmişteki durum ve yer: I was at home yesterday.', 'Task 1 geçmiş verileri: Sales were highest in 2015.', 'Geçmişte var olan: There were fewer cars in 1990.', 'Geçmiş yaş ve hava: It was very cold last winter.'],
    f: [
      ['Olumlu', 'I / he / she / it + was; you / we / they + were', 'The proportion was 45% in 1990.'],
      ['Olumsuz', 'wasn’t / weren’t', 'The differences weren’t significant.'],
      ['Soru', 'Was / Were + özne + …?', 'Was the increase steady?'],
      ['There + be', 'There was + tekil / There were + çoğul', 'There were 3 million visitors in 2019.'],
      ['Edilgen (ön bilgi)', 'was / were + V3', 'The data was collected in 2018.']
    ],
    x: [
      ['G', 'We were very tired after the trip, but the hotel was lovely.'],
      ['A', 'The Roman Empire was one of the largest empires in history.'],
      ['W1', 'In 1990, heating was the main use of household energy, at 52%.'],
      ['W1', 'There was a sharp drop in arrivals in 2020.'],
      ['W2', 'In the past, families were larger and grandparents often lived at home.'],
      ['R', 'The first railway was opened in 1825.']
    ],
    c: [
      { t: '“was” vs “were” (özne uyumu)', h: ['Özne', 'Fiil', 'Örnek'], r: [['The number of …', 'was', 'The number of tourists was 20 million.'], ['The figures for …', 'were', 'The figures for 2010 were similar.'], ['Sayılamayan isim', 'was', 'Unemployment was high.'], ['There + çoğul', 'were', 'There were two peaks.']], k: 'Fiil, “of”tan sonraki isme değil, asıl özneye bakar: The number OF CARS was…' }
    ],
    mx: [
      ['The number of visitors were 5 million.', 'The number of visitors was 5 million.', 'Asıl özne “number”: tekil.'],
      ['There was many changes.', 'There were many changes.', 'Çoğul isim → were.'],
      ['In 2010 the price is $5.', 'In 2010, the price was $5.', 'Geçmiş tarihli veri geçmiş zamanla anlatılır.']
    ]
  },
  'a2-past-simple': {
    lg: 'Past simple, geçmişte başlamış ve bitmiş olayları anlatır; olayın NE ZAMAN olduğu belli ya da bağlamdan anlaşılırdır (yesterday, in 2010, last year). Task 1’de geçmiş yıllara ait tüm grafikler past simple ile yazılır: rose, fell, peaked, remained. Bu yüzden düzensiz fiillerin (rise–rose–risen, fall–fell–fallen, grow–grew–grown) doğru biçimi kritik önemdedir. Olumsuz ve soru yapılarında “did” kullanılır ve ana fiil yalın hale döner.',
    wn: ['Geçmişte biten tek olay: She moved to London in 2018.', 'Geçmişte ardışık olaylar: He finished, packed and left.', 'Task 1 geçmiş trendleri: Car use fell steadily.', 'Tarihsel bilgi (Reading): The bridge was completed in 1890.'],
    f: [
      ['Olumlu', 'Özne + V2 (-ed / düzensiz)', 'Exports increased; prices rose.'],
      ['Olumsuz', 'Özne + didn’t + V1', 'The figure didn’t change.'],
      ['Soru', 'Did + özne + V1?', 'Did sales recover after 2020?'],
      ['Edilgen', 'was / were + V3', 'The factory was closed in 2015.'],
      ['Wh- sorusu', 'Soru kelimesi + did + özne + V1?', 'When did the decline begin?']
    ],
    x: [
      ['G', 'I didn’t sleep well, so I went to bed early last night.'],
      ['A', 'Darwin published his theory of evolution in 1859.'],
      ['W1', 'The number of cyclists rose from 6% to 28% over the period.'],
      ['W1', 'Arrivals in Country A peaked at 45 million in 2019 and then fell dramatically.'],
      ['W2', 'In the past, most people worked for the same company all their lives.'],
      ['R', 'The town grew rapidly after the railway arrived.']
    ],
    c: [
      { t: 'Task 1 düzensiz fiiller', h: ['V1', 'V2', 'V3'], r: [['rise', 'rose', 'risen'], ['fall', 'fell', 'fallen'], ['grow', 'grew', 'grown'], ['drop', 'dropped', 'dropped'], ['remain', 'remained', 'remained'], ['stand (at)', 'stood', 'stood'], ['lead', 'led', 'led']], k: '“raise” (bir şeyi yükseltmek) nesne alır; grafik değerleri için “rise / rose” kullan.' },
      { t: 'Past simple vs present perfect', h: ['', 'Past simple', 'Present perfect'], r: [['Zaman', 'Biten, belirli zaman', 'Şimdiye bağlı, zaman belirsiz'], ['Örnek', 'Prices rose in 2010.', 'Prices have risen since 2010.'], ['İşaretler', 'in 2010, ago, last year', 'since, so far, recently']], k: 'Belirli geçmiş tarih (in 2010) varsa present perfect kullanılamaz.' }
    ],
    mx: [
      ['The price raised to $50.', 'The price rose to $50.', '“raise” geçişli fiildir; değerler “rise” eder.'],
      ['Sales didn’t increased.', 'Sales didn’t increase.', '“did” sonrası yalın fiil.'],
      ['The figure has fallen in 2015.', 'The figure fell in 2015.', 'Belirli geçmiş zaman → past simple.']
    ]
  },
  'a2-past-continuous': {
    lg: 'Past continuous (was / were + V-ing), geçmişte belirli bir anda DEVAM ETMEKTE olan eylemi anlatır. Genellikle bir arka plan sahnesi kurar; past simple ise bu sahneyi kesen kısa olayı anlatır: “I was reading when the phone rang.” Akademik metinlerde ve Reading pasajlarında tarihî anlatıların arka planını verir: “While scientists were studying bacteria, they discovered…” Task 1’de nadiren kullanılır; Task 2’de örnek anlatırken işe yarar.',
    wn: ['Geçmişte bir anda süren eylem: At 8 p.m. I was watching TV.', 'Kesilen eylem: She was cooking when the lights went out.', 'Aynı anda süren iki eylem: While I was studying, my brother was playing.', 'Hikâye arka planı: The sun was shining and people were walking.'],
    f: [
      ['Olumlu', 'Özne + was / were + V-ing', 'Researchers were testing a new drug.'],
      ['Olumsuz', 'wasn’t / weren’t + V-ing', 'The system wasn’t working properly.'],
      ['Soru', 'Was / Were + özne + V-ing?', 'What were they doing at the time?'],
      ['Edilgen', 'was / were + being + V3', 'The bridge was being repaired when it collapsed.'],
      ['Kalıp', 'while + past continuous, past simple / past continuous + when + past simple', 'While he was working abroad, he learned Spanish.']
    ],
    x: [
      ['G', 'I was waiting for the bus when it started to rain.'],
      ['A', 'Fleming was studying bacteria when he noticed the mould.'],
      ['R', 'While the city was expanding, many green spaces were being lost.'],
      ['W2', 'When I was growing up, children were playing outside much more.'],
      ['W2', 'During the pandemic, many people were working from home for the first time.'],
      ['G', 'What were you doing at 10 o’clock last night?']
    ],
    c: [
      { t: '“when” vs “while”', h: ['Bağlaç', 'Genelde ardından', 'Örnek'], r: [['when', 'kısa olay (past simple)', 'I was sleeping when the alarm went off.'], ['while', 'süren eylem (past continuous)', 'While I was sleeping, the alarm went off.']], k: 'Uzun eylem continuous, onu kesen kısa olay simple.' },
      { t: 'Past continuous vs past simple', h: ['Cümle', 'Anlam'], r: [['When the teacher arrived, we were writing.', 'Öğretmen geldiğinde yazmaya zaten başlamıştık.'], ['When the teacher arrived, we wrote.', 'Öğretmen gelince yazmaya başladık.']], k: 'Zaman kipi olayların sırasını değiştirir.' }
    ],
    mx: [
      ['While I watched TV, the phone was ringing.', 'While I was watching TV, the phone rang.', 'Süren eylem continuous, kesen olay simple.'],
      ['I was knowing the answer.', 'I knew the answer.', 'Durum fiilleri continuous olmaz.'],
      ['In 2010 the prices were rising to $20. (Task 1, tek nokta)', 'In 2010, prices rose to $20.', 'Task 1’de değişim noktaları past simple ile verilir.']
    ]
  },
  'a2-going-to': {
    lg: '“Be going to + V1” iki şey anlatır: önceden verilmiş bir karar/plan (I’m going to study medicine) ve şimdiki kanıta dayalı tahmin (Look at those clouds – it’s going to rain). Plan, konuşma anından ÖNCE yapılmıştır; “will” ise anlık kararı anlatır. Task 1’de gelecek projeksiyonları için “is predicted / expected to” ile birlikte, Task 2’de hükümet planlarını anlatırken “are going to” kullanılabilir; ancak akademik ton için “is expected to, is likely to” daha uygundur.',
    wn: ['Önceden kararlaştırılmış niyet: We’re going to buy a house next year.', 'Kanıta dayalı tahmin: The company is going to lose money.', 'Resmi olmayan planlar.', 'Akademik karşılık: is expected / likely / set to.'],
    f: [
      ['Olumlu', 'Özne + am / is / are + going to + V1', 'The city is going to build a new metro line.'],
      ['Olumsuz', 'Özne + isn’t / aren’t + going to + V1', 'Prices aren’t going to fall soon.'],
      ['Soru', 'Am / Is / Are + özne + going to + V1?', 'Are you going to apply?'],
      ['Geçmişteki niyet', 'was / were going to + V1', 'I was going to call you, but I forgot.'],
      ['Akademik eşdeğer', 'is expected / likely / projected to + V1', 'Demand is expected to double by 2040.']
    ],
    x: [
      ['G', 'I’m going to start a new course in September.'],
      ['G', 'Be careful! That glass is going to fall.'],
      ['A', 'Without action, many species are going to disappear.'],
      ['W1', 'The number of electric cars is projected to reach 50% by 2035.'],
      ['W2', 'If current trends continue, cities are going to face severe water shortages.'],
      ['R', 'The council announced that it was going to close the old library.']
    ],
    c: [
      { t: '“going to” vs “will”', h: ['', 'be going to', 'will'], r: [['Karar', 'Önceden verilmiş', 'Konuşma anında'], ['Tahmin', 'Görünen kanıta dayalı', 'Görüş / inanca dayalı'], ['Örnek', 'I’m going to visit Rome (bilet alındı).', 'It’s hot – I’ll open the window.']], k: 'Kanıt “şu an görünüyorsa” going to; kişisel inanç ise will (I think it will…).' }
    ],
    mx: [
      ['I going to travel next month.', 'I’m going to travel next month.', '“be” yardımcı fiili eksik.'],
      ['The figure is going to rose.', 'The figure is going to rise.', '“to” sonrası yalın fiil.'],
      ['(Task 1) The sales is gonna increase.', 'Sales are expected to increase.', '“gonna” konuşma dilidir; akademik eşdeğer kullan.']
    ]
  },
  'a2-will': {
    lg: '“Will + V1” geleceğe dair tahmin, anlık karar, söz, teklif ve kesin gelecek gerçekleri anlatır. Akademik yazıda “will” kesinlik içerdiği için dikkatli kullanılmalıdır: “Robots will replace all workers” iddiası çok kesindir; “Robots are likely to replace many workers” daha savunulabilir. Task 1’de gelecek tahmini olan grafiklerde (projected figures) “will + V1”, “is predicted to” ve “will have + V3” birlikte kullanılır. Task 2 sonuçlarında öneri sonuçlarını anlatmak için de yaygındır: “This will reduce traffic.”',
    wn: ['Tahmin ve görüş: I think it will rain.', 'Anlık karar / teklif / söz: I’ll help you. I won’t tell anyone.', 'Gelecekteki kesin olaylar: She will be 30 next year.', 'Task 2 sonuç: Higher taxes will discourage people from driving.'],
    f: [
      ['Olumlu', 'Özne + will (’ll) + V1', 'Demand will rise sharply.'],
      ['Olumsuz', 'Özne + will not (won’t) + V1', 'This policy won’t solve the problem.'],
      ['Soru', 'Will + özne + V1?', 'Will online learning replace schools?'],
      ['Edilgen', 'will be + V3', 'New homes will be built on the site.'],
      ['Temkinli', 'will probably / is likely to / may', 'Prices will probably increase.']
    ],
    x: [
      ['G', 'It’s late – I’ll call a taxi.'],
      ['A', 'By 2050, two-thirds of the world’s population will live in cities.'],
      ['W1', 'The proportion of people aged over 65 will reach 25% by 2040.'],
      ['W2', 'Investing in public transport will reduce both congestion and pollution.'],
      ['W2', 'Some people believe that printed books will disappear, but I disagree.'],
      ['R', 'The new dam will provide electricity for half a million homes.']
    ],
    c: [
      { t: 'Kesinlik derecesi (Task 2)', h: ['İfade', 'Kesinlik', 'Örnek'], r: [['will', 'çok yüksek', 'This will solve the problem.'], ['will probably / is likely to', 'yüksek', 'This is likely to reduce crime.'], ['may / might / could', 'orta / düşük', 'This could improve health.']], k: 'Band 7+ için iddiaları kanıt düzeyine göre derecelendir; her şeye “will” deme.' },
      { t: 'Gelecek formları özet', h: ['Form', 'Kullanım', 'Örnek'], r: [['will', 'tahmin, anlık karar', 'I’ll answer it.'], ['be going to', 'plan, kanıta dayalı tahmin', 'It’s going to rain.'], ['present continuous', 'ayarlanmış randevu', 'I’m meeting her at 6.'], ['present simple', 'tarife / program', 'The train leaves at 7.']], k: 'Gelecek zamanı tek bir yapıyla anlatma; anlama uygun formu seç.' }
    ],
    mx: [
      ['In the future people will to work less.', 'In the future, people will work less.', '“will” sonrası “to” yok.'],
      ['I will agree that… (giriş)', 'I agree that…', 'Görüş şu an geçerlidir; gelecek değil.'],
      ['When I will finish, I will call you.', 'When I finish, I will call you.', 'Zaman bağlaçlarından (when, before, after) sonra will kullanılmaz.']
    ]
  },
  'a2-present-cont-future': {
    lg: 'Present continuous, kişisel takvime yazılmış, düzenlenmiş gelecek planlarını (arrangements) anlatır: tarih, saat ve diğer kişilerle anlaşma çoğu zaman bellidir. “I’m meeting the doctor at 3” – randevu alınmıştır. “Going to” ise niyet bildirir; düzenleme yapılmamış olabilir. Present simple ise tarifeler ve resmi programlar içindir (The exam starts at 9). Bu konu daha çok günlük dil ve okuma metinlerindeki planları anlamak için önemlidir.',
    wn: ['Kesinleşmiş kişisel planlar: We’re flying to Paris on Friday.', 'Randevular: She’s seeing the dentist tomorrow.', 'Toplantı ve buluşmalar: I’m having dinner with Ali tonight.', 'Resmi programlar için present simple: The conference begins on 3 May.'],
    f: [
      ['Olumlu', 'Özne + am / is / are + V-ing + gelecek zaman ifadesi', 'I’m starting my new job next Monday.'],
      ['Olumsuz', 'Özne + isn’t / aren’t + V-ing', 'We aren’t going away this summer.'],
      ['Soru', 'Am / Is / Are + özne + V-ing + …?', 'What are you doing this weekend?'],
      ['Tarife (present simple)', 'Özne + V1 / V1-s + zaman', 'The flight leaves at 6:45.']
    ],
    x: [
      ['G', 'Are you doing anything on Saturday? – Yes, I’m visiting my grandparents.'],
      ['G', 'The bus leaves at 8, so we’re meeting at the station at 7:45.'],
      ['A', 'The research team is presenting its results at a conference next month.'],
      ['R', 'The minister is opening the new hospital next week.'],
      ['W2', '(Plan anlatırken) Many cities are introducing congestion charges next year.'],
      ['G', 'I’m not working tomorrow, so we can go shopping.']
    ],
    c: [
      { t: 'Üç gelecek yapısı', h: ['Cümle', 'Anlam'], r: [['I’m playing tennis on Sunday.', 'Ayarlandı: kortu ve partneri belli.'], ['I’m going to play tennis more.', 'Niyet: bir karar verdim.'], ['I’ll play tennis with you.', 'Anlık karar / teklif.']], k: 'Takvime yazdıysan present continuous, aklındaysa going to, şimdi karar verdiysen will.' }
    ],
    mx: [
      ['I meet my friend tomorrow evening.', 'I’m meeting my friend tomorrow evening.', 'Kişisel randevu present continuous ile.'],
      ['The train is leaving at 6 every day.', 'The train leaves at 6 every day.', 'Düzenli tarife present simple.'],
      ['What do you do this weekend?', 'What are you doing this weekend?', 'Plan sorusu continuous ile sorulur.']
    ]
  },
  'a2-comparatives': {
    lg: 'Comparative sıfatlar iki şeyi karşılaştırır. Kısa sıfatlar -er alır (cheap → cheaper), uzun sıfatlar more ile kurulur (expensive → more expensive) ve karşılaştırılan ikinci öğe “than” ile verilir. Task 1’in bel kemiğidir: puanlama kriteri “make comparisons where relevant” der; karşılaştırma yapılmayan rapor Task Achievement’ta 5’i geçemez. Farkın büyüklüğünü göstermek için “much / far / significantly / slightly + comparative” kullanmak Band 7 düzeyinin işaretidir.',
    wn: ['İki şeyi karşılaştırma: Trains are faster than buses.', 'Farkın derecesi: far higher, slightly lower.', 'Kat karşılaştırması: twice as high as.', 'Task 2’de karşılaştırmalı argüman: Online learning is more flexible than…'],
    f: [
      ['Kısa sıfat', 'sıfat + -er + than', 'Bus use was lower than car use.'],
      ['Uzun sıfat', 'more / less + sıfat + than', 'Cycling became more popular than the bus.'],
      ['Düzensiz', 'good → better, bad → worse, far → further', 'Results were worse in rural areas.'],
      ['Eşitlik', 'as + sıfat + as / not as + sıfat + as', 'Train use was not as high as car use.'],
      ['Derece', 'much / far / considerably / slightly + comparative', 'The figure was considerably higher in 2020.']
    ],
    x: [
      ['G', 'This flat is bigger than our old one, but it’s more expensive.'],
      ['A', 'Larger samples produce more reliable results.'],
      ['W1', 'Car use was significantly higher than any other mode throughout the period.'],
      ['W1', 'In 2022, the oldest age group was far less likely to use the internet daily than the youngest.'],
      ['W2', 'Public transport is cheaper and more environmentally friendly than private cars.'],
      ['R', 'The northern population is slightly larger than the southern one.']
    ],
    c: [
      { t: 'Derece zarfları (Band 7 karşılaştırma)', h: ['Fark', 'Zarf', 'Örnek'], r: [['çok büyük', 'far / much / considerably / significantly', 'far higher'], ['orta', 'noticeably / rather', 'noticeably lower'], ['küçük', 'slightly / marginally / a little', 'marginally higher'], ['kat', 'twice / three times as … as', 'twice as high as']], k: 'Sayılara bakıp farkın büyüklüğüne uygun zarf seç.' },
      { t: '“than” sonrası karşılaştırma tutarlılığı', h: ['Yanlış', 'Doğru'], r: [['Cars in 2000 were more than buses.', 'Car use in 2000 was higher than bus use.'], ['Tokyo’s population is larger than London.', 'Tokyo’s population is larger than London’s / that of London.']], k: 'Aynı türden şeyleri karşılaştır: kullanım–kullanım, nüfus–nüfus.' }
    ],
    mx: [
      ['more higher', 'higher / much higher', 'Çift karşılaştırma yapılmaz.'],
      ['Bus use was lower then car use.', 'Bus use was lower than car use.', '“then” = sonra; karşılaştırma “than”.'],
      ['The number was more bigger in 2020.', 'The number was far bigger in 2020.', 'Derece için “far / much”.']
    ]
  },
  'a2-superlatives': {
    lg: 'Superlative sıfatlar bir grubun en uç üyesini gösterir: the highest, the most popular, the least common. Her zaman “the” ile kullanılır (iyelik sıfatı hariç: my best friend) ve genellikle grup “of / in” ile belirtilir. Task 1’de en önemli bilgi çoğu zaman en yüksek ve en düşük değerlerdir; overview cümlesinde superlative kullanmak ana özellikleri vurgulamanın en hızlı yoludur: “Overall, cars were the most popular mode of transport.”',
    wn: ['Bir gruptaki en uç değer: the largest city in the country.', 'Task 1 overview: the highest figure, the most significant change.', 'Sıralama: the second highest, the third most popular.', '“Ever / of all time” ile: the best film I have ever seen.'],
    f: [
      ['Kısa sıfat', 'the + sıfat + -est', 'the highest proportion'],
      ['Uzun sıfat', 'the most / least + sıfat', 'the most significant change'],
      ['Düzensiz', 'the best / the worst / the furthest', 'the worst year for exports'],
      ['Sıralama', 'the second / third + superlative', 'the second largest category'],
      ['Grup', 'superlative + in + yer / of + grup', 'the lowest of the four countries']
    ],
    x: [
      ['G', 'This is the cheapest restaurant in the area.'],
      ['A', 'The Pacific is the largest and deepest of the world’s oceans.'],
      ['W1', 'Overall, heating accounted for the largest share of household energy in both years.'],
      ['W1', 'Business was the second most popular subject among female students.'],
      ['W2', 'Education is perhaps the most effective way to reduce inequality.'],
      ['R', 'The least developed regions received the most aid.']
    ],
    c: [
      { t: 'Superlative’e alternatifler (çeşitlilik)', h: ['Yapı', 'Örnek'], r: [['the + superlative', 'Cars were the most popular mode.'], ['No other … + comparative + than', 'No other mode was as popular as the car.'], ['… + comparative + than any other', 'Cars were more popular than any other mode.'], ['top / bottom', 'Cars topped the list.']], k: 'Aynı bilgiyi farklı yapılarla vermek Grammatical Range’i yükseltir.' }
    ],
    mx: [
      ['the most highest', 'the highest', 'Çift superlative yok.'],
      ['Car was most popular mode.', 'The car was the most popular mode.', 'Superlative “the” ister.'],
      ['It is the best city of the world.', 'It is the best city in the world.', 'Yer için “in”.']
    ]
  },
  'a2-adverbs-manner': {
    lg: 'Durum zarfları bir eylemin NASIL yapıldığını anlatır ve çoğunlukla sıfat + -ly ile kurulur (quick → quickly). Zarf fiili, sıfat ise ismi niteler: a steady rise (sıfat + isim) / rose steadily (fiil + zarf). Task 1’de bu iki yapı arasındaki dönüşüm, cümle çeşitliliğinin temelidir: “Sales increased sharply” = “There was a sharp increase in sales”. “Good → well”, “fast → fast”, “hard → hard” gibi düzensiz zarflara dikkat edilmelidir.',
    wn: ['Bir eylemin nasıl yapıldığı: She speaks clearly.', 'Task 1 değişim hızı: rose sharply / fell gradually.', 'Bir sıfatı derecelendirme: extremely important, relatively low.', 'Yorum zarfları (Task 2): Clearly, Interestingly, Surprisingly.'],
    f: [
      ['Kural', 'sıfat + -ly', 'slow → slowly, significant → significantly'],
      ['-y ile biten', 'y → ily', 'steady → steadily, easy → easily'],
      ['-le ile biten', 'le → ly', 'considerable → considerably, gentle → gently'],
      ['Düzensiz', 'good → well; fast, hard, late, early aynı kalır', 'The economy performed well.'],
      ['Konum', 'fiil (+ nesne) + zarf / be + zarf + sıfat', 'Prices rose rapidly. It is relatively cheap.']
    ],
    x: [
      ['G', 'Please drive carefully – the roads are icy.'],
      ['A', 'The disease spread rapidly through the population.'],
      ['W1', 'The proportion of cyclists increased steadily, while car use declined gradually.'],
      ['W1', 'Arrivals fell dramatically in 2020, almost certainly because of travel restrictions.'],
      ['W2', 'Students who manage their time effectively tend to achieve higher grades.'],
      ['R', 'The new species was described in detail by a team of biologists.']
    ],
    c: [
      { t: 'Fiil + zarf ↔ sıfat + isim (Task 1)', h: ['Fiil + zarf', 'Sıfat + isim'], r: [['rose sharply', 'a sharp rise'], ['fell slightly', 'a slight fall'], ['increased steadily', 'a steady increase'], ['fluctuated wildly', 'wild fluctuations'], ['declined gradually', 'a gradual decline']], k: 'Her paragrafta iki yapıyı dönüşümlü kullan.' },
      { t: 'Hız / büyüklük ölçeği', h: ['Ölçek', 'Zarflar'], r: [['çok büyük / hızlı', 'dramatically, sharply, rapidly, steeply'], ['orta', 'significantly, considerably, markedly'], ['yavaş / küçük', 'gradually, steadily, slightly, marginally']], k: 'Grafikteki eğime uygun zarf seç; her değişime “dramatically” deme.' }
    ],
    mx: [
      ['The number increased sharp.', 'The number increased sharply.', 'Fiili zarf niteler.'],
      ['There was a sharply increase.', 'There was a sharp increase.', 'İsmi sıfat niteler.'],
      ['The company did good last year.', 'The company did well last year.', '“good” sıfat, “well” zarf.']
    ]
  },
  'a2-quantifiers': {
    lg: 'Miktar belirteçleri isimden önce gelir ve “ne kadar / kaç tane” bilgisini verir. Seçim ismin türüne bağlıdır: sayılabilir çoğul için many / a few / few, sayılamayan için much / a little / little; a lot of ve some her ikisiyle de kullanılır. “A few / a little” olumlu (biraz var), “few / little” olumsuz (çok az, yetersiz) anlam taşır. Akademik yazıda “much / many” olumlu cümlelerde resmi, “a lot of” ise daha az resmidir; Task 2’de “a large number of / a great deal of / a significant amount of” tercih edilir.',
    wn: ['Miktar belirtme: many cars, much traffic.', 'Az miktar (olumlu / olumsuz): a few options / few options.', 'Akademik resmi alternatifler: a considerable amount of, a large number of.', 'Task 1 oran ifadeleri: the majority of, a minority of.'],
    f: [
      ['Sayılabilir', 'many / a few / few / a large number of + çoğul', 'a large number of students'],
      ['Sayılamayan', 'much / a little / little / a great deal of + isim', 'a great deal of research'],
      ['Her ikisi', 'some / any / a lot of / lots of / plenty of / no', 'a lot of money / a lot of people'],
      ['Olumsuz / soru', 'not many / not much / How many / How much', 'Not many people cycle in winter.'],
      ['Oran', 'most / the majority of / half of / a minority of + isim', 'The majority of respondents agreed.']
    ],
    x: [
      ['G', 'There isn’t much milk left, but there are a few eggs.'],
      ['A', 'Little is known about the long-term effects of the drug.'],
      ['W1', 'Only a small minority of people aged over 65 used the internet daily in 2010.'],
      ['W1', 'The majority of water in India was used for agriculture.'],
      ['W2', 'Few people can afford to buy a house in the city centre.'],
      ['W2', 'A considerable amount of public money is spent on road building.'],
      ['R', 'Several studies have found a link between diet and memory.']
    ],
    c: [
      { t: '“a few” vs “few” / “a little” vs “little”', h: ['İfade', 'Anlam', 'Örnek'], r: [['a few / a little', 'biraz var (olumlu)', 'A few students passed. (Birkaç kişi geçti.)'], ['few / little', 'çok az (olumsuz)', 'Few students passed. (Neredeyse kimse geçmedi.)']], k: '“a” gidince anlam olumsuzlaşır; Task 2’de vurgu için “few / little” etkilidir.' },
      { t: 'Resmilik derecesi', h: ['Günlük', 'Akademik'], r: [['a lot of people', 'a large number of people / many people'], ['a lot of money', 'a considerable amount of money'], ['lots of research', 'a great deal of research'], ['most people', 'the majority of people']], k: 'Task 2’de “lots of” kullanma.' }
    ],
    mx: [
      ['much people', 'many people', '“people” sayılabilir çoğul.'],
      ['a large amount of tourists', 'a large number of tourists', 'Sayılabilir isimle “number”.'],
      ['The most of the students passed.', 'Most of the students passed. / Most students passed.', '“most of” öncesinde “the” yok.']
    ]
  },
  'a2-present-perfect': {
    lg: 'Present perfect (have / has + V3) geçmiş ile şimdiyi bağlar: olay geçmişte olmuştur ama sonucu veya önemi şimdi sürmektedir; olayın tam zamanı söylenmez. Deneyim (ever / never), yeni olaylar (just, already, yet) ve şimdiye kadar süren durumlar (since / for) için kullanılır. Task 2 girişlerinde değişimi anlatmanın standart yoludur: “The internet has transformed the way we communicate.” Belirli bir geçmiş zaman ifadesiyle (in 2010, last year, ago) ASLA kullanılmaz.',
    wn: ['Deneyim: Have you ever been to Japan?', 'Sonucu şimdi olan yakın olay: I’ve lost my keys.', 'just / already / yet: The results have just been published.', 'Task 2 değişim cümleleri: Technology has changed education.'],
    f: [
      ['Olumlu', 'Özne + have / has + V3', 'Air quality has improved.'],
      ['Olumsuz', 'haven’t / hasn’t + V3 (+ yet)', 'The problem hasn’t been solved yet.'],
      ['Soru', 'Have / Has + özne + V3?', 'Has the situation changed?'],
      ['Edilgen', 'have / has been + V3', 'Many new laws have been introduced.'],
      ['Deneyim', 'have / has + ever / never + V3', 'Most people have never heard of it.']
    ],
    x: [
      ['G', 'I’ve already eaten, thanks. Have you finished your homework yet?'],
      ['A', 'Scientists have identified more than 20,000 species of bees.'],
      ['W2', 'In recent years, online shopping has become extremely popular.'],
      ['W2', 'Governments have tried many approaches, but none has been fully successful.'],
      ['W1', '(Bugüne uzanan grafik) The number of users has more than doubled since 2010.'],
      ['R', 'The species has been found on only three islands.']
    ],
    c: [
      { t: 'just / already / yet / ever / never', h: ['Kelime', 'Cümle türü', 'Örnek'], r: [['just', 'olumlu (az önce)', 'The report has just been released.'], ['already', 'olumlu (beklenenden önce)', 'Many cities have already banned plastic bags.'], ['yet', 'olumsuz ve soru (cümle sonu)', 'A solution has not been found yet.'], ['ever', 'soru (hiç)', 'Have you ever lived abroad?'], ['never', 'olumlu yapı, olumsuz anlam', 'I have never seen such data.']], k: '“yet” cümle sonuna, “just / already / ever / never” yardımcı fiil ile V3 arasına gelir.' }
    ],
    mx: [
      ['I have visited London in 2019.', 'I visited London in 2019.', 'Belirli geçmiş zaman → past simple.'],
      ['Technology has change our lives.', 'Technology has changed our lives.', 'have / has sonrası V3.'],
      ['The number of cars have increased.', 'The number of cars has increased.', 'Asıl özne “number”: has.']
    ]
  },
  'a2-obligation': {
    lg: 'Zorunluluk ve tavsiye modalları bir eylemin ne kadar gerekli olduğunu derecelendirir. “Must” konuşanın kendi güçlü görüşünü veya resmi kuralı, “have to” dış koşulların zorunluluğunu, “should / ought to” tavsiyeyi anlatır. Olumsuzda anlamlar keskinleşir: “mustn’t” = yasak, “don’t have to” = gerek yok. Task 2’nin öneri cümleleri bu modallarla kurulur; en güvenli ve akademik seçim “should”dur. “Must” çok kesin bir ton yaratabilir, bu yüzden ölçülü kullanılmalıdır.',
    wn: ['Kurallar ve yasaklar: You must wear a seatbelt. You mustn’t smoke here.', 'Dış zorunluluk: I have to work on Saturdays.', 'Tavsiye ve öneri (Task 2): Governments should invest in education.', 'Gereksizlik: You don’t have to pay – it’s free.'],
    f: [
      ['Güçlü zorunluluk', 'must / have to + V1', 'All visitors must register.'],
      ['Yasak', 'mustn’t + V1', 'Students mustn’t use phones during the exam.'],
      ['Gereksizlik', 'don’t / doesn’t have to + V1', 'Members don’t have to pay the fee.'],
      ['Tavsiye', 'should / ought to (+ not) + V1', 'People should not rely only on cars.'],
      ['Edilgen öneri', 'should / must + be + V3', 'Plastic bags should be banned.'],
      ['Geçmiş', 'had to + V1 (must’ın geçmişi)', 'In the past, children had to walk to school.']
    ],
    x: [
      ['G', 'You don’t have to come, but you should if you can.'],
      ['A', 'Researchers must obtain consent from all participants.'],
      ['W2', 'Governments should invest more in renewable energy.'],
      ['W2', 'Stricter laws must be introduced to protect endangered species.'],
      ['W2', 'In my opinion, children ought to learn practical skills at school.'],
      ['R', 'All workers had to wear protective clothing.']
    ],
    c: [
      { t: '“mustn’t” vs “don’t have to”', h: ['Yapı', 'Anlam', 'Örnek'], r: [['mustn’t', 'yasak (yapma!)', 'You mustn’t park here.'], ['don’t have to', 'gerek yok (istersen yap)', 'You don’t have to bring food.']], k: 'Olumluda benzer, olumsuzda zıt anlamlıdır.' },
      { t: 'Task 2 öneri dereceleri', h: ['Yapı', 'Ton'], r: [['must', 'çok güçlü, kesin'], ['should / ought to', 'güçlü tavsiye (en güvenli)'], ['could / might consider', 'yumuşak öneri'], ['It is essential / vital that…', 'resmi vurgu']], k: 'Çözüm paragrafında bu yapıları çeşitlendir.' }
    ],
    mx: [
      ['People must to recycle.', 'People must recycle.', 'Modal sonrası “to” yok (have to / ought to hariç).'],
      ['The government should invests in schools.', 'The government should invest in schools.', 'Modal sonrası yalın fiil.'],
      ['In the past people must work long hours.', 'In the past, people had to work long hours.', '“must”un geçmiş biçimi “had to”.']
    ]
  },
  'a2-verb-patterns': {
    lg: 'İngilizcede bazı fiillerden sonra ikinci fiil “to + V1” (infinitive), bazılarından sonra “V-ing” (gerund) gelir. Bu seçim anlamdan çok fiilin kendisine bağlıdır ve ezberlenmesi gerekir. Genel eğilim: geleceğe yönelik, niyet ve karar bildiren fiiller to-infinitive alır (want, decide, plan, hope, agree, refuse); deneyim, his ve tamamlanmış eylemi vurgulayan fiiller -ing alır (enjoy, avoid, finish, consider, suggest). Ayrıca edatlardan sonra her zaman -ing kullanılır: interested in learning.',
    wn: ['İstek ve karar: I want to study abroad.', 'Sevme / kaçınma: Many people avoid using public transport.', 'Edattan sonra: She is good at solving problems.', 'Amaç (to): People use apps to save time.'],
    f: [
      ['Fiil + to V1', 'want, need, decide, plan, hope, agree, refuse, manage, afford, choose, fail', 'Many families cannot afford to buy a house.'],
      ['Fiil + V-ing', 'enjoy, avoid, finish, mind, consider, suggest, keep, risk, involve, admit', 'Experts suggest reducing sugar intake.'],
      ['Edat + V-ing', 'in / on / at / of / about / without / by + V-ing', 'Cities can reduce traffic by improving buses.'],
      ['Fiil + nesne + to V1', 'want / ask / tell / encourage / allow + kişi + to V1', 'Schools should encourage students to read.'],
      ['Olumsuz', 'not + to V1 / not + V-ing', 'He decided not to go. I enjoy not having to drive.']
    ],
    x: [
      ['G', 'I’ve decided to learn Spanish, and I really enjoy speaking it.'],
      ['A', 'The participants agreed to take part in a second interview.'],
      ['W2', 'Many young people choose to live in cities because of job opportunities.'],
      ['W2', 'Governments should encourage people to use public transport.'],
      ['W2', 'Working from home involves spending less time travelling.'],
      ['R', 'The company refused to comment on the report.']
    ],
    c: [
      { t: 'Amaç bildiren “to” vs “for”', h: ['Yapı', 'Kullanım', 'Örnek'], r: [['to + V1', 'eylemin amacı', 'People use the internet to find information.'], ['for + isim', 'şeyin amacı', 'The money is for research.'], ['for + V-ing', 'bir nesnenin işlevi', 'This tool is used for cutting metal.']], k: '“for + V1” yapısı yoktur: ✗ for to learn, ✗ for learn.' }
    ],
    mx: [
      ['I enjoy to read books.', 'I enjoy reading books.', '“enjoy” + V-ing.'],
      ['People go to cities for find jobs.', 'People go to cities to find jobs.', 'Amaç “to + V1”.'],
      ['She is interested in learn languages.', 'She is interested in learning languages.', 'Edat sonrası V-ing.']
    ]
  },
  'a2-too-enough': {
    lg: '“Too” bir şeyin gerekenden veya kabul edilebilirden FAZLA olduğunu, dolayısıyla bir sonucun mümkün olmadığını anlatır: too expensive (to buy). “Enough” ise yeterliliği gösterir ve konumu önemlidir: sıfat/zarftan SONRA (old enough), isimden ÖNCE (enough money) gelir. “Very” sadece dereceyi artırır, olumsuz sonuç ima etmez: very expensive (ama alabilirim) / too expensive (alamam). Task 2’de sorun cümlelerinde çok işe yarar.',
    wn: ['Aşırılık ve olumsuz sonuç: The coffee is too hot to drink.', 'Yeterlilik: She is old enough to vote.', 'Yetersizlik: There aren’t enough nurses.', 'Task 2 sorun tanımı: Houses are too expensive for young people.'],
    f: [
      ['too + sıfat / zarf', 'too + sıfat (+ for + kişi) (+ to V1)', 'Rents are too high for many students to afford.'],
      ['too much / many', 'too much + sayılamayan / too many + çoğul', 'There are too many cars in the city centre.'],
      ['sıfat + enough', 'sıfat / zarf + enough (+ to V1)', 'The roads are not wide enough.'],
      ['enough + isim', 'enough + isim (+ to V1)', 'We don’t have enough data to decide.'],
      ['Olumsuz yeterlilik', 'not + sıfat + enough / not enough + isim', 'Salaries are not high enough.']
    ],
    x: [
      ['G', 'I’m too tired to go out tonight. Is the room big enough for six people?'],
      ['A', 'The sample was too small to draw firm conclusions.'],
      ['W2', 'In many cities, housing has become too expensive for young families.'],
      ['W2', 'There are not enough teachers in rural schools.'],
      ['W2', 'Too much screen time can affect children’s sleep.'],
      ['R', 'The water was not warm enough for the coral to survive.']
    ],
    c: [
      { t: '“too” vs “very”', h: ['Cümle', 'Anlam'], r: [['The flat is very expensive.', 'Pahalı (belki alırım).'], ['The flat is too expensive.', 'Gereğinden pahalı (alamam).']], k: '“too” olumsuz bir sonuç ima eder.' },
      { t: '“enough” konumu', h: ['Ne ile', 'Konum', 'Örnek'], r: [['sıfat', 'arkasında', 'strong enough'], ['zarf', 'arkasında', 'quickly enough'], ['isim', 'önünde', 'enough time']], k: 'Sıfat/zarf + enough; enough + isim.' }
    ],
    mx: [
      ['He is enough old to drive.', 'He is old enough to drive.', '“enough” sıfattan sonra gelir.'],
      ['There are too much cars.', 'There are too many cars.', 'Sayılabilir çoğul: many.'],
      ['The price is too cheap, so I bought it.', 'The price is very cheap, so I bought it.', '“too” olumsuz sonuç bildirir.']
    ]
  },
  'a2-possessive-pronouns': {
    lg: 'İyelik zamirleri (mine, yours, his, hers, ours, theirs) bir isim yerine geçer ve tek başına kullanılır: This bag is mine. İyelik sıfatları (my, your, her) ise her zaman bir isimle birlikte gelir: my bag. Akademik yazıda iyelik zamirleri tekrarı önlemek için karşılaştırmalarda kullanılır: “Our results differ from theirs.” Ayrıca “a friend of mine” gibi çift iyelik kalıbı günlük dilde yaygındır.',
    wn: ['İsmi tekrar etmemek: Is this your pen or mine?', 'Karşılaştırma: Their system is more efficient than ours.', 'Çift iyelik: a colleague of hers.', 'Kısa cevaplar: Whose is it? – It’s theirs.'],
    f: [
      ['İyelik sıfatı', 'my / your / his / her / its / our / their + isim', 'their policy'],
      ['İyelik zamiri', 'mine / yours / his / hers / ours / theirs (isimsiz)', 'The decision was theirs.'],
      ['Çift iyelik', 'a / an + isim + of + iyelik zamiri', 'a friend of mine'],
      ['Soru', 'Whose + isim / Whose is…?', 'Whose idea was this? – Mine.']
    ],
    x: [
      ['G', 'That’s not my coat – mine is black.'],
      ['A', 'Their findings were similar to ours, although their sample was larger.'],
      ['W2', 'Some countries spend more on education than on defence; others spend less on theirs.'],
      ['W2', 'Parents often believe that the responsibility is the school’s, not theirs.'],
      ['G', 'She’s an old friend of mine from university.'],
      ['R', 'The land was theirs until the government bought it in 1950.']
    ],
    c: [
      { t: 'İyelik sıfatı vs iyelik zamiri', h: ['Sıfat (+ isim)', 'Zamir (tek başına)'], r: [['my book', 'mine'], ['your car', 'yours'], ['her idea', 'hers'], ['our results', 'ours'], ['their country', 'theirs']], k: 'İyelik zamirlerinde kesme işareti yoktur: ✗ your’s, ✗ their’s.' }
    ],
    mx: [
      ['This is mine book.', 'This is my book.', 'İsimden önce iyelik sıfatı.'],
      ['The choice is your’s.', 'The choice is yours.', 'Kesme işareti yok.'],
      ['a friend of me', 'a friend of mine', 'Çift iyelikte zamir biçimi.']
    ]
  }
};
