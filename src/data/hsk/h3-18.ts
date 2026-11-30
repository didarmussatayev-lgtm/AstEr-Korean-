import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 18 · 我相信他们会同意的 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 18,
  emoji: "🤝",
  title: l("Я верю, что они согласятся (我相信他们会同意的)", "I believe they'll agree (我相信他们会同意的)"),
  goal: l("Говорить об условиях («только бы… — тогда…»), о теме («о…», «касательно…») и о своих ожиданиях.", "Talk about conditions (\"as long as… then…\"), topics (\"about…\") and expectations."),
  texts: [
    {
      scene: l("По телефону", "On the phone"),
      audio: "18-1",
      lines: [
        ["A", "老周，我打算买房子了，想向你借点儿钱。", "lǎo zhōu, wǒ dǎ suàn mǎi fáng zi le, xiǎng xiàng nǐ jiè diǎn ér qián.", "Лао Чжоу, я собираюсь купить квартиру и хочу занять у тебя немного денег.", "Lao Zhou, I'm planning to buy a flat and would like to borrow some money from you."],
        ["B", "没问题，只要我有，就一定会借给你的。还差多少？", "méi wèn tí, zhǐ yào wǒ yǒu, jiù yī dìng huì jiè gěi nǐ de. hái chà duō shǎo?", "Без проблем, если у меня есть, обязательно одолжу. Сколько ещё не хватает?", "No problem. As long as I have it, I'll certainly lend it to you. How much are you short?"],
        ["A", "还差5万块钱。", "hái chà 5 wàn kuài qián.", "Не хватает ещё 50 тысяч юаней.", "Another 50,000 yuan."],
        ["B", "好，钱下午打给你。你打算在哪儿买房？", "hǎo, qián xià wǔ dǎ gěi nǐ. nǐ dǎ suàn zài nǎ ér mǎi fáng?", "Хорошо, деньги переведу тебе днём. Где собираешься покупать?", "OK, I'll transfer it to you this afternoon. Where do you plan to buy?"],
        ["A", "就在我们医院前面。", "jiù zài wǒ men yī yuàn qián miàn.", "Прямо перед нашей больницей.", "Right in front of our hospital."],
        ["B", "那你以后去医院就方便了。", "nà nǐ yǐ hòu qù yī yuàn jiù fāng biàn le.", "Тогда тебе потом будет удобно ходить в больницу.", "Then it'll be convenient for you to get to the hospital."],
      ],
      words: [
        ["向", "xiàng", "к, у (предлог направления)", "towards"],
        ["万", "wàn", "десять тысяч", "ten thousand"],
      ],
      ex: [
        choice(l("Что значит «万»?", "What does “万” mean?"), [l("страна, государство", "country"), l("соглашаться", "to agree"), l("десять тысяч", "ten thousand")], 2),
        choice(l("Как переводится: «没问题，只要我有，就一定会借给你的。还差多少？»?", "How do you translate: “没问题，只要我有，就一定会借给你的。还差多少？”?"), [l("Животные, как и дети, нуждаются в уходе. Если купим, кто будет за ней ухаживать?", "Animals, like children, need looking after. If we take it home, who'll look after it?"), l("Без проблем, если у меня есть, обязательно одолжу. Сколько ещё не хватает?", "No problem. As long as I have it, I'll certainly lend it to you. How much are you short?"), l("Только купи, и я смогу хорошо за ней ухаживать.", "As long as you buy it for me, I'll be able to look after it well.")], 1),
      ],
    },
    {
      scene: l("В магазине", "In a store"),
      audio: "18-2",
      lines: [
        ["A", "妈妈，你看那只狗多可爱，眼睛大大的，嘴小小的，我们买回去吧。", "mā mā, nǐ kàn nà zhǐ gǒu duō kě ài, yǎn jīng dà dà de, zuǐ xiǎo xiǎo de, wǒ men mǎi huí qù ba.", "Мама, смотри, какая милая собачка: глаза большие, ротик маленький. Давай купим её.", "Mum, look how cute that dog is — big eyes and a little mouth. Let's buy it."],
        ["B", "动物和小孩儿一样，都需要人照顾。买回家去，谁照顾它啊？", "dòng wù hé xiǎo hái ér yī yàng, dōu xū yào rén zhào gù. mǎi huí jiā qù, shuí zhào gù tā a?", "Животные, как и дети, нуждаются в уходе. Если купим, кто будет за ней ухаживать?", "Animals, like children, need looking after. If we take it home, who'll look after it?"],
        ["A", "我照顾啊。", "wǒ zhào gù a.", "Я буду ухаживать.", "I will."],
        ["B", "这段时间你自己的衣服都没洗，你能照顾好它吗？", "zhè duàn shí jiān nǐ zì jǐ de yī fú dōu méi xǐ, nǐ néng zhào gù hǎo tā ma?", "В последнее время ты даже собственную одежду не стираешь. Сможешь ли ты ухаживать за ней как следует?", "You haven't even washed your own clothes recently. Can you look after it properly?"],
        ["A", "只要你给我买，我就能照顾好它。", "zhǐ yào nǐ gěi wǒ mǎi, wǒ jiù néng zhào gù hǎo tā.", "Только купи, и я смогу хорошо за ней ухаживать.", "As long as you buy it for me, I'll be able to look after it well."],
      ],
      words: [
        ["只", "zhǐ", "счётное слово для некоторых животных", "measure word for certain animals"],
        ["嘴", "zuǐ", "рот, губы", "mouth"],
        ["动物", "dòngwù", "животное", "animal"],
        ["段", "duàn", "период, отрезок (счётное слово)", "section, period"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["只", l("счётное слово для некоторых животных", "measure word for certain animals")], ["嘴", l("рот, губы", "mouth")], ["动物", l("животное", "animal")], ["段", l("период, отрезок (счётное слово)", "section, period")]]),
        choice(l("Что значит «动物»?", "What does “动物” mean?"), [l("соглашаться", "to agree"), l("страна, государство", "country"), l("животное", "animal")], 2),
        choice(l("Как переводится: «动物和小孩儿一样，都需要人照顾。买回家去，谁照顾它啊？»?", "How do you translate: “动物和小孩儿一样，都需要人照顾。买回家去，谁照顾它啊？”?"), [l("В последнее время ты даже собственную одежду не стираешь. Сможешь ли ты ухаживать за ней как следует?", "You haven't even washed your own clothes recently. Can you look after it properly?"), l("в одних странах имя пишется перед фамилией, в других — после,", "in some countries the given name goes before the family name, in others after it,"), l("Животные, как и дети, нуждаются в уходе. Если купим, кто будет за ней ухаживать?", "Animals, like children, need looking after. If we take it home, who'll look after it?")], 2),
      ],
    },
    {
      scene: l("В компании", "In the company"),
      audio: "18-3",
      lines: [
        ["A", "说说你为什么选择来我们公司工作。", "shuō shuō nǐ wèi shén me xuǎn zé lái wǒ men gōng sī gōng zuò.", "Расскажите, почему вы выбрали работу в нашей компании.", "Tell me why you chose to work at our company."],
        ["B", "贵公司不但很有名，而且工作环境好。", "guì gōng sī bù dàn hěn yǒu míng, ér qiě gōng zuò huán jìng hǎo.", "Ваша компания не только очень известна, но и условия работы хорошие.", "Your company is not only very famous but also has a good working environment."],
        ["A", "做这个工作有点儿累，需要经常去外地。你家人同意吗？", "zuò zhè gè gōng zuò yǒu diǎn ér lèi, xū yào jīng cháng qù wài dì. nǐ jiā rén tóng yì ma?", "Эта работа довольно утомительна, часто нужно ездить в другие города. Ваша семья согласна?", "This job is a bit tiring and requires frequent trips out of town. Does your family agree?"],
        ["B", "只要我愿意，我相信他们就会同意的。", "zhǐ yào wǒ yuàn yì, wǒ xiāng xìn tā men jiù huì tóng yì de.", "Если я хочу этого, я верю, что они согласятся.", "As long as I'm willing, I believe they'll agree."],
        ["A", "好，那你明天来上班吧。关于这个工作，还有什么问题吗？", "hǎo, nà nǐ míng tiān lái shàng bān ba. guān yú zhè gè gōng zuò, hái yǒu shén me wèn tí ma?", "Хорошо, тогда приходите завтра на работу. Есть ли ещё вопросы по поводу этой работы?", "Good, then come to work tomorrow. Do you have any other questions about this job?"],
        ["B", "没有了，谢谢您给我这个机会，我会努力的。", "méi yǒu le, xiè xiè nín gěi wǒ zhè gè jī huì, wǒ huì nǔ lì de.", "Нет, спасибо, что дали мне этот шанс, я буду стараться.", "No, thank you for giving me this opportunity; I'll work hard."],
      ],
      words: [
        ["不但……而且……", "bùdàn……érqiě……", "не только…, но и…", "not only … but also …"],
        ["有名", "yǒumíng", "известный, знаменитый", "famous"],
        ["同意", "tóngyì", "соглашаться", "to agree"],
        ["相信", "xiāngxìn", "верить, доверять", "to believe, to trust"],
        ["关于", "guānyú", "о, по поводу, относительно", "about, regarding"],
        ["机会", "jīhuì", "шанс, возможность", "opportunity"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["不但……而且……", l("не только…, но и…", "not only … but also …")], ["有名", l("известный, знаменитый", "famous")], ["同意", l("соглашаться", "to agree")], ["相信", l("верить, доверять", "to believe, to trust")]]),
        choice(l("Что значит «相信»?", "What does “相信” mean?"), [l("животное", "animal"), l("верить, доверять", "to believe, to trust"), l("период, отрезок (счётное слово)", "section, period")], 1),
        choice(l("Как переводится: «贵公司不但很有名，而且工作环境好。»?", "How do you translate: “贵公司不但很有名，而且工作环境好。”?"), [l("Ваша компания не только очень известна, но и условия работы хорошие.", "Your company is not only very famous but also has a good working environment."), l("Только купи, и я смогу хорошо за ней ухаживать.", "As long as you buy it for me, I'll be able to look after it well."), l("в одних странах имя пишется перед фамилией, в других — после,", "in some countries the given name goes before the family name, in others after it,")], 0),
      ],
    },
    {
      scene: l("Читаем: новая среда", "Reading: a new environment"),
      audio: "18-4",
      lines: [
        ["A", "不同的国家有不同的文化，每种文化都有自己的特点。", "bù tóng de guó jiā yǒu bù tóng de wén huà, měi zhǒng wén huà dōu yǒu zì jǐ de tè diǎn.", "В разных странах разная культура, у каждой культуры свои особенности.", "Different countries have different cultures, and every culture has its own features."],
        ["A", "到了一个新环境，你会觉得什么都很新鲜，而且还会觉得有点儿奇怪：", "dào le yī gè xīn huán jìng, nǐ huì jué dé shén me dōu hěn xīn xiān, ér qiě hái huì jué dé yǒu diǎn ér qí guài:", "Попав в новую обстановку, вы почувствуете, что всё ново, и даже немного странно:", "In a new environment you will find everything fresh, and also a bit strange:"],
        ["A", "有些国家的人名写在姓前面，有些国家的人名写在姓后面，", "yǒu xiē guó jiā de rén míng xiě zài xìng qián miàn, yǒu xiē guó jiā de rén míng xiě zài xìng hòu miàn,", "в одних странах имя пишется перед фамилией, в других — после,", "in some countries the given name goes before the family name, in others after it,"],
        ["A", "但是只要经过一段时间，就会慢慢地习惯的。", "dàn shì zhǐ yào jīng guò yī duàn shí jiān, jiù huì màn màn dì xí guàn de.", "но стоит пройти какому-то времени, и вы постепенно привыкнете.", "but as long as some time passes, you'll gradually get used to it."],
      ],
      words: [
        ["国家", "guójiā", "страна, государство", "country"],
        ["种", "zhǒng", "вид, сорт (счётное слово)", "kind, type"],
        ["特点", "tèdiǎn", "особенность, черта", "feature, characteristic"],
        ["奇怪", "qíguài", "странный", "strange, odd"],
        ["地", "dì", "частица наречия (перед глаголом)", "particle linking an adverbial modifier and a verb"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["国家", l("страна, государство", "country")], ["种", l("вид, сорт (счётное слово)", "kind, type")], ["特点", l("особенность, черта", "feature, characteristic")], ["奇怪", l("странный", "strange, odd")]]),
        choice(l("Что значит «特点»?", "What does “特点” mean?"), [l("особенность, черта", "feature, characteristic"), l("частица наречия (перед глаголом)", "particle linking an adverbial modifier and a verb"), l("не только…, но и…", "not only … but also …")], 0),
        choice(l("Как переводится: «到了一个新环境，你会觉得什么都很新鲜，而且还会觉得有点儿奇怪：»?", "How do you translate: “到了一个新环境，你会觉得什么都很新鲜，而且还会觉得有点儿奇怪：”?"), [l("Не хватает ещё 50 тысяч юаней.", "Another 50,000 yuan."), l("Попав в новую обстановку, вы почувствуете, что всё ново, и даже немного странно:", "In a new environment you will find everything fresh, and also a bit strange:"), l("Я буду ухаживать.", "I will.")], 1),
      ],
    },
  ],
  sections: [
    {
      title: l("Конструкция «只要……，就……»", "The structure “只要……，就……”"),
      blocks: [
        { type: 'p', text: l("«只要……就……» связывает два предложения условия и следствия: после «只要» — достаточное условие, после «就» — результат. Подлежащее может стоять до или после «只要»; второе подлежащее ставится перед «就».", "“只要…就…” links a condition and its result: “只要” introduces a sufficient condition, “就” the result. The subject can go before or after 只要; a second subject goes right before 就.") },
        { type: 'examples', items: [
          { ko: "只要我有时间，就一定跟你去旅游。", tr: l("Если у меня будет время, я обязательно поеду с тобой путешествовать.", "As long as I have time, I'll definitely go travelling with you.") },
          { ko: "只要你想去，我就跟你去。", tr: l("Если ты хочешь пойти, я пойду с тобой.", "If you want to go, I'll go with you.") },
          { ko: "只要你给我买，我就能照顾好它。", tr: l("Только купи мне, и я смогу хорошо за ним ухаживать.", "As long as you buy it for me, I'll be able to look after it well.") },
        ] },
      ],
    },
    {
      title: l("Предлог «关于»", "The preposition “关于”"),
      blocks: [
        { type: 'p', text: l("После «关于» стоит существительное — предмет разговора: «о…, касательно…».", "“关于” is followed by a noun and introduces the subject being talked about: “about…, regarding…”.") },
        { type: 'examples', items: [
          { ko: "我最近看了一些关于中国文化的电影。", tr: l("Недавно я посмотрел несколько фильмов о китайской культуре.", "Recently I watched some films about Chinese culture.") },
          { ko: "关于这件事，我们还没有决定呢。", tr: l("Об этом деле мы ещё не решили.", "We haven't decided about this matter yet.") },
          { ko: "关于这个工作，还有什么问题吗？", tr: l("Есть ли ещё вопросы об этой работе?", "Do you have any other questions about this job?") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «地»?", "What does “地” mean?"), [l("соглашаться", "to agree"), l("период, отрезок (счётное слово)", "section, period"), l("частица наречия (перед глаголом)", "particle linking an adverbial modifier and a verb")], 2),
    choice(l("Какое слово значит «животное»?", "Which word means “animal”?"), ["动物", "向", "段"], 0),
    choice(l("Как переводится: «这段时间你自己的衣服都没洗，你能照顾好它吗？»?", "How do you translate: “这段时间你自己的衣服都没洗，你能照顾好它吗？”?"), [l("Мама, смотри, какая милая собачка: глаза большие, ротик маленький. Давай купим её.", "Mum, look how cute that dog is — big eyes and a little mouth. Let's buy it."), l("Хорошо, тогда приходите завтра на работу. Есть ли ещё вопросы по поводу этой работы?", "Good, then come to work tomorrow. Do you have any other questions about this job?"), l("В последнее время ты даже собственную одежду не стираешь. Сможешь ли ты ухаживать за ней как следует?", "You haven't even washed your own clothes recently. Can you look after it properly?")], 2),
    choice(l("Что значит «不但……而且……»?", "What does “不但……而且……” mean?"), [l("период, отрезок (счётное слово)", "section, period"), l("не только…, но и…", "not only … but also …"), l("особенность, черта", "feature, characteristic")], 1),
    tf(l("«种» — «страна, государство».", "“种” means “country”."), false, l("Нет: 种 — вид, сорт (счётное слово).", "No: 种 means kind, type.")),
    listen("向", [l("период, отрезок (счётное слово)", "section, period"), l("верить, доверять", "to believe, to trust"), l("к, у (предлог направления)", "towards")], 2),
    choice(l("Какое слово значит «верить, доверять»?", "Which word means “to believe, to trust”?"), ["动物", "相信", "嘴"], 1),
    choice(l("Как переводится: «只要我愿意，我相信他们就会同意的。»?", "How do you translate: “只要我愿意，我相信他们就会同意的。”?"), [l("Если я хочу этого, я верю, что они согласятся.", "As long as I'm willing, I believe they'll agree."), l("но стоит пройти какому-то времени, и вы постепенно привыкнете.", "but as long as some time passes, you'll gradually get used to it."), l("Хорошо, деньги переведу тебе днём. Где собираешься покупать?", "OK, I'll transfer it to you this afternoon. Where do you plan to buy?")], 0),
    choice(l("Что значит «段»?", "What does “段” mean?"), [l("рот, губы", "mouth"), l("не только…, но и…", "not only … but also …"), l("период, отрезок (счётное слово)", "section, period")], 2),
    choice(l("Какое слово значит «соглашаться»?", "Which word means “to agree”?"), ["同意", "嘴", "国家"], 0),
    choice(l("Как переводится: «好，钱下午打给你。你打算在哪儿买房？»?", "How do you translate: “好，钱下午打给你。你打算在哪儿买房？”?"), [l("Хорошо, деньги переведу тебе днём. Где собираешься покупать?", "OK, I'll transfer it to you this afternoon. Where do you plan to buy?"), l("Расскажите, почему вы выбрали работу в нашей компании.", "Tell me why you chose to work at our company."), l("Мама, смотри, какая милая собачка: глаза большие, ротик маленький. Давай купим её.", "Mum, look how cute that dog is — big eyes and a little mouth. Let's buy it.")], 0),
    choice(l("Что значит «国家»?", "What does “国家” mean?"), [l("страна, государство", "country"), l("к, у (предлог направления)", "towards"), l("о, по поводу, относительно", "about, regarding")], 0),
    tf(l("«奇怪» — «странный».", "“奇怪” means “strange, odd”."), true),
    listen("机会", [l("особенность, черта", "feature, characteristic"), l("шанс, возможность", "opportunity"), l("к, у (предлог направления)", "towards")], 1),
    choice(l("Какое слово значит «известный, знаменитый»?", "Which word means “famous”?"), ["关于", "奇怪", "有名"], 2),
    choice(l("Как переводится: «到了一个新环境，你会觉得什么都很新鲜，而且还会觉得有点儿奇怪：»?", "How do you translate: “到了一个新环境，你会觉得什么都很新鲜，而且还会觉得有点儿奇怪：”?"), [l("Ваша компания не только очень известна, но и условия работы хорошие.", "Your company is not only very famous but also has a good working environment."), l("Попав в новую обстановку, вы почувствуете, что всё ново, и даже немного странно:", "In a new environment you will find everything fresh, and also a bit strange:"), l("Прямо перед нашей больницей.", "Right in front of our hospital.")], 1),
    choice(l("Что значит «只»?", "What does “只” mean?"), [l("известный, знаменитый", "famous"), l("рот, губы", "mouth"), l("счётное слово для некоторых животных", "measure word for certain animals")], 2),
    choice(l("Какое слово значит «о, по поводу, относительно»?", "Which word means “about, regarding”?"), ["奇怪", "嘴", "关于"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["地", l("частица наречия (перед глаголом)", "particle linking an adverbial modifier and a verb")], ["动物", l("животное", "animal")], ["不但……而且……", l("не только…, но и…", "not only … but also …")], ["种", l("вид, сорт (счётное слово)", "kind, type")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["向", l("к, у (предлог направления)", "towards")], ["相信", l("верить, доверять", "to believe, to trust")], ["段", l("период, отрезок (счётное слово)", "section, period")], ["同意", l("соглашаться", "to agree")]]),
  ],
};
