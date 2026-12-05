/* B2 · Orta uzunlukta okuma — 1. bölüm (10 metin, ≈380–440 kelime, 10 soru) */
import { passage } from './build.js';

export const READ_B2A = [
  passage('B2', 'r-b2-placebo', 'The Power of the Placebo', `A. A placebo is a treatment that contains no active ingredient — a sugar pill, for example, or an injection of salt water. Yet for decades doctors have observed that patients who receive placebos often report real improvements in their symptoms. This phenomenon, known as the placebo effect, is one of the most intriguing puzzles in medicine.

B. The effect is strongest for conditions in which the patient's perception plays a major role, such as pain, nausea, anxiety and fatigue. In some trials of pain relief, around a third of patients given a placebo report significant improvement. By contrast, placebos have little or no effect on measurable physical conditions, such as the size of a tumour or the level of a virus in the blood.

C. Researchers believe that expectation is central to the effect. When patients believe a treatment will work, the brain may release natural painkillers called endorphins. Interestingly, the appearance of the treatment matters: injections tend to produce stronger effects than pills, and two pills are often more effective than one. Even the colour of a pill can influence how patients respond.

D. Perhaps most surprisingly, placebos can work even when patients know they are taking one. In a 2010 study at Harvard, patients with irritable bowel syndrome were given pills clearly labelled as placebos. After three weeks, they reported significantly greater improvement than a group who received no treatment at all.

E. The placebo effect raises important questions for medical research. To prove that a new drug works, scientists must show that it performs better than a placebo, not just better than no treatment. This is why most clinical trials are "double-blind": neither the patients nor the doctors know who is receiving the real drug.

F. Some doctors argue that the placebo effect should be used deliberately to help patients. Others warn that giving patients fake treatments raises serious ethical concerns, as it may involve deceiving them. The Harvard study suggests that there may be a way to benefit from the effect without dishonesty.`, [
    ['para', 'a description of how drug trials are designed', 'E', 'Paragraf E: “double-blind” klinik deneyler.'],
    ['para', 'examples of conditions placebos cannot change', 'B', 'Paragraf B: tümör boyutu, kandaki virüs seviyesi.'],
    ['para', 'a moral problem with using placebos', 'F', 'Paragraf F: hastaları kandırma → etik sorun.'],
    ['tf', 'Placebos have a strong effect on the size of tumours.', 'F', '“placebos have little or no effect on … the size of a tumour”.'],
    ['tf', 'Injections usually produce a stronger placebo effect than pills.', 'T', '“injections tend to produce stronger effects than pills”.'],
    ['tf', 'Red pills are more effective than blue pills.', 'NG', 'Rengin etkisinin olduğu söyleniyor ama hangi rengin daha etkili olduğu belirtilmiyor.'],
    ['mc', 'What was surprising about the 2010 Harvard study?', ['Patients were given real drugs.', 'Patients knew they were taking placebos.', 'The doctors did not know which pills were placebos.', 'The study lasted three years.'], 'B', '“placebos can work even when patients know they are taking one”.'],
    ['mc', 'What does the writer suggest about the Harvard study in the final paragraph?', ['It proves placebos are dangerous.', 'It shows doctors should stop using placebos.', 'It suggests placebos may be used honestly.', 'It was ethically wrong.'], 'C', '“there may be a way to benefit from the effect without dishonesty”.'],
    ['gap', 'When patients expect a treatment to work, the brain may release ______.', 'endorphins|natural painkillers', '“the brain may release natural painkillers called endorphins”.'],
    ['gap', 'In double-blind trials, neither the patients nor the ______ know who receives the real drug.', 'doctors', '“neither the patients nor the doctors know”.']
  ], { topic: 'Tıp' }),

  passage('B2', 'r-b2-vertical-farming', 'Farming Upwards', `A. By 2050, the world's population is expected to reach nearly ten billion, and around two thirds of those people will live in cities. Feeding them will require more food than ever before, yet suitable farmland is limited and is threatened by climate change. One proposed solution is vertical farming: growing crops indoors in stacked layers, often inside former warehouses or purpose-built towers.

B. In a typical vertical farm, plants are grown without soil. Some systems use hydroponics, in which roots sit in water containing nutrients; others use aeroponics, in which roots hang in the air and are sprayed with a nutrient mist. LED lights replace sunlight, and computers control temperature, humidity and light levels around the clock.

C. Supporters point to impressive advantages. Because the environment is controlled, crops can be grown all year round, regardless of the weather outside. Vertical farms can use up to ninety-five per cent less water than conventional farms, since the water is recycled. No pesticides are needed, and because farms can be located inside cities, food travels much shorter distances to reach consumers.

D. However, the industry faces a significant obstacle: energy. Replacing the sun with artificial lighting is extremely expensive, and in countries where electricity comes mainly from fossil fuels, vertical farms may produce more carbon emissions than traditional agriculture. Several high-profile vertical farming companies have gone bankrupt in recent years after failing to make a profit.

E. For now, vertical farms are mostly used to grow leafy greens, herbs and strawberries, which grow quickly and sell for high prices. Staple crops such as wheat and rice, which provide most of the world's calories, would be far too expensive to produce this way.

F. Experts therefore believe vertical farming will complement, rather than replace, traditional agriculture. As renewable energy becomes cheaper and LED technology improves, its role may grow — particularly in places with little farmland or water, such as Singapore or the Gulf states.`, [
    ['para', 'the types of crops that are currently grown in vertical farms', 'E', 'Paragraf E: yapraklı yeşillikler, otlar, çilek.'],
    ['para', 'a description of methods for growing plants without soil', 'B', 'Paragraf B: hidroponik ve aeroponik.'],
    ['para', 'financial failures in the industry', 'D', 'Paragraf D: iflas eden şirketler.'],
    ['tf', 'Vertical farms can produce crops in every season.', 'T', '“crops can be grown all year round”.'],
    ['tf', 'Vertical farms always produce fewer carbon emissions than traditional farms.', 'F', 'Fosil yakıt kullanılan ülkelerde daha fazla emisyon üretebilir.'],
    ['tf', 'Singapore already produces most of its vegetables in vertical farms.', 'NG', 'Singapur sadece potansiyel bir yer olarak anılıyor.'],
    ['mc', 'Why do vertical farms use much less water?', ['They grow fewer plants.', 'The water is recycled.', 'They use rainwater.', 'Plants need less water indoors.'], 'B', '“since the water is recycled”.'],
    ['mc', 'Why are wheat and rice not grown in vertical farms?', ['They need soil.', 'They grow too tall.', 'Production would be too expensive.', 'They need natural sunlight.'], 'C', '“would be far too expensive to produce this way”.'],
    ['gap', 'In vertical farms, ______ lights replace sunlight.', 'LED', '“LED lights replace sunlight”.'],
    ['gap', 'Experts think vertical farming will ______ traditional agriculture.', 'complement', '“will complement, rather than replace, traditional agriculture”.']
  ], { topic: 'Tarım' }),

  passage('B2', 'r-b2-boredom', 'In Praise of Boredom', `A. Boredom has a bad reputation. We tend to see it as an unpleasant state to be avoided at all costs, and modern technology makes this easier than ever: with a smartphone in our pocket, we need never experience a moment without stimulation. Yet a growing number of psychologists argue that boredom may serve a useful purpose.

B. One theory is that boredom acts as a signal, much like hunger or pain. It tells us that our current activity is not satisfying our need for engagement or meaning, and pushes us to look for something more rewarding. In this sense, boredom can motivate people to change their situation, set new goals or explore new interests.

C. Boredom may also encourage creativity. In a well-known experiment in 2014, participants were first asked to do a deliberately dull task — copying numbers from a telephone directory. They were then asked to think of as many uses as possible for a pair of plastic cups. Those who had done the boring task came up with more ideas than a control group who had not. The researchers suggested that boredom allows the mind to wander, and that daydreaming helps us make unexpected connections.

D. However, not all boredom is beneficial. Chronic boredom — feeling bored most of the time — has been linked to depression, overeating and risky behaviour such as gambling and drug use. People who are easily bored may also find it harder to concentrate at work or school.

E. Some researchers are concerned that constant access to entertainment prevents us from experiencing the useful kind of boredom. Whenever we feel slightly bored, we reach for our phones, so our minds never have the chance to wander. A few schools have even introduced "boredom periods", in which students sit quietly without devices.

F. The key, psychologists suggest, is not to fill every empty moment automatically, but to notice boredom and ask what it is telling us.`, [
    ['para', 'a negative effect of long-term boredom', 'D', 'Paragraf D: kronik can sıkıntısı ve depresyon.'],
    ['para', 'an experiment linking boredom with new ideas', 'C', 'Paragraf C: plastik bardak deneyi.'],
    ['para', 'a comparison between boredom and physical feelings', 'B', 'Paragraf B: açlık ve acı gibi bir sinyal.'],
    ['yn', 'The writer believes modern technology makes it easy to avoid boredom.', 'Y', '“modern technology makes this easier than ever”.'],
    ['yn', 'All kinds of boredom are good for us.', 'N', '“not all boredom is beneficial”.'],
    ['yn', 'Schools with boredom periods achieve better exam results.', 'NG', 'Sınav sonuçlarından söz edilmiyor.'],
    ['mc', 'In the 2014 experiment, the group that did the boring task', ['finished the second task more quickly.', 'thought of more uses for the cups.', 'felt more relaxed.', 'refused to continue.'], 'B', '“came up with more ideas than a control group”.'],
    ['mc', 'According to some researchers, why do we rarely experience useful boredom today?', ['We work too hard.', 'We always reach for our phones.', 'We sleep less.', 'Schools give too much homework.'], 'B', '“we reach for our phones, so our minds never have the chance to wander”.'],
    ['gap', 'Boredom allows the mind to ______, which may help creativity.', 'wander', '“boredom allows the mind to wander”.'],
    ['gap', 'Chronic boredom has been linked to risky behaviour such as ______.', 'gambling|drug use', '“risky behaviour such as gambling and drug use”.']
  ], { topic: 'Psikoloji' }),

  passage('B2', 'r-b2-glaciers', 'Melting Mountains', `A. Mountain glaciers are among the most visible indicators of climate change. Since the middle of the twentieth century, the vast majority of the world's glaciers have been shrinking, and the rate of loss has accelerated sharply in the last two decades. In the European Alps, glaciers lost around ten per cent of their remaining volume in just two years, 2022 and 2023.

B. Glaciers form where more snow falls in winter than melts in summer. Over many years, the snow is compressed into dense ice, which flows slowly downhill under its own weight. When summers become warmer and longer, melting exceeds snowfall and the glacier begins to retreat.

C. The consequences extend far beyond the loss of spectacular scenery. More than a billion people in Asia depend partly on rivers fed by glaciers in the Himalayas for drinking water, farming and hydroelectric power. In the short term, faster melting increases the flow of these rivers, but once glaciers become too small, the flow during dry seasons will fall dramatically.

D. Melting glaciers also create immediate dangers. As ice retreats, it can leave behind lakes held back by unstable walls of rock and debris. If these walls collapse, the resulting floods can destroy villages downstream within minutes. In 2023, such a flood in northern India killed dozens of people and destroyed a major dam.

E. Glacial melt also contributes to rising sea levels. Although the great ice sheets of Greenland and Antarctica contain far more ice, mountain glaciers have so far been responsible for roughly a third of the observed rise in sea level since the 1960s.

F. Some communities have experimented with ways to slow the loss. In Switzerland, parts of glaciers are covered with white sheets in summer to reflect sunlight, while in the Indian region of Ladakh, villagers build "ice stupas" — cone-shaped towers of frozen water that store meltwater for the spring planting season. Scientists stress, however, that only reducing greenhouse gas emissions can protect glaciers in the long term.`, [
    ['para', 'local methods of protecting or storing ice', 'F', 'Paragraf F: beyaz örtüler ve buz stupaları.'],
    ['para', 'an explanation of how glaciers are created', 'B', 'Paragraf B: kar sıkışıp yoğun buza dönüşür.'],
    ['para', 'the risk of sudden flooding', 'D', 'Paragraf D: dengesiz duvarların arkasındaki göller.'],
    ['tf', 'Alpine glaciers lost about ten per cent of their volume in two years.', 'T', '“lost around ten per cent of their remaining volume in just two years”.'],
    ['tf', 'Faster melting will permanently increase river flow in Asia.', 'F', 'Kısa vadede artar, sonra kurak mevsimde ciddi düşer.'],
    ['tf', 'Ice stupas were invented by a Swiss engineer.', 'NG', 'Buz stupalarını kimin icat ettiği yazmıyor.'],
    ['mc', 'How many people in Asia depend partly on glacier-fed rivers?', ['Around ten million', 'More than a billion', 'Around a third of the world', 'Several hundred thousand'], 'B', '“More than a billion people in Asia depend partly on rivers fed by glaciers”.'],
    ['mc', 'What do scientists say is the only long-term solution?', ['Covering glaciers with sheets', 'Building more dams', 'Reducing greenhouse gas emissions', 'Building ice stupas'], 'C', '“only reducing greenhouse gas emissions can protect glaciers in the long term”.'],
    ['gap', 'Mountain glaciers have caused about a ______ of sea level rise since the 1960s.', 'third', '“roughly a third of the observed rise in sea level”.'],
    ['gap', 'Ice stupas store meltwater for the spring ______ season.', 'planting', '“for the spring planting season”.']
  ], { topic: 'İklim' }),

  passage('B2', 'r-b2-gig-economy', 'Working in the Gig Economy', `A. Food delivery riders, taxi drivers who use apps, freelance designers who find clients online — all are part of what has become known as the "gig economy". Instead of having a permanent job with one employer, gig workers are paid for individual tasks, or "gigs", usually arranged through a digital platform.

B. The gig economy has grown rapidly. In the United States, surveys suggest that more than a third of workers now do some form of freelance or gig work, either as their main job or alongside another one. The COVID-19 pandemic accelerated this trend, as demand for home delivery soared.

C. For many workers, the main attraction is flexibility. Gig workers can often choose when and how much they work, which suits students, parents with young children and people who want to earn extra money in their spare time. Some skilled freelancers also earn more than they would in traditional employment.

D. Critics, however, argue that this flexibility comes at a high price. Because gig workers are usually classified as self-employed, they are not entitled to benefits such as sick pay, holiday pay or a pension. Their income can vary greatly from week to week, and algorithms used by platforms may reduce their access to work if they decline too many jobs or receive poor customer ratings.

E. In several countries, courts and governments have begun to challenge the status of gig workers. In 2021, the UK Supreme Court ruled that drivers for a major ride-hailing company should be treated as "workers", entitling them to the minimum wage and paid holidays. The European Union has also introduced rules to improve conditions for people working through digital platforms.

F. Companies warn that stricter rules could increase prices for consumers and reduce the number of available gigs. The challenge for policymakers is to protect workers without destroying the flexibility that many of them value.`, [
    ['para', 'legal decisions about gig workers', 'E', 'Paragraf E: İngiltere Yüksek Mahkemesi kararı ve AB kuralları.'],
    ['para', 'the reasons why some people choose gig work', 'C', 'Paragraf C: esneklik.'],
    ['para', 'the effect of a global health crisis', 'B', 'Paragraf B: COVID-19 eve teslimat talebini artırdı.'],
    ['tf', 'More than a third of US workers do some gig work.', 'T', '“more than a third of workers now do some form of freelance or gig work”.'],
    ['tf', 'Gig workers usually receive sick pay.', 'F', '“they are not entitled to benefits such as sick pay”.'],
    ['tf', 'Most gig workers would prefer a permanent job.', 'NG', 'Tercihleri hakkında veri yok.'],
    ['mc', 'What can happen to gig workers who refuse many jobs?', ['They are paid more.', 'They may get less access to work.', 'They lose their licence.', 'They receive a warning letter.'], 'B', '“algorithms … may reduce their access to work if they decline too many jobs”.'],
    ['mc', 'What do companies say about stricter rules?', ['They will help workers.', 'They could raise prices for consumers.', 'They will create more jobs.', 'They are already in place.'], 'B', '“stricter rules could increase prices for consumers”.'],
    ['gap', 'Gig workers are usually classified as ______.', 'self-employed|self employed', '“classified as self-employed”.'],
    ['gap', 'The UK ruling entitled drivers to the minimum wage and paid ______.', 'holidays', '“entitling them to the minimum wage and paid holidays”.']
  ], { topic: 'Ekonomi' }),

  passage('B2', 'r-b2-microplastics', 'The Invisible Pollution', `A. Plastic pollution is usually associated with images of bottles floating in the ocean or turtles trapped in fishing nets. However, scientists are increasingly concerned about a less visible form of the problem: microplastics, tiny fragments of plastic less than five millimetres long.

B. Some microplastics are manufactured deliberately at a small size, such as the beads once commonly used in face scrubs and toothpaste. Most, however, are produced when larger items break down through exposure to sunlight, waves and wind. Synthetic clothing is another major source: a single wash of polyester garments can release hundreds of thousands of fibres into wastewater.

C. Microplastics have now been found almost everywhere scientists have looked — from the deepest ocean trenches to the snow on Mount Everest. They have also been detected in tap water, bottled water, salt, honey and seafood. A widely reported estimate suggests that the average person may consume tens of thousands of microplastic particles each year.

D. What this means for human health is still unclear. Laboratory studies have shown that microplastics can cause inflammation and damage to cells in animals, and some plastics contain chemicals that may interfere with hormones. Recently, microplastics have been found in human blood, lungs and even placentas. Nevertheless, researchers stress that there is not yet enough evidence to say what level of exposure, if any, is harmful.

E. Several governments have taken action. Microbeads in cosmetics have been banned in countries including the United States, the United Kingdom and Canada. France has introduced a law requiring all new washing machines to be fitted with microfibre filters from 2025.

F. Experts agree, however, that the most effective solution is to reduce the amount of plastic produced in the first place. Negotiations for a global treaty to limit plastic pollution began in 2022, but countries have disagreed about whether production itself should be limited.`, [
    ['para', 'places where microplastics have been discovered', 'C', 'Paragraf C: okyanus çukurları, Everest, musluk suyu.'],
    ['para', 'a requirement for new household appliances', 'E', 'Paragraf E: Fransa\'da çamaşır makinelerine filtre.'],
    ['para', 'uncertainty about health risks', 'D', 'Paragraf D: zararlı seviye henüz bilinmiyor.'],
    ['tf', 'Most microplastics come from products made at a small size.', 'F', '“Most, however, are produced when larger items break down”.'],
    ['tf', 'Microplastics have been found in human blood.', 'T', '“found in human blood, lungs and even placentas”.'],
    ['tf', 'Cotton clothing releases more fibres than polyester.', 'NG', 'Pamukla karşılaştırma yapılmıyor.'],
    ['mc', 'How do larger plastic items become microplastics?', ['They are crushed in factories.', 'They break down through sun, waves and wind.', 'They dissolve in water.', 'They are eaten by fish.'], 'B', '“exposure to sunlight, waves and wind”.'],
    ['mc', 'What have countries disagreed about in treaty negotiations?', ['Banning microbeads', 'Whether to limit plastic production', 'Fitting washing machine filters', 'Testing tap water'], 'B', '“whether production itself should be limited”.'],
    ['gap', 'Microplastics are less than five ______ long.', 'millimetres|millimeters|mm', '“less than five millimetres long”.'],
    ['gap', 'Some plastics contain chemicals that may interfere with ______.', 'hormones', '“may interfere with hormones”.']
  ], { topic: 'Çevre' }),

  passage('B2', 'r-b2-urban-trees', 'Why Cities Need Trees', `A. For most of the twentieth century, trees in cities were seen mainly as decoration. Today, urban planners increasingly regard them as essential infrastructure, as important as roads or drains. Research has revealed a wide range of benefits that trees provide to people living in cities.

B. One of the most significant is cooling. Through shade and the evaporation of water from their leaves, trees can reduce the temperature of the surrounding air by several degrees. During heatwaves, streets lined with mature trees can be up to ten degrees cooler at ground level than streets without them. As climate change brings more frequent extreme heat, this effect could save lives.

C. Trees also help manage water. Their leaves catch rain, and their roots allow water to soak into the ground rather than running off hard surfaces into overloaded drains. This reduces the risk of flooding during heavy storms.

D. There is growing evidence that trees benefit mental and physical health. Studies in several countries have found that people living in greener neighbourhoods report lower stress levels and are less likely to suffer from depression. One study in Toronto found that having ten more trees on a city block improved residents' sense of their own health as much as being seven years younger.

E. However, urban trees face many threats. Roots are often restricted by pipes and pavements, and young trees frequently die within a few years of planting because they are not watered enough. In addition, trees are not distributed equally: in many cities, wealthier neighbourhoods have far more tree cover than poorer ones.

F. Many cities have now set targets to increase their tree canopy. Melbourne, for example, aims to cover forty per cent of the city with tree canopy by 2040. Planners stress that planting is only the first step; long-term care is just as important.`, [
    ['para', 'a link between trees and personal well-being', 'D', 'Paragraf D: daha az stres ve depresyon.'],
    ['para', 'the unequal distribution of trees', 'E', 'Paragraf E: zengin mahallelerde daha fazla ağaç.'],
    ['para', 'a target set by one city', 'F', 'Paragraf F: Melbourne %40 hedefi.'],
    ['tf', 'Planners now treat trees as an essential part of city infrastructure.', 'T', '“regard them as essential infrastructure”.'],
    ['tf', 'Young city trees usually survive without much care.', 'F', '“young trees frequently die … because they are not watered enough”.'],
    ['tf', 'Toronto has more trees than Melbourne.', 'NG', 'İki şehir karşılaştırılmıyor.'],
    ['mc', 'How do trees reduce flooding?', ['By blocking rivers', 'By letting water soak into the ground', 'By absorbing all rainwater', 'By protecting drains'], 'B', '“their roots allow water to soak into the ground”.'],
    ['mc', 'What did the Toronto study find about ten more trees on a block?', ['Residents lived seven years longer.', 'Residents felt as healthy as people seven years younger.', 'Temperatures fell by seven degrees.', 'House prices rose.'], 'B', '“improved residents\' sense of their own health as much as being seven years younger”.'],
    ['gap', 'Tree-lined streets can be up to ten degrees cooler during ______.', 'heatwaves', '“During heatwaves … up to ten degrees cooler”.'],
    ['gap', 'Planners say long-term ______ is as important as planting.', 'care', '“long-term care is just as important”.']
  ], { topic: 'Şehircilik' }),

  passage('B2', 'r-b2-multitasking', 'The Myth of Multitasking', `A. Many people believe they are good at multitasking — answering emails during meetings, texting while watching television or listening to podcasts while studying. Some job advertisements even list multitasking as a required skill. Yet decades of research suggest that, for most tasks, true multitasking is largely a myth.

B. When we think we are doing two things at once, our brains are usually switching rapidly between them. Each switch carries a small cost in time and attention, as the brain has to stop one set of rules and activate another. These costs add up: some studies suggest that frequent task-switching can reduce productivity by as much as forty per cent.

C. There are exceptions. We can combine an automatic activity, such as walking, with a task that requires thought, such as having a conversation. Problems arise when both activities require conscious attention, or when they use the same mental resources — for example, reading and listening to speech, which both involve language.

D. Interestingly, people who multitask most often appear to be worse at it. In a well-known study at Stanford University in 2009, heavy media multitaskers performed worse than light multitaskers on tests of attention and memory. They were more easily distracted by irrelevant information and slower to switch between tasks.

E. The consequences can be serious. Using a mobile phone while driving, even with a hands-free device, significantly increases the risk of an accident, because the driver's attention is divided. Many countries have therefore made it illegal to hold a phone while driving.

F. Experts recommend "single-tasking": focusing on one task for a set period, turning off notifications and grouping similar small tasks, such as answering emails, together. While this may feel slower, it usually leads to faster and better results.`, [
    ['para', 'a study comparing people with different habits', 'D', 'Paragraf D: Stanford çalışması.'],
    ['para', 'activities that can be successfully combined', 'C', 'Paragraf C: yürürken konuşmak.'],
    ['para', 'practical advice for working more effectively', 'F', 'Paragraf F: tek göreve odaklanma.'],
    ['yn', 'The writer believes most people are good at multitasking.', 'N', '“true multitasking is largely a myth”.'],
    ['yn', 'Reading while listening to speech is difficult because both involve language.', 'Y', '“reading and listening to speech, which both involve language”.'],
    ['yn', 'Hands-free phones are completely safe while driving.', 'N', '“even with a hands-free device, significantly increases the risk”.'],
    ['mc', 'According to the text, what happens when we "multitask"?', ['Both tasks are done equally well.', 'The brain switches quickly between tasks.', 'The brain stops working for a moment.', 'We become more creative.'], 'B', '“our brains are usually switching rapidly between them”.'],
    ['mc', 'Heavy media multitaskers in the Stanford study', ['had better memory.', 'were more easily distracted.', 'switched tasks faster.', 'worked longer hours.'], 'B', '“more easily distracted by irrelevant information”.'],
    ['gap', 'Frequent task-switching may reduce productivity by up to ______.', '40%|40 per cent|forty percent', '“by as much as forty per cent”.'],
    ['gap', 'Experts suggest turning off ______ when working.', 'notifications', '“turning off notifications”.']
  ], { topic: 'Psikoloji' }),

  passage('B2', 'r-b2-sharks', 'Rethinking Sharks', `A. Few animals inspire as much fear as sharks. Films and news reports have created an image of sharks as dangerous predators that hunt humans. The reality is very different. Of the more than 500 known species of shark, only a handful have been involved in unprovoked attacks on people, and such attacks are extremely rare — on average, fewer than ten people a year die from shark attacks worldwide.

B. Humans pose a far greater threat to sharks than sharks do to humans. Scientists estimate that around 100 million sharks are killed each year, many of them for their fins, which are used to make soup considered a luxury in parts of Asia. Others are caught accidentally in nets intended for other fish, a problem known as "bycatch".

C. Sharks are particularly vulnerable to overfishing because they grow slowly, reach maturity late and produce few young. Some species do not reproduce until they are over twenty years old. As a result, populations take a long time to recover once they have declined. Since 1970, the global abundance of oceanic sharks and rays has fallen by more than seventy per cent.

D. The loss of sharks has consequences for entire ocean ecosystems. As top predators, sharks help to keep populations of other species in balance. In some areas where sharks have disappeared, populations of the animals they eat have increased dramatically, which in turn has damaged seagrass beds and coral reefs.

E. Conservation efforts have increased in recent years. Several countries have banned shark finning, and in 2022 international trade restrictions were extended to cover dozens of additional shark species. Some countries, such as Palau and the Bahamas, have created shark sanctuaries in which all commercial shark fishing is prohibited.

F. Shark tourism has also shown that live sharks can be worth more than dead ones. In the Bahamas, diving with sharks is estimated to bring over 100 million dollars a year into the economy.`, [
    ['para', 'the economic value of living sharks', 'F', 'Paragraf F: Bahamalar\'da köpekbalığı turizmi.'],
    ['para', 'reasons why shark populations recover slowly', 'C', 'Paragraf C: yavaş büyüme, geç olgunlaşma.'],
    ['para', 'effects on other parts of the ocean environment', 'D', 'Paragraf D: deniz çayırları ve mercanlar zarar görüyor.'],
    ['tf', 'Most shark species have attacked humans.', 'F', '“only a handful have been involved in unprovoked attacks”.'],
    ['tf', 'Some sharks are killed accidentally in fishing nets.', 'T', '“caught accidentally in nets intended for other fish”.'],
    ['tf', 'Shark fin soup is now banned in all Asian countries.', 'NG', 'Asya\'daki yasaklardan söz edilmiyor.'],
    ['mc', 'Approximately how many sharks are killed every year?', ['Fewer than ten', 'Around 500', 'Around 100 million', 'Over 100 billion'], 'C', '“around 100 million sharks are killed each year”.'],
    ['mc', 'What is special about shark sanctuaries in Palau and the Bahamas?', ['Tourists cannot visit them.', 'All commercial shark fishing is banned.', 'Sharks are fed by humans.', 'Only scientists can dive there.'], 'B', '“all commercial shark fishing is prohibited”.'],
    ['gap', 'Some shark species do not reproduce until they are over ______ years old.', 'twenty|20', '“until they are over twenty years old”.'],
    ['gap', 'Sharks caught accidentally in nets are known as ______.', 'bycatch', '“a problem known as \'bycatch\'”.']
  ], { topic: 'Deniz yaşamı' }),

  passage('B2', 'r-b2-ancient-roads', 'The Roads of Rome', `A. At its height, the Roman Empire was connected by more than 80,000 kilometres of paved roads, stretching from Scotland to Syria. Many of these routes are still in use today, and the modern road networks of countries such as Italy, France and Spain often follow their original paths.

B. The Romans did not invent road building, but they turned it into a highly organised system. Roads were built mainly for military purposes: they allowed soldiers to march quickly to any part of the empire and supplies to follow them. A Roman legion could cover around thirty kilometres a day on a good road.

C. Roman engineers were famous for building roads that ran in straight lines wherever possible, cutting through hills and crossing valleys on bridges rather than following the natural shape of the land. A typical major road consisted of several layers: large stones at the bottom, then smaller stones and gravel mixed with lime, and finally a surface of tightly fitted paving stones. The surface was slightly curved so that rainwater ran off into ditches at the side.

D. Although built for the army, the roads had enormous economic and cultural effects. Merchants used them to transport goods, and ideas, languages and religions spread along them. A state postal system used relay stations placed at regular intervals, where messengers could change horses, allowing news to travel up to eighty kilometres in a day.

E. Distances were marked by milestones — tall stone columns placed every Roman mile, or about 1.48 kilometres. They often recorded the name of the emperor responsible for the road as well as the distance to the nearest town.

F. After the fall of the Western Roman Empire in the fifth century, many roads were poorly maintained, and stones were often taken to be used in other buildings. Nevertheless, their durability is remarkable: some sections remain walkable nearly two thousand years after they were built.`, [
    ['para', 'how information was carried across the empire', 'D', 'Paragraf D: posta sistemi ve aktarma istasyonları.'],
    ['para', 'what happened to the roads after the empire ended', 'F', 'Paragraf F: bakımsızlık, taşların söküldüğü.'],
    ['para', 'the construction methods used for roads', 'C', 'Paragraf C: katmanlar ve kavisli yüzey.'],
    ['tf', 'The Romans were the first people to build roads.', 'F', '“The Romans did not invent road building”.'],
    ['tf', 'Roman roads were designed so that water ran off them.', 'T', '“The surface was slightly curved so that rainwater ran off”.'],
    ['tf', 'Most Roman roads were built by slaves.', 'NG', 'Yolları kimin inşa ettiği belirtilmiyor.'],
    ['mc', 'What was the main original purpose of Roman roads?', ['Trade', 'Religion', 'The army', 'Tourism'], 'C', '“Roads were built mainly for military purposes”.'],
    ['mc', 'What did milestones often show?', ['The date the road was built', 'The emperor\'s name and the distance to a town', 'The name of the engineer', 'The number of soldiers who used the road'], 'B', '“the name of the emperor … as well as the distance to the nearest town”.'],
    ['gap', 'A Roman legion could march around ______ kilometres a day.', 'thirty|30', '“around thirty kilometres a day”.'],
    ['gap', 'At relay stations, messengers could change ______.', 'horses', '“where messengers could change horses”.']
  ], { topic: 'Tarih' })
];
