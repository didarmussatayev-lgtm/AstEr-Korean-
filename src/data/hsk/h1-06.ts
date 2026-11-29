import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 6 · 我会说汉语 (textbook pp. 40–47): abilities (会), "very" + adjective, 怎么. */
export const spec: Spec = {
  n: 6,
  emoji: '🗣️',
  title: l('Я умею говорить по-китайски (我会说汉语)', 'I can speak Chinese (我会说汉语)'),
  goal: l(
    'Говорить, что умеешь и чего не умеешь («会»); описывать вещи с «很»; спросить «как это делается» словом «怎么».',
    'Say what you can and cannot do (会); describe things with 很; ask "how" with 怎么.',
  ),
  texts: [
    {
      scene: l('В школе', 'At school'),
      audio: '06-1',
      lines: [
        ['A', '你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?', 'Ты умеешь говорить по-китайски?', 'Can you speak Chinese?'],
        ['B', '我会说汉语。', 'Wǒ huì shuō Hànyǔ.', 'Умею.', 'Yes, I can.'],
        ['A', '你妈妈会说汉语吗？', 'Nǐ māma huì shuō Hànyǔ ma?', 'Твоя мама говорит по-китайски?', 'Can your mother speak Chinese?'],
        ['B', '她不会说。', 'Tā bú huì shuō.', 'Нет, не умеет.', "No, she can't."],
      ],
      words: [
        ['会', 'huì', 'уметь, мочь', 'can, to be able to'],
        ['说', 'shuō', 'говорить', 'to speak, to say'],
        ['妈妈', 'māma', 'мама', 'mother'],
      ],
      ex: [
        choice(l('Как сказать «Я умею говорить по-китайски»?', 'How do you say "I can speak Chinese"?'), ['我会说汉语。', '我说会汉语。', '我汉语会说。'], 0),
        choice(l('Как сказать «Она не умеет»?', 'How do you say "She can\'t"?'), ['她不会。', '她会不。', '她不是。'], 0),
        listen('你会说汉语吗', [l('Ты говоришь по-китайски?', 'Can you speak Chinese?'), l('Ты китаец?', 'Are you Chinese?'), l('Как тебя зовут?', "What's your name?")], 0),
      ],
    },
    {
      scene: l('На кухне', 'In the kitchen'),
      audio: '06-2',
      lines: [
        ['A', '中国菜好吃吗？', 'Zhōngguó cài hǎochī ma?', 'Китайская еда вкусная?', 'Is Chinese food delicious?'],
        ['B', '中国菜很好吃。', 'Zhōngguó cài hěn hǎochī.', 'Очень вкусная.', 'Yes, quite delicious.'],
        ['A', '你会做中国菜吗？', 'Nǐ huì zuò Zhōngguó cài ma?', 'Ты умеешь готовить китайские блюда?', 'Can you cook Chinese food?'],
        ['B', '我不会做。', 'Wǒ bú huì zuò.', 'Нет, не умею.', "No, I can't."],
      ],
      words: [
        ['菜', 'cài', 'блюдо, кухня, овощи', 'dish, cuisine'],
        ['很', 'hěn', 'очень, довольно', 'very, quite'],
        ['好吃', 'hǎochī', 'вкусный', 'delicious, tasty'],
        ['做', 'zuò', 'делать, готовить', 'to make, to produce'],
      ],
      ex: [
        choice(l('Что значит «好吃»?', 'What does "好吃" mean?'), ['вкусный', 'хороший', 'много'], 0),
        cloze('中国菜___好吃。', l('Китайская кухня очень вкусная.', 'Chinese food is very tasty.'), ['很', '会', '吗'], 0),
        build(l('Собери фразу: «Я не умею готовить»', "Build: \"I can't cook\""), ['我', '不会', '做'], ['很']),
      ],
    },
    {
      scene: l('В библиотеке', 'In the library'),
      audio: '06-3',
      lines: [
        ['A', '你会写汉字吗？', 'Nǐ huì xiě Hànzì ma?', 'Ты умеешь писать иероглифы?', 'Can you write Chinese characters?'],
        ['B', '我会写。', 'Wǒ huì xiě.', 'Умею.', 'Yes, I can.'],
        ['A', '这个字怎么写？', 'Zhège zì zěnme xiě?', 'Как пишется этот иероглиф?', 'How do you write this character?'],
        ['B', '对不起，这个字我会读，不会写。', 'Duìbuqǐ, zhège zì wǒ huì dú, bú huì xiě.', 'Простите, этот иероглиф я умею читать, а писать не умею.', "Sorry. I can read it, but I don't know how to write it."],
      ],
      words: [
        ['写', 'xiě', 'писать', 'to write'],
        ['汉字', 'Hànzì', 'китайский иероглиф', 'Chinese character'],
        ['字', 'zì', 'иероглиф, знак', 'character, word'],
        ['怎么', 'zěnme', 'как (о способе)', 'how'],
        ['读', 'dú', 'читать, читать вслух', 'to read'],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['写', l('писать', 'to write')], ['读', l('читать', 'to read')], ['说', l('говорить', 'to speak')], ['做', l('делать', 'to do')]]),
        choice(l('Как спросить «Как это пишется?»', 'How do you ask "How do you write this?"'), ['这个字怎么写？', '这个字是谁？', '这个字几岁？'], 0),
        tf(l('В тексте 3 мужчина умеет читать иероглиф, но не писать.', 'In text 3 he can read the character but not write it.'), true),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Модальный глагол «会» (1)', 'Note 1 · The modal verb 会 (1)'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**会** — «уметь» (навык, которому научились). Ставится перед глаголом. Отрицание — **不会**.',
            '**会** means "can" for an ability you have learned. It stands before the verb. The negative is **不会**.',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('(不) 会', '(不) 会'), l('Глагол', 'Verb')],
          rows: [['我', '会', '写汉字。'], ['我', '不会', '做中国菜。'], ['你妈妈', '会', '说汉语吗？']],
        },
      ],
      ex: [
        choice(l('Как сказать «Я умею писать иероглифы»?', 'How do you say "I can write characters"?'), ['我会写汉字。', '我写会汉字。', '我汉字会写。'], 0),
        build(l('Собери фразу: «Ты умеешь готовить?»', 'Build: "Can you cook?"'), ['你', '会', '做', '吗'], ['很']),
      ],
    },
    {
      title: l('Заметка 2 · Предложение с прилагательным', 'Note 2 · Sentences with an adjective'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Прилагательное **без «是»**: **подлежащее + наречие степени + прилагательное**. Обычно ставят **很**: 我很好, 中国菜很好吃. Отрицание: **不 + прилагательное**: 我妈妈的汉语不好.',
            'An adjective is used **without 是**: **subject + adverb of degree + adjective**. Usually **很** is added: 我很好, 中国菜很好吃. The negative is **不 + adjective**: 我妈妈的汉语不好.',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('很 / 不', '很 / 不'), l('Прилагательное', 'Adjective')],
          rows: [['我', '很', '好。'], ['我妈妈的汉语', '不', '好。'], ['中国菜', '很', '好吃。']],
        },
      ],
      ex: [
        choice(l('Как сказать «Китайская еда очень вкусная»?', 'How do you say "Chinese food is very delicious"?'), ['中国菜很好吃。', '中国菜是好吃。', '中国菜好吃很。'], 0),
        cloze('我妈妈的汉语___好。', l('Китайский моей мамы не очень хорош.', "My mother's Chinese is not good."), ['不', '会', '吗'], 0),
      ],
    },
    {
      title: l('Заметка 3 · Вопросительное слово «怎么» (1)', 'Note 3 · The question word 怎么 (1)'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**怎么** перед глаголом спрашивает о **способе** действия: 这个汉字怎么读？ — «Как читается этот иероглиф?»',
            '**怎么** before a verb asks about **the manner** of an action: 这个汉字怎么读？ — "How do you read this character?"',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '这个汉字怎么读？', tr: l('Как читается этот иероглиф?', 'How do you read this character?') },
            { ko: '你的汉语名字怎么写？', tr: l('Как пишется твоё китайское имя?', 'How do you write your Chinese name?') },
            { ko: '这个字怎么写？', tr: l('Как пишется этот иероглиф?', 'How do you write this character?') },
          ],
        },
      ],
      ex: [choice(l('Как спросить «Как это читается?»', 'How do you ask "How is this read?"'), ['这个字怎么读？', '这个字是谁？', '这个字好吗？'], 0)],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '你会说汉语吗？', tr: l('Nǐ huì shuō Hànyǔ ma? — Ты говоришь по-китайски?', 'Nǐ huì shuō Hànyǔ ma? — Can you speak Chinese?') },
            { ko: '你会写汉字吗？', tr: l('Ты умеешь писать иероглифы?', 'Can you write Chinese characters?') },
            { ko: '你会做中国菜吗？', tr: l('Ты умеешь готовить китайские блюда?', 'Can you cook Chinese food?') },
            { ko: '你有汉语名字吗？', tr: l('У тебя есть китайское имя?', 'Do you have a Chinese name?') },
            { ko: '你会写你的汉语名字吗？', tr: l('Ты умеешь писать своё китайское имя?', 'Can you write your Chinese name?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 我们都会＿＿。 / 中国菜很＿＿。 / 他会做＿＿。 / 这个汉字我会＿＿，不会＿＿。', 'Describing pictures: 我们都会＿＿。 / 中国菜很＿＿。 / 他会做＿＿。 / 这个汉字我会＿＿，不会＿＿。'),
        },
      ],
      ex: [choice(l('«你有汉语名字吗？» — о чём вопрос?', 'What does "你有汉语名字吗？" ask?'), ['есть ли китайское имя', 'как тебя зовут', 'ты китаец?'], 0)],
    },
    {
      title: l('Пиньинь: сочетания тонов в двусложных словах (1)', 'Pinyin: tone collocation in two-syllable words (1)'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Слово из двух слогов: **1-й тон + 1-й / 2-й / 3-й / 4-й тон**. Образцы: kāfēi (咖啡), gōngyuán (公园), jīchǎng (机场), chēzhàn (车站). Запомни по образцу и читай по аналогии.',
            'A two-syllable word: **1st tone + 1st / 2nd / 3rd / 4th tone**. Models: kāfēi (咖啡), gōngyuán (公园), jīchǎng (机场), chēzhàn (车站). Learn the model and read by analogy.',
          ),
        },
        {
          type: 'p',
          text: l(
            '**Заметка.** 3-й тон в сочетании читается **низким нисходящим** (≈211): вторая половина тона не поднимается.',
            '**Note.** A third tone inside a word is read as a **low falling** tone (≈211): its second half does not rise.',
          ),
        },
        { type: 'audio', src: tbAudio('06-4'), title: l('Запись 06-4: сочетания тонов', 'Track 06-4: tone collocations') },
        { type: 'p', text: l('jīntiān · jīnnián · jīngcǎi · chēpiào · gōngsī · gāngcái · cǎochǎng · guā fēng · huānyíng · jīnglǐ · jīhuì · guānxīn · guānyú · kāishǐ · gāoxìng', 'jīntiān · jīnnián · jīngcǎi · chēpiào · gōngsī · gāngcái · cǎochǎng · guā fēng · huānyíng · jīnglǐ · jīhuì · guānxīn · guānyú · kāishǐ · gāoxìng') },
      ],
      ex: [
        choice(l('Какое слово начинается с 1-го тона и заканчивается 4-м?', 'Which word is 1st tone + 4th tone?'), ['chēzhàn', 'kāfēi', 'gōngyuán'], 0),
        listen('jīntiān', [l('Сегодня', 'Today'), l('В этом году', 'This year'), l('Радостный', 'Happy')], 0),
      ],
    },
    {
      title: l('Иероглифы: 东, 我, 西 и строение знака', 'Characters: 东, 我, 西 and character structure'),
      blocks: [
        {
          type: 'table',
          head: [l('Чёрточка', 'Stroke'), l('Название', 'Name'), l('Пример', 'Example')],
          rows: [['𠃋', 'piězhé · влево вниз с изломом', '么 me, 东 dōng'], ['㇂', 'xiégōu · наклонный крюк', '我 wǒ, 钱 qián'], ['㇀', 'tí · подъём', '打 dǎ, 我 wǒ']],
        },
        {
          type: 'examples',
          items: [
            { ko: '东', tr: l('dōng — восток', 'dōng — east') },
            { ko: '我', tr: l('wǒ — я', 'wǒ — I, me') },
            { ko: '西', tr: l('xī — запад', 'xī — west') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Строение (1)**: бывают **цельные** знаки (人, 我, 中) и **составные**, из двух и более частей (你, 做).',
            '**Structure (1)**: characters are **single-component** (人, 我, 中) or **compound**, made of two or more parts (你, 做).',
          ),
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['东', l('восток', 'east')], ['西', l('запад', 'west')], ['我', l('я', 'I, me')], ['你', l('ты', 'you')]]),
        choice(l('Какой иероглиф составной (из двух частей)?', 'Which character is compound?'), ['你', '人', '中'], 0),
      ],
    },
    {
      title: l('Применение: что ты умеешь?', 'Application: what can you do?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '你会说汉语吗？', py: 'Nǐ huì shuō Hànyǔ ma?', tr: l('Ты говоришь по-китайски?', 'Can you speak Chinese?') },
            { who: 'B', ko: '我会说一点儿。', py: 'Wǒ huì shuō yìdiǎnr.', tr: l('Немного говорю.', 'I can speak a little.') },
            { who: 'A', ko: '你会写汉字吗？', py: 'Nǐ huì xiě Hànzì ma?', tr: l('Ты умеешь писать иероглифы?', 'Can you write characters?') },
            { who: 'B', ko: '我会写我的汉语名字。', py: 'Wǒ huì xiě wǒ de Hànyǔ míngzi.', tr: l('Я умею писать своё китайское имя.', 'I can write my Chinese name.') },
          ],
        },
        {
          type: 'p',
          text: l(
            'Дополнительные слова: 英语 Yīngyǔ (английский), 法语 Fǎyǔ (французский), 日语 Rìyǔ (японский). В группе спроси, какие языки знает каждый.',
            'Extra words: 英语 Yīngyǔ (English), 法语 Fǎyǔ (French), 日语 Rìyǔ (Japanese). In a group ask which languages each person speaks.',
          ),
        },
      ],
      ex: [match(l('Соедини язык и слово', 'Match the language and the word'), [['英语', l('английский', 'English')], ['法语', l('французский', 'French')], ['日语', l('японский', 'Japanese')], ['汉语', l('китайский', 'Chinese')]])],
    },
  ],
  exam: [
    choice(l('Что значит «会»?', 'What does "会" mean?'), ['уметь', 'есть', 'говорить'], 0),
    choice(l('Что значит «怎么»?', 'What does "怎么" mean?'), ['как (о способе)', 'кто', 'сколько'], 0),
    choice(l('Что значит «读»?', 'What does "读" mean?'), ['читать', 'писать', 'говорить'], 0),
    choice(l('Как сказать «Я не умею писать иероглифы»?', "How do you say \"I can't write characters\"?"), ['我不会写汉字。', '我会不写汉字。', '我不写会汉字。'], 0),
    choice(l('Как сказать «Китайская кухня очень вкусная»?', 'How do you say "Chinese food is very tasty"?'), ['中国菜很好吃。', '中国菜是好吃。', '中国菜好很吃。'], 0),
    choice(l('Как спросить «Как это пишется?»', 'How do you ask "How is this written?"'), ['这个字怎么写？', '这个字是谁？', '这个字几个？'], 0),
    cloze('你___说汉语吗？', l('Ты умеешь говорить по-китайски?', 'Can you speak Chinese?'), ['会', '很', '怎么'], 0),
    cloze('我妈妈的汉语___好。', l('Китайский моей мамы не очень хорош.', "My mother's Chinese is not good."), ['不', '会', '吗'], 0),
    listen('你会写汉字吗', [l('Ты умеешь писать иероглифы?', 'Can you write characters?'), l('Ты говоришь по-китайски?', 'Can you speak Chinese?'), l('Как это читается?', 'How is it read?')], 0),
    listen('中国菜很好吃', [l('Китайская еда очень вкусная', 'Chinese food is very tasty'), l('Я умею готовить', 'I can cook'), l('Я не умею писать', "I can't write")], 0),
    listen('我不会做', [l('Я не умею готовить', "I can't cook"), l('Я умею готовить', 'I can cook'), l('Я не хочу', "I don't want to")], 0),
    build(l('Собери фразу: «Я умею говорить по-китайски»', 'Build: "I can speak Chinese"'), ['我', '会', '说', '汉语'], ['不']),
    build(l('Собери вопрос: «Как пишется этот иероглиф?»', 'Build: "How do you write this character?"'), ['这个', '字', '怎么', '写'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['写', l('писать', 'to write')], ['说', l('говорить', 'to speak')], ['做', l('делать', 'to do')], ['菜', l('блюдо', 'dish')]]),
    tf(l('Отрицание от «会» — «不会».', 'The negative of 会 is 不会.'), true),
    tf(l('Перед прилагательным обязательно ставят «是».', '是 is required before an adjective.'), false),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['东', l('восток', 'east')], ['西', l('запад', 'west')], ['我', l('я', 'I')], ['汉字', l('иероглиф', 'character')]]),
    choice(l('Что значит «日语»?', 'What does "日语" mean?'), ['японский', 'французский', 'английский'], 0),
  ],
};
