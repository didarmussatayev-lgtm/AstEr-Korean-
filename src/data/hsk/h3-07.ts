import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 7 · 我跟她都认识五年了 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 7,
  emoji: "💍",
  title: l("Мы знакомы уже пять лет (我跟她都认识五年了)", "I've known her for five years (我跟她都认识五年了)"),
  goal: l("Говорить о длительности действия, выражать интерес и называть время («половина», «четверть», «без…»).", "Talk about how long something lasts, express interest and tell the time (\"half\", \"quarter\", \"to\")."),
  texts: [
    {
      scene: l("В офисе", "In the office"),
      audio: "07-1",
      lines: [
        ["A", "那个漂亮的新同事是谁？", "nà gè piāo liàng de xīn tóng shì shì shuí?", "Кто эта красивая новая сотрудница?", "Who is that pretty new colleague?"],
        ["B", "那是小丽。", "nà shì xiǎo lì.", "Это Сяоли.", "That's Xiaoli."],
        ["A", "她刚来北京吗？", "tā gāng lái běi jīng ma?", "Она только что приехала в Пекин?", "Has she just come to Beijing?"],
        ["B", "不，她在北京工作三年了。", "bù, tā zài běi jīng gōng zuò sān nián le.", "Нет, она работает в Пекине уже три года.", "No, she's been working in Beijing for three years."],
        ["A", "以前她在哪儿工作？", "yǐ qián tā zài nǎ ér gōng zuò?", "Где она работала раньше?", "Where did she work before?"],
        ["B", "她在银行工作了两年以后来的我们公司。", "tā zài yín xíng gōng zuò le liǎng nián yǐ hòu lái de wǒ men gōng sī.", "Она два года проработала в банке, а потом пришла в нашу компанию.", "She worked in a bank for two years, and then came to our company."],
      ],
      words: [
        ["同事", "tóngshì", "коллега", "colleague"],
        ["以前", "yǐqián", "раньше, прежде", "before, previously"],
        ["银行", "yínháng", "банк", "bank"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["同事", l("коллега", "colleague")], ["以前", l("раньше, прежде", "before, previously")], ["银行", l("банк", "bank")]]),
        choice(l("Что значит «以前»?", "What does “以前” mean?"), [l("интересоваться", "to be interested in"), l("раньше, прежде", "before, previously"), l("банк", "bank")], 1),
        choice(l("Как переводится: «那是小丽。»?", "How do you translate: “那是小丽。”?"), [l("Куда вы с Сяоли ходили на выходных?", "Where did you and Xiaoli go on the weekend?"), l("Это Сяоли.", "That's Xiaoli."), l("Кто эта красивая новая сотрудница?", "Who is that pretty new colleague?")], 1),
      ],
    },
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "07-2",
      lines: [
        ["A", "周末你跟小丽去哪儿玩儿了？", "zhōu mò nǐ gēn xiǎo lì qù nǎ ér wán ér le?", "Куда вы с Сяоли ходили на выходных?", "Where did you and Xiaoli go on the weekend?"],
        ["B", "我们去唱歌了。", "wǒ men qù chàng gē le.", "Мы ходили петь.", "We went to sing."],
        ["A", "你们唱了多久？", "nǐ men chàng le duō jiǔ?", "Как долго вы пели?", "How long did you sing?"],
        ["B", "我们唱了两个小时歌，晚上还去听音乐会了。", "wǒ men chàng le liǎng gè xiǎo shí gē, wǎn shàng hái qù tīng yīn lè huì le.", "Мы пели два часа, а вечером ещё ходили на концерт.", "We sang for two hours, and in the evening we also went to a concert."],
        ["A", "你们都对音乐感兴趣吗？", "nǐ men dōu duì yīn lè gǎn xīng qù ma?", "Вы оба интересуетесь музыкой?", "Are you both interested in music?"],
        ["B", "她对音乐感兴趣，我对她更感兴趣。", "tā duì yīn lè gǎn xīng qù, wǒ duì tā gèng gǎn xīng qù.", "Она интересуется музыкой, а я ею — ещё больше.", "She's interested in music; I'm even more interested in her."],
      ],
      words: [
        ["久", "jiǔ", "долго (о времени)", "for a long time, long"],
        ["感兴趣", "gǎnxìngqù", "интересоваться", "to be interested in"],
      ],
      ex: [
        choice(l("Что значит «感兴趣»?", "What does “感兴趣” mean?"), [l("банк", "bank"), l("приветствовать, добро пожаловать", "to welcome"), l("интересоваться", "to be interested in")], 2),
        choice(l("Как переводится: «我们去唱歌了。»?", "How do you translate: “我们去唱歌了。”?"), [l("Если ты женишься на ней, что мне делать?", "If you marry her, what shall I do?"), l("Мы ходили петь.", "We went to sing."), l("Нет, она работает в Пекине уже три года.", "No, she's been working in Beijing for three years.")], 1),
      ],
    },
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "07-3",
      lines: [
        ["A", "我跟小丽下个月结婚，到时候欢迎你来。", "wǒ gēn xiǎo lì xià gè yuè jié hūn, dào shí hòu huān yíng nǐ lái.", "Мы с Сяоли женимся в следующем месяце, будем рады тебя видеть.", "Xiaoli and I are getting married next month; you're welcome to come."],
        ["B", "什么？结婚？", "shén me? jié hūn?", "Что? Женитесь?", "What? Getting married?"],
        ["A", "对啊，突然吗？", "duì a, tū rán ma?", "Да. Неожиданно?", "Yes. Is it sudden?"],
        ["B", "你们不是刚认识吗？", "nǐ men bù shì gāng rèn shí ma?", "Разве вы не только что познакомились?", "Didn't you just meet?"],
        ["A", "我跟她都认识五年了。", "wǒ gēn tā dōu rèn shí wǔ nián le.", "Мы с ней знакомы уже пять лет.", "I've known her for five years."],
        ["B", "你跟她结婚，那我怎么办啊？", "nǐ gēn tā jié hūn, nà wǒ zěn me bàn a?", "Если ты женишься на ней, что мне делать?", "If you marry her, what shall I do?"],
      ],
      words: [
        ["结婚", "jiéhūn", "жениться, выходить замуж", "to get married"],
        ["欢迎", "huānyíng", "приветствовать, добро пожаловать", "to welcome"],
      ],
      ex: [
        choice(l("Что значит «欢迎»?", "What does “欢迎” mean?"), [l("четверть часа, 15 минут", "quarter (of an hour)"), l("жениться, выходить замуж", "to get married"), l("приветствовать, добро пожаловать", "to welcome")], 2),
        choice(l("Как переводится: «什么？结婚？»?", "How do you translate: “什么？结婚？”?"), [l("Мы с Сяоли женимся в следующем месяце, будем рады тебя видеть.", "Xiaoli and I are getting married next month; you're welcome to come."), l("Мы с ней знакомы уже пять лет.", "I've known her for five years."), l("Что? Женитесь?", "What? Getting married?")], 2),
      ],
    },
    {
      scene: l("У выхода из офисного здания", "At the exit of the office building"),
      audio: "07-4",
      lines: [
        ["A", "你看看手表，怎么迟到了？", "nǐ kàn kàn shǒu biǎo, zěn me chí dào le?", "Посмотри на часы. Почему ты опоздал?", "Look at your watch. Why are you late?"],
        ["B", "没迟到啊。", "méi chí dào a.", "Я не опоздал.", "I'm not late."],
        ["A", "你不是说七点半来接我吗？你迟到了一刻钟。", "nǐ bù shì shuō qī diǎn bàn lái jiē wǒ ma? nǐ chí dào le yī kè zhōng.", "Ты же сказал, что заедешь за мной в семь тридцать? Ты опоздал на четверть часа.", "Didn't you say you'd pick me up at half past seven? You're a quarter of an hour late."],
        ["B", "现在不是七点半吗？", "xiàn zài bù shì qī diǎn bàn ma?", "Разве сейчас не половина восьмого?", "Isn't it half past seven now?"],
        ["A", "已经差一刻八点了！我都在这儿坐了半个小时了。", "yǐ jīng chà yī kè bā diǎn le! wǒ dōu zài zhè ér zuò le bàn gè xiǎo shí le.", "Уже без четверти восемь! Я сижу здесь уже полчаса.", "It's already a quarter to eight! I've been sitting here for half an hour."],
        ["B", "不是我迟到了，是你的表快了一刻钟。", "bù shì wǒ chí dào le, shì nǐ de biǎo kuài le yī kè zhōng.", "Это не я опоздал, это твои часы спешат на четверть часа.", "It's not that I'm late — your watch is a quarter of an hour fast."],
      ],
      words: [
        ["迟到", "chídào", "опаздывать", "to be late"],
        ["半", "bàn", "половина", "half"],
        ["接", "jiē", "встречать, забирать", "to meet (sb.), to pick up (sb.)"],
        ["刻", "kè", "четверть часа, 15 минут", "quarter (of an hour)"],
        ["差", "chà", "не хватать, без (о времени)", "to fall short of"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["迟到", l("опаздывать", "to be late")], ["半", l("половина", "half")], ["接", l("встречать, забирать", "to meet (sb.), to pick up (sb.)")], ["刻", l("четверть часа, 15 минут", "quarter (of an hour)")]]),
        choice(l("Что значит «接»?", "What does “接” mean?"), [l("встречать, забирать", "to meet (sb.), to pick up (sb.)"), l("банк", "bank"), l("половина", "half")], 0),
        choice(l("Как переводится: «没迟到啊。»?", "How do you translate: “没迟到啊。”?"), [l("Она интересуется музыкой, а я ею — ещё больше.", "She's interested in music; I'm even more interested in her."), l("Нет, она работает в Пекине уже три года.", "No, she's been working in Beijing for three years."), l("Я не опоздал.", "I'm not late.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Выражение длительности", "Expressing a period of time"),
      blocks: [
        { type: 'p', text: l("Длительность действия или состояния выражается дополнением времени: 一刻钟, 半个小时, 两天, 三个月. «S + V + 了 + длительность + O» — действие длилось столько-то. «S + V + 了 + длительность + O + 了» — действие длится до сих пор.", "The length of an action or state is expressed by a complement of duration: 一刻钟, 半个小时, 两天, 三个月. “S + V + 了 + duration + O” tells how long something lasted. “S + V + 了 + duration + O + 了” says it is still going on.") },
        { type: 'examples', items: [
          { ko: "她工作了三年。", tr: l("Она проработала три года.", "She worked for three years.") },
          { ko: "我们坐了一个小时公共汽车。", tr: l("Мы ехали на автобусе час.", "We rode the bus for an hour.") },
          { ko: "我学习了一年汉语了。", tr: l("Я учу китайский уже год.", "I've been studying Chinese for a year.") },
          { ko: "我都在这儿坐了半个小时了。", tr: l("Я уже полчаса сижу здесь.", "I've been sitting here for half an hour already.") },
        ] },
      ],
    },
    {
      title: l("Выражение интереса", "Expressing an interest"),
      blocks: [
        { type: 'p', text: l("Интерес выражают конструкциями «对……感兴趣» и «对……有兴趣». Отрицание: «对……不感兴趣», «对……没(有)兴趣». Наречие степени ставится перед «感兴趣» / «有兴趣»: «很感兴趣», «非常有兴趣».", "Interest is expressed with “对……感兴趣” and “对……有兴趣”. Negatives: “对……不感兴趣”, “对……没(有)兴趣”. A degree adverb goes before “感兴趣”/“有兴趣”: “很感兴趣”, “非常有兴趣”.") },
        { type: 'examples', items: [
          { ko: "他们对电影感兴趣。", tr: l("Они интересуются кино.", "They are interested in movies.") },
          { ko: "同学们对汉语有兴趣。", tr: l("Студенты интересуются китайским языком.", "The students are interested in Chinese.") },
          { ko: "我对她更感兴趣。", tr: l("Я ею интересуюсь ещё больше.", "I'm even more interested in her.") },
        ] },
      ],
    },
    {
      title: l("Время: «半», «刻», «差»", "Telling time with “半”, “刻”, “差”"),
      blocks: [
        { type: 'p', text: l("一点半 — половина второго (1:30); 十二点三刻 (или 差一刻一点) — 12:45; 差五分十二点 — без пяти двенадцать. «一刻钟» — это длительность, 15 минут: «我等了你一刻钟» — «я ждал тебя 15 минут».", "一点半 is 1:30; 十二点三刻 (or 差一刻一点) is 12:45; 差五分十二点 is five to twelve. “一刻钟” is a duration, 15 minutes: “我等了你一刻钟” means “I waited for you for 15 minutes”.") },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «半»?", "What does “半” mean?"), [l("не хватать, без (о времени)", "to fall short of"), l("опаздывать", "to be late"), l("половина", "half")], 2),
    choice(l("Какое слово значит «долго (о времени)»?", "Which word means “for a long time, long”?"), ["刻", "久", "感兴趣"], 1),
    choice(l("Как переводится: «她对音乐感兴趣，我对她更感兴趣。»?", "How do you translate: “她对音乐感兴趣，我对她更感兴趣。”?"), [l("Вы оба интересуетесь музыкой?", "Are you both interested in music?"), l("Посмотри на часы. Почему ты опоздал?", "Look at your watch. Why are you late?"), l("Она интересуется музыкой, а я ею — ещё больше.", "She's interested in music; I'm even more interested in her.")], 2),
    choice(l("Что значит «银行»?", "What does “银行” mean?"), [l("раньше, прежде", "before, previously"), l("банк", "bank"), l("интересоваться", "to be interested in")], 1),
    tf(l("«同事» — «коллега».", "“同事” means “colleague”."), true),
    listen("迟到", [l("долго (о времени)", "for a long time, long"), l("встречать, забирать", "to meet (sb.), to pick up (sb.)"), l("опаздывать", "to be late")], 2),
    choice(l("Какое слово значит «интересоваться»?", "Which word means “to be interested in”?"), ["差", "欢迎", "感兴趣"], 2),
    choice(l("Как переводится: «你看看手表，怎么迟到了？»?", "How do you translate: “你看看手表，怎么迟到了？”?"), [l("Мы ходили петь.", "We went to sing."), l("Она интересуется музыкой, а я ею — ещё больше.", "She's interested in music; I'm even more interested in her."), l("Посмотри на часы. Почему ты опоздал?", "Look at your watch. Why are you late?")], 2),
    choice(l("Что значит «接»?", "What does “接” mean?"), [l("не хватать, без (о времени)", "to fall short of"), l("встречать, забирать", "to meet (sb.), to pick up (sb.)"), l("четверть часа, 15 минут", "quarter (of an hour)")], 1),
    choice(l("Какое слово значит «четверть часа, 15 минут»?", "Which word means “quarter (of an hour)”?"), ["以前", "刻", "银行"], 1),
    choice(l("Как переводится: «已经差一刻八点了！我都在这儿坐了半个小时了。»?", "How do you translate: “已经差一刻八点了！我都在这儿坐了半个小时了。”?"), [l("Мы с Сяоли женимся в следующем месяце, будем рады тебя видеть.", "Xiaoli and I are getting married next month; you're welcome to come."), l("Ты же сказал, что заедешь за мной в семь тридцать? Ты опоздал на четверть часа.", "Didn't you say you'd pick me up at half past seven? You're a quarter of an hour late."), l("Уже без четверти восемь! Я сижу здесь уже полчаса.", "It's already a quarter to eight! I've been sitting here for half an hour.")], 2),
    choice(l("Что значит «差»?", "What does “差” mean?"), [l("не хватать, без (о времени)", "to fall short of"), l("коллега", "colleague"), l("раньше, прежде", "before, previously")], 0),
    tf(l("«欢迎» — «приветствовать, добро пожаловать».", "“欢迎” means “to welcome”."), true),
    listen("结婚", [l("коллега", "colleague"), l("половина", "half"), l("жениться, выходить замуж", "to get married")], 2),
    choice(l("Какое слово значит «раньше, прежде»?", "Which word means “before, previously”?"), ["迟到", "接", "以前"], 2),
    choice(l("Как переводится: «现在不是七点半吗？»?", "How do you translate: “现在不是七点半吗？”?"), [l("Она только что приехала в Пекин?", "Has she just come to Beijing?"), l("Кто эта красивая новая сотрудница?", "Who is that pretty new colleague?"), l("Разве сейчас не половина восьмого?", "Isn't it half past seven now?")], 2),
    choice(l("Что значит «半»?", "What does “半” mean?"), [l("четверть часа, 15 минут", "quarter (of an hour)"), l("не хватать, без (о времени)", "to fall short of"), l("половина", "half")], 2),
    choice(l("Какое слово значит «долго (о времени)»?", "Which word means “for a long time, long”?"), ["迟到", "刻", "久"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["半", l("половина", "half")], ["久", l("долго (о времени)", "for a long time, long")], ["银行", l("банк", "bank")], ["同事", l("коллега", "colleague")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["迟到", l("опаздывать", "to be late")], ["感兴趣", l("интересоваться", "to be interested in")], ["接", l("встречать, забирать", "to meet (sb.), to pick up (sb.)")], ["刻", l("четверть часа, 15 минут", "quarter (of an hour)")]]),
  ],
};
