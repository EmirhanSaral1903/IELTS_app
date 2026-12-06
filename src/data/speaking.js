/* speaking.js — IELTS Speaking soru bankası (bu platform için yazılmış özgün sorular)
   Part 1: tanıdık konular, konu başına 4 kısa soru (cevap ≈ 20–30 sn)
   Part 2: konu kartı (cue card) — 1 dk hazırlık, 1–2 dk konuşma; her kartın Part 3 tartışma soruları var
   Sunucu (api/score-speaking.js) soru metinlerini buradan okur; istemciden soru metni alınmaz. */

export const PART1 = [
  { id: 'p1-home', topic: 'Where you live', qs: [
    'Do you live in a house or an apartment?',
    'What do you like most about the area where you live?',
    'Is there anything you would like to change about your neighbourhood?',
    'Do you think you will live in the same place in five years? Why or why not?'
  ] },
  { id: 'p1-work', topic: 'Work or studies', qs: [
    'Do you work or are you a student?',
    'Why did you choose this subject or job?',
    'What is the most interesting part of your day?',
    'Would you like to change anything about your studies or work?'
  ] },
  { id: 'p1-food', topic: 'Food and cooking', qs: [
    'What kind of food do you usually eat at home?',
    'Do you enjoy cooking? Why or why not?',
    'Is there a dish from your country that you would recommend to a visitor?',
    'Have your eating habits changed since you were a child?'
  ] },
  { id: 'p1-music', topic: 'Music', qs: [
    'What kind of music do you listen to most often?',
    'When do you usually listen to music?',
    'Did you learn to play a musical instrument as a child?',
    'Do you prefer live music or recorded music?'
  ] },
  { id: 'p1-weather', topic: 'Weather and seasons', qs: [
    'What is the weather usually like where you live?',
    'Which season do you like best?',
    'Does the weather affect your mood?',
    'Do you check the weather forecast regularly?'
  ] },
  { id: 'p1-reading', topic: 'Reading', qs: [
    'Do you read much in your free time?',
    'Do you prefer paper books or reading on a screen?',
    'What did you like to read when you were younger?',
    'Is there a book you would like to read again?'
  ] },
  { id: 'p1-transport', topic: 'Getting around', qs: [
    'How do you usually travel to school or work?',
    'Is public transport good in your city?',
    'Do you prefer travelling alone or with other people?',
    'Would you like to have a car in the future?'
  ] },
  { id: 'p1-phone', topic: 'Mobile phones', qs: [
    'How much time do you spend on your phone each day?',
    'What do you mainly use your phone for?',
    'Do you ever turn your phone off? When?',
    'How has your phone changed the way you communicate with friends?'
  ] },
  { id: 'p1-friends', topic: 'Friends', qs: [
    'Do you have a lot of friends or a few close ones?',
    'How often do you meet your friends?',
    'What do you usually do together?',
    'Is it easy to make new friends as an adult?'
  ] },
  { id: 'p1-sport', topic: 'Sport and exercise', qs: [
    'Do you do any sport or exercise?',
    'Did you play sports at school?',
    'Do you prefer watching sport or playing it?',
    'Is there a sport you would like to try?'
  ] },
  { id: 'p1-shopping', topic: 'Shopping', qs: [
    'Do you enjoy shopping?',
    'Do you prefer shopping online or in shops?',
    'What was the last thing you bought for yourself?',
    'Do you usually plan what to buy before you go shopping?'
  ] },
  { id: 'p1-holidays', topic: 'Holidays', qs: [
    'How do you usually spend your holidays?',
    'Do you prefer relaxing holidays or active ones?',
    'Where did you go on your last holiday?',
    'Is there a place you have always wanted to visit?'
  ] },
  { id: 'p1-mornings', topic: 'Mornings', qs: [
    'Are you a morning person?',
    'What is the first thing you do after you wake up?',
    'Do you eat breakfast every day?',
    'Would you change anything about your morning routine?'
  ] },
  { id: 'p1-art', topic: 'Art and museums', qs: [
    'Do you like visiting museums or art galleries?',
    'Is there any art on the walls of your home?',
    'Were you good at drawing when you were a child?',
    'Do you think children should learn art at school?'
  ] }
];

