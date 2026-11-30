import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 10 · 数学比历史难多了 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 10,
  emoji: "📚",
  title: l("Математика гораздо труднее истории (数学比历史难多了)", "Maths is much harder than history (数学比历史难多了)"),
  goal: l("Сравнивать предметы («больше на…», «гораздо…», «не так…, как…») и называть приблизительное число.", "Compare things (\"a bit more\", \"much more\", \"not as … as\") and give approximate numbers."),
  texts: [
    {
      scene: l("В классе", "In the classroom"),
      audio: "10-1",
      lines: [
        ["A", "大山，你和马可谁个子高？", "dà shān, nǐ hé mǎ kě shuí gè zi gāo?", "Дашань, кто выше — ты или Марко?", "Dashan, who is taller, you or Marco?"],
        ["B", "马可比我高，我比马可矮一点儿。", "mǎ kě bǐ wǒ gāo, wǒ bǐ mǎ kě ǎi yī diǎn ér.", "Марко выше меня, я немного ниже Марко.", "Marco is taller than me; I'm a bit shorter than Marco."],
        ["A", "那你们谁大？", "nà nǐ men shuí dà?", "А кто из вас старше?", "Then who is older?"],
        ["B", "我比马可大两岁。", "wǒ bǐ mǎ kě dà liǎng suì.", "Я старше Марко на два года.", "I'm two years older than Marco."],
        ["A", "你们谁的汉语说得更好？", "nǐ men shuí de hàn yǔ shuō dé gèng hǎo?", "У кого из вас китайский лучше?", "Whose Chinese is better?"],
        ["B", "马可比我说得好一些，我的汉语没有他好。", "mǎ kě bǐ wǒ shuō dé hǎo yī xiē, wǒ de hàn yǔ méi yǒu tā hǎo.", "Марко говорит чуть лучше меня, мой китайский не так хорош, как у него.", "Marco speaks a bit better than I do; my Chinese isn't as good as his."],
      ],
      words: [
        ["个子", "gèzi", "рост, телосложение", "height, stature"],
        ["矮", "ǎi", "низкий (о росте)", "short"],
      ],
      ex: [
        choice(l("Что значит «矮»?", "What does “矮” mean?"), [l("низкий (о росте)", "short"), l("удобный", "convenient"), l("рост, телосложение", "height, stature")], 0),
        choice(l("Как переводится: «马可比我高，我比马可矮一点儿。»?", "How do you translate: “马可比我高，我比马可矮一点儿。”?"), [l("У кого из вас китайский лучше?", "Whose Chinese is better?"), l("Час-два.", "An hour or two."), l("Марко выше меня, я немного ниже Марко.", "Marco is taller than me; I'm a bit shorter than Marco.")], 2),
      ],
    },
    {
      scene: l("В классе", "In the classroom"),
      audio: "10-2",
      lines: [
        ["A", "我喜欢历史课、体育课，不喜欢数学课。", "wǒ xǐ huān lì shǐ kè, tǐ yù kè, bù xǐ huān shù xué kè.", "Мне нравятся уроки истории и физкультуры, не нравится математика.", "I like history and PE, but not maths."],
        ["B", "为什么？数学也很有意思啊。", "wèi shén me? shù xué yě hěn yǒu yì sī a.", "Почему? Математика тоже очень интересная.", "Why? Maths is very interesting too."],
        ["A", "我觉得数学比历史难多了，我听不懂。", "wǒ jué dé shù xué bǐ lì shǐ nán duō le, wǒ tīng bù dǒng.", "По-моему, математика гораздо труднее истории, я не понимаю.", "I think maths is much harder than history; I don't understand it."],
        ["B", "别担心，我可以帮你。", "bié dān xīn, wǒ kě yǐ bāng nǐ.", "Не волнуйся, я могу тебе помочь.", "Don't worry, I can help you."],
        ["A", "好啊，我们每天学多长时间？", "hǎo a, wǒ men měi tiān xué duō zhǎng shí jiān?", "Хорошо, сколько времени будем заниматься каждый день?", "OK. How long shall we study every day?"],
        ["B", "一两个小时吧。", "yī liǎng gè xiǎo shí ba.", "Час-два.", "An hour or two."],
      ],
      words: [
        ["历史", "lìshǐ", "история", "history"],
        ["体育", "tǐyù", "физкультура, спорт", "PE, sports"],
        ["数学", "shùxué", "математика", "maths"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["历史", l("история", "history")], ["体育", l("физкультура, спорт", "PE, sports")], ["数学", l("математика", "maths")]]),
        choice(l("Что значит «体育»?", "What does “体育” mean?"), [l("физкультура, спорт", "PE, sports"), l("история", "history"), l("окружающая среда, обстановка", "environment")], 0),
        choice(l("Как переводится: «为什么？数学也很有意思啊。»?", "How do you translate: “为什么？数学也很有意思啊。”?"), [l("У кого из вас китайский лучше?", "Whose Chinese is better?"), l("Я старше Марко на два года.", "I'm two years older than Marco."), l("Почему? Математика тоже очень интересная.", "Why? Maths is very interesting too.")], 2),
      ],
    },
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "10-3",
      lines: [
        ["A", "你最近比以前来得早多了，搬家了？", "nǐ zuì jìn bǐ yǐ qián lái dé zǎo duō le, bān jiā le?", "В последнее время ты приходишь гораздо раньше, чем прежде. Переехала?", "You've been coming in much earlier than before lately. Did you move?"],
        ["B", "是啊，你不知道？我上个月就搬家了，走路二十分钟就到。", "shì a, nǐ bù zhī dào? wǒ shàng gè yuè jiù bān jiā le, zǒu lù èr shí fēn zhōng jiù dào.", "Да, ты не знал? Я переехала ещё в прошлом месяце, пешком двадцать минут.", "Yes, didn't you know? I moved last month; it's a twenty-minute walk."],
        ["A", "那很方便啊。", "nà hěn fāng biàn a.", "Тогда очень удобно.", "That's very convenient."],
        ["B", "我还打算买辆自行车，骑车七八分钟就能到。", "wǒ hái dǎ suàn mǎi liàng zì xíng chē, qí chē qī bā fēn zhōng jiù néng dào.", "Я ещё собираюсь купить велосипед, на нём семь-восемь минут.", "I'm also planning to buy a bicycle; it takes seven or eight minutes by bike."],
        ["A", "你不是有一辆吗？", "nǐ bù shì yǒu yī liàng ma?", "Разве у тебя нет одного?", "Don't you already have one?"],
        ["B", "那辆太旧了，要换一辆，很便宜，两三百块钱。", "nà liàng tài jiù le, yào huàn yī liàng, hěn biàn yí, liǎng sān bǎi kuài qián.", "Тот слишком старый, надо поменять. Они недорогие, две-три сотни юаней.", "That one is too old; I need to replace it. They're cheap — two or three hundred yuan."],
      ],
      words: [
        ["方便", "fāngbiàn", "удобный", "convenient"],
        ["自行车", "zìxíngchē", "велосипед", "bicycle"],
        ["骑", "qí", "ехать верхом, ездить (на велосипеде)", "to ride"],
        ["旧", "jiù", "старый, подержанный", "old, used"],
        ["换", "huàn", "менять, заменять", "to change, to substitute"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["方便", l("удобный", "convenient")], ["自行车", l("велосипед", "bicycle")], ["骑", l("ехать верхом, ездить (на велосипеде)", "to ride")], ["旧", l("старый, подержанный", "old, used")]]),
        choice(l("Что значит «骑»?", "What does “骑” mean?"), [l("ехать верхом, ездить (на велосипеде)", "to ride"), l("место", "place"), l("физкультура, спорт", "PE, sports")], 0),
        choice(l("Как переводится: «是啊，你不知道？我上个月就搬家了，走路二十分钟就到。»?", "How do you translate: “是啊，你不知道？我上个月就搬家了，走路二十分钟就到。”?"), [l("Да, ты не знал? Я переехала ещё в прошлом месяце, пешком двадцать минут.", "Yes, didn't you know? I moved last month; it's a twenty-minute walk."), l("У кого из вас китайский лучше?", "Whose Chinese is better?"), l("Та, что в школе, не такая тихая, как за её пределами.", "The one inside the school isn't as quiet as the one outside.")], 0),
      ],
    },
    {
      scene: l("Смотрят квартиру", "Seeing an apartment"),
      audio: "10-4",
      lines: [
        ["A", "这两个地方的房子一样吗？", "zhè liǎng gè dì fāng de fáng zi yī yàng ma?", "Эти квартиры в двух местах одинаковые?", "Are the flats in these two places the same?"],
        ["B", "不一样。您看，学校外边的房子比学校里边的大一些。", "bù yī yàng. nín kàn, xué xiào wài biān de fáng zi bǐ xué xiào lǐ biān de dà yī xiē.", "Нет. Смотрите, квартира за пределами школы немного больше, чем в школе.", "No. Look, the flat outside the school is a bit bigger than the one inside."],
        ["A", "大小没关系，主要是环境，哪个更安静？", "dà xiǎo méi guān xì, zhǔ yào shì huán jìng, nǎ gè gèng ān jìng?", "Размер неважен, главное — окружение. Где тише?", "Size doesn't matter; it's mainly the environment. Which is quieter?"],
        ["B", "学校里边的没有学校外边的那么安静。", "xué xiào lǐ biān de méi yǒu xué xiào wài biān de nà me ān jìng.", "Та, что в школе, не такая тихая, как за её пределами.", "The one inside the school isn't as quiet as the one outside."],
        ["A", "哪个方便一些呢？", "nǎ gè fāng biàn yī xiē ne?", "А где удобнее?", "Which is a bit more convenient?"],
        ["B", "学校里边比学校外边方便，附近有三四个车站。", "xué xiào lǐ biān bǐ xué xiào wài biān fāng biàn, fù jìn yǒu sān sì gè chē zhàn.", "В школе удобнее, чем снаружи: рядом три-четыре остановки.", "Inside the school is more convenient than outside; there are three or four stops nearby."],
      ],
      words: [
        ["地方", "dìfāng", "место", "place"],
        ["中介", "zhōngjiè", "посредник, агент", "intermediary, agent"],
        ["主要", "zhǔyào", "главный, основной", "main"],
        ["环境", "huánjìng", "окружающая среда, обстановка", "environment"],
        ["附近", "fùjìn", "поблизости, окрестности", "nearby, vicinity"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["地方", l("место", "place")], ["中介", l("посредник, агент", "intermediary, agent")], ["主要", l("главный, основной", "main")], ["环境", l("окружающая среда, обстановка", "environment")]]),
        choice(l("Что значит «主要»?", "What does “主要” mean?"), [l("поблизости, окрестности", "nearby, vicinity"), l("главный, основной", "main"), l("окружающая среда, обстановка", "environment")], 1),
        choice(l("Как переводится: «不一样。您看，学校外边的房子比学校里边的大一些。»?", "How do you translate: “不一样。您看，学校外边的房子比学校里边的大一些。”?"), [l("Размер неважен, главное — окружение. Где тише?", "Size doesn't matter; it's mainly the environment. Which is quieter?"), l("Тогда очень удобно.", "That's very convenient."), l("Нет. Смотрите, квартира за пределами школы немного больше, чем в школе.", "No. Look, the flat outside the school is a bit bigger than the one inside.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Сравнение (2): A比B + Adj + 一点儿/一些/得多/多了", "Comparative sentences 2"),
      blocks: [
        { type: 'p', text: l("После прилагательного в предложении с «比» можно поставить «一点儿», «一些» (разница небольшая) или «得多», «多了» (разница большая). Отрицание: «A没有B (这么/那么) + Adj».", "After the adjective in a “比” sentence you can add “一点儿”, “一些” (small difference) or “得多”, “多了” (big difference). Negative: “A没有B (这么/那么) + Adj”.") },
        { type: 'examples', items: [
          { ko: "我今天起得比昨天晚一些。", tr: l("Сегодня я встал немного позже, чем вчера.", "I got up a bit later today than yesterday.") },
          { ko: "今天的作业比昨天多得多。", tr: l("Сегодняшнего задания гораздо больше, чем вчерашнего.", "Today's homework is much more than yesterday's.") },
          { ko: "数学比历史难多了。", tr: l("Математика гораздо труднее истории.", "Maths is much harder than history.") },
          { ko: "咖啡没有茶好喝。", tr: l("Кофе не такой вкусный, как чай.", "Coffee isn't as nice as tea.") },
          { ko: "他没有我这么高。", tr: l("Он не такой высокий, как я.", "He isn't as tall as I am.") },
        ] },
      ],
    },
    {
      title: l("Приблизительные числа (1)", "Expression of approximate numbers (1)"),
      blocks: [
        { type: 'p', text: l("Два соседних числа подряд выражают приблизительное количество: 一两, 两三, 三四, 五六, 七八, 八九.", "Two adjacent numbers used together express an approximate quantity: 一两, 两三, 三四, 五六, 七八, 八九.") },
        { type: 'examples', items: [
          { ko: "我每天学习一两个小时汉语。", tr: l("Я каждый день занимаюсь китайским час-два.", "I study Chinese for an hour or two every day.") },
          { ko: "你都喝了三四杯咖啡了，别再喝了！", tr: l("Ты выпил уже три-четыре чашки кофе, больше не пей!", "You've had three or four cups of coffee already. Don't drink any more!") },
          { ko: "骑车七八分钟就能到。", tr: l("На велосипеде можно доехать за семь-восемь минут.", "It takes only seven or eight minutes by bike.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «自行车»?", "What does “自行车” mean?"), [l("место", "place"), l("низкий (о росте)", "short"), l("велосипед", "bicycle")], 2),
    choice(l("Какое слово значит «физкультура, спорт»?", "Which word means “PE, sports”?"), ["体育", "中介", "环境"], 0),
    choice(l("Как переводится: «别担心，我可以帮你。»?", "How do you translate: “别担心，我可以帮你。”?"), [l("Разве у тебя нет одного?", "Don't you already have one?"), l("Не волнуйся, я могу тебе помочь.", "Don't worry, I can help you."), l("Тот слишком старый, надо поменять. Они недорогие, две-три сотни юаней.", "That one is too old; I need to replace it. They're cheap — two or three hundred yuan.")], 1),
    choice(l("Что значит «旧»?", "What does “旧” mean?"), [l("менять, заменять", "to change, to substitute"), l("старый, подержанный", "old, used"), l("посредник, агент", "intermediary, agent")], 1),
    tf(l("«换» — «велосипед».", "“换” means “bicycle”."), false, l("Нет: 换 — менять, заменять.", "No: 换 means to change, to substitute.")),
    listen("主要", [l("главный, основной", "main"), l("место", "place"), l("поблизости, окрестности", "nearby, vicinity")], 0),
    choice(l("Какое слово значит «окружающая среда, обстановка»?", "Which word means “environment”?"), ["中介", "历史", "环境"], 2),
    choice(l("Как переводится: «我喜欢历史课、体育课，不喜欢数学课。»?", "How do you translate: “我喜欢历史课、体育课，不喜欢数学课。”?"), [l("Марко выше меня, я немного ниже Марко.", "Marco is taller than me; I'm a bit shorter than Marco."), l("Марко говорит чуть лучше меня, мой китайский не так хорош, как у него.", "Marco speaks a bit better than I do; my Chinese isn't as good as his."), l("Мне нравятся уроки истории и физкультуры, не нравится математика.", "I like history and PE, but not maths.")], 2),
    choice(l("Что значит «个子»?", "What does “个子” mean?"), [l("низкий (о росте)", "short"), l("удобный", "convenient"), l("рост, телосложение", "height, stature")], 2),
    choice(l("Какое слово значит «удобный»?", "Which word means “convenient”?"), ["换", "方便", "地方"], 1),
    choice(l("Как переводится: «这两个地方的房子一样吗？»?", "How do you translate: “这两个地方的房子一样吗？”?"), [l("Час-два.", "An hour or two."), l("Марко выше меня, я немного ниже Марко.", "Marco is taller than me; I'm a bit shorter than Marco."), l("Эти квартиры в двух местах одинаковые?", "Are the flats in these two places the same?")], 2),
    choice(l("Что значит «历史»?", "What does “历史” mean?"), [l("история", "history"), l("менять, заменять", "to change, to substitute"), l("физкультура, спорт", "PE, sports")], 0),
    tf(l("«地方» — «место».", "“地方” means “place”."), true),
    listen("骑", [l("велосипед", "bicycle"), l("ехать верхом, ездить (на велосипеде)", "to ride"), l("старый, подержанный", "old, used")], 1),
    choice(l("Какое слово значит «посредник, агент»?", "Which word means “intermediary, agent”?"), ["骑", "主要", "中介"], 2),
    choice(l("Как переводится: «我比马可大两岁。»?", "How do you translate: “我比马可大两岁。”?"), [l("Марко говорит чуть лучше меня, мой китайский не так хорош, как у него.", "Marco speaks a bit better than I do; my Chinese isn't as good as his."), l("Я старше Марко на два года.", "I'm two years older than Marco."), l("В школе удобнее, чем снаружи: рядом три-четыре остановки.", "Inside the school is more convenient than outside; there are three or four stops nearby.")], 1),
    choice(l("Что значит «数学»?", "What does “数学” mean?"), [l("математика", "maths"), l("главный, основной", "main"), l("окружающая среда, обстановка", "environment")], 0),
    choice(l("Какое слово значит «низкий (о росте)»?", "Which word means “short”?"), ["矮", "体育", "中介"], 0),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["自行车", l("велосипед", "bicycle")], ["体育", l("физкультура, спорт", "PE, sports")], ["旧", l("старый, подержанный", "old, used")], ["换", l("менять, заменять", "to change, to substitute")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["主要", l("главный, основной", "main")], ["环境", l("окружающая среда, обстановка", "environment")], ["个子", l("рост, телосложение", "height, stature")], ["方便", l("удобный", "convenient")]]),
  ],
};
