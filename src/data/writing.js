/* =========================================================
   IELTS WRITING SINAV VERİSİ
   Task 1: grafik/tablo/süreç verisiyle (SVG olarak çizilir)
     chart.type:
       'line'    → { title, unit, yMax, yStep, x: [etiketler], series: [{ name, values }] }
       'bar'     → { title, unit, yMax, yStep, categories: [...], series: [{ name, values }] }
       'pie'     → { title, pies: [{ label, slices: [[ad, yüzde], ...] }] }
       'table'   → { title, head: [...], rows: [[...]] }
       'process' → { title, steps: [...] }
   Task 2: soru metni + soru tipi
   Tüm veriler bu platform için hazırlanmış özgün alıştırma verileridir.
   ========================================================= */
import { TASK1_BANK, TASK2_BANK } from './writing-bank.js';

const TASK1_BASE = [
  {
    id: 't1-line-commute', kind: 'Line graph', title: 'Commuting by mode of transport, 2000–2020',
    prompt: 'The graph below shows the percentage of commuters in a European city who used four different modes of transport to travel to work between 2000 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: {
      type: 'line', title: 'Percentage of commuters by mode of transport', unit: '%', yMax: 60, yStep: 10,
      x: ['2000', '2005', '2010', '2015', '2020'],
      series: [
        { name: 'Car', values: [58, 55, 49, 41, 34] },
        { name: 'Bus', values: [22, 21, 20, 19, 17] },
        { name: 'Bicycle', values: [6, 9, 14, 21, 28] },
        { name: 'Train', values: [14, 15, 17, 19, 21] }
      ]
    }
  },
  {
    id: 't1-bar-internet', kind: 'Bar chart', title: 'Daily internet use by age group, 2010 and 2022',
    prompt: 'The bar chart below shows the proportion of people in different age groups who used the internet every day in one country in 2010 and 2022.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: {
      type: 'bar', title: 'Daily internet users by age group', unit: '%', yMax: 100, yStep: 20,
      categories: ['16–24', '25–34', '35–44', '45–54', '55–64', '65+'],
      series: [
        { name: '2010', values: [78, 71, 60, 46, 31, 12] },
        { name: '2022', values: [97, 96, 93, 88, 79, 61] }
      ]
    }
  },
  {
    id: 't1-pie-energy', kind: 'Pie charts', title: 'Household energy use, 1990 and 2020',
    prompt: 'The pie charts below compare how energy was used in an average household in one country in 1990 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: {
      type: 'pie', title: 'Household energy use by purpose',
      pies: [
        { label: '1990', slices: [['Heating', 52], ['Water heating', 21], ['Appliances & electronics', 13], ['Lighting', 9], ['Cooking', 5]] },
        { label: '2020', slices: [['Heating', 38], ['Water heating', 18], ['Appliances & electronics', 29], ['Lighting', 5], ['Cooking', 10]] }
      ]
    }
  },
  {
    id: 't1-table-water', kind: 'Table', title: 'Water use by sector in four countries',
    prompt: 'The table below gives information about water use by sector in four countries in 2020, together with total consumption per person.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: {
      type: 'table', title: 'Water use by sector (% of total) and consumption per person, 2020',
      head: ['Country', 'Agriculture', 'Industry', 'Domestic', 'Total use per person (m³ per year)'],
      rows: [
        ['Egypt', '79%', '7%', '14%', '760'],
        ['Canada', '12%', '69%', '19%', '1,100'],
        ['India', '90%', '2%', '8%', '590'],
        ['Germany', '1%', '83%', '16%', '310']
      ]
    }
  },
  {
    id: 't1-line-tourism', kind: 'Line graph', title: 'International tourist arrivals in three countries',
    prompt: 'The graph below shows the number of international tourist arrivals in three countries between 1995 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: {
      type: 'line', title: 'International tourist arrivals (millions)', unit: 'm', yMax: 50, yStep: 10,
      x: ['1995', '2000', '2005', '2010', '2015', '2019', '2020'],
      series: [
        { name: 'Country A', values: [20, 24, 27, 31, 38, 45, 12] },
        { name: 'Country B', values: [8, 11, 16, 22, 29, 33, 9] },
        { name: 'Country C', values: [15, 16, 15, 17, 18, 19, 6] }
      ]
    }
  },
  {
    id: 't1-bar-subjects', kind: 'Bar chart', title: 'University subject choices by gender',
    prompt: 'The bar chart below shows the number of male and female students who began degree courses in five subject areas at universities in one country in 2021.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: {
      type: 'bar', title: 'New undergraduate students by subject, 2021 (thousands)', unit: 'k', yMax: 60, yStep: 10,
      categories: ['Engineering', 'Medicine', 'Business', 'Education', 'Computer science'],
      series: [
        { name: 'Male', values: [42, 18, 35, 9, 38] },
        { name: 'Female', values: [11, 29, 33, 31, 10] }
      ]
    }
  },
  {
    id: 't1-process-paper', kind: 'Process diagram', title: 'How paper is recycled',
    prompt: 'The diagram below shows the process of recycling used paper.\n\nSummarise the information by selecting and reporting the main features.',
    chart: {
      type: 'process', title: 'The paper recycling process',
      steps: ['Used paper is collected from homes and offices', 'Paper is sorted by grade at the recycling plant', 'Paper is mixed with water and chemicals to make pulp', 'Pulp is screened to remove staples and plastic', 'Ink is removed by air bubbles (de-inking)', 'Pulp is pressed through rollers to remove water', 'Paper is dried and wound onto large reels', 'Reels are cut and delivered to manufacturers']
    }
  }
];

