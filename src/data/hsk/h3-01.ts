import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 1 · 周末你有什么打算 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 1,
  emoji: "🗓️",
  title: l("Какие планы на выходные (周末你有什么打算)", "What's your plan for the weekend (周末你有什么打算)"),
  goal: l("Рассказать о планах на выходные и поездку, говорить о подготовке: «уже сделано хорошо», «ни одного», «тогда…».", "Talk about weekend and travel plans and preparation: \"done properly\", \"not even one\", \"in that case…\"."),
  texts: [
    {
      scene: l("Разговор о планах на выходные", "Talking about the plan for the weekend"),
      audio: "01-1",
      lines: [
        ["A", "周末你有什么打算？", "zhōu mò nǐ yǒu shén me dǎ suàn?", "Какие у тебя планы на выходные?", "What are your plans for the weekend?"],
        ["B", "我早就想好了，请你吃饭、看电影、喝咖啡。", "wǒ zǎo jiù xiǎng hǎo le, qǐng nǐ chī fàn, kàn diàn yǐng, hē kā fēi.", "Я давно уже придумал: приглашаю тебя поесть, сходить в кино и выпить кофе.", "I decided long ago: I'll treat you to a meal, a movie and coffee."],
        ["A", "请我？", "qǐng wǒ?", "Меня?", "Me?"],
        ["B", "是啊，我已经找好饭馆了，电影票也买好了。", "shì a, wǒ yǐ jīng zhǎo hǎo fàn guǎn le, diàn yǐng piào yě mǎi hǎo le.", "Да, я уже нашёл ресторан и билеты в кино тоже купил.", "Yes, I've already found a restaurant and bought the movie tickets too."],
        ["A", "我还没想好要不要跟你去呢。", "wǒ hái méi xiǎng hǎo yào bù yào gēn nǐ qù ne.", "А я ещё не решила, идти ли с тобой.", "I haven't decided yet whether to go with you."],
      ],
      words: [
        ["周末", "zhōumò", "выходные", "weekend"],
        ["打算", "dǎsuàn", "план; собираться, намереваться", "plan; to intend"],
        ["啊", "a", "частица в конце фразы (подтверждение, защита своей позиции)", "particle at the end of a sentence (confirmation or defense)"],
        ["跟", "gēn", "с (предлог)", "with"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["周末", l("выходные", "weekend")], ["打算", l("план; собираться, намереваться", "plan; to intend")], ["啊", l("частица в конце фразы (подтверждение, защита своей позиции)", "particle at the end of a sentence (confirmation or defense)")], ["跟", l("с (предлог)", "with")]]),
        choice(l("Что значит «啊»?", "What does “啊” mean?"), [l("хлеб", "bread"), l("частица в конце фразы (подтверждение, защита своей позиции)", "particle at the end of a sentence (confirmation or defense)"), l("брать с собой, привозить", "to take along, to bring")], 1),
        choice(l("Как переводится: «我早就想好了，请你吃饭、看电影、喝咖啡。»?", "How do you translate: “我早就想好了，请你吃饭、看电影、喝咖啡。”?"), [l("Я давно уже придумал: приглашаю тебя поесть, сходить в кино и выпить кофе.", "I decided long ago: I'll treat you to a meal, a movie and coffee."), l("В следующем месяце я еду путешествовать. Ты можешь поехать со мной?", "Next month I'm going travelling. Can you come with me?"), l("Какие у тебя планы на выходные?", "What are your plans for the weekend?")], 0),
      ],
    },
    {
      scene: l("Дома", "At home"),
      audio: "01-2",
      lines: [
        ["A", "你一直玩儿电脑游戏，作业写完了吗？", "nǐ yī zhí wán ér diàn nǎo yóu xì, zuò yè xiě wán le ma?", "Ты всё время играешь в компьютерные игры. Уроки сделал?", "You've been playing computer games all the time. Have you finished your homework?"],
        ["B", "都写完了。", "dōu xiě wán le.", "Всё сделал.", "I've finished all of it."],
        ["A", "明天不是有考试吗？你怎么一点儿也不着急？", "míng tiān bù shì yǒu kǎo shì ma? nǐ zěn me yī diǎn ér yě bù zhe jí?", "Разве завтра не экзамен? Почему ты совсем не волнуешься?", "Isn't there a test tomorrow? Why aren't you worried at all?"],
        ["B", "我早就复习好了。", "wǒ zǎo jiù fù xí hǎo le.", "Я давно уже всё повторил.", "I reviewed long ago."],
        ["A", "那也不能一直玩儿啊。", "nà yě bù néng yī zhí wán ér a.", "Но всё равно нельзя играть всё время.", "Even so, you can't play all the time."],
      ],
      words: [
        ["一直", "yìzhí", "всё время, постоянно", "all the time"],
        ["游戏", "yóuxì", "игра", "game"],
        ["作业", "zuòyè", "домашнее задание", "homework"],
        ["着急", "zháojí", "волноваться, спешить", "worried, anxious"],
        ["复习", "fùxí", "повторять", "to review"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["一直", l("всё время, постоянно", "all the time")], ["游戏", l("игра", "game")], ["作业", l("домашнее задание", "homework")], ["着急", l("волноваться, спешить", "worried, anxious")]]),
        choice(l("Что значит «作业»?", "What does “作业” mean?"), [l("частица в конце фразы (подтверждение, защита своей позиции)", "particle at the end of a sentence (confirmation or defense)"), l("карта", "map"), l("домашнее задание", "homework")], 2),
        choice(l("Как переводится: «都写完了。»?", "How do you translate: “都写完了。”?"), [l("Разве завтра не экзамен? Почему ты совсем не волнуешься?", "Isn't there a test tomorrow? Why aren't you worried at all?"), l("Всё сделал.", "I've finished all of it."), l("Это я приготовил ещё вчера днём.", "I got these ready yesterday afternoon.")], 1),
      ],
    },
    {
      scene: l("Разговор о поездке", "Talking about the travel plan"),
      audio: "01-3",
      lines: [
        ["A", "下个月我去旅游，你能跟我一起去吗？", "xià gè yuè wǒ qù lǚ yóu, nǐ néng gēn wǒ yī qǐ qù ma?", "В следующем месяце я еду путешествовать. Ты можешь поехать со мной?", "Next month I'm going travelling. Can you come with me?"],
        ["B", "我还没想好呢。你觉得哪儿最好玩儿？", "wǒ hái méi xiǎng hǎo ne. nǐ jué dé nǎ ér zuì hǎo wán ér?", "Я ещё не решил. Как думаешь, где интереснее всего?", "I haven't decided yet. Where do you think is the most fun?"],
        ["A", "南方啊，我们去年就是这个时候去的。", "nán fāng a, wǒ men qù nián jiù shì zhè gè shí hòu qù de.", "На юге. Мы в прошлом году ездили как раз в это время.", "The south. We went at just this time last year."],
        ["B", "南方太热了，北方好一些，不冷也不热。", "nán fāng tài rè le, běi fāng hǎo yī xiē, bù lěng yě bù rè.", "На юге слишком жарко, на севере лучше: не холодно и не жарко.", "The south is too hot; the north is better, neither cold nor hot."],
      ],
      words: [
        ["南(方)", "nán(fāng)", "юг, южная часть", "south, southern part"],
        ["北方", "běifāng", "север, северная часть", "north, northern part"],
      ],
      ex: [
        choice(l("Что значит «北方»?", "What does “北方” mean?"), [l("север, северная часть", "north, northern part"), l("хлеб", "bread"), l("выходные", "weekend")], 0),
        choice(l("Как переводится: «我还没想好呢。你觉得哪儿最好玩儿？»?", "How do you translate: “我还没想好呢。你觉得哪儿最好玩儿？”?"), [l("Я ещё не решил. Как думаешь, где интереснее всего?", "I haven't decided yet. Where do you think is the most fun?"), l("А я ещё не решила, идти ли с тобой.", "I haven't decided yet whether to go with you."), l("Телефон, компьютер, карта — ни одного нельзя забыть.", "Phone, computer, map — not one can be missing.")], 0),
      ],
    },
    {
      scene: l("Готовимся к поездке", "Preparing for their trip"),
      audio: "01-4",
      lines: [
        ["A", "水果、面包、茶都准备好了，我们还带什么？", "shuǐ guǒ, miàn bāo, chá dōu zhǔn bèi hǎo le, wǒ men hái dài shén me?", "Фрукты, хлеб и чай уже готовы. Что ещё возьмём?", "Fruit, bread and tea are all ready. What else shall we bring?"],
        ["B", "手机、电脑、地图，一个也不能少。", "shǒu jī, diàn nǎo, dì tú, yī gè yě bù néng shǎo.", "Телефон, компьютер, карта — ни одного нельзя забыть.", "Phone, computer, map — not one can be missing."],
        ["A", "这些我昨天下午就准备好了。", "zhè xiē wǒ zuó tiān xià wǔ jiù zhǔn bèi hǎo le.", "Это я приготовил ещё вчера днём.", "I got these ready yesterday afternoon."],
        ["B", "再多带几件衣服吧。", "zài duō dài jǐ jiàn yī fú ba.", "Возьми ещё несколько вещей из одежды.", "Bring a few more clothes too."],
        ["A", "我们是去旅游，不是搬家，还是少带一些吧。", "wǒ men shì qù lǚ yóu, bù shì bān jiā, hái shì shǎo dài yī xiē ba.", "Мы едем путешествовать, а не переезжать, так что лучше взять поменьше.", "We're going travelling, not moving house, so let's bring less."],
      ],
      words: [
        ["面包", "miànbāo", "хлеб", "bread"],
        ["带", "dài", "брать с собой, привозить", "to take along, to bring"],
        ["地图", "dìtú", "карта", "map"],
        ["搬", "bān", "переносить, переезжать", "to move, to carry"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["面包", l("хлеб", "bread")], ["带", l("брать с собой, привозить", "to take along, to bring")], ["地图", l("карта", "map")], ["搬", l("переносить, переезжать", "to move, to carry")]]),
        choice(l("Что значит «地图»?", "What does “地图” mean?"), [l("карта", "map"), l("волноваться, спешить", "worried, anxious"), l("переносить, переезжать", "to move, to carry")], 0),
        choice(l("Как переводится: «手机、电脑、地图，一个也不能少。»?", "How do you translate: “手机、电脑、地图，一个也不能少。”?"), [l("На юге. Мы в прошлом году ездили как раз в это время.", "The south. We went at just this time last year."), l("Возьми ещё несколько вещей из одежды.", "Bring a few more clothes too."), l("Телефон, компьютер, карта — ни одного нельзя забыть.", "Phone, computer, map — not one can be missing.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Результативное дополнение «好»", "The complement of result “好”"),
      blocks: [
        { type: 'p', text: l("Результативное дополнение «好» стоит после глагола («吃好», «准备好») и показывает, что действие закончено **и результат устраивает**. «我吃完了» — только «я закончил есть», а «我吃好了» — «я закончил и наелся».", "The complement of result “好” follows a verb (“吃好”, “准备好”) and shows that an action is completed **to satisfaction**. “我吃完了” only means “I've finished eating”, while “我吃好了” means “I've finished and enjoyed it”.") },
        { type: 'examples', items: [
          { ko: "饭还没做好，请你等一会儿。", tr: l("Еда ещё не готова, подожди немного.", "The meal isn't ready yet, please wait a while.") },
          { ko: "去旅游的东西准备好了吗？", tr: l("Вещи для поездки уже собраны?", "Is everything for the trip ready?") },
          { ko: "我还没想好要不要跟你去呢。", tr: l("Я ещё не решила, идти ли с тобой.", "I haven't decided whether to go with you.") },
        ] },
      ],
    },
    {
      title: l("Отрицание «一……也/都 + не»", "The negative structure “一……也/都 + 不/没”"),
      blocks: [
        { type: 'p', text: l("«一 + счётное слово + существительное + 也/都 + 不/没 + глагол» означает полное отрицание: «ни одного…». Вместо «一 + счётное слово» можно сказать «一点儿».", "“一 + measure word + noun + 也/都 + 不/没 + verb” expresses complete negation: “not even one…”. “一点儿” can replace “一 + measure word”.") },
        { type: 'examples', items: [
          { ko: "我一个苹果也不想吃。", tr: l("Я не хочу есть ни одного яблока.", "I don't want to eat a single apple.") },
          { ko: "昨天他一件衣服都没买。", tr: l("Вчера он не купил ни одной вещи.", "Yesterday he didn't buy a single piece of clothing.") },
          { ko: "手机、电脑、地图，一个也不能少。", tr: l("Телефон, компьютер, карта — ни одного нельзя забыть.", "Phone, computer, map — not one can be missing.") },
          { ko: "他一点儿也不累。", tr: l("Он совсем не устал.", "He isn't tired at all.") },
        ] },
      ],
    },
    {
      title: l("Союз «那»", "The conjunction “那”"),
      blocks: [
        { type: 'p', text: l("Слово «那» в начале предложения показывает вывод или оценку на основе сказанного: «тогда, в таком случае».", "Used at the start of a sentence, “那” introduces a result or judgment based on what was said: “in that case”.") },
        { type: 'examples', items: [
          { ko: "A：我不想去看电影。B：那我也不去了。", tr: l("А: Я не хочу идти в кино. Б: Тогда и я не пойду.", "A: I don't want to see a movie. B: Then I won't go either.") },
          { ko: "那也不能一直玩儿啊。", tr: l("Но всё равно нельзя играть всё время.", "Even so, you can't play all the time.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «跟»?", "What does “跟” mean?"), [l("с (предлог)", "with"), l("волноваться, спешить", "worried, anxious"), l("карта", "map")], 0),
    choice(l("Какое слово значит «брать с собой, привозить»?", "Which word means “to take along, to bring”?"), ["复习", "啊", "带"], 2),
    choice(l("Как переводится: «下个月我去旅游，你能跟我一起去吗？»?", "How do you translate: “下个月我去旅游，你能跟我一起去吗？”?"), [l("На юге слишком жарко, на севере лучше: не холодно и не жарко.", "The south is too hot; the north is better, neither cold nor hot."), l("Я давно уже всё повторил.", "I reviewed long ago."), l("В следующем месяце я еду путешествовать. Ты можешь поехать со мной?", "Next month I'm going travelling. Can you come with me?")], 2),
    choice(l("Что значит «搬»?", "What does “搬” mean?"), [l("игра", "game"), l("переносить, переезжать", "to move, to carry"), l("хлеб", "bread")], 1),
    tf(l("«着急» — «всё время, постоянно».", "“着急” means “all the time”."), false, l("Нет: 着急 — волноваться, спешить.", "No: 着急 means worried, anxious.")),
    listen("面包", [l("с (предлог)", "with"), l("хлеб", "bread"), l("игра", "game")], 1),
    choice(l("Какое слово значит «всё время, постоянно»?", "Which word means “all the time”?"), ["一直", "游戏", "北方"], 0),
    choice(l("Как переводится: «这些我昨天下午就准备好了。»?", "How do you translate: “这些我昨天下午就准备好了。”?"), [l("Фрукты, хлеб и чай уже готовы. Что ещё возьмём?", "Fruit, bread and tea are all ready. What else shall we bring?"), l("Это я приготовил ещё вчера днём.", "I got these ready yesterday afternoon."), l("Всё сделал.", "I've finished all of it.")], 1),
    choice(l("Что значит «地图»?", "What does “地图” mean?"), [l("карта", "map"), l("волноваться, спешить", "worried, anxious"), l("выходные", "weekend")], 0),
    choice(l("Какое слово значит «юг, южная часть»?", "Which word means “south, southern part”?"), ["着急", "游戏", "南(方)"], 2),
    choice(l("Как переводится: «你一直玩儿电脑游戏，作业写完了吗？»?", "How do you translate: “你一直玩儿电脑游戏，作业写完了吗？”?"), [l("Ты всё время играешь в компьютерные игры. Уроки сделал?", "You've been playing computer games all the time. Have you finished your homework?"), l("Меня?", "Me?"), l("Разве завтра не экзамен? Почему ты совсем не волнуешься?", "Isn't there a test tomorrow? Why aren't you worried at all?")], 0),
    choice(l("Что значит «复习»?", "What does “复习” mean?"), [l("карта", "map"), l("повторять", "to review"), l("волноваться, спешить", "worried, anxious")], 1),
    tf(l("«打算» — «повторять».", "“打算” means “to review”."), false, l("Нет: 打算 — план; собираться, намереваться.", "No: 打算 means plan; to intend.")),
    listen("周末", [l("карта", "map"), l("с (предлог)", "with"), l("выходные", "weekend")], 2),
    choice(l("Какое слово значит «север, северная часть»?", "Which word means “north, northern part”?"), ["一直", "北方", "游戏"], 1),
    choice(l("Как переводится: «手机、电脑、地图，一个也不能少。»?", "How do you translate: “手机、电脑、地图，一个也不能少。”?"), [l("Телефон, компьютер, карта — ни одного нельзя забыть.", "Phone, computer, map — not one can be missing."), l("Я ещё не решил. Как думаешь, где интереснее всего?", "I haven't decided yet. Where do you think is the most fun?"), l("Мы едем путешествовать, а не переезжать, так что лучше взять поменьше.", "We're going travelling, not moving house, so let's bring less.")], 0),
    choice(l("Что значит «作业»?", "What does “作业” mean?"), [l("домашнее задание", "homework"), l("карта", "map"), l("с (предлог)", "with")], 0),
    choice(l("Какое слово значит «частица в конце фразы (подтверждение, защита своей позиции)»?", "Which word means “particle at the end of a sentence (confirmation or defense)”?"), ["啊", "一直", "周末"], 0),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["跟", l("с (предлог)", "with")], ["带", l("брать с собой, привозить", "to take along, to bring")], ["搬", l("переносить, переезжать", "to move, to carry")], ["着急", l("волноваться, спешить", "worried, anxious")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["面包", l("хлеб", "bread")], ["一直", l("всё время, постоянно", "all the time")], ["地图", l("карта", "map")], ["南(方)", l("юг, южная часть", "south, southern part")]]),
  ],
};