export const PART2 = [
  { id: 'p2-teacher', topic: 'Describe a teacher who influenced you.',
    points: ['who this teacher was', 'what subject they taught', 'what they were like', 'and explain why they influenced you'],
    part3: [
      'What qualities make someone a good teacher?',
      'Do you think teachers will be replaced by technology in the future?',
      'Is it better for children to learn in large classes or small groups?',
      'How has the role of teachers changed compared with the past?'
    ] },
  { id: 'p2-place', topic: 'Describe a place you visited that you would like to go back to.',
    points: ['where it is', 'when you went there', 'what you did there', 'and explain why you would like to return'],
    part3: [
      'Why do people like to travel to new places?',
      'What are the effects of tourism on local communities?',
      'Should famous places limit the number of visitors?',
      'How might travel change in the next twenty years?'
    ] },
  { id: 'p2-skill', topic: 'Describe a skill you learned that took a long time to master.',
    points: ['what the skill is', 'when you started learning it', 'how you learned it', 'and explain why it took a long time'],
    part3: [
      'Which skills are most important for young people today?',
      'Is it better to learn a skill from a teacher or by yourself online?',
      'Why do some people give up when learning something new?',
      'Should schools teach practical life skills such as cooking or managing money?'
    ] },
  { id: 'p2-object', topic: 'Describe an object that is important to you.',
    points: ['what the object is', 'how you got it', 'how often you use it', 'and explain why it is important to you'],
    part3: [
      'Why do people keep objects that have no practical use?',
      'Do young people and older people value possessions differently?',
      'Has advertising made people more materialistic?',
      'Is it better to buy fewer, more expensive things or many cheap ones?'
    ] },
  { id: 'p2-decision', topic: 'Describe a difficult decision you made.',
    points: ['what the decision was', 'when you had to make it', 'who helped you decide', 'and explain how you felt about the result'],
    part3: [
      'Do people find it harder to make decisions now than in the past?',
      'Should parents make important decisions for their teenage children?',
      'Why do some people avoid making decisions?',
      'Is it better to decide quickly or to take a long time?'
    ] },
  { id: 'p2-book', topic: 'Describe a book or film that made you think.',
    points: ['what it was', 'when you read or watched it', 'what it was about', 'and explain why it made you think'],
    part3: [
      'Why do people enjoy stories?',
      'Do films based on books usually live up to the original?',
      'Should governments support their national film industry?',
      'How have streaming services changed the way people watch films?'
    ] },
  { id: 'p2-help', topic: 'Describe a time you helped someone.',
    points: ['who you helped', 'what the situation was', 'what you did', 'and explain how you felt afterwards'],
    part3: [
      'Are people less willing to help strangers than they used to be?',
      'Should volunteering be part of the school curriculum?',
      'Who is responsible for helping people in need: individuals or the government?',
      'Why do some people prefer to help anonymously?'
    ] },
  { id: 'p2-habit', topic: 'Describe a healthy habit you have or would like to have.',
    points: ['what the habit is', 'how you started it or why you want to', 'how often you do it', 'and explain how it affects your life'],
    part3: [
      'Why do people find it hard to keep healthy habits?',
      'Should the government tax unhealthy food?',
      'Are people today healthier than their grandparents were?',
      'What role should employers play in their staff’s health?'
    ] },
  { id: 'p2-event', topic: 'Describe a celebration or festival you enjoyed.',
    points: ['what the celebration was', 'where and when it took place', 'who you were with', 'and explain why you enjoyed it'],
    part3: [
      'Why are traditional festivals important to a society?',
      'Are celebrations becoming too commercial?',
      'How do young people celebrate differently from older generations?',
      'Should public holidays be based on religious or national events?'
    ] },
  { id: 'p2-tech', topic: 'Describe a piece of technology you find useful.',
    points: ['what it is', 'when you started using it', 'what you use it for', 'and explain why you find it useful'],
    part3: [
      'Has technology made people’s lives simpler or more complicated?',
      'Should there be an age limit for using smartphones?',
      'Which jobs might disappear because of new technology?',
      'Do older people benefit from technology as much as younger people?'
    ] },
  { id: 'p2-person', topic: 'Describe a person you know who is good at their job.',
    points: ['who the person is', 'what their job is', 'how you know them', 'and explain why you think they are good at it'],
    part3: [
      'What makes a job satisfying?',
      'Is salary the most important factor when choosing a job?',
      'Should people stay in one job for a long time or change jobs often?',
      'How will working life be different in the future?'
    ] },
  { id: 'p2-nature', topic: 'Describe a natural place you enjoy spending time in.',
    points: ['where it is', 'what it looks like', 'what you do there', 'and explain why you enjoy being there'],
    part3: [
      'Why is it important for cities to have green spaces?',
      'Do children today spend enough time outdoors?',
      'What can individuals do to protect the environment?',
      'Should some natural areas be closed to the public?'
    ] },
  { id: 'p2-goal', topic: 'Describe a goal you would like to achieve in the future.',
    points: ['what the goal is', 'when you set it', 'what you are doing to achieve it', 'and explain why it is important to you'],
    part3: [
      'Is it important for young people to have clear goals?',
      'Do people set unrealistic goals because of social media?',
      'Should success be measured by money?',
      'How can schools help students plan for the future?'
    ] },
  { id: 'p2-change', topic: 'Describe a change in your town or city that you noticed.',
    points: ['what the change was', 'when it happened', 'how it affected people', 'and explain whether you think it was positive'],
    part3: [
      'What are the main problems facing big cities today?',
      'Should old buildings be preserved or replaced with modern ones?',
      'Are people in cities happier than people in the countryside?',
      'Who should decide how a city develops: residents or experts?'
    ] },
  { id: 'p2-advice', topic: 'Describe a piece of advice you received that was useful.',
    points: ['who gave you the advice', 'what the advice was', 'when you received it', 'and explain why it was useful'],
    part3: [
      'Why do people often ignore good advice?',
      'Is advice from family more valuable than advice from experts?',
      'Do people rely too much on the internet for advice?',
      'What kind of advice do teenagers need most?'
    ] },
  { id: 'p2-language', topic: 'Describe your experience of learning a foreign language.',
    points: ['which language it was', 'how and where you learned it', 'what was difficult', 'and explain how it has helped you'],
    part3: [
      'Why do some people learn languages faster than others?',
      'Will translation software make language learning unnecessary?',
      'At what age should children start learning a second language?',
      'Is English becoming too dominant as a global language?'
    ] }
];

