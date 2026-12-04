// IELTS Hazırlık Masası — tek dosya React bileşeni (React + Tailwind + lucide-react)
// Not: Renk ve font değişkenleri için index.html içindeki <style> ve tailwind.config bloğu gerekir.
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import * as L from 'lucide-react';
/* =========================================================
   KONU ANLATIMI VERİSİ (Study Hub)
   Blok tipleri: p (paragraf), ul/ol (liste), table (tablo),
   ex (örnek İngilizce cümleler), tip (ipucu), warn (tuzak/uyarı), model (model metin)
   ========================================================= */
const SECTIONS = [
  { id: 'writing', name: 'Writing', icon: 'PenLine' },
  { id: 'reading', name: 'Reading', icon: 'BookOpen' },
  { id: 'listening', name: 'Listening', icon: 'Headphones' },
  { id: 'speaking', name: 'Speaking', icon: 'MessageSquare' },
  { id: 'grammar', name: 'Grammar', icon: 'Layers' }
];

const STUDY_TOPICS = [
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
  /* ---------------- LISTENING ---------------- */
  {
    id: 'l-types', section: 'listening', group: 'Listening', title: 'Listening bölümleri ve soru tipleri',
    summary: '4 bölümün yapısı ve form, harita, eşleştirme, çoktan seçmeli sorularda yaklaşım.',
    blocks: [
      { t: 'table', head: ['Bölüm', 'Bağlam', 'Tipik sorular', 'Zorluk'], rows: [
        ['Part 1', 'Günlük konuşma (iki kişi): rezervasyon, kayıt, kiralama', 'Form / not tamamlama: isim, adres, tarih, fiyat', 'En kolay'],
        ['Part 2', 'Günlük monolog: tur rehberi, tesis tanıtımı', 'Harita/plan, MCQ, eşleştirme', 'Orta'],
        ['Part 3', 'Akademik konuşma (2–4 kişi): öğrenciler ve hoca', 'MCQ, eşleştirme, görüş ayrılığı', 'Zor'],
        ['Part 4', 'Akademik ders (monolog), arada ara yok', 'Not / özet / tablo tamamlama', 'En zor']
      ] },
      { t: 'ul', items: [
        'Form / Note completion: Boşluğun öncesindeki ve sonrasındaki kelimelerle bilgi türünü tahmin et (sayı mı, isim mi, çoğul mu).',
        'Multiple choice: Seçeneklerin hepsi genelde konuşmada geçer. Konuşmacının son ve kesin kararını bekle.',
        'Map / Plan labelling: Başlangıç noktasını bul, yön kelimelerine odaklan: opposite, next to, at the far end, diagonally across, to the left of the entrance.',
        'Matching: Seçenek listesi kısa olanı akılda tut, uzun listeyi gözle takip et.',
        'Sentence / Summary completion: Duyduğun kelimeyi yaz; gramerine uygun olmalı ve yazım doğru olmalı.',
        'Flow-chart: Süreç sırasıyla anlatılır; okları takip et.'
      ] },
      { t: 'tip', x: 'Kağıt sınavda sonda 10 dakika transfer süresi vardır; bilgisayar sınavında yalnızca 2 dakika kontrol süresi verilir. Pratiklerini sınav türüne göre ayarla.' }
    ]
  },
  {
    id: 'l-traps', section: 'listening', group: 'Listening', title: 'Listening tuzakları (distractors)',
    summary: 'Düzeltme, fikir değiştirme, sayı ve harf tuzakları, yazım hataları.',
    blocks: [
      { t: 'table', head: ['Tuzak', 'Örnek', 'İpucu'], rows: [
        ['Düzeltme', '“The meeting is on Tuesday… oh sorry, I mean Thursday.”', 'İlk söyleneni hemen yazma; düzeltme sinyallerini bekle: actually, sorry, I mean, no wait.'],
        ['Fikir değiştirme', '“I was going to take the bus, but I’ve decided to cycle.”', 'Son karar cevaptır.'],
        ['Ret edilen seçenek', '“We thought about the museum, but it’s closed on Mondays.”', 'Bahsedilen her şey doğru cevap değildir.'],
        ['Benzer sesli sayılar', 'fifteen / fifty, thirteen / thirty', 'Vurgu: fif-TEEN (sonda) vs FIF-ty (başta).'],
        ['Harf kodlama', '“That’s double-T, then E-R.”', 'Double = aynı harften iki tane. Alfabe telaffuzunu çalış: A/E/I, G/J, B/V, M/N.'],
        ['Tekil / çoğul', 'a bag / bags', 'Çoğul cevap -s olmadan yanlış sayılır.'],
        ['Para ve birim', '£12.50, 45 kg', 'Para birimi ve birim soru kağıdında yazıyorsa tekrar yazma.']
      ] },
      { t: 'ul', items: [
        'Yazım hatası = yanlış cevap. Sık çıkan kelimeleri çalış: accommodation, environment, government, library, necessary, questionnaire, schedule, temperature, Wednesday, February.',
        'Tarih yazımı: 12 March, March 12, 12th March kabul edilir.',
        'Telefon numaralarında “double five” = 55, “oh” = 0.',
        'BÜYÜK HARF ile yazmak (kağıt sınavda) yazım sorununu azaltır ve kabul edilir.'
      ] },
      { t: 'warn', x: 'Kaçırdığın bir soruya takılma. Bir sonraki sorunun anahtar kelimesini dinlemeye geç; aksi halde zincirleme kayıp yaşarsın.' }
    ]
  },
  {
    id: 'l-strategy', section: 'listening', group: 'Listening', title: 'Listening: adım adım dinleme stratejisi',
    summary: 'Ön okuma, tahmin, dinlerken not alma ve transfer disiplini.',
    blocks: [
      { t: 'ol', items: [
        'Her bölümden önce verilen ~30 saniyede soruları oku. Anahtar kelimelerin altını çiz.',
        'Her boşluk için cevap türünü tahmin et: sayı / isim / fiil / sıfat; tekil mi çoğul mu.',
        'Soru kağıdındaki kelimelerin eşanlamlılarını düşün: “cost” → price, fee, charge.',
        'Dinlerken gözün bir sonraki sorunun anahtar kelimesinde olsun.',
        'Bölüm bitince kalan sürede bir sonraki bölümün sorularına geç; bitmiş bölümü kontrol etmek yerine öne bak.',
        'Transfer sırasında yazım, çoğul eki, kelime sınırı ve büyük/küçük harf tutarlılığını kontrol et.'
      ] },
      { t: 'table', head: ['Doğru sayısı (40)', 'Band'], rows: [
        ['39–40', '9.0'], ['37–38', '8.5'], ['35–36', '8.0'], ['32–34', '7.5'], ['30–31', '7.0'], ['26–29', '6.5'],
        ['23–25', '6.0'], ['18–22', '5.5'], ['16–17', '5.0'], ['13–15', '4.5'], ['10–12', '4.0']
      ] },
      { t: 'tip', x: 'Günlük pratik: 1 bölüm dinle → cevapla → transkripti açıp kaçırdığın kısmı tekrar dinle (shadowing). Bu döngü en hızlı gelişim sağlar.' }
    ]
  },
  /* ---------------- SPEAKING ---------------- */
  {
    id: 's-overview', section: 'speaking', group: 'Speaking', title: 'Speaking: 3 bölüm ve puanlama',
    summary: 'Part 1, 2, 3 akışı, cevap uzunlukları ve akıcılık stratejileri.',
    blocks: [
      { t: 'table', head: ['Bölüm', 'Süre', 'İçerik', 'İdeal cevap'], rows: [
        ['Part 1', '4–5 dk', 'Kendin, iş/okul, memleket, hobiler gibi tanıdık konular', '2–3 cümle: cevap + neden + kısa örnek'],
        ['Part 2', '3–4 dk', 'Cue card: 1 dk hazırlık, 1–2 dk kesintisiz konuşma', 'Tüm maddeleri kapsayan, hikâye akışlı 2 dakikalık anlatım'],
        ['Part 3', '4–5 dk', 'Part 2 konusuyla ilişkili soyut/genel tartışma', '4–6 cümle: görüş + açıklama + örnek + karşı taraf']
      ] },
      { t: 'table', head: ['Kriter', 'Band 7+ için'], rows: [
        ['Fluency & Coherence', 'Uzun konuşmada zorlanmadan devam etme, doğal bağlaçlar, az duraksama'],
        ['Lexical Resource', 'Deyimsel ifadeler, collocation’lar, paraphrase becerisi'],
        ['Grammatical Range & Accuracy', 'Karmaşık yapılar sık ve çoğunlukla hatasız'],
        ['Pronunciation', 'Vurgu, tonlama, kolay anlaşılırlık (aksan sorun değildir)']
      ] },
      { t: 'p', x: 'Part 2 not alma iskeleti (1 dakikada): Ne / Kim / Ne zaman / Nerede / Nasıl / Neden (duygu). Her maddeye 2–3 anahtar kelime yaz, tam cümle yazma.' },
      { t: 'ex', items: [
        'Zaman kazanma: That’s an interesting question; I’ve never really thought about it, but I suppose…',
        'Açıklama: What I mean by that is… / To put it another way…',
        'Örnek: A good example of this would be…',
        'Karşılaştırma (Part 3): Compared to my parents’ generation, young people today are far more…',
        'Spekülasyon (Part 3): I would imagine that in the future… / It’s quite likely that…'
      ] },
      { t: 'warn', x: 'Ezberlenmiş cevaplar sınav görevlisi tarafından fark edilir ve puan düşürür. Kalıpları değil, fikir üretme yöntemini çalış.' }
    ]
  },
  /* ---------------- GRAMMAR ---------------- */
  {
    id: 'g-complex', section: 'grammar', group: 'Grammar', title: 'Complex sentences: relative, adverbial ve participle yapılar',
    summary: 'Band 7+ için gereken karmaşık cümle türleri ve doğru noktalama.',
    blocks: [
      { t: 'p', x: 'Complex sentence = bir ana cümle (independent clause) + en az bir yan cümle (dependent clause). Writing ve Speaking’de “Grammatical Range” puanı büyük ölçüde bu yapılara bağlıdır.' },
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
      { t: 'warn', x: 'Aşırı nominalisation okunabilirliği düşürür. Her paragrafta birkaç tane yeterli; Speaking’de daha az kullan.' }
    ]
  }
];

/* =========================================================
   PRATİK VERİSİ
   Soru şeması: { id, type: 'tfng'|'ynng'|'mcq'|'gap'|'match', prompt, options? }
   answerKey: { [id]: 'CEVAP' }  (alternatifler '|' ile: 'tax incentives|incentives')
   ========================================================= */
