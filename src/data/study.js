/* study.js — IELTS Hazırlık Masası */


/* =========================================================
   KONU ANLATIMI VERİSİ (Study Hub)
   Blok tipleri: p (paragraf), ul/ol (liste), table (tablo),
   ex (örnek İngilizce cümleler), tip (ipucu), warn (tuzak/uyarı), model (model metin)
   ========================================================= */
export const SECTIONS = [
  { id: 'writing', name: 'Writing', icon: 'PenLine' },
  { id: 'reading', name: 'Reading', icon: 'BookOpen' },
  { id: 'grammar', name: 'Grammar', icon: 'Layers' }
];

export const STUDY_TOPICS = [
  /* ---------------- WRITING TASK 1 ---------------- */
  {
    id: 'w1-structure', section: 'writing', group: 'Writing Task 1', title: 'Task 1: Süre, puanlama ve 4 paragraf yapısı',
    summary: 'Academic Task 1 için 20 dakikalık plan, puanlama kriterleri ve her grafikte işe yarayan paragraf iskeleti.',
    blocks: [
      { t: 'p', x: 'Academic Writing Task 1’de bir görseli (çizgi grafik, sütun grafik, pasta grafik, tablo, süreç diyagramı, harita) en az 150 kelimeyle, kişisel yorum katmadan raporlarsın. Task 1, toplam Writing puanının yaklaşık üçte birini oluşturur; Task 2 iki kat ağırlıklıdır. Bu yüzden Task 1’e 20 dakikadan fazla zaman ayırma.' },
      { t: 'table', head: ['Kriter', 'Ne ölçülür?', 'Band 7+ için'], rows: [
        ['Task Achievement', 'Görevin ne kadar eksiksiz karşılandığı', 'Net bir overview, ana özellikler seçilip uygun verilerle desteklenmiş'],
        ['Coherence & Cohesion', 'Organizasyon ve bağlaçlar', 'Mantıklı gruplama, mekanik olmayan bağlaçlar, net paragraf bölümleri'],
        ['Lexical Resource', 'Kelime çeşitliliği ve doğruluğu', 'Trend/oran kelimelerinde çeşitlilik, az sayıda hata'],
        ['Grammatical Range & Accuracy', 'Yapı çeşitliliği ve doğruluk', 'Karmaşık cümleler sık, hatasız cümleler çoğunlukta']
      ] },
      { t: 'ol', items: [
        '0–3. dk: Görseli incele. Başlık, eksenler, birimler (%, milyon, ton), zaman aralığı ve kategori sayısını not et.',
        '3–5. dk: En büyük/en küçük değerleri, genel yönü (artış/azalış), dikkat çeken kesişmeleri ve istisnaları belirle. Verileri 2 mantıklı gruba ayır.',
        '5–17. dk: Yaz: Introduction (1 cümle) → Overview (2 cümle) → Body 1 → Body 2.',
        '17–20. dk: Kontrol et: zaman kipleri (geçmiş/gelecek tahmin), tekil-çoğul, birimler, yazım.'
      ] },
      { t: 'p', x: 'Paragraf iskeleti:' },
      { t: 'ul', items: [
        'Introduction: Soru cümlesini eşanlamlılarla yeniden yaz (paraphrase). “The graph shows” yerine “The line graph illustrates / compares / gives information about”.',
        'Overview: En önemli 2 genel eğilimi veri vermeden yaz. Band 7 ve üstü için zorunludur; overview yoksa Task Achievement genellikle 5’i geçmez.',
        'Body 1: İlk veri grubu (ör. artan kategoriler) + somut sayılar + karşılaştırma.',
        'Body 2: İkinci veri grubu (ör. azalan/sabit kalanlar) + sayılar + karşılaştırma.'
      ] },
      { t: 'tip', x: 'Overview cümlesine “Overall,” ile başla ve rakam koyma. Sonuç (conclusion) paragrafı yazma; Task 1’de kişisel görüş beklenmez.' },
      { t: 'model', title: 'Model cevap (Line graph – üç ülkede internet kullanımı 2000–2020)', x: 'The line graph compares the proportion of the population using the internet in three countries, namely Canada, Mexico and India, between 2000 and 2020.\n\nOverall, internet use rose considerably in all three nations over the period. Canada had the highest rate throughout, while India, despite starting from a very low base, experienced the most dramatic growth in the final decade.\n\nIn 2000, just over half of Canadians (52%) were online, compared with 5% of Mexicans and a negligible 1% of Indians. The Canadian figure climbed steadily, reaching 80% by 2010 and peaking at 93% in 2020. Mexico followed a similar but lower trajectory, with its rate increasing roughly fivefold to 26% in 2010.\n\nThe subsequent decade saw a sharp acceleration in Mexico and India. Mexican usage more than doubled to 72%, whereas the share of Indians online, which had stood at only 8% in 2010, surged to 43% by the end of the period, narrowing the gap with the other two countries considerably.' },
      { t: 'warn', x: 'Her sayıyı tek tek sıralamak (data dumping) Task Achievement puanını düşürür. Seç, grupla, karşılaştır.' }
    ]
  },
  {
    id: 'w1-charts', section: 'writing', group: 'Writing Task 1', title: 'Task 1: Grafik türlerine göre yaklaşım',
    summary: 'Line, bar, pie, table, process ve map için neye odaklanacağın ve hangi zaman kipini seçeceğin.',
    blocks: [
      { t: 'table', head: ['Tür', 'Odak noktası', 'Gruplama önerisi', 'Tipik dil'], rows: [
        ['Line graph', 'Zaman içindeki değişim, zirve/dip, kesişme', 'Artanlar / azalanlar veya dönem 1 / dönem 2', 'rose steadily, peaked at, overtook, levelled off'],
        ['Bar chart', 'Kategoriler arası karşılaştırma (zaman varsa trend de)', 'En yüksek grup / en düşük grup veya yıllara göre', 'the highest figure, twice as many, by contrast'],
        ['Pie chart', 'Oranlar ve paylar; iki pasta varsa değişim', 'Büyük paylar / küçük paylar', 'accounted for, made up, the lion’s share, a quarter'],
        ['Table', 'Çok sayıda veri; en dikkat çekeni seç', 'Satır veya sütun mantığına göre 2 grup', 'stood at, was the lowest, ranked second'],
        ['Process diagram', 'Aşamaların sırası, başlangıç ve son', 'Aşama 1–4 / aşama 5–8', 'Passive: is collected, is then heated; first, subsequently, finally'],
        ['Map', 'Zaman içinde değişen yapılar', 'Kuzey/güney veya eklenenler/kaldırılanlar', 'was demolished, was replaced by, was converted into, to the north of'],
        ['Mixed (ör. tablo + grafik)', 'İki görselin ana bulgusu ve bağlantısı', 'Her görsel için bir body paragrafı', 'Overview’da iki görseli birlikte özetle']
      ] },
      { t: 'p', x: 'Zaman kipi kuralı: Geçmiş yıllar → past simple. Hiç tarih yoksa → present simple. Gelecek tahmini (projection) → “is expected/predicted/projected to + V1” veya “will have reached”.' },
      { t: 'ex', items: [
        'Process: Once the clay has been extracted, it is passed through a metal grid to remove large stones.',
        'Map: The area to the east of the river, which was previously farmland, was redeveloped into a housing estate.',
        'Pie: Rent accounted for the largest share of expenditure, at just under a third (31%).',
        'Projection: The number of electric vehicles is projected to triple by 2030.'
      ] },
      { t: 'tip', x: 'Process diagram overview’u: “Overall, there are X main stages in the process, beginning with … and ending with …” Map overview’u: “Overall, the town became more urbanised, with the most significant changes being …”' },
      { t: 'warn', x: 'Pie chart’ta “increase/decrease” kullanmak için iki farklı zaman olmalıdır. Tek pastada sadece payları karşılaştır.' }
    ]
  },
  {
    id: 'w1-language', section: 'writing', group: 'Writing Task 1', title: 'Task 1: Trend, oran ve karşılaştırma ifadeleri',
    summary: 'Fiil/isim kalıpları, hız ve miktar zarfları, yaklaşık değerler ve oran dili.',
    blocks: [
      { t: 'table', head: ['Yön', 'Fiil', 'İsim', 'Derece (zarf / sıfat)'], rows: [
        ['Artış', 'rise, increase, grow, climb, surge, soar, rocket', 'a rise, an increase, growth, a surge', 'dramatically / dramatic, sharply / sharp, significantly'],
        ['Azalış', 'fall, decrease, decline, drop, dip, plunge, plummet', 'a fall, a decrease, a decline, a drop', 'considerably, moderately, slightly / slight'],
        ['Sabitlik', 'remain stable/steady, level off, plateau, stabilise', 'a plateau, stability', 'relatively, broadly'],
        ['Dalgalanma', 'fluctuate, vary, oscillate', 'a fluctuation, volatility', 'wildly, marginally'],
        ['Zirve/dip', 'peak at, reach a peak of, hit a low of, bottom out', 'a peak, a low point', '—']
      ] },
      { t: 'p', x: 'İki temel kalıp:' },
      { t: 'ex', items: [
        'Subject + verb + adverb: Sales of tablets rose sharply from 2 to 9 million between 2012 and 2016.',
        'There + be + adjective + noun: There was a sharp rise in tablet sales, from 2 to 9 million, between 2012 and 2016.',
        'Noun subject: The period from 2012 to 2016 saw / witnessed a sharp rise in tablet sales.'
      ] },
      { t: 'table', head: ['Edat', 'Anlamı', 'Örnek'], rows: [
        ['to', 'Varılan değer', 'rose to 40%'],
        ['by', 'Değişim miktarı', 'rose by 10 percentage points'],
        ['from … to …', 'Başlangıç → bitiş', 'from 30% to 40%'],
        ['at / of', 'Seviye belirtme', 'peaked at 90 / a peak of 90'],
        ['with', 'Ekleme', 'with 40% of the total']
      ] },
      { t: 'p', x: 'Oran ve yaklaşık değerler:' },
      { t: 'ul', items: [
        '%25 → a quarter; %33 → a third; %50 → half; %66 → two-thirds; %75 → three-quarters; %10 → one in ten',
        '%49 → just under half / nearly half; %52 → just over half / slightly more than half',
        'approximately, roughly, around, about, in the region of, almost, well over, well below',
        'percentage vs percentage points: 20%’den 30%’a çıkış = 10 percentage points artış (ya da %50 artış).',
        'the majority of, a minority of, a significant proportion of, a negligible number of'
      ] },
      { t: 'p', x: 'Karşılaştırma:' },
      { t: 'ex', items: [
        'The figure for Japan was twice as high as that for Korea.',
        'France recorded the highest proportion, followed by Spain (24%) and Italy (19%).',
        'Spending on food was considerably higher than spending on clothing, at 40% and 12% respectively.',
        'Whereas car use halved, the number of cyclists almost tripled.',
        'Germany’s figure was three times that of Poland.'
      ] },
      { t: 'warn', x: '“The number of” sayılabilir isimlerle (people, cars), “the amount of” sayılamayanlarla (water, money), “the proportion/percentage of” oranlarla kullanılır.' }
    ]
  },
  /* ---------------- WRITING TASK 2 ---------------- */
  {
    id: 'w2-types', section: 'writing', group: 'Writing Task 2', title: 'Task 2: Makale tipleri ve her birinin planı',
    summary: 'Opinion, Discussion, Advantages–Disadvantages, Problem–Solution ve Two-part soruları tanıma ve planlama.',
    blocks: [
      { t: 'p', x: 'Task 2’de 40 dakikada en az 250 kelimelik bir deneme yazarsın. Soru tipini yanlış okumak en sık “Task Response” hatasıdır. Önce soru cümlesindeki talimatın altını çiz.' },
      { t: 'table', head: ['Tip', 'Soru sinyali', 'Plan (4–5 paragraf)'], rows: [
        ['Opinion (Agree/Disagree)', 'To what extent do you agree or disagree?', 'Giriş + net görüş → Neden 1 → Neden 2 → (isteğe bağlı karşı görüş + çürütme) → Sonuç'],
        ['Discussion + Opinion', 'Discuss both views and give your own opinion.', 'Giriş + görüşün → Görüş A → Görüş B (genelde senin desteklediğin) → Sonuç'],
        ['Advantages / Disadvantages', 'Do the advantages outweigh the disadvantages?', 'Giriş + hangisi ağır basıyor → Daha zayıf taraf → Daha güçlü taraf → Sonuç'],
        ['Problem / Solution (Causes / Effects)', 'What are the causes of this problem and what measures could be taken?', 'Giriş → Nedenler (2) → Çözümler (2, nedenlerle eşleşsin) → Sonuç'],
        ['Two-part (Direct question)', 'Why is this happening? Is this a positive or negative development?', 'Giriş (iki soruya kısa cevap) → Soru 1 → Soru 2 → Sonuç']
      ] },
      { t: 'tip', x: '“To what extent” sorusunda kısmen katılmak (partly agree) mümkündür, fakat görüşünün sınırlarını girişte açıkça belirtmelisin: “While I accept that …, I believe that … to a greater extent.”' },
      { t: 'p', x: 'Giriş paragrafı formülü (2–3 cümle): Konu paraphrase + (gerekirse iki görüşün özeti) + thesis (senin net pozisyonun ve yazının yönü).' },
      { t: 'model', title: 'Örnek giriş – Opinion', x: 'Question: Some people believe that university education should be free for all students. To what extent do you agree or disagree?\n\nIn many countries, the question of whether higher education should be funded entirely by the state remains contentious. Although a tuition-free system would place a considerable burden on public finances, I firmly believe that its long-term social and economic benefits justify the cost.' },
      { t: 'model', title: 'Örnek sonuç', x: 'In conclusion, despite the substantial initial expense, free university education is, in my view, a sound investment, since it widens access to opportunity and ultimately strengthens the national economy. Governments should therefore treat higher education as a public good rather than a private commodity.' },
      { t: 'warn', x: 'Sonuç paragrafında yeni bir argüman açma. Girişteki görüşle çelişme. “Discuss both views” sorusunda kendi görüşünü vermeyi unutmak band 5 sınırına çeker.' }
    ]
  },
  {
    id: 'w2-paragraph', section: 'writing', group: 'Writing Task 2', title: 'Task 2: Body paragrafı (PEEL) ve tutarlılık',
    summary: 'Point–Explain–Example–Link modeli, tek fikir kuralı ve doğal bağlaç kullanımı.',
    blocks: [
      { t: 'ol', items: [
        'Point (Topic sentence): Paragrafın tek ana fikri. Thesis’e doğrudan bağlanmalı.',
        'Explain: Neden doğru? Sonucu ne? 2–3 cümle, mantık zinciri kur.',
        'Example: Gerçekçi, genel bir örnek (ülke politikası, yaygın durum). Uydurma istatistik vermekten kaçın.',
        'Link: Paragrafı soruya veya görüşüne geri bağlayan kısa bir cümle.'
      ] },
      { t: 'model', title: 'PEEL örneği', x: 'The most compelling argument for free tuition is that it broadens access to education for talented students from low-income families. When fees are high, many capable young people are deterred from applying, not because they lack ability but because they fear accumulating debt. Consequently, a society loses potential doctors, engineers and teachers simply because of their economic background. In Germany, for instance, where public universities charge no tuition, participation among students from working-class households has risen markedly. Abolishing fees would therefore ensure that university places are allocated on merit rather than wealth.' },
      { t: 'table', head: ['İşlev', 'Doğal bağlaçlar'], rows: [
        ['Ekleme', 'Moreover, Furthermore, In addition, Not only … but also, Equally,'],
        ['Karşıtlık', 'However, Nevertheless, On the other hand, Whereas, Although, Despite + noun'],
        ['Neden', 'because, since, as, owing to, due to the fact that'],
        ['Sonuç', 'Consequently, As a result, Therefore, This means that, which leads to'],
        ['Örnek', 'For instance, For example, A case in point is, such as'],
        ['Sonuç paragrafı', 'In conclusion, To conclude, Overall']
      ] },
      { t: 'tip', x: 'Her cümleye bağlaçla başlamak “mechanical cohesion” sayılır. Referans kelimeleri de kullan: this trend, such policies, these individuals, the former / the latter.' },
      { t: 'warn', x: 'Bir paragrafta iki ayrı ana fikir işleme. Her body paragrafı 90–120 kelime civarında ve tek mesajlı olmalı.' }
    ]
  },
  {
    id: 'w2-band8', section: 'writing', group: 'Writing Task 2', title: 'Task 2: Band 8+ kalıplar ve kelime öbekleri',
    summary: 'Hedging, concession, sebep-sonuç, vurgu yapıları ve akademik collocation listesi.',
    blocks: [
      { t: 'p', x: 'Band 8 için “less common lexical items” ve “a wide range of structures” beklenir; ancak doğal ve hatasız kullanılmalıdır. Ezber kalıp yığını (memorised language) puan kaybettirir. Aşağıdaki kalıpları kendi fikrine uyarla.' },
      { t: 'p', x: 'Görüş bildirme ve temkinli dil (hedging):' },
      { t: 'ex', items: [
        'It could be argued that stricter regulation would stifle innovation.',
        'There is a strong case for investing in public transport rather than expanding road networks.',
        'This is not to say that technology has no drawbacks; rather, its benefits clearly outweigh them.',
        'To a large extent, the success of such schemes depends on public cooperation.',
        'It is widely acknowledged that early childhood experiences shape later attitudes.'
      ] },
      { t: 'p', x: 'Karşı görüşü kabul edip çürütme (concession):' },
      { t: 'ex', items: [
        'Admittedly, remote work can lead to social isolation. However, this problem can be mitigated through regular in-person meetings.',
        'While there is some merit in this view, it overlooks the long-term environmental costs.',
        'Granted, fines may deter some offenders, yet they do little to address the root causes of crime.'
      ] },
      { t: 'p', x: 'Sebep–sonuç ve vurgu yapıları:' },
      { t: 'ex', items: [
        'This, in turn, places additional strain on healthcare systems.',
        'The primary reason for this trend lies in the rising cost of living.',
        'What is often overlooked is the psychological impact of long working hours.',
        'Only by addressing inequality can governments reduce crime in the long term. (inversion)',
        'Were governments to subsidise renewable energy, households would adopt it more rapidly. (conditional inversion)',
        'Should this trend continue, many rural communities will disappear.'
      ] },
      { t: 'table', head: ['Konu', 'Akademik collocation’lar'], rows: [
        ['Eğitim', 'acquire practical skills, foster critical thinking, academic attainment, rote learning, vocational training'],
        ['Çevre', 'mitigate climate change, carbon footprint, renewable sources, deplete natural resources, sustainable development'],
        ['Teknoloji', 'technological advances, over-reliance on, digital divide, automate routine tasks, data privacy'],
        ['Sağlık', 'sedentary lifestyle, preventive measures, place a burden on, life expectancy, mental well-being'],
        ['Toplum', 'social cohesion, widen the gap, marginalised groups, community engagement, cultural heritage'],
        ['Ekonomi', 'boost the economy, economic downturn, job security, disposable income, allocate resources'],
        ['Hükümet', 'implement policies, impose restrictions, enforce laws, public expenditure, raise awareness']
      ] },
      { t: 'tip', x: 'Band 8 hızlı kontrol listesi: (1) Her paragrafta en az bir karmaşık cümle, (2) en az 3 farklı yapı (relative clause, conditional, passive), (3) tekrar eden kelimeler yerine eşanlamlı/referans, (4) hata içermeyen cümleler çoğunlukta.' },
      { t: 'warn', x: 'Kaçınılacaklar: “In this modern era…”, “Nowadays, with the development of technology…” gibi klişe girişler; “a lot of”, “things”, “good/bad” gibi belirsiz kelimeler; kısaltmalar (don’t, can’t).' }
    ]
  },
  /* ---------------- READING ---------------- */
  {
    id: 'r-types', section: 'reading', group: 'Reading', title: 'Reading soru tipleri ve çözüm stratejileri',
    summary: 'On ana soru tipinin her biri için adım adım yaklaşım.',
    blocks: [
      { t: 'p', x: 'Academic Reading: 3 pasaj, 40 soru, 60 dakika, transfer için ek süre yok. Cevaplar çoğunlukla metindeki sıra ile ilerler (Matching Headings / Matching Information hariç).' },
      { t: 'table', head: ['Soru tipi', 'Strateji', 'Sırayı takip eder mi?'], rows: [
        ['True / False / Not Given', 'İfadedeki anahtar kelimeyi bul, eşanlamlısını metinde ara, ifadeyle metni cümle cümle karşılaştır.', 'Evet'],
        ['Yes / No / Not Given', 'TFNG ile aynı; fakat yazarın görüşü/iddiası sorgulanır (bilgi değil).', 'Evet'],
        ['Matching Headings', 'Önce paragrafın ilk ve son cümlesini oku, ana fikri kendi kelimelerinle özetle, sonra başlık seç. Örnek başlığı listeden çıkar.', 'Hayır'],
        ['Matching Information (paragraf bulma)', 'Bilgi türüne dikkat (bir örnek, bir tanım, bir karşılaştırma). En son çöz; diğer sorularla metni zaten tanımış olursun.', 'Hayır'],
        ['Matching Features (kişi/tarih eşleme)', 'Metinde kişi adlarını daire içine al; her adın etrafındaki iddiayı oku.', 'Kısmen'],
        ['Sentence / Summary Completion', 'Kelime sınırını oku (NO MORE THAN TWO WORDS). Boşluğun gramer türünü tahmin et (isim, sıfat, sayı).', 'Genelde evet'],
        ['Multiple Choice', 'Soru kökündeki anahtar kelimeyi bul, ilgili kısmı oku, sonra seçenekleri ele. Metindeki kelimeyi aynen içeren seçenek genelde tuzaktır.', 'Evet'],
        ['Short Answer', 'Soru kelimesine (who/when/how many) uygun bilgi türünü ara; kelime sınırına uy.', 'Evet'],
        ['Diagram / Flow-chart Labelling', 'Diyagram genellikle metinde tek bir paragrafta anlatılır; o bölümü bul ve sırayla ilerle.', 'Genelde evet'],
        ['Matching Sentence Endings', 'Önce cümle başlangıcının anahtar kelimesini metinde bul; gramer olarak uymayan sonları ele.', 'Evet']
      ] },
      { t: 'p', x: 'True / False / Not Given farkı:' },
      { t: 'ul', items: [
        'TRUE: Metin ifadeyi aynı anlamla doğruluyor (paraphrase olabilir).',
        'FALSE: Metin ifadenin tam tersini söylüyor; çelişki var.',
        'NOT GIVEN: Metin bu konuda bilgi vermiyor ya da ifadenin bir kısmını doğrulamaya yetmiyor.'
      ] },
      { t: 'ex', items: [
        'Metin: “The bridge was completed in 1890, two years later than planned.”',
        'İfade: The bridge was finished behind schedule. → TRUE',
        'İfade: The bridge was finished ahead of schedule. → FALSE',
        'İfade: The bridge cost more than planned. → NOT GIVEN (maliyet hakkında bilgi yok)'
      ] },
      { t: 'tip', x: 'Bir TFNG sorusunda 2 dakikadan fazla takıldıysan NOT GIVEN işaretle, soru numarasını not al ve devam et.' }
    ]
  },
  {
    id: 'r-traps', section: 'reading', group: 'Reading', title: 'Reading tuzak kelimeler ve paraphrase avı',
    summary: 'Niteleyiciler, eşanlamlı dönüşümler, kelime eşleme tuzakları.',
    blocks: [
      { t: 'p', x: 'IELTS soruları metindeki kelimeleri nadiren aynen tekrar eder. Sınav seni anlam eşleştirmeye, ezber kelime eşleştirmeden uzaklaştırmaya zorlar.' },
      { t: 'table', head: ['Tuzak türü', 'Örnek', 'Ne yapmalı?'], rows: [
        ['Niteleyiciler (qualifiers)', 'all / some / most / only / always / never / the first', 'İfadede bu kelime varsa metinde aynı kesinliği ara. “Some scientists” ≠ “Scientists”.'],
        ['Karşılaştırmalar', 'more than, the largest, less important', 'Metin gerçekten karşılaştırma yapıyor mu? Yapmıyorsa NOT GIVEN.'],
        ['Zaman ifadeleri', 'initially, currently, no longer, until recently', 'Geçmiş ile bugünün karıştırılmasına dikkat.'],
        ['Olasılık', 'may, could, is likely to, it is believed', '“Might cause” ile “causes” aynı değildir.'],
        ['Kelime eşleşmesi (word matching)', 'Seçenek metindeki kelimeyi aynen içeriyor', 'Çoğu zaman yanlış seçenektir; anlamı kontrol et.'],
        ['Olumsuz önekler', 'unlikely, inaccurate, disproportionate', 'Önekler anlamı tersine çevirir; hızlı okurken kaçırma.']
      ] },
      { t: 'p', x: 'Sık paraphrase çiftleri:' },
      { t: 'ul', items: [
        'increase → rise, growth, expansion, boost',
        'important → crucial, vital, significant, key, essential',
        'problem → issue, difficulty, challenge, drawback',
        'show → demonstrate, indicate, reveal, illustrate',
        'old → ancient, elderly, former, aged, outdated',
        'cause → lead to, result in, trigger, be responsible for',
        'not enough → insufficient, inadequate, a shortage of, a lack of',
        'researchers → scientists, academics, investigators, experts',
        'cheap → inexpensive, affordable, low-cost',
        'difficult → challenging, demanding, arduous'
      ] },
      { t: 'warn', x: 'Kendi genel kültürünle cevap verme. Metin söylemiyorsa doğru bilgiler bile NOT GIVEN’dır.' }
    ]
  },
  {
    id: 'r-strategy', section: 'reading', group: 'Reading', title: 'Reading: 60 dakikalık adım adım plan',
    summary: 'Skimming, scanning, zaman bölüştürme ve cevap kağıdı disiplini.',
    blocks: [
      { t: 'ol', items: [
        'Pasaj başına 20 dakika hedefle: Pasaj 1 → 17 dk, Pasaj 2 → 20 dk, Pasaj 3 → 23 dk (zorluk artar).',
        '1–2 dk: Başlığı, alt başlığı, varsa görselleri ve her paragrafın ilk cümlesini oku (skimming).',
        'Soruları oku, anahtar kelimelerin altını çiz: özel isimler, sayılar, tarihler, teknik terimler en kolay scan edilenlerdir.',
        'Soru gruplarını “sırayı takip eden” ve “takip etmeyen” diye ayır. Sırayı takip edenleri önce çöz.',
        'Cevabı bulduğunda metinde cevabın yerini işaretle; sonraki soru büyük olasılıkla bunun altındadır.',
        'Kelime sınırını her boşluk sorusunda yeniden oku. “NO MORE THAN TWO WORDS AND/OR A NUMBER” → “3 kg flour” kabul, “three kilograms of flour” değil.',
        'Cevapları doğrudan cevap kağıdına yaz. Akademik Reading’de transfer süresi yoktur.',
        'Boş bırakma: yanlış cevap puan düşürmez.'
      ] },
      { t: 'table', head: ['Teknik', 'Ne zaman?', 'Nasıl?'], rows: [
        ['Skimming', 'Genel fikir, matching headings', 'İlk/son cümleler, bağlaçlar, tekrar eden kelimeler'],
        ['Scanning', 'Sayı, isim, tarih bulma', 'Gözü satırlarda zigzag gezdir, sadece hedef kelimeye odaklan'],
        ['Detaylı okuma', 'TFNG, MCQ', 'Anahtar cümleyi ve öncesi/sonrasını kelime kelime oku']
      ] },
      { t: 'tip', x: 'Band hedefi: 7.0 için 40’ta ~30, 8.0 için ~35 doğru gerekir. Pratikte her pasajı 20 dakikada çözmeyi alışkanlık edin.' }
    ]
  },
  /* ---------------- GRAMMAR ---------------- */
  {
    id: 'g-complex', section: 'grammar', group: 'Grammar', title: 'Complex sentences: relative, adverbial ve participle yapılar',
    summary: 'Band 7+ için gereken karmaşık cümle türleri ve doğru noktalama.',
    blocks: [
      { t: 'p', x: 'Complex sentence = bir ana cümle (independent clause) + en az bir yan cümle (dependent clause). Writing’de “Grammatical Range” puanı büyük ölçüde bu yapılara bağlıdır.' },
      { t: 'table', head: ['Yapı', 'Bağlayıcılar', 'Örnek'], rows: [
        ['Defining relative clause', 'who, which, that, whose, where', 'Students who study abroad often become more independent.'],
        ['Non-defining relative clause', ', who / , which (that kullanılmaz, virgül zorunlu)', 'Solar power, which is increasingly affordable, could replace coal.'],
        ['Sentential relative', ', which (tüm cümleye atıf)', 'Fewer people are marrying, which has implications for housing.'],
        ['Adverbial: zaman', 'when, while, as soon as, once, until', 'Once the policy was introduced, emissions fell sharply.'],
        ['Adverbial: karşıtlık', 'although, even though, whereas, while', 'Although the scheme was costly, it proved highly effective.'],
        ['Adverbial: neden/amaç', 'because, since, so that, in order that', 'Cities invest in parks so that residents can exercise.'],
        ['Participle clause (-ing)', 'Aktif anlam, aynı özne', 'Living in a big city, young people have more job opportunities.'],
        ['Participle clause (V3)', 'Pasif anlam', 'Built in 1890, the bridge is now a tourist attraction.'],
        ['Noun clause', 'what, whether, the fact that', 'What concerns many parents is the amount of screen time.']
      ] },
      { t: 'warn', x: 'Sık hata: “Although … , but …” (ikisini birlikte kullanma). “Because of + isim” ama “because + cümle”. Non-defining relative clause’da “that” kullanılmaz.' },
      { t: 'tip', x: 'Alıştırma: İki basit cümleyi birleştir. “The museum is free. It attracts many visitors.” → “The museum, which is free, attracts many visitors.” / “Being free, the museum attracts many visitors.”' }
    ]
  },
  {
    id: 'g-passive', section: 'grammar', group: 'Grammar', title: 'Passive voice: zamanlara göre ve akademik kullanımı',
    summary: 'Tüm zamanlarda pasif, “It is said that” yapısı ve process diyagramlarında kullanımı.',
    blocks: [
      { t: 'table', head: ['Zaman', 'Yapı', 'Örnek'], rows: [
        ['Present simple', 'am/is/are + V3', 'The leaves are picked by hand.'],
        ['Present continuous', 'am/is/are being + V3', 'A new bridge is being built.'],
        ['Present perfect', 'has/have been + V3', 'Several measures have been introduced.'],
        ['Past simple', 'was/were + V3', 'The factory was closed in 2005.'],
        ['Past perfect', 'had been + V3', 'The road had been repaired before the storm.'],
        ['Future', 'will be + V3', 'The results will be published next month.'],
        ['Modal', 'can/should/must be + V3', 'More must be done to protect wildlife.'],
        ['Modal perfect', 'should have been + V3', 'The problem should have been addressed earlier.']
      ] },
      { t: 'p', x: 'Ne zaman pasif? (1) Eylemi yapan önemsiz ya da bilinmiyorsa, (2) süreç ve yöntem anlatırken (Task 1 process), (3) nesnel/akademik ton istendiğinde.' },
      { t: 'ex', items: [
        'Reporting passive: It is widely believed that exercise improves memory.',
        'Subject + passive + to-infinitive: Exercise is believed to improve memory.',
        'Perfect infinitive: The building is thought to have been designed by a local architect.',
        'Process: After being washed, the bottles are crushed and melted down.'
      ] },
      { t: 'warn', x: 'Geçişsiz fiiller (happen, occur, rise, fall, arrive) pasif yapılamaz: “Prices were risen” yanlış; “Prices rose / were raised by the company” doğru.' }
    ]
  },
  {
    id: 'g-conditionals', section: 'grammar', group: 'Grammar', title: 'Conditionals: 0, 1, 2, 3, mixed ve inversion',
    summary: 'Koşul cümlesi türleri, Task 2 argümanlarında kullanım ve ileri seviye inversion.',
    blocks: [
      { t: 'table', head: ['Tür', 'Yapı', 'Kullanım', 'Örnek'], rows: [
        ['Zero', 'If + present, present', 'Genel gerçek', 'If water reaches 100°C, it boils.'],
        ['First', 'If + present, will + V1', 'Gerçekçi gelecek', 'If governments tax sugar, consumption will fall.'],
        ['Second', 'If + past, would + V1', 'Hayali / olası olmayan şimdi-gelecek', 'If public transport were free, fewer people would drive.'],
        ['Third', 'If + past perfect, would have + V3', 'Geçmişe dair hayal', 'If the city had invested earlier, the flooding would have been prevented.'],
        ['Mixed (geçmiş → şimdi)', 'If + past perfect, would + V1', 'Geçmiş neden, bugünkü sonuç', 'If I had learned English as a child, I would be fluent now.'],
        ['Mixed (şimdi → geçmiş)', 'If + past, would have + V3', 'Kalıcı durum, geçmiş sonuç', 'If he were more careful, he would not have made that mistake.']
      ] },
      { t: 'p', x: 'Band 8 seviyesi alternatifler:' },
      { t: 'ex', items: [
        'Inversion (2nd): Were the government to ban cars in city centres, air quality would improve dramatically.',
        'Inversion (3rd): Had the warnings been heeded, the disaster could have been avoided.',
        'Inversion (1st): Should you require further information, please contact the office.',
        'Unless: Unless action is taken, many species will become extinct.',
        'Provided / As long as: Online learning is effective provided that students are self-disciplined.',
        'Otherwise: Cities must invest in housing; otherwise, homelessness will rise.'
      ] },
      { t: 'tip', x: 'Task 2’de her makalede en az bir second conditional kullan: önerilen çözümün olası etkisini anlatmanın en doğal yoludur.' },
      { t: 'warn', x: '“If” cümlesinde “will” kullanma: “If it will rain” yanlış. Resmî dilde second conditional’da “If I were / If it were” tercih edilir.' }
    ]
  },
  {
    id: 'g-nominal', section: 'grammar', group: 'Grammar', title: 'İsimleştirme (nominalisation) ve akademik ton',
    summary: 'Fiilden isme dönüştürerek yoğun, akademik cümle kurma.',
    blocks: [
      { t: 'p', x: 'Akademik İngilizce eylemleri isim öbeklerine dönüştürür. Bu, cümleni daha yoğun ve nesnel yapar; Task 1 ve Task 2’de “range” göstergesidir.' },
      { t: 'table', head: ['Gündelik', 'Akademik (nominalised)'], rows: [
        ['Prices rose quickly, so people bought less.', 'The rapid rise in prices led to a decline in consumption.'],
        ['The government decided to close the factory.', 'The government’s decision to close the factory…'],
        ['If people use cars less, the air will be cleaner.', 'A reduction in car use would result in an improvement in air quality.'],
        ['Many people moved to cities.', 'Large-scale migration to urban areas…']
      ] },
      { t: 'ul', items: [
        'increase → an increase in; decide → a decision to; fail → a failure to; develop → the development of',
        'able → ability; important → importance; available → availability; difficult → difficulty',
        'Fiil + isim collocation’ları: make a contribution to, have an impact on, take responsibility for, pose a threat to'
      ] },
      { t: 'warn', x: 'Aşırı nominalisation okunabilirliği düşürür. Her paragrafta birkaç tane yeterli; Task 1’de veriyi anlatırken daha sade bir dil kullan.' }
    ]
  }
];
