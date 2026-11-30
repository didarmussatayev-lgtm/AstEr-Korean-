import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 12 · 把重要的东西放在我这儿吧 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 12,
  emoji: "🧳",
  title: l("Оставь важные вещи у меня (把重要的东西放在我这儿吧)", "Leave the important items with me (把重要的东西放在我这儿吧)"),
  goal: l("Различать «才» и «就» и говорить, куда или кому что-то положили, отдали (конструкция «把» с 在/到/给).", "Tell 才 from 就 and say where something was put or to whom it was given (把 sentence with 在/到/给)."),
  texts: [
    {
      scene: l("Дома", "At home"),
      audio: "12-1",
      lines: [
        ["A", "今天太阳从西边出来了吗？", "jīn tiān tài yáng cóng xī biān chū lái le ma?", "Сегодня солнце взошло на западе?", "Has the sun come up in the west today?"],
        ["B", "怎么了？", "zěn me le?", "А что?", "What do you mean?"],
        ["A", "你怎么这么早就要睡觉了？以前都要12点以后才睡觉。", "nǐ zěn me zhè me zǎo jiù yào shuì jué le? yǐ qián dōu yào 1 2 diǎn yǐ hòu cái shuì jué.", "Почему ты так рано собрался спать? Раньше ложился только после двенадцати.", "Why are you going to bed so early? You used to go to sleep only after twelve."],
        ["B", "我明天8点就要到公司。", "wǒ míng tiān 8 diǎn jiù yào dào gōng sī.", "Завтра мне нужно быть в компании уже в 8 часов.", "I have to be at the company by eight tomorrow."],
        ["A", "有事吗？", "yǒu shì ma?", "Что-то случилось?", "Is something up?"],
        ["B", "经理生气了，他告诉我，明天8点不到，以后就别来了。", "jīng lǐ shēng qì le, tā gào sù wǒ, míng tiān 8 diǎn bù dào, yǐ hòu jiù bié lái le.", "Менеджер рассердился и сказал, что если завтра в 8 меня не будет, то вообще не приходить.", "The manager is angry. He told me that if I'm not there by eight tomorrow, I needn't come any more."],
      ],
      words: [
        ["太阳", "tàiyáng", "солнце", "sun"],
        ["西", "xī", "запад", "west"],
        ["生气", "shēngqì", "сердиться", "angry"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["太阳", l("солнце", "sun")], ["西", l("запад", "west")], ["生气", l("сердиться", "angry")]]),
        choice(l("Что значит «西»?", "What does “西” mean?"), [l("солнце", "sun"), l("запад", "west"), l("взлетать", "to take off (of an aircraft)")], 1),
        choice(l("Как переводится: «怎么了？»?", "How do you translate: “怎么了？”?"), [l("А что?", "What do you mean?"), l("Я школьный учитель, учу учеников рисовать.", "I'm a secondary-school teacher; I teach students to draw."), l("Мы с менеджером Чжоу едем по делам в другой город, завтра самолёт.", "I'm going with Manager Zhou to do business out of town; the flight is tomorrow.")], 0),
      ],
    },
    {
      scene: l("Дома", "At home"),
      audio: "12-2",
      lines: [
        ["A", "我要跟周经理去外地办事，明天的飞机。", "wǒ yào gēn zhōu jīng lǐ qù wài dì bàn shì, míng tiān de fēi jī.", "Мы с менеджером Чжоу едем по делам в другой город, завтра самолёт.", "I'm going with Manager Zhou to do business out of town; the flight is tomorrow."],
        ["B", "那我帮你把衣服放到行李箱里吧。什么时候回来？", "nà wǒ bāng nǐ bǎ yī fú fàng dào xíng lǐ xiāng lǐ ba. shén me shí hòu huí lái?", "Тогда я помогу тебе сложить одежду в чемодан. Когда вернёшься?", "Then let me put your clothes into the suitcase. When will you be back?"],
        ["A", "一个星期就回来。", "yī gè xīng qī jiù huí lái.", "Вернусь уже через неделю.", "I'll be back in a week."],
        ["B", "啊？一个星期以后才回来？", "a? yī gè xīng qī yǐ hòu cái huí lái?", "Что? Только через неделю вернёшься?", "What? Not back until a week later?"],
        ["A", "你要自己照顾好自己，我已经给你准备好吃的和喝的了。", "nǐ yào zì jǐ zhào gù hǎo zì jǐ, wǒ yǐ jīng gěi nǐ zhǔn bèi hǎo chī de hé hē de le.", "Ты должна хорошо заботиться о себе сама, я уже приготовил тебе еду и питьё.", "You must take good care of yourself. I've already prepared food and drink for you."],
        ["B", "好吧。我已经把我的照片放在你的包里了。", "hǎo ba. wǒ yǐ jīng bǎ wǒ de zhào piàn fàng zài nǐ de bāo lǐ le.", "Хорошо. Я уже положила свою фотографию в твою сумку.", "OK. I've already put my photo in your bag."],
      ],
      words: [
        ["行李箱", "xínglǐxiāng", "чемодан", "luggage, suitcase"],
        ["自己", "zìjǐ", "сам, себя", "self"],
        ["包", "bāo", "сумка", "bag, sack"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["行李箱", l("чемодан", "luggage, suitcase")], ["自己", l("сам, себя", "self")], ["包", l("сумка", "bag, sack")]]),
        choice(l("Что значит «自己»?", "What does “自己” mean?"), [l("рисовать; рисунок", "to draw, to paint; drawing"), l("сам, себя", "self"), l("нуждаться, требоваться", "to need")], 1),
        choice(l("Как переводится: «那我帮你把衣服放到行李箱里吧。什么时候回来？»?", "How do you translate: “那我帮你把衣服放到行李箱里吧。什么时候回来？”?"), [l("Вернусь уже через неделю.", "I'll be back in a week."), l("У вас есть деньги? Когда водитель довёз меня до аэропорта, я только заметил, что забыл кошелёк.", "Do you have any money? When the driver took me to the airport, I only then realised I'd forgotten my wallet."), l("Тогда я помогу тебе сложить одежду в чемодан. Когда вернёшься?", "Then let me put your clothes into the suitcase. When will you be back?")], 2),
      ],
    },
    {
      scene: l("В аэропорту", "At the airport"),
      audio: "12-3",
      lines: [
        ["A", "你怎么才来？", "nǐ zěn me cái lái?", "Почему ты так поздно?", "Why have you only just arrived?"],
        ["B", "对不起，周经理，来机场的路上我才发现忘带护照了。", "duì bù qǐ, zhōu jīng lǐ, lái jī chǎng de lù shàng wǒ cái fā xiàn wàng dài hù zhào le.", "Простите, менеджер Чжоу, по дороге в аэропорт я только обнаружил, что забыл паспорт.", "Sorry, Manager Zhou. On the way to the airport I only then found I had forgotten my passport."],
        ["A", "快点吧，飞机就要起飞了。", "kuài diǎn ba, fēi jī jiù yào qǐ fēi le.", "Скорее, самолёт сейчас взлетит.", "Hurry up, the plane is about to take off."],
        ["B", "您有钱吗？司机把我送到机场的时候，我才发现忘记带钱包了。", "nín yǒu qián ma? sī jī bǎ wǒ sòng dào jī chǎng de shí hòu, wǒ cái fā xiàn wàng jì dài qián bāo le.", "У вас есть деньги? Когда водитель довёз меня до аэропорта, я только заметил, что забыл кошелёк.", "Do you have any money? When the driver took me to the airport, I only then realised I'd forgotten my wallet."],
        ["A", "我看你还是把重要的东西放在我这儿吧。", "wǒ kàn nǐ hái shì bǎ zhòng yào de dōng xī fàng zài wǒ zhè ér ba.", "По-моему, тебе лучше оставить важные вещи у меня.", "I think you'd better leave the important things with me."],
      ],
      words: [
        ["发现", "fāxiàn", "обнаружить, заметить", "to discover"],
        ["护照", "hùzhào", "паспорт", "passport"],
        ["起飞", "qǐfēi", "взлетать", "to take off (of an aircraft)"],
        ["司机", "sījī", "водитель", "driver"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["发现", l("обнаружить, заметить", "to discover")], ["护照", l("паспорт", "passport")], ["起飞", l("взлетать", "to take off (of an aircraft)")], ["司机", l("водитель", "driver")]]),
        choice(l("Что значит «起飞»?", "What does “起飞” mean?"), [l("обнаружить, заметить", "to discover"), l("сам, себя", "self"), l("взлетать", "to take off (of an aircraft)")], 2),
        choice(l("Как переводится: «对不起，周经理，来机场的路上我才发现忘带护照了。»?", "How do you translate: “对不起，周经理，来机场的路上我才发现忘带护照了。”?"), [l("По-моему, тебе лучше оставить важные вещи у меня.", "I think you'd better leave the important things with me."), l("но на каждом уроке обязательно есть ученики, забывшие взять карандаш,", "but at every lesson some students always forget their pencils,"), l("Простите, менеджер Чжоу, по дороге в аэропорт я только обнаружил, что забыл паспорт.", "Sorry, Manager Zhou. On the way to the airport I only then found I had forgotten my passport.")], 2),
      ],
    },
    {
      scene: l("Читаем: учитель рисования", "Reading: an art teacher"),
      audio: "12-4",
      lines: [
        ["A", "我是一个中学老师，教学生画画儿。", "wǒ shì yī gè zhōng xué lǎo shī, jiào xué shēng huà huà ér.", "Я школьный учитель, учу учеников рисовать.", "I'm a secondary-school teacher; I teach students to draw."],
        ["A", "每次下课前，我都会把下次学生需要带的东西写在黑板上，", "měi cì xià kè qián, wǒ dōu huì bǎ xià cì xué shēng xū yào dài de dōng xī xiě zài hēi bǎn shàng,", "Перед каждым концом урока я пишу на доске, что ученикам нужно принести в следующий раз,", "Before every class ends I write on the blackboard what the students need to bring next time,"],
        ["A", "但是每次上课时，总会有学生忘了拿铅笔，", "dàn shì měi cì shàng kè shí, zǒng huì yǒu xué shēng wàng le ná qiān bǐ,", "но на каждом уроке обязательно есть ученики, забывшие взять карандаш,", "but at every lesson some students always forget their pencils,"],
        ["A", "所以我有点儿生气，不是因为他们没带铅笔，是因为他们没有好的学习习惯。", "suǒ yǐ wǒ yǒu diǎn ér shēng qì, bù shì yīn wèi tā men méi dài qiān bǐ, shì yīn wèi tā men méi yǒu hǎo de xué xí xí guàn.", "поэтому я немного сержусь — не потому, что у них нет карандашей, а потому, что у них нет хороших привычек в учёбе.", "so I get a bit angry — not because they didn't bring pencils, but because they have no good study habits."],
      ],
      words: [
        ["教", "jiào", "учить, преподавать", "to teach"],
        ["画", "huà", "рисовать; рисунок", "to draw, to paint; drawing"],
        ["需要", "xūyào", "нуждаться, требоваться", "to need"],
        ["黑板", "hēibǎn", "классная доска", "blackboard"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["教", l("учить, преподавать", "to teach")], ["画", l("рисовать; рисунок", "to draw, to paint; drawing")], ["需要", l("нуждаться, требоваться", "to need")], ["黑板", l("классная доска", "blackboard")]]),
        choice(l("Что значит «需要»?", "What does “需要” mean?"), [l("учить, преподавать", "to teach"), l("сумка", "bag, sack"), l("нуждаться, требоваться", "to need")], 2),
        choice(l("Как переводится: «每次下课前，我都会把下次学生需要带的东西写在黑板上，»?", "How do you translate: “每次下课前，我都会把下次学生需要带的东西写在黑板上，”?"), [l("Перед каждым концом урока я пишу на доске, что ученикам нужно принести в следующий раз,", "Before every class ends I write on the blackboard what the students need to bring next time,"), l("По-моему, тебе лучше оставить важные вещи у меня.", "I think you'd better leave the important things with me."), l("Что? Только через неделю вернёшься?", "What? Not back until a week later?")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("«才» и «就»", "Comparison of “才” and “就”"),
      blocks: [
        { type: 'p', text: l("Оба слова стоят перед глаголом. «就» — говорящий считает, что действие произошло рано, быстро или легко. «才» — говорящий считает, что действие произошло поздно, медленно или с трудом.", "Both words go before a verb. “就”: the speaker thinks the action happened early, quickly or smoothly. “才”: the speaker thinks it happened late, slowly or with difficulty.") },
        { type: 'examples', items: [
          { ko: "我早上五点就起床了。", tr: l("Я встал уже в пять утра.", "I got up as early as five in the morning.") },
          { ko: "坐飞机一个小时就到了。", tr: l("На самолёте всего час.", "By plane it only takes an hour.") },
          { ko: "八点上课，他九点才起床。", tr: l("Урок в восемь, а он встаёт только в девять.", "Class is at eight, but he doesn't get up until nine.") },
          { ko: "来机场的路上我才发现忘带护照了。", tr: l("Только по дороге в аэропорт я обнаружил, что забыл паспорт.", "Only on the way to the airport did I discover I'd forgotten my passport.") },
        ] },
      ],
    },
    {
      title: l("Предложение с «把» (2): A把B + V + 在/到/给", "The 把-sentence (2): A把B + V + 在/到/给"),
      blocks: [
        { type: 'p', text: l("«A把B + V + 在/到 + место» показывает, что действие изменило положение предмета. «A把B + V + 给 + кому-то» — предмет перешёл к другому человеку.", "“A把B + V + 在/到 + place” shows an action has changed the position of a thing. “A把B + V + 给 + someone” shows an object passing to another person.") },
        { type: 'examples', items: [
          { ko: "我把照片放在你包里了。", tr: l("Я положила свою фотографию в твою сумку.", "I put my photo in your bag.") },
          { ko: "老师把作业放在桌子上了。", tr: l("Учитель положил задание на стол.", "The teacher put the homework on the table.") },
          { ko: "我帮你把衣服放到行李箱里吧。", tr: l("Давай я положу твою одежду в чемодан.", "Let me put your clothes into the suitcase.") },
          { ko: "我把鲜花送给老师了。", tr: l("Я подарил цветы учителю.", "I gave the flowers to the teacher.") },
          { ko: "我朋友把书借给我了。", tr: l("Друг одолжил мне книгу.", "My friend lent me the book.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «司机»?", "What does “司机” mean?"), [l("учить, преподавать", "to teach"), l("сердиться", "angry"), l("водитель", "driver")], 2),
    choice(l("Какое слово значит «учить, преподавать»?", "Which word means “to teach”?"), ["需要", "教", "起飞"], 1),
    choice(l("Как переводится: «你要自己照顾好自己，我已经给你准备好吃的和喝的了。»?", "How do you translate: “你要自己照顾好自己，我已经给你准备好吃的和喝的了。”?"), [l("Перед каждым концом урока я пишу на доске, что ученикам нужно принести в следующий раз,", "Before every class ends I write on the blackboard what the students need to bring next time,"), l("Хорошо. Я уже положила свою фотографию в твою сумку.", "OK. I've already put my photo in your bag."), l("Ты должна хорошо заботиться о себе сама, я уже приготовил тебе еду и питьё.", "You must take good care of yourself. I've already prepared food and drink for you.")], 2),
    choice(l("Что значит «生气»?", "What does “生气” mean?"), [l("паспорт", "passport"), l("сердиться", "angry"), l("солнце", "sun")], 1),
    tf(l("«需要» — «чемодан».", "“需要” means “luggage, suitcase”."), false, l("Нет: 需要 — нуждаться, требоваться.", "No: 需要 means to need.")),
    listen("行李箱", [l("взлетать", "to take off (of an aircraft)"), l("классная доска", "blackboard"), l("чемодан", "luggage, suitcase")], 2),
    choice(l("Какое слово значит «запад»?", "Which word means “west”?"), ["包", "画", "西"], 2),
    choice(l("Как переводится: «对不起，周经理，来机场的路上我才发现忘带护照了。»?", "How do you translate: “对不起，周经理，来机场的路上我才发现忘带护照了。”?"), [l("Простите, менеджер Чжоу, по дороге в аэропорт я только обнаружил, что забыл паспорт.", "Sorry, Manager Zhou. On the way to the airport I only then found I had forgotten my passport."), l("Что? Только через неделю вернёшься?", "What? Not back until a week later?"), l("Мы с менеджером Чжоу едем по делам в другой город, завтра самолёт.", "I'm going with Manager Zhou to do business out of town; the flight is tomorrow.")], 0),
    choice(l("Что значит «发现»?", "What does “发现” mean?"), [l("обнаружить, заметить", "to discover"), l("классная доска", "blackboard"), l("паспорт", "passport")], 0),
    choice(l("Какое слово значит «сумка»?", "Which word means “bag, sack”?"), ["画", "黑板", "包"], 2),
    choice(l("Как переводится: «您有钱吗？司机把我送到机场的时候，我才发现忘记带钱包了。»?", "How do you translate: “您有钱吗？司机把我送到机场的时候，我才发现忘记带钱包了。”?"), [l("А что?", "What do you mean?"), l("поэтому я немного сержусь — не потому, что у них нет карандашей, а потому, что у них нет хороших привычек в учёбе.", "so I get a bit angry — not because they didn't bring pencils, but because they have no good study habits."), l("У вас есть деньги? Когда водитель довёз меня до аэропорта, я только заметил, что забыл кошелёк.", "Do you have any money? When the driver took me to the airport, I only then realised I'd forgotten my wallet.")], 2),
    choice(l("Что значит «起飞»?", "What does “起飞” mean?"), [l("рисовать; рисунок", "to draw, to paint; drawing"), l("сам, себя", "self"), l("взлетать", "to take off (of an aircraft)")], 2),
    tf(l("«黑板» — «классная доска».", "“黑板” means “blackboard”."), true),
    listen("护照", [l("паспорт", "passport"), l("чемодан", "luggage, suitcase"), l("обнаружить, заметить", "to discover")], 0),
    choice(l("Какое слово значит «солнце»?", "Which word means “sun”?"), ["太阳", "起飞", "自己"], 0),
    choice(l("Как переводится: «你怎么才来？»?", "How do you translate: “你怎么才来？”?"), [l("Почему ты так поздно?", "Why have you only just arrived?"), l("Вернусь уже через неделю.", "I'll be back in a week."), l("Тогда я помогу тебе сложить одежду в чемодан. Когда вернёшься?", "Then let me put your clothes into the suitcase. When will you be back?")], 0),
    choice(l("Что значит «自己»?", "What does “自己” mean?"), [l("сам, себя", "self"), l("учить, преподавать", "to teach"), l("запад", "west")], 0),
    choice(l("Какое слово значит «рисовать; рисунок»?", "Which word means “to draw, to paint; drawing”?"), ["画", "发现", "包"], 0),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["司机", l("водитель", "driver")], ["教", l("учить, преподавать", "to teach")], ["生气", l("сердиться", "angry")], ["需要", l("нуждаться, требоваться", "to need")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["行李箱", l("чемодан", "luggage, suitcase")], ["西", l("запад", "west")], ["发现", l("обнаружить, заметить", "to discover")], ["包", l("сумка", "bag, sack")]]),
  ],
};
