import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 9 · 她的汉语说得跟中国人一样好 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 9,
  emoji: "🗣️",
  title: l("Она говорит по-китайски не хуже китайцев (她的汉语说得跟中国人一样好)", "She speaks Chinese like a native (她的汉语说得跟中国人一样好)"),
  goal: l("Говорить «чем больше…, тем больше…» и сравнивать «одинаково».", "Say \"the more…, the more…\" and compare things as \"the same as\"."),
  texts: [
    {
      scene: l("В классе", "In the classroom"),
      audio: "09-1",
      lines: [
        ["A", "马可，你的中文越说越好了！", "mǎ kě, nǐ de zhōng wén yuè shuō yuè hǎo le!", "Марко, твой китайский становится всё лучше!", "Marco, your Chinese is getting better and better!"],
        ["B", "哪里哪里，我们班李静说得更好。", "nǎ lǐ nǎ lǐ, wǒ men bān lǐ jìng shuō dé gèng hǎo.", "Что вы, что вы, Ли Цзин в нашей группе говорит ещё лучше.", "Not at all — Li Jing in our class speaks even better."],
        ["A", "怎么好？", "zěn me hǎo?", "Чем она так хороша?", "How good is she?"],
        ["B", "她的汉语说得跟中国人一样好。", "tā de hàn yǔ shuō dé gēn zhōng guó rén yī yàng hǎo.", "Она говорит по-китайски так же хорошо, как китайцы.", "She speaks Chinese as well as a Chinese person."],
        ["A", "李静？我怎么没听说过这个名字？", "lǐ jìng? wǒ zěn me méi tīng shuō guò zhè gè míng zì?", "Ли Цзин? Почему я не слышал этого имени?", "Li Jing? Why haven't I heard that name?"],
        ["B", "她是我们的汉语老师。", "tā shì wǒ men de hàn yǔ lǎo shī.", "Она наш преподаватель китайского.", "She's our Chinese teacher."],
      ],
      words: [
        ["中文", "zhōngwén", "китайский язык", "Chinese language"],
        ["班", "bān", "класс, группа", "class"],
        ["一样", "yīyàng", "одинаковый, такой же", "same, as…as…"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["中文", l("китайский язык", "Chinese language")], ["班", l("класс, группа", "class")], ["一样", l("одинаковый, такой же", "same, as…as…")]]),
        choice(l("Что значит «班»?", "What does “班” mean?"), [l("середина, посередине", "middle"), l("одинаковый, такой же", "same, as…as…"), l("класс, группа", "class")], 2),
        choice(l("Как переводится: «哪里哪里，我们班李静说得更好。»?", "How do you translate: “哪里哪里，我们班李静说得更好。”?"), [l("Хватит есть, ты уже съел три куска торта.", "Stop eating. You've already had three pieces of cake."), l("Сказал больше отдыхать. Чем больше отдыхаю, тем быстрее поправляюсь.", "He told me to rest more. The more I rest, the faster I get better."), l("Что вы, что вы, Ли Цзин в нашей группе говорит ещё лучше.", "Not at all — Li Jing in our class speaks even better.")], 2),
      ],
    },
    {
      scene: l("В кондитерской", "In a bakery"),
      audio: "09-2",
      lines: [
        ["A", "别吃了，你已经吃了三块蛋糕了。", "bié chī le, nǐ yǐ jīng chī le sān kuài dàn gāo le.", "Хватит есть, ты уже съел три куска торта.", "Stop eating. You've already had three pieces of cake."],
        ["B", "这是最后一块。", "zhè shì zuì hòu yī kuài.", "Это последний кусок.", "This is the last piece."],
        ["A", "你总是吃甜的东西，会越吃越胖。", "nǐ zǒng shì chī tián de dōng xī, huì yuè chī yuè pàng.", "Ты всё время ешь сладкое, будешь толстеть всё больше.", "You always eat sweet things; you'll get fatter and fatter."],
        ["B", "你放心，我一定不会变胖。", "nǐ fàng xīn, wǒ yī dìng bù huì biàn pàng.", "Не волнуйся, я точно не потолстею.", "Don't worry, I definitely won't get fat."],
        ["A", "为什么？", "wèi shén me?", "Почему?", "Why?"],
        ["B", "我们家的人都很瘦，吃不胖。", "wǒ men jiā de rén dōu hěn shòu, chī bù pàng.", "В нашей семье все худые, не полнеют.", "Everyone in my family is thin and can't put on weight."],
      ],
      words: [
        ["最后", "zuìhòu", "последний, в конце", "the last one"],
        ["放心", "fàngxīn", "быть спокойным, не волноваться", "to ease one's mind, to rest assured"],
        ["一定", "yídìng", "обязательно, непременно", "definitely, certainly"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["最后", l("последний, в конце", "the last one")], ["放心", l("быть спокойным, не волноваться", "to ease one's mind, to rest assured")], ["一定", l("обязательно, непременно", "definitely, certainly")]]),
        choice(l("Что значит «放心»?", "What does “放心” mean?"), [l("участвовать, принимать участие", "to participate"), l("обязательно, непременно", "definitely, certainly"), l("быть спокойным, не волноваться", "to ease one's mind, to rest assured")], 2),
        choice(l("Как переводится: «这是最后一块。»?", "How do you translate: “这是最后一块。”?"), [l("Почему?", "Why?"), l("Это последний кусок.", "This is the last piece."), l("Не волнуйся, я с тобой. Я неплохо знаю эти места.", "Don't worry, I'm here. I know this place fairly well.")], 1),
      ],
    },
    {
      scene: l("В горах", "On the mountain"),
      audio: "09-3",
      lines: [
        ["A", "我有点儿害怕。", "wǒ yǒu diǎn ér hài pà.", "Мне немного страшно.", "I'm a bit scared."],
        ["B", "怎么了？", "zěn me le?", "Что случилось?", "What's wrong?"],
        ["A", "山越高，路越难走。我也越爬越冷。", "shān yuè gāo, lù yuè nán zǒu. wǒ yě yuè pá yuè lěng.", "Чем выше гора, тем труднее идти. И чем дальше лезу, тем мне холоднее.", "The higher the mountain, the harder the road. And the more I climb, the colder I get."],
        ["B", "不用担心，有我呢，我对这儿比较了解。", "bù yòng dān xīn, yǒu wǒ ne, wǒ duì zhè ér bǐ jiào le jiě.", "Не волнуйся, я с тобой. Я неплохо знаю эти места.", "Don't worry, I'm here. I know this place fairly well."],
        ["A", "那我们先休息一下，一会儿再爬。", "nà wǒ men xiān xiū xī yī xià, yī huì ér zài pá.", "Тогда сначала немного отдохнём, а потом ещё полезем.", "Then let's rest first and climb again in a while."],
        ["B", "好，一会儿我们可以从中间这条路上去。", "hǎo, yī huì ér wǒ men kě yǐ cóng zhōng jiān zhè tiáo lù shàng qù.", "Хорошо, потом можно подняться по средней тропе.", "OK, later we can go up by the middle path."],
      ],
      words: [
        ["担心", "dānxīn", "беспокоиться", "to worry"],
        ["比较", "bǐjiào", "довольно, сравнительно", "fairly, rather"],
        ["了解", "liǎojiě", "знать, понимать, разбираться", "to know, to understand"],
        ["先", "xiān", "сначала, заранее", "first, in advance"],
        ["中间", "zhōngjiān", "середина, посередине", "middle"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["担心", l("беспокоиться", "to worry")], ["比较", l("довольно, сравнительно", "fairly, rather")], ["了解", l("знать, понимать, разбираться", "to know, to understand")], ["先", l("сначала, заранее", "first, in advance")]]),
        choice(l("Что значит «了解»?", "What does “了解” mean?"), [l("класс, группа", "class"), l("обязательно, непременно", "definitely, certainly"), l("знать, понимать, разбираться", "to know, to understand")], 2),
        choice(l("Как переводится: «怎么了？»?", "How do you translate: “怎么了？”?"), [l("Не волнуйся, я точно не потолстею.", "Don't worry, I definitely won't get fat."), l("Что случилось?", "What's wrong?"), l("Чем она так хороша?", "How good is she?")], 1),
      ],
    },
    {
      scene: l("У Сяомина дома", "At Xiaoming's home"),
      audio: "09-4",
      lines: [
        ["A", "小明，你的眼睛怎么跟大熊猫一样了？", "xiǎo míng, nǐ de yǎn jīng zěn me gēn dà xióng māo yī yàng le?", "Сяомин, почему у тебя глаза как у большой панды?", "Xiaoming, why do your eyes look like a panda's?"],
        ["B", "我这几天脚疼，没休息好。", "wǒ zhè jǐ tiān jiǎo téng, méi xiū xī hǎo.", "Эти дни болит нога, не мог нормально отдохнуть.", "My foot has hurt these past few days and I haven't rested well."],
        ["A", "去医院了吗？医生说什么？", "qù yī yuàn le ma? yī shēng shuō shén me?", "Ты ходил в больницу? Что сказал врач?", "Did you go to the hospital? What did the doctor say?"],
        ["B", "他让我多休息。休息得越多，好得越快。", "tā ràng wǒ duō xiū xī. xiū xī dé yuè duō, hǎo dé yuè kuài.", "Сказал больше отдыхать. Чем больше отдыхаю, тем быстрее поправляюсь.", "He told me to rest more. The more I rest, the faster I get better."],
        ["A", "下个月的篮球比赛，你能参加吗？", "xià gè yuè de lán qiú bǐ sài, nǐ néng cān jiā ma?", "Сможешь ли ты участвовать в баскетбольном соревновании в следующем месяце?", "Can you take part in next month's basketball match?"],
        ["B", "一定能参加，一点儿影响也没有。", "yī dìng néng cān jiā, yī diǎn ér yǐng xiǎng yě méi yǒu.", "Конечно смогу, это совсем не повлияет.", "Definitely; it won't affect it at all."],
      ],
      words: [
        ["参加", "cānjiā", "участвовать, принимать участие", "to participate"],
        ["影响", "yǐngxiǎng", "влиять, влияние", "to influence; influence"],
      ],
      ex: [
        choice(l("Что значит «影响»?", "What does “影响” mean?"), [l("китайский язык", "Chinese language"), l("одинаковый, такой же", "same, as…as…"), l("влиять, влияние", "to influence; influence")], 2),
        choice(l("Как переводится: «我这几天脚疼，没休息好。»?", "How do you translate: “我这几天脚疼，没休息好。”?"), [l("Почему?", "Why?"), l("Мне немного страшно.", "I'm a bit scared."), l("Эти дни болит нога, не мог нормально отдохнуть.", "My foot has hurt these past few days and I haven't rested well.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Конструкция «越A越B»", "The structure “越A越B”"),
      blocks: [
        { type: 'p', text: l("«越A越B» означает, что B меняется вслед за A: «чем больше A, тем больше B».", "“越A越B” means B changes as A changes: “the more A, the more B”.") },
        { type: 'examples', items: [
          { ko: "雨越下越大。", tr: l("Дождь всё сильнее и сильнее.", "The rain gets heavier and heavier.") },
          { ko: "你的中文越说越好。", tr: l("Твой китайский становится всё лучше.", "Your Chinese gets better the more you speak.") },
          { ko: "越往南，天气越热。", tr: l("Чем южнее, тем жарче.", "The further south, the hotter the weather.") },
          { ko: "山越高，路越难走。", tr: l("Чем выше гора, тем труднее дорога.", "The higher the mountain, the harder the road.") },
        ] },
      ],
    },
    {
      title: l("Сравнение (1): A跟B一样 (+ Adj)", "Comparative sentences 1: A跟B一样 (+ Adj)"),
      blocks: [
        { type: 'p', text: l("«A跟B一样» значит, что A и B одинаковы. После можно добавить прилагательное: «一样大» — одинаковый по размеру. Отрицание: «不一样».", "“A跟B一样” means A and B are the same. An adjective can follow to name the aspect: “一样大” is the same in size. Negative: “不一样”.") },
        { type: 'examples', items: [
          { ko: "这本书跟那本书一样。", tr: l("Эта книга такая же, как та.", "This book is the same as that one.") },
          { ko: "儿子跟爸爸一样高。", tr: l("Сын такого же роста, как отец.", "The son is as tall as his father.") },
          { ko: "这辆车的颜色跟那辆车不一样。", tr: l("Цвет этой машины не такой, как у той.", "The colour of this car is different from that of the other.") },
          { ko: "她的汉语说得跟中国人一样好。", tr: l("Она говорит по-китайски так же хорошо, как китайцы.", "She speaks Chinese as well as a Chinese person.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «了解»?", "What does “了解” mean?"), [l("китайский язык", "Chinese language"), l("знать, понимать, разбираться", "to know, to understand"), l("середина, посередине", "middle")], 1),
    choice(l("Какое слово значит «беспокоиться»?", "Which word means “to worry”?"), ["担心", "中间", "先"], 0),
    choice(l("Как переводится: «我有点儿害怕。»?", "How do you translate: “我有点儿害怕。”?"), [l("Мне немного страшно.", "I'm a bit scared."), l("Хорошо, потом можно подняться по средней тропе.", "OK, later we can go up by the middle path."), l("Почему?", "Why?")], 0),
    choice(l("Что значит «一样»?", "What does “一样” mean?"), [l("довольно, сравнительно", "fairly, rather"), l("обязательно, непременно", "definitely, certainly"), l("одинаковый, такой же", "same, as…as…")], 2),
    tf(l("«先» — «обязательно, непременно».", "“先” means “definitely, certainly”."), false, l("Нет: 先 — сначала, заранее.", "No: 先 means first, in advance.")),
    listen("中文", [l("середина, посередине", "middle"), l("беспокоиться", "to worry"), l("китайский язык", "Chinese language")], 2),
    choice(l("Какое слово значит «обязательно, непременно»?", "Which word means “definitely, certainly”?"), ["参加", "班", "一定"], 2),
    choice(l("Как переводится: «你总是吃甜的东西，会越吃越胖。»?", "How do you translate: “你总是吃甜的东西，会越吃越胖。”?"), [l("Эти дни болит нога, не мог нормально отдохнуть.", "My foot has hurt these past few days and I haven't rested well."), l("Ты всё время ешь сладкое, будешь толстеть всё больше.", "You always eat sweet things; you'll get fatter and fatter."), l("В нашей семье все худые, не полнеют.", "Everyone in my family is thin and can't put on weight.")], 1),
    choice(l("Что значит «最后»?", "What does “最后” mean?"), [l("китайский язык", "Chinese language"), l("влиять, влияние", "to influence; influence"), l("последний, в конце", "the last one")], 2),
    choice(l("Какое слово значит «класс, группа»?", "Which word means “class”?"), ["比较", "参加", "班"], 2),
    choice(l("Как переводится: «小明，你的眼睛怎么跟大熊猫一样了？»?", "How do you translate: “小明，你的眼睛怎么跟大熊猫一样了？”?"), [l("Марко, твой китайский становится всё лучше!", "Marco, your Chinese is getting better and better!"), l("Она наш преподаватель китайского.", "She's our Chinese teacher."), l("Сяомин, почему у тебя глаза как у большой панды?", "Xiaoming, why do your eyes look like a panda's?")], 2),
    choice(l("Что значит «参加»?", "What does “参加” mean?"), [l("участвовать, принимать участие", "to participate"), l("обязательно, непременно", "definitely, certainly"), l("быть спокойным, не волноваться", "to ease one's mind, to rest assured")], 0),
    tf(l("«中间» — «китайский язык».", "“中间” means “Chinese language”."), false, l("Нет: 中间 — середина, посередине.", "No: 中间 means middle.")),
    listen("放心", [l("последний, в конце", "the last one"), l("быть спокойным, не волноваться", "to ease one's mind, to rest assured"), l("обязательно, непременно", "definitely, certainly")], 1),
    choice(l("Какое слово значит «влиять, влияние»?", "Which word means “to influence; influence”?"), ["影响", "担心", "最后"], 0),
    choice(l("Как переводится: «好，一会儿我们可以从中间这条路上去。»?", "How do you translate: “好，一会儿我们可以从中间这条路上去。”?"), [l("Почему?", "Why?"), l("Хватит есть, ты уже съел три куска торта.", "Stop eating. You've already had three pieces of cake."), l("Хорошо, потом можно подняться по средней тропе.", "OK, later we can go up by the middle path.")], 2),
    choice(l("Что значит «比较»?", "What does “比较” mean?"), [l("довольно, сравнительно", "fairly, rather"), l("знать, понимать, разбираться", "to know, to understand"), l("участвовать, принимать участие", "to participate")], 0),
    choice(l("Какое слово значит «знать, понимать, разбираться»?", "Which word means “to know, to understand”?"), ["班", "了解", "影响"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["了解", l("знать, понимать, разбираться", "to know, to understand")], ["担心", l("беспокоиться", "to worry")], ["一样", l("одинаковый, такой же", "same, as…as…")], ["先", l("сначала, заранее", "first, in advance")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["中文", l("китайский язык", "Chinese language")], ["一定", l("обязательно, непременно", "definitely, certainly")], ["最后", l("последний, в конце", "the last one")], ["班", l("класс, группа", "class")]]),
  ],
};