const TASK2_BASE = [
  { id: 't2-free-uni', kind: 'Opinion (agree/disagree)', title: 'Free university education', prompt: 'Some people believe that university education should be free for all students, regardless of their financial background.\n\nTo what extent do you agree or disagree?' },
  { id: 't2-wfh', kind: 'Discussion + opinion', title: 'Working from home', prompt: 'Some people think that working from home benefits both employees and employers, while others believe it has more negative effects.\n\nDiscuss both these views and give your own opinion.' },
  { id: 't2-tourism', kind: 'Advantages / disadvantages', title: 'International tourism', prompt: 'International tourism has grown rapidly in recent decades.\n\nDo the advantages of this development outweigh the disadvantages?' },
  { id: 't2-traffic', kind: 'Problem / solution', title: 'Urban traffic congestion', prompt: 'Traffic congestion is becoming a serious problem in many major cities.\n\nWhat are the causes of this problem, and what measures could be taken to solve it?' },
  { id: 't2-alone', kind: 'Two-part question', title: 'Living alone', prompt: 'In many countries, an increasing number of people are choosing to live alone.\n\nWhy is this happening? Is this a positive or negative development?' },
  { id: 't2-screens', kind: 'Opinion (agree/disagree)', title: 'Children and screen time', prompt: 'Children today spend too much time on electronic devices, and parents should strictly limit their screen time.\n\nTo what extent do you agree or disagree?' },
  { id: 't2-arts', kind: 'Opinion (agree/disagree)', title: 'Government spending on the arts', prompt: 'Some people argue that governments should spend money on public services such as healthcare and education rather than on the arts, such as museums and theatres.\n\nTo what extent do you agree or disagree?' },
  { id: 't2-online', kind: 'Discussion + opinion', title: 'Online and classroom learning', prompt: 'Some people believe that online courses are as effective as traditional classroom teaching, while others think that face-to-face learning cannot be replaced.\n\nDiscuss both these views and give your own opinion.' },
  { id: 't2-obesity', kind: 'Problem / solution', title: 'Childhood obesity', prompt: 'In many countries, the number of overweight children is increasing.\n\nWhat are the main reasons for this, and what can be done to address the problem?' },
  { id: 't2-ageing', kind: 'Positive / negative development', title: 'An ageing population', prompt: 'In many countries, the proportion of older people is steadily increasing.\n\nIs this a positive or negative development?' }
];

/* Eski sorular için seviye ataması */
const BASE_LEVEL = {
  't1-line-commute': 'B1', 't1-bar-internet': 'B1',
  't1-pie-energy': 'B2', 't1-bar-subjects': 'B2', 't1-process-paper': 'B2',
  't1-table-water': 'C1', 't1-line-tourism': 'C1',
  't2-wfh': 'B1', 't2-screens': 'B1', 't2-online': 'B1', 't2-obesity': 'B1',
  't2-free-uni': 'B2', 't2-traffic': 'B2', 't2-alone': 'B2',
  't2-tourism': 'C1', 't2-arts': 'C1', 't2-ageing': 'C1'
};

export const WRITING_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LV_ORDER = Object.fromEntries(WRITING_LEVELS.map((l, i) => [l, i]));
const byLevel = (a, b) => LV_ORDER[a.level] - LV_ORDER[b.level];

/* Tüm sorular, seviyeye göre sıralı (her seviyede 10 Task 1 + 10 Task 2) */
export const TASK1 = [...TASK1_BASE.map(t => ({ ...t, level: BASE_LEVEL[t.id] })), ...TASK1_BANK].sort(byLevel);
export const TASK2 = [...TASK2_BASE.map(t => ({ ...t, level: BASE_LEVEL[t.id] })), ...TASK2_BANK].sort(byLevel);

