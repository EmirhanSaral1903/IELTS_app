/* B1 · Kısa okuma — 19 yeni metin (≈260–320 kelime, A–E paragrafları, 8 soru) + mevcut “Why Teenagers Stay Up Late” */
import { passage } from './build.js';

export const READ_B1 = [
  passage('B1', 'r-b1-four-day-week', 'The Four-Day Working Week', `A. In 2022, around seventy companies in the United Kingdom took part in a six-month experiment. Their employees worked four days a week instead of five, but they received the same salary. The companies included banks, restaurants, software firms and a fish-and-chip shop.

B. The idea behind the experiment was simple: if workers are less tired and more motivated, they may be able to do the same amount of work in less time. To make this possible, many companies cut the length of meetings and reduced the number of emails sent inside the company.

C. The results surprised many people. Most companies said that productivity stayed the same or even improved. Employees reported less stress and better sleep, and the number of sick days fell by about two thirds. Fewer people left their jobs during the trial.

D. At the end of the six months, more than ninety per cent of the companies decided to continue with the four-day week. Several said it had helped them to attract new staff, because job candidates saw it as a major benefit.

E. However, not all businesses can easily make the change. Hospitals, schools and shops need people at work every day, so they would have to employ more staff. Critics also point out that the companies in the trial chose to take part, so they may have been more likely to succeed than a typical business.`, [
    ['para', 'reasons why the idea may not work everywhere', 'E', 'Paragraf E: hastaneler, okullar ve mağazalar her gün personel ister.'],
    ['para', 'changes companies made to save time', 'B', 'Paragraf B: toplantılar kısaltıldı, şirket içi e-postalar azaltıldı.'],
    ['tf', 'Employees in the trial were paid less than before.', 'F', '“they received the same salary”.'],
    ['tf', 'The number of days off due to illness fell during the trial.', 'T', '“the number of sick days fell by about two thirds”.'],
    ['tf', 'The government paid companies to take part in the trial.', 'NG', 'Devlet ödemesinden söz edilmiyor.'],
    ['mc', 'Why did some companies find it easier to hire people?', ['They offered higher salaries.', 'Candidates saw the shorter week as a benefit.', 'They advertised on television.'], 'B', '“job candidates saw it as a major benefit”.'],
    ['gap', 'The trial lasted for ______.', 'six months|6 months', '“a six-month experiment”.'],
    ['gap', 'Critics say the companies ______ to take part, so they were not typical.', 'chose', '“the companies in the trial chose to take part”.']
  ], { topic: 'Çalışma hayatı' }),

  passage('B1', 'r-b1-plastic-free-shop', 'The Shop Without Packaging', `A. When Emma Price opened her small shop in Bristol in 2019, many people told her it would not last a year. Her idea was to sell food and household products with no packaging at all. Customers bring their own jars, bottles and bags, and fill them with exactly the amount they need.

B. Emma got the idea after a holiday in Indonesia, where she saw beaches covered in plastic waste. "I realised that I was part of the problem," she says. "Every week I was throwing away a bag full of plastic from the supermarket."

C. The shop sells more than two hundred products, including rice, pasta, nuts, oil, shampoo and washing-up liquid. Prices are similar to those in supermarkets, and some products, such as spices, are actually cheaper, because customers can buy very small quantities.

D. The biggest challenge has been changing people's habits. Many new customers forget to bring containers, so Emma now sells second-hand jars that people have given to the shop. She has also started a delivery service using electric bikes.

E. Four years later, the shop is doing well and has twice as many customers as in its first year. Emma admits that a small shop cannot solve the world's plastic problem on its own. But she believes it shows that another way of shopping is possible, and she hopes larger companies will follow.`, [
    ['para', 'the experience that gave Emma her idea', 'B', 'Paragraf B: Endonezya tatilinde plastikle kaplı plajlar.'],
    ['para', 'how Emma helps customers who forget containers', 'D', 'Paragraf D: ikinci el kavanoz satıyor.'],
    ['tf', 'Many people expected Emma\'s shop to fail.', 'T', '“many people told her it would not last a year”.'],
    ['tf', 'All products in the shop are more expensive than in supermarkets.', 'F', '“Prices are similar … some products … are actually cheaper”.'],
    ['tf', 'Emma used to work in a supermarket.', 'NG', 'Eski işinden bahsedilmiyor.'],
    ['mc', 'Why are spices cheaper in Emma\'s shop?', ['She grows them herself.', 'Customers can buy very small amounts.', 'She buys them from Indonesia.'], 'B', '“because customers can buy very small quantities”.'],
    ['gap', 'Emma\'s delivery service uses electric ______.', 'bikes|bicycles', '“a delivery service using electric bikes”.'],
    ['gap', 'The shop now has ______ as many customers as in its first year.', 'twice', '“twice as many customers”.']
  ], { topic: 'Sürdürülebilirlik' }),

  passage('B1', 'r-b1-sleep-animals', 'How Animals Sleep', `A. All animals need rest, but the way they sleep varies enormously. Some animals sleep for most of the day, while others hardly seem to sleep at all. Scientists study animal sleep to understand why sleep is so important for living creatures.

B. Brown bats are among the longest sleepers, spending up to twenty hours a day asleep. Koalas sleep for about eighteen hours, mainly because their diet of eucalyptus leaves gives them very little energy. At the other extreme, giraffes and elephants in the wild may sleep for only two to four hours a day, often in short periods.

C. Some animals have developed remarkable ways of sleeping safely. Dolphins and some birds can sleep with one half of their brain while the other half stays awake. This allows dolphins to keep swimming and come up to the surface to breathe, and it helps birds to watch out for danger.

D. Horses and cows can sleep lightly while standing up, because their legs can lock in position. However, for deep sleep they need to lie down, which they usually do only when they feel safe.

E. Research suggests that sleep helps animals, including humans, to save energy, repair the body and store memories. Studies of fruit flies, for example, have shown that flies which are kept awake find it harder to learn simple tasks the next day.`, [
    ['para', 'an explanation of why one animal sleeps so much', 'B', 'Paragraf B: koalaların okaliptüs diyeti az enerji veriyor.'],
    ['para', 'an experiment showing a link between sleep and learning', 'E', 'Paragraf E: uykusuz bırakılan meyve sinekleri.'],
    ['tf', 'Brown bats can sleep for up to twenty hours a day.', 'T', '“spending up to twenty hours a day asleep”.'],
    ['tf', 'Giraffes in the wild usually sleep for one long period.', 'F', '“often in short periods”.'],
    ['tf', 'Dolphins sleep more than whales.', 'NG', 'Balinalardan söz edilmiyor.'],
    ['mc', 'Why can dolphins keep swimming while asleep?', ['They sleep standing up.', 'Half of their brain stays awake.', 'They sleep only two hours.'], 'B', '“sleep with one half of their brain while the other half stays awake”.'],
    ['gap', 'Horses can sleep lightly standing up because their legs can ______.', 'lock', '“their legs can lock in position”.'],
    ['gap', 'For deep sleep, horses and cows need to ______.', 'lie down', '“for deep sleep they need to lie down”.']
  ], { topic: 'Bilim' }),

  passage('B1', 'r-b1-volunteer-abroad', 'Volunteering Abroad: Is It Worth It?', `A. Every year, hundreds of thousands of young people spend part of a gap year volunteering in another country. They might teach English in a village school, help to build houses or work on conservation projects with animals. Many pay several thousand dollars to organisations that arrange these trips.

B. Supporters say that volunteering abroad is a life-changing experience. Volunteers learn about other cultures, become more independent and develop skills that employers value, such as teamwork and problem-solving.

C. However, the trend has also been strongly criticised. Some experts argue that short-term volunteers, who often stay only two or three weeks, can do more harm than good. In schools, for example, children may become attached to a series of foreign teachers who then leave. Building projects may also take jobs away from local workers who would do the work better.

D. There are also concerns about where the money goes. Investigations have found that, in some cases, only a small part of the fees paid by volunteers reaches the local community.

E. So how can young people make sure their trip is useful? Experts recommend choosing projects that last at least several months, that are run by local organisations, and that match the volunteer's real skills. A trained nurse or engineer, for instance, can often help much more than someone with no experience.`, [
    ['para', 'advice on choosing a good volunteering project', 'E', 'Paragraf E: uzun süreli, yerel kuruluşlarca yürütülen projeler.'],
    ['para', 'the possible negative effects on local workers', 'C', 'Paragraf C: inşaat projeleri yerel işçilerin işini alabilir.'],
    ['tf', 'Many volunteers pay organisations to arrange their trips.', 'T', '“Many pay several thousand dollars to organisations”.'],
    ['tf', 'Experts agree that short trips are always helpful.', 'F', '“short-term volunteers … can do more harm than good”.'],
    ['tf', 'Most volunteers come from the United States.', 'NG', 'Gönüllülerin hangi ülkeden geldiği yazmıyor.'],
    ['mc', 'What problem is mentioned about volunteer teachers?', ['They are too expensive.', 'Children become attached and then they leave.', 'They do not speak English well.'], 'B', '“children may become attached to a series of foreign teachers who then leave”.'],
    ['gap', 'Volunteers can develop skills such as teamwork and ______.', 'problem-solving|problem solving', '“such as teamwork and problem-solving”.'],
    ['gap', 'Investigations found that sometimes only a small part of the ______ reaches local people.', 'fees', '“only a small part of the fees paid by volunteers reaches the local community”.']
  ], { topic: 'Toplum' }),

  passage('B1', 'r-b1-tiny-houses', 'Living in a Tiny House', `A. In many countries, houses are becoming more and more expensive. As a result, a growing number of people are choosing to live in "tiny houses" — homes that are usually smaller than thirty-five square metres, about the size of a large living room.

B. Tiny houses often have clever designs that make the most of the space. Beds are placed on a platform under the roof, stairs contain drawers, and tables fold away into the wall. Many tiny houses are built on wheels, so their owners can move them to a new place.

C. The main advantage is cost. A tiny house can cost less than a tenth of the price of an ordinary home, and bills for heating and electricity are much lower. Many owners say they also enjoy a simpler life with fewer possessions, and they spend more time outdoors.

D. On the other hand, living in a small space is not for everyone. Couples may find it difficult to have any privacy, and there is little room for guests or hobbies. In addition, in some areas it is not legal to live permanently in a house on wheels, so owners have to find land where they are allowed to park.

E. Despite these problems, interest in tiny houses continues to grow. Some cities are now building whole villages of tiny homes to help people who cannot afford ordinary housing.`, [
    ['para', 'examples of space-saving furniture', 'B', 'Paragraf B: platform yatak, çekmeceli merdiven, katlanır masa.'],
    ['para', 'a way cities are using tiny houses to help people', 'E', 'Paragraf E: küçük evlerden oluşan köyler.'],
    ['tf', 'Tiny houses are usually under thirty-five square metres.', 'T', '“usually smaller than thirty-five square metres”.'],
    ['tf', 'All tiny houses are built on wheels.', 'F', '“Many tiny houses are built on wheels” → hepsi değil.'],
    ['tf', 'Most tiny house owners are retired people.', 'NG', 'Sahiplerinin yaşı belirtilmiyor.'],
    ['mc', 'What is the main advantage of a tiny house?', ['It is easy to build.', 'It is cheap.', 'It is comfortable for guests.'], 'B', '“The main advantage is cost.”'],
    ['gap', 'In some areas, living permanently in a house on wheels is not ______.', 'legal', '“it is not legal to live permanently in a house on wheels”.'],
    ['gap', 'Couples may find it hard to have any ______.', 'privacy', '“Couples may find it difficult to have any privacy”.']
  ], { topic: 'Konut' }),

  passage('B1', 'r-b1-memory-tips', 'How to Remember More', `A. Most students have had the experience of studying for hours and then forgetting almost everything a few days later. According to psychologists, this is not because they have a bad memory, but because they are using the wrong methods.

B. One of the least effective methods is reading the same notes again and again. It makes students feel that they know the material, because the text looks familiar, but it does not help them remember it later.

C. A much better technique is called "retrieval practice". Instead of rereading, students close the book and try to remember the information — for example, by answering questions or explaining a topic to a friend. This effort makes the memory stronger.

D. Another useful method is "spaced practice". Rather than studying a topic for three hours on one day, it is better to study it for one hour on three different days. Each time the brain has to work a little harder to remember, and this helps the information stay in long-term memory.

E. Finally, sleep plays an important role. During sleep, the brain organises and stores what we have learned during the day. Students who stay up all night before an exam may actually remember less than those who study less but sleep well.`, [
    ['para', 'a method that only makes students feel they know something', 'B', 'Paragraf B: aynı notları tekrar okumak tanıdık geldiği için bilindiği hissi verir.'],
    ['para', 'the role of rest in learning', 'E', 'Paragraf E: uyku sırasında beyin bilgiyi düzenler.'],
    ['tf', 'Psychologists say most students have bad memories.', 'F', '“this is not because they have a bad memory”.'],
    ['tf', 'Explaining a topic to a friend is a form of retrieval practice.', 'T', '“by answering questions or explaining a topic to a friend”.'],
    ['tf', 'Spaced practice was first described in the 1880s.', 'NG', 'Yöntemin tarihi verilmiyor.'],
    ['mc', 'According to the text, what is better than studying for three hours in one day?', ['Studying for six hours', 'Studying one hour on three days', 'Studying only at night'], 'B', '“study it for one hour on three different days”.'],
    ['gap', 'Spaced practice helps information stay in ______.', 'long-term memory', '“stay in long-term memory”.'],
    ['gap', 'During sleep, the brain organises and ______ what we have learned.', 'stores', '“the brain organises and stores what we have learned”.']
  ], { topic: 'Öğrenme' }),

  passage('B1', 'r-b1-food-waste', 'The Problem of Food Waste', `A. Around one third of all the food produced in the world is never eaten. It is lost on farms, during transport, in shops or in our homes. At the same time, hundreds of millions of people do not have enough to eat.

B. In richer countries, most food waste happens in homes. People buy more than they need, forget about food at the back of the fridge or throw away products because they misunderstand the dates on the packaging. "Best before" means the food may be less good after that date, but it is usually still safe to eat.

C. Wasting food also harms the environment. When food goes to landfill, it produces methane, a gas that contributes strongly to global warming. Moreover, all the water, energy and land used to produce the food are wasted too.

D. Several countries are taking action. In France, large supermarkets are not allowed to throw away food that can still be eaten; they must give it to charities. In South Korea, people pay for food waste according to its weight, which has reduced household waste considerably.

E. There are also many simple things individuals can do. Planning meals for the week, writing a shopping list and freezing leftovers can all help. Some apps allow people to buy food that restaurants and bakeries have not sold at the end of the day, at a much lower price.`, [
    ['para', 'how food waste affects the climate', 'C', 'Paragraf C: çöplükte metan gazı üretilir.'],
    ['para', 'examples of laws in different countries', 'D', 'Paragraf D: Fransa ve Güney Kore örnekleri.'],
    ['tf', 'About a third of the world\'s food is never eaten.', 'T', '“Around one third of all the food produced in the world is never eaten.”'],
    ['tf', 'Food is usually dangerous to eat after its "best before" date.', 'F', '“it is usually still safe to eat”.'],
    ['tf', 'France has the lowest level of food waste in Europe.', 'NG', 'Avrupa sıralaması verilmiyor.'],
    ['mc', 'What happens in South Korea?', ['Supermarkets give food to charities.', 'People pay for food waste by weight.', 'Restaurants sell food cheaply.'], 'B', '“people pay for food waste according to its weight”.'],
    ['gap', 'In richer countries, most food waste happens in ______.', 'homes', '“In richer countries, most food waste happens in homes.”'],
    ['gap', 'Freezing ______ is one way to reduce waste at home.', 'leftovers', '“freezing leftovers can all help”.']
  ], { topic: 'Çevre' }),

  passage('B1', 'r-b1-electric-cars', 'Electric Cars: The Road Ahead', `A. Ten years ago, electric cars were rare and expensive. Today, they are a common sight in many cities. In Norway, more than eighty per cent of new cars sold in 2023 were fully electric, and many other countries plan to stop the sale of new petrol and diesel cars in the next ten to fifteen years.

B. The main reason governments support electric cars is that they do not produce exhaust gases while driving. This improves air quality in cities and can help to reduce the emissions that cause climate change, especially if the electricity comes from renewable sources such as wind or solar power.

C. Electric cars are also cheaper to run. Electricity usually costs less than petrol, and electric engines have fewer moving parts, so they need less maintenance.

D. However, there are still several obstacles. Electric cars are often more expensive to buy than petrol cars, although prices are falling. Many drivers also worry about "range anxiety" — the fear that the battery will run out before they reach a charging point. In rural areas, there are still relatively few public chargers.

E. Another concern is the batteries themselves. They contain metals such as lithium and cobalt, and mining these materials can damage the environment and is sometimes linked to poor working conditions. Companies are now developing ways to recycle batteries and to design new ones that use fewer rare materials.`, [
    ['para', 'a description of a common fear among drivers', 'D', 'Paragraf D: “range anxiety”.'],
    ['para', 'problems connected with the materials in batteries', 'E', 'Paragraf E: lityum ve kobalt madenciliği.'],
    ['tf', 'Most new cars sold in Norway in 2023 were electric.', 'T', '“more than eighty per cent of new cars sold in 2023 were fully electric”.'],
    ['tf', 'Electric cars need more maintenance than petrol cars.', 'F', '“they need less maintenance”.'],
    ['tf', 'Norway produces most of its electricity from wind power.', 'NG', 'Norveç\'in elektrik kaynağı belirtilmiyor.'],
    ['mc', 'Why are electric cars cheaper to run?', ['They are lighter.', 'Electricity usually costs less than petrol.', 'Governments pay for the electricity.'], 'B', '“Electricity usually costs less than petrol”.'],
    ['gap', 'There are still relatively few public chargers in ______.', 'rural areas', '“In rural areas, there are still relatively few public chargers.”'],
    ['gap', 'Companies are developing ways to ______ batteries.', 'recycle', '“developing ways to recycle batteries”.']
  ], { topic: 'Teknoloji' }),

  passage('B1', 'r-b1-coffee', 'The World\'s Favourite Drink?', `A. After water and tea, coffee is the most popular drink in the world. Around two billion cups are drunk every day. Yet the plant that produces it grows in only a narrow band of countries close to the equator.

B. According to a popular legend, coffee was discovered in Ethiopia by a goat herder called Kaldi, who noticed that his goats became very lively after eating red berries from a certain bush. Whether or not the story is true, we know that coffee was being drunk in Yemen by the fifteenth century.

C. From there, coffee spread to Turkey, Egypt and Persia. Coffee houses became important meeting places where people played games, listened to music and discussed news. In the seventeenth century, coffee arrived in Europe, and by 1700 London had hundreds of coffee houses.

D. Today, Brazil produces about a third of the world's coffee, followed by Vietnam and Colombia. Most coffee is grown on small farms, and many farmers earn very little, because prices change a lot from year to year.

E. Climate change is now a serious threat to coffee. Scientists believe that by 2050 about half of the land currently used for growing coffee may no longer be suitable, as temperatures rise and rainfall becomes less predictable. Researchers are trying to develop new varieties that can survive in hotter conditions.`, [
    ['para', 'a story about how coffee was first discovered', 'B', 'Paragraf B: keçi çobanı Kaldi efsanesi.'],
    ['para', 'the social role of coffee houses', 'C', 'Paragraf C: oyun, müzik ve haber tartışılan buluşma yerleri.'],
    ['tf', 'Coffee is more popular than tea.', 'F', '“After water and tea, coffee is the most popular drink” → çaydan sonra geliyor.'],
    ['tf', 'People were drinking coffee in Yemen by the 1400s.', 'T', '“coffee was being drunk in Yemen by the fifteenth century”.'],
    ['tf', 'Kaldi became rich by selling coffee.', 'NG', 'Kaldi\'nin zenginleştiğine dair bilgi yok.'],
    ['mc', 'Why do many coffee farmers earn little money?', ['Their farms are too large.', 'Prices change a lot.', 'They sell to Europe only.'], 'B', '“because prices change a lot from year to year”.'],
    ['gap', 'Brazil produces about a ______ of the world\'s coffee.', 'third', '“Brazil produces about a third of the world\'s coffee”.'],
    ['gap', 'Researchers want varieties that can survive in ______ conditions.', 'hotter', '“new varieties that can survive in hotter conditions”.']
  ], { topic: 'Tarih ve ekonomi' }),

  passage('B1', 'r-b1-libraries', 'Libraries in the Digital Age', `A. When almost any book or article can be found online, some people wonder whether public libraries are still needed. In the last ten years, hundreds of libraries in the UK have closed or now rely on volunteers instead of paid staff.

B. However, many librarians argue that libraries are more important than ever. For people who cannot afford a computer or an internet connection at home, the library may be the only place where they can apply for jobs, use government services online or help their children with homework.

C. Modern libraries also offer much more than books. Many run free courses on computer skills, organise reading groups for children and provide quiet study spaces for students. Some even lend tools, musical instruments or cameras.

D. Libraries also play a social role. For older people who live alone, a visit to the library may be one of the few chances they have to talk to other people during the week. Parents with young children often meet each other at story sessions.

E. To survive, some libraries have changed the way they work. In Denmark, for example, some libraries stay open until late at night without staff; members use their card to enter, and cameras help to keep the building safe. This allows people who work during the day to use the library too.`, [
    ['para', 'a way libraries have changed their opening hours', 'E', 'Paragraf E: Danimarka\'da personelsiz gece açık kütüphaneler.'],
    ['para', 'how libraries help people who have no internet at home', 'B', 'Paragraf B: iş başvurusu, devlet hizmetleri, ödev.'],
    ['tf', 'Some UK libraries now depend on volunteers.', 'T', '“or now rely on volunteers instead of paid staff”.'],
    ['tf', 'Libraries only lend books.', 'F', '“Some even lend tools, musical instruments or cameras.”'],
    ['tf', 'Danish libraries are the most popular in Europe.', 'NG', 'Popülerlik karşılaştırması yok.'],
    ['mc', 'Why are libraries important for some older people?', ['They can borrow cameras.', 'They can meet and talk to others.', 'They can work as volunteers.'], 'B', '“one of the few chances they have to talk to other people”.'],
    ['gap', 'Some libraries organise reading ______ for children.', 'groups', '“organise reading groups for children”.'],
    ['gap', 'In Denmark, members use their ______ to enter at night.', 'card|library card', '“members use their card to enter”.']
  ], { topic: 'Toplum' }),

  passage('B1', 'r-b1-urban-gardens', 'Gardens in the City', `A. In cities around the world, empty spaces are being turned into community gardens. Old car parks, rooftops and areas beside railway lines are now used to grow vegetables, fruit and flowers.

B. Community gardens are usually run by local volunteers. Each member may have a small plot of land to look after, or everyone may work together and share the harvest. Some gardens also have beehives, chickens or a small pond.

C. These gardens bring several benefits. They provide fresh, cheap food in areas where supermarkets are far away or expensive. Studies show that people who take part tend to eat more fruit and vegetables. Gardening is also good exercise and can reduce stress.

D. Perhaps the most important benefit, however, is social. Community gardens bring together people of different ages and backgrounds who might never otherwise meet. In one garden in New York, older residents teach teenagers how to grow plants, while the teenagers help the older people with heavy work.

E. The main difficulty is land. In growing cities, land is valuable, and gardens are sometimes closed so that the space can be used for new buildings. Some cities now protect community gardens by law, recognising their value to local people.`, [
    ['para', 'an example of cooperation between generations', 'D', 'Paragraf D: New York\'ta yaşlılar ve gençler.'],
    ['para', 'the risk that gardens may disappear', 'E', 'Paragraf E: arazi değerli; bahçeler kapatılabiliyor.'],
    ['tf', 'Community gardens are only created on rooftops.', 'F', 'Otoparklar, çatılar ve demiryolu kenarları sayılıyor.'],
    ['tf', 'People in community gardens tend to eat more vegetables.', 'T', '“people who take part tend to eat more fruit and vegetables”.'],
    ['tf', 'Most community gardens receive money from the government.', 'NG', 'Finansmandan söz edilmiyor.'],
    ['mc', 'Who usually runs community gardens?', ['City councils', 'Local volunteers', 'Supermarkets'], 'B', '“usually run by local volunteers”.'],
    ['gap', 'Gardening is good exercise and can reduce ______.', 'stress', '“can reduce stress”.'],
    ['gap', 'Some cities protect community gardens by ______.', 'law', '“protect community gardens by law”.']
  ], { topic: 'Şehir yaşamı' }),

  passage('B1', 'r-b1-social-media-teens', 'Teenagers and Social Media', `A. Almost all teenagers in developed countries now use social media, and many spend more than three hours a day on apps such as Instagram, TikTok and Snapchat. Parents and teachers often worry about the effects this has on young people.

B. Some research has found links between heavy social media use and problems such as anxiety, poor sleep and low self-esteem, especially among girls. Constantly comparing themselves with the "perfect" lives and bodies they see online can make teenagers feel unhappy about their own lives.

C. However, other researchers say the picture is more complicated. They point out that it is difficult to prove that social media causes these problems. It may be that teenagers who already feel anxious or lonely use social media more.

D. Social media can also have positive effects. It allows young people to stay in contact with friends, find communities of people with similar interests and get support if they feel isolated — for example, if they belong to a minority group in their town.

E. Experts generally agree that how young people use social media matters more than how much. Actively chatting with friends seems to be less harmful than passively scrolling through other people's posts. Many recommend keeping phones out of bedrooms at night to protect sleep.`, [
    ['para', 'a possible reason why the cause is uncertain', 'C', 'Paragraf C: kaygılı gençler zaten daha çok kullanıyor olabilir.'],
    ['para', 'the benefits of social media for isolated teenagers', 'D', 'Paragraf D: azınlık gruplarından gençler için destek.'],
    ['tf', 'Many teenagers use social media for over three hours a day.', 'T', '“many spend more than three hours a day”.'],
    ['tf', 'Researchers have proved that social media causes anxiety.', 'F', '“it is difficult to prove that social media causes these problems”.'],
    ['tf', 'Boys use social media more than girls.', 'NG', 'Kullanım süresi cinsiyete göre karşılaştırılmıyor.'],
    ['mc', 'According to experts, which is less harmful?', ['Scrolling through posts', 'Chatting with friends', 'Watching videos at night'], 'B', '“Actively chatting with friends seems to be less harmful”.'],
    ['gap', 'Comparing themselves with others can lead to low ______.', 'self-esteem|self esteem', '“low self-esteem”.'],
    ['gap', 'Many experts recommend keeping phones out of ______ at night.', 'bedrooms', '“keeping phones out of bedrooms at night”.']
  ], { topic: 'Teknoloji ve gençlik' }),

  passage('B1', 'r-b1-wildlife-crossing', 'Bridges for Animals', `A. Roads are one of the biggest dangers for wild animals. Every year, millions of animals are killed by cars, and roads also divide forests into smaller areas, making it difficult for animals to find food or partners.

B. One solution is the wildlife crossing — a bridge or tunnel built specially for animals. The first ones were built in France in the 1950s. Today there are thousands around the world, from small tunnels for frogs to wide bridges covered in trees and grass for bears and deer.

C. Banff National Park in Canada is one of the best-known examples. Since 1996, more than forty crossings have been built over and under the main highway. Cameras have recorded animals such as wolves, bears and moose using them more than two hundred thousand times. Accidents involving large animals on the road have fallen by over eighty per cent.

D. Wildlife crossings are expensive. A large bridge can cost several million dollars. However, supporters say they save money in the long term, because accidents with large animals cause serious damage to cars and injuries to drivers.

E. Building a crossing is not enough on its own. Fences must be put up along the road to guide animals towards it, and the crossing must be placed where animals naturally travel. Animals sometimes take several years to start using a new crossing regularly.`, [
    ['para', 'a successful example from a national park', 'C', 'Paragraf C: Banff Milli Parkı.'],
    ['para', 'conditions needed for a crossing to work', 'E', 'Paragraf E: çitler ve doğru konum.'],
    ['tf', 'The first wildlife crossings were built in Canada.', 'F', '“The first ones were built in France in the 1950s.”'],
    ['tf', 'Accidents with large animals in Banff fell by more than 80%.', 'T', '“have fallen by over eighty per cent”.'],
    ['tf', 'Bears use the crossings more often than wolves.', 'NG', 'Türlere göre kullanım sayısı verilmiyor.'],
    ['mc', 'Why do supporters say crossings save money?', ['They are cheap to build.', 'Accidents are expensive.', 'Tourists pay to see them.'], 'B', '“accidents with large animals cause serious damage to cars and injuries”.'],
    ['gap', 'Roads divide forests into ______ areas.', 'smaller', '“divide forests into smaller areas”.'],
    ['gap', 'Animals may take several ______ to use a new crossing regularly.', 'years', '“take several years to start using a new crossing”.']
  ], { topic: 'Doğa' }),

  passage('B1', 'r-b1-handwriting', 'Is Handwriting Still Important?', `A. In many schools today, students write more on keyboards and tablets than on paper. Some education systems have even stopped teaching joined-up handwriting. This has started a debate: do children still need to learn to write by hand?

B. Several studies suggest that they do. In one experiment, university students who took notes by hand remembered lectures better than those who typed. The researchers believe this is because writing by hand is slower, so students have to think about the information and summarise it in their own words, instead of copying everything.

C. Handwriting also seems to help young children learn to read. When children form letters by hand, areas of the brain connected with reading become more active than when they type the letters.

D. On the other hand, typing has clear advantages. It is faster, it is easier to correct mistakes, and texts can be shared and stored easily. For children with certain learning difficulties, such as dyslexia, computers can make writing much less stressful.

E. Most experts now recommend a balance. Young children should learn to write by hand, as this supports early reading. Older students can use keyboards for longer writing, but they may benefit from taking notes by hand in class.`, [
    ['para', 'how handwriting affects the brain of young children', 'C', 'Paragraf C: okumayla ilgili beyin bölgeleri daha aktif.'],
    ['para', 'the benefits of typing for some students', 'D', 'Paragraf D: disleksili öğrenciler için daha az stres.'],
    ['tf', 'Some education systems no longer teach joined-up writing.', 'T', '“Some education systems have even stopped teaching joined-up handwriting.”'],
    ['tf', 'Students who typed their notes remembered lectures better.', 'F', 'Elle not alanlar daha iyi hatırladı.'],
    ['tf', 'Most teachers prefer students to write by hand.', 'NG', 'Öğretmenlerin tercihinden söz edilmiyor.'],
    ['mc', 'Why might handwriting help students remember lectures?', ['It is faster.', 'They must summarise in their own words.', 'It is easier to correct.'], 'B', '“summarise it in their own words, instead of copying everything”.'],
    ['gap', 'Typing makes it easier to correct ______.', 'mistakes', '“it is easier to correct mistakes”.'],
    ['gap', 'Experts recommend a ______ between handwriting and typing.', 'balance', '“Most experts now recommend a balance.”']
  ], { topic: 'Eğitim' }),

  passage('B1', 'r-b1-fast-fashion', 'The True Cost of Cheap Clothes', `A. Clothes have never been so cheap. Many shops now sell T-shirts for less than the price of a sandwich, and new styles arrive every week. This business model is known as "fast fashion".

B. Because clothes are so cheap, people buy more of them and wear them fewer times. Since 2000, the number of clothes bought around the world has roughly doubled, while the average number of times each item is worn has fallen by more than a third.

C. Fast fashion has a heavy environmental cost. Producing a single cotton T-shirt can use around 2,700 litres of water. Many clothes are made from polyester, a type of plastic, which releases tiny fibres into rivers and oceans when it is washed. Most unwanted clothes end up being burned or buried.

D. There are also concerns about workers. Much of the world's clothing is made in countries where wages are low and working conditions can be dangerous. In 2013, more than 1,100 people died when a factory building collapsed in Bangladesh.

E. Some consumers are now changing their habits. Second-hand clothes shops and apps for selling used clothes have become very popular, especially among young people. Some brands also offer repair services or take back old clothes for recycling.`, [
    ['para', 'a tragic event linked to the clothing industry', 'D', 'Paragraf D: Bangladeş\'te fabrika binasının çökmesi.'],
    ['para', 'statistics about how shopping habits have changed', 'B', 'Paragraf B: alım iki katına çıktı, giyilme sayısı azaldı.'],
    ['tf', 'People now wear each item of clothing fewer times than before.', 'T', '“the average number of times each item is worn has fallen”.'],
    ['tf', 'Most unwanted clothes are recycled.', 'F', '“Most unwanted clothes end up being burned or buried.”'],
    ['tf', 'Second-hand clothes are cheaper than fast fashion.', 'NG', 'Fiyat karşılaştırması yapılmıyor.'],
    ['mc', 'What problem does polyester cause?', ['It uses a lot of water.', 'It releases tiny fibres when washed.', 'It is expensive to produce.'], 'B', '“releases tiny fibres into rivers and oceans when it is washed”.'],
    ['gap', 'Producing one cotton T-shirt can use around ______ litres of water.', '2,700|2700', '“around 2,700 litres of water”.'],
    ['gap', 'Some brands offer ______ services for old clothes.', 'repair', '“Some brands also offer repair services”.']
  ], { topic: 'Tüketim' }),

  passage('B1', 'r-b1-bilingual', 'Growing Up with Two Languages', `A. More than half of the world's population speaks at least two languages. In many countries, such as India or Nigeria, children grow up hearing several languages at home and in the street.

B. In the past, some parents and teachers believed that learning two languages at the same time would confuse children and slow down their development. Today, most researchers disagree. Bilingual children may sometimes mix words from both languages, but this is a normal stage and usually disappears as they grow older.

C. In fact, studies suggest that bilingualism may bring several advantages. Bilingual children often find it easier to focus on one task while ignoring distractions, perhaps because their brains are constantly choosing between two languages. Some research also suggests that speaking two languages may delay the symptoms of memory loss in old age.

D. However, children do not become bilingual automatically. They need regular contact with both languages. If a child hears one language only for an hour a week, he or she is unlikely to speak it well. Many families follow the "one parent, one language" approach, in which each parent speaks a different language to the child.

E. Maintaining a second language can also be difficult when children start school, because they may stop using the language that is not spoken in class. Parents can help by reading books, watching films and visiting relatives who speak that language.`, [
    ['para', 'an approach some families use at home', 'D', 'Paragraf D: “one parent, one language”.'],
    ['para', 'a belief that has now been rejected', 'B', 'Paragraf B: iki dilin çocukları karıştıracağı inancı.'],
    ['tf', 'Most people in the world speak only one language.', 'F', '“More than half … speaks at least two languages”.'],
    ['tf', 'Mixing words from two languages is a normal stage.', 'T', '“this is a normal stage”.'],
    ['tf', 'Bilingual children get better marks in maths.', 'NG', 'Matematik notlarından söz edilmiyor.'],
    ['mc', 'Why might bilingual children focus better?', ['They study more.', 'Their brains constantly choose between languages.', 'They have better teachers.'], 'B', '“because their brains are constantly choosing between two languages”.'],
    ['gap', 'Speaking two languages may delay ______ in old age.', 'memory loss', '“delay the symptoms of memory loss in old age”.'],
    ['gap', 'Parents can help by visiting ______ who speak the language.', 'relatives', '“visiting relatives who speak that language”.']
  ], { topic: 'Dil' }),

  passage('B1', 'r-b1-space-tourism', 'Holidays in Space', `A. For most of history, only professional astronauts have travelled into space. But in the last few years, private companies have started selling trips to ordinary people — at least, to those who can afford them.

B. There are two main types of space tourism. The first is a short "suborbital" flight, which lasts about ten minutes and goes just high enough for passengers to see the curve of the Earth and float in zero gravity for a few minutes. Tickets for these flights have cost between 250,000 and 450,000 dollars.

C. The second type is a longer trip to orbit the Earth, sometimes including a stay on the International Space Station. These trips can last more than a week and cost tens of millions of dollars.

D. Supporters believe that space tourism will help to develop new technology and eventually make space travel cheaper for everyone. They compare it with the early days of air travel, when flying was only for the very rich.

E. Critics, however, point to the environmental impact. Each rocket launch produces large amounts of carbon dioxide and other pollution in the upper atmosphere. Others argue that the money spent on space tourism would be better used to solve problems on Earth.`, [
    ['para', 'a comparison with the history of flying', 'D', 'Paragraf D: havacılığın ilk günleri.'],
    ['para', 'environmental objections to space tourism', 'E', 'Paragraf E: roket fırlatmalarının karbondioksiti.'],
    ['tf', 'Suborbital flights last several hours.', 'F', '“lasts about ten minutes”.'],
    ['tf', 'Some orbital trips include a stay on the space station.', 'T', '“sometimes including a stay on the International Space Station”.'],
    ['tf', 'More than one thousand tourists have travelled to space.', 'NG', 'Turist sayısı verilmiyor.'],
    ['mc', 'What can passengers do on a suborbital flight?', ['Visit the space station', 'Float in zero gravity', 'Walk on the Moon'], 'B', '“float in zero gravity for a few minutes”.'],
    ['gap', 'Passengers can see the ______ of the Earth.', 'curve', '“see the curve of the Earth”.'],
    ['gap', 'Some people think the money should be used to solve problems on ______.', 'Earth', '“solve problems on Earth”.']
  ], { topic: 'Bilim ve teknoloji' }),

  passage('B1', 'r-b1-elephants', 'Saving Africa\'s Elephants', `A. A hundred years ago, there may have been as many as ten million elephants in Africa. Today there are only around 415,000. The two main reasons for this fall are hunting for ivory and the loss of habitat as human populations grow.

B. Although the international trade in ivory has been banned since 1989, illegal hunting, or poaching, continues because ivory can be sold for high prices in some markets. At its worst, around 2011, an estimated 30,000 elephants were killed by poachers each year.

C. As farms and villages expand, elephants increasingly come into conflict with people. Elephants may destroy crops in a single night, leaving families without food or income. Sometimes farmers kill elephants to protect their fields.

D. Conservationists have developed creative solutions. In Kenya, some farmers have built fences made of beehives. Elephants are afraid of bees and stay away, and the farmers can also sell the honey.

E. Tourism also helps. Visitors who come to see elephants bring money to local communities, giving people a reason to protect the animals rather than hunt them. In some areas, former poachers now work as wildlife rangers.`, [
    ['para', 'an unusual way of keeping elephants away from farms', 'D', 'Paragraf D: arı kovanı çitleri.'],
    ['para', 'how some former hunters now help protect animals', 'E', 'Paragraf E: eski kaçak avcılar korucu oldu.'],
    ['tf', 'The international ivory trade has been illegal since 1989.', 'T', '“has been banned since 1989”.'],
    ['tf', 'Poaching stopped completely after the ban.', 'F', '“illegal hunting … continues”.'],
    ['tf', 'Elephant numbers have increased since 2011.', 'NG', '2011\'den sonraki nüfus değişimi verilmiyor.'],
    ['mc', 'Why do farmers sometimes kill elephants?', ['To sell ivory', 'To protect their crops', 'To get meat'], 'B', '“farmers kill elephants to protect their fields”.'],
    ['gap', 'There are now around ______ elephants in Africa.', '415,000|415000', '“Today there are only around 415,000.”'],
    ['gap', 'Farmers with beehive fences can also sell the ______.', 'honey', '“the farmers can also sell the honey”.']
  ], { topic: 'Doğa koruma' }),

  passage('B1', 'r-b1-music-study', 'Does Music Help You Study?', `A. Many students like to listen to music while they study. Some say it helps them concentrate, while others find it relaxing or simply less boring. But what does the research say?

B. The answer seems to depend on the type of music and the type of task. Music with lyrics, especially in a language the listener understands, often makes reading and writing tasks more difficult. This is because the brain has to process two sets of words at the same time.

C. Instrumental music, such as classical music or calm electronic music, is less distracting. For simple, repetitive tasks, such as tidying notes or doing basic calculations, it may even improve performance by keeping people alert and in a good mood.

D. Personality also plays a role. Studies have found that introverts, who generally prefer quiet environments, are more easily disturbed by background music than extroverts.

E. Finally, volume matters. Loud music is distracting for almost everyone, whereas low-volume music is less of a problem. Many experts suggest that students try studying both with and without music and compare their results, rather than simply following their habits.`, [
    ['para', 'the effect of personality on concentration', 'D', 'Paragraf D: içe dönükler daha kolay rahatsız oluyor.'],
    ['para', 'a suggestion for students to test themselves', 'E', 'Paragraf E: müzikli ve müziksiz çalışıp sonuçları karşılaştırma.'],
    ['tf', 'Music with lyrics can make reading tasks harder.', 'T', '“often makes reading and writing tasks more difficult”.'],
    ['tf', 'Instrumental music is more distracting than songs with lyrics.', 'F', '“Instrumental music … is less distracting.”'],
    ['tf', 'Classical music makes people more intelligent.', 'NG', 'Zekâ artışından söz edilmiyor.'],
    ['mc', 'For which tasks may instrumental music improve performance?', ['Reading academic texts', 'Simple, repetitive tasks', 'Writing essays'], 'B', '“For simple, repetitive tasks … it may even improve performance”.'],
    ['gap', 'With lyrics, the brain has to process two sets of ______.', 'words', '“the brain has to process two sets of words”.'],
    ['gap', 'Loud music is distracting for almost ______.', 'everyone|everybody', '“Loud music is distracting for almost everyone”.']
  ], { topic: 'Psikoloji' })
];
