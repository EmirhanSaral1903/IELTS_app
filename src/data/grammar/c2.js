/* =========================================================
   CEFR C2 — Ustalık seviyesi dilbilgisi
   (Konu biçimi için a1.js başlığına bakın.)
   ========================================================= */
export const C2 = {
  id: 'C2',
  name: 'C2 · Ustalık',
  desc: 'Üslup inceliği: ileri devrik yapılar, öne alma, ödünleme, mutlak yapılar ve anlatım tutarlılığı.',
  topics: [
    {
      id: 'c2-inversion-advanced', t: 'Advanced inversion (So … that, Such was…, Nowhere, comparisons)', s: 'Sonuç, derece ve karşılaştırmada devrik yapılar.',
      u: [
        '“So + sıfat/zarf” veya “Such + be” cümle başına alındığında devrik yapı kullanılır: “So difficult was the exam that half the students failed.”, “Such was the demand that tickets sold out in minutes.”',
        'Yer bildiren zarflar başa geldiğinde fiil özneden önce gelebilir (özellikle edebî dilde): “Nowhere is this clearer than in…”, “Here comes the bus.”, “On the hill stood an old castle.”',
        'Karşılaştırmalarda resmî dilde “as / than” sonrası devrik yapı görülür: “She was very religious, as were most people in her village.”, “City dwellers earn more than do rural workers.” “Neither / nor / so” ile katılma da devriktir.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Örnek'], r: [
          ['So + sıfat + be + özne + that', 'So powerful was the storm that trees were uprooted.'], ['So + zarf + aux + özne + V', 'So quickly did he speak that nobody understood.'],
          ['Such + be + isim + that', 'Such was his anger that he couldn’t speak.'], ['Nowhere + aux + özne', 'Nowhere else will you find such quality.'],
          ['Yer zarfı + fiil + özne', 'Into the room walked a tall stranger.'], ['as + aux + özne', 'He was nervous, as were the other candidates.'],
          ['Nor + aux + özne', 'He didn’t apologise, nor did he explain.']
        ] }
      ],
      ex: ['So successful was the campaign that it was extended for a year.', 'Such is the popularity of the show that tickets are almost impossible to get.', 'Nowhere is the effect of climate change more visible than in the Arctic.', 'At the end of the corridor stood a locked door.', 'Women live longer than do men in most countries.', 'The team did not win, nor did it deserve to.'],
      m: [
        ['So tired I was that I fell asleep.', 'So tired was I that I fell asleep.', 'So + sıfat + be + özne.'],
        ['Such the demand was that…', 'Such was the demand that…', 'Such + be + isim.'],
        ['He didn’t call, nor he wrote.', 'He didn’t call, nor did he write.', 'Nor + aux + özne.']
      ],
      qs: [
        ['So loud ___ that we couldn’t hear each other.', ['the music was', 'was the music', 'the music is being'], 1, 'So + sıfat + be + özne.'],
        ['___ the response that the website crashed.', ['Such was', 'So was', 'Such that'], 0, 'Such + be + isim + that.'],
        ['Nowhere ___ such breathtaking scenery.', ['you will find', 'will you find', 'you find'], 1, 'Nowhere + aux + özne.'],
        ['She speaks four languages, as ___ her brothers.', ['do', 'does', 'is'], 0, 'As + aux (çoğul) + özne.'],
        ['The plan was not practical, nor ___ it affordable. (tek kelime)', 'was', 'Nor + was + özne.']
      ]
    },
    {
      id: 'c2-fronting', t: 'Fronting & preposing (Information structure)', s: 'Bilgiyi öne alarak bağlantı ve vurgu kurma.',
      u: [
        'İngilizcede bilinen bilgi cümle başına (theme), yeni ve önemli bilgi cümle sonuna (end-focus) konma eğilimindedir. Fronting, normalde sonda olan bir öğeyi öne alarak bağlantı ya da vurgu yaratır.',
        'Nesne öne alınabilir: “This point I will discuss later.” Sıfat/yüklem öne alınabilir: “Particularly important is the role of education.” (devrik). Edat öbekleri: “Of greater concern is the cost.”',
        'İlgili yapılar: end-weight (uzun öğeler sona), extraposition (“It is clear that…” – uzun özne sona atılır), “As for…, Regarding…” ile konu çerçeveleme.'
      ],
      tb: [
        { c: 'Teknikler', h: ['Teknik', 'Normal sıra', 'Öne alınmış'], r: [
          ['Nesne fronting', 'I can’t stand his arrogance.', 'His arrogance I can’t stand.'], ['Yüklem fronting (devrik)', 'The impact on wildlife is more serious.', 'More serious is the impact on wildlife.'],
          ['Edat öbeği', 'The question of funding is of particular concern.', 'Of particular concern is the question of funding.'], ['Extraposition', 'That he resigned surprised everyone.', 'It surprised everyone that he resigned.'],
          ['Konu çerçeveleme', 'I have no opinion about the budget.', 'As for the budget, I have no opinion.']
        ] }
      ],
      ex: ['Equally important is the need for affordable housing.', 'What the solution is, nobody yet knows.', 'Of the three proposals, the second is the most realistic.', 'Gone are the days when a degree guaranteed a job.', 'It is widely recognised that early intervention saves money.', 'As far as costs are concerned, the new system is cheaper.'],
      m: [
        ['More worrying the long-term effects are.', 'More worrying are the long-term effects.', 'Yüklem öne alınınca fiil özneden önce gelir.'],
        ['That the plan failed it is clear.', 'It is clear that the plan failed.', 'Extraposition’da fazladan özne yok.'],
        ['Gone the days are when…', 'Gone are the days when…', 'Kalıp: Gone are the days.']
      ],
      qs: [
        ['___ is the problem of rising sea levels.', ['Even more alarming', 'Even more alarming it', 'It even more alarming'], 0, 'Yüklem öne alınır + be + özne.'],
        ['Gone ___ the days when people wrote letters.', ['is', 'are', 'were being'], 1, 'Gone are the days (çoğul özne).'],
        ['___ is clear that further research is needed.', ['That', 'It', 'What'], 1, 'Extraposition: It is clear that…'],
        ['Of particular interest ___ the findings on sleep.', ['is', 'are', 'being'], 1, 'Özne “the findings” çoğul → are.'],
        ['___ for the cost, it will be covered by the university. (tek kelime)', 'As', 'As for… konu çerçeveleme.']
      ]
    },
    {
      id: 'c2-concessive', t: 'Concessive clauses (Much as, Adjective as it is, However + adj)', s: 'Ödünleme bildiren ileri yapılar.',
      u: [
        '“Sıfat/zarf + as / though + özne + fiil” = “… olsa da”: “Tired as she was, she kept working.”, “Strange though it may seem, it’s true.”',
        '“Much as + özne + fiil” = “ne kadar … olsa da”: “Much as I admire him, I can’t agree.”',
        '“However / No matter how + sıfat/zarf” ve “whatever / whoever / wherever”: “However hard I try, I can’t remember.” “Be that as it may” ve “Admittedly…, yet…” de ödünleme kalıplarıdır. “While / whilst” ve “albeit” (resmî; + sıfat/zarf/isim öbeği): “a small, albeit important, change”.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Örnek'], r: [
          ['sıfat + as/though + özne + be', 'Rich as he is, he’s never satisfied.'], ['zarf + as + özne + fiil', 'Hard as they tried, they couldn’t win.'],
          ['Much as + özne + fiil', 'Much as I’d like to help, I’m too busy.'], ['However / No matter how + sıfat', 'However difficult it is, we must finish.'],
          ['Whatever / Whoever + fiil', 'Whatever happens, stay calm.'], ['albeit + sıfat/isim', 'The plan succeeded, albeit slowly.'],
          ['Be that as it may', 'Be that as it may, the decision is final.']
        ] }
      ],
      ex: ['Young as she is, she has already won three awards.', 'Much as I enjoy living here, I miss my family.', 'However carefully you check, mistakes can happen.', 'Try as he might, he couldn’t open the door.', 'The results were positive, albeit limited.', 'No matter what they say, I’m going.'],
      m: [
        ['As tired as I was, I went out. (ödünleme)', 'Tired as I was, I went out.', 'Ödünlemede ilk “as” düşer.'],
        ['However I try hard, I fail.', 'However hard I try, I fail.', 'However + sıfat/zarf yan yana.'],
        ['Much as I like him, but I disagree.', 'Much as I like him, I disagree.', '“But” gereksiz.']
      ],
      qs: [
        ['___ as it may seem, the story is true.', ['Strangely', 'Strange', 'Strangeness'], 1, 'Sıfat + as + özne + fiil.'],
        ['___ I respect her opinion, I cannot accept it.', ['Much as', 'So much', 'As much'], 0, 'Much as = ne kadar … olsa da.'],
        ['___ hard he works, he never seems to get promoted.', ['Whatever', 'However', 'Although'], 1, 'However + zarf.'],
        ['The plan worked, ___ not perfectly.', ['albeit', 'despite', 'whereas'], 0, 'Albeit + kısa öbek.'],
        ['Try as she ___, she couldn’t solve the puzzle. (modal)', 'might|may', 'Try as she might.']
      ]
    },
    {
      id: 'c2-unreal-past', t: 'Unreal past (It’s time, would rather, as if, suppose)', s: 'Geçmiş zaman biçiminin şimdiki/gerçek dışı anlam taşıdığı yapılar.',
      u: [
        'Bazı yapılardan sonra geçmiş zaman biçimi kullanılsa da anlam şimdiki veya gerçek dışıdır (unreal past).',
        '“It’s (high / about) time + özne + past simple” = artık … zamanı geldi (geçti bile): “It’s high time you got a job.” Genel anlam için: “It’s time to go.”',
        '“Would rather / would sooner + özne + past” (başkası için tercih), “as if / as though + past” (gerçek dışı benzetme), “suppose / supposing / imagine + past” (varsayım). Geçmişe dair: past perfect: “He talks as if he had been there.”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Şimdi', 'Geçmiş'], r: [
          ['It’s (high) time', 'It’s time we left.', '—'], ['would rather + özne', 'I’d rather you stayed.', 'I’d rather you hadn’t told her.'],
          ['as if / as though', 'He acts as if he owned the place.', 'She looked as if she had seen a ghost.'], ['suppose / imagine', 'Suppose you won the lottery…', 'Suppose you had missed the train…'],
          ['if only', 'If only I knew!', 'If only I had known!']
        ] },
        { c: 'Gerçek mi, değil mi?', h: ['Gerçek olabilir', 'Gerçek dışı'], r: [['He looks as if he is ill. (hasta olabilir)', 'He looks as if he were a king. (kral değil)']] }
      ],
      ex: ['It’s about time the government took action.', 'I’d rather you didn’t mention it to anyone.', 'She spends money as if there were no tomorrow.', 'Suppose we moved to the countryside — would you be happy?', 'He behaves as though nothing had happened.', 'It’s high time we replaced this old computer.'],
      m: [
        ['It’s time we go home.', 'It’s time we went home.', 'It’s time + özne + past.'],
        ['I’d rather you don’t smoke.', 'I’d rather you didn’t smoke.', 'Would rather + özne + past.'],
        ['He talks as if he knows everything. (bilmiyor, eleştiri)', 'He talks as if he knew everything.', 'Gerçek dışı → past.']
      ],
      qs: [
        ['It’s high time you ___ responsibility for your actions.', ['take', 'took', 'will take'], 1, 'It’s high time + past.'],
        ['I’d rather you ___ me before making the decision.', ['asked', 'had asked', 'ask'], 1, 'Geçmişe dair tercih → past perfect.'],
        ['He spoke to me as if I ___ a child.', ['am', 'were', 'will be'], 1, 'Gerçek dışı benzetme → were.'],
        ['___ you lost your job tomorrow, what would you do?', ['Suppose', 'Unless', 'Although'], 0, 'Varsayım → Suppose + past.'],
        ['It’s time we ___ (leave). The train goes in ten minutes.', 'left', 'It’s time + past.']
      ]
    },
    {
      id: 'c2-absolute-constructions', t: 'Absolute constructions & fixed participle phrases', s: '“Weather permitting”, “All things considered”, “With prices rising…”',
      u: [
        'Mutlak yapılar (absolute constructions) kendi öznesine sahip, ana cümleden bağımsız ortaç öbekleridir: “The work completed, they went home.”, “Weather permitting, we’ll eat outside.”',
        '“With + isim + ortaç” yapısı neden veya eşlik eden durum bildirir: “With prices rising, many families are struggling.”',
        'Kalıplaşmış ortaç öbekleri özne uyumu gerektirmez: generally speaking, considering, given (that), assuming (that), judging by, all things considered, strictly speaking, taking everything into account.'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Örnek'], r: [
          ['isim + -ing', 'The sun having set, we lit a fire.'], ['isim + V3', 'The decision made, there was no going back.'],
          ['with + isim + -ing / V3', 'With all the tickets sold, the event was a success.'], ['Weather permitting', 'Weather permitting, the match will go ahead.'],
          ['Given (that)', 'Given the circumstances, you did well.'], ['Judging by / from', 'Judging by his accent, he’s from Scotland.'], ['All things considered', 'All things considered, it was a good year.']
        ] }
      ],
      ex: ['Time permitting, we will also discuss the budget.', 'With unemployment falling, consumer confidence has improved.', 'Considering her age, she is remarkably fit.', 'The meeting over, everyone rushed to the exit.', 'Generally speaking, smaller classes produce better results.', 'Given that the data is incomplete, conclusions must be tentative.'],
      m: [
        ['Weather permits, we will go.', 'Weather permitting, we will go.', 'Kalıp: weather permitting.'],
        ['With rising prices are, people suffer.', 'With prices rising, people are suffering.', 'With + isim + -ing.'],
        ['Giving the situation, we left.', 'Given the situation, we left.', 'Kalıp: given + isim.']
      ],
      qs: [
        ['___, the ceremony will be held in the garden.', ['Weather permits', 'Weather permitting', 'Permitting weather'], 1, 'Kalıplaşmış mutlak yapı.'],
        ['___ interest rates rising, fewer people are buying homes.', ['With', 'By', 'Because'], 0, 'With + isim + -ing.'],
        ['___ that he has no experience, his performance was impressive.', ['Giving', 'Given', 'To give'], 1, 'Given that…'],
        ['___ by the dark clouds, it’s going to rain.', ['Judging', 'Judged', 'To judge'], 0, 'Judging by…'],
        ['All things ___, the trip was a great success. (fiil)', 'considered', 'All things considered.']
      ]
    },
    {
      id: 'c2-characteristic-will-would', t: 'Characteristic behaviour: will / would / keep + -ing', s: 'Alışkanlık, huy ve yakınma bildiren modal kullanımları.',
      u: [
        '“Will + V1” bir kişinin ya da şeyin karakteristik davranışını anlatır: “She’ll sit for hours reading.” Vurgulu “will” (WILL) yakınma bildirir: “He WILL leave the door open!”',
        '“Would + V1” geçmişteki tipik davranışlar için kullanılır (sadece eylemler, durum fiilleri değil): “Every evening, my grandfather would tell us stories.” Vurgulu “would” geçmişteki sinir bozucu davranış ya da “tam da ondan beklenir” anlamı: “He WOULD say that.”',
        '“Be always / forever + -ing” ve “keep (on) + -ing” tekrar eden ve rahatsız eden davranışlar için kullanılır: “You’re always interrupting me!”'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Anlam', 'Örnek'], r: [
          ['will + V1', 'şimdiki huy / eğilim', 'Cats will usually avoid water.'], ['WILL (vurgulu)', 'yakınma', 'She WILL keep calling me late at night.'],
          ['would + V1', 'geçmiş tipik eylem', 'We would spend every summer at the coast.'], ['WOULD (vurgulu)', '“tam da ondan beklenir”', 'You WOULD forget my birthday!'],
          ['be always + -ing', 'sık ve sinir bozucu', 'He’s always losing his keys.'], ['keep (on) + -ing', 'tekrar', 'The printer keeps jamming.']
        ] }
      ],
      ex: ['Boys will be boys.', 'If you leave milk out, it will go sour.', 'When we were kids, we would play in the street until dark.', 'She’s forever complaining about her job.', 'My car keeps breaking down.', 'He would never admit he was wrong.'],
      m: [
        ['When I was young, I would have a dog. (durum)', 'When I was young, I used to have a dog.', 'Would durum fiilleriyle kullanılmaz.'],
        ['He is always lose things.', 'He is always losing things.', 'Always + -ing.'],
        ['It keeps to rain.', 'It keeps raining.', 'Keep + -ing.']
      ],
      qs: [
        ['As children, we ___ go fishing with our father every Sunday.', ['would', 'will', 'are'], 0, 'Geçmiş tipik eylem → would.'],
        ['When I was a child, I ___ live in a small village.', ['would', 'used to', 'will'], 1, 'Durum (live) → used to.'],
        ['My brother is always ___ my clothes without asking!', ['borrow', 'borrowing', 'borrowed'], 1, 'Always + -ing (yakınma).'],
        ['Oil ___ float on water. (doğal eğilim)', ['will', 'would', 'is keeping'], 0, 'Doğal eğilim → will.'],
        ['The baby keeps ___ (wake) up at night.', 'waking', 'Keep + -ing.']
      ]
    },
    {
      id: 'c2-advanced-comparison', t: 'Advanced comparison (the more…the more, no sooner, nothing like, far from)', s: 'Orantılı ve nüanslı karşılaştırma yapıları.',
      u: [
        'Orantı: “The + comparative …, the + comparative …”: “The more you practise, the better you get.” Kısaltılmış: “The sooner, the better.”',
        'Derecelendiriciler: far / much / considerably / significantly / slightly / marginally + comparative; nowhere near / nothing like / not nearly as … as (çok daha az).',
        'İleri kalıplar: “no more … than” (ikisi de değil), “every bit as … as” (tamamen eşit), “twice / three times as … as”, “far from + sıfat” (hiç de değil), “second only to”, “all the more + sıfat (because)”.'
      ],
      tb: [
        { c: 'Kalıplar', h: ['Kalıp', 'Anlam', 'Örnek'], r: [
          ['the more…, the more…', 'orantı', 'The older he gets, the wiser he becomes.'], ['nowhere near / nothing like as … as', 'çok daha az', 'The sequel is nothing like as good as the original.'],
          ['every bit as … as', 'tamamen aynı', 'She is every bit as talented as her sister.'], ['twice as … as', 'kat', 'The new model is twice as fast as the old one.'],
          ['far from + sıfat', 'hiç de … değil', 'The results were far from satisfactory.'], ['all the more + sıfat', 'daha da', 'Her success is all the more impressive given her age.'],
          ['no more … than', 'ikisi de değil', 'He is no more a genius than I am.']
        ] }
      ],
      ex: ['The more I learn, the less I realise I know.', 'Prices are considerably higher than last year.', 'The city is nowhere near as crowded as it used to be.', 'The report is far from complete.', 'Online courses can be every bit as effective as classroom teaching.', 'His victory was all the more remarkable because he had been injured.'],
      m: [
        ['The more you study, more you learn.', 'The more you study, the more you learn.', 'Her iki tarafta “the”.'],
        ['It is very more expensive.', 'It is much / far more expensive.', 'Comparative’i very değil much/far güçlendirir.'],
        ['twice more expensive than', 'twice as expensive as', 'Kat ifadesi: twice as … as.']
      ],
      qs: [
        ['The harder you work, ___ results you’ll get.', ['better', 'the better', 'the best'], 1, 'The + comparative, the + comparative.'],
        ['This hotel is ___ as comfortable as the one we stayed in last year.', ['nothing like', 'nothing as', 'no like'], 0, 'Nothing like as … as.'],
        ['The new system is ___ more efficient than the old one.', ['very', 'far', 'too'], 1, 'Far + comparative.'],
        ['The situation is ___ ideal; there are many problems.', ['far from', 'far away', 'far than'], 0, 'Far from ideal.'],
        ['Her brother is every bit ___ clever as she is. (tek kelime)', 'as', 'Every bit as … as.']
      ]
    },
    {
      id: 'c2-agreement', t: 'Subject–verb agreement & determiners (a number of, none of, either)', s: 'İnce özne-yüklem uyumu durumları.',
      u: [
        '“A number of + çoğul isim” çoğul fiil alır (birçok), “the number of + çoğul isim” tekil fiil alır (sayısı): “A number of students are absent.” / “The number of students is rising.”',
        '“Each / every / either / neither + tekil isim” tekil fiil alır. “None of / neither of / either of + çoğul” resmî dilde tekil, gündelik dilde çoğul fiil alabilir. “Either… or / neither… nor” yapısında fiil yakın olan özneye uyar.',
        'Toplu isimler (government, team, staff, family) İngiliz İngilizcesinde grup üyeleri düşünülürse çoğul fiil alabilir. Uzunluk, para, süre bir bütün olarak tekildir: “Ten years is a long time.” Ara ifadeler (along with, as well as, together with) fiili etkilemez.'
      ],
      tb: [
        { c: 'Kurallar', h: ['Yapı', 'Fiil', 'Örnek'], r: [
          ['a number of + çoğul', 'çoğul', 'A number of issues have been raised.'], ['the number of + çoğul', 'tekil', 'The number of cars has doubled.'],
          ['each / every + tekil', 'tekil', 'Every student has a locker.'], ['neither A nor B', 'B’ye uyar', 'Neither the manager nor the staff were informed.'],
          ['miktar bütünü', 'tekil', 'Five hundred pounds is too much.'], ['as well as / along with', 'ilk özneye uyar', 'The teacher, as well as the students, was surprised.'],
          ['the + sıfat (grup)', 'çoğul', 'The elderly need more support.'], ['data / criteria / phenomena', 'akademik: çoğul', 'The data were collected in 2020.']
        ] }
      ],
      ex: ['The majority of respondents agree with the proposal.', 'Each of the candidates has five minutes to speak.', 'Neither of the options seems ideal.', 'Mathematics is my favourite subject.', 'The police are investigating the incident.', 'Twenty kilometres is too far to walk.'],
      m: [
        ['The number of tourists have increased.', 'The number of tourists has increased.', 'The number of → tekil.'],
        ['Every students has a book.', 'Every student has a book.', 'Every + tekil isim.'],
        ['The manager, along with his assistants, were late.', 'The manager, along with his assistants, was late.', 'Ara ifade fiili etkilemez.']
      ],
      qs: [
        ['The number of people living alone ___ risen sharply.', ['have', 'has', 'are'], 1, 'The number of → tekil.'],
        ['A number of complaints ___ been received.', ['has', 'have', 'is'], 1, 'A number of → çoğul.'],
        ['Neither the teacher nor the students ___ aware of the change.', ['was', 'were', 'is'], 1, 'Yakın özne (students) → were.'],
        ['Ten years ___ a long time to wait.', ['is', 'are', 'were'], 0, 'Süre bütün olarak tekil.'],
        ['Each of the rooms ___ (have) a private bathroom.', 'has', 'Each of → tekil.']
      ]
    },
    {
      id: 'c2-get-passive-need-doing', t: 'Get-passive, need + -ing & passive alternatives', s: 'Edilgen yapının gündelik ve ileri alternatifleri.',
      u: [
        '“Get + V3” gündelik dilde edilgen yerine kullanılır ve genellikle beklenmedik ya da olumsuz bir olayı, değişimi vurgular: “He got fired.”, “My bag got stolen.”',
        '“Need / want / require + -ing” edilgen anlam taşır: “The car needs washing.” = “The car needs to be washed.”',
        'Diğer edilgen alternatifler: “be + to-infinitive” (resmî talimat: “Applications are to be submitted by Friday.”), “-able / -ible” sıfatları (“The problem is solvable.”), “be subject to”, “undergo” (“The building is undergoing renovation.”).'
      ],
      tb: [
        { c: 'Yapılar', h: ['Yapı', 'Edilgen karşılığı', 'Örnek'], r: [
          ['get + V3', 'be + V3 (gündelik, olay)', 'Our flight got cancelled.'], ['need + -ing', 'need to be + V3', 'The windows need cleaning.'],
          ['be to be + V3', 'must be + V3 (resmî)', 'The form is to be signed by both parties.'], ['undergo + isim', 'be + V3 (süreç)', 'The patient underwent surgery.'],
          ['-able sıfat', 'can be + V3', 'The data is easily accessible.'], ['be subject to', 'be affected by', 'Prices are subject to change.']
        ] }
      ],
      ex: ['She got promoted after only a year.', 'The grass needs cutting.', 'Two people got injured in the accident.', 'All visitors are to be accompanied by a member of staff.', 'The museum is currently undergoing restoration.', 'This material is recyclable.'],
      m: [
        ['The car needs to wash.', 'The car needs washing. / The car needs to be washed.', 'Edilgen anlam: need + -ing.'],
        ['He got fire last week.', 'He got fired last week.', 'Get + V3.'],
        ['The report is to submit by Monday.', 'The report is to be submitted by Monday.', 'Be to be + V3.']
      ],
      qs: [
        ['My phone ___ stolen on the train yesterday.', ['got', 'had', 'did'], 0, 'Get-passive.'],
        ['These shirts need ___.', ['ironing', 'to iron', 'ironed'], 0, 'Need + -ing (edilgen anlam).'],
        ['All essays ___ submitted online by Friday.', ['are to be', 'are to', 'to be'], 0, 'Resmî talimat: are to be + V3.'],
        ['The bridge is currently ___ major repairs.', ['undergoing', 'getting', 'subjecting'], 0, 'Undergo + isim.'],
        ['The roof needs ___ (repair) before winter. (ing)', 'repairing', 'Need + -ing.']
      ]
    },
    {
      id: 'c2-discourse-markers', t: 'Discourse markers & cohesion (that said, by the same token, notwithstanding)', s: 'Metin akışını yöneten ileri bağlayıcılar.',
      u: [
        'Söylem belirleyicileri fikirler arasındaki mantıksal ilişkiyi işaret eder ve Writing’de Coherence & Cohesion puanının temelidir. C2 seviyesinde amaç, mekanik değil, ilişkiyi tam karşılayan bağlayıcıyı seçmektir.',
        'Ödünleme/karşıtlık: that said, having said that, even so, notwithstanding (+ isim), be that as it may. Ekleme/paralellik: by the same token, likewise, what is more, not to mention.',
        'Sonuç/çıkarım: hence, thus, consequently, it follows that. Açıklama: in other words, that is to say, namely. Konu değişimi: turning to, with regard to. Özetleme: on balance, all in all, in the final analysis.'
      ],
      tb: [
        { c: 'İşlevlerine göre', h: ['İşlev', 'Belirleyiciler', 'Örnek'], r: [
          ['Ödünleme', 'that said, even so, notwithstanding', 'The plan is costly. That said, its benefits are clear.'], ['Paralellik', 'by the same token, likewise, similarly', 'Cities must reduce traffic; by the same token, they must improve public transport.'],
          ['Sonuç', 'hence, thus, consequently', 'Demand fell; hence, prices dropped.'], ['Açıklama', 'namely, that is to say, in other words', 'Two factors, namely cost and time, were decisive.'],
          ['Vurgu', 'indeed, in fact, above all', 'The change was welcome. Indeed, it was overdue.'], ['Özet', 'on balance, all in all', 'On balance, the advantages outweigh the drawbacks.']
        ] }
      ],
      ex: ['Notwithstanding the difficulties, the project was completed on time.', 'Technology isolates some people. Having said that, it connects millions of others.', 'The population is ageing; hence, healthcare costs are rising.', 'He is talented; what is more, he works extremely hard.', 'Three cities, namely Izmir, Bursa and Antalya, were selected.', 'On balance, I believe the policy is justified.'],
      m: [
        ['Hence the prices rose, people complained.', 'Prices rose; hence, people complained.', 'Hence bir sonucu bağlar, yan cümle bağlacı değildir.'],
        ['Notwithstanding it was raining, we went.', 'Notwithstanding the rain, we went.', 'Notwithstanding + isim öbeği.'],
        ['That said that, I agree.', 'That said, I agree.', 'Kalıp: That said, …']
      ],
      qs: [
        ['The city is expensive. ___, it offers excellent opportunities.', ['Hence', 'That said', 'Namely'], 1, 'Ödünleme → That said.'],
        ['Fuel prices rose sharply; ___, airline tickets became more expensive.', ['consequently', 'notwithstanding', 'likewise'], 0, 'Sonuç → consequently.'],
        ['Two problems, ___ funding and staffing, remain unresolved.', ['namely', 'hence', 'indeed'], 0, 'Açıklama → namely.'],
        ['___ the economic crisis, the company increased its profits.', ['Notwithstanding', 'Even so', 'Hence'], 0, 'Notwithstanding + isim.'],
        ['On ___, the benefits of the scheme outweigh its costs. (tek kelime)', 'balance', 'On balance.']
      ]
    }
  ]
};