/* Sınav modları */
export const EXAM_MODES = [
  { id: 'full', name: 'Tam sınav · 60 dk', desc: 'Gerçek sınav gibi: tek 60 dakikalık sayaç, Task 1 ↔ Task 2 arasında serbest geçiş, ikisi birlikte teslim.', tasks: [1, 2], total: 60 },
  { id: 'split', name: 'Geçişli mod · 20 + 40 dk', desc: 'Task 1 için 20 dk, sonra Task 2 için 40 dk. Task 1 süresi bitince otomatik olarak Task 2’ye geçilir; istersen geri dönebilirsin. İkisi birlikte teslim.', tasks: [1, 2], total: 60 },
  { id: 'task1', name: 'Yalnız Task 1 · 20 dk', desc: 'Tek görev pratiği: yalnızca Task 1 raporu.', tasks: [1], total: 20 },
  { id: 'task2', name: 'Yalnız Task 2 · 40 dk', desc: 'Tek görev pratiği: yalnızca Task 2 makalesi.', tasks: [2], total: 40 }
];

/* Resmi 4 değerlendirme kriteri (özetlenmiş, Türkçe açıklamalı) */
export const CRITERIA = {
  1: [
    { id: 'TA', name: 'Task Achievement', tr: 'Görevin başarılması' },
    { id: 'CC', name: 'Coherence & Cohesion', tr: 'Tutarlılık ve bağlantı' },
    { id: 'LR', name: 'Lexical Resource', tr: 'Kelime dağarcığı' },
    { id: 'GRA', name: 'Grammatical Range & Accuracy', tr: 'Dilbilgisi çeşitliliği ve doğruluğu' }
  ],
  2: [
    { id: 'TR', name: 'Task Response', tr: 'Soruya yanıt' },
    { id: 'CC', name: 'Coherence & Cohesion', tr: 'Tutarlılık ve bağlantı' },
    { id: 'LR', name: 'Lexical Resource', tr: 'Kelime dağarcığı' },
    { id: 'GRA', name: 'Grammatical Range & Accuracy', tr: 'Dilbilgisi çeşitliliği ve doğruluğu' }
  ]
};

/* Band açıklamaları (kendi sözlerimizle özet; öz-değerlendirme rehberi) */
export const DESCRIPTORS = {
  TA: {
    9: 'Tüm gereklilikler eksiksiz; overview çok net; ana özellikler ustalıkla seçilmiş ve sunulmuş.',
    8: 'Gereklilikler kapsamlı biçimde karşılanmış; ana özellikler net ve uygun şekilde vurgulanmış.',
    7: 'Net bir overview var; ana eğilimler/farklar seçilmiş ve sayılarla desteklenmiş, ama bazıları daha da geliştirilebilir.',
    6: 'Overview var ama tam net değil; ana özellikler verilmiş, bazı detaylar alakasız veya eksik.',
    5: 'Overview yok ya da belirsiz; ayrıntılar mekanik olarak sıralanmış, ana özellikler yetersiz.',
    4: 'Görev kısmen anlaşılmış; ana özellikler karışık ya da yanlış, veri hatalı aktarılmış.'
  },
  TR: {
    9: 'Sorunun tüm kısımları tam olarak yanıtlanmış; görüş baştan sona net ve fikirler çok iyi geliştirilmiş.',
    8: 'Tüm kısımlar yeterince ele alınmış; fikirler iyi geliştirilmiş ve desteklenmiş.',
    7: 'Tüm kısımlar ele alınmış; net bir görüş var; ana fikirler açıklanmış ama bazen aşırı genelleme var.',
    6: 'Tüm kısımlara değinilmiş ama bazıları yüzeysel; görüş var ama sonuç her yerde net değil.',
    5: 'Soru kısmen yanıtlanmış; görüş belirsiz; fikirler sınırlı ve yeterince geliştirilmemiş.',
    4: 'Soruya yalnızca minimal yanıt; görüş anlaşılmıyor; fikirler tekrar ediyor veya alakasız.'
  },
  CC: {
    9: 'Bağlantılar hiç dikkat çekmeyecek kadar doğal; paragraf yapısı kusursuz.',
    8: 'Bilgi ve fikirler mantıklı sıralanmış; bağlantılar başarılı; paragraflar yerinde.',
    7: 'Mantıklı bir ilerleyiş var; çeşitli bağlaçlar ve referanslar kullanılmış, bazen fazla ya da eksik.',
    6: 'Genel olarak tutarlı; bağlaçlar etkili ama mekanik veya hatalı kullanımlar var; referanslar her zaman net değil.',
    5: 'Bir düzen var ama genel ilerleme zayıf; bağlaçlar yetersiz, tekrarlı ya da yanlış; paragraflama sorunlu.',
    4: 'Bilgi tutarlı bir şekilde düzenlenmemiş; temel bağlaçlar bile yanlış veya tekrarlı.'
  },
  LR: {
    9: 'Geniş ve doğal kelime kullanımı; çok nadir küçük hatalar.',
    8: 'Geniş kelime dağarcığı akıcı ve esnek kullanılmış; az yaygın kelimeler yerinde; nadir hatalar.',
    7: 'Esnek ve yeterli kelime; az yaygın kelimeler ve collocation’lar kullanılmış; ara sıra seçim/yazım hatası.',
    6: 'Görev için yeterli kelime; az yaygın kelime denemeleri var ama bazen yanlış; yazım hataları anlamı bozmuyor.',
    5: 'Sınırlı kelime; tekrarlar fazla; yazım ve kelime yapısı hataları okuyucuyu zorluyor.',
    4: 'Temel ve tekrarlı kelimeler; hatalar anlamı bozuyor.'
  },
  GRA: {
    9: 'Geniş yapı çeşitliliği tam kontrolle; yalnızca çok nadir dil sürçmeleri.',
    8: 'Geniş yapı çeşitliliği; cümlelerin çoğu hatasız; nadir hatalar.',
    7: 'Çeşitli karmaşık yapılar; hatasız cümleler sık; birkaç dilbilgisi/noktalama hatası.',
    6: 'Basit ve karmaşık yapılar karışık; bazı hatalar var ama iletişimi nadiren bozuyor.',
    5: 'Sınırlı yapı çeşitliliği; karmaşık cümle denemeleri genelde hatalı; sık hatalar.',
    4: 'Çok sınırlı yapı; hatalar baskın ve noktalama sık sık yanlış.'
  }
};