const BUILTIN_READING = [
  {
    id: 'rd-urban-farming', type: 'reading', title: 'The Return of the City Farm', level: 'Academic · Passage 1', builtin: true,
    content: `A. Growing food in cities is hardly a new idea. During the Second World War, governments in Britain and the United States encouraged citizens to turn lawns, parks and even bomb sites into vegetable plots. These so-called 'victory gardens' were promoted as a patriotic duty, and at their peak they are estimated to have supplied a substantial share of the fresh vegetables eaten in American homes. When the war ended, however, most plots were abandoned as industrial agriculture made food cheap and plentiful, and the practice was largely forgotten for half a century.

B. Today urban agriculture is enjoying a remarkable revival. Abandoned warehouses are being converted into vertical farms, supermarkets are installing greenhouses on their roofs, and community groups are planting fruit trees along railway embankments. Advocates argue that producing food close to where it is eaten reduces the distance it travels, keeps it fresher and reconnects city dwellers with the origins of what they eat. Some also point to social benefits: in several studies, residents who took part in community gardens reported stronger relationships with their neighbours.

C. The most technologically ambitious form of urban farming is the vertical farm, in which crops are stacked in layers under LED lights and grown without soil. Nutrients are delivered either in water, a method known as hydroponics, or as a fine mist sprayed directly onto the roots, which is called aeroponics. Because the environment is completely controlled, operators claim they can harvest up to twenty times a year, use around 95 per cent less water than conventional fields and eliminate the need for pesticides. Leafy greens and herbs, which grow quickly and fetch high prices, account for the overwhelming majority of what vertical farms currently produce.

D. Critics, however, question whether these advantages justify the costs. Replacing the sun with artificial light requires enormous amounts of electricity, and unless that energy comes from renewable sources, the carbon footprint of a lettuce grown indoors may exceed that of one transported hundreds of kilometres by lorry. Staple crops such as wheat and rice are even less suitable, since they need large areas and long growing seasons and are sold at low prices. A number of high-profile vertical farming companies have gone bankrupt in recent years, suggesting that the business model remains fragile.

E. Lower-tech approaches may prove more durable. Rooftop gardens use natural sunlight and can reduce a building's energy consumption by insulating it against summer heat. Allotments and community plots require little investment and can be established on land that would otherwise remain vacant. In some cities, local authorities now offer tax incentives to property owners who allow unused lots to be cultivated, although take-up of such schemes has so far been modest.

F. Few experts believe that cities will ever feed themselves entirely. A frequently cited estimate suggests that even if every suitable rooftop in a large city were planted, it would meet only a small fraction of residents' vegetable needs. Yet supporters insist that self-sufficiency was never the goal. Instead, they see urban farming as one part of a more resilient food system, one that can provide fresh produce in neighbourhoods poorly served by supermarkets, educate children about nutrition and absorb rainwater that would otherwise overwhelm drains.`,
    questions: [
      { id: 'q1', type: 'tfng', group: 'Questions 1–5: TRUE / FALSE / NOT GIVEN', prompt: 'Victory gardens were presented as a way for citizens to serve their country.' },
      { id: 'q2', type: 'tfng', prompt: 'Most victory gardens continued to be cultivated after the war.' },
      { id: 'q3', type: 'tfng', prompt: 'Some community garden participants said they had become closer to their neighbours.' },
      { id: 'q4', type: 'tfng', prompt: 'Vertical farm operators must obtain a special government licence.' },
      { id: 'q5', type: 'tfng', prompt: 'Lettuce grown indoors always has a smaller carbon footprint than transported lettuce.' },
      { id: 'q6', type: 'mcq', group: 'Questions 6–8: Choose the correct letter, A, B, C or D.', prompt: 'According to paragraph C, vertical farms mainly produce', options: ['wheat and rice.', 'leafy greens and herbs.', 'fruit from trees.', 'root vegetables.'] },
      { id: 'q7', type: 'mcq', prompt: 'What does the writer suggest about vertical farming companies?', options: ['They are expanding rapidly.', 'Some have failed financially.', 'They depend on government subsidies.', 'Most of them use renewable energy.'] },
      { id: 'q8', type: 'mcq', prompt: 'According to paragraph E, rooftop gardens can benefit buildings by', options: ['generating electricity.', 'storing drinking water.', 'protecting them from summer heat.', 'increasing their market value.'] },
      { id: 'q9', type: 'gap', group: 'Questions 9–11: Complete the sentences. Use NO MORE THAN TWO WORDS from the passage.', prompt: 'In aeroponics, nutrients reach the roots as a ______.' },
      { id: 'q10', type: 'gap', prompt: 'Vertical farms are said to use about 95 per cent less ______ than conventional fields.' },
      { id: 'q11', type: 'gap', prompt: 'Some local authorities offer ______ to owners who let vacant lots be cultivated.' },
      { id: 'q12', type: 'match', group: 'Questions 12–13: Which paragraph, A–F, contains the following information?', prompt: 'a reason why staple crops are unsuitable for indoor farming', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
      { id: 'q13', type: 'match', prompt: 'a claim that complete self-sufficiency is not the aim of urban farming', options: ['A', 'B', 'C', 'D', 'E', 'F'] }
    ],
    answerKey: { q1: 'TRUE', q2: 'FALSE', q3: 'TRUE', q4: 'NOT GIVEN', q5: 'FALSE', q6: 'B', q7: 'B', q8: 'C', q9: 'fine mist|mist', q10: 'water', q11: 'tax incentives|incentives', q12: 'D', q13: 'F' },
    explanations: {
      q1: 'Paragraf A: “promoted as a patriotic duty” → ülkeye hizmet etmek = patriotic duty. TRUE.',
      q2: 'Paragraf A: “When the war ended, however, most plots were abandoned” → ifadenin tersi. FALSE.',
      q3: 'Paragraf B: “reported stronger relationships with their neighbours” → closer to neighbours. TRUE.',
      q4: 'Metinde lisans veya hükümet izninden hiç bahsedilmiyor. NOT GIVEN.',
      q5: 'Paragraf D: “may exceed” → bazen daha yüksek olabilir; “always smaller” ifadesiyle çelişir. FALSE.',
      q6: 'Paragraf C son cümle: “Leafy greens and herbs … account for the overwhelming majority”. B.',
      q7: 'Paragraf D: “A number of high-profile vertical farming companies have gone bankrupt”. B.',
      q8: 'Paragraf E: “insulating it against summer heat”. C. Elektrik üretiminden söz edilmiyor (A tuzak).',
      q9: 'Paragraf C: “as a fine mist sprayed directly onto the roots”. Cevap: fine mist.',
      q10: 'Paragraf C: “use around 95 per cent less water than conventional fields”. Cevap: water.',
      q11: 'Paragraf E: “offer tax incentives to property owners”. Cevap: tax incentives.',
      q12: 'Paragraf D: buğday ve pirinç “need large areas and long growing seasons and are sold at low prices”. D.',
      q13: 'Paragraf F: “supporters insist that self-sufficiency was never the goal”. F.'
    }
  },
  {
    id: 'rd-sleep-memory', type: 'reading', title: 'The Busy Sleeping Brain', level: 'Academic · Passage 2', builtin: true,
    content: `A. For most of the twentieth century, sleep was regarded as little more than a period of inactivity, a necessary pause during which the body recovered from the exertions of the day. That view has been thoroughly overturned. Research over the past three decades indicates that the sleeping brain is remarkably busy, and that much of this activity is devoted to processing information acquired while awake.

B. Sleep is not uniform. Throughout the night, the brain cycles through several stages roughly every 90 minutes. Deep, slow-wave sleep dominates the first half of the night, whereas rapid eye movement (REM) sleep, the stage most associated with vivid dreaming, becomes longer in the early morning hours. Each stage appears to make a distinct contribution to memory.

C. In one well-known type of experiment, volunteers learn a list of word pairs in the evening and are tested the following morning. Those allowed a full night's sleep consistently recall more pairs than those kept awake for the same length of time. Recordings of brain activity suggest that during slow-wave sleep, the hippocampus, a structure that temporarily stores new memories, 'replays' the day's experiences, gradually transferring them to the cortex for long-term storage.

D. REM sleep, by contrast, seems particularly important for skills and for emotional memories. Musicians practising a new piece and athletes learning a movement often perform better after sleep than immediately after practice, even without further rehearsal. Some researchers have also proposed that REM sleep helps to strip the emotional intensity from distressing memories, although this hypothesis remains controversial.

E. In my view, these findings have implications that schools and employers have been slow to recognise. Teenagers, whose internal body clocks naturally shift later during adolescence, are routinely required to start lessons at an hour when their brains would otherwise still be asleep. It seems perverse to cut short the very process that consolidates learning in order to deliver more of it.

F. None of this means that a single night of poor sleep is catastrophic. The brain is resilient, and occasional disruption is unlikely to cause lasting harm. It is chronic sleep restriction, sustained over weeks and months, that most worries researchers, not least because people who are persistently short of sleep tend to underestimate how impaired they have become.`,
    questions: [
      { id: 'q1', type: 'ynng', group: 'Questions 1–4: Do the statements agree with the claims of the writer? YES / NO / NOT GIVEN', prompt: 'The traditional view of sleep as simple rest is no longer accepted.' },
      { id: 'q2', type: 'ynng', prompt: 'Schools should take teenagers’ sleep patterns into account when setting start times.' },
      { id: 'q3', type: 'ynng', prompt: 'A single night of poor sleep is likely to cause long-term damage.' },
      { id: 'q4', type: 'ynng', prompt: 'Employers should allow staff to take naps during working hours.' },
      { id: 'q5', type: 'mcq', group: 'Questions 5–6: Choose the correct letter, A, B, C or D.', prompt: 'According to paragraph B, REM sleep', options: ['dominates the first half of the night.', 'becomes longer towards the morning.', 'lasts exactly 90 minutes.', 'rarely involves dreaming.'] },
      { id: 'q6', type: 'mcq', prompt: 'In the experiment described in paragraph C, volunteers who slept', options: ['learned the word pairs more quickly.', 'remembered more word pairs.', 'were tested twice during the night.', 'forgot the pairs more quickly.'] },
      { id: 'q7', type: 'gap', group: 'Questions 7–9: Complete the sentences. Use ONE WORD ONLY from the passage.', prompt: 'New memories are stored temporarily in the ______.' },
      { id: 'q8', type: 'gap', prompt: 'During slow-wave sleep, memories are moved to the ______ for long-term storage.' },
      { id: 'q9', type: 'gap', prompt: 'People who regularly lack sleep tend to ______ how impaired they are.' },
      { id: 'q10', type: 'match', group: 'Question 10: Which paragraph, A–F, contains the following information?', prompt: 'an example of performers improving without extra practice', options: ['A', 'B', 'C', 'D', 'E', 'F'] }
    ],
    answerKey: { q1: 'YES', q2: 'YES', q3: 'NO', q4: 'NOT GIVEN', q5: 'B', q6: 'B', q7: 'hippocampus', q8: 'cortex', q9: 'underestimate', q10: 'D' },
    explanations: {
      q1: 'Paragraf A: “That view has been thoroughly overturned.” YES.',
      q2: 'Paragraf E: yazar gençlerin erken başlatılmasını “perverse” buluyor; bu, başlangıç saatlerinin uyku düzenine göre ayarlanması gerektiği görüşünü destekler. YES.',
      q3: 'Paragraf F: “occasional disruption is unlikely to cause lasting harm”. NO.',
      q4: 'Yazar işverenlerin geç kaldığını söylüyor ama şekerleme (nap) önerisi yok. NOT GIVEN.',
      q5: 'Paragraf B: REM “becomes longer in the early morning hours”. B. (A slow-wave için doğru, tuzak.)',
      q6: 'Paragraf C: “consistently recall more pairs”. B.',
      q7: 'Paragraf C: “the hippocampus, a structure that temporarily stores new memories”.',
      q8: 'Paragraf C: “transferring them to the cortex for long-term storage”.',
      q9: 'Paragraf F: “tend to underestimate how impaired they have become”.',
      q10: 'Paragraf D: müzisyenler ve sporcular “even without further rehearsal” daha iyi performans gösteriyor. D.'
    }
  }
];

const BUILTIN_LISTENING = [
  {
    id: 'ls-sports-centre', type: 'listening', title: 'Part 1 · Joining a sports centre', builtin: true,
    instructions: 'Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
    transcript: `Receptionist: Good morning, Riverside Sports Centre. How can I help you?
Caller: Hi, I'd like to join the gym, please.
Receptionist: Of course. Can I take your name?
Caller: Yes, it's Daniel Hartley. That's H-A-R-T-L-E-Y.
Receptionist: Thanks, Daniel. And your date of birth?
Caller: The fourteenth of June, nineteen ninety-six.
Receptionist: Lovely. And what's your address?
Caller: Forty-two Mill Road. Sorry, no, it's twenty-four Mill Road. I've only just moved in.
Receptionist: Twenty-four Mill Road. And the postcode?
Caller: B R 7, 3 P N.
Receptionist: Thank you. Now, we have three types of membership. Standard is thirty-five pounds a month and gives you access to the gym only. Premium is forty-eight pounds a month and includes the pool and all the classes. And there's an off-peak option at twenty-two pounds, but you can only come before four in the afternoon on weekdays.
Caller: I work during the day, so off-peak won't suit me. I'd really like to use the pool, so I'll go for premium.
Receptionist: Good choice. There's a one-off joining fee of fifteen pounds, but we waive it if you sign up for twelve months rather than six.
Caller: I'll do the twelve months, then.
Receptionist: Great. Before you can use the machines, you'll need to book an induction session. It's compulsory.
Caller: Could I do Saturday morning?
Receptionist: I'm afraid Saturday is fully booked. I can offer Sunday at ten, or Monday evening at seven.
Caller: Monday at seven, please.
Receptionist: Perfect. Please bring a towel and a padlock for the lockers. We'll take a photo for your membership card at reception, so you don't need to bring one.
Caller: That's easy. Anything else?
Receptionist: Just one last question. How did you hear about us? Was it through our website?
Caller: No, actually, a colleague of mine told me about it.
Receptionist: Wonderful. We'll see you on Monday, then.`,
    questions: [
      { id: 'q1', type: 'gap', group: 'Questions 1–10: Riverside Sports Centre – Membership form', prompt: 'Surname: ______' },
      { id: 'q2', type: 'gap', prompt: 'Date of birth: ______ June 1996' },
      { id: 'q3', type: 'gap', prompt: 'Address: ______ Mill Road' },
      { id: 'q4', type: 'gap', prompt: 'Postcode: ______' },
      { id: 'q5', type: 'gap', prompt: 'Membership type: ______' },
      { id: 'q6', type: 'gap', prompt: 'Monthly cost: £ ______' },
      { id: 'q7', type: 'gap', prompt: 'Contract length: ______ months (no joining fee)' },
      { id: 'q8', type: 'gap', prompt: 'Induction: Monday at ______ pm' },
      { id: 'q9', type: 'gap', prompt: 'Bring: a towel and a ______' },
      { id: 'q10', type: 'gap', prompt: 'Heard about the centre from a ______' }
    ],
    answerKey: { q1: 'Hartley', q2: '14|14th|fourteenth', q3: '24|twenty-four', q4: 'BR7 3PN|BR73PN', q5: 'premium', q6: '48|forty-eight', q7: '12|twelve', q8: '7|seven|7.00|7:00', q9: 'padlock', q10: 'colleague' },
    explanations: {
      q1: 'Harf harf kodlanıyor: H-A-R-T-L-E-Y. Yazım hatası yanlış sayılır.',
      q3: 'Düzeltme tuzağı: önce “forty-two”, sonra “Sorry, no, it’s twenty-four”.',
      q5: 'Üç seçenek de geçiyor; konuşmacı off-peak’i reddedip premium’u seçiyor.',
      q6: 'Standard 35, off-peak 22 tuzak; premium 48.',
      q8: 'Saturday dolu (tuzak), Sunday 10 reddedildi; Monday at seven seçildi.',
      q9: 'Fotoğraf getirmeye gerek yok (tuzak); towel ve padlock isteniyor.',
      q10: 'Website önerisi reddediliyor: “No, actually, a colleague…”.'
    }
  },
  {
    id: 'ls-urban-bees', type: 'listening', title: 'Part 4 · Bees in the city (lecture)', builtin: true,
    instructions: 'Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
    transcript: `Today I want to look at how cities are affecting bee populations, and some of the findings may surprise you.

Contrary to what many people expect, some cities actually support a greater diversity of bee species than the surrounding countryside. The main reason is that intensive agriculture tends to plant a single crop over a huge area, which provides food for bees for only a few weeks each year. Urban gardens, on the other hand, contain a wide variety of flowering plants that bloom at different times, so bees have a continuous supply of nectar from spring right through to autumn.

However, cities create problems too. The biggest threat is not air pollution, as is often assumed, but a lack of nesting sites. Most wild bee species don't live in hives at all. Around seventy per cent of them nest in the ground, and paved surfaces leave them nowhere to dig. Some councils have responded by leaving patches of bare soil in parks, and the early results have been encouraging.

Another issue is artificial light. Street lighting at night disrupts the behaviour of moths and other nocturnal pollinators, which means that some plants are less likely to be fertilised.

Finally, I'd like to mention the role of ordinary residents. One very simple step is to reduce how often lawns are mown. Cutting the grass once a month rather than once a week allows plants such as clover and dandelions to flower. In one study, this change increased the number of bees visiting gardens by around thirty per cent.`,
    questions: [
      { id: 'q1', type: 'gap', group: 'Questions 1–6: Bees in urban areas – lecture notes', prompt: 'Farmland: often a single ______ over a huge area' },
      { id: 'q2', type: 'gap', prompt: 'Urban gardens: nectar available from spring to ______' },
      { id: 'q3', type: 'gap', prompt: 'Main threat in cities: lack of ______ sites' },
      { id: 'q4', type: 'gap', prompt: 'About ______ % of wild bee species nest in the ground' },
      { id: 'q5', type: 'gap', prompt: 'Artificial ______ affects nocturnal pollinators' },
      { id: 'q6', type: 'gap', prompt: 'Mowing lawns once a ______ increases bee visits by about 30%' }
    ],
    answerKey: { q1: 'crop', q2: 'autumn|fall', q3: 'nesting', q4: '70|seventy', q5: 'light|lighting', q6: 'month' },
    explanations: {
      q3: 'Tuzak: “not air pollution, as is often assumed” → hava kirliliği cevap değil.',
      q4: 'Sayı tuzağı: 30% daha sonra farklı bir bilgi için geçiyor.',
      q6: '“once a month rather than once a week” → week reddedilen seçenek.'
    }
  }
];

const WRITING_PROMPTS = [
  { id: 'wt1-a', task: 1, title: 'Line graph · Commuting by transport mode',
    prompt: 'The table below shows the percentage of commuters in a European city who used four modes of transport between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    table: { head: ['Mode', '2000', '2005', '2010', '2015', '2020'], rows: [['Car', '58%', '55%', '49%', '41%', '34%'], ['Bus', '22%', '21%', '20%', '19%', '17%'], ['Bicycle', '6%', '9%', '14%', '21%', '28%'], ['Train', '14%', '15%', '17%', '19%', '21%']] } },
  { id: 'wt1-b', task: 1, title: 'Pie charts · Household energy use',
    prompt: 'The pie charts compare how energy was used in an average household in one country in 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    table: { head: ['Use', '1990', '2020'], rows: [['Heating', '52%', '38%'], ['Water heating', '21%', '18%'], ['Appliances & electronics', '13%', '29%'], ['Lighting', '9%', '5%'], ['Cooking', '5%', '10%']] } },
  { id: 'wt1-c', task: 1, title: 'Process · Making recycled paper',
    prompt: 'The diagram illustrates the process of recycling paper. Summarise the information by selecting and reporting the main features.',
    steps: ['Used paper collected from homes and offices', 'Sorted by grade at recycling plant', 'Mixed with water and chemicals to make pulp', 'Pulp screened to remove staples and plastic', 'Ink removed (de-inking) by air bubbles', 'Pulp pressed through rollers to remove water', 'Dried and wound onto large reels', 'Cut and delivered to manufacturers'] },
  { id: 'wt2-a', task: 2, title: 'Opinion · Free university education',
    prompt: 'Some people believe that university education should be free for all students, regardless of their financial background. To what extent do you agree or disagree?' },
  { id: 'wt2-b', task: 2, title: 'Discussion · Working from home',
    prompt: 'Some people think that working from home benefits both employees and employers, while others believe it has more negative effects. Discuss both views and give your own opinion.' },
  { id: 'wt2-c', task: 2, title: 'Advantages/Disadvantages · Tourism',
    prompt: 'International tourism has grown rapidly in recent decades. Do the advantages of this development outweigh the disadvantages?' },
  { id: 'wt2-d', task: 2, title: 'Problem/Solution · Urban traffic',
    prompt: 'Traffic congestion is becoming a serious problem in many major cities. What are the causes of this problem, and what measures could be taken to solve it?' },
  { id: 'wt2-e', task: 2, title: 'Two-part · Living alone',
    prompt: 'In many countries, an increasing number of people are choosing to live alone. Why is this happening? Is this a positive or negative development?' },
  { id: 'wt2-f', task: 2, title: 'Opinion · Technology and children',
    prompt: 'Children today spend too much time on electronic devices, and parents should strictly limit their screen time. To what extent do you agree or disagree?' }
];

const RUBRIC = {
  1: [
    'Giriş, sorunun paraphrase’ı (kopyalama yok)',
    '“Overall” ile başlayan, veri içermeyen net bir overview var',
    'Veriler 2 mantıklı gruba ayrılmış (2 body paragrafı)',
    'Ana özellikler somut sayılarla destekleniyor',
    'Karşılaştırma yapılmış (than, whereas, respectively)',
    'Doğru zaman kipi (geçmiş / şimdiki / tahmin)',
    'Trend kelimelerinde çeşitlilik (tekrar yok)',
    'Kişisel yorum veya sonuç paragrafı yok',
    'En az 150 kelime'
  ],
  2: [
    'Soru tipi doğru belirlendi, tüm kısımlar cevaplandı',
    'Girişte net bir thesis/görüş var',
    'Her body paragrafının tek bir ana fikri ve topic sentence’ı var',
    'Fikirler açıklama ve örnekle geliştirildi',
    'Görüş baştan sona tutarlı',
    'Bağlaçlar doğal, mekanik değil; referans kelimeleri kullanıldı',
    'En az 3 farklı karmaşık yapı (relative, conditional, passive)',
    'Konuya özgü collocation’lar kullanıldı',
    'Sonuç paragrafı yeni fikir içermiyor',
    'En az 250 kelime'
  ]
};

const SPEAKING = {
  part1: [
    { topic: 'Work or studies', qs: ['Do you work or are you a student?', 'Why did you choose that job / subject?', 'What do you find most challenging about it?', 'Would you like to change your job or subject in the future?'] },
    { topic: 'Hometown', qs: ['Where is your hometown?', 'What do you like most about it?', 'Has it changed much since you were a child?', 'Would you recommend it to tourists? Why?'] },
    { topic: 'Reading', qs: ['Do you enjoy reading?', 'What kinds of books did you read as a child?', 'Do you prefer printed books or e-books?', 'Do you think people read less nowadays?'] },
    { topic: 'Weather', qs: ['What’s the weather like where you live?', 'What is your favourite season?', 'Does the weather affect your mood?', 'Would you like to live somewhere with a different climate?'] },
    { topic: 'Technology', qs: ['How often do you use your phone?', 'Which app do you use the most?', 'Has technology changed the way you study?', 'Is there any technology you could not live without?'] },
    { topic: 'Food', qs: ['What is your favourite food?', 'Do you prefer eating at home or eating out?', 'Can you cook?', 'Has your diet changed in recent years?'] }
  ],
  cards: [
    { id: 'c1', title: 'Describe a book you read that you found useful.', points: ['what the book was', 'when and why you read it', 'what you learned from it', 'and explain why you found it useful.'],
      part3: ['Why do some people prefer non-fiction to fiction?', 'Should schools encourage children to read more for pleasure?', 'Will printed books disappear in the future?', 'How has the internet changed the way people learn?'] },
    { id: 'c2', title: 'Describe a place you visited that left a strong impression on you.', points: ['where it was', 'when you went there', 'what you did there', 'and explain why it impressed you.'],
      part3: ['Why do people like to travel to new places?', 'What are the effects of tourism on local communities?', 'Is it better to travel alone or with others?', 'How might travel change in the next twenty years?'] },
    { id: 'c3', title: 'Describe a skill you would like to learn.', points: ['what the skill is', 'how you would learn it', 'how long it would take', 'and explain why you want to learn it.'],
      part3: ['Which skills are most important for young people today?', 'Is it better to learn skills from a teacher or online?', 'Do older people find it harder to learn new skills?', 'Should schools teach more practical skills?'] },
    { id: 'c4', title: 'Describe a person who has had an important influence on your life.', points: ['who the person is', 'how you know them', 'what they have done', 'and explain why they have influenced you.'],
      part3: ['Who has more influence on children: parents or friends?', 'Do celebrities have a positive influence on young people?', 'What qualities make a good role model?', 'Has the role of teachers changed in recent years?'] },
    { id: 'c5', title: 'Describe a time when you had to make an important decision.', points: ['what the decision was', 'when you made it', 'how you made it', 'and explain how you felt about it afterwards.'],
      part3: ['Why do some people find it hard to make decisions?', 'Should young people make important decisions on their own?', 'Do people make better decisions when they are older?', 'How do governments make decisions that affect many people?'] },
    { id: 'c6', title: 'Describe a piece of technology you find difficult to use.', points: ['what it is', 'when you got it', 'what you use it for', 'and explain why you find it difficult to use.'],
      part3: ['Why do older people sometimes struggle with technology?', 'Has technology made our lives more complicated?', 'Should companies make products simpler?', 'What technology will be most important in the future?'] }
  ]
};

const SEED_VOCAB = [
  { w: 'mitigate', def: 'hafifletmek, etkisini azaltmak', ex: 'Planting trees can help mitigate the effects of urban heat.', tag: 'writing', st: 'learning' },
  { w: 'resilient', def: 'dayanıklı, çabuk toparlanan', ex: 'Urban farming is part of a more resilient food system.', tag: 'reading', st: 'new' },
  { w: 'fluctuate', def: 'dalgalanmak', ex: 'Oil prices fluctuated between $60 and $80.', tag: 'writing', st: 'mastered' },
  { w: 'consolidate', def: 'pekiştirmek, sağlamlaştırmak', ex: 'Sleep helps to consolidate new memories.', tag: 'reading', st: 'new' },
  { w: 'detrimental', def: 'zararlı', ex: 'Excessive screen time can be detrimental to children’s sleep.', tag: 'writing', st: 'learning' },
  { w: 'compulsory', def: 'zorunlu', ex: 'The induction session is compulsory.', tag: 'listening', st: 'mastered' },
  { w: 'waive', def: '(ücret, hak) feragat etmek, almamak', ex: 'The joining fee is waived for annual members.', tag: 'listening', st: 'new' },
  { w: 'plummet', def: 'aniden düşmek, çakılmak', ex: 'Sales plummeted after the scandal.', tag: 'writing', st: 'learning' },
  { w: 'perverse', def: 'mantığa aykırı, ters', ex: 'It seems perverse to cut short sleep in order to learn more.', tag: 'reading', st: 'new' },
  { w: 'take up (a hobby)', def: 'bir uğraşa başlamak', ex: 'I took up running last year.', tag: 'speaking', st: 'mastered' },
  { w: 'whereas', def: '-iken, oysa', ex: 'Car use fell, whereas cycling almost tripled.', tag: 'writing', st: 'mastered' },
  { w: 'disposable income', def: 'harcanabilir gelir', ex: 'Young people have less disposable income than before.', tag: 'writing', st: 'new' },
  { w: 'off the top of my head', def: 'hemen aklıma gelen, düşünmeden', ex: 'Off the top of my head, I’d say about twenty.', tag: 'speaking', st: 'learning' },
  { w: 'negligible', def: 'önemsiz, ihmal edilebilir', ex: 'Only a negligible proportion of Indians were online in 2000.', tag: 'writing', st: 'new' }
];

/* ---------------- Band tabloları ---------------- */
const LISTENING_BANDS = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
const READING_BANDS = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
const toBand = (raw, table) => { for (const [min, b] of table) if (raw >= min) return b; return 0; };
const scaleTo40 = (correct, total) => total ? Math.round((correct / total) * 40) : 0;
const roundOverall = (avg) => Math.round(avg * 2) / 2;

/* ---------------- JSON şeması ve LLM prompt'u ---------------- */
const SCHEMA_DOC = `{
  "type": "reading" | "listening" | "vocabulary" | "study_note",
  "id": "benzersiz-kimlik",          // zorunlu, küçük harf ve tire
  "title": "Başlık",                  // zorunlu
  "content": "...",                   // reading: pasaj metni (paragraflar boş satırla ayrılır)
                                      // listening: transkript (isteğe bağlı, TTS ile okunabilir)
                                      // study_note: konu anlatımı metni
  "section": "writing" | "reading" | "listening" | "speaking" | "grammar", // study_note için
  "instructions": "Write ONE WORD ONLY", // reading/listening için isteğe bağlı
  "questions": [                      // reading ve listening için zorunlu
    { "id": "q1", "type": "tfng" | "ynng" | "mcq" | "gap" | "match",
      "prompt": "Soru metni (boşluk için ______)",
      "options": ["A seçeneği", "B seçeneği"],   // mcq ve match için
      "group": "Questions 1–5: ..."              // isteğe bağlı grup başlığı
    }
  ],
  "answerKey": { "q1": "TRUE", "q2": "B", "q3": "fine mist|mist" },  // '|' = kabul edilen alternatifler
  "explanations": { "q1": "Açıklama..." },   // isteğe bağlı
  "items": [                          // vocabulary için zorunlu
    { "w": "mitigate", "def": "hafifletmek", "ex": "Örnek cümle", "tag": "writing" }
  ]
}`;

const SCHEMA_EXAMPLE = `[
  {
    "type": "reading",
    "id": "rd-coral-reefs",
    "title": "Coral Reefs Under Pressure",
    "content": "A. Coral reefs cover less than one per cent of the ocean floor, yet they support about a quarter of all marine species.\\n\\nB. Rising sea temperatures cause corals to expel the algae living in their tissues, a process known as bleaching.",
    "questions": [
      { "id": "q1", "type": "tfng", "group": "Questions 1–2: TRUE / FALSE / NOT GIVEN", "prompt": "Coral reefs cover a large part of the ocean floor." },
      { "id": "q2", "type": "gap", "prompt": "The loss of algae from coral is called ______." }
    ],
    "answerKey": { "q1": "FALSE", "q2": "bleaching" },
    "explanations": { "q1": "Paragraf A: less than one per cent." }
  },
  {
    "type": "vocabulary",
    "id": "voc-environment-1",
    "title": "Environment set 1",
    "items": [
      { "w": "deplete", "def": "tüketmek, azaltmak", "ex": "Overfishing has depleted fish stocks.", "tag": "writing" }
    ]
  },
  {
    "type": "study_note",
    "id": "note-cohesion",
    "title": "Cohesion: referencing",
    "section": "writing",
    "content": "Use this/these + noun to refer back to an idea..."
  }
]`;

const LLM_PROMPT = `Sen deneyimli bir IELTS Academic sınav hazırlayıcısısın. Aşağıdaki JSON şemasına BİREBİR uyan içerik üret. Yalnızca geçerli JSON döndür (açıklama, markdown veya kod bloğu yok). Birden fazla öğe üretirsen bir dizi (array) döndür.

ŞEMA:
${'{SCHEMA}'}

KURALLAR:
- "type" yalnızca "reading", "listening", "vocabulary" veya "study_note" olabilir.
- Her öğenin benzersiz, küçük harfli ve tireli bir "id" değeri olsun.
- reading: 650–800 kelimelik, paragrafları A, B, C… diye başlayan özgün akademik bir pasaj yaz ("content", paragraflar arasında \\n\\n). 13 soru üret: 5 tfng veya ynng, 3 mcq (4 seçenek), 3 gap, 2 match (options: paragraf harfleri).
- listening: Part 1–4 tarzında özgün bir transkript ("content") ve 10 gap/mcq soru yaz; konuşmacı düzeltmeleri ve dikkat dağıtıcılar içersin.
- tfng cevapları: "TRUE" | "FALSE" | "NOT GIVEN"; ynng cevapları: "YES" | "NO" | "NOT GIVEN"; mcq cevapları seçenek harfidir ("A"–"D"); match cevapları seçenek değerinin kendisidir.
- gap cevaplarında kabul edilebilir alternatifleri "|" ile ayır ("14|fourteenth").
- Her soru için "explanations" alanında Türkçe, metinden alıntılı kısa bir açıklama ver.
- vocabulary: "items" dizisinde 15 akademik kelime; "def" Türkçe anlam, "ex" İngilizce örnek cümle, "tag" writing/reading/listening/speaking/general.
- study_note: "section" alanı writing/reading/listening/speaking/grammar olsun; "content" Türkçe anlatım + İngilizce örnekler içersin.

İSTEK: [Buraya konuyu ve seviyeyi yaz, ör. "Band 7 seviyesinde, çevre konulu 1 reading pasajı ve 15 kelimelik vocabulary seti"]`;

/* =========================================================
   YARDIMCILAR VE KALICI DEPOLAMA
   ========================================================= */
const STORE_KEY = 'ielts-desk-v1';
const pad = (n) => String(n).padStart(2, '0');
const dateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => dateStr(new Date());
const parseLocal = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dateStr(d); };
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const fmtDate = (s) => { try { return parseLocal(s).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return s; } };
const fmtBand = (b) => (b == null || isNaN(b)) ? '–' : Number(b).toFixed(1);
const wordCount = (t) => (t.trim().match(/\S+/g) || []).length;
const fmtTime = (s) => { const neg = s < 0; s = Math.abs(s); return `${neg ? '-' : ''}${pad(Math.floor(s / 60))}:${pad(s % 60)}`; };
const norm = (s) => String(s ?? '').trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').replace(/[.,;:!?]+$/, '');
const isCorrect = (given, key) => {
  if (key == null) return false;
  const g = norm(given);
  if (!g) return false;
  return String(key).split('|').some(k => norm(k) === g || norm(k).replace(/\s/g, '') === g.replace(/\s/g, ''));
};
const firstKey = (key) => String(key ?? '').split('|')[0];

const DEFAULT_TASKS = [
  '1 Reading pasajı çöz (20 dk)',
  'Listening: 1 bölüm + transkript analizi',
  '15 kelimeyi flashcard ile tekrar et',
  'Writing Task 2: 1 plan + giriş paragrafı',
  'Speaking Part 2: 1 cue card kaydı'
];

const makeInitial = () => ({
  version: 1,
  profile: { targetBand: 7, examDate: addDays(60) },
  completed: {},
  mocks: [
    { id: uid(), date: addDays(-42), L: 6, R: 6.5, W: 5.5, S: 6, sample: true },
    { id: uid(), date: addDays(-28), L: 6.5, R: 6.5, W: 6, S: 6, sample: true },
    { id: uid(), date: addDays(-14), L: 7, R: 6.5, W: 6, S: 6.5, sample: true },
    { id: uid(), date: addDays(-3), L: 7, R: 7, W: 6.5, S: 6.5, sample: true }
  ],
  vocab: SEED_VOCAB.map(v => ({ id: uid(), ...v, added: todayStr() })),
  drafts: [],
  tasks: { date: todayStr(), items: DEFAULT_TASKS.map(t => ({ id: uid(), text: t, done: false })) },
  custom: [],
  practiceLog: []
});

const loadData = () => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return { ...makeInitial(), ...JSON.parse(raw) };
  } catch (e) { /* localStorage kullanılamıyor */ }
  return makeInitial();
};