export const PART1_BY_ID = Object.fromEntries(PART1.map(t => [t.id, t]));
export const PART2_BY_ID = Object.fromEntries(PART2.map(t => [t.id, t]));

/* Bir oturumdaki her soru kimlikle tutulur: 'p1-home#0', 'p2-teacher', 'p2-teacher#p3-1' */
export const questionText = (qid) => {
  const [base, sub] = String(qid).split('#');
  if (PART1_BY_ID[base]) { const q = PART1_BY_ID[base].qs[Number(sub)]; return q ? { part: 1, text: q, topic: PART1_BY_ID[base].topic } : null; }
  const c = PART2_BY_ID[base];
  if (!c) return null;
  if (!sub) return { part: 2, text: c.topic, points: c.points, topic: c.topic };
  const m = /^p3-(\d)$/.exec(sub);
  const q = m && c.part3[Number(m[1])];
  return q ? { part: 3, text: q, topic: c.topic } : null;
};

/* Konuşma süresi önerileri (saniye) */
export const SPEAK_TIME = { 1: 30, 2: 120, 3: 60 };
export const PREP_TIME = 60;

export const SPEAKING_CRITERIA = [
  { id: 'FC', name: 'Fluency and Coherence' },
  { id: 'LR', name: 'Lexical Resource' },
  { id: 'GRA', name: 'Grammatical Range and Accuracy' }
];

/* Oturum türleri: soru listesini üret */
const pick = (arr, n, avoid = []) => {
  const pool = arr.filter(x => !avoid.includes(x.id));
  const src = pool.length >= n ? pool : arr;
  const a = [...src];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
};
export const SPEAKING_MODES = [
  { id: 'full', name: 'Tam deneme', desc: 'Part 1 (2 konu, 8 soru) + Part 2 konu kartı + Part 3 (4 soru) · ≈ 12–14 dk' },
  { id: 'p1', name: 'Yalnızca Part 1', desc: '2 konu, 8 kısa soru · ≈ 4–5 dk' },
  { id: 'p23', name: 'Part 2 + 3', desc: 'Konu kartı (1 dk hazırlık + 2 dk konuşma) ve 4 tartışma sorusu · ≈ 8 dk' }
];
export const buildSession = (mode, used = []) => {
  const p1 = () => pick(PART1, 2, used).flatMap(t => t.qs.map((_, i) => `${t.id}#${i}`));
  const p23 = () => { const c = pick(PART2, 1, used)[0]; return [c.id, ...c.part3.map((_, i) => `${c.id}#p3-${i}`)]; };
  if (mode === 'p1') return p1();
  if (mode === 'p23') return p23();
  return [...p1(), ...p23()];
};

/* Speaking bandı (telaffuz hariç): 3 kriterin ortalaması, en yakın 0.5'e */
export const speakingBand = (scores) => {
  const vals = SPEAKING_CRITERIA.map(c => scores?.[c.id]).filter(v => v != null);
  if (vals.length < 3) return null;
  return Math.round(vals.reduce((a, b) => a + Number(b), 0) / 3 * 2) / 2;
};
