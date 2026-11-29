import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 10 · 我能坐这儿吗 (textbook pp. 72–81): "there is" (有), "and" (和), can/may (能), polite "please" (请). */
export const spec: Spec = {
  n: 10,
  emoji: '🪑',
  title: l('Можно мне сесть здесь (我能坐这儿吗)', 'Can I sit here (我能坐这儿吗)'),
  goal: l(
    'Сказать, что где лежит и стоит («有»), перечислять с «和», просить разрешения с «能» и вежливо просить с «请».',
    'Say what is where (有), list things with 和, ask permission with 能 and make polite requests with 请.',
  ),
  texts: [
    {
      scene: l('В офисе', 'In the office'),
      audio: '10-1',
      lines: [
        ['A', '桌子上有什么？', 'Zhuōzi shang yǒu shénme?', 'Что на столе?', 'What is on the desk?'],
        ['B', '桌子上有一个电脑和一本书。', 'Zhuōzi shang yǒu yí ge diànnǎo hé yì běn shū.', 'На столе компьютер и книга.', 'There is a computer and a book.'],
        ['A', '杯子在哪儿？', 'Bēizi zài nǎr?', 'Где чашка?', 'Where is the cup?'],
        ['B', '杯子在桌子里。', 'Bēizi zài zhuōzi li.', 'Чашка в столе.', "It's in the desk."],
      ],
      words: [
        ['桌子', 'zhuōzi', 'стол', 'desk, table'],
        ['上', 'shang', 'на, сверху', 'up, above'],
        ['电脑', 'diànnǎo', 'компьютер', 'computer'],
        ['和', 'hé', 'и', 'and'],
        ['本', 'běn', '(счётное слово для книг)', 'a measure word for books'],
        ['里', 'li', 'внутри, в', 'inner, inside, interior'],
      ],
      ex: [
        choice(l('Как сказать «На столе есть компьютер»?', 'How do you say "There is a computer on the desk"?'), ['桌子上有电脑。', '桌子有上电脑。', '电脑有桌子上。'], 0),
        choice(l('Какое счётное слово для книг?', 'Which measure word is for books?'), ['本', '口', '块'], 0),
        listen('桌子上有什么', [l('Что на столе?', 'What is on the desk?'), l('Где стол?', 'Where is the desk?'), l('Что у тебя есть?', 'What do you have?')], 0),
      ],
    },
    {
      scene: l('В спортзале', 'In the gym'),
      audio: '10-2',
      lines: [
        ['A', '前面那个人叫什么名字？', 'Qiánmiàn nàge rén jiào shénme míngzi?', 'Как зовут того человека впереди?', 'Who is the person in the front?'],
        ['B', '她叫王方，在医院工作。', 'Tā jiào Wáng Fāng, zài yīyuàn gōngzuò.', 'Её зовут Ван Фан, она работает в больнице.', 'She is Wang Fang. She works in a hospital.'],
        ['A', '后面那个人呢？他叫什么名字？', 'Hòumiàn nàge rén ne? Tā jiào shénme míngzi?', 'А тот, что сзади? Как его зовут?', 'What about the person at the back? What\'s his name?'],
        ['B', '他叫谢朋，在商店工作。', 'Tā jiào Xiè Péng, zài shāngdiàn gōngzuò.', 'Его зовут Се Пэн, он работает в магазине.', 'He is Xie Peng. He works in a store.'],
      ],
      words: [
        ['前面', 'qiánmiàn', 'впереди', 'front'],
        ['后面', 'hòumiàn', 'сзади', 'back'],
        ['王方', 'Wáng Fāng', 'Ван Фан (имя)', 'Wang Fang, name of a person'],
        ['谢朋', 'Xiè Péng', 'Се Пэн (имя)', 'Xie Peng, name of a person'],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['前面', l('впереди', 'in front')], ['后面', l('сзади', 'behind')], ['上', l('на, сверху', 'on, above')], ['里', l('внутри', 'inside')]]),
        tf(l('В тексте 2 Се Пэн работает в магазине.', 'In text 2 Xie Peng works in a shop.'), true),
      ],
    },
    {
      scene: l('В библиотеке', 'In the library'),
      audio: '10-3',
      lines: [
        ['A', '这儿有人吗？', 'Zhèr yǒu rén ma?', 'Здесь кто-нибудь сидит?', 'Is this seat taken?'],
        ['B', '没有。', 'Méi yǒu.', 'Нет.', "No, it isn't."],
        ['A', '我能坐这儿吗？', 'Wǒ néng zuò zhèr ma?', 'Можно мне сесть здесь?', 'Can I sit here?'],
        ['B', '请坐。', 'Qǐng zuò.', 'Пожалуйста, садитесь.', 'Yes, please.'],
      ],
      words: [
        ['这儿', 'zhèr', 'здесь', 'here'],
        ['没有', 'méiyǒu', 'нет, не иметь', 'there is not'],
        ['能', 'néng', 'мочь, можно', 'can, may'],
        ['坐', 'zuò', 'сидеть, садиться', 'to sit, to be seated'],
      ],
      ex: [
        choice(l('Как попросить разрешения сесть?', 'How do you ask permission to sit?'), ['我能坐这儿吗？', '我是坐这儿吗？', '我会坐这儿吗？'], 0),
        choice(l('Как вежливо сказать «Садитесь»?', 'How do you politely say "Please sit"?'), ['请坐。', '坐请。', '你坐。'], 0),
        build(l('Собери фразу: «Можно мне сесть здесь?»', 'Build: "Can I sit here?"'), ['我', '能', '坐', '这儿', '吗'], ['不']),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Предложение с «有»: что где находится', 'Note 1 · The 有 sentence: what exists where'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**место + 有 + что / кто**: «в/на … есть …». 桌子上有一个电脑和一本书。 Отрицание: **没有** (счётное слово перед предметом не ставят): 桌子上没有电脑和书。',
            '**place + 有 + what / who**: "there is … in/on …". 桌子上有一个电脑和一本书。 The negative is **没有** (without a measure word before the object): 桌子上没有电脑和书。',
          ),
        },
        {
          type: 'table',
          head: [l('Место', 'Place'), '有', l('Что находится', 'What exists')],
          rows: [['椅子下面', '有', '一只小狗。'], ['学校里', '有', '一个商店。'], ['桌子上', '有', '一个电脑和一本书。']],
        },
        {
          type: 'examples',
          items: [
            { ko: '椅子下面没有小狗。', tr: l('Под стулом нет щенка.', "There isn't a puppy under the chair.") },
            { ko: '学校里没有商店。', tr: l('В школе нет магазина.', "There isn't a shop in the school.") },
            { ko: '桌子上没有电脑和书。', tr: l('На столе нет компьютера и книг.', "There isn't a computer or books on the desk.") },
          ],
        },
      ],
      ex: [
        choice(l('Как сказать «В школе есть магазин»?', 'How do you say "There is a shop in the school"?'), ['学校里有一个商店。', '学校有里商店一个。', '商店有学校里。'], 0),
        choice(l('Как отрицать «有»?', 'How do you negate 有?'), ['没有', '不有', '不是'], 0),
        build(l('Собери фразу: «На столе нет компьютера»', 'Build: "There is no computer on the desk"'), ['桌子', '上', '没有', '电脑'], ['不']),
      ],
    },
    {
      title: l('Заметка 2 · Союз «和»', 'Note 2 · The conjunction 和'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**和** соединяет равные части — «и». 我有一个中国朋友和一个美国朋友。 我家有三口人，爸爸、妈妈和我。',
            '**和** joins equal elements — "and". 我有一个中国朋友和一个美国朋友。 我家有三口人，爸爸、妈妈和我。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '我有一个中国朋友和一个美国朋友。', tr: l('У меня есть китайский друг и американский друг.', 'I have a Chinese friend and an American friend.') },
            { ko: '我家有三口人，爸爸、妈妈和我。', tr: l('В моей семье три человека: папа, мама и я.', 'There are three people in my family: Dad, Mum and me.') },
            { ko: '桌子上有一个电脑和一本书。', tr: l('На столе компьютер и книга.', 'There are a computer and a book on the desk.') },
          ],
        },
      ],
      ex: [choice(l('Какое слово значит «и» между существительными?', 'Which word means "and" between nouns?'), ['和', '在', '吗'], 0)],
    },
    {
      title: l('Заметка 3 · Модальный глагол «能»', 'Note 3 · The modal verb 能'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**能** перед глаголом — «мочь, быть в состоянии» или «можно». В вопросе **能……吗？** — просьба о разрешении: 我能坐这儿吗？',
            '**能** before a verb means "can, to be able to" or "may". In the question **能……吗？** it asks for permission: 我能坐这儿吗？',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '明天下午我能去商店。', tr: l('Завтра после обеда я смогу пойти в магазин.', 'Tomorrow afternoon I can go to the shop.') },
            { ko: '你能在这儿写你的名字吗？', tr: l('Ты можешь написать здесь своё имя?', 'Can you write your name here?') },
            { ko: '我能坐这儿吗？', tr: l('Можно мне здесь сесть?', 'Can I sit here?') },
          ],
        },
      ],
      ex: [choice(l('Как попросить разрешения «Можно мне писать здесь?»', 'How do you ask "May I write here?"'), ['我能在这儿写吗？', '我会在这儿写吗？', '我是在这儿写吗？'], 0)],
    },
    {
      title: l('Заметка 4 · Вежливая просьба с «请»', 'Note 4 · Polite requests with 请'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**请 + глагол** — вежливое предложение или просьба: 请写您的名字。 请喝茶。 请坐。',
            '**请 + verb** makes a polite suggestion or request: 请写您的名字。 请喝茶。 请坐。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '请写您的名字。', tr: l('Пожалуйста, напишите ваше имя.', 'Please write your name.') },
            { ko: '请喝茶。', tr: l('Пожалуйста, пейте чай.', 'Please have some tea.') },
            { ko: '请坐。', tr: l('Пожалуйста, садитесь.', 'Please sit down.') },
          ],
        },
      ],
      ex: [choice(l('Как вежливо предложить чай?', 'How do you politely offer tea?'), ['请喝茶。', '喝茶请。', '你喝茶。'], 0)],
    },
    {
      title: l('Упражнения: ответь на вопросы и подбери счётное слово', 'Exercises: answer the questions and choose the measure word'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '电脑在哪儿？', tr: l('Diànnǎo zài nǎr? — Где компьютер?', 'Diànnǎo zài nǎr? — Where is the computer?') },
            { ko: '书在哪儿？', tr: l('Где книга?', 'Where is the book?') },
            { ko: '桌子里面有什么？', tr: l('Что в столе?', 'What is in the desk?') },
            { ko: '哪个人是王方？', tr: l('Кто из них Ван Фан?', 'Which person is Wang Fang?') },
            { ko: '哪个人是谢朋？', tr: l('Кто из них Се Пэн?', 'Which person is Xie Peng?') },
          ],
        },
        {
          type: 'p',
          text: l('Подбери счётное слово: 个 gè · 口 kǒu · 本 běn · 块 kuài. 我家有三＿人。 我买一＿杯子。 我有五＿汉语书。 一＿椅子八十＿钱。', 'Choose the measure word: 个 gè · 口 kǒu · 本 běn · 块 kuài. 我家有三＿人。 我买一＿杯子。 我有五＿汉语书。 一＿椅子八十＿钱。'),
        },
      ],
      ex: [
        cloze('我有五___汉语书。', l('У меня пять книг по китайскому.', 'I have five Chinese books.'), ['本', '口', '块'], 0),
        cloze('我买一___杯子。', l('Я покупаю одну чашку.', 'I buy one cup.'), ['个', '口', '本'], 0),
      ],
    },
    {
      title: l('Пиньинь: нейтральный тон после других тонов', 'Pinyin: the neutral tone after other tones'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Высота нейтрального слога зависит от предыдущего: после **1-го, 2-го, 4-го** тона он ниже, после **3-го** — выше. Образцы: zhuōzi (桌子), pánzi (盘子), yǐzi (椅子), kùzi (裤子).',
            'The pitch of a neutral syllable depends on the one before it: after the **1st, 2nd, 4th** tone it is lower, after the **3rd** it is higher. Models: zhuōzi (桌子), pánzi (盘子), yǐzi (椅子), kùzi (裤子).',
          ),
        },
        { type: 'audio', src: tbAudio('10-4'), title: l('Запись 10-4: слоги с нейтральным тоном', 'Track 10-4: neutral-tone syllables') },
        {
          type: 'p',
          text: l(
            '**Удвоенные слоги**: второй слог обычно читается в нейтральном тоне.',
            '**Reduplicated syllables**: the second syllable is usually neutral.',
          ),
        },
        { type: 'audio', src: tbAudio('10-5'), title: l('Запись 10-5: удвоенные слоги', 'Track 10-5: reduplicated syllables') },
        { type: 'p', text: l('bàba · māma · yéye · nǎinai · gēge · jiějie · dìdi · mèimei · gūgu · shūshu · tàitai · xīngxing · xièxie · kànkan · shuōshuo · chángchang', 'bàba · māma · yéye · nǎinai · gēge · jiějie · dìdi · mèimei · gūgu · shūshu · tàitai · xīngxing · xièxie · kànkan · shuōshuo · chángchang') },
        {
          type: 'p',
          text: l(
            '**Суффиксы -们, -子, -头** тоже читаются нейтрально: nǐmen (你们), wǒmen (我们), tāmen (他们), rénmen (人们), zhuōzi, yǐzi, bēizi, shétou (舌头), shítou (石头), qiántou (前头), hòutou (后头).',
            'The **suffixes -们, -子, -头** are also neutral: nǐmen (你们), wǒmen (我们), tāmen (他们), rénmen (人们), zhuōzi, yǐzi, bēizi, shétou (舌头), shítou (石头), qiántou (前头), hòutou (后头).',
          ),
        },
        { type: 'audio', src: tbAudio('10-6'), title: l('Запись 10-6: суффиксы -们, -子, -头', 'Track 10-6: the suffixes -们, -子, -头') },
      ],
      ex: [
        listen('yǐzi', [l('Стул', 'Chair'), l('Стол', 'Table'), l('Брюки', 'Trousers')], 0),
        listen('wǒmen', [l('Мы', 'We'), l('Вы', 'You (pl.)'), l('Они', 'They')], 0),
        choice(l('Как читается второй слог в «māma»?', 'How is the second syllable of "māma" read?'), ['нейтральный тон', '4-й тон', '2-й тон'], 0),
      ],
    },
    {
      title: l('Иероглифы: 上, 下, 本, 末 и знаки с рамкой', 'Characters: 上, 下, 本, 末 and enclosed characters'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '上', tr: l('shàng — верх, на', 'shàng — up, above') },
            { ko: '下', tr: l('xià — низ, под', 'xià — down, below') },
            { ko: '本', tr: l('běn — корень; счётное слово для книг', 'běn — root; measure word for books') },
            { ko: '末', tr: l('mò — кончик, конец', 'mò — tip, end') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Строение (5)**: **полностью охватывающие** знаки: 四, 国. Радикал **囗** обычно значит «заключённый» (国 guó, 困 kùn). Радикал **礻** связан с обрядами и счастьем (视 shì, 祝 zhù).',
            '**Structure (5)**: **fully enclosed** characters: 四, 国. The radical **囗** usually means "enclosed" (国 guó, 困 kùn). The radical **礻** relates to rites and fortune (视 shì, 祝 zhù).',
          ),
        },
      ],
      ex: [match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['上', l('верх', 'up')], ['下', l('низ', 'down')], ['本', l('корень, счётное слово', 'root, measure word')], ['国', l('страна', 'country')]])],
    },
    {
      title: l('Применение и культура: расположение и китайские имена', 'Application and culture: locations and Chinese names'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '你的桌子上面有什么？', py: 'Nǐ de zhuōzi shàngmiàn yǒu shénme?', tr: l('Что у тебя на столе?', 'What is on your desk?') },
            { who: 'B', ko: '我的桌子上面有……', py: 'Wǒ de zhuōzi shàngmiàn yǒu……', tr: l('На моём столе …', 'On my desk there is …') },
            { who: 'A', ko: '你的椅子下面有什么？', py: 'Nǐ de yǐzi xiàmiàn yǒu shénme?', tr: l('Что у тебя под стулом?', 'What is under your chair?') },
            { who: 'B', ko: '大卫在我左边。', py: 'Dàwèi zài wǒ zuǒbian.', tr: l('Давид слева от меня.', 'David is on my left.') },
          ],
        },
        {
          type: 'p',
          text: l('Дополнительные слова: 后面 hòumiàn (сзади), 左边 zuǒbian (слева), 右边 yòubian (справа).', 'Extra words: 后面 hòumiàn (behind), 左边 zuǒbian (left), 右边 yòubian (right).'),
        },
        {
          type: 'p',
          text: l(
            '**Культура — китайские имена.** Сначала **фамилия**, потом **имя**: 李月 (фамилия 李, имя 月), 谢朋, 王方. Фамилий больше 5000, обычных — около 200: 张, 王, 李, 赵 самые частые. Бывают и составные: 欧阳, 上官. К фамилии добавляют профессию: 李老师, 王医生.',
            '**Culture — Chinese names.** The **family name** comes first, then the **given name**: 李月 (family name 李, given name 月), 谢朋, 王方. There are over 5,000 family names, about 200 common ones: 张, 王, 李, 赵 are the most common. Some are compound: 欧阳, 上官. A profession is added to the family name: 李老师, 王医生.',
          ),
        },
      ],
      ex: [
        choice(l('Что идёт первым в китайском имени?', 'What comes first in a Chinese name?'), ['фамилия', 'имя'], 0),
        choice(l('Как обратиться к врачу по фамилии Ван?', 'How do you address a doctor surnamed Wang?'), ['王医生', '医生王', '王的医生'], 0),
      ],
    },
  ],
  exam: [
    choice(l('Что значит «电脑»?', 'What does "电脑" mean?'), ['компьютер', 'стол', 'телефон'], 0),
    choice(l('Что значит «能»?', 'What does "能" mean?'), ['мочь, можно', 'сидеть', 'хотеть'], 0),
    choice(l('Что значит «前面»?', 'What does "前面" mean?'), ['впереди', 'сзади', 'внутри'], 0),
    choice(l('Как сказать «На столе есть книга»?', 'How do you say "There is a book on the desk"?'), ['桌子上有一本书。', '桌子有上一本书。', '书有桌子上。'], 0),
    choice(l('Как спросить «Можно мне здесь сесть?»', 'How do you ask "May I sit here?"'), ['我能坐这儿吗？', '我坐这儿能吗？', '我是坐这儿吗？'], 0),
    choice(l('Как вежливо сказать «Пожалуйста, садитесь»?', 'How do you politely say "Please sit down"?'), ['请坐。', '坐请。', '你坐。'], 0),
    cloze('桌子上有一个电脑___一本书。', l('На столе компьютер и книга.', 'There is a computer and a book on the desk.'), ['和', '在', '吗'], 0),
    cloze('桌子上___电脑。', l('На столе нет компьютера.', "There's no computer on the desk."), ['没有', '不有', '不是'], 0),
    listen('这儿有人吗', [l('Здесь кто-нибудь сидит?', 'Is this seat taken?'), l('Где человек?', 'Where is the person?'), l('Кто это?', 'Who is this?')], 0),
    listen('请坐', [l('Пожалуйста, садитесь', 'Please sit down'), l('Я хочу сесть', 'I want to sit'), l('Здесь никого нет', 'Nobody is here')], 0),
    listen('杯子在桌子里', [l('Чашка в столе', 'The cup is in the desk'), l('Чашка на столе', 'The cup is on the desk'), l('Чашка под столом', 'The cup is under the desk')], 0),
    build(l('Собери фразу: «Где чашка?»', 'Build: "Where is the cup?"'), ['杯子', '在', '哪儿'], ['吗']),
    build(l('Собери фразу: «Пожалуйста, пейте чай»', 'Build: "Please have some tea"'), ['请', '喝', '茶'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['桌子', l('стол', 'desk')], ['椅子', l('стул', 'chair')], ['坐', l('сидеть', 'to sit')], ['里', l('внутри', 'inside')]]),
    tf(l('В китайском имени сначала идёт фамилия.', 'In a Chinese name the family name comes first.'), true),
    tf(l('Отрицание «有» — «没有».', 'The negative of 有 is 没有.'), true),
    choice(l('Какое счётное слово для книг?', 'Which measure word is for books?'), ['本', '口', '块'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['上', l('верх', 'up')], ['下', l('низ', 'down')], ['国', l('страна', 'country')], ['四', l('четыре', 'four')]]),
  ],
};
