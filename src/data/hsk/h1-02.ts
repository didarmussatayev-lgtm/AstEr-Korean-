import { choice, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 2 · 谢谢你 (textbook pp. 8–13): thanks and goodbye, initials/finals (2), the neutral tone, tone marks. */
export const spec: Spec = {
  n: 2,
  emoji: '🙏',
  title: l('Спасибо (谢谢你)', 'Thank you (谢谢你)'),
  goal: l(
    'Поблагодарить и попрощаться, выучить вторую часть инициалей и финалей, нейтральный тон и правила постановки тона.',
    'Thank people and say goodbye, learn the rest of the initials and finals, the neutral tone and the rules for tone marks.',
  ),
  texts: [
    {
      scene: l('Благодарность', 'Thanks'),
      audio: '02-1',
      lines: [
        ['A', '谢谢！', 'Xièxie!', 'Спасибо!', 'Thank you!'],
        ['B', '不谢！', 'Bú xiè!', 'Не за что!', 'Sure!'],
      ],
      words: [
        ['谢谢', 'xièxie', 'благодарить, спасибо', 'to thank'],
        ['不', 'bù', 'не, нет', 'no, not'],
      ],
      ex: [
        choice(l('Как сказать «спасибо»?', 'How do you say "thank you"?'), ['谢谢', '再见', '对不起'], 0),
        choice(l('Что значит «不»?', 'What does "不" mean?'), ['не, нет', 'хороший', 'спасибо'], 0),
      ],
    },
    {
      scene: l('Ответ на благодарность', 'Answering thanks'),
      audio: '02-2',
      lines: [
        ['A', '谢谢你！', 'Xièxie nǐ!', 'Спасибо тебе!', 'Thank you!'],
        ['B', '不客气！', 'Bú kèqi!', 'Пожалуйста!', "You're welcome!"],
      ],
      words: [['不客气', 'bú kèqi', 'пожалуйста, не стоит благодарности', "you're welcome, don't mention it"]],
      ex: [
        choice(l('Что ответить на «谢谢你»?', 'What do you answer to "谢谢你"?'), ['不客气', '再见', '你好'], 0),
        listen('不客气', [l('Пожалуйста', "You're welcome"), l('Спасибо', 'Thank you'), l('До свидания', 'Goodbye')], 0),
      ],
    },
    {
      scene: l('Прощание', 'Saying goodbye'),
      audio: '02-3',
      lines: [
        ['A', '再见！', 'Zàijiàn!', 'До свидания!', 'Goodbye!'],
        ['B', '再见！', 'Zàijiàn!', 'До свидания!', 'Bye!'],
      ],
      words: [['再见', 'zàijiàn', 'до свидания', 'to see you around']],
      ex: [
        choice(l('Как попрощаться?', 'How do you say goodbye?'), ['再见', '谢谢', '你好'], 0),
        listen('再见', [l('До свидания', 'Goodbye'), l('Спасибо', 'Thank you'), l('Здравствуй', 'Hello')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Пиньинь: инициали и финали (2)', 'Pinyin: initials and finals (2)'),
      blocks: [
        { type: 'audio', src: tbAudio('02-4'), title: l('Запись 02-4: инициали и финали (2)', 'Track 02-4: initials and finals (2)') },
        {
          type: 'table',
          head: [l('Инициали (2)', 'Initials (2)'), l('Финали (2)', 'Finals (2)')],
          rows: [
            ['zh ch sh r', 'ou iou (iu)'],
            ['z c s', 'an ian uan üan'],
            ['', 'en in uen (un) ün'],
            ['', 'ang iang uang'],
            ['', 'eng ing ueng'],
            ['', 'ong iong'],
          ],
        },
        { type: 'audio', src: tbAudio('02-5'), title: l('Запись 02-5: односложные слова', 'Track 02-5: one-syllable words') },
        {
          type: 'table',
          head: [l('Слог', 'Syllable'), l('Значение', 'Meaning')],
          rows: [
            ['sān', l('три', 'three')], ['shān', l('гора', 'mountain')], ['zhōng', l('часы', 'clock')], ['yáng', l('овца', 'sheep')],
            ['líng', l('ноль', 'zero')], ['cài', l('блюдо, овощи', 'dish, vegetable')], ['shǒu', l('рука', 'hand')], ['xióng', l('медведь', 'bear')],
            ['yún', l('облако', 'cloud')], ['xīng', l('звезда', 'star')], ['yuán', l('юань', 'yuan')], ['rén', l('человек', 'person')],
            ['chuán', l('лодка', 'boat')], ['chuáng', l('кровать', 'bed')], ['chī', l('есть', 'to eat')], ['rè', l('жарко', 'hot')],
          ],
        },
        { type: 'audio', src: tbAudio('02-6'), title: l('Запись 02-6: двусложные слова', 'Track 02-6: two-syllable words') },
        {
          type: 'table',
          head: [l('Слово', 'Word'), l('Значение', 'Meaning')],
          rows: [
            ['bīngxiāng', l('холодильник', 'refrigerator')], ['jīdàn', l('яйцо', 'egg')], ['sījī', l('водитель', 'driver')], ['zúqiú', l('футбол', 'football')],
            ['jīchǎng', l('аэропорт', 'airport')], ['pá shān', l('ходить в горы', 'to climb a mountain')], ['shǒubiǎo', l('наручные часы', 'watch')], ['xióngmāo', l('панда', 'panda')],
          ],
        },
      ],
      ex: [
        match(l('Соедини слог и значение', 'Match the syllable and its meaning'), [['shān', l('гора', 'mountain')], ['chuán', l('лодка', 'boat')], ['xióng', l('медведь', 'bear')], ['yún', l('облако', 'cloud')]]),
        listen('jīchǎng', [l('Аэропорт', 'Airport'), l('Холодильник', 'Refrigerator'), l('Водитель', 'Driver')], 0),
        listen('xióngmāo', [l('Панда', 'Panda'), l('Футбол', 'Football'), l('Яйцо', 'Egg')], 0),
        choice(l('Какие инициали относятся к группе zh, ch, sh, r?', 'Which letters are the retroflex initials?'), ['zh ch sh r', 'b p m f', 'j q x'], 0),
      ],
    },
    {
      title: l('Нейтральный тон', 'The neutral tone'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Кроме четырёх тонов есть **нейтральный тон** — короткий и лёгкий. Над слогом он не пишется: māma, bàba, wǒmen.',
            'Besides the four tones there is the **neutral tone** — short and light. It is not marked: māma, bàba, wǒmen.',
          ),
        },
        { type: 'audio', src: tbAudio('02-7'), title: l('Запись 02-7: слова с нейтральным тоном', 'Track 02-7: words with the neutral tone') },
        {
          type: 'examples',
          items: [
            { ko: '妈妈 māma', tr: l('мама', 'mum') },
            { ko: '爷爷 yéye', tr: l('дедушка (по отцу)', 'grandpa (father’s side)') },
            { ko: '奶奶 nǎinai', tr: l('бабушка (по отцу)', 'grandma (father’s side)') },
            { ko: '爸爸 bàba', tr: l('папа', 'dad') },
            { ko: '朋友 péngyou', tr: l('друг', 'friend') },
            { ko: '喜欢 xǐhuan', tr: l('любить, нравиться', 'to like') },
          ],
        },
      ],
      ex: [
        choice(l('Нейтральный тон — это…', 'The neutral tone is…'), ['короткий и лёгкий', 'самый высокий', 'нисходящий'], 0),
        tf(l('Над нейтральным тоном знак тона не пишется.', 'No tone mark is written for the neutral tone.'), true),
        listen('péngyou', [l('Друг', 'Friend'), l('Папа', 'Dad'), l('Мама', 'Mum')], 0),
      ],
    },
    {
      title: l('Правила пиньиня: где ставить тон', 'Pinyin rules: tone marks and abbreviations'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**Знак тона** ставится над гласной. Если гласных несколько, ставь тон на ту, что произносится с более широко открытым ртом: **a, o, e, i, u, ü**. Исключение — **iu**: тон на **u** (niú).',
            '**The tone mark** goes above a vowel. With several vowels, put it on the one with the more open mouth: **a, o, e, i, u, ü**. The exception is **iu**: the mark goes on **u** (niú).',
          ),
        },
        { type: 'audio', src: tbAudio('02-8'), title: l('Запись 02-8: положение знака тона', 'Track 02-8: where the tone mark goes') },
        {
          type: 'p',
          text: l(
            '**Сокращения**: после инициали **iou → iu**, **uei → ui**, **uen → un** (niú, guì, lùn).',
            '**Abbreviations**: after an initial, **iou → iu**, **uei → ui**, **uen → un** (niú, guì, lùn).',
          ),
        },
        { type: 'audio', src: tbAudio('02-9'), title: l('Запись 02-9: сокращённые финали', 'Track 02-9: abbreviated finals') },
        {
          type: 'table',
          head: [l('Полная финаль', 'Full final'), l('После инициали', 'After an initial'), l('Пример', 'Example')],
          rows: [['iou', 'iu', 'niú'], ['uei', 'ui', 'guì'], ['uen', 'un', 'lùn']],
        },
      ],
      ex: [
        choice(l('Где ставится тон в слоге «niu»?', 'Where does the tone mark go in "niu"?'), ['над u (niú)', 'над i (nǐu)'], 0),
        choice(l('Как пишется «guei» после инициали g?', 'How is "guei" written after g?'), ['gui', 'guei', 'gei'], 0),
      ],
    },
    {
      title: l('Фразы для класса (2)', 'Classroom expressions (2)'),
      blocks: [
        { type: 'audio', src: tbAudio('02-10'), title: l('Запись 02-10: фразы для класса', 'Track 02-10: classroom expressions') },
        {
          type: 'examples',
          items: [
            { ko: '打开书。', tr: l('Dǎkāi shū. — Откройте книгу.', 'Dǎkāi shū. — Open your book.') },
            { ko: '请大声读。', tr: l('Qǐng dà shēng dú. — Читайте вслух.', 'Qǐng dà shēng dú. — Read aloud.') },
            { ko: '再读一遍。', tr: l('Zài dú yí biàn. — Прочитайте ещё раз.', 'Zài dú yí biàn. — Read once again.') },
            { ko: '一起读。', tr: l('Yìqǐ dú. — Читаем вместе.', 'Yìqǐ dú. — Read together.') },
            { ko: '有问题吗？', tr: l('Yǒu wèntí ma? — Есть вопросы?', 'Yǒu wèntí ma? — Any questions?') },
          ],
        },
      ],
      ex: [
        choice(l('Что значит «有问题吗？»', 'What does "有问题吗？" mean?'), ['Есть вопросы?', 'Читайте вместе.', 'Откройте книгу.'], 0),
        listen('打开书', [l('Откройте книгу', 'Open your book'), l('Читайте вслух', 'Read aloud'), l('Есть вопросы?', 'Any questions?')], 0),
      ],
    },
    {
      title: l('Иероглифы: изломанные чёрточки и знаки', 'Characters: turning strokes and signs'),
      blocks: [
        {
          type: 'table',
          head: [l('Чёрточка', 'Stroke'), l('Название', 'Name'), l('Пример', 'Example')],
          rows: [
            ['乛', 'héngzhé · горизонталь с изломом', '口 kǒu, 日 rì'],
            ['乚', 'shùzhé · вертикаль с изломом', '山 shān, 出 chū'],
            ['亅', 'shùgōu · вертикаль с крюком', '丁 dīng, 小 xiǎo'],
          ],
        },
        {
          type: 'examples',
          items: [
            { ko: '口', tr: l('kǒu — рот', 'kǒu — mouth') },
            { ko: '见', tr: l('jiàn — видеть', 'jiàn — to see') },
            { ko: '山', tr: l('shān — гора', 'shān — mountain') },
            { ko: '小', tr: l('xiǎo — маленький', 'xiǎo — small') },
            { ko: '不', tr: l('bù — не, нет', 'bù — no, not') },
          ],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['口', l('рот', 'mouth')], ['山', l('гора', 'mountain')], ['小', l('маленький', 'small')], ['不', l('не, нет', 'not')]]),
        choice(l('Что значит «见»?', 'What does "见" mean?'), ['видеть', 'рот', 'гора'], 0),
      ],
    },
  ],
  exam: [
    choice(l('Как сказать «спасибо»?', 'How do you say "thank you"?'), ['谢谢', '再见', '你好'], 0),
    choice(l('Что ответить на «谢谢你»?', 'What do you answer to "谢谢你"?'), ['不客气', '再见', '对不起'], 0),
    choice(l('Как попрощаться?', 'How do you say goodbye?'), ['再见', '不谢', '没关系'], 0),
    choice(l('Что значит «不»?', 'What does "不" mean?'), ['не, нет', 'хороший', 'до свидания'], 0),
    listen('谢谢', [l('Спасибо', 'Thank you'), l('До свидания', 'Goodbye'), l('Простите', 'Sorry')], 0),
    listen('再见', [l('До свидания', 'Goodbye'), l('Пожалуйста', "You're welcome"), l('Здравствуй', 'Hello')], 0),
    listen('不客气', [l('Пожалуйста', "You're welcome"), l('Спасибо', 'Thank you'), l('Не за что', 'Sure')], 0),
    tf(l('Над нейтральным тоном знак тона не пишется.', 'No tone mark is written for the neutral tone.'), true),
    choice(l('Где ставится тон в «niu»?', 'Where does the tone mark go in "niu"?'), ['над u (niú)', 'над i (nǐu)'], 0),
    choice(l('Как пишется «iou» после инициали?', 'How is "iou" written after an initial?'), ['iu', 'ou', 'io'], 0),
    choice(l('Какое слово читается с нейтральным тоном?', 'Which word has a neutral tone?'), ['māma', 'bīngxiāng', 'jīchǎng'], 0),
    choice(l('Что значит «shān»?', 'What does "shān" mean?'), ['гора', 'рот', 'человек'], 0),
    choice(l('Что значит «xióngmāo»?', 'What does "xióngmāo" mean?'), ['панда', 'футбол', 'самолёт'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['口', l('рот', 'mouth')], ['山', l('гора', 'mountain')], ['小', l('маленький', 'small')], ['见', l('видеть', 'to see')]]),
    choice(l('Что значит «再读一遍。»?', 'What does "再读一遍。" mean?'), ['Прочитайте ещё раз.', 'Откройте книгу.', 'Есть вопросы?'], 0),
    tf(l('«不客气» — это ответ на «谢谢».', '"不客气" is an answer to "谢谢".'), true),
    choice(l('Что значит «péngyou»?', 'What does "péngyou" mean?'), ['друг', 'папа', 'яйцо'], 0),
    tf(l('Две 3-х тоновые подряд: первая звучит как 2-й тон.', 'In two third tones in a row the first sounds like a 2nd tone.'), true),
  ],
};
