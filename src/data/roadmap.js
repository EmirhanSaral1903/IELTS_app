/* =========================================================
   KADEMELİ GÖREV YOL HARİTASI
   A1 temelinden Band 8+ IELTS sınav seviyesine 10 aşama.
   Her aşama bir öncekinin üzerine kurulur.

   Görev biçimi:
     { id, text, kind, link: [view, extra], auto?: ölçüt }
   kind: 'grammar' | 'test' | 'reading' | 'writing' | 'vocab' | 'notes' | 'exam' | 'practice'
   link: görevin açacağı ekran → go(view, extra)
   auto (otomatik ölçüt; yoksa görev elle işaretlenir):
     { type: 'grammarTopics', ids: [...] }                       konular "Tamamlandı" işaretli
     { type: 'grammarLevel', level, min, answered }               seviye başarı %min, en az `answered` farklı soru
     { type: 'grammarOverall', min, answered }                    tüm seviyeler
     { type: 'grammarSession', mode: ['wrong', 'everWrong', 'retry'], n }  yanlış tekrar oturumu sayısı
     { type: 'reading', ids: [...], min }                         her pasajda en az %min
     { type: 'readingCount', n, min }                             %min üzeri n pasaj denemesi
     { type: 'vocabMastered', n }                                 "Ezberlendi" durumundaki kelime sayısı
     { type: 'vocabTotal', n }                                    defterdeki toplam kelime
     { type: 'notes', ids: [...] }                                strateji notları "Tamamlandı"
     { type: 'writingTask', task: 1 | 2, n }                      minimum kelimeyi geçen teslim sayısı
     { type: 'writingFull', n, inTime?: true }                    60 dk'lık iki görevli tam sınav sayısı
     { type: 'writingBand', min }                                 öz-değerlendirme bandı ≥ min olan tam sınav
   ========================================================= */
import { A1 } from './grammar/a1.js';
import { A2 } from './grammar/a2.js';
import { B1 } from './grammar/b1.js';
import { B2 } from './grammar/b2.js';
import { C1 } from './grammar/c1.js';
import { C2 } from './grammar/c2.js';

const ids = (lv, from, to) => lv.topics.slice(from, to).map(t => t.id);
const titles = (lv, from, to) => lv.topics.slice(from, to).map(t => t.t.split(' (')[0]).join(', ');

