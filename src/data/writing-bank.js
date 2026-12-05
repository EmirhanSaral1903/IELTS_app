/* =========================================================
   WRITING BANKASI — seviyelere göre ek Task 1 ve Task 2 soruları
   Her seviyede (writing.js'teki eski sorularla birlikte) 10 Task 1 + 10 Task 2.
   Alt seviyelerde konu ve grafikler daha basittir; sınav biçimi
   (Task 1 ≥ 150, Task 2 ≥ 250 kelime) her seviyede aynıdır.
   Tüm veriler bu platform için hazırlanmış özgün alıştırma verileridir.
   ========================================================= */

const SUM = '\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.';
const SUM_PROCESS = '\n\nSummarise the information by selecting and reporting the main features.';

/* ---------- grafik kurucuları ---------- */
const toSeries = (list) => list.map(([name, values]) => ({ name, values }));
const line = (title, unit, yMax, yStep, x, series) => ({ type: 'line', title, unit, yMax, yStep, x, series: toSeries(series) });
const bar = (title, unit, yMax, yStep, categories, series) => ({ type: 'bar', title, unit, yMax, yStep, categories, series: toSeries(series) });
const pie = (title, pies) => ({ type: 'pie', title, pies: pies.map(([label, slices]) => ({ label, slices })) });
const table = (title, head, rows) => ({ type: 'table', title, head, rows });
const proc = (title, steps) => ({ type: 'process', title, steps });

const KIND = { line: 'Line graph', bar: 'Bar chart', table: 'Table', process: 'Process diagram' };
const t1 = (level, id, title, desc, chart) => ({
  id, level, title, chart,
  kind: chart.type === 'pie' ? (chart.pies.length > 1 ? 'Pie charts' : 'Pie chart') : KIND[chart.type],
  prompt: desc + (chart.type === 'process' ? SUM_PROCESS : SUM)
});

const OPINION = 'Opinion (agree/disagree)';
const DISCUSS = 'Discussion + opinion';
const ADV = 'Advantages / disadvantages';
const PROBLEM = 'Problem / solution';
const TWO = 'Two-part question';
const POSNEG = 'Positive / negative development';
const AGREE = '\n\nTo what extent do you agree or disagree?';
const BOTH = '\n\nDiscuss both these views and give your own opinion.';
const OUTWEIGH = '\n\nDo the advantages of this outweigh the disadvantages?';
const t2 = (level, id, kind, title, prompt) => ({ id, level, kind, title, prompt });

