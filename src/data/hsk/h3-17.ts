import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 17 · 谁都有办法看好你的“病” (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 17,
  emoji: "🏃",
  title: l("У каждого есть способ вылечить твою «болезнь» (谁都有办法看好你的“病”)", "Everybody is able to cure your \"disease\" (谁都有办法看好你的“病”)"),
  goal: l("Просить отпуск, рассказывать о хобби, говорить о спорте и здоровье; удваивать двусложные глаголы и использовать «谁/什么/哪儿 都…».", "Ask for leave, talk about hobbies, sport and health; reduplicate two-syllable verbs and use \"who/what/where … all\"."),
  texts: [
    {
      scene: l("В компании", "In the company"),
      audio: "17-1",
      lines: [
        ["A", "周经理，下个星期我可以请几天假吗？", "zhōu jīng lǐ, xià gè xīng qī wǒ kě yǐ qǐng jǐ tiān jiǎ ma?", "Менеджер Чжоу, могу я взять на следующей неделе несколько дней отпуска?", "Manager Zhou, can I take a few days off next week?"],
        ["B", "你有什么事？", "nǐ yǒu shén me shì?", "А что у тебя случилось?", "What's it for?"],
        ["A", "我的一个老朋友结婚，我跟他两年没见了。", "wǒ de yī gè lǎo péng yǒu jié hūn, wǒ gēn tā liǎng nián méi jiàn le.", "Женится один мой старый друг, мы с ним не виделись два года.", "An old friend of mine is getting married; I haven't seen him for two years."],
        ["B", "你一共想请几天假？", "nǐ yī gòng xiǎng qǐng jǐ tiān jiǎ?", "Сколько всего дней отпуска ты хочешь?", "How many days' leave do you want in all?"],
        ["A", "三天。", "sān tiān.", "Три дня.", "Three days."],
      ],
      words: [
        ["请假", "qǐngjià", "брать отпуск, отпрашиваться", "to ask for leave"],
        ["一共", "yīgòng", "всего, в общей сложности", "in total"],
      ],
      ex: [
        choice(l("Что значит «一共»?", "What does “一共” mean?"), [l("зима", "winter"), l("всего, в общей сложности", "in total"), l("сытый", "full, having eaten one's fill")], 1),
        choice(l("Как переводится: «你有什么事？»?", "How do you translate: “你有什么事？”?"), [l("А что у тебя случилось?", "What's it for?"), l("Правда? Тогда познакомь нас.", "Really? Then introduce us."), l("Нельзя, теперь он мой муж.", "No way — he's my husband now.")], 0),
      ],
    },
    {
      scene: l("В компании", "In the company"),
      audio: "17-2",
      lines: [
        ["A", "小丽，那个高高的男人是你们公司的吗？你对他了解吗？", "xiǎo lì, nà gè gāo gāo de nán rén shì nǐ men gōng sī de ma? nǐ duì tā le jiě ma?", "Сяоли, тот высокий мужчина из вашей компании? Ты хорошо его знаешь?", "Xiaoli, is that tall man from your company? Do you know him well?"],
        ["B", "我们过去是邻居，后来是大学同学，关系一直很不错。", "wǒ men guò qù shì lín jū, hòu lái shì dà xué tóng xué, guān xì yī zhí hěn bù cuò.", "Раньше мы были соседями, потом однокурсниками, отношения всегда были хорошие.", "We used to be neighbours, and later university classmates; our relationship has always been good."],
        ["A", "他一般喜欢做什么？", "tā yī bān xǐ huān zuò shén me?", "Что он обычно любит делать?", "What does he usually like to do?"],
        ["B", "他有很多爱好，唱歌、画画儿、踢足球，什么都会。", "tā yǒu hěn duō ài hǎo, chàng gē, huà huà ér, tī zú qiú, shén me dōu huì.", "У него много увлечений: петь, рисовать, играть в футбол — он умеет всё.", "He has many hobbies — singing, drawing, football — he can do everything."],
        ["A", "真的？那你介绍我们认识认识吧。", "zhēn de? nà nǐ jiè shào wǒ men rèn shí rèn shí ba.", "Правда? Тогда познакомь нас.", "Really? Then introduce us."],
        ["B", "不行，现在他是我丈夫。", "bù xíng, xiàn zài tā shì wǒ zhàng fū.", "Нельзя, теперь он мой муж.", "No way — he's my husband now."],
      ],
      words: [
        ["邻居", "línjū", "сосед", "neighbour"],
        ["后来", "hòulái", "потом, позднее", "later, afterwards"],
        ["爱好", "àihào", "увлечение, хобби", "hobby, interest"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["邻居", l("сосед", "neighbour")], ["后来", l("потом, позднее", "later, afterwards")], ["爱好", l("увлечение, хобби", "hobby, interest")]]),
        choice(l("Что значит «后来»?", "What does “后来” mean?"), [l("потом, позднее", "later, afterwards"), l("способ, метод", "way, approach"), l("зима", "winter")], 0),
        choice(l("Как переводится: «我们过去是邻居，后来是大学同学，关系一直很不错。»?", "How do you translate: “我们过去是邻居，后来是大学同学，关系一直很不错。”?"), [l("Если вы давно не ходили в горы или не плавали, после недолгой тренировки обязательно отдохните. И помните: когда после занятий хочется пить, не пейте сразу.", "If you haven't climbed or swum for a long time, be sure to rest after a short while. Also remember not to drink water right away when you're thirsty after exercising."), l("Раньше мы были соседями, потом однокурсниками, отношения всегда были хорошие.", "We used to be neighbours, and later university classmates; our relationship has always been good."), l("Женится один мой старый друг, мы с ним не виделись два года.", "An old friend of mine is getting married; I haven't seen him for two years.")], 1),
      ],
    },
    {
      scene: l("Дома", "At home"),
      audio: "17-3",
      lines: [
        ["A", "最近我觉得哪儿都不舒服，你带我去医院检查检查吧。", "zuì jìn wǒ jué dé nǎ ér dōu bù shū fú, nǐ dài wǒ qù yī yuàn jiǎn chá jiǎn chá ba.", "В последнее время мне нигде нехорошо. Отведи меня в больницу на обследование.", "Lately I feel unwell everywhere. Take me to the hospital for a check-up."],
        ["B", "不用去医院，谁都有办法看好你的“病”。我问你，你多久没运动了？", "bù yòng qù yī yuàn, shuí dōu yǒu bàn fǎ kàn hǎo nǐ de\"bìng\". wǒ wèn nǐ, nǐ duō jiǔ méi yùn dòng le?", "В больницу не нужно, любой знает, как вылечить твою «болезнь». Скажи, как давно ты не занималась спортом?", "No need for the hospital; anyone can cure your “disease”. Tell me, how long is it since you exercised?"],
        ["A", "我三年没运动了。", "wǒ sān nián méi yùn dòng le.", "Я не занималась уже три года.", "I haven't exercised for three years."],
        ["B", "谁都知道运动对身体好。但是你吃饱了就睡。", "shuí dōu zhī dào yùn dòng duì shēn tǐ hǎo. dàn shì nǐ chī bǎo le jiù shuì.", "Все знают, что спорт полезен. А ты как наешься — сразу спать.", "Everybody knows exercise is good for you. But you go to sleep as soon as you've eaten your fill."],
        ["A", "为了健康，我真应该多锻炼锻炼了。从明天起，我决定每天去长跑。", "wèi le jiàn kāng, wǒ zhēn yīng gāi duō duàn liàn duàn liàn le. cóng míng tiān qǐ, wǒ jué dìng měi tiān qù zhǎng pǎo.", "Ради здоровья мне и правда стоит побольше тренироваться. С завтрашнего дня решила каждый день бегать.", "For the sake of my health I really should exercise more. From tomorrow I've decided to go for a long run every day."],
      ],
      words: [
        ["办法", "bànfǎ", "способ, метод", "way, approach"],
        ["饱", "bǎo", "сытый", "full, having eaten one's fill"],
        ["为了", "wèile", "ради, для того чтобы", "for the sake of"],
        ["决定", "juédìng", "решать; решение", "to decide"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["办法", l("способ, метод", "way, approach")], ["饱", l("сытый", "full, having eaten one's fill")], ["为了", l("ради, для того чтобы", "for the sake of")], ["决定", l("решать; решение", "to decide")]]),
        choice(l("Что значит «为了»?", "What does “为了” mean?"), [l("ради, для того чтобы", "for the sake of"), l("брать отпуск, отпрашиваться", "to ask for leave"), l("всего, в общей сложности", "in total")], 0),
        choice(l("Как переводится: «不用去医院，谁都有办法看好你的“病”。我问你，你多久没运动了？»?", "How do you translate: “不用去医院，谁都有办法看好你的“病”。我问你，你多久没运动了？”?"), [l("Сколько всего дней отпуска ты хочешь?", "How many days' leave do you want in all?"), l("В больницу не нужно, любой знает, как вылечить твою «болезнь». Скажи, как давно ты не занималась спортом?", "No need for the hospital; anyone can cure your “disease”. Tell me, how long is it since you exercised?"), l("Раньше мы были соседями, потом однокурсниками, отношения всегда были хорошие.", "We used to be neighbours, and later university classmates; our relationship has always been good.")], 1),
      ],
    },
    {
      scene: l("Читаем: как заниматься спортом", "Reading: how to exercise"),
      audio: "17-4",
      lines: [
        ["A", "“运动很重要”这句话谁都懂。但是你知道怎么运动吗？", "\"yùn dòng hěn zhòng yào\"zhè jù huà shuí dōu dǒng. dàn shì nǐ zhī dào zěn me yùn dòng ma?", "Фразу «спорт очень важен» понимает каждый. Но знаете ли вы, как заниматься?", "Everyone understands “exercise is important”. But do you know how to exercise?"],
        ["A", "第一，要选择“对”的时间。一般来说，早上9点是最好的时间，冬天要再晚一些。", "dì yī, yào xuǎn zé\"duì\"de shí jiān. yī bān lái shuō, zǎo shàng 9 diǎn shì zuì hǎo de shí jiān, dōng tiān yào zài wǎn yī xiē.", "Во-первых, выберите «правильное» время. Обычно лучшее время — 9 утра, зимой ещё чуть позже.", "First, choose the “right” time. Generally 9 a.m. is the best time; in winter it should be a bit later."],
        ["A", "第二，要选择“对”的地点，公园、山上、游泳馆，这些地方都可以运动。", "dì èr, yào xuǎn zé\"duì\"de dì diǎn, gōng yuán, shān shàng, yóu yǒng guǎn, zhè xiē dì fāng dōu kě yǐ yùn dòng.", "Во-вторых, выберите «правильное» место: парк, горы, бассейн — везде можно заниматься.", "Second, choose the “right” place: a park, a mountain or a swimming pool are all fine."],
        ["A", "第三，必须要根据自己的健康情况运动。", "dì sān, bì xū yào gēn jù zì jǐ de jiàn kāng qíng kuàng yùn dòng.", "В-третьих, заниматься нужно обязательно с учётом состояния здоровья.", "Third, you must exercise according to your own health."],
        ["A", "如果你很久没爬山或者游泳了，运动一会儿就一定要休息休息。还要记得，刚运动完口渴的时候，不要马上喝水。", "rú guǒ nǐ hěn jiǔ méi pá shān huò zhě yóu yǒng le, yùn dòng yī huì ér jiù yī dìng yào xiū xī xiū xī. hái yào jì dé, gāng yùn dòng wán kǒu kě de shí hòu, bù yào mǎ shàng hē shuǐ.", "Если вы давно не ходили в горы или не плавали, после недолгой тренировки обязательно отдохните. И помните: когда после занятий хочется пить, не пейте сразу.", "If you haven't climbed or swum for a long time, be sure to rest after a short while. Also remember not to drink water right away when you're thirsty after exercising."],
      ],
      words: [
        ["选择", "xuǎnzé", "выбирать; выбор", "to choose"],
        ["冬(天)", "dōng(tiān)", "зима", "winter"],
        ["必须", "bìxū", "должен, обязательно", "must"],
        ["根据", "gēnjù", "согласно, на основании", "according to, based on"],
        ["情况", "qíngkuàng", "ситуация, состояние", "condition, situation"],
        ["口", "kǒu", "рот", "mouth"],
        ["渴", "kě", "хотеть пить, жаждущий", "thirsty"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["选择", l("выбирать; выбор", "to choose")], ["冬(天)", l("зима", "winter")], ["必须", l("должен, обязательно", "must")], ["根据", l("согласно, на основании", "according to, based on")]]),
        choice(l("Что значит «根据»?", "What does “根据” mean?"), [l("согласно, на основании", "according to, based on"), l("увлечение, хобби", "hobby, interest"), l("способ, метод", "way, approach")], 0),
        choice(l("Как переводится: «第一，要选择“对”的时间。一般来说，早上9点是最好的时间，冬天要再晚一些。»?", "How do you translate: “第一，要选择“对”的时间。一般来说，早上9点是最好的时间，冬天要再晚一些。”?"), [l("В последнее время мне нигде нехорошо. Отведи меня в больницу на обследование.", "Lately I feel unwell everywhere. Take me to the hospital for a check-up."), l("Нельзя, теперь он мой муж.", "No way — he's my husband now."), l("Во-первых, выберите «правильное» время. Обычно лучшее время — 9 утра, зимой ещё чуть позже.", "First, choose the “right” time. Generally 9 a.m. is the best time; in winter it should be a bit later.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Удвоение двусложных глаголов", "Reduplication of disyllabic verbs"),
      blocks: [
        { type: 'p', text: l("Двусложный глагол удваивают по схеме «ABAB»: «休息休息». Это означает короткое действие или попытку.", "A two-syllable verb is reduplicated as “ABAB”, e.g. “休息休息”, to show a short action or an attempt.") },
        { type: 'examples', items: [
          { ko: "他是谁？你介绍我们认识认识吧。", tr: l("Кто он? Познакомь нас.", "Who is he? Introduce us to each other.") },
          { ko: "这是本新书，你学习学习吧。", tr: l("Это новая книга, поизучай её.", "This is a new book; study it a bit.") },
          { ko: "我真应该多锻炼锻炼了。", tr: l("Мне правда надо побольше тренироваться.", "I really should exercise more.") },
        ] },
      ],
    },
    {
      title: l("Гибкое использование вопросительных слов (3)", "Flexible use of interrogative pronouns (3)"),
      blocks: [
        { type: 'p', text: l("Вопросительные слова 谁, 什么, 怎么, 哪儿 могут обозначать «каждый из группы», без исключения: «все», «всё», «как угодно», «везде».", "Interrogative pronouns such as 谁, 什么, 怎么 and 哪儿 can refer to every member of a group without exception: “everyone”, “everything”, “any way”, “everywhere”.") },
        { type: 'examples', items: [
          { ko: "谁都喜欢小丽。", tr: l("Все любят Сяоли.", "Everybody likes Xiaoli.") },
          { ko: "小刚什么都喜欢吃。", tr: l("Сяоган любит есть всё.", "Xiaogang likes to eat everything.") },
          { ko: "我们怎么去公园都可以。", tr: l("Как мы пойдём в парк — не важно.", "It doesn't matter how we get to the park.") },
          { ko: "最近我觉得哪儿都不舒服。", tr: l("В последнее время мне нигде нехорошо.", "Lately I feel unwell everywhere.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «渴»?", "What does “渴” mean?"), [l("хотеть пить, жаждущий", "thirsty"), l("должен, обязательно", "must"), l("способ, метод", "way, approach")], 0),
    choice(l("Какое слово значит «рот»?", "Which word means “mouth”?"), ["口", "冬(天)", "办法"], 0),
    choice(l("Как переводится: «他一般喜欢做什么？»?", "How do you translate: “他一般喜欢做什么？”?"), [l("Все знают, что спорт полезен. А ты как наешься — сразу спать.", "Everybody knows exercise is good for you. But you go to sleep as soon as you've eaten your fill."), l("В-третьих, заниматься нужно обязательно с учётом состояния здоровья.", "Third, you must exercise according to your own health."), l("Что он обычно любит делать?", "What does he usually like to do?")], 2),
    choice(l("Что значит «办法»?", "What does “办法” mean?"), [l("зима", "winter"), l("способ, метод", "way, approach"), l("сытый", "full, having eaten one's fill")], 1),
    tf(l("«爱好» — «увлечение, хобби».", "“爱好” means “hobby, interest”."), true),
    listen("为了", [l("ради, для того чтобы", "for the sake of"), l("ситуация, состояние", "condition, situation"), l("увлечение, хобби", "hobby, interest")], 0),
    choice(l("Какое слово значит «потом, позднее»?", "Which word means “later, afterwards”?"), ["后来", "根据", "必须"], 0),
    choice(l("Как переводится: «真的？那你介绍我们认识认识吧。»?", "How do you translate: “真的？那你介绍我们认识认识吧。”?"), [l("А что у тебя случилось?", "What's it for?"), l("Правда? Тогда познакомь нас.", "Really? Then introduce us."), l("Что он обычно любит делать?", "What does he usually like to do?")], 1),
    choice(l("Что значит «请假»?", "What does “请假” mean?"), [l("должен, обязательно", "must"), l("зима", "winter"), l("брать отпуск, отпрашиваться", "to ask for leave")], 2),
    choice(l("Какое слово значит «всего, в общей сложности»?", "Which word means “in total”?"), ["办法", "情况", "一共"], 2),
    choice(l("Как переводится: «你有什么事？»?", "How do you translate: “你有什么事？”?"), [l("А что у тебя случилось?", "What's it for?"), l("Во-первых, выберите «правильное» время. Обычно лучшее время — 9 утра, зимой ещё чуть позже.", "First, choose the “right” time. Generally 9 a.m. is the best time; in winter it should be a bit later."), l("Если вы давно не ходили в горы или не плавали, после недолгой тренировки обязательно отдохните. И помните: когда после занятий хочется пить, не пейте сразу.", "If you haven't climbed or swum for a long time, be sure to rest after a short while. Also remember not to drink water right away when you're thirsty after exercising.")], 0),
    choice(l("Что значит «饱»?", "What does “饱” mean?"), [l("брать отпуск, отпрашиваться", "to ask for leave"), l("потом, позднее", "later, afterwards"), l("сытый", "full, having eaten one's fill")], 2),
    tf(l("«情况» — «ситуация, состояние».", "“情况” means “condition, situation”."), true),
    listen("冬(天)", [l("рот", "mouth"), l("зима", "winter"), l("брать отпуск, отпрашиваться", "to ask for leave")], 1),
    choice(l("Какое слово значит «решать; решение»?", "Which word means “to decide”?"), ["饱", "一共", "决定"], 2),
    choice(l("Как переводится: «我三年没运动了。»?", "How do you translate: “我三年没运动了。”?"), [l("Все знают, что спорт полезен. А ты как наешься — сразу спать.", "Everybody knows exercise is good for you. But you go to sleep as soon as you've eaten your fill."), l("Я не занималась уже три года.", "I haven't exercised for three years."), l("Нельзя, теперь он мой муж.", "No way — he's my husband now.")], 1),
    choice(l("Что значит «根据»?", "What does “根据” mean?"), [l("согласно, на основании", "according to, based on"), l("зима", "winter"), l("выбирать; выбор", "to choose")], 0),
    choice(l("Какое слово значит «должен, обязательно»?", "Which word means “must”?"), ["邻居", "必须", "渴"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["渴", l("хотеть пить, жаждущий", "thirsty")], ["口", l("рот", "mouth")], ["办法", l("способ, метод", "way, approach")], ["爱好", l("увлечение, хобби", "hobby, interest")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["为了", l("ради, для того чтобы", "for the sake of")], ["后来", l("потом, позднее", "later, afterwards")], ["请假", l("брать отпуск, отпрашиваться", "to ask for leave")], ["一共", l("всего, в общей сложности", "in total")]]),
  ],
};
