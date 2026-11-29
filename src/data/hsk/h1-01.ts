import { choice, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 1 · 你好 (textbook pp. 2–7): greetings, pinyin initials/finals, the four tones, first strokes. */
export const spec: Spec = {
  n: 1,
  emoji: '👋',
  title: l('Привет (你好)', 'Hello (你好)'),
  goal: l(
    'Поздороваться и извиниться, услышать четыре тона и первые звуки, научиться первым чёрточкам иероглифов.',
    'Say hello and sorry, hear the four tones and first sounds, learn the first strokes of characters.',
  ),
  texts: [
    {
      scene: l('Приветствие', 'Greeting'),
      audio: '01-1',
      lines: [
        ['A', '你好！', 'Nǐ hǎo!', 'Здравствуй!', 'Hello!'],
        ['B', '你好！', 'Nǐ hǎo!', 'Здравствуй!', 'Hello!'],
      ],
      words: [
        ['你', 'nǐ', 'ты', 'you (singular)'],
        ['好', 'hǎo', 'хороший, хорошо', 'good, fine'],
      ],
      ex: [
        choice(l('Как сказать «здравствуй»?', 'How do you say "hello"?'), ['你好', '对不起', '没关系'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['你', l('ты', 'you')], ['好', l('хороший', 'good')]]),
      ],
    },
    {
      scene: l('Вежливое приветствие', 'A polite greeting'),
      audio: '01-2',
      lines: [
        ['A', '您好！', 'Nín hǎo!', 'Здравствуйте!', 'Hello!'],
        ['B', '你们好！', 'Nǐmen hǎo!', 'Здравствуйте (всем)!', 'Hello (to you all)!'],
      ],
      words: [
        ['您', 'nín', 'вы (вежливо)', '(polite) you'],
        ['你们', 'nǐmen', 'вы (много людей)', '(plural) you'],
      ],
      ex: [
        choice(l('Как вежливо сказать «вы» одному человеку?', 'How do you politely say "you" to one person?'), ['您', '你们', '你'], 0, l('您 — вежливое «вы» для одного человека.', '您 is the polite "you" for one person.')),
        tf(l('你们 значит «вы» во множественном числе.', '你们 means "you" in the plural.'), true),
      ],
    },
    {
      scene: l('Извинение', 'Saying sorry'),
      audio: '01-3',
      lines: [
        ['A', '对不起！', 'Duìbuqǐ!', 'Простите!', "I'm sorry!"],
        ['B', '没关系！', 'Méi guānxi!', 'Ничего страшного!', "That's OK!"],
      ],
      words: [
        ['对不起', 'duìbuqǐ', 'извините', 'to be sorry'],
        ['没关系', 'méi guānxi', 'ничего, не за что', "that's OK, it doesn't matter"],
      ],
      ex: [
        choice(l('Что ответить на «对不起»?', 'What do you answer to "对不起"?'), ['没关系', '你好', '您'], 0),
        listen('对不起', [l('Простите', 'Sorry'), l('Здравствуй', 'Hello'), l('Вы', 'You')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Пиньинь: инициали и финали (1)', 'Pinyin: initials and finals (1)'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Слог в китайском состоит из **инициали** (начального согласного), **финали** (гласной части) и **тона**. Послушай запись и повтори.',
            'A Chinese syllable has an **initial** (the starting consonant), a **final** (the vowel part) and a **tone**. Listen to the recording and repeat.',
          ),
        },
        { type: 'audio', src: tbAudio('01-4'), title: l('Запись 01-4: инициали и финали', 'Track 01-4: initials and finals') },
        {
          type: 'table',
          head: [l('Инициали (1)', 'Initials (1)'), l('Финали (1)', 'Finals (1)')],
          rows: [
            ['b p m f', 'i u ü er'],
            ['d t n l', 'a ia ua'],
            ['g k h', 'o uo'],
            ['j q x', 'e ie üe'],
            ['', 'ai uai · ei uei (ui) · ao iao'],
          ],
        },
      ],
      ex: [
        choice(l('Какая буква — финаль, а не инициаль?', 'Which letter is a final, not an initial?'), ['b', 'm', 'a', 'k'], 2),
      ],
    },
    {
      title: l('Четыре тона', 'The four tones'),
      blocks: [
        {
          type: 'p',
          text: l(
            'В китайском **четыре тона**: 1-й (ровный, 55), 2-й (восходящий, 35), 3-й (нисходяще-восходящий, 214), 4-й (нисходящий, 51). Тон меняет смысл слова.',
            'Chinese has **four tones**: 1st (high level, 55), 2nd (rising, 35), 3rd (dipping, 214), 4th (falling, 51). The tone changes the meaning of the word.',
          ),
        },
        {
          type: 'table',
          head: [l('Тон', 'Tone'), l('Слог', 'Syllable'), l('Значение', 'Meaning')],
          rows: [
            ['1', 'mā 妈', l('мама', 'mother')],
            ['2', 'má 麻', l('пенька, лён', 'fibrous crops')],
            ['3', 'mǎ 马', l('лошадь', 'horse')],
            ['4', 'mà 骂', l('ругать', 'to scold')],
          ],
        },
        { type: 'audio', src: tbAudio('01-5'), title: l('Запись 01-5: читаем слоги с разными тонами', 'Track 01-5: read the syllables in different tones') },
      ],
      ex: [
        choice(l('Какой тон у слога «mǎ» (马, лошадь)?', 'Which tone does "mǎ" (马, horse) have?'), ['1-й', '2-й', '3-й', '4-й'], 2),
        choice(l('Что значит «mā» (妈)?', 'What does "mā" (妈) mean?'), ['мама', 'лошадь', 'ругать'], 0),
        tf(l('Тон меняет смысл слова.', 'The tone changes the meaning of a word.'), true),
      ],
    },
    {
      title: l('Слог и слова по картинкам', 'The syllable and words from pictures'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Слог = инициаль + финаль + тон. Слог может быть без инициали (yī, wǔ, èr), но финаль и тон нужны всегда. Если слог начинается с **i**, **u**, **ü**, перед ним пишут **y** / **w** / **yu**.',
            'A syllable = initial + final + tone. A syllable may have no initial (yī, wǔ, èr), but it always needs a final and a tone. A syllable starting with **i**, **u**, **ü** is written with **y** / **w** / **yu**.',
          ),
        },
        { type: 'audio', src: tbAudio('01-6'), title: l('Запись 01-6: односложные слова', 'Track 01-6: one-syllable words') },
        {
          type: 'table',
          head: [l('Слог', 'Syllable'), l('Значение', 'Meaning')],
          rows: [
            ['yī', l('один / одежда', 'one / clothes')],
            ['wǔ', l('пять', 'five')],
            ['yú', l('рыба', 'fish')],
            ['ěr', l('ухо', 'ear')],
            ['bǐ', l('ручка', 'pen')],
            ['māo', l('кошка', 'cat')],
            ['dǎo', l('остров', 'island')],
            ['huā', l('цветок', 'flower')],
            ['jī', l('курица', 'chicken')],
            ['qī', l('семь', 'seven')],
            ['xié', l('обувь', 'shoes')],
            ['xuě', l('снег', 'snow')],
          ],
        },
        { type: 'audio', src: tbAudio('01-7'), title: l('Запись 01-7: двусложные слова', 'Track 01-7: two-syllable words') },
        {
          type: 'table',
          head: [l('Слово', 'Word'), l('Значение', 'Meaning')],
          rows: [
            ['kāfēi', l('кофе', 'coffee')],
            ['kělè', l('кола', 'cola')],
            ['kǎoyā', l('утка по-пекински', 'roast duck')],
            ['huǒguō', l('хого', 'hot pot')],
            ['dìtú', l('карта', 'map')],
            ['fēijī', l('самолёт', 'airplane')],
            ['máobǐ', l('кисть для письма', 'writing brush')],
            ['ěrjī', l('наушники', 'earphones')],
          ],
        },
      ],
      ex: [
        listen('fēijī', [l('Самолёт', 'Airplane'), l('Кофе', 'Coffee'), l('Рыба', 'Fish')], 0),
        listen('kāfēi', [l('Кофе', 'Coffee'), l('Кола', 'Cola'), l('Карта', 'Map')], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [
          ['yú', l('рыба', 'fish')],
          ['māo', l('кошка', 'cat')],
          ['huā', l('цветок', 'flower')],
          ['xuě', l('снег', 'snow')],
        ]),
      ],
    },
    {
      title: l('Два третьих тона подряд', 'Two third tones in a row'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Если два 3-х тона идут подряд, **первый читается как 2-й**: «nǐ hǎo» звучит как «ní hǎo». На письме тон остаётся прежним (3 + 3 → 2 + 3).',
            'When two third tones come together, **the first one is read as a 2nd tone**: "nǐ hǎo" sounds like "ní hǎo". In writing the tone stays the same (3 + 3 → 2 + 3).',
          ),
        },
        { type: 'audio', src: tbAudio('01-8'), title: l('Запись 01-8: слова с двумя третьими тонами', 'Track 01-8: words with two third tones') },
        { type: 'examples', items: [{ ko: 'nǐ hǎo 你好', tr: l('читается «ní hǎo»', 'is read "ní hǎo"') }, { ko: 'kěyǐ 可以', tr: l('читается «kéyǐ»', 'is read "kéyǐ"') }, { ko: 'fǔdǎo 辅导', tr: l('читается «fúdǎo»', 'is read "fúdǎo"') }] },
      ],
      ex: [
        choice(l('Как звучит «nǐ hǎo» (3 + 3)?', 'How does "nǐ hǎo" (3 + 3) sound?'), ['ní hǎo', 'nī hǎo', 'nì hǎo'], 0),
      ],
    },
    {
      title: l('Фразы для класса', 'Classroom expressions'),
      blocks: [
        { type: 'audio', src: tbAudio('01-9'), title: l('Запись 01-9: фразы для класса', 'Track 01-9: classroom expressions') },
        {
          type: 'examples',
          items: [
            { ko: '上课！', tr: l('Shàng kè! — Урок начинается!', 'Shàng kè! — Class begins!') },
            { ko: '下课！', tr: l('Xià kè! — Урок окончен!', 'Xià kè! — Class is over!') },
            { ko: '现在休息！', tr: l('Xiànzài xiūxi! — Сейчас перерыв!', 'Xiànzài xiūxi! — Take a break now!') },
            { ko: '看黑板！', tr: l('Kàn hēibǎn! — Смотрите на доску!', 'Kàn hēibǎn! — Look at the blackboard!') },
            { ko: '跟我读！', tr: l('Gēn wǒ dú! — Читайте за мной!', 'Gēn wǒ dú! — Read after me!') },
          ],
        },
      ],
      ex: [
        choice(l('Что значит «下课！»?', 'What does "下课！" mean?'), ['Урок окончен!', 'Урок начинается!', 'Читайте за мной!'], 0),
        listen('看黑板', [l('Смотрите на доску', 'Look at the blackboard'), l('Читайте за мной', 'Read after me'), l('Перерыв', 'Take a break')], 0),
      ],
    },
    {
      title: l('Иероглифы: чёрточки и первые знаки', 'Characters: strokes and the first characters'),
      blocks: [
        {
          type: 'table',
          head: [l('Чёрточка', 'Stroke'), l('Название', 'Name'), l('Пример', 'Example')],
          rows: [
            ['一', 'héng · ' + 'горизонтальная', '一 yī, 二 èr'],
            ['丨', 'shù · вертикальная', '十 shí, 工 gōng'],
            ['丿', 'piě · влево вниз', '人 rén, 八 bā'],
            ['丶', 'diǎn · точка', '不 bù, 六 liù'],
            ['乀', 'nà · вправо вниз', '大 dà, 天 tiān'],
          ],
        },
        {
          type: 'examples',
          items: [
            { ko: '一', tr: l('yī — один', 'yī — one') },
            { ko: '二', tr: l('èr — два', 'èr — two') },
            { ko: '三', tr: l('sān — три', 'sān — three') },
            { ko: '十', tr: l('shí — десять', 'shí — ten') },
            { ko: '八', tr: l('bā — восемь', 'bā — eight') },
            { ko: '六', tr: l('liù — шесть', 'liù — six') },
          ],
        },
        {
          type: 'p',
          text: l('Порядок черт: сначала **горизонталь**, потом вертикаль (十); сначала **влево вниз**, потом вправо вниз (人, 八).', 'Stroke order: **horizontal before vertical** (十); **left-falling before right-falling** (人, 八).'),
        },
      ],
      ex: [
        match(l('Соедини иероглиф и число', 'Match the character and the number'), [['一', l('один', 'one')], ['二', l('два', 'two')], ['三', l('три', 'three')], ['十', l('десять', 'ten')]]),
        choice(l('Что значит «八»?', 'What does "八" mean?'), ['восемь', 'шесть', 'три'], 0),
        choice(l('Какая черта в иероглифе «十» идёт первой?', 'Which stroke of "十" comes first?'), ['горизонтальная', 'вертикальная'], 0),
      ],
    },
  ],
  exam: [
    choice(l('Как сказать «здравствуй»?', 'How do you say "hello"?'), ['你好', '对不起', '没关系'], 0),
    choice(l('Как вежливо сказать «вы» одному человеку?', 'How do you politely say "you" to one person?'), ['您', '你们', '好'], 0),
    choice(l('Что значит «你们»?', 'What does "你们" mean?'), ['вы (много людей)', 'ты', 'вы (вежливо)'], 0),
    choice(l('Что ответить на «对不起»?', 'What do you answer to "对不起"?'), ['没关系', '你好', '你们'], 0),
    choice(l('Что значит «好»?', 'What does "好" mean?'), ['хороший', 'извините', 'ты'], 0),
    listen('你好', [l('Здравствуй', 'Hello'), l('Простите', 'Sorry'), l('Ничего', "That's OK")], 0),
    listen('没关系', [l('Ничего страшного', "That's OK"), l('Простите', 'Sorry'), l('Здравствуйте', 'Hello')], 0),
    listen('对不起', [l('Простите', 'Sorry'), l('Вы', 'You'), l('Хорошо', 'Good')], 0),
    tf(l('3-й тон — нисходяще-восходящий.', 'The 3rd tone is dipping.'), true),
    tf(l('Тон не влияет на смысл слова.', 'Tone does not affect meaning.'), false),
    choice(l('Какой тон у слога «mà» (骂)?', 'Which tone does "mà" (骂) have?'), ['4-й', '1-й', '3-й'], 0),
    choice(l('Как звучит «nǐ hǎo»?', 'How does "nǐ hǎo" sound?'), ['ní hǎo', 'nī hǎo', 'nì hǎo'], 0),
    choice(l('Что значит «māo»?', 'What does "māo" mean?'), ['кошка', 'рыба', 'цветок'], 0),
    choice(l('Что значит «fēijī»?', 'What does "fēijī" mean?'), ['самолёт', 'кофе', 'карта'], 0),
    match(l('Соедини иероглиф и число', 'Match the character and the number'), [['一', l('один', 'one')], ['二', l('два', 'two')], ['三', l('три', 'three')], ['六', l('шесть', 'six')]]),
    choice(l('Что значит «下课！»?', 'What does "下课！" mean?'), ['Урок окончен!', 'Урок начинается!', 'Читайте за мной!'], 0),
    tf(l('您 — вежливое «вы».', '您 is the polite "you".'), true),
    choice(l('Что значит «十»?', 'What does "十" mean?'), ['десять', 'один', 'восемь'], 0),
  ],
};
