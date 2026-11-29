import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 8 · 我想喝茶 (textbook pp. 56–63): wishes (想), shopping, prices, measure words. */
export const spec: Spec = {
  n: 8,
  emoji: '🍵',
  title: l('Я хочу выпить чаю (我想喝茶)', "I'd like some tea (我想喝茶)"),
  goal: l(
    'Сказать, чего хочешь («想»), спросить цену («多少钱»), назвать сумму в юанях и пользоваться счётными словами 个 и 口.',
    'Say what you want (想), ask a price (多少钱), name an amount in yuan and use the measure words 个 and 口.',
  ),
  texts: [
    {
      scene: l('В ресторане', 'In a restaurant'),
      audio: '08-1',
      lines: [
        ['A', '你想喝什么？', 'Nǐ xiǎng hē shénme?', 'Что ты хочешь выпить?', 'What would you like to drink?'],
        ['B', '我想喝茶。', 'Wǒ xiǎng hē chá.', 'Хочу чаю.', "I'd like some tea."],
        ['A', '你想吃什么？', 'Nǐ xiǎng chī shénme?', 'Что ты хочешь поесть?', 'What would you like to eat?'],
        ['B', '我想吃米饭。', 'Wǒ xiǎng chī mǐfàn.', 'Хочу риса.', "I'd like rice."],
      ],
      words: [
        ['想', 'xiǎng', 'хотеть, собираться', 'to want, would like'],
        ['喝', 'hē', 'пить', 'to drink'],
        ['茶', 'chá', 'чай', 'tea'],
        ['吃', 'chī', 'есть, кушать', 'to eat'],
        ['米饭', 'mǐfàn', 'варёный рис', 'cooked rice'],
      ],
      ex: [
        choice(l('Как сказать «Я хочу выпить чаю»?', 'How do you say "I want to drink tea"?'), ['我想喝茶。', '我喝想茶。', '我茶想喝。'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['喝', l('пить', 'to drink')], ['吃', l('есть', 'to eat')], ['茶', l('чай', 'tea')], ['米饭', l('рис', 'rice')]]),
        listen('你想吃什么', [l('Что ты хочешь поесть?', 'What do you want to eat?'), l('Что ты хочешь выпить?', 'What do you want to drink?'), l('Что ты любишь?', 'What do you like?')], 0),
      ],
    },
    {
      scene: l('В гостиной', 'In the living room'),
      audio: '08-2',
      lines: [
        ['A', '下午你想做什么？', 'Xiàwǔ nǐ xiǎng zuò shénme?', 'Что ты хочешь делать после обеда?', 'What would you like to do this afternoon?'],
        ['B', '下午我想去商店。', 'Xiàwǔ wǒ xiǎng qù shāngdiàn.', 'Хочу сходить в магазин.', "I'd like to go shopping."],
        ['A', '你想买什么？', 'Nǐ xiǎng mǎi shénme?', 'Что ты хочешь купить?', 'What do you want to buy?'],
        ['B', '我想买一个杯子。', 'Wǒ xiǎng mǎi yí ge bēizi.', 'Хочу купить чашку.', 'I want to buy a cup.'],
      ],
      words: [
        ['下午', 'xiàwǔ', 'после обеда, вторая половина дня', 'afternoon'],
        ['商店', 'shāngdiàn', 'магазин', 'shop, store'],
        ['买', 'mǎi', 'покупать', 'to buy, to purchase'],
        ['个', 'gè', '(общее счётное слово)', 'a general measure word'],
        ['杯子', 'bēizi', 'чашка, стакан', 'cup, glass'],
      ],
      ex: [
        choice(l('Что значит «买»?', 'What does "买" mean?'), ['покупать', 'пить', 'идти'], 0),
        build(l('Собери фразу: «Я хочу купить чашку»', 'Build: "I want to buy a cup"'), ['我', '想', '买', '一个', '杯子'], ['喝']),
        tf(l('В тексте 2 он хочет купить чашку.', 'In text 2 he wants to buy a cup.'), true),
      ],
    },
    {
      scene: l('В магазине', 'In a store'),
      audio: '08-3',
      lines: [
        ['A', '你好！这个杯子多少钱？', 'Nǐ hǎo! Zhège bēizi duōshao qián?', 'Здравствуйте! Сколько стоит эта чашка?', 'Hello! How much is this cup?'],
        ['B', '28块。', 'Èrshíbā kuài.', '28 юаней.', '28 yuan.'],
        ['A', '那个杯子多少钱？', 'Nàge bēizi duōshao qián?', 'А та чашка?', 'What about that one?'],
        ['B', '那个杯子18块钱。', 'Nàge bēizi shíbā kuài qián.', 'Та — 18 юаней.', 'That one is 18 yuan.'],
      ],
      words: [
        ['这', 'zhè', 'этот, это', 'this'],
        ['多少', 'duōshao', 'сколько', 'how many, how much'],
        ['钱', 'qián', 'деньги', 'money'],
        ['块', 'kuài', 'куай (разговорное «юань»)', 'a unit of money, same as "yuan"'],
        ['那', 'nà', 'тот, то', 'that'],
      ],
      ex: [
        choice(l('Как спросить цену?', 'How do you ask the price?'), ['多少钱？', '几岁？', '什么？'], 0),
        choice(l('Как сказать «28 юаней»?', 'How do you say "28 yuan"?'), ['28块', '八二十块', '块28'], 0),
        listen('这个杯子多少钱', [l('Сколько стоит эта чашка?', 'How much is this cup?'), l('Что ты хочешь купить?', 'What do you want to buy?'), l('Где магазин?', 'Where is the shop?')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Модальный глагол «想»', 'Note 1 · The modal verb 想'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**想** перед глаголом выражает **желание или план**: «хотеть, собираться». 我想学汉语。 明天我想去学校看书。 我想买一个杯子。',
            '**想** before a verb expresses **a wish or plan**: "want to, would like to". 我想学汉语。 明天我想去学校看书。 我想买一个杯子。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '我想学汉语。', tr: l('Я хочу учить китайский.', 'I want to learn Chinese.') },
            { ko: '明天我想去学校看书。', tr: l('Завтра я хочу пойти в школу читать.', 'Tomorrow I want to go to school to read.') },
            { ko: '我想买一个杯子。', tr: l('Я хочу купить чашку.', 'I want to buy a cup.') },
          ],
        },
      ],
      ex: [
        choice(l('Как сказать «Я хочу учить китайский»?', 'How do you say "I want to learn Chinese"?'), ['我想学汉语。', '我学想汉语。', '我汉语想学。'], 0),
        build(l('Собери вопрос: «Что ты хочешь поесть?»', 'Build: "What do you want to eat?"'), ['你', '想', '吃', '什么'], ['喝']),
      ],
    },
    {
      title: l('Заметка 2 · Вопросительное слово «多少»', 'Note 2 · The question word 多少'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**多少** спрашивает о количестве **больше десяти** (для малого числа — 几). Счётное слово после него можно опускать. Цена: **……多少钱？**',
            '**多少** asks about a number **larger than ten** (for small numbers use 几). The measure word after it can be omitted. Price: **……多少钱？**',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你们学校有多少(个)学生？', tr: l('Сколько учеников в вашей школе?', 'How many students are there in your school?') },
            { ko: '你有多少(个)汉语老师？', tr: l('Сколько у тебя учителей китайского?', 'How many Chinese teachers do you have?') },
            { ko: '这个杯子多少钱？', tr: l('Сколько стоит эта чашка?', 'How much is this cup?') },
          ],
        },
      ],
      ex: [choice(l('Какое слово спрашивает «сколько» для больших чисел?', 'Which word asks "how many" for big numbers?'), ['多少', '几', '谁'], 0)],
    },
    {
      title: l('Заметка 3 · Счётные слова «个» и «口»', 'Note 3 · The measure words 个 and 口'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**个** — самое частое счётное слово, ставится перед существительным: 三个老师, 五个学生, 一个杯子. **口** — счётное слово для **членов семьи**: 我家有三口人。',
            '**个** is the most common measure word, put before a noun: 三个老师, 五个学生, 一个杯子. **口** is the measure word for **family members**: 我家有三口人。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '三个老师', tr: l('три учителя', 'three teachers') },
            { ko: '五个学生', tr: l('пять учеников', 'five students') },
            { ko: '一个杯子', tr: l('одна чашка', 'one cup') },
            { ko: '李老师家有六口人。', tr: l('В семье учителя Ли шесть человек.', "There are six people in Teacher Li's family.") },
          ],
        },
      ],
      ex: [
        choice(l('Как сказать «три учителя»?', 'How do you say "three teachers"?'), ['三个老师', '三口老师', '三老师个'], 0),
        cloze('我家有三___人。', l('В моей семье три человека.', 'There are three people in my family.'), ['口', '个', '块'], 0),
      ],
    },
    {
      title: l('Заметка 4 · Как называть деньги', 'Note 4 · Expressing the amount of money'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Основная единица юаня — **元**, в разговоре говорят **块**: 一块, 五块, 十块, 五十块, 一百块.',
            'The basic unit of Renminbi is **元**, in spoken Chinese **块** is used: 一块, 五块, 十块, 五十块, 一百块.',
          ),
        },
        {
          type: 'table',
          head: [l('Сумма', 'Amount'), l('Иероглифы', 'Characters'), 'Pinyin'],
          rows: [['1 ¥', '一块', 'yí kuài'], ['5 ¥', '五块', 'wǔ kuài'], ['10 ¥', '十块', 'shí kuài'], ['18 ¥', '十八块', 'shíbā kuài'], ['28 ¥', '二十八块', 'èrshíbā kuài'], ['50 ¥', '五十块', 'wǔshí kuài'], ['100 ¥', '一百块', 'yì bǎi kuài']],
        },
      ],
      ex: [
        choice(l('Как в разговоре говорят «юань»?', 'What is "yuan" in spoken Chinese?'), ['块', '个', '口'], 0),
        listen('五十块', [l('50 юаней', '50 yuan'), l('15 юаней', '15 yuan'), l('5 юаней', '5 yuan')], 0),
      ],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '你想吃什么？', tr: l('Nǐ xiǎng chī shénme? — Что ты хочешь поесть?', 'Nǐ xiǎng chī shénme? — What do you want to eat?') },
            { ko: '你想喝什么？', tr: l('Что ты хочешь выпить?', 'What do you want to drink?') },
            { ko: '明天下午你想做什么？', tr: l('Что ты хочешь делать завтра после обеда?', 'What do you want to do tomorrow afternoon?') },
            { ko: '你去哪个商店买杯子？', tr: l('В какой магазин ты пойдёшь за чашкой?', 'Which shop will you go to to buy a cup?') },
            { ko: '一个杯子多少钱？', tr: l('Сколько стоит одна чашка?', 'How much is one cup?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 明天我想去＿＿买＿＿。 / 今天我想吃＿＿。 / 下午我想去＿＿看＿＿。 / 请问，这个杯子＿＿钱？', 'Describing pictures: 明天我想去＿＿买＿＿。 / 今天我想吃＿＿。 / 下午我想去＿＿看＿＿。 / 请问，这个杯子＿＿钱？'),
        },
      ],
      ex: [choice(l('Что значит «下午»?', 'What does "下午" mean?'), ['после обеда', 'утро', 'вечер'], 0)],
    },
    {
      title: l('Пиньинь: сочетания тонов (3) — 3-й тон и другие', 'Pinyin: tone collocation (3) — 3rd tone + other tones'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**3-й тон + 1-й / 2-й / 3-й / 4-й**. Образцы: shǒujī (手机), shǒuzhuó (手镯), shǒubiǎo (手表), shǒutào (手套). Помни: 3 + 3 → 2 + 3.',
            '**3rd tone + 1st / 2nd / 3rd / 4th**. Models: shǒujī (手机), shǒuzhuó (手镯), shǒubiǎo (手表), shǒutào (手套). Remember: 3 + 3 → 2 + 3.',
          ),
        },
        { type: 'audio', src: tbAudio('08-4'), title: l('Запись 08-4: сочетания тонов', 'Track 08-4: tone collocations') },
        { type: 'p', text: l('lǎoshī · lǎorén · yǔsǎn · yǒu yòng · měi tiān · měi nián · měihǎo · měilì · hǎibiān · hǎimián · xǐ zǎo · gǎnxiè · yǐjīng · yǐqián · biǎoyǎn · biǎoxiàn', 'lǎoshī · lǎorén · yǔsǎn · yǒu yòng · měi tiān · měi nián · měihǎo · měilì · hǎibiān · hǎimián · xǐ zǎo · gǎnxiè · yǐjīng · yǐqián · biǎoyǎn · biǎoxiàn') },
      ],
      ex: [
        listen('shǒujī', [l('Мобильный телефон', 'Mobile phone'), l('Часы', 'Watch'), l('Перчатки', 'Gloves')], 0),
        choice(l('Как читается «lǎoshī» (3 + 1)?', 'Which tone pattern is "lǎoshī"?'), ['3 + 1', '1 + 3', '2 + 4'], 0),
      ],
    },
    {
      title: l('Иероглифы: 少, 个, строение (3) и радикалы', 'Characters: 少, 个, structure (3) and radicals'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '少', tr: l('shǎo — мало (противоположно 多)', 'shǎo — few, little (opposite of 多)') },
            { ko: '个', tr: l('gè — человек; счётное слово', 'gè — person; a measure word') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Строение (3)**: **верх-низ** (是, 爸) и **верх-середина-низ** (茶, 高).',
            '**Structure (3)**: **top-bottom** (是, 爸) and **top-middle-bottom** (茶, 高).',
          ),
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['钅', l('«металл»', 'metal'), '钟 zhōng, 钱 qián'], ['口', l('«рот»', 'mouth'), '吃 chī, 喝 hē']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['少', l('мало', 'few')], ['钱', l('деньги', 'money')], ['吃', l('есть', 'to eat')], ['喝', l('пить', 'to drink')]]),
        choice(l('Какой радикал связан с едой и ртом?', 'Which radical relates to the mouth and eating?'), ['口', '钅', '氵'], 0),
      ],
    },
    {
      title: l('Применение: чего ты хочешь?', 'Application: what do you want?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '今天下午你想做什么？', py: 'Jīntiān xiàwǔ nǐ xiǎng zuò shénme?', tr: l('Что ты хочешь делать сегодня после обеда?', 'What would you like to do this afternoon?') },
            { who: 'B', ko: '我想去商店买杯子。', py: 'Wǒ xiǎng qù shāngdiàn mǎi bēizi.', tr: l('Хочу пойти в магазин за чашкой.', 'I want to go to the shop to buy a cup.') },
            { who: 'A', ko: '你们班有多少个学生？', py: 'Nǐmen bān yǒu duōshao ge xuésheng?', tr: l('Сколько учеников в вашем классе?', 'How many students are in your class?') },
            { who: 'B', ko: '我们班有十五个学生。', py: 'Wǒmen bān yǒu shíwǔ ge xuésheng.', tr: l('В нашем классе пятнадцать учеников.', 'There are fifteen students in our class.') },
          ],
        },
        {
          type: 'p',
          text: l('В группе спроси, какие планы у каждого на неделю: 去学校, 去商店.', 'In a group ask about each person’s plans for the week: 去学校, 去商店.'),
        },
      ],
      ex: [choice(l('Что значит «班»?', 'What does "班" mean?'), ['класс (группа)', 'школа', 'учитель'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «想»?', 'What does "想" mean?'), ['хотеть', 'покупать', 'пить'], 0),
    choice(l('Что значит «多少钱»?', 'What does "多少钱" mean?'), ['сколько стоит', 'сколько лет', 'что это'], 0),
    choice(l('Что значит «商店»?', 'What does "商店" mean?'), ['магазин', 'школа', 'ресторан'], 0),
    choice(l('Как сказать «Я хочу выпить чаю»?', 'How do you say "I want to drink tea"?'), ['我想喝茶。', '我喝想茶。', '我茶想喝。'], 0),
    choice(l('Как спросить «Что ты хочешь купить?»', 'How do you ask "What do you want to buy?"'), ['你想买什么？', '你买想什么？', '你想什么买？'], 0),
    choice(l('Как сказать «28 юаней»?', 'How do you say "28 yuan"?'), ['二十八块', '八二十块', '块二十八'], 0),
    cloze('我想买一___杯子。', l('Я хочу купить чашку.', 'I want to buy a cup.'), ['个', '口', '块'], 0),
    cloze('这个杯子多少___？', l('Сколько стоит эта чашка?', 'How much is this cup?'), ['钱', '个', '想'], 0),
    listen('我想喝茶', [l('Я хочу чаю', 'I want some tea'), l('Я хочу рис', 'I want rice'), l('Я хочу купить чашку', 'I want to buy a cup')], 0),
    listen('那个杯子十八块钱', [l('Та чашка стоит 18 юаней', 'That cup is 18 yuan'), l('Эта чашка стоит 28 юаней', 'This cup is 28 yuan'), l('Чашка стоит 80 юаней', 'The cup is 80 yuan')], 0),
    listen('下午我想去商店', [l('После обеда я хочу в магазин', 'This afternoon I want to go to the shop'), l('Утром я хочу в школу', 'In the morning I want to go to school'), l('Вечером я хочу домой', 'In the evening I want to go home')], 0),
    build(l('Собери фразу: «Я хочу съесть рис»', 'Build: "I want to eat rice"'), ['我', '想', '吃', '米饭'], ['喝']),
    build(l('Собери вопрос: «Сколько стоит эта чашка?»', 'Build: "How much is this cup?"'), ['这个', '杯子', '多少', '钱'], ['几']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['这', l('этот', 'this')], ['那', l('тот', 'that')], ['钱', l('деньги', 'money')], ['茶', l('чай', 'tea')]]),
    tf(l('«口» — счётное слово для членов семьи.', '口 is the measure word for family members.'), true),
    tf(l('«几» чаще всего спрашивает о больших числах.', '几 usually asks about big numbers.'), false),
    choice(l('Какой радикал значит «металл»?', 'Which radical means "metal"?'), ['钅', '口', '氵'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['少', l('мало', 'few')], ['吃', l('есть', 'to eat')], ['喝', l('пить', 'to drink')], ['买', l('покупать', 'to buy')]]),
  ],
};