const overallOf = (m) => roundOverall((Number(m.L) + Number(m.R) + Number(m.W) + Number(m.S)) / 4);

/* İkon sarmalayıcı: eksik ikon olursa Circle gösterir */
const Ic = ({ n, size = 18, className = '', ...p }) => { const C = L[n] || L.Circle; return C ? <C size={size} className={className} strokeWidth={2} {...p} /> : null; };

/* Ortak UI parçaları */
const Btn = ({ children, kind = 'ghost', className = '', ...p }) => {
  const k = {
    primary: 'bg-accent text-white border-accent hover:brightness-110',
    ink: 'bg-ink text-bg border-ink hover:opacity-90',
    ghost: 'bg-card text-ink border-line hover:bg-soft',
    soft: 'bg-soft text-ink border-transparent hover:border-line',
    danger: 'bg-card text-bad border-line hover:bg-accentsoft'
  }[kind];
  return <button type="button" className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border text-[15px] font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed ${k} ${className}`} {...p}>{children}</button>;
};
const Card = ({ children, className = '' }) => <section className={`bg-card border border-line rounded-xl ${className}`}>{children}</section>;
const H2 = ({ children, className = '' }) => <h2 className={`font-display font-extrabold text-[26px] sm:text-[30px] ${className}`}>{children}</h2>;
const Label = ({ children, htmlFor }) => <label htmlFor={htmlFor} className="block text-[13px] font-semibold text-mute mb-1">{children}</label>;
const Input = (p) => <input {...p} className={`w-full min-h-[44px] px-3 rounded-lg border border-line bg-card text-ink ${p.className || ''}`} />;
const Select = ({ children, ...p }) => <select {...p} className={`min-h-[44px] px-3 rounded-lg border border-line bg-card text-ink ${p.className || ''}`}>{children}</select>;
const Pill = ({ children, tone = 'soft' }) => {
  const t = { soft: 'bg-soft text-mute', accent: 'bg-accentsoft text-accent', ok: 'bg-oksoft text-ok', hl: 'bg-hl text-ink' }[tone];
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[13px] font-semibold whitespace-nowrap ${t}`}>{children}</span>;
};
const Empty = ({ icon = 'Inbox', children }) => (
  <div className="flex flex-col items-center text-center gap-2 py-10 px-4 text-mute"><Ic n={icon} size={28} /><div className="max-w-sm">{children}</div></div>
);

/* Kopyalama: clipboard API, olmazsa textarea seçimi */
const copyText = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e2) { return false; }
  }
};

/* Geri sayım sayacı hook'u */
const useTimer = (initialSec) => {
  const [total, setTotal] = useState(initialSec);
  const [left, setLeft] = useState(initialSec);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft(l => l - 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  const reset = (sec = total) => { setRunning(false); setTotal(sec); setLeft(sec); };
  return { left, total, running, start: () => setRunning(true), pause: () => setRunning(false), reset, setTotal };
};

const TimerBar = ({ timer, label }) => {
  const pct = Math.max(0, Math.min(100, (timer.left / timer.total) * 100));
  const over = timer.left < 0;
  const low = !over && timer.left <= 120;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={`flex items-center gap-2 font-display font-extrabold text-[30px] tabular-nums ${over ? 'text-bad' : low ? 'text-accent' : ''}`}>
        <Ic n="Timer" size={22} />{fmtTime(timer.left)}
      </div>
      <div className="flex gap-2">
        {timer.running
          ? <Btn onClick={timer.pause}><Ic n="Pause" />Duraklat</Btn>
          : <Btn kind="ink" onClick={timer.start}><Ic n="Play" />{timer.left === timer.total ? 'Başlat' : 'Devam'}</Btn>}
        <Btn onClick={() => timer.reset()} aria-label="Sayacı sıfırla"><Ic n="RotateCcw" /></Btn>
      </div>
      <div className="flex-1 min-w-[120px]">
        <div className="text-[13px] text-mute mb-1">{over ? 'Süre doldu — sınavda kalem bırakılır' : label}</div>
        <div className="h-2 rounded-full bg-soft overflow-hidden"><div className={`h-full ${over ? 'bg-bad' : 'bg-accent'}`} style={{ width: `${over ? 100 : pct}%` }} /></div>
      </div>
    </div>
  );
};

/* =========================================================
   DASHBOARD
   ========================================================= */
