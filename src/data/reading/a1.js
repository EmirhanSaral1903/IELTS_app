/* A1 · Başlangıç okuma — 20 kısa metin (≈100–130 kelime, 6 soru) */
import { passage } from './build.js';

export const READ_A1 = [
  passage('A1', 'r-a1-my-family', 'My Family', `My name is Sara and I am twelve years old. I live in a small flat in Lisbon with my mother, my father and my little brother, Tom. Tom is six. He likes cars and he has got about fifty toy cars in his bedroom.

My mother is a nurse. She works at a big hospital in the city centre. My father is a cook in a restaurant. He gets home very late, so we usually have dinner without him.

On Sundays we all have lunch at my grandmother's house. She lives near the sea. After lunch, my father and Tom play football on the beach, and I read a book with my grandmother.`, [
    ['tf', 'Sara lives in a house with a garden.', 'F', '“I live in a small flat” → ev değil, küçük bir daire.'],
    ['tf', 'Sara\'s father works in a restaurant.', 'T', '“My father is a cook in a restaurant.”'],
    ['tf', 'Sara\'s grandmother has a dog.', 'NG', 'Metinde köpekten hiç bahsedilmiyor.'],
    ['mc', 'Why does the family often have dinner without the father?', ['He works at a hospital.', 'He comes home late.', 'He eats at his mother\'s house.'], 'B', '“He gets home very late, so we usually have dinner without him.”'],
    ['mc', 'What does Sara do on Sunday afternoons?', ['She plays football.', 'She swims in the sea.', 'She reads with her grandmother.'], 'C', '“I read a book with my grandmother.”'],
    ['gap', 'Tom has got about fifty toy ______.', 'cars', '“he has got about fifty toy cars”.']
  ], { topic: 'Aile' }),

  passage('A1', 'r-a1-school-day', 'A Day at School', `Ben goes to Green Hill School. School starts at half past eight, but Ben always arrives at eight o'clock because he wants to talk to his friends before lessons.

He has six lessons every day. His favourite subject is science because the teacher, Mr Clark, is very funny and they do a lot of experiments. Ben doesn't like history very much. He thinks it is difficult to remember all the dates.

At twelve o'clock the students have lunch in the canteen. Ben usually eats pasta and an apple. After school, on Tuesdays and Thursdays, he goes to the chess club. School finishes at half past three.`, [
    ['tf', 'Lessons begin at eight o\'clock.', 'F', '“School starts at half past eight” → 8.30\'da başlıyor; Ben 8\'de geliyor.'],
    ['tf', 'Ben thinks history is difficult.', 'T', '“He thinks it is difficult to remember all the dates.”'],
    ['tf', 'Mr Clark is also the chess club teacher.', 'NG', 'Satranç kulübünün öğretmeni belirtilmiyor.'],
    ['mc', 'Why does Ben like science?', ['It is easy.', 'The teacher is funny.', 'His friends are in the class.'], 'B', '“the teacher, Mr Clark, is very funny”.'],
    ['mc', 'When does Ben go to the chess club?', ['Every day after school', 'On Tuesdays and Thursdays', 'At lunchtime'], 'B', '“on Tuesdays and Thursdays, he goes to the chess club”.'],
    ['gap', 'At lunch Ben usually eats pasta and an ______.', 'apple', '“Ben usually eats pasta and an apple.”']
  ], { topic: 'Okul' }),

  passage('A1', 'r-a1-new-flat', 'Our New Flat', `Last month my family moved to a new flat. It is on the fifth floor of a tall building, and there is a lift, so we don't need to use the stairs.

The flat has two bedrooms, a living room, a kitchen and a bathroom. My sister and I share a bedroom. It is small, but it has a big window and we can see the river from it.

The kitchen is my favourite room. It is bright and modern, and there is a table where we have breakfast together. The only problem is the noise. There is a busy road behind the building, and the cars are loud in the morning.`, [
    ['tf', 'The flat is on the fifth floor.', 'T', '“It is on the fifth floor of a tall building.”'],
    ['tf', 'The writer has a bedroom of her own.', 'F', '“My sister and I share a bedroom” → odayı paylaşıyor.'],
    ['tf', 'The family paid a lot of money for the flat.', 'NG', 'Fiyattan bahsedilmiyor.'],
    ['mc', 'What can the writer see from her bedroom window?', ['A park', 'The river', 'A busy road'], 'B', '“we can see the river from it”.'],
    ['mc', 'What is the problem with the new flat?', ['It is too small.', 'There is no lift.', 'It is noisy.'], 'C', '“The only problem is the noise.”'],
    ['gap', 'The family has breakfast together in the ______.', 'kitchen', '“there is a table where we have breakfast together” (mutfakta).']
  ], { topic: 'Ev' }),

  passage('A1', 'r-a1-weekend', 'Anna\'s Weekend', `Anna works in an office from Monday to Friday, so she loves the weekend. On Saturday morning she gets up late, at about ten o'clock. Then she goes to the gym for an hour.

In the afternoon she usually meets her friend Lucy in town. They go shopping or they see a film at the cinema. In the evening Anna cooks dinner at home and watches television.

Sunday is a quiet day. Anna visits her parents, who live in a village thirty kilometres away. She goes there by train. Her mother always makes a chocolate cake, and Anna takes a piece home for Monday.`, [
    ['tf', 'Anna works at the weekend.', 'F', '“works in an office from Monday to Friday” → hafta sonu çalışmıyor.'],
    ['tf', 'Anna goes to the gym on Saturday morning.', 'T', '“Then she goes to the gym for an hour.”'],
    ['tf', 'Lucy works in the same office as Anna.', 'NG', 'Lucy\'nin nerede çalıştığı yazmıyor.'],
    ['mc', 'How does Anna travel to her parents\' village?', ['By car', 'By bus', 'By train'], 'C', '“She goes there by train.”'],
    ['mc', 'What does Anna do on Saturday evening?', ['She cooks and watches TV.', 'She goes to the cinema.', 'She visits her parents.'], 'A', '“In the evening Anna cooks dinner at home and watches television.”'],
    ['gap', 'Anna\'s mother always makes a chocolate ______.', 'cake', '“Her mother always makes a chocolate cake.”']
  ], { topic: 'Günlük yaşam' }),

  passage('A1', 'r-a1-zoo', 'A Trip to the Zoo', `Yesterday our class went to the city zoo. We travelled there by bus and arrived at ten o'clock. Our teacher, Mrs Patel, gave everyone a map.

First we saw the lions. They were asleep under a tree, so they weren't very exciting. Then we went to see the monkeys. They were very active and one monkey took a hat from a boy in my class! Everybody laughed.

At one o'clock we had a picnic near the lake. In the afternoon a zoo keeper talked to us about elephants. She said an adult elephant eats about 150 kilograms of food every day. We went home at three, tired but happy.`, [
    ['tf', 'The class went to the zoo by bus.', 'T', '“We travelled there by bus.”'],
    ['tf', 'The lions were very active.', 'F', '“They were asleep under a tree” → uyuyorlardı.'],
    ['tf', 'The students saw a baby elephant.', 'NG', 'Yavru filden söz edilmiyor; sadece yetişkin filin ne yediği anlatılıyor.'],
    ['mc', 'What did a monkey do?', ['It ate a sandwich.', 'It took a boy\'s hat.', 'It jumped into the lake.'], 'B', '“one monkey took a hat from a boy in my class”.'],
    ['mc', 'Who talked about elephants?', ['Mrs Patel', 'A zoo keeper', 'A boy in the class'], 'B', '“a zoo keeper talked to us about elephants”.'],
    ['gap', 'The students had a picnic near the ______.', 'lake', '“we had a picnic near the lake”.']
  ], { topic: 'Gezi' }),

  passage('A1', 'r-a1-weather', 'Weather in My Town', `I live in a town in the north of Scotland. The weather here changes a lot. In winter it is very cold and dark. The sun comes up at about nine in the morning and goes down at half past three in the afternoon.

It often rains, and sometimes it snows in January and February. People wear warm coats, hats and boots.

Summer is very different. The days are long and it is light until eleven o'clock at night. It is not usually hot, but it is warm and sunny on some days. My favourite month is June because I can play outside with my friends after dinner.`, [
    ['tf', 'In winter the sun goes down in the afternoon.', 'T', '“goes down at half past three in the afternoon”.'],
    ['tf', 'It snows every month in winter.', 'F', '“sometimes it snows in January and February” → her ay değil, bazen.'],
    ['tf', 'The writer goes swimming in the sea in summer.', 'NG', 'Denizde yüzmekten bahsedilmiyor.'],
    ['mc', 'What is summer like in the writer\'s town?', ['Very hot', 'Warm with long days', 'Cold and dark'], 'B', '“The days are long … it is warm and sunny on some days.”'],
    ['mc', 'Why does the writer like June?', ['It is the hottest month.', 'There is no school.', 'She can play outside after dinner.'], 'C', '“I can play outside with my friends after dinner.”'],
    ['gap', 'In winter people wear warm coats, hats and ______.', 'boots', '“People wear warm coats, hats and boots.”']
  ], { topic: 'Hava durumu' }),

  passage('A1', 'r-a1-pet', 'My Dog, Max', `I have got a dog called Max. He is three years old and he is brown and white. Max is very friendly and he loves people, but he doesn't like cats!

Every morning before school I take Max for a walk in the park. We walk for about twenty minutes. In the evening my father walks him again.

Max eats twice a day, in the morning and in the evening. His favourite food is chicken. He sleeps in a basket in the kitchen, but sometimes he gets on my bed when my mother isn't looking. Once a year we take him to the vet for a check-up.`, [
    ['tf', 'Max is three years old.', 'T', '“He is three years old.”'],
    ['tf', 'Max likes cats.', 'F', '“he doesn\'t like cats”.'],
    ['tf', 'Max cost a lot of money.', 'NG', 'Köpeğin fiyatından bahsedilmiyor.'],
    ['mc', 'Who walks Max in the evening?', ['The writer', 'The writer\'s father', 'The writer\'s mother'], 'B', '“In the evening my father walks him again.”'],
    ['mc', 'Where does Max usually sleep?', ['On the writer\'s bed', 'In the garden', 'In the kitchen'], 'C', '“He sleeps in a basket in the kitchen.”'],
    ['gap', 'Max\'s favourite food is ______.', 'chicken', '“His favourite food is chicken.”']
  ], { topic: 'Hayvanlar' }),

  passage('A1', 'r-a1-cafe', 'Mario\'s Café', `Mario's Café is a small café on King Street, next to the post office. It opens at seven in the morning and closes at six in the evening. It is closed on Sundays.

The café is famous for its coffee and its sandwiches. A cup of coffee costs £2 and a sandwich costs £4. There are also soups in winter and salads in summer.

Mario is from Italy, and he opened the café ten years ago. His daughter, Gina, works there too. She makes all the cakes. Students from the college near the café often come in the afternoon because there is free wi-fi.`, [
    ['tf', 'The café is open every day of the week.', 'F', '“It is closed on Sundays.”'],
    ['tf', 'A sandwich costs more than a coffee.', 'T', 'Kahve £2, sandviç £4.'],
    ['tf', 'Mario was a cook in a hotel before he opened the café.', 'NG', 'Mario\'nun önceki işi belirtilmiyor.'],
    ['mc', 'Who makes the cakes?', ['Mario', 'Gina', 'A student'], 'B', '“She (Gina) makes all the cakes.”'],
    ['mc', 'Why do students like the café?', ['It is cheap.', 'It has free wi-fi.', 'It is next to the college.'], 'B', '“because there is free wi-fi”.'],
    ['gap', 'The café is next to the post ______.', 'office', '“next to the post office”.']
  ], { topic: 'Şehir' }),

  passage('A1', 'r-a1-birthday', 'A Birthday Party', `Dear Leo,

I'm having a birthday party on Saturday 14th May and I would like you to come! I'm going to be eleven. The party starts at three o'clock and finishes at six.

It is at my house, 22 Park Road. We are going to play games in the garden, and my uncle is going to bring his music speakers. My mother is making pizza and a big birthday cake.

Please don't bring a present. I just want my friends to be there. Can you tell me by Wednesday if you can come? My phone number is 0791 554 210.

See you soon,
Jake`, [
    ['tf', 'Jake is going to be eleven years old.', 'T', '“I\'m going to be eleven.”'],
    ['tf', 'The party is at a restaurant.', 'F', '“It is at my house, 22 Park Road.”'],
    ['tf', 'Leo and Jake are in the same class.', 'NG', 'Aynı sınıfta oldukları söylenmiyor.'],
    ['mc', 'How long is the party?', ['Two hours', 'Three hours', 'Four hours'], 'B', 'Saat 3\'te başlıyor, 6\'da bitiyor → üç saat.'],
    ['mc', 'What does Jake ask Leo to do?', ['Bring a present', 'Bring some music', 'Reply by Wednesday'], 'C', '“Can you tell me by Wednesday if you can come?”'],
    ['gap', 'Jake\'s uncle is going to bring his music ______.', 'speakers', '“my uncle is going to bring his music speakers”.']
  ], { topic: 'Davet' }),

  passage('A1', 'r-a1-library', 'The Town Library', `The town library is in a new building in the main square. It is open from Tuesday to Saturday, from nine in the morning to seven in the evening.

You can borrow up to six books for three weeks. It is free for everyone who lives in the town. You only need a library card. To get a card, bring a photo and a letter with your address.

The library also has twelve computers. You can use them for one hour a day. On Saturday mornings there is a story time for small children, and on Thursday evenings there is an English conversation club for adults.`, [
    ['tf', 'The library is open on Mondays.', 'F', '“open from Tuesday to Saturday” → pazartesi kapalı.'],
    ['tf', 'People from the town do not pay to borrow books.', 'T', '“It is free for everyone who lives in the town.”'],
    ['tf', 'The library has a café.', 'NG', 'Kafeden bahsedilmiyor.'],
    ['mc', 'How long can you keep a book?', ['One week', 'Three weeks', 'Six weeks'], 'B', '“borrow up to six books for three weeks”.'],
    ['mc', 'When is the English conversation club?', ['On Saturday mornings', 'On Tuesday afternoons', 'On Thursday evenings'], 'C', '“on Thursday evenings there is an English conversation club”.'],
    ['gap', 'To get a library card you need a photo and a ______ with your address.', 'letter', '“bring a photo and a letter with your address”.']
  ], { topic: 'Şehir hizmetleri' }),

  passage('A1', 'r-a1-farmer', 'A Day on the Farm', `Tom is a farmer. He lives on a farm with his wife, Kate, and their two children. They have forty cows, some chickens and three horses.

Tom's day starts very early. He gets up at five o'clock and milks the cows. Then he has a big breakfast with his family. After breakfast the children go to school by bus and Kate works in the farm shop. The shop sells milk, eggs and cheese.

In the afternoon Tom works in the fields. In summer he works until nine o'clock in the evening. He is often very tired, but he loves his job because he works outside.`, [
    ['tf', 'Tom and Kate have three children.', 'F', '“their two children” → iki çocuk.'],
    ['tf', 'Tom milks the cows before breakfast.', 'T', '“gets up at five o\'clock and milks the cows. Then he has a big breakfast”.'],
    ['tf', 'The children help on the farm at the weekend.', 'NG', 'Hafta sonu yardımından bahsedilmiyor.'],
    ['mc', 'What does Kate do after breakfast?', ['She works in the farm shop.', 'She takes the children to school.', 'She works in the fields.'], 'A', '“Kate works in the farm shop”.'],
    ['mc', 'Why does Tom love his job?', ['He gets a lot of money.', 'He works outside.', 'He finishes early.'], 'B', '“because he works outside”.'],
    ['gap', 'The farm shop sells milk, eggs and ______.', 'cheese', '“The shop sells milk, eggs and cheese.”']
  ], { topic: 'Meslekler' }),

  passage('A1', 'r-a1-sports-centre', 'Riverside Sports Centre', `Riverside Sports Centre is a great place for all the family. We have a swimming pool, a gym, two tennis courts and a big sports hall.

The swimming pool is open every day from six in the morning to ten at night. Children under eight must swim with an adult. Swimming lessons for children are on Saturday mornings.

The gym is for people over sixteen. A month in the gym costs £25. You can play tennis for £8 an hour, and you can borrow rackets at the reception for free. There is a café on the first floor where you can buy drinks and healthy snacks.`, [
    ['tf', 'The pool is open seven days a week.', 'T', '“open every day”.'],
    ['tf', 'A seven-year-old child can swim alone.', 'F', '“Children under eight must swim with an adult.”'],
    ['tf', 'The tennis courts are inside the building.', 'NG', 'Kortların kapalı mı açık mı olduğu yazmıyor.'],
    ['mc', 'How much does it cost to play tennis for two hours?', ['£8', '£16', '£25'], 'B', 'Saati £8 → iki saat £16.'],
    ['mc', 'Where is the café?', ['Next to the pool', 'On the first floor', 'In the sports hall'], 'B', '“There is a café on the first floor”.'],
    ['gap', 'You can borrow tennis ______ at the reception.', 'rackets', '“you can borrow rackets at the reception for free”.']
  ], { topic: 'Spor' }),

  passage('A1', 'r-a1-holiday-postcard', 'A Postcard from Spain', `Hi Emma,

We're having a great time in Spain! We're staying in a small hotel in Valencia. Our room is on the third floor and we can see the beach from the balcony.

The weather is hot and sunny every day. In the mornings we swim in the sea, and in the afternoons we visit the old town. Yesterday we went to a big market and I bought a blue bag for you!

The food is delicious. I love paella, a Spanish rice dish. Dad doesn't like it, so he eats fish every day. We come home next Friday.

Love,
Maria`, [
    ['tf', 'Maria\'s family is staying in a big hotel.', 'F', '“a small hotel” → küçük otel.'],
    ['tf', 'Maria bought a present for Emma.', 'T', '“I bought a blue bag for you!”'],
    ['tf', 'Maria\'s mother loves paella too.', 'NG', 'Annenin paella hakkındaki görüşü verilmiyor; yalnızca Maria\'nın sevdiği, babasının sevmediği yazıyor.'],
    ['mc', 'What do they do in the afternoons?', ['Swim in the sea', 'Visit the old town', 'Go to the market'], 'B', '“in the afternoons we visit the old town”.'],
    ['mc', 'What does Maria\'s father eat every day?', ['Paella', 'Rice', 'Fish'], 'C', '“he eats fish every day”.'],
    ['gap', 'From the balcony they can see the ______.', 'beach', '“we can see the beach from the balcony”.']
  ], { topic: 'Tatil' }),

  passage('A1', 'r-a1-bus-driver', 'Life of a Bus Driver', `Paul is a bus driver in Manchester. He drives the number 42 bus from the city centre to the airport. The journey takes about fifty minutes.

Paul works five days a week, but his hours change. Some weeks he starts at six in the morning, and other weeks he finishes at midnight. He likes the early mornings because the roads are quiet.

He says the best part of his job is the people. Many passengers say hello and thank him. The worst part is the traffic in the evening. Paul has been a bus driver for twelve years, and before that he was a taxi driver.`, [
    ['tf', 'The journey to the airport takes nearly an hour.', 'T', '“about fifty minutes” → bir saate yakın.'],
    ['tf', 'Paul always starts work at the same time.', 'F', '“his hours change”.'],
    ['tf', 'Paul lives near the airport.', 'NG', 'Nerede yaşadığı söylenmiyor.'],
    ['mc', 'Why does Paul like early mornings?', ['He gets more money.', 'The roads are quiet.', 'There are more passengers.'], 'B', '“because the roads are quiet”.'],
    ['mc', 'What was Paul\'s job before?', ['Bus driver', 'Pilot', 'Taxi driver'], 'C', '“before that he was a taxi driver”.'],
    ['gap', 'The worst part of Paul\'s job is the evening ______.', 'traffic', '“The worst part is the traffic in the evening.”']
  ], { topic: 'Meslekler' }),

  passage('A1', 'r-a1-supermarket', 'A Shopping List', `Every Friday after work, Helen goes to the supermarket near her house. She always takes a shopping list because she doesn't want to forget anything.

This week her list is: bread, milk, six eggs, rice, tomatoes, onions and some chicken. She also needs washing-up liquid. Her son, Daniel, wants biscuits, but Helen says they are not on the list!

The supermarket is very busy on Friday evenings, so Helen usually goes at about half past five. She pays with her card. Then she carries the bags home because she doesn't have a car. It takes about ten minutes to walk.`, [
    ['tf', 'Helen goes shopping on Friday mornings.', 'F', '“Every Friday after work” → iş çıkışı, akşam.'],
    ['tf', 'Helen does not have a car.', 'T', '“she doesn\'t have a car”.'],
    ['tf', 'Daniel is ten years old.', 'NG', 'Daniel\'in yaşı verilmiyor.'],
    ['mc', 'Why does Helen take a shopping list?', ['The supermarket is busy.', 'She doesn\'t want to forget things.', 'Her son asks her to.'], 'B', '“she doesn\'t want to forget anything”.'],
    ['mc', 'How does Helen pay?', ['With cash', 'With her card', 'With her phone'], 'B', '“She pays with her card.”'],
    ['gap', 'Helen needs six ______.', 'eggs', 'Listede “six eggs” var.']
  ], { topic: 'Alışveriş' }),

  passage('A1', 'r-a1-healthy', 'Healthy Habits', `Doctors say there are some easy things we can do every day to stay healthy.

First, drink a lot of water — about two litres a day. Second, eat five portions of fruit and vegetables every day. An apple, a banana or a small salad is one portion.

Third, move your body. Walk for thirty minutes a day, or ride a bike. You don't need to go to a gym. Fourth, sleep well. Most adults need seven to nine hours of sleep every night, and children need more.

Finally, turn off your phone one hour before bed. The light from the screen can make it difficult to sleep.`, [
    ['tf', 'Doctors say we should drink about two litres of water a day.', 'T', '“about two litres a day”.'],
    ['tf', 'You need to go to a gym to be healthy.', 'F', '“You don\'t need to go to a gym.”'],
    ['tf', 'Coffee is bad for your sleep.', 'NG', 'Kahveden bahsedilmiyor.'],
    ['mc', 'Which is one portion of fruit or vegetables?', ['A banana', 'Two litres of water', 'Five apples'], 'A', '“An apple, a banana or a small salad is one portion.”'],
    ['mc', 'Why should we turn off our phones before bed?', ['They are expensive.', 'The light makes it hard to sleep.', 'They make noise.'], 'B', '“The light from the screen can make it difficult to sleep.”'],
    ['gap', 'Most adults need seven to nine hours of ______ every night.', 'sleep', '“Most adults need seven to nine hours of sleep”.']
  ], { topic: 'Sağlık' }),

  passage('A1', 'r-a1-new-friend', 'A New Student', `There is a new student in my class. Her name is Yuki and she is from Japan. Her family moved to Canada because her father has a new job here.

Yuki speaks Japanese and English. Her English is very good, but she says Canadian people speak very fast. She sits next to me in maths and we help each other. She is very good at maths, and I am good at English.

Yuki likes drawing and she wants to be an artist. At the weekend she showed me her pictures. They are beautiful! Next Saturday I am going to teach her to skate on the frozen lake near my house.`, [
    ['tf', 'Yuki came to Canada because of her father\'s job.', 'T', '“because her father has a new job here”.'],
    ['tf', 'Yuki finds it easy to understand Canadian people.', 'F', '“she says Canadian people speak very fast”.'],
    ['tf', 'Yuki has a brother.', 'NG', 'Kardeşinden söz edilmiyor.'],
    ['mc', 'What is Yuki good at?', ['English', 'Maths', 'Skating'], 'B', '“She is very good at maths.”'],
    ['mc', 'What job does Yuki want?', ['Teacher', 'Artist', 'Doctor'], 'B', '“she wants to be an artist”.'],
    ['gap', 'Next Saturday the writer will teach Yuki to ______.', 'skate', '“I am going to teach her to skate”.']
  ], { topic: 'Arkadaşlık' }),

  passage('A1', 'r-a1-park-rules', 'Rules in Central Park', `Welcome to Central Park! Please read our rules.

The park is open from seven in the morning to nine in the evening. Dogs are welcome, but they must be on a lead near the children's playground. Please put your rubbish in the bins. There are bins next to every gate.

You can ride bicycles on the paths, but not on the grass. Please do not feed the ducks bread, because it is bad for them. You can buy special duck food at the park café for 50p.

The toilets are next to the café. If you need help, please speak to a park officer. They wear green jackets.`, [
    ['tf', 'The park is open at night.', 'F', 'Akşam 9\'da kapanıyor.'],
    ['tf', 'Dogs must be on a lead near the playground.', 'T', '“they must be on a lead near the children\'s playground”.'],
    ['tf', 'The park café sells ice cream.', 'NG', 'Kafede dondurma satılıp satılmadığı belirtilmiyor.'],
    ['mc', 'Where can you ride a bicycle?', ['On the grass', 'On the paths', 'Near the café only'], 'B', '“You can ride bicycles on the paths, but not on the grass.”'],
    ['mc', 'Why shouldn\'t people give bread to the ducks?', ['It is expensive.', 'It is bad for them.', 'The ducks don\'t like it.'], 'B', '“because it is bad for them”.'],
    ['gap', 'Park officers wear green ______.', 'jackets', '“They wear green jackets.”']
  ], { topic: 'Kurallar' }),

  passage('A1', 'r-a1-cooking', 'Cooking with Grandpa', `Every Sunday I cook lunch with my grandfather. He was a chef in a hotel for thirty years, so he is a very good cook.

Last Sunday we made vegetable soup and fresh bread. First, we cut carrots, potatoes and onions. Then we put them in a big pot with water and salt. The soup cooked for forty minutes.

While the soup was cooking, we made the bread. Grandpa showed me how to mix flour, water and yeast. Making bread is not difficult, but you need to wait two hours before you can bake it. Next week we are going to make an apple pie.`, [
    ['tf', 'The writer\'s grandfather was a chef.', 'T', '“He was a chef in a hotel for thirty years.”'],
    ['tf', 'The soup cooked for two hours.', 'F', '“The soup cooked for forty minutes.” İki saat ekmek hamurunun bekleme süresi.'],
    ['tf', 'The writer\'s grandmother also helps with lunch.', 'NG', 'Büyükanneden bahsedilmiyor.'],
    ['mc', 'Which vegetable was NOT in the soup?', ['Carrots', 'Tomatoes', 'Onions'], 'B', 'Çorbada havuç, patates ve soğan var; domates yok.'],
    ['mc', 'What does the writer say about making bread?', ['It is very difficult.', 'You need to wait before baking.', 'It takes forty minutes.'], 'B', '“you need to wait two hours before you can bake it”.'],
    ['gap', 'Next week they are going to make an apple ______.', 'pie', '“we are going to make an apple pie”.']
  ], { topic: 'Yemek' }),

  passage('A1', 'r-a1-job-advert', 'Job: Shop Assistant', `Green's Bookshop is looking for a shop assistant.

The job is for weekends only: Saturdays and Sundays from 10 a.m. to 5 p.m. The pay is £11 an hour.

You must be eighteen or older. You need to be friendly and good with people. You also need to love books! Experience in a shop is useful, but it is not necessary. We will train you.

Your work: helping customers, putting books on the shelves and working at the till.

To apply, send an email to Mrs Green at jobs@greensbooks.co.uk before 30th June. Please tell us about yourself and your favourite books.`, [
    ['tf', 'The job is on weekdays.', 'F', '“for weekends only”.'],
    ['tf', 'You need to have worked in a shop before.', 'F', '“Experience … is useful, but it is not necessary.”'],
    ['tf', 'The bookshop also sells coffee.', 'NG', 'Kahve satışından bahsedilmiyor.'],
    ['mc', 'How old must you be?', ['Sixteen or older', 'Eighteen or older', 'Twenty-one or older'], 'B', '“You must be eighteen or older.”'],
    ['mc', 'What should you write about in your email?', ['Your favourite books', 'Your school marks', 'Your last salary'], 'A', '“tell us about yourself and your favourite books”.'],
    ['gap', 'The pay is £11 an ______.', 'hour', '“The pay is £11 an hour.”']
  ], { topic: 'İş ilanı' })
];