/* =================== TASK 1 =================== */
export const TASK1_BANK = [
  /* ---------- A1 ---------- */
  t1('A1', 't1-a1-fruit', 'Favourite fruit in one class', 'The bar chart below shows the favourite fruit of 30 students in one class.',
    bar('Favourite fruit (number of students)', '', 12, 2, ['Apples', 'Bananas', 'Oranges', 'Strawberries', 'Grapes'], [['Students', [6, 4, 3, 11, 6]]])),
  t1('A1', 't1-a1-pocket-money', 'How a teenager spends pocket money', 'The pie chart below shows how a 14-year-old student spends her pocket money every month.',
    pie('Spending of monthly pocket money', [['Each month', [['Snacks', 30], ['Mobile phone', 25], ['Clothes', 20], ['Cinema', 15], ['Savings', 10]]]])),
  t1('A1', 't1-a1-temperature', 'Temperature in one week', 'The graph below shows the highest temperature each day in a small town during one week in spring.',
    line('Highest daily temperature (°C)', '', 25, 5, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [['Temperature', [12, 14, 15, 13, 18, 22, 20]]])),
  t1('A1', 't1-a1-cinema-prices', 'Cinema ticket prices', 'The table below shows the price of cinema tickets for adults and children at three cinemas in one city.',
    table('Cinema ticket prices (£)', ['Cinema', 'Adult', 'Child', 'Family (2 adults + 2 children)'], [
      ['Star Cinema', '£10', '£6', '£28'],
      ['City Screen', '£12', '£7', '£34'],
      ['Park Films', '£8', '£5', '£24']
    ])),
  t1('A1', 't1-a1-books', 'Books read by four children', 'The bar chart below shows how many books four children read in January and February.',
    bar('Number of books read', '', 10, 2, ['Anna', 'Ben', 'Carla', 'David'], [['January', [4, 2, 6, 3]], ['February', [5, 3, 4, 7]]])),
  t1('A1', 't1-a1-school-travel', 'How students travel to school', 'The pie chart below shows how students at one primary school travel to school.',
    pie('Ways of travelling to school', [['All students', [['Walk', 40], ['Car', 30], ['Bus', 20], ['Bicycle', 10]]]])),
  t1('A1', 't1-a1-park-visitors', 'Visitors to a city park', 'The graph below shows the number of visitors to a city park from January to June.',
    line('Visitors to the park (thousands)', 'k', 30, 5, ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [['Visitors', [5, 6, 10, 15, 22, 28]]])),
  t1('A1', 't1-a1-sleep', 'Hours of sleep in one family', 'The table below shows how many hours four people in one family sleep on weekdays and at weekends.',
    table('Average hours of sleep per night', ['Family member', 'Weekdays', 'Weekends'], [
      ['Father (45)', '6', '8'],
      ['Mother (43)', '7', '8'],
      ['Son (16)', '7', '10'],
      ['Daughter (9)', '10', '11']
    ])),
  t1('A1', 't1-a1-pets', 'Pets in one street', 'The bar chart below shows the number of different pets that people have in one street.',
    bar('Number of pets', '', 25, 5, ['Dogs', 'Cats', 'Fish', 'Birds', 'Rabbits'], [['Pets', [14, 18, 22, 5, 3]]])),
  t1('A1', 't1-a1-tea', 'How to make a cup of tea', 'The diagram below shows how to make a cup of tea.',
    proc('Making a cup of tea', ['Fill the kettle with water', 'Boil the water', 'Put a tea bag in a cup', 'Pour the hot water into the cup', 'Wait for three minutes', 'Take out the tea bag', 'Add milk or sugar if you like'])),

  /* ---------- A2 ---------- */
  t1('A2', 't1-a2-cafe-drinks', 'Hot and cold drinks sold in a café', 'The graph below shows the number of hot and cold drinks sold in a café in different months of one year.',
    line('Drinks sold per month (hundreds)', '', 40, 5, ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'], [['Hot drinks', [35, 30, 20, 12, 22, 34]], ['Cold drinks', [5, 8, 18, 32, 15, 6]]])),
  t1('A2', 't1-a2-sports', 'Favourite sports of boys and girls', 'The bar chart below shows the favourite sports of boys and girls at a secondary school.',
    bar('Favourite sport (% of students)', '%', 40, 10, ['Football', 'Basketball', 'Swimming', 'Tennis', 'Dance'], [['Boys', [38, 24, 15, 13, 10]], ['Girls', [14, 16, 26, 14, 30]]])),
  t1('A2', 't1-a2-family-spending', 'Family spending, 2000 and 2020', 'The pie charts below show how an average family in one country spent its money in 2000 and 2020.',
    pie('Family spending by category', [
      ['2000', [['Food', 35], ['Housing', 25], ['Transport', 15], ['Clothes', 15], ['Entertainment', 10]]],
      ['2020', [['Food', 25], ['Housing', 35], ['Transport', 15], ['Clothes', 8], ['Entertainment', 17]]]
    ])),
  t1('A2', 't1-a2-weather', 'Weather in four cities', 'The table below shows the average temperature and the number of rainy days in July in four cities.',
    table('Weather in July', ['City', 'Average temperature (°C)', 'Rainy days'], [
      ['London', '19', '11'],
      ['Istanbul', '25', '3'],
      ['Moscow', '19', '13'],
      ['Cairo', '29', '0']
    ])),
  t1('A2', 't1-a2-library', 'Library use, 2015–2023', 'The graph below shows the number of books borrowed from a town library and the number of e-books downloaded between 2015 and 2023.',
    line('Library loans (thousands)', 'k', 60, 10, ['2015', '2017', '2019', '2021', '2023'], [['Paper books', [52, 47, 40, 28, 30]], ['E-books', [6, 11, 18, 35, 38]]])),
  t1('A2', 't1-a2-tv-hours', 'Daily TV watching by age', 'The bar chart below shows how many hours of television people in different age groups watched each day in one country in 2010 and 2022.',
    bar('Hours of TV per day', '', 6, 1, ['Under 16', '16–29', '30–49', '50–64', '65+'], [['2010', [2.5, 2.8, 3.2, 4.1, 5.2]], ['2022', [1.2, 1.0, 2.3, 3.6, 5.4]]])),
  t1('A2', 't1-a2-rubbish', 'What is in a household bin', 'The pie chart below shows the types of rubbish in an average household bin in one city.',
    pie('Household rubbish by type', [['Average bin', [['Food waste', 35], ['Paper and card', 25], ['Plastic', 18], ['Glass', 12], ['Metal', 6], ['Other', 4]]]])),
  t1('A2', 't1-a2-prices', 'Prices of everyday items', 'The table below shows the prices of five everyday items in one country in 2005 and 2025.',
    table('Prices of everyday items', ['Item', '2005', '2025'], [
      ['Loaf of bread', '£0.90', '£1.50'],
      ['Cup of coffee', '£1.80', '£3.40'],
      ['Bus ticket', '£1.20', '£2.00'],
      ['Cinema ticket', '£5.50', '£11.00'],
      ['Litre of milk', '£0.60', '£1.10']
    ])),
  t1('A2', 't1-a2-car-colours', 'New car sales by colour', 'The bar chart below shows the colours of new cars sold in one country in 2000 and 2024.',
    bar('New cars sold by colour (%)', '%', 40, 10, ['White', 'Black', 'Grey', 'Silver', 'Red', 'Blue'], [['2000', [12, 14, 8, 34, 16, 16]], ['2024', [30, 22, 24, 10, 7, 7]]])),
  t1('A2', 't1-a2-bread', 'How bread is made', 'The diagram below shows how bread is made in a small bakery.',
    proc('Making bread', ['Flour, water, yeast and salt are mixed', 'The dough is kneaded for ten minutes', 'The dough rests and rises for one hour', 'The dough is shaped into loaves', 'The loaves rise again for 30 minutes', 'The bread is baked in a hot oven', 'The bread cools and is sold in the shop'])),

  /* ---------- B1 ---------- */
  t1('B1', 't1-b1-phones', 'Mobile phones and landlines', 'The graph below shows the percentage of households in one country with a landline telephone and with at least one mobile phone between 2000 and 2020.',
    line('Households with a telephone (%)', '%', 100, 20, ['2000', '2004', '2008', '2012', '2016', '2020'], [['Landline', [92, 88, 80, 68, 55, 41]], ['Mobile phone', [45, 68, 82, 91, 96, 98]]])),
  t1('B1', 't1-b1-holiday-spending', 'Holiday spending in five countries', 'The bar chart below shows the average amount of money spent on holidays per person in five countries in 2012 and 2022.',
    bar('Average holiday spending per person (US$)', '', 2500, 500, ['UK', 'Germany', 'Japan', 'Brazil', 'Turkey'], [['2012', [1500, 1700, 1300, 700, 500]], ['2022', [1900, 2100, 1200, 1000, 900]]])),
  t1('B1', 't1-b1-electricity', 'Sources of electricity, 2005 and 2025', 'The pie charts below show the sources of electricity in one country in 2005 and 2025.',
    pie('Electricity production by source', [
      ['2005', [['Coal', 45], ['Natural gas', 30], ['Nuclear', 15], ['Wind and solar', 3], ['Hydro', 7]]],
      ['2025', [['Coal', 10], ['Natural gas', 35], ['Nuclear', 15], ['Wind and solar', 32], ['Hydro', 8]]]
    ])),
  t1('B1', 't1-b1-cinema-age', 'Cinema attendance by age group', 'The table below shows the percentage of people in different age groups who went to the cinema at least once a month in one country in 2000, 2010 and 2020.',
    table('People going to the cinema at least once a month (%)', ['Age group', '2000', '2010', '2020'], [
      ['15–24', '45%', '52%', '38%'],
      ['25–34', '30%', '34%', '29%'],
      ['35–54', '18%', '22%', '17%'],
      ['55+', '8%', '12%', '14%']
    ])),
  t1('B1', 't1-b1-house-prices', 'Average house prices in three cities', 'The graph below shows average house prices in three cities between 2010 and 2025.',
    line('Average house price (thousands of US$)', 'k', 600, 100, ['2010', '2013', '2016', '2019', '2022', '2025'], [['City A', [320, 350, 410, 470, 540, 560]], ['City B', [210, 205, 220, 260, 300, 290]], ['City C', [150, 160, 165, 170, 200, 240]]])),
  t1('B1', 't1-b1-recycling', 'Recycling rates by material', 'The bar chart below shows the percentage of five types of household waste that were recycled in one country in 2010 and 2020.',
    bar('Recycling rate by material (%)', '%', 100, 20, ['Paper', 'Glass', 'Metal cans', 'Plastic', 'Food waste'], [['2010', [55, 48, 40, 12, 5]], ['2020', [72, 70, 66, 28, 35]]])),
  t1('B1', 't1-b1-chocolate', 'How chocolate is made', 'The diagram below shows the stages in the production of chocolate.',
    proc('From cocoa bean to chocolate bar', ['Cocoa pods are harvested from trees', 'Beans are removed and left to ferment for a week', 'Beans are dried in the sun', 'Beans are transported to a factory', 'Beans are roasted at 120–140°C', 'Shells are removed and the beans are ground into a paste', 'Sugar and milk are added and the mixture is heated', 'Liquid chocolate is poured into moulds and cooled'])),
  t1('B1', 't1-b1-uni-travel', 'Travel to university, 2005 and 2025', 'The pie charts below show how students travelled to one university in 2005 and 2025.',
    pie('Main way of travelling to university', [
      ['2005', [['Car', 40], ['Bus', 30], ['Walk', 15], ['Bicycle', 10], ['Train', 5]]],
      ['2025', [['Car', 18], ['Bus', 27], ['Walk', 15], ['Bicycle', 25], ['Train', 15]]]
    ])),

  /* ---------- B2 ---------- */
  t1('B2', 't1-b2-unemployment', 'Unemployment in four countries', 'The graph below shows unemployment rates in four countries between 2006 and 2024.',
    line('Unemployment rate (%)', '%', 25, 5, ['2006', '2009', '2012', '2015', '2018', '2021', '2024'], [['Spain', [8, 18, 25, 22, 15, 15, 11]], ['Germany', [10, 8, 5, 5, 3, 4, 3]], ['USA', [5, 9, 8, 5, 4, 5, 4]], ['Italy', [7, 8, 11, 12, 11, 10, 7]]])),
  t1('B2', 't1-b2-water-use', 'Household water use in two countries', 'The bar chart below shows average daily water use per person for different household activities in two countries.',
    bar('Daily water use per person (litres)', '', 120, 20, ['Toilet', 'Shower and bath', 'Washing clothes', 'Cooking and drinking', 'Garden', 'Dishwashing'], [['Country X', [45, 70, 30, 10, 25, 15]], ['Country Y', [25, 40, 15, 8, 5, 7]]])),
  t1('B2', 't1-b2-gov-spending', 'Government spending, 2000 and 2025', 'The pie charts below show how the government of one country spent its budget in 2000 and 2025.',
    pie('Government spending by area', [
      ['2000', [['Health', 18], ['Education', 16], ['Pensions and welfare', 30], ['Defence', 12], ['Transport', 9], ['Other', 15]]],
      ['2025', [['Health', 24], ['Education', 13], ['Pensions and welfare', 36], ['Defence', 7], ['Transport', 8], ['Other', 12]]]
    ])),
  t1('B2', 't1-b2-city-population', 'Population of five cities', 'The table below shows the population of five cities in 1990 and 2020, with projections for 2050.',
    table('City population (millions)', ['City', '1990', '2020', '2050 (projected)'], [
      ['Lagos', '4.8', '14.4', '32.6'],
      ['Tokyo', '32.5', '37.4', '33.1'],
      ['Delhi', '9.7', '30.3', '43.3'],
      ['São Paulo', '14.8', '22.0', '25.0'],
      ['London', '7.7', '9.3', '10.6']
    ])),
  t1('B2', 't1-b2-frog', 'The life cycle of a frog', 'The diagram below shows the life cycle of a frog.',
    proc('Life cycle of the common frog', ['An adult female lays around 2,000 eggs (frogspawn) in water in spring', 'After about 10 days, tadpoles hatch from the eggs', 'Tadpoles breathe through gills and feed on algae', 'At about 6 weeks, back legs begin to grow', 'At about 9 weeks, front legs appear and lungs develop', 'At 12–16 weeks, the tail disappears and a young froglet leaves the water', 'After 2–3 years, the frog is an adult and can breed'])),
  t1('B2', 't1-b2-co2', 'CO₂ emissions per person', 'The graph below shows carbon dioxide emissions per person in four countries between 1990 and 2020.',
    line('CO₂ emissions per person (tonnes)', '', 25, 5, ['1990', '1995', '2000', '2005', '2010', '2015', '2020'], [['United States', [20, 20, 21, 20, 18, 16, 14]], ['United Kingdom', [10, 9.5, 9.3, 9, 8, 6.5, 5]], ['China', [2, 2.6, 2.7, 4.5, 6.5, 7.2, 7.8]], ['India', [0.7, 0.8, 1, 1.1, 1.4, 1.7, 1.8]]])),
  t1('B2', 't1-b2-sport-participation', 'Sport participation by age and gender', 'The bar chart below shows the percentage of men and women in different age groups who did sport at least once a week in one country in 2024.',
    bar('Adults doing sport weekly (%)', '%', 80, 20, ['16–24', '25–34', '35–44', '45–54', '55–64', '65+'], [['Men', [72, 61, 55, 48, 40, 31]], ['Women', [58, 54, 52, 47, 41, 28]]])),

  /* ---------- C1 ---------- */
  t1('C1', 't1-c1-renewables', 'Renewable share of electricity', 'The graph below shows the percentage of electricity generated from renewable sources in four countries between 1990 and 2025.',
    line('Renewable share of electricity generation (%)', '%', 100, 20, ['1990', '2000', '2010', '2015', '2020', '2025'], [['Norway', [99, 99, 96, 98, 99, 98]], ['Germany', [4, 6, 17, 30, 45, 58]], ['Japan', [11, 10, 10, 15, 20, 26]], ['Australia', [10, 8, 9, 14, 27, 40]]])),
  t1('C1', 't1-c1-research', 'Research spending as a share of GDP', 'The bar chart below shows spending on research and development as a percentage of GDP in six countries in 2005 and 2020.',
    bar('R&D spending (% of GDP)', '', 5, 1, ['Israel', 'South Korea', 'USA', 'Germany', 'China', 'UK'], [['2005', [4.1, 2.6, 2.5, 2.4, 1.3, 1.6]], ['2020', [4.8, 4.5, 3.4, 3.1, 2.4, 2.9]]])),
  t1('C1', 't1-c1-age-structure', 'Population by age group, 1960–2020', 'The pie charts below show the age structure of the population of one country in 1960, 1990 and 2020.',
    pie('Population by age group', [
      ['1960', [['0–14', 33], ['15–39', 37], ['40–64', 22], ['65+', 8]]],
      ['1990', [['0–14', 24], ['15–39', 38], ['40–64', 26], ['65+', 12]]],
      ['2020', [['0–14', 15], ['15–39', 30], ['40–64', 34], ['65+', 21]]]
    ])),
  t1('C1', 't1-c1-indicators', 'Development indicators in five countries', 'The table below shows four development indicators for five countries in 2022.',
    table('Development indicators, 2022', ['Country', 'Life expectancy (years)', 'GDP per person (US$)', 'Adult literacy (%)', 'Internet users (%)'], [
      ['Japan', '84', '34,000', '99', '84'],
      ['Mexico', '75', '11,500', '95', '76'],
      ['Nigeria', '53', '2,200', '62', '55'],
      ['Turkey', '78', '10,600', '97', '83'],
      ['Indonesia', '71', '4,800', '96', '66']
    ])),
  t1('C1', 't1-c1-cement', 'How cement is produced', 'The diagram below shows how cement is produced.',
    proc('Cement production', ['Limestone and clay are extracted from a quarry', 'The raw materials are crushed into a fine powder', 'The powder is mixed in fixed proportions', 'The mixture is heated in a rotating kiln at about 1,450°C', 'The resulting clinker is cooled rapidly', 'The clinker is ground with a small amount of gypsum', 'The finished cement is packed into bags or loaded into tankers'])),
  t1('C1', 't1-c1-marriage-age', 'Average age at first marriage', 'The graph below shows the average age at which men and women in one country first married between 1970 and 2020.',
    line('Average age at first marriage (years)', '', 35, 5, ['1970', '1980', '1990', '2000', '2010', '2020'], [['Men', [24.5, 25.4, 27.2, 29.1, 31.0, 32.6]], ['Women', [22.0, 23.1, 25.0, 27.1, 29.2, 30.8]]])),
  t1('C1', 't1-c1-waste-cities', 'Household waste in three cities', 'The bar chart below shows the composition of household waste in three cities in 2023.',
    bar('Household waste by type (%)', '%', 60, 10, ['Organic', 'Paper', 'Plastic', 'Glass', 'Metal', 'Other'], [['City A', [52, 12, 14, 5, 3, 14]], ['City B', [30, 28, 18, 8, 6, 10]], ['City C', [41, 16, 22, 4, 4, 13]]])),
  t1('C1', 't1-c1-museums', 'Visitors to four museums', 'The table below shows visitor numbers at four museums between 2019 and 2023.',
    table('Annual visitors (millions)', ['Museum', '2019', '2020', '2021', '2022', '2023'], [
      ['National History Museum', '5.4', '1.2', '1.9', '4.1', '5.0'],
      ['Modern Art Gallery', '6.1', '1.5', '2.4', '4.8', '6.5'],
      ['Science Centre', '3.2', '0.9', '1.6', '2.9', '3.6'],
      ['Maritime Museum', '1.8', '0.4', '0.7', '1.2', '1.4']
    ])),

  /* ---------- C2 ---------- */
  t1('C2', 't1-c2-device-sales', 'Global sales of digital devices', 'The graph below shows global sales of four types of digital device between 2008 and 2024.',
    line('Global unit sales (millions)', 'm', 1600, 400, ['2008', '2010', '2012', '2014', '2016', '2018', '2020', '2022', '2024'], [['Smartphones', [140, 300, 690, 1300, 1490, 1400, 1290, 1200, 1220]], ['Laptops and desktops', [300, 350, 350, 310, 270, 260, 300, 290, 250]], ['Tablets', [0, 20, 140, 230, 175, 145, 165, 140, 130]], ['Smartwatches', [0, 0, 0, 5, 20, 45, 80, 140, 155]]])),
  t1('C2', 't1-c2-pay-gap', 'Gender pay gap by sector', 'The bar chart below shows the difference between the average hourly earnings of men and women, expressed as a percentage of men\'s earnings, in six sectors in one country in 2010 and 2024.',
    bar('Gender pay gap (% of men\'s average hourly earnings)', '%', 35, 5, ['Finance', 'Law', 'Healthcare', 'Education', 'Retail', 'Public administration'], [['2010', [32, 27, 19, 12, 9, 11]], ['2024', [26, 18, 14, 9, 6, 4]]])),
  t1('C2', 't1-c2-consumer-spending', 'Consumer spending, 1975–2025', 'The pie charts below show the proportion of household spending on different categories in one country in 1975, 2000 and 2025.',
    pie('Household spending by category', [
      ['1975', [['Food and drink', 28], ['Housing and energy', 18], ['Transport', 13], ['Leisure and culture', 9], ['Communication', 2], ['Other', 30]]],
      ['2000', [['Food and drink', 18], ['Housing and energy', 22], ['Transport', 15], ['Leisure and culture', 13], ['Communication', 3], ['Other', 29]]],
      ['2025', [['Food and drink', 13], ['Housing and energy', 30], ['Transport', 13], ['Leisure and culture', 12], ['Communication', 5], ['Other', 27]]]
    ])),
  t1('C2', 't1-c2-airports', 'Five major airports compared', 'The table below compares five international airports in 2024.',
    table('Airport statistics, 2024', ['Airport', 'Passengers (millions)', 'Change since 2019', 'Runways', 'Share of transfer passengers'], [
      ['Atlanta', '108', '−2%', '5', '62%'],
      ['Dubai', '92', '+6%', '2', '74%'],
      ['Istanbul', '80', '+53%', '5', '58%'],
      ['London Heathrow', '84', '+3%', '2', '33%'],
      ['Tokyo Haneda', '86', '−1%', '4', '9%']
    ])),
  t1('C2', 't1-c2-desalination', 'Desalination by reverse osmosis', 'The diagram below shows how seawater is turned into drinking water using reverse osmosis.',
    proc('Seawater desalination by reverse osmosis', ['Seawater is drawn in through an offshore intake pipe', 'Screens remove fish, seaweed and large debris', 'Chemicals are added and fine particles are filtered out (pre-treatment)', 'High-pressure pumps force the water through semi-permeable membranes', 'Salt and impurities are retained as concentrated brine', 'The brine is diluted and returned to the sea through diffusers', 'Minerals are added to the fresh water, which is then disinfected', 'Drinking water is stored and distributed to consumers'])),
  t1('C2', 't1-c2-birth-death', 'Birth and death rates, 1900–2020', 'The graph below shows birth rates and death rates in one country between 1900 and 2020.',
    line('Births and deaths per 1,000 people', '', 40, 10, ['1900', '1920', '1940', '1960', '1980', '2000', '2020'], [['Birth rate', [36, 33, 24, 22, 15, 11, 9]], ['Death rate', [28, 22, 17, 11, 10, 10, 12]]])),
  t1('C2', 't1-c2-int-students', 'International students by region of origin', 'The bar chart below shows the number of international students in three host countries by region of origin in 2023.',
    bar('International students by region of origin (thousands)', 'k', 250, 50, ['East Asia', 'South Asia', 'Europe', 'Africa', 'Latin America', 'Middle East'], [['USA', [240, 220, 85, 55, 80, 70]], ['UK', [170, 150, 120, 65, 20, 35]], ['Australia', [200, 145, 25, 20, 30, 15]]])),
  t1('C2', 't1-c2-energy-sector', 'Final energy consumption by sector', 'The table below shows final energy consumption by sector in four countries in 2000 and 2022.',
    table('Final energy consumption (% by sector)', ['Country', 'Industry 2000', 'Industry 2022', 'Transport 2000', 'Transport 2022', 'Buildings 2000', 'Buildings 2022'], [
      ['China', '62%', '58%', '9%', '16%', '29%', '26%'],
      ['Germany', '29%', '28%', '27%', '27%', '44%', '45%'],
      ['Brazil', '40%', '35%', '32%', '36%', '28%', '29%'],
      ['USA', '25%', '23%', '37%', '39%', '38%', '38%']
    ])),
  t1('C2', 't1-c2-water-cycle', 'The water cycle', 'The diagram below shows the natural water cycle.',
    proc('The water cycle', ['Heat from the sun causes water to evaporate from oceans, lakes and rivers', 'Plants release water vapour from their leaves (transpiration)', 'Water vapour rises and cools, condensing into clouds', 'Water falls as rain, snow or hail (precipitation)', 'Some water runs off the surface into rivers and back to the sea', 'Some water soaks into the ground and is stored as groundwater', 'Groundwater slowly flows back to rivers and oceans, and the cycle begins again'])),
  t1('C2', 't1-c2-freight', 'Freight transport, 1995 and 2025', 'The pie charts below show the share of freight transported by different modes in the European Union in 1995 and 2025, measured in tonne-kilometres.',
    pie('Freight transport by mode (% of tonne-kilometres)', [
      ['1995', [['Road', 44], ['Sea (within EU)', 34], ['Rail', 12], ['Inland waterways', 5], ['Pipelines', 4], ['Air', 1]]],
      ['2025', [['Road', 52], ['Sea (within EU)', 29], ['Rail', 11], ['Inland waterways', 4], ['Pipelines', 3], ['Air', 1]]]
    ]))
];

/* =================== TASK 2 =================== */
export const TASK2_BANK = [
  /* ---------- A1 ---------- */
  t2('A1', 't2-a1-city-village', DISCUSS, 'City or village life', 'Some people like to live in a big city. Other people prefer to live in a small village.' + BOTH),
  t2('A1', 't2-a1-housework', OPINION, 'Children and housework', 'Children should help their parents with housework every day.' + AGREE),
  t2('A1', 't2-a1-pets', ADV, 'Having a pet', 'Many families have a pet, such as a dog or a cat.' + OUTWEIGH),
  t2('A1', 't2-a1-fast-food', TWO, 'Eating fast food', 'Many people eat fast food several times a week.\n\nWhy do people eat fast food? Is this a good or bad thing?'),
  t2('A1', 't2-a1-uniform', OPINION, 'School uniforms', 'All students should wear a uniform at school.' + AGREE),
  t2('A1', 't2-a1-sport', PROBLEM, 'Young people and sport', 'Many young people do not do enough sport or exercise.\n\nWhat problems does this cause, and what can be done to help?'),
  t2('A1', 't2-a1-languages', OPINION, 'Languages at primary school', 'Children should start learning a foreign language at primary school.' + AGREE),
  t2('A1', 't2-a1-travel-alone', DISCUSS, 'Travelling alone or with friends', 'Some people like to travel alone. Others prefer to travel with friends or family.' + BOTH),
  t2('A1', 't2-a1-bicycles', POSNEG, 'Cycling in cities', 'In many cities, more people are using bicycles to travel to work and school.\n\nIs this a positive or negative development?'),
  t2('A1', 't2-a1-phones-school', OPINION, 'Mobile phones in school', 'Students should not be allowed to use mobile phones at school.' + AGREE),

  /* ---------- A2 ---------- */
  t2('A2', 't2-a2-online-shopping', DISCUSS, 'Shopping online or in shops', 'Some people prefer to buy things online, while others prefer to go to shops.' + BOTH),
  t2('A2', 't2-a2-part-time', OPINION, 'Part-time jobs for teenagers', 'Teenagers should have a part-time job while they are still at school.' + AGREE),
  t2('A2', 't2-a2-big-cities', PROBLEM, 'Moving to big cities', 'Many people move from small towns to big cities to find work.\n\nWhat problems does this cause, and how can they be solved?'),
  t2('A2', 't2-a2-celebrities', POSNEG, 'Celebrities as role models', 'Many young people today see famous singers, actors and sports stars as role models.\n\nIs this a positive or negative development?'),
  t2('A2', 't2-a2-grandparents', ADV, 'Living with grandparents', 'In some countries, grandparents, parents and children often live together in the same house.' + OUTWEIGH),
  t2('A2', 't2-a2-homework', OPINION, 'Homework for young children', 'Primary school children should not be given any homework.' + AGREE),
  t2('A2', 't2-a2-cooking', TWO, 'Cooking at home', 'People today spend less time cooking meals at home than in the past.\n\nWhy is this happening? Is it a positive or negative development?'),
  t2('A2', 't2-a2-free-transport', OPINION, 'Free public transport', 'Public transport such as buses and trains should be free for everyone.' + AGREE),
  t2('A2', 't2-a2-tv-children', DISCUSS, 'Television and children', 'Some people think that watching television is bad for children. Others believe that it can help them learn.' + BOTH),
  t2('A2', 't2-a2-village-tourism', ADV, 'Tourists in small villages', 'More and more tourists are visiting small villages in the countryside.' + OUTWEIGH),

  /* ---------- B1 ---------- */
  t2('B1', 't2-b1-plastic-bags', OPINION, 'Banning plastic bags', 'Supermarkets and shops should be banned from giving customers plastic bags.' + AGREE),
  t2('B1', 't2-b1-repair', TWO, 'Repairing or replacing', 'Nowadays, people often throw away broken items such as phones and clothes instead of repairing them.\n\nWhy is this the case? What can be done to change this behaviour?'),
  t2('B1', 't2-b1-team-sports', DISCUSS, 'Team or individual sports', 'Some people believe that team sports teach young people more useful skills than individual sports. Others disagree.' + BOTH),
  t2('B1', 't2-b1-noise', PROBLEM, 'Noise in cities', 'Noise pollution is a growing problem in many cities.\n\nWhat are the causes of this problem, and what can be done to reduce it?'),
  t2('B1', 't2-b1-gap-year', ADV, 'Taking a gap year', 'Some students take a year off between finishing school and starting university, in order to work or travel.' + OUTWEIGH),
  t2('B1', 't2-b1-retirement', POSNEG, 'Working past retirement age', 'In many countries, more people are continuing to work after the traditional age of retirement.\n\nIs this a positive or negative development?'),

  /* ---------- B2 ---------- */
  t2('B2', 't2-b2-child-ads', OPINION, 'Advertising aimed at children', 'Advertising that targets children, such as adverts for toys and snacks, should be banned.' + AGREE),
  t2('B2', 't2-b2-history', DISCUSS, 'Studying history', 'Some people think that studying history is a waste of time, while others believe it is essential to understand the past.' + BOTH),
  t2('B2', 't2-b2-reading', PROBLEM, 'Decline in reading', 'Fewer people, especially young people, read books for pleasure than in the past.\n\nWhat are the reasons for this, and what could be done to encourage more reading?'),
  t2('B2', 't2-b2-global-brands', ADV, 'International companies in developing countries', 'Many large international companies are opening branches and factories in developing countries.' + OUTWEIGH),
  t2('B2', 't2-b2-social-media', OPINION, 'Social media and friendship', 'Social media has made people less sociable, because they spend more time online than meeting friends face to face.' + AGREE),
  t2('B2', 't2-b2-zoos', DISCUSS, 'The role of zoos', 'Some people believe that zoos are cruel and should be closed, while others argue that they play an important role in protecting animals.' + BOTH),
  t2('B2', 't2-b2-cashless', POSNEG, 'A cashless society', 'In many countries, people are using cash less and less, and paying by card or phone instead.\n\nIs this a positive or negative development?'),

  /* ---------- C1 ---------- */
  t2('C1', 't2-c1-sugar-tax', OPINION, 'Taxing unhealthy food', 'Governments should impose a tax on sugary drinks and unhealthy foods in order to improve public health.' + AGREE),
  t2('C1', 't2-c1-climate-responsibility', DISCUSS, 'Responsibility for climate change', 'Some people argue that wealthy nations, which have produced most historical emissions, should pay the costs of tackling climate change. Others believe that every country should share these costs equally.' + BOTH),
  t2('C1', 't2-c1-ai-jobs', PROBLEM, 'Artificial intelligence and employment', 'Advances in artificial intelligence are expected to replace many jobs that are currently done by people.\n\nWhat problems might this cause, and what measures could governments and individuals take to deal with them?'),
  t2('C1', 't2-c1-space', OPINION, 'Spending on space exploration', 'The money spent on space exploration would be better spent on solving problems on Earth.' + AGREE),
  t2('C1', 't2-c1-university-purpose', DISCUSS, 'The purpose of university', 'Some people believe that universities should focus on preparing students for employment, while others think their main purpose is to pursue knowledge for its own sake.' + BOTH),
  t2('C1', 't2-c1-languages', TWO, 'Endangered languages', 'Many of the world\'s languages are disappearing as fewer people speak them.\n\nWhy is this happening? Should governments spend money to preserve endangered languages?'),
  t2('C1', 't2-c1-fast-fashion', PROBLEM, 'Fast fashion', 'Clothes have become cheaper and people buy and throw away far more clothing than in the past.\n\nWhat are the causes of this trend, and what can be done to reduce its environmental impact?'),

  /* ---------- C2 ---------- */
  t2('C2', 't2-c2-gene-editing', OPINION, 'Genetic editing of humans', 'Genetic engineering should be permitted not only to prevent serious diseases but also to enhance human abilities such as intelligence and physical strength.' + AGREE),
  t2('C2', 't2-c2-health-responsibility', DISCUSS, 'Responsibility for health', 'Some people believe that individuals are responsible for their own health, while others argue that governments should take greater responsibility for the health of the population.' + BOTH),
  t2('C2', 't2-c2-surveillance', OPINION, 'Surveillance and privacy', 'The widespread use of surveillance technology in public places is justified, since the benefits for public safety outweigh any loss of privacy.' + AGREE),
  t2('C2', 't2-c2-meritocracy', DISCUSS, 'Success: merit or luck?', 'Some people argue that success in life is mainly the result of hard work and talent, while others believe that it depends largely on factors beyond an individual\'s control, such as family background and luck.' + BOTH),
  t2('C2', 't2-c2-growth', TWO, 'Economic growth and the environment', 'Many people believe that continuous economic growth is incompatible with protecting the environment.\n\nTo what extent is this true? What should be the priority for governments?'),
  t2('C2', 't2-c2-basic-income', ADV, 'A universal basic income', 'Some economists propose that every adult citizen should receive a regular, unconditional payment from the state, regardless of whether they work.' + OUTWEIGH),
  t2('C2', 't2-c2-artefacts', OPINION, 'Returning cultural artefacts', 'Museums should return cultural artefacts to the countries they were originally taken from, even if those objects were acquired legally at the time.' + AGREE),
  t2('C2', 't2-c2-news-algorithms', TWO, 'Algorithms and the news', 'Increasingly, the news people see is selected by algorithms on social media and search engines rather than by professional editors.\n\nWhat are the consequences of this for individuals and for society? What, if anything, should be done about it?'),
  t2('C2', 't2-c2-compulsory-voting', OPINION, 'Compulsory voting', 'Voting in national elections should be compulsory for all adult citizens.' + AGREE),
  t2('C2', 't2-c2-globalisation', POSNEG, 'Globalisation and cultural identity', 'As a result of globalisation, the cultures of different countries are becoming increasingly similar.\n\nIs this a positive or negative development?')
];
