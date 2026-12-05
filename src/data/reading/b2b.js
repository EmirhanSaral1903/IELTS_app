/* B2 · Orta uzunlukta okuma — 2. bölüm (9 metin) */
import { passage } from './build.js';

export const READ_B2B = [
  passage('B2', 'r-b2-language-death', 'When Languages Disappear', `A. Of the roughly 7,000 languages spoken in the world today, linguists estimate that around forty per cent are endangered. Many are spoken by only a few hundred or a few thousand people, mostly elderly. On average, one language stops being spoken every few months, and some experts predict that half of today's languages could disappear by the end of this century.

B. Languages rarely die because their speakers die. More often, people gradually shift to a more dominant language — one used in education, government, business or the media. Parents may choose not to pass on their own language because they believe their children will have better opportunities if they speak the national or global language. Within a generation or two, the original language may have no young speakers left.

C. Why does this matter? Linguists argue that each language represents a unique way of understanding the world. Many indigenous languages contain detailed knowledge about local plants, animals and ecosystems that has never been written down. When a language disappears, this knowledge may be lost forever.

D. For speakers themselves, language is closely connected with identity and culture. Studies in Canada have found that indigenous communities in which a majority of people speak their traditional language have significantly lower rates of youth suicide than communities where the language has been lost.

E. There are encouraging examples of revival. Hebrew, which for centuries was used mainly for religious purposes, became the everyday language of millions of people in the twentieth century. In New Zealand, Māori "language nests" — pre-schools where only Māori is spoken — have helped to increase the number of young speakers. In Wales, the proportion of children learning Welsh at school has risen significantly since the 1990s.

F. Technology can also play a role. Online dictionaries, recorded conversations with elderly speakers and language-learning apps are helping some communities to document and teach their languages. However, experts stress that revival ultimately depends on whether families choose to use the language at home.`, [
    ['para', 'examples of languages that have been successfully revived', 'E', 'Paragraf E: İbranice, Maori, Galce.'],
    ['para', 'the main reason why languages are abandoned', 'B', 'Paragraf B: baskın dile geçiş.'],
    ['para', 'a link between language and young people\'s mental health', 'D', 'Paragraf D: Kanada\'da genç intihar oranları.'],
    ['tf', 'Around 40% of the world\'s languages are in danger.', 'T', '“around forty per cent are endangered”.'],
    ['tf', 'Languages usually die because all their speakers die.', 'F', '“Languages rarely die because their speakers die.”'],
    ['tf', 'Welsh is now spoken by most people in Wales.', 'NG', 'Galce konuşanların toplam oranı verilmiyor; sadece okulda öğrenen çocuk oranı arttı.'],
    ['mc', 'Why might parents not teach their children their own language?', ['It is too difficult.', 'They think another language offers better opportunities.', 'Schools forbid it.', 'They have forgotten it.'], 'B', '“their children will have better opportunities if they speak the national or global language”.'],
    ['mc', 'What do experts say revival finally depends on?', ['Government money', 'Technology', 'Families using the language at home', 'Universities'], 'C', '“revival ultimately depends on whether families choose to use the language at home”.'],
    ['gap', 'Many indigenous languages contain knowledge about local plants and ______.', 'animals', '“local plants, animals and ecosystems”.'],
    ['gap', 'In New Zealand, language ______ are pre-schools where only Māori is spoken.', 'nests', '“Māori \'language nests\'”.']
  ], { topic: 'Dil ve kültür' }),

  passage('B2', 'r-b2-sleep-economy', 'The Cost of Tiredness', `A. Lack of sleep is often treated as a personal problem, something that affects only the tired individual. However, a growing body of research suggests that insufficient sleep has significant costs for the economy and society as a whole.

B. A 2016 study by the research organisation RAND estimated that sleep deprivation costs the United States around 411 billion dollars a year — more than two per cent of its economic output. Japan, where long working hours are common, was estimated to lose nearly three per cent of its output. These losses come mainly from lower productivity at work and from employees missing work because of health problems.

C. Tired workers make more mistakes. Studies have shown that staying awake for around eighteen hours impairs performance about as much as having a blood alcohol level close to the legal driving limit in many countries. Some of the most serious industrial accidents in history, including the Chernobyl nuclear disaster, have been linked in part to errors made by exhausted staff working night shifts.

D. Chronic lack of sleep also increases the risk of long-term health problems, including heart disease, diabetes, obesity and depression. These conditions place additional pressure on health systems and reduce the number of years people are able to work.

E. Despite this evidence, many workplaces still reward long hours and constant availability. Some employees feel that leaving work on time or not answering emails late at night will damage their career prospects.

F. A few companies have begun to take sleep more seriously. Some offer flexible start times, allowing "night owls" to begin work later, while others provide training on healthy sleep habits. In France, a law introduced in 2017 gives employees in larger companies the "right to disconnect" — the right not to respond to work messages outside working hours. Researchers argue that such measures can benefit employers as well as workers, by improving productivity and reducing sick leave.`, [
    ['para', 'a legal change designed to protect workers\' free time', 'F', 'Paragraf F: Fransa\'da “right to disconnect”.'],
    ['para', 'a comparison between tiredness and alcohol', 'C', 'Paragraf C: 18 saat uykusuzluk ≈ yasal sınıra yakın alkol.'],
    ['para', 'attitudes in workplaces that discourage rest', 'E', 'Paragraf E: uzun saatlerin ödüllendirilmesi.'],
    ['tf', 'Sleep deprivation costs the USA more than 2% of its economic output.', 'T', '“more than two per cent of its economic output”.'],
    ['tf', 'Japan was estimated to lose a smaller percentage than the USA.', 'F', 'Japonya neredeyse %3 kaybediyor; ABD %2\'nin biraz üstünde.'],
    ['tf', 'Most French workers now work fewer hours than before 2017.', 'NG', 'Çalışma saatlerindeki değişim verilmiyor.'],
    ['mc', 'According to the RAND study, where do the losses mainly come from?', ['Car accidents', 'Lower productivity and absence from work', 'Medical research', 'Night shifts'], 'B', '“from lower productivity at work and from employees missing work”.'],
    ['mc', 'What do some companies offer "night owls"?', ['Extra pay', 'Later start times', 'Sleeping rooms', 'Longer holidays'], 'B', '“flexible start times, allowing \'night owls\' to begin work later”.'],
    ['gap', 'Errors by tired staff on night ______ have contributed to industrial accidents.', 'shifts', '“exhausted staff working night shifts”.'],
    ['gap', 'Researchers say such measures can reduce sick ______.', 'leave', '“reducing sick leave”.']
  ], { topic: 'Sağlık ve ekonomi' }),

  passage('B2', 'r-b2-citizen-science', 'Science for Everyone', `A. Scientific research is often imagined as the work of experts in laboratories. Yet some of today's most important research projects rely on the help of thousands of ordinary people. This approach, known as citizen science, allows members of the public to collect or analyse data for real scientific studies.

B. Citizen science is not new. Since 1900, volunteers in North America have taken part in the Christmas Bird Count, an annual survey of bird populations. The data collected over more than a century has helped scientists understand how bird numbers and distributions have changed, partly as a result of climate change.

C. The internet has transformed the field. In the online project Galaxy Zoo, launched in 2007, volunteers have classified hundreds of thousands of galaxies from telescope images. Within the first year, more than 150,000 people had taken part. Volunteers have even made original discoveries, including a previously unknown type of galaxy, later nicknamed "green peas" because of their appearance.

D. Other projects use smartphones. Apps allow people to record sightings of plants and animals, measure noise levels or report air pollution in their neighbourhood. Because volunteers can collect information across huge areas, scientists can study patterns that would be impossible to observe with a small research team.

E. Critics have raised concerns about data quality, since volunteers may lack training and make mistakes. However, studies comparing volunteer and professional results have generally found them to be similar, especially when projects provide clear instructions and ask several volunteers to check the same data.

F. Beyond the data itself, citizen science can increase public understanding of science. Participants often report learning more about their local environment and becoming more interested in conservation. Some researchers argue that this educational value may be as important as the scientific results.`, [
    ['para', 'an unexpected finding made by volunteers', 'C', 'Paragraf C: “green peas” galaksileri.'],
    ['para', 'a response to doubts about accuracy', 'E', 'Paragraf E: gönüllü ve profesyonel sonuçlar benzer.'],
    ['para', 'a long-running survey of wildlife', 'B', 'Paragraf B: 1900\'den beri Christmas Bird Count.'],
    ['tf', 'The Christmas Bird Count began in 1900.', 'T', '“Since 1900, volunteers … have taken part in the Christmas Bird Count”.'],
    ['tf', 'Galaxy Zoo attracted fewer than 100,000 volunteers in its first year.', 'F', '“more than 150,000 people had taken part”.'],
    ['tf', 'Most citizen scientists are university students.', 'NG', 'Katılımcıların profili verilmiyor.'],
    ['mc', 'Why are smartphone apps useful for scientists?', ['They are cheap to make.', 'Data can be collected over huge areas.', 'Volunteers are trained by them.', 'They replace laboratories.'], 'B', '“volunteers can collect information across huge areas”.'],
    ['mc', 'What other benefit of citizen science does the writer mention?', ['It saves governments money.', 'It improves public understanding of science.', 'It creates jobs.', 'It produces faster results.'], 'B', '“citizen science can increase public understanding of science”.'],
    ['gap', 'The "green peas" were a previously unknown type of ______.', 'galaxy', '“a previously unknown type of galaxy”.'],
    ['gap', 'Data quality improves when several volunteers ______ the same data.', 'check', '“ask several volunteers to check the same data”.']
  ], { topic: 'Bilim' }),

  passage('B2', 'r-b2-tourism-overload', 'Too Many Tourists?', `A. In recent years, residents of some of the world's most popular destinations have begun to protest against tourism. In Barcelona, Venice and Amsterdam, banners telling visitors to "go home" have appeared on walls, and local people have marched through the streets. The term "overtourism" is now widely used to describe places where the number of visitors has become unsustainable.

B. The causes are easy to identify. Cheap flights, large cruise ships and online platforms for short-term rentals have made travel more affordable than ever. Social media has also played a role: photographs shared online can turn a quiet village or viewpoint into a crowded attraction almost overnight.

C. For residents, the effects can be severe. In historic city centres, many apartments have been converted into holiday rentals, pushing up rents and forcing local families to move out. Traditional shops are replaced by souvenir stores, and narrow streets become so crowded that everyday activities, such as going to work, become difficult. Venice's historic centre, for example, has lost more than half of its population since the 1950s.

D. Natural sites also suffer. Popular beaches, mountains and national parks may be damaged by erosion, litter and disturbance to wildlife. In 2018, Maya Bay in Thailand, made famous by a Hollywood film, was closed to visitors for almost four years to allow its coral reefs to recover.

E. Destinations have responded in various ways. Venice now charges day-trippers an entry fee on busy days and has banned large cruise ships from its central canal. Amsterdam has limited new hotels and restricted short-term rentals. Some places use booking systems to limit daily visitor numbers.

F. Tourism, however, remains vital for many local economies, providing jobs and income. The challenge, experts say, is not to stop tourism but to manage it — for example, by encouraging visitors to travel outside peak seasons and to explore less famous areas.`, [
    ['para', 'how residents have been forced out of city centres', 'C', 'Paragraf C: tatil kiralıkları kiraları artırıyor.'],
    ['para', 'factors that have increased tourist numbers', 'B', 'Paragraf B: ucuz uçuşlar, kruvaziyerler, sosyal medya.'],
    ['para', 'the temporary closure of a natural site', 'D', 'Paragraf D: Maya Bay yaklaşık dört yıl kapalı kaldı.'],
    ['yn', 'The writer suggests social media can suddenly make places crowded.', 'Y', '“can turn a quiet village … into a crowded attraction almost overnight”.'],
    ['yn', 'The writer believes tourism should be stopped completely.', 'N', '“The challenge … is not to stop tourism but to manage it”.'],
    ['yn', 'Venice\'s entry fee has reduced the number of tourists by half.', 'NG', 'Giriş ücretinin etkisi verilmiyor.'],
    ['mc', 'What has happened to Venice\'s historic centre since the 1950s?', ['It has doubled in size.', 'It has lost over half its population.', 'It has banned all tourists.', 'It has built new hotels.'], 'B', '“has lost more than half of its population since the 1950s”.'],
    ['mc', 'What has Amsterdam done?', ['Charged an entry fee', 'Banned cruise ships', 'Limited new hotels', 'Closed its beaches'], 'C', '“Amsterdam has limited new hotels”.'],
    ['gap', 'Traditional shops are replaced by ______ stores.', 'souvenir', '“replaced by souvenir stores”.'],
    ['gap', 'Experts suggest encouraging travel outside ______ seasons.', 'peak', '“to travel outside peak seasons”.']
  ], { topic: 'Turizm' }),

  passage('B2', 'r-b2-octopus', 'The Intelligence of the Octopus', `A. When we think of intelligent animals, we usually think of mammals such as chimpanzees and dolphins, or birds such as crows. Yet one of the most remarkable minds in the animal kingdom belongs to a creature that is more closely related to snails: the octopus.

B. Octopuses have around 500 million neurons, a number similar to that of a dog. Unusually, about two thirds of these neurons are located not in the brain but in the eight arms. Each arm can taste, touch and respond to its surroundings with a degree of independence, so that an arm may continue to search for food even while the octopus is focused on something else.

C. Laboratory studies have shown that octopuses can solve puzzles, such as opening screw-top jars to reach food inside. They can learn by watching other octopuses perform a task, and they are able to recognise individual humans — some have been observed squirting water at particular laboratory workers they appear to dislike.

D. In the wild, octopuses show impressive problem-solving abilities. Veined octopuses in Indonesia have been filmed carrying coconut shells across the sea floor and assembling them into shelters when needed — one of the few examples of tool use observed in an invertebrate.

E. Octopuses are also masters of disguise. Special cells in their skin allow them to change colour and pattern in a fraction of a second, and some species can alter the texture of their skin to resemble rocks or seaweed. The mimic octopus can even imitate the appearance and movements of other animals, such as poisonous lionfish and sea snakes.

F. What makes octopus intelligence particularly puzzling is their short lifespan: most species live only one or two years, and they have no contact with their parents. Scientists are still trying to understand why such a short-lived, solitary animal has developed such a complex mind. As evidence of their abilities grows, several countries have begun to include octopuses in animal welfare laws.`, [
    ['para', 'an example of an octopus using objects as tools', 'D', 'Paragraf D: hindistan cevizi kabukları.'],
    ['para', 'a mystery about why octopuses are so intelligent', 'F', 'Paragraf F: kısa yaşam süresi ve yalnız yaşam.'],
    ['para', 'how octopuses hide by changing their appearance', 'E', 'Paragraf E: renk ve doku değiştirme.'],
    ['tf', 'Octopuses are closely related to snails.', 'T', '“more closely related to snails”.'],
    ['tf', 'Most of an octopus\'s neurons are in its brain.', 'F', '“about two thirds of these neurons are located … in the eight arms”.'],
    ['tf', 'Octopuses live longer in captivity than in the wild.', 'NG', 'Esaret altındaki yaşam süresinden söz edilmiyor.'],
    ['mc', 'What evidence suggests octopuses recognise individual humans?', ['They follow certain people.', 'They squirt water at particular workers.', 'They change colour near people.', 'They open jars for people.'], 'B', '“squirting water at particular laboratory workers they appear to dislike”.'],
    ['mc', 'What can the mimic octopus do?', ['Live for many years', 'Imitate other animals', 'Build shelters from coconuts', 'Breathe out of water'], 'B', '“imitate the appearance and movements of other animals”.'],
    ['gap', 'Octopuses have about the same number of neurons as a ______.', 'dog', '“a number similar to that of a dog”.'],
    ['gap', 'Some countries now include octopuses in animal ______ laws.', 'welfare', '“include octopuses in animal welfare laws”.']
  ], { topic: 'Hayvan zekâsı' }),

  passage('B2', 'r-b2-universal-income', 'Money for Nothing?', `A. Universal basic income (UBI) is the idea that every adult should receive a regular payment from the government, regardless of whether they work or how much they earn. Once considered a radical idea, it has attracted growing interest from economists, politicians and technology entrepreneurs.

B. Supporters offer several arguments. They say UBI would reduce poverty and provide security in an economy where jobs are increasingly temporary or insecure. Some believe it will become necessary as automation and artificial intelligence replace human workers. Others argue that a simple universal payment would be cheaper to administer than complex welfare systems, which require officials to check whether people are eligible.

C. Critics raise serious concerns. The most obvious is cost: paying every adult a meaningful income would require very large increases in taxes. Critics also worry that people might work less if they received money without conditions, reducing economic output.

D. Several experiments have tested the idea. Between 2017 and 2018, Finland gave 2,000 unemployed people a monthly payment of 560 euros, with no conditions attached. Participants reported better well-being and less stress than a comparison group, but the effect on employment was small. In Kenya, a charity is running a twelve-year experiment in which entire villages receive regular payments.

E. The results so far suggest that recipients do not stop working. In many trials, people used the money to pay off debts, invest in small businesses or return to education. However, experts caution that most trials have been small and temporary, and that people may behave differently if a payment is permanent and nationwide.

F. For now, no country has introduced a full universal basic income. Nevertheless, the debate has influenced policy: during the COVID-19 pandemic, several governments made direct cash payments to large parts of the population.`, [
    ['para', 'what recipients did with the money', 'E', 'Paragraf E: borç ödeme, iş kurma, eğitim.'],
    ['para', 'a possible link between UBI and new technology', 'B', 'Paragraf B: otomasyon ve yapay zekâ.'],
    ['para', 'the influence of the debate during a health crisis', 'F', 'Paragraf F: pandemi döneminde nakit ödemeler.'],
    ['tf', 'Under UBI, payments depend on a person\'s income.', 'F', '“regardless of whether they work or how much they earn”.'],
    ['tf', 'Finnish participants reported lower stress levels.', 'T', '“better well-being and less stress”.'],
    ['tf', 'The Kenyan experiment is funded by the government.', 'F', '“a charity is running a twelve-year experiment”.'],
    ['mc', 'What was the effect of the Finnish experiment on employment?', ['Large increase', 'Large decrease', 'Small effect', 'No data was collected'], 'C', '“the effect on employment was small”.'],
    ['mc', 'Why do experts caution about the trial results?', ['The trials were too expensive.', 'Most trials were small and temporary.', 'Participants lied.', 'The results were not published.'], 'B', '“most trials have been small and temporary”.'],
    ['gap', 'In Finland, participants received ______ euros a month.', '560', '“a monthly payment of 560 euros”.'],
    ['gap', 'Critics say the main problem with UBI is its ______.', 'cost', '“The most obvious is cost”.']
  ], { topic: 'Ekonomi' }),

  passage('B2', 'r-b2-desert-solar', 'Power from the Desert', `A. Every hour, the sun delivers more energy to the Earth than the whole of humanity uses in a year. Deserts, with their clear skies and vast empty spaces, seem the obvious place to capture this energy. In recent years, several countries have built enormous solar power plants in desert regions.

B. One of the largest is the Noor Ouarzazate complex in Morocco, on the edge of the Sahara. It combines two technologies. Photovoltaic panels convert sunlight directly into electricity, while concentrated solar power uses thousands of mirrors to focus sunlight onto a receiver, heating a fluid that drives a turbine. A major advantage of concentrated solar power is that the heat can be stored in tanks of molten salt, allowing electricity to be generated for several hours after sunset.

C. Desert solar plants face particular challenges. Dust and sand reduce the efficiency of panels and mirrors, which must be cleaned regularly — a difficult task in places where water is scarce. Some plants now use robots that clean panels with brushes rather than water. Extreme heat can also reduce the efficiency of photovoltaic panels.

D. Transmission is another issue. The best desert locations are often far from the cities and industries that need the electricity, so expensive high-voltage power lines must be built. A proposed project would send electricity from Morocco to the United Kingdom through a cable nearly 4,000 kilometres long.

E. There are also concerns about the effects on local communities and ecosystems. Large plants can occupy land used by herders, and building in fragile desert environments can disturb wildlife.

F. Interestingly, some research suggests that solar farms could benefit desert ecosystems. The shade created by panels can reduce evaporation and allow plants to grow underneath. In parts of China, farmers graze sheep among solar panels, a practice known as "agrivoltaics".`, [
    ['para', 'the problem of distance between power plants and users', 'D', 'Paragraf D: iletim hatları.'],
    ['para', 'a possible positive effect of solar farms on plants', 'F', 'Paragraf F: gölge buharlaşmayı azaltır.'],
    ['para', 'a solution to cleaning without water', 'C', 'Paragraf C: fırçalı robotlar.'],
    ['tf', 'Concentrated solar power can produce electricity after dark.', 'T', 'Isı erimiş tuzda depolanıyor → gün batımından sonra üretim.'],
    ['tf', 'Extreme heat increases the efficiency of photovoltaic panels.', 'F', '“Extreme heat can also reduce the efficiency”.'],
    ['tf', 'The Morocco–UK cable project has already been completed.', 'F', '“A proposed project” → henüz önerilen bir proje.'],
    ['mc', 'What does concentrated solar power use to focus sunlight?', ['Panels', 'Mirrors', 'Lenses', 'Batteries'], 'B', '“uses thousands of mirrors to focus sunlight”.'],
    ['mc', 'What is "agrivoltaics" in the text?', ['Cleaning panels with sheep', 'Grazing animals among solar panels', 'Growing crops in deserts without panels', 'Storing heat in salt'], 'B', '“farmers graze sheep among solar panels, a practice known as \'agrivoltaics\'”.'],
    ['gap', 'Heat can be stored in tanks of molten ______.', 'salt', '“tanks of molten salt”.'],
    ['gap', 'Large plants may use land needed by ______.', 'herders', '“occupy land used by herders”.']
  ], { topic: 'Enerji' }),

  passage('B2', 'r-b2-handshake', 'The History of Greetings', `A. Every culture has its own way of greeting people, from handshakes and bows to kisses on the cheek and touching noses. These customs may seem automatic, but they carry important social messages about respect, trust and relationships.

B. The handshake is one of the most widespread greetings in the world today. Historians often claim it began as a way of showing that neither person was holding a weapon, although there is little direct evidence for this. Images of people shaking hands appear in ancient Greek art from the fifth century BCE, often in contexts suggesting agreement or farewell.

C. In many East Asian countries, bowing is the traditional greeting. In Japan, the depth and length of a bow reflect the relationship between the people involved: a deeper, longer bow shows greater respect, for example towards a senior colleague or a customer. Japanese children learn the rules of bowing from an early age.

D. Other greetings involve closer physical contact. In France, friends and family commonly greet each other with "la bise" — light kisses on alternate cheeks. The number of kisses varies by region, from one to as many as four. The Māori people of New Zealand use the hongi, in which two people press their noses and foreheads together, symbolising the sharing of breath.

E. The COVID-19 pandemic disrupted greeting customs around the world. Many people avoided handshakes and kisses, replacing them with elbow bumps, waves or a hand placed on the heart. Surveys suggest that some of these changes have lasted, particularly in professional settings.

F. Misunderstandings about greetings can cause embarrassment, especially in international business. Experts advise travellers to observe how local people greet each other and to follow their lead, rather than assuming their own customs are universal.`, [
    ['para', 'how a global event changed greeting habits', 'E', 'Paragraf E: COVID-19 ve dirsek tokuşturma.'],
    ['para', 'a greeting with a symbolic meaning related to breathing', 'D', 'Paragraf D: Maori hongi.'],
    ['para', 'advice for people travelling abroad', 'F', 'Paragraf F: yerel insanları gözlemleme.'],
    ['tf', 'There is strong evidence that handshakes began as a way of showing people had no weapons.', 'F', '“there is little direct evidence for this”.'],
    ['tf', 'In Japan, a deeper bow shows more respect.', 'T', '“a deeper, longer bow shows greater respect”.'],
    ['tf', 'Most French people kiss four times when greeting.', 'NG', 'Bölgeye göre 1–4 arası değişiyor; çoğunluğun kaç kez öptüğü verilmiyor.'],
    ['mc', 'Where do images of handshakes appear in ancient times?', ['Egyptian tombs', 'Greek art', 'Roman coins', 'Chinese paintings'], 'B', '“appear in ancient Greek art from the fifth century BCE”.'],
    ['mc', 'What do surveys suggest about pandemic-era greetings?', ['They have all disappeared.', 'Some changes have lasted.', 'Handshakes are now illegal.', 'People now bow everywhere.'], 'B', '“some of these changes have lasted”.'],
    ['gap', 'In France, friends greet each other with kisses on alternate ______.', 'cheeks', '“light kisses on alternate cheeks”.'],
    ['gap', 'Some people now place a hand on the ______ instead of shaking hands.', 'heart', '“a hand placed on the heart”.']
  ], { topic: 'Kültür' }),

  passage('B2', 'r-b2-left-handed', 'Living in a Right-Handed World', `A. Around ten per cent of people worldwide are left-handed, a proportion that appears to have remained fairly stable for thousands of years. Analysis of prehistoric cave paintings and stone tools suggests that early humans showed a similar ratio of right- to left-handers.

B. Scientists still do not fully understand what determines handedness. Genetics plays a role, but it is far from the whole story: identical twins, who share the same genes, do not always use the same hand. Researchers have identified dozens of genes that each have a small influence, and environmental factors in the womb may also be important.

C. For much of history, left-handedness was viewed with suspicion. In many languages, the word for "left" has negative associations — the English word "sinister" comes from the Latin for "left", while the French "gauche" means both "left" and "clumsy". Until the second half of the twentieth century, many schools forced left-handed children to write with their right hand, sometimes by tying their left hand behind their back.

D. Even today, left-handed people face practical difficulties in a world designed for right-handers. Scissors, can openers, computer mice and many kitchen tools are designed for the right hand. Left-handers writing in English may smudge the ink as their hand moves across what they have just written.

E. Some studies have suggested that left-handers may have certain advantages. In sports such as tennis, boxing and fencing, left-handed competitors are over-represented at the top level, possibly because opponents are less used to facing them. However, claims that left-handed people are more creative or intelligent have not been supported by large-scale research.

F. Attitudes have changed significantly. Shops now sell products designed for left-handers, and International Left-Handers Day, held every year on 13 August, aims to raise awareness of the challenges they face.`, [
    ['para', 'examples of negative words linked to the left side', 'C', 'Paragraf C: “sinister” ve “gauche”.'],
    ['para', 'the possible sporting benefits of being left-handed', 'E', 'Paragraf E: tenis, boks, eskrim.'],
    ['para', 'evidence that identical twins can differ in handedness', 'B', 'Paragraf B: ikizler her zaman aynı eli kullanmıyor.'],
    ['tf', 'The proportion of left-handed people has changed greatly over history.', 'F', '“appears to have remained fairly stable for thousands of years”.'],
    ['tf', 'Handedness is controlled by a single gene.', 'F', '“dozens of genes that each have a small influence”.'],
    ['tf', 'Some schools used to tie children\'s left hands behind their backs.', 'T', '“sometimes by tying their left hand behind their back”.'],
    ['mc', 'Why might left-handed athletes have an advantage?', ['They are stronger.', 'Opponents are less used to them.', 'They train harder.', 'They have better eyesight.'], 'B', '“because opponents are less used to facing them”.'],
    ['mc', 'What problem do left-handers writing in English sometimes have?', ['They write more slowly.', 'They smudge the ink.', 'They cannot use pencils.', 'They write backwards.'], 'B', '“may smudge the ink”.'],
    ['gap', 'About ______ of people are left-handed.', '10%|10 per cent|ten percent', '“Around ten per cent of people worldwide”.'],
    ['gap', 'International Left-Handers Day is held on 13 ______.', 'August', '“held every year on 13 August”.']
  ], { topic: 'İnsan biyolojisi' })
];
