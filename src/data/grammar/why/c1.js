/* C1 — soru açıklamaları ("neden"): doğru cevap neden doğru, yanlış şıklar neden yanlış. */
export const WHY_C1 = {
  'c1-inversion-negative#0': 'Cümle olumsuz anlamlı bir zarfla (Never) başlarsa soru sırasına benzeyen devrik yapı gelir: yardımcı fiil + özne → Never have I seen. “I have seen” ve “I saw” normal sırada kalmış; Never başa gelince bu sıra kullanılmaz.',
  'c1-inversion-negative#1': '“Hardly … when” kalıbında Hardly başa gelince devrik past perfect kullanılır: Hardly had we left when… “we had left” devrik değil; “did we leave” ise kalıbın zamanına (önce olan eylem → past perfect) uymaz.',
  'c1-inversion-negative#2': '“Not only” cümle başına gelince devrik yapı gerekir; past simple’da “did + özne + yalın fiil”: Not only did she arrive late… “she arrived” normal sıra; “arrived she” ise yardımcı fiilsiz yanlış bir devrikliktir.',
  'c1-inversion-negative#3': '“Only after + zaman” başa gelince devrik yapı ANA cümlede kurulur: Only after the meeting did I learn the truth. “I learned” normal sıra; “had learned I” yardımcı fiil ile özneyi ters sıralamış.',
  'c1-inversion-negative#4': '“No sooner … than” sabit bir kalıptır (… yapar yapmaz): No sooner had he finished than… “when” bu kalıpta değil, “Hardly/Scarcely … when” kalıbında kullanılır.',

  'c1-cleft#0': 'Bir öğeyi (my sister) vurgulamak için “It + be + vurgulanan öğe + who/that” kalıbı kullanılır: It was my sister who found… “That” ve “What” bu kalıbı başlatmaz.',
  'c1-cleft#1': '“What” ile başlayan vurgulu cümle: What I really want is… (Asıl istediğim şey …dir). “That” ve “It” bu yapıda özne cümleciğini başlatmaz.',
  'c1-cleft#2': 'Zaman vurgulanırken bile It-cleft kalıbı “that” ile tamamlanır: It was in 2015 that they got married. “which” ve “when that” bu kalıpta kullanılmaz.',
  'c1-cleft#3': '“What he did” bir eylemi vurgular ve be fiiliyle devam eder: What he did was (to) resign. “did” ve “had” be fiilinin yerine geçmez.',
  'c1-cleft#4': '“All I want is…” = Tek istediğim … (sadece). “All” burada “the only thing” anlamında vurgulu bir özne olur.',

  'c1-reporting-passive#0': 'Ülkeden ayrılma, inanılma anından (şimdi) önce olmuş (last night): geçmiş eylem “to have + V3” ile verilir: is believed to have left. “to leave” aynı zaman ya da gelecek olurdu; “leaving” ise bu kalıpta kullanılmaz.',
  'c1-reporting-passive#1': 'Bu kalıbın öznesi boş “It” olur: It is said that… (Söylendiğine göre). “There” ve “This” bu yapıda kullanılmaz.',
  'c1-reporting-passive#2': 'Eylem şu anda sürüyor (at the moment): to be + -ing → is reported to be hiring. “to hire” genel bir durum, “to have hired” ise tamamlanmış bir eylem olurdu.',
  'c1-reporting-passive#3': 'Kalıntıların yaşı, düşünülme anıyla aynı zamana ait bir durumdur: to be → are thought to be. “being” bu kalıpta kullanılmaz; “that are” ise “are thought” ile birleşmez (It is thought that they are…).',
  'c1-reporting-passive#4': '“It + be + expected/said/believed + that + cümle” kalıbı: It is expected that the results will be announced…',

  'c1-subjunctive#0': '“insist, demand, suggest, recommend” gibi fiillerden sonraki “that” cümlesinde, özne ne olursa olsun fiil yalın kalır (subjunctive): that every employee attend. “attends” üçüncü şahıs -s almış; “attended” ise geçmiş zamandır.',
  'c1-subjunctive#1': '“It is essential/important/vital that…” yapısından sonra yalın fiil gelir; be fiilinde bu “be” olur: that the documents be signed. “are” ve “were” çekimli biçimlerdir.',
  'c1-subjunctive#2': '“recommend that” sonrası subjunctive: yalın be → that the project be postponed. “is” ve “will be” resmî İngilizcede bu yapıda kullanılmaz (İngiliz İngilizcesinde “should be” de olur).',
  'c1-subjunctive#3': 'Subjunctive’in olumsuzu yardımcı fiilsiz yapılır: not + yalın fiil → that he not be late. “doesn’t” ve “won’t” subjunctive yapısında kullanılmaz.',
  'c1-subjunctive#4': '“require that” sonrası subjunctive: her yolcu için bile yalın fiil → that each passenger wear (ya da İngiliz kullanımıyla should wear).',

  'c1-advanced-conditionals#0': 'Resmî dilde “If you should require…” yerine “if” atılıp “Should” başa getirilir: Should you require further assistance… “If you require” da doğru olurdu ama boşluktan sonra “you require” var, “If” ile “Should” yapısı karışmaz; “Were you require” ise yanlıştır.',
  'c1-advanced-conditionals#1': 'Third conditional’da “If I had known” yerine “if” atılıp “Had” başa getirilir: Had I known… “Have” ve “Should” bu devrik yapıyı geçmiş koşul için kurmaz.',
  'c1-advanced-conditionals#2': '“But for + isim” = …olmasaydı: But for your support, the project would have failed. “Unless” ve “Provided” bir cümle (özne + fiil) ister, tek başına isimle gelmez.',
  'c1-advanced-conditionals#3': '“Odayı düzenli tutman şartıyla” anlamı gerekiyor: provided (that) + cümle. “unless” ters anlam verir (düzenli tutmazsan kalabilirsin); “otherwise” ise “aksi hâlde” demektir.',
  'c1-advanced-conditionals#4': '“If it had not been for…” (…olmasaydı) devrik yapıda “Had it not been for…” olur.',

  'c1-modal-nuances#0': 'Taksiye bindik ama gerek yoktu (otel hemen köşedeydi): yapılmış ama gereksiz eylem “needn’t have + V3”. “didn’t need to” çoğunlukla eylemin yapılmadığını ima eder; “mustn’t have” ise anlamsızdır.',
  'c1-modal-nuances#1': 'Dükkân kapalı, daha iyi bir seçenek yok: “might as well + yalın fiil” (o zaman eve gidelim bari). “are bound to” kesinlik, “needn’t have” ise geçmişteki gereksiz eylem bildirir.',
  'c1-modal-nuances#2': '“be bound to” = kesin olarak yapacak, mutlaka: she’s bound to call you back. “supposed to” beklenti/zorunluluk bildirir ve “Don’t worry” teselliyle zayıf kalır; “rather” bu kalıbı kurmaz.',
  'c1-modal-nuances#3': '“would rather + başka bir özne” ile şimdiki/gelecek bir tercih anlatılırken past simple kullanılır: I’d rather you didn’t leave… “don’t leave” ve “not leave” bu yapıda kullanılmaz.',
  'c1-modal-nuances#4': 'Geçmişte yapılabilecekken yapılmayan şey için eleştiri: could have + V3 → You could have told me earlier!',

  'c1-emphasis#0': 'Olumlu present simple bir cümleyi vurgulamak (itiraz etmek) için fiilden önce vurgulu “do” kullanılır: I do listen to you! “am” -ing ister; “did to” ise yanlış bir yapıdır.',
  'c1-emphasis#1': 'Geçmişte vurgu: did + yalın fiil → He did apologise (gerçekten özür diledi). “was” ve “had” yalın “apologise” ile kullanılmaz.',
  'c1-emphasis#2': 'En üstünlük sıfatını güçlendirmek için “by far” kullanılır: by far the most difficult. “very” ve “so” en üstünlük yapısını güçlendirmez.',
  'c1-emphasis#3': '“the very + isim” = tam da o, ta kendisi: the very ring she had lost. “by far” en üstünlükle, “such” ise “a/an + sıfat + isim” ile kullanılır.',
  'c1-emphasis#4': 'Dönüşlü zamir, öğenin “bizzat kendisi” olduğunu vurgulamak için kullanılabilir: The CEO himself answered (CEO’nun bizzat kendisi).',

  'c1-future-in-past#0': 'Geçmişte bir planım vardı ama gerçekleşmedi (dükkân kapalıydı): was/were going to → I was going to buy you a present. “will” ve “am going to” hikâyenin geçmiş zamanına uymaz.',
  'c1-future-in-past#1': 'Geçmişte “tam … üzereydi”: was about to + yalın fiil. “going” ve “bound” bu yapıda “to” sonrası hemen olma anlamını vermez; “was going to leave” olsaydı “going to” birlikte yazılırdı.',
  'c1-future-in-past#2': 'Geçmişten bakarak sonra olacak bir şeyi (kaderi) anlatmak için “was to + yalın fiil” kullanılır: where he was to meet his future wife. “will” ve “is to” anlatının geçmiş zamanına uymaz.',
  'c1-future-in-past#3': 'Geçmişte yapılan bir tahmin (I knew): will → would olur: I knew you would like this film. “will” ve “are going” geçmiş bakış açısına uymaz.',
  'c1-future-in-past#4': 'Planlanmış ama gerçekleşmemiş bir olay “was to have + V3” ile anlatılır: The minister was to have given a speech.',

  'c1-nominalisation#0': 'Boşluk “a significant ___” arasında; tanımlık + sıfattan sonra isim gelir: a significant increase. “increasing” ve “increased” bu konumda isim gibi kullanılmaz.',
  'c1-nominalisation#1': '“influence” ismi “on” edatıyla kullanılır: have an influence on someone. “to” ve “for” bu isimle doğal değildir.',
  'c1-nominalisation#2': '“The rapid ___ of the city” bir isim ister; “grow” fiilinin isim hâli “growth”tur. “grow” fiildir; “growing” ise bu yapıda “growth” kadar doğal ve akademik değildir.',
  'c1-nominalisation#3': '“demand” ismi “for” ile kullanılır: a growing demand for online courses. “of” ve “in” bu anlamı vermez.',
  'c1-nominalisation#4': 'Fiili isme dönüştürüyoruz: fail → failure. “Their failure to respond…” (Cevap vermemeleri).',

  'c1-ellipsis-substitution#0': 'Önceki cümleyi tekrar etmemek için “so” kullanılır: I don’t think so (öyle düşünmüyorum). “it” bu kalıpta kullanılmaz; “I don’t think not” ise çift olumsuzluktur.',
  'c1-ellipsis-substitution#1': 'Yağmamasını umuyorum: olumsuz cümlenin yerine “not” geçer: I hope not. “I hope no” ve “I hope don’t” yanlıştır.',
  'c1-ellipsis-substitution#2': 'Tekil sayılabilir bir ismin (phone) tekrarından kaçınmak için “one” kullanılır: a new one. “it” aynı telefonu gösterirdi; “ones” ise çoğul isimler içindir.',
  'c1-ellipsis-substitution#3': '“Neither + yardımcı fiil + özne” kalıbında, önceki cümlenin yardımcı fiili tekrarlanır. Cümle present perfect (I’ve never been), bu yüzden: Neither have I. “do” ve “am” zamanı tutmaz.',
  'c1-ellipsis-substitution#4': 'Fiili tekrar etmemek için yalnızca “to” bırakılır: I wasn’t able to (go).',

  'c1-hedging#0': 'Temkinli ifade: seem + to be → The new drug seems to be effective. “is seem” iki çekimli fiil; “seeming” ise çekimli fiil olmadan cümleyi eksik bırakır.',
  'c1-hedging#1': 'Akademik dilde kanıt bir şeyi “kesin kanıtlamaz”, ancak “işaret eder”: suggests. “proves definitely” fazla kesin ve doğal olmayan bir sıralama; “is suggest” ise yanlış bir yapıdır.',
  'c1-hedging#2': 'Hedefleri kaçırmak geçen yıl olmuş, görünme ise şimdi: önceki zaman “to have + V3” ile: appears to have missed. “to miss” aynı zaman ya da genel durum olurdu; “missing” bu yapıda kullanılmaz.',
  'c1-hedging#3': 'Genel eğilim “tend to + yalın fiil” ile söylenir: Teenagers tend to spend… “are tend” iki çekimli fiil; “tending” ise çekimli fiilsiz kalır.',
  'c1-hedging#4': 'Akademik yazıda bir fikri temkinli sunmak için kalıp: It could be argued that… (…ileri sürülebilir).',

  'c1-advanced-relatives#0': 'Resmî İngilizcede edat ilgi zamirinden önce gelebilir ve o zaman kişi için “whom” kullanılır: to whom I addressed the letter. Edattan sonra “who” kullanılmaz; “whom to” ise yanlış sıralamadır.',
  'c1-advanced-relatives#1': '“whereby” = by which (…yoluyla, …sayesinde): a process whereby waste is turned into energy. “whereas” zıtlık bağlacı, “wherever” ise “her nerede” anlamındadır.',
  'c1-advanced-relatives#2': '“Kim önce gelirse” (herhangi biri): Whoever arrives first… “Whatever” şeyler için kullanılır; “Who” ise bu anlamda tek başına özne cümleciği başlatmaz.',
  'c1-advanced-relatives#3': '“the extent to which” sabit bir akademik kalıptır (…ne ölçüde). Edattan (to) sonra “that” ve “what” ilgi zamiri olarak kullanılmaz.',
  'c1-advanced-relatives#4': '“ne istersen, hangisini istersen” anlamında “whatever” kullanılır: You can order whatever you like.'
};
