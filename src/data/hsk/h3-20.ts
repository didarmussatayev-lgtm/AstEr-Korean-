import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 20 · 我被他影响了 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 20,
  emoji: "💪",
  title: l("Он на меня повлиял (我被他影响了)", "I've been influenced by him (我被他影响了)"),
  goal: l("Говорить в страдательном залоге («被»), выражать единственное условие («только если…, тогда…») и рассказывать о решении проблем.", "Use the passive voice (被), express the one necessary condition (\"only if… then…\") and talk about solving problems."),
  texts: [
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "20-1",
      lines: [
        ["A", "我的照相机被谁拿走了？怎么找不到了？", "wǒ de zhào xiāng jī bèi shuí ná zǒu le? zěn me zhǎo bù dào le?", "Кто взял мой фотоаппарат? Почему я не могу его найти?", "Who has taken my camera? Why can't I find it?"],
        ["B", "你再找找。是不是没带来？", "nǐ zài zhǎo zhǎo. shì bù shì méi dài lái?", "Поищи ещё. Может, ты его не принесла?", "Look again. Maybe you didn't bring it?"],
        ["A", "我找了，没找到啊。", "wǒ zhǎo le, méi zhǎo dào a.", "Искала, не нашла.", "I've looked and couldn't find it."],
        ["B", "别难过，再买一个吧，公司东门外不就有一个大商场吗？", "bié nán guò, zài mǎi yī gè ba, gōng sī dōng mén wài bù jiù yǒu yī gè dà shāng chǎng ma?", "Не расстраивайся, купи новый. Разве за восточными воротами компании нет большого торгового центра?", "Don't be sad; buy another. Isn't there a big mall outside the company's east gate?"],
        ["A", "但是我这个月信用卡里的钱已经花得差不多了。", "dàn shì wǒ zhè gè yuè xìn yòng kǎ lǐ de qián yǐ jīng huā dé chà bù duō le.", "Но на моей кредитной карте в этом месяце деньги уже почти все потрачены.", "But I've almost spent all the money on my credit card this month."],
      ],
      words: [
        ["照相机", "zhàoxiàngjī", "фотоаппарат", "camera"],
        ["被", "bèi", "(показатель страдательного залога)", "(passive-voice marker)"],
        ["难过", "nánguò", "грустный, расстроенный", "sad"],
        ["东", "dōng", "восток", "east"],
        ["信用卡", "xìnyòngkǎ", "кредитная карта", "credit card"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["照相机", l("фотоаппарат", "camera")], ["被", l("(показатель страдательного залога)", "(passive-voice marker)")], ["难过", l("грустный, расстроенный", "sad")], ["东", l("восток", "east")]]),
        choice(l("Что значит «难过»?", "What does “难过” mean?"), [l("только если…, тогда…", "only… (that/can…)"), l("грустный, расстроенный", "sad"), l("фотоаппарат", "camera")], 1),
        choice(l("Как переводится: «你再找找。是不是没带来？»?", "How do you translate: “你再找找。是不是没带来？”?"), [l("Поищи ещё. Может, ты его не принесла?", "Look again. Maybe you didn't bring it?"), l("Последнее время я каждый день играю в игры в интернете, и мои оценки ужасны.", "Lately I play online games every day, and my grades are terrible."), l("Мы живём в одном здании, в одной комнате…", "We live in the same building, in the same room…")], 0),
      ],
    },
    {
      scene: l("В классе", "In the classroom"),
      audio: "20-2",
      lines: [
        ["A", "你怎么突然关心起体育来了？", "nǐ zěn me tū rán guān xīn qǐ tǐ yù lái le?", "Почему ты вдруг заинтересовалась спортом?", "Why have you suddenly started to care about sports?"],
        ["B", "我的男朋友喜欢看足球比赛，我被他影响的。", "wǒ de nán péng yǒu xǐ huān kàn zú qiú bǐ sài, wǒ bèi tā yǐng xiǎng de.", "Мой парень любит смотреть футбол, он на меня повлиял.", "My boyfriend likes watching football; I've been influenced by him."],
        ["A", "看来只有爱，才能让人有变化。", "kàn lái zhǐ yǒu ài, cái néng ràng rén yǒu biàn huà.", "Похоже, только любовь способна изменить человека.", "It seems only love can make a person change."],
        ["B", "是啊，为了和他的爱好一样，我天天看球赛。", "shì a, wèi le hé tā de ài hǎo yī yàng, wǒ tiān tiān kàn qiú sài.", "Да, чтобы разделять его увлечения, я каждый день смотрю матчи.", "Yes. To share his hobby, I watch matches every day."],
        ["A", "除了足球，他还影响你什么了？", "chú le zú qiú, tā hái yǐng xiǎng nǐ shén me le?", "А кроме футбола, на что ещё он на тебя повлиял?", "Besides football, what else has he influenced you in?"],
        ["B", "我最近天天上网玩儿游戏，我的成绩差极了。", "wǒ zuì jìn tiān tiān shàng wǎng wán ér yóu xì, wǒ de chéng jì chà jí le.", "Последнее время я каждый день играю в игры в интернете, и мои оценки ужасны.", "Lately I play online games every day, and my grades are terrible."],
      ],
      words: [
        ["关心", "guānxīn", "заботиться, интересоваться", "to care for, to be interested in"],
        ["只有……才……", "zhǐyǒu……cái……", "только если…, тогда…", "only… (that/can…)"],
        ["成绩", "chéngjì", "успехи, оценки, результаты", "grade, performance, achievement"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["关心", l("заботиться, интересоваться", "to care for, to be interested in")], ["只有……才……", l("только если…, тогда…", "only… (that/can…)")], ["成绩", l("успехи, оценки, результаты", "grade, performance, achievement")]]),
        choice(l("Что значит «只有……才……»?", "What does “只有……才……” mean?"), [l("восток", "east"), l("только если…, тогда…", "only… (that/can…)"), l("успехи, оценки, результаты", "grade, performance, achievement")], 1),
        choice(l("Как переводится: «我的男朋友喜欢看足球比赛，我被他影响的。»?", "How do you translate: “我的男朋友喜欢看足球比赛，我被他影响的。”?"), [l("Мой парень любит смотреть футбол, он на меня повлиял.", "My boyfriend likes watching football; I've been influenced by him."), l("Кто взял мой фотоаппарат? Почему я не могу его найти?", "Who has taken my camera? Why can't I find it?"), l("Почему ты вдруг заинтересовалась спортом?", "Why have you suddenly started to care about sports?")], 0),
      ],
    },
    {
      scene: l("В ресторане", "In the restaurant"),
      audio: "20-3",
      lines: [
        ["A", "那个拿着碗吃饭的人是你哥哥吗？他和你长得真像。", "nà gè ná zhe wǎn chī fàn de rén shì nǐ gē gē ma? tā hé nǐ zhǎng dé zhēn xiàng.", "Тот, кто ест из миски, — твой брат? Вы очень похожи.", "Is that man eating from a bowl your brother? You look so alike."],
        ["B", "我们经常被别人认错。", "wǒ men jīng cháng bèi bié rén rèn cuò.", "Нас часто принимают друг за друга.", "People often mistake us for each other."],
        ["A", "只有你们的爸爸妈妈才能分出来哪个是哥哥，哪个是弟弟吧。", "zhǐ yǒu nǐ men de bà bà mā mā cái néng fēn chū lái nǎ gè shì gē gē, nǎ gè shì dì dì ba.", "Наверное, только ваши папа и мама могут отличить, кто старший, а кто младший.", "Probably only your parents can tell which is the elder and which the younger."],
        ["B", "除了父母以外，还有我们自己也能啊。", "chú le fù mǔ yǐ wài, hái yǒu wǒ men zì jǐ yě néng a.", "Кроме родителей, ещё мы сами можем.", "Besides our parents, we ourselves can too."],
        ["A", "你们两个除了长得像，还有什么相同的地方？", "nǐ men liǎng gè chú le zhǎng dé xiàng, hái yǒu shén me xiāng tóng de dì fāng?", "А что у вас общего, кроме внешнего сходства?", "Besides looking alike, what else do you two have in common?"],
        ["B", "我们住在同一个楼、同一个房间……", "wǒ men zhù zài tóng yī gè lóu, tóng yī gè fáng jiān … …", "Мы живём в одном здании, в одной комнате…", "We live in the same building, in the same room…"],
      ],
      words: [
        ["碗", "wǎn", "миска, чашка (для еды)", "bowl"],
        ["分", "fēn", "различать, отличать", "to distinguish"],
      ],
      ex: [
        choice(l("Что значит «分»?", "What does “分” mean?"), [l("различать, отличать", "to distinguish"), l("пробовать, пытаться", "to try"), l("как, насколько", "how")], 0),
        choice(l("Как переводится: «我们经常被别人认错。»?", "How do you translate: “我们经常被别人认错。”?"), [l("Другие задачи кажутся простыми, но решить их крайне трудно.", "Some problems look simple but are extremely hard to solve."), l("Молодые люди, столкнувшись с трудной задачей, часто волнуются и не знают, что делать. На самом деле у разных проблем разные решения.", "When young people meet a hard problem they often get anxious and don't know what to do. In fact different problems have different solutions."), l("Нас часто принимают друг за друга.", "People often mistake us for each other.")], 2),
      ],
    },
    {
      scene: l("Читаем: трудные задачи", "Reading: hard problems"),
      audio: "20-4",
      lines: [
        ["A", "年轻人遇到难题，常常很着急，不知道怎么办。其实，不同的问题有不同的解决办法。", "nián qīng rén yù dào nán tí, cháng cháng hěn zhe jí, bù zhī dào zěn me bàn. qí shí, bù tóng de wèn tí yǒu bù tóng de jiě jué bàn fǎ.", "Молодые люди, столкнувшись с трудной задачей, часто волнуются и не знают, что делать. На самом деле у разных проблем разные решения.", "When young people meet a hard problem they often get anxious and don't know what to do. In fact different problems have different solutions."],
        ["A", "有些问题看上去很难，但是做起来非常简单，所以得试着做做。", "yǒu xiē wèn tí kàn shàng qù hěn nán, dàn shì zuò qǐ lái fēi cháng jiǎn dān, suǒ yǐ dé shì zhe zuò zuò.", "Одни задачи кажутся трудными, но выполнить их очень просто, поэтому нужно пробовать.", "Some problems look hard but are very simple to do, so you have to try them."],
        ["A", "有些问题看上去虽然简单，但是解决起来难极了。", "yǒu xiē wèn tí kàn shàng qù suī rán jiǎn dān, dàn shì jiě jué qǐ lái nán jí le.", "Другие задачи кажутся простыми, но решить их крайне трудно.", "Some problems look simple but are extremely hard to solve."],
        ["A", "所以只有真正做事情的时候，才能了解有多难。不过，我们一定要相信：多么难的问题，都会被解决的。", "suǒ yǐ zhǐ yǒu zhēn zhèng zuò shì qíng de shí hòu, cái néng le jiě yǒu duō nán. bù guò, wǒ men yī dìng yào xiāng xìn: duō me nán de wèn tí, dōu huì bèi jiě jué de.", "Поэтому только когда по-настоящему делаешь дело, понимаешь, насколько оно трудно. Но мы должны верить: как бы ни была трудна проблема, её решат.", "So only when you actually do something can you tell how hard it is. But we must believe that however hard a problem is, it will be solved."],
      ],
      words: [
        ["解决", "jiějué", "решать (проблему)", "to solve"],
        ["试", "shì", "пробовать, пытаться", "to try"],
        ["真正", "zhēnzhèng", "настоящий, по-настоящему", "really, truly"],
        ["多么", "duōme", "как, насколько", "how"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["解决", l("решать (проблему)", "to solve")], ["试", l("пробовать, пытаться", "to try")], ["真正", l("настоящий, по-настоящему", "really, truly")], ["多么", l("как, насколько", "how")]]),
        choice(l("Что значит «真正»?", "What does “真正” mean?"), [l("восток", "east"), l("(показатель страдательного залога)", "(passive-voice marker)"), l("настоящий, по-настоящему", "really, truly")], 2),
        choice(l("Как переводится: «有些问题看上去很难，但是做起来非常简单，所以得试着做做。»?", "How do you translate: “有些问题看上去很难，但是做起来非常简单，所以得试着做做。”?"), [l("Одни задачи кажутся трудными, но выполнить их очень просто, поэтому нужно пробовать.", "Some problems look hard but are very simple to do, so you have to try them."), l("А кроме футбола, на что ещё он на тебя повлиял?", "Besides football, what else has he influenced you in?"), l("Не расстраивайся, купи новый. Разве за восточными воротами компании нет большого торгового центра?", "Don't be sad; buy another. Isn't there a big mall outside the company's east gate?")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Предложение с «被»", "The 被-sentence"),
      blocks: [
        { type: 'p', text: l("Страдательный залог выражают предложением с «被»: «подлежащее + 被/叫/让 + деятель + глагол + другие элементы». Подлежащее — получатель действия, деятель — тот, кто его совершает. После «被» деятеля можно опустить, после «叫/让» — нельзя. Отрицание и модальные глаголы ставятся перед «被».", "The passive voice uses “S + 被/叫/让 + agent + V + other elements”. The subject is the receiver of the action and the object the doer. After 被 the agent may be omitted; after 叫/让 it cannot. Negatives and modal verbs go before 被.") },
        { type: 'examples', items: [
          { ko: "我被他影响了。", tr: l("Я попал под его влияние.", "I've been influenced by him.") },
          { ko: "我的照相机被谁拿走了？", tr: l("Кто взял мой фотоаппарат?", "Who has taken my camera?") },
          { ko: "蛋糕让弟弟吃完了。", tr: l("Торт доел младший брат.", "The cake was finished by my younger brother.") },
          { ko: "问题还没有被解决呢。", tr: l("Проблема ещё не решена.", "The problem hasn't been solved yet.") },
          { ko: "我们经常被别人认错。", tr: l("Нас часто принимают друг за друга.", "People often mistake us for each other.") },
        ] },
      ],
    },
    {
      title: l("Конструкция «只有……才……»", "The structure “只有……才……”"),
      blocks: [
        { type: 'p', text: l("«只有……才……» соединяет условное предложение: после «只有» — единственное условие, после «才» — результат, который наступит только при этом условии.", "“只有…才…” links a conditional sentence: “只有” gives the only condition and “才” the result that is reached only if the condition is met.") },
        { type: 'examples', items: [
          { ko: "只有写完作业，才能看电视。", tr: l("Только сделав уроки, можно смотреть телевизор.", "Only after finishing your homework can you watch TV.") },
          { ko: "只有妈妈做的饭，她才爱吃。", tr: l("Только то, что приготовила мама, она ест с удовольствием.", "She only likes the food her mum makes.") },
          { ko: "看来只有爱，才能让人有变化。", tr: l("Похоже, только любовь способна изменить человека.", "It seems only love can make a person change.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «解决»?", "What does “解决” mean?"), [l("кредитная карта", "credit card"), l("решать (проблему)", "to solve"), l("заботиться, интересоваться", "to care for, to be interested in")], 1),
    choice(l("Какое слово значит «восток»?", "Which word means “east”?"), ["真正", "试", "东"], 2),
    choice(l("Как переводится: «除了父母以外，还有我们自己也能啊。»?", "How do you translate: “除了父母以外，还有我们自己也能啊。”?"), [l("Кто взял мой фотоаппарат? Почему я не могу его найти?", "Who has taken my camera? Why can't I find it?"), l("Кроме родителей, ещё мы сами можем.", "Besides our parents, we ourselves can too."), l("Наверное, только ваши папа и мама могут отличить, кто старший, а кто младший.", "Probably only your parents can tell which is the elder and which the younger.")], 1),
    choice(l("Что значит «难过»?", "What does “难过” mean?"), [l("только если…, тогда…", "only… (that/can…)"), l("грустный, расстроенный", "sad"), l("кредитная карта", "credit card")], 1),
    tf(l("«成绩» — «успехи, оценки, результаты».", "“成绩” means “grade, performance, achievement”."), true),
    listen("多么", [l("(показатель страдательного залога)", "(passive-voice marker)"), l("как, насколько", "how"), l("успехи, оценки, результаты", "grade, performance, achievement")], 1),
    choice(l("Какое слово значит «только если…, тогда…»?", "Which word means “only… (that/can…)”?"), ["照相机", "东", "只有……才……"], 2),
    choice(l("Как переводится: «我们住在同一个楼、同一个房间……»?", "How do you translate: “我们住在同一个楼、同一个房间……”?"), [l("Поэтому только когда по-настоящему делаешь дело, понимаешь, насколько оно трудно. Но мы должны верить: как бы ни была трудна проблема, её решат.", "So only when you actually do something can you tell how hard it is. But we must believe that however hard a problem is, it will be solved."), l("Мы живём в одном здании, в одной комнате…", "We live in the same building, in the same room…"), l("Похоже, только любовь способна изменить человека.", "It seems only love can make a person change.")], 1),
    choice(l("Что значит «关心»?", "What does “关心” mean?"), [l("настоящий, по-настоящему", "really, truly"), l("заботиться, интересоваться", "to care for, to be interested in"), l("кредитная карта", "credit card")], 1),
    choice(l("Какое слово значит «различать, отличать»?", "Which word means “to distinguish”?"), ["信用卡", "成绩", "分"], 2),
    choice(l("Как переводится: «我找了，没找到啊。»?", "How do you translate: “我找了，没找到啊。”?"), [l("Молодые люди, столкнувшись с трудной задачей, часто волнуются и не знают, что делать. На самом деле у разных проблем разные решения.", "When young people meet a hard problem they often get anxious and don't know what to do. In fact different problems have different solutions."), l("Поэтому только когда по-настоящему делаешь дело, понимаешь, насколько оно трудно. Но мы должны верить: как бы ни была трудна проблема, её решат.", "So only when you actually do something can you tell how hard it is. But we must believe that however hard a problem is, it will be solved."), l("Искала, не нашла.", "I've looked and couldn't find it.")], 2),
    choice(l("Что значит «碗»?", "What does “碗” mean?"), [l("миска, чашка (для еды)", "bowl"), l("различать, отличать", "to distinguish"), l("заботиться, интересоваться", "to care for, to be interested in")], 0),
    tf(l("«试» — «пробовать, пытаться».", "“试” means “to try”."), true),
    listen("信用卡", [l("решать (проблему)", "to solve"), l("только если…, тогда…", "only… (that/can…)"), l("кредитная карта", "credit card")], 2),
    choice(l("Какое слово значит «фотоаппарат»?", "Which word means “camera”?"), ["难过", "关心", "照相机"], 2),
    choice(l("Как переводится: «是啊，为了和他的爱好一样，我天天看球赛。»?", "How do you translate: “是啊，为了和他的爱好一样，我天天看球赛。”?"), [l("Мы живём в одном здании, в одной комнате…", "We live in the same building, in the same room…"), l("Да, чтобы разделять его увлечения, я каждый день смотрю матчи.", "Yes. To share his hobby, I watch matches every day."), l("Поищи ещё. Может, ты его не принесла?", "Look again. Maybe you didn't bring it?")], 1),
    choice(l("Что значит «被»?", "What does “被” mean?"), [l("(показатель страдательного залога)", "(passive-voice marker)"), l("только если…, тогда…", "only… (that/can…)"), l("кредитная карта", "credit card")], 0),
    choice(l("Какое слово значит «настоящий, по-настоящему»?", "Which word means “really, truly”?"), ["成绩", "真正", "多么"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["解决", l("решать (проблему)", "to solve")], ["东", l("восток", "east")], ["难过", l("грустный, расстроенный", "sad")], ["成绩", l("успехи, оценки, результаты", "grade, performance, achievement")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["多么", l("как, насколько", "how")], ["只有……才……", l("только если…, тогда…", "only… (that/can…)")], ["关心", l("заботиться, интересоваться", "to care for, to be interested in")], ["分", l("различать, отличать", "to distinguish")]]),
  ],
};