export const ROADMAP = [
  {
    id: 'st1', n: 1, level: 'A1', band: 'Başlangıç', title: 'Temel cümle yapıları',
    goal: 'İngilizce cümlenin iskeletini kur: to be, zamirler, article, çoğul isimler ve present simple. Her şey bu temelin üzerine inşa edilecek.',
    focus: titles(A1, 0, 8),
    tasks: [
      { id: 'st1-g', kind: 'grammar', text: `A1 konularının ilk 8’ini çalış ve “Tamamlandı” işaretle (${titles(A1, 0, 8)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(A1, 0, 8) } },
      { id: 'st1-t', kind: 'test', text: 'A1 testinde en az 20 farklı soru çöz ve %60 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'A1', min: 60, answered: 20 } },
      { id: 'st1-v', kind: 'vocab', text: 'Kelime defterinde 8 kelimeyi “Ezberlendi” durumuna getir (flashcard ile)', link: ['vocab'], auto: { type: 'vocabMastered', n: 8 } },
      { id: 'st1-p', kind: 'practice', text: 'Kendini tanıtan 8 cümle yaz: adın, yaşın, mesleğin, şehrin, günlük rutinin (am/is/are + present simple)', link: ['grammar', 'grammar-topic-a1-present-simple'] }
    ]
  },
  {
    id: 'st2', n: 2, level: 'A1 → A2', band: 'Başlangıç', title: 'Zamanlar ve kısa okuma parçaları',
    goal: 'A1’i tamamla, şimdiki zamanları ayırt et ve ilk kısa İngilizce metnini soru çözerek oku.',
    focus: titles(A1, 8, 16),
    tasks: [
      { id: 'st2-g', kind: 'grammar', text: `Kalan A1 konularını tamamla (${titles(A1, 8, 16)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(A1, 8, 16) } },
      { id: 'st2-t', kind: 'test', text: 'A1 genelinde en az 40 farklı soru çöz ve %70 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'A1', min: 70, answered: 40 } },
      { id: 'st2-r', kind: 'reading', text: 'A2 kısa okuma “A Saturday at the Market” metninde en az %65 doğru yap', link: ['reading', 'gr-a2-market'], auto: { type: 'reading', ids: ['gr-a2-market'], min: 65 } },
      { id: 'st2-p', kind: 'practice', text: 'Günlük rutinini anlatan 80 kelimelik bir paragraf yaz (sıklık zarfları + present simple + present continuous)', link: ['grammar', 'grammar-topic-a1-frequency'] }
    ]
  },
  {
    id: 'st3', n: 3, level: 'A2', band: 'Band 3–4', title: 'Geçmiş ve gelecek zamanlar',
    goal: 'Olayları geçmişte anlat, planlarını ve tahminlerini gelecek zamanla ifade et; karşılaştırma yapmaya başla.',
    focus: titles(A2, 0, 8),
    tasks: [
      { id: 'st3-g', kind: 'grammar', text: `A2 konularının ilk 8’ini tamamla (${titles(A2, 0, 8)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(A2, 0, 8) } },
      { id: 'st3-t', kind: 'test', text: 'A2 testinde en az 25 farklı soru çöz ve %60 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'A2', min: 60, answered: 25 } },
      { id: 'st3-v', kind: 'vocab', text: 'Kelime defterinde toplam 25 kelimeye ulaş (Reading’de kelime seçerek veya elle ekleyerek)', link: ['vocab'], auto: { type: 'vocabTotal', n: 25 } },
      { id: 'st3-p', kind: 'practice', text: 'Geçen hafta sonunu anlatan 100 kelimelik bir metin yaz (past simple + past continuous + “when/while”)', link: ['grammar', 'grammar-topic-a2-past-continuous'] }
    ]
  },
  {
    id: 'st4', n: 4, level: 'A2 → B1', band: 'Band 4–4.5', title: 'Karşılaştırma, miktar ve ilk akademik dil',
    goal: 'A2’yi bitir; karşılaştırma ve miktar ifadeleriyle Writing Task 1 dilinin temellerini at, B1 seviyesinde bir metin oku.',
    focus: titles(A2, 8, 15),
    tasks: [
      { id: 'st4-g', kind: 'grammar', text: `Kalan A2 konularını tamamla (${titles(A2, 8, 15)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(A2, 8, 15) } },
      { id: 'st4-t', kind: 'test', text: 'A2 genelinde en az 50 farklı soru çöz ve %70 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'A2', min: 70, answered: 50 } },
      { id: 'st4-r', kind: 'reading', text: 'B1 okuma “Why Teenagers Stay Up Late” metninde en az %60 doğru yap', link: ['reading', 'gr-b1-sleep-teens'], auto: { type: 'reading', ids: ['gr-b1-sleep-teens'], min: 60 } },
      { id: 'st4-n', kind: 'notes', text: 'Writing strateji notu: “Task 1: Trend, oran ve karşılaştırma ifadeleri” notunu oku ve tamamla', link: ['writing', 'notes'], auto: { type: 'notes', ids: ['w1-language'] } },
      { id: 'st4-p', kind: 'practice', text: 'İki şehri karşılaştıran 120 kelimelik bir paragraf yaz (comparatives, superlatives, much/many, a few/a little)', link: ['grammar', 'grammar-topic-a2-comparatives'] }
    ]
  },
  {
    id: 'st5', n: 5, level: 'B1', band: 'Band 4.5–5', title: 'Bağlantılı anlatım ve ilk Task 1',
    goal: 'Present perfect, past perfect, koşul cümleleri ve passive ile bağlantılı paragraflar kur; ilk Writing Task 1 raporunu süreli yaz.',
    focus: titles(B1, 0, 8),
    tasks: [
      { id: 'st5-g', kind: 'grammar', text: `B1 konularının ilk 8’ini tamamla (${titles(B1, 0, 8)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(B1, 0, 8) } },
      { id: 'st5-t', kind: 'test', text: 'B1 testinde en az 30 farklı soru çöz ve %60 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'B1', min: 60, answered: 30 } },
      { id: 'st5-n', kind: 'notes', text: 'Writing strateji notu: “Task 1: Süre, puanlama ve 4 paragraf yapısı” notunu tamamla', link: ['writing', 'notes'], auto: { type: 'notes', ids: ['w1-structure'] } },
      { id: 'st5-w', kind: 'writing', text: 'Writing Simülatörü → “Yalnız Task 1 (20 dk)” modunda en az 150 kelimelik bir rapor teslim et', link: ['writing', 'exam'], auto: { type: 'writingTask', task: 1, n: 1 } }
    ]
  },
  {
    id: 'st6', n: 6, level: 'B1 → B2', band: 'Band 5–5.5', title: 'Akademik yapılara giriş ve ilk Task 2',
    goal: 'B1’i tamamla, uzun bir okuma metnini 15 dakikada çöz ve ilk Task 2 makaleni 40 dakikada yaz.',
    focus: titles(B1, 8, 15),
    tasks: [
      { id: 'st6-g', kind: 'grammar', text: `Kalan B1 konularını tamamla (${titles(B1, 8, 15)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(B1, 8, 15) } },
      { id: 'st6-t', kind: 'test', text: 'B1 genelinde en az 60 farklı soru çöz ve %70 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'B1', min: 70, answered: 60 } },
      { id: 'st6-r', kind: 'reading', text: 'B2 okuma “The Hidden Life of Plastic Bottles” metninde en az %60 doğru yap (15 dk)', link: ['reading', 'gr-b2-plastic'], auto: { type: 'reading', ids: ['gr-b2-plastic'], min: 60 } },
      { id: 'st6-n', kind: 'notes', text: 'Writing strateji notu: “Task 2: Makale tipleri ve her birinin planı” notunu tamamla', link: ['writing', 'notes'], auto: { type: 'notes', ids: ['w2-types'] } },
      { id: 'st6-w', kind: 'writing', text: 'Writing Simülatörü → “Yalnız Task 2 (40 dk)” modunda en az 250 kelimelik bir makale teslim et', link: ['writing', 'exam'], auto: { type: 'writingTask', task: 2, n: 1 } }
    ]
  },
  {
    id: 'st7', n: 7, level: 'B2', band: 'Band 5.5–6', title: 'Karmaşık cümleler ve tam akademik pasaj',
    goal: 'Third/mixed conditional, ileri passive, relative ve participle clause’larla cümle çeşitliliğini artır; ilk tam Academic pasajı 20 dakikada çöz.',
    focus: titles(B2, 0, 7),
    tasks: [
      { id: 'st7-g', kind: 'grammar', text: `B2 konularının ilk 7’sini tamamla (${titles(B2, 0, 7)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(B2, 0, 7) } },
      { id: 'st7-t', kind: 'test', text: 'B2 testinde en az 30 farklı soru çöz ve %60 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'B2', min: 60, answered: 30 } },
      { id: 'st7-r', kind: 'reading', text: 'Academic Passage 1 “The Return of the City Farm” pasajında 20 dakikada en az %60 doğru yap', link: ['reading', 'rd-urban-farming'], auto: { type: 'reading', ids: ['rd-urban-farming'], min: 60 } },
      { id: 'st7-n', kind: 'notes', text: 'Reading strateji notu: “Reading soru tipleri ve çözüm stratejileri” notunu tamamla', link: ['reading', 'notes'], auto: { type: 'notes', ids: ['r-types'] } },
      { id: 'st7-w', kind: 'writing', text: 'Toplam 2 Task 1 raporu teslim et (farklı grafik türleriyle: line, bar, pie veya tablo)', link: ['writing', 'exam'], auto: { type: 'writingTask', task: 1, n: 2 } },
      { id: 'st7-v', kind: 'vocab', text: 'Kelime defterinde 30 kelimeyi “Ezberlendi” durumuna getir', link: ['vocab'], auto: { type: 'vocabMastered', n: 30 } }
    ]
  },
  {
    id: 'st8', n: 8, level: 'B2+', band: 'Band 6–6.5', title: 'Tutarlılık, karşıtlık ve hata temizliği',
    goal: 'B2’yi tamamla; bağlaçlar, reporting verbs ve article kullanımıyla Coherence & Cohesion puanını yükselt, yanlış yaptığın soruları sistemli olarak tekrar et.',
    focus: titles(B2, 7, 14),
    tasks: [
      { id: 'st8-g', kind: 'grammar', text: `Kalan B2 konularını tamamla (${titles(B2, 7, 14)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(B2, 7, 14) } },
      { id: 'st8-t', kind: 'test', text: 'B2 genelinde en az 60 farklı soru çöz ve %70 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'B2', min: 70, answered: 60 } },
      { id: 'st8-x', kind: 'test', text: '“Yanlışlarım” ekranından veya test modunda yanlış soruları yeniden çözdüğün en az 2 oturum tamamla', link: ['grammar', 'grammar-wrong'], auto: { type: 'grammarSession', mode: ['wrong', 'everWrong', 'retry'], n: 2 } },
      { id: 'st8-r', kind: 'reading', text: 'Academic Passage 2 “The Busy Sleeping Brain” pasajında 20 dakikada en az %65 doğru yap', link: ['reading', 'rd-sleep-memory'], auto: { type: 'reading', ids: ['rd-sleep-memory'], min: 65 } },
      { id: 'st8-n', kind: 'notes', text: 'Writing notları: “Task 2: Body paragrafı (PEEL) ve tutarlılık” ve “Reading tuzak kelimeler ve paraphrase avı” notlarını tamamla', link: ['writing', 'notes'], auto: { type: 'notes', ids: ['w2-paragraph', 'r-traps'] } },
      { id: 'st8-w', kind: 'writing', text: 'Toplam 3 Task 2 makalesi teslim et (farklı soru tipleri: opinion, discussion, problem/solution)', link: ['writing', 'exam'], auto: { type: 'writingTask', task: 2, n: 3 } }
    ]
  },
  {
    id: 'st9', n: 9, level: 'C1', band: 'Band 7', title: 'Akademik ton ve ilk 60 dakikalık sınav',
    goal: 'Inversion, cleft, nominalisation ve hedging ile akademik üslubu yakala; ilk tam 60 dakikalık Writing sınavını (Task 1 + Task 2) gerçek sınav akışında tamamla.',
    focus: titles(C1, 0, 12),
    tasks: [
      { id: 'st9-g', kind: 'grammar', text: `Tüm C1 konularını tamamla (${titles(C1, 0, 12)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(C1, 0, 12) } },
      { id: 'st9-t', kind: 'test', text: 'C1 testinde en az 50 farklı soru çöz ve %65 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'C1', min: 65, answered: 50 } },
      { id: 'st9-r', kind: 'reading', text: 'Her iki Academic pasajda da en az %70 doğruya ulaş', link: ['reading', 'rd-urban-farming'], auto: { type: 'reading', ids: ['rd-urban-farming', 'rd-sleep-memory'], min: 70 } },
      { id: 'st9-n', kind: 'notes', text: 'Notlar: “Task 2: Band 8+ kalıplar”, “Complex sentences” ve “İsimleştirme (nominalisation)” notlarını tamamla', link: ['writing', 'notes'], auto: { type: 'notes', ids: ['w2-band8', 'g-complex', 'g-nominal'] } },
      { id: 'st9-w', kind: 'exam', text: 'Writing Simülatörü → “Tam sınav (60 dk)” modunda Task 1 + Task 2’yi aynı oturumda teslim et; iki görev de minimum kelimeyi geçsin', link: ['writing', 'exam'], auto: { type: 'writingFull', n: 1 } },
      { id: 'st9-v', kind: 'vocab', text: 'Kelime defterinde 50 kelimeyi “Ezberlendi” durumuna getir', link: ['vocab'], auto: { type: 'vocabMastered', n: 50 } }
    ]
  },
  {
    id: 'st10', n: 10, level: 'C2', band: 'Band 8+', title: 'Gerçek sınav simülasyonu',
    goal: 'C2 yapılarını hatasız kullan; tam süreli Academic Reading ve 60 dakikalık gerçek IELTS Writing Task 1 + Task 2 simülasyonlarını süre aşımı olmadan tekrar tekrar tamamla.',
    focus: titles(C2, 0, 10),
    tasks: [
      { id: 'st10-g', kind: 'grammar', text: `Tüm C2 konularını tamamla (${titles(C2, 0, 10)})`, link: ['grammar', 'grammar'], auto: { type: 'grammarTopics', ids: ids(C2, 0, 10) } },
      { id: 'st10-t', kind: 'test', text: 'C2 testinde en az 40 farklı soru çöz ve %70 başarıya ulaş', link: ['grammar', 'grammar-test'], auto: { type: 'grammarLevel', level: 'C2', min: 70, answered: 40 } },
      { id: 'st10-o', kind: 'test', text: 'Tüm seviyelerde en az 300 farklı soru çöz ve genel başarını %80’e çıkar', link: ['grammar', 'grammar-stats'], auto: { type: 'grammarOverall', min: 80, answered: 300 } },
      { id: 'st10-r', kind: 'reading', text: 'Tam süreli Academic Reading: her iki Academic pasajda ve B2 metninde en az %80 doğru yap', link: ['reading', 'rd-sleep-memory'], auto: { type: 'reading', ids: ['rd-urban-farming', 'rd-sleep-memory', 'gr-b2-plastic'], min: 80 } },
      { id: 'st10-r2', kind: 'reading', text: '60 dakikalık tam Reading provası: 2 hazır pasaj + Kaynak/JSON Ekle ile eklediğin 1 akademik pasajı arka arkaya, toplam 60 dakikada çöz', link: ['import'] },
      { id: 'st10-w', kind: 'exam', text: 'Süre aşımı olmadan 3 tam 60 dakikalık Writing sınavı teslim et', link: ['writing', 'exam'], auto: { type: 'writingFull', n: 3, inTime: true } },
      { id: 'st10-b', kind: 'exam', text: 'Bir tam sınavda öz-değerlendirme Writing bandın en az 7.5 olsun (AI değerlendirmesiyle karşılaştır)', link: ['writing', 'history'], auto: { type: 'writingBand', min: 7.5 } },
      { id: 'st10-v', kind: 'vocab', text: 'Kelime defterinde 80 kelimeyi “Ezberlendi” durumuna getir', link: ['vocab'], auto: { type: 'vocabMastered', n: 80 } }
    ]
  }
];

export const KIND_INFO = {
  grammar: { name: 'Grammar konu', icon: 'Languages' },
  test: { name: 'Grammar test', icon: 'ClipboardCheck' },
  reading: { name: 'Reading', icon: 'BookOpen' },
  writing: { name: 'Writing', icon: 'PenLine' },
  exam: { name: 'Sınav simülasyonu', icon: 'Timer' },
  vocab: { name: 'Kelime', icon: 'BookMarked' },
  notes: { name: 'Strateji notu', icon: 'Lightbulb' },
  practice: { name: 'Serbest yazma', icon: 'Edit3' }
};
