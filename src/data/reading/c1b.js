/* C1 · Akademik pasaj — 2. bölüm (9 metin) */
import { passage } from './build.js';

export const READ_C1B = [
  passage('C1', 'r-c1-rewilding', 'Letting Nature Take Over', `A. Conservation has traditionally focused on protecting particular species or preserving landscapes in a fixed state. Rewilding takes a different approach. Rather than managing nature closely, it aims to restore natural processes — such as grazing, flooding and predation — and then allow ecosystems to develop with minimal human intervention.

B. One of the best-known examples is the reintroduction of grey wolves to Yellowstone National Park in the United States in 1995, seventy years after they had been eliminated. Researchers reported that the wolves reduced the number of elk and changed their behaviour, as elk began to avoid open valleys where they were vulnerable to attack. This allowed willow and aspen trees to recover along riverbanks, which in turn benefited beavers and songbirds. Such chains of effects, triggered by a top predator, are known as trophic cascades.

C. More recent studies have suggested that the Yellowstone story is more complicated than early accounts suggested. Other factors, including hunting by humans, the recovery of bear populations and a period of drought, also influenced elk numbers, and the recovery of trees has been uneven. Nevertheless, the project remains an influential symbol of what rewilding might achieve.

D. In densely populated Europe, rewilding often takes a different form. At the Knepp estate in southern England, the owners abandoned intensive farming in 2001 and allowed old English longhorn cattle, ponies, pigs and deer to roam freely over 1,400 hectares. Within two decades, the estate had become home to rare species such as turtle doves and nightingales, and in 2020 white storks bred in Britain for the first time in centuries. Because large predators are absent, populations of grazing animals are controlled by culling, and the meat is sold.

E. Rewilding is not without controversy. Farmers in several countries have opposed the reintroduction of wolves and lynx, fearing attacks on livestock. Others argue that turning farmland over to nature could reduce food production. Some critics also point out that "wild" landscapes are in fact shaped by human decisions about which species to introduce and where.

F. Supporters argue that rewilding can bring economic as well as ecological benefits, including income from nature tourism. They also stress its potential role in tackling climate change: restored wetlands, peatlands and forests can store large amounts of carbon, while reconnected rivers and floodplains can reduce the risk of downstream flooding.`, [
    ['para', 'a reassessment of an earlier success story', 'C', 'Paragraf C: Yellowstone hikâyesi daha karmaşık.'],
    ['para', 'opposition from people who work with animals', 'E', 'Paragraf E: çiftçilerin kurt ve vaşak itirazı.'],
    ['para', 'the definition of a chain of effects in an ecosystem', 'B', 'Paragraf B: trofik kaskad.'],
    ['tf', 'Wolves had been absent from Yellowstone for seventy years before 1995.', 'T', '“seventy years after they had been eliminated”.'],
    ['tf', 'The recovery of trees in Yellowstone has been the same everywhere.', 'F', '“the recovery of trees has been uneven”.'],
    ['tf', 'The Knepp estate contains large predators.', 'F', '“Because large predators are absent”.'],
    ['tf', 'Knepp attracts more tourists than Yellowstone.', 'NG', 'Turist sayıları karşılaştırılmıyor.'],
    ['mc', 'How are grazing animals controlled at Knepp?', ['By wolves', 'By culling', 'By fences', 'By disease'], 'B', '“controlled by culling, and the meat is sold”.'],
    ['mc', 'Which climate benefit of rewilding is mentioned?', ['Lower temperatures in cities', 'Carbon storage in wetlands and forests', 'Fewer storms', 'Less use of fossil fuels'], 'B', '“can store large amounts of carbon”.'],
    ['gap', 'Wolves caused elk to avoid open ______.', 'valleys', '“elk began to avoid open valleys”.'],
    ['gap', 'In 2020, white ______ bred in Britain for the first time in centuries.', 'storks', '“white storks bred in Britain”.'],
    ['gap', 'Rewilding aims to restore natural processes such as grazing, flooding and ______.', 'predation', '“such as grazing, flooding and predation”.']
  ], { topic: 'Doğa koruma' }),

  passage('C1', 'r-c1-wisdom-crowds', 'The Wisdom — and Folly — of Crowds', `A. In 1906, the British scientist Francis Galton visited a country fair where around 800 people paid to guess the weight of an ox after it had been slaughtered and prepared. Galton, who had little faith in the judgement of ordinary people, expected the guesses to be wildly inaccurate. To his surprise, the median of all the guesses was within one per cent of the true weight — closer than most individual experts.

B. This phenomenon, later popularised by the journalist James Surowiecki in his 2004 book The Wisdom of Crowds, rests on a simple statistical principle. Each individual estimate contains some information and some error. If the errors are random and independent, they tend to cancel each other out when many estimates are combined, leaving the information.

C. Crowds, however, are only wise under certain conditions. Surowiecki identified several, of which diversity and independence are the most important. If members of a group share the same biases, their errors will not cancel out. And if individuals are influenced by one another's opinions, the crowd can become dramatically less accurate. In a 2011 experiment in Switzerland, participants answering factual questions became less accurate when they were shown other people's estimates, even though they became more confident.

D. This helps to explain the opposite phenomenon: the folly of crowds. Financial bubbles, in which asset prices rise far above any reasonable value, often occur when investors follow each other rather than making independent judgements. Social media can create similar effects, as users are exposed to the opinions of others before forming their own.

E. Organisations have tried to harness collective intelligence in various ways. Prediction markets allow participants to buy and sell contracts based on the outcome of future events, such as elections; the market price can be interpreted as a collective probability estimate. Some companies use internal prediction markets to forecast product launch dates or sales figures.

F. Research on group decision-making suggests practical lessons. Meetings in which people discuss a problem before stating their views may produce worse decisions than processes in which individuals first record their opinions independently. Similarly, leaders who express their own views early risk discouraging others from revealing information that contradicts them.`, [
    ['para', 'a method in which people trade on future outcomes', 'E', 'Paragraf E: tahmin piyasaları.'],
    ['para', 'advice about how meetings should be organised', 'F', 'Paragraf F: önce bağımsız görüş kaydı.'],
    ['para', 'the mathematical reason why combined estimates are accurate', 'B', 'Paragraf B: rastgele hatalar birbirini götürür.'],
    ['tf', 'Galton expected the crowd\'s guesses to be accurate.', 'F', '“expected the guesses to be wildly inaccurate”.'],
    ['tf', 'The median guess at the fair was within 1% of the true weight.', 'T', '“within one per cent of the true weight”.'],
    ['tf', 'In the Swiss experiment, seeing others\' estimates made participants more confident.', 'T', '“even though they became more confident”.'],
    ['tf', 'Prediction markets are more accurate than opinion polls.', 'NG', 'Kamuoyu yoklamalarıyla karşılaştırma yok.'],
    ['mc', 'According to Surowiecki, which conditions are most important for a wise crowd?', ['Size and speed', 'Diversity and independence', 'Expertise and confidence', 'Discussion and leadership'], 'B', '“of which diversity and independence are the most important”.'],
    ['mc', 'Why might leaders who speak first harm group decisions?', ['They take too long.', 'Others may hide contradicting information.', 'They are usually wrong.', 'They create financial bubbles.'], 'B', '“discouraging others from revealing information that contradicts them”.'],
    ['gap', 'Around ______ people guessed the weight of the ox.', '800', '“around 800 people paid to guess”.'],
    ['gap', 'Financial ______ occur when investors follow each other.', 'bubbles', '“Financial bubbles … often occur when investors follow each other”.'],
    ['gap', 'A prediction market price can be seen as a collective ______ estimate.', 'probability', '“a collective probability estimate”.']
  ], { topic: 'Toplumsal psikoloji' }),

  passage('C1', 'r-c1-smallpox', 'The End of Smallpox', `A. Smallpox was one of the most devastating diseases in human history. Caused by the variola virus, it killed roughly thirty per cent of those infected and left many survivors with deep scars or blindness. In the twentieth century alone, it is estimated to have killed around 300 million people. Today, it exists only in two high-security laboratories, in the United States and Russia.

B. Attempts to prevent smallpox long predate modern medicine. In China, India and the Ottoman Empire, a practice known as variolation involved deliberately exposing healthy people to material from smallpox sores, usually producing a milder infection that gave lifelong immunity. The practice was introduced to Britain in the 1720s by Lady Mary Wortley Montagu, who had observed it in Constantinople. Variolation was risky, however: around two per cent of those treated died, and they could infect others.

C. In 1796, the English doctor Edward Jenner tested a popular belief that milkmaids who had caught cowpox, a mild disease of cattle, were protected against smallpox. He took material from a cowpox sore on the hand of a milkmaid and inserted it into a cut on the arm of an eight-year-old boy, James Phipps. Weeks later, Jenner exposed the boy to smallpox; he did not become ill. The word "vaccine" derives from the Latin vacca, meaning "cow".

D. Vaccination spread rapidly, but eliminating the disease worldwide required a coordinated international effort. In 1967, the World Health Organization launched an intensified eradication programme. At that time, smallpox was still present in more than thirty countries, causing an estimated ten to fifteen million cases a year.

E. The programme's success depended on a change of strategy. Vaccinating entire populations proved impractical in many regions, so health workers adopted "surveillance and containment": they searched intensively for cases, isolated patients and vaccinated everyone who might have been in contact with them, creating a ring of immunity around each outbreak. Smallpox was well suited to this approach, because infected people showed clear symptoms and the virus had no animal host in which it could hide.

F. The last natural case occurred in Somalia in 1977, and in 1980 the World Health Assembly declared smallpox eradicated — the first human disease to be eliminated. Debate continues over whether the remaining laboratory samples should be destroyed. Some argue that they pose an unacceptable risk; others maintain that they are needed for research in case the virus re-emerges.`, [
    ['para', 'a strategy based on isolating cases', 'E', 'Paragraf E: gözetim ve sınırlama.'],
    ['para', 'the origin of a medical term', 'C', 'Paragraf C: “vaccine” → Latince vacca.'],
    ['para', 'a disagreement about what to do with stored virus', 'F', 'Paragraf F: laboratuvar örnekleri yok edilmeli mi?'],
    ['tf', 'Variolation was introduced to Britain from Constantinople.', 'T', '“who had observed it in Constantinople”.'],
    ['tf', 'Variolation carried no risk of death.', 'F', '“around two per cent of those treated died”.'],
    ['tf', 'James Phipps later became a doctor.', 'NG', 'Phipps\'in sonraki hayatından söz edilmiyor.'],
    ['tf', 'In 1967, smallpox was found in more than thirty countries.', 'T', '“still present in more than thirty countries”.'],
    ['mc', 'Why was smallpox suitable for the containment strategy?', ['It spread slowly.', 'Symptoms were clear and it had no animal host.', 'It only affected children.', 'Vaccines were cheap.'], 'B', '“infected people showed clear symptoms and the virus had no animal host”.'],
    ['mc', 'Where did the last natural case occur?', ['India', 'England', 'Somalia', 'Russia'], 'C', '“The last natural case occurred in Somalia in 1977”.'],
    ['gap', 'Smallpox killed about ______ of those infected.', '30%|30 per cent|thirty percent', '“killed roughly thirty per cent of those infected”.'],
    ['gap', 'Jenner used material from a ______ sore.', 'cowpox', '“took material from a cowpox sore”.'],
    ['gap', 'Smallpox was declared eradicated in ______.', '1980', '“in 1980 the World Health Assembly declared smallpox eradicated”.']
  ], { topic: 'Tıp tarihi' }),

  passage('C1', 'r-c1-light-pollution', 'The Disappearing Night', `A. For almost all of human history, the night sky has been dominated by stars. Today, however, around eighty per cent of the world's population, and more than ninety-nine per cent of people in Europe and the United States, live under skies polluted by artificial light. One third of humanity, including most Europeans, can no longer see the Milky Way from where they live.

B. Light pollution takes several forms. Skyglow is the brightening of the night sky over populated areas, caused by artificial light scattering in the atmosphere. Glare is excessive brightness that causes visual discomfort, while light trespass occurs when light falls where it is not needed, such as through a bedroom window. A study using citizen observations found that the brightness of the night sky increased by around ten per cent per year between 2011 and 2022 — far faster than satellite measurements had suggested.

C. The effects on wildlife can be severe. Many species rely on natural patterns of light and darkness to regulate their behaviour. Newly hatched sea turtles, which instinctively head towards the brighter horizon over the sea, can be drawn inland by coastal lights and die. Migrating birds, many of which travel at night, become disoriented by brightly lit buildings, and hundreds of millions are estimated to die in collisions each year in the United States alone. Artificial light also attracts and kills large numbers of insects, contributing to their decline.

D. There is growing evidence that light at night affects human health as well. Exposure to light, especially blue-rich light from LEDs and screens, suppresses the production of melatonin, a hormone that regulates sleep. Disruption of the body's internal clock has been linked to sleep disorders, obesity and some forms of cancer, although the evidence for many of these links remains inconclusive.

E. Ironically, the widespread switch to energy-efficient LED street lighting has in some cases worsened the problem. Because LEDs are cheap to run, many authorities have installed brighter lights or more of them. In addition, early LED lights emitted a high proportion of blue light, which scatters more in the atmosphere than warmer colours.

F. Unlike many forms of pollution, light pollution can be reduced quickly. Effective measures include shielding lights so that they point downwards, using warmer-coloured bulbs, dimming lights late at night and switching off unnecessary lighting. Some communities have been certified as "dark sky places", committing to strict lighting standards that also attract astronomy tourism.`, [
    ['para', 'an unintended consequence of a technology designed to save energy', 'E', 'Paragraf E: LED\'lerin daha parlak kullanımı.'],
    ['para', 'examples of animals harmed by artificial light', 'C', 'Paragraf C: kaplumbağalar, göçmen kuşlar, böcekler.'],
    ['para', 'definitions of different types of light pollution', 'B', 'Paragraf B: skyglow, glare, light trespass.'],
    ['tf', 'Most Europeans cannot see the Milky Way from their homes.', 'T', '“One third of humanity, including most Europeans, can no longer see the Milky Way”.'],
    ['tf', 'Satellite measurements showed faster increases in sky brightness than citizen observations.', 'F', 'Vatandaş gözlemleri uydu ölçümlerinden “far faster” artış gösterdi.'],
    ['tf', 'Light at night has been definitely proven to cause cancer.', 'F', '“the evidence for many of these links remains inconclusive”.'],
    ['tf', 'Dark sky places receive government funding.', 'NG', 'Finansmandan söz edilmiyor.'],
    ['mc', 'Why do sea turtle hatchlings sometimes move inland?', ['They follow their mothers.', 'Coastal lights are brighter than the sea horizon.', 'They are looking for food.', 'The sea is too cold.'], 'B', '“instinctively head towards the brighter horizon … can be drawn inland by coastal lights”.'],
    ['mc', 'Why does blue light contribute more to skyglow?', ['It is brighter.', 'It scatters more in the atmosphere.', 'It lasts longer.', 'It is used in more countries.'], 'B', '“blue light, which scatters more in the atmosphere”.'],
    ['gap', 'Light suppresses the production of the hormone ______.', 'melatonin', '“suppresses the production of melatonin”.'],
    ['gap', 'Shielding lights so they point ______ reduces light pollution.', 'downwards|downward', '“shielding lights so that they point downwards”.'],
    ['gap', 'Dark sky places can attract ______ tourism.', 'astronomy', '“attract astronomy tourism”.']
  ], { topic: 'Çevre' }),

  passage('C1', 'r-c1-3d-printing-houses', 'Printing a House', `A. In 2021, a family in the Netherlands moved into what was described as Europe's first fully habitable 3D-printed concrete home. The walls of the two-bedroom house, shaped like a large boulder, had been printed layer by layer in a factory and assembled on site. Since then, 3D-printed houses have been built in countries ranging from Mexico and Kenya to the United States and Japan.

B. The process resembles a much larger version of a desktop 3D printer. A robotic arm or gantry moves along a programmed path, extruding a special fast-setting concrete mixture in thin layers. Because the machine follows a digital design, curved and irregular shapes that would be expensive to build by conventional methods can be produced without additional cost. Doors, windows, roofs, plumbing and electrical systems, however, are usually still installed by human workers.

C. Supporters highlight several potential advantages. The walls of a small house can be printed in a matter of days, sometimes in less than twenty-four hours of actual printing time. Fewer workers are needed, and printing uses only the material required, reducing waste. Some projects have been designed specifically to provide low-cost housing: in Mexico, a non-profit organisation has printed homes for families who previously lived in makeshift shelters.

D. However, the technology faces significant obstacles. Building regulations in many countries were not written with 3D printing in mind, and obtaining approval can be slow. The total cost savings are often smaller than claimed, since the printed walls typically account for only a modest share of a building's overall cost. Concrete itself is also problematic: cement production is responsible for around eight per cent of global carbon dioxide emissions.

E. Researchers are therefore experimenting with alternative materials. An Italian project has printed dome-shaped houses from local clay mixed with rice husks, while others are testing mixtures that include recycled materials or reduce the proportion of cement.

F. Many experts believe 3D printing will not replace conventional construction but will find particular niches: rapid construction after natural disasters, buildings with complex shapes, and possibly structures in extreme environments. NASA has funded research into printing habitats on the Moon and Mars using materials found there, since transporting building materials from Earth would be prohibitively expensive.`, [
    ['para', 'the use of natural local materials', 'E', 'Paragraf E: kil ve pirinç kabuğu.'],
    ['para', 'possible future uses beyond Earth', 'F', 'Paragraf F: Ay ve Mars habitatları.'],
    ['para', 'parts of the house that are still built by people', 'B', 'Paragraf B: kapılar, pencereler, çatılar, tesisat.'],
    ['tf', 'The Dutch house was printed entirely on site.', 'F', '“printed … in a factory and assembled on site”.'],
    ['tf', 'Irregular shapes cost more to print than straight walls.', 'F', '“can be produced without additional cost”.'],
    ['tf', 'Printed walls usually represent most of a building\'s cost.', 'F', '“account for only a modest share”.'],
    ['tf', 'The Mexican homes were built for families who had lived in makeshift shelters.', 'T', '“for families who previously lived in makeshift shelters”.'],
    ['mc', 'Why can obtaining approval for printed houses be slow?', ['They are too expensive.', 'Regulations were not designed for this technology.', 'Neighbours object.', 'The concrete is untested.'], 'B', '“Building regulations … were not written with 3D printing in mind”.'],
    ['mc', 'Why is NASA interested in printing with local materials on the Moon?', ['They are stronger.', 'Transporting materials from Earth is too expensive.', 'Concrete does not work in space.', 'It is faster.'], 'B', '“transporting building materials from Earth would be prohibitively expensive”.'],
    ['gap', 'The machine extrudes a fast-setting ______ mixture.', 'concrete', '“extruding a special fast-setting concrete mixture”.'],
    ['gap', 'Cement production causes about ______ of global CO2 emissions.', '8%|8 per cent|eight percent', '“around eight per cent of global carbon dioxide emissions”.'],
    ['gap', 'Printing may be useful for rapid construction after natural ______.', 'disasters', '“rapid construction after natural disasters”.']
  ], { topic: 'Teknoloji' }),

  passage('C1', 'r-c1-eyewitness', 'The Fallibility of Memory', `A. In criminal trials, few forms of evidence are as persuasive to juries as the testimony of an eyewitness who confidently identifies the accused. Yet psychological research has repeatedly shown that eyewitness memory is far less reliable than most people assume. In the United States, mistaken eyewitness identification played a role in around seventy per cent of the more than 375 wrongful convictions later overturned by DNA evidence.

B. A central finding is that memory is reconstructive rather than reproductive. We do not store experiences like video recordings that can be replayed accurately; instead, each time we recall an event, we rebuild it from fragments, filling gaps with expectations, general knowledge and information acquired later. This process makes memories vulnerable to distortion.

C. The psychologist Elizabeth Loftus demonstrated this vulnerability in a famous 1974 study. Participants watched a film of a car accident and were then asked how fast the cars were going when they "hit" each other. For some participants, the word "hit" was replaced by "smashed". Those who heard "smashed" estimated higher speeds, and a week later they were more than twice as likely to report having seen broken glass, although there had been none in the film.

D. Later research showed that it is possible to implant entirely false memories. In the "lost in the mall" study, participants were given descriptions of childhood events, supposedly provided by family members, including one invented story about being lost in a shopping centre. Around a quarter of participants came to remember the false event, sometimes in vivid detail.

E. Several factors further reduce the accuracy of eyewitnesses. Stress can impair memory, and the presence of a weapon tends to draw attention away from the perpetrator's face — an effect known as "weapon focus". People are also generally less accurate at identifying individuals from ethnic groups other than their own. Importantly, the confidence of a witness at trial is a poor indicator of accuracy, as confidence often grows over time through repeated questioning and feedback.

F. These findings have prompted reforms in many jurisdictions. Recommended procedures include conducting identification line-ups in which the officer in charge does not know which person is the suspect, recording the witness's level of confidence immediately after the first identification, and warning witnesses that the culprit may not be present.`, [
    ['para', 'an experiment showing how word choice affects memory', 'C', 'Paragraf C: “hit” ve “smashed”.'],
    ['para', 'changes to police procedures', 'F', 'Paragraf F: önerilen yöntemler.'],
    ['para', 'a comparison between memory and a recording', 'B', 'Paragraf B: hafıza bir video kaydı gibi değil.'],
    ['yn', 'Juries often find confident eyewitnesses very convincing.', 'Y', '“few forms of evidence are as persuasive to juries”.'],
    ['yn', 'Memories are stored like video recordings.', 'N', '“We do not store experiences like video recordings”.'],
    ['yn', 'Most participants in the "lost in the mall" study remembered the false event.', 'N', '“Around a quarter” → çoğunluk değil.'],
    ['yn', 'A witness\'s confidence at trial reliably shows accuracy.', 'N', '“a poor indicator of accuracy”.'],
    ['mc', 'In Loftus\'s study, participants who heard "smashed"', ['estimated lower speeds.', 'were more likely to report broken glass.', 'remembered the film more accurately.', 'refused to answer.'], 'B', '“more than twice as likely to report having seen broken glass”.'],
    ['mc', 'What is "weapon focus"?', ['Witnesses remember weapons poorly.', 'A weapon draws attention away from the face.', 'Police focus on finding weapons.', 'Stress improves memory.'], 'B', '“the presence of a weapon tends to draw attention away from the perpetrator\'s face”.'],
    ['gap', 'Mistaken identification played a role in about ______ of overturned convictions.', '70%|70 per cent|seventy percent', '“around seventy per cent”.'],
    ['gap', 'Memory is described as ______ rather than reproductive.', 'reconstructive', '“memory is reconstructive rather than reproductive”.'],
    ['gap', 'Witnesses should be warned that the ______ may not be present in a line-up.', 'culprit', '“the culprit may not be present”.']
  ], { topic: 'Psikoloji ve hukuk' }),

  passage('C1', 'r-c1-soil', 'The Ground Beneath Our Feet', `A. Soil is easily overlooked, yet it is one of the most important resources on Earth. Around ninety-five per cent of the food we eat is grown, directly or indirectly, in soil. A single handful of healthy soil can contain more living organisms than there are people on the planet, including bacteria, fungi, insects and worms, which together break down organic matter and recycle nutrients.

B. Soil forms extremely slowly. Depending on climate and the underlying rock, it can take several hundred years or more for a single centimetre of topsoil to develop. In contrast, it can be lost in a matter of years. The United Nations Food and Agriculture Organization has estimated that around a third of the world's soils are moderately or highly degraded.

C. The main threat is erosion, the removal of topsoil by wind and water. Erosion occurs naturally, but human activities have accelerated it dramatically. Ploughing leaves soil exposed, deforestation removes the roots that hold soil in place, and overgrazing strips away protective vegetation. The most famous example is the Dust Bowl of the 1930s, when drought combined with intensive ploughing turned large areas of the American Great Plains into barren land, and enormous dust storms forced hundreds of thousands of people to leave their farms.

D. Soil is also degraded by compaction from heavy machinery, which reduces its ability to absorb water, and by the loss of organic matter. Intensive farming that relies heavily on synthetic fertilisers can maintain yields in the short term while gradually depleting the soil's natural fertility. In some regions, poor irrigation practices have caused salts to accumulate in the soil, making it unsuitable for most crops.

E. Healthy soil also plays a crucial role in tackling climate change. Soils contain more carbon than the atmosphere and all plant life combined. When soil is degraded, much of this carbon is released as carbon dioxide; conversely, improving soil health can draw carbon out of the atmosphere.

F. A range of practices, often grouped under the label "regenerative agriculture", aim to protect and rebuild soil. These include minimising ploughing, keeping soil covered with plants throughout the year using so-called cover crops, rotating different crops and integrating livestock grazing. Although the term is sometimes used loosely in marketing, studies suggest that such practices can increase organic matter and improve the soil's capacity to retain water.`, [
    ['para', 'a historical disaster caused partly by farming', 'C', 'Paragraf C: 1930\'ların Dust Bowl felaketi.'],
    ['para', 'farming methods designed to restore soil', 'F', 'Paragraf F: rejeneratif tarım.'],
    ['para', 'the time needed for soil to form', 'B', 'Paragraf B: bir santimetre için yüzlerce yıl.'],
    ['tf', 'About 95% of our food depends on soil.', 'T', '“Around ninety-five per cent of the food we eat is grown … in soil”.'],
    ['tf', 'Around half of the world\'s soils are seriously degraded.', 'F', '“around a third”.'],
    ['tf', 'Synthetic fertilisers improve the natural fertility of soil in the long term.', 'F', '“gradually depleting the soil\'s natural fertility”.'],
    ['tf', 'Soil contains more carbon than the atmosphere.', 'T', '“Soils contain more carbon than the atmosphere and all plant life combined”.'],
    ['mc', 'What is the effect of compaction by heavy machinery?', ['It adds nutrients.', 'It reduces water absorption.', 'It increases organisms.', 'It prevents erosion.'], 'B', '“reduces its ability to absorb water”.'],
    ['mc', 'What does the writer say about the term "regenerative agriculture"?', ['It is clearly defined by law.', 'It is sometimes used loosely in marketing.', 'It has been proven ineffective.', 'It only refers to livestock.'], 'B', '“the term is sometimes used loosely in marketing”.'],
    ['gap', 'Deforestation removes the ______ that hold soil in place.', 'roots', '“removes the roots that hold soil in place”.'],
    ['gap', 'Poor irrigation can cause ______ to accumulate in soil.', 'salts|salt', '“caused salts to accumulate in the soil”.'],
    ['gap', 'Plants grown to keep soil covered are called ______.', 'cover crops', '“so-called cover crops”.']
  ], { topic: 'Tarım ve çevre' }),

  passage('C1', 'r-c1-writing-origins', 'The Invention of Writing', `A. Writing is often regarded as one of the defining achievements of civilisation, marking the boundary between prehistory and history. Remarkably, it appears to have been invented independently at least three, and possibly four, times: in Mesopotamia, in China, in Mesoamerica and perhaps in Egypt.

B. The earliest known writing system, cuneiform, emerged in the Sumerian cities of southern Mesopotamia, in what is now Iraq, around 3200 BCE. Its origins were not literary but administrative. For thousands of years before, people in the region had used small clay tokens of different shapes to represent quantities of goods such as grain or sheep. Over time, the tokens were replaced by marks pressed into clay tablets with a reed stylus, producing the wedge-shaped signs from which cuneiform takes its name.

C. The earliest tablets are essentially accounting records, listing goods, rations and labour. Only gradually did writing come to represent spoken language more fully. A crucial development was the "rebus principle", in which a sign representing one word was used for another word that sounded similar. This allowed scribes to write names, grammatical elements and abstract ideas that could not easily be drawn.

D. Learning cuneiform was demanding: the system used several hundred signs, and scribes trained for years in specialised schools. Literacy therefore remained limited to a small, educated elite. Nevertheless, cuneiform proved extraordinarily durable. It was used for over 3,000 years and adapted to write more than a dozen languages, including Akkadian, the international language of diplomacy across the ancient Near East.

E. Because clay tablets were fired accidentally when cities burned, hundreds of thousands have survived, ranging from contracts and letters to medical texts, mathematical problems and literature such as the Epic of Gilgamesh. Yet by the first century CE, cuneiform had fallen out of use, replaced by alphabetic scripts that required far fewer signs, and knowledge of how to read it was lost.

F. Cuneiform was finally deciphered in the nineteenth century, aided by a trilingual inscription carved into a cliff at Behistun in Iran, which recorded the same text in three languages. Today, scholars estimate that a large proportion of surviving tablets have still not been fully translated, and new texts continue to reshape our understanding of ancient societies.`, [
    ['para', 'the role of a monument in understanding the script', 'F', 'Paragraf F: Behistun yazıtı.'],
    ['para', 'a technique that allowed abstract ideas to be written', 'C', 'Paragraf C: rebus ilkesi.'],
    ['para', 'how the script came to be forgotten', 'E', 'Paragraf E: alfabeler yerini aldı, okuma bilgisi kayboldu.'],
    ['tf', 'Writing was invented only once and then spread around the world.', 'F', '“invented independently at least three, and possibly four, times”.'],
    ['tf', 'Cuneiform was first used for literature.', 'F', '“Its origins were not literary but administrative.”'],
    ['tf', 'Many ordinary Sumerians could read cuneiform.', 'F', '“Literacy therefore remained limited to a small, educated elite.”'],
    ['tf', 'Most surviving tablets are stored in Iraqi museums.', 'NG', 'Tabletlerin nerede saklandığı yazmıyor.'],
    ['mc', 'What did clay tokens represent before writing?', ['Names of kings', 'Quantities of goods', 'Religious symbols', 'Spoken words'], 'B', '“to represent quantities of goods such as grain or sheep”.'],
    ['mc', 'Why have so many tablets survived?', ['They were buried deliberately.', 'They were fired when cities burned.', 'They were made of stone.', 'They were copied many times.'], 'B', '“clay tablets were fired accidentally when cities burned”.'],
    ['gap', 'Cuneiform signs were pressed into clay with a reed ______.', 'stylus', '“with a reed stylus”.'],
    ['gap', 'Akkadian was the international language of ______.', 'diplomacy', '“the international language of diplomacy”.'],
    ['gap', 'Cuneiform was used for over ______ years.', '3,000|3000', '“used for over 3,000 years”.']
  ], { topic: 'Tarih' }),

  passage('C1', 'r-c1-deep-sea-mining', 'Treasure on the Seabed', `A. Scattered across vast areas of the deep ocean floor, at depths of four to six kilometres, lie billions of potato-sized lumps of rock known as polymetallic nodules. Formed over millions of years as metals slowly accumulate around a fragment of shell or rock, they are rich in manganese, nickel, cobalt and copper — metals essential for the batteries used in electric vehicles and for storing renewable energy.

B. The largest known concentration of nodules lies in the Clarion-Clipperton Zone, an area of the Pacific Ocean between Hawaii and Mexico covering around 4.5 million square kilometres. Some estimates suggest it contains more cobalt and nickel than all known reserves on land. Mining companies argue that collecting nodules from the seabed would cause less environmental and social harm than land-based mining, which often involves clearing forests and has been associated with human rights abuses.

C. Most of the deep seabed lies beyond national boundaries and is governed by the International Seabed Authority (ISA), established under the United Nations Convention on the Law of the Sea. The ISA has issued exploration contracts to companies and governments, but has not yet agreed rules allowing commercial mining to begin. In 2021, the Pacific island nation of Nauru, which sponsors a mining company, triggered a legal provision intended to force the ISA to finalise regulations within two years. The deadline passed without agreement.

D. Scientists have warned that the environmental consequences could be severe and long-lasting. The deep sea is among the least explored environments on Earth, and surveys of the Clarion-Clipperton Zone have found thousands of species new to science. Many organisms live attached to the nodules themselves and would be removed with them. Mining machines would also create plumes of sediment that could spread over large distances, smothering marine life. Because deep-sea ecosystems recover extremely slowly, the tracks left by an experimental mining test in 1989 were still clearly visible decades later.

E. In 2023, researchers reported that nodules may produce small amounts of oxygen at the seabed through a process involving electrical currents — a finding, still debated, that could have significant implications for understanding deep-sea ecosystems.

F. A growing number of countries, including France, Germany and several Pacific states, have called for a moratorium or pause on deep-sea mining until its impacts are better understood. Some major technology and car companies have also pledged not to use metals from the seabed. Meanwhile, advances in battery technology, including designs that use less cobalt, may reduce the demand that has driven interest in seabed resources.`, [
    ['para', 'an attempt to speed up the creation of mining rules', 'C', 'Paragraf C: Nauru\'nun iki yıllık süre talebi.'],
    ['para', 'a recent and disputed scientific discovery', 'E', 'Paragraf E: nodüllerin oksijen üretmesi.'],
    ['para', 'evidence that seabed damage lasts a long time', 'D', 'Paragraf D: 1989 testinin izleri hâlâ görünüyor.'],
    ['tf', 'Polymetallic nodules form within a few years.', 'F', '“Formed over millions of years”.'],
    ['tf', 'Mining companies claim seabed mining is less harmful than mining on land.', 'T', '“would cause less environmental and social harm than land-based mining”.'],
    ['tf', 'The ISA has agreed rules for commercial mining.', 'F', '“has not yet agreed rules allowing commercial mining to begin”.'],
    ['tf', 'Nauru has the largest seabed mining company in the world.', 'NG', 'Şirketin büyüklüğü belirtilmiyor.'],
    ['mc', 'Why would removing nodules directly harm organisms?', ['The nodules are poisonous.', 'Many organisms live attached to them.', 'They provide light.', 'They are eaten by fish.'], 'B', '“Many organisms live attached to the nodules themselves”.'],
    ['mc', 'What might reduce demand for seabed metals?', ['Cheaper mining machines', 'Batteries using less cobalt', 'New land mines', 'Higher metal prices'], 'B', '“designs that use less cobalt, may reduce the demand”.'],
    ['gap', 'The nodules lie at depths of four to six ______.', 'kilometres|kilometers|km', '“at depths of four to six kilometres”.'],
    ['gap', 'Mining machines would create ______ of sediment.', 'plumes', '“create plumes of sediment”.'],
    ['gap', 'Several countries have called for a ______ on deep-sea mining.', 'moratorium|pause', '“called for a moratorium or pause”.']
  ], { topic: 'Kaynaklar ve okyanus' })
];
