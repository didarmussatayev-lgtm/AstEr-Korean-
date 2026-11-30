import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 14 · 你把水果拿过来 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 14,
  emoji: "🍉",
  title: l("Принеси фрукты сюда (你把水果拿过来)", "Please bring the fruit here (你把水果拿过来)"),
  goal: l("Говорить, что нужно сделать с предметом, чтобы получить результат или переместить его (конструкция «把»), и о последовательности действий («сначала…, потом…»).", "Say what to do with a thing to get a result or move it (the 把 sentence) and describe a sequence of actions (\"first…, then…\")."),
  texts: [
    {
      scene: l("Дома", "At home"),
      audio: "14-1",
      lines: [
        ["A", "客人就要来了，你怎么还不打扫房间啊？", "kè rén jiù yào lái le, nǐ zěn me hái bù dǎ sǎo fáng jiān a?", "Гости сейчас придут, а ты ещё не убрал комнату?", "The guests are about to arrive. Why haven't you cleaned the room yet?"],
        ["B", "别着急，我让孩子们打扫呢，客人来的时候，他们会把房间打扫干净。", "bié zhe jí, wǒ ràng hái zi men dǎ sǎo ne, kè rén lái de shí hòu, tā men huì bǎ fáng jiān dǎ sǎo gàn jìng.", "Не волнуйся, я велел детям убрать, к приходу гостей они приведут комнату в порядок.", "Don't worry, I've asked the children to do it; by the time the guests come they'll have cleaned the room."],
        ["A", "那你也不能看电视啊。", "nà nǐ yě bù néng kàn diàn shì a.", "Но ты всё равно не должен смотреть телевизор.", "Even so, you can't watch TV."],
        ["B", "你让我做什么？", "nǐ ràng wǒ zuò shén me?", "Что ты хочешь, чтобы я сделал?", "What do you want me to do?"],
        ["A", "先把茶和杯子放好，然后把冰箱里的西瓜拿出来。", "xiān bǎ chá hé bēi zi fàng hǎo, rán hòu bǎ bīng xiāng lǐ de xī guā ná chū lái.", "Сначала поставь чай и чашки, потом достань арбуз из холодильника.", "First put the tea and cups out, then take the watermelon out of the fridge."],
        ["B", "太热了，我还是先把空调打开吧。", "tài rè le, wǒ hái shì xiān bǎ kōng diào dǎ kāi ba.", "Слишком жарко, я лучше сначала включу кондиционер.", "It's too hot; I'd better turn on the air conditioner first."],
      ],
      words: [
        ["打扫", "dǎsǎo", "убирать, подметать", "to clean, to sweep"],
        ["干净", "gānjìng", "чистый", "clean"],
        ["然后", "ránhòu", "потом, после этого", "then, after that"],
        ["冰箱", "bīngxiāng", "холодильник", "refrigerator"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["打扫", l("убирать, подметать", "to clean, to sweep")], ["干净", l("чистый", "clean")], ["然后", l("потом, после этого", "then, after that")], ["冰箱", l("холодильник", "refrigerator")]]),
        choice(l("Что значит «然后»?", "What does “然后” mean?"), [l("простой", "simple"), l("дует ветер", "to be windy"), l("потом, после этого", "then, after that")], 2),
        choice(l("Как переводится: «别着急，我让孩子们打扫呢，客人来的时候，他们会把房间打扫干净。»?", "How do you translate: “别着急，我让孩子们打扫呢，客人来的时候，他们会把房间打扫干净。”?"), [l("Не волнуйся, я велел детям убрать, к приходу гостей они приведут комнату в порядок.", "Don't worry, I've asked the children to do it; by the time the guests come they'll have cleaned the room."), l("Луна сегодня прекрасна, как белая тарелка.", "The moon is lovely tonight, like a white plate."), l("Можно сделать рис с яблоком, с бананом, а если хочешь — и с арбузом. Больше свежих фруктов полезно для здоровья.", "You can make apple rice or banana rice, and if you like, watermelon rice too. Eating more fresh fruit is good for your health.")], 0),
      ],
    },
    {
      scene: l("По телефону", "On the phone"),
      audio: "14-2",
      lines: [
        ["A", "你在忙什么呢？刚才打你的手机你也不接。", "nǐ zài máng shén me ne? gāng cái dǎ nǐ de shǒu jī nǐ yě bù jiē.", "Чем ты занят? Только что звонил тебе на мобильный, а ты не взял трубку.", "What are you busy with? You didn't answer when I called your mobile just now."],
        ["B", "对不起，我刚洗了个澡，没听见。有什么事吗？", "duì bù qǐ, wǒ gāng xǐ le gè zǎo, méi tīng jiàn. yǒu shén me shì ma?", "Простите, я только что принимал душ и не услышал. Что-то случилось?", "Sorry, I had just taken a shower and didn't hear it. Is something up?"],
        ["A", "我想问问你公司里的一些事情。", "wǒ xiǎng wèn wèn nǐ gōng sī lǐ de yī xiē shì qíng.", "Я хотел спросить тебя о некоторых делах в компании.", "I wanted to ask you about some things at your company."],
        ["B", "你先等一下，我去把电视关了。", "nǐ xiān děng yī xià, wǒ qù bǎ diàn shì guān le.", "Подожди немного, я пойду выключу телевизор.", "Wait a moment; I'll go and turn off the TV."],
        ["A", "没关系，你先把电视节目看完吧，然后再给我回电话。", "méi guān xì, nǐ xiān bǎ diàn shì jié mù kàn wán ba, rán hòu zài gěi wǒ huí diàn huà.", "Ничего, сначала досмотри передачу, а потом перезвони мне.", "It's OK. Finish the TV programme first, then call me back."],
      ],
      words: [
        ["洗澡", "xǐzǎo", "мыться, принимать ванну", "to take a shower"],
        ["节目", "jiémù", "программа, передача", "programme"],
      ],
      ex: [
        choice(l("Что значит «节目»?", "What does “节目” mean?"), [l("программа, передача", "programme"), l("история, рассказ", "story"), l("луна", "moon")], 0),
        choice(l("Как переводится: «对不起，我刚洗了个澡，没听见。有什么事吗？»?", "How do you translate: “对不起，我刚洗了个澡，没听见。有什么事吗？”?"), [l("Можно сделать рис с яблоком, с бананом, а если хочешь — и с арбузом. Больше свежих фруктов полезно для здоровья.", "You can make apple rice or banana rice, and if you like, watermelon rice too. Eating more fresh fruit is good for your health."), l("Я хотел спросить тебя о некоторых делах в компании.", "I wanted to ask you about some things at your company."), l("Простите, я только что принимал душ и не услышал. Что-то случилось?", "Sorry, I had just taken a shower and didn't hear it. Is something up?")], 2),
      ],
    },
    {
      scene: l("У Сяомина дома", "At Xiaoming's home"),
      audio: "14-3",
      lines: [
        ["A", "今晚的月亮真漂亮，像白色的盘子一样。", "jīn wǎn de yuè liàng zhēn piāo liàng, xiàng bái sè de pán zi yī yàng.", "Луна сегодня прекрасна, как белая тарелка.", "The moon is lovely tonight, like a white plate."],
        ["B", "是啊，外边也不刮风，我们坐在外边一边看月亮一边吃东西，怎么样？", "shì a, wài biān yě bù guā fēng, wǒ men zuò zài wài biān yī biān kàn yuè liàng yī biān chī dōng xī, zěn me yàng?", "Да, и ветра на улице нет. Давай посидим снаружи, будем смотреть на луну и есть. Как тебе?", "Yes, and there's no wind outside. How about sitting out there, watching the moon and eating?"],
        ["A", "好啊，我先把桌椅搬出去，然后你把水果拿过来，我们听叔叔阿姨讲讲他们年轻时候的故事。", "hǎo a, wǒ xiān bǎ zhuō yǐ bān chū qù, rán hòu nǐ bǎ shuǐ guǒ ná guò lái, wǒ men tīng shū shū ā yí jiǎng jiǎng tā men nián qīng shí hòu de gù shì.", "Хорошо, я сначала вынесу стол и стулья, потом ты принеси фрукты, и мы послушаем рассказы дяди и тёти об их молодости.", "Good. I'll carry out the table and chairs first, then you bring the fruit, and we can hear Uncle and Auntie tell stories of when they were young."],
        ["B", "太好了！记得给大山打个电话，让他马上过来。", "tài hǎo le! jì dé gěi dà shān dǎ gè diàn huà, ràng tā mǎ shàng guò lái.", "Отлично! Не забудь позвонить Дашаню, пусть сейчас же приходит.", "Great! Remember to phone Dashan and ask him to come right over."],
        ["A", "不用打了，你听外边的声音，一定是大山。", "bù yòng dǎ le, nǐ tīng wài biān de shēng yīn, yī dìng shì dà shān.", "Не нужно звонить. Послушай, что за шум снаружи — наверняка Дашань.", "No need. Listen to the sound outside — it must be Dashan."],
      ],
      words: [
        ["月亮", "yuèliàng", "луна", "moon"],
        ["像", "xiàng", "быть похожим; как", "to be like, to resemble"],
        ["盘子", "pánzi", "тарелка", "plate"],
        ["刮风", "guāfēng", "дует ветер", "to be windy"],
        ["叔叔", "shūshū", "дядя (младший брат отца), «дядя»", "uncle"],
        ["阿姨", "āyí", "тётя; «тётя»", "aunt"],
        ["故事", "gùshì", "история, рассказ", "story"],
        ["声音", "shēngyīn", "звук, голос", "sound, voice"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["月亮", l("луна", "moon")], ["像", l("быть похожим; как", "to be like, to resemble")], ["盘子", l("тарелка", "plate")], ["刮风", l("дует ветер", "to be windy")]]),
        choice(l("Что значит «叔叔»?", "What does “叔叔” mean?"), [l("тарелка", "plate"), l("холодильник", "refrigerator"), l("дядя (младший брат отца), «дядя»", "uncle")], 2),
        choice(l("Как переводится: «是啊，外边也不刮风，我们坐在外边一边看月亮一边吃东西，怎么样？»?", "How do you translate: “是啊，外边也不刮风，我们坐在外边一边看月亮一边吃东西，怎么样？”?"), [l("Не нужно звонить. Послушай, что за шум снаружи — наверняка Дашань.", "No need. Listen to the sound outside — it must be Dashan."), l("Да, и ветра на улице нет. Давай посидим снаружи, будем смотреть на луну и есть. Как тебе?", "Yes, and there's no wind outside. How about sitting out there, watching the moon and eating?"), l("Можно сделать рис с яблоком, с бананом, а если хочешь — и с арбузом. Больше свежих фруктов полезно для здоровья.", "You can make apple rice or banana rice, and if you like, watermelon rice too. Eating more fresh fruit is good for your health.")], 1),
      ],
    },
    {
      scene: l("Читаем: рис с фруктами", "Reading: fruit rice"),
      audio: "14-4",
      lines: [
        ["A", "你吃过水果饭吗？你在饭馆的菜单上见过水果饭吗？", "nǐ chī guò shuǐ guǒ fàn ma? nǐ zài fàn guǎn de cài dān shàng jiàn guò shuǐ guǒ fàn ma?", "Ты когда-нибудь ел рис с фруктами? Видел его в меню ресторана?", "Have you ever eaten fruit rice? Have you seen it on a restaurant menu?"],
        ["A", "你想学着做水果饭吗？其实做水果饭很简单，", "nǐ xiǎng xué zhe zuò shuǐ guǒ fàn ma? qí shí zuò shuǐ guǒ fàn hěn jiǎn dān,", "Хочешь научиться его готовить? На самом деле это очень просто:", "Would you like to learn to make it? Actually it's very simple:"],
        ["A", "先把米饭做好，然后再把一块块新鲜的水果放进去，水果饭就做好了。", "xiān bǎ mǐ fàn zuò hǎo, rán hòu zài bǎ yī kuài kuài xīn xiān de shuǐ guǒ fàng jìn qù, shuǐ guǒ fàn jiù zuò hǎo le.", "сначала приготовь рис, затем положи в него кусочки свежих фруктов — и рис с фруктами готов.", "cook the rice first, then put in pieces of fresh fruit, and the fruit rice is done."],
        ["A", "你可以做苹果饭、香蕉饭，如果你愿意，还可以做西瓜饭。多吃新鲜水果对身体好。", "nǐ kě yǐ zuò píng guǒ fàn, xiāng jiāo fàn, rú guǒ nǐ yuàn yì, hái kě yǐ zuò xī guā fàn. duō chī xīn xiān shuǐ guǒ duì shēn tǐ hǎo.", "Можно сделать рис с яблоком, с бананом, а если хочешь — и с арбузом. Больше свежих фруктов полезно для здоровья.", "You can make apple rice or banana rice, and if you like, watermelon rice too. Eating more fresh fruit is good for your health."],
      ],
      words: [
        ["菜单", "càidān", "меню", "menu"],
        ["简单", "jiǎndān", "простой", "simple"],
        ["香蕉", "xiāngjiāo", "банан", "banana"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["菜单", l("меню", "menu")], ["简单", l("простой", "simple")], ["香蕉", l("банан", "banana")]]),
        choice(l("Что значит «简单»?", "What does “简单” mean?"), [l("банан", "banana"), l("звук, голос", "sound, voice"), l("простой", "simple")], 2),
        choice(l("Как переводится: «你想学着做水果饭吗？其实做水果饭很简单，»?", "How do you translate: “你想学着做水果饭吗？其实做水果饭很简单，”?"), [l("Хочешь научиться его готовить? На самом деле это очень просто:", "Would you like to learn to make it? Actually it's very simple:"), l("Луна сегодня прекрасна, как белая тарелка.", "The moon is lovely tonight, like a white plate."), l("Простите, я только что принимал душ и не услышал. Что-то случилось?", "Sorry, I had just taken a shower and didn't hear it. Is something up?")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Предложение с «把» (3): A把B + V + результативное / направления дополнение", "The 把-sentence (3): A把B + V + complement of result / direction"),
      blocks: [
        { type: 'p', text: l("«A把B + V + результативное или направления дополнение» показывает, что действие над определённым предметом привело к результату или к перемещению.", "“A把B + V + complement of result / direction” shows that an action on a definite thing has produced a result or moved it.") },
        { type: 'examples', items: [
          { ko: "我把衣服洗干净了。", tr: l("Я выстирал одежду дочиста.", "I washed the clothes clean.") },
          { ko: "妈妈还没把饭做好呢。", tr: l("Мама ещё не приготовила еду.", "Mum hasn't finished cooking yet.") },
          { ko: "你把水果拿过来。", tr: l("Принеси фрукты сюда.", "Bring the fruit over here.") },
          { ko: "他们会把房间打扫干净。", tr: l("Они приберутся в комнате.", "They'll clean the room.") },
        ] },
      ],
    },
    {
      title: l("Конструкция «先……，再/又……，然后……»", "The structure “先……，再/又……，然后……”"),
      blocks: [
        { type: 'p', text: l("Конструкция показывает последовательность действий: «сначала…, потом…, а затем…». «再» — действие ещё не произошло, «又» — уже произошло.", "This structure shows a sequence of actions: “first…, then…, and then…”. “再” means the action hasn't happened yet; “又” means it has.") },
        { type: 'examples', items: [
          { ko: "回家以后，我先做作业，然后吃饭。", tr: l("Придя домой, я сначала делаю уроки, потом ем.", "After getting home I do my homework first, then eat.") },
          { ko: "我先坐了一个小时公共汽车，又坐了一会儿地铁才到小刚家。", tr: l("Сначала я час ехал на автобусе, потом ещё немного на метро и только так добрался до дома Сяогана.", "I took a bus for an hour, then the subway for a while before I got to Xiaogang's home.") },
          { ko: "你先把电视节目看完吧，然后再给我回电话。", tr: l("Сначала досмотри передачу, а потом перезвони мне.", "Finish the TV programme first, then call me back.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «声音»?", "What does “声音” mean?"), [l("звук, голос", "sound, voice"), l("программа, передача", "programme"), l("тарелка", "plate")], 0),
    choice(l("Какое слово значит «меню»?", "Which word means “menu”?"), ["打扫", "菜单", "干净"], 1),
    choice(l("Как переводится: «对不起，我刚洗了个澡，没听见。有什么事吗？»?", "How do you translate: “对不起，我刚洗了个澡，没听见。有什么事吗？”?"), [l("Сначала поставь чай и чашки, потом достань арбуз из холодильника.", "First put the tea and cups out, then take the watermelon out of the fridge."), l("Простите, я только что принимал душ и не услышал. Что-то случилось?", "Sorry, I had just taken a shower and didn't hear it. Is something up?"), l("Луна сегодня прекрасна, как белая тарелка.", "The moon is lovely tonight, like a white plate.")], 1),
    choice(l("Что значит «叔叔»?", "What does “叔叔” mean?"), [l("банан", "banana"), l("дядя (младший брат отца), «дядя»", "uncle"), l("программа, передача", "programme")], 1),
    tf(l("«然后» — «потом, после этого».", "“然后” means “then, after that”."), true),
    listen("故事", [l("дядя (младший брат отца), «дядя»", "uncle"), l("история, рассказ", "story"), l("мыться, принимать ванну", "to take a shower")], 1),
    choice(l("Какое слово значит «холодильник»?", "Which word means “refrigerator”?"), ["盘子", "像", "冰箱"], 2),
    choice(l("Как переводится: «你想学着做水果饭吗？其实做水果饭很简单，»?", "How do you translate: “你想学着做水果饭吗？其实做水果饭很简单，”?"), [l("Хочешь научиться его готовить? На самом деле это очень просто:", "Would you like to learn to make it? Actually it's very simple:"), l("Слишком жарко, я лучше сначала включу кондиционер.", "It's too hot; I'd better turn on the air conditioner first."), l("Не нужно звонить. Послушай, что за шум снаружи — наверняка Дашань.", "No need. Listen to the sound outside — it must be Dashan.")], 0),
    choice(l("Что значит «刮风»?", "What does “刮风” mean?"), [l("дядя (младший брат отца), «дядя»", "uncle"), l("дует ветер", "to be windy"), l("звук, голос", "sound, voice")], 1),
    choice(l("Какое слово значит «банан»?", "Which word means “banana”?"), ["菜单", "干净", "香蕉"], 2),
    choice(l("Как переводится: «客人就要来了，你怎么还不打扫房间啊？»?", "How do you translate: “客人就要来了，你怎么还不打扫房间啊？”?"), [l("Отлично! Не забудь позвонить Дашаню, пусть сейчас же приходит.", "Great! Remember to phone Dashan and ask him to come right over."), l("Гости сейчас придут, а ты ещё не убрал комнату?", "The guests are about to arrive. Why haven't you cleaned the room yet?"), l("Чем ты занят? Только что звонил тебе на мобильный, а ты не взял трубку.", "What are you busy with? You didn't answer when I called your mobile just now.")], 1),
    choice(l("Что значит «简单»?", "What does “简单” mean?"), [l("простой", "simple"), l("быть похожим; как", "to be like, to resemble"), l("дует ветер", "to be windy")], 0),
    tf(l("«盘子» — «тарелка».", "“盘子” means “plate”."), true),
    listen("洗澡", [l("холодильник", "refrigerator"), l("тарелка", "plate"), l("мыться, принимать ванну", "to take a shower")], 2),
    choice(l("Какое слово значит «быть похожим; как»?", "Which word means “to be like, to resemble”?"), ["菜单", "像", "声音"], 1),
    choice(l("Как переводится: «你吃过水果饭吗？你在饭馆的菜单上见过水果饭吗？»?", "How do you translate: “你吃过水果饭吗？你在饭馆的菜单上见过水果饭吗？”?"), [l("Ты когда-нибудь ел рис с фруктами? Видел его в меню ресторана?", "Have you ever eaten fruit rice? Have you seen it on a restaurant menu?"), l("Слишком жарко, я лучше сначала включу кондиционер.", "It's too hot; I'd better turn on the air conditioner first."), l("Что ты хочешь, чтобы я сделал?", "What do you want me to do?")], 0),
    choice(l("Что значит «打扫»?", "What does “打扫” mean?"), [l("убирать, подметать", "to clean, to sweep"), l("холодильник", "refrigerator"), l("чистый", "clean")], 0),
    choice(l("Какое слово значит «луна»?", "Which word means “moon”?"), ["故事", "打扫", "月亮"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["声音", l("звук, голос", "sound, voice")], ["菜单", l("меню", "menu")], ["叔叔", l("дядя (младший брат отца), «дядя»", "uncle")], ["然后", l("потом, после этого", "then, after that")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["故事", l("история, рассказ", "story")], ["冰箱", l("холодильник", "refrigerator")], ["刮风", l("дует ветер", "to be windy")], ["香蕉", l("банан", "banana")]]),
  ],
};