const ScoreChart = ({ mocks, target }) => {
  const box = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || 600));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const data = [...mocks].sort((a, b) => a.date.localeCompare(b.date)).slice(-10);
  const H = 260, ml = 34, mr = 20, mt = 22, mb = 34;
  const iw = Math.max(10, w - ml - mr), ih = H - mt - mb;
  const vals = data.map(overallOf);
  const lo = Math.max(0, Math.floor(Math.min(target, ...vals, 9) - 1)), hi = 9;
  const x = (i) => ml + (data.length <= 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (v) => mt + ih - ((v - lo) / (hi - lo)) * ih;
  const ticks = []; for (let v = lo; v <= hi; v += 1) ticks.push(v);
  const narrow = w < 520;
  const path = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ');
  const area = vals.length ? `${path} L${x(vals.length - 1)},${mt + ih} L${x(0)},${mt + ih} Z` : '';
  return (
    <div ref={box} className="w-full">
      {data.length === 0 ? <Empty icon="LineChart">Henüz deneme skoru yok. Aşağıdan ilk denemeni ekle.</Empty> : (
        <svg width={w} height={H} role="img" aria-label="Deneme sınavı genel band skorları">
          {ticks.map(v => (
            <g key={v}>
              <line x1={ml} x2={ml + iw} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeWidth="1" />
              <text x={ml - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill="var(--mute)">{v}</text>
            </g>
          ))}
          <line x1={ml} x2={ml + iw} y1={y(target)} y2={y(target)} stroke="var(--ink)" strokeDasharray="5 5" strokeWidth="1.5" />
          <text x={ml + 6} y={y(target) - 7} textAnchor="start" fontSize="13" fontWeight="600" fill="var(--ink)" style={{ paintOrder: 'stroke', stroke: 'var(--card)', strokeWidth: 4 }}>Hedef {fmtBand(target)}</text>
          <path d={area} fill="var(--accent)" opacity="0.10" />
          <path d={path} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" />
          {vals.map((v, i) => (
            <g key={i}>
              <circle cx={x(i)} cy={y(v)} r="5" fill="var(--card)" stroke="var(--accent)" strokeWidth="3" />
              <text x={x(i)} y={y(v) - 11} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)" style={{ paintOrder: 'stroke', stroke: 'var(--card)', strokeWidth: 4 }}>{fmtBand(v)}</text>
              {(!narrow || i % 2 === 0 || i === vals.length - 1) && (
                <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="13" fill="var(--mute)">{parseLocal(data[i].date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}</text>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

const Dashboard = ({ data, update, go, toast }) => {
  const { profile, mocks, tasks } = data;
  const sorted = [...mocks].sort((a, b) => b.date.localeCompare(a.date));
  const last3 = sorted.slice(0, 3);
  const avg = last3.length ? last3.reduce((s, m) => s + overallOf(m), 0) / last3.length : null;
  const avgRounded = avg == null ? null : roundOverall(avg);
  const daysLeft = Math.ceil((parseLocal(profile.examDate) - parseLocal(todayStr())) / 86400000);
  const gap = avgRounded == null ? null : profile.targetBand - avgRounded;
  const skillAvg = (k) => last3.length ? last3.reduce((s, m) => s + Number(m[k]), 0) / last3.length : null;
  const skills = [['L', 'Listening'], ['R', 'Reading'], ['W', 'Writing'], ['S', 'Speaking']];
  const weakest = last3.length ? skills.reduce((a, b) => skillAvg(a[0]) <= skillAvg(b[0]) ? a : b) : null;

  const allTopics = [...STUDY_TOPICS, ...data.custom.filter(c => c.type === 'study_note').map(c => ({ ...c, section: c.section || 'writing' }))];
  const sectionProgress = SECTIONS.map(s => {
    const list = allTopics.filter(t => t.section === s.id);
    const done = list.filter(t => data.completed[t.id]).length;
    return { ...s, done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  });
  const totalDone = sectionProgress.reduce((a, s) => a + s.done, 0), totalAll = sectionProgress.reduce((a, s) => a + s.total, 0);

  const [newTask, setNewTask] = useState('');
  const [mock, setMock] = useState({ date: todayStr(), L: 6.5, R: 6.5, W: 6, S: 6 });
  const bandOpts = []; for (let b = 9; b >= 1; b -= 0.5) bandOpts.push(b);
  const doneCount = tasks.items.filter(t => t.done).length;

  const toggleTask = (id) => update(d => ({ ...d, tasks: { ...d.tasks, items: d.tasks.items.map(t => t.id === id ? { ...t, done: !t.done } : t) } }));
  const delTask = (id) => update(d => ({ ...d, tasks: { ...d.tasks, items: d.tasks.items.filter(t => t.id !== id) } }));
  const addTask = (e) => { e.preventDefault(); if (!newTask.trim()) return; update(d => ({ ...d, tasks: { ...d.tasks, items: [...d.tasks.items, { id: uid(), text: newTask.trim(), done: false }] } })); setNewTask(''); };
  const addMock = (e) => { e.preventDefault(); update(d => ({ ...d, mocks: [...d.mocks, { id: uid(), ...mock }] })); toast(`Deneme eklendi · Genel ${fmtBand(overallOf(mock))}`); };
  const delMock = (id) => update(d => ({ ...d, mocks: d.mocks.filter(m => m.id !== id) }));
  const clearSamples = () => update(d => ({ ...d, mocks: d.mocks.filter(m => !m.sample) }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-extrabold text-[36px] sm:text-[46px]">
            {avgRounded == null ? 'İlk denemeni ekleyerek başla' : gap <= 0 ? `Hedef band ${fmtBand(profile.targetBand)} yakalandı` : `Hedefe ${fmtBand(gap)} band kaldı`}
          </h1>
          <p className="text-mute mt-1">{weakest ? `En zayıf beceri: ${weakest[1]} (${fmtBand(roundOverall(skillAvg(weakest[0])))}). Bugünkü çalışmanı buraya ağırlık vererek planla.` : 'Hedef band ve sınav tarihini girerek planını oluştur.'}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="p-4">
          <Label htmlFor="target">Hedef band</Label>
          <Select id="target" value={profile.targetBand} onChange={e => update(d => ({ ...d, profile: { ...d.profile, targetBand: Number(e.target.value) } }))} className="w-full font-display font-extrabold text-[24px]">
            {bandOpts.map(b => <option key={b} value={b}>{fmtBand(b)}</option>)}
          </Select>
        </Card>
        <Card className="p-4">
          <div className="text-[13px] font-semibold text-mute mb-1">Mevcut ortalama</div>
          <div className="font-display font-extrabold text-[40px] leading-none text-accent">{fmtBand(avgRounded)}</div>
          <div className="text-[13px] text-mute mt-1">Son {last3.length || 0} denemenin ortalaması</div>
        </Card>
        <Card className="p-4">
          <Label htmlFor="examdate">Sınav tarihi</Label>
          <Input id="examdate" type="date" value={profile.examDate} onChange={e => update(d => ({ ...d, profile: { ...d.profile, examDate: e.target.value } }))} />
          <div className="mt-2 font-display font-extrabold text-[22px] leading-none whitespace-nowrap">{daysLeft >= 0 ? `${daysLeft} gün kaldı` : 'Sınav tarihi geçti'}</div>
        </Card>
        <Card className="p-4">
          <div className="text-[13px] font-semibold text-mute mb-1">Bugünkü görevler</div>
          <div className="font-display font-extrabold text-[40px] leading-none">{doneCount}<span className="text-mute text-[24px]">/{tasks.items.length}</span></div>
          <div className="h-2 mt-3 rounded-full bg-soft overflow-hidden"><div className="h-full bg-ok" style={{ width: `${tasks.items.length ? doneCount / tasks.items.length * 100 : 0}%` }} /></div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-5">
        <Card className="p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h3 className="font-display font-extrabold text-[22px]">Deneme skorları (genel band)</h3>
            {mocks.some(m => m.sample) && <button className="text-[13px] text-mute underline min-h-[32px]" onClick={clearSamples}>Örnek skorları sil</button>}
          </div>
          <ScoreChart mocks={mocks} target={profile.targetBand} />
          {mocks.some(m => m.sample) && <p className="text-[13px] text-mute mt-1">Grafikteki ilk 4 skor örnek veridir; kendi denemelerini ekledikçe silebilirsin.</p>}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {skills.map(([k, n]) => (
              <div key={k} className="bg-soft rounded-lg p-2 text-center">
                <div className="text-[13px] text-mute">{n}</div>
                <div className={`font-display font-extrabold text-[24px] ${weakest && weakest[0] === k ? 'text-accent' : ''}`}>{fmtBand(skillAvg(k) == null ? null : roundOverall(skillAvg(k)))}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4 sm:p-5 flex flex-col">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-[22px]">Günlük görevler</h3>
            <span className="text-[13px] text-mute">{fmtDate(tasks.date)} · her gün sıfırlanır</span>
          </div>
          <ul className="space-y-1 flex-1">
            {tasks.items.map(t => (
              <li key={t.id} className="flex items-center gap-2 group">
                <button onClick={() => toggleTask(t.id)} className="flex items-center gap-3 flex-1 text-left min-h-[44px] px-2 rounded-lg hover:bg-soft" aria-pressed={t.done}>
                  <Ic n={t.done ? 'CheckCircle2' : 'Circle'} size={22} className={t.done ? 'text-ok' : 'text-mute'} />
                  <span className={t.done ? 'line-through text-mute' : ''}>{t.text}</span>
                </button>
                <button onClick={() => delTask(t.id)} aria-label="Görevi sil" className="p-2 text-mute hover:text-bad min-h-[44px]"><Ic n="X" size={16} /></button>
              </li>
            ))}
            {!tasks.items.length && <li className="text-mute text-[15px] py-3">Görev listesi boş.</li>}
          </ul>
          <form onSubmit={addTask} className="flex gap-2 mt-3">
            <Input id="newtask" placeholder="Yeni görev ekle" value={newTask} onChange={e => setNewTask(e.target.value)} />
            <Btn kind="ink" type="submit" aria-label="Görev ekle"><Ic n="Plus" /></Btn>
          </form>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-[22px]">Bölüm bazlı ilerleme</h3>
            <span className="text-[13px] text-mute whitespace-nowrap">{totalDone}/{totalAll} konu</span>
          </div>
          <div className="space-y-3">
            {sectionProgress.map(s => (
              <button key={s.id} onClick={() => go('study', s.id)} className="w-full text-left grid grid-cols-[110px_minmax(0,1fr)_auto] items-center gap-3 min-h-[36px] hover:opacity-80">
                <span className="flex items-center gap-2 font-semibold"><Ic n={s.icon} size={16} />{s.name}</span>
                <span className="h-3 rounded-full bg-soft overflow-hidden"><span className="block h-full bg-ink" style={{ width: `${s.pct}%` }} /></span>
                <span className="text-[14px] tabular-nums text-mute whitespace-nowrap">{s.done}/{s.total}</span>
              </button>
            ))}
          </div>
          {data.practiceLog.length > 0 && (
            <div className="mt-5">
              <div className="text-[13px] font-semibold text-mute mb-2">Son pratikler</div>
              <ul className="divide-y divide-line">
                {data.practiceLog.slice(-5).reverse().map(p => (
                  <li key={p.id} className="flex items-center justify-between gap-2 py-2 text-[15px]">
                    <span className="flex items-center gap-2 truncate"><Ic n={p.kind === 'reading' ? 'BookOpen' : 'Headphones'} size={16} /><span className="truncate">{p.title}</span></span>
                    <span className="whitespace-nowrap tabular-nums">{p.correct}/{p.total} · <b>{fmtBand(p.band)}</b></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        <Card className="p-4 sm:p-5">
          <h3 className="font-display font-extrabold text-[22px] mb-3">Deneme skoru ekle</h3>
          <form onSubmit={addMock} className="grid grid-cols-2 sm:grid-cols-5 gap-2 items-end">
            <div className="col-span-2 sm:col-span-1"><Label htmlFor="mdate">Tarih</Label><Input id="mdate" type="date" value={mock.date} onChange={e => setMock({ ...mock, date: e.target.value })} /></div>
            {skills.map(([k, n]) => (
              <div key={k}><Label htmlFor={`m${k}`}>{n}</Label>
                <Select id={`m${k}`} className="w-full" value={mock[k]} onChange={e => setMock({ ...mock, [k]: Number(e.target.value) })}>{bandOpts.map(b => <option key={b} value={b}>{fmtBand(b)}</option>)}</Select>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-5 flex flex-wrap items-center justify-between gap-2 mt-1">
              <span className="text-[15px]">Genel band (IELTS yuvarlama): <b className="font-display text-[22px]">{fmtBand(overallOf(mock))}</b></span>
              <Btn kind="primary" type="submit"><Ic n="Plus" />Ekle</Btn>
            </div>
          </form>
          <div className="scroll mt-4">
            <table className="w-full text-[14px]">
              <thead><tr className="text-mute text-left"><th className="py-1 font-semibold">Tarih</th><th className="text-right">L</th><th className="text-right">R</th><th className="text-right">W</th><th className="text-right">S</th><th className="text-right">Genel</th><th></th></tr></thead>
              <tbody>
                {sorted.map(m => (
                  <tr key={m.id} className="border-t border-line">
                    <td className="py-1.5 whitespace-nowrap">{fmtDate(m.date)} {m.sample && <span className="text-mute text-[13px]">(örnek)</span>}</td>
                    <td className="text-right tabular-nums">{fmtBand(m.L)}</td><td className="text-right tabular-nums">{fmtBand(m.R)}</td>
                    <td className="text-right tabular-nums">{fmtBand(m.W)}</td><td className="text-right tabular-nums">{fmtBand(m.S)}</td>
                    <td className="text-right tabular-nums font-bold">{fmtBand(overallOf(m))}</td>
                    <td className="text-right"><button aria-label="Denemeyi sil" onClick={() => delMock(m.id)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={15} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* =========================================================
   KONU ANLATIMI (Study Hub)
   ========================================================= */
const Block = ({ b }) => {
  switch (b.t) {
    case 'p': return <p className="leading-relaxed">{b.x}</p>;
    case 'ul': return <ul className="list-disc pl-5 space-y-1.5">{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
    case 'ol': return <ol className="list-decimal pl-5 space-y-1.5">{b.items.map((x, i) => <li key={i}>{x}</li>)}</ol>;
    case 'table': return (
      <div className="scroll border border-line rounded-lg"><table className="min-w-[520px]"><thead><tr className="bg-soft">{b.head.map((h, i) => <th key={i} className="font-semibold">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={j === 0 ? 'font-semibold' : ''}>{c}</td>)}</tr>)}</tbody></table></div>
    );
    case 'ex': return <ul className="space-y-1.5 border-l-4 border-ink pl-4">{b.items.map((x, i) => <li key={i} className="italic">{x}</li>)}</ul>;
    case 'tip': return <div className="flex gap-3 bg-oksoft rounded-lg p-3"><Ic n="Lightbulb" className="text-ok shrink-0 mt-0.5" /><div>{b.x}</div></div>;
    case 'warn': return <div className="flex gap-3 bg-accentsoft rounded-lg p-3"><Ic n="AlertTriangle" className="text-accent shrink-0 mt-0.5" /><div>{b.x}</div></div>;
    case 'model': return (
      <div className="border border-line rounded-lg overflow-hidden">
        <div className="bg-soft px-3 py-2 text-[14px] font-semibold flex items-center gap-2"><Ic n="FileText" size={16} />{b.title}</div>
        <div className="p-3 whitespace-pre-wrap leading-relaxed font-[Georgia,serif] text-[16px]">{b.x}</div>
      </div>
    );
    default: return null;
  }
};

const StudyHub = ({ data, update, initialSection }) => {
  const [section, setSection] = useState(initialSection || 'all');
  const [q, setQ] = useState('');
  const notes = data.custom.filter(c => c.type === 'study_note').map(c => ({ id: c.id, section: SECTIONS.some(s => s.id === c.section) ? c.section : 'writing', group: 'Eklenen notlar', title: c.title, summary: 'İçe aktarılan not', custom: true, content: c.content }));
  const all = [...STUDY_TOPICS, ...notes];
  const list = all.filter(t => (section === 'all' || t.section === section) && (!q || (t.title + ' ' + (t.summary || '')).toLowerCase().includes(q.toLowerCase())));
  const [openId, setOpenId] = useState(list[0]?.id);
  useEffect(() => { if (initialSection) setSection(initialSection); }, [initialSection]);
  useEffect(() => { if (!list.find(t => t.id === openId)) setOpenId(list[0]?.id); }, [section, q]);
  const topic = all.find(t => t.id === openId);
  const toggle = (id) => update(d => ({ ...d, completed: { ...d.completed, [id]: !d.completed[id] } }));
  const groups = [...new Set(list.map(t => t.group))];
  const idx = list.findIndex(t => t.id === openId);
  const detailRef = useRef(null);
  const open = (id) => { setOpenId(id); if (window.innerWidth < 1024 && detailRef.current) setTimeout(() => detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><H2>Konu Anlatımı</H2><p className="text-mute">{Object.values(data.completed).filter(Boolean).length} konu tamamlandı · {all.length} konu</p></div>
        <div className="relative w-full sm:w-72"><Ic n="Search" size={16} className="absolute left-3 top-[14px] text-mute" /><Input id="studysearch" placeholder="Konu ara" value={q} onChange={e => setQ(e.target.value)} className="pl-9" /></div>
      </div>
      <div className="scroll flex gap-2 pb-1">
        {[{ id: 'all', name: 'Tümü', icon: 'LayoutGrid' }, ...SECTIONS].map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} className={`flex-none flex items-center gap-2 min-h-[40px] px-3 rounded-full border text-[15px] font-semibold ${section === s.id ? 'bg-ink text-bg border-ink' : 'border-line bg-card hover:bg-soft'}`}><Ic n={s.icon} size={16} />{s.name}</button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[320px_minmax(0,1fr)] gap-5 items-start">
        <Card className="p-2 lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-110px)] overflow-auto">
          {!list.length && <Empty icon="Search">Eşleşen konu yok.</Empty>}
          {groups.map(g => (
            <div key={g} className="mb-2">
              <div className="px-3 pt-2 pb-1 text-[13px] font-semibold text-mute">{g}</div>
              {list.filter(t => t.group === g).map(t => (
                <button key={t.id} onClick={() => open(t.id)} className={`w-full flex items-start gap-2 text-left px-3 py-2.5 rounded-lg min-h-[44px] ${t.id === openId ? 'bg-accentsoft' : 'hover:bg-soft'}`}>
                  <Ic n={data.completed[t.id] ? 'CheckCircle2' : 'Circle'} size={18} className={`mt-0.5 shrink-0 ${data.completed[t.id] ? 'text-ok' : 'text-mute'}`} />
                  <span className={`text-[15px] leading-snug ${t.id === openId ? 'font-semibold' : ''}`}>{t.title}</span>
                </button>
              ))}
            </div>
          ))}
        </Card>
        <div ref={detailRef} className="scroll-mt-24">
          {topic ? (
            <Card className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-2"><Pill tone="accent">{topic.group}</Pill>{topic.custom && <Pill tone="hl">Eklenen</Pill>}</div>
              <h3 className="font-display font-extrabold text-[30px] sm:text-[36px] mb-2 [text-wrap:balance]">{topic.title}</h3>
              {topic.summary && !topic.custom && <p className="text-mute mb-4">{topic.summary}</p>}
              <div className="prose-study space-y-4 text-[16px]">
                {topic.custom ? <div className="whitespace-pre-wrap leading-relaxed">{topic.content}</div> : topic.blocks.map((b, i) => <Block key={i} b={b} />)}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-line">
                <Btn kind={data.completed[topic.id] ? 'soft' : 'primary'} onClick={() => toggle(topic.id)}>
                  <Ic n={data.completed[topic.id] ? 'RotateCcw' : 'Check'} />{data.completed[topic.id] ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı'}
                </Btn>
                <div className="flex gap-2">
                  <Btn disabled={idx <= 0} onClick={() => open(list[idx - 1].id)} aria-label="Önceki konu"><Ic n="ChevronLeft" /></Btn>
                  <Btn disabled={idx >= list.length - 1} onClick={() => open(list[idx + 1].id)}>Sonraki<Ic n="ChevronRight" /></Btn>
                </div>
              </div>
            </Card>
          ) : <Card><Empty icon="BookOpen">Soldan bir konu seç.</Empty></Card>}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   PRATİK LAB: ortak soru seti bileşeni
   ========================================================= */
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

const QuestionSet = ({ set, answers, setAnswers, checked }) => {
  const setA = (id, v) => !checked && setAnswers(a => ({ ...a, [id]: v }));
  return (
    <div className="space-y-4">
      {set.questions.map((q, i) => {
        const key = set.answerKey?.[q.id];
        const ok = checked && isCorrect(answers[q.id], key);
        const choice = (vals) => (
          <div className="flex flex-wrap gap-2 mt-2">
            {vals.map(v => (
              <button key={v} onClick={() => setA(q.id, v)} aria-pressed={answers[q.id] === v}
                className={`min-h-[40px] px-3 rounded-lg border text-[14px] font-semibold ${answers[q.id] === v ? 'bg-ink text-bg border-ink' : 'border-line bg-card hover:bg-soft'}`}>{v}</button>
            ))}
          </div>
        );
        return (
          <div key={q.id}>
            {q.group && <div className="font-semibold text-[14px] text-mute mb-2 mt-1">{q.group}</div>}
            <div className={`rounded-lg border p-3 ${checked ? (ok ? 'border-ok bg-oksoft' : 'border-bad bg-accentsoft') : 'border-line'}`}>
              <div className="flex gap-2">
                <span className="font-display font-extrabold text-[18px] w-7 shrink-0">{i + 1}</span>
                <div className="flex-1">
                  <div className="leading-snug">{q.prompt}</div>
                  {q.type === 'tfng' && choice(['TRUE', 'FALSE', 'NOT GIVEN'])}
                  {q.type === 'ynng' && choice(['YES', 'NO', 'NOT GIVEN'])}
                  {q.type === 'mcq' && (
                    <div className="mt-2 space-y-1">
                      {(q.options || []).map((o, k) => (
                        <button key={k} onClick={() => setA(q.id, LETTERS[k])} aria-pressed={answers[q.id] === LETTERS[k]}
                          className={`w-full flex items-start gap-2 text-left px-3 py-2 rounded-lg border min-h-[44px] ${answers[q.id] === LETTERS[k] ? 'border-ink bg-soft font-semibold' : 'border-transparent hover:bg-soft'}`}>
                          <span className="font-bold w-5">{LETTERS[k]}</span><span>{o}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {q.type === 'match' && (
                    <Select id={`ans-${set.id}-${q.id}`} className="mt-2" value={answers[q.id] || ''} disabled={checked} onChange={e => setA(q.id, e.target.value)}>
                      <option value="">Seç…</option>
                      {(q.options || []).map(o => <option key={o} value={o}>{o}</option>)}
                    </Select>
                  )}
                  {q.type === 'gap' && (
                    <Input id={`ans-${set.id}-${q.id}`} className="mt-2 max-w-xs" autoComplete="off" spellCheck={false} placeholder="Cevabın" value={answers[q.id] || ''} disabled={checked} onChange={e => setA(q.id, e.target.value)} />
                  )}
                  {checked && (
                    <div className="mt-2 text-[15px]">
                      <div className="flex items-center gap-2 font-semibold">
                        <Ic n={ok ? 'Check' : 'X'} size={16} className={ok ? 'text-ok' : 'text-bad'} />
                        {ok ? 'Doğru' : <>Doğru cevap: <span className="whitespace-nowrap">{String(key ?? '—').split('|').join(' / ')}</span>{answers[q.id] ? <span className="text-mute font-normal">· senin: {answers[q.id]}</span> : <span className="text-mute font-normal">· boş</span>}</>}
                      </div>
                      {set.explanations?.[q.id] && <div className="text-mute mt-1">{set.explanations[q.id]}</div>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ResultBanner = ({ correct, total, band, onRetry }) => (
  <div className="flex flex-wrap items-center gap-4 bg-ink text-bg rounded-xl p-4">
    <div className="font-display font-extrabold text-[44px] leading-none">{fmtBand(band)}</div>
    <div className="flex-1 min-w-[160px]">
      <div className="font-semibold">{correct}/{total} doğru</div>
      <div className="text-[14px] opacity-80">40 soruya ölçeklenmiş tahmini band ({scaleTo40(correct, total)}/40)</div>
    </div>
    <Btn onClick={onRetry} className="!bg-bg !text-ink"><Ic n="RotateCcw" />Tekrar çöz</Btn>
  </div>
);

/* ---------------- READING ---------------- */
const ReadingPractice = ({ data, update, toast }) => {
  const sets = [...BUILTIN_READING, ...data.custom.filter(c => c.type === 'reading')];
  const [id, setId] = useState(sets[0]?.id);
  const set = sets.find(s => s.id === id) || sets[0];
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const timer = useTimer(20 * 60);
  const [sel, setSel] = useState('');
  const [selDef, setSelDef] = useState('');
  useEffect(() => { setAnswers({}); setChecked(false); timer.reset(20 * 60); setSel(''); }, [id]);
  if (!set) return <Empty>Pasaj yok.</Empty>;

  const onSelect = () => {
    const s = (window.getSelection()?.toString() || '').trim().replace(/\s+/g, ' ');
    if (s && s.length <= 60 && s.split(' ').length <= 6) { setSel(s); setSelDef(''); }
  };
  const sentenceOf = (word) => {
    const sentences = (set.content || '').replace(/\n+/g, ' ').match(/[^.!?]+[.!?]/g) || [];
    return (sentences.find(x => x.toLowerCase().includes(word.toLowerCase())) || '').trim();
  };
  const addWord = () => {
    if (!sel) return;
    if (data.vocab.some(v => v.w.toLowerCase() === sel.toLowerCase())) { toast(`“${sel}” zaten defterde`); setSel(''); return; }
    update(d => ({ ...d, vocab: [{ id: uid(), w: sel, def: selDef, ex: sentenceOf(sel), tag: 'reading', st: 'new', added: todayStr() }, ...d.vocab] }));
    toast(`“${sel}” kelime defterine eklendi`); setSel(''); window.getSelection()?.removeAllRanges();
  };
  const check = () => {
    const correct = set.questions.filter(q => isCorrect(answers[q.id], set.answerKey?.[q.id])).length;
    const band = toBand(scaleTo40(correct, set.questions.length), READING_BANDS);
    setChecked(true); timer.pause();
    update(d => ({ ...d, practiceLog: [...d.practiceLog, { id: uid(), kind: 'reading', title: set.title, correct, total: set.questions.length, band, date: todayStr() }].slice(-50) }));
  };
  const correct = set.questions.filter(q => isCorrect(answers[q.id], set.answerKey?.[q.id])).length;
  const answered = set.questions.filter(q => answers[q.id]).length;
  const paras = String(set.content || '').split(/\n\s*\n/);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[220px]"><Label htmlFor="rsel">Pasaj</Label>
          <Select id="rsel" className="w-full" value={set.id} onChange={e => setId(e.target.value)}>
            {sets.map(s => <option key={s.id} value={s.id}>{s.title}{s.builtin ? '' : ' (eklenen)'}</option>)}
          </Select>
        </div>
      </div>
      <Card className="p-3 sm:p-4"><TimerBar timer={timer} label="Pasaj başına önerilen süre: 20 dakika" /></Card>
      <div className="grid lg:grid-cols-2 gap-4 items-start">
        <Card className="p-4 sm:p-5 lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-110px)] overflow-auto">
          <div className="text-[13px] text-mute font-semibold">{set.level || 'Eklenen pasaj'}</div>
          <h3 className="font-display font-extrabold text-[28px] mb-2">{set.title}</h3>
          <div className={`sticky top-0 z-10 -mx-1 mb-3 rounded-lg p-2 text-[14px] ${sel ? 'bg-hl' : 'bg-soft text-mute'}`}>
            {sel ? (
              <div className="flex flex-wrap items-center gap-2">
                <b className="truncate max-w-[180px]">“{sel}”</b>
                <input id="seldef" aria-label="Anlamı" placeholder="Anlamı (isteğe bağlı)" value={selDef} onChange={e => setSelDef(e.target.value)} className="flex-1 min-w-[120px] min-h-[36px] px-2 rounded border border-line bg-card text-[16px]" />
                <Btn kind="ink" className="!min-h-[36px] !px-3" onClick={addWord}><Ic n="BookmarkPlus" size={16} />Deftere ekle</Btn>
                <button aria-label="Seçimi iptal et" onClick={() => setSel('')} className="p-1"><Ic n="X" size={16} /></button>
              </div>
            ) : <span className="flex items-center gap-2"><Ic n="Highlighter" size={16} />Bir kelime veya öbek seç → kelime defterine gönder</span>}
          </div>
          <div className="passage text-[17px] leading-[1.7] font-[Georgia,serif]" onMouseUp={onSelect} onTouchEnd={() => setTimeout(onSelect, 50)}>
            {paras.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {!set.builtin && <p className="text-[13px] text-mute mt-3">İçe aktarılan içerik.</p>}
          {set.builtin && <p className="text-[13px] text-mute mt-3">Örnek pasaj: bu platform için yazılmış özgün bir alıştırma metnidir.</p>}
        </Card>
        <Card className="p-4 sm:p-5">
          {checked && <div className="mb-4"><ResultBanner correct={correct} total={set.questions.length} band={toBand(scaleTo40(correct, set.questions.length), READING_BANDS)} onRetry={() => { setAnswers({}); setChecked(false); timer.reset(20 * 60); }} /></div>}
          <QuestionSet set={set} answers={answers} setAnswers={setAnswers} checked={checked} />
          {!checked && (
            <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-line">
              <span className="text-mute text-[15px]">{answered}/{set.questions.length} cevaplandı</span>
              <Btn kind="primary" onClick={check}><Ic n="CheckCheck" />Cevapları kontrol et</Btn>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

/* ---------------- LISTENING ---------------- */
const BandCalculator = () => {
  const [kind, setKind] = useState('listening');
  const [raw, setRaw] = useState(30);
  const [sheet, setSheet] = useState(false);
  const [mine, setMine] = useState(Array(40).fill(''));
  const [keyText, setKeyText] = useState('');
  const table = kind === 'listening' ? LISTENING_BANDS : READING_BANDS;
  const keys = useMemo(() => {
    const arr = Array(40).fill('');
    keyText.split(/\n/).forEach((line, i) => {
      const m = line.match(/^\s*(\d{1,2})[\s.)\-:]+(.+)$/);
      if (m) { const n = Number(m[1]); if (n >= 1 && n <= 40) arr[n - 1] = m[2].trim(); }
      else if (line.trim() && i < 40) arr[i] = line.trim();
    });
    return arr;
  }, [keyText]);
  const sheetScore = keys.filter((k, i) => k && isCorrect(mine[i], k.replace(/\s*\/\s*/g, '|'))).length;
  return (
    <Card className="p-4 sm:p-5">
      <h3 className="font-display font-extrabold text-[22px] mb-3">40 üzerinden band hesaplayıcı</h3>
      <div className="flex flex-wrap items-end gap-3">
        <div><Label htmlFor="bkind">Bölüm</Label><Select id="bkind" value={kind} onChange={e => setKind(e.target.value)}><option value="listening">Listening</option><option value="reading">Academic Reading</option></Select></div>
        <div className="w-28"><Label htmlFor="braw">Doğru sayısı</Label><Input id="braw" type="number" min="0" max="40" value={raw} onChange={e => setRaw(Math.max(0, Math.min(40, Number(e.target.value) || 0)))} /></div>
        <div className="flex items-baseline gap-2"><span className="text-mute">Band</span><span className="font-display font-extrabold text-[44px] leading-none text-accent">{fmtBand(toBand(raw, table))}</span></div>
      </div>
      <input aria-label="Doğru sayısı kaydırıcı" type="range" min="0" max="40" value={raw} onChange={e => setRaw(Number(e.target.value))} className="w-full mt-3 accent-[var(--accent)] h-8" />
      <p className="text-[13px] text-mute">Dönüşüm tablosu yaklaşıktır; resmi sınavlarda testten teste küçük farklar olabilir.</p>
      <button onClick={() => setSheet(!sheet)} className="mt-3 flex items-center gap-2 font-semibold min-h-[44px]"><Ic n={sheet ? 'ChevronUp' : 'ChevronDown'} />Cevap kağıdı ile hesapla (kitap / dış test için)</button>
      {sheet && (
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 mt-2">
          <div>
            <Label>Senin cevapların (1–40)</Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 gap-1.5 max-h-[360px] overflow-auto pr-1">
              {mine.map((v, i) => {
                const st = keys[i] ? (isCorrect(v, keys[i].replace(/\s*\/\s*/g, '|')) ? 'border-ok' : v ? 'border-bad' : 'border-line') : 'border-line';
                return (
                  <label key={i} className={`flex items-center gap-1 border rounded-lg px-2 ${st}`}>
                    <span className="text-[13px] text-mute w-5 tabular-nums">{i + 1}</span>
                    <input value={v} onChange={e => setMine(m => m.map((x, j) => j === i ? e.target.value : x))} className="w-full min-h-[38px] bg-transparent outline-none" aria-label={`Cevap ${i + 1}`} />
                  </label>
                );
              })}
            </div>
          </div>
          <div>
            <Label htmlFor="bkey">Cevap anahtarı (her satıra bir cevap: “1 Hartley” veya sadece “Hartley”; alternatifler “/” ile)</Label>
            <textarea id="bkey" rows={12} value={keyText} onChange={e => setKeyText(e.target.value)} className="w-full p-3 rounded-lg border border-line bg-card font-mono text-[15px]" placeholder={'1 Hartley\n2 14 / fourteenth\n3 24\n…'} />
            <div className="flex items-baseline gap-3 mt-2"><span className="font-semibold">{sheetScore}/40 doğru</span><span className="font-display font-extrabold text-[30px] text-accent">{fmtBand(toBand(sheetScore, table))}</span>
              <Btn className="ml-auto" onClick={() => { setMine(Array(40).fill('')); }}>Temizle</Btn></div>
          </div>
        </div>
      )}
    </Card>
  );
};

const ListeningPractice = ({ data, update }) => {
  const sets = [...BUILTIN_LISTENING, ...data.custom.filter(c => c.type === 'listening')];
  const [id, setId] = useState(sets[0]?.id);
  const set = sets.find(s => s.id === id) || sets[0];
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [showT, setShowT] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioName, setAudioName] = useState('');
  const [phase, setPhase] = useState('listen');
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(0.95);
  const timer = useTimer(30 * 60);
  const transcript = set?.transcript || set?.content || '';
  const ttsOk = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => { setAnswers({}); setChecked(false); setShowT(false); setPhase('listen'); timer.reset(30 * 60); stopTTS(); }, [id]);
  useEffect(() => { if (phase === 'listen' && timer.left <= 0 && timer.running) { setPhase('transfer'); timer.reset(10 * 60); setTimeout(timer.start, 0); } }, [timer.left]);
  useEffect(() => () => { if (audioUrl) URL.revokeObjectURL(audioUrl); stopTTS(); }, []);
  if (!set) return <Empty>Set yok.</Empty>;

  function stopTTS() { try { window.speechSynthesis?.cancel(); } catch (e) { } setSpeaking(false); }
  const playTTS = () => {
    if (!ttsOk) return;
    stopTTS();
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find(v => /en-GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    const lines = transcript.split(/\n+/).map(l => l.replace(/^[A-Za-z ]{2,20}:\s*/, '')).filter(Boolean);
    lines.forEach((l, i) => {
      const u = new SpeechSynthesisUtterance(l); u.lang = 'en-GB'; u.rate = rate; if (v) u.voice = v;
      if (i === lines.length - 1) u.onend = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    });
    setSpeaking(true);
  };
  const onFile = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(URL.createObjectURL(f)); setAudioName(f.name);
  };
  const check = () => {
    const correct = set.questions.filter(q => isCorrect(answers[q.id], set.answerKey?.[q.id])).length;
    const band = toBand(scaleTo40(correct, set.questions.length), LISTENING_BANDS);
    setChecked(true); timer.pause();
    update(d => ({ ...d, practiceLog: [...d.practiceLog, { id: uid(), kind: 'listening', title: set.title, correct, total: set.questions.length, band, date: todayStr() }].slice(-50) }));
  };
  const correct = set.questions.filter(q => isCorrect(answers[q.id], set.answerKey?.[q.id])).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[220px]"><Label htmlFor="lsel">Soru seti</Label>
          <Select id="lsel" className="w-full" value={set.id} onChange={e => setId(e.target.value)}>
            {sets.map(s => <option key={s.id} value={s.id}>{s.title}{s.builtin ? '' : ' (eklenen)'}</option>)}
          </Select>
        </div>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 items-start">
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2"><Pill tone={phase === 'listen' ? 'accent' : 'hl'}>{phase === 'listen' ? 'Dinleme · 30 dk' : 'Transfer · 10 dk'}</Pill>
              {phase === 'transfer' && <button className="text-[13px] underline text-mute" onClick={() => { setPhase('listen'); timer.reset(30 * 60); }}>Baştan</button>}</div>
            <TimerBar timer={timer} label={phase === 'listen' ? 'Süre bitince 10 dk transfer süresi otomatik başlar' : 'Cevapları kağıda aktar ve yazımı kontrol et'} />
            {phase === 'listen' && <button className="text-[13px] underline text-mute mt-2 min-h-[32px]" onClick={() => { setPhase('transfer'); timer.reset(10 * 60); }}>Transfer süresine geç</button>}
          </Card>
          <Card className="p-4 space-y-3">
            <h3 className="font-display font-extrabold text-[22px]">Ses kaynağı</h3>
            <div>
              <Label htmlFor="afile">Yerel ses dosyası (mp3, wav, m4a…)</Label>
              <input id="afile" type="file" accept="audio/*" onChange={onFile} className="block w-full text-[15px] file:mr-3 file:min-h-[40px] file:px-4 file:rounded-lg file:border file:border-line file:bg-soft file:font-semibold file:text-ink" />
              {audioUrl && <div className="mt-2"><div className="text-[13px] text-mute truncate mb-1">{audioName}</div><audio controls src={audioUrl} className="w-full" /></div>}
            </div>
            {transcript && (
              <div className="pt-3 border-t border-line">
                <div className="text-[14px] font-semibold mb-2">Ses dosyan yoksa: transkripti tarayıcı sesiyle dinle</div>
                {ttsOk ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {speaking ? <Btn onClick={stopTTS}><Ic n="Square" />Durdur</Btn> : <Btn kind="ink" onClick={playTTS}><Ic n="Volume2" />Sesli oku</Btn>}
                    <Select id="ttsrate" aria-label="Okuma hızı" value={rate} onChange={e => setRate(Number(e.target.value))}>
                      <option value={0.8}>Yavaş</option><option value={0.95}>Normal</option><option value={1.1}>Hızlı</option>
                    </Select>
                  </div>
                ) : <p className="text-[14px] text-mute">Bu tarayıcı sesli okumayı desteklemiyor.</p>}
              </div>
            )}
            <div className="pt-3 border-t border-line">
              <button disabled={!checked && !transcript} onClick={() => setShowT(!showT)} className="flex items-center gap-2 font-semibold min-h-[44px]">
                <Ic n={showT ? 'EyeOff' : 'Eye'} />{showT ? 'Transkripti gizle' : 'Transkripti göster'}
              </button>
              {!checked && !showT && transcript && <p className="text-[13px] text-mute">Önce cevaplamanı öneririz; transkript kontrol sonrası analiz içindir.</p>}
              {showT && <div className="mt-2 whitespace-pre-wrap bg-soft rounded-lg p-3 text-[15px] leading-relaxed max-h-[420px] overflow-auto">{transcript || 'Bu set için transkript yok.'}</div>}
            </div>
          </Card>
        </div>
        <Card className="p-4 sm:p-5">
          {set.instructions && <p className="font-semibold mb-3">{set.instructions}</p>}
          {checked && <div className="mb-4"><ResultBanner correct={correct} total={set.questions.length} band={toBand(scaleTo40(correct, set.questions.length), LISTENING_BANDS)} onRetry={() => { setAnswers({}); setChecked(false); setPhase('listen'); timer.reset(30 * 60); }} /></div>}
          <QuestionSet set={set} answers={answers} setAnswers={setAnswers} checked={checked} />
          {!checked && <div className="flex justify-end mt-5 pt-4 border-t border-line"><Btn kind="primary" onClick={check}><Ic n="CheckCheck" />Cevapları kontrol et</Btn></div>}
          {set.builtin && <p className="text-[13px] text-mute mt-3">Örnek set: transkript bu platform için yazılmıştır.</p>}
        </Card>
      </div>
      <BandCalculator />
    </div>
  );
};

/* ---------------- WRITING ---------------- */
const WritingPractice = ({ data, update, toast }) => {
  const wip = data.wip || { task: 2, promptId: 'wt2-a', text: '', custom: '' };
  const setWip = (patch) => update(d => ({ ...d, wip: { ...(d.wip || wip), ...patch } }));
  const task = wip.task;
  const prompts = WRITING_PROMPTS.filter(p => p.task === task);
  const prompt = wip.promptId === 'custom' ? { id: 'custom', title: 'Kendi sorum', prompt: wip.custom || '' } : (prompts.find(p => p.id === wip.promptId) || prompts[0]);
  const minWords = task === 1 ? 150 : 250;
  const timer = useTimer(task === 1 ? 20 * 60 : 40 * 60);
  const [rubric, setRubric] = useState({});
  const [showArchive, setShowArchive] = useState(true);
  useEffect(() => { timer.reset(task === 1 ? 20 * 60 : 40 * 60); setRubric({}); }, [task]);
  const wc = wordCount(wip.text || '');
  const pct = Math.min(100, wc / minWords * 100);
  const rubricItems = RUBRIC[task];
  const rubricDone = rubricItems.filter((_, i) => rubric[i]).length;

  const saveDraft = () => {
    if (!wip.text.trim()) { toast('Kaydedilecek metin yok'); return; }
    update(d => ({ ...d, drafts: [{ id: uid(), task, promptId: prompt.id, promptTitle: prompt.title, promptText: prompt.prompt, text: wip.text, words: wc, date: todayStr(), time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }), rubric: rubricItems.filter((_, i) => rubric[i]) }, ...d.drafts] }));
    toast('Taslak arşive kaydedildi');
  };
  const aiPrompt = () => `You are an experienced IELTS Academic Writing examiner. Assess the following Task ${task} response strictly according to the official public band descriptors.

TASK ${task} QUESTION:
${prompt.prompt}${prompt.table ? '\n\nDATA:\n' + [prompt.table.head.join(' | '), ...prompt.table.rows.map(r => r.join(' | '))].join('\n') : ''}${prompt.steps ? '\n\nPROCESS STAGES:\n' + prompt.steps.map((s, i) => `${i + 1}. ${s}`).join('\n') : ''}

CANDIDATE RESPONSE (${wc} words, minimum ${minWords}):
${wip.text}

Please provide:
1. A band score (0–9, in 0.5 steps) for each criterion: ${task === 1 ? 'Task Achievement' : 'Task Response'}, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy, with 2–3 sentences of justification each.
2. The overall band for this task.
3. The 5 most important errors (quote the original sentence and give a corrected version).
4. 5 vocabulary upgrades (original word → more precise/academic alternative).
5. A rewritten version of one body paragraph at Band 8 level.
6. Three concrete actions I should take to reach Band ${fmtBand(data.profile.targetBand)}.
Write the feedback in Turkish, but keep quotations and corrections in English.`;
  const copyAi = async () => { const ok = await copyText(aiPrompt()); toast(ok ? 'Değerlendirme promptu kopyalandı — bir AI sohbetine yapıştır' : 'Kopyalanamadı; metni elle seç'); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex rounded-lg border border-line overflow-hidden">
          {[1, 2].map(t => <button key={t} onClick={() => setWip({ task: t, promptId: WRITING_PROMPTS.find(p => p.task === t).id })} className={`min-h-[44px] px-4 font-semibold ${task === t ? 'bg-ink text-bg' : 'bg-card hover:bg-soft'}`}>Task {t}</button>)}
        </div>
        <div className="flex-1 min-w-[220px]"><Label htmlFor="wsel">Soru</Label>
          <Select id="wsel" className="w-full" value={prompt.id} onChange={e => setWip({ promptId: e.target.value })}>
            {prompts.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            <option value="custom">Kendi sorum…</option>
          </Select>
        </div>
      </div>
      <div className="grid xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-4 items-start">
        <div className="space-y-4">
          <Card className="p-4 sm:p-5">
            {prompt.id === 'custom' ? (
              <div><Label htmlFor="wcustom">Soru metnini yapıştır</Label><textarea id="wcustom" rows={3} value={wip.custom || ''} onChange={e => setWip({ custom: e.target.value })} className="w-full p-3 rounded-lg border border-line bg-card" /></div>
            ) : (
              <>
                <p className="font-[Georgia,serif] text-[17px] leading-relaxed">{prompt.prompt}</p>
                {prompt.table && <div className="scroll mt-3"><table className="w-full text-[14px] border border-line"><thead><tr className="bg-soft">{prompt.table.head.map((h, i) => <th key={i} className={`px-2 py-1.5 ${i ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr></thead><tbody>{prompt.table.rows.map((r, i) => <tr key={i} className="border-t border-line">{r.map((c, j) => <td key={j} className={`px-2 py-1.5 ${j ? 'text-right tabular-nums' : 'font-semibold'}`}>{c}</td>)}</tr>)}</tbody></table></div>}
                {prompt.steps && <ol className="mt-3 grid sm:grid-cols-2 gap-2">{prompt.steps.map((s, i) => <li key={i} className="flex gap-2 bg-soft rounded-lg p-2 text-[15px]"><span className="font-display font-extrabold text-accent w-5">{i + 1}</span>{s}</li>)}</ol>}
              </>
            )}
            <p className="text-[13px] text-mute mt-3">{task === 1 ? 'Write at least 150 words. Önerilen süre 20 dakika.' : 'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words. Önerilen süre 40 dakika.'}</p>
          </Card>
          <Card className="p-3 sm:p-4"><TimerBar timer={timer} label={`Task ${task}: ${task === 1 ? 20 : 40} dakika`} /></Card>
          <Card className="p-0 overflow-hidden">
            <textarea id="essay" aria-label="Metin editörü" value={wip.text || ''} onChange={e => setWip({ text: e.target.value })} spellCheck={false}
              placeholder={task === 1 ? 'The table illustrates…' : 'In many countries…'} className="w-full min-h-[380px] p-4 sm:p-5 bg-card text-[17px] leading-[1.75] font-[Georgia,serif] outline-none resize-y" />
            <div className="border-t border-line p-3 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[180px]">
                <div className="flex items-baseline gap-2"><span className={`font-display font-extrabold text-[26px] tabular-nums ${wc >= minWords ? 'text-ok' : ''}`}>{wc}</span><span className="text-mute text-[14px]">/ {minWords} kelime {wc >= minWords ? '· yeterli' : `· ${minWords - wc} kaldı`}</span></div>
                <div className="h-2 rounded-full bg-soft overflow-hidden"><div className={`h-full ${wc >= minWords ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${pct}%` }} /></div>
              </div>
              <Btn onClick={saveDraft}><Ic n="Save" />Taslağı kaydet</Btn>
              <Btn kind="primary" onClick={copyAi} disabled={!wc}><Ic n="Sparkles" />AI değerlendirme promptunu kopyala</Btn>
            </div>
          </Card>
        </div>
        <div className="space-y-4">
          <Card className="p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-2 mb-2"><h3 className="font-display font-extrabold text-[22px]">Öz-değerlendirme</h3><span className="text-mute text-[14px] whitespace-nowrap">{rubricDone}/{rubricItems.length}</span></div>
            <ul className="space-y-1">
              {rubricItems.map((r, i) => (
                <li key={i}><button onClick={() => setRubric(x => ({ ...x, [i]: !x[i] }))} aria-pressed={!!rubric[i]} className="w-full flex items-start gap-2 text-left min-h-[40px] py-1.5 px-2 rounded-lg hover:bg-soft">
                  <Ic n={rubric[i] ? 'CheckSquare' : 'Square'} size={18} className={`mt-0.5 shrink-0 ${rubric[i] ? 'text-ok' : 'text-mute'}`} /><span className="text-[15px]">{r}</span></button></li>
              ))}
            </ul>
          </Card>
          <Card className="p-4 sm:p-5">
            <button onClick={() => setShowArchive(!showArchive)} className="w-full flex items-center justify-between min-h-[40px]"><h3 className="font-display font-extrabold text-[22px]">Taslak arşivi ({data.drafts.length})</h3><Ic n={showArchive ? 'ChevronUp' : 'ChevronDown'} /></button>
            {showArchive && (data.drafts.length ? (
              <ul className="divide-y divide-line mt-2">
                {data.drafts.map(d => (
                  <li key={d.id} className="py-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0"><div className="font-semibold truncate">Task {d.task} · {d.promptTitle}</div>
                        <div className="text-[13px] text-mute">{fmtDate(d.date)} {d.time} · {d.words} kelime · rubric {d.rubric?.length || 0}/{RUBRIC[d.task].length}</div></div>
                      <div className="flex shrink-0">
                        <button aria-label="Taslağı editöre yükle" title="Editöre yükle" className="p-2 hover:text-accent" onClick={() => { setWip({ task: d.task, promptId: WRITING_PROMPTS.some(p => p.id === d.promptId) ? d.promptId : 'custom', custom: d.promptText, text: d.text }); toast('Taslak editöre yüklendi'); }}><Ic n="FolderOpen" size={17} /></button>
                        <button aria-label="Taslağı sil" className="p-2 text-mute hover:text-bad" onClick={() => update(x => ({ ...x, drafts: x.drafts.filter(y => y.id !== d.id) }))}><Ic n="Trash2" size={17} /></button>
                      </div>
                    </div>
                    <p className="text-[14px] text-mute mt-1 line-clamp-2">{d.text.slice(0, 180)}</p>
                  </li>
                ))}
              </ul>
            ) : <Empty icon="Archive">Henüz kayıtlı taslak yok. Yazdığın metni “Taslağı kaydet” ile arşivle.</Empty>)}
          </Card>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SPEAKING ---------------- */
const useRecorder = () => {
  const [recording, setRecording] = useState(false);
  const [clips, setClips] = useState([]);
  const [error, setError] = useState('');
  const mr = useRef(null), chunks = useRef([]), labelRef = useRef('');
  const start = async (label) => {
    setError('');
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') throw new Error('unsupported');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunks.current = []; labelRef.current = label;
      rec.ondataavailable = e => e.data.size && chunks.current.push(e.data);
      rec.onstop = () => {
        const blob = new Blob(chunks.current, { type: rec.mimeType || 'audio/webm' });
        setClips(c => [{ id: uid(), url: URL.createObjectURL(blob), label: labelRef.current, time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) }, ...c]);
        stream.getTracks().forEach(t => t.stop());
      };
      rec.start(); mr.current = rec; setRecording(true);
    } catch (e) {
      setError('Mikrofona erişilemedi. Bu sayfa gömülü bir çerçevede açıldıysa tarayıcı mikrofonu engeller: uygulamayı yerel index.html dosyasından aç ya da telefonunla kaydedip aşağıdan ses dosyası olarak yükle.');
    }
  };
  const stop = () => { if (mr.current && mr.current.state !== 'inactive') mr.current.stop(); setRecording(false); };
  const remove = (id) => setClips(c => { const x = c.find(k => k.id === id); if (x) URL.revokeObjectURL(x.url); return c.filter(k => k.id !== id); });
  const addFile = (f, label) => setClips(c => [{ id: uid(), url: URL.createObjectURL(f), label: `${label} · ${f.name}`, time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) }, ...c]);
  return { recording, clips, error, start, stop, remove, addFile };
};

const RecorderPanel = ({ rec, label }) => (
  <Card className="p-4 sm:p-5">
    <div className="flex flex-wrap items-center gap-3">
      {rec.recording
        ? <Btn kind="primary" onClick={rec.stop}><span className="rec-dot w-2.5 h-2.5 rounded-full bg-white inline-block" />Kaydı durdur</Btn>
        : <Btn kind="ink" onClick={() => rec.start(label)}><Ic n="Mic" />Kayda başla</Btn>}
      <label className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-line bg-card font-semibold cursor-pointer hover:bg-soft text-[15px]">
        <Ic n="Upload" />Ses dosyası yükle
        <input type="file" accept="audio/*" className="sr-only" onChange={e => { const f = e.target.files?.[0]; if (f) rec.addFile(f, label); e.target.value = ''; }} />
      </label>
      {rec.recording && <span className="text-accent font-semibold">Kaydediliyor…</span>}
    </div>
    {rec.error && <p className="mt-3 text-[14px] bg-accentsoft rounded-lg p-3">{rec.error}</p>}
    {rec.clips.length > 0 ? (
      <ul className="mt-4 space-y-2">
        {rec.clips.map(c => (
          <li key={c.id} className="bg-soft rounded-lg p-2">
            <div className="flex items-center justify-between gap-2 text-[14px] mb-1"><span className="font-semibold truncate">{c.label}</span><span className="flex items-center gap-1 text-mute whitespace-nowrap">{c.time}<button aria-label="Kaydı sil" onClick={() => rec.remove(c.id)} className="p-1.5 hover:text-bad"><Ic n="Trash2" size={15} /></button></span></div>
            <audio controls src={c.url} className="w-full" />
          </li>
        ))}
      </ul>
    ) : <p className="text-[13px] text-mute mt-3">Kayıtlar yalnızca bu oturumda tutulur; sayfa yenilenince silinir.</p>}
  </Card>
);

const SpeakingPractice = () => {
  const [part, setPart] = useState(2);
  const [topicIdx, setTopicIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | prep | talk | done
  const [left, setLeft] = useState(60);
  const [autoRec, setAutoRec] = useState(true);
  const [notes, setNotes] = useState('');
  const rec = useRecorder();
  const card = SPEAKING.cards[cardIdx];
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'talk') return;
    const t = setInterval(() => setLeft(l => l - 1), 1000);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => {
    if (left > 0) return;
    if (phase === 'prep') { setPhase('talk'); setLeft(120); if (autoRec) rec.start(`Part 2 · ${card.title}`); }
    else if (phase === 'talk') { setPhase('done'); if (rec.recording) rec.stop(); }
  }, [left]);
  const startCue = () => { setPhase('prep'); setLeft(60); setNotes(''); };
  const skipPrep = () => setLeft(0);
  const resetCue = () => { setPhase('idle'); setLeft(60); if (rec.recording) rec.stop(); };
  const randomCard = () => { setCardIdx(i => (i + 1 + Math.floor(Math.random() * (SPEAKING.cards.length - 1))) % SPEAKING.cards.length); resetCue(); };
  const recLabel = part === 1 ? `Part 1 · ${SPEAKING.part1[topicIdx].topic}` : part === 2 ? `Part 2 · ${card.title}` : `Part 3 · ${card.title}`;

  return (
    <div className="space-y-4">
      <div className="flex rounded-lg border border-line overflow-hidden w-fit">
        {[1, 2, 3].map(p => <button key={p} onClick={() => setPart(p)} className={`min-h-[44px] px-4 font-semibold ${part === p ? 'bg-ink text-bg' : 'bg-card hover:bg-soft'}`}>Part {p}</button>)}
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-4 items-start">
        <div className="space-y-4">
          {part === 1 && (
            <Card className="p-4 sm:p-6">
              <div className="flex flex-wrap items-end gap-3 mb-4">
                <div className="flex-1 min-w-[180px]"><Label htmlFor="p1topic">Konu</Label>
                  <Select id="p1topic" className="w-full" value={topicIdx} onChange={e => setTopicIdx(Number(e.target.value))}>{SPEAKING.part1.map((t, i) => <option key={i} value={i}>{t.topic}</option>)}</Select></div>
                <Btn onClick={() => setTopicIdx(i => (i + 1) % SPEAKING.part1.length)}><Ic n="Shuffle" />Sonraki konu</Btn>
              </div>
              <ol className="space-y-3">
                {SPEAKING.part1[topicIdx].qs.map((q, i) => (
                  <li key={i} className="flex gap-3 items-start"><span className="font-display font-extrabold text-accent text-[22px] w-6">{i + 1}</span><span className="text-[19px] font-[Georgia,serif] leading-snug pt-0.5">{q}</span></li>
                ))}
              </ol>
              <p className="text-[14px] text-mute mt-4">Her soruya 2–3 cümleyle cevap ver: doğrudan cevap + neden + kısa örnek. Toplam süre 4–5 dakika.</p>
            </Card>
          )}
          {part === 2 && (
            <Card className="p-0 overflow-hidden">
              <div className="bg-ink text-bg p-4 sm:p-5 flex flex-wrap items-center gap-4">
                <div className="font-display font-extrabold text-[52px] leading-none tabular-nums">{fmtTime(Math.max(0, left))}</div>
                <div className="flex-1 min-w-[150px]">
                  <div className="font-semibold">{phase === 'idle' ? 'Hazır olduğunda başlat' : phase === 'prep' ? 'Hazırlık: not al (1 dk)' : phase === 'talk' ? 'Konuş! (2 dk)' : 'Süre doldu'}</div>
                  <div className="h-2 mt-2 rounded-full bg-white/20 overflow-hidden"><div className="h-full bg-accent" style={{ width: `${phase === 'prep' ? (60 - left) / 60 * 100 : phase === 'talk' ? (120 - left) / 120 * 100 : phase === 'done' ? 100 : 0}%` }} /></div>
                </div>
                <div className="flex gap-2">
                  {phase === 'idle' || phase === 'done'
                    ? <Btn kind="primary" onClick={startCue}><Ic n="Play" />{phase === 'done' ? 'Yeniden' : 'Başlat'}</Btn>
                    : <>{phase === 'prep' && <Btn onClick={skipPrep} className="!bg-bg !text-ink">Konuşmaya geç</Btn>}<Btn onClick={resetCue} className="!bg-bg !text-ink" aria-label="Sıfırla"><Ic n="RotateCcw" /></Btn></>}
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-[Georgia,serif] text-[24px] leading-snug">{card.title}</h3>
                  <Btn onClick={randomCard} aria-label="Başka kart"><Ic n="Shuffle" /></Btn>
                </div>
                <p className="mt-3 text-mute">You should say:</p>
                <ul className="mt-1 space-y-1 text-[18px] font-[Georgia,serif]">{card.points.map((p, i) => <li key={i} className="flex gap-2"><span className="text-accent">•</span>{p}</li>)}</ul>
                <label className="flex items-center gap-2 mt-4 min-h-[40px] text-[15px]"><input type="checkbox" checked={autoRec} onChange={e => setAutoRec(e.target.checked)} className="w-5 h-5 accent-[var(--accent)]" />Konuşma başlayınca kaydı otomatik başlat</label>
                <Label htmlFor="cuenotes">Hazırlık notların</Label>
                <textarea id="cuenotes" rows={4} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Ne / kim / ne zaman / nerede / neden — anahtar kelimeler" className="w-full p-3 rounded-lg border border-line bg-card" />
              </div>
            </Card>
          )}
          {part === 3 && (
            <Card className="p-4 sm:p-6">
              <div className="flex flex-wrap items-end gap-3 mb-4">
                <div className="flex-1 min-w-[200px]"><Label htmlFor="p3card">Part 2 kartına bağlı tartışma</Label>
                  <Select id="p3card" className="w-full" value={cardIdx} onChange={e => setCardIdx(Number(e.target.value))}>{SPEAKING.cards.map((c, i) => <option key={i} value={i}>{c.title}</option>)}</Select></div>
              </div>
              <ol className="space-y-3">
                {card.part3.map((q, i) => (
                  <li key={i} className="flex gap-3 items-start"><span className="font-display font-extrabold text-accent text-[22px] w-6">{i + 1}</span><span className="text-[19px] font-[Georgia,serif] leading-snug pt-0.5">{q}</span></li>
                ))}
              </ol>
              <div className="mt-4 bg-soft rounded-lg p-3 text-[15px]"><b>Cevap şablonu:</b> Görüş → Neden → Örnek → Karşı görüş / koşul → Kısa sonuç. “It depends on…”, “On the whole…”, “That said…” gibi ifadeler soyut tartışmayı akıcı kılar.</div>
            </Card>
          )}
        </div>
        <div className="space-y-4">
          <RecorderPanel rec={rec} label={recLabel} />
          <Card className="p-4 sm:p-5">
            <h3 className="font-display font-extrabold text-[20px] mb-2">Kaydını dinlerken kontrol et</h3>
            <ul className="space-y-1.5 text-[15px]">
              {['Uzun sessizlik veya “ııı” dolgusu var mı?', 'Her soruya cevap + neden + örnek verdim mi?', 'En az 2 farklı zaman kipi kullandım mı?', 'Aynı kelimeyi (good, very, thing) tekrar ettim mi?', 'Kelime vurguları ve -s/-ed sonları net mi?', 'Part 2’de tüm maddeleri kapsayıp 2 dakikayı doldurdum mu?'].map((t, i) => <li key={i} className="flex gap-2"><Ic n="Dot" className="text-accent shrink-0" />{t}</li>)}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

/* ---------------- KELİME DEFTERİ ---------------- */
const STATUS = { new: { name: 'Yeni', tone: 'accent' }, learning: { name: 'Öğreniliyor', tone: 'hl' }, mastered: { name: 'Ezberlendi', tone: 'ok' } };
const TAGS = ['reading', 'listening', 'writing', 'speaking', 'general'];

const VocabBook = ({ data, update, toast }) => {
  const [tag, setTag] = useState('all');
  const [st, setSt] = useState('all');
  const [q, setQ] = useState('');
  const [mode, setMode] = useState('list');
  const [form, setForm] = useState({ w: '', def: '', ex: '', tag: 'general' });
  const [order, setOrder] = useState([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const list = data.vocab.filter(v => (tag === 'all' || v.tag === tag) && (st === 'all' || v.st === st) && (!q || (v.w + ' ' + v.def).toLowerCase().includes(q.toLowerCase())));
  const counts = { all: data.vocab.length, new: data.vocab.filter(v => v.st === 'new').length, learning: data.vocab.filter(v => v.st === 'learning').length, mastered: data.vocab.filter(v => v.st === 'mastered').length };

  const add = (e) => {
    e.preventDefault(); if (!form.w.trim()) return;
    if (data.vocab.some(v => v.w.toLowerCase() === form.w.trim().toLowerCase())) { toast('Bu kelime zaten defterde'); return; }
    update(d => ({ ...d, vocab: [{ id: uid(), ...form, w: form.w.trim(), st: 'new', added: todayStr() }, ...d.vocab] }));
    setForm({ w: '', def: '', ex: '', tag: form.tag }); toast('Kelime eklendi');
  };
  const setStatus = (id, s) => update(d => ({ ...d, vocab: d.vocab.map(v => v.id === id ? { ...v, st: s } : v) }));
  const del = (id) => update(d => ({ ...d, vocab: d.vocab.filter(v => v.id !== id) }));
  const startCards = (shuffle) => {
    const ids = list.map(v => v.id);
    if (shuffle) for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    setOrder(ids); setPos(0); setFlipped(false); setMode('cards');
  };
  const cur = data.vocab.find(v => v.id === order[pos]);
  const next = (d = 1) => { setFlipped(false); setPos(p => Math.max(0, Math.min(order.length - 1, p + d))); };
  const mark = (s) => { if (cur) setStatus(cur.id, s); if (pos < order.length - 1) next(1); else { toast('Deste bitti'); setFlipped(false); } };
  useEffect(() => {
    if (mode !== 'cards') return;
    const h = (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return; if (e.key === 'ArrowRight') next(1); else if (e.key === 'ArrowLeft') next(-1); else if (e.key === ' ') { e.preventDefault(); setFlipped(f => !f); } };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [mode, order.length]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[['all', 'Toplam'], ['new', 'Yeni'], ['learning', 'Öğreniliyor'], ['mastered', 'Ezberlendi']].map(([k, n]) => (
          <button key={k} onClick={() => setSt(k)} className={`text-left rounded-xl border p-3 ${st === k ? 'border-ink bg-soft' : 'border-line bg-card hover:bg-soft'}`}>
            <div className="text-[13px] text-mute font-semibold">{n}</div><div className="font-display font-extrabold text-[30px] leading-none mt-1">{counts[k]}</div>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <div className="relative flex-1 min-w-[180px]"><Ic n="Search" size={16} className="absolute left-3 top-[14px] text-mute" /><Input id="vsearch" placeholder="Kelime veya anlam ara" value={q} onChange={e => setQ(e.target.value)} className="pl-9" /></div>
        <Select id="vtag" aria-label="Bölüm etiketi" value={tag} onChange={e => setTag(e.target.value)}><option value="all">Tüm bölümler</option>{TAGS.map(t => <option key={t} value={t}>{t}</option>)}</Select>
        {mode === 'list'
          ? <><Btn kind="ink" disabled={!list.length} onClick={() => startCards(false)}><Ic n="Layers" />Flashcard</Btn><Btn disabled={!list.length} onClick={() => startCards(true)} aria-label="Karıştırarak flashcard"><Ic n="Shuffle" /></Btn></>
          : <Btn onClick={() => setMode('list')}><Ic n="List" />Listeye dön</Btn>}
      </div>

      {mode === 'cards' ? (
        cur ? (
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between text-[14px] text-mute mb-2"><span>{pos + 1} / {order.length}</span><span>Boşluk: çevir · ← →: gez</span></div>
            <div className="flip h-[300px] cursor-pointer" onClick={() => setFlipped(f => !f)} role="button" aria-label="Kartı çevir" tabIndex={0}>
              <div className={`flip-in h-full ${flipped ? 'on' : ''}`}>
                <div className="face bg-card border-2 border-ink rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <Pill tone={STATUS[cur.st].tone}>{STATUS[cur.st].name}</Pill>
                  <div className="font-display font-extrabold text-[clamp(34px,7vw,56px)] mt-3 leading-tight">{cur.w}</div>
                  <div className="text-mute text-[14px] mt-3">{cur.tag}</div>
                </div>
                <div className="face back bg-hl border-2 border-ink rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <div className="font-display font-extrabold text-[30px]">{cur.def || '— anlam eklenmemiş —'}</div>
                  {cur.ex && <div className="font-[Georgia,serif] italic text-[17px] mt-3 max-w-lg">{cur.ex}</div>}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-2 mt-4">
              <Btn onClick={() => next(-1)} disabled={pos === 0} aria-label="Önceki"><Ic n="ChevronLeft" /></Btn>
              <Btn kind="danger" onClick={() => mark('learning')}><Ic n="X" />Bilmiyorum</Btn>
              <Btn kind="ink" onClick={() => mark('mastered')}><Ic n="Check" />Biliyorum</Btn>
              <Btn onClick={() => next(1)} disabled={pos >= order.length - 1} aria-label="Sonraki"><Ic n="ChevronRight" /></Btn>
            </div>
          </div>
        ) : <Empty icon="Layers">Bu filtrede kart yok.</Empty>
      ) : (
        <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
          <Card className="overflow-hidden">
            {list.length ? (
              <ul className="divide-y divide-line">
                {list.map(v => (
                  <li key={v.id} className="p-3 sm:p-4 flex flex-wrap items-start gap-3">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex flex-wrap items-baseline gap-2"><span className="font-display font-extrabold text-[22px]">{v.w}</span><span className="text-mute">{v.def}</span></div>
                      {v.ex && <div className="font-[Georgia,serif] italic text-[15px] mt-0.5">{v.ex}</div>}
                      <div className="text-[13px] text-mute mt-1">{v.tag} · {fmtDate(v.added)}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="flex rounded-lg border border-line overflow-hidden text-[13px]">
                        {Object.entries(STATUS).map(([k, s]) => <button key={k} onClick={() => setStatus(v.id, k)} aria-pressed={v.st === k} className={`px-2 min-h-[36px] font-semibold ${v.st === k ? 'bg-ink text-bg' : 'hover:bg-soft'}`}>{s.name}</button>)}
                      </div>
                      <button aria-label="Kelimeyi sil" onClick={() => del(v.id)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={16} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <Empty icon="BookMarked">Bu filtrede kelime yok. Reading pasajlarında kelime seçerek ya da sağdaki formla ekleyebilirsin.</Empty>}
          </Card>
          <Card className="p-4 sm:p-5 xl:sticky xl:top-[84px]">
            <h3 className="font-display font-extrabold text-[22px] mb-3">Kelime ekle</h3>
            <form onSubmit={add} className="space-y-3">
              <div><Label htmlFor="vw">Kelime / öbek</Label><Input id="vw" value={form.w} onChange={e => setForm({ ...form, w: e.target.value })} required /></div>
              <div><Label htmlFor="vdef">Anlamı</Label><Input id="vdef" value={form.def} onChange={e => setForm({ ...form, def: e.target.value })} /></div>
              <div><Label htmlFor="vex">Örnek cümle</Label><textarea id="vex" rows={2} value={form.ex} onChange={e => setForm({ ...form, ex: e.target.value })} className="w-full p-3 rounded-lg border border-line bg-card" /></div>
              <div><Label htmlFor="vt">Bölüm etiketi</Label><Select id="vt" className="w-full" value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })}>{TAGS.map(t => <option key={t} value={t}>{t}</option>)}</Select></div>
              <Btn kind="primary" type="submit" className="w-full"><Ic n="Plus" />Deftere ekle</Btn>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

const PracticeLab = (props) => {
  const tabs = [
    { id: 'reading', name: 'Reading', icon: 'BookOpen' }, { id: 'listening', name: 'Listening', icon: 'Headphones' },
    { id: 'writing', name: 'Writing', icon: 'PenLine' }, { id: 'speaking', name: 'Speaking', icon: 'Mic' },
    { id: 'vocab', name: 'Kelime Defteri', icon: 'BookMarked' }
  ];
  const tab = props.sub || 'reading';
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3"><H2>Pratik Lab</H2></div>
      <div className="scroll flex gap-2 pb-1 border-b border-line">
        {tabs.map(t => (
          <button key={t.id} onClick={() => props.setSub(t.id)} className={`flex-none flex items-center gap-2 min-h-[44px] px-3 -mb-px border-b-[3px] font-semibold ${tab === t.id ? 'border-accent text-ink' : 'border-transparent text-mute hover:text-ink'}`}><Ic n={t.icon} size={17} />{t.name}</button>
        ))}
      </div>
      {tab === 'reading' && <ReadingPractice {...props} />}
      {tab === 'listening' && <ListeningPractice {...props} />}
      {tab === 'writing' && <WritingPractice {...props} />}
      {tab === 'speaking' && <SpeakingPractice {...props} />}
      {tab === 'vocab' && <VocabBook {...props} />}
    </div>
  );
};

/* =========================================================
   KAYNAK / TEST EKLE (JSON içe aktarma)
   ========================================================= */
const VALID_TYPES = ['reading', 'listening', 'vocabulary', 'study_note'];
const Q_TYPES = ['tfng', 'ynng', 'mcq', 'gap', 'match'];

const validateItem = (o) => {
  const e = [];
  if (!o || typeof o !== 'object' || Array.isArray(o)) return ['Öğe bir JSON nesnesi olmalı'];
  if (!VALID_TYPES.includes(o.type)) e.push(`"type" şunlardan biri olmalı: ${VALID_TYPES.join(', ')}`);
  if (!o.id || typeof o.id !== 'string') e.push('"id" (metin) zorunlu');
  if (!o.title || typeof o.title !== 'string') e.push('"title" (metin) zorunlu');
  if (o.type === 'reading' || o.type === 'listening') {
    if (o.type === 'reading' && (!o.content || typeof o.content !== 'string')) e.push('reading için "content" (pasaj metni) zorunlu');
    if (!Array.isArray(o.questions) || !o.questions.length) e.push('"questions" boş olmayan bir dizi olmalı');
    else o.questions.forEach((q, i) => {
      if (!q.id) e.push(`Soru ${i + 1}: "id" eksik`);
      if (!Q_TYPES.includes(q.type)) e.push(`Soru ${i + 1}: "type" şunlardan biri olmalı: ${Q_TYPES.join(', ')}`);
      if (!q.prompt) e.push(`Soru ${i + 1}: "prompt" eksik`);
      if ((q.type === 'mcq' || q.type === 'match') && !Array.isArray(q.options)) e.push(`Soru ${i + 1}: ${q.type} için "options" dizisi gerekli`);
      if (!o.answerKey || o.answerKey[q.id] == null) e.push(`Soru ${i + 1}: "answerKey.${q.id}" eksik`);
    });
  }
  if (o.type === 'vocabulary') {
    if (!Array.isArray(o.items) || !o.items.length) e.push('vocabulary için "items" dizisi zorunlu');
    else o.items.forEach((it, i) => { if (!it.w) e.push(`Kelime ${i + 1}: "w" eksik`); });
  }
  if (o.type === 'study_note' && (!o.content || typeof o.content !== 'string')) e.push('study_note için "content" zorunlu');
  return e;
};

const ImportHub = ({ data, update, toast }) => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const builtinIds = new Set([...BUILTIN_READING, ...BUILTIN_LISTENING].map(x => x.id));

  const parse = (raw) => {
    try {
      const j = JSON.parse(raw);
      const arr = Array.isArray(j) ? j : [j];
      return { items: arr.map(o => ({ o, errors: [...validateItem(o), ...(o && builtinIds.has(o.id) ? ['Bu "id" hazır içerikte kullanılıyor; farklı bir id seç'] : [])] })) };
    } catch (err) { return { parseError: 'Geçersiz JSON: ' + err.message }; }
  };
  const validate = () => setResult(parse(text));
  const onFile = (e) => { const f = e.target.files?.[0]; if (!f) return; f.text().then(t => { setText(t); setResult(parse(t)); }); e.target.value = ''; };
  const importValid = () => {
    if (!result?.items) return;
    const ok = result.items.filter(x => !x.errors.length).map(x => x.o);
    if (!ok.length) { toast('Eklenecek geçerli öğe yok'); return; }
    update(d => {
      let custom = d.custom.filter(c => !ok.some(o => o.id === c.id));
      let vocab = d.vocab;
      ok.forEach(o => {
        if (o.type === 'vocabulary') {
          vocab = vocab.filter(v => v.setId !== o.id);
          const fresh = o.items.filter(it => !vocab.some(v => v.w.toLowerCase() === String(it.w).toLowerCase()))
            .map(it => ({ id: uid(), w: String(it.w), def: String(it.def || ''), ex: String(it.ex || ''), tag: TAGS.includes(it.tag) ? it.tag : 'general', st: 'new', added: todayStr(), setId: o.id }));
          vocab = [...fresh, ...vocab];
          custom.push({ type: 'vocabulary', id: o.id, title: o.title, count: o.items.length, added: todayStr() });
        } else custom.push({ ...o, added: todayStr() });
      });
      return { ...d, custom, vocab };
    });
    toast(`${ok.length} öğe eklendi`); setText(''); setResult(null);
  };
  const remove = (c) => update(d => ({ ...d, custom: d.custom.filter(x => x.id !== c.id), vocab: c.type === 'vocabulary' ? d.vocab.filter(v => v.setId !== c.id) : d.vocab }));
  const fullPrompt = LLM_PROMPT.replace('{SCHEMA}', SCHEMA_DOC);
  const typeInfo = { reading: ['BookOpen', 'Pratik Lab → Reading'], listening: ['Headphones', 'Pratik Lab → Listening'], vocabulary: ['BookMarked', 'Kelime Defteri'], study_note: ['FileText', 'Konu Anlatımı'] };

  return (
    <div className="space-y-5">
      <div><H2>Kaynak / Test Ekle</H2><p className="text-mute">Şemaya uygun JSON yapıştır; içerik ilgili bölüme otomatik eklenir ve tarayıcında saklanır.</p></div>
      <div className="grid xl:grid-cols-2 gap-5 items-start">
        <Card className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className="font-display font-extrabold text-[22px]">JSON yapıştır</h3>
            <div className="flex gap-2">
              <label className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-line bg-card font-semibold cursor-pointer hover:bg-soft text-[15px]"><Ic n="FileUp" size={17} />.json dosyası<input type="file" accept=".json,application/json" className="sr-only" onChange={onFile} /></label>
              <Btn onClick={() => { setText(SCHEMA_EXAMPLE); setResult(parse(SCHEMA_EXAMPLE)); }}>Örneği yükle</Btn>
            </div>
          </div>
          <textarea id="importjson" aria-label="İçe aktarılacak JSON" rows={14} value={text} onChange={e => { setText(e.target.value); setResult(null); }} spellCheck={false}
            className="w-full p-3 rounded-lg border border-line bg-card font-mono text-[14px] leading-relaxed" placeholder='{ "type": "reading", "id": "...", ... }  veya  [ {...}, {...} ]' />
          <div className="flex flex-wrap gap-2 mt-3">
            <Btn kind="ink" onClick={validate} disabled={!text.trim()}><Ic n="ShieldCheck" />Doğrula</Btn>
            <Btn kind="primary" onClick={importValid} disabled={!result?.items?.some(x => !x.errors.length)}><Ic n="Plus" />Geçerli öğeleri ekle</Btn>
          </div>
          {result?.parseError && <div className="mt-3 bg-accentsoft rounded-lg p-3 text-[15px]">{result.parseError}</div>}
          {result?.items && (
            <ul className="mt-3 space-y-2">
              {result.items.map((x, i) => (
                <li key={i} className={`rounded-lg p-3 text-[15px] ${x.errors.length ? 'bg-accentsoft' : 'bg-oksoft'}`}>
                  <div className="flex items-center gap-2 font-semibold"><Ic n={x.errors.length ? 'AlertTriangle' : 'CheckCircle2'} size={17} className={x.errors.length ? 'text-bad' : 'text-ok'} />
                    {String(x.o?.title || x.o?.id || `Öğe ${i + 1}`)} <span className="text-mute font-normal">· {String(x.o?.type || '?')}</span>
                    {!x.errors.length && data.custom.some(c => c.id === x.o.id) && <Pill tone="hl">güncellenecek</Pill>}</div>
                  {x.errors.length > 0 && <ul className="list-disc pl-6 mt-1 text-[14px]">{x.errors.map((er, j) => <li key={j}>{er}</li>)}</ul>}
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-2"><h3 className="font-display font-extrabold text-[22px]">Standart JSON şeması</h3>
            <Btn onClick={async () => toast((await copyText(SCHEMA_DOC)) ? 'Şema kopyalandı' : 'Kopyalanamadı')}><Ic n="Copy" />Kopyala</Btn></div>
          <pre className="scroll bg-soft rounded-lg p-3 text-[13px] leading-relaxed font-mono">{SCHEMA_DOC}</pre>
          <div className="scroll mt-3">
            <table className="w-full text-[14px] min-w-[460px]"><thead><tr className="text-left text-mute"><th className="py-1">Soru tipi</th><th>Cevap biçimi</th></tr></thead>
              <tbody>
                {[['tfng', 'TRUE · FALSE · NOT GIVEN'], ['ynng', 'YES · NO · NOT GIVEN'], ['mcq', 'Seçenek harfi: A, B, C, D (options sırasına göre)'], ['gap', 'Metin; alternatifler "|" ile: "14|fourteenth"'], ['match', 'options dizisindeki değerin kendisi (ör. "D")']].map(r => <tr key={r[0]} className="border-t border-line"><td className="py-1.5 font-mono font-semibold">{r[0]}</td><td>{r[1]}</td></tr>)}
              </tbody></table>
          </div>
        </Card>
      </div>

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-2">Eklenen içerikler ({data.custom.length})</h3>
        {data.custom.length ? (
          <ul className="divide-y divide-line">
            {data.custom.map(c => (
              <li key={c.id} className="flex items-center gap-3 py-2.5">
                <Ic n={typeInfo[c.type]?.[0] || 'File'} className="text-mute shrink-0" />
                <div className="flex-1 min-w-0"><div className="font-semibold truncate">{c.title}</div>
                  <div className="text-[13px] text-mute">{typeInfo[c.type]?.[1]} · {c.type === 'vocabulary' ? `${c.count} kelime` : c.questions ? `${c.questions.length} soru` : 'not'} · {c.id}</div></div>
                <button aria-label="İçeriği sil" onClick={() => remove(c)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={17} /></button>
              </li>
            ))}
          </ul>
        ) : <Empty icon="FileJson">Henüz içe aktarılmış içerik yok. “Örneği yükle” ile şemayı deneyebilirsin.</Empty>}
      </Card>

      <Card className="p-4 sm:p-5 border-2 border-ink">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="font-display font-extrabold text-[22px] flex items-center gap-2"><Ic n="Sparkles" className="text-accent" />LLM’den bu şemada içerik iste</h3>
          <Btn kind="primary" onClick={async () => toast((await copyText(fullPrompt)) ? 'Prompt kopyalandı — son satırdaki isteği düzenle' : 'Kopyalanamadı')}><Ic n="Copy" />Promptu kopyala</Btn>
        </div>
        <p className="text-mute text-[15px] mb-2">Bu promptu herhangi bir yapay zekâ sohbetine yapıştır, son satırdaki isteği düzenle; dönen JSON’u yukarıdaki kutuya yapıştır.</p>
        <pre className="scroll bg-soft rounded-lg p-3 text-[13px] leading-relaxed font-mono max-h-[360px] whitespace-pre-wrap">{fullPrompt}</pre>
      </Card>
    </div>
  );
};

/* =========================================================
   YEDEKLEME (Export / Import) PENCERELERİ
   ========================================================= */
const Modal = ({ title, onClose, children }) => {
  useEffect(() => { const h = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="bg-card text-ink w-full sm:max-w-2xl max-h-[92vh] overflow-auto rounded-t-2xl sm:rounded-2xl p-4 sm:p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-2 mb-3"><h3 className="font-display font-extrabold text-[26px]">{title}</h3><button aria-label="Kapat" onClick={onClose} className="p-2 min-h-[44px]"><Ic n="X" /></button></div>
        {children}
      </div>
    </div>
  );
};

const ExportModal = ({ data, onClose, toast }) => {
  const json = JSON.stringify({ app: 'ielts-desk', exportedAt: new Date().toISOString(), ...data }, null, 2);
  const filename = `ielts-yedek-${todayStr()}.json`;
  const download = async () => {
    try {
      const dl = window.claude?.use ? await window.claude.use('downloads') : null;
      if (dl) { await dl.save({ filename, data: json }); toast('Yedek dosyası kaydedildi'); return; }
    } catch (e) { /* kullanıcı reddetti veya desteklenmiyor */ }
    try {
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast('İndirme başlatıldı; görünmüyorsa “Kopyala” ile yedekle');
    } catch (e) { toast('İndirilemedi; “Kopyala” ile yedekle'); }
  };
  return (
    <Modal title="JSON Yedekle" onClose={onClose}>
      <p className="text-mute text-[15px] mb-3">Tamamlanan konular, deneme skorları, kelime defteri, writing taslakları, günlük görevler ve eklenen içeriklerin tamamı bu dosyada. ({(json.length / 1024).toFixed(1)} KB)</p>
      <div className="flex flex-wrap gap-2 mb-3">
        <Btn kind="primary" onClick={download}><Ic n="Download" />Dosya olarak indir</Btn>
        <Btn onClick={async () => toast((await copyText(json)) ? 'Yedek JSON kopyalandı' : 'Kopyalanamadı; metni elle seç')}><Ic n="Copy" />Kopyala</Btn>
      </div>
      <textarea readOnly aria-label="Yedek JSON" value={json} rows={12} className="w-full p-3 rounded-lg border border-line bg-soft font-mono text-[13px]" onFocus={e => e.target.select()} />
    </Modal>
  );
};

const ImportModal = ({ onClose, onApply }) => {
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const [parsed, setParsed] = useState(null);
  const check = (t) => {
    setErr(''); setParsed(null);
    try {
      const j = JSON.parse(t);
      if (!j || typeof j !== 'object' || !('vocab' in j || 'mocks' in j || 'completed' in j)) throw new Error('Bu dosya bir IELTS Masası yedeği gibi görünmüyor.');
      setParsed(j);
    } catch (e) { setErr(e.message); }
  };
  return (
    <Modal title="JSON Yükle" onClose={onClose}>
      <label className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-line bg-card font-semibold cursor-pointer hover:bg-soft mb-3"><Ic n="FileUp" />Yedek dosyası seç
        <input type="file" accept=".json,application/json" className="sr-only" onChange={e => { const f = e.target.files?.[0]; if (f) f.text().then(t => { setText(t); check(t); }); }} /></label>
      <textarea aria-label="Yedek JSON yapıştır" rows={8} value={text} onChange={e => { setText(e.target.value); if (e.target.value.trim()) check(e.target.value); else { setParsed(null); setErr(''); } }} placeholder="…veya yedek JSON’unu buraya yapıştır" className="w-full p-3 rounded-lg border border-line bg-card font-mono text-[13px]" />
      {err && <p className="mt-2 bg-accentsoft rounded-lg p-3 text-[15px]">{err}</p>}
      {parsed && (
        <div className="mt-3">
          <p className="text-[15px] mb-3 bg-oksoft rounded-lg p-3">Bulunan: {parsed.mocks?.length || 0} deneme, {parsed.vocab?.length || 0} kelime, {parsed.drafts?.length || 0} taslak, {Object.keys(parsed.completed || {}).length} konu işareti, {parsed.custom?.length || 0} eklenen içerik.</p>
          <div className="flex flex-wrap gap-2">
            <Btn kind="primary" onClick={() => onApply(parsed, 'merge')}><Ic n="GitMerge" />Mevcut verilerle birleştir</Btn>
            <Btn kind="danger" onClick={() => onApply(parsed, 'replace')}><Ic n="Replace" />Tümünü değiştir</Btn>
          </div>
          <p className="text-[13px] text-mute mt-2">“Tümünü değiştir” bu tarayıcıdaki mevcut verilerin yerine yedeği koyar.</p>
        </div>
      )}
    </Modal>
  );
};

const mergeData = (cur, inc) => {
  const byId = (a = [], b = []) => { const m = new Map(); [...a, ...b].forEach(x => x && x.id && m.set(x.id, x)); return [...m.values()]; };
  const vocab = [...cur.vocab]; (inc.vocab || []).forEach(v => { if (v && v.w && !vocab.some(x => x.w.toLowerCase() === String(v.w).toLowerCase())) vocab.push(v); });
  return {
    ...cur,
    profile: { ...cur.profile, ...(inc.profile || {}) },
    completed: { ...cur.completed, ...(inc.completed || {}) },
    mocks: byId(cur.mocks, inc.mocks), drafts: byId(cur.drafts, inc.drafts), custom: byId(cur.custom, inc.custom),
    practiceLog: byId(cur.practiceLog, inc.practiceLog).slice(-50), vocab,
    tasks: inc.tasks?.date === todayStr() ? inc.tasks : cur.tasks
  };
};

/* =========================================================
   UYGULAMA KABUĞU
   ========================================================= */
const NAV = [
  { id: 'dashboard', name: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'study', name: 'Konu Anlatımı', icon: 'GraduationCap' },
  { id: 'practice', name: 'Pratik Lab', icon: 'FlaskConical' },
  { id: 'import', name: 'Kaynak / Test Ekle', icon: 'FileJson' }
];
const PRACTICE_SUBS = ['reading', 'listening', 'writing', 'speaking', 'vocab'];

const readHash = () => {
  const h = (location.hash || '').replace('#', '');
  if (h.startsWith('practice-') && PRACTICE_SUBS.includes(h.slice(9))) return { view: 'practice', sub: h.slice(9) };
  if (NAV.some(n => n.id === h)) return { view: h, sub: 'reading' };
  return { view: 'dashboard', sub: 'reading' };
};

function App() {
  const [data, setData] = useState(loadData);
  const [route, setRoute] = useState(readHash);
  const [studySection, setStudySection] = useState(null);
  const [modal, setModal] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastT = useRef(null);
  const toast = (m) => { setToastMsg(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToastMsg(''), 2800); };
  const update = useCallback((fn) => setData(d => fn(d)), []);

  useEffect(() => { try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { } }, [data]);
  useEffect(() => {
    if (data.tasks?.date !== todayStr()) update(d => ({ ...d, tasks: { date: todayStr(), items: (d.tasks?.items || DEFAULT_TASKS.map(t => ({ id: uid(), text: t }))).map(t => ({ ...t, done: false })) } }));
    const iv = setInterval(() => setData(d => d.tasks?.date !== todayStr() ? { ...d, tasks: { date: todayStr(), items: d.tasks.items.map(t => ({ ...t, done: false })) } } : d), 60000);
    const onHash = () => setRoute(readHash());
    window.addEventListener('hashchange', onHash);
    return () => { clearInterval(iv); window.removeEventListener('hashchange', onHash); };
  }, []);

  const go = (view, extra) => {
    const sub = view === 'practice' ? (extra || route.sub || 'reading') : route.sub;
    if (view === 'study') setStudySection(extra || null);
    setRoute({ view, sub });
    const h = view === 'practice' ? `practice-${sub}` : view;
    try { history.replaceState(null, '', '#' + h); } catch (e) { location.hash = h; }
    window.scrollTo({ top: 0 });
  };
  const applyImport = (inc, mode) => {
    const clean = { ...inc }; delete clean.app; delete clean.exportedAt;
    setData(d => mode === 'replace' ? { ...makeInitial(), ...clean, mocks: clean.mocks || [], vocab: clean.vocab || [] } : mergeData(d, clean));
    setModal(null); toast(mode === 'replace' ? 'Yedek yüklendi (tüm veriler değiştirildi)' : 'Yedek mevcut verilerle birleştirildi');
  };
  const props = { data, update, toast, go };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-bg border-b border-line">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-[64px] flex items-center gap-3">
          <button onClick={() => go('dashboard')} className="flex items-center gap-2 min-h-[44px]" aria-label="Dashboard'a git">
            <span className="w-9 h-9 rounded-lg bg-accent text-white grid place-items-center font-display font-extrabold text-[20px]">9</span>
            <span className="font-display font-extrabold text-[22px] leading-none hidden sm:block">IELTS Hazırlık Masası</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <Btn onClick={() => setModal('export')} className="!px-3"><Ic n="Download" /><span className="hidden sm:inline">JSON Yedekle</span></Btn>
            <Btn onClick={() => setModal('import')} className="!px-3"><Ic n="Upload" /><span className="hidden sm:inline">JSON Yükle</span></Btn>
          </div>
        </div>
      </header>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <nav aria-label="Modüller" className="lg:sticky lg:top-[64px] lg:self-start lg:py-6 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-line lg:border-0 mb-5 lg:mb-0">
          <ul className="scroll flex lg:flex-col gap-1 py-2 lg:py-0">
            {NAV.map(n => (
              <li key={n.id} className="flex-none">
                <button onClick={() => go(n.id)} aria-current={route.view === n.id ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-lg font-semibold whitespace-nowrap ${route.view === n.id ? 'bg-ink text-bg' : 'hover:bg-soft'}`}>
                  <Ic n={n.icon} size={19} />{n.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block mt-6 p-3 rounded-lg bg-soft text-[13px] text-mute leading-snug">
            Veriler bu tarayıcıda otomatik saklanır. Başka cihaza taşımak veya güvenceye almak için düzenli olarak <b className="text-ink">JSON Yedekle</b>.
          </div>
        </nav>
        <main className="py-2 lg:py-6 pb-16 min-w-0">
          {route.view === 'dashboard' && <Dashboard {...props} />}
          {route.view === 'study' && <StudyHub {...props} initialSection={studySection} />}
          {route.view === 'practice' && <PracticeLab {...props} sub={route.sub} setSub={(s) => go('practice', s)} />}
          {route.view === 'import' && <ImportHub {...props} />}
        </main>
      </div>

      {modal === 'export' && <ExportModal data={data} onClose={() => setModal(null)} toast={toast} />}
      {modal === 'import' && <ImportModal onClose={() => setModal(null)} onApply={applyImport} />}
      <div aria-live="polite" className={`fixed left-1/2 -translate-x-1/2 bottom-5 z-[60] transition ${toastMsg ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="bg-ink text-bg rounded-lg px-4 py-3 shadow-lg text-[15px] max-w-[90vw]">{toastMsg}</div>
      </div>
    </div>
  );
}

export default App;
