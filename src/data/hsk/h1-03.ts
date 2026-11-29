import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 3 · 你叫什么名字 (textbook pp. 14–21): asking and giving names, nationality and profession. */
export const spec: Spec = {
  n: 3,
  emoji: '🪪',
  title: l('Как тебя зовут (你叫什么名字)', "What's your name (你叫什么名字)"),
  goal: l(
    'Спросить и назвать имя, сказать, кто ты по профессии и из какой страны; вопрос «什么», предложение с 是 и вопрос с 吗.',
    'Ask and give a name, say your job and nationality; the question word 什么, the 是 sentence and questions with 吗.',
  ),
  texts: [
    {
      scene: l('В школе', 'In the school'),
      audio: '03-1',
      lines: [
        ['A', '你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Как тебя зовут?', "What's your name?"],
        ['B', '我叫李月。', 'Wǒ jiào Lǐ Yuè.', 'Меня зовут Ли Юэ.', 'My name is Li Yue.'],
      ],
      words: [
        ['叫', 'jiào', 'звать, называться', 'to call, to be called'],
        ['什么', 'shénme', 'что, какой', 'what'],
        ['名字', 'míngzi', 'имя', 'name'],
        ['我', 'wǒ', 'я', 'I, me'],
        ['李月', 'Lǐ Yuè', 'Ли Юэ (имя)', 'Li Yue, name of a person'],
      ],
      ex: [
        choice(l('Как спросить «Как тебя зовут?»', 'How do you ask "What is your name?"'), ['你叫什么名字？', '你是老师吗？', '你好吗？'], 0),
        choice(l('Что значит «我»?', 'What does "我" mean?'), ['я', 'ты', 'имя'], 0),
        build(l('Собери фразу: «Меня зовут Ли Юэ»', 'Build: "My name is Li Yue"'), ['我', '叫', '李月'], ['你']),
      ],
    },
    {
      scene: l('В классе', 'In the classroom'),
      audio: '03-2',
      lines: [
        ['A', '你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Ты учитель?', 'Are you a teacher?'],
        ['B', '我不是老师，我是学生。', 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', 'Я не учитель, я студент.', "No, I'm not. I'm a student."],
      ],
      words: [
        ['是', 'shì', 'быть, являться', 'to be'],
        ['老师', 'lǎoshī', 'учитель', 'teacher'],
        ['吗', 'ma', '(вопросительная частица)', 'used at the end of a question'],
        ['学生', 'xuésheng', 'студент, ученик', 'student'],
      ],
      ex: [
        choice(l('Как сказать «Я студент»?', 'How do you say "I am a student"?'), ['我是学生。', '我是老师。', '我不是学生。'], 0),
        tf(l('吗 ставится в конце вопроса.', '吗 goes at the end of a question.'), true),
        listen('你是老师吗', [l('Ты учитель?', 'Are you a teacher?'), l('Ты студент?', 'Are you a student?'), l('Как тебя зовут?', "What's your name?")], 0),
      ],
    },
    {
      scene: l('В школе', 'In the school'),
      audio: '03-3',
      lines: [
        ['A', '你是中国人吗？', 'Nǐ shì Zhōngguó rén ma?', 'Ты китаец?', 'Are you Chinese?'],
        ['B', '我不是中国人，我是美国人。', 'Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.', 'Я не китаец, я американец.', "No, I'm not. I'm American."],
      ],
      words: [
        ['人', 'rén', 'человек', 'human, person'],
        ['中国', 'Zhōngguó', 'Китай', 'China'],
        ['美国', 'Měiguó', 'США', 'the United States of America'],
      ],
      ex: [
        choice(l('Что значит «美国人»?', 'What does "美国人" mean?'), ['американец', 'китаец', 'учитель'], 0),
        cloze('我不是中国人，我___美国人。', l('Я не китаец, я американец.', "I'm not Chinese, I'm American."), ['是', '叫', '吗'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['中国', l('Китай', 'China')], ['美国', l('США', 'USA')], ['人', l('человек', 'person')], ['学生', l('студент', 'student')]]),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Вопросительное слово «什么»', 'Note 1 · The question word 什么'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**什么** — «что, какой». Стоит там, где в ответе будет само слово: 你叫什么名字？ — «Как тебя зовут?». Может стоять и перед существительным: 什么书 — «какая книга».',
            '**什么** means "what". It stands where the answer will be: 你叫什么名字？ — "What is your name?". It can also stand before a noun: 什么书 — "what book".',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你叫什么名字？', tr: l('Как тебя зовут?', 'What is your name?') },
            { ko: '这是什么？', tr: l('Что это? (这 zhè — это)', 'What is this? (这 zhè — this)') },
            { ko: '这是什么书？', tr: l('Что это за книга? (书 shū — книга)', 'What book is this? (书 shū — book)') },
          ],
        },
      ],
      ex: [choice(l('Какое слово значит «что»?', 'Which word means "what"?'), ['什么', '名字', '学生'], 0)],
    },
    {
      title: l('Заметка 2 · Предложение с «是»', 'Note 2 · The 是 sentence'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**是** — «быть, являться» (A = B). Отрицание: **不** перед 是 — **不是**.',
            '**是** means "to be" (A = B). The negative puts **不** before 是 — **不是**.',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('(不) 是', '(不) 是'), l('Существительное', 'Noun')],
          rows: [['李月', '是', '老师。'], ['我', '是', '美国人。'], ['我', '不是', '老师。']],
        },
      ],
      ex: [
        choice(l('Как сказать «Я не учитель»?', 'How do you say "I am not a teacher"?'), ['我不是老师。', '我是不老师。', '我不老师是。'], 0),
        build(l('Собери фразу: «Я американец»', 'Build: "I am American"'), ['我', '是', '美国', '人'], ['不']),
      ],
    },
    {
      title: l('Заметка 3 · Вопрос с «吗»', 'Note 3 · Questions with 吗'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Частица **吗** в конце повествовательного предложения делает его вопросом: 你是中国人 → 你是中国人**吗**？',
            'The particle **吗** at the end of a statement turns it into a question: 你是中国人 → 你是中国人**吗**？',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Глагол', 'Verb'), l('Существительное', 'Noun'), '吗？'],
          rows: [['你', '是', '美国人', '吗？'], ['你', '是', '中国人', '吗？'], ['你', '是', '老师', '吗？']],
        },
      ],
      ex: [
        choice(l('Как спросить «Ты студент?»', 'How do you ask "Are you a student?"'), ['你是学生吗？', '你学生是吗？', '你是吗学生？'], 0),
        build(l('Собери вопрос: «Ты китаец?»', 'Build: "Are you Chinese?"'), ['你', '是', '中国人', '吗'], ['不']),
      ],
    },
    {
      title: l('Упражнения: спрашиваем и отвечаем', 'Exercises: ask and answer'),
      blocks: [
        {
          type: 'p',
          text: l('Прочитай диалоги по ролям и ответь на вопросы о себе:', 'Read the dialogues in roles and answer the questions about yourself:'),
        },
        {
          type: 'examples',
          items: [
            { ko: '你叫什么名字？', tr: l('Nǐ jiào shénme míngzi? — Как тебя зовут?', 'Nǐ jiào shénme míngzi? — What is your name?') },
            { ko: '你是中国人吗？', tr: l('Nǐ shì Zhōngguó rén ma? — Ты китаец?', 'Nǐ shì Zhōngguó rén ma? — Are you Chinese?') },
            { ko: '你是美国人吗？', tr: l('Nǐ shì Měiguó rén ma? — Ты американец?', 'Nǐ shì Měiguó rén ma? — Are you American?') },
            { ko: '你是老师吗？', tr: l('Nǐ shì lǎoshī ma? — Ты учитель?', 'Nǐ shì lǎoshī ma? — Are you a teacher?') },
            { ko: '你是学生吗？', tr: l('Nǐ shì xuésheng ma? — Ты студент?', 'Nǐ shì xuésheng ma? — Are you a student?') },
          ],
        },
        {
          type: 'p',
          text: l(
            'Описание по картинкам: 他叫乔丹，他是美国人。 / 他叫姚明，他是中国人。 / 我不是老师，我是学生。',
            'Describing pictures: 他叫乔丹，他是美国人。 / 他叫姚明，他是中国人。 / 我不是老师，我是学生。',
          ),
        },
      ],
      ex: [
        choice(l('Как сказать «Он китаец»?', 'How do you say "He is Chinese"?'), ['他是中国人。', '他是美国人。', '他不是人。'], 0),
        choice(l('«他叫乔丹，他是美国人» — откуда Цяодань?', '"他叫乔丹，他是美国人" — where is he from?'), ['США', 'Китай', 'неизвестно'], 0),
      ],
    },
    {
      title: l('Пиньинь: j q x и z c s', 'Pinyin: j q x and z c s'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**j, q, x** — нёбные: при j и q язык касается нёба, у **q** сильный выдох, у **j** нет; при **x** язык приближается к нёбу, оставляя щель. **z, c, s** — зубные: у **c** сильный выдох, у **z** нет; при **s** кончик языка не касается зубов.',
            '**j, q, x** are palatals: the tongue touches the palate for j and q, **q** has a strong breath and **j** has none; for **x** the tongue nears the palate leaving a gap. **z, c, s** are dentals: **c** has a strong breath and **z** has none; for **s** the tip stays away from the teeth.',
          ),
        },
        { type: 'audio', src: tbAudio('03-4'), title: l('Запись 03-4: j, q, x', 'Track 03-4: j, q, x') },
        { type: 'p', text: l('xiūxi · jījí · jīqì · xiǎoqù · xīngqī · xiāngjiāo · xìngqù · jìxù', 'xiūxi · jījí · jīqì · xiǎoqù · xīngqī · xiāngjiāo · xìngqù · jìxù') },
        { type: 'audio', src: tbAudio('03-5'), title: l('Запись 03-5: z, c, s', 'Track 03-5: z, c, s') },
        { type: 'p', text: l('xǐ zǎo · dǎsǎo · sān cì · zìjǐ · zuótiān · zǎoshang · cǎochǎng · Hànzì', 'xǐ zǎo · dǎsǎo · sān cì · zìjǐ · zuótiān · zǎoshang · cǎochǎng · Hànzì') },
      ],
      ex: [
        choice(l('У какой инициали сильный выдох?', 'Which initial has a strong breath?'), ['q', 'j', 'x'], 0),
        choice(l('У какой инициали выдох слабый, без придыхания?', 'Which initial is unaspirated?'), ['z', 'c', 's'], 0),
      ],
    },
    {
      title: l('Пиньинь: финали i, u, ü и тон «不»', 'Pinyin: the finals i, u, ü and the tone of 不'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**i** и **ü** произносятся в одной позиции, но при **ü** губы округлены. **u** и **ü** обе с округлёнными губами, но у **ü** язык впереди, у **u** — сзади.',
            '**i** and **ü** are made in the same place, but for **ü** the lips are rounded. **u** and **ü** both have rounded lips, but the tongue is in front for **ü** and at the back for **u**.',
          ),
        },
        {
          type: 'p',
          text: l(
            '**Тон 不**: перед 1-м, 2-м и 3-м тоном остаётся 4-м (bù chī, bù xíng, bù hǎo); перед **4-м тоном** меняется на 2-й (bú shì, bú huì, bú kàn).',
            '**The tone of 不**: before the 1st, 2nd and 3rd tones it stays 4th (bù chī, bù xíng, bù hǎo); before a **4th tone** it becomes 2nd (bú shì, bú huì, bú kàn).',
          ),
        },
        { type: 'audio', src: tbAudio('03-6'), title: l('Запись 03-6: изменение тона «不»', 'Track 03-6: the tone change of 不') },
        {
          type: 'examples',
          items: [
            { ko: 'bù chī 不吃', tr: l('не есть', 'to not eat') },
            { ko: 'bù hǎo 不好', tr: l('нехорошо', 'not good') },
            { ko: 'bú shì 不是', tr: l('не быть', 'to be not') },
            { ko: 'bú kàn 不看', tr: l('не смотреть', 'to not look') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Правило ü**: после **j, q, x** две точки над ü не пишут (ju, qu, xu), а после **l, n** — пишут (lǜ, nǚ).',
            '**Rule for ü**: after **j, q, x** the two dots are dropped (ju, qu, xu), but after **l, n** they stay (lǜ, nǚ).',
          ),
        },
        { type: 'audio', src: tbAudio('03-7'), title: l('Запись 03-7: ü после j, q, x', 'Track 03-7: ü after j, q, x') },
        {
          type: 'table',
          head: ['ü', 'üe', 'üan', 'ün'],
          rows: [['ju', 'jue', 'juan', 'jun'], ['qu', 'que', 'quan', 'qun'], ['xu', 'xue', 'xuan', 'xun']],
        },
      ],
      ex: [
        choice(l('Как читается «不是»?', 'How is "不是" read?'), ['bú shì', 'bù shì', 'bǔ shì'], 0),
        choice(l('Как читается «不好»?', 'How is "不好" read?'), ['bù hǎo', 'bú hǎo', 'bǔ hǎo'], 0),
        choice(l('После j, q, x две точки над ü…', 'After j, q, x the two dots over ü are…'), ['не пишутся', 'пишутся'], 0),
      ],
    },
    {
      title: l('Иероглифы: 月, 心, 中, 人 и порядок черт', 'Characters: 月, 心, 中, 人 and stroke order'),
      blocks: [
        {
          type: 'table',
          head: [l('Чёрточка', 'Stroke'), l('Название', 'Name'), l('Пример', 'Example')],
          rows: [
            ['𠃌', 'héngzhégōu · горизонталь с изломом и крюком', '门 mén, 月 yuè'],
            ['乚', 'wògōu · лежачий крюк', '心 xīn, 您 nín'],
          ],
        },
        {
          type: 'examples',
          items: [
            { ko: '月', tr: l('yuè — луна, месяц', 'yuè — moon') },
            { ko: '心', tr: l('xīn — сердце', 'xīn — heart') },
            { ko: '中', tr: l('zhōng — середина', 'zhōng — middle') },
            { ko: '人', tr: l('rén — человек', 'rén — person') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Порядок черт (1)**: сначала горизонтальная, потом вертикальная (十, 工); сначала влево вниз, потом вправо вниз (八, 人).',
            '**Stroke order (1)**: horizontal before vertical (十, 工); left-falling before right-falling (八, 人).',
          ),
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['月', l('луна', 'moon')], ['心', l('сердце', 'heart')], ['中', l('середина', 'middle')], ['人', l('человек', 'person')]]),
        choice(l('Какая черта в иероглифе «工» идёт первой?', 'Which stroke of "工" comes first?'), ['горизонтальная', 'вертикальная'], 0),
      ],
    },
    {
      title: l('Применение: знакомимся', 'Application: introducing yourselves'),
      blocks: [
        {
          type: 'script',
          title: l('Образец самопредставления', 'A model self-introduction'),
          lines: [
            { who: 'A', ko: '我叫李月，我是中国人，我是老师。', py: 'Wǒ jiào Lǐ Yuè, wǒ shì Zhōngguó rén, wǒ shì lǎoshī.', tr: l('Меня зовут Ли Юэ, я китаянка, я учитель.', 'My name is Li Yue, I am Chinese, I am a teacher.') },
            { who: 'B', ko: '我叫大卫，我是美国人，我是学生。', py: 'Wǒ jiào Dàwèi, wǒ shì Měiguó rén, wǒ shì xuésheng.', tr: l('Меня зовут Давид, я американец, я студент.', 'My name is David, I am American, I am a student.') },
          ],
        },
        {
          type: 'p',
          text: l('Работа в парах: представьтесь по образцу. В группе: спросите имя и страну каждого.', 'Pair work: introduce yourselves following the model. Group work: ask each other’s name and nationality.'),
        },
      ],
      ex: [
        choice(l('Продолжи: 我叫大卫，我是___人。', 'Complete: 我叫大卫，我是___人。'), ['美国', '老师', '什么'], 0),
      ],
    },
  ],
  exam: [
    choice(l('Как спросить «Как тебя зовут?»', 'How do you ask "What is your name?"'), ['你叫什么名字？', '你是老师吗？', '你是中国人吗？'], 0),
    choice(l('Что значит «名字»?', 'What does "名字" mean?'), ['имя', 'человек', 'студент'], 0),
    choice(l('Что значит «老师»?', 'What does "老师" mean?'), ['учитель', 'студент', 'китаец'], 0),
    choice(l('Что значит «美国人»?', 'What does "美国人" mean?'), ['американец', 'китаец', 'учитель'], 0),
    choice(l('Как сказать «Я не учитель»?', 'How do you say "I am not a teacher"?'), ['我不是老师。', '我是不老师。', '我老师不是。'], 0),
    choice(l('Как спросить «Ты студент?»', 'How do you ask "Are you a student?"'), ['你是学生吗？', '你学生吗是？', '你是吗学生？'], 0),
    cloze('你___什么名字？', l('Как тебя зовут?', 'What is your name?'), ['叫', '是', '吗'], 0),
    cloze('我___中国人。', l('Я не китаец.', 'I am not Chinese.'), ['不是', '叫', '什么'], 0),
    listen('你叫什么名字', [l('Как тебя зовут?', 'What is your name?'), l('Ты учитель?', 'Are you a teacher?'), l('Ты китаец?', 'Are you Chinese?')], 0),
    listen('我是美国人', [l('Я американец', 'I am American'), l('Я китаец', 'I am Chinese'), l('Я учитель', 'I am a teacher')], 0),
    listen('你是学生吗', [l('Ты студент?', 'Are you a student?'), l('Ты учитель?', 'Are you a teacher?'), l('Как тебя зовут?', 'What is your name?')], 0),
    build(l('Собери фразу: «Я студент»', 'Build: "I am a student"'), ['我', '是', '学生'], ['不']),
    build(l('Собери вопрос: «Ты учитель?»', 'Build: "Are you a teacher?"'), ['你', '是', '老师', '吗'], ['叫']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['中国', l('Китай', 'China')], ['美国', l('США', 'USA')], ['学生', l('студент', 'student')], ['人', l('человек', 'person')]]),
    tf(l('吗 ставится в начале вопроса.', '吗 goes at the start of a question.'), false),
    tf(l('«不» перед 4-м тоном читается во 2-м тоне.', '"不" before a 4th tone is read in the 2nd tone.'), true),
    choice(l('Как читается «不是»?', 'How is "不是" read?'), ['bú shì', 'bù shì', 'bǔ shì'], 0),
    choice(l('Что значит «月»?', 'What does "月" mean?'), ['луна, месяц', 'сердце', 'человек'], 0),
  ],
};
