import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 7 · 今天几号 (textbook pp. 48–55): dates, days of the week, "go somewhere to do something". */
export const spec: Spec = {
  n: 7,
  emoji: '📅',
  title: l('Какое сегодня число (今天几号)', "What's the date today (今天几号)"),
  goal: l(
    'Назвать месяц, число и день недели; предложения без глагола «是» с датой и возрастом; конструкция «пойти куда-то, чтобы…».',
    'Say the month, date and weekday; sentences with a nominal predicate; "go somewhere to do something".',
  ),
  texts: [
    {
      scene: l('В банке', 'In a bank'),
      audio: '07-1',
      lines: [
        ['A', '请问，今天几号？', 'Qǐngwèn, jīntiān jǐ hào?', 'Скажите, какое сегодня число?', "Excuse me, what's the date today?"],
        ['B', '今天9月1号。', 'Jīntiān jiǔ yuè yī hào.', 'Сегодня 1 сентября.', "It's September 1st."],
        ['A', '今天星期几？', 'Jīntiān xīngqī jǐ?', 'Какой сегодня день недели?', 'What day is it today?'],
        ['B', '星期三。', 'Xīngqī sān.', 'Среда.', "It's Wednesday."],
      ],
      words: [
        ['请', 'qǐng', 'пожалуйста; просить', '(polite) please'],
        ['问', 'wèn', 'спрашивать', 'to ask, to inquire'],
        ['今天', 'jīntiān', 'сегодня', 'today'],
        ['号', 'hào', 'число (даты)', '(for date of month) number'],
        ['月', 'yuè', 'месяц; луна', 'month'],
        ['星期', 'xīngqī', 'неделя, день недели', 'week'],
      ],
      ex: [
        choice(l('Как спросить «Какое сегодня число?»', 'How do you ask "What is the date today?"'), ['今天几号？', '今天几岁？', '今天是谁？'], 0),
        choice(l('Как будет «среда»?', 'How do you say "Wednesday"?'), ['星期三', '星期二', '三星期'], 0),
        listen('今天星期几', [l('Какой сегодня день недели?', 'What day is it today?'), l('Какое сегодня число?', "What's the date today?"), l('Сегодня выходной?', 'Is today a weekend?')], 0),
      ],
    },
    {
      scene: l('Смотрим календарь', 'Looking at the calendar'),
      audio: '07-2',
      lines: [
        ['A', '昨天是几月几号？', 'Zuótiān shì jǐ yuè jǐ hào?', 'Какое число было вчера?', 'What was the date yesterday?'],
        ['B', '昨天是8月31号，星期二。', 'Zuótiān shì bā yuè sānshíyī hào, xīngqī èr.', 'Вчера было 31 августа, вторник.', "It was Tuesday, August 31st."],
        ['A', '明天呢？', 'Míngtiān ne?', 'А завтра?', 'What about tomorrow?'],
        ['B', '明天是9月2号，星期四。', 'Míngtiān shì jiǔ yuè èr hào, xīngqī sì.', 'Завтра 2 сентября, четверг.', "It's Thursday, September 2nd."],
      ],
      words: [
        ['昨天', 'zuótiān', 'вчера', 'yesterday'],
        ['明天', 'míngtiān', 'завтра', 'tomorrow'],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['昨天', l('вчера', 'yesterday')], ['今天', l('сегодня', 'today')], ['明天', l('завтра', 'tomorrow')], ['星期', l('неделя', 'week')]]),
        cloze('昨天是8月31号，星期___。', l('Вчера было 31 августа, вторник.', 'Yesterday was August 31st, Tuesday.'), ['二', '三', '四'], 0),
      ],
    },
    {
      scene: l('В кофейне', 'In a coffee house'),
      audio: '07-3',
      lines: [
        ['A', '明天星期六，你去学校吗？', 'Míngtiān xīngqī liù, nǐ qù xuéxiào ma?', 'Завтра суббота, ты пойдёшь в школу?', 'Tomorrow is Saturday. Will you go to school?'],
        ['B', '我去学校。', 'Wǒ qù xuéxiào.', 'Пойду.', 'Yes, I will.'],
        ['A', '你去学校做什么？', 'Nǐ qù xuéxiào zuò shénme?', 'Что ты там будешь делать?', 'What are you going to do there?'],
        ['B', '我去学校看书。', 'Wǒ qù xuéxiào kàn shū.', 'Пойду читать книги.', "I'm going there to do some reading."],
      ],
      words: [
        ['去', 'qù', 'идти, ехать', 'to go'],
        ['学校', 'xuéxiào', 'школа, учебное заведение', 'school'],
        ['看', 'kàn', 'смотреть, читать', 'to look at, to watch, to read'],
        ['书', 'shū', 'книга', 'book'],
      ],
      ex: [
        choice(l('Что значит «去»?', 'What does "去" mean?'), ['идти, ехать', 'смотреть', 'писать'], 0),
        build(l('Собери фразу: «Я иду в школу читать»', 'Build: "I go to school to read"'), ['我', '去', '学校', '看书'], ['明天']),
        tf(l('В тексте 3 он идёт в школу читать книги.', 'In text 3 he goes to school to read.'), true),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Даты и дни недели', 'Note 1 · Dates and days of the week'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Дата идёт от **большего к меньшему**: **月** (месяц), потом **日 / 号** (число), потом **星期** (день недели). В разговоре чаще **号**: 9月1号，星期三。',
            'A date goes **from the bigger unit to the smaller**: **月** (month), then **日 / 号** (day), then **星期** (weekday). In speech **号** is more common: 9月1号，星期三。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '9月1号，星期三。', tr: l('1 сентября, среда.', 'Wednesday, September 1st.') },
            { ko: '9月2号，星期四。', tr: l('2 сентября, четверг.', 'Thursday, September 2nd.') },
            { ko: '8月31号，星期二。', tr: l('31 августа, вторник.', 'Tuesday, August 31st.') },
          ],
        },
      ],
      ex: [
        choice(l('Как сказать «1 сентября»?', 'How do you say "September 1st"?'), ['9月1号', '1号9月', '9号1月'], 0),
        build(l('Собери фразу: «Сегодня 1 сентября»', 'Build: "Today is September 1st"'), ['今天', '9月', '1号'], ['星期']),
      ],
    },
    {
      title: l('Заметка 2 · Предложение с именным сказуемым', 'Note 2 · Sentences with a nominal predicate'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Сказуемое может быть **существительным без «是»** — так говорят о возрасте, времени, дате: 我的汉语老师33岁。 明天星期三。 今天9月1号。',
            'The predicate can be **a noun without 是** — used for age, time, dates: 我的汉语老师33岁。 明天星期三。 今天9月1号。',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Сказуемое', 'Predicate')],
          rows: [['我的汉语老师', '33岁。'], ['明天', '星期三。'], ['今天', '9月1号。']],
        },
      ],
      ex: [
        choice(l('Как сказать «Завтра среда» без «是»?', 'How do you say "Tomorrow is Wednesday" without 是?'), ['明天星期三。', '明天是星期不三。', '明天不星期三。'], 0),
        tf(l('В китайском для даты обязательно нужен глагол «是».', 'A Chinese date always needs the verb 是.'), false),
      ],
    },
    {
      title: l('Заметка 3 · «去 + место + действие»', 'Note 3 · 去 + place + action'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Два глагола подряд: второй показывает **цель** первого. Схема: **подлежащее + 去 + место + что делать**: 我去学校看书。 Место иногда опускают.',
            'Two verbs in a row: the second shows the **purpose** of the first. Pattern: **subject + 去 + place + what to do**: 我去学校看书。 The place can sometimes be left out.',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('去', '去'), l('Место', 'Place'), l('Действие', 'Action')],
          rows: [['我', '去', '(中国)', '学习汉语。'], ['我们', '去', '(中国饭馆儿)', '吃中国菜。'], ['我', '去', '(学校)', '看书。']],
        },
      ],
      ex: [
        build(l('Собери фразу: «Мы идём в ресторан есть китайскую еду»', 'Build: "We go to a restaurant to eat Chinese food"'), ['我们', '去', '饭馆儿', '吃', '中国菜'], ['会']),
        choice(l('Что значит «我去学校看书»?', 'What does "我去学校看书" mean?'), ['Я иду в школу читать', 'Я читаю книгу в школе', 'Я умею читать'], 0),
      ],
    },
    {
      title: l('Упражнения: месяцы и дни недели', 'Exercises: months and days of the week'),
      blocks: [
        { type: 'p', text: l('Прочитай вслух месяцы и дни недели:', 'Read the months and days of the week aloud:') },
        {
          type: 'table',
          head: [l('Месяц', 'Month'), 'Pinyin', l('Месяц', 'Month'), 'Pinyin'],
          rows: [
            ['一月', 'yī yuè', '七月', 'qī yuè'],
            ['二月', 'èr yuè', '八月', 'bā yuè'],
            ['三月', 'sān yuè', '九月', 'jiǔ yuè'],
            ['四月', 'sì yuè', '十月', 'shí yuè'],
            ['五月', 'wǔ yuè', '十一月', 'shíyī yuè'],
            ['六月', 'liù yuè', '十二月', 'shí’èr yuè'],
          ],
        },
        {
          type: 'table',
          head: [l('День', 'Day'), 'Pinyin', l('Значение', 'Meaning')],
          rows: [
            ['星期一', 'xīngqī yī', l('понедельник', 'Monday')],
            ['星期二', 'xīngqī èr', l('вторник', 'Tuesday')],
            ['星期三', 'xīngqī sān', l('среда', 'Wednesday')],
            ['星期四', 'xīngqī sì', l('четверг', 'Thursday')],
            ['星期五', 'xīngqī wǔ', l('пятница', 'Friday')],
            ['星期六', 'xīngqī liù', l('суббота', 'Saturday')],
            ['星期日 / 星期天', 'xīngqīrì / xīngqītiān', l('воскресенье', 'Sunday')],
          ],
        },
      ],
      ex: [
        match(l('Соедини день недели и значение', 'Match the weekday and its meaning'), [['星期一', l('понедельник', 'Monday')], ['星期五', l('пятница', 'Friday')], ['星期六', l('суббота', 'Saturday')], ['星期天', l('воскресенье', 'Sunday')]]),
        choice(l('Как будет «декабрь»?', 'How do you say "December"?'), ['十二月', '二十月', '十月二'], 0),
        listen('星期五', [l('Пятница', 'Friday'), l('Суббота', 'Saturday'), l('Четверг', 'Thursday')], 0),
      ],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '今天几月几号星期几？', tr: l('Jīntiān jǐ yuè jǐ hào xīngqī jǐ? — Какое сегодня число и день недели?', "Jīntiān jǐ yuè jǐ hào xīngqī jǐ? — What's today's date and weekday?") },
            { ko: '明天几月几号星期几？', tr: l('Какое число и день недели завтра?', "What's tomorrow's date and weekday?") },
            { ko: '昨天几月几号星期几？', tr: l('Какое число и день недели было вчера?', "What was yesterday's date and weekday?") },
            { ko: '明天你去哪儿做什么？', tr: l('Куда ты завтра пойдёшь и что будешь делать?', 'Where are you going tomorrow and what will you do?') },
            { ko: '星期日你去哪儿做什么？', tr: l('Куда ты пойдёшь в воскресенье и что будешь делать?', 'Where will you go on Sunday and what will you do?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 今天是＿月＿号，星期＿。 / 二十二号是星期＿。 / 明天我去＿＿看＿＿。', 'Describing pictures: 今天是＿月＿号，星期＿。 / 二十二号是星期＿。 / 明天我去＿＿看＿＿。'),
        },
      ],
      ex: [choice(l('Что значит «哪儿»?', 'What does "哪儿" mean?'), ['где, куда', 'кто', 'какой'], 0)],
    },
    {
      title: l('Пиньинь: сочетания тонов (2) — 2-й тон и другие', 'Pinyin: tone collocation (2) — 2nd tone + other tones'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Слово из двух слогов: **2-й тон + 1-й / 2-й / 3-й / 4-й**. Образцы: shíjiān (时间), yínháng (银行), cídiǎn (词典), lánsè (蓝色).',
            'A two-syllable word: **2nd tone + 1st / 2nd / 3rd / 4th**. Models: shíjiān (时间), yínháng (银行), cídiǎn (词典), lánsè (蓝色).',
          ),
        },
        { type: 'audio', src: tbAudio('07-4'), title: l('Запись 07-4: сочетания тонов', 'Track 07-4: tone collocations') },
        { type: 'p', text: l('guójiā · lóufáng · píngguǒ · huánjìng · zuótiān · lánqiú · píjiǔ · hánjià · míngtiān · míngnián · niúnǎi · niú ròu · niánqīng · Chángchéng · yóu yǒng · yóuxì', 'guójiā · lóufáng · píngguǒ · huánjìng · zuótiān · lánqiú · píjiǔ · hánjià · míngtiān · míngnián · niúnǎi · niú ròu · niánqīng · Chángchéng · yóu yǒng · yóuxì') },
      ],
      ex: [
        listen('yínháng', [l('Банк', 'Bank'), l('Время', 'Time'), l('Словарь', 'Dictionary')], 0),
        choice(l('Какое слово — 2-й тон + 3-й тон?', 'Which word is 2nd + 3rd tone?'), ['cídiǎn', 'shíjiān', 'lánsè'], 0),
      ],
    },
    {
      title: l('Иероглифы: 四, 五, 书 и строение знаков (2)', 'Characters: 四, 五, 书 and structure (2)'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '四', tr: l('sì — четыре', 'sì — four') },
            { ko: '五', tr: l('wǔ — пять', 'wǔ — five') },
            { ko: '书', tr: l('shū — книга', 'shū — book') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Строение (2)**: **лево-правая** структура (你, 好) и **лево-средне-правая** (谢, 树).',
            '**Structure (2)**: the **left-right** structure (你, 好) and the **left-middle-right** structure (谢, 树).',
          ),
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['氵', l('«три капли воды» — связано с водой', 'three drops of water — water'), '汉 hàn, 没 méi'], ['讠', l('«язык, речь» — связано с речью', 'speech radical — language and speech'), '语 yǔ, 谁 shéi']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['四', l('четыре', 'four')], ['五', l('пять', 'five')], ['书', l('книга', 'book')], ['月', l('месяц', 'month')]]),
        choice(l('Какой радикал связан с речью и языком?', 'Which radical relates to speech and language?'), ['讠', '氵', '口'], 0),
      ],
    },
    {
      title: l('Применение: дни рождения', 'Application: birthdays'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '今天是几月几号？', py: 'Jīntiān shì jǐ yuè jǐ hào?', tr: l('Какое сегодня число?', "What's the date today?") },
            { who: 'B', ko: '今天是……月……号。', py: 'Jīntiān shì…… yuè…… hào.', tr: l('Сегодня … числа … месяца.', 'Today is the … of …') },
            { who: 'A', ko: '明天你去哪儿？做什么？', py: 'Míngtiān nǐ qù nǎr? Zuò shénme?', tr: l('Куда ты завтра пойдёшь? Что будешь делать?', 'Where will you go tomorrow? What will you do?') },
            { who: 'B', ko: '明天我去……', py: 'Míngtiān wǒ qù……', tr: l('Завтра я пойду …', 'Tomorrow I will go to …') },
          ],
        },
        {
          type: 'p',
          text: l(
            'В группе спроси у каждого дату дня рождения: 生日 shēngrì (день рождения). Образец: 李月，8月31号。',
            'In a group ask everyone’s birthday: 生日 shēngrì (birthday). Model: 李月，8月31号。',
          ),
        },
      ],
      ex: [choice(l('Что значит «生日»?', 'What does "生日" mean?'), ['день рождения', 'неделя', 'школа'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «今天»?', 'What does "今天" mean?'), ['сегодня', 'вчера', 'завтра'], 0),
    choice(l('Что значит «昨天»?', 'What does "昨天" mean?'), ['вчера', 'завтра', 'сегодня'], 0),
    choice(l('Как спросить «Какой сегодня день недели?»', 'How do you ask "What day of the week is it today?"'), ['今天星期几？', '今天几号？', '今天几月？'], 0),
    choice(l('Как сказать «31 августа»?', 'How do you say "August 31st"?'), ['8月31号', '31号8月', '8号31月'], 0),
    choice(l('Как сказать «Я иду в школу читать»?', 'How do you say "I go to school to read"?'), ['我去学校看书。', '我看书去学校。', '我学校去看书。'], 0),
    choice(l('Как будет «суббота»?', 'How do you say "Saturday"?'), ['星期六', '星期五', '星期日'], 0),
    cloze('明天___六，你去学校吗？', l('Завтра суббота, ты пойдёшь в школу?', 'Tomorrow is Saturday, are you going to school?'), ['星期', '几号', '今年'], 0),
    cloze('我去学校___书。', l('Я иду в школу читать.', 'I go to school to read.'), ['看', '会', '吗'], 0),
    listen('今天9月1号', [l('Сегодня 1 сентября', 'Today is September 1st'), l('Сегодня среда', 'Today is Wednesday'), l('Завтра 1 сентября', 'Tomorrow is September 1st')], 0),
    listen('明天星期六', [l('Завтра суббота', 'Tomorrow is Saturday'), l('Сегодня суббота', 'Today is Saturday'), l('Вчера было воскресенье', 'Yesterday was Sunday')], 0),
    listen('你去学校做什么', [l('Что ты делаешь в школе?', 'What are you going to do at school?'), l('Куда ты идёшь?', 'Where are you going?'), l('Как тебя зовут?', "What's your name?")], 0),
    build(l('Собери фразу: «Завтра четверг»', 'Build: "Tomorrow is Thursday"'), ['明天', '星期', '四'], ['号']),
    build(l('Собери вопрос: «Какое сегодня число?»', 'Build: "What is the date today?"'), ['今天', '几', '号'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['月', l('месяц', 'month')], ['号', l('число', 'date')], ['书', l('книга', 'book')], ['学校', l('школа', 'school')]]),
    tf(l('В дате сначала называют месяц, потом число, потом день недели.', 'In a date the month comes first, then the day, then the weekday.'), true),
    tf(l('«明天星期三» нельзя сказать без глагола «是».', '"明天星期三" cannot be said without the verb 是.'), false),
    choice(l('Какой радикал значит «связано с речью»?', 'Which radical means "related to speech"?'), ['讠', '氵', '口'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['四', l('четыре', 'four')], ['五', l('пять', 'five')], ['去', l('идти', 'to go')], ['看', l('смотреть', 'to look')]]),
  ],
};
