/* =========================================================
   A1 ZENGİN ANLATIM KATMANI
   Her konu için (konu id'si anahtar):
     lg: temel mantık (derinlemesine açıklama)
     wn: ne zaman kullanılır (madde listesi)
     f:  yapısal formüller [[etiket, formül, örnek], ...]  (olumlu, olumsuz, soru, edilgen/devrik varyasyon)
     x:  bağlama göre örnekler [[bağlam, cümle], ...]
         bağlam kodları: G günlük · A akademik metin · W1 IELTS Writing Task 1 · W2 IELTS Writing Task 2 · R IELTS Reading
     c:  karşılaştırmalı kullanımlar [{ t: başlık, h: [sütunlar], r: [[satırlar]], k: akılda tutulacak kural }]
     mx: sınavda sık yapılan ek hatalar [[yanlış, doğru, açıklama], ...]
   ========================================================= */
export const RICH_A1 = {
  'a1-be': {
    lg: '“Be” bir eylem değil, bir bağlantı fiilidir: özneyi bir isme, sıfata, yere veya yaşa bağlar. Türkçede bu bağ çoğu zaman bir ekle (öğrenci-yim, evde-dir) kurulur; İngilizcede ise cümlede mutlaka görünür bir fiil olmalıdır. Bu yüzden “She happy” gibi fiilsiz cümleler İngilizcede yanlıştır. Akademik İngilizcede “be” tanımlama (X is a process in which…), sınıflandırma (X is one of…) ve durum bildirme (The figures are similar) işlevleriyle en sık kullanılan fiildir.',
    wn: ['Kimlik, meslek, milliyet: She is a doctor. They are Turkish.', 'Yaş, fiyat, ölçü, hava: I am 20. It is cold. The bag is 30 euros.', 'Yer ve durum: The keys are on the table. We are tired.', 'Tanım ve sınıflandırma (akademik): Photosynthesis is the process by which plants make food.'],
    f: [
      ['Olumlu', 'Özne + am / is / are + isim / sıfat / yer', 'The library is open until 10 p.m.'],
      ['Olumsuz', 'Özne + am not / isn’t / aren’t + …', 'The results aren’t significant.'],
      ['Soru', 'Am / Is / Are + özne + …?', 'Is this data reliable?'],
      ['Wh- sorusu', 'Soru kelimesi + am / is / are + özne?', 'Where are the figures from?'],
      ['There + be (varlık)', 'There is / There are + isim', 'There are three main reasons.']
    ],
    x: [
      ['G', 'My sister is a nurse and she is very busy this week.'],
      ['A', 'Water is essential for all known forms of life.'],
      ['A', 'Climate change is one of the most serious challenges of this century.'],
      ['W1', 'The highest figure is in 2020, when the proportion is almost 60%.'],
      ['W2', 'Education is the key to reducing poverty in developing countries.'],
      ['W2', 'It is true that technology is an important part of modern life.'],
      ['R', 'The Sahara is the largest hot desert in the world.']
    ],
    c: [
      { t: '“be” vs “have” (Türkçe “var / -dır” karışıklığı)', h: ['Anlam', 'be ile', 'have ile'], r: [['Yaş', 'I am 25.', '✗ I have 25.'], ['Durum / his', 'I am hungry / cold.', '✗ I have hungry.'], ['Sahiplik', '✗ I am a car.', 'I have a car.']], k: 'Yaş, açlık, soğuk, haklılık (I am right) “be” ile; sahip olunan şeyler “have” ile söylenir.' },
      { t: '“It is” vs “There is”', h: ['Yapı', 'İşlev', 'Örnek'], r: [['It is …', 'Bilinen bir şeyi / durumu tanımlar', 'It is a useful method.'], ['There is …', 'Bir şeyin VAR olduğunu ilk kez söyler', 'There is a useful method for this.']], k: 'İlk kez varlık bildiriyorsan “there is/are”; zaten bahsettiğin şeyi anlatıyorsan “it is”.' }
    ],
    mx: [
      ['The number of students very high.', 'The number of students is very high.', 'Sıfatla biten cümlede bile “be” fiili zorunludur.'],
      ['There is many reasons for this.', 'There are many reasons for this.', '“There + be” arkasındaki isme göre çekimlenir: çoğul isim → are.'],
      ['People is worried about pollution.', 'People are worried about pollution.', '“People” çoğuldur: are.']
    ]
  },
  'a1-pronouns': {
    lg: 'Zamirler bir ismin tekrarını önler ve metni akıcı kılar. İngilizcede zamirin biçimi cümledeki görevine göre değişir: özne (I, she), nesne (me, her), iyelik sıfatı (my, her + isim). Türkçede “onun” her cinsiyet için aynıdır; İngilizcede ise his (erkek), her (kadın), its (cansız/hayvan), their (çoğul) ayrımı vardır. Writing’de “it / they / this / these” gibi referans zamirleri Coherence & Cohesion puanının temelidir: önceki cümlelere geri bağlantı kurar.',
    wn: ['Cümlenin öznesi: She works here.', 'Fiilden veya edattan sonra nesne: Call me. This is for them.', 'Bir ismin sahibini göstermek: their homework, its population.', 'Önceki bir ifadeye geri gönderme (referans): Cities are growing. They need more housing.'],
    f: [
      ['Özne', 'I / you / he / she / it / we / they + fiil', 'They live in Ankara.'],
      ['Nesne', 'Fiil / edat + me / you / him / her / it / us / them', 'The teacher helped us.'],
      ['İyelik sıfatı', 'my / your / his / her / its / our / their + isim', 'The city and its population'],
      ['Olumsuz / soru', 'Zamir değişmez, yardımcı fiil eklenir', 'Does she know them?']
    ],
    x: [
      ['G', 'My parents live near me, so I visit them every weekend.'],
      ['A', 'The company changed its policy after the report was published.'],
      ['W1', 'Car use fell steadily. By contrast, cycling grew, and it reached 28% in 2020.'],
      ['W2', 'Many young people move to cities because they hope to find better jobs.'],
      ['W2', 'Governments should support families and their children.'],
      ['R', 'The bee collects nectar and carries it back to its hive.']
    ],
    c: [
      { t: '“its” vs “it’s”', h: ['Biçim', 'Anlam', 'Örnek'], r: [['its', 'onun (iyelik, cansız)', 'The country increased its exports.'], ['it’s', 'it is / it has kısaltması', 'It’s clear that exports increased.']], k: 'Kesme işareti (’) her zaman bir harfin düştüğünü gösterir. İyelikte kesme yok: its.' },
      { t: '“their / there / they’re”', h: ['Biçim', 'Anlam', 'Örnek'], r: [['their', 'onların', 'Students and their teachers'], ['there', 'orada / there is', 'There are two charts.'], ['they’re', 'they are', 'They’re very similar.']], k: 'Akademik yazıda kısaltma (they’re) kullanma; böylece karışıklığın yarısı ortadan kalkar.' }
    ],
    mx: [
      ['The government should help people and give they money.', 'The government should help people and give them money.', 'Fiilden sonra nesne zamiri gelir: them.'],
      ['Each country has it’s own culture.', 'Each country has its own culture.', 'İyelik “its” kesmesiz yazılır.'],
      ['Children need theirs parents.', 'Children need their parents.', 'İsimden önce iyelik sıfatı (their) gelir; “theirs” tek başına kullanılır.']
    ]
  },
  'a1-articles': {
    lg: 'Article’lar bir ismin okuyucu için “belirsiz / ilk kez bahsedilen” mi yoksa “belirli / bilinen” mi olduğunu gösterir. Türkçede bu ayrım çoğu zaman bağlamdan anlaşılır; İngilizcede ise tekil sayılabilir isim ASLA yalnız başına duramaz: a / an / the / my / this gibi bir belirleyici ister. a / an = “herhangi bir, bir tane”; the = “hangisi olduğunu ikimizin de bildiği”. Genel anlamda konuşurken çoğul ve sayılamayan isimler article’sız kullanılır: Cars pollute the air. Water is essential.',
    wn: ['İlk kez bahsedilen tekil şey: I saw a dog.', 'Daha önce bahsedilen veya tek olan şey: The dog was black. The sun, the internet.', 'Meslekler: She is an engineer.', 'Genel ifadeler (article yok): Children need sleep. Education is important.'],
    f: [
      ['a / an + tekil isim', 'a + ünsüz sesi / an + ünlü sesi', 'a university, an hour, an increase'],
      ['the + belirli isim', 'the + tekil / çoğul / sayılamayan', 'the figures in the table'],
      ['Ø (article yok)', 'Genel anlamda çoğul veya sayılamayan isim', 'Technology changes quickly.'],
      ['Olumsuz / soru', 'Article, isimle birlikte kalır', 'Is there a solution? There isn’t an easy answer.']
    ],
    x: [
      ['G', 'I bought a sandwich and an apple. The sandwich was delicious.'],
      ['A', 'The study examined the effects of sleep on memory.'],
      ['W1', 'The chart shows the percentage of households with an internet connection.'],
      ['W1', 'There was a sharp increase in the number of tourists.'],
      ['W2', 'Unemployment is a serious problem in many countries.'],
      ['W2', 'The internet has changed the way people communicate.'],
      ['R', 'An estimated one million species are at risk of extinction.']
    ],
    c: [
      { t: 'Genel anlam vs belirli anlam', h: ['Anlam', 'Cümle', 'Açıklama'], r: [['Genel', 'Students need support.', 'Tüm öğrenciler (genel bir gerçek)'], ['Belirli', 'The students in this survey needed support.', 'Ankette yer alan öğrenciler']], k: 'Genel konuşuyorsan “the” kullanma; isim bir ifadeyle sınırlanmışsa (in this survey, of the city) “the” gerekir.' },
      { t: '“a” vs “an” (sese göre)', h: ['Kelime', 'Article', 'Neden'], r: [['university', 'a', '/juː/ ünsüz sesiyle başlar'], ['hour', 'an', 'h okunmaz, ünlü sesle başlar'], ['MBA', 'an', '/em/ diye okunur']], k: 'Harfe değil, ilk SESE bak.' }
    ],
    mx: [
      ['Graph shows number of people who use the public transport.', 'The graph shows the number of people who use public transport.', 'Tekil sayılabilir isim (graph) belirleyicisiz kalamaz; “the number of” kalıptır; genel anlamda “public transport” article almaz.'],
      ['The pollution is a big problem in the big cities.', 'Pollution is a big problem in big cities.', 'Genel anlamda sayılamayan ve çoğul isimler article almaz.'],
      ['There was an huge rise.', 'There was a huge rise.', '“huge” ünsüz sesiyle başlar: a.']
    ]
  },
  'a1-plurals': {
    lg: 'İngilizcede sayılabilir isimler birden fazla şeyi anlatırken çoğul eki alır. Türkçeden farklı olarak sayıdan sonra da çoğul kullanılır: “üç kitap” = three books (✗ three book). Çoğul eki çoğunlukla -s / -es’tir, ama günlük ve akademik dilde sık geçen düzensiz çoğullar (people, children, women, data, criteria, phenomena) ayrıca öğrenilmelidir. Writing Task 1’de “number / percentage / proportion of + çoğul isim” kalıbı sürekli kullanılır.',
    wn: ['Bir sayıdan sonra (1 hariç): two cars, 20 countries.', 'Genel anlamda sayılabilir isimler: Cars are expensive.', '“many, few, a number of, several, both” sonrasında.', 'Task 1’de “the number of + çoğul isim”: the number of visitors.'],
    f: [
      ['Kural', 'isim + -s', 'student → students'],
      ['-s, -sh, -ch, -x, -o sonrası', 'isim + -es', 'box → boxes, potato → potatoes'],
      ['Ünsüz + y', 'y → ies', 'country → countries, city → cities'],
      ['-f / -fe', 'f → ves', 'life → lives, half → halves'],
      ['Düzensiz', 'özel biçim', 'person → people, child → children, criterion → criteria']
    ],
    x: [
      ['G', 'There are two children and three adults in the car.'],
      ['A', 'These phenomena have been observed in several countries.'],
      ['W1', 'The number of international students doubled between 2005 and 2015.'],
      ['W1', 'Both countries experienced a fall in exports.'],
      ['W2', 'Many people believe that cities should invest in more parks.'],
      ['R', 'The researchers interviewed 200 women and 150 men.']
    ],
    c: [
      { t: '“people” vs “persons” vs “peoples”', h: ['Kelime', 'Kullanım', 'Örnek'], r: [['people', 'insanlar (günlük ve akademik, çoğul)', 'Many people work from home.'], ['persons', 'resmi / hukuki metinler', 'Missing persons'], ['peoples', 'halklar, milletler', 'The indigenous peoples of Australia']], k: 'IELTS’te neredeyse her zaman “people” doğru seçimdir ve çoğul fiil alır.' },
      { t: '“the number of” vs “a number of”', h: ['Kalıp', 'Anlam', 'Fiil'], r: [['the number of students', 'öğrencilerin sayısı', 'tekil: The number … is'], ['a number of students', 'birçok öğrenci', 'çoğul: A number of … are']], k: 'İkisi de arkasından çoğul isim alır; ama fiil uyumu farklıdır.' }
    ],
    mx: [
      ['The number of car increased.', 'The number of cars increased.', '“the number of” arkasından çoğul isim gelir.'],
      ['Three million peoples visited the city.', 'Three million people visited the city.', '“people” zaten çoğuldur.'],
      ['Many country have this problem.', 'Many countries have this problem.', '“many” sonrası çoğul isim ve çoğul fiil.']
    ]
  },
  'a1-demonstratives': {
    lg: 'This / that / these / those, bir ismin konuşana yakın mı uzak mı olduğunu gösterir. Yalnız fiziksel mesafe değil, zaman ve metin içi mesafe de önemlidir: “this” az önce söylenen veya şimdi olan şeyi, “that” daha önceki ya da uzaktaki bir şeyi gösterir. Akademik yazıda “this + isim” (this trend, these changes) bir önceki cümlenin fikrini özetleyip ileri taşımanın en güçlü yoludur; tek başına “this” yerine “this + özetleyici isim” kullanmak tutarlılığı artırır.',
    wn: ['Yakındaki tekil / çoğul şey: this book / these books.', 'Uzaktaki tekil / çoğul şey: that house / those houses.', 'Bir önceki fikre geri gönderme: This problem…, These figures…', 'Karşılaştırmada tekrarı önleme: The cost in 2020 was higher than that in 2010.'],
    f: [
      ['Tekil', 'this / that + tekil isim', 'this chart, that year'],
      ['Çoğul', 'these / those + çoğul isim', 'these countries, those years'],
      ['Zamir olarak', 'this / that / these / those (isimsiz)', 'This is important.'],
      ['Karşılaştırma ikamesi', 'that of / those of', 'The population of Tokyo is larger than that of London.']
    ],
    x: [
      ['G', 'Can you pass me that bag? These shoes are too small.'],
      ['A', 'This finding suggests that sleep improves memory.'],
      ['W1', 'Car use fell by 24 percentage points. This decline was the largest of all modes.'],
      ['W1', 'Exports from Germany were higher than those from France.'],
      ['W2', 'Some people work long hours. This can lead to serious health problems.'],
      ['R', 'These results contradict those of earlier studies.']
    ],
    c: [
      { t: '“this” vs “it” (referans)', h: ['Kelime', 'Neye gönderir', 'Örnek'], r: [['it', 'Belirli bir isme', 'The tax was introduced in 2010. It was unpopular.'], ['this (+ isim)', 'Bir önceki cümlenin tüm fikrine', 'Prices rose sharply. This trend continued.']], k: 'Bütün bir fikri işaret ediyorsan “this + özetleyici isim” kullan: this increase, this approach.' },
      { t: '“that of” vs “those of”', h: ['Karşılaştırılan', 'İkame', 'Örnek'], r: [['tekil / sayılamayan', 'that of', 'The rate in China was higher than that of India.'], ['çoğul', 'those of', 'Prices in 2020 were higher than those of 2010.']], k: 'Aynı ismi tekrar etmemek için kullanılır; tekil–çoğul uyumuna dikkat.' }
    ],
    mx: [
      ['This people are very kind.', 'These people are very kind.', '“people” çoğul: these.'],
      ['The population of Paris is smaller than London.', 'The population of Paris is smaller than that of London.', 'Nüfus nüfusla karşılaştırılmalı; şehirle değil.'],
      ['This show that the policy failed.', 'This shows that the policy failed.', '“This” tekil özne: shows.']
    ]
  },
  'a1-have-got': {
    lg: '“Have got” İngiliz İngilizcesinde sahiplik, aile ilişkileri, fiziksel özellik ve hastalık anlatır; anlamı “have” ile aynıdır. Fark biçimdedir: have got’ta yardımcı fiil “have / has” kendisidir; soru ve olumsuzda “do” kullanılmaz. Akademik ve resmi yazıda “have got” yerine yalın “have” tercih edilir; “have got” konuşma dilinin yapısıdır. Ayrıca “have got” geçmiş zamanda kullanılmaz: geçmişte “had” denir.',
    wn: ['Sahiplik: I’ve got a new laptop.', 'Aile ve ilişkiler: She has got two brothers.', 'Fiziksel özellikler: He’s got blue eyes.', 'Hastalık / sorun: I’ve got a headache. We’ve got a problem.'],
    f: [
      ['Olumlu', 'I / you / we / they + have got; he / she / it + has got', 'She has got a car.'],
      ['Olumsuz', 'haven’t got / hasn’t got', 'We haven’t got enough time.'],
      ['Soru', 'Have / Has + özne + got …?', 'Have you got a pen?'],
      ['“have” karşılığı (resmi)', 'Özne + have / has; olumsuz: don’t have', 'The city has a population of two million.']
    ],
    x: [
      ['G', 'Have you got any brothers or sisters? – Yes, I’ve got one sister.'],
      ['G', 'I haven’t got time to cook tonight.'],
      ['A', 'Many developing countries have limited access to clean water.'],
      ['W1', 'In 2020, around 90% of households had a computer.'],
      ['W2', 'Young people today have more opportunities than their parents had.'],
      ['R', 'The island has a mild climate and fertile soil.']
    ],
    c: [
      { t: '“have got” vs “have”', h: ['', 'have got', 'have'], r: [['Olumsuz', 'I haven’t got a car.', 'I don’t have a car.'], ['Soru', 'Have you got a car?', 'Do you have a car?'], ['Geçmiş', '✗ (kullanılmaz)', 'I had a car.'], ['Eylem anlamı', '✗ have got breakfast', 'have breakfast / a shower']], k: 'Writing’de her zaman “have / has / had” kullan; “have got” konuşma dilidir.' }
    ],
    mx: [
      ['Do you have got a pen?', 'Have you got a pen? / Do you have a pen?', 'İki yapı karıştırılmaz.'],
      ['In 1990 few people have got a mobile phone.', 'In 1990, few people had a mobile phone.', 'Geçmişte “had” kullanılır.'],
      ['The country has got many problems (Task 2’de).', 'The country has many problems.', 'Akademik yazıda yalın “have / has”.']
    ]
  },
  'a1-present-simple': {
    lg: 'Present simple, zamandan bağımsız olarak “her zaman doğru olan” şeyleri anlatır: alışkanlıklar, rutinler, kalıcı durumlar, bilimsel gerçekler ve tablolar. Akademik İngilizcenin ana zamanıdır: teoriler, tanımlar ve genel iddialar present simple ile yazılır. Writing Task 1’de zaman belirtmeyen grafikler, süreç diyagramları ve haritalar present simple ile anlatılır; Task 2 makalesinin büyük bölümü de bu zamandadır. En sık hata, üçüncü tekil şahıs (he / she / it) eki -s’nin unutulmasıdır.',
    wn: ['Alışkanlık ve rutin: I get up at seven.', 'Kalıcı durum ve gerçekler: Water boils at 100°C.', 'Süreç diyagramı: The paper is sorted and then it goes to the factory.', 'Genel iddia ve görüş (Task 2): Exercise improves mental health.'],
    f: [
      ['Olumlu', 'I / you / we / they + V1; he / she / it + V1-s', 'The chart shows…; Prices rise in winter.'],
      ['Olumsuz', 'don’t / doesn’t + V1', 'This approach doesn’t work.'],
      ['Soru', 'Do / Does + özne + V1?', 'Does the graph include 2020?'],
      ['Edilgen', 'am / is / are + V3', 'The leaves are dried and packed.']
    ],
    x: [
      ['G', 'My father works in a hospital and starts work at 7 a.m.'],
      ['A', 'The human brain consumes about 20% of the body’s energy.'],
      ['W1', 'The diagram illustrates how paper is recycled.'],
      ['W1', 'First, used paper is collected and sorted by grade.'],
      ['W2', 'Regular exercise reduces the risk of heart disease.'],
      ['W2', 'I believe that governments play a vital role in education.'],
      ['R', 'Most desert plants store water in their leaves or stems.']
    ],
    c: [
      { t: 'Present simple vs present continuous', h: ['', 'Present simple', 'Present continuous'], r: [['Anlam', 'Genel, kalıcı, rutin', 'Şu an / geçici / gelişen'], ['Örnek', 'She works in a bank.', 'She is working from home this week.'], ['Akademik', 'Cities grow when industry develops.', 'Cities are growing rapidly in Asia.']], k: 'Kalıcı gerçek → simple; şu an olan veya değişmekte olan durum → continuous.' },
      { t: 'Durum fiilleri (stative verbs)', h: ['Fiil grubu', 'Örnek fiiller', 'Doğru kullanım'], r: [['Düşünce', 'believe, know, understand', 'I believe that… (✗ I am believing)'], ['Sahiplik', 'have, own, belong', 'The city has two airports.'], ['Duygu', 'like, prefer, want, need', 'Many people prefer cars.']], k: 'Durum fiilleri continuous olmaz; Task 2’de “I am agree / I am believing” yazma.' }
    ],
    mx: [
      ['The graph show the number of visitors.', 'The graph shows the number of visitors.', 'Tekil özne (graph) → -s.'],
      ['I am agree with this view.', 'I agree with this view.', '“agree” bir fiildir; “be” ile kullanılmaz.'],
      ['Technology make our lives easier.', 'Technology makes our lives easier.', 'Sayılamayan isimler tekil fiil alır.']
    ]
  },
  'a1-frequency': {
    lg: 'Sıklık zarfları bir eylemin ne kadar sık olduğunu gösterir ve genelde present simple ile kullanılır. Yerleri sabittir: ana fiilden ÖNCE, ama “be” fiilinden ve yardımcı fiilden SONRA gelir. Akademik yazıda sıklık zarfları genellemeyi yumuşatmak için önemlidir: “Children always prefer…” gibi mutlak ifadeler yerine “Children often / usually / tend to prefer…” demek, Task 2’de daha dengeli ve savunulabilir bir argüman kurar.',
    wn: ['Rutinler: I usually walk to work.', 'Genellemeyi yumuşatmak (Task 2): Young people often spend…', 'Sıklık soruları: How often do you…? – Twice a week.', 'Hiç olmayan durumlar: Rural areas rarely have fast internet.'],
    f: [
      ['Ana fiil ile', 'Özne + sıklık zarfı + fiil', 'She often travels for work.'],
      ['“be” ile', 'Özne + be + sıklık zarfı', 'Public transport is usually cheaper.'],
      ['Olumsuz', 'Özne + don’t / doesn’t + always / often + fiil', 'Students don’t always have time.'],
      ['Soru', 'Do / Does + özne + ever / often + fiil?', 'Do you ever work at weekends?'],
      ['Sıklık öbekleri (cümle sonu)', 'once / twice / three times + a week / a year', 'The data is updated twice a year.']
    ],
    x: [
      ['G', 'I never drink coffee in the evening because I can’t sleep.'],
      ['A', 'Such diseases are rarely fatal if they are treated early.'],
      ['W1', 'Car use was always higher than bus use during the period.'],
      ['W2', 'Children who spend hours online often have less time for exercise.'],
      ['W2', 'Expensive solutions are not always the most effective ones.'],
      ['R', 'These birds usually migrate in large groups.']
    ],
    c: [
      { t: 'Sıklık skalası', h: ['Zarf', 'Yaklaşık sıklık', 'Örnek'], r: [['always', '%100', 'It always rains here in May.'], ['usually / generally', '%80–90', 'Prices usually rise in summer.'], ['often / frequently', '%60–70', 'Students often feel stressed.'], ['sometimes', '%40–50', 'The service is sometimes late.'], ['rarely / seldom', '%5–10', 'Such events rarely happen.'], ['never', '%0', 'The figure never exceeded 20%.']], k: 'Task 2’de “always / never” yerine “often / rarely / tend to” ile genellemeni temkinli yap.' }
    ],
    mx: [
      ['She goes always to the gym.', 'She always goes to the gym.', 'Zarf ana fiilden önce gelir.'],
      ['They usually are late.', 'They are usually late.', '“be” fiilinden sonra gelir.'],
      ['All teenagers always use phones in class.', 'Many teenagers often use phones in class.', 'Aşırı genelleme Task Response puanını düşürür.']
    ]
  },
  'a1-there-is': {
    lg: '“There is / there are”, bir şeyin bir yerde veya durumda VAR olduğunu ilk kez söylemek için kullanılır; Türkçedeki “var / yok” yapısının karşılığıdır. “There” burada “orada” anlamına gelmez; cümlenin biçimsel öznesidir. Fiil, arkasından gelen isme göre çekimlenir. Task 1’de en çok kullanılan yapılardan biridir: “There was a sharp increase in…”, “There were fewer visitors in 2020.” Bu yapı, fiil yerine isim kullanarak cümle çeşitliliği sağlar.',
    wn: ['Bir yerde bir şeyin bulunması: There is a park near my house.', 'Bir değişimi isimle anlatmak (Task 1): There was a dramatic fall in sales.', 'Sorun / sebep / görüş tanıtmak (Task 2): There are several reasons for this.', 'Sayı ve miktar: There were 20 participants in the study.'],
    f: [
      ['Olumlu', 'There is + tekil / sayılamayan; There are + çoğul', 'There is a clear difference. There are two reasons.'],
      ['Olumsuz', 'There isn’t (a / any) / There aren’t (any) / There is no', 'There is no evidence for this.'],
      ['Soru', 'Is there…? / Are there…? / How many… are there?', 'Are there any exceptions?'],
      ['Geçmiş', 'There was / There were', 'There was a slight rise in 2010.'],
      ['Gelecek / modal', 'There will be / There may be / There has been', 'There has been a steady increase since 2000.']
    ],
    x: [
      ['G', 'There aren’t any eggs in the fridge, but there is some milk.'],
      ['A', 'There is growing evidence that air pollution affects brain development.'],
      ['W1', 'There was a significant increase in the number of cyclists after 2010.'],
      ['W1', 'There were just over 10 million visitors in 2020.'],
      ['W2', 'There are several ways in which governments could reduce traffic.'],
      ['W2', 'There is no doubt that technology has transformed education.'],
      ['R', 'There are more than 20,000 known species of bees.']
    ],
    c: [
      { t: '“there is” vs “have”', h: ['Yapı', 'Odak', 'Örnek'], r: [['There is / are', 'Varlık; yer veya durum', 'There are two airports in the city.'], ['have / has', 'Sahiplik; özneye ait olma', 'The city has two airports.']], k: 'İkisi de doğru olabilir; Task 1’de ikisini dönüşümlü kullanmak çeşitlilik sağlar.' },
      { t: 'Fiil ile vs isim ile değişim (Task 1)', h: ['Yapı', 'Örnek', 'Not'], r: [['Fiil', 'Sales increased sharply in 2010.', 'Özne + fiil + zarf'], ['There + be + isim', 'There was a sharp increase in sales in 2010.', 'sıfat + isim; “in + konu”']], k: 'Aynı paragrafta iki yapıyı karıştırmak Grammatical Range puanını yükseltir.' }
    ],
    mx: [
      ['It has many problems in big cities.', 'There are many problems in big cities.', 'Türkçedeki “var” → there is / are; “it has” değil.'],
      ['There was an increase of sales.', 'There was an increase in sales.', '“increase / rise / fall in + konu”; “of + miktar”.'],
      ['There is three main causes.', 'There are three main causes.', 'Fiil arkadaki isme göre çekimlenir.']
    ]
  },
  'a1-can': {
    lg: '“Can” bir modal fiildir: kendinden sonra yalın fiil (V1) alır, şahsa göre değişmez (he can, ✗ he cans) ve soru/olumsuzda yardımcı fiil gerektirmez. Temel anlamları yetenek, izin, rica ve genel olasılıktır. Akademik yazıda “can” genel bir olasılığı veya potansiyeli anlatmak için çok sık kullanılır: “Air pollution can cause serious diseases.” Bu, “always causes” demekten daha doğru ve temkinli bir iddiadır.',
    wn: ['Yetenek: She can speak three languages.', 'İzin ve rica: Can I open the window? Can you help me?', 'Genel olasılık (akademik): Stress can affect sleep.', 'Olanaksızlık: The system can’t handle so many users.'],
    f: [
      ['Olumlu', 'Özne + can + V1', 'Technology can improve learning.'],
      ['Olumsuz', 'Özne + cannot / can’t + V1', 'Small farms cannot compete with large companies.'],
      ['Soru', 'Can + özne + V1?', 'Can renewable energy meet demand?'],
      ['Edilgen', 'can + be + V3', 'This problem can be solved by investment.'],
      ['Geçmiş yetenek', 'could / was able to + V1', 'In 1990, few people could afford a computer.']
    ],
    x: [
      ['G', 'I can’t come tonight, but I can meet you tomorrow.'],
      ['A', 'Bacteria can survive in extreme temperatures.'],
      ['W1', 'As the diagram shows, the recycled pulp can be used to make new paper.'],
      ['W2', 'Online courses can make education accessible to people in remote areas.'],
      ['W2', 'This issue cannot be solved by individuals alone.'],
      ['R', 'Some trees can live for more than a thousand years.']
    ],
    c: [
      { t: '“can” vs “be able to”', h: ['', 'can', 'be able to'], r: [['Şimdiki zaman', 'I can swim.', 'I am able to swim. (daha resmi)'], ['Gelecek', '✗ will can', 'People will be able to work remotely.'], ['Present perfect', '✗ have can', 'Scientists have been able to…']], k: '“can” her zamana girmez; gelecek ve perfect zamanlarda “be able to” kullan.' },
      { t: '“can” vs “may” (olasılık)', h: ['Modal', 'Anlam', 'Örnek'], r: [['can', 'Genel olarak mümkün (bilinen gerçek)', 'Smoking can cause cancer.'], ['may / might', 'Bu durumda belki (belirsiz tahmin)', 'This policy may reduce traffic.']], k: '“can” genel potansiyeli, “may” belirli bir tahmini anlatır.' }
    ],
    mx: [
      ['People can to work from home.', 'People can work from home.', 'Modal fiilden sonra “to” gelmez.'],
      ['In the future, robots will can do most jobs.', 'In the future, robots will be able to do most jobs.', 'İki modal yan yana gelmez.'],
      ['This problem can solve by the government.', 'This problem can be solved by the government.', 'Sorun kendini çözmez: edilgen “can be solved”.']
    ]
  },
  'a1-prepositions': {
    lg: 'In / on / at hem zaman hem yer için kullanılır ve aynı mantığı izler: “in” en geniş çerçeve (yıl, ay, şehir, ülke, kapalı alan), “on” bir yüzey veya belirli bir gün, “at” tam bir nokta (saat, adres, belirli yer). Task 1’de zaman edatları sürekli kullanılır: “in 2010”, “in the 1990s”, “between 2000 and 2020”, “from … to …”, “by 2030”, “over the period”. Bu edatlarda yapılan küçük hatalar Grammatical Accuracy puanını doğrudan düşürür.',
    wn: ['Zaman: at 6 p.m. / on Monday / in July / in 2020.', 'Yer: at the station / on the wall / in the room.', 'Task 1 zaman aralıkları: from 2000 to 2020, between 1990 and 2010.', 'Sabit öbekler: at night, at the weekend, on time, in time.'],
    f: [
      ['at', 'saat, belirli an, tam nokta', 'at 9 a.m., at the end of the period, at the airport'],
      ['on', 'gün, tarih, yüzey', 'on Friday, on 5 May, on the map'],
      ['in', 'ay, yıl, yüzyıl, dönem, şehir, ülke', 'in 2015, in the 1990s, in Asia'],
      ['Task 1 aralıkları', 'from X to Y / between X and Y / over + dönem', 'from 1990 to 2010, over the 20-year period'],
      ['Zaman sınırı', 'by + zaman (en geç) / until + zaman (o ana kadar sürekli)', 'by 2030, until 2015']
    ],
    x: [
      ['G', 'The meeting is at 10 o’clock on Monday in the main hall.'],
      ['A', 'The theory was first proposed in the nineteenth century.'],
      ['W1', 'In 2000, car use stood at 58%, but by 2020 it had fallen to 34%.'],
      ['W1', 'Between 2005 and 2015, the figure rose from 9% to 21%.'],
      ['W2', 'In many countries, young people move to cities at the age of 18.'],
      ['R', 'The festival takes place on the first Sunday in June.']
    ],
    c: [
      { t: 'Task 1 sayı edatları', h: ['Edat', 'Anlam', 'Örnek'], r: [['to', 'son değer (… ‘e)', 'rose to 40%'], ['by', 'değişim miktarı (… kadar)', 'rose by 10%'], ['from … to …', 'başlangıç ve son değer', 'rose from 30% to 40%'], ['at', 'bir noktadaki değer', 'stood at 40% / peaked at 45%'], ['of', 'isimle miktar', 'a rise of 10%']], k: '“to” varılan yeri, “by” farkı gösterir: rose to 40% ≠ rose by 40%.' },
      { t: '“by” vs “until”', h: ['Edat', 'Anlam', 'Örnek'], r: [['by', 'en geç o zamana kadar (tek olay)', 'By 2030, the figure will reach 50%.'], ['until', 'o zamana kadar sürekli', 'The figure remained stable until 2010.']], k: '“until” süreklilik, “by” bir tarihe kadar gerçekleşme bildirir.' }
    ],
    mx: [
      ['The number increased by 30% to 40% (aslında 30’dan 40’a).', 'The number increased from 30% to 40%.', '“by” fark, “from … to” başlangıç–bitiş değeridir.'],
      ['In the 2010 sales were low.', 'In 2010, sales were low.', 'Yıllardan önce “the” gelmez (on yıllarda gelir: in the 2010s).'],
      ['On the period between 2000 and 2020…', 'Over / During the period between 2000 and 2020…', 'Dönem için “over / during”.']
    ]
  },
  'a1-imperatives': {
    lg: 'Emir kipi, öznesiz yalın fiille kurulur ve talimat, uyarı, tavsiye veya davet bildirir. İngilizcede emir her zaman kaba değildir; “please” ve uygun tonla nazik bir talimattır. Akademik bağlamda emir kipi yönergelerde (Read the passage. Write at least 150 words.) ve süreç tariflerinde görülür. Ancak Writing Task 1 süreç diyagramlarında emir kipi KULLANILMAZ; adımlar present simple passive ile anlatılır.',
    wn: ['Talimat: Open your books. Turn left.', 'Uyarı: Be careful! Don’t touch that.', 'Tavsiye: Take a break every hour.', 'Sınav yönergeleri: Choose the correct letter. Write NO MORE THAN TWO WORDS.'],
    f: [
      ['Olumlu', 'V1 + …', 'Read the question carefully.'],
      ['Olumsuz', 'Don’t + V1', 'Don’t copy the question.'],
      ['Nazik', 'Please + V1 / V1 + please', 'Please sit down.'],
      ['Birlikte öneri', 'Let’s + V1 / Let’s not + V1', 'Let’s start with the introduction.'],
      ['Vurgulu', 'Do + V1 (ısrarlı davet)', 'Do come in!']
    ],
    x: [
      ['G', 'Turn off your phone and don’t forget your passport.'],
      ['A', 'Consider the following example before reading the next section.'],
      ['R', 'Choose NO MORE THAN TWO WORDS from the passage for each answer.'],
      ['W1', '(Süreç) ✗ Collect the paper. → ✓ First, the paper is collected.'],
      ['W2', '(Görüş yerine) ✗ Don’t use cars. → ✓ People should use cars less often.'],
      ['G', 'Let’s meet at the café near the station.']
    ],
    c: [
      { t: 'Emir kipi vs “should” (Task 2 önerileri)', h: ['Yapı', 'Ton', 'Uygunluk'], r: [['Ban cars in city centres.', 'Doğrudan emir', 'Task 2’de uygunsuz'], ['Cars should be banned in city centres.', 'Akademik öneri', 'Task 2’de doğru'], ['Governments could consider banning…', 'Temkinli öneri', 'Band 7+ için ideal']], k: 'Makalede okuyucuya emir verme; öneriyi “should / could / it is advisable to” ile yap.' }
    ],
    mx: [
      ['Not open the door.', 'Don’t open the door.', 'Olumsuz emir “don’t” ile kurulur.'],
      ['Firstly, collect the bottles and wash them. (Task 1)', 'Firstly, the bottles are collected and washed.', 'Süreç anlatımı edilgendir.'],
      ['You must think about the environment! (Task 2)', 'It is important to consider the environment.', 'Okuyucuya doğrudan seslenme; nesnel ton kullan.']
    ]
  },
  'a1-countable': {
    lg: 'İngilizcede isimler ikiye ayrılır: sayılabilen (a book, two books) ve sayılamayan (water, information, advice). Sayılamayan isimler çoğul eki almaz, “a / an” almaz ve tekil fiille kullanılır. Türkçede sayılabilen bazı kavramlar İngilizcede sayılamaz: information, advice, research, equipment, furniture, evidence, knowledge, traffic. Akademik yazıda bu isimler çok sık geçer ve yanlış kullanımları (✗ informations, ✗ an evidence) sınav görevlisinin dikkatini hemen çeker.',
    wn: ['Miktar sorma ve söyleme: some / any / much / many.', 'Teklif ve rica: Would you like some tea?', 'Akademik soyut isimler: research, evidence, knowledge, pollution.', 'Task 1’de birimlerle: tonnes of rice, litres of water, units of electricity.'],
    f: [
      ['Sayılabilir', 'a / an + tekil; some / many / a few + çoğul', 'a study, some studies, many studies'],
      ['Sayılamayan', 'Ø / some / much / a little + isim (tekil fiil)', 'Research shows… Some evidence suggests…'],
      ['Olumsuz', 'not any / no + isim', 'There isn’t any evidence. There is no evidence.'],
      ['Soru', 'Is there any…? / Are there any…? / How much / How many…?', 'How much water is used in agriculture?'],
      ['Sayılamayanı saymak', 'a piece of / an item of / a type of + isim', 'a piece of advice, a piece of research']
    ],
    x: [
      ['G', 'Can I have some water? – Sorry, there isn’t any water left.'],
      ['A', 'Recent research has provided new evidence about memory.'],
      ['W1', 'Agriculture used the largest amount of water in Egypt.'],
      ['W1', 'The number of cars rose, while the amount of traffic on rural roads fell.'],
      ['W2', 'Children need advice and support from their parents.'],
      ['R', 'Little information is available about the early history of the island.']
    ],
    c: [
      { t: 'Sık karıştırılan sayılamayan isimler', h: ['Yanlış', 'Doğru', 'Sayılabilir alternatif'], r: [['informations', 'information', 'a fact / two facts'], ['advices', 'advice', 'a suggestion / two suggestions'], ['researches', 'research', 'a study / several studies'], ['equipments', 'equipment', 'a tool / some machines'], ['an evidence', 'evidence / a piece of evidence', 'a sign / an indication']], k: 'Çoğul yapmak istiyorsan sayılabilir bir eş anlamlı seç: studies, suggestions, facts.' },
      { t: '“number” vs “amount”', h: ['Kelime', 'İsim türü', 'Örnek'], r: [['the number of', 'sayılabilir çoğul', 'the number of tourists'], ['the amount of', 'sayılamayan', 'the amount of energy'], ['the proportion of', 'her ikisi (oran)', 'the proportion of households / of energy']], k: 'Task 1’de “amount of people” yazmak klasik bir hatadır.' }
    ],
    mx: [
      ['The amount of students increased.', 'The number of students increased.', '“students” sayılabilir: number.'],
      ['There are many researches about this topic.', 'There are many studies on this topic. / There is a lot of research on this topic.', '“research” sayılamaz.'],
      ['Pollutions are a big problem.', 'Pollution is a big problem.', 'Sayılamayan isim tekil fiil alır.']
    ]
  },
  'a1-question-words': {
    lg: 'Soru kelimeleri, evet/hayır cevabı yerine bilgi isteyen soruların başında gelir. Yapı çoğunlukla “Soru kelimesi + yardımcı fiil + özne + ana fiil” şeklindedir. Önemli bir istisna: soru kelimesi cümlenin ÖZNESİNİ soruyorsa (Who called you? What happened?) yardımcı fiil “do / did” kullanılmaz. Reading’de soru kelimeleri, metinde hangi bilgiyi arayacağını söyler: “When” tarih, “How many” sayı, “Why” sebep, “Who” kişi arar. Task 2’de “why / how” soruları makalenin hangi kısmının cevaplanacağını belirler.',
    wn: ['Bilgi soruları: Where do you live? What time is it?', 'Reading soru tiplerinde aranan bilgiyi belirleme.', 'Task 2’de iki parçalı soruları çözümleme: Why is this happening? What can be done?', 'Dolaylı sorular: I don’t know where he lives.'],
    f: [
      ['Nesne / bilgi sorusu', 'Soru kelimesi + do / does / did + özne + V1?', 'Why do people move to cities?'],
      ['“be” ile', 'Soru kelimesi + am / is / are + özne?', 'What is the main reason?'],
      ['Özne sorusu', 'Who / What + fiil (do yok)', 'What causes air pollution? Who invented the telephone?'],
      ['How + sıfat / zarf', 'How many / much / long / often / far + …?', 'How many people took part?'],
      ['Dolaylı soru', '… + soru kelimesi + özne + fiil (düz sıra)', 'It is unclear why the number fell.']
    ],
    x: [
      ['G', 'Where did you go on holiday, and how long did you stay?'],
      ['A', 'Researchers want to understand how memories are formed.'],
      ['R', 'Which paragraph explains why the project failed?'],
      ['W2', 'Why are more people choosing to live alone? What effects does this have?'],
      ['W2', 'It is difficult to predict how technology will change education.'],
      ['W1', 'The diagram shows how electricity is generated from wind.']
    ],
    c: [
      { t: 'Doğrudan soru vs dolaylı soru', h: ['Tür', 'Kelime sırası', 'Örnek'], r: [['Doğrudan', 'yardımcı fiil + özne', 'Why did the figure fall?'], ['Dolaylı', 'özne + fiil (düz cümle)', 'The report explains why the figure fell.']], k: 'Dolaylı soruda soru sırası ve soru işareti kullanılmaz.' },
      { t: 'Özne sorusu vs nesne sorusu', h: ['Tür', 'Örnek', 'Anlam'], r: [['Özne', 'Who called Tom?', 'Tom’u biri aradı; kim?'], ['Nesne', 'Who did Tom call?', 'Tom birini aradı; kimi?']], k: 'Özneyi soruyorsan “did” yok.' }
    ],
    mx: [
      ['The chart shows how many people does use the bus.', 'The chart shows how many people use the bus.', 'Dolaylı soruda yardımcı fiil kullanılmaz.'],
      ['What did happen in 2010?', 'What happened in 2010?', 'Özne sorusunda “did” yok.'],
      ['Why people are moving to cities? (başlık olarak)', 'Why are people moving to cities?', 'Doğrudan soruda yardımcı fiil özneden önce gelir.']
    ]
  },
  'a1-present-continuous': {
    lg: 'Present continuous (am / is / are + V-ing) şu anda devam eden, geçici veya değişmekte olan durumları anlatır. Odak, eylemin “sürmekte” olmasıdır. Akademik ve IELTS bağlamında en önemli kullanımı, günümüzde süregelen eğilimleri anlatmaktır: “The number of elderly people is increasing.” “More people are choosing to live alone.” Bu cümleler Task 2 girişlerinde (background statement) çok sık kullanılır. Durum fiilleri (know, believe, belong) continuous olmaz.',
    wn: ['Konuşma anında olan: She is talking on the phone.', 'Geçici durumlar: I am living with friends this month.', 'Süregelen eğilimler (Task 2 giriş): Cities are becoming more crowded.', 'Planlanmış gelecek: We are meeting at five tomorrow.'],
    f: [
      ['Olumlu', 'Özne + am / is / are + V-ing', 'The population is ageing.'],
      ['Olumsuz', 'Özne + am not / isn’t / aren’t + V-ing', 'Wages aren’t keeping up with prices.'],
      ['Soru', 'Am / Is / Are + özne + V-ing?', 'Are young people reading less?'],
      ['Edilgen', 'am / is / are + being + V3', 'More houses are being built on farmland.']
    ],
    x: [
      ['G', 'I can’t talk now – I’m cooking dinner.'],
      ['A', 'Sea levels are rising faster than scientists predicted.'],
      ['W2', 'An increasing number of people are working from home.'],
      ['W2', 'Traditional skills are disappearing as technology develops.'],
      ['W1', '(Gelecek tahmini olan grafikte) The figure is expected to keep rising.'],
      ['R', 'Researchers are currently testing a new vaccine.']
    ],
    c: [
      { t: 'Present continuous vs present simple (Task 2)', h: ['Amaç', 'Zaman', 'Örnek'], r: [['Değişen eğilim', 'continuous', 'More people are buying electric cars.'], ['Genel gerçek', 'simple', 'Electric cars produce less pollution.'], ['Kişisel görüş', 'simple', 'I believe this trend is positive.']], k: 'Giriş cümlesinde trend için continuous, argümanlarda gerçekler için simple kullan.' }
    ],
    mx: [
      ['Nowadays more people are prefer cars.', 'Nowadays more people prefer cars.', '“prefer” durum fiilidir; continuous olmaz.'],
      ['The world population growing quickly.', 'The world population is growing quickly.', '“be” yardımcı fiili zorunlu.'],
      ['New roads are building in the city.', 'New roads are being built in the city.', 'Yollar kendini inşa etmez: edilgen continuous.']
    ]
  },
  'a1-possessive-s': {
    lg: '’s eki (iyelik), bir şeyin kime veya neye ait olduğunu gösterir: the student’s book (öğrencinin kitabı). Kural olarak insanlar, hayvanlar, ülkeler, kurumlar ve zaman ifadeleri için ’s; cansız nesneler ve soyut kavramlar için çoğunlukla “of” kullanılır (the end of the year, the cause of the problem). Akademik yazıda ülke ve kurumlarla ’s yaygındır: “China’s economy”, “the government’s policy”. “Whose” ise sahibi soran soru kelimesidir.',
    wn: ['Kişi ve hayvanlar: my sister’s car, the dog’s food.', 'Ülke, şehir, kurum: Japan’s population, the university’s budget.', 'Zaman ifadeleri: today’s news, a week’s holiday.', 'Sahibi sormak: Whose bag is this?'],
    f: [
      ['Tekil isim', 'isim + ’s', 'the country’s exports'],
      ['-s ile biten çoğul', 'isim + ’', 'the students’ results, the countries’ figures'],
      ['Düzensiz çoğul', 'isim + ’s', 'children’s health, people’s opinions'],
      ['of yapısı', 'the + isim + of + isim', 'the cost of living, the end of the period'],
      ['Soru', 'Whose + isim + …?', 'Whose idea was it?']
    ],
    x: [
      ['G', 'This is my brother’s laptop, not mine. Whose phone is that?'],
      ['A', 'The Earth’s atmosphere protects us from radiation.'],
      ['W1', 'Germany’s exports were twice as high as France’s.'],
      ['W1', 'By the end of the period, the bicycle’s share had risen to 28%.'],
      ['W2', 'Parents’ attitudes have a strong influence on children’s behaviour.'],
      ['R', 'The city’s first hospital was built in 1820.']
    ],
    c: [
      { t: '’s vs of', h: ['Durum', 'Tercih', 'Örnek'], r: [['Kişi / ülke / kurum', '’s', 'the government’s decision'], ['Cansız nesne / soyut', 'of', 'the price of oil, the causes of crime'], ['Uzun ifade', 'of', 'the opinions of people who live in rural areas']], k: 'Sahip uzun bir öbekse “of” kullan; kısa bir insan/kurum ise ’s.' },
      { t: 'student’s vs students’', h: ['Biçim', 'Anlam', 'Örnek'], r: [['student’s', 'bir öğrencinin', 'the student’s score'], ['students’', 'öğrencilerin', 'the students’ scores'], ['students', 'öğrenciler (iyelik yok)', 'The students passed.']], k: 'Kesme işaretinin yeri sahiplerin sayısını gösterir.' }
    ],
    mx: [
      ['The childrens’ education', 'The children’s education', '“children” -s ile bitmez: ’s.'],
      ['The table’s end shows the totals.', 'The end of the table shows the totals.', 'Cansız nesnelerde “of”.'],
      ['Who’s book is this?', 'Whose book is this?', '“who’s” = who is; sahiplik “whose”.']
    ]
  }
};
