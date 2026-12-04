/* =========================================================
   CEFR A2 — Temel seviye dilbilgisi
   (Konu biçimi için a1.js başlığına bakın.)
   ========================================================= */
export const A2 = {
  id: 'A2',
  name: 'A2 · Temel',
  desc: 'Geçmişi anlatma, gelecek planları, karşılaştırma ve temel modal fiiller.',
  topics: [
    {
      id: 'a2-past-be', t: 'Past simple of “be” (was / were)', s: 'Geçmişteki durum, yer ve özellikleri anlatma.',
      u: [
        '“Be” fiilinin geçmiş hâli iki biçimdedir: I / he / she / it → was; you / we / they → were.',
        'Olumsuz: wasn’t / weren’t. Soru: Was / Were + özne…?',
        'Geçmişte bir yerde olmak, bir duygu ya da özellik için kullanılır: “I was at home.”, “The film was boring.” Doğum: “I was born in 2001.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Olumlu', 'Olumsuz', 'Soru'], r: [
          ['I / he / she / it', 'was', 'wasn’t', 'Was he…?'], ['you / we / they', 'were', 'weren’t', 'Were they…?']
        ] }
      ],
      ex: ['I was very tired last night.', 'Where were you yesterday?', 'The shops weren’t open on Sunday.', 'Was the exam difficult?', 'She was born in Ankara.', 'There were a lot of people at the concert.'],
      m: [
        ['I born in 1999.', 'I was born in 1999.', 'Doğum “was/were born” ile söylenir.'],
        ['They was at school.', 'They were at school.', 'They → were.'],
        ['Did you be at home?', 'Were you at home?', '“Be” geçmişte did ile soru yapmaz.']
      ],
      qs: [
        ['We ___ in Paris last summer.', ['was', 'were', 'are'], 1, 'We → were.'],
        ['___ your teacher angry yesterday?', ['Were', 'Was', 'Did'], 1, 'Teacher (he/she) → Was.'],
        ['The weather ___ very good. It rained all week.', ['wasn’t', 'weren’t', 'didn’t'], 0, 'It → wasn’t.'],
        ['There ___ two cats in the garden.', ['was', 'were', 'is'], 1, 'Çoğul → there were.'],
        ['Where ___ you born?', 'were', 'You → were born.'],
        ['Choose the correct question:', ['Did she be late?', 'Was she late?', 'Was late she?'], 1, 'Was + özne + …?']
      ]
    },
    {
      id: 'a2-past-simple', t: 'Past simple (regular & irregular verbs)', s: 'Geçmişte bitmiş eylemler; düzenli ve düzensiz fiiller.',
      u: [
        'Past simple, geçmişte belirli bir zamanda başlayıp bitmiş eylemler için kullanılır: yesterday, last week, in 2019, two days ago.',
        'Düzenli fiillere -ed eklenir (work → worked). Düzensiz fiillerin geçmiş hâli ezberlenir (go → went, see → saw).',
        'Olumsuz ve soru cümlelerinde “did” kullanılır ve ana fiil yalın hâle döner: “I didn’t go.”, “Did you see it?”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Olumlu', 'Olumsuz', 'Soru'], r: [['She visited Rome.', 'She didn’t visit Rome.', 'Did she visit Rome?'], ['They went home.', 'They didn’t go home.', 'Did they go home?']] },
        { c: '-ed yazım kuralları', h: ['Kural', 'Örnek'], r: [['Çoğu fiil + ed', 'play → played'], ['-e ile biten + d', 'live → lived'], ['ünsüz + y → ied', 'study → studied'], ['tek heceli ünsüz-ünlü-ünsüz: son harf ikilenir', 'stop → stopped, plan → planned']] },
        { c: 'Sık düzensiz fiiller', h: ['Yalın', 'Geçmiş', 'Yalın', 'Geçmiş'], r: [
          ['go', 'went', 'buy', 'bought'], ['see', 'saw', 'take', 'took'], ['have', 'had', 'make', 'made'], ['come', 'came', 'eat', 'ate'],
          ['get', 'got', 'write', 'wrote'], ['give', 'gave', 'think', 'thought'], ['leave', 'left', 'find', 'found']
        ] }
      ],
      ex: ['I watched a documentary last night.', 'We went to the beach two days ago.', 'She didn’t call me yesterday.', 'Did you enjoy the party?', 'He bought a new phone in May.', 'When did they arrive?'],
      m: [
        ['I didn’t went to work.', 'I didn’t go to work.', '“Didn’t” sonrası yalın fiil.'],
        ['Did you saw the match?', 'Did you see the match?', 'Soru “did” ile; fiil yalın.'],
        ['She goed home.', 'She went home.', '“Go” düzensizdir.']
      ],
      qs: [
        ['We ___ a great film yesterday.', ['see', 'saw', 'seen'], 1, 'See → saw (düzensiz).'],
        ['I ___ my keys this morning.', ['didn’t found', 'didn’t find', 'not found'], 1, 'Didn’t + yalın fiil.'],
        ['___ you go out last night?', ['Were', 'Did', 'Do'], 1, 'Geçmiş soru: Did.'],
        ['They ___ (stop) at a café on the way.', 'stopped', 'Tek heceli ünsüz-ünlü-ünsüz → stopped.'],
        ['She ___ English at university.', ['studyed', 'studied', 'studies'], 1, 'Ünsüz + y → ied.'],
        ['When ___ he leave the office?', ['did', 'was', 'does'], 0, 'Geçmiş bilgi sorusu: When did…?']
      ]
    },
    {
      id: 'a2-past-continuous', t: 'Past continuous (I was working)', s: 'Geçmişte belirli bir anda devam eden eylemler; when / while.',
      u: [
        'Past continuous, geçmişte belirli bir anda sürmekte olan eylemi anlatır: “At 8 p.m. I was having dinner.”',
        'Kısa bir eylemin (past simple) daha uzun bir eylemi kestiği durumlarda kullanılır: “I was walking home when it started to rain.”',
        '“While” genellikle süren eylemle, “when” genellikle kısa eylemle kullanılır. İki paralel eylem: “While I was cooking, he was cleaning.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Olumlu', 'Olumsuz', 'Soru'], r: [['I / he / she / it', 'was working', 'wasn’t working', 'Was she working?'], ['you / we / they', 'were working', 'weren’t working', 'Were they working?']] },
        { c: 'Past simple ile birlikte', h: ['Yapı', 'Örnek'], r: [['past continuous + when + past simple', 'I was sleeping when the phone rang.'], ['While + past continuous, past simple', 'While she was driving, she saw an accident.'], ['While + past cont., past cont.', 'While I was reading, my sister was watching TV.']] }
      ],
      ex: ['What were you doing at 10 last night?', 'It was raining when we left.', 'I wasn’t listening, sorry.', 'They were playing football when the storm began.', 'While he was cooking, he burned his hand.', 'Was she still working at midnight?'],
      m: [
        ['I was watch TV when you called.', 'I was watching TV when you called.', 'Was/were + fiil-ing.'],
        ['When I was walking home, I was seeing an old friend.', 'While I was walking home, I saw an old friend.', 'Kısa, tamamlanmış eylem → past simple.'],
        ['They was waiting.', 'They were waiting.', 'They → were.']
      ],
      qs: [
        ['At 7 o’clock yesterday I ___ dinner.', ['had', 'was having', 'have'], 1, 'Belirli anda süren eylem.'],
        ['She was reading when the lights ___ out.', ['went', 'were going', 'go'], 0, 'Kesen kısa eylem → past simple.'],
        ['___ you sleeping when I called?', ['Did', 'Were', 'Was'], 1, 'You → Were + -ing.'],
        ['___ I was waiting for the bus, I met my teacher.', ['While', 'During', 'When I'], 0, 'Süren eylemle while.'],
        ['They ___ (not / listen) to the teacher.', 'weren’t listening|were not listening|werent listening', 'They → weren’t + -ing.'],
        ['Choose the correct sentence:', ['He was fell when he was running.', 'He fell while he was running.', 'He was falling while he ran.'], 1, 'Kısa eylem past simple, süren eylem past continuous.']
      ]
    },
    {
      id: 'a2-going-to', t: 'Future: be going to', s: 'Planlar, niyetler ve kanıta dayalı tahminler.',
      u: [
        '“Be going to + fiil” önceden verilmiş kararları ve niyetleri anlatır: “I’m going to study medicine.”',
        'Şu anki kanıta dayanan tahminlerde de kullanılır: “Look at those clouds. It’s going to rain.”',
        'Yapı: am / is / are + going to + yalın fiil.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Olumlu', 'Olumsuz', 'Soru'], r: [['I’m going to travel.', 'I’m not going to travel.', 'Am I going to travel?'], ['She’s going to call.', 'She isn’t going to call.', 'Is she going to call?'], ['They’re going to move.', 'They aren’t going to move.', 'Are they going to move?']] }
      ],
      ex: ['We’re going to visit my grandparents this weekend.', 'He’s going to buy a new car next year.', 'I’m not going to eat fast food anymore.', 'Watch out! You’re going to fall!', 'What are you going to do after the exam?', 'Is it going to be sunny tomorrow?'],
      m: [
        ['I going to visit Rome.', 'I’m going to visit Rome.', '“Be” fiili eksik.'],
        ['She is going to studies.', 'She is going to study.', 'Going to + yalın fiil.'],
        ['Look at the sky! It will rain. (kanıt var)', 'It’s going to rain.', 'Şu anki kanıta dayalı tahmin → going to.']
      ],
      qs: [
        ['I’ve decided. I ___ learn to drive.', ['will', 'am going to', 'going to'], 1, 'Önceden verilmiş karar → going to.'],
        ['Look at that man! He ___ fall off the ladder.', ['is going to', 'will', 'goes to'], 0, 'Kanıt → going to.'],
        ['___ you going to watch the match?', ['Do', 'Are', 'Will'], 1, 'Are you going to…?'],
        ['They ___ (not) going to come.', ['aren’t', 'don’t', 'isn’t'], 0, 'They → aren’t going to.'],
        ['She’s going to ___ (start) a new job.', 'start', 'Going to + yalın fiil.'],
        ['What ___ you going to do this summer?', ['are', 'do', 'will'], 0, 'Soru: What are you going to…?']
      ]
    },
    {
      id: 'a2-will', t: 'Future: will / won’t', s: 'Anlık kararlar, tahminler, teklifler ve sözler.',
      u: [
        '“Will + yalın fiil” konuşma anında verilen kararları (I’ll answer it), görüşe dayalı tahminleri (I think it will be fine), teklifleri ve sözleri (I’ll help you) anlatır.',
        'Olumsuzu “will not / won’t”, sorusu “Will + özne + fiil?” şeklindedir.',
        'Tahminlerde sıklıkla şu ifadelerle kullanılır: I think, I’m sure, probably, maybe.'
      ],
      tb: [
        { c: 'Kullanımlar', h: ['Anlam', 'Örnek'], r: [['Anlık karar', 'It’s cold. I’ll close the window.'], ['Tahmin (görüş)', 'I think she’ll pass the exam.'], ['Teklif', 'I’ll carry that for you.'], ['Söz', 'I won’t tell anyone.'], ['Rica', 'Will you help me?']] },
        { c: 'will vs. going to', h: ['will', 'going to'], r: [['Konuşma anında karar', 'Önceden verilmiş karar'], ['Görüşe dayalı tahmin', 'Kanıta dayalı tahmin']] }
      ],
      ex: ['The phone’s ringing. I’ll get it.', 'Don’t worry, I won’t be late.', 'I’m sure you’ll love the film.', 'Will you marry me?', 'People will probably live longer in the future.', 'I’ll have the chicken, please.'],
      m: [
        ['I will to call you.', 'I will call you.', 'Will + yalın fiil, “to” yok.'],
        ['She wills come.', 'She will come.', 'Modal fiil -s almaz.'],
        ['I think it doesn’t rain tomorrow.', 'I don’t think it will rain tomorrow.', 'Gelecek tahmini “will” ile; olumsuzluk genelde “think”e eklenir.']
      ],
      qs: [
        ['“I’m thirsty.” — “I ___ get you some water.”', ['’ll', '’m going to', '’m'], 0, 'Konuşma anında teklif → will.'],
        ['I think it ___ be a great party.', ['will', 'is', 'going'], 0, 'Görüşe dayalı tahmin → will.'],
        ['I promise I ___ forget your birthday.', ['don’t', 'won’t', 'not will'], 1, 'Söz (olumsuz) → won’t.'],
        ['___ you open the door for me, please?', ['Do', 'Will', 'Are'], 1, 'Rica: Will you…?'],
        ['Don’t worry. I ___ (help) you with your homework.', 'will help|’ll help|\'ll help', 'Teklif → will help.'],
        ['We’ve already bought the tickets. We ___ see the concert.', ['will', 'are going to', 'are'], 1, 'Önceden planlanmış → going to.']
      ]
    },
    {
      id: 'a2-present-cont-future', t: 'Present continuous for future arrangements', s: 'Kesinleşmiş planlar ve randevular için şimdiki zaman.',
      u: [
        'Saati, yeri veya katılanları belli olan kesin düzenlemeler için present continuous kullanılır: “I’m meeting Anna at six.”',
        'Genelde bir gelecek zaman ifadesiyle birlikte gelir: tonight, tomorrow, next week, on Friday.',
        'Program ve tarifeler (tren, film saatleri) için present simple kullanılır: “The train leaves at 9.15.”'
      ],
      tb: [
        { c: 'Gelecek için yapı seçimi', h: ['Yapı', 'Anlam', 'Örnek'], r: [
          ['present continuous', 'kesin düzenleme / randevu', 'We’re flying to Rome on Monday.'],
          ['going to', 'niyet / plan', 'I’m going to look for a new job.'],
          ['will', 'anlık karar, tahmin', 'I’ll call you later.'],
          ['present simple', 'tarife / program', 'The film starts at 8.']
        ] }
      ],
      ex: ['I’m seeing the dentist on Thursday.', 'What are you doing this weekend?', 'She’s having a party on Saturday.', 'We aren’t coming to the meeting tomorrow.', 'My flight leaves at 6 a.m.', 'Are you working tomorrow?'],
      m: [
        ['I meet my friends tonight. (düzenleme)', 'I’m meeting my friends tonight.', 'Kesin düzenleme → present continuous.'],
        ['The train is leaving at 9 every day.', 'The train leaves at 9 every day.', 'Tarife → present simple.'],
        ['What do you do tomorrow?', 'What are you doing tomorrow?', 'Planları sorarken present continuous.']
      ],
      qs: [
        ['I ___ lunch with my boss tomorrow. It’s in my diary.', ['have', 'am having', 'will have'], 1, 'Takvimdeki düzenleme → present continuous.'],
        ['The museum ___ at 10 a.m. every day.', ['opens', 'is opening', 'will opening'], 0, 'Program → present simple.'],
        ['What ___ you doing on Saturday evening?', ['do', 'are', 'will'], 1, 'Plan sorusu: are you doing.'],
        ['We ___ to Antalya next Friday. We’ve booked the hotel.', ['fly', 'are flying', 'flying'], 1, 'Kesin düzenleme.'],
        ['My bus ___ (leave) at 7:15 tomorrow morning. (tarife)', 'leaves', 'Tarife → present simple.'],
        ['She ___ the doctor at 4 p.m. today.', ['sees', 'is seeing', 'will seeing'], 1, 'Randevu → is seeing.']
      ]
    },
    {
      id: 'a2-comparatives', t: 'Comparative adjectives (bigger, more expensive)', s: 'İki şeyi karşılaştırma ve “as … as” yapısı.',
      u: [
        'Tek heceli sıfatlara -er eklenir (cheap → cheaper). -y ile biten iki heceli sıfatlarda -ier olur (easy → easier). Diğer iki ve daha fazla heceli sıfatlarda “more” kullanılır (more expensive).',
        'Karşılaştırılan ikinci öğeden önce “than” gelir: “Ankara is bigger than Bursa.”',
        'Eşitlik: “as + sıfat + as” (as tall as). Olumsuz eşitlik: “not as … as”. Fark miktarı: much / a lot / a bit + comparative.'
      ],
      tb: [
        { c: 'Kurallar', h: ['Sıfat türü', 'Kural', 'Örnek'], r: [
          ['Tek heceli', '+ er', 'old → older, fast → faster'], ['-e ile biten', '+ r', 'nice → nicer'],
          ['ünsüz-ünlü-ünsüz', 'son harf ikilenir', 'big → bigger, hot → hotter'], ['-y ile biten', 'y → ier', 'happy → happier'],
          ['2+ heceli', 'more + sıfat', 'more interesting'], ['Düzensiz', '—', 'good → better, bad → worse, far → farther/further']
        ] }
      ],
      ex: ['My brother is taller than me.', 'This phone is more expensive than that one.', 'Today is hotter than yesterday.', 'English is easier than Chinese for me.', 'The new film isn’t as good as the first one.', 'Trains are much faster than buses.'],
      m: [
        ['more bigger', 'bigger', 'Hem -er hem more kullanılmaz.'],
        ['She is taller that me.', 'She is taller than me.', 'Karşılaştırmada “than”.'],
        ['gooder / badder', 'better / worse', 'Düzensiz sıfatlar.']
      ],
      qs: [
        ['This exercise is ___ than the last one.', ['easyer', 'easier', 'more easy'], 1, '-y → ier.'],
        ['A Ferrari is ___ than a Fiat.', ['more expensive', 'expensiver', 'most expensive'], 0, 'Çok heceli → more.'],
        ['My cold is ___ today than yesterday.', ['bad', 'worse', 'badder'], 1, 'Bad → worse.'],
        ['Tom is as tall ___ his father.', ['than', 'as', 'like'], 1, 'Eşitlik: as … as.'],
        ['Summer here is ___ (hot) than in London.', 'hotter', 'Ünsüz-ünlü-ünsüz → hotter.'],
        ['The second book was ___ more interesting than the first.', ['very', 'much', 'more'], 1, 'Comparative’i güçlendirmek: much (very değil).']
      ]
    },
    {
      id: 'a2-superlatives', t: 'Superlative adjectives (the biggest, the most beautiful)', s: 'Bir grubun en uç örneğini anlatma.',
      u: [
        'Üçten fazla öğe içinde “en” anlamı için superlative kullanılır ve önünde “the” bulunur.',
        'Tek heceli sıfatlara -est (the cheapest), -y ile bitenlere -iest (the easiest), uzun sıfatlara “the most” (the most popular) eklenir.',
        'Yerlerden sonra “in” (the tallest building in the world), gruplardan sonra genelde “of” (the best of all) kullanılır. Present perfect ile sık kullanılır: “the best film I’ve ever seen”.'
      ],
      tb: [
        { c: 'Kurallar', h: ['Sıfat', 'Comparative', 'Superlative'], r: [
          ['cheap', 'cheaper', 'the cheapest'], ['big', 'bigger', 'the biggest'], ['happy', 'happier', 'the happiest'],
          ['famous', 'more famous', 'the most famous'], ['good', 'better', 'the best'], ['bad', 'worse', 'the worst'], ['far', 'further', 'the furthest']
        ] }
      ],
      ex: ['Mount Everest is the highest mountain in the world.', 'This is the most beautiful beach I’ve ever seen.', 'He’s the youngest of three brothers.', 'Friday is the busiest day of the week.', 'That was the worst meal of my life.', 'Which is the most popular sport in your country?'],
      m: [
        ['He is the most tall student.', 'He is the tallest student.', 'Tek heceli → -est.'],
        ['the best restaurant of the city', 'the best restaurant in the city', 'Yerlerden sonra “in”.'],
        ['She is best player.', 'She is the best player.', 'Superlative öncesinde “the”.']
      ],
      qs: [
        ['It’s the ___ day of the year.', ['hotest', 'hottest', 'most hot'], 1, 'Hot → hottest.'],
        ['This is the ___ book I’ve ever read.', ['most interesting', 'interestingest', 'more interesting'], 0, 'Uzun sıfat → the most.'],
        ['He’s the best player ___ the team.', ['of', 'in', 'than'], 1, 'Grup/yer → in the team.'],
        ['That was the ___ film of the year. Terrible!', ['baddest', 'worst', 'worse'], 1, 'Bad → the worst.'],
        ['Who is the ___ (funny) person in your family?', 'funniest', '-y → iest.'],
        ['Choose the correct sentence:', ['She is the cleverest of the class.', 'She is the cleverest student in the class.', 'She is cleverest student in class.'], 1, 'the + -est + in the class.']
      ]
    },
    {
      id: 'a2-adverbs-manner', t: 'Adverbs of manner (quickly, well)', s: 'Bir eylemin nasıl yapıldığını anlatan zarflar.',
      u: [
        'Durum zarfları fiili niteler ve “nasıl?” sorusuna cevap verir. Çoğu sıfata -ly eklenerek yapılır: slow → slowly.',
        'Sıfatlar ismi veya “be / look / feel / seem” gibi bağ fiillerini, zarflar ise eylem fiillerini niteler: “She is careful.” / “She drives carefully.”',
        'Düzensiz zarflar: good → well, fast → fast, hard → hard, late → late, early → early. “Hardly” = neredeyse hiç (farklı anlam).'
      ],
      tb: [
        { c: 'Yazım', h: ['Kural', 'Örnek'], r: [['+ ly', 'quick → quickly, quiet → quietly'], ['-y → -ily', 'easy → easily, happy → happily'], ['-le → -ly', 'gentle → gently, terrible → terribly'], ['-ic → -ically', 'automatic → automatically'], ['Düzensiz', 'good → well, fast → fast, hard → hard']] }
      ],
      ex: ['She speaks English fluently.', 'Please drive carefully.', 'He plays the guitar very well.', 'They worked hard all day.', 'The children were sleeping peacefully.', 'You look tired. (look + sıfat)'],
      m: [
        ['He speaks English very good.', 'He speaks English very well.', 'Fiili niteleyen zarf: well.'],
        ['She drives careful.', 'She drives carefully.', 'Eylem fiilini zarf niteler.'],
        ['He works hardly.', 'He works hard.', '“Hardly” = neredeyse hiç; anlam değişir.']
      ],
      qs: [
        ['He answered the question ___.', ['correct', 'correctly', 'correctlly'], 1, 'Fiili niteleyen zarf.'],
        ['She sings really ___.', ['good', 'well', 'goodly'], 1, 'Good → well.'],
        ['The food smells ___. (koku duyusu fiili)', ['delicious', 'deliciously', 'delicious way'], 0, 'Duyu fiilinden sonra sıfat.'],
        ['He ran ___ to catch the bus.', ['fastly', 'fast', 'faster than'], 1, 'Fast → fast (düzensiz).'],
        ['Please speak ___ (quiet). The baby is asleep.', 'quietly', 'Quiet → quietly.'],
        ['I can ___ hear you. The music is too loud.', ['hard', 'hardly', 'hardy'], 1, 'Hardly = neredeyse hiç.']
      ]
    },
    {
      id: 'a2-quantifiers', t: 'Quantifiers: much / many / a lot of / a few / a little', s: 'Miktar ve sayı bildiren sözcükler.',
      u: [
        '“Many” ve “a few” sayılabilir çoğul isimlerle; “much” ve “a little” sayılamayan isimlerle kullanılır. “A lot of / lots of” her ikisiyle kullanılabilir.',
        '“Much” ve “many” daha çok olumsuz cümle ve sorularda tercih edilir; olumlu cümlede “a lot of” daha doğaldır.',
        '“A few / a little” = biraz (olumlu anlam); “few / little” = çok az, yetersiz (olumsuz anlam).'
      ],
      tb: [
        { c: 'Hangi isimle?', h: ['Sayılabilir (çoğul)', 'Sayılamayan', 'Her ikisi'], r: [['many', 'much', 'a lot of / lots of'], ['a few / few', 'a little / little', 'some / any / no'], ['How many…?', 'How much…?', '—']] }
      ],
      ex: ['How many brothers have you got?', 'I don’t have much time.', 'There are a lot of tourists in summer.', 'I’ve got a few friends in Berlin.', 'Can I have a little sugar?', 'Few people know the truth. (çok az kişi)'],
      m: [
        ['How much people came?', 'How many people came?', 'People sayılabilir.'],
        ['I have many money.', 'I have a lot of money.', 'Money sayılamaz.'],
        ['There is a few milk.', 'There is a little milk.', 'Milk sayılamaz → a little.']
      ],
      qs: [
        ['How ___ water do you drink a day?', ['many', 'much', 'few'], 1, 'Water sayılamaz → much.'],
        ['There aren’t ___ cars on the road today.', ['much', 'many', 'little'], 1, 'Cars sayılabilir → many.'],
        ['I speak ___ Italian, enough to order food.', ['a few', 'a little', 'many'], 1, 'Italian (dil) sayılamaz → a little.'],
        ['She has ___ close friends, maybe three or four.', ['a few', 'a little', 'much'], 0, 'Friends sayılabilir → a few.'],
        ['We have ___ (a lot of / many) homework today. (olumlu)', 'a lot of|lots of', 'Homework sayılamaz; olumluda a lot of.'],
        ['___ people understood the lecture; it was too difficult.', ['A few', 'Few', 'Little'], 1, 'Olumsuz anlam (çok az) → few.']
      ]
    },
    {
      id: 'a2-present-perfect', t: 'Present perfect (ever, never, just, already, yet)', s: 'Deneyimler ve geçmişin şimdiye etkisi.',
      u: [
        'Present perfect (have / has + V3) geçmişteki bir eylemi şimdiyle ilişkilendirir. Zamanı belli değildir veya önemsizdir.',
        'Hayat deneyimleri: “Have you ever been to Japan?”, “I’ve never eaten sushi.” Yakın geçmiş ve sonucu: “I’ve just finished.”, “I’ve already eaten.”, “Have you done it yet?”',
        'Belirli bir geçmiş zaman ifadesi (yesterday, in 2010, last week) varsa present perfect değil past simple kullanılır.'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Olumlu', 'Olumsuz', 'Soru'], r: [['I / you / we / they', 'have (’ve) seen', 'haven’t seen', 'Have you seen…?'], ['he / she / it', 'has (’s) seen', 'hasn’t seen', 'Has she seen…?']] },
        { c: 'Zarfların yeri', h: ['Zarf', 'Anlam', 'Yeri', 'Örnek'], r: [
          ['ever', 'hiç (soru)', 'V3 önünde', 'Have you ever tried it?'], ['never', 'hiç (olumsuz)', 'V3 önünde', 'I’ve never seen snow.'],
          ['just', 'az önce', 'V3 önünde', 'She’s just left.'], ['already', 'çoktan', 'V3 önünde', 'We’ve already paid.'],
          ['yet', 'henüz / -dı mı', 'cümle sonunda (olumsuz / soru)', 'I haven’t finished yet.']
        ] }
      ],
      ex: ['I’ve been to London three times.', 'Have you ever met a famous person?', 'She has just called you.', 'We haven’t decided yet.', 'They’ve already booked the tickets.', 'He has lost his wallet. (şu an cüzdanı yok)'],
      m: [
        ['I have seen him yesterday.', 'I saw him yesterday.', 'Belirli geçmiş zaman → past simple.'],
        ['Did you ever go to Paris?', 'Have you ever been to Paris?', 'Hayat deneyimi → present perfect.'],
        ['She has went home.', 'She has gone home.', 'Have/has + V3 (gone).']
      ],
      qs: [
        ['___ you ever eaten Thai food?', ['Did', 'Have', 'Has'], 1, 'Deneyim sorusu: Have you ever…?'],
        ['I ___ my homework yet.', ['haven’t finished', 'didn’t finish', 'not finished'], 0, '“Yet” + olumsuz present perfect.'],
        ['She ___ to Italy in 2019.', ['has gone', 'went', 'has been'], 1, 'Belirli zaman (2019) → past simple.'],
        ['We’ve ___ arrived. Give us a minute!', ['yet', 'just', 'ever'], 1, 'Az önce → just.'],
        ['He has ___ (write) three books.', 'written', 'Write → wrote → written.'],
        ['Have you finished your project ___?', ['already', 'yet', 'just'], 1, 'Soru sonunda “yet”.']
      ]
    },
    {
      id: 'a2-obligation', t: 'Must / have to / should (obligation & advice)', s: 'Zorunluluk, yasak, gereksizlik ve tavsiye.',
      u: [
        '“Must” konuşanın kendi hissettiği zorunluluğu ve kuralları; “have to” dış koşullardan doğan zorunluluğu anlatır. Anlam çoğu zaman yakındır.',
        'Olumsuzlarda anlam tamamen değişir: “mustn’t” = yasak (yapmamalısın); “don’t have to” = gerek yok (istersen yapabilirsin).',
        '“Should / shouldn’t” tavsiye ve öneri bildirir: “You should see a doctor.” Geçmiş zorunluluk için “had to” kullanılır (must’ın geçmişi yoktur).'
      ],
      tb: [
        { c: 'Anlamlar', h: ['Yapı', 'Anlam', 'Örnek'], r: [
          ['must + V1', 'güçlü zorunluluk / kural', 'You must wear a seatbelt.'], ['have to / has to + V1', 'dış zorunluluk', 'I have to work on Saturdays.'],
          ['mustn’t + V1', 'yasak', 'You mustn’t smoke here.'], ['don’t / doesn’t have to + V1', 'gereklilik yok', 'You don’t have to come.'],
          ['should / shouldn’t + V1', 'tavsiye', 'You should drink more water.'], ['had to + V1', 'geçmişte zorunluluk', 'I had to wait for an hour.']
        ] }
      ],
      ex: ['Students must switch off their phones in the exam.', 'She has to get up at 5 for work.', 'You mustn’t park here.', 'It’s Sunday, so I don’t have to go to school.', 'You should try the local food.', 'We had to cancel the trip because of the storm.'],
      m: [
        ['You mustn’t come if you’re busy. (gerek yok anlamında)', 'You don’t have to come if you’re busy.', 'Mustn’t yasak bildirir; gereksizlik için don’t have to.'],
        ['She musts go.', 'She must go.', 'Modal fiil -s almaz.'],
        ['I must went to the bank yesterday.', 'I had to go to the bank yesterday.', 'Geçmişte had to.']
      ],
      qs: [
        ['You ___ touch the paintings. It’s forbidden.', ['don’t have to', 'mustn’t', 'shouldn’t to'], 1, 'Yasak → mustn’t.'],
        ['Tomorrow is a holiday, so we ___ work.', ['mustn’t', 'don’t have to', 'have to'], 1, 'Gerek yok → don’t have to.'],
        ['You look tired. You ___ go to bed early.', ['should', 'must to', 'have'], 0, 'Tavsiye → should.'],
        ['He ___ wear a uniform at work.', ['have to', 'has to', 'must to'], 1, 'He → has to.'],
        ['Last year I ___ (have to) take the bus every day.', 'had to', 'Geçmiş zorunluluk → had to.'],
        ['Which sentence gives advice?', ['You must stop.', 'You should take a break.', 'You don’t have to stop.'], 1, 'Tavsiye → should.']
      ]
    },
    {
      id: 'a2-verb-patterns', t: 'Verb + -ing or to-infinitive (basic)', s: 'like doing, want to do: temel fiil kalıpları.',
      u: [
        'Bazı fiillerden sonra ikinci fiil -ing alır: enjoy, finish, mind, like, love, hate, can’t stand, go (go swimming).',
        'Bazı fiillerden sonra “to + fiil” gelir: want, would like, need, decide, hope, plan, learn, try, forget.',
        'Edatlardan (about, of, at, in) sonra fiil her zaman -ing alır: “I’m good at cooking.”, “Thanks for coming.”'
      ],
      tb: [
        { c: 'Fiil kalıpları', h: ['+ -ing', '+ to + V1'], r: [['enjoy, finish, mind', 'want, need, decide'], ['like, love, hate (genel)', 'would like, would love'], ['can’t stand, don’t mind', 'hope, plan, promise'], ['go + -ing (aktiviteler)', 'learn, try, forget, agree'], ['edat + -ing', 'sıfat + to: It’s easy to learn.']] }
      ],
      ex: ['I enjoy reading in bed.', 'She wants to become a pilot.', 'Have you finished cleaning?', 'We decided to stay at home.', 'Would you like to come with us?', 'He’s interested in learning Japanese.'],
      m: [
        ['I enjoy to swim.', 'I enjoy swimming.', 'Enjoy + -ing.'],
        ['She wants going home.', 'She wants to go home.', 'Want + to.'],
        ['I’m good at cook.', 'I’m good at cooking.', 'Edattan sonra -ing.']
      ],
      qs: [
        ['I don’t mind ___ the dishes.', ['to do', 'doing', 'do'], 1, 'Mind + -ing.'],
        ['They hope ___ next year.', ['to marry', 'marrying', 'marry'], 0, 'Hope + to.'],
        ['Let’s go ___ this weekend.', ['to ski', 'skiing', 'ski'], 1, 'Go + -ing (aktivite).'],
        ['Would you like ___ something to drink?', ['having', 'to have', 'have'], 1, 'Would like + to.'],
        ['She is afraid of ___ (fly).', 'flying', 'Edattan (of) sonra -ing.'],
        ['He finished ___ his essay at midnight.', ['to write', 'writing', 'write'], 1, 'Finish + -ing.']
      ]
    },
    {
      id: 'a2-too-enough', t: 'Too / enough', s: 'Fazlalık ve yeterlilik bildirme.',
      u: [
        '“Too + sıfat/zarf” gereğinden fazla olduğunu ve genellikle olumsuz sonucu anlatır: “It’s too hot to sleep.”',
        '“Sıfat/zarf + enough” yeterli olduğunu anlatır ve sıfattan SONRA gelir: “He’s old enough to drive.” İsimle kullanıldığında isimden ÖNCE gelir: “enough money”.',
        'Sonuç için “to + fiil” ya da “for + kişi” eklenebilir: “This bag is too heavy for me (to carry).”'
      ],
      tb: [
        { c: 'Kelime sırası', h: ['Yapı', 'Örnek'], r: [['too + sıfat', 'too expensive'], ['too much + sayılamayan', 'too much sugar'], ['too many + sayılabilir çoğul', 'too many people'], ['sıfat + enough', 'warm enough'], ['enough + isim', 'enough chairs'], ['not + sıfat + enough', 'not tall enough']] }
      ],
      ex: ['This coffee is too hot to drink.', 'There are too many cars in the city centre.', 'She isn’t old enough to vote.', 'We don’t have enough time.', 'He speaks too quickly for me to understand.', 'Is the room big enough for six people?'],
      m: [
        ['He is enough old to drive.', 'He is old enough to drive.', 'Enough sıfattan sonra gelir.'],
        ['There is too much people.', 'There are too many people.', 'People sayılabilir → too many.'],
        ['It’s very hot to go out. (sonuç anlamı)', 'It’s too hot to go out.', 'Olumsuz sonuç bildirirken too.']
      ],
      qs: [
        ['I can’t buy it. It’s ___.', ['enough expensive', 'too expensive', 'expensive enough'], 1, 'Fazla pahalı → too expensive.'],
        ['Is your English ___ for the job?', ['good enough', 'enough good', 'too good'], 0, 'Sıfat + enough.'],
        ['There’s ___ salt in this soup. I can’t eat it.', ['too many', 'too much', 'enough'], 1, 'Salt sayılamaz → too much.'],
        ['We haven’t got ___ to buy a house.', ['money enough', 'enough money', 'too money'], 1, 'Enough + isim.'],
        ['She’s only 15. She isn’t old ___ to drive.', 'enough', 'Sıfat + enough.'],
        ['The box was too heavy ___ me to lift.', ['to', 'for', 'of'], 1, 'too + sıfat + for + kişi + to.']
      ]
    },
    {
      id: 'a2-possessive-pronouns', t: 'Possessive pronouns (mine, yours, theirs)', s: 'İsmin yerini tutan iyelik zamirleri.',
      u: [
        'İyelik zamirleri bir ismin yerine kullanılır ve kendilerinden sonra isim gelmez: “This book is mine.”',
        'İyelik sıfatı (my book) isimle birlikte, iyelik zamiri (mine) tek başına kullanılır.',
        '“A friend of mine” kalıbı “arkadaşlarımdan biri” anlamına gelir. Kesme işareti kullanılmaz: yours, hers, its, ours, theirs.'
      ],
      tb: [
        { c: 'Karşılaştırma', h: ['İyelik sıfatı + isim', 'İyelik zamiri'], r: [['my car', 'mine'], ['your car', 'yours'], ['his car', 'his'], ['her car', 'hers'], ['our car', 'ours'], ['their car', 'theirs']] }
      ],
      ex: ['Is this pen yours or mine?', 'Their house is bigger than ours.', 'That isn’t my coat. Mine is black.', 'A friend of mine lives in Canada.', 'The decision is hers.', 'Whose is this? — It’s his.'],
      m: [
        ['This is mine book.', 'This is my book. / This book is mine.', 'Mine sonrası isim gelmez.'],
        ['Is this your’s?', 'Is this yours?', 'İyelik zamirlerinde kesme işareti yok.'],
        ['She is a friend of me.', 'She is a friend of mine.', 'Kalıp: a friend of mine.']
      ],
      qs: [
        ['This isn’t my phone. ___ is newer.', ['My', 'Mine', 'Me'], 1, 'İsim yok → mine.'],
        ['Are these keys ___?', ['your', 'yours', 'your’s'], 1, 'Tek başına → yours.'],
        ['Our flat is small, but ___ is huge. (onlarınki)', ['their', 'theirs', 'there’s'], 1, 'Theirs.'],
        ['He’s an old friend of ___.', ['my', 'me', 'mine'], 2, 'A friend of mine.'],
        ['“Whose bag is this?” — “It’s ___.” (Sarah’ın → zamir)', 'hers', 'She → hers.'],
        ['Choose the correct sentence:', ['The red car is our.', 'The red car is ours.', 'The red car is ours’.'], 1, 'Ours.']
      ]
    }
  ]
};
