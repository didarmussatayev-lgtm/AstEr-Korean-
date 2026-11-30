import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 4 · 她总是笑着跟客人说话 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 4,
  emoji: "😊",
  title: l("Она всегда улыбается, разговаривая с гостями (她总是笑着跟客人说话)", "She always smiles when she talks to customers (她总是笑着跟客人说话)"),
  goal: l("Описывать человека и вещи («и …, и …») и говорить о двух действиях одновременно («улыбаясь, отвечает»).", "Describe people and things (\"both … and …\") and talk about two actions at the same time (\"answers smiling\")."),
  texts: [
    {
      scene: l("В классе: фотография с соревнований", "In the classroom"),
      audio: "04-1",
      lines: [
        ["A", "这是你们比赛的照片吗？", "zhè shì nǐ men bǐ sài de zhào piàn ma?", "Это фотография с вашего соревнования?", "Is this a photo of your match?"],
        ["B", "是，这是我们比赛后照的。", "shì, zhè shì wǒ men bǐ sài hòu zhào de.", "Да, мы сфотографировались после соревнования.", "Yes, we took it after the match."],
        ["A", "照得不错，你们都是一个年级的吗？", "zhào dé bù cuò, nǐ men dōu shì yī gè nián jí de ma?", "Хорошо получилось. Вы все из одного класса?", "It's a nice photo. Are you all in the same grade?"],
        ["B", "不是。那个又高又漂亮的女孩儿是二年级的。", "bù shì. nà gè yòu gāo yòu piāo liàng de nǚ hái ér shì èr nián jí de.", "Нет. Вон та высокая и красивая девочка — со второго курса.", "No. That tall, pretty girl is in the second year."],
        ["A", "旁边那个拿着书笑的人是谁？", "páng biān nà gè ná zhe shū xiào de rén shì shuí?", "А кто рядом тот, что держит книгу и смеётся?", "Who is that next to her, smiling and holding a book?"],
        ["B", "那是我！", "nà shì wǒ!", "Это я!", "That's me!"],
      ],
      words: [
        ["比赛", "bǐsài", "соревнование, матч", "match, competition"],
        ["照片", "zhàopiān", "фотография", "photo"],
        ["年级", "niánjí", "класс, курс", "grade, year"],
        ["又", "yòu", "и … и (союз)", "and, both … and"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["比赛", l("соревнование, матч", "match, competition")], ["照片", l("фотография", "photo")], ["年级", l("класс, курс", "grade, year")], ["又", l("и … и (союз)", "and, both … and")]]),
        choice(l("Что значит «年级»?", "What does “年级” mean?"), [l("класс, курс", "grade, year"), l("отвечать", "to answer"), l("добросовестный, серьёзный", "serious, earnest")], 0),
        choice(l("Как переводится: «是，这是我们比赛后照的。»?", "How do you translate: “是，这是我们比赛后照的。”?"), [l("А кто рядом тот, что держит книгу и смеётся?", "Who is that next to her, smiling and holding a book?"), l("Да, мы сфотографировались после соревнования.", "Yes, we took it after the match."), l("Нет. Вон та высокая и красивая девочка — со второго курса.", "No. That tall, pretty girl is in the second year.")], 1),
      ],
    },
    {
      scene: l("В классе: разговор о Сяохун", "In the classroom"),
      audio: "04-2",
      lines: [
        ["A", "你觉得小红怎么样？", "nǐ jué dé xiǎo hóng zěn me yàng?", "Что ты думаешь о Сяохун?", "What do you think of Xiaohong?"],
        ["B", "她又聪明又热情，也很努力。", "tā yòu cōng míng yòu rè qíng, yě hěn nǔ lì.", "Она и умная, и приветливая, и очень старательная.", "She's clever and warm, and works hard."],
        ["A", "我看她总是笑着回答老师的问题。", "wǒ kàn tā zǒng shì xiào zhe huí dá lǎo shī de wèn tí.", "Я вижу, что она всегда отвечает на вопросы учителя с улыбкой.", "I see she always answers the teacher's questions smiling."],
        ["B", "她对每个人都笑，也常常对我笑。", "tā duì měi gè rén dōu xiào, yě cháng cháng duì wǒ xiào.", "Она улыбается всем и часто улыбается мне.", "She smiles at everyone, and often at me too."],
        ["A", "你是不是喜欢她啊？", "nǐ shì bù shì xǐ huān tā a?", "Ты, наверное, влюблён в неё?", "Do you like her?"],
        ["B", "喜欢她的人太多了，你看那些拿着鲜花站在门口的，都是等她的。", "xǐ huān tā de rén tài duō le, nǐ kàn nà xiē ná zhe xiān huā zhàn zài mén kǒu de, dōu shì děng tā de.", "Тех, кому она нравится, слишком много. Посмотри на тех, кто стоит у двери с цветами, — все ждут её.", "Too many people like her. Look at those standing at the door holding flowers — they're all waiting for her."],
      ],
      words: [
        ["聪明", "cōngmíng", "умный", "clever, smart"],
        ["热情", "rèqíng", "приветливый, радушный", "warm, enthusiastic"],
        ["努力", "nǔlì", "старательный, усердный", "hard-working"],
        ["总是", "zǒngshì", "всегда", "always"],
        ["回答", "huídá", "отвечать", "to answer"],
        ["站", "zhàn", "стоять", "to stand"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["聪明", l("умный", "clever, smart")], ["热情", l("приветливый, радушный", "warm, enthusiastic")], ["努力", l("старательный, усердный", "hard-working")], ["总是", l("всегда", "always")]]),
        choice(l("Что значит «总是»?", "What does “总是” mean?"), [l("и … и (союз)", "and, both … and"), l("всегда", "always"), l("приветливый, радушный", "warm, enthusiastic")], 1),
        choice(l("Как переводится: «她又聪明又热情，也很努力。»?", "How do you translate: “她又聪明又热情，也很努力。”?"), [l("Она и умная, и приветливая, и очень старательная.", "She's clever and warm, and works hard."), l("Я немного проголодался. Зайдём в супермаркет и что-нибудь купим.", "I'm a bit hungry. Let's go into the supermarket and buy something."), l("У нас молодых и красивых официанток много.", "We have lots of young, pretty waitresses.")], 0),
      ],
    },
    {
      scene: l("У входа в супермаркет", "At the entrance of a supermarket"),
      audio: "04-3",
      lines: [
        ["A", "我有点儿饿了，我们进超市买点儿东西吧。", "wǒ yǒu diǎn ér è le, wǒ men jìn chāo shì mǎi diǎn ér dōng xī ba.", "Я немного проголодался. Зайдём в супермаркет и что-нибудь купим.", "I'm a bit hungry. Let's go into the supermarket and buy something."],
        ["B", "好啊，这家超市的蛋糕又便宜又好吃，一块只要2.99元。", "hǎo a, zhè jiā chāo shì de dàn gāo yòu biàn yí yòu hǎo chī, yī kuài zhǐ yào 2. 9 9 yuán.", "Хорошо, в этом супермаркете торты и дешёвые, и вкусные: кусок всего 2,99 юаня.", "OK. The cakes in this supermarket are both cheap and tasty — only 2.99 yuan a piece."],
        ["A", "我们买两块，回家吃着蛋糕看电视，怎么样？", "wǒ men mǎi liǎng kuài, huí jiā chī zhe dàn gāo kàn diàn shì, zěn me yàng?", "Купим два куска и дома будем смотреть телевизор и есть торт. Как тебе?", "Let's buy two pieces and eat cake while watching TV at home. What do you think?"],
        ["B", "好啊，我再去买一些喝的。", "hǎo a, wǒ zài qù mǎi yī xiē hē de.", "Хорошо, я схожу ещё куплю что-нибудь попить.", "Good. I'll go and buy something to drink."],
        ["A", "喝着咖啡吃着蛋糕，太好了！", "hē zhe kā fēi chī zhe dàn gāo, tài hǎo le!", "Пить кофе и есть торт — просто замечательно!", "Drinking coffee and eating cake — wonderful!"],
      ],
      words: [
        ["饿", "è", "голодный", "hungry"],
        ["超市", "chāoshì", "супермаркет", "supermarket"],
        ["蛋糕", "dàngāo", "торт, пирожное", "cake"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["饿", l("голодный", "hungry")], ["超市", l("супермаркет", "supermarket")], ["蛋糕", l("торт, пирожное", "cake")]]),
        choice(l("Что значит «超市»?", "What does “超市” mean?"), [l("старательный, усердный", "hard-working"), l("голодный", "hungry"), l("супермаркет", "supermarket")], 2),
        choice(l("Как переводится: «好啊，这家超市的蛋糕又便宜又好吃，一块只要2.99元。»?", "How do you translate: “好啊，这家超市的蛋糕又便宜又好吃，一块只要2.99元。”?"), [l("Она улыбается всем и часто улыбается мне.", "She smiles at everyone, and often at me too."), l("Хорошо, в этом супермаркете торты и дешёвые, и вкусные: кусок всего 2,99 юаня.", "OK. The cakes in this supermarket are both cheap and tasty — only 2.99 yuan a piece."), l("Это фотография с вашего соревнования?", "Is this a photo of your match?")], 1),
      ],
    },
    {
      scene: l("В ресторане", "In a restaurant"),
      audio: "04-4",
      lines: [
        ["A", "您好！您找谁？", "nín hǎo! nín zhǎo shuí?", "Здравствуйте! Кого вы ищете?", "Hello! Who are you looking for?"],
        ["B", "你们这儿是不是有一个又年轻又漂亮的服务员？", "nǐ men zhè ér shì bù shì yǒu yī gè yòu nián qīng yòu piāo liàng de fú wù yuán?", "У вас, кажется, работает одна молодая и красивая официантка?", "Do you have a young and pretty waitress here?"],
        ["A", "我们这儿年轻、漂亮的服务员有很多。", "wǒ men zhè ér nián qīng, piāo liàng de fú wù yuán yǒu hěn duō.", "У нас молодых и красивых официанток много.", "We have lots of young, pretty waitresses."],
        ["B", "她工作又认真又热情。", "tā gōng zuò yòu rèn zhēn yòu rè qíng.", "Она работает и добросовестно, и приветливо.", "She works both conscientiously and warmly."],
        ["A", "您能再说说吗？", "nín néng zài shuō shuō ma?", "Можете рассказать подробнее?", "Can you tell me more?"],
        ["B", "她总是笑着跟客人说话。", "tā zǒng shì xiào zhe gēn kè rén shuō huà.", "Она всегда разговаривает с гостями с улыбкой.", "She always smiles when she talks to customers."],
        ["A", "啊，我知道了，你说的是李小梅吧？", "a, wǒ zhī dào le, nǐ shuō de shì lǐ xiǎo méi ba?", "А, понятно, вы говорите о Ли Сяомэй?", "Ah, I see — you mean Li Xiaomei, don't you?"],
      ],
      words: [
        ["年轻", "niánqīng", "молодой", "young"],
        ["认真", "rènzhēn", "добросовестный, серьёзный", "serious, earnest"],
        ["客人", "kèrén", "гость, клиент", "customer, guest"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["年轻", l("молодой", "young")], ["认真", l("добросовестный, серьёзный", "serious, earnest")], ["客人", l("гость, клиент", "customer, guest")]]),
        choice(l("Что значит «认真»?", "What does “认真” mean?"), [l("умный", "clever, smart"), l("супермаркет", "supermarket"), l("добросовестный, серьёзный", "serious, earnest")], 2),
        choice(l("Как переводится: «你们这儿是不是有一个又年轻又漂亮的服务员？»?", "How do you translate: “你们这儿是不是有一个又年轻又漂亮的服务员？”?"), [l("У вас, кажется, работает одна молодая и красивая официантка?", "Do you have a young and pretty waitress here?"), l("Ты, наверное, влюблён в неё?", "Do you like her?"), l("Купим два куска и дома будем смотреть телевизор и есть торт. Как тебе?", "Let's buy two pieces and eat cake while watching TV at home. What do you think?")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Конструкция «又……又……»", "The structure “又……又……”"),
      blocks: [
        { type: 'p', text: l("«又 Adj₁ 又 Adj₂» описывает два качества одного человека или предмета одновременно: «и …, и …». Например, «又高又漂亮» — высокая и красивая.", "“又 Adj₁ 又 Adj₂” describes two qualities of the same person or thing at once, e.g. “又高又漂亮” — both tall and pretty.") },
        { type: 'examples', items: [
          { ko: "这个西瓜又大又甜。", tr: l("Этот арбуз и большой, и сладкий.", "This watermelon is both big and sweet.") },
          { ko: "外边又黑又冷。", tr: l("На улице и темно, и холодно.", "It's dark and cold outside.") },
          { ko: "服务员又年轻又漂亮。", tr: l("Официантка и молодая, и красивая.", "The waitress is both young and pretty.") },
          { ko: "她工作又认真又热情。", tr: l("Она работает и добросовестно, и приветливо.", "She works both conscientiously and warmly.") },
        ] },
      ],
    },
    {
      title: l("Сопутствующее действие: V₁着 (O₁) + V₂ (O₂)", "The accompanying action: V₁着 + V₂"),
      blocks: [
        { type: 'p', text: l("«V₁着 (O₁) + V₂ (O₂)» показывает два одновременных действия: V₁ — состояние или способ, которым выполняется V₂. «他们站着聊天儿» — «они разговаривают стоя», а не сидя.", "“V₁着 (O₁) + V₂ (O₂)” shows two simultaneous actions: V₁ is the state or manner in which V₂ is done. “他们站着聊天儿” means they chat while standing, not sitting.") },
        { type: 'examples', items: [
          { ko: "弟弟吃着苹果写作业。", tr: l("Брат ест яблоко и делает уроки.", "My younger brother does homework while eating an apple.") },
          { ko: "周先生和周太太坐着看电视。", tr: l("Господин и госпожа Чжоу сидят и смотрят телевизор.", "Mr. and Mrs. Zhou are sitting watching TV.") },
          { ko: "很多人拿着鲜花站在门口。", tr: l("Многие стоят у двери с цветами.", "Many people are standing at the door holding flowers.") },
          { ko: "她总是笑着跟客人说话。", tr: l("Она всегда разговаривает с гостями с улыбкой.", "She always smiles when she talks to customers.") },
        ] },
      ],
    },
    {
      title: l("Запись цен: юань, цзяо, фэнь", "Writing prices: yuan, jiao, fen"),
      blocks: [
        { type: 'p', text: l("2,99 юаня можно записать как «2元9角9分»: 1角 = 0,1 юаня, 1分 = 0,01 юаня.", "2.99 yuan can be written “2元9角9分”: 1角 = 0.1 yuan and 1分 = 0.01 yuan.") },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «蛋糕»?", "What does “蛋糕” mean?"), [l("торт, пирожное", "cake"), l("фотография", "photo"), l("класс, курс", "grade, year")], 0),
    choice(l("Какое слово значит «приветливый, радушный»?", "Which word means “warm, enthusiastic”?"), ["聪明", "热情", "站"], 1),
    choice(l("Как переводится: «您好！您找谁？»?", "How do you translate: “您好！您找谁？”?"), [l("Пить кофе и есть торт — просто замечательно!", "Drinking coffee and eating cake — wonderful!"), l("Здравствуйте! Кого вы ищете?", "Hello! Who are you looking for?"), l("Она улыбается всем и часто улыбается мне.", "She smiles at everyone, and often at me too.")], 1),
    choice(l("Что значит «比赛»?", "What does “比赛” mean?"), [l("соревнование, матч", "match, competition"), l("гость, клиент", "customer, guest"), l("приветливый, радушный", "warm, enthusiastic")], 0),
    tf(l("«聪明» — «класс, курс».", "“聪明” means “grade, year”."), false, l("Нет: 聪明 — умный.", "No: 聪明 means clever, smart.")),
    listen("照片", [l("стоять", "to stand"), l("фотография", "photo"), l("и … и (союз)", "and, both … and")], 1),
    choice(l("Какое слово значит «добросовестный, серьёзный»?", "Which word means “serious, earnest”?"), ["认真", "热情", "回答"], 0),
    choice(l("Как переводится: «她对每个人都笑，也常常对我笑。»?", "How do you translate: “她对每个人都笑，也常常对我笑。”?"), [l("Это я!", "That's me!"), l("Тех, кому она нравится, слишком много. Посмотри на тех, кто стоит у двери с цветами, — все ждут её.", "Too many people like her. Look at those standing at the door holding flowers — they're all waiting for her."), l("Она улыбается всем и часто улыбается мне.", "She smiles at everyone, and often at me too.")], 2),
    choice(l("Что значит «努力»?", "What does “努力” mean?"), [l("соревнование, матч", "match, competition"), l("гость, клиент", "customer, guest"), l("старательный, усердный", "hard-working")], 2),
    choice(l("Какое слово значит «всегда»?", "Which word means “always”?"), ["总是", "蛋糕", "超市"], 0),
    choice(l("Как переводится: «你们这儿是不是有一个又年轻又漂亮的服务员？»?", "How do you translate: “你们这儿是不是有一个又年轻又漂亮的服务员？”?"), [l("У вас, кажется, работает одна молодая и красивая официантка?", "Do you have a young and pretty waitress here?"), l("Купим два куска и дома будем смотреть телевизор и есть торт. Как тебе?", "Let's buy two pieces and eat cake while watching TV at home. What do you think?"), l("Хорошо получилось. Вы все из одного класса?", "It's a nice photo. Are you all in the same grade?")], 0),
    choice(l("Что значит «饿»?", "What does “饿” mean?"), [l("стоять", "to stand"), l("голодный", "hungry"), l("всегда", "always")], 1),
    tf(l("«客人» — «голодный».", "“客人” means “hungry”."), false, l("Нет: 客人 — гость, клиент.", "No: 客人 means customer, guest.")),
    listen("年轻", [l("голодный", "hungry"), l("молодой", "young"), l("стоять", "to stand")], 1),
    choice(l("Какое слово значит «стоять»?", "Which word means “to stand”?"), ["超市", "站", "照片"], 1),
    choice(l("Как переводится: «我有点儿饿了，我们进超市买点儿东西吧。»?", "How do you translate: “我有点儿饿了，我们进超市买点儿东西吧。”?"), [l("Она работает и добросовестно, и приветливо.", "She works both conscientiously and warmly."), l("Нет. Вон та высокая и красивая девочка — со второго курса.", "No. That tall, pretty girl is in the second year."), l("Я немного проголодался. Зайдём в супермаркет и что-нибудь купим.", "I'm a bit hungry. Let's go into the supermarket and buy something.")], 2),
    choice(l("Что значит «回答»?", "What does “回答” mean?"), [l("голодный", "hungry"), l("отвечать", "to answer"), l("торт, пирожное", "cake")], 1),
    choice(l("Какое слово значит «класс, курс»?", "Which word means “grade, year”?"), ["努力", "年级", "热情"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["蛋糕", l("торт, пирожное", "cake")], ["热情", l("приветливый, радушный", "warm, enthusiastic")], ["比赛", l("соревнование, матч", "match, competition")], ["聪明", l("умный", "clever, smart")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["照片", l("фотография", "photo")], ["认真", l("добросовестный, серьёзный", "serious, earnest")], ["努力", l("старательный, усердный", "hard-working")], ["总是", l("всегда", "always")]]),
  ],
};
