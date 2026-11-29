import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 5 · 她女儿今年二十岁 (textbook pp. 30–39): family, numbers below 100, age. */
export const spec: Spec = {
  n: 5,
  emoji: '👨‍👩‍👧',
  title: l('Её дочери сейчас двадцать (她女儿今年二十岁)', 'Her daughter is 20 years old this year (她女儿今年二十岁)'),
  goal: l(
    'Говорить о семье и возрасте; считать до 99; вопросы «几» и «多大»; частица 了 — «состояние изменилось».',
    'Talk about family and age; count up to 99; the questions 几 and 多大; the particle 了 for a change of state.',
  ),
  texts: [
    {
      scene: l('В школе', 'At school'),
      audio: '05-1',
      lines: [
        ['A', '你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'Сколько человек в твоей семье?', 'How many people are there in your family?'],
        ['B', '我家有三口人。', 'Wǒ jiā yǒu sān kǒu rén.', 'В моей семье три человека.', 'There are three.'],
      ],
      words: [
        ['家', 'jiā', 'семья, дом', 'family'],
        ['有', 'yǒu', 'иметь, есть', 'to have, there be'],
        ['口', 'kǒu', '(счётное слово для членов семьи)', 'a measure word for members of families'],
      ],
      ex: [
        choice(l('Как сказать «В моей семье три человека»?', 'How do you say "There are three people in my family"?'), ['我家有三口人。', '我有三家人。', '三口我家人。'], 0),
        choice(l('Какое счётное слово для членов семьи?', 'Which measure word is used for family members?'), ['口', '个', '本'], 0),
      ],
    },
    {
      scene: l('В офисе (1)', 'In the office (1)'),
      audio: '05-2',
      lines: [
        ['A', '你女儿几岁了？', 'Nǐ nǚ’ér jǐ suì le?', 'Сколько лет твоей дочери?', 'How old is your daughter?'],
        ['B', '她今年四岁了。', 'Tā jīnnián sì suì le.', 'Ей в этом году четыре года.', 'She is four years old.'],
      ],
      words: [
        ['女儿', 'nǚ’ér', 'дочь', 'daughter'],
        ['几', 'jǐ', 'сколько (до 10)', 'how many'],
        ['岁', 'suì', 'год (о возрасте)', 'year (of age)'],
        ['了', 'le', '(частица: изменилось)', 'used to indicate a change or a new circumstance'],
        ['今年', 'jīnnián', 'в этом году', 'this year'],
      ],
      ex: [
        choice(l('Что значит «女儿»?', 'What does "女儿" mean?'), ['дочь', 'сын', 'семья'], 0),
        cloze('她今年四岁___。', l('Ей в этом году четыре года.', 'She is four this year.'), ['了', '吗', '呢'], 0),
        listen('你女儿几岁了', [l('Сколько лет твоей дочери?', 'How old is your daughter?'), l('Сколько человек в семье?', 'How many people are in your family?'), l('Как зовут дочь?', "What's your daughter's name?")], 0),
      ],
    },
    {
      scene: l('В офисе (2)', 'In the office (2)'),
      audio: '05-3',
      lines: [
        ['A', '李老师多大了？', 'Lǐ lǎoshī duō dà le?', 'Сколько лет учителю Ли?', 'How old is Professor Li?'],
        ['B', '她今年五十岁了。', 'Tā jīnnián wǔshí suì le.', 'Ей в этом году пятьдесят.', 'She is 50 years old.'],
        ['A', '她女儿呢？', 'Tā nǚ’ér ne?', 'А её дочери?', 'What about her daughter?'],
        ['B', '她女儿今年二十岁。', 'Tā nǚ’ér jīnnián èrshí suì.', 'Её дочери в этом году двадцать.', 'Her daughter is 20.'],
      ],
      words: [
        ['多', 'duō', 'насколько, много', 'indicating degree or extent'],
        ['大', 'dà', 'большой; старый (о возрасте)', '(of age) old'],
      ],
      ex: [
        choice(l('Как спросить возраст взрослого?', "How do you ask an adult's age?"), ['你多大了？', '你几岁了？', '你是谁？'], 0),
        build(l('Собери фразу: «Ей двадцать лет»', 'Build: "She is twenty"'), ['她', '二十', '岁', '了'], ['吗']),
        tf(l('В тексте 3 учителю Ли пятьдесят лет.', 'In text 3 Teacher Li is 50.'), true),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Вопросительное слово «几»', 'Note 1 · The question word 几'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**几** спрашивает о количестве, обычно **меньше десяти**: 你有几个汉语老师？ 李老师家有几口人？ 你女儿几岁了？',
            '**几** asks about a number, usually **less than ten**: 你有几个汉语老师？ 李老师家有几口人？ 你女儿几岁了？',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你有几个汉语老师？', tr: l('Сколько у тебя учителей китайского?', 'How many Chinese teachers do you have?') },
            { ko: '李老师家有几口人？', tr: l('Сколько человек в семье учителя Ли?', "How many people are there in Teacher Li's family?") },
            { ko: '你女儿几岁了？', tr: l('Сколько лет твоей дочери?', 'How old is your daughter?') },
          ],
        },
      ],
      ex: [choice(l('Какое слово спрашивает «сколько» (до 10)?', 'Which word asks "how many" (under 10)?'), ['几', '多', '谁'], 0)],
    },
    {
      title: l('Заметка 2 · Числа до 100', 'Note 2 · Numbers below 100'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Десятки = цифра + **十**: 二十 (20), 三十 (30)… 十 — 10, 十一 — 11, 二十三 — 23 (**二十 + 三**), 五十六 — 56, 八十八 — 88, 九十九 — 99.',
            'Tens = digit + **十**: 二十 (20), 三十 (30)… 十 is 10, 十一 is 11, 二十三 is 23 (**二十 + 三**), 五十六 is 56, 八十八 is 88, 九十九 is 99.',
          ),
        },
        {
          type: 'table',
          head: [l('Число', 'Number'), l('Иероглифы', 'Characters'), l('Пиньинь', 'Pinyin')],
          rows: [
            ['1 – 9', '一 二 三 四 五 六 七 八 九', 'yī èr sān sì wǔ liù qī bā jiǔ'],
            ['10', '十', 'shí'],
            ['19', '十九', 'shíjiǔ'],
            ['20', '二十', 'èrshí'],
            ['23', '二十三', 'èrshísān'],
            ['30', '三十', 'sānshí'],
            ['56', '五十六', 'wǔshíliù'],
            ['70', '七十', 'qīshí'],
            ['88', '八十八', 'bāshíbā'],
            ['99', '九十九', 'jiǔshíjiǔ'],
          ],
        },
      ],
      ex: [
        choice(l('Как будет «56»?', 'How do you say "56"?'), ['五十六', '六十五', '五六十'], 0),
        choice(l('Что значит «八十八»?', 'What does "八十八" mean?'), ['88', '80', '18'], 0),
        listen('三十五', [l('35', '35'), l('53', '53'), l('15', '15')], 0),
        match(l('Соедини число и иероглифы', 'Match the number and the characters'), [['二十', l('20', '20')], ['九十九', l('99', '99')], ['七十', l('70', '70')], ['十九', l('19', '19')]]),
      ],
    },
    {
      title: l('Заметка 3 · «了» — изменение', 'Note 3 · 了 for a change of state'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**了** в конце предложения показывает, что **что-то изменилось** или появилась новая ситуация: 李老师今年50岁了 — «Учителю Ли уже 50».',
            '**了** at the end of a sentence shows **a change** or a new situation: 李老师今年50岁了 — "Teacher Li is now 50".',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '李老师今年50岁了。', tr: l('Учителю Ли в этом году уже 50.', 'Teacher Li is 50 this year.') },
            { ko: '我朋友的女儿今年四岁了。', tr: l('Дочери моего друга в этом году четыре.', "My friend's daughter is four this year.") },
            { ko: '你女儿几岁了？', tr: l('Сколько лет твоей дочери?', 'How old is your daughter?') },
          ],
        },
      ],
      ex: [cloze('我朋友的女儿今年四岁___。', l('Дочери моего друга в этом году четыре.', "My friend's daughter is four this year."), ['了', '吗', '的'], 0)],
    },
    {
      title: l('Заметка 4 · «多大» — спрашиваем возраст', 'Note 4 · 多大 — asking age'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**多大** спрашивает о возрасте: 你多大了？ 你女儿今年多大了？ 李老师多大了？ Для детей до 10 лет — 几岁？',
            '**多大** asks about age: 你多大了？ 你女儿今年多大了？ 李老师多大了？ For children under 10 use 几岁？',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你多大了？', tr: l('Сколько тебе лет?', 'How old are you?') },
            { ko: '你女儿今年多大了？', tr: l('Сколько в этом году твоей дочери?', 'How old is your daughter this year?') },
            { ko: '李老师多大了？', tr: l('Сколько лет учителю Ли?', 'How old is Teacher Li?') },
          ],
        },
      ],
      ex: [choice(l('Как спросить возраст ребёнка до 10 лет?', 'How do you ask the age of a child under 10?'), ['你几岁了？', '你多大岁？', '你是谁？'], 0)],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '你家有几口人？', tr: l('Nǐ jiā yǒu jǐ kǒu rén? — Сколько человек в твоей семье?', 'Nǐ jiā yǒu jǐ kǒu rén? — How many people are there in your family?') },
            { ko: '你今年多大了？', tr: l('Nǐ jīnnián duō dà le? — Сколько тебе лет?', 'Nǐ jīnnián duō dà le? — How old are you?') },
            { ko: '你的汉语老师今年多大了？', tr: l('Сколько лет твоему учителю китайского?', 'How old is your Chinese teacher?') },
            { ko: '你的中国朋友家有几口人？', tr: l('Сколько человек в семье твоего китайского друга?', 'How many people are in your Chinese friend’s family?') },
            { ko: '你的中国朋友今年多大？', tr: l('Сколько лет твоему китайскому другу?', 'How old is your Chinese friend?') },
          ],
        },
      ],
      ex: [
        choice(l('«你家有几口人？» — о чём вопрос?', 'What does "你家有几口人？" ask?'), ['сколько человек в семье', 'сколько лет', 'как зовут'], 0),
        choice(l('Как сказать «Сколько тебе лет?»', 'How do you say "How old are you?"'), ['你多大了？', '你几口人？', '你是谁了？'], 0),
      ],
    },
    {
      title: l('Пиньинь: эризация и сравнение финалей', 'Pinyin: the retroflex final and comparing finals'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**Эризация**: **儿 (ér)** сливается с предыдущим слогом: пишется 汉字+儿, а в пиньине добавляется **r**: xiǎoháir (小孩儿), xiǎo niǎor (小鸟儿), fànguǎnr (饭馆儿), xiāngshuǐr (香水儿).',
            '**The retroflex final**: **儿 (ér)** merges with the preceding syllable: written character + 儿, in pinyin **r** is added: xiǎoháir (小孩儿), xiǎo niǎor (小鸟儿), fànguǎnr (饭馆儿), xiāngshuǐr (香水儿).',
          ),
        },
        { type: 'audio', src: tbAudio('05-4'), title: l('Запись 05-4: эризация', 'Track 05-4: the retroflex final') },
        {
          type: 'p',
          text: l('Сравни финали с **i** и без неё, с **u** и без неё, с **ü** и без неё:', 'Compare finals with and without **i**, with and without **u**, with and without **ü**:'),
        },
        { type: 'audio', src: tbAudio('05-5'), title: l('Запись 05-5: финали с i и без i', 'Track 05-5: finals with and without i') },
        { type: 'table', head: ['—', 'i'], rows: [['a', 'ia'], ['e', 'ie'], ['ao', 'iao'], ['ou', 'iou (iu)'], ['an', 'ian'], ['ang', 'iang'], ['ong', 'iong']] },
        { type: 'audio', src: tbAudio('05-6'), title: l('Запись 05-6: финали с u и без u', 'Track 05-6: finals with and without u') },
        { type: 'table', head: ['—', 'u'], rows: [['a', 'ua'], ['ai', 'uai'], ['ei', 'uei (ui)'], ['an', 'uan'], ['en', 'uen (un)'], ['ang', 'uang'], ['eng', 'ueng']] },
        { type: 'audio', src: tbAudio('05-7'), title: l('Запись 05-7: финали с ü и без ü', 'Track 05-7: finals with and without ü') },
        { type: 'table', head: ['—', 'ü'], rows: [['e', 'üe'], ['an', 'üan'], ['en', 'ün']] },
      ],
      ex: [
        choice(l('Как пишется «小孩儿» в пиньине?', 'How is "小孩儿" written in pinyin?'), ['xiǎoháir', 'xiǎo hái ér', 'xiǎoháier'], 0),
        listen('fànguǎnr', [l('Ресторанчик', 'Restaurant'), l('Духи', 'Perfume'), l('Птичка', 'Little bird')], 0),
      ],
    },
    {
      title: l('Пиньинь: придыхание и разделительный знак', 'Pinyin: aspirated initials and the syllable-dividing mark'),
      blocks: [
        {
          type: 'p',
          text: l(
            'В китайском пары инициалей различаются **придыханием**: **b–p, d–t, g–k, j–q, z–c, zh–ch**. Первая в паре — без придыхания, вторая — с придыханием (сильный выдох).',
            'Initials differ by **aspiration**: **b–p, d–t, g–k, j–q, z–c, zh–ch**. The first of each pair is unaspirated, the second is aspirated (a strong breath).',
          ),
        },
        { type: 'audio', src: tbAudio('05-8'), title: l('Запись 05-8: придыхательные и непридыхательные', 'Track 05-8: aspirated and unaspirated') },
        { type: 'audio', src: tbAudio('05-9'), title: l('Запись 05-9: пары слогов', 'Track 05-9: syllable pairs') },
        { type: 'p', text: l('bàng — pàng · dù — tù · gǒu — kǒu · jī — qī · zì — cì · zhuō — chē', 'bàng — pàng · dù — tù · gǒu — kǒu · jī — qī · zì — cì · zhuō — chē') },
        {
          type: 'p',
          text: l(
            '**Разделительный знак (’)** ставят, когда слог на **a, o, e** идёт после другого слога, чтобы не спутать границу: pí’ǎo (皮袄) — а не piáo; Xī’ān (西安) — а не xiān.',
            '**The syllable-dividing mark (’)** is written when a syllable that starts with **a, o, e** follows another syllable, to avoid confusion: pí’ǎo (皮袄) not piáo; Xī’ān (西安) not xiān.',
          ),
        },
        { type: 'audio', src: tbAudio('05-10'), title: l('Запись 05-10: с разделительным знаком и без', 'Track 05-10: with and without the dividing mark') },
        { type: 'examples', items: [{ ko: 'Xī’ān 西安', tr: l('город Сиань', 'the city of Xi’an') }, { ko: 'pí’ǎo 皮袄', tr: l('шуба', 'fur-lined jacket') }, { ko: 'jī’è 饥饿', tr: l('голод', 'hungry') }, { ko: 'fāng’àn 方案', tr: l('план', 'work plan') }] },
      ],
      ex: [
        choice(l('Какая инициаль — с придыханием?', 'Which initial is aspirated?'), ['p', 'b', 'd'], 0),
        choice(l('Как правильно писать город 西安?', 'How is the city 西安 written correctly?'), ['Xī’ān', 'Xiān', 'Xīān'], 0),
      ],
    },
    {
      title: l('Иероглифы: 水, 女, 了, 大 и порядок черт (3)', 'Characters: 水, 女, 了, 大 and stroke order (3)'),
      blocks: [
        {
          type: 'table',
          head: [l('Чёрточка', 'Stroke'), l('Название', 'Name'), l('Пример', 'Example')],
          rows: [['乛', 'héngpiě · горизонталь + влево вниз', '水 shuǐ, 又 yòu'], ['𡿨', 'piědiǎn · влево вниз + точка', '女 nǚ, 好 hǎo']],
        },
        {
          type: 'examples',
          items: [
            { ko: '水', tr: l('shuǐ — вода', 'shuǐ — water') },
            { ko: '女', tr: l('nǚ — женщина', 'nǚ — woman') },
            { ko: '了', tr: l('le — частица изменения', 'le — change particle') },
            { ko: '大', tr: l('dà — большой', 'dà — big') },
          ],
        },
        {
          type: 'p',
          text: l('**Порядок черт (3)**: сначала внешнее, потом внутреннее (四, 国); сначала середина, потом две стороны (小, 水).', '**Stroke order (3)**: outside before inside (四, 国); middle before the two sides (小, 水).'),
        },
      ],
      ex: [match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['水', l('вода', 'water')], ['女', l('женщина', 'woman')], ['大', l('большой', 'big')], ['四', l('четыре', 'four')]])],
    },
    {
      title: l('Применение и культура: возраст по-китайски', 'Application and culture: age in Chinese'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Дополнительные слова: 爷爷 yéye (дедушка), 奶奶 nǎinai (бабушка), 爸爸 bàba (папа), 妈妈 māma (мама), 哥哥 gēge (старший брат), 姐姐 jiějie (старшая сестра), 弟弟 dìdi (младший брат), 妹妹 mèimei (младшая сестра).',
            'Extra words: 爷爷 yéye (grandpa), 奶奶 nǎinai (grandma), 爸爸 bàba (dad), 妈妈 māma (mum), 哥哥 gēge (older brother), 姐姐 jiějie (older sister), 弟弟 dìdi (younger brother), 妹妹 mèimei (younger sister).',
          ),
        },
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', tr: l('Сколько человек в твоей семье?', 'How many people are in your family?') },
            { who: 'B', ko: '我家有……口人。', py: 'Wǒ jiā yǒu…… kǒu rén.', tr: l('В моей семье … человек.', 'There are … people in my family.') },
            { who: 'A', ko: '你爸爸今年多大了？', py: 'Nǐ bàba jīnnián duō dà le?', tr: l('Сколько в этом году лет твоему папе?', 'How old is your dad this year?') },
            { who: 'B', ko: '我爸爸今年……岁了。', py: 'Wǒ bàba jīnnián…… suì le.', tr: l('Моему папе в этом году … лет.', 'My dad is … this year.') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Культура — как спрашивать возраст.** Детей до 10 лет спрашивают 你今年几岁了？, ровесников и молодых — 你今年多大了？, а пожилых из уважения — 您今年多大年纪了？',
            '**Culture — asking about age.** For children under 10: 你今年几岁了？ For peers and young people: 你今年多大了？ For elders, out of respect: 您今年多大年纪了？',
          ),
        },
      ],
      ex: [
        choice(l('Как вежливо спросить возраст пожилого человека?', 'How do you politely ask the age of an elderly person?'), ['您今年多大年纪了？', '你几岁了？', '你多大岁？'], 0),
        choice(l('Что значит «姐姐»?', 'What does "姐姐" mean?'), ['старшая сестра', 'младшая сестра', 'мама'], 0),
      ],
    },
  ],
  exam: [
    choice(l('Что значит «女儿»?', 'What does "女儿" mean?'), ['дочь', 'семья', 'учитель'], 0),
    choice(l('Что значит «今年»?', 'What does "今年" mean?'), ['в этом году', 'сегодня', 'много'], 0),
    choice(l('Как будет «20»?', 'How do you say "20"?'), ['二十', '十二', '二百'], 0),
    choice(l('Как будет «88»?', 'How do you say "88"?'), ['八十八', '八八十', '十八八'], 0),
    choice(l('Как спросить «Сколько человек в семье?»', 'How do you ask "How many people are in your family?"'), ['你家有几口人？', '你家有谁？', '你家多大？'], 0),
    choice(l('Как спросить возраст взрослого?', "How do you ask an adult's age?"), ['你多大了？', '你几岁了？', '你几口人？'], 0),
    cloze('她今年四岁___。', l('Ей в этом году четыре.', 'She is four this year.'), ['了', '吗', '呢'], 0),
    cloze('你家有___口人？', l('Сколько человек в твоей семье?', 'How many people are in your family?'), ['几', '多', '谁'], 0),
    listen('我家有三口人', [l('В моей семье три человека', 'There are three people in my family'), l('Мне три года', 'I am three'), l('У меня три сына', 'I have three sons')], 0),
    listen('她今年五十岁了', [l('Ей в этом году пятьдесят', 'She is fifty this year'), l('Ей пятнадцать', 'She is fifteen'), l('Ей пять лет', 'She is five')], 0),
    listen('你女儿几岁了', [l('Сколько лет твоей дочери?', 'How old is your daughter?'), l('Как зовут дочь?', "What's your daughter's name?"), l('Дочь учитель?', 'Is your daughter a teacher?')], 0),
    build(l('Собери вопрос: «Сколько тебе лет?»', 'Build: "How old are you?"'), ['你', '多', '大', '了'], ['几']),
    build(l('Собери фразу: «Ей четыре года»', 'Build: "She is four"'), ['她', '今年', '四', '岁', '了'], ['吗']),
    match(l('Соедини число и иероглифы', 'Match the number and the characters'), [['二十', l('20', '20')], ['五十六', l('56', '56')], ['九十九', l('99', '99')], ['七十', l('70', '70')]]),
    tf(l('«几» обычно спрашивает о числе меньше десяти.', '"几" usually asks about a number under ten.'), true),
    tf(l('Частица 了 в конце предложения может показывать изменение.', 'The particle 了 at the end of a sentence can show a change.'), true),
    choice(l('Что значит «水»?', 'What does "水" mean?'), ['вода', 'женщина', 'большой'], 0),
    choice(l('Как пишется «Сиань»?', 'How is "Xi’an" written?'), ['Xī’ān', 'Xiān', 'Xīān'], 0),
  ],
};
