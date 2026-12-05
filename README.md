# IELTS Hazırlık Masası

Vite + React + Tailwind CSS ile yazılmış, tamamen tarayıcıda çalışan IELTS Academic hazırlık platformu. Odak alanları **Grammar, Reading ve Writing**.
Sunucu veya veritabanı yok: her kullanıcının verisi **kendi tarayıcısının localStorage** alanında tutulur.

## Modüller

- **Dashboard**:
  - Reading/Writing deneme skorları ve genel band tahmini.
  - Yol haritasındaki aktif aşama ve sıradaki görevler.
  - Grammar özeti, Writing sınav sayısı, Reading denemeleri, öğrenilen kelimeler.
- **Kademeli Görev Yol Haritası** (10 aşama, A1 → Band 8+):
  - Her aşamanın kendi seviyesi, hedefi ve görevleri (grammar, test, reading, writing, kelime, not) vardır.
  - Görevlerin çoğu verilerinden otomatik tamamlanır: konu bitirme, test doğruluğu, reading puanı, writing sınavı ve band, kelime sayısı. Diğerleri elle işaretlenir.
  - Bir aşama bitince sıradaki aşama öne çıkar ve ilerleme çubuğu güncellenir.
  - Son aşamada tam uzunlukta Academic Reading ve 60 dakikalık Task 1 + Task 2 Writing simülasyonu var.
- **CEFR Grammar** (A1, A2, B1, B2, C1, C2; 82 konu, 470 soru). Her konuda şunlar bulunur:
  - Temel mantık ve "ne zaman kullanılır" listesi.
  - Yapısal formüller: olumlu, olumsuz, soru, edilgen/devrik.
  - Yapı tabloları.
  - En az 8 örnek cümle. Bağlama göre etiketlenir (Günlük, Akademik, Writing Task 1, Writing Task 2, IELTS Reading) ve filtrelenebilir.
  - Benzer yapılarla karşılaştırma tabloları ve kuralları (ör. Present Perfect vs Past Simple, Defining vs Non-defining).
  - Sınavda sık yapılan hatalar ve doğru halleri.
  - **Test motoru**: seviye/konu seçimi; 5–30 soru veya tümü; karışık, çözülmemiş ya da yanlış modları; anında kontrol ve açıklamalar.
  - **İstatistikler**: doğru/yanlış sayıları ve başarı yüzdesi (genel, seviye, konu), zayıf konular, 14 günlük aktivite, son testler, Yanlışlarım listesi.
- **Reading Lab**:
  - A1–C2 her seviyede 20 metin (toplam 120). Metin uzunluğu ve soru sayısı seviyeyle artar: A1 ≈110 kelime / 6 soru, C2 ≈500 kelime / 13 soru.
  - Soru tipleri: TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN, çoktan seçmeli, cümle tamamlama, paragraf eşleştirme.
  - Seviye çipleri (çözülen/toplam sayısıyla), "Rastgele" düğmesi (önce çözülmemiş metinler) ve en iyi skor işaretleri.
  - Pasaja göre zamanlayıcı, cevap kontrolü, açıklamalar, kelime defterine ekleme.
  - Sonuç geçmişi, band hesaplayıcı ve strateji notları.
- **Writing Sınavı** (bilgisayarda IELTS formatı):
  - Bölünmüş ekran: solda görev ve grafik, sağda yazı alanı. Ayırıcı sürüklenebilir.
  - Süre seçenekleri: tek 60 dakika, 20 + 40 bölünmüş, tek başına Task 1 (20 dk) veya Task 2 (40 dk).
  - Alt gezinmeyle Task 1 ↔ Task 2 arasında tek tıkla geçilir ve iki metin aynı oturumda gönderilir.
  - Kalan süre uyarıları; süre bitince otomatik teslim.
  - Sayfa yenilense de sınav kaldığı yerden devam eder.
  - Her seviyede (A1–C2) 10 Task 1 + 10 Task 2 sorusu (toplam 120). Seviye filtresi ve "Rastgele" seçim (önce yazılmamış sorular).
  - Task 1 için SVG çizgi, sütun ve pasta grafikleri, tablo ve süreç diyagramı.
  - Sınav sonrası:
    - kelime sayıları (min 150/250) ve görev başına harcanan süre
    - 4 resmi kritere (TA/TR, CC, LR, GRA) göre öz değerlendirme ve band açıklamaları
    - kontrol listesi ve Writing band hesabı
    - iki metni birlikte puanlatan, kopyalanabilir AI istemi
  - Sınav geçmişi.
