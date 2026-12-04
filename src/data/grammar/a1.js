/* =========================================================
   CEFR A1 — Başlangıç seviyesi dilbilgisi
   Konu biçimi:
   { id, t: başlık, s: kısa özet,
     u: [kullanım mantığı paragrafları],
     tb: [{ c: tablo başlığı, h: [sütunlar], r: [[satırlar]] }],
     ex: [örnek cümleler],
     m: [[yanlış, doğru, açıklama]],   // sık yapılan hatalar
     n: ipucu,
     qs: [ ['soru', ['seçenek'...], doğruIndex, 'açıklama']      // çoktan seçmeli
           ['soru', 'cevap|alternatif', 'açıklama'] ]            // boşluk doldurma
   }
   ========================================================= */
export const A1 = {
  id: 'A1',
  name: 'A1 · Başlangıç',
  desc: 'Kendini tanıtma, günlük rutinler ve basit sorular için temel yapılar.',
  topics: [
    {
      id: 'a1-be', t: 'Verb “to be” (am / is / are)', s: 'Kimlik, yaş, meslek, yer ve durum bildirmenin temel fiili.',
      u: [
        '“To be” fiili Türkçedeki “-im, -sin, -dir” eklerinin karşılığıdır. Birinin kim olduğunu, nerede olduğunu, nasıl hissettiğini, yaşını ve mesleğini söylerken kullanılır.',
        'Özneye göre üç biçimi vardır: I → am, he/she/it → is, you/we/they → are. Konuşma dilinde kısaltmalar (I’m, she’s, they’re) çok yaygındır.',
        'Olumsuz yapmak için fiilden sonra “not” gelir; soru yapmak için fiil öznenin önüne alınır.'
      ],
      tb: [
        { c: 'Olumlu / olumsuz / soru', h: ['Özne', 'Olumlu', 'Olumsuz', 'Soru'], r: [
          ['I', 'I am (I’m)', 'I am not (I’m not)', 'Am I…?'],
          ['He / She / It', 'is (’s)', 'is not (isn’t)', 'Is he / she / it…?'],
          ['You / We / They', 'are (’re)', 'are not (aren’t)', 'Are you / we / they…?']
        ] },
        { c: 'Kısa cevaplar', h: ['Soru', 'Evet', 'Hayır'], r: [
          ['Are you a student?', 'Yes, I am.', 'No, I’m not.'],
          ['Is she from Spain?', 'Yes, she is.', 'No, she isn’t.'],
          ['Are they at home?', 'Yes, they are.', 'No, they aren’t.']
        ] }
      ],
      ex: ['I am twenty-two years old.', 'My brother is an engineer.', 'We aren’t ready yet.', 'Is the library open on Sundays?', 'They’re in the garden.', 'It isn’t cold today.'],
      m: [
        ['I have 20 years old.', 'I am 20 years old.', 'Yaş İngilizcede “be” ile söylenir, “have” ile değil.'],
        ['She is work in a bank.', 'She works in a bank.', '“Be” ile başka bir ana fiil yan yana kullanılmaz.'],
        ['Yes, I’m.', 'Yes, I am.', 'Olumlu kısa cevaplarda kısaltma yapılmaz.']
      ],
      n: 'Olumlu kısa cevapta kısaltma yok (Yes, she is), olumsuzda kısaltma doğal (No, she isn’t).',
      qs: [
        ['My parents ___ teachers.', ['is', 'am', 'are'], 2, '“My parents” çoğuldur (they) → are.'],
        ['___ your sister at work today?', ['Are', 'Is', 'Am'], 1, '“Your sister” = she → soruda Is başa gelir.'],
        ['I ___ hungry. Let’s eat.', ['am', 'is', 'are'], 0, 'I ile yalnızca am kullanılır.'],
        ['“Are you tired?” — “No, I ___.”', ['amn’t', 'am not', 'not am'], 1, '“Amn’t” diye bir kısaltma yoktur; I’m not / I am not.'],
        ['It ___ (not / be) expensive. (kısaltma kullan)', 'isn’t|isnt|is not', 'It → is; olumsuz isn’t.'],
        ['How old ___ you?', ['are', 'have', 'do'], 0, 'Yaş sorusu “How old are you?” şeklindedir.']
      ]
    },
    {
      id: 'a1-pronouns', t: 'Pronouns & possessive adjectives (I/me/my)', s: 'Özne zamirleri, nesne zamirleri ve iyelik sıfatları.',
      u: [
        'Özne zamirleri (I, you, he…) cümlede eylemi yapanı gösterir ve fiilden önce gelir.',
        'Nesne zamirleri (me, you, him…) fiilden veya edattan sonra gelir: “Call me”, “with them”.',
        'İyelik sıfatları (my, your, his…) bir isimden önce gelir ve sahipliği gösterir: “my car”. Tek başına kullanılmazlar.'
      ],
      tb: [
        { c: 'Zamir tablosu', h: ['Özne', 'Nesne', 'İyelik sıfatı'], r: [
          ['I', 'me', 'my'], ['you', 'you', 'your'], ['he', 'him', 'his'], ['she', 'her', 'her'],
          ['it', 'it', 'its'], ['we', 'us', 'our'], ['they', 'them', 'their']
        ] }
      ],
      ex: ['She lives near us.', 'Can you help me, please?', 'This is their new flat.', 'The dog is eating its dinner.', 'I see him every morning.', 'Our teacher gives us a lot of homework.'],
      m: [
        ['Me and my friend are students.', 'My friend and I are students.', 'Özne konumunda “I” kullanılır ve kibarlık gereği sona konur.'],
        ['The cat is playing with it’s toy.', 'The cat is playing with its toy.', '“It’s” = it is. İyelik “its” kesme işareti almaz.'],
        ['This is she book.', 'This is her book.', 'İsimden önce iyelik sıfatı (her) gelir.']
      ],
      n: 'its (iyelik) ≠ it’s (it is). their (iyelik) ≠ there (orada) ≠ they’re (they are).',
      qs: [
        ['Please give ___ the keys.', ['I', 'me', 'my'], 1, 'Fiilden sonra nesne zamiri gelir: me.'],
        ['Tom and Anna love ___ new house.', ['their', 'there', 'they'], 0, 'Sahiplik: their + isim.'],
        ['___ is my best friend, Sarah.', ['Her', 'She', 'Hers'], 1, 'Cümlenin öznesi → she.'],
        ['The company changed ___ logo.', ['it’s', 'its', 'his'], 1, 'Şirket = it → iyelik its (kesmesiz).'],
        ['I’m talking to John. I’m talking to ___.', 'him', 'Edattan (to) sonra nesne zamiri: him.'],
        ['We visited ___ grandparents last week.', ['our', 'us', 'we'], 0, 'İsimden önce iyelik sıfatı: our.']
      ]
    },
    {
      id: 'a1-articles', t: 'Articles: a / an / the', s: 'Belirsiz ve belirli tanımlıklar; ne zaman tanımlık kullanılmaz.',
      u: [
        '“A / an” tekil, sayılabilir ve ilk kez bahsedilen ya da herhangi bir varlık için kullanılır. Ünsüz sesle başlayan kelimeden önce “a”, ünlü sesle başlayandan önce “an” gelir. Belirleyici olan yazım değil, telaffuzdur: an hour, a university.',
        '“The” konuşan ve dinleyenin hangi şeyden söz edildiğini bildiği durumlarda, tekrar bahsedilen şeylerde ve tek olan varlıklarda (the sun, the internet) kullanılır.',
        'Genel anlamda çoğul ya da sayılamayan isimlerden önce tanımlık kullanılmaz: “Dogs are friendly.”, “I like music.”'
      ],
      tb: [
        { c: 'Temel kurallar', h: ['Durum', 'Kural', 'Örnek'], r: [
          ['Meslek', 'a / an', 'She is a nurse. He is an architect.'],
          ['İlk kez bahsedilen', 'a / an', 'I bought a coat.'],
          ['Tekrar bahsedilen', 'the', 'The coat is blue.'],
          ['Tek olan varlık', 'the', 'the moon, the capital of France'],
          ['Genel anlam (çoğul / sayılamayan)', 'tanımlık yok', 'Cats sleep a lot. Water is important.'],
          ['Öğünler, sporlar, diller', 'tanımlık yok', 'have breakfast, play tennis, speak Turkish']
        ] }
      ],
      ex: ['I have an idea.', 'There’s a bank near here. The bank opens at nine.', 'It takes an hour to get there.', 'She goes to a university in London.', 'The Earth goes around the Sun.', 'I don’t like coffee.'],
      m: [
        ['She is doctor.', 'She is a doctor.', 'Meslek söylerken tekil isimden önce a/an gerekir.'],
        ['an university', 'a university', '“University” /juː/ sesiyle (ünsüz) başlar.'],
        ['The life is beautiful.', 'Life is beautiful.', 'Genel anlamdaki soyut isimlerde “the” kullanılmaz.']
      ],
      n: 'Telaffuza bak: an honest man (h okunmaz), a European city (/j/ sesi).',
      qs: [
        ['He’s ___ honest person.', ['a', 'an', 'the'], 1, '“Honest” kelimesinde h okunmaz; ünlü sesle başlar → an.'],
        ['I saw a film yesterday. ___ film was very funny.', ['A', 'An', 'The'], 2, 'Tekrar bahsedilen film → the.'],
        ['My sister wants to be ___ engineer.', ['a', 'an', '—'], 1, 'Meslek + ünlü sesle başlayan kelime → an.'],
        ['___ honey is good for your throat.', ['The', 'A', '—'], 2, 'Genel anlamda sayılamayan isim → tanımlık yok.'],
        ['Look at ___ moon! It’s so bright.', ['a', 'the', '—'], 1, 'Tek olan varlık → the moon.'],
        ['She plays ___ guitar but not tennis. (müzik aleti)', 'the', 'Müzik aletleri genelde “the” ile: play the guitar; sporlar tanımlıksız.']
      ]
    },
    {
      id: 'a1-plurals', t: 'Plural nouns (books, boxes, children)', s: 'Düzenli ve düzensiz çoğul yapma kuralları.',
      u: [
        'Çoğu isim sonuna -s alarak çoğul olur. Ancak kelimenin son harfine göre yazım değişir.',
        '-s, -ss, -sh, -ch, -x ile bitenler -es alır. Ünsüz + y ile bitenler -ies olur. Bazı -f / -fe ile bitenler -ves olur.',
        'Düzensiz çoğullar ezberlenmelidir: man → men, child → children, person → people.'
      ],
      tb: [
        { c: 'Yazım kuralları', h: ['Kelime sonu', 'Kural', 'Örnek'], r: [
          ['Çoğu isim', '+ s', 'book → books, car → cars'],
          ['-s, -ss, -sh, -ch, -x', '+ es', 'bus → buses, box → boxes, watch → watches'],
          ['ünsüz + y', 'y → ies', 'city → cities, baby → babies'],
          ['ünlü + y', '+ s', 'day → days, boy → boys'],
          ['-f / -fe', 'f → ves', 'knife → knives, wife → wives, leaf → leaves'],
          ['-o (bazıları)', '+ es', 'tomato → tomatoes, potato → potatoes (ama photo → photos)']
        ] },
        { c: 'Düzensiz çoğullar', h: ['Tekil', 'Çoğul'], r: [
          ['man / woman', 'men / women'], ['child', 'children'], ['person', 'people'], ['foot / tooth', 'feet / teeth'],
          ['mouse', 'mice'], ['sheep / fish', 'sheep / fish (aynı)']
        ] }
      ],
      ex: ['There are three boxes on the table.', 'Two women are waiting outside.', 'Children love stories.', 'I brush my teeth twice a day.', 'Many cities have parks.', 'Put the knives in the drawer.'],
      m: [
        ['three childs', 'three children', '“Child” düzensiz çoğuldur.'],
        ['two citys', 'two cities', 'Ünsüz + y → ies.'],
        ['many peoples', 'many people', '“People” zaten çoğuldur (person’ın çoğulu).']
      ],
      n: 'Sayılardan sonra (two, three) isim mutlaka çoğul olur.',
      qs: [
        ['I need two ___.', ['tomatos', 'tomatoes', 'tomato'], 1, 'Tomato → tomatoes (-o + es).'],
        ['There are five ___ in the class.', ['child', 'childs', 'children'], 2, 'Düzensiz çoğul: children.'],
        ['We visited many ___ in Italy.', ['citys', 'cities', 'cityes'], 1, 'Ünsüz + y → ies.'],
        ['My ___ hurt after the long walk.', ['foots', 'feet', 'feets'], 1, 'Foot → feet.'],
        ['Write the plural: one box → two ___', 'boxes', '-x ile biten isim → es.'],
        ['How many ___ live in your house?', ['person', 'peoples', 'people'], 2, 'Person’ın çoğulu people.']
      ]
    },
    {
      id: 'a1-demonstratives', t: 'This / that / these / those', s: 'Yakındaki ve uzaktaki şeyleri gösterme.',
      u: [
        '“This” (tekil) ve “these” (çoğul) konuşana yakın olanı gösterir.',
        '“That” (tekil) ve “those” (çoğul) konuşandan uzak olanı gösterir.',
        'İsimden önce sıfat gibi (this book) ya da tek başına zamir gibi (This is my book) kullanılabilir. Telefonda kendini tanıtırken “This is Anna.” denir.'
      ],
      tb: [
        { c: 'Yakın / uzak', h: ['', 'Yakın', 'Uzak'], r: [['Tekil', 'this', 'that'], ['Çoğul', 'these', 'those']] }
      ],
      ex: ['This coffee is hot.', 'Those mountains are beautiful.', 'Are these your glasses?', 'Who is that man over there?', 'This is my colleague, Ben.', 'That was a great film.'],
      m: [
        ['These book is interesting.', 'This book is interesting.', 'Tekil isim → this.'],
        ['Those is my car.', 'That is my car.', 'Tekil → that is; çoğul → those are.'],
        ['Look at this birds!', 'Look at these birds!', 'Çoğul isim → these.']
      ],
      qs: [
        ['___ shoes are too small for me. (elimdeki ayakkabılar)', ['This', 'These', 'Those'], 1, 'Yakın + çoğul → these.'],
        ['Can you see ___ house on the hill?', ['this', 'that', 'these'], 1, 'Uzak + tekil → that.'],
        ['Who are ___ people at the door?', ['that', 'those', 'this'], 1, 'Uzak + çoğul → those.'],
        ['(Telefonda) Hello, ___ is Mark speaking.', ['this', 'these', 'it'], 0, 'Telefonda kendini tanıtma: This is…'],
        ['___ apples are delicious. (masadaki, yakınımda)', 'These', 'Yakın + çoğul → These.'],
        ['Is ___ your bag over there?', ['this', 'that', 'those'], 1, 'Uzak + tekil → that.']
      ]
    },
    {
      id: 'a1-have-got', t: 'Have got / has got', s: 'Sahiplik, aile, görünüş ve hastalık bildirme.',
      u: [
        '“Have got” İngiliz İngilizcesinde sahiplik bildirmek için çok yaygındır. Anlamı “have” ile aynıdır.',
        'He/she/it ile “has got” kullanılır. Olumsuz: haven’t got / hasn’t got. Soru: Have you got…? Has she got…?',
        '“Have got” sadece sahiplik içindir; “have breakfast / have a shower” gibi eylem anlamlarında kullanılmaz. Geçmiş zamanı yoktur: geçmişte “had” kullanılır.'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Olumlu', 'Olumsuz', 'Soru'], r: [
          ['I / you / we / they', 'have got (’ve got)', 'haven’t got', 'Have you got…?'],
          ['he / she / it', 'has got (’s got)', 'hasn’t got', 'Has she got…?']
        ] },
        { c: '“Have” ile karşılaştırma', h: ['have got', 'have (do yardımcısıyla)'], r: [
          ['I’ve got a car.', 'I have a car.'], ['Have you got a pen?', 'Do you have a pen?'], ['She hasn’t got time.', 'She doesn’t have time.']
        ] }
      ],
      ex: ['I’ve got two brothers.', 'She’s got long dark hair.', 'Have you got any plans for tonight?', 'He hasn’t got a passport.', 'We’ve got a problem.', 'Has your flat got a balcony?'],
      m: [
        ['She have got a cat.', 'She has got a cat.', 'He/she/it ile has got.'],
        ['I’ve got breakfast at 8.', 'I have breakfast at 8.', 'Eylem anlamında “have got” kullanılmaz.'],
        ['Do you have got a pen?', 'Have you got a pen? / Do you have a pen?', 'İki yapıyı karıştırma.']
      ],
      qs: [
        ['My brother ___ a new bike.', ['have got', 'has got', 'is got'], 1, 'He → has got.'],
        ['___ you got a minute?', ['Do', 'Have', 'Has'], 1, 'Have got sorusu: Have you got…?'],
        ['They ___ any children.', ['haven’t got', 'hasn’t got', 'don’t got'], 0, 'They → haven’t got.'],
        ['I ___ a headache. Can I have an aspirin?', ['’ve got', '’s got', 'got have'], 0, 'I → I’ve got.'],
        ['___ she got a car? (soru)', 'Has', 'She → Has she got…?'],
        ['Which sentence is correct?', ['I have got a shower every morning.', 'I have a shower every morning.', 'I’ve a shower every morning.'], 1, 'Eylem anlamı (duş almak) → have, “have got” değil.']
      ]
    },
    {
      id: 'a1-present-simple', t: 'Present simple', s: 'Alışkanlıklar, rutinler ve genel gerçekler.',
      u: [
        'Geniş zaman; düzenli tekrarlanan eylemler (I go to the gym on Mondays), kalıcı durumlar (She lives in Izmir) ve genel gerçekler (Water boils at 100°C) için kullanılır.',
        'He/she/it ile fiile -s / -es eklenir. Olumsuz ve soru cümlelerinde do / does yardımcı fiili kullanılır ve ana fiil yalın hale döner.',
        'Sık kullanılan zaman ifadeleri: every day, on Mondays, usually, always, never, once a week.'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Olumlu', 'Olumsuz', 'Soru'], r: [
          ['I / you / we / they', 'I work.', 'I don’t work.', 'Do you work?'],
          ['he / she / it', 'She works.', 'She doesn’t work.', 'Does she work?']
        ] },
        { c: '3. tekil şahıs yazımı', h: ['Kural', 'Örnek'], r: [
          ['Çoğu fiil + s', 'play → plays, read → reads'],
          ['-s, -sh, -ch, -x, -o + es', 'watch → watches, go → goes, do → does'],
          ['ünsüz + y → ies', 'study → studies, fly → flies'],
          ['Düzensiz', 'have → has']
        ] }
      ],
      ex: ['I drink coffee every morning.', 'My father works in a hospital.', 'She doesn’t eat meat.', 'Do you speak English?', 'The shop opens at 9 a.m.', 'Where does he live?'],
      m: [
        ['She work in a bank.', 'She works in a bank.', 'He/she/it → fiil + s.'],
        ['He doesn’t likes tea.', 'He doesn’t like tea.', '“Does” kullanınca ana fiil yalın olur.'],
        ['Does she lives here?', 'Does she live here?', 'Soru cümlesinde de -s yalnızca does’ta kalır.']
      ],
      n: '-s eki bir kez kullanılır: ya fiilde (works) ya da yardımcı fiilde (does).',
      qs: [
        ['My mother ___ in a school.', ['teach', 'teaches', 'teachs'], 1, 'She → teach + es.'],
        ['They ___ to work by bus.', ['goes', 'go', 'going'], 1, 'They → yalın fiil.'],
        ['___ your brother play football?', ['Do', 'Does', 'Is'], 1, 'He → Does.'],
        ['He ___ coffee. He prefers tea.', ['don’t drink', 'doesn’t drink', 'doesn’t drinks'], 1, 'Olumsuz: doesn’t + yalın fiil.'],
        ['She ___ (study) English every evening.', 'studies', 'Ünsüz + y → ies.'],
        ['Water ___ at 0°C.', ['freeze', 'freezes', 'is freezing'], 1, 'Genel gerçek + it → freezes.']
      ]
    },
    {
      id: 'a1-frequency', t: 'Adverbs of frequency (always, often, never)', s: 'Bir şeyin ne sıklıkla yapıldığını söyleme ve cümledeki yeri.',
      u: [
        'Sıklık zarfları present simple ile çok kullanılır: always (%100), usually, often, sometimes, rarely / seldom, never (%0).',
        'Ana fiilden önce, “be” fiilinden sonra gelirler: “She often reads.” / “She is often late.”',
        '“How often…?” sorusuna “every day, twice a week, once a month” gibi ifadelerle de cevap verilir; bunlar genelde cümle sonunda yer alır.'
      ],
      tb: [
        { c: 'Sıklık ölçeği', h: ['Zarf', 'Yaklaşık sıklık'], r: [['always', '%100'], ['usually', '%90'], ['often', '%70'], ['sometimes', '%50'], ['rarely / seldom', '%10'], ['never', '%0']] },
        { c: 'Cümledeki yeri', h: ['Yapı', 'Örnek'], r: [['özne + zarf + ana fiil', 'I usually get up at 7.'], ['özne + be + zarf', 'He is never late.'], ['özne + don’t/doesn’t + zarf + fiil', 'She doesn’t often go out.']] }
      ],
      ex: ['I always have breakfast.', 'We sometimes eat out on Fridays.', 'She is usually tired after work.', 'They rarely watch TV.', 'How often do you go swimming? — Twice a week.', 'He never drinks coffee at night.'],
      m: [
        ['I go always to school by bus.', 'I always go to school by bus.', 'Zarf ana fiilden önce gelir.'],
        ['She always is happy.', 'She is always happy.', '“Be” fiilinden sonra gelir.'],
        ['I don’t never eat fish.', 'I never eat fish.', '“Never” zaten olumsuzdur; çift olumsuz kullanılmaz.']
      ],
      qs: [
        ['Choose the correct order:', ['She late is never.', 'She is never late.', 'She never is late.'], 1, '“Be” + sıklık zarfı.'],
        ['I ___ to the cinema. Maybe once a year.', ['often go', 'rarely go', 'always go'], 1, 'Yılda bir → nadiren (rarely).'],
        ['Choose the correct order:', ['We play usually tennis.', 'We usually play tennis.', 'Usually we tennis play.'], 1, 'Zarf ana fiilden önce.'],
        ['“How ___ do you visit your grandparents?” — “Every Sunday.”', ['often', 'much', 'many'], 0, 'Sıklık sorusu: How often.'],
        ['He doesn’t eat meat. He ___ eats meat.', 'never', 'Hiç yemiyor → never.'],
        ['Which is correct?', ['I don’t never smoke.', 'I never smoke.', 'I smoke never.'], 1, 'Çift olumsuzluk yanlıştır.']
      ]
    },
    {
      id: 'a1-there-is', t: 'There is / there are', s: 'Bir şeyin var olduğunu veya bir yerde bulunduğunu söyleme.',
      u: [
        'Bir yerde bir şeyin bulunduğunu söylerken “there is” (tekil / sayılamayan) ve “there are” (çoğul) kullanılır.',
        'Olumsuz: there isn’t / there aren’t. Soru: Is there…? Are there…? Olumsuz ve soru cümlelerinde çoğulla genellikle “any” kullanılır.',
        'Listeleme yaparken fiil ilk isme göre seçilir: “There is a sofa and two chairs.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Tekil / sayılamayan', 'Çoğul'], r: [
          ['Olumlu', 'There is (There’s) a park.', 'There are some shops.'],
          ['Olumsuz', 'There isn’t any milk.', 'There aren’t any buses.'],
          ['Soru', 'Is there a bank near here?', 'Are there any good restaurants?'],
          ['Kısa cevap', 'Yes, there is. / No, there isn’t.', 'Yes, there are. / No, there aren’t.']
        ] }
      ],
      ex: ['There’s a supermarket on the corner.', 'There are thirty students in my class.', 'There isn’t any sugar left.', 'Are there any questions?', 'How many people are there in your family?', 'There is a lot of traffic today.'],
      m: [
        ['There are a cat in the garden.', 'There is a cat in the garden.', 'Tekil isim → there is.'],
        ['It has a pool in the hotel.', 'There is a pool in the hotel.', 'Varlık bildirirken “it has” yerine “there is” kullanılır.'],
        ['Is there any apples?', 'Are there any apples?', 'Çoğul isim → are there.']
      ],
      qs: [
        ['___ two bedrooms in my flat.', ['There is', 'There are', 'It has'], 1, 'Çoğul → There are.'],
        ['___ any milk in the fridge?', ['Are there', 'Is there', 'There is'], 1, 'Milk sayılamayan → Is there.'],
        ['There ___ any trains on Sunday.', ['isn’t', 'aren’t', 'not are'], 1, 'Trains çoğul → aren’t.'],
        ['How many students ___ in your class?', ['there are', 'are there', 'is there'], 1, 'Soru: How many… are there?'],
        ['There ___ a lot of noise outside. (be)', 'is|’s|s', 'Noise sayılamayan → is.'],
        ['“Is there a bank near here?” — “Yes, ___.”', ['there is', 'it is', 'there’s'], 0, 'Olumlu kısa cevapta kısaltma yok: Yes, there is.']
      ]
    },
    {
      id: 'a1-can', t: 'Can / can’t (ability, permission, requests)', s: 'Yetenek, izin ve rica bildirme.',
      u: [
        '“Can” bir modal fiildir: tüm öznelerle aynı kalır (he can, not he cans) ve ardından yalın fiil gelir.',
        'Üç temel kullanımı vardır: yetenek (I can swim), izin (Can I open the window?) ve rica (Can you help me?).',
        'Olumsuzu “cannot / can’t”, sorusu “Can + özne + fiil?” şeklindedir.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Olumlu', 'Olumsuz', 'Soru', 'Kısa cevap'], r: [
          ['She can drive.', 'She can’t drive.', 'Can she drive?', 'Yes, she can. / No, she can’t.']
        ] },
        { c: 'Kullanımlar', h: ['Anlam', 'Örnek'], r: [
          ['Yetenek', 'My son can read now.'], ['İzin isteme', 'Can I sit here?'], ['Rica', 'Can you close the door, please?'], ['Olasılık (genel)', 'It can be cold in April.']
        ] }
      ],
      ex: ['I can speak three languages.', 'Penguins can’t fly.', 'Can you play the piano?', 'Can I use your phone?', 'You can park here after 6 p.m.', 'She can’t come to the party.'],
      m: [
        ['He cans swim.', 'He can swim.', 'Modal fiiller -s almaz.'],
        ['I can to speak English.', 'I can speak English.', '“Can” sonrası “to” kullanılmaz.'],
        ['Do you can help me?', 'Can you help me?', 'Soru için “do” değil, can başa gelir.']
      ],
      qs: [
        ['My grandmother ___ use a computer.', ['can’t', 'don’t can', 'cans not'], 0, 'Olumsuz: can’t + yalın fiil.'],
        ['___ I borrow your pen?', ['Do', 'Can', 'Am'], 1, 'İzin isteme: Can I…?'],
        ['She can ___ very well.', ['sings', 'to sing', 'sing'], 2, 'Can + yalın fiil.'],
        ['“Can your brother cook?” — “Yes, he ___.”', ['can', 'does', 'cans'], 0, 'Kısa cevap: Yes, he can.'],
        ['Fish ___ (not / can) walk.', 'can’t|cannot|cant', 'Yetenek olumsuz: can’t.'],
        ['Which is a polite request?', ['You help me.', 'Can you help me, please?', 'Do you can help me?'], 1, 'Rica: Can you…, please?']
      ]
    },
    {
      id: 'a1-prepositions', t: 'Prepositions of time and place (in / on / at)', s: 'Zaman ve yer edatlarının temel kullanımı.',
      u: [
        'Zaman: “at” saat ve belirli anlar için, “on” gün ve tarihler için, “in” ay, yıl, mevsim ve günün bölümleri için kullanılır.',
        'Yer: “at” bir nokta ya da adres için (at the bus stop, at home), “on” bir yüzey için (on the table), “in” kapalı alan ya da şehir/ülke için (in the box, in London).',
        'Diğer temel yer edatları: next to, between, opposite, under, behind, in front of.'
      ],
      tb: [
        { c: 'Zaman edatları', h: ['Edat', 'Kullanım', 'Örnek'], r: [
          ['at', 'saat, belirli an, hafta sonu (BrE)', 'at 7 o’clock, at night, at the weekend'],
          ['on', 'gün, tarih', 'on Monday, on 5 May, on my birthday'],
          ['in', 'ay, yıl, mevsim, günün bölümü', 'in June, in 2025, in winter, in the morning']
        ] },
        { c: 'Yer edatları', h: ['Edat', 'Kullanım', 'Örnek'], r: [
          ['at', 'nokta, mekân, adres', 'at the door, at work, at school, at 12 Hill Street'],
          ['on', 'yüzey, kat, cadde', 'on the wall, on the second floor, on Oxford Street'],
          ['in', 'kapalı alan, şehir, ülke', 'in the kitchen, in a car, in Turkey']
        ] }
      ],
      ex: ['The meeting is at 10:30.', 'I was born in 1998.', 'See you on Friday.', 'The keys are on the table.', 'She’s at the station.', 'They live in a small village.'],
      m: [
        ['in Monday', 'on Monday', 'Günlerde “on” kullanılır.'],
        ['at the morning', 'in the morning', 'Günün bölümlerinde “in” (ama at night).'],
        ['I live at Istanbul.', 'I live in Istanbul.', 'Şehir ve ülkelerde “in”.']
      ],
      n: 'Genelden özele: IN (yıl, ay) → ON (gün, tarih) → AT (saat).',
      qs: [
        ['My birthday is ___ March.', ['in', 'on', 'at'], 0, 'Ay → in.'],
        ['The film starts ___ 8 p.m.', ['in', 'on', 'at'], 2, 'Saat → at.'],
        ['We have an exam ___ Tuesday.', ['in', 'on', 'at'], 1, 'Gün → on.'],
        ['Your phone is ___ the table.', ['in', 'on', 'at'], 1, 'Yüzey → on.'],
        ['I usually study ___ night.', 'at', 'Kalıp: at night.'],
        ['She is waiting ___ the bus stop.', ['in', 'on', 'at'], 2, 'Nokta → at.']
      ]
    },
    {
      id: 'a1-imperatives', t: 'Imperatives (Sit down / Don’t run)', s: 'Emir, talimat, uyarı ve öneri bildirme.',
      u: [
        'Emir cümlesi fiilin yalın hâliyle kurulur; özne yazılmaz: “Open your books.”',
        'Olumsuz emir “Don’t + fiil” ile yapılır: “Don’t touch that.”',
        'Kibarlık için “please” eklenir. Birlikte öneri için “Let’s + fiil” kullanılır: “Let’s go.” Olumsuzu: “Let’s not…”.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Tür', 'Yapı', 'Örnek'], r: [
          ['Olumlu emir', 'fiil (yalın)', 'Turn left at the lights.'],
          ['Olumsuz emir', 'Don’t + fiil', 'Don’t be late.'],
          ['Kibar emir', 'Please + fiil / fiil…, please', 'Please sit down.'],
          ['Öneri', 'Let’s + fiil', 'Let’s take a break.']
        ] }
      ],
      ex: ['Close the door, please.', 'Don’t forget your umbrella.', 'Be careful!', 'Take the second street on the right.', 'Let’s meet at six.', 'Don’t worry about it.'],
      m: [
        ['You don’t run!', 'Don’t run!', 'Emirde özne kullanılmaz.'],
        ['Not touch it.', 'Don’t touch it.', 'Olumsuz emir “don’t” ile yapılır.'],
        ['Let’s to go.', 'Let’s go.', 'Let’s + yalın fiil.']
      ],
      qs: [
        ['___ the window, please. It’s cold.', ['Closing', 'Close', 'To close'], 1, 'Emir → yalın fiil.'],
        ['___ late for the exam!', ['Don’t be', 'Not be', 'No be'], 0, 'Olumsuz emir: Don’t be.'],
        ['Let’s ___ a pizza tonight.', ['ordering', 'to order', 'order'], 2, 'Let’s + yalın fiil.'],
        ['___ quiet! The baby is sleeping.', ['Be', 'Are', 'Is'], 0, '“Be” fiilinin emir hâli: Be quiet.'],
        ['___ (not / touch) the oven. It’s hot!', 'Don’t touch|Do not touch|Dont touch', 'Olumsuz emir.'],
        ['Which is a suggestion?', ['Go home.', 'Let’s go home.', 'You go home.'], 1, 'Öneri: Let’s…']
      ]
    },
    {
      id: 'a1-countable', t: 'Countable & uncountable nouns, some / any', s: 'Sayılabilir ve sayılamayan isimler, some ve any kullanımı.',
      u: [
        'Sayılabilir isimlerin tekil ve çoğul biçimi vardır (an apple, two apples). Sayılamayan isimler çoğul olmaz ve a/an almaz (water, bread, money, information, advice).',
        '“Some” genellikle olumlu cümlelerde, “any” olumsuz cümlelerde ve sorularda kullanılır. Teklif ve ricalarda soru olsa da “some” kullanılır: “Would you like some tea?”',
        'Sayılamayan isimleri ölçmek için kalıplar kullanılır: a glass of water, a piece of advice, a loaf of bread.'
      ],
      tb: [
        { c: 'some / any', h: ['Cümle', 'Sayılabilir (çoğul)', 'Sayılamayan'], r: [
          ['Olumlu', 'I’ve got some eggs.', 'There’s some cheese.'],
          ['Olumsuz', 'I haven’t got any eggs.', 'There isn’t any cheese.'],
          ['Soru', 'Have you got any eggs?', 'Is there any cheese?'],
          ['Teklif / rica', 'Would you like some biscuits?', 'Can I have some water?']
        ] },
        { c: 'Sık kullanılan sayılamayan isimler', h: ['İsim', 'Ölçü kalıbı'], r: [
          ['water / juice', 'a glass / bottle of'], ['bread', 'a loaf / slice of'], ['advice / information', 'a piece of'], ['money, furniture, luggage, homework', 'çoğul yapılmaz']
        ] }
      ],
      ex: ['We need some potatoes.', 'There isn’t any coffee left.', 'Are there any messages for me?', 'Would you like some cake?', 'Can you give me some advice?', 'I bought two bottles of water.'],
      m: [
        ['Can you give me an advice?', 'Can you give me some advice / a piece of advice?', '“Advice” sayılamayan isimdir.'],
        ['I have many homeworks.', 'I have a lot of homework.', '“Homework” çoğul olmaz.'],
        ['I don’t have some money.', 'I don’t have any money.', 'Olumsuz cümlede “any”.']
      ],
      qs: [
        ['Is there ___ milk in the fridge?', ['some', 'any', 'a'], 1, 'Soru + sayılamayan → any.'],
        ['Would you like ___ coffee?', ['some', 'any', 'an'], 0, 'Teklifte some.'],
        ['I need ___ information about the course.', ['an', 'some', 'many'], 1, '“Information” sayılamaz; an almaz.'],
        ['We haven’t got ___ bread.', ['some', 'any', 'a'], 1, 'Olumsuz → any.'],
        ['There are ___ apples on the table. (olumlu)', 'some', 'Olumlu + çoğul → some.'],
        ['Which word is uncountable?', ['chair', 'furniture', 'table'], 1, 'Furniture sayılamayan bir isimdir.']
      ]
    },
    {
      id: 'a1-question-words', t: 'Question words (What, Where, When, Who, Why, How)', s: 'Bilgi soruları ve soru sözcüklerinin kullanımı.',
      u: [
        'Wh- soruları evet/hayır ile değil, bilgi ile cevaplanır. Soru sözcüğü cümlenin başına gelir, ardından yardımcı fiil ve özne gelir.',
        'Yapı: Soru sözcüğü + yardımcı fiil (be / do / can) + özne + ana fiil? → “Where do you live?”',
        'How ile birçok kalıp yapılır: How old, How much (sayılamayan / fiyat), How many (sayılabilir), How long, How often, How far.'
      ],
      tb: [
        { c: 'Soru sözcükleri', h: ['Sözcük', 'Sorduğu şey', 'Örnek'], r: [
          ['What', 'şey / bilgi', 'What is your name?'], ['Where', 'yer', 'Where are you from?'], ['When', 'zaman', 'When does the class start?'],
          ['Who', 'kişi', 'Who is your teacher?'], ['Why', 'neden', 'Why are you sad?'], ['Which', 'sınırlı seçenek', 'Which colour do you prefer?'],
          ['Whose', 'sahiplik', 'Whose bag is this?'], ['How', 'yöntem / durum', 'How do you get to work?'],
          ['How much / many', 'miktar / sayı', 'How much is it? How many brothers have you got?']
        ] }
      ],
      ex: ['What time is it?', 'Where does your sister work?', 'Why are you laughing?', 'How many languages can you speak?', 'Whose phone is ringing?', 'How long is the flight?'],
      m: [
        ['Where you live?', 'Where do you live?', 'Yardımcı fiil (do) eksik.'],
        ['What time the train leaves?', 'What time does the train leave?', 'He/she/it için does ve yalın fiil.'],
        ['How many money do you have?', 'How much money do you have?', 'Sayılamayan → how much.']
      ],
      qs: [
        ['“___ is your birthday?” — “In July.”', ['Where', 'When', 'Who'], 1, 'Zaman → When.'],
        ['___ do you go to work? — By train.', ['How', 'What', 'Why'], 0, 'Yöntem → How.'],
        ['___ people live in your city?', ['How much', 'How many', 'How long'], 1, 'Sayılabilir çoğul → How many.'],
        ['___ jacket is this? — It’s Tom’s.', ['Who', 'Whose', 'Which'], 1, 'Sahiplik → Whose.'],
        ['Where ___ your parents live?', 'do', 'They → do.'],
        ['Choose the correct question:', ['What does she do?', 'What she does?', 'What do she does?'], 0, 'Soru sözcüğü + does + özne + yalın fiil.']
      ]
    },
    {
      id: 'a1-present-continuous', t: 'Present continuous (I am working)', s: 'Şu an olan ve geçici durumlar.',
      u: [
        'Şimdiki zaman; konuşma anında devam eden eylemler (I’m reading now) ve bu günlerdeki geçici durumlar (She’s staying with her aunt this week) için kullanılır.',
        'Yapı: am / is / are + fiil-ing. Olumsuz: am not / isn’t / aren’t + -ing. Soru: Am / Is / Are + özne + -ing?',
        'Bazı “durum” fiilleri genelde -ing almaz: like, love, want, know, understand, believe, need.'
      ],
      tb: [
        { c: 'Yapılar', h: ['', 'Olumlu', 'Olumsuz', 'Soru'], r: [
          ['I', 'I’m working.', 'I’m not working.', 'Am I working?'],
          ['he / she / it', 'She’s working.', 'She isn’t working.', 'Is she working?'],
          ['you / we / they', 'They’re working.', 'They aren’t working.', 'Are they working?']
        ] },
        { c: '-ing yazımı', h: ['Kural', 'Örnek'], r: [
          ['Çoğu fiil + ing', 'read → reading'], ['Sessiz -e düşer', 'make → making, write → writing'],
          ['Tek heceli ünsüz-ünlü-ünsüz: son harf ikilenir', 'run → running, sit → sitting'], ['-ie → -ying', 'lie → lying, die → dying']
        ] }
      ],
      ex: ['Look! It’s snowing.', 'I’m not watching TV; you can turn it off.', 'What are you doing?', 'We’re learning Spanish this year.', 'He’s sitting next to the window.', 'Are they waiting for us?'],
      m: [
        ['I working now.', 'I am working now.', 'Yardımcı fiil (am) eksik.'],
        ['I am knowing the answer.', 'I know the answer.', 'Know durum fiilidir; -ing almaz.'],
        ['She is writeing.', 'She is writing.', 'Sessiz -e düşer.']
      ],
      qs: [
        ['Listen! Someone ___ at the door.', ['knocks', 'is knocking', 'knock'], 1, '“Listen!” → şu an oluyor.'],
        ['They ___ TV right now.', ['aren’t watching', 'don’t watch', 'not watching'], 0, 'Olumsuz şimdiki zaman: aren’t + -ing.'],
        ['___ you listening to me?', ['Do', 'Are', 'Is'], 1, 'You → Are.'],
        ['I ___ what you mean.', ['am understanding', 'understand', 'understanding'], 1, 'Understand durum fiili → present simple.'],
        ['She is ___ (run) in the park.', 'running', 'Tek heceli: run → running.'],
        ['Choose the correct sentence:', ['He is sit on the sofa.', 'He is sitting on the sofa.', 'He sitting on the sofa.'], 1, 'is + sitting.']
      ]
    },
    {
      id: 'a1-possessive-s', t: 'Possessive ’s and whose', s: 'İsimlerde sahiplik eki ve sahiplik sorma.',
      u: [
        'Bir kişinin bir şeye sahip olduğunu göstermek için isme ’s eklenir: “Maria’s car”.',
        'Sonu -s ile biten düzenli çoğul isimlere yalnızca kesme işareti eklenir: “my parents’ house”. Düzensiz çoğullarda ’s eklenir: “children’s toys”.',
        'Cansız nesnelerde genellikle “of” kullanılır: “the end of the film”. Sahiplik sorusu “Whose…?” ile sorulur.'
      ],
      tb: [
        { c: 'Kurallar', h: ['Durum', 'Kural', 'Örnek'], r: [
          ['Tekil isim', '+ ’s', 'my brother’s room'], ['-s ile biten çoğul', '+ ’', 'the students’ books'],
          ['Düzensiz çoğul', '+ ’s', 'the women’s team'], ['İki kişinin ortak sahipliği', 'son isme ’s', 'Tom and Kate’s flat'],
          ['Cansız nesne', 'the … of …', 'the top of the page']
        ] }
      ],
      ex: ['This is my sister’s laptop.', 'My parents’ house is near the sea.', 'The children’s room is upstairs.', 'Whose keys are these? — They’re Ali’s.', 'What’s the name of the hotel?', 'I’m staying at my friend’s.'],
      m: [
        ['the car of my father', 'my father’s car', 'Kişilerde ’s yapısı daha doğaldır.'],
        ['my parent’s house (iki ebeveyn)', 'my parents’ house', 'Çoğul -s sonrası yalnızca kesme işareti.'],
        ['Who’s bag is this?', 'Whose bag is this?', 'Who’s = who is; sahiplik için whose.']
      ],
      qs: [
        ['This is ___ bike. (my brother)', ['my brother’s', 'my brothers', 'of my brother'], 0, 'Tekil isim + ’s.'],
        ['The ___ toys are everywhere. (children)', ['childrens’', 'children’s', 'childs’'], 1, 'Düzensiz çoğul + ’s.'],
        ['___ umbrella is this?', ['Who’s', 'Whose', 'Who'], 1, 'Sahiplik sorusu: Whose.'],
        ['We stayed at my ___ house. (iki büyükanne-büyükbaba)', ['grandparent’s', 'grandparents’', 'grandparents’s'], 1, 'Çoğul -s → yalnızca kesme.'],
        ['What’s the name ___ this street?', 'of', 'Cansız nesne: the name of…'],
        ['Choose the correct phrase:', ['the teachers room (öğretmenler odası)', 'the teachers’ room', 'the teacher’s’ room'], 1, 'Çoğul öğretmenler → teachers’.']
      ]
    }
  ]
};
