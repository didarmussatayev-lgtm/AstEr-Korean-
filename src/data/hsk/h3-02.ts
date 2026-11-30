import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 2 · 他什么时候回来 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 2,
  emoji: "⛰️",
  title: l("Когда он вернётся (他什么时候回来)", "When will he come back (他什么时候回来)"),
  goal: l("Говорить, куда и откуда идут («вверх», «вниз», «пойти туда»), и о двух действиях подряд.", "Talk about direction of movement and two actions in a row."),
  texts: [
    {
      scene: l("По дороге с горы", "On the way going down the mountain"),
      audio: "02-1",
      lines: [
        ["A", "休息一下吧。", "xiū xī yī xià ba.", "Давай немного отдохнём.", "Let's take a rest."],
        ["B", "怎么了？", "zěn me le?", "Что случилось?", "What's the matter?"],
        ["A", "我现在腿也疼，脚也疼。", "wǒ xiàn zài tuǐ yě téng, jiǎo yě téng.", "У меня сейчас и ноги болят, и ступни.", "My legs hurt and my feet hurt too."],
        ["B", "好，那边树多，我们过去坐一下吧。", "hǎo, nà biān shù duō, wǒ men guò qù zuò yī xià ba.", "Хорошо, вон там много деревьев, пойдём туда посидим.", "OK, there are lots of trees over there; let's go and sit for a while."],
        ["A", "上来的时候我怎么没觉得这么累？", "shàng lái de shí hòu wǒ zěn me méi jué dé zhè me lèi?", "Почему, когда мы поднимались, я не чувствовала такой усталости?", "Why didn't I feel this tired on the way up?"],
        ["B", "上山容易下山难，你不知道？", "shàng shān róng yì xià shān nán, nǐ bù zhī dào?", "Подниматься в гору легко, а спускаться трудно. Разве ты не знала?", "Going up the hill is easy, coming down is hard. Didn't you know?"],
      ],
      words: [
        ["腿", "tuǐ", "нога (от бедра до ступни)", "leg"],
        ["疼", "téng", "болеть, болезненный", "hurt, painful"],
        ["脚", "jiǎo", "ступня, нога", "foot"],
        ["树", "shù", "дерево", "tree"],
        ["容易", "róngyì", "лёгкий, легко", "easy"],
        ["难", "nán", "трудный", "difficult"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["腿", l("нога (от бедра до ступни)", "leg")], ["疼", l("болеть, болезненный", "hurt, painful")], ["脚", l("ступня, нога", "foot")], ["树", l("дерево", "tree")]]),
        choice(l("Что значит «树»?", "What does “树” mean?"), [l("болеть, болезненный", "hurt, painful"), l("дерево", "tree"), l("госпожа, жена (замужняя женщина)", "Mrs., madam")], 1),
        choice(l("Как переводится: «怎么了？»?", "How do you translate: “怎么了？”?"), [l("Что случилось?", "What's the matter?"), l("Как вернётся, пусть мне позвонит.", "When he's back, ask him to give me a call."), l("Алло, здравствуйте, скажите, Чжоу Мин на месте?", "Hello, is Zhou Ming there, please?")], 0),
      ],
    },
    {
      scene: l("По телефону", "On the phone"),
      audio: "02-2",
      lines: [
        ["A", "喂，你好，请问周明在吗？", "wèi, nǐ hǎo, qǐng wèn zhōu míng zài ma?", "Алло, здравствуйте, скажите, Чжоу Мин на месте?", "Hello, is Zhou Ming there, please?"],
        ["B", "周经理出去了，不在办公室。", "zhōu jīng lǐ chū qù le, bù zài bàn gōng shì.", "Менеджер Чжоу вышел, его нет в офисе.", "Manager Zhou has gone out. He isn't in the office."],
        ["A", "他去哪儿了？什么时候回来？", "tā qù nǎ ér le? shén me shí hòu huí lái?", "Куда он пошёл? Когда вернётся?", "Where did he go? When will he be back?"],
        ["B", "他出去办事了，下午回来。", "tā chū qù bàn shì le, xià wǔ huí lái.", "Он вышел по делам, вернётся во второй половине дня.", "He's out on business and will be back in the afternoon."],
        ["A", "回来了就让他给我打个电话。", "huí lái le jiù ràng tā gěi wǒ dǎ gè diàn huà.", "Как вернётся, пусть мне позвонит.", "When he's back, ask him to give me a call."],
        ["B", "好的，他到了办公室我就告诉他。", "hǎo de, tā dào le bàn gōng shì wǒ jiù gào sù tā.", "Хорошо, как только он придёт в офис, я ему скажу.", "OK, I'll tell him as soon as he gets to the office."],
      ],
      words: [
        ["太太", "tàitài", "госпожа, жена (замужняя женщина)", "Mrs., madam"],
        ["秘书", "mìshū", "секретарь", "secretary"],
        ["经理", "jīnglǐ", "менеджер, директор", "manager"],
        ["办公室", "bàngōngshì", "офис, кабинет", "office"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["太太", l("госпожа, жена (замужняя женщина)", "Mrs., madam")], ["秘书", l("секретарь", "secretary")], ["经理", l("менеджер, директор", "manager")], ["办公室", l("офис, кабинет", "office")]]),
        choice(l("Что значит «经理»?", "What does “经理” mean?"), [l("зонт", "umbrella"), l("менеджер, директор", "manager"), l("брать, принести", "to take, to fetch")], 1),
        choice(l("Как переводится: «周经理出去了，不在办公室。»?", "How do you translate: “周经理出去了，不在办公室。”?"), [l("Менеджер Чжоу вышел, его нет в офисе.", "Manager Zhou has gone out. He isn't in the office."), l("Посмотри, я такая полная, что же делать?", "Look, I'm so fat. What shall I do?"), l("Хорошо. Я поднимусь вместе с тобой.", "OK. I'll go up with you.")], 0),
      ],
    },
    {
      scene: l("У выхода из здания", "Parting at the exit of the building"),
      audio: "02-3",
      lines: [
        ["A", "雨下得真大。你怎么回去？我送你吧。", "yǔ xià dé zhēn dà. nǐ zěn me huí qù? wǒ sòng nǐ ba.", "Дождь такой сильный. Как ты поедешь домой? Я тебя провожу.", "It's raining so hard. How will you get home? Let me see you off."],
        ["B", "没事，我出去叫辆出租车就行了。", "méi shì, wǒ chū qù jiào liàng chū zū chē jiù xíng le.", "Ничего, я выйду и вызову такси — этого достаточно.", "It's OK, I'll go out and call a taxi."],
        ["A", "那你等等，我上楼去给你拿把伞。", "nà nǐ děng děng, wǒ shàng lóu qù gěi nǐ ná bǎ sǎn.", "Тогда подожди, я поднимусь наверх и принесу тебе зонт.", "Then wait a moment; I'll go upstairs and fetch you an umbrella."],
        ["B", "好的。我跟你一起上去吧。", "hǎo de. wǒ gēn nǐ yī qǐ shàng qù ba.", "Хорошо. Я поднимусь вместе с тобой.", "OK. I'll go up with you."],
        ["A", "你在这儿等吧，我拿了伞就下来。", "nǐ zài zhè ér děng ba, wǒ ná le sǎn jiù xià lái.", "Подожди здесь, я возьму зонт и сразу спущусь.", "Wait here; I'll come down as soon as I get the umbrella."],
      ],
      words: [
        ["辆", "liàng", "счётное слово для машин", "measure word for vehicles"],
        ["楼", "lóu", "здание, этаж", "building"],
        ["拿", "ná", "брать, принести", "to take, to fetch"],
        ["把", "bǎ", "счётное слово для предметов с ручкой", "measure word for things with a handle"],
        ["伞", "sǎn", "зонт", "umbrella"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["辆", l("счётное слово для машин", "measure word for vehicles")], ["楼", l("здание, этаж", "building")], ["拿", l("брать, принести", "to take, to fetch")], ["把", l("счётное слово для предметов с ручкой", "measure word for things with a handle")]]),
        choice(l("Что значит «拿»?", "What does “拿” mean?"), [l("госпожа, жена (замужняя женщина)", "Mrs., madam"), l("худой", "thin"), l("брать, принести", "to take, to fetch")], 2),
        choice(l("Как переводится: «没事，我出去叫辆出租车就行了。»?", "How do you translate: “没事，我出去叫辆出租车就行了。”?"), [l("Ничего, я выйду и вызову такси — этого достаточно.", "It's OK, I'll go out and call a taxi."), l("Что случилось?", "What's the matter?"), l("Тогда подожди, я поднимусь наверх и принесу тебе зонт.", "Then wait a moment; I'll go upstairs and fetch you an umbrella.")], 0),
      ],
    },
    {
      scene: l("Дома", "At home"),
      audio: "02-4",
      lines: [
        ["A", "你看，我这么胖，怎么办呢？", "nǐ kàn, wǒ zhè me pàng, zěn me bàn ne?", "Посмотри, я такая полная, что же делать?", "Look, I'm so fat. What shall I do?"],
        ["B", "你每天晚上吃了饭就睡觉，也不出去走走，能不胖吗？", "nǐ měi tiān wǎn shàng chī le fàn jiù shuì jué, yě bù chū qù zǒu zǒu, néng bù pàng ma?", "Ты каждый вечер после еды сразу ложишься спать и даже не гуляешь. Как тут не потолстеть?", "You go to bed right after dinner every night and never go for a walk. How could you not get fat?"],
        ["A", "其实我每天都运动。", "qí shí wǒ měi tiān dōu yùn dòng.", "Вообще-то я каждый день занимаюсь спортом.", "Actually I exercise every day."],
        ["B", "但是你一点儿也没瘦！你做什么运动了？", "dàn shì nǐ yī diǎn ér yě méi shòu! nǐ zuò shén me yùn dòng le?", "Но ты совсем не похудела! Каким спортом ты занимаешься?", "But you haven't got thinner at all! What exercise do you do?"],
        ["A", "做饭啊。", "zuò fàn a.", "Готовлю еду.", "Cooking!"],
      ],
      words: [
        ["胖", "pàng", "полный, толстый", "fat"],
        ["其实", "qíshí", "на самом деле", "actually"],
        ["瘦", "shòu", "худой", "thin"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["胖", l("полный, толстый", "fat")], ["其实", l("на самом деле", "actually")], ["瘦", l("худой", "thin")]]),
        choice(l("Что значит «其实»?", "What does “其实” mean?"), [l("на самом деле", "actually"), l("секретарь", "secretary"), l("трудный", "difficult")], 0),
        choice(l("Как переводится: «你每天晚上吃了饭就睡觉，也不出去走走，能不胖吗？»?", "How do you translate: “你每天晚上吃了饭就睡觉，也不出去走走，能不胖吗？”?"), [l("Ты каждый вечер после еды сразу ложишься спать и даже не гуляешь. Как тут не потолстеть?", "You go to bed right after dinner every night and never go for a walk. How could you not get fat?"), l("Почему, когда мы поднимались, я не чувствовала такой усталости?", "Why didn't I feel this tired on the way up?"), l("Подожди здесь, я возьму зонт и сразу спущусь.", "Wait here; I'll come down as soon as I get the umbrella.")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Простые дополнения направления", "Simple complements of direction"),
      blocks: [
        { type: 'p', text: l("«Глагол + 来/去» показывает направление действия: «来» — к говорящему, «去» — от говорящего. Чаще всего используются глаголы 上, 下, 进, 出, 回, 过, 起, а также 买, 带, 搬.", "“V + 来/去” shows the direction of an action: “来” towards the speaker, “去” away from the speaker. Common verbs are 上, 下, 进, 出, 回, 过, 起, and also 买, 带, 搬.") },
        { type: 'p', text: l("Если дополнение — место, оно стоит **перед** «来/去». Если дополнение — предмет, оно может стоять и перед, и после «来/去».", "If the object is a place, it goes **before** “来/去”. If it is a thing, it can go before or after “来/去”.") },
        { type: 'examples', items: [
          { ko: "我们在楼上等你呢，你上来吧。", tr: l("Мы ждём тебя наверху, поднимайся.", "We're waiting for you upstairs; come up.") },
          { ko: "那边树多，我们过去坐一下吧。", tr: l("Вон там много деревьев, пойдём туда посидим.", "There are lots of trees over there; let's go and sit.") },
          { ko: "老师进教室来了。", tr: l("Учитель вошёл в класс.", "The teacher has come into the classroom.") },
          { ko: "朋友回家去了。", tr: l("Друг пошёл домой.", "My friend has gone home.") },
          { ko: "明天要带作业来。", tr: l("Завтра нужно принести домашнее задание.", "Bring your homework tomorrow.") },
        ] },
      ],
    },
    {
      title: l("Два действия подряд", "Two actions occurring in succession"),
      blocks: [
        { type: 'p', text: l("«V₁ 了……就 V₂» показывает, что второе действие происходит сразу после первого. Если у предложений разные подлежащие, второе подлежащее ставится перед «就».", "“V₁了…就V₂” shows that the second action follows immediately after the first. If there are two subjects, the second goes right before “就”.") },
        { type: 'examples', items: [
          { ko: "我下了课就吃饭。", tr: l("Закончу урок и сразу иду есть.", "I'll eat as soon as class is over.") },
          { ko: "你每天晚上吃了饭就睡觉。", tr: l("Ты каждый вечер после еды сразу ложишься спать.", "You go to bed right after dinner every night.") },
          { ko: "他到了办公室我就告诉他。", tr: l("Как только он придёт в офис, я ему скажу.", "I'll tell him as soon as he gets to the office.") },
        ] },
      ],
    },
    {
      title: l("Риторический вопрос «能……吗»", "The rhetorical question “能……吗”"),
      blocks: [
        { type: 'p', text: l("«能……吗» может выражать риторический вопрос: если внутри утверждение, смысл — отрицание; если внутри отрицание, смысл — утверждение.", "“能……吗” can form a rhetorical question: a positive form means “no”, a negative form means “yes”.") },
        { type: 'examples', items: [
          { ko: "你不做作业，也不练习，能学好吗？", tr: l("Ты не делаешь уроки и не тренируешься — разве можно хорошо выучить?", "You don't do homework or practise. How could you learn well?") },
          { ko: "你吃了饭就睡觉，也不出去走走，能不胖吗？", tr: l("Ты после еды сразу спишь и не гуляешь — как тут не потолстеть?", "You sleep right after dinner and never go out — how could you not get fat?") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «脚»?", "What does “脚” mean?"), [l("ступня, нога", "foot"), l("полный, толстый", "fat"), l("дерево", "tree")], 0),
    choice(l("Какое слово значит «менеджер, директор»?", "Which word means “manager”?"), ["树", "胖", "经理"], 2),
    choice(l("Как переводится: «好的。我跟你一起上去吧。»?", "How do you translate: “好的。我跟你一起上去吧。”?"), [l("Хорошо. Я поднимусь вместе с тобой.", "OK. I'll go up with you."), l("Что случилось?", "What's the matter?"), l("Подниматься в гору легко, а спускаться трудно. Разве ты не знала?", "Going up the hill is easy, coming down is hard. Didn't you know?")], 0),
    choice(l("Что значит «辆»?", "What does “辆” mean?"), [l("счётное слово для машин", "measure word for vehicles"), l("офис, кабинет", "office"), l("госпожа, жена (замужняя женщина)", "Mrs., madam")], 0),
    tf(l("«腿» — «нога (от бедра до ступни)».", "“腿” means “leg”."), true),
    listen("太太", [l("офис, кабинет", "office"), l("зонт", "umbrella"), l("госпожа, жена (замужняя женщина)", "Mrs., madam")], 2),
    choice(l("Какое слово значит «худой»?", "Which word means “thin”?"), ["经理", "瘦", "办公室"], 1),
    choice(l("Как переводится: «好，那边树多，我们过去坐一下吧。»?", "How do you translate: “好，那边树多，我们过去坐一下吧。”?"), [l("Хорошо. Я поднимусь вместе с тобой.", "OK. I'll go up with you."), l("Готовлю еду.", "Cooking!"), l("Хорошо, вон там много деревьев, пойдём туда посидим.", "OK, there are lots of trees over there; let's go and sit for a while.")], 2),
    choice(l("Что значит «难»?", "What does “难” mean?"), [l("трудный", "difficult"), l("секретарь", "secretary"), l("ступня, нога", "foot")], 0),
    choice(l("Какое слово значит «офис, кабинет»?", "Which word means “office”?"), ["树", "办公室", "瘦"], 1),
    choice(l("Как переводится: «周经理出去了，不在办公室。»?", "How do you translate: “周经理出去了，不在办公室。”?"), [l("Менеджер Чжоу вышел, его нет в офисе.", "Manager Zhou has gone out. He isn't in the office."), l("Вообще-то я каждый день занимаюсь спортом.", "Actually I exercise every day."), l("Подожди здесь, я возьму зонт и сразу спущусь.", "Wait here; I'll come down as soon as I get the umbrella.")], 0),
    choice(l("Что значит «把»?", "What does “把” mean?"), [l("счётное слово для предметов с ручкой", "measure word for things with a handle"), l("офис, кабинет", "office"), l("секретарь", "secretary")], 0),
    tf(l("«胖» — «полный, толстый».", "“胖” means “fat”."), true),
    listen("疼", [l("болеть, болезненный", "hurt, painful"), l("менеджер, директор", "manager"), l("лёгкий, легко", "easy")], 0),
    choice(l("Какое слово значит «брать, принести»?", "Which word means “to take, to fetch”?"), ["把", "拿", "楼"], 1),
    choice(l("Как переводится: «喂，你好，请问周明在吗？»?", "How do you translate: “喂，你好，请问周明在吗？”?"), [l("Алло, здравствуйте, скажите, Чжоу Мин на месте?", "Hello, is Zhou Ming there, please?"), l("Но ты совсем не похудела! Каким спортом ты занимаешься?", "But you haven't got thinner at all! What exercise do you do?"), l("У меня сейчас и ноги болят, и ступни.", "My legs hurt and my feet hurt too.")], 0),
    choice(l("Что значит «伞»?", "What does “伞” mean?"), [l("зонт", "umbrella"), l("худой", "thin"), l("офис, кабинет", "office")], 0),
    choice(l("Какое слово значит «здание, этаж»?", "Which word means “building”?"), ["拿", "辆", "楼"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["脚", l("ступня, нога", "foot")], ["经理", l("менеджер, директор", "manager")], ["辆", l("счётное слово для машин", "measure word for vehicles")], ["腿", l("нога (от бедра до ступни)", "leg")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["太太", l("госпожа, жена (замужняя женщина)", "Mrs., madam")], ["瘦", l("худой", "thin")], ["难", l("трудный", "difficult")], ["办公室", l("офис, кабинет", "office")]]),
  ],
};
