import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 15 · 我是坐飞机来的 (textbook pp. 112–119): the 是……的 structure, years and full dates, travel. */
export const spec: Spec = {
  n: 15,
  emoji: '✈️',
  title: l('Я приехал на самолёте (我是坐飞机来的)', 'I came here by air (我是坐飞机来的)'),
  goal: l(
    'Выделить время, место и способ уже случившегося действия конструкцией «是……的»; назвать год и полную дату.',
    'Emphasise the time, place or manner of something that has happened with 是……的; say years and full dates.',
  ),
  texts: [
    {
      scene: l('За обеденным столом', 'At the dining table'),
      audio: '15-1',
      lines: [
        ['A', '你和李小姐是什么时候认识的？', 'Nǐ hé Lǐ xiǎojiě shì shénme shíhou rènshi de?', 'Когда вы с госпожой Ли познакомились?', 'When did you and Miss Li first meet?'],
        ['B', '我们是2011年9月认识的。', 'Wǒmen shì èr líng yī yī nián jiǔ yuè rènshi de.', 'Мы познакомились в сентябре 2011 года.', 'We met in September, 2011.'],
        ['A', '你们在哪儿认识的？', 'Nǐmen zài nǎr rènshi de?', 'Где вы познакомились?', 'Where did you meet each other?'],
        ['B', '我们是在学校认识的，她是我大学同学。', 'Wǒmen shì zài xuéxiào rènshi de, tā shì wǒ dàxué tóngxué.', 'Мы познакомились в университете, она моя однокурсница.', 'We met in our university. She was my classmate.'],
      ],
      words: [
        ['认识', 'rènshi', 'знать, знакомиться', 'to meet, to know'],
        ['年', 'nián', 'год', 'year'],
        ['大学', 'dàxué', 'университет', 'college, university'],
      ],
      ex: [
        choice(l('Как спросить «Когда вы познакомились?»', 'How do you ask "When did you meet?"'), ['你们是什么时候认识的？', '你们认识什么时候的？', '你们是认识什么时候？'], 0),
        build(l('Собери фразу: «Мы познакомились в университете»', 'Build: "We met at university"'), ['我们', '是', '在', '大学', '认识的'], ['不']),
        listen('我们是2011年9月认识的', [l('Мы познакомились в сентябре 2011 года', 'We met in September 2011'), l('Мы познакомились в 2001 году', 'We met in 2001'), l('Мы встретимся в сентябре', 'We will meet in September')], 0),
      ],
    },
    {
      scene: l('У входа в отель', 'Outside a hotel'),
      audio: '15-2',
      lines: [
        ['A', '你们是怎么来饭店的？', 'Nǐmen shì zěnme lái fàndiàn de?', 'Как вы приехали в отель?', 'How did you come here?'],
        ['B', '我们是坐出租车来的。', 'Wǒmen shì zuò chūzūchē lái de.', 'Мы приехали на такси.', 'We came by taxi.'],
        ['A', '李先生呢？', 'Lǐ xiānsheng ne?', 'А господин Ли?', 'What about Mr. Li?'],
        ['B', '他是和朋友一起开车来的。', 'Tā shì hé péngyou yìqǐ kāi chē lái de.', 'Он приехал на машине с другом.', 'He drove here with his friend.'],
      ],
      words: [
        ['饭店', 'fàndiàn', 'отель, ресторан', 'hotel, restaurant'],
        ['出租车', 'chūzūchē', 'такси', 'taxi, cab'],
        ['一起', 'yìqǐ', 'вместе', 'together'],
      ],
      ex: [
        choice(l('Как сказать «Мы приехали на такси»?', 'How do you say "We came by taxi"?'), ['我们是坐出租车来的。', '我们坐是出租车来的。', '我们是来坐出租车的。'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['出租车', l('такси', 'taxi')], ['饭店', l('отель', 'hotel')], ['一起', l('вместе', 'together')], ['开车', l('вести машину', 'to drive')]]),
        tf(l('В тексте 2 господин Ли приехал на машине вместе с другом.', 'In text 2 Mr. Li drove with a friend.'), true),
      ],
    },
    {
      scene: l('В компании', 'In the company'),
      audio: '15-3',
      lines: [
        ['A', '很高兴认识您！李小姐。', 'Hěn gāoxìng rènshi nín! Lǐ xiǎojiě.', 'Очень рад познакомиться, госпожа Ли!', 'Nice to meet you, Miss Li.'],
        ['B', '认识你我也很高兴！', 'Rènshi nǐ wǒ yě hěn gāoxìng!', 'Я тоже очень рада!', 'Nice to meet you too.'],
        ['A', '听张先生说，您是坐飞机来北京的？', 'Tīng Zhāng xiānsheng shuō, nín shì zuò fēijī lái Běijīng de?', 'Господин Чжан говорил, что вы приехали в Пекин на самолёте?', "Mr. Zhang said you came to Beijing by plane, didn't you?"],
        ['B', '是的。', 'Shì de.', 'Да.', 'Yes, I did.'],
      ],
      words: [
        ['高兴', 'gāoxìng', 'рад, весёлый', 'glad, happy'],
        ['听', 'tīng', 'слушать', 'to listen'],
        ['飞机', 'fēijī', 'самолёт', 'airplane'],
      ],
      ex: [
        choice(l('Как сказать «Очень рад познакомиться»?', 'How do you say "Nice to meet you"?'), ['很高兴认识你！', '很认识高兴你！', '高兴很你认识！'], 0),
        cloze('她是坐飞机来北京___。', l('Она приехала в Пекин на самолёте.', 'She came to Beijing by plane.'), ['的', '了', '吗'], 0),
        listen('认识你我也很高兴', [l('Я тоже рад познакомиться', 'I am happy to meet you too'), l('Я не знаю тебя', "I don't know you"), l('Мы познакомились в 2011 году', 'We met in 2011')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Конструкция «是……的»', 'Note 1 · The structure 是……的'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Если действие **уже произошло**, а мы подчёркиваем его **время, место или способ**, говорят «**是 + время/место/способ + глагол + 的**»: 我是昨天来的。 这是在北京买的。 你们是怎么来饭店的？ В утверждении и вопросе **是** можно опустить, в отрицании — нет: 我不是昨天来的。',
            'When the action **has already happened** and we stress **its time, place or manner**, we use "**是 + time/place/manner + verb + 的**": 我是昨天来的。 这是在北京买的。 你们是怎么来饭店的？ In statements and questions **是** may be omitted, but not in negatives: 我不是昨天来的。',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), '是', l('Время / место / способ', 'Time / place / manner'), l('Глагол', 'Verb'), '的'],
          rows: [['我', '是', '昨天', '来', '的。'], ['这', '是', '在北京', '买', '的。'], ['你们', '是', '怎么', '来饭店', '的？']],
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), '不', '是', l('Время / место / способ', 'Time / place / manner'), l('Глагол', 'Verb'), '的'],
          rows: [['我', '不', '是', '昨天', '来', '的。'], ['这', '不', '是', '在北京', '买', '的。'], ['我们', '不', '是', '坐出租车', '来', '的。']],
        },
      ],
      ex: [
        choice(l('Как сказать «Я приехал вчера» с «是……的»?', 'How do you say "I came yesterday" with 是……的?'), ['我是昨天来的。', '我昨天是来的。', '我是来昨天的。'], 0),
        choice(l('Как отрицать «我是昨天来的»?', 'How do you negate "我是昨天来的"?'), ['我不是昨天来的。', '我是不昨天来的。', '我是昨天不来的。'], 0),
        build(l('Собери фразу: «Это куплено в Пекине»', 'Build: "This was bought in Beijing"'), ['这', '是', '在北京', '买', '的'], ['不']),
      ],
    },
    {
      title: l('Заметка 2 · Даты: год, месяц, число, день недели', 'Note 2 · Dates: year, month, day, weekday'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Дата тоже идёт **от большего к меньшему**: **год** читают по **цифрам** + 年, потом 月, 日/号, потом 星期. 2008年8月8号，星期五 — èr líng líng bā nián bā yuè bā hào, xīngqī wǔ.',
            'A date also goes **from bigger to smaller**: the **year** is read digit by digit + 年, then 月, 日/号, then 星期. 2008年8月8号，星期五 — èr líng líng bā nián bā yuè bā hào, xīngqī wǔ.',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '明天是2014年5月11号。', tr: l('Завтра 11 мая 2014 года.', 'Tomorrow is May 11th, 2014.') },
            { ko: '今天几号？星期几？ — 今天9月10号，星期三。', tr: l('Какое сегодня число? Какой день? — 10 сентября, среда.', "What's the date? What day is it? — September 10th, Wednesday.") },
            { ko: '我们是2011年9月认识的。', tr: l('Мы познакомились в сентябре 2011 года.', 'We met in September 2011.') },
          ],
        },
      ],
      ex: [
        listen('二零零八年八月八号', [l('8 августа 2008 года', 'August 8th, 2008'), l('8 августа 2018 года', 'August 8th, 2018'), l('18 августа 2008 года', 'August 18th, 2008')], 0),
        choice(l('Как читается год «2011»?', 'How is the year "2011" read?'), ['二零一一年', '二千十一年', '二十一年'], 0),
      ],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '她们是什么时候认识的？', tr: l('Tāmen shì shénme shíhou rènshi de? — Когда они познакомились?', 'When did they meet?') },
            { ko: '她们是在哪儿认识的？', tr: l('Где они познакомились?', 'Where did they meet?') },
            { ko: '他们是怎么去饭店的？', tr: l('Как они поехали в отель?', 'How did they go to the hotel?') },
            { ko: '李先生是坐出租车去饭店的吗？', tr: l('Господин Ли поехал в отель на такси?', 'Did Mr. Li go to the hotel by taxi?') },
            { ko: '李小姐是怎么来北京的？', tr: l('Как госпожа Ли приехала в Пекин?', 'How did Miss Li come to Beijing?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 我们是在巴黎＿＿的。 / 我没看见李老师，她是什么时候＿＿的？ / 这些衣服不是＿＿今天＿＿的，是昨天买的。 / 我们是一起＿＿来的，我不喜欢坐出租车。', 'Describing pictures: 我们是在巴黎＿＿的。 / 我没看见李老师，她是什么时候＿＿的？ / 这些衣服不是＿＿今天＿＿的，是昨天买的。 / 我们是一起＿＿来的，我不喜欢坐出租车。'),
        },
      ],
      ex: [choice(l('Что значит «怎么来»?', 'What does "怎么来" ask?'), ['как приехать', 'когда приехать', 'куда приехать'], 0)],
    },
    {
      title: l('Пиньинь: трёхсложные слова, начинающиеся с 4-го тона', 'Pinyin: three-syllable words starting with a fourth tone'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Трёхсложные слова: **4-й тон + …**: 4+1+1 (diànbīngxiāng — холодильник), 4+1+2 (Màidāngláo — «Макдоналдс»), 4+1+4 (bàngōngshì — офис), 4+3+3 (dàshǐguǎn — посольство), 4+4+4 (Àoyùnhuì — Олимпийские игры).',
            'Three-syllable words: **4th tone + …**: 4+1+1 (diànbīngxiāng — refrigerator), 4+1+2 (Màidāngláo — McDonald’s), 4+1+4 (bàngōngshì — office), 4+3+3 (dàshǐguǎn — embassy), 4+4+4 (Àoyùnhuì — Olympic Games).',
          ),
        },
        { type: 'audio', src: tbAudio('15-4'), title: l('Запись 15-4: трёхсложные слова (4)', 'Track 15-4: three-syllable words (4)') },
        {
          type: 'table',
          head: [l('Схема', 'Pattern'), l('Слово', 'Word'), l('Значение', 'Meaning')],
          rows: [
            ['4+1+1', 'diànbīngxiāng', l('холодильник', 'refrigerator')], ['4+1+2', 'Màidāngláo', l('«Макдоналдс»', "McDonald's")], ['4+1+3', 'jiànshēnguǎn', l('спортзал', 'gym')], ['4+1+4', 'bàngōngshì', l('офис', 'office')],
            ['4+2+1', 'chàng guógē', l('петь гимн', 'to sing the national anthem')], ['4+2+2', 'kàn zúqiú', l('смотреть футбол', 'to watch football')], ['4+3+3', 'dàshǐguǎn', l('посольство', 'embassy')], ['4+4+4', 'Àoyùnhuì', l('Олимпийские игры', 'Olympic Games')],
          ],
        },
      ],
      ex: [
        listen('bàngōngshì', [l('Офис', 'Office'), l('Посольство', 'Embassy'), l('Холодильник', 'Refrigerator')], 0),
        listen('Àoyùnhuì', [l('Олимпийские игры', 'Olympic Games'), l('Футбол', 'Football'), l('Спортзал', 'Gym')], 0),
      ],
    },
    {
      title: l('Иероглифы: 年, 出, 飞 и радикалы 艹, 宀', 'Characters: 年, 出, 飞 and the radicals 艹, 宀'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '年', tr: l('nián — год', 'nián — year') },
            { ko: '出', tr: l('chū — выходить, выезжать', 'chū — to go or come out') },
            { ko: '飞', tr: l('fēi — летать', 'fēi — to fly') },
          ],
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['艹', l('«трава»: растения', 'grass, plants'), '茶 chá, 菜 cài'], ['宀', l('«крыша»: дом', 'houses'), '安 ān, 家 jiā']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['年', l('год', 'year')], ['出', l('выходить', 'to go out')], ['飞', l('летать', 'to fly')], ['家', l('дом, семья', 'home')]]),
        choice(l('Какой радикал связан с растениями?', 'Which radical relates to plants?'), ['艹', '宀', '日'], 0),
      ],
    },
    {
      title: l('Применение и культура: где и когда ты это купил?', 'Application and culture: where and when did you buy it?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '这个是在哪儿买的？', py: 'Zhège shì zài nǎr mǎi de?', tr: l('Где это куплено?', 'Where was this bought?') },
            { who: 'B', ko: '在商店买的。', py: 'Zài shāngdiàn mǎi de.', tr: l('В магазине.', 'In a shop.') },
            { who: 'A', ko: '什么时候买的？', py: 'Shénme shíhou mǎi de?', tr: l('Когда купили?', 'When was it bought?') },
            { who: 'B', ko: '昨天买的。', py: 'Zuótiān mǎi de.', tr: l('Вчера.', 'Yesterday.') },
          ],
        },
        {
          type: 'p',
          text: l(
            'Групповая работа: спроси у друзей, что они умеют, когда начали учить китайский и где: 你是什么时候开始学汉语的？ 你是在哪儿学的？',
            'Group work: ask friends what they can do and when and where they started learning Chinese: 你是什么时候开始学汉语的？ 你是在哪儿学的？',
          ),
        },
        {
          type: 'p',
          text: l(
            '**Культура — средства связи.** В Китае распространены стационарные и мобильные телефоны. Номер стационарного — обычно 6–8 цифр (2027816, 82304156), мобильного — всегда **11 цифр** (13576983311). Мобильный читают с паузами **3-4-4** (139-0107-8866), а цифру 1 говорят **yāo**.',
            '**Culture — communication tools.** In China there are fixed telephones and mobile phones. A fixed number usually has 6–8 digits (2027816, 82304156); a mobile number always has **11 digits** (13576983311). A mobile number is read with pauses **3-4-4** (139-0107-8866), and the digit 1 is read **yāo**.',
          ),
        },
      ],
      ex: [
        choice(l('Сколько цифр в китайском мобильном номере?', 'How many digits does a Chinese mobile number have?'), ['11', '8', '6'], 0),
        choice(l('Как читают цифру 1 в телефонном номере?', 'How is the digit 1 read in a phone number?'), ['yāo', 'yī', 'liǎng'], 0),
      ],
    },
  ],
  exam: [
    choice(l('Что значит «认识»?', 'What does "认识" mean?'), ['знать, знакомиться', 'слушать', 'любить'], 0),
    choice(l('Что значит «飞机»?', 'What does "飞机" mean?'), ['самолёт', 'такси', 'отель'], 0),
    choice(l('Что значит «高兴»?', 'What does "高兴" mean?'), ['рад', 'устал', 'занят'], 0),
    choice(l('Как сказать «Я приехал вчера» с «是……的»?', 'How do you say "I came yesterday" with 是……的?'), ['我是昨天来的。', '我昨天是来的。', '我是来昨天的。'], 0),
    choice(l('Как отрицать «我是昨天来的»?', 'How do you negate "我是昨天来的"?'), ['我不是昨天来的。', '我是不昨天来的。', '我是昨天不来的。'], 0),
    choice(l('Как спросить «Как вы приехали?»', 'How do you ask "How did you come?"'), ['你们是怎么来的？', '你们怎么是来的？', '你们是来怎么的？'], 0),
    cloze('我们是坐出租车来___。', l('Мы приехали на такси.', 'We came by taxi.'), ['的', '了', '吗'], 0),
    cloze('我们是2011年9月认识___。', l('Мы познакомились в сентябре 2011 года.', 'We met in September 2011.'), ['的', '了', '呢'], 0),
    listen('你们是在哪儿认识的', [l('Где вы познакомились?', 'Where did you meet?'), l('Когда вы познакомились?', 'When did you meet?'), l('Как вы познакомились?', 'How did you meet?')], 0),
    listen('他是和朋友一起开车来的', [l('Он приехал на машине с другом', 'He drove here with his friend'), l('Он приехал на самолёте', 'He came by plane'), l('Он приехал один', 'He came alone')], 0),
    listen('二零一四年五月十一号', [l('11 мая 2014 года', 'May 11th, 2014'), l('5 ноября 2014 года', 'November 5th, 2014'), l('11 мая 2004 года', 'May 11th, 2004')], 0),
    build(l('Собери фразу: «Они приехали на такси»', 'Build: "They came by taxi"'), ['他们', '是', '坐出租车', '来', '的'], ['不']),
    build(l('Собери вопрос: «Когда вы познакомились?»', 'Build: "When did you meet?"'), ['你们', '是', '什么时候', '认识', '的'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['年', l('год', 'year')], ['大学', l('университет', 'university')], ['听', l('слушать', 'to listen')], ['一起', l('вместе', 'together')]]),
    tf(l('«是……的» подчёркивает время, место или способ уже случившегося действия.', '是……的 stresses the time, place or manner of an action that has happened.'), true),
    tf(l('В отрицании «是» можно опустить.', 'In a negative sentence 是 can be omitted.'), false),
    choice(l('Сколько цифр в китайском мобильном номере?', 'How many digits does a Chinese mobile number have?'), ['11', '8', '6'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['年', l('год', 'year')], ['出', l('выходить', 'to go out')], ['飞', l('летать', 'to fly')], ['家', l('дом', 'home')]]),
  ],
};