- **Kelime Defteri**: durumlar (yeni, öğreniliyor, ezberlendi), etiketler (reading, writing, grammar, general), flashcard.
- **Kaynak Ekle (JSON / PDF)**:
  - **JSON ekle**: şemaya uygun reading setleri, kelime listeleri ve notlar. Bir LLM'e içerik ürettirmek için hazır istem de var.
  - **PDF kitaplığım**:
    - PDF kitapları sürükle-bırak ile yükle; birden fazla dosya seçilebilir.
    - Uygulama içinde oku: sayfa çevirme, yakınlaştırma, ← → tuşları. Kaldığın sayfa hatırlanır.
    - Sayfa veya sayfa aralığından metin çıkar (en fazla 40 sayfa). Metin düzenlenebilir.
    - Çıkarılan metni Reading/Writing/Grammar notu olarak kaydet.
    - Metinden IELTS reading testi oluştur: hazır istemi bir yapay zekâya ver, dönen JSON'u yapıştır. Test Reading Lab'e eklenir.
    - Metinde bir kelimeyi seçip kelime defterine ekle. Geçtiği cümle örnek olarak gelir.
    - Taranmış (resim) PDF'ler okunabilir ama metinleri çıkarılamaz.
- **Yedekleme**: üst bardan JSON dışa ve içe aktarma (birleştirme veya üzerine yazma).

Listening ve Speaking modülleri bu sürümde kaldırıldı. Eski verilerdeki ilgili kayıtlar ilk açılışta otomatik temizlenir (`migrate`).

## Kurulum

Gerekli: Node.js 18 veya üzeri.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # üretim çıktısı: dist/
npm run preview   # dist/ klasörünü yerelde sunar
npm run validate  # grammar içeriğinin yapısını doğrular
npm run validate:content  # reading ve writing bankalarını doğrular (seviye başına sayılar, cevaplar, grafik verileri)
npm run icons     # src/lib/icons.js dosyasını kullanılan ikonlara göre yeniden üretir
```

## Proje yapısı

```
index.html
vercel.json                Vercel: SPA yönlendirme, önbellek ve güvenlik başlıkları
package.json
vite.config.js  tailwind.config.js  postcss.config.js
public/favicon.svg
scripts/
  gen-icons.cjs            Kaynakta geçen lucide ikonlarından src/lib/icons.js üretir
  validate-grammar.mjs     Her konunun zengin anlatım katmanını kontrol eder
  validate-content.mjs     Reading/Writing bankaları: 20 metin ve 10+10 soru/seviye, cevap anahtarı, boşluk kelime sınırı, grafik tutarlılığı
