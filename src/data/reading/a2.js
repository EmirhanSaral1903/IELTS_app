/* A2 · Kısa okuma — 19 yeni metin (≈170–210 kelime, 7 soru) + mevcut “A Saturday at the Market” */
import { passage } from './build.js';

export const READ_A2 = [
  passage('A2', 'r-a2-volunteer', 'Volunteering at the Animal Shelter', `When Lucas was sixteen, he started volunteering at an animal shelter near his home. The shelter looks after dogs and cats that have no owners. Some of them were found on the streets, and others were given away by families who could not keep them.

Lucas goes there every Saturday from nine until one. His main job is to walk the dogs, but he also cleans the cages and gives the animals fresh water. At first he found the work tiring, especially in winter, but now he enjoys it very much.

The best moment, he says, is when an animal finds a new home. Last month a small black dog called Shadow, who had been at the shelter for almost a year, was adopted by a young couple. Lucas was sad to say goodbye, but he was also very happy for Shadow.

Lucas now wants to study to become a vet. The shelter manager has offered to write a letter to support his university application.`, [
    ['tf', 'All the animals at the shelter were found on the streets.', 'F', '“Some of them were found on the streets, and others were given away by families” → hepsi değil.'],
    ['tf', 'Lucas works at the shelter for four hours each week.', 'T', 'Cumartesi 9–1 → dört saat.'],
    ['tf', 'Lucas has a dog of his own.', 'NG', 'Kendi köpeği olup olmadığı belirtilmiyor.'],
    ['mc', 'How did Lucas feel about the work at the beginning?', ['He thought it was boring.', 'He found it tiring.', 'He enjoyed it immediately.'], 'B', '“At first he found the work tiring”.'],
    ['mc', 'What happened to Shadow?', ['He went back to his first owners.', 'He was adopted by a couple.', 'He became ill.'], 'B', '“was adopted by a young couple”.'],
    ['gap', 'Shadow had stayed at the shelter for almost a ______.', 'year', '“for almost a year”.'],
    ['gap', 'Lucas would like to become a ______.', 'vet', '“Lucas now wants to study to become a vet.”']
  ], { topic: 'Gönüllülük' }),

  passage('A2', 'r-a2-cycling-city', 'A City for Bicycles', `Copenhagen, the capital of Denmark, is one of the best cities in the world for cyclists. More than sixty per cent of people who live there go to work or school by bike every day, even when it is cold or raining.

There are several reasons for this. First, the city is flat, so riding a bike is easy. Second, there are hundreds of kilometres of special bike lanes, which are separated from the cars. Third, cycling is often faster than driving, because there are fewer traffic jams.

The city has also built bridges only for bicycles and people walking. One of them, called the Bicycle Snake, goes over the water near the harbour.

Many visitors are surprised to see business people in suits and parents with small children riding bikes. Some families use cargo bikes, which have a large box at the front, to carry their children and shopping. Local people say cycling keeps them healthy and saves money.`, [
    ['tf', 'Most people in Copenhagen cycle to work or school.', 'T', '“More than sixty per cent … by bike” → çoğunluk.'],
    ['tf', 'People in Copenhagen stop cycling when it rains.', 'F', '“even when it is cold or raining”.'],
    ['tf', 'Copenhagen has more bicycles than people.', 'NG', 'Bisiklet sayısının nüfusla karşılaştırması yok.'],
    ['mc', 'Why is cycling easy in Copenhagen?', ['The city is flat.', 'Bikes are cheap.', 'The weather is warm.'], 'A', '“the city is flat, so riding a bike is easy”.'],
    ['mc', 'What is the Bicycle Snake?', ['A bike shop', 'A bridge', 'A cycling race'], 'B', '“bridges only for bicycles … One of them, called the Bicycle Snake”.'],
    ['gap', 'Cargo bikes have a large ______ at the front.', 'box', '“which have a large box at the front”.'],
    ['gap', 'Local people say cycling keeps them healthy and saves ______.', 'money', '“keeps them healthy and saves money”.']
  ], { topic: 'Ulaşım' }),

  passage('A2', 'r-a2-first-job', 'My First Job', `My first job was in a pizza restaurant when I was seventeen. I worked there during the summer holidays, three evenings a week.

On my first day I was very nervous. The manager, Rosa, showed me how to take orders and carry plates. I dropped two glasses in the first hour, but Rosa just laughed and said that everyone does that at the beginning.

The work was hard. The restaurant was always busy on Friday and Saturday nights, and I had to stand for five or six hours. But I learned a lot. I learned to be polite to customers, even when they were rude, and to work quickly in a team.

With the money I earned, I bought my first laptop. I still remember how proud I felt. Now I am a teacher, and when I see young people working in shops and cafés, I always try to be patient with them.`, [
    ['tf', 'The writer worked at the restaurant every evening.', 'F', '“three evenings a week”.'],
    ['tf', 'Rosa was angry when the writer dropped the glasses.', 'F', '“Rosa just laughed”.'],
    ['tf', 'The restaurant was busiest at the weekend.', 'T', '“always busy on Friday and Saturday nights”.'],
    ['mc', 'What did the writer learn at the job?', ['How to cook pizza', 'How to work in a team', 'How to manage a restaurant'], 'B', '“to work quickly in a team”.'],
    ['mc', 'What is the writer\'s job now?', ['Restaurant manager', 'Teacher', 'Shop assistant'], 'B', '“Now I am a teacher”.'],
    ['gap', 'The writer bought a ______ with the money.', 'laptop', '“I bought my first laptop”.'],
    ['gap', 'On the first day the writer felt very ______.', 'nervous', '“On my first day I was very nervous.”']
  ], { topic: 'İş hayatı' }),

  passage('A2', 'r-a2-museum', 'The Science Museum Visit', `The National Science Museum is open every day except Mondays, from 10 a.m. to 6 p.m. Entry to the main museum is free, but there is a charge for some special exhibitions.

This summer's special exhibition is called Space Travel. Visitors can see a real rocket engine and try on an astronaut's helmet. There is also a short film in which you can feel as if you are flying to the Moon. Tickets for Space Travel cost £8 for adults and £5 for children. Children under four go free.

The museum has a large café on the ground floor and a picnic area outside where families can eat their own food. There is a gift shop near the main entrance.

We recommend that you book tickets online, because the exhibition is very popular, especially at weekends. Visitors with tickets bought online can also use a faster entrance.`, [
    ['tf', 'The museum is closed on Mondays.', 'T', '“open every day except Mondays”.'],
    ['tf', 'Visitors must pay to enter the main museum.', 'F', '“Entry to the main museum is free”.'],
    ['tf', 'The Space Travel film lasts thirty minutes.', 'NG', 'Filmin süresi yazmıyor, sadece “short film”.'],
    ['mc', 'How much does Space Travel cost for two adults and a three-year-old?', ['£16', '£21', '£13'], 'A', 'İki yetişkin £8 + £8 = £16; dört yaş altı ücretsiz.'],
    ['mc', 'Why should visitors book online?', ['It is cheaper.', 'The exhibition is popular.', 'The café is closed.'], 'B', '“because the exhibition is very popular”.'],
    ['gap', 'Visitors can try on an astronaut\'s ______.', 'helmet', '“try on an astronaut\'s helmet”.'],
    ['gap', 'Families can eat their own food in the picnic ______.', 'area', '“a picnic area outside”.']
  ], { topic: 'Müze' }),

  passage('A2', 'r-a2-island', 'Life on a Small Island', `Fair Isle is a small island between Scotland and Norway. Only about sixty people live there. The island is five kilometres long and three kilometres wide, and there are no shops except one small grocery store.

Life on Fair Isle is very different from life in a city. There is a primary school with only six pupils. When children are twelve, they have to leave the island and go to secondary school on another island, where they stay during the week.

A small boat brings food and post from the mainland twice a week, but in winter the sea is often too rough and the boat cannot sail. People must keep extra food in their homes in case this happens.

Fair Isle is famous for two things: birds and knitting. Thousands of birdwatchers visit every year, and the island's traditional jumpers, with their colourful patterns, are sold all over the world.`, [
    ['tf', 'Fair Isle has several shops.', 'F', '“no shops except one small grocery store”.'],
    ['tf', 'Children over twelve go to school on a different island.', 'T', '“they have to leave the island and go to secondary school on another island”.'],
    ['tf', 'The island has an airport.', 'NG', 'Havaalanından söz edilmiyor.'],
    ['mc', 'Why do people keep extra food at home?', ['The shop is expensive.', 'The boat sometimes cannot come.', 'There are many visitors.'], 'B', '“in winter the sea is often too rough and the boat cannot sail”.'],
    ['mc', 'Why do many tourists visit Fair Isle?', ['To swim', 'To watch birds', 'To go fishing'], 'B', '“Thousands of birdwatchers visit every year”.'],
    ['gap', 'The primary school has only six ______.', 'pupils|students', '“a primary school with only six pupils”.'],
    ['gap', 'The island\'s traditional ______ are sold all over the world.', 'jumpers|sweaters', '“the island\'s traditional jumpers … are sold all over the world”.']
  ], { topic: 'Yaşam' }),

  passage('A2', 'r-a2-online-shopping', 'Buying Clothes Online', `More and more people buy clothes on the internet. Last year, in the UK, about forty per cent of all clothes were bought online.

There are many good things about online shopping. You can shop at any time, day or night, and you do not need to travel to the shops. It is easy to compare prices, and websites often have special offers.

However, there are also problems. The biggest one is size. A shirt that is "medium" in one shop can be small in another, so many people order two or three sizes and send back the ones that don't fit. This creates a lot of extra work and pollution, because the clothes travel back and forth in vans.

Some companies are now trying to help. One website asks customers to enter their height and weight and then suggests the best size. Another lets you see how clothes look on a model with the same body shape as you.`, [
    ['tf', 'Less than half of clothes in the UK were bought online last year.', 'T', '“about forty per cent” → yarıdan az.'],
    ['tf', 'Online shops are open only during the day.', 'F', '“You can shop at any time, day or night”.'],
    ['tf', 'Clothes bought online are usually of lower quality.', 'NG', 'Kaliteden bahsedilmiyor.'],
    ['mc', 'What is the biggest problem with buying clothes online?', ['Price', 'Size', 'Delivery time'], 'B', '“The biggest one is size.”'],
    ['mc', 'Why do returns cause pollution?', ['Clothes are thrown away.', 'Clothes travel in vans.', 'Shops use more plastic bags.'], 'B', '“because the clothes travel back and forth in vans”.'],
    ['gap', 'One website asks for your height and ______.', 'weight', '“enter their height and weight”.'],
    ['gap', 'Websites often have special ______.', 'offers', '“websites often have special offers”.']
  ], { topic: 'Alışveriş' }),

  passage('A2', 'r-a2-twins', 'Twins with Different Lives', `Daniel and David are identical twins. They were born in 1990 in a small town in Wales and they look exactly the same. But their lives are very different.

Daniel always loved sport. At school he played rugby and football, and at eighteen he joined the army. He has travelled to many countries and now works as a fitness instructor in London. He is married and has two daughters.

David was much quieter. He preferred reading and playing the piano. He studied music at university and now teaches the piano in the same town where the twins grew up. He is not married, but he lives with his partner and their cat.

The brothers see each other about four times a year. Daniel says that people still often confuse them. Once, a student of David's saw Daniel in a supermarket and started talking to him about her piano exam!`, [
    ['tf', 'The twins were born in Wales.', 'T', '“born in 1990 in a small town in Wales”.'],
    ['tf', 'David moved to London after university.', 'F', '“now teaches the piano in the same town where the twins grew up”.'],
    ['tf', 'Daniel\'s daughters are also twins.', 'NG', 'Kızlarının ikiz olup olmadığı belirtilmiyor.'],
    ['mc', 'What does Daniel do now?', ['He is a soldier.', 'He is a fitness instructor.', 'He is a rugby player.'], 'B', '“now works as a fitness instructor in London”.'],
    ['mc', 'Why did David\'s student talk to Daniel?', ['She thought he was David.', 'She wanted fitness advice.', 'He was her teacher too.'], 'A', 'İkizleri karıştırdı; Daniel\'i David sandı.'],
    ['gap', 'David studied ______ at university.', 'music', '“He studied music at university”.'],
    ['gap', 'The brothers meet about four times a ______.', 'year', '“about four times a year”.']
  ], { topic: 'İnsanlar' }),

  passage('A2', 'r-a2-camping', 'Our Camping Trip', `Last August my friends and I went camping in the mountains for three days. It was the first time I had slept in a tent.

We took the train to a small village and then walked for four hours to reach the campsite. Our bags were very heavy because we were carrying the tents, sleeping bags and all our food.

The first night was terrible. It was much colder than we expected, and nobody slept well. The next morning, however, the sun came out and the views of the lake were amazing. We went swimming, although the water was freezing, and in the evening we cooked sausages on a small fire.

On the last day it started to rain heavily, so we packed everything quickly and walked back to the village. We were wet and tired, but we all agreed it was a wonderful trip. Next time, I am going to take warmer clothes!`, [
    ['tf', 'The writer had been camping many times before.', 'F', '“It was the first time I had slept in a tent.”'],
    ['tf', 'The group travelled part of the way by train.', 'T', '“We took the train to a small village”.'],
    ['tf', 'The campsite had showers.', 'NG', 'Duşlardan söz edilmiyor.'],
    ['mc', 'Why was the first night terrible?', ['It rained a lot.', 'It was very cold.', 'There were animals near the tent.'], 'B', '“much colder than we expected”.'],
    ['mc', 'Why did they leave quickly on the last day?', ['It started raining.', 'They missed the train.', 'Someone was ill.'], 'A', '“it started to rain heavily, so we packed everything quickly”.'],
    ['gap', 'In the evening they cooked ______ on a fire.', 'sausages', '“we cooked sausages on a small fire”.'],
    ['gap', 'They walked for four ______ to reach the campsite.', 'hours', '“walked for four hours”.']
  ], { topic: 'Doğa' }),

  passage('A2', 'r-a2-honey-bees', 'Bees on the Roof', `In many cities around the world, people are keeping bees on the roofs of buildings. In London alone, there are now more than five thousand beehives.

Bees are very important because they help plants to grow. When they fly from flower to flower, they carry pollen, and this helps the plants make fruit and seeds. Without bees, we would have much less food.

Surprisingly, city bees often produce more honey than country bees. One reason is that city parks and gardens have many different kinds of flowers. In the countryside, farms often grow only one crop, so bees have less choice.

However, some experts are worried. They say that if there are too many hives in one area, there will not be enough flowers for all the bees. They also say that wild bees, which do not live in hives, may lose their food. They suggest that cities should plant more flowers before adding more hives.`, [
    ['tf', 'There are more than five thousand beehives in London.', 'T', '“In London alone, there are now more than five thousand beehives.”'],
    ['tf', 'Country bees usually make more honey than city bees.', 'F', '“city bees often produce more honey than country bees”.'],
    ['tf', 'City honey is more expensive than country honey.', 'NG', 'Fiyat karşılaştırması yok.'],
    ['mc', 'Why do city bees have more choice of food?', ['Cities are warmer.', 'Parks have many kinds of flowers.', 'People give them sugar.'], 'B', '“city parks and gardens have many different kinds of flowers”.'],
    ['mc', 'What do experts suggest?', ['Stopping beekeeping in cities', 'Planting more flowers', 'Moving hives to farms'], 'B', '“cities should plant more flowers before adding more hives”.'],
    ['gap', 'Bees carry ______ from flower to flower.', 'pollen', '“they carry pollen”.'],
    ['gap', 'Many farms grow only one ______.', 'crop', '“farms often grow only one crop”.']
  ], { topic: 'Çevre' }),

  passage('A2', 'r-a2-language-app', 'Learning with an App', `Maya is thirty-four and works as a nurse. Two years ago she decided to learn Spanish because she wanted to talk to some of her patients in their own language.

She did not have time to go to evening classes, so she downloaded a language-learning app on her phone. Every day she practises for fifteen minutes, usually on the bus on her way to work. The app has short lessons with pictures and sound, and it reminds her if she forgets to practise.

After a year, Maya could understand simple conversations, but she found it difficult to speak. So she joined an online group where learners talk to native speakers by video once a week.

Now Maya can have basic conversations with her Spanish-speaking patients. She says they are always happy when she tries to speak their language, even when she makes mistakes. Her next goal is to pass an official exam.`, [
    ['tf', 'Maya started learning Spanish for her job.', 'T', '“she wanted to talk to some of her patients in their own language”.'],
    ['tf', 'Maya went to evening classes.', 'F', '“She did not have time to go to evening classes”.'],
    ['tf', 'The app was free.', 'NG', 'Uygulamanın ücretli mi ücretsiz mi olduğu yazmıyor.'],
    ['mc', 'Where does Maya usually practise with the app?', ['At home', 'At the hospital', 'On the bus'], 'C', '“usually on the bus on her way to work”.'],
    ['mc', 'Why did Maya join an online group?', ['She found speaking difficult.', 'The app stopped working.', 'She wanted to teach Spanish.'], 'A', '“she found it difficult to speak. So she joined an online group”.'],
    ['gap', 'Maya practises for fifteen ______ every day.', 'minutes', '“she practises for fifteen minutes”.'],
    ['gap', 'Maya\'s next goal is to pass an official ______.', 'exam|examination', '“Her next goal is to pass an official exam.”']
  ], { topic: 'Dil öğrenme' }),

  passage('A2', 'r-a2-street-food', 'Street Food in Bangkok', `Bangkok, the capital of Thailand, is famous for its street food. On almost every street you can find small stalls selling noodles, grilled meat, fresh fruit and sweet desserts.

Street food is popular with local people because it is cheap and quick. Many people in Bangkok work long hours and do not have time to cook, so they buy breakfast, lunch or dinner from a stall. A plate of noodles usually costs less than two dollars.

Tourists also love Bangkok's street food. Some of them take special food tours with a guide, who explains the different dishes and helps them choose.

A few years ago, the city government tried to remove stalls from some busy streets because they made the pavements crowded. Many people were unhappy, and the plan was changed. Now stalls are allowed, but they must close on Mondays so that the streets can be cleaned.`, [
    ['tf', 'Local people buy street food because it is cheap and fast.', 'T', '“because it is cheap and quick”.'],
    ['tf', 'A plate of noodles usually costs more than two dollars.', 'F', '“usually costs less than two dollars”.'],
    ['tf', 'Most street food sellers are women.', 'NG', 'Satıcıların cinsiyetinden bahsedilmiyor.'],
    ['mc', 'What does a food tour guide do?', ['Cooks the food', 'Explains the dishes', 'Cleans the streets'], 'B', '“who explains the different dishes and helps them choose”.'],
    ['mc', 'Why must stalls close on Mondays?', ['So the streets can be cleaned', 'Because there are no tourists', 'Because it is a holiday'], 'A', '“so that the streets can be cleaned”.'],
    ['gap', 'The government thought the stalls made the ______ crowded.', 'pavements|sidewalks', '“they made the pavements crowded”.'],
    ['gap', 'Many people in Bangkok work long ______.', 'hours', '“work long hours”.']
  ], { topic: 'Yemek kültürü' }),

  passage('A2', 'r-a2-email-hotel', 'An Email to a Hotel', `Dear Sir or Madam,

I stayed at your hotel from 3rd to 6th March with my husband. I am writing because I think I left my phone charger in Room 214.

I remember using it on the last night. It was plugged in next to the bed, on the left side. It is white and has a long cable. I know it is not very expensive, but it is a special charger for my old camera too, and it is difficult to buy a new one.

If you find it, could you please post it to my home address? I am happy to pay for the postage. My address is 18 Elm Grove, Bristol, BS6 7TR.

I would also like to say that we really enjoyed our stay. The staff were very helpful, and the breakfast was excellent.

Thank you for your help.

Yours faithfully,
Claire Morton`, [
    ['tf', 'Claire stayed at the hotel for three nights.', 'T', '3–6 Mart arası → üç gece.'],
    ['tf', 'The charger is very expensive.', 'F', '“I know it is not very expensive”.'],
    ['tf', 'Claire is going to visit the hotel again in April.', 'NG', 'Nisan\'da tekrar gelme planı yok.'],
    ['mc', 'Why does Claire want the charger back?', ['It was a present.', 'It also works with her camera.', 'It is new.'], 'B', '“it is a special charger for my old camera too”.'],
    ['mc', 'What does Claire offer to do?', ['Collect the charger herself', 'Pay for the postage', 'Pay for a new charger'], 'B', '“I am happy to pay for the postage”.'],
    ['gap', 'The charger is white and has a long ______.', 'cable', '“It is white and has a long cable.”'],
    ['gap', 'Claire says the ______ was excellent.', 'breakfast', '“the breakfast was excellent”.']
  ], { topic: 'Resmî e-posta' }),

  passage('A2', 'r-a2-marathon', 'Running My First Marathon', `Last April, at the age of fifty-two, I ran my first marathon. Two years before, I could not run for more than five minutes without stopping.

It all started when my doctor told me I needed to lose weight. I began by walking every evening, and after a few months I started to run slowly. A friend from work, who had run many races, gave me a training plan.

Training for a marathon takes a lot of time. In the last three months, I ran four times a week, and on Sundays I did a long run of up to thirty kilometres. I also changed my diet and stopped eating so much sugar.

On the day of the race, I felt excited and nervous. The first thirty kilometres were fine, but the last twelve were very hard. My legs hurt and I wanted to stop. But crowds of people were cheering, and I finished in four hours and fifty minutes. I have already signed up for my next race.`, [
    ['tf', 'The writer\'s doctor told him to lose weight.', 'T', '“my doctor told me I needed to lose weight”.'],
    ['tf', 'The writer began training by running fast.', 'F', 'Önce yürüyüşle başladı, sonra “run slowly”.'],
    ['tf', 'The writer\'s friend ran the marathon with him.', 'NG', 'Arkadaşının yarışta koşup koşmadığı yazmıyor.'],
    ['mc', 'How often did he train in the last three months?', ['Twice a week', 'Four times a week', 'Every day'], 'B', '“I ran four times a week”.'],
    ['mc', 'Which part of the race was the most difficult?', ['The start', 'The first thirty kilometres', 'The last twelve kilometres'], 'C', '“the last twelve were very hard”.'],
    ['gap', 'He stopped eating so much ______.', 'sugar', '“stopped eating so much sugar”.'],
    ['gap', 'He finished the race in four hours and fifty ______.', 'minutes', '“four hours and fifty minutes”.']
  ], { topic: 'Spor' }),

  passage('A2', 'r-a2-school-uniform', 'Should Students Wear Uniforms?', `In many countries, such as Japan and the UK, most students wear a school uniform. In other countries, like the USA and Sweden, students can usually wear what they like.

People who support uniforms say they make life easier. Students do not need to decide what to wear every morning, and parents do not have to buy lots of fashionable clothes. Some teachers believe uniforms also help students feel part of the school and reduce bullying, because nobody is laughed at for wearing cheap clothes.

However, other people disagree. They say uniforms can be expensive, especially when schools ask parents to buy them from one special shop. Many students also say uniforms are uncomfortable and stop them from showing their personality.

A school in Scotland recently asked its students to design a new uniform. The students chose comfortable trousers, a sweatshirt with the school logo and trainers instead of formal shoes.`, [
    ['tf', 'Students in Sweden usually wear a uniform.', 'F', 'İsveç\'te öğrenciler genellikle istediklerini giyiyor.'],
    ['tf', 'Some teachers think uniforms can reduce bullying.', 'T', '“Some teachers believe uniforms … reduce bullying”.'],
    ['tf', 'Uniforms in Japan are more expensive than in the UK.', 'NG', 'Ülkeler arası fiyat karşılaştırması yok.'],
    ['mc', 'Why can uniforms be expensive?', ['They are made of good material.', 'Parents must buy them from one shop.', 'Students need many of them.'], 'B', '“when schools ask parents to buy them from one special shop”.'],
    ['mc', 'What did the students in Scotland choose?', ['Formal shoes', 'Trainers', 'A jacket and tie'], 'B', '“trainers instead of formal shoes”.'],
    ['gap', 'Many students say uniforms stop them showing their ______.', 'personality', '“stop them from showing their personality”.'],
    ['gap', 'The new sweatshirt has the school ______ on it.', 'logo', '“a sweatshirt with the school logo”.']
  ], { topic: 'Eğitim' }),

  passage('A2', 'r-a2-phone-free', 'A Week Without My Phone', `Last month, our teacher asked the class to try living without a smartphone for one week. Most of us thought it would be impossible, but twenty out of twenty-eight students agreed to try.

The first two days were very hard for me. I kept reaching for my phone and felt that I was missing important messages. I also didn't know what time it was, so I had to borrow my grandfather's old watch!

By the third day, things got easier. I started reading a novel in the evenings and I went to bed earlier. I also talked more with my family at dinner. My mum said it was like having a different daughter.

At the end of the week, we wrote about our experience. Most students said they slept better and felt less stressed. I now leave my phone in the kitchen when I go to bed, and I only check messages twice a day.`, [
    ['tf', 'All the students in the class agreed to try the experiment.', 'F', '“twenty out of twenty-eight students agreed”.'],
    ['tf', 'The writer found the first days difficult.', 'T', '“The first two days were very hard for me.”'],
    ['tf', 'The teacher also stopped using her phone.', 'NG', 'Öğretmenin de telefon bırakıp bırakmadığı belirtilmiyor.'],
    ['mc', 'Why did the writer borrow a watch?', ['To know the time', 'As a present', 'For a school test'], 'A', '“I didn\'t know what time it was”.'],
    ['mc', 'What does the writer do now?', ['She has no phone.', 'She leaves her phone in the kitchen at night.', 'She checks messages every hour.'], 'B', '“I now leave my phone in the kitchen when I go to bed”.'],
    ['gap', 'In the evenings the writer started reading a ______.', 'novel|book', '“I started reading a novel in the evenings”.'],
    ['gap', 'Most students said they felt less ______.', 'stressed', '“felt less stressed”.']
  ], { topic: 'Teknoloji' }),

  passage('A2', 'r-a2-recycling-town', 'A Town That Recycles Everything', `Kamikatsu is a small town in the mountains of Japan, with fewer than two thousand people. It is famous because almost no rubbish from the town goes to landfill.

In 2003, the town decided that it wanted to become "zero waste". There is no rubbish collection from homes. Instead, people take their own rubbish to a recycling centre, where they separate it into forty-five different groups — for example, paper, glass bottles, metal cans and plastic.

At first many people complained because it took a lot of time. But slowly, separating rubbish became a normal part of life. Today the town recycles about eighty per cent of its waste.

The recycling centre also has a free shop. People can leave things they don't need, such as clothes, toys or plates, and anyone can take them for free. There is also a workshop where old kimonos are made into new bags and teddy bears.`, [
    ['tf', 'Kamikatsu has more than two thousand people.', 'F', '“fewer than two thousand people”.'],
    ['tf', 'Rubbish is not collected from people\'s homes.', 'T', '“There is no rubbish collection from homes.”'],
    ['tf', 'The town has won international prizes for recycling.', 'NG', 'Ödüllerden söz edilmiyor.'],
    ['mc', 'How did people feel about the system at first?', ['Many people complained.', 'Everyone was happy.', 'Nobody understood it.'], 'A', '“At first many people complained”.'],
    ['mc', 'What can people do at the free shop?', ['Buy cheap food', 'Leave and take used things', 'Sell old clothes'], 'B', '“People can leave things … anyone can take them for free.”'],
    ['gap', 'People separate rubbish into forty-five different ______.', 'groups|categories', '“into forty-five different groups”.'],
    ['gap', 'Old kimonos are made into bags and teddy ______.', 'bears', '“made into new bags and teddy bears”.']
  ], { topic: 'Çevre' }),

  passage('A2', 'r-a2-grandmother', 'My Grandmother\'s Childhood', `My grandmother, Fatma, was born in 1948 in a village in central Turkey. Last week I asked her what life was like when she was a child.

She told me that her family had no electricity until she was ten years old. In the evenings they used oil lamps, and she did her homework by their light. There was no running water in the house either, so every morning she and her sister carried water from the village fountain.

School was a forty-minute walk away. In winter the snow was sometimes so deep that the children could not go to school for several days. Her favourite subject was geography, because she dreamed of seeing other countries.

She married at twenty and moved to Ankara with my grandfather. She has now visited eleven countries, and she says her favourite was Japan. She still loves looking at maps.`, [
    ['tf', 'Fatma\'s family got electricity when she was ten.', 'T', '“no electricity until she was ten years old”.'],
    ['tf', 'Fatma\'s house had running water.', 'F', '“There was no running water in the house either”.'],
    ['tf', 'Fatma\'s sister also moved to Ankara.', 'NG', 'Kız kardeşinin Ankara\'ya taşınıp taşınmadığı yazmıyor.'],
    ['mc', 'Why did children sometimes miss school in winter?', ['The school was closed for holidays.', 'There was too much snow.', 'They had to carry water.'], 'B', '“the snow was sometimes so deep that the children could not go to school”.'],
    ['mc', 'Which country did Fatma like best?', ['Turkey', 'Japan', 'Italy'], 'B', '“her favourite was Japan”.'],
    ['gap', 'In the evenings the family used oil ______.', 'lamps', '“they used oil lamps”.'],
    ['gap', 'Fatma\'s favourite subject was ______.', 'geography', '“Her favourite subject was geography”.']
  ], { topic: 'Geçmiş' }),

  passage('A2', 'r-a2-noise', 'Noisy Neighbours', `Noise from neighbours is one of the most common problems for people living in flats. In a recent survey in one European city, almost one in three people said that noise from other flats had made them angry in the last year.

The most common complaints were loud music, dogs barking and people walking in hard shoes on wooden floors. Noise at night was the biggest problem, because it stopped people from sleeping.

Experts say the best thing to do is to talk to your neighbour politely. Often, people do not know that they are making too much noise. It can also help to write a friendly note.

If this does not work, you can contact the building manager or the local council. In some cities, there are rules that say people must be quiet between eleven at night and seven in the morning. People who break these rules can be asked to pay a fine.`, [
    ['tf', 'About a third of people in the survey had been angry about noise.', 'T', '“almost one in three people”.'],
    ['tf', 'Daytime noise was the biggest problem.', 'F', '“Noise at night was the biggest problem”.'],
    ['tf', 'Most noisy neighbours are young people.', 'NG', 'Yaş bilgisi yok.'],
    ['mc', 'What do experts say you should do first?', ['Call the police', 'Talk to your neighbour politely', 'Move to another flat'], 'B', '“the best thing to do is to talk to your neighbour politely”.'],
    ['mc', 'Why is talking often helpful?', ['Neighbours may not know they are noisy.', 'Neighbours are afraid of fines.', 'The council will help.'], 'A', '“Often, people do not know that they are making too much noise.”'],
    ['gap', 'People who break the rules can be asked to pay a ______.', 'fine', '“can be asked to pay a fine”.'],
    ['gap', 'Hard shoes on wooden ______ can be noisy.', 'floors', '“walking in hard shoes on wooden floors”.']
  ], { topic: 'Toplum' }),

  passage('A2', 'r-a2-chocolate', 'A Short History of Chocolate', `Chocolate comes from the seeds of the cacao tree, which grows in hot, wet countries near the equator. People in Central America were using cacao more than three thousand years ago.

The Maya and Aztec people did not eat chocolate as we do today. They made a bitter drink by mixing crushed cacao seeds with water, chilli and spices. Cacao seeds were so valuable that the Aztecs used them as money.

In the sixteenth century, Spanish explorers took cacao back to Europe. The Spanish added sugar to make the drink sweeter, and it became very popular with rich people.

The first chocolate bar was made in England in 1847. Later, in Switzerland, a man called Daniel Peter had the idea of adding milk, and milk chocolate was born. Today, most of the world's cacao comes from West Africa, especially Ivory Coast and Ghana.`, [
    ['tf', 'Cacao trees grow in cold countries.', 'F', '“grows in hot, wet countries near the equator”.'],
    ['tf', 'The Aztecs used cacao seeds as money.', 'T', '“the Aztecs used them as money”.'],
    ['tf', 'The Maya ate chocolate bars.', 'F', '“did not eat chocolate as we do today. They made a bitter drink”; ilk çikolata tableti 1847\'de yapıldı.'],
    ['mc', 'What did the Spanish add to the cacao drink?', ['Milk', 'Sugar', 'Chilli'], 'B', '“The Spanish added sugar”.'],
    ['mc', 'Where does most cacao come from today?', ['Central America', 'Switzerland', 'West Africa'], 'C', '“most of the world\'s cacao comes from West Africa”.'],
    ['gap', 'The first chocolate bar was made in ______.', 'England|1847', '“The first chocolate bar was made in England in 1847.”'],
    ['gap', 'Daniel Peter added ______ to chocolate.', 'milk', '“had the idea of adding milk”.']
  ], { topic: 'Tarih' })
];
