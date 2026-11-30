import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 3 · 桌子上放着很多饮料 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 3,
  emoji: "☁️",
  title: l("На столе стоит много напитков (桌子上放着很多饮料)", "There are many drinks on the table (桌子上放着很多饮料)"),
  goal: l("Выбирать между вариантами («или»), говорить, что где стоит или написано, и предполагать («наверняка»).", "Choose between options (\"or\"), say what is placed or written somewhere, and talk about what is likely."),
  texts: [
    {
      scene: l("У Сяоли дома", "At Xiaoli's home"),
      audio: "03-1",
      lines: [
        ["A", "明天是晴天还是阴天？", "míng tiān shì qíng tiān hái shì yīn tiān?", "Завтра будет ясно или пасмурно?", "Will tomorrow be sunny or overcast?"],
        ["B", "阴天，电视上说多云。怎么了？有事？", "yīn tiān, diàn shì shàng shuō duō yún. zěn me le? yǒu shì?", "Пасмурно, по телевизору сказали — облачно. А что? Есть дело?", "Overcast; the TV says cloudy. Why? Is something up?"],
        ["A", "没事，我们明天要去爬山。", "méi shì, wǒ men míng tiān yào qù pá shān.", "Нет, просто завтра мы собираемся в горы.", "Nothing; we're going to climb a mountain tomorrow."],
        ["B", "爬山的时候要小心点儿。", "pá shān de shí hòu yào xiǎo xīn diǎn ér.", "Будьте осторожнее, когда будете подниматься в гору.", "Be a bit careful when you climb."],
        ["A", "好，你也去吗？", "hǎo, nǐ yě qù ma?", "Хорошо. А ты тоже пойдёшь?", "OK. Are you coming too?"],
        ["B", "我不去，我有事。", "wǒ bù qù, wǒ yǒu shì.", "Я не пойду, у меня дела.", "I'm not going; I have something on."],
      ],
      words: [
        ["还是", "háishì", "или (в вопросе)", "or (in questions)"],
        ["爬山", "páshān", "подниматься в гору, ходить в горы", "to climb a mountain"],
        ["小心", "xiǎoxīn", "осторожный, быть осторожным", "careful"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["还是", l("или (в вопросе)", "or (in questions)")], ["爬山", l("подниматься в гору, ходить в горы", "to climb a mountain")], ["小心", l("осторожный, быть осторожным", "careful")]]),
        choice(l("Что значит «爬山»?", "What does “爬山” mean?"), [l("счётное слово для брюк, юбок и т. п.", "measure word for trousers, skirts, etc."), l("сладкий", "sweet"), l("подниматься в гору, ходить в горы", "to climb a mountain")], 2),
        choice(l("Как переводится: «阴天，电视上说多云。怎么了？有事？»?", "How do you translate: “阴天，电视上说多云。怎么了？有事？”?"), [l("Помнится, у тебя уже есть двое таких брюк.", "I remember you already have two pairs like this."), l("Здесь написано 320 юаней.", "It says 320 yuan here."), l("Пасмурно, по телевизору сказали — облачно. А что? Есть дело?", "Overcast; the TV says cloudy. Why? Is something up?")], 2),
      ],
    },
    {
      scene: l("В торговом центре", "In a mall"),
      audio: "03-2",
      lines: [
        ["A", "你觉得这条裤子怎么样？", "nǐ jué dé zhè tiáo kù zi zěn me yàng?", "Как тебе эти брюки?", "What do you think of these trousers?"],
        ["B", "我记得你已经有两条这样的裤子了。", "wǒ jì dé nǐ yǐ jīng yǒu liǎng tiáo zhè yàng de kù zi le.", "Помнится, у тебя уже есть двое таких брюк.", "I remember you already have two pairs like this."],
        ["A", "那我们再看看别的。", "nà wǒ men zài kàn kàn bié de.", "Тогда посмотрим другие.", "Then let's look at others."],
        ["B", "这件衬衫怎么样？", "zhè jiàn chèn shān zěn me yàng?", "А как тебе эта рубашка?", "How about this shirt?"],
        ["A", "还不错，多少钱？", "hái bù cuò, duō shǎo qián?", "Неплохая. Сколько стоит?", "Not bad. How much is it?"],
        ["B", "这上面写着320元。", "zhè shàng miàn xiě zhe 3 2 0 yuán.", "Здесь написано 320 юаней.", "It says 320 yuan here."],
        ["A", "买一件。", "mǎi yī jiàn.", "Купим одну.", "Let's buy one."],
      ],
      words: [
        ["条", "tiáo", "счётное слово для брюк, юбок и т. п.", "measure word for trousers, skirts, etc."],
        ["裤子", "kùzi", "брюки", "trousers"],
        ["记得", "jìde", "помнить", "to remember"],
        ["衬衫", "chènshān", "рубашка", "shirt"],
        ["元", "yuán", "юань (денежная единица)", "yuan (unit of money)"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["条", l("счётное слово для брюк, юбок и т. п.", "measure word for trousers, skirts, etc.")], ["裤子", l("брюки", "trousers")], ["记得", l("помнить", "to remember")], ["衬衫", l("рубашка", "shirt")]]),
        choice(l("Что значит «记得»?", "What does “记得” mean?"), [l("помнить", "to remember"), l("только, лишь", "only, solely"), l("свежий", "fresh")], 0),
        choice(l("Как переводится: «我记得你已经有两条这样的裤子了。»?", "How do you translate: “我记得你已经有两条这样的裤子了。”?"), [l("Помнится, у тебя уже есть двое таких брюк.", "I remember you already have two pairs like this."), l("Красный, зелёный, цветочный — люблю все.", "Black tea, green tea, scented tea — I like them all."), l("Арбуз. Смотри, здесь написано: «Если арбуз не сладкий — денег не берём».", "Watermelon. Look, it says here “Not sweet, no charge”.")], 0),
      ],
    },
    {
      scene: l("В фруктовом магазине", "In a fruit store"),
      audio: "03-3",
      lines: [
        ["A", "这些水果真新鲜，我们买西瓜还是苹果？", "zhè xiē shuǐ guǒ zhēn xīn xiān, wǒ men mǎi xī guā hái shì píng guǒ?", "Эти фрукты такие свежие. Купим арбуз или яблоки?", "These fruits are so fresh. Shall we buy a watermelon or apples?"],
        ["B", "西瓜吧。你看，这上面写着“西瓜不甜不要钱”。", "xī guā ba. nǐ kàn, zhè shàng miàn xiě zhe\"xī guā bù tián bù yào qián\".", "Арбуз. Смотри, здесь написано: «Если арбуз не сладкий — денег не берём».", "Watermelon. Look, it says here “Not sweet, no charge”."],
        ["A", "那我们买一个大点儿的吧。", "nà wǒ men mǎi yī gè dà diǎn ér de ba.", "Тогда возьмём арбуз побольше.", "Then let's buy a bigger one."],
        ["B", "再买几个苹果。", "zài mǎi jǐ gè píng guǒ.", "И ещё несколько яблок.", "And a few apples too."],
        ["A", "好啊，今天晚上只吃水果不吃饭！", "hǎo a, jīn tiān wǎn shàng zhǐ chī shuǐ guǒ bù chī fàn!", "Хорошо, сегодня вечером будем есть только фрукты и без ужина!", "Fine — tonight we'll eat only fruit and no dinner!"],
      ],
      words: [
        ["新鲜", "xīnxiān", "свежий", "fresh"],
        ["甜", "tián", "сладкий", "sweet"],
        ["只", "zhǐ", "только, лишь", "only, solely"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["新鲜", l("свежий", "fresh")], ["甜", l("сладкий", "sweet")], ["只", l("только, лишь", "only, solely")]]),
        choice(l("Что значит «甜»?", "What does “甜” mean?"), [l("рубашка", "shirt"), l("удобный, приятный, комфортный", "comfortable"), l("сладкий", "sweet")], 2),
        choice(l("Как переводится: «西瓜吧。你看，这上面写着“西瓜不甜不要钱”。»?", "How do you translate: “西瓜吧。你看，这上面写着“西瓜不甜不要钱”。”?"), [l("Эти фрукты такие свежие. Купим арбуз или яблоки?", "These fruits are so fresh. Shall we buy a watermelon or apples?"), l("Арбуз. Смотри, здесь написано: «Если арбуз не сладкий — денег не берём».", "Watermelon. Look, it says here “Not sweet, no charge”."), l("Завтра будет ясно или пасмурно?", "Will tomorrow be sunny or overcast?")], 1),
      ],
    },
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "03-4",
      lines: [
        ["A", "桌子上放着很多饮料，你喝什么？", "zhuō zi shàng fàng zhe hěn duō yǐn liào, nǐ hē shén me?", "На столе много напитков. Что ты будешь пить?", "There are lots of drinks on the table. What will you have?"],
        ["B", "茶或者咖啡都可以。你呢？你喝什么？", "chá huò zhě kā fēi dōu kě yǐ. nǐ ne? nǐ hē shén me?", "Можно чай или кофе. А ты? Что будешь пить?", "Tea or coffee, either is fine. And you? What will you have?"],
        ["A", "我喝茶，茶是我的最爱。天冷了或者工作累了的时候，喝杯热茶会很舒服。", "wǒ hē chá, chá shì wǒ de zuì ài. tiān lěng le huò zhě gōng zuò lèi le de shí hòu, hē bēi rè chá huì hěn shū fú.", "Я буду чай, чай — моя самая большая любовь. Когда холодно или устал от работы, чашка горячего чая очень приятна.", "Tea; tea is my favourite. When it's cold or I'm tired from work, a cup of hot tea feels very comfortable."],
        ["B", "你喜欢喝什么茶？", "nǐ xǐ huān hē shén me chá?", "Какой чай ты любишь?", "What kind of tea do you like?"],
        ["A", "红茶、绿茶、花茶，我都喜欢。", "hóng chá, lǜ chá, huā chá, wǒ dōu xǐ huān.", "Красный, зелёный, цветочный — люблю все.", "Black tea, green tea, scented tea — I like them all."],
      ],
      words: [
        ["放", "fàng", "класть, ставить", "to put, to place"],
        ["饮料", "yǐnliào", "напиток", "drink, beverage"],
        ["或者", "huòzhě", "или (в утверждении)", "or (in statements)"],
        ["舒服", "shūfú", "удобный, приятный, комфортный", "comfortable"],
        ["绿", "lǜ", "зелёный", "green"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["放", l("класть, ставить", "to put, to place")], ["饮料", l("напиток", "drink, beverage")], ["或者", l("или (в утверждении)", "or (in statements)")], ["舒服", l("удобный, приятный, комфортный", "comfortable")]]),
        choice(l("Что значит «或者»?", "What does “或者” mean?"), [l("сладкий", "sweet"), l("или (в утверждении)", "or (in statements)"), l("помнить", "to remember")], 1),
        choice(l("Как переводится: «茶或者咖啡都可以。你呢？你喝什么？»?", "How do you translate: “茶或者咖啡都可以。你呢？你喝什么？”?"), [l("Как тебе эти брюки?", "What do you think of these trousers?"), l("Пасмурно, по телевизору сказали — облачно. А что? Есть дело?", "Overcast; the TV says cloudy. Why? Is something up?"), l("Можно чай или кофе. А ты? Что будешь пить?", "Tea or coffee, either is fine. And you? What will you have?")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("«还是» и «或者»", "Comparison of “还是” and “或者”"),
      blocks: [
        { type: 'p', text: l("И «还是», и «或者» выражают выбор. Обычно «还是» используют в вопросительных предложениях, а «或者» — в повествовательных. Если в предложении есть вопросительная часть («не знаю, … или …»), в ней используется только «还是».", "Both “还是” and “或者” express a choice. “还是” is normally used in questions, “或者” in statements. In a clause that contains a question (“I don't know whether … or …”), only “还是” is possible.") },
        { type: 'examples', items: [
          { ko: "你要喝咖啡还是喝茶？", tr: l("Ты хочешь кофе или чай?", "Do you want coffee or tea?") },
          { ko: "今天晚上吃米饭或者面条都可以。", tr: l("Сегодня вечером можно и рис, и лапшу.", "Tonight rice or noodles are both fine.") },
          { ko: "他的生日是10月还是11月，我不记得了。", tr: l("Его день рождения в октябре или в ноябре — я не помню.", "I can't remember whether his birthday is in October or November.") },
        ] },
      ],
    },
    {
      title: l("Выражение наличия: место + V着 + N", "The expression of existence: place + V着 + N"),
      blocks: [
        { type: 'p', text: l("Конструкция «место + V着 + существительное» говорит, что в каком-то месте что-то есть. Глагол — обычно 放, 写, 坐, 住. Существительное обычно неопределённое («одна книга», «несколько человек»). Отрицание: «место + 没V(着) + N» — без счётного слова.", "“Place + V着 + NP” says that something is somewhere. The verb is often 放, 写, 坐 or 住, and the noun phrase is usually indefinite (“a book”, “several people”). Negative: “place + 没V(着) + N”, with no measure word.") },
        { type: 'examples', items: [
          { ko: "桌子上放着很多饮料。", tr: l("На столе стоит много напитков.", "There are many drinks on the table.") },
          { ko: "上面写着320元。", tr: l("Здесь написано 320 юаней.", "It says 320 yuan on it.") },
          { ko: "我家楼上住着一个老师。", tr: l("Над нами живёт один учитель.", "A teacher lives upstairs from us.") },
        ] },
      ],
    },
    {
      title: l("«会» как предположение", "“会” indicating the possibility"),
      blocks: [
        { type: 'p', text: l("Вспомогательный глагол «会» показывает возможность, обычно в отношении того, что ещё не произошло: «наверняка, будет».", "The auxiliary verb “会” expresses possibility, usually about something that hasn't happened yet: “will probably”.") },
        { type: 'examples', items: [
          { ko: "你穿得那么少，会感冒的。", tr: l("Ты так легко одет — простудишься.", "You're wearing so little; you'll catch a cold.") },
          { ko: "别担心，我会照顾好自己。", tr: l("Не волнуйся, я позабочусь о себе.", "Don't worry, I'll take good care of myself.") },
          { ko: "喝杯热茶会很舒服。", tr: l("Чашка горячего чая будет очень приятной.", "A cup of hot tea will feel very comfortable.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «新鲜»?", "What does “新鲜” mean?"), [l("юань (денежная единица)", "yuan (unit of money)"), l("свежий", "fresh"), l("счётное слово для брюк, юбок и т. п.", "measure word for trousers, skirts, etc.")], 1),
    choice(l("Какое слово значит «осторожный, быть осторожным»?", "Which word means “careful”?"), ["小心", "新鲜", "舒服"], 0),
    choice(l("Как переводится: «那我们买一个大点儿的吧。»?", "How do you translate: “那我们买一个大点儿的吧。”?"), [l("Купим одну.", "Let's buy one."), l("Неплохая. Сколько стоит?", "Not bad. How much is it?"), l("Тогда возьмём арбуз побольше.", "Then let's buy a bigger one.")], 2),
    choice(l("Что значит «还是»?", "What does “还是” mean?"), [l("юань (денежная единица)", "yuan (unit of money)"), l("подниматься в гору, ходить в горы", "to climb a mountain"), l("или (в вопросе)", "or (in questions)")], 2),
    tf(l("«绿» — «зелёный».", "“绿” means “green”."), true),
    listen("爬山", [l("только, лишь", "only, solely"), l("подниматься в гору, ходить в горы", "to climb a mountain"), l("класть, ставить", "to put, to place")], 1),
    choice(l("Какое слово значит «или (в утверждении)»?", "Which word means “or (in statements)”?"), ["记得", "或者", "甜"], 1),
    choice(l("Как переводится: «还不错，多少钱？»?", "How do you translate: “还不错，多少钱？”?"), [l("Арбуз. Смотри, здесь написано: «Если арбуз не сладкий — денег не берём».", "Watermelon. Look, it says here “Not sweet, no charge”."), l("А как тебе эта рубашка?", "How about this shirt?"), l("Неплохая. Сколько стоит?", "Not bad. How much is it?")], 2),
    choice(l("Что значит «饮料»?", "What does “饮料” mean?"), [l("счётное слово для брюк, юбок и т. п.", "measure word for trousers, skirts, etc."), l("напиток", "drink, beverage"), l("юань (денежная единица)", "yuan (unit of money)")], 1),
    choice(l("Какое слово значит «сладкий»?", "Which word means “sweet”?"), ["新鲜", "甜", "还是"], 1),
    choice(l("Как переводится: «我喝茶，茶是我的最爱。天冷了或者工作累了的时候，喝杯热茶会很舒服。»?", "How do you translate: “我喝茶，茶是我的最爱。天冷了或者工作累了的时候，喝杯热茶会很舒服。”?"), [l("Эти фрукты такие свежие. Купим арбуз или яблоки?", "These fruits are so fresh. Shall we buy a watermelon or apples?"), l("На столе много напитков. Что ты будешь пить?", "There are lots of drinks on the table. What will you have?"), l("Я буду чай, чай — моя самая большая любовь. Когда холодно или устал от работы, чашка горячего чая очень приятна.", "Tea; tea is my favourite. When it's cold or I'm tired from work, a cup of hot tea feels very comfortable.")], 2),
    choice(l("Что значит «条»?", "What does “条” mean?"), [l("счётное слово для брюк, юбок и т. п.", "measure word for trousers, skirts, etc."), l("помнить", "to remember"), l("подниматься в гору, ходить в горы", "to climb a mountain")], 0),
    tf(l("«元» — «зелёный».", "“元” means “green”."), false, l("Нет: 元 — юань (денежная единица).", "No: 元 means yuan (unit of money).")),
    listen("裤子", [l("брюки", "trousers"), l("осторожный, быть осторожным", "careful"), l("свежий", "fresh")], 0),
    choice(l("Какое слово значит «только, лишь»?", "Which word means “only, solely”?"), ["只", "条", "元"], 0),
    choice(l("Как переводится: «茶或者咖啡都可以。你呢？你喝什么？»?", "How do you translate: “茶或者咖啡都可以。你呢？你喝什么？”?"), [l("Можно чай или кофе. А ты? Что будешь пить?", "Tea or coffee, either is fine. And you? What will you have?"), l("Тогда посмотрим другие.", "Then let's look at others."), l("Пасмурно, по телевизору сказали — облачно. А что? Есть дело?", "Overcast; the TV says cloudy. Why? Is something up?")], 0),
    choice(l("Что значит «舒服»?", "What does “舒服” mean?"), [l("удобный, приятный, комфортный", "comfortable"), l("подниматься в гору, ходить в горы", "to climb a mountain"), l("сладкий", "sweet")], 0),
    choice(l("Какое слово значит «класть, ставить»?", "Which word means “to put, to place”?"), ["小心", "记得", "放"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["新鲜", l("свежий", "fresh")], ["小心", l("осторожный, быть осторожным", "careful")], ["还是", l("или (в вопросе)", "or (in questions)")], ["绿", l("зелёный", "green")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["爬山", l("подниматься в гору, ходить в горы", "to climb a mountain")], ["或者", l("или (в утверждении)", "or (in statements)")], ["饮料", l("напиток", "drink, beverage")], ["甜", l("сладкий", "sweet")]]),
  ],
};
