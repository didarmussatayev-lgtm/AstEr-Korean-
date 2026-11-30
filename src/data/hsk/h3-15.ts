import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 15 · 其他都没什么问题 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 15,
  emoji: "🍺",
  title: l("Остальное — без проблем (其他都没什么问题)", "The rest of them are all OK (其他都没什么问题)"),
  goal: l("Говорить «кроме…, всё…» и «кроме…, ещё…», вежливо использовать «什么» и выражать высшую степень («极了»).", "Say \"except…, all…\" and \"besides…, also…\", use 什么 politely and express the highest degree (极了)."),
  texts: [
    {
      scene: l("В кабинете", "In the office"),
      audio: "15-1",
      lines: [
        ["A", "老师，我来中国留学两年了，但是我的汉语水平提高得一点儿也不快啊。", "lǎo shī, wǒ lái zhōng guó liú xué liǎng nián le, dàn shì wǒ de hàn yǔ shuǐ píng tí gāo dé yī diǎn ér yě bù kuài a.", "Учитель, я учусь в Китае уже два года, но мой уровень китайского совсем не растёт быстро.", "Teacher, I've been studying in China for two years, but my Chinese level hasn't improved quickly at all."],
        ["B", "你每天认真学习，做练习，完成作业，一直不错啊。", "nǐ měi tiān rèn zhēn xué xí, zuò liàn xí, wán chéng zuò yè, yī zhí bù cuò a.", "Ты каждый день серьёзно занимаешься, делаешь упражнения, выполняешь задания — у тебя всё время хорошо.", "You study hard every day, do exercises and finish your homework. You've been doing well."],
        ["A", "这是我昨天的作业，您帮我看看对不对。", "zhè shì wǒ zuó tiān de zuò yè, nín bāng wǒ kàn kàn duì bù duì.", "Вот моя вчерашняя работа, посмотрите, пожалуйста, правильно ли.", "This is my homework from yesterday. Please check whether it's right."],
        ["B", "写得不错，除了这个句子意思有些不清楚外，其他都没什么问题。", "xiě dé bù cuò, chú le zhè gè jù zi yì sī yǒu xiē bù qīng chǔ wài, qí tā dōu méi shén me wèn tí.", "Написано неплохо: кроме того, что смысл этого предложения немного неясен, остальное без проблем.", "It's well written. Except that the meaning of this sentence is a bit unclear, the rest is fine."],
        ["A", "谢谢老师！", "xiè xiè lǎo shī!", "Спасибо, учитель!", "Thank you, teacher!"],
        ["B", "以后有什么不明白的地方，可以给我打电话或者发电子邮件。", "yǐ hòu yǒu shén me bù míng bái de dì fāng, kě yǐ gěi wǒ dǎ diàn huà huò zhě fā diàn zi yóu jiàn.", "Если что-то будет непонятно, можешь позвонить мне или написать по электронной почте.", "If there's anything you don't understand, you can phone me or send me an e-mail."],
      ],
      words: [
        ["留学", "liúxué", "учиться за границей", "to study abroad"],
        ["水平", "shuǐpíng", "уровень", "level, standard"],
        ["提高", "tígāo", "повышать, улучшать", "to improve"],
        ["练习", "liànxí", "упражнение; тренироваться", "exercise; to practise"],
        ["完成", "wánchéng", "завершить, выполнить", "to complete"],
        ["句子", "jùzi", "предложение", "sentence"],
        ["其他", "qítā", "остальной, другой", "the rest, other"],
        ["发", "fā", "отправлять", "to send"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["留学", l("учиться за границей", "to study abroad")], ["水平", l("уровень", "level, standard")], ["提高", l("повышать, улучшать", "to improve")], ["练习", l("упражнение; тренироваться", "exercise; to practise")]]),
        choice(l("Что значит «完成»?", "What does “完成” mean?"), [l("уровень", "level, standard"), l("завершить, выполнить", "to complete"), l("проводить (мероприятие)", "to hold (an event)")], 1),
        choice(l("Как переводится: «你每天认真学习，做练习，完成作业，一直不错啊。»?", "How do you translate: “你每天认真学习，做练习，完成作业，一直不错啊。”?"), [l("Кроме Праздника весны и Праздника середины осени, пивной фестиваль — здесь тоже очень важный праздник.", "Besides the Spring Festival and the Mid-Autumn Festival, the beer festival is also a very important festival here."), l("Ты каждый день серьёзно занимаешься, делаешь упражнения, выполняешь задания — у тебя всё время хорошо.", "You study hard every day, do exercises and finish your homework. You've been doing well."), l("Учитель, все пришли, кроме Сяоюнь.", "Teacher, everyone has come except Xiaoyun.")], 1),
      ],
    },
    {
      scene: l("В классе", "In the classroom"),
      audio: "15-2",
      lines: [
        ["A", "老师，除了小云，其他人都来了。", "lǎo shī, chú le xiǎo yún, qí tā rén dōu lái le.", "Учитель, все пришли, кроме Сяоюнь.", "Teacher, everyone has come except Xiaoyun."],
        ["B", "比赛马上就要开始了，小云怎么还没来？", "bǐ sài mǎ shàng jiù yào kāi shǐ le, xiǎo yún zěn me hái méi lái?", "Соревнование вот-вот начнётся, почему Сяоюнь ещё не пришла?", "The match is about to start. Why hasn't Xiaoyun come yet?"],
        ["A", "刚才给她打电话了，她在路上呢。", "gāng cái gěi tā dǎ diàn huà le, tā zài lù shàng ne.", "Я только что ей звонил, она в пути.", "I phoned her just now; she's on the way."],
        ["B", "不等她了，我先给大家讲讲这次比赛的要求和一些需要注意的地方。", "bù děng tā le, wǒ xiān gěi dà jiā jiǎng jiǎng zhè cì bǐ sài de yào qiú hé yī xiē xū yào zhù yì de dì fāng.", "Не будем её ждать. Сначала я расскажу вам о требованиях соревнования и на что нужно обратить внимание.", "We won't wait for her. First I'll tell you the requirements of this match and some things to pay attention to."],
        ["A", "老师，您放心，今天的比赛我们一定能拿第一。", "lǎo shī, nín fàng xīn, jīn tiān de bǐ sài wǒ men yī dìng néng ná dì yī.", "Учитель, не волнуйтесь, сегодня мы обязательно займём первое место.", "Don't worry, teacher; we'll definitely come first today."],
      ],
      words: [
        ["要求", "yāoqiú", "требование; требовать", "requirement; to require"],
        ["注意", "zhùyì", "обращать внимание", "to pay attention to"],
      ],
      ex: [
        choice(l("Что значит «注意»?", "What does “注意” mean?"), [l("обращать внимание", "to pay attention to"), l("завершить, выполнить", "to complete"), l("улица", "street")], 0),
        choice(l("Как переводится: «比赛马上就要开始了，小云怎么还没来？»?", "How do you translate: “比赛马上就要开始了，小云怎么还没来？”?"), [l("Соревнование вот-вот начнётся, почему Сяоюнь ещё не пришла?", "The match is about to start. Why hasn't Xiaoyun come yet?"), l("Вот моя вчерашняя работа, посмотрите, пожалуйста, правильно ли.", "This is my homework from yesterday. Please check whether it's right."), l("Написано неплохо: кроме того, что смысл этого предложения немного неясен, остальное без проблем.", "It's well written. Except that the meaning of this sentence is a bit unclear, the rest is fine.")], 0),
      ],
    },
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "15-3",
      lines: [
        ["A", "现在用电脑上网真方便啊！", "xiàn zài yòng diàn nǎo shàng wǎng zhēn fāng biàn a!", "Как удобно сейчас выходить в интернет с компьютера!", "It's so convenient to go online with a computer now!"],
        ["B", "是啊，除了看新闻，人们还可以在网上听歌、看电影、买东西。", "shì a, chú le kàn xīn wén, rén men hái kě yǐ zài wǎng shàng tīng gē, kàn diàn yǐng, mǎi dōng xī.", "Да, кроме новостей, люди могут в сети слушать музыку, смотреть фильмы и покупать вещи.", "Yes. Besides reading the news, people can listen to music, watch films and shop online."],
        ["A", "对了，你从网上买的那件衣服呢？怎么没见你穿？", "duì le, nǐ cóng wǎng shàng mǎi de nà jiàn yī fú ne? zěn me méi jiàn nǐ chuān?", "Кстати, а где одежда, которую ты купил в интернете? Почему не вижу её на тебе?", "By the way, where's the garment you bought online? I haven't seen you wear it."],
        ["B", "那件衣服我穿着有点儿小，给我弟弟了。", "nà jiàn yī fú wǒ chuān zhe yǒu diǎn ér xiǎo, gěi wǒ dì dì le.", "Мне она оказалась мала, я отдал её брату.", "It was a bit small for me, so I gave it to my younger brother."],
        ["A", "他满意吗？", "tā mǎn yì ma?", "Он доволен?", "Is he happy with it?"],
        ["B", "不用花钱，还有新衣服穿，他满意极了。", "bù yòng huā qián, hái yǒu xīn yī fú chuān, tā mǎn yì jí le.", "Платить не надо, да ещё новая одежда — он очень доволен.", "He doesn't have to spend any money and gets new clothes — he's extremely pleased."],
      ],
      words: [
        ["上网", "shàngwǎng", "выходить в интернет", "to surf the Internet"],
        ["除了", "chúle", "кроме", "other than, except"],
        ["新闻", "xīnwén", "новости", "news"],
        ["花", "huā", "тратить", "to spend"],
        ["极了", "jíle", "чрезвычайно, крайне", "extremely"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["上网", l("выходить в интернет", "to surf the Internet")], ["除了", l("кроме", "other than, except")], ["新闻", l("новости", "news")], ["花", l("тратить", "to spend")]]),
        choice(l("Что значит «新闻»?", "What does “新闻” mean?"), [l("новости", "news"), l("повышать, улучшать", "to improve"), l("тратить", "to spend")], 0),
        choice(l("Как переводится: «是啊，除了看新闻，人们还可以在网上听歌、看电影、买东西。»?", "How do you translate: “是啊，除了看新闻，人们还可以在网上听歌、看电影、买东西。”?"), [l("Да, кроме новостей, люди могут в сети слушать музыку, смотреть фильмы и покупать вещи.", "Yes. Besides reading the news, people can listen to music, watch films and shop online."), l("Кроме пива, на улицах по обе стороны можно увидеть песни и танцы разных мест мира.", "Besides drinking beer, you can see songs and dances from different parts of the world on both sides of the street."), l("Мне она оказалась мала, я отдал её брату.", "It was a bit small for me, so I gave it to my younger brother.")], 0),
      ],
    },
    {
      scene: l("Читаем: пивной фестиваль", "Reading: a beer festival"),
      audio: "15-4",
      lines: [
        ["A", "除了春节、中秋节以外，啤酒节也是这里很重要的一个节日。", "chú le chūn jié, zhōng qiū jié yǐ wài, pí jiǔ jié yě shì zhè lǐ hěn zhòng yào de yī gè jié rì.", "Кроме Праздника весны и Праздника середины осени, пивной фестиваль — здесь тоже очень важный праздник.", "Besides the Spring Festival and the Mid-Autumn Festival, the beer festival is also a very important festival here."],
        ["A", "这个地方每年夏天都要举行一次啤酒节。", "zhè gè dì fāng měi nián xià tiān dōu yào jǔ xíng yī cì pí jiǔ jié.", "Каждое лето в этом месте проводят пивной фестиваль.", "A beer festival is held here every summer."],
        ["A", "在啤酒节上，你可以喝到世界上不同地方的啤酒。", "zài pí jiǔ jié shàng, nǐ kě yǐ hē dào shì jiè shàng bù tóng dì fāng de pí jiǔ.", "На фестивале можно попробовать пиво из разных мест мира.", "At the beer festival you can drink beer from different places around the world."],
        ["A", "除了喝啤酒，你还可以在街道两边看到世界上不同地方的歌舞。", "chú le hē pí jiǔ, nǐ hái kě yǐ zài jiē dào liǎng biān kàn dào shì jiè shàng bù tóng dì fāng de gē wǔ.", "Кроме пива, на улицах по обе стороны можно увидеть песни и танцы разных мест мира.", "Besides drinking beer, you can see songs and dances from different parts of the world on both sides of the street."],
        ["A", "你想不想了解世界各个地方的啤酒文化？来这里的啤酒节看看吧。", "nǐ xiǎng bù xiǎng le jiě shì jiè gè gè dì fāng de pí jiǔ wén huà? lái zhè lǐ de pí jiǔ jié kàn kàn ba.", "Хотите узнать о пивной культуре разных стран мира? Приходите на наш пивной фестиваль.", "Would you like to learn about beer culture around the world? Come and see the beer festival here."],
      ],
      words: [
        ["节日", "jiérì", "праздник", "festival"],
        ["举行", "jǔxíng", "проводить (мероприятие)", "to hold (an event)"],
        ["世界", "shìjiè", "мир", "world"],
        ["街道", "jiēdào", "улица", "street"],
        ["各", "gè", "каждый, разные", "each"],
        ["文化", "wénhuà", "культура", "culture"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["节日", l("праздник", "festival")], ["举行", l("проводить (мероприятие)", "to hold (an event)")], ["世界", l("мир", "world")], ["街道", l("улица", "street")]]),
        choice(l("Что значит «街道»?", "What does “街道” mean?"), [l("уровень", "level, standard"), l("улица", "street"), l("остальной, другой", "the rest, other")], 1),
        choice(l("Как переводится: «这个地方每年夏天都要举行一次啤酒节。»?", "How do you translate: “这个地方每年夏天都要举行一次啤酒节。”?"), [l("Каждое лето в этом месте проводят пивной фестиваль.", "A beer festival is held here every summer."), l("Учитель, не волнуйтесь, сегодня мы обязательно займём первое место.", "Don't worry, teacher; we'll definitely come first today."), l("Платить не надо, да ещё новая одежда — он очень доволен.", "He doesn't have to spend any money and gets new clothes — he's extremely pleased.")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Конструкция «除了……以外，都/还/也……»", "The structure “除了……以外，都/还/也……”"),
      blocks: [
        { type: 'p', text: l("«除了……以外，都……» — всё, кроме названного, одинаково: «все, кроме…». «以外» можно опустить. «除了……以外，还/也……» — «кроме… есть ещё…». Подлежащее ставится в начале или перед «还/也».", "“除了…以外，都…” means all the rest are the same, apart from the part mentioned. “以外” can be dropped. “除了…以外，还/也…” means “besides…, also…”. The subject goes at the start or right before 还/也.") },
        { type: 'examples', items: [
          { ko: "除了这个汉字以外，别的汉字我都认识。", tr: l("Кроме этого иероглифа, остальные я все знаю.", "Apart from this character, I know all the others.") },
          { ko: "除了小云，其他人都来了。", tr: l("Кроме Сяоюнь, пришли все.", "Everyone has come except Xiaoyun.") },
          { ko: "除了唱歌以外，他还喜欢跳舞。", tr: l("Кроме пения, он ещё любит танцевать.", "Besides singing, he also likes dancing.") },
          { ko: "除了汉语以外，我还会说英语。", tr: l("Кроме китайского, я говорю ещё и по-английски.", "Besides Chinese, I can also speak English.") },
        ] },
      ],
    },
    {
      title: l("Гибкое использование вопросительных слов (2)", "Flexible use of interrogative pronouns (2)"),
      blocks: [
        { type: 'p', text: l("«什么» может заменять неопределённый предмет или человека и делает речь вежливее. Если убрать «什么», смысл не изменится.", "“什么” can stand for an indefinite person or thing and makes the tone politer. The meaning stays the same without it.") },
        { type: 'examples', items: [
          { ko: "这个饭馆有没有什么特别好吃的菜？", tr: l("Есть ли в этом ресторане какое-нибудь особенно вкусное блюдо?", "Does this restaurant have any especially tasty dishes?") },
          { ko: "周末你有没有什么打算？", tr: l("У тебя есть какие-нибудь планы на выходные?", "Do you have any plans for the weekend?") },
          { ko: "你写得很好，没什么问题。", tr: l("Ты написал хорошо, проблем нет.", "You wrote well; there are no problems.") },
        ] },
      ],
    },
    {
      title: l("Выражение степени: «极了»", "Expressing degree with “极了”"),
      blocks: [
        { type: 'p', text: l("Высшую степень выражают «прилагательное / глагол чувства + 极了».", "The highest degree is expressed with “adjective / mental verb + 极了”.") },
        { type: 'examples', items: [
          { ko: "我的小狗可爱极了。", tr: l("Моя собачка очень милая.", "My puppy is extremely cute.") },
          { ko: "今天天气冷极了。", tr: l("Сегодня ужасно холодно.", "It's extremely cold today.") },
          { ko: "他满意极了。", tr: l("Он очень доволен.", "He's extremely pleased.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «发»?", "What does “发” mean?"), [l("отправлять", "to send"), l("обращать внимание", "to pay attention to"), l("каждый, разные", "each")], 0),
    choice(l("Какое слово значит «выходить в интернет»?", "Which word means “to surf the Internet”?"), ["其他", "花", "上网"], 2),
    choice(l("Как переводится: «老师，您放心，今天的比赛我们一定能拿第一。»?", "How do you translate: “老师，您放心，今天的比赛我们一定能拿第一。”?"), [l("Да, кроме новостей, люди могут в сети слушать музыку, смотреть фильмы и покупать вещи.", "Yes. Besides reading the news, people can listen to music, watch films and shop online."), l("Учитель, не волнуйтесь, сегодня мы обязательно займём первое место.", "Don't worry, teacher; we'll definitely come first today."), l("Написано неплохо: кроме того, что смысл этого предложения немного неясен, остальное без проблем.", "It's well written. Except that the meaning of this sentence is a bit unclear, the rest is fine.")], 1),
    choice(l("Что значит «极了»?", "What does “极了” mean?"), [l("чрезвычайно, крайне", "extremely"), l("тратить", "to spend"), l("остальной, другой", "the rest, other")], 0),
    tf(l("«世界» — «мир».", "“世界” means “world”."), true),
    listen("举行", [l("отправлять", "to send"), l("учиться за границей", "to study abroad"), l("проводить (мероприятие)", "to hold (an event)")], 2),
    choice(l("Какое слово значит «уровень»?", "Which word means “level, standard”?"), ["举行", "花", "水平"], 2),
    choice(l("Как переводится: «现在用电脑上网真方便啊！»?", "How do you translate: “现在用电脑上网真方便啊！”?"), [l("Как удобно сейчас выходить в интернет с компьютера!", "It's so convenient to go online with a computer now!"), l("Вот моя вчерашняя работа, посмотрите, пожалуйста, правильно ли.", "This is my homework from yesterday. Please check whether it's right."), l("Платить не надо, да ещё новая одежда — он очень доволен.", "He doesn't have to spend any money and gets new clothes — he's extremely pleased.")], 0),
    choice(l("Что значит «其他»?", "What does “其他” mean?"), [l("завершить, выполнить", "to complete"), l("праздник", "festival"), l("остальной, другой", "the rest, other")], 2),
    choice(l("Какое слово значит «тратить»?", "Which word means “to spend”?"), ["花", "完成", "文化"], 0),
    choice(l("Как переводится: «这是我昨天的作业，您帮我看看对不对。»?", "How do you translate: “这是我昨天的作业，您帮我看看对不对。”?"), [l("Кроме пива, на улицах по обе стороны можно увидеть песни и танцы разных мест мира.", "Besides drinking beer, you can see songs and dances from different parts of the world on both sides of the street."), l("Учитель, не волнуйтесь, сегодня мы обязательно займём первое место.", "Don't worry, teacher; we'll definitely come first today."), l("Вот моя вчерашняя работа, посмотрите, пожалуйста, правильно ли.", "This is my homework from yesterday. Please check whether it's right.")], 2),
    choice(l("Что значит «各»?", "What does “各” mean?"), [l("тратить", "to spend"), l("каждый, разные", "each"), l("кроме", "other than, except")], 1),
    tf(l("«提高» — «мир».", "“提高” means “world”."), false, l("Нет: 提高 — повышать, улучшать.", "No: 提高 means to improve.")),
    listen("完成", [l("предложение", "sentence"), l("завершить, выполнить", "to complete"), l("улица", "street")], 1),
    choice(l("Какое слово значит «предложение»?", "Which word means “sentence”?"), ["节日", "句子", "注意"], 1),
    choice(l("Как переводится: «写得不错，除了这个句子意思有些不清楚外，其他都没什么问题。»?", "How do you translate: “写得不错，除了这个句子意思有些不清楚外，其他都没什么问题。”?"), [l("Написано неплохо: кроме того, что смысл этого предложения немного неясен, остальное без проблем.", "It's well written. Except that the meaning of this sentence is a bit unclear, the rest is fine."), l("На фестивале можно попробовать пиво из разных мест мира.", "At the beer festival you can drink beer from different places around the world."), l("Ты каждый день серьёзно занимаешься, делаешь упражнения, выполняешь задания — у тебя всё время хорошо.", "You study hard every day, do exercises and finish your homework. You've been doing well.")], 0),
    choice(l("Что значит «节日»?", "What does “节日” mean?"), [l("каждый, разные", "each"), l("праздник", "festival"), l("требование; требовать", "requirement; to require")], 1),
    choice(l("Какое слово значит «новости»?", "Which word means “news”?"), ["街道", "文化", "新闻"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["发", l("отправлять", "to send")], ["上网", l("выходить в интернет", "to surf the Internet")], ["极了", l("чрезвычайно, крайне", "extremely")], ["世界", l("мир", "world")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["举行", l("проводить (мероприятие)", "to hold (an event)")], ["水平", l("уровень", "level, standard")], ["其他", l("остальной, другой", "the rest, other")], ["花", l("тратить", "to spend")]]),
  ],
};