/* Görev bazlı kontrol listesi (öz-değerlendirme) */
export const CHECKLIST = {
  1: [
    'Giriş, sorunun paraphrase’ı (kopyalama yok)',
    '“Overall” ile başlayan, sayı içermeyen net bir overview var',
    'Veriler 2 mantıklı gruba ayrılmış (2 body paragrafı)',
    'Ana özellikler somut sayılarla destekleniyor',
    'Karşılaştırma yapılmış (than, whereas, respectively)',
    'Doğru zaman kipi (geçmiş / şimdiki / tahmin)',
    'Trend kelimelerinde çeşitlilik var (tekrar yok)',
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
    'En az 3 farklı karmaşık yapı var (relative, conditional, passive)',
    'Konuya özgü collocation’lar kullanıldı',
    'Sonuç paragrafı yeni fikir içermiyor',
    'En az 250 kelime'
  ]
};

/* Task 1 verisini düz metne çevir (AI promptu için) */
export const chartToText = (chart) => {
  if (!chart) return '';
  switch (chart.type) {
    case 'line':
      return `${chart.title}\n${['Series', ...chart.x].join(' | ')}\n${chart.series.map(s => [s.name, ...s.values.map(v => `${v}${chart.unit === '%' ? '%' : ''}`)].join(' | ')).join('\n')}${chart.unit && chart.unit !== '%' ? `\n(Unit: ${chart.unit === 'm' ? 'millions' : chart.unit === 'k' ? 'thousands' : chart.unit})` : ''}`;
    case 'bar':
      return `${chart.title}\n${['Category', ...chart.series.map(s => s.name)].join(' | ')}\n${chart.categories.map((c, i) => [c, ...chart.series.map(s => `${s.values[i]}${chart.unit === '%' ? '%' : ''}`)].join(' | ')).join('\n')}${chart.unit && chart.unit !== '%' ? `\n(Unit: ${chart.unit === 'k' ? 'thousands' : chart.unit === 'm' ? 'millions' : chart.unit})` : ''}`;
    case 'pie':
      return `${chart.title}\n${chart.pies.map(p => `${p.label}: ${p.slices.map(([n, v]) => `${n} ${v}%`).join(', ')}`).join('\n')}`;
    case 'table':
      return `${chart.title}\n${[chart.head, ...chart.rows].map(r => r.join(' | ')).join('\n')}`;
    case 'process':
      return `${chart.title}\n${chart.steps.map((s, i) => `Stage ${i + 1}: ${s}`).join('\n')}`;
    default:
      return '';
  }
};

/* Band hesapları
   Görev bandı: 4 kriterin ortalaması, en yakın 0.5'e yuvarlanır.
   Writing bandı: Task 2 iki kat ağırlıklı → (T1 + 2 × T2) / 3, en yakın 0.5'e yuvarlanır. */
export const roundHalf = (x) => Math.round(x * 2) / 2;
export const taskBand = (scores, task) => {
  const vals = CRITERIA[task].map(c => scores?.[c.id]).filter(v => v != null && v !== '');
  if (vals.length < 4) return null;
  return roundHalf(vals.reduce((a, b) => a + Number(b), 0) / 4);
};
export const writingBand = (b1, b2) => {
  if (b1 != null && b2 != null) return roundHalf((b1 + 2 * b2) / 3);
  if (b1 != null) return b1;
  if (b2 != null) return b2;
  return null;
};