src/
  main.jsx                 React giriş noktası
  App.jsx                  Üst bar, gezinme, hash tabanlı yönlendirme, sekmeler arası senkron
  index.css                Tailwind, tema ve grafik renk değişkenleri
  lib/
    core.jsx               Ortak UI, localStorage yükleme/kaydetme, veri göçü (migrate)
    grammar.js             Konu + zengin katman birleşimi, soru dizini, istatistikler
    roadmap.js             Yol haritası görevlerinin otomatik değerlendirmesi
    pdf.js                 PDF kitaplığı: IndexedDB, pdf.js yükleme, metin çıkarma
    icons.js               Kullanılan lucide ikonları (üretilmiş dosya)
  data/
    roadmap.js             10 aşamalı görev planı
    writing.js             Task 1/Task 2 sorularının birleşimi (seviyeli), süre modları, band tanımları
    writing-bank.js        Seviyelere göre ek Task 1 grafikleri ve Task 2 soruları
    reading/               Seviyeli reading bankası: build.js (kısa yazım → şema), a1…c2b.js, index.js (ALL_READING)
    reading-graded.js      A2–B2 kademeli reading pasajları (eski)
    practice.js            Academic reading pasajları, band tabloları, JSON şeması, LLM istemi
    study.js               Writing, Reading ve Grammar strateji notları
    grammar/a1.js … c2.js  Konular, tablolar, örnekler ve sorular
    grammar/rich/a1.js … c2.js  Zengin anlatım katmanı (konu id'sine göre)
  components/
    Dashboard.jsx  Roadmap.jsx  ReadingLab.jsx  VocabBook.jsx
    StudyNotes.jsx  ImportHub.jsx  PdfLibrary.jsx  Backup.jsx
    grammar/  GrammarHub.jsx  GrammarTest.jsx  GrammarStats.jsx
    writing/  WritingLab.jsx  TaskCharts.jsx
legacy/                    Eski tek dosyalık sürüm (derlemeye dahil değil)
```

## Veri modeli (localStorage, anahtar `ielts-desk-v1`)

| Alan | İçerik |
|---|---|
| `version` | Veri modeli sürümü (2) |
| `completed` | Tamamlanan grammar konuları `{ topicId: true }` |
| `grammarStats`, `grammarSessions`, `grammarRecent` | Soru bazında deneme/doğru kayıtları, test oturumları, son cevaplar |
| `roadmap` | `{ done: { taskId: true }, startedAt }`: elle işaretlenen görevler |
| `writingExams` | Teslim edilen sınavlar: metinler, kelime sayıları, süreler, kriter puanları, band |
| `writingWip` | Devam eden sınav (sayfa yenilenince kaldığı yerden sürer) |
| `practiceLog` | Reading denemeleri (son 100) |
| `mocks` | Reading/Writing deneme skorları |
| `vocab`, `custom` | Kelime defteri ve içe aktarılan içerik. PDF'ten gelenlerde `source` alanı kitabı ve sayfaları gösterir |

**PDF dosyaları** localStorage'a sığmadığı için tarayıcının **IndexedDB** alanında tutulur: veritabanı `ielts-desk-files`, depo `pdfs`. JSON yedeği PDF'lerin kendisini içermez; başka cihazda PDF'i yeniden yüklemek gerekir. PDF'lerden oluşturulan notlar, testler ve kelimeler yedeğe dahildir.

Hiçbir veri sunucuya gönderilmez. Aynı adresi kullanan kişiler birbirinin verisini göremez. Başka cihaza geçerken **Dışa aktar / İçe aktar** kullanın.

## GitHub'a yükleme

```bash
git init
git add .
git commit -m "IELTS Hazırlık Masası"
git branch -M main
git remote add origin https://github.com/<kullanici-adi>/<repo-adi>.git
git push -u origin main
```

`node_modules/` ve `dist/` klasörleri `.gitignore` ile dışarıda bırakılır.

## Vercel'e yayınlama

1. vercel.com üzerinden **Add New → Project** ile GitHub reposunu içe aktarın.
2. Framework otomatik olarak **Vite** algılanır. `vercel.json` içinde de build komutu (`npm run build`) ve çıktı klasörü (`dist`) tanımlıdır.
3. **Deploy**'a basın. Sonraki her `git push` otomatik olarak yeniden yayınlanır.

`vercel.json` içindeki `rewrites` kuralı tüm yolları `index.html`'e yönlendirir. Böylece doğrudan açılan bağlantılar 404 vermez.

## Yeni grammar konusu ekleme

1. `src/data/grammar/<seviye>.js` içindeki `topics` dizisine temel konuyu ekleyin:

```js
{
  id: 'b1-yeni-konu',          // benzersiz olmalı
  t: 'Konu başlığı',
  s: 'Kısa özet',
  u: ['Kullanım maddesi 1', 'Kullanım maddesi 2'],
  tb: [{ c: 'Tablo başlığı', h: ['Sütun 1', 'Sütun 2'], r: [['a', 'b'], ['c', 'd']] }],
  ex: ['Example sentence.'],
  m: [['Yanlış cümle', 'Doğru cümle', 'Neden']],
  n: 'İpucu',
  qs: [
    ['Çoktan seçmeli soru ___ .', ['seçenek A', 'seçenek B', 'seçenek C'], 1, 'Açıklama'],
    ['Boşluk doldurma ___ .', 'cevap|alternatif cevap', 'Açıklama']
  ]
}
```

2. `src/data/grammar/rich/<seviye>.js` içine aynı `id` ile zengin katmanı ekleyin:

```js
'b1-yeni-konu': {
  lg: 'Yapının temel mantığı (paragraf)',
  wn: ['Ne zaman kullanılır 1', 'Ne zaman kullanılır 2'],
  f: [['Olumlu', 'Özne + fiil …', 'Örnek'], ['Olumsuz', '…', '…'], ['Soru', '…', '…']],
  x: [['G', 'Günlük örnek'], ['A', 'Akademik örnek'], ['W1', 'Task 1 örneği'], ['W2', 'Task 2 örneği'], ['R', 'Reading örneği'], ['A', '…']],
  c: [{ t: 'X vs Y', h: ['', 'X', 'Y'], r: [['Anlam', '…', '…']], k: 'Ayırt etme kuralı' }],
  mx: [['Yanlış', 'Doğru', 'Neden']]
}
```

3. `npm run validate` çalıştırın. Bu komut eksik alanları, sütun sayısı uyuşmazlıklarını ve 6'dan az bağlamlı örneği raporlar.

Kurallar:
- Çoktan seçmeli sorularda üçüncü öğe doğru seçeneğin sıra numarasıdır (0'dan başlar).
- Boşluk doldurma sorularında kabul edilen cevaplar `|` ile ayrılır.
- Soru kimlikleri `konuId#sıra` biçimindedir. İstatistiklerin kaymaması için yeni soruları listenin sonuna ekleyin.

## İçe aktarılabilir içerik (JSON)

**Kaynak Ekle → JSON ekle** sekmesi şu türleri kabul eder: `reading`, `vocabulary`, `study_note`. Not bölümleri `writing`, `reading` ve `grammar` olabilir. Ayrıntılı şema ve örnek uygulamanın içinde gösterilir ve kopyalanabilir.
