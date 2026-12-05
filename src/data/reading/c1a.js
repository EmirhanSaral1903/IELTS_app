/* C1 · Akademik pasaj — 1. bölüm (9 metin, ≈450–560 kelime, 12 soru) */
import { passage } from './build.js';

export const READ_C1A = [
  passage('C1', 'r-c1-antibiotic-resistance', 'The Quiet Pandemic', `A. When penicillin entered widespread use in the 1940s, it transformed medicine. Infections that had routinely killed people — pneumonia, infected wounds, tuberculosis — suddenly became treatable. Yet Alexander Fleming, who had discovered penicillin in 1928, warned in his Nobel Prize speech that misuse of the drug could allow bacteria to become resistant to it. His warning has proved remarkably prescient.

B. Antibiotic resistance arises through natural selection. In any large population of bacteria, a small number may carry genetic mutations that allow them to survive exposure to a particular drug. When an antibiotic kills the susceptible bacteria, these resistant individuals are left to multiply. Bacteria can also exchange genetic material directly, passing resistance genes to other bacteria, even of different species.

C. Human behaviour has greatly accelerated this process. Antibiotics are frequently prescribed for viral infections, such as colds and flu, against which they are completely ineffective. Patients often stop taking a course of antibiotics once they feel better, potentially leaving the hardier bacteria alive. In many countries, antibiotics can be bought without a prescription. Perhaps most significantly, an estimated two thirds of all antibiotics sold worldwide are used in livestock farming, often not to treat illness but to promote growth or prevent disease in crowded conditions.

D. The consequences are already severe. A major study published in 2022 estimated that drug-resistant infections were directly responsible for around 1.27 million deaths in 2019 — more than HIV/AIDS or malaria. Routine surgical procedures, such as hip replacements and caesarean sections, as well as cancer chemotherapy, depend on effective antibiotics to prevent infection. Without them, many of the achievements of modern medicine would be at risk.

E. Developing new antibiotics has proved difficult. Since the 1980s, very few new classes of antibiotic have been discovered. For pharmaceutical companies, antibiotics are commercially unattractive: they are taken for short periods, unlike drugs for chronic conditions, and any effective new antibiotic is likely to be held in reserve by doctors and used as little as possible to slow the development of resistance.

F. Researchers are therefore exploring alternatives. One is phage therapy, which uses viruses that infect and kill specific bacteria. Others are using artificial intelligence to search vast chemical libraries for molecules with antibacterial properties; in 2020, this approach identified a compound, named halicin, that proved effective against several resistant bacteria in laboratory tests. Governments have also experimented with new funding models, such as paying companies a fixed annual fee for access to a new antibiotic regardless of how much is sold.`, [
    ['para', 'reasons why companies are reluctant to develop antibiotics', 'E', 'Paragraf E: kısa kullanım süresi, yedekte tutulma.'],
    ['para', 'an explanation of how resistance develops in bacteria', 'B', 'Paragraf B: doğal seçilim ve gen aktarımı.'],
    ['para', 'the use of antibiotics in animals', 'C', 'Paragraf C: hayvancılıkta antibiyotiklerin üçte ikisi.'],
    ['tf', 'Fleming predicted that bacteria could become resistant to penicillin.', 'T', '“warned … that misuse of the drug could allow bacteria to become resistant”.'],
    ['tf', 'Antibiotics are effective against colds and flu.', 'F', '“against which they are completely ineffective”.'],
    ['tf', 'Resistant infections caused more deaths in 2019 than malaria.', 'T', '“more than HIV/AIDS or malaria”.'],
    ['tf', 'Halicin has already been approved for use in hospitals.', 'NG', 'Yalnızca laboratuvar testlerinde etkili bulunduğu yazıyor; onay bilgisi yok.'],
    ['mc', 'According to the passage, what is perhaps the most significant human contribution to resistance?', ['Prescribing antibiotics for viruses', 'Stopping courses early', 'Use in livestock farming', 'Selling without prescriptions'], 'C', '“Perhaps most significantly … two thirds … used in livestock farming”.'],
    ['mc', 'What is the purpose of paying companies a fixed annual fee?', ['To lower the price for patients', 'To reward development regardless of sales', 'To encourage more prescriptions', 'To fund phage therapy'], 'B', '“regardless of how much is sold” → satıştan bağımsız ödül.'],
    ['gap', 'Bacteria can pass resistance ______ to other bacteria.', 'genes', '“passing resistance genes to other bacteria”.'],
    ['gap', 'Phage therapy uses ______ that infect and kill specific bacteria.', 'viruses', '“uses viruses that infect and kill specific bacteria”.'],
    ['gap', 'Cancer ______ depends on effective antibiotics.', 'chemotherapy', '“as well as cancer chemotherapy”.']
  ], { topic: 'Tıp' }),

  passage('C1', 'r-c1-nudge', 'The Art of the Nudge', `A. Traditional economic theory assumed that people make rational decisions, carefully weighing costs and benefits to maximise their own well-being. Over the past half-century, however, researchers in the field of behavioural economics have documented numerous ways in which real human choices deviate from this model. People procrastinate, are overly influenced by how options are presented and tend to stick with whatever is the default.

B. In their influential 2008 book Nudge, economist Richard Thaler and legal scholar Cass Sunstein argued that these tendencies could be used to help people make better decisions without restricting their freedom. A "nudge", they wrote, is any aspect of the way choices are presented that alters behaviour in a predictable way without forbidding any options or significantly changing financial incentives. Placing fruit at eye level in a school canteen is a nudge; banning sweets is not.

C. One of the most celebrated examples concerns retirement savings. When employees must actively choose to join a pension scheme, many never get round to doing so. When they are enrolled automatically but are free to leave, participation rises dramatically. After the United Kingdom introduced automatic enrolment in 2012, the proportion of private-sector employees saving into a workplace pension rose from around forty per cent to over eighty-five per cent within a decade.

D. Governments around the world have established "nudge units" to apply such insights to public policy. Interventions have included sending letters informing late taxpayers that most people in their area had already paid, which significantly increased payment rates, and simplifying forms for student financial aid.

E. Nudging has its critics. Some argue that it is manipulative, exploiting psychological weaknesses rather than engaging people's reasoning. Others question how effective nudges really are: a large analysis published in 2022 suggested that, once studies with unusually positive results were taken into account, the average effect of nudges may be considerably smaller than earlier research had indicated. Critics on the left contend that nudges allow governments to avoid tackling the structural causes of problems such as obesity or poverty.

F. Supporters respond that there is no neutral way to present choices: every canteen must place food somewhere, and every form must set some default. If choices are inevitably influenced by design, they argue, it is better for that design to be deliberate and transparent, and aimed at people's own interests.`, [
    ['para', 'a defence based on the idea that all choices are influenced by design', 'F', 'Paragraf F: tarafsız bir sunum yolu yok.'],
    ['para', 'a successful policy concerning pensions', 'C', 'Paragraf C: otomatik emeklilik kaydı.'],
    ['para', 'a definition of the central concept', 'B', 'Paragraf B: “nudge” tanımı.'],
    ['yn', 'Traditional economics assumed people behave rationally.', 'Y', '“assumed that people make rational decisions”.'],
    ['yn', 'Banning sweets in a canteen would count as a nudge.', 'N', '“banning sweets is not” (bir nudge değil).'],
    ['yn', 'Nudge units have been more successful in Europe than in Asia.', 'NG', 'Bölgesel karşılaştırma yok.'],
    ['yn', 'Recent research suggests nudges may be less effective than once thought.', 'Y', '“may be considerably smaller than earlier research had indicated”.'],
    ['mc', 'What happened after UK automatic enrolment was introduced?', ['Pension participation fell.', 'Participation rose to over 85%.', 'Employers stopped offering pensions.', 'Taxes on pensions increased.'], 'B', '“rose from around forty per cent to over eighty-five per cent”.'],
    ['mc', 'What do critics on the left argue?', ['Nudges are too expensive.', 'Nudges let governments avoid structural problems.', 'Nudges restrict freedom.', 'Nudges have no effect at all.'], 'B', '“allow governments to avoid tackling the structural causes”.'],
    ['gap', 'People tend to stick with whatever is the ______.', 'default', '“tend to stick with whatever is the default”.'],
    ['gap', 'Late taxpayers were told that most people in their ______ had paid.', 'area', '“most people in their area had already paid”.'],
    ['gap', 'Some critics say nudging is ______ because it exploits psychological weaknesses.', 'manipulative', '“it is manipulative, exploiting psychological weaknesses”.']
  ], { topic: 'Davranışsal ekonomi' }),

  passage('C1', 'r-c1-ancient-dna', 'Reading the Past in Our Genes', `A. For most of the twentieth century, our understanding of prehistoric human migrations relied on two main types of evidence: archaeological finds, such as tools and pottery, and comparisons between modern languages. Both had serious limitations. A new style of pottery appearing in a region might reflect the arrival of new people — or simply the spread of a fashion among existing inhabitants.

B. Since around 2010, the analysis of ancient DNA has revolutionised the field. Advances in sequencing technology have made it possible to extract and read genetic material from bones tens of thousands of years old. Particularly valuable is the petrous bone, a dense part of the skull near the inner ear, which preserves DNA far better than other bones. Thousands of ancient genomes have now been sequenced.

C. Some findings have been startling. Genetic evidence has confirmed that modern humans interbred with Neanderthals after leaving Africa, so that most people of non-African descent carry around two per cent Neanderthal DNA. Analysis of a single finger bone found in a Siberian cave in 2008 revealed an entirely unknown group of ancient humans, now called Denisovans, whose genetic legacy survives today particularly in people from Papua New Guinea and Australia.

D. Ancient DNA has also reshaped the history of Europe. It now appears that modern Europeans descend largely from three ancestral populations: hunter-gatherers who had lived in Europe for tens of thousands of years, farmers who migrated from Anatolia beginning around 9,000 years ago, and herders from the steppes north of the Black Sea who arrived around 5,000 years ago. The scale of the later migration surprised many archaeologists, who had long been sceptical of explanations based on large population movements.

E. The field has also raised ethical concerns. Researchers have been criticised for removing bones from museum collections in ways that destroy irreplaceable material, and for failing to consult indigenous communities whose ancestors' remains are being studied. Some scholars also warn against oversimplified interpretations: genetic ancestry does not map neatly onto cultural or ethnic identity, and past migrations have sometimes been misused to support modern nationalist claims.

F. Despite these challenges, few doubt the importance of the new evidence. As techniques improve, researchers are now able to recover DNA not only from bones but also from sediments in caves, allowing them to detect the presence of humans even where no skeletal remains have been found.`, [
    ['para', 'ethical criticisms of the research', 'E', 'Paragraf E: kemiklerin tahrip edilmesi, toplulukların danışılmaması.'],
    ['para', 'the discovery of a previously unknown human group', 'C', 'Paragraf C: Denisovalılar.'],
    ['para', 'weaknesses of earlier methods', 'A', 'Paragraf A: çömlek stili bir moda da olabilir.'],
    ['tf', 'The petrous bone preserves DNA better than other bones.', 'T', '“preserves DNA far better than other bones”.'],
    ['tf', 'People of African descent carry about 2% Neanderthal DNA.', 'F', '“most people of non-African descent carry around two per cent”.'],
    ['tf', 'Denisovans were first identified from a complete skeleton.', 'F', '“Analysis of a single finger bone”.'],
    ['tf', 'Steppe herders arrived in Europe before Anatolian farmers.', 'F', 'Çiftçiler ~9.000, çobanlar ~5.000 yıl önce geldi.'],
    ['mc', 'Why were archaeologists surprised by the steppe migration?', ['It happened very recently.', 'They had doubted large population movements.', 'It came from Africa.', 'It left no archaeological traces.'], 'B', '“had long been sceptical of explanations based on large population movements”.'],
    ['mc', 'What new source of ancient DNA is mentioned in the final paragraph?', ['Teeth', 'Hair', 'Cave sediments', 'Pottery'], 'C', '“recover DNA … from sediments in caves”.'],
    ['gap', 'Modern Europeans descend largely from ______ ancestral populations.', 'three|3', '“descend largely from three ancestral populations”.'],
    ['gap', 'Genetic ancestry does not map neatly onto cultural or ethnic ______.', 'identity', '“onto cultural or ethnic identity”.'],
    ['gap', 'Past migrations have been misused to support ______ claims.', 'nationalist', '“to support modern nationalist claims”.']
  ], { topic: 'Arkeoloji ve genetik' }),

  passage('C1', 'r-c1-coral-restoration', 'Gardening the Reef', `A. Coral reefs occupy less than one per cent of the ocean floor, yet they support roughly a quarter of all marine species and provide food, income and coastal protection for hundreds of millions of people. They are also among the ecosystems most threatened by climate change. When water temperatures rise even slightly above normal for several weeks, corals expel the microscopic algae that live in their tissues and supply most of their energy. The corals turn white — a process known as bleaching — and, if conditions do not improve, they starve.

B. Mass bleaching events, once rare, have become alarmingly frequent. Australia's Great Barrier Reef experienced severe bleaching in 1998, 2002, 2016, 2017, 2020, 2022 and 2024. Scientists estimate that if global warming reaches two degrees Celsius above pre-industrial levels, more than ninety-nine per cent of the world's tropical coral reefs could be lost.

C. In response, scientists and conservation groups have developed techniques to actively restore damaged reefs. The most widespread is coral gardening. Small fragments of living coral are attached to underwater structures, often resembling trees or frames, where they grow in protected conditions. Once large enough, they are transplanted onto degraded reefs. Some fast-growing species can increase in size several times within a year.

D. A newer technique, microfragmentation, was discovered partly by accident. A researcher in Florida noticed that a coral fragment that had been broken into tiny pieces grew back far faster than expected. Cutting slow-growing corals into fragments of just a few polyps can accelerate growth by up to forty times, allowing reef-building species that might take decades to mature to be restored much more quickly.

E. Researchers are also exploring "assisted evolution": identifying or breeding corals that are naturally more tolerant of heat. Some corals have survived bleaching events that killed their neighbours, and scientists hope to use these hardy individuals to create more resilient populations.

F. Restoration has clear limitations, however. Even the largest projects cover only a few hectares, a tiny fraction of the world's reef area, and the cost can exceed hundreds of thousands of dollars per hectare. Critics warn that restoration may create a false impression that reefs can be repaired, distracting from the urgent need to reduce emissions. Most researchers see it as a way of buying time — preserving genetic diversity and supporting local communities — rather than as a solution in itself.`, [
    ['para', 'an accidental discovery that speeds up coral growth', 'D', 'Paragraf D: mikroparçalama.'],
    ['para', 'figures showing the scale of the threat in the future', 'B', 'Paragraf B: 2°C\'de %99\'dan fazlası kaybolabilir.'],
    ['para', 'the costs and limits of restoration', 'F', 'Paragraf F: hektar başına maliyet, küçük alanlar.'],
    ['tf', 'Coral reefs cover about a quarter of the ocean floor.', 'F', 'Okyanus tabanının %1\'inden azı; türlerin dörtte biri.'],
    ['tf', 'The algae in coral tissues provide most of the coral\'s energy.', 'T', '“supply most of their energy”.'],
    ['tf', 'The Great Barrier Reef bleached seven times between 1998 and 2024.', 'T', '1998, 2002, 2016, 2017, 2020, 2022, 2024 → yedi kez.'],
    ['tf', 'Coral gardening was first developed in Australia.', 'NG', 'Tekniğin nerede geliştirildiği yazmıyor.'],
    ['mc', 'How much faster can microfragmentation make corals grow?', ['Twice as fast', 'Ten times faster', 'Up to forty times faster', 'A hundred times faster'], 'C', '“accelerate growth by up to forty times”.'],
    ['mc', 'How do most researchers view restoration?', ['As a complete solution', 'As a way of buying time', 'As a waste of money', 'As more important than cutting emissions'], 'B', '“as a way of buying time … rather than as a solution in itself”.'],
    ['gap', 'When corals lose their algae and turn white, this is called ______.', 'bleaching', '“a process known as bleaching”.'],
    ['gap', 'In coral gardening, fragments grow on structures that often resemble ______ or frames.', 'trees', '“often resembling trees or frames”.'],
    ['gap', '"Assisted evolution" aims to create populations that are more tolerant of ______.', 'heat', '“corals that are naturally more tolerant of heat”.']
  ], { topic: 'Deniz ekolojisi' }),

  passage('C1', 'r-c1-railway-time', 'How Railways Changed Time', `A. Before the nineteenth century, time was a local matter. Each town set its clocks according to the position of the sun, so that noon was the moment when the sun was highest in the sky. Because the Earth rotates from west to east, noon in Bristol occurred around ten minutes later than noon in London. For most people, who rarely travelled far, these differences were irrelevant.

B. The arrival of the railways changed this. Trains travelled fast enough for local time differences to cause genuine confusion. A traveller leaving one town at a scheduled time might arrive at another whose clocks showed a time that seemed impossible. Timetables had to list arrival and departure times according to multiple local times, and the risk of collisions on single-track lines increased when staff in different stations worked to different clocks.

C. In 1840, the Great Western Railway in Britain became the first company to adopt a single standard time — London time — across its entire network. Other railway companies soon followed, and the time kept by the Royal Observatory at Greenwich, transmitted along telegraph wires, became known as "railway time". By 1855, the vast majority of public clocks in Britain displayed Greenwich time, although it did not become the legal standard until 1880.

D. The problem was even greater in the United States, where, in the 1870s, railways operated according to dozens of different local times. On 18 November 1883 — a day later nicknamed "the day of two noons" — American and Canadian railways introduced four standard time zones. In many cities, clocks were adjusted at noon, with some people experiencing noon twice.

E. In 1884, delegates from twenty-five countries met in Washington, D.C., for the International Meridian Conference. They agreed that the meridian passing through Greenwich would serve as the prime meridian, the zero point for measuring longitude, laying the foundations for the system of world time zones still used today. France, however, continued to use Paris Mean Time for official purposes until 1911.

F. Historians have argued that standard time did more than simplify timetables. It helped to create a new relationship with time itself, in which daily life became organised around precise, shared measurements rather than natural rhythms such as sunrise and sunset. Factories, schools and offices increasingly operated according to the clock, a change some social critics at the time regarded with suspicion.`, [
    ['para', 'a country that resisted the international standard for some years', 'E', 'Paragraf E: Fransa 1911\'e kadar Paris saati.'],
    ['para', 'the safety risks of different local times', 'B', 'Paragraf B: tek hatlı yollarda çarpışma riski.'],
    ['para', 'the wider social effects of standard time', 'F', 'Paragraf F: günlük yaşamın saate göre düzenlenmesi.'],
    ['tf', 'Noon in Bristol occurred earlier than noon in London.', 'F', '“noon in Bristol occurred around ten minutes later”.'],
    ['tf', 'The Great Western Railway was the first to use one standard time.', 'T', '“became the first company to adopt a single standard time”.'],
    ['tf', 'Greenwich time became the legal standard in Britain in 1855.', 'F', '“did not become the legal standard until 1880”.'],
    ['tf', 'Most Americans welcomed the new time zones in 1883.', 'NG', 'Halkın tepkisi belirtilmiyor.'],
    ['mc', 'How was Greenwich time sent to railway stations?', ['By post', 'By telegraph', 'By train', 'By radio'], 'B', '“transmitted along telegraph wires”.'],
    ['mc', 'Why was 18 November 1883 called "the day of two noons"?', ['Clocks were changed at noon.', 'The sun rose twice.', 'There were two conferences.', 'Trains ran twice as often.'], 'A', '“clocks were adjusted at noon, with some people experiencing noon twice”.'],
    ['gap', 'Before railways, noon was when the sun was ______ in the sky.', 'highest', '“when the sun was highest in the sky”.'],
    ['gap', 'In 1883, North American railways introduced ______ standard time zones.', 'four|4', '“introduced four standard time zones”.'],
    ['gap', 'The Greenwich meridian became the zero point for measuring ______.', 'longitude', '“the zero point for measuring longitude”.']
  ], { topic: 'Bilim tarihi' }),

  passage('C1', 'r-c1-neuroplasticity', 'The Changing Brain', `A. For much of the twentieth century, neuroscientists believed that the adult brain was essentially fixed. According to this view, the brain developed rapidly in childhood, but once adulthood was reached, its structure remained stable, and lost neurons could never be replaced. The Spanish neuroscientist Santiago Ramón y Cajal, one of the founders of modern neuroscience, wrote in 1913 that in the adult brain "everything may die, nothing may be regenerated."

B. This view has since been overturned. We now know that the brain retains a remarkable capacity to change throughout life, a property known as neuroplasticity. Connections between neurons, called synapses, are constantly strengthened or weakened depending on how they are used. Learning a new skill, from juggling to a foreign language, produces measurable changes in brain structure.

C. One of the most famous demonstrations involved London taxi drivers. To obtain a licence, drivers must memorise the layout of around 25,000 streets — a process known as "the Knowledge", which typically takes three to four years. Brain scans published in 2000 showed that experienced taxi drivers had a larger posterior hippocampus, a region involved in spatial memory, than control subjects. A later study that followed trainees over time found that this region grew only in those who passed the exam.

D. Evidence has also emerged that new neurons can be produced in certain parts of the adult brain, a process called neurogenesis. Studies in rodents have shown that exercise, in particular, increases the production of new neurons in the hippocampus. Whether significant neurogenesis occurs in adult humans, however, remains a subject of intense scientific debate, as different research teams have reached conflicting conclusions.

E. Neuroplasticity has important implications for recovery from brain injury. After a stroke, for example, undamaged areas of the brain can sometimes take over functions previously performed by damaged regions. Intensive rehabilitation, in which patients repeatedly practise movements, appears to encourage this reorganisation. One technique, known as constraint-induced movement therapy, involves restricting the use of a patient's unaffected arm so that they are forced to use the weaker one.

F. Plasticity is not always beneficial, however. The same mechanisms that allow learning can also reinforce harmful patterns, such as chronic pain, addiction or anxiety. Moreover, plasticity generally declines with age, which helps to explain why learning certain skills, such as the pronunciation of a new language, is often easier in childhood.`, [
    ['para', 'a treatment that limits the use of a healthy limb', 'E', 'Paragraf E: kısıtlama-indüklü hareket tedavisi.'],
    ['para', 'an older scientific view that has been rejected', 'A', 'Paragraf A: yetişkin beyninin sabit olduğu görüşü.'],
    ['para', 'negative effects of the brain\'s ability to change', 'F', 'Paragraf F: kronik ağrı, bağımlılık, kaygı.'],
    ['tf', 'Ramón y Cajal believed the adult brain could not regenerate.', 'T', '“everything may die, nothing may be regenerated”.'],
    ['tf', 'Learning a new language changes the structure of the brain.', 'T', '“produces measurable changes in brain structure”.'],
    ['tf', 'All trainee taxi drivers showed growth in the posterior hippocampus.', 'F', '“this region grew only in those who passed the exam”.'],
    ['tf', 'Scientists agree that adult humans produce many new neurons.', 'F', '“remains a subject of intense scientific debate”.'],
    ['mc', 'What increased neurogenesis in rodents?', ['Sleep', 'Exercise', 'A special diet', 'Learning mazes'], 'B', '“exercise, in particular, increases the production of new neurons”.'],
    ['mc', 'Why is pronunciation of a new language often easier for children?', ['They hear more of it.', 'Plasticity declines with age.', 'They have more neurons.', 'They practise more.'], 'B', '“plasticity generally declines with age”.'],
    ['gap', 'Connections between neurons are called ______.', 'synapses', '“Connections between neurons, called synapses”.'],
    ['gap', 'London taxi drivers must memorise around ______ streets.', '25,000|25000', '“around 25,000 streets”.'],
    ['gap', 'The production of new neurons is called ______.', 'neurogenesis', '“a process called neurogenesis”.']
  ], { topic: 'Sinirbilim' }),

  passage('C1', 'r-c1-container', 'The Box That Changed the World', `A. In the early 1950s, loading and unloading a cargo ship was a slow, expensive and labour-intensive process. Goods arrived at ports in sacks, barrels and crates of every size, and gangs of dockworkers carried them individually into the ship's hold. A typical ship could spend more time in port than at sea, and theft and damage were common. Loading costs could account for half the total cost of shipping goods internationally.

B. The solution came not from a shipping company but from an American trucking entrepreneur, Malcolm McLean. In 1956, McLean loaded fifty-eight metal truck containers onto a converted oil tanker, the Ideal X, which sailed from New Jersey to Texas. The containers could be lifted directly from trucks onto the ship and off again at the destination, without their contents being handled at all. McLean calculated that the cost of loading fell from $5.86 per ton to just 16 cents.

C. Widespread adoption, however, took more than a decade. Different companies initially used containers of different sizes, making them incompatible. Ports needed enormous cranes and large areas of flat land for storing containers, requiring huge investment. Dockworkers' unions, rightly fearing that containerisation would eliminate most of their jobs, resisted the change, sometimes through prolonged strikes. International standards for container sizes were finally agreed in the late 1960s.

D. The Vietnam War accelerated the process. The US military faced serious difficulties supplying its forces, and McLean's company won a contract to transport supplies by container. On the return journeys, ships stopped in Japan to collect goods for the American market, helping to establish container trade across the Pacific.

E. The economic consequences were profound. By drastically reducing transport costs, containerisation made it practical for manufacturers to produce goods far from where they were sold and to build supply chains spanning several countries. Some economists argue that containerisation did more to promote international trade in the late twentieth century than all trade agreements combined. Traditional port cities such as London and New York lost their docks, as new container ports were built on cheaper land elsewhere.

F. Today, the largest container ships can carry more than 24,000 standard containers. Their efficiency has made it cheaper to ship a television from Asia to Europe than to transport it a few hundred kilometres by truck. Yet the system's vulnerabilities were exposed in 2021, when a single large ship ran aground in the Suez Canal, blocking one of the world's busiest trade routes for six days.`, [
    ['para', 'reasons why the new system was adopted slowly', 'C', 'Paragraf C: uyumsuz boyutlar, yatırım, sendikalar.'],
    ['para', 'the effect of a military conflict on container shipping', 'D', 'Paragraf D: Vietnam Savaşı.'],
    ['para', 'an event that showed weaknesses in global shipping', 'F', 'Paragraf F: Süveyş Kanalı\'nda karaya oturan gemi.'],
    ['tf', 'Malcolm McLean originally worked in the trucking industry.', 'T', '“an American trucking entrepreneur”.'],
    ['tf', 'The Ideal X was built specially to carry containers.', 'F', '“a converted oil tanker”.'],
    ['tf', 'Dockworkers\' unions supported containerisation.', 'F', '“resisted the change”.'],
    ['tf', 'McLean became the richest man in America.', 'NG', 'Servetinden söz edilmiyor.'],
    ['mc', 'What did containerisation do to traditional port cities?', ['They became much busier.', 'They lost their docks.', 'They built larger cranes.', 'They banned containers.'], 'B', '“Traditional port cities … lost their docks”.'],
    ['mc', 'What do some economists claim about containerisation?', ['It reduced international trade.', 'It promoted trade more than all trade agreements.', 'It was less important than trade agreements.', 'It mainly benefited the military.'], 'B', '“did more to promote international trade … than all trade agreements combined”.'],
    ['gap', 'Before containers, loading could be ______ the total cost of international shipping.', 'half', '“could account for half the total cost”.'],
    ['gap', 'International standards for container ______ were agreed in the late 1960s.', 'sizes', '“standards for container sizes”.'],
    ['gap', 'In 2021 the Suez Canal was blocked for ______.', 'six days|6 days', '“for six days”.']
  ], { topic: 'Ekonomi tarihi' }),

  passage('C1', 'r-c1-insect-decline', 'The Silent Collapse', `A. In 2017, a group of amateur entomologists in Germany published a study that attracted worldwide attention. Using standardised traps in nature reserves across the country, they had measured the total mass of flying insects over a period of twenty-seven years. Their conclusion was stark: the biomass of flying insects had fallen by more than seventy-five per cent.

B. Further studies have confirmed declines in many regions, although the picture is complex. A large analysis published in 2020, combining data from more than 1,600 sites worldwide, found that land-dwelling insects were declining by around nine per cent per decade on average. Intriguingly, freshwater insects appeared to be increasing in some areas, possibly as a result of improvements in water quality following clean-water legislation.

C. Scientists point to several interacting causes. The most important appears to be the loss and degradation of habitat, as natural landscapes are converted to intensive farmland and urban areas. Pesticides are another major factor; neonicotinoids, a class of insecticides introduced in the 1990s, have been shown to harm bees even at low doses, affecting their ability to navigate and forage. Climate change, artificial light at night and invasive species also contribute.

D. The consequences of insect decline could be severe. Around three quarters of the world's major food crops depend at least partly on animal pollination, mainly by insects. Insects also play essential roles in breaking down dead plants and animals, recycling nutrients into the soil, and controlling pest species. They are a vital source of food for birds, bats, fish and amphibians; populations of insect-eating birds in Europe and North America have fallen significantly.

E. Some researchers have cautioned against alarmist interpretations. Long-term data on insects are scarce, especially outside Europe and North America, and many studies focus on a small number of sites. Insect populations also fluctuate naturally from year to year, making trends difficult to establish. Nevertheless, most entomologists agree that the evidence of widespread decline is strong enough to justify urgent action.

F. Several measures have been proposed. The European Union restricted the outdoor use of three neonicotinoids in 2018. Farmers are being encouraged to leave strips of wildflowers along field edges, and many cities have begun to reduce how often they mow grass verges. Because insects reproduce quickly, scientists believe that populations can recover relatively fast if their habitats are restored.`, [
    ['para', 'reasons for caution about the evidence', 'E', 'Paragraf E: veri eksikliği ve doğal dalgalanmalar.'],
    ['para', 'the importance of insects for food production', 'D', 'Paragraf D: tozlaşma.'],
    ['para', 'a study carried out by non-professional scientists', 'A', 'Paragraf A: amatör entomologlar.'],
    ['tf', 'The German study lasted more than twenty-five years.', 'T', '“over a period of twenty-seven years”.'],
    ['tf', 'Freshwater insects are declining faster than land insects everywhere.', 'F', 'Bazı bölgelerde tatlı su böcekleri artıyor.'],
    ['tf', 'Neonicotinoids were introduced in the 1990s.', 'T', '“introduced in the 1990s”.'],
    ['tf', 'Insect decline is most severe in Africa.', 'NG', 'Afrika için veri verilmiyor; Avrupa dışı verinin az olduğu söyleniyor.'],
    ['mc', 'According to the passage, what is the most important cause of decline?', ['Pesticides', 'Climate change', 'Habitat loss', 'Artificial light'], 'C', '“The most important appears to be the loss and degradation of habitat”.'],
    ['mc', 'Why do scientists believe insect populations could recover quickly?', ['They are protected by law.', 'They reproduce quickly.', 'They can live in cities.', 'They migrate long distances.'], 'B', '“Because insects reproduce quickly”.'],
    ['gap', 'Land-dwelling insects are declining by about ______ per cent per decade.', 'nine|9', '“around nine per cent per decade”.'],
    ['gap', 'Neonicotinoids affect bees\' ability to navigate and ______.', 'forage', '“affecting their ability to navigate and forage”.'],
    ['gap', 'Farmers are encouraged to leave strips of ______ along field edges.', 'wildflowers', '“strips of wildflowers along field edges”.']
  ], { topic: 'Ekoloji' }),

  passage('C1', 'r-c1-desalination', 'Turning the Sea into Drinking Water', `A. Although seventy per cent of the Earth's surface is covered by water, only around three per cent of it is fresh, and much of that is locked in ice caps and glaciers. As populations grow and climate change alters rainfall patterns, an increasing number of regions face severe water shortages. One response has been to turn to the largest water source available: the sea.

B. Desalination — the removal of salt from seawater — is not a new idea. Sailors in ancient times boiled seawater and collected the steam, and large-scale thermal desalination plants, which work on the same principle, were built in the Middle East in the mid-twentieth century. However, heating water requires enormous amounts of energy, making these plants viable mainly in oil-rich countries.

C. Today, most new plants use reverse osmosis. In this process, seawater is forced at high pressure through membranes with pores so small that water molecules can pass through but salt cannot. Improvements in membrane technology and energy-recovery devices have reduced the energy required by more than half since the 1990s. There are now over 20,000 desalination plants worldwide, and Israel obtains the majority of its domestic drinking water from desalination.

D. Nevertheless, desalinated water remains more expensive than water from rivers or underground sources, and the process still consumes considerable energy. If that energy comes from fossil fuels, desalination contributes to the very climate change that is intensifying water shortages. Some newer plants, such as those in parts of Australia, are powered by renewable energy to address this problem.

E. A further environmental concern is brine, the highly concentrated salt water left over after fresh water has been extracted. For every litre of fresh water produced, roughly one and a half litres of brine are generated. When brine is discharged back into the sea, it can sink to the seabed and harm marine life, particularly in enclosed waters such as the Persian Gulf. Researchers are investigating ways of extracting valuable minerals, such as lithium and magnesium, from brine, potentially turning a waste product into a resource.

F. Experts generally agree that desalination should complement, not replace, other approaches. Reducing leaks from ageing pipes, which in some cities lose a quarter or more of treated water, and recycling wastewater for agriculture and industry are often cheaper options. However, for coastal cities in arid regions, desalination is likely to play an increasingly central role.`, [
    ['para', 'possible commercial uses of a waste product', 'E', 'Paragraf E: tuzlu sudan lityum ve magnezyum.'],
    ['para', 'cheaper alternatives to desalination', 'F', 'Paragraf F: sızıntıları azaltma, atık su geri dönüşümü.'],
    ['para', 'early methods of producing fresh water from the sea', 'B', 'Paragraf B: deniz suyunu kaynatıp buharı toplamak.'],
    ['tf', 'About three per cent of the Earth\'s water is fresh.', 'T', '“only around three per cent of it is fresh”.'],
    ['tf', 'Thermal desalination uses very little energy.', 'F', '“heating water requires enormous amounts of energy”.'],
    ['tf', 'Israel gets most of its domestic drinking water from desalination.', 'T', '“Israel obtains the majority of its domestic drinking water from desalination”.'],
    ['tf', 'Desalinated water is now cheaper than river water.', 'F', '“remains more expensive than water from rivers”.'],
    ['mc', 'In reverse osmosis, what allows water but not salt to pass?', ['Heat', 'Membranes with tiny pores', 'Chemicals', 'Electric currents'], 'B', '“membranes with pores so small that water molecules can pass through but salt cannot”.'],
    ['mc', 'Why is brine particularly harmful in the Persian Gulf?', ['The water is very deep.', 'It is an enclosed sea.', 'There are many fish farms.', 'The water is cold.'], 'B', '“particularly in enclosed waters such as the Persian Gulf”.'],
    ['gap', 'For each litre of fresh water, about ______ litres of brine are produced.', '1.5', '“roughly one and a half litres of brine”.'],
    ['gap', 'Some Australian plants are powered by ______ energy.', 'renewable', '“powered by renewable energy”.'],
    ['gap', 'Some cities lose a ______ or more of treated water through leaks.', 'quarter', '“lose a quarter or more of treated water”.']
  ], { topic: 'Su kaynakları' })
];
