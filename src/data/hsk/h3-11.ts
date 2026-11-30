import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 11 · 别忘了把空调关了 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 11,
  emoji: "❄️",
  title: l("Не забудь выключить кондиционер (别忘了把空调关了)", "Don't forget to turn off the air conditioner (别忘了把空调关了)"),
  goal: l("Говорить, что нужно сделать с определённым предметом (конструкция «把»), и называть приблизительные числа («около»).", "Say what to do with a definite thing (the 把 sentence) and give approximate numbers (\"around\")."),
  texts: [
    {
      scene: l("В классе", "In the classroom"),
      audio: "11-1",
      lines: [
        ["A", "我先走了。", "wǒ xiān zǒu le.", "Я пошёл.", "I'm off first."],
        ["B", "你去哪儿？", "nǐ qù nǎ ér?", "Куда ты?", "Where are you going?"],
        ["A", "我去图书馆借本书。", "wǒ qù tú shū guǎn jiè běn shū.", "Я иду в библиотеку взять книгу.", "I'm going to the library to borrow a book."],
        ["B", "帮我把这本词典还了吧。", "bāng wǒ bǎ zhè běn cí diǎn hái le ba.", "Верни, пожалуйста, за меня этот словарь.", "Please return this dictionary for me."],
        ["A", "好，等一会儿你离开教室的时候，记得把灯关了。", "hǎo, děng yī huì ér nǐ lí kāi jiào shì de shí hòu, jì dé bǎ dēng guān le.", "Хорошо. А ты, когда будешь уходить из класса, не забудь выключить свет.", "OK. When you leave the classroom later, remember to turn off the light."],
        ["B", "好的，放心吧。", "hǎo de, fàng xīn ba.", "Хорошо, не волнуйся.", "All right, don't worry."],
      ],
      words: [
        ["图书馆", "túshūguǎn", "библиотека", "library"],
        ["借", "jiè", "брать/давать взаймы", "to borrow, to lend"],
        ["词典", "cídiǎn", "словарь", "dictionary"],
        ["还", "hái", "возвращать", "to return"],
        ["灯", "dēng", "лампа, свет", "light, lamp"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["图书馆", l("библиотека", "library")], ["借", l("брать/давать взаймы", "to borrow, to lend")], ["词典", l("словарь", "dictionary")], ["还", l("возвращать", "to return")]]),
        choice(l("Что значит «词典»?", "What does “词典” mean?"), [l("ноутбук", "notebook, laptop"), l("лампа, свет", "light, lamp"), l("словарь", "dictionary")], 2),
        choice(l("Как переводится: «你去哪儿？»?", "How do you translate: “你去哪儿？”?"), [l("Куда ты?", "Where are you going?"), l("Я хочу продать этот компьютер и купить получше.", "I want to sell this computer and buy a better one."), l("Этот ноутбук в прошлом году, когда я его покупал, стоил около пяти тысяч юаней, а теперь гораздо дешевле.", "When I bought this laptop last year it cost around five thousand yuan; now it's much cheaper.")], 0),
      ],
    },
    {
      scene: l("В конференц-зале", "In the conference room"),
      audio: "11-2",
      lines: [
        ["A", "会议结束后，别忘记把空调关了。", "huì yì jié shù hòu, bié wàng jì bǎ kōng diào guān le.", "После окончания совещания не забудь выключить кондиционер.", "After the meeting, don't forget to turn off the air conditioner."],
        ["B", "好的。王经理两点左右来了个电话。", "hǎo de. wáng jīng lǐ liǎng diǎn zuǒ yòu lái le gè diàn huà.", "Хорошо. Около двух часов позвонил менеджер Ван.", "OK. Manager Wang phoned at around two."],
        ["A", "他已经到北京了？", "tā yǐ jīng dào běi jīng le?", "Он уже приехал в Пекин?", "Has he arrived in Beijing already?"],
        ["B", "是的，他正坐地铁来我们公司呢。", "shì de, tā zhèng zuò dì tiě lái wǒ men gōng sī ne.", "Да, он как раз едет к нам в компанию на метро.", "Yes, he's coming to our company by subway right now."],
        ["A", "等他到了就告诉我。", "děng tā dào le jiù gào sù wǒ.", "Как только он приедет, скажи мне.", "Tell me as soon as he arrives."],
      ],
      words: [
        ["会议", "huìyì", "совещание, конференция", "meeting, conference"],
        ["结束", "jiéshù", "заканчиваться, завершать", "to end, to finish"],
        ["忘记", "wàngjì", "забывать", "to forget"],
        ["空调", "kōngtiáo", "кондиционер", "air conditioner"],
        ["关", "guān", "выключать, закрывать", "to turn off, to close"],
        ["地铁", "dìtiě", "метро", "subway"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["会议", l("совещание, конференция", "meeting, conference")], ["结束", l("заканчиваться, завершать", "to end, to finish")], ["忘记", l("забывать", "to forget")], ["空调", l("кондиционер", "air conditioner")]]),
        choice(l("Что значит «空调»?", "What does “空调” mean?"), [l("привыкать; привычка", "to be used to; habit"), l("кондиционер", "air conditioner"), l("пара (счётное слово)", "pair")], 1),
        choice(l("Как переводится: «好的。王经理两点左右来了个电话。»?", "How do you translate: “好的。王经理两点左右来了个电话。”?"), [l("Этот ноутбук в прошлом году, когда я его покупал, стоил около пяти тысяч юаней, а теперь гораздо дешевле.", "When I bought this laptop last year it cost around five thousand yuan; now it's much cheaper."), l("Да, он как раз едет к нам в компанию на метро.", "Yes, he's coming to our company by subway right now."), l("Хорошо. Около двух часов позвонил менеджер Ван.", "OK. Manager Wang phoned at around two.")], 2),
      ],
    },
    {
      scene: l("В гостиной", "In the living room"),
      audio: "11-3",
      lines: [
        ["A", "还差一双筷子，你去拿一下。", "hái chà yī shuāng kuài zi, nǐ qù ná yī xià.", "Не хватает пары палочек, сходи принеси.", "We're still short of a pair of chopsticks. Go and fetch them."],
        ["B", "今天怎么做了这么多菜？", "jīn tiān zěn me zuò le zhè me duō cài?", "Почему сегодня приготовили так много блюд?", "Why have you cooked so many dishes today?"],
        ["A", "今天是你爸爸的生日。", "jīn tiān shì nǐ bà bà de shēng rì.", "Сегодня день рождения твоего отца.", "Today is your dad's birthday."],
        ["B", "真的啊？我把爸爸的生日忘了。那我们今天喝点儿啤酒吧。", "zhēn de a? wǒ bǎ bà bà de shēng rì wàng le. nà wǒ men jīn tiān hē diǎn ér pí jiǔ ba.", "Правда? Я забыл про день рождения папы. Тогда давайте сегодня выпьем пива.", "Really? I forgot Dad's birthday. Then let's have some beer today."],
        ["A", "医生说你爸爸一口酒都不能喝，别让他看见酒瓶子。", "yī shēng shuō nǐ bà bà yī kǒu jiǔ dōu bù néng hē, bié ràng tā kàn jiàn jiǔ píng zi.", "Врач сказал, что папе нельзя ни глотка спиртного. Не показывай ему бутылки.", "The doctor says your dad can't drink even a sip of alcohol. Don't let him see the bottles."],
      ],
      words: [
        ["双", "shuāng", "пара (счётное слово)", "pair"],
        ["筷子", "kuàizi", "палочки для еды", "chopsticks"],
        ["啤酒", "píjiǔ", "пиво", "beer"],
        ["口", "kǒu", "глоток, кусок (счётное слово)", "mouthful"],
        ["瓶子", "píngzi", "бутылка", "bottle"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["双", l("пара (счётное слово)", "pair")], ["筷子", l("палочки для еды", "chopsticks")], ["啤酒", l("пиво", "beer")], ["口", l("глоток, кусок (счётное слово)", "mouthful")]]),
        choice(l("Что значит «啤酒»?", "What does “啤酒” mean?"), [l("ноутбук", "notebook, laptop"), l("метро", "subway"), l("пиво", "beer")], 2),
        choice(l("Как переводится: «今天怎么做了这么多菜？»?", "How do you translate: “今天怎么做了这么多菜？”?"), [l("Почему сегодня приготовили так много блюд?", "Why have you cooked so many dishes today?"), l("После окончания совещания не забудь выключить кондиционер.", "After the meeting, don't forget to turn off the air conditioner."), l("Верни, пожалуйста, за меня этот словарь.", "Please return this dictionary for me.")], 0),
      ],
    },
    {
      scene: l("Читаем: ноутбук", "Reading: the laptop"),
      audio: "11-4",
      lines: [
        ["A", "这个笔记本电脑我去年买的时候要五千块左右，现在便宜多了。", "zhè gè bǐ jì běn diàn nǎo wǒ qù nián mǎi de shí hòu yào wǔ qiān kuài zuǒ yòu, xiàn zài biàn yí duō le.", "Этот ноутбук в прошлом году, когда я его покупал, стоил около пяти тысяч юаней, а теперь гораздо дешевле.", "When I bought this laptop last year it cost around five thousand yuan; now it's much cheaper."],
        ["A", "我想把这个电脑卖了，再买一个更好的。", "wǒ xiǎng bǎ zhè gè diàn nǎo mài le, zài mǎi yī gè gèng hǎo de.", "Я хочу продать этот компьютер и купить получше.", "I want to sell this computer and buy a better one."],
        ["A", "现在我每天起床后的第一件事就是打开电脑，看电子邮件。", "xiàn zài wǒ měi tiān qǐ chuáng hòu de dì yī jiàn shì jiù shì dǎ kāi diàn nǎo, kàn diàn zi yóu jiàn.", "Теперь первое, что я делаю каждый день после пробуждения, — включаю компьютер и смотрю электронную почту.", "Now the first thing I do after getting up every day is switch on the computer and check my e-mail."],
        ["A", "我已经很少写信，也很少用笔写字，已经习惯用电脑来学习和工作了。", "wǒ yǐ jīng hěn shǎo xiě xìn, yě hěn shǎo yòng bǐ xiě zì, yǐ jīng xí guàn yòng diàn nǎo lái xué xí hé gōng zuò le.", "Я уже редко пишу письма и редко пишу ручкой, привык учиться и работать на компьютере.", "I rarely write letters or write with a pen now; I'm used to studying and working on a computer."],
        ["A", "哪一天突然没有了电脑，我们怎么办呢？", "nǎ yī tiān tū rán méi yǒu le diàn nǎo, wǒ men zěn me bàn ne?", "Что мы будем делать, если в какой-то день вдруг не станет компьютера?", "What would we do if one day we suddenly had no computer?"],
      ],
      words: [
        ["笔记本(电脑)", "bǐjìběn(diànnǎo)", "ноутбук", "notebook, laptop"],
        ["电子邮件", "diànziyóujiàn", "электронная почта", "e-mail"],
        ["习惯", "xíguàn", "привыкать; привычка", "to be used to; habit"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["笔记本(电脑)", l("ноутбук", "notebook, laptop")], ["电子邮件", l("электронная почта", "e-mail")], ["习惯", l("привыкать; привычка", "to be used to; habit")]]),
        choice(l("Что значит «电子邮件»?", "What does “电子邮件” mean?"), [l("электронная почта", "e-mail"), l("глоток, кусок (счётное слово)", "mouthful"), l("метро", "subway")], 0),
        choice(l("Как переводится: «我想把这个电脑卖了，再买一个更好的。»?", "How do you translate: “我想把这个电脑卖了，再买一个更好的。”?"), [l("Хорошо. Около двух часов позвонил менеджер Ван.", "OK. Manager Wang phoned at around two."), l("Как только он приедет, скажи мне.", "Tell me as soon as he arrives."), l("Я хочу продать этот компьютер и купить получше.", "I want to sell this computer and buy a better one.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Предложение с «把» (1): A把B + V + ……", "The 把-sentence (1): A把B + V + ……"),
      blocks: [
        { type: 'p', text: l("Предложение с «把» показывает действие над определённым человеком или предметом. Структура: «A把B + V + ……». Чаще всего используется в просьбах и приказах. A — тот, кто делает действие, B — объект, он должен быть определённым, известным. Отрицание и модальные глаголы ставятся перед «把».", "A 把-sentence shows an action done to a definite person or thing: “A把B + V + ……”. It is often used for requests and orders. A is the doer; B is the object and must be specific or known. Negative adverbs and modal verbs go before “把”.") },
        { type: 'examples', items: [
          { ko: "请你把衣服洗了。", tr: l("Постирай, пожалуйста, одежду.", "Please wash the clothes.") },
          { ko: "帮我把这本词典还了。", tr: l("Верни за меня этот словарь.", "Return this dictionary for me.") },
          { ko: "你把灯关了吧。", tr: l("Выключи свет.", "Turn off the light.") },
          { ko: "我把爸爸的生日忘了。", tr: l("Я забыл день рождения папы.", "I forgot Dad's birthday.") },
          { ko: "你可以把空调关了吗？", tr: l("Можно выключить кондиционер?", "Could you turn off the air conditioner?") },
        ] },
      ],
    },
    {
      title: l("Приблизительные числа (2): 左右", "Expression of approximate numbers (2): 左右"),
      blocks: [
        { type: 'p', text: l("«左右» после числа выражает приблизительное количество: 三点左右 (около трёх часов), 五个左右 (около пяти), 十年左右 (лет десять).", "“左右” after a number gives an approximate quantity: 三点左右 (around three o'clock), 五个左右 (about five), 十年左右 (ten years or so).") },
        { type: 'examples', items: [
          { ko: "周末我一般十点左右起床。", tr: l("В выходные я обычно встаю около десяти.", "At weekends I usually get up around ten.") },
          { ko: "我们公司有五百人左右。", tr: l("В нашей компании около пятисот человек.", "Our company has about five hundred people.") },
          { ko: "王经理两点左右来了个电话。", tr: l("Менеджер Ван позвонил около двух часов.", "Manager Wang phoned at around two.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «电子邮件»?", "What does “电子邮件” mean?"), [l("заканчиваться, завершать", "to end, to finish"), l("электронная почта", "e-mail"), l("ноутбук", "notebook, laptop")], 1),
    choice(l("Какое слово значит «выключать, закрывать»?", "Which word means “to turn off, to close”?"), ["笔记本(电脑)", "关", "瓶子"], 1),
    choice(l("Как переводится: «是的，他正坐地铁来我们公司呢。»?", "How do you translate: “是的，他正坐地铁来我们公司呢。”?"), [l("Я иду в библиотеку взять книгу.", "I'm going to the library to borrow a book."), l("Да, он как раз едет к нам в компанию на метро.", "Yes, he's coming to our company by subway right now."), l("Теперь первое, что я делаю каждый день после пробуждения, — включаю компьютер и смотрю электронную почту.", "Now the first thing I do after getting up every day is switch on the computer and check my e-mail.")], 1),
    choice(l("Что значит «筷子»?", "What does “筷子” mean?"), [l("привыкать; привычка", "to be used to; habit"), l("палочки для еды", "chopsticks"), l("заканчиваться, завершать", "to end, to finish")], 1),
    tf(l("«图书馆» — «библиотека».", "“图书馆” means “library”."), true),
    listen("笔记本(电脑)", [l("выключать, закрывать", "to turn off, to close"), l("бутылка", "bottle"), l("ноутбук", "notebook, laptop")], 2),
    choice(l("Какое слово значит «совещание, конференция»?", "Which word means “meeting, conference”?"), ["口", "双", "会议"], 2),
    choice(l("Как переводится: «我去图书馆借本书。»?", "How do you translate: “我去图书馆借本书。”?"), [l("Я иду в библиотеку взять книгу.", "I'm going to the library to borrow a book."), l("Куда ты?", "Where are you going?"), l("Он уже приехал в Пекин?", "Has he arrived in Beijing already?")], 0),
    choice(l("Что значит «双»?", "What does “双” mean?"), [l("метро", "subway"), l("пара (счётное слово)", "pair"), l("словарь", "dictionary")], 1),
    choice(l("Какое слово значит «словарь»?", "Which word means “dictionary”?"), ["电子邮件", "词典", "啤酒"], 1),
    choice(l("Как переводится: «帮我把这本词典还了吧。»?", "How do you translate: “帮我把这本词典还了吧。”?"), [l("Верни, пожалуйста, за меня этот словарь.", "Please return this dictionary for me."), l("Что мы будем делать, если в какой-то день вдруг не станет компьютера?", "What would we do if one day we suddenly had no computer?"), l("Правда? Я забыл про день рождения папы. Тогда давайте сегодня выпьем пива.", "Really? I forgot Dad's birthday. Then let's have some beer today.")], 0),
    choice(l("Что значит «口»?", "What does “口” mean?"), [l("словарь", "dictionary"), l("глоток, кусок (счётное слово)", "mouthful"), l("привыкать; привычка", "to be used to; habit")], 1),
    tf(l("«习惯» — «привыкать; привычка».", "“习惯” means “to be used to; habit”."), true),
    listen("瓶子", [l("ноутбук", "notebook, laptop"), l("бутылка", "bottle"), l("палочки для еды", "chopsticks")], 1),
    choice(l("Какое слово значит «лампа, свет»?", "Which word means “light, lamp”?"), ["灯", "啤酒", "关"], 0),
    choice(l("Как переводится: «我先走了。»?", "How do you translate: “我先走了。”?"), [l("Я пошёл.", "I'm off first."), l("Хорошо. Около двух часов позвонил менеджер Ван.", "OK. Manager Wang phoned at around two."), l("Хорошо, не волнуйся.", "All right, don't worry.")], 0),
    choice(l("Что значит «借»?", "What does “借” mean?"), [l("брать/давать взаймы", "to borrow, to lend"), l("лампа, свет", "light, lamp"), l("библиотека", "library")], 0),
    choice(l("Какое слово значит «пиво»?", "Which word means “beer”?"), ["啤酒", "结束", "图书馆"], 0),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["电子邮件", l("электронная почта", "e-mail")], ["关", l("выключать, закрывать", "to turn off, to close")], ["筷子", l("палочки для еды", "chopsticks")], ["图书馆", l("библиотека", "library")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["笔记本(电脑)", l("ноутбук", "notebook, laptop")], ["会议", l("совещание, конференция", "meeting, conference")], ["双", l("пара (счётное слово)", "pair")], ["词典", l("словарь", "dictionary")]]),
  ],
};
