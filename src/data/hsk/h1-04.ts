import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 4 · 她是我的汉语老师 (textbook pp. 22–29): who is who, which country, "my teacher". */
export const spec: Spec = {
  n: 4,
  emoji: '👩‍🏫',
  title: l('Она мой учитель китайского (她是我的汉语老师)', 'She is my Chinese teacher (她是我的汉语老师)'),
  goal: l(
    'Спросить, кто это и из какой он страны; сказать «мой, твой» с частицей 的 и спросить «А ты?» с частицей 呢.',
    'Ask who someone is and where they are from; say "my, your" with 的 and ask "And you?" with 呢.',
  ),
  texts: [
    {
      scene: l('В классе', 'In the classroom'),
      audio: '04-1',
      lines: [
        ['A', '她是谁？', 'Tā shì shéi?', 'Кто она?', 'Who is she?'],
        ['B', '她是我的汉语老师，她叫李月。', 'Tā shì wǒ de Hànyǔ lǎoshī, tā jiào Lǐ Yuè.', 'Она мой учитель китайского, её зовут Ли Юэ.', 'She is my Chinese teacher. Her name is Li Yue.'],
      ],
      words: [
        ['她', 'tā', 'она, её', 'she, her'],
        ['谁', 'shéi', 'кто', 'who, whom'],
        ['的', 'de', '(частица принадлежности)', 'used after an attribute'],
        ['汉语', 'Hànyǔ', 'китайский язык', 'Chinese (language)'],
      ],
      ex: [
        choice(l('Что значит «谁»?', 'What does "谁" mean?'), ['кто', 'что', 'какой'], 0),
        choice(l('Как сказать «мой учитель китайского»?', 'How do you say "my Chinese teacher"?'), ['我的汉语老师', '我汉语的老师', '汉语我的老师'], 0),
        listen('她是谁', [l('Кто она?', 'Who is she?'), l('Как её зовут?', "What's her name?"), l('Она учитель?', 'Is she a teacher?')], 0),
      ],
    },
    {
      scene: l('В библиотеке', 'In the library'),
      audio: '04-2',
      lines: [
        ['A', '你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Из какой ты страны?', 'Which country are you from?'],
        ['B', '我是美国人。你呢？', 'Wǒ shì Měiguó rén. Nǐ ne?', 'Я американец. А ты?', "I'm American. What about you?"],
        ['A', '我是中国人。', 'Wǒ shì Zhōngguó rén.', 'Я китаец.', "I'm Chinese."],
      ],
      words: [
        ['哪', 'nǎ', 'какой, который', 'which'],
        ['国', 'guó', 'страна', 'country, nation'],
        ['呢', 'ne', '(частица: «а ты?»)', 'used at the end of a question'],
      ],
      ex: [
        choice(l('Как спросить «Из какой ты страны?»', 'How do you ask "Which country are you from?"'), ['你是哪国人？', '你是谁？', '你叫什么？'], 0),
        build(l('Собери вопрос: «А ты?»', 'Build: "What about you?"'), ['你', '呢'], ['吗']),
      ],
    },
    {
      scene: l('Смотрим фото', 'Looking at a photo'),
      audio: '04-3',
      lines: [
        ['A', '他是谁？', 'Tā shì shéi?', 'Кто он?', 'Who is he?'],
        ['B', '他是我同学。', 'Tā shì wǒ tóngxué.', 'Он мой одноклассник.', 'He is my classmate.'],
        ['A', '她呢？她是你同学吗？', 'Tā ne? Tā shì nǐ tóngxué ma?', 'А она? Она твоя одноклассница?', 'What about her? Is she your classmate?'],
        ['B', '她不是我同学，她是我朋友。', 'Tā bú shì wǒ tóngxué, tā shì wǒ péngyou.', 'Она не моя одноклассница, она моя подруга.', "No, she isn't. She is my friend."],
      ],
      words: [
        ['他', 'tā', 'он, его', 'he, him'],
        ['同学', 'tóngxué', 'одноклассник', 'classmate'],
        ['朋友', 'péngyou', 'друг', 'friend'],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['他', l('он', 'he')], ['她', l('она', 'she')], ['同学', l('одноклассник', 'classmate')], ['朋友', l('друг', 'friend')]]),
        cloze('她不是我同学，她是我___。', l('Она не моя одноклассница, она моя подруга.', "She's not my classmate, she's my friend."), ['朋友', '谁', '吗'], 0),
        tf(l('В тексте 3 он называет её другом.', 'In text 3 he calls her a friend.'), true),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Вопросительные слова «谁» и «哪»', 'Note 1 · The question words 谁 and 哪'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**谁** — «кто», спрашивает о человеке. **哪** — «который, какой»: структура **哪 + счётное слово / существительное**: 哪本书？ 哪个人？ 你是哪国人？',
            '**谁** means "who" and asks about a person. **哪** means "which": **哪 + measure word / noun**: 哪本书？ 哪个人？ 你是哪国人？',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Глагол', 'Verb'), l('Дополнение', 'Object')],
          rows: [['谁', '是', '李月？'], ['她', '是', '谁？'], ['他', '是', '谁？']],
        },
        {
          type: 'examples',
          items: [
            { ko: '哪本书？', tr: l('Какая книга? (本 běn — счётное слово для книг)', 'Which book? (本 běn — measure word for books)') },
            { ko: '哪个人？', tr: l('Какой человек? (个 gè — общее счётное слово)', 'Which person? (个 gè — general measure word)') },
            { ko: '你是哪国人？', tr: l('Из какой ты страны?', 'Which country are you from?') },
          ],
        },
      ],
      ex: [
        choice(l('Как спросить «Из какой ты страны?»', 'How do you ask "Which country are you from?"'), ['你是哪国人？', '你是谁人？', '你是什么人？'], 0),
        choice(l('Какое слово спрашивает о человеке?', 'Which word asks about a person?'), ['谁', '哪', '什么'], 0),
      ],
    },
    {
      title: l('Заметка 2 · Частица «的»', 'Note 2 · The particle 的'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**существительное / местоимение + 的 + существительное** выражает принадлежность: 我的书 — «моя книга». Если дальше слово родства или человек, **的** можно опустить: 我同学, 我朋友.',
            '**noun / pronoun + 的 + noun** shows possession: 我的书 — "my book". After a kinship word or a person, **的** can be omitted: 我同学, 我朋友.',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '李月是我的老师。', tr: l('Ли Юэ — мой учитель.', 'Li Yue is my teacher.') },
            { ko: '这是我的书。', tr: l('Это моя книга. (书 shū — книга)', 'This is my book.') },
            { ko: '她不是我同学，她是我朋友。', tr: l('Она не моя одноклассница, она моя подруга. (的 опущено)', "She isn't my classmate, she's my friend. (的 omitted)") },
          ],
        },
      ],
      ex: [
        choice(l('Как сказать «моя книга»?', 'How do you say "my book"?'), ['我的书', '我书的', '书我的'], 0),
        build(l('Собери фразу: «Она мой учитель»', 'Build: "She is my teacher"'), ['她', '是', '我的', '老师'], ['谁']),
      ],
    },
    {
      title: l('Заметка 3 · Частица «呢» (1)', 'Note 3 · The particle 呢 (1)'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**呢** после существительного или местоимения делает вопрос «А …?» по теме, о которой уже говорили. Шаблон: **A…… B呢？**',
            '**呢** after a noun or pronoun makes the question "What about …?" about the topic just mentioned. Pattern: **A…… B呢？**',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '我不是老师，我是学生。你呢？', tr: l('Я не учитель, я студент. А ты?', "I'm not a teacher, I'm a student. And you?") },
            { ko: '她叫李月。他呢？', tr: l('Её зовут Ли Юэ. А его?', 'Her name is Li Yue. What about him?') },
            { ko: '我是美国人。你呢？', tr: l('Я американец. А ты?', "I'm American. And you?") },
          ],
        },
      ],
      ex: [
        choice(l('Как спросить «А ты?»', 'How do you ask "And you?"'), ['你呢？', '你吗？', '你的？'], 0),
        choice(l('«我是学生。你呢？» — о чём вопрос?', '"我是学生。你呢？" — what is asked?'), ['А ты кто?', 'Ты студент?', 'Как тебя зовут?'], 0),
      ],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '你是哪国人？', tr: l('Nǐ shì nǎ guó rén? — Из какой ты страны?', 'Nǐ shì nǎ guó rén? — Which country are you from?') },
            { ko: '你叫什么名字？', tr: l('Nǐ jiào shénme míngzi? — Как тебя зовут?', 'Nǐ jiào shénme míngzi? — What is your name?') },
            { ko: '你的汉语老师是哪国人？', tr: l('Nǐ de Hànyǔ lǎoshī shì nǎ guó rén? — Из какой страны твой учитель китайского?', 'Nǐ de Hànyǔ lǎoshī shì nǎ guó rén? — Where is your Chinese teacher from?') },
            { ko: '你的汉语老师叫什么名字？', tr: l('Как зовут твоего учителя китайского?', 'What is your Chinese teacher’s name?') },
            { ko: '你的中国朋友是谁？', tr: l('Кто твой китайский друг?', 'Who is your Chinese friend?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 他是乔布斯，他是美国人。 / 她是李娜，她是中国人。 / 她叫玛丽，她不是我同学，她是我朋友。', 'Describing pictures: 他是乔布斯，他是美国人。 / 她是李娜，她是中国人。 / 她叫玛丽，她不是我同学，她是我朋友。'),
        },
      ],
      ex: [
        choice(l('«你的汉语老师是哪国人？» — о чём спрашивают?', 'What does "你的汉语老师是哪国人？" ask?'), ['из какой страны учитель', 'как зовут учителя', 'кто учитель'], 0),
        choice(l('«他是乔布斯，他是美国人» — откуда Джобс?', '"他是乔布斯，他是美国人" — where is Jobs from?'), ['США', 'Китай', 'неизвестно'], 0),
      ],
    },
    {
      title: l('Пиньинь: zh, ch, sh, r и n / ng', 'Pinyin: zh, ch, sh, r and n / ng'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**zh, ch, sh, r** — загнутые (ретрофлексные): кончик языка загнут к нёбу. У **ch** сильный выдох, у **zh** нет; при **sh** кончик языка нёба не касается; при **r** голосовые связки дрожат.',
            '**zh, ch, sh, r** are retroflex: the tongue tip curls toward the palate. **ch** has a strong breath, **zh** has none; for **sh** the tip does not touch the palate; for **r** the vocal cords vibrate.',
          ),
        },
        { type: 'audio', src: tbAudio('04-4'), title: l('Запись 04-4: zh, ch, sh, r', 'Track 04-4: zh, ch, sh, r') },
        { type: 'p', text: l('zhīshi · chúshī · shēngrì · shàng chē · rènshi · chángshí · shìshí · chāorén · ránshāo · rènao · chū chāi · Chángchéng · shǒushù · shàngchǎng · chāoshì · chōng zhí', 'zhīshi · chúshī · shēngrì · shàng chē · rènshi · chángshí · shìshí · chāorén · ránshāo · rènao · chū chāi · Chángchéng · shǒushù · shàngchǎng · chāoshì · chōng zhí') },
        {
          type: 'p',
          text: l(
            '**n** — переднеязычный носовой (кончик языка у дёсен), **ng** — заднеязычный (задняя часть языка к мягкому нёбу).',
            '**n** is the front nasal (tongue tip at the gums), **ng** the back nasal (back of the tongue at the soft palate).',
          ),
        },
        { type: 'audio', src: tbAudio('04-5'), title: l('Запись 04-5: n и ng', 'Track 04-5: n and ng') },
        {
          type: 'table',
          head: ['n', 'ng'],
          rows: [['an', 'ang'], ['ian', 'iang'], ['uan', 'uang'], ['en', 'eng'], ['in', 'ing'], ['uen', 'ueng']],
        },
      ],
      ex: [
        choice(l('Какая из инициалей — загнутая?', 'Which initial is retroflex?'), ['zh', 'z', 'j'], 0),
        choice(l('Какая финаль заднеязычная носовая?', 'Which final is a back nasal?'), ['ang', 'an', 'in'], 0),
        listen('Chángchéng', [l('Великая стена', 'The Great Wall'), l('Школа', 'School'), l('Учитель', 'Teacher')], 0),
      ],
    },
    {
      title: l('Пиньинь: тон «一» и правила y, w', 'Pinyin: the tone of 一 and the rules for y, w'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**Тон «一»**: перед 1-м, 2-м, 3-м тоном — 4-й (yì zhāng, yì tiáo, yì zhǒng); перед **4-м** — 2-й (yídìng, yí kuài); один или в числе — без изменений (dì yī, yī èr sān, shíyī).',
            '**The tone of 一**: before the 1st, 2nd and 3rd tones it is 4th (yì zhāng, yì tiáo, yì zhǒng); before a **4th tone** it is 2nd (yídìng, yí kuài); alone or in a number it does not change (dì yī, yī èr sān, shíyī).',
          ),
        },
        { type: 'audio', src: tbAudio('04-6'), title: l('Запись 04-6: изменение тона «一»', 'Track 04-6: the tone change of 一') },
        {
          type: 'p',
          text: l(
            '**y и w**: если финаль на i, u, ü стоит без инициали, пишут y или w: i → yi, in → yin, ing → ying, u → wu, uo → wo, ü → yu, üe → yue, üan → yuan, ün → yun, iu → you.',
            '**y and w**: a final that starts with i, u, ü and has no initial is written with y or w: i → yi, in → yin, ing → ying, u → wu, uo → wo, ü → yu, üe → yue, üan → yuan, ün → yun, iu → you.',
          ),
        },
        {
          type: 'table',
          head: [l('Финаль', 'Final'), l('Запись без инициали', 'Written form without an initial')],
          rows: [['i, in, ing', 'yi, yin, ying'], ['ia, ie, iao, ian, iang, iong', 'ya, ye, yao, yan, yang, yong'], ['iu', 'you'], ['u', 'wu'], ['ua, uo, uai, uan, uang, ueng', 'wa, wo, wai, wan, wang, weng'], ['ui, un', 'wei, wen'], ['ü, üe, üan, ün', 'yu, yue, yuan, yun']],
        },
        { type: 'audio', src: tbAudio('04-7'), title: l('Запись 04-7: y и w', 'Track 04-7: y and w') },
        { type: 'p', text: l('yóu yǒng · yǒuyì · yīnyuè · yuányīn · qīngwā · yīngxīng · yīngxióng · wéixiǎn · guó wài · yīntiān · yǔyán · wǎngwǎng · wǎnyàn · yéye · yīngyǎng · wǒmen', 'yóu yǒng · yǒuyì · yīnyuè · yuányīn · qīngwā · yīngxīng · yīngxióng · wéixiǎn · guó wài · yīntiān · yǔyán · wǎngwǎng · wǎnyàn · yéye · yīngyǎng · wǒmen') },
      ],
      ex: [
        choice(l('Как читается «一块» (yí kuài)?', 'How is "一块" read?'), ['yí kuài', 'yī kuài', 'yǐ kuài'], 0),
        choice(l('Как пишется «u» без инициали?', 'How is "u" written without an initial?'), ['wu', 'yu', 'u'], 0),
        choice(l('Как пишется «in» без инициали?', 'How is "in" written without an initial?'), ['yin', 'win', 'ing'], 0),
      ],
    },
    {
      title: l('Иероглифы: 七, 儿, 几, 九 и порядок черт (2)', 'Characters: 七, 儿, 几, 九 and stroke order (2)'),
      blocks: [
        {
          type: 'table',
          head: [l('Чёрточка', 'Stroke'), l('Название', 'Name'), l('Пример', 'Example')],
          rows: [['乚', 'shùwāngōu · вертикаль с изогнутым крюком', '七 qī, 儿 ér'], ['乙', 'héngzhéwāngōu · горизонталь с изломом и изогнутым крюком', '九 jiǔ, 几 jǐ']],
        },
        {
          type: 'examples',
          items: [
            { ko: '七', tr: l('qī — семь', 'qī — seven') },
            { ko: '儿', tr: l('ér — сын', 'ér — son') },
            { ko: '几', tr: l('jǐ — сколько', 'jǐ — how many') },
            { ko: '九', tr: l('jiǔ — девять', 'jiǔ — nine') },
          ],
        },
        {
          type: 'p',
          text: l('**Порядок черт (2)**: сверху вниз (二, 三); слева направо (几, 八).', '**Stroke order (2)**: top before bottom (二, 三); left before right (几, 八).'),
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['七', l('семь', 'seven')], ['九', l('девять', 'nine')], ['几', l('сколько', 'how many')], ['儿', l('сын', 'son')]]),
      ],
    },
    {
      title: l('Применение: кто это?', 'Application: who is this?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога по фотографии', 'A model dialogue about a photo'),
          lines: [
            { who: 'A', ko: '他/她是谁？', py: 'Tā shì shéi?', tr: l('Кто он / она?', 'Who is he / she?') },
            { who: 'B', ko: '他/她是……', py: 'Tā shì……', tr: l('Он / она …', 'He / she is …') },
            { who: 'A', ko: '他/她是哪国人？', py: 'Tā shì nǎ guó rén?', tr: l('Из какой он / она страны?', 'Which country is he / she from?') },
            { who: 'B', ko: '他/她是我同学/朋友，他/她叫……', py: 'Tā shì wǒ tóngxué/péngyou, tā jiào……', tr: l('Он / она мой одноклассник / друг, его / её зовут …', 'He / she is my classmate / friend, his / her name is …') },
          ],
        },
        {
          type: 'p',
          text: l('Работа в паре: спроси о людях на фото. В группе: принеси фото друзей и расскажи о них.', 'Pair work: ask about the people in the pictures. Group work: bring a photo of friends and tell about them.'),
        },
      ],
      ex: [choice(l('Как спросить «Кто он?»', 'How do you ask "Who is he?"'), ['他是谁？', '他是哪？', '他是什么？'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «谁»?', 'What does "谁" mean?'), ['кто', 'что', 'какой'], 0),
    choice(l('Что значит «同学»?', 'What does "同学" mean?'), ['одноклассник', 'учитель', 'друг'], 0),
    choice(l('Что значит «汉语»?', 'What does "汉语" mean?'), ['китайский язык', 'страна', 'человек'], 0),
    choice(l('Как спросить «Кто она?»', 'How do you ask "Who is she?"'), ['她是谁？', '她是什么？', '她是哪？'], 0),
    choice(l('Как спросить «Из какой ты страны?»', 'How do you ask "Which country are you from?"'), ['你是哪国人？', '你是谁人？', '你是什么人？'], 0),
    choice(l('Как сказать «мой друг»?', 'How do you say "my friend"?'), ['我朋友', '朋友我', '我朋'], 0),
    cloze('她是我___汉语老师。', l('Она мой учитель китайского.', 'She is my Chinese teacher.'), ['的', '吗', '呢'], 0),
    cloze('我是美国人。你___？', l('Я американец. А ты?', "I'm American. And you?"), ['呢', '吗', '的'], 0),
    listen('她是谁', [l('Кто она?', 'Who is she?'), l('Как её зовут?', "What's her name?"), l('Она учитель?', 'Is she a teacher?')], 0),
    listen('你是哪国人', [l('Из какой ты страны?', 'Which country are you from?'), l('Кто ты?', 'Who are you?'), l('Как тебя зовут?', "What's your name?")], 0),
    listen('他是我同学', [l('Он мой одноклассник', 'He is my classmate'), l('Он мой учитель', 'He is my teacher'), l('Он мой друг', 'He is my friend')], 0),
    build(l('Собери фразу: «Она мой друг»', 'Build: "She is my friend"'), ['她', '是', '我', '朋友'], ['吗']),
    build(l('Собери вопрос: «Кто он?»', 'Build: "Who is he?"'), ['他', '是', '谁'], ['呢']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['他', l('он', 'he')], ['她', l('она', 'she')], ['国', l('страна', 'country')], ['朋友', l('друг', 'friend')]]),
    tf(l('呢 ставится в начале вопроса.', '呢 goes at the start of a question.'), false),
    tf(l('«一» перед 4-м тоном читается во 2-м тоне.', '"一" before a 4th tone is read in the 2nd tone.'), true),
    choice(l('Как пишется «u» без инициали?', 'How is "u" written without an initial?'), ['wu', 'yu', 'u'], 0),
    match(l('Соедини иероглиф и число', 'Match the character and the number'), [['七', l('семь', 'seven')], ['九', l('девять', 'nine')], ['几', l('сколько', 'how many')], ['儿', l('сын', 'son')]]),
  ],
};
