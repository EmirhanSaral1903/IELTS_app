# 📘 IELTS Hazırlık Masası

**A1'den Band 8+'ya kadar, tamamen tarayıcıda çalışan IELTS Academic hazırlık platformu.**
Grammar, Reading ve Writing'e odaklanır. Sunucu yok, hesap yok, veritabanı yok: tüm ilerlemen kendi tarayıcında saklanır.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![pdf.js](https://img.shields.io/badge/pdf.js-4-E44D26)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

---

## İçindekiler

- [Neler var?](#neler-var)
- [İçerik özeti](#içerik-özeti)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Modüller](#modüller)
- [Verilerin nerede?](#verilerin-nerede)
- [Proje yapısı](#proje-yapısı)
- [İçerik ekleme](#içerik-ekleme)
- [Vercel'e yayınlama](#vercele-yayınlama)
- [Bulut senkronizasyonu (Supabase)](#bulut-senkronizasyonu-supabase)
- [AI puanlaması (Writing ve Speaking)](#ai-puanlaması-writing-ve-speaking)

---

## Neler var?

| | |
|---|---|
| 👋 **Kişisel başlangıç** | İlk açılışta ad, hedef band, sınav tarihi ve seviye sorulur; herkes sıfırdan, kendi planıyla başlar. |
| 🗺️ **Yol haritası** | 10 aşamalı plan (A1 → Band 8+). Görevlerin çoğu senin verinden otomatik tamamlanır. |
| 📐 **CEFR Grammar** | A1–C2 arası 82 konu: formüller, tablolar, bağlamlı örnekler, karşılaştırmalar, sık hatalar ve test motoru. |
| 📖 **Reading Lab** | Her seviyede 20 metin. IELTS soru tipleri, zamanlayıcı, açıklamalı cevaplar ve band tahmini. |
| 📝 **Tam Reading denemesi** | Gerçek sınav gibi 3 metin, tek 60 dakikalık sayaç; sonuç resmi tabloyla band'e çevrilir ve deneme grafiğine eklenebilir. |
| ✍️ **Writing Sınavı** | Bilgisayar tabanlı IELTS arayüzü: bölünmüş ekran, tek 60 dakikalık sayaç, Task 1 grafikleri, 4 kriterle öz değerlendirme. |
| ✨ **AI Writing puanı** *(isteğe bağlı)* | Yapay zekâ (Claude ya da EVREN gibi uyumlu bir sağlayıcı) metni 4 resmi kritere göre puanlar; hataları düzeltir, kelime önerir, Band 8–9 örnek paragraf yazar. |
| 🎧 **Listening Lab** | 2 tam test (4 bölüm, 40 soru), gerçek sınav akışı (30 sn okuma, ses bir kez, 2 dk kontrol), bölüm bölüm çalışma, konuşma metni ve band. Ses tarayıcının İngilizce sesleriyle üretilir. |
| 🎤 **Speaking Pratiği** | Part 1, 2 (1 dk hazırlık + 2 dk konuşma) ve 3 soruları; ses kaydı, canlı yazıya dökme ve isteğe bağlı AI puanı (akıcılık, kelime, dilbilgisi). |
| 🔁 **Hata Defteri** | Grammar, Reading ve Listening'de yanlış yaptığın sorular ile AI'ın bulduğu Writing/Speaking hataları 1 → 3 → 7 → 14 gün arayla yeniden sorulur. |
| 📅 **Günlük plan** | Her gün kelime tekrarı, 15 grammar sorusu, bir Reading metni ve gerekirse Writing; 🔥 çalışma serisi ve haftalık süre hedefi. |
| 🗂️ **Kelime Defteri** | Metinlerden seçerek kelime ekleme ve **aralıklı tekrar** (Leitner): bildiğin kartlar 1 → 3 → 7 → 14 → 30 → 60 gün arayla gelir. |
| 📱 **Uygulama olarak yükle** | PWA: telefona/bilgisayara kurulur, tam ekran açılır ve **internet olmadan da** çalışır. |
| 📚 **PDF kitaplığı** | Kendi kitaplarını yükle, uygulamada oku, metin çıkar, not/test/kelime oluştur. |
| 💾 **Yedekleme** | Tüm veriyi tek JSON dosyası olarak dışa/içe aktar. |
| ☁️ **Bulut hesabı** *(isteğe bağlı)* | E-postayla şifresiz giriş; ilerleme Supabase'e kaydedilir ve telefon/bilgisayar arasında eşitlenir. |

## İçerik özeti

| Seviye | Grammar | Reading metni | Writing Task 1 | Writing Task 2 |
|:---:|:---:|:---:|:---:|:---:|
| A1 | ✓ | 20 · ~110 kelime · 6 soru | 10 | 10 |
| A2 | ✓ | 20 · ~170 kelime · 7 soru | 10 | 10 |
| B1 | ✓ | 20 · ~250 kelime · 8 soru | 10 | 10 |
| B2 | ✓ | 20 · ~300 kelime · 10 soru | 10 | 10 |
| C1 | ✓ | 20 · ~400 kelime · 12 soru | 10 | 10 |
| C2 | ✓ | 20 · ~480 kelime · 13 soru | 10 | 10 |
| **Toplam** | **82 konu · 470 soru** | **120 metin** | **60** | **60** |

Listening: 2 tam test · 8 bölüm · 80 soru (form/not doldurma, çoktan seçmeli, eşleştirme; Türkçe açıklamalı).

Tüm reading metinleri, listening konuşmaları, grafik verileri ve sorular bu platform için yazılmış özgün alıştırma içerikleridir.

## Hızlı başlangıç

Gerekli: **Node.js 18+**

```bash
git clone <bu-reponun-adresi>
cd ielts_app
npm install
npm run dev
```

Terminalde yazan adresi (varsayılan `http://localhost:5173`) tarayıcıda aç.

| Komut | Ne yapar? |
|---|---|
| `npm run dev` | Geliştirme sunucusu (anında yenileme) |
| `npm run build` | Üretim çıktısı → `dist/` |
| `npm run preview` | `dist/` klasörünü yerelde sunar |
| `npm run validate` | Grammar içeriğinin yapısını doğrular |
| `npm run validate:content` | Reading ve Writing bankalarını doğrular |
| `npm run icons` | Kullanılan lucide ikonlarından `src/lib/icons.js` üretir |

## Modüller

### 👋 Karşılama ekranı ve Ayarlar
- **İlk açılış:** ad (isteğe bağlı), hedef band, sınav tarihi ve şu anki seviye (A1–C2) seçilir. Örnek veri yoktur; grafikler boş başlar.
- Seçilen seviyenin altındaki yol haritası aşamaları **atlandı** olarak işaretlenir (istenirse yine de yapılabilir).
- **Günlük çalışma hedefi:** 15 / 30 / 45 / 60 / 90 dakika (haftalık hedef = günlük × 7).
- **Ayarlar:** profil ve hedefi düzenleme, uygulama olarak yükleme, kalıcı depolama durumu, yedekle / yedek yükle, onaylı "Sıfırdan başla".
- **Yedek hatırlatıcısı:** son yedekten 7 gün geçince üstte uyarı çıkar (tek tıkla yedek ya da "3 gün sonra hatırlat").
- Başka cihazdan gelen kullanıcı, karşılama ekranında doğrudan yedeğini yükleyebilir.

### 📅 Bugünün planı, seri ve haftalık hedef
- Dashboard'un en üstünde 4 görev: **kelime tekrarı** (zamanı gelen + günde en fazla 10 yeni kart), **15 grammar sorusu**, seviyene uygun ve henüz çözmediğin bir **Reading** metni, son 3 günde yazmadıysan bir **Writing** görevi. Yaptıkça kendiliğinden işaretlenir.
- **Çalışma süresi:** uygulama açık ve sen etkileşimdeyken sayılır (sekme arka plandaysa ya da 90 sn boyunca dokunulmazsa durur).
- **🔥 Seri:** 5+ dakika çalıştığın ya da bir iş bitirdiğin (10 kart, 10 grammar sorusu, bir Reading veya Writing) ardışık günler.
- **Bu hafta:** Pazartesi'den başlayan 7 günlük çubuk grafik; kesikli çizgi günlük hedefin.

### 🔁 Hata Defteri
- Grammar testinde, Reading'de ya da Listening'de (tek metin/bölüm veya tam deneme) yanlış/boş bırakılan her soru deftere eklenir; aynı soru bir kez tutulur.
- İlk tekrar ertesi gün. Doğru bildikçe 3, 7, 14 gün sonra; **art arda 4 doğruda öğrenildi** sayılır. Yanlış yaparsan ertesi gün yeniden gelir.
- Reading sorularında ilgili metin, Listening sorularında konuşma metni tek tıkla açılır; Grammar cevapları istatistiklere de işlenir.
- Bugünün planında zamanı gelen hatalar için ayrı bir görev çıkar.
- **AI hataları:** Writing ya da Speaking AI değerlendirmesindeki hatalı cümleler *Hata Defteri’ne ekle* ile deftere girer. Tekrarda hatalı cümle gösterilir; düzeltip doğru hâliyle karşılaştırırsın (birebir aynıysa otomatik doğru sayılır, değilse kendin değerlendirirsin). AI’ın önerdiği ifadeler de *Kelime Defteri’ne ekle* ile kart olur.

### 🎧 Listening Lab
- **Tam test:** gerçek sınav gibi 4 bölüm, 40 soru. Her bölümden önce 30 sn soru okuma (istersen *Hazırım* ile erken başlarsın), ses bir kez çalar ve durdurulamaz, son bölümden sonra 2 dk kontrol; süre bitince otomatik teslim. Sayfa yenilense de test kaldığın satırdan sürer.
- **Bölüm çalış:** tek bölümü durdurup tekrar dinleyerek çöz; hız 0.8×–1.1×. Kontrolden sonra konuşma metni açılır, satıra tıklayınca oradan dinlersin.
- **Ses:** tarayıcının konuşma sentezi (ücretsiz, anahtar gerekmez). Her konuşmacıya cinsiyetine uygun ayrı ses verilir, İngiliz (en-GB) sesler önceliklidir; en doğal sesler Edge'in “Online (Natural)” sesleridir. Cihazda İngilizce ses yoksa varsayılan ses kullanılır.
- **Sonuç:** 40 soruluk Listening dönüşüm tablosuyla band, bölüm bazında doğru sayısı, açıklamalı cevaplar; yanlışlar Hata Defteri'ne gider.

### 🎤 Speaking Pratiği
- **Oturumlar:** tam deneme (Part 1: 2 konu × 4 soru, Part 2 konu kartı, Part 3: 4 soru), yalnızca Part 1 ya da Part 2 + 3. 14 Part 1 konusu ve 16 konu kartı; son oturumlardaki konular tekrar edilmez.
- **Part 2:** 1 dakikalık hazırlık sayacı ve not alanı; süre bitince kayıt kendiliğinden başlar, 2 dakikada durur.
- **Kayıt:** konuşman kaydedilir ve tarayıcının konuşma tanıma özelliğiyle canlı olarak yazıya dökülür (Chrome, Edge, Safari; Chrome’da Google sunucuları kullanılır). Ses kaydı yalnızca sayfa açıkken dinlenebilir, hiçbir yere kaydedilmez. Tanıma yoksa (ör. Firefox) ya da mikrofon izni verilmezse cevap yazılır.
- **Sonuç:** her cevabın metni, süresi, kelime sayısı ve dakikadaki kelime hızı. Metin puanlatmadan önce düzeltilebilir.
- **AI ile puanla** *(bulut hesabıyla giriş gerekir)*: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy için band ve gerekçe, hatalar, daha doğal ifadeler, en zayıf cevabın Band 8–9 hâli ve 3 adım. Telaffuz metinden değerlendirilemez; bant 3 kriterin ortalamasıdır.

### 🗂️ Kelime Defteri (aralıklı tekrar)
- Her kelime bir **kutu**da durur. *Biliyorum* → bir üst kutu, sonraki tekrar 1, 3, 7, 14, 30, 60 gün sonra. *Bilmiyorum* → kutu 1, yarın yeniden; aynı oturumda bir kez daha sorulur.
- 4. kutuya (14 gün) ulaşan kelime **Ezberlendi** sayılır; yol haritasındaki kelime görevleri buna bakar.
- **Bugünkü tekrar:** kart önce kelimeyi gösterir, *Cevabı göster* (veya Boşluk) ile çevrilir; 1 / ← bilmiyorum, 2 / → biliyorum.
- **Serbest flashcard:** filtrelenmiş listeyi sırayla ya da karışık çalış. Listeden durumu elle değiştirmek kartı uygun kutuya taşır.

### 🗺️ Dashboard ve Yol Haritası
- Reading/Writing skorları ve genel band tahmini, aktif aşama ve sıradaki görevler.
- Her aşamanın seviyesi, hedefi ve görevleri var (grammar, test, reading, writing, kelime, not).
- Konu bitirme, test doğruluğu, reading puanı, writing bandı ve kelime sayısı gibi görevler **otomatik** işaretlenir.

### 📐 CEFR Grammar
- Her konuda: temel mantık, "ne zaman kullanılır", olumlu/olumsuz/soru formülleri ve yapı tabloları.
- En az 8 örnek cümle; **Günlük, Akademik, Task 1, Task 2, Reading** bağlamına göre filtrelenebilir.
- Benzer yapıların karşılaştırması (ör. *Present Perfect vs Past Simple*) ve sınavda sık yapılan hatalar.
- **Test motoru:** seviye/konu seçimi, 5–30 soru, karışık / çözülmemiş / yanlış modları.
- **İstatistikler:** başarı yüzdesi, zayıf konular, 14 günlük aktivite, Yanlışlarım listesi.

### 📖 Reading Lab
- Soru tipleri: **TRUE/FALSE/NOT GIVEN**, **YES/NO/NOT GIVEN**, çoktan seçmeli, cümle tamamlama, paragraf eşleştirme.
- Seviye çipleri (çözülen/toplam), **Rastgele** düğmesi (önce çözülmemiş metinler), en iyi skor işaretleri.
- Seviyeye uygun süre, cevap kontrolü, her soru için Türkçe açıklama.
- Metinde kelime seç → kelime defterine, geçtiği cümleyle birlikte eklenir.
- Sonuç geçmişi, 40 soruya ölçeklenmiş band tahmini ve strateji notları.
- **Tam deneme (60 dk):** 3 metin, tek sayaç, metinler arasında serbest geçiş. Kademeli (B2 → C1 → C2, ≈35 soru) ya da tek seviye (B1/B2/C1/C2) seçilir; önce çözülmemiş metinler gelir. Cevaplar sınav sonunda gösterilir, doğru sayısı 40'a ölçeklenip resmi dönüşüm tablosuyla band hesaplanır. Sayfa yenilense de devam eder, süre dolunca otomatik teslim edilir. Sonuç tek tıkla Dashboard'daki deneme skorlarına eklenir (Writing için son sınav bandı önerilir).

### ✍️ Writing Sınavı
- **Bölünmüş ekran:** solda soru ve grafik, sağda editör; ayırıcı sürüklenebilir.
- **Modlar:** tam sınav (60 dk), geçişli (20 + 40 dk), yalnız Task 1 veya yalnız Task 2.
- **Task 1 görselleri:** çizgi, sütun ve pasta grafikleri, tablo ve süreç diyagramı (SVG, açık/koyu tema).
- **Seviye filtresi** ve önce yazılmamış soruları getiren **Rastgele** seçim.
- Gerçek sınavdaki gibi yazım denetimi kapalı; süre bitince otomatik teslim; sayfa yenilense de kaldığın yerden devam.
- **Sınav sonrası:** kelime sayısı (min 150/250), görev başına süre, 4 resmi kriterle (TA/TR, CC, LR, GRA) öz değerlendirme, kontrol listesi ve Writing bandı.
- **AI ile puanla** *(bulut hesabıyla giriş gerekir)*: yapay zekâ her kriter için band ve gerekçe, güçlü yanlar, en önemli 5 hata (düzeltilmiş hâliyle), kelime yükseltmeleri, Band 8–9 örnek paragraf, süre yorumu ve hedef band için 3 adım verir. *Puanları öz-değerlendirmeye aktar* ile Writing bandına işlenir; hatalar Hata Defteri’ne, kelime önerileri Kelime Defteri’ne tek tıkla eklenir. Giriş yoksa istem kopyalanıp başka bir AI sohbetine yapıştırılabilir.

### 📱 Uygulama olarak yükleme (PWA) ve çevrimdışı
- **Android / bilgisayar (Chrome, Edge):** Ayarlar → *Uygulamayı yükle* ya da adres çubuğundaki yükle simgesi.
- **iPhone / iPad:** Safari'de Paylaş → *Ana Ekrana Ekle*.
- `public/sw.js` service worker'ı: sayfa önce ağdan alınır (yeni sürüm yayınlanınca hemen gelir), ağ yoksa önbellekteki son sürüm açılır. Hash'li JS/CSS dosyaları ve yazı tipleri önbellekten verilir. Supabase istekleri önbelleğe alınmaz; çevrimdışıyken yapılan değişiklikler bağlantı gelince eşitlenir.
- Service worker yalnızca derlenmiş sürümde kaydedilir (`npm run build` + `npm run preview` ya da Vercel); `npm run dev` sırasında devre dışıdır.

### 📚 Kaynak Ekle (JSON / PDF)
- **JSON:** şemaya uygun reading setleri, kelime listeleri ve notlar. İçerik ürettirmek için hazır LLM istemi var.
- **PDF kitaplığı:**
  - Sürükle-bırak ile yükle; uygulama içinde oku (sayfa çevirme, yakınlaştırma, ← → tuşları, kaldığın sayfa hatırlanır).
  - Sayfa aralığından metin çıkar (en fazla 40 sayfa), not olarak kaydet veya AI ile IELTS reading testine çevir.
  - Taranmış (resim) PDF'ler okunabilir ama metinleri çıkarılamaz.

## Verilerin nerede?

Hiçbir veri sunucuya gönderilmez. Aynı adresi kullanan kişiler birbirinin verisini göremez: siteyi Vercel'de yayınlayıp arkadaşlarınla paylaşırsan her biri kendi tarayıcısında sıfırdan başlar.

Verinin kaybolmaması için: ilk kurulumda tarayıcıdan **kalıcı depolama** istenir ve haftalık **JSON yedeği** hatırlatılır. Tarayıcı geçmişini temizlemek veya gizli sekme kullanmak veriyi siler; iPhone/iPad'de Safari uzun süre açılmayan sitelerin verisini silebilir.

- **localStorage** (`ielts-desk-v1`): ilerleme, sınavlar, kelimeler, notlar, eklenen içerik.
- **Supabase** *(yalnızca giriş yapılırsa)*: aynı veri `user_data` tablosunda, kullanıcı başına tek satır. Row Level Security ile herkes yalnızca kendi satırını görür. PDF dosyaları buluta gönderilmez.
- **IndexedDB** (`ielts-desk-files` → `pdfs`): yüklenen PDF dosyaları.

<details>
<summary>Veri modeli ayrıntıları</summary>

| Alan | İçerik |
|---|---|
| `version` | Veri modeli sürümü (2) |
| `profile` | `name`, `targetBand`, `examDate`, `level`, `startStage` (yol haritası başlangıç aşaması), `dailyMinutes` (günlük hedef), `onboarded` |
| `activity` | Günlük aktivite `{ 'YYYY-MM-DD': { sec, cards, mist } }`: aktif çalışma saniyesi, tekrar edilen kart ve hata sayısı (son 180 gün) |
| `mistakes` | Hata defteri: `key` (`g:<soru>` / `r:<metin>:<soru>` / `l:<bölüm>:<soru>` / `s:<cümle>`), `kind` (`grammar` / `reading` / `listening` / `sentence`), `box`, `due`, `wrong`, `reviews`, `resolved`; AI hatalarında `original`, `corrected`, `explanation`, `src` |
| `speakingSessions`, `speakingWip` | Speaking oturumları (soru kimlikleri, yazıya dökülen cevaplar, süreler; puanlandıysa `ai`) ve devam eden oturum |
| `listeningResults`, `listeningWip` | Listening sonuçları (tam test ya da tek bölüm: cevaplar, bölüm bazında doğru, band, süre) ve devam eden tam test |
| `readingMocks`, `readingMockWip` | Tam Reading denemeleri (metinler, cevaplar, bölüm bazında sonuç, band) ve devam eden deneme |
| `meta` | `createdAt`, `lastBackupAt`, `backupSnoozeUntil` (yedek hatırlatıcısı) |
| `completed` | Tamamlanan grammar konuları `{ topicId: true }` |
| `grammarStats`, `grammarSessions`, `grammarRecent` | Soru bazında deneme/doğru kayıtları, test oturumları, son cevaplar |
| `roadmap` | `{ done: { taskId: true }, startedAt }`: elle işaretlenen görevler |
| `writingExams` | Teslim edilen sınavlar: metinler, kelime sayıları, süreler, kriter puanları, band; AI puanlandıysa `ai` (kriter puanları, yorumlar, hatalar, öneriler) |
| `writingWip` | Devam eden sınav |
| `practiceLog` | Reading denemeleri (son 100) |
| `mocks` | Reading/Writing deneme skorları |
| `vocab` | Kelime kartları: `w`, `def`, `ex`, `tag`, `st` + aralıklı tekrar alanları `box` (0–6), `due`, `reviews`, `lapses`, `first`, `last` |
| `custom` | İçe aktarılan içerik (PDF'ten gelenlerde `source` alanı) |

JSON yedeği PDF dosyalarının kendisini içermez; başka cihazda PDF'i yeniden yüklemek gerekir. PDF'lerden oluşturulan notlar, testler ve kelimeler yedeğe dahildir. Çok eski sürümlerden kalan Listening/Speaking kayıtları ilk açılışta `migrate` ile temizlenir.
</details>

## Proje yapısı

```
├── index.html
├── vercel.json                  SPA yönlendirme, önbellek ve güvenlik başlıkları, fonksiyon süresi
├── api/score-writing.js         Vercel sunucu fonksiyonu: Writing metnini yapay zekâyla puanlar
├── api/score-speaking.js        Vercel sunucu fonksiyonu: Speaking cevaplarının metnini puanlar
├── api/_lib/ai.js               İkisinin ortak kısmı: oturum, günlük kota, sağlayıcı seçimi, hata mesajları
├── supabase/                    schema.sql (tüm kurulum), ai-usage.sql (yalnızca AI kota tablosu)
├── public/                      favicon, PWA ikonları, manifest.webmanifest, sw.js (service worker)
├── scripts/
│   ├── gen-icons.cjs            Kullanılan lucide ikonlarından icons.js üretir
│   ├── validate-grammar.mjs     Grammar konularını doğrular
│   └── validate-content.mjs     Reading/Writing bankalarını doğrular
├── src/
│   ├── App.jsx                  Üst bar, gezinme, hash tabanlı yönlendirme
│   ├── lib/                     core.jsx (UI + depolama), srs.js (aralıklı tekrar, seri), pwa.js, cloud.js, grammar.js, roadmap.js, pdf.js, icons.js
│   ├── data/
│   │   ├── grammar/             a1.js … c2.js + rich/ (zengin anlatım katmanı)
│   │   ├── reading/             build.js, a1.js … c2b.js, index.js (ALL_READING)
│   │   ├── writing.js           Task 1/2 birleşimi, sınav modları, band tanımları
│   │   ├── writing-bank.js      Seviyeli Task 1 grafikleri ve Task 2 soruları
│   │   ├── listening.js         Listening testleri: konuşma metinleri, sorular, band tablosu
│   │   ├── roadmap.js           10 aşamalı görev planı
│   │   ├── practice.js          Akademik pasajlar, band tabloları, JSON şeması
│   │   └── study.js             Strateji notları
│   └── components/
│       ├── Dashboard, TodayPlan, Roadmap, ReadingLab, ReadingMock, ListeningLab, SpeakingLab, Mistakes, AiNotebook, VocabBook, StudyNotes, Profile
│       ├── ImportHub, PdfLibrary, Backup
│       ├── grammar/             GrammarHub, GrammarTest, GrammarStats
│       └── writing/             WritingLab, AiFeedback, TaskCharts
└── legacy/                      Eski tek dosyalık sürüm (derlemeye dahil değil)
```

## İçerik ekleme

<details>
<summary><b>Reading metni</b> — <code>src/data/reading/*.js</code></summary>

```js
passage('B1', 'r-b1-benzersiz-id', 'Başlık', `A. Birinci paragraf…

B. İkinci paragraf…`, [
  ['para', 'hangi paragrafta geçiyor?', 'B', 'Açıklama'],
  ['tf',   'İfade', 'T' | 'F' | 'NG', 'Açıklama'],
  ['yn',   'Yazarın görüşü', 'Y' | 'N' | 'NG', 'Açıklama'],
  ['mc',   'Soru?', ['A seçeneği', 'B seçeneği', 'C seçeneği'], 'B', 'Açıklama'],
  ['gap',  'Cümle ______ .', 'cevap|alternatif', 'Açıklama']
], { topic: 'Konu' })
```

Grup başlıkları ("Questions 1–4: …") otomatik üretilir. Ekledikten sonra `npm run validate:content` çalıştır.
</details>

<details>
<summary><b>Writing sorusu</b> — <code>src/data/writing-bank.js</code></summary>

```js
t1('B2', 't1-b2-ornek', 'Başlık', 'The bar chart below shows …',
  bar('Grafik başlığı (%)', '%', 100, 20, ['Kategori 1', 'Kategori 2'], [['2010', [40, 55]], ['2020', [62, 70]]]))

t2('B2', 't2-b2-ornek', OPINION, 'Başlık', 'Soru metni.' + AGREE)
```

Grafik kurucuları: `line`, `bar`, `pie`, `table`, `proc`. Doğrulayıcı seri uzunluklarını, `yMax` sınırını ve pasta toplamlarını (100) kontrol eder.
</details>

<details>
<summary><b>Grammar konusu</b> — <code>src/data/grammar/</code></summary>

1. `src/data/grammar/<seviye>.js` içindeki `topics` dizisine temel konuyu ekle:

```js
{
  id: 'b1-yeni-konu',
  t: 'Konu başlığı',
  s: 'Kısa özet',
  u: ['Kullanım 1', 'Kullanım 2'],
  tb: [{ c: 'Tablo başlığı', h: ['Sütun 1', 'Sütun 2'], r: [['a', 'b']] }],
  ex: ['Example sentence.'],
  m: [['Yanlış cümle', 'Doğru cümle', 'Neden']],
  n: 'İpucu',
  qs: [
    ['Çoktan seçmeli ___ .', ['A', 'B', 'C'], 1, 'Açıklama'],
    ['Boşluk doldurma ___ .', 'cevap|alternatif', 'Açıklama']
  ]
}
```

2. `src/data/grammar/rich/<seviye>.js` içine aynı `id` ile zengin katmanı ekle:

```js
'b1-yeni-konu': {
  lg: 'Temel mantık',
  wn: ['Ne zaman kullanılır'],
  f: [['Olumlu', 'Özne + fiil …', 'Örnek'], ['Olumsuz', '…', '…'], ['Soru', '…', '…']],
  x: [['G', 'Günlük'], ['A', 'Akademik'], ['W1', 'Task 1'], ['W2', 'Task 2'], ['R', 'Reading'], ['A', '…']],
  c: [{ t: 'X vs Y', h: ['', 'X', 'Y'], r: [['Anlam', '…', '…']], k: 'Ayırt etme kuralı' }],
  mx: [['Yanlış', 'Doğru', 'Neden']]
}
```

3. `npm run validate` çalıştır.

- Çoktan seçmeli sorularda üçüncü öğe doğru seçeneğin sırasıdır (0'dan başlar).
- Soru kimlikleri `konuId#sıra` biçimindedir; istatistikler kaymasın diye yeni soruları listenin sonuna ekle.
</details>

<details>
<summary><b>JSON ile içe aktarma</b></summary>

**Kaynak Ekle → JSON ekle** sekmesi `reading`, `vocabulary` ve `study_note` türlerini kabul eder. Ayrıntılı şema ve örnek uygulamanın içinde gösterilir ve kopyalanabilir.
</details>

## Vercel'e yayınlama

1. [vercel.com](https://vercel.com) → **Add New → Project** ile bu GitHub reposunu içe aktar.
2. Framework otomatik olarak **Vite** algılanır (`vercel.json` içinde build komutu ve `dist` çıktı klasörü de tanımlı).
3. **Deploy**'a bas. Sonraki her `git push` otomatik yeniden yayınlanır.

`vercel.json` içindeki `rewrites` kuralı tüm yolları `index.html`'e yönlendirir; doğrudan açılan bağlantılar 404 vermez.

## Bulut senkronizasyonu (Supabase)

İsteğe bağlıdır. Anahtarlar tanımlı değilse uygulama yalnızca tarayıcıda çalışır ve giriş düğmeleri görünmez. Tanımlıysa kullanıcılar e-postayla (şifresiz) giriş yapar; veri her değişiklikten birkaç saniye sonra buluta yazılır, internet yoksa bağlantı gelince gönderilir.

### 1. Supabase projesi
1. [supabase.com](https://supabase.com) → **Start your project** → GitHub ile giriş → **New project** (Free plan). Bölge olarak **Frankfurt (eu-central-1)** önerilir. Veritabanı şifresini bir yere kaydet.
2. Proje açılınca **SQL Editor → New query**: [`supabase/schema.sql`](supabase/schema.sql) dosyasının tamamını yapıştır → **Run**. (`user_data` tablosu, RLS kuralları ve `updated_at` tetikleyicisi oluşur.)

### 2. Giriş ayarları
1. **Authentication → URL Configuration**
   - **Site URL:** Vercel adresin, ör. `https://ielts-masasi.vercel.app`
   - **Redirect URLs:** `https://ielts-masasi.vercel.app/**` ve yerel geliştirme için `http://localhost:5173/**`
2. Giriş e-postası Supabase'in varsayılan şablonuyla gider: kullanıcı bağlantıya **girişi istediği cihazda ve tarayıcıda** tıklamalıdır. Şablonu düzenlemek (ör. 6 haneli kod `{{ .Token }}` eklemek) için önce **Authentication → Emails → SMTP** ile kendi e-posta servisini bağlaman gerekir; uygulama kodla girişi de destekler.
3. Ücretsiz planda Supabase'in kendi e-posta servisi saatte birkaç e-postayla sınırlıdır; birkaç kişilik kullanım için yeterlidir. Daha fazlası için **Authentication → SMTP** ile kendi e-posta servisini bağlayabilirsin.

### 3. Anahtarları ekle
**Project Settings → API** sayfasından iki değeri al:

| Değişken | Değer |
|---|---|
| `VITE_SUPABASE_URL` | Project URL (`https://xxxx.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | `anon` / `public` anahtar (gizli değildir; erişimi RLS korur) |

- **Vercel:** Project → **Settings → Environment Variables** → iki değişkeni ekle → **Deployments → … → Redeploy**.
- **Yerel:** `.env.example` dosyasını `.env.local` olarak kopyala ve değerleri yaz, `npm run dev`'i yeniden başlat.

> `service_role` anahtarını **asla** buraya koyma; o anahtar RLS'yi atlar.

### Eşitleme nasıl çalışır?
- İlk girişte: hesapta veri yoksa bu cihazdaki ilerleme yüklenir; varsa ve bu cihaz boşsa buluttaki alınır; ikisinde de iş varsa birleştirilir.
- Başka cihazda değişiklik olduysa sekmeye dönünce (en fazla 30 sn'de bir) bulut kontrol edilir ve alınır.
- İki cihazda aynı anda çevrimdışı değişiklik yapılırsa ikisi birleştirilir (eklenen kayıtlar korunur).
- Cihaz daha önce başka bir hesaba bağlıysa veriler karıştırılmaz; giriş yapılan hesabın verisi alınır.
- Çıkış yaparken "bu cihazdaki veriyi de sil" seçeneği ortak bilgisayarlar içindir.

## AI puanlaması (Writing ve Speaking)

Writing sınavından ya da Speaking oturumundan sonra **AI ile puanla** düğmesi metni sunucudaki `api/score-writing.js` / `api/score-speaking.js` fonksiyonuna gönderir (ses gönderilmez, yalnızca yazıya dökülmüş metin). Fonksiyon varsayılan olarak Anthropic API'si üzerinden **Claude Opus 5.5** ile, `ANTHROPIC_BASE_URL` ayarlanırsa Anthropic Messages API'siyle uyumlu başka bir sağlayıcıyla (ör. **EVREN**, model `glm-5.3`) puanlar. `GEMINI_API_KEY` de tanımlıysa **Google Gemini yedek sağlayıcıdır**: ilk sağlayıcı hata verirse (ör. EVREN "model şu anda dolu") aynı istek otomatik olarak Gemini'ye gider; sonuçta puanlayan model gösterilir. API anahtarları yalnızca Vercel'de durur, tarayıcıya hiç gelmez.

**Kimler kullanabilir?** Yalnızca bulut hesabıyla giriş yapmış kullanıcılar (Supabase oturumu sunucuda doğrulanır). Kullanıcı başına günlük sınır vardır; istenirse yalnızca belirli e-postalara açılır. Soru metni istemciden alınmaz, uygulamanın kendi soru bankasından okunur.

### Kurulum
1. **Supabase → SQL Editor:** `supabase/ai-usage.sql` dosyasının içeriğini yapıştır → **Run** (günlük kullanım sayacı tablosu ve fonksiyonu).
2. **API anahtarı** — en az biri:
   - **Anthropic:** [console.anthropic.com](https://console.anthropic.com) → *API Keys* → *Create Key*. Hesaba kredi eklenmiş olmalı.
   - **EVREN** (uyumlu sağlayıcı): *API Anahtarları* → yeni anahtar (`evren_llm_…`). Önce kullanım şartlarını bir kez onayla (yoksa istekler `403 terms_not_accepted` döner).
   - **Google Gemini** (yedek ya da tek sağlayıcı): [aistudio.google.com](https://aistudio.google.com) → *Get API key* → *Create API key*. Ücretsiz katmanda kart gerekmez; günlük/dakikalık istek sınırları vardır ve Google ücretsiz katmanda gönderilen metinleri ürün geliştirmede kullanabilir (faturalandırma açılınca kullanmaz). Gemini Pro / Google AI Pro aboneliği API kullanımını kapsamaz.
3. **Vercel → Settings → Environment Variables** (Production):

| Değişken | Zorunlu | Değer |
|---|:---:|---|
| `ANTHROPIC_API_KEY` | ✓* | `sk-ant-…` ya da `evren_llm_…` anahtarı (**Sensitive** işaretle) |
| `GEMINI_API_KEY` | ✓* | Google AI Studio anahtarı (**Sensitive** işaretle). Tek başına tanımlıysa yalnızca Gemini kullanılır |
| `GEMINI_MODEL` | | Virgülle ayrılmış Gemini modelleri; ilki yoğunsa sıradaki denenir (varsayılan `gemini-3.5-flash-lite,gemini-flash-lite-latest,gemini-3.8-flash`; yoğun saatlerde ücretsiz katmanda en güvenilir olan Flash-Lite) |
| `GEMINI_QUEUE_SECONDS` | | Sırada başka model varken bir Gemini modeli bu kadar saniyede cevaba başlamazsa sıradakine geçilir (varsayılan 25) |
| `GEMINI_THINKING` | | Gemini düşünme seviyesi: `off` / `minimal` / `low` / `medium` / `high` (varsayılan `low`; yüksek seviye daha yavaş) |
| `AI_PRIMARY` | | `gemini` yazılırsa önce Gemini, sonra EVREN/Anthropic denenir |
| `ANTHROPIC_BASE_URL` | EVREN için ✓ | `https://evren-llmapi.ssyz.org.tr` (sonunda `/v1` olmadan); Anthropic için boş bırak |
| `AI_MODEL` | | Model kimliği (varsayılan `claude-opus-5-5`; uyumlu sağlayıcıda `glm-5.3`) |
| `AI_DAILY_LIMIT` | | Kullanıcı başına günlük puanlama sayısı (varsayılan 10) |
| `AI_ALLOWED_EMAILS` | | Virgülle ayrılmış e-postalar; boşsa giriş yapan herkes kullanabilir |
| `AI_EFFORT` | | `low` / `medium` / `high` (varsayılan `high`; yalnızca Anthropic) |
| `AI_TIMEOUT_SECONDS` | | Tüm sağlayıcılar için toplam süre sınırı (varsayılan 250, en fazla 280; yedek varsa ilk sağlayıcıya ~%55'i verilir). Aşılınca nedeni söyleyen bir hata döner; her çağrının süresi Vercel loglarına `[ai]` önekiyle yazılır |

(*) `ANTHROPIC_API_KEY` ve `GEMINI_API_KEY`'den en az biri gerekli.

4. **Deployments → Redeploy.** `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` zaten tanımlıysa fonksiyon onları da kullanır.

**Maliyet (Anthropic):** puanlama başına yaklaşık 0,05–0,20 $ (iki metinli tam sınavda daha fazla; `AI_EFFORT=medium` ile düşer). Fatura Anthropic hesabına gelir; günlük sınır ve `AI_ALLOWED_EMAILS` beklenmedik kullanımı önler. Ret durumunda istek sunucu tarafında otomatik olarak yedek modele yönlendirilir (`fallbacks`).

**EVREN / uyumlu sağlayıcı:** puanlama başına yaklaşık 5–12 bin token harcanır (günlük 25 milyonluk kotanın çok küçük bir kısmı). Bu modda JSON şema zorlaması, düşünme ayarı ve yedek model gönderilmez; çıktı biçimi talimatla istenir ve sunucu yanıttaki JSON'u ayıklar. Puan kalitesi seçilen modele bağlıdır. Metinler o sağlayıcının sunucularından geçer.

Günlük sınır Writing ve Speaking puanlamaları için ortaktır. Yerelde `npm run dev` bu fonksiyonları çalıştırmaz; AI puanlaması yalnızca Vercel'de (veya `vercel dev` ile) çalışır.
