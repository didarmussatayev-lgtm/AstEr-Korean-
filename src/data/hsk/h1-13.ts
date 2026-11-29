import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 13 · 他在学做中国菜呢 (textbook pp. 98–105): action in progress (在…呢), the phone, telephone numbers, 吧. */
export const spec: Spec = {
  n: 13,
  emoji: '📞',
  title: l('Он учится готовить китайские блюда (他在学做中国菜呢)', 'He is learning to cook Chinese food (他在学做中国菜呢)'),
  goal: l(
    'Сказать, что происходит прямо сейчас («在…呢»), ответить на звонок, назвать номер телефона и предложить с частицей «吧».',
    'Say what is happening right now (在…呢), answer a phone call, read a telephone number and suggest with 吧.',
  ),
  texts: [
    {
      scene: l('По телефону', 'On the phone'),
      audio: '13-1',
      lines: [
        ['A', '喂，你在做什么呢？', 'Wèi, nǐ zài zuò shénme ne?', 'Алло, чем ты занят?', 'Hello, what are you doing?'],
        ['B', '我在看书呢。', 'Wǒ zài kàn shū ne.', 'Читаю.', "I'm reading."],
        ['A', '大卫也在看书吗？', 'Dàwèi yě zài kàn shū ma?', 'Давид тоже читает?', 'Is David reading too?'],
        ['B', '他没看书，他在学做中国菜呢。', 'Tā méi kàn shū, tā zài xué zuò Zhōngguó cài ne.', 'Нет, он учится готовить китайские блюда.', "No, he isn't. He is learning to cook Chinese food."],
      ],
      words: [
        ['喂', 'wèi', 'алло, эй', 'hello, hey'],
        ['也', 'yě', 'тоже', 'also, too'],
        ['学习', 'xuéxí', 'учиться, изучать', 'to study, to learn'],
        ['大卫', 'Dàwèi', 'Давид (имя)', 'David'],
      ],
      ex: [
        choice(l('Как сказать «Он читает»?', 'How do you say "He is reading"?'), ['他在看书呢。', '他看书在呢。', '他是看书。'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['喂', l('алло', 'hello (phone)')], ['也', l('тоже', 'also')], ['学习', l('учиться', 'to study')], ['看书', l('читать', 'to read')]]),
        listen('你在做什么呢', [l('Что ты делаешь?', 'What are you doing?'), l('Что ты читаешь?', 'What are you reading?'), l('Где ты?', 'Where are you?')], 0),
      ],
    },
    {
      scene: l('В кофейне', 'In a coffee house'),
      audio: '13-2',
      lines: [
        ['A', '昨天上午你在做什么呢？', 'Zuótiān shàngwǔ nǐ zài zuò shénme ne?', 'Что ты делал вчера утром?', 'What were you doing yesterday morning?'],
        ['B', '我在睡觉呢。你呢？', 'Wǒ zài shuì jiào ne. Nǐ ne?', 'Спал. А ты?', 'I was sleeping. What about you?'],
        ['A', '我在家看电视呢。你喜欢看电视吗？', 'Wǒ zài jiā kàn diànshì ne. Nǐ xǐhuan kàn diànshì ma?', 'Я смотрел дома телевизор. Тебе нравится смотреть телевизор?', 'I was watching TV at home. Do you like watching TV?'],
        ['B', '我不喜欢看电视，我喜欢看电影。', 'Wǒ bù xǐhuan kàn diànshì, wǒ xǐhuan kàn diànyǐng.', 'Не люблю телевизор, люблю кино.', "No, I don't. I like seeing movies."],
      ],
      words: [
        ['上午', 'shàngwǔ', 'утро (до полудня)', 'morning, before noon'],
        ['睡觉', 'shuì jiào', 'спать', 'to sleep'],
        ['电视', 'diànshì', 'телевизор', 'television'],
        ['喜欢', 'xǐhuan', 'любить, нравиться', 'to like, to be fond of'],
      ],
      ex: [
        choice(l('Что значит «喜欢»?', 'What does "喜欢" mean?'), ['нравиться', 'спать', 'смотреть'], 0),
        build(l('Собери фразу: «Я люблю смотреть кино»', 'Build: "I like watching movies"'), ['我', '喜欢', '看', '电影'], ['不']),
        tf(l('В тексте 2 он не любит смотреть телевизор.', "In text 2 he doesn't like watching TV."), true),
      ],
    },
    {
      scene: l('В школьном офисе', 'In the school office'),
      audio: '13-3',
      lines: [
        ['A', '82304155，这是李老师的电话吗？', 'Bā èr sān líng sì yāo wǔ wǔ, zhè shì Lǐ lǎoshī de diànhuà ma?', '82304155 — это телефон учителя Ли?', "82304155. Is that Ms. Li's telephone number?"],
        ['B', '不是。她的电话是82304156。', 'Bú shì. Tā de diànhuà shì bā èr sān líng sì yāo wǔ liù.', 'Нет. Её номер 82304156.', 'No. Her number is 82304156.'],
        ['A', '好，我现在给她打电话。', 'Hǎo, wǒ xiànzài gěi tā dǎ diànhuà.', 'Хорошо, я сейчас ей позвоню.', "OK. I'll call her right now."],
        ['B', '她在工作呢，你下午打吧。', 'Tā zài gōngzuò ne, nǐ xiàwǔ dǎ ba.', 'Она работает, позвони после обеда.', 'She is working. Call her in the afternoon.'],
      ],
      words: [
        ['给', 'gěi', 'для, кому', 'to, for'],
        ['打电话', 'dǎ diànhuà', 'звонить по телефону', 'to make a phone call'],
        ['吧', 'ba', '(частица: предложение, просьба)', 'a modal particle for a suggestion or request'],
      ],
      ex: [
        choice(l('Как сказать «Позвони ей»?', 'How do you say "Call her"?'), ['给她打电话', '打电话给她吗', '她打给电话'], 0),
        cloze('你下午打___。', l('Позвони после обеда.', 'Call in the afternoon.'), ['吧', '吗', '呢'], 0),
        listen('八二三零四一五六', [l('82304156', '82304156'), l('82304165', '82304165'), l('28304156', '28304156')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Междометие «喂»', 'Note 1 · The interjection 喂'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**喂** — «алло»: так начинают разговор по телефону или отвечают на звонок. 喂，李老师在家吗？ 喂，你是张小姐吗？ 喂，你在做什么呢？',
            '**喂** is "hello" used to start a phone call or answer one. 喂，李老师在家吗？ 喂，你是张小姐吗？ 喂，你在做什么呢？',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '喂，李老师在家吗？', tr: l('Алло, учитель Ли дома?', 'Hello, is Teacher Li at home?') },
            { ko: '喂，你是张小姐吗？ — 对，您是？', tr: l('Алло, вы госпожа Чжан? — Да, а вы?', 'Hello, are you Miss Zhang? — Yes, and you?') },
            { ko: '喂，你在做什么呢？ — 我在看书呢。', tr: l('Алло, что ты делаешь? — Читаю.', "Hello, what are you doing? — I'm reading.") },
          ],
        },
      ],
      ex: [choice(l('Какое слово говорят, когда берут трубку?', 'Which word do you say when you pick up the phone?'), ['喂', '吧', '呢'], 0)],
    },
    {
      title: l('Заметка 2 · «在……呢» — действие идёт сейчас', 'Note 2 · 在……呢 — an action in progress'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Перед глаголом ставят **在**, а в конце — **呢**: действие происходит **сейчас**. **подлежащее + 在 + глагол (+ дополнение) + 呢**. Отрицание: **没(在) + глагол**, без 呢.',
            'Put **在** before the verb and **呢** at the end: the action is happening **now**. **subject + 在 + verb (+ object) + 呢**. The negative is **没(在) + verb**, without 呢.',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), '在', l('Глагол + дополнение', 'Verb + object'), '(呢)'],
          rows: [['我', '在', '睡觉', '呢。'], ['你', '在', '做什么', '呢？'], ['小王', '在', '学习汉语。', '']],
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), '没(在)', l('Глагол', 'Verb')],
          rows: [['我', '没在', '看电视。'], ['他们', '没在', '工作。'], ['他', '没', '看书。']],
        },
      ],
      ex: [
        build(l('Собери фразу: «Я сплю»', 'Build: "I am sleeping"'), ['我', '在', '睡觉', '呢'], ['没']),
        choice(l('Как сказать «Он не читает»?', 'How do you say "He is not reading"?'), ['他没看书。', '他不在看书呢。', '他在没看书呢。'], 0),
        cloze('小王在学习汉语___。', l('Сяо Ван сейчас учит китайский.', 'Xiao Wang is studying Chinese now.'), ['呢', '吗', '的'], 0),
      ],
    },
    {
      title: l('Заметка 3 · Как называть номер телефона', 'Note 3 · Expressing telephone numbers'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Номер телефона читают **по цифре**, а цифру **1** говорят как **yāo**: 8069478 — bā líng liù jiǔ sì qī bā; 82304156 — bā èr sān líng sì yāo wǔ liù.',
            'Telephone numbers are read **digit by digit** and the digit **1** is read **yāo**: 8069478 — bā líng liù jiǔ sì qī bā; 82304156 — bā èr sān líng sì yāo wǔ liù.',
          ),
        },
        {
          type: 'table',
          head: [l('Номер', 'Number'), 'Pinyin'],
          rows: [['8069478', 'bā líng liù jiǔ sì qī bā'], ['13851897623', 'yāo sān bā wǔ yāo bā jiǔ qī liù èr sān'], ['82304156', 'bā èr sān líng sì yāo wǔ liù']],
        },
      ],
      ex: [
        choice(l('Как в номере телефона говорят цифру 1?', 'How is the digit 1 read in a phone number?'), ['yāo', 'yī', 'liǎng'], 0),
        listen('yāo sān bā', [l('1-3-8', '1-3-8'), l('3-8-1', '3-8-1'), l('1-8-3', '1-8-3')], 0),
      ],
    },
    {
      title: l('Заметка 4 · Модальная частица «吧»', 'Note 4 · The modal particle 吧'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**吧** в конце побудительного предложения смягчает его — «давай», «пожалуйста»: 这儿没有人，请坐吧。 今天我们在家吃饭吧。 她在工作呢，你下午打吧。',
            '**吧** at the end of an imperative sentence softens it — "let\'s", "please": 这儿没有人，请坐吧。 今天我们在家吃饭吧。 她在工作呢，你下午打吧。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '这儿没有人，请坐吧。 — 谢谢。', tr: l('Здесь никого нет, садитесь. — Спасибо.', 'Nobody is here, please sit. — Thank you.') },
            { ko: '今天我们在家吃饭吧。 — 好。', tr: l('Давай сегодня поедим дома. — Хорошо.', "Let's eat at home today. — OK.") },
            { ko: '她在工作呢，你下午打吧。', tr: l('Она работает, позвони после обеда.', 'She is working, call in the afternoon.') },
          ],
        },
      ],
      ex: [choice(l('Какую частицу ставят в конце предложения-предложения «Давай поедим дома»?', 'Which particle ends the suggestion "Let\'s eat at home"?'), ['吧', '吗', '呢'], 0)],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '大卫在做什么呢？', tr: l('Dàwèi zài zuò shénme ne? — Что делает Давид?', 'Dàwèi zài zuò shénme ne? — What is David doing?') },
            { ko: '昨天上午他在看书吗？', tr: l('Вчера утром он читал?', 'Was he reading yesterday morning?') },
            { ko: '他们都喜欢看电视吗？', tr: l('Они все любят смотреть телевизор?', 'Do they all like watching TV?') },
            { ko: '李老师的电话号码是多少？', tr: l('Какой номер телефона у учителя Ли?', "What is Teacher Li's phone number?") },
            { ko: '李老师在做什么呢？', tr: l('Что делает учитель Ли?', 'What is Teacher Li doing?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 安妮在＿＿呢。 / 妈妈在＿＿。 / 他没看书，在＿＿。 / 她没工作，＿＿在＿＿呢。', 'Describing pictures: 安妮在＿＿呢。 / 妈妈在＿＿。 / 他没看书，在＿＿。 / 她没工作，＿＿在＿＿呢。'),
        },
      ],
      ex: [choice(l('Что значит «号码»?', 'What does "号码" mean?'), ['номер', 'кино', 'деньги'], 0)],
    },
    {
      title: l('Пиньинь: трёхсложные слова, начинающиеся со 2-го тона', 'Pinyin: three-syllable words starting with a second tone'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Трёхсложные слова: **2-й тон + …**: 2+1+1 (yánjiūshēng — аспирант), 2+2+2 (Hánguó rén — кореец), 2+2+3 (Hánguó yǔ — корейский язык), 2+3+4 (yóuyǒngchí — бассейн), 2+4+4 (míngxìnpiàn — открытка).',
            'Three-syllable words: **2nd tone + …**: 2+1+1 (yánjiūshēng — postgraduate), 2+2+2 (Hánguó rén — Korean), 2+2+3 (Hánguó yǔ — Korean language), 2+3+4 (yóuyǒngchí — swimming pool), 2+4+4 (míngxìnpiàn — postcard).',
          ),
        },
        { type: 'audio', src: tbAudio('13-4'), title: l('Запись 13-4: трёхсложные слова (2)', 'Track 13-4: three-syllable words (2)') },
        {
          type: 'table',
          head: [l('Схема', 'Pattern'), l('Слово', 'Word'), l('Значение', 'Meaning')],
          rows: [
            ['2+1+1', 'yánjiūshēng', l('аспирант', 'postgraduate')], ['2+1+3', 'túshūguǎn', l('библиотека', 'library')], ['2+1+4', 'wéishēngsù', l('витамин', 'vitamin')],
            ['2+2+1', 'yínhángjiā', l('банкир', 'banker')], ['2+2+2', 'Hánguó rén', l('кореец', 'Korean (people)')], ['2+2+4', 'rénmínbì', l('юань (RMB)', 'RMB')],
            ['2+3+1', 'yóuyǒngyī', l('купальник', 'swimming suit')], ['2+3+2', 'yóuyǒngchí', l('бассейн', 'swimming pool')], ['2+4+4', 'míngxìnpiàn', l('открытка', 'postcard')],
          ],
        },
      ],
      ex: [
        listen('túshūguǎn', [l('Библиотека', 'Library'), l('Бассейн', 'Swimming pool'), l('Музей', 'Museum')], 0),
        listen('rénmínbì', [l('Жэньминьби (юань)', 'RMB'), l('Открытка', 'Postcard'), l('Витамин', 'Vitamin')], 0),
      ],
    },
    {
      title: l('Иероглифы: 日, 目, 习 и радикалы 日, 目', 'Characters: 日, 目, 习 and the radicals 日, 目'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '日', tr: l('rì — солнце, день', 'rì — sun, day') },
            { ko: '目', tr: l('mù — глаз', 'mù — eye') },
            { ko: '习', tr: l('xí — учиться (学习)', 'xí — to study (学习)') },
          ],
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['日', l('связано со временем', 'time'), '明 míng, 时 shí'], ['目', l('связано с глазами', 'eyes'), '眼 yǎn, 睡 shuì']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['日', l('солнце', 'sun')], ['目', l('глаз', 'eye')], ['习', l('учиться', 'to study')], ['时', l('время', 'time')]]),
        choice(l('Какой радикал связан с глазами?', 'Which radical relates to the eyes?'), ['目', '日', '女'], 0),
      ],
    },
    {
      title: l('Применение: что ты делал вчера?', 'Application: what were you doing yesterday?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '昨天下午五点，你在做什么呢？', py: 'Zuótiān xiàwǔ wǔ diǎn, nǐ zài zuò shénme ne?', tr: l('Что ты делал вчера в пять вечера?', 'What were you doing yesterday at five?') },
            { who: 'B', ko: '昨天下午五点，我在学习呢。', py: 'Zuótiān xiàwǔ wǔ diǎn, wǒ zài xuéxí ne.', tr: l('Вчера в пять я учился.', 'Yesterday at five I was studying.') },
          ],
        },
        {
          type: 'p',
          text: l('Слова: 吃饭 chī fàn, 买东西 mǎi dōngxi, 看电视 kàn diànshì, 打电话 dǎ diànhuà, 睡觉 shuì jiào. В группе спроси номера телефонов друг друга.', 'Words: 吃饭 chī fàn, 买东西 mǎi dōngxi, 看电视 kàn diànshì, 打电话 dǎ diànhuà, 睡觉 shuì jiào. In a group ask each other’s phone numbers.'),
        },
      ],
      ex: [choice(l('Что значит «买东西»?', 'What does "买东西" mean?'), ['делать покупки', 'смотреть телевизор', 'звонить'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «电视»?', 'What does "电视" mean?'), ['телевизор', 'телефон', 'компьютер'], 0),
    choice(l('Что значит «喜欢»?', 'What does "喜欢" mean?'), ['нравиться', 'спать', 'работать'], 0),
    choice(l('Что значит «打电话»?', 'What does "打电话" mean?'), ['звонить по телефону', 'смотреть телевизор', 'читать'], 0),
    choice(l('Как сказать «Я сейчас читаю»?', 'How do you say "I am reading now"?'), ['我在看书呢。', '我看书在呢。', '我是看书。'], 0),
    choice(l('Как сказать «Он не читает»?', 'How do you say "He is not reading"?'), ['他没看书。', '他在没看书。', '他不是看书。'], 0),
    choice(l('Как в номере телефона говорят «1»?', 'How is the digit 1 read in a phone number?'), ['yāo', 'yī', 'liǎng'], 0),
    cloze('我在睡觉___。', l('Я сплю.', 'I am sleeping.'), ['呢', '吗', '的'], 0),
    cloze('今天我们在家吃饭___。', l('Давай сегодня поедим дома.', "Let's eat at home today."), ['吧', '吗', '呢'], 0),
    listen('你在做什么呢', [l('Что ты делаешь?', 'What are you doing?'), l('Где ты?', 'Where are you?'), l('Кто ты?', 'Who are you?')], 0),
    listen('我不喜欢看电视', [l('Я не люблю смотреть телевизор', "I don't like watching TV"), l('Я смотрю телевизор', 'I am watching TV'), l('Я люблю кино', 'I like movies')], 0),
    listen('她在工作呢', [l('Она работает', 'She is working'), l('Она спит', 'She is sleeping'), l('Она звонит', 'She is calling')], 0),
    build(l('Собери фразу: «Я звоню ей»', 'Build: "I am calling her"'), ['我', '给', '她', '打电话'], ['在']),
    build(l('Собери фразу: «Он учится готовить»', 'Build: "He is learning to cook"'), ['他', '在', '学', '做菜', '呢'], ['没']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['睡觉', l('спать', 'to sleep')], ['上午', l('утро', 'morning')], ['也', l('тоже', 'also')], ['给', l('для, кому', 'to, for')]]),
    tf(l('«吧» смягчает просьбу или предложение.', '吧 softens a request or suggestion.'), true),
    tf(l('В отрицании «在……呢» ставят «没», и «呢» не нужно.', 'In the negative 没 is used and 呢 is not needed.'), true),
    choice(l('Какой радикал связан со временем и солнцем?', 'Which radical relates to time and the sun?'), ['日', '目', '女'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['日', l('солнце', 'sun')], ['目', l('глаз', 'eye')], ['习', l('учиться', 'to study')], ['喂', l('алло', 'hello')]]),
  ],
};
