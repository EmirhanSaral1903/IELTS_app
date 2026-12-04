/* =========================================================
   C2 ZENGİN ANLATIM KATMANI
   Alanlar: lg, wn, f, x (G · A · W1 · W2 · R), c, mx
   ========================================================= */
export const RICH_C2 = {
  'c2-inversion-advanced': {
    lg: 'C2 düzeyindeki devrik yapılar vurgu, derece ve sonuç ilişkilerini edebî ve resmi bir üslupla kurar. “So + sıfat + be + özne + that” ve “Such + be + isim + that” bir sonucun büyüklüğünü vurgular: “So severe was the drought that crops failed.” “Nowhere / In no way / On no account / Little” gibi olumsuz öğeler başa geldiğinde devrik yapı kurulur. Karşılaştırmalarda “as / than” sonrası da isteğe bağlı devrik kullanılır: “…than did the previous generation.” Task 2’de tek bir cümlede kullanılması bile Band 8–9 dilinin göstergesidir; ama doğal akışı bozmamalıdır.',
    wn: ['Sonucu vurgulama: So great was the demand that tickets sold out in minutes.', 'Güçlü olumsuzluk: Nowhere is this more evident than in education.', 'Küçümseme / farkındalık: Little did they know that…', 'Resmi karşılaştırma: Young people spend more online than do their parents.'],
    f: [
      ['So + sıfat + be + özne', 'So + sıfat + be + özne + that + sonuç', 'So rapid was the growth that infrastructure could not keep up.'],
      ['Such + be + isim', 'Such + be + (the) + isim + that + sonuç', 'Such was the impact of the report that the law was changed.'],
      ['Nowhere / In no way', 'Nowhere / In no way + yardımcı + özne + fiil', 'Nowhere is the problem more serious than in coastal cities.'],
      ['Little', 'Little + do / did + özne + V1 (farkında değildi)', 'Little did the inventors realise how the device would be used.'],
      ['Karşılaştırmada', '… than / as + yardımcı fiil + özne', 'Women now live longer than do men in almost every country.']
    ],
    x: [
      ['G', 'So tired was I that I fell asleep on the train.'],
      ['A', 'Such was the scale of the epidemic that hospitals were overwhelmed.'],
      ['W2', 'Nowhere is the gap between rich and poor more visible than in large cities.'],
      ['W2', 'In no way should economic growth justify the destruction of natural habitats.'],
      ['R', 'Little did the early settlers know that the land beneath them held vast oil reserves.'],
      ['R', 'Urban bees produce more honey than do their rural counterparts.']
    ],
    c: [
      { t: 'Normal vs vurgulu sonuç', h: ['Normal', 'Devrik'], r: [['The storm was so strong that trees fell.', 'So strong was the storm that trees fell.'], ['The impact was such that the law changed.', 'Such was the impact that the law changed.'], ['This is not more evident anywhere.', 'Nowhere is this more evident.']], k: 'Devrik yapıyı makalede en fazla bir-iki kez, vurgunun gerçekten gerektiği yerde kullan.' }
    ],
    mx: [
      ['So severe the damage was that…', 'So severe was the damage that…', '“So + sıfat” sonrası fiil özneden önce.'],
      ['Little they knew about the risks.', 'Little did they know about the risks.', '“Little” başta → did + özne + V1.'],
      ['Such the impact was that…', 'Such was the impact that…', '“Such + be + isim” sırası.']
    ]
  },
  'c2-fronting': {
    lg: 'Fronting (öne alma), normalde cümlenin sonunda olan bir öğeyi (nesne, tümleç, yer zarfı, sıfat) başa alarak bilgi yapısını değiştirir. İngilizcede bilinen bilgi başta, yeni bilgi sonda olma eğilimindedir (given–new). Fronting, bir önceki cümleyle bağlantı kurmak, karşıtlık yaratmak veya bir unsuru vurgulamak için kullanılır: “This view I cannot accept.” Yer zarfları öne alındığında hareket fiilleriyle devrik yapı kurulabilir: “On the hill stands an ancient castle.” Akademik ve edebî üslubun inceliklerindendir; Reading pasajlarındaki bu yapıları çözmek C2 okuma becerisidir.',
    wn: ['Bağlantı ve karşıtlık: Some ideas I agree with; others I reject.', 'Yer betimlemesi: At the centre of the square stands a statue.', 'Sıfat vurgusu: Particularly striking is the rise in cycling.', 'Bilgi akışını düzenleme (given → new).'],
    f: [
      ['Nesne öne alma', 'Nesne + özne + fiil', 'This argument I find unconvincing.'],
      ['Tümleç öne alma', 'Sıfat öbeği + be + özne', 'Particularly noteworthy is the sharp fall in 2020.'],
      ['Yer zarfı + devrik', 'Yer zarfı + fiil (come / stand / lie / sit) + özne', 'Between the two buildings lies a small garden.'],
      ['As / though ile', 'Sıfat + as / though + özne + fiil', 'Popular as the policy is, it remains costly.'],
      ['Participle öne alma', 'V3 / V-ing öbeği + be + özne', 'Also included in the report are recommendations for schools.']
    ],
    x: [
      ['G', 'That film I will never forget.'],
      ['A', 'Of greater concern is the long-term effect on groundwater.'],
      ['W1', 'Most striking is the collapse in arrivals in 2020.'],
      ['W2', 'Some of these arguments I accept; others, however, are less convincing.'],
      ['R', 'Beneath the ice lies a lake that has been sealed for millions of years.'],
      ['R', 'Equally important were the changes in farming methods.']
    ],
    c: [
      { t: 'Normal sıra vs fronting', h: ['Normal', 'Fronting', 'Etkisi'], r: [['The rise in cycling is particularly striking.', 'Particularly striking is the rise in cycling.', 'Yeni bilgi sona: vurgu'], ['An old castle stands on the hill.', 'On the hill stands an old castle.', 'Betimleyici, edebî'], ['I cannot accept this view.', 'This view I cannot accept.', 'Karşıtlık vurgusu']], k: 'Fronting’i bilgiyi bir önceki cümleye bağlamak için kullan; amaçsız kullanım yapay durur.' }
    ],
    mx: [
      ['On the hill an old castle stands it.', 'On the hill stands an old castle.', 'Zamir tekrarı yok; fiil özneden önce.'],
      ['Particularly striking the rise in cycling is.', 'Particularly striking is the rise in cycling.', 'Tümleç öne alındığında be + özne.'],
      ['Into the room he came running. (✓) / Into the room came he.', 'Into the room he came. / Into the room came the children.', 'Zamir özneyle devrik yapılmaz; isim özneyle yapılır.']
    ]
  },
  'c2-concessive': {
    lg: 'İleri kabul (concessive) yapıları bir gerçeği kabul edip ona rağmen karşıt bir görüş öne sürer; Task 2’de karşı argümanı tanıyıp çürütmenin en sofistike yoludur. “Much as I admire…, …” (ne kadar … olsa da), “Sıfat / zarf + as / though + özne + fiil” (Expensive as it is, …), “However + sıfat + özne + fiil” (However hard they try, …), “Whatever / Whichever / No matter how…” ve “Be that as it may” gibi kalıplar Band 8–9 tartışma dilinin temelidir. Ayrıca “albeit + sıfat / zarf” kısa bir kabul ekler.',
    wn: ['Karşı görüşü kabul edip çürütme: Much as I sympathise with this view, …', 'Bir özelliğe rağmen: Useful as technology is, it cannot replace teachers.', 'Derece fark etmeksizin: However much money is spent, …', 'Kısa kabul: The economy recovered, albeit slowly.'],
    f: [
      ['Much as', 'Much as + özne + fiil, ana cümle', 'Much as I value tradition, some customs must change.'],
      ['Sıfat + as / though', 'Sıfat / zarf + as / though + özne + fiil', 'Convenient as online shopping is, it harms local shops.'],
      ['However + sıfat / zarf', 'However + sıfat + özne + be / fiil', 'However effective the policy may be, it is unpopular.'],
      ['No matter / Whatever', 'No matter how / what / who + …; Whatever + isim + …', 'No matter how strict the law is, some people will break it.'],
      ['albeit', 'cümle, albeit + sıfat / zarf / isim öbeği', 'Sales rose, albeit at a slower rate.'],
      ['Be that as it may / Even so', 'Cümle başı kabul', 'Be that as it may, the costs cannot be ignored.']
    ],
    x: [
      ['G', 'Tired as I was, I kept working until midnight.'],
      ['A', 'Promising as these results are, they must be confirmed by larger studies.'],
      ['W1', 'Train use increased throughout the period, albeit modestly.'],
      ['W2', 'Much as I agree that tourism brings income, its environmental cost is too high.'],
      ['W2', 'However advanced technology becomes, human teachers will remain essential.'],
      ['R', 'No matter how carefully the experiment was designed, some error was unavoidable.']
    ],
    c: [
      { t: 'Kabul yapılarının derecesi', h: ['Yapı', 'Ton', 'Örnek'], r: [['Although X, Y', 'nötr', 'Although it is expensive, it is effective.'], ['Despite X, Y', 'nötr (isim)', 'Despite its cost, it is effective.'], ['Expensive as it is, Y', 'resmi, vurgulu', 'Expensive as it is, it is effective.'], ['Much as I agree…, Y', 'tartışmacı, kişisel', 'Much as I agree, I have doubts.'], ['Admittedly X. However, Y.', 'akademik, iki cümle', 'Admittedly, it is costly. However, …']], k: 'Task 2’de karşı paragrafı bu yapılarla aç, ardından kendi görüşünle kapat.' }
    ],
    mx: [
      ['As expensive as it is, it is popular. (kabul anlamında)', 'Expensive as it is, it is popular.', 'Kabul yapısında baştaki “as” düşer.'],
      ['However the policy is effective, it is unpopular.', 'However effective the policy is, it is unpopular.', '“However + sıfat” birlikte gelir.'],
      ['Sales rose, albeit they rose slowly.', 'Sales rose, albeit slowly.', '“albeit” tam cümle almaz.']
    ]
  },
  'c2-unreal-past': {
    lg: 'Unreal past, geçmiş zaman biçiminin GERÇEK DIŞI veya mesafeli anlam için kullanılmasıdır. “It’s (high / about) time + past simple” gecikmiş bir eylemi eleştirir: “It’s time governments acted.” “Would rather + özne + past simple” başkasının davranışına dair tercihi bildirir: “I’d rather you didn’t smoke.” “As if / as though + past” gerçek dışı bir benzetme kurar. “Suppose / supposing / what if + past” varsayım bildirir. Task 2’de “It is high time that…” yapısı, bir önerinin aciliyetini vurgulamanın etkili ve sofistike bir yoludur.',
    wn: ['Gecikmiş eylem: It is high time we took climate change seriously.', 'Başkası için tercih: I’d rather you came tomorrow.', 'Gerçek dışı benzetme: He talks as if he knew everything.', 'Varsayım: Suppose the internet stopped working tomorrow.'],
    f: [
      ['It’s (high / about) time', 'It’s (high) time + özne + past simple', 'It is high time governments invested in renewable energy.'],
      ['It’s time + to V1', 'It’s time (for + kişi) + to V1 (genel)', 'It’s time for us to leave.'],
      ['would rather + özne + past', 'Özne + would rather + başka özne + past simple', 'I would rather children didn’t use phones at school.'],
      ['as if / as though', 'as if + past simple / past perfect (gerçek dışı)', 'They behave as if resources were unlimited.'],
      ['suppose / what if', 'Suppose / Supposing / What if + past simple / past perfect', 'What if oil ran out tomorrow?']
    ],
    x: [
      ['G', 'It’s time you went to bed – it’s nearly midnight.'],
      ['G', 'I’d rather you didn’t tell anyone about this.'],
      ['A', 'Some economists model the market as if consumers were perfectly rational.'],
      ['W2', 'It is high time that governments treated plastic pollution as a global emergency.'],
      ['W2', 'Many people consume resources as though they were infinite.'],
      ['R', 'Suppose the ice sheets melted completely: sea levels would rise by over 60 metres.']
    ],
    c: [
      { t: '“would rather” iki yapısı', h: ['Yapı', 'Anlam', 'Örnek'], r: [['would rather + V1', 'kendi tercihim', 'I’d rather stay at home.'], ['would rather + özne + past', 'başkasının yapmasını tercih', 'I’d rather you stayed at home.'], ['would rather + özne + past perfect', 'geçmişe dair (keşke)', 'I’d rather you hadn’t said that.']], k: 'Özne değişiyorsa past simple gelir.' },
      { t: '“as if” gerçek vs gerçek dışı', h: ['Cümle', 'Anlam'], r: [['It looks as if it is going to rain.', 'Muhtemel (gerçek)'], ['He acts as if he were the boss.', 'Değil (gerçek dışı)']], k: 'Gerçek dışılık zaman kaydırmayla gösterilir.' }
    ],
    mx: [
      ['It’s time the government takes action.', 'It’s time the government took action.', '“It’s time + özne” past simple ister.'],
      ['I’d rather you don’t smoke here.', 'I’d rather you didn’t smoke here.', 'Başka özne → past simple.'],
      ['He spends money as if he is a millionaire.', 'He spends money as if he were a millionaire.', 'Gerçek dışı benzetme past (were).']
    ]
  },
  'c2-absolute-constructions': {
    lg: 'Absolute (mutlak) yapılar, kendi öznesi olan ama çekimli fiili olmayan bir öbekle ana cümleye ek bilgi (sebep, koşul, eşzamanlı durum) ekler: “The meeting over, everyone went home.” “Weather permitting, we will sail tomorrow.” Ayrıca kalıplaşmış participle öbekleri (generally speaking, judging by, considering, given that, all things considered, strictly speaking) cümleye yorum katar ve öznesi ana cümleyle aynı olmak zorunda değildir. Akademik ve edebî yazıda yoğun, şık bir üslup sağlar; Task 2’de “All things considered, …” veya “Given that…” gibi kalıplar sonuç ve gerekçe paragraflarında çok kullanışlıdır.',
    wn: ['Eşzamanlı durum: She stood there, her hands shaking.', 'Koşul: Weather permitting, the event will take place outdoors.', 'Sebep / zaman: The work done, they went home.', 'Kalıplaşmış yorum: Given the evidence, …; Judging by the data, …'],
    f: [
      ['İsim + participle', 'İsim öbeği + V-ing / V3, ana cümle', 'The project completed, the team moved on.'],
      ['İsim + sıfat / edat öbeği', 'İsim + sıfat / with + isim + …', 'He left the room, his face pale.'],
      ['with + isim + participle', 'with + isim + V-ing / V3', 'With prices rising, many families are struggling.'],
      ['Kalıplaşmış öbekler', 'Generally speaking / Judging by / Considering / Given (that) / All things considered', 'Given that resources are limited, priorities must be set.'],
      ['Koşul kalıbı', 'İsim + permitting / willing', 'Time permitting, we will discuss the second chart.']
    ],
    x: [
      ['G', 'Dinner finished, we went for a walk along the river.'],
      ['A', 'All other variables being equal, larger samples yield more reliable results.'],
      ['W1', 'With car use falling steadily, cycling became the second most popular mode by 2020.'],
      ['W2', 'All things considered, the benefits of remote work outweigh its drawbacks.'],
      ['W2', 'Given that obesity is rising, governments should regulate food advertising.'],
      ['R', 'The war over, the city slowly began to rebuild its economy.']
    ],
    c: [
      { t: 'Participle clause vs absolute construction', h: ['', 'Participle clause', 'Absolute construction'], r: [['Özne', 'ana cümlenin öznesiyle aynı', 'kendi öznesi var'], ['Örnek', 'Having finished the work, they went home.', 'The work finished, they went home.'], ['Bağlaçlı karşılık', 'After they had finished the work, …', 'After the work had been finished, …']], k: 'Öbeğin kendi öznesi varsa absolute yapıdır ve “dangling participle” hatası olmaz.' }
    ],
    mx: [
      ['Judging the data, sales are falling.', 'Judging by the data, sales are falling.', 'Kalıp “judging by / from”.'],
      ['With the prices rise, people buy less.', 'With prices rising, people buy less.', '“with + isim + V-ing”.'],
      ['Given the resources are limited that…', 'Given that resources are limited, …', '“Given that + cümle” veya “Given + isim”.']
    ]
  },
  'c2-characteristic-will-would': {
    lg: '“Will” ve “would” yalnızca gelecek veya koşul için değil, karakteristik, tipik ve tekrarlanan davranışları anlatmak için de kullanılır. Şimdiki zamanda “will” birinin tipik davranışını (Boys will be boys; He will sit for hours reading), geçmişte “would” geçmişteki alışkanlıkları (As a child, I would spend hours in the garden) anlatır. Vurgulu “WILL / WOULD” ve “keep (on) + V-ing” ise sinir bozucu, ısrarlı davranışları eleştirir: “He will keep interrupting!” Akademik metinlerde genel eğilimleri anlatmak için de kullanılır: “Water will always find the lowest point.”',
    wn: ['Tipik davranış: My cat will sleep anywhere warm.', 'Geçmiş alışkanlık (anlatı): Every Sunday we would visit our grandparents.', 'Sinir bozucu ısrar: She will leave the door open!', 'Doğal eğilim (akademik): Prices will tend to rise when supply falls.'],
    f: [
      ['Şimdi karakteristik', 'Özne + will + V1', 'Most students will leave revision until the last minute.'],
      ['Geçmiş alışkanlık', 'Özne + would + V1 (yalnızca eylemler)', 'In the 1950s, families would gather around the radio.'],
      ['Israr / eleştiri', 'Özne + WILL / keep (on) + V-ing', 'Some drivers keep ignoring the speed limit.'],
      ['Eğilim', 'will tend to / will often + V1', 'Consumers will often choose price over quality.'],
      ['Olumsuz', 'won’t / wouldn’t + V1 (inatla reddetme)', 'The car won’t start. He wouldn’t listen.']
    ],
    x: [
      ['G', 'My grandfather would tell us stories every evening.'],
      ['G', 'He will keep borrowing my things without asking!'],
      ['A', 'A gas will expand to fill whatever container it is placed in.'],
      ['W2', 'Given the choice, most people will opt for convenience over sustainability.'],
      ['W2', 'In the past, children would often leave school at fourteen to work.'],
      ['R', 'Bees will travel up to five kilometres in search of nectar.']
    ],
    c: [
      { t: '“would” vs “used to” (geçmiş alışkanlık)', h: ['', 'would', 'used to'], r: [['Eylem', 'We would play outside.', 'We used to play outside.'], ['Durum', '✗ We would live in a village.', 'We used to live in a village.'], ['Anlatı içinde', 'Tekrarlanan sahneleri canlandırır', 'Bağlamı kurar']], k: 'Anlatıyı “used to” ile başlat, ayrıntıları “would” ile sürdür.' }
    ],
    mx: [
      ['When I was young, I would have long hair.', 'When I was young, I used to have long hair.', 'Durumlar “would” ile anlatılmaz.'],
      ['He keeps to interrupt me.', 'He keeps interrupting me.', '“keep + V-ing”.'],
      ['People will to choose the cheaper option.', 'People will choose the cheaper option.', '“will” + yalın fiil.']
    ]
  },
  'c2-advanced-comparison': {
    lg: 'İleri karşılaştırma yapıları iki değişken arasındaki ilişkiyi, karşılaştırma derecesini ve zamansal sırayı ince biçimde ifade eder. “The + comparative …, the + comparative …” paralel artış/azalışı (The more we consume, the more we waste), “nowhere near / nothing like / not nearly as … as” büyük farkı, “every bit as … as” tam eşitliği, “far from + V-ing / sıfat” beklenenin tersini, “no sooner … than” art arda olayları anlatır. Task 1’de ilişki ve oran anlatımı, Task 2’de neden–sonuç argümanları için Band 8+ dilinin parçasıdır.',
    wn: ['Paralel değişim: The older people get, the less they sleep.', 'Büyük fark: Bus use was nowhere near as high as car use.', 'Tam eşitlik: Online courses can be every bit as rigorous as traditional ones.', 'Beklentinin tersi: Far from solving the problem, the law made it worse.'],
    f: [
      ['The … the …', 'The + comparative (+ özne + fiil), the + comparative (+ özne + fiil)', 'The higher the tax, the lower the consumption.'],
      ['Büyük fark', 'nowhere near / nothing like / not nearly + as … as', 'Train use was nowhere near as popular as car use.'],
      ['Tam eşitlik', 'every bit / just + as … as', 'Rural schools are every bit as important as urban ones.'],
      ['far from', 'far from + V-ing / sıfat / isim', 'Far from declining, demand increased.'],
      ['Kat karşılaştırması', 'twice / three times / half + as … as / the + isim + of', 'Spending was three times what it had been in 2000.'],
      ['Giderek artan', 'comparative + and + comparative', 'Cities are becoming more and more crowded.']
    ],
    x: [
      ['G', 'The more I practise, the more confident I feel.'],
      ['A', 'The greater the distance from the coast, the lower the rainfall.'],
      ['W1', 'Bus use was nowhere near as high as car use at any point in the period.'],
      ['W1', 'By 2022, internet use among the over-65s was almost five times what it had been in 2010.'],
      ['W2', 'Far from isolating people, technology can strengthen social connections.'],
      ['R', 'The deeper the divers went, the colder and darker the water became.']
    ],
    c: [
      { t: 'Fark derecesi ifadeleri', h: ['Derece', 'İfade'], r: [['eşit', 'just as / every bit as … as'], ['biraz farklı', 'not quite as … as / slightly less … than'], ['çok farklı', 'nowhere near / nothing like / not nearly as … as'], ['ters', 'far from + V-ing']], k: 'Task 1’de verideki farkın büyüklüğünü doğru dereceyle aktar.' },
      { t: '“The … the …” varyasyonları', h: ['Kısa', 'Uzun'], r: [['The sooner, the better.', 'The sooner we act, the better the outcome will be.'], ['The bigger the city, the higher the rent.', 'The bigger a city becomes, the higher rents tend to be.']], k: 'İki yarıda da “the + comparative” zorunludur.' }
    ],
    mx: [
      ['More you study, more you learn.', 'The more you study, the more you learn.', '“The … the …” iki “the” ister.'],
      ['Bus use was nowhere near as high than car use.', 'Bus use was nowhere near as high as car use.', '“as … as”.'],
      ['Far from to solve the problem, …', 'Far from solving the problem, …', '“far from + V-ing”.']
    ]
  },
  'c2-agreement': {
    lg: 'Özne–fiil uyumu C2 düzeyinde karmaşık öznelerle sınanır. Kurallar: “a number of + çoğul” çoğul fiil, “the number of + çoğul” tekil fiil alır; “each / every / either / neither / none of” resmi yazıda tekil (none of ve neither of için çoğul da kabul edilir); “either … or / neither … nor” fiile yakın olan özneye uyar; para, zaman, mesafe miktarları tekil bir bütün sayılır (Ten years is a long time); “the police, people, cattle” çoğul; “news, economics, physics” tekil; topluluk isimleri (government, team) İngiliz İngilizcesinde her ikisiyle kullanılabilir ama metin içinde tutarlı olmalıdır. Task 1’de bu hatalar en sık puan kaybettiren dilbilgisi hatalarıdır.',
    wn: ['Task 1 ölçü ifadeleri: The number of… was / A number of… were.', 'Miktar ve oranlar: 60% of the population lives… / 60% of people live…', 'Belirleyiciler: Each of the countries has…', 'Uzak özne: The rise in prices, together with low wages, has…'],
    f: [
      ['the number / a number', 'The number of + çoğul + tekil fiil / A number of + çoğul + çoğul fiil', 'The number of users has doubled. A number of users have complained.'],
      ['Yüzde / kesir', '% / half / most + of + isim → fiil isme uyar', '40% of the land is farmed. 40% of farmers are women.'],
      ['each / every / either / neither', '+ tekil fiil (resmi)', 'Each of the four countries uses water differently.'],
      ['either … or / neither … nor', 'Fiil yakın özneye uyar', 'Neither the manager nor the employees were informed.'],
      ['Ara öbekler', 'Özne + (along with / as well as / together with …) + özneye uygun fiil', 'The minister, along with her advisers, was criticised.'],
      ['Miktar bütün olarak', 'Para / zaman / mesafe + tekil fiil', 'Five million dollars was spent on the project.']
    ],
    x: [
      ['G', 'Neither of my brothers lives nearby.'],
      ['A', 'The data suggest that a number of factors are involved. (data: akademik çoğul)'],
      ['W1', 'The proportion of households with a computer was just over 50% in 2005.'],
      ['W1', 'Around 79% of Egypt’s water was used for agriculture, while 14% went to homes.'],
      ['W2', 'The availability of cheap flights, as well as rising incomes, has fuelled tourism.'],
      ['R', 'None of the early settlements has survived intact.']
    ],
    c: [
      { t: 'Uyum tuzakları', h: ['Özne', 'Fiil', 'Örnek'], r: [['The number of …', 'tekil', 'The number of tourists was…'], ['A number of …', 'çoğul', 'A number of tourists were…'], ['Each / Every …', 'tekil', 'Every student has…'], ['People / The police', 'çoğul', 'The police are investigating.'], ['News / Economics', 'tekil', 'The news is good.'], ['Data', 'çoğul (akademik) / tekil (genel)', 'The data show / The data shows']], k: 'Fiil, “of”tan sonraki isme değil, cümlenin asıl öznesine bakar (yüzde ve kesirler hariç).' }
    ],
    mx: [
      ['The percentage of students who passed were high.', 'The percentage of students who passed was high.', 'Asıl özne “percentage”.'],
      ['Each of the countries have their own system.', 'Each of the countries has its own system.', '“Each” tekil.'],
      ['The rise in prices, together with low wages, have caused hardship.', 'The rise in prices, together with low wages, has caused hardship.', 'Ara öbek özneyi değiştirmez.']
    ]
  },
  'c2-get-passive-need-doing': {
    lg: 'Get-passive (get + V3), “be” edilgenine alternatif olarak beklenmedik, istenmeyen veya bir değişim içeren olayları anlatır: “He got injured”, “Three people got arrested”. Günlük dile aittir; akademik yazıda “be” tercih edilir. “Need + V-ing” ve “need to be + V3” bir şeyin yapılması gerektiğini edilgen anlamla bildirir: “The roof needs repairing / needs to be repaired.” “Want + V-ing” (İngiliz, gündelik) ve “require + V-ing” de benzer işlev görür. Ayrıca edilgene alternatifler: “undergo, receive, suffer + isim” yapıları akademik çeşitlilik sağlar.',
    wn: ['İstenmeyen / beklenmedik olay: My bike got stolen.', 'Değişim süreci: They got married last year.', 'Yapılması gereken iş: The system needs updating.', 'Akademik alternatif: The building underwent renovation.'],
    f: [
      ['get + V3', 'Özne + get / got + V3', 'Many workers got laid off during the recession.'],
      ['need + V-ing', 'Özne + need(s) + V-ing (edilgen anlam)', 'The policy needs rethinking.'],
      ['need to be + V3', 'Özne + need(s) + to be + V3 (daha resmi)', 'These regulations need to be updated.'],
      ['Edilgen alternatifleri', 'undergo / receive / suffer / come under + isim', 'The project came under heavy criticism.'],
      ['Olumsuz / soru', 'didn’t get + V3 / Does it need + V-ing?', 'Did anyone get hurt? Does the data need cleaning?']
    ],
    x: [
      ['G', 'I got caught in the rain on the way home.'],
      ['G', 'Your hair needs cutting.'],
      ['A', 'The samples underwent rigorous testing before publication.'],
      ['W2', 'Public transport in many cities badly needs modernising.'],
      ['W2', 'Outdated laws on data privacy need to be revised urgently.'],
      ['R', 'The ship got trapped in the ice for nine months.']
    ],
    c: [
      { t: '“be” passive vs “get” passive', h: ['', 'be + V3', 'get + V3'], r: [['Ton', 'nötr, resmi', 'gündelik, olay/değişim vurgusu'], ['Örnek', 'He was injured in the accident.', 'He got injured playing football.'], ['Akademik yazı', 'Tercih edilir', 'Kaçınılır']], k: 'Task 2’de “get + V3” yerine “be + V3” kullan.' },
      { t: '“need doing” vs “need to do” vs “need to be done”', h: ['Yapı', 'Anlam'], r: [['The car needs washing.', 'Araba yıkanmalı (edilgen anlam).'], ['The car needs to be washed.', 'Aynı anlam, daha resmi.'], ['I need to wash the car.', 'Ben yıkamalıyım (etken).']], k: '“need + V-ing” özne eylemi yapmaz, eylemden etkilenir.' }
    ],
    mx: [
      ['The roof needs to repair.', 'The roof needs repairing. / The roof needs to be repaired.', 'Edilgen anlam için V-ing veya to be V3.'],
      ['(Task 2) Many species got extinct.', 'Many species have become extinct.', 'Akademik yazıda “become”; “get” gündeliktir.'],
      ['The proposal underwent many criticisms.', 'The proposal came under heavy criticism.', 'Doğru collocation: come under criticism.']
    ]
  },
  'c2-discourse-markers': {
    lg: 'Söylem belirleyicileri (discourse markers) fikirler arasındaki mantıksal ilişkiyi işaret eder: ekleme, karşıtlık, kabul, sonuç, örnekleme, yeniden ifade ve özetleme. C2 düzeyinde amaç “Firstly, Secondly, In conclusion” gibi mekanik bağlaçların ötesine geçip ince ilişkileri doğru ifadelerle kurmaktır: “That said” (bununla birlikte), “By the same token” (aynı mantıkla), “Notwithstanding” (-e rağmen, resmi), “Insofar as” (… olduğu ölçüde), “To put it another way” (başka bir deyişle). Coherence & Cohesion’da Band 8 tanımı “bağlaçların dikkat çekmeyecek kadar doğal kullanımıdır”: az ama yerinde kullanım esastır.',
    wn: ['Kabul + karşıt nokta: That said, there are limits to this approach.', 'Paralel mantık: By the same token, businesses should…', 'Resmi kabul: Notwithstanding these concerns, the project went ahead.', 'Kapsam sınırlama: Insofar as the data is reliable, the trend is clear.'],
    f: [
      ['Kabul / karşıtlık', 'That said, / Having said that, / Even so, / Notwithstanding + isim', 'That said, the costs are considerable.'],
      ['Ekleme / paralellik', 'By the same token, / Equally, / Moreover, / What is more,', 'By the same token, employers must take responsibility.'],
      ['Sonuç', 'Consequently, / As a result, / Hence + isim / Thus,', 'Hence the need for stricter regulation.'],
      ['Yeniden ifade', 'In other words, / To put it another way, / That is to say,', 'In other words, the policy has failed.'],
      ['Kapsam / derece', 'Insofar as / To the extent that / In this respect,', 'Insofar as technology saves time, it is beneficial.'],
      ['Özetleme', 'On balance, / All in all, / Ultimately,', 'On balance, the advantages outweigh the drawbacks.']
    ],
    x: [
      ['G', 'The hotel was expensive. That said, the service was excellent.'],
      ['A', 'Notwithstanding its limitations, the study provides valuable insights.'],
      ['W1', 'Overall, car use declined, whereas cycling grew; in other words, commuting habits shifted towards greener modes.'],
      ['W2', 'Remote work saves commuting time. By the same token, it reduces traffic and emissions.'],
      ['W2', 'On balance, I believe that the benefits of tourism outweigh its costs, provided it is well managed.'],
      ['R', 'The theory was widely accepted; however, insofar as it ignored social factors, it was incomplete.']
    ],
    c: [
      { t: 'Mekanik vs doğal bağlantı', h: ['Mekanik (Band 6)', 'Doğal (Band 8)'], r: [['Firstly, … Secondly, … Thirdly, …', 'One reason is… Another factor is… Perhaps most importantly, …'], ['In addition, moreover, furthermore (art arda)', 'Bağlaç + referans: This, in turn, … / Such measures…'], ['In conclusion, to sum up, …', 'On balance, … / Ultimately, …']], k: 'Her cümleye bağlaç koyma; zamirler (this, such, these) ve isimleştirme ile de bağlantı kur.' },
      { t: 'Yakın anlamlı ama farklı', h: ['İfade', 'Anlam'], r: [['however', 'karşıtlık'], ['that said / having said that', 'az önce söyleneni kabul edip sınırlama'], ['nevertheless / even so', 'buna rağmen (beklenmeyen sonuç)'], ['on the other hand', 'madalyonun öbür yüzü (iki taraf)'], ['on the contrary', 'tam tersine (yanlış bir düşünceyi düzeltme)']], k: '“on the contrary” iki tarafı karşılaştırmak için değil, bir iddiayı reddetmek için kullanılır.' }
    ],
    mx: [
      ['On the contrary, public transport is cheaper. (yalnızca karşılaştırma)', 'On the other hand, public transport is cheaper.', '“on the contrary” bir iddiayı reddeder.'],
      ['Notwithstanding that it is expensive, …', 'Notwithstanding the cost, … / Although it is expensive, …', '“notwithstanding” genellikle isim alır.'],
      ['Moreover, furthermore, in addition, the policy is cheap.', 'Moreover, the policy is cheap.', 'Bağlaç yığılması mekaniktir.']
    ]
  }
};
