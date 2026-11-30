import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 8 · 你去哪儿我就去哪儿 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 8,
  emoji: "🐼",
  title: l("Куда ты, туда и я (你去哪儿我就去哪儿)", "I'll go wherever you go (你去哪儿我就去哪儿)"),
  goal: l("Различать «又» и «再», говорить «что хочешь — то и…», «куда ты — туда и я».", "Tell 又 from 再 and use question words in the pattern \"whatever / wherever you… I…\"."),
  texts: [
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "08-1",
      lines: [
        ["A", "听说你最近打算买房子？", "tīng shuō nǐ zuì jìn dǎ suàn mǎi fáng zi?", "Слышал, ты в последнее время собираешься купить квартиру?", "I heard you're planning to buy a flat recently?"],
        ["B", "是，昨天去看了看，今天又去看了看，明天还要再去看看。", "shì, zuó tiān qù kàn le kàn, jīn tiān yòu qù kàn le kàn, míng tiān hái yào zài qù kàn kàn.", "Да, вчера ходила смотреть, сегодня снова ходила, а завтра ещё раз пойду.", "Yes. I went to look yesterday, went again today, and will go again tomorrow."],
        ["A", "都不满意吗？", "dōu bù mǎn yì ma?", "Ни одна не понравилась?", "Aren't you satisfied with any of them?"],
        ["B", "一个没有电梯，不方便。一个有电梯，但是在二十层。", "yī gè méi yǒu diàn tī, bù fāng biàn. yī gè yǒu diàn tī, dàn shì zài èr shí céng.", "В одной нет лифта, неудобно. В другой есть лифт, но она на двадцатом этаже.", "One has no lift, which is inconvenient. One has a lift, but it's on the twentieth floor."],
        ["A", "二十层怎么了？", "èr shí céng zěn me le?", "А что не так с двадцатым этажом?", "What's wrong with the twentieth floor?"],
        ["B", "太高了，往下看多害怕啊！", "tài gāo le, wǎng xià kàn duō hài pà a!", "Слишком высоко, как страшно смотреть вниз!", "It's too high — how scary to look down!"],
      ],
      words: [
        ["又", "yòu", "снова, опять (о случившемся)", "again"],
        ["满意", "mǎnyì", "быть довольным", "to be satisfied"],
        ["电梯", "diàntī", "лифт", "elevator, lift"],
        ["层", "céng", "этаж", "floor, storey"],
        ["害怕", "hàipà", "бояться", "to be afraid, to be scared"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["又", l("снова, опять (о случившемся)", "again")], ["满意", l("быть довольным", "to be satisfied")], ["电梯", l("лифт", "elevator, lift")], ["层", l("этаж", "floor, storey")]]),
        choice(l("Что значит «电梯»?", "What does “电梯” mean?"), [l("лифт", "elevator, lift"), l("изменение, меняться", "to change; change"), l("сейчас же, немедленно", "immediately, at once")], 0),
        choice(l("Как переводится: «是，昨天去看了看，今天又去看了看，明天还要再去看看。»?", "How do you translate: “是，昨天去看了看，今天又去看了看，明天还要再去看看。”?"), [l("Да, вчера ходила смотреть, сегодня снова ходила, а завтра ещё раз пойду.", "Yes. I went to look yesterday, went again today, and will go again tomorrow."), l("Слышал, ты на следующей неделе возвращаешься на родину?", "I heard you're going back to your country next week?"), l("Давай здесь, тут тихо. Что ты хочешь выпить?", "Let's sit here; it's quiet. What would you like to drink?")], 0),
      ],
    },
    {
      scene: l("В школе", "At school"),
      audio: "08-2",
      lines: [
        ["A", "听说你下个星期就要回国了？", "tīng shuō nǐ xià gè xīng qī jiù yào huí guó le?", "Слышал, ты на следующей неделе возвращаешься на родину?", "I heard you're going back to your country next week?"],
        ["B", "是啊，真不想离开北京。", "shì a, zhēn bù xiǎng lí kāi běi jīng.", "Да, мне совсем не хочется покидать Пекин.", "Yes, I really don't want to leave Beijing."],
        ["A", "我下星期不在北京，不能去机场送你了。", "wǒ xià xīng qī bù zài běi jīng, bù néng qù jī chǎng sòng nǐ le.", "На следующей неделе меня не будет в Пекине, поэтому я не смогу проводить тебя в аэропорту.", "I won't be in Beijing next week, so I can't see you off at the airport."],
        ["B", "没关系，你忙吧。", "méi guān xì, nǐ máng ba.", "Ничего, занимайся своими делами.", "That's OK, you carry on with your work."],
        ["A", "这个小熊猫送给你，欢迎你以后再到中国来。", "zhè gè xiǎo xióng māo sòng gěi nǐ, huān yíng nǐ yǐ hòu zài dào zhōng guó lái.", "Дарю тебе эту маленькую панду. Приезжай ещё в Китай.", "This little panda is for you. You're welcome to come to China again."],
        ["B", "谢谢。希望以后能再见面。", "xiè xiè. xī wàng yǐ hòu néng zài jiàn miàn.", "Спасибо. Надеюсь, мы ещё увидимся.", "Thanks. I hope we can meet again."],
      ],
      words: [
        ["熊猫", "xióngmāo", "панда", "panda"],
        ["见面", "jiànmiàn", "встречаться, видеться", "to meet"],
      ],
      ex: [
        choice(l("Что значит «见面»?", "What does “见面” mean?"), [l("кола", "cola, Coke"), l("тихий, спокойный", "quiet"), l("встречаться, видеться", "to meet")], 2),
        choice(l("Как переводится: «是啊，真不想离开北京。»?", "How do you translate: “是啊，真不想离开北京。”?"), [l("Ничего, занимайся своими делами.", "That's OK, you carry on with your work."), l("Да, мне совсем не хочется покидать Пекин.", "Yes, I really don't want to leave Beijing."), l("Дарю тебе эту маленькую панду. Приезжай ещё в Китай.", "This little panda is for you. You're welcome to come to China again.")], 1),
      ],
    },
    {
      scene: l("В кофейне", "In a coffee house"),
      audio: "08-3",
      lines: [
        ["A", "小刚，我们坐哪儿？", "xiǎo gāng, wǒ men zuò nǎ ér?", "Сяоган, где мы сядем?", "Xiaogang, where shall we sit?"],
        ["B", "你坐哪儿我就坐哪儿。", "nǐ zuò nǎ ér wǒ jiù zuò nǎ ér.", "Где сядешь ты, там и я.", "Wherever you sit, I'll sit."],
        ["A", "坐这儿吧，这儿安静。你想喝什么饮料？", "zuò zhè ér ba, zhè ér ān jìng. nǐ xiǎng hē shén me yǐn liào?", "Давай здесь, тут тихо. Что ты хочешь выпить?", "Let's sit here; it's quiet. What would you like to drink?"],
        ["B", "你喝什么我就喝什么。", "nǐ hē shén me wǒ jiù hē shén me.", "Что будешь ты, то и я.", "Whatever you drink, I'll drink."],
        ["A", "喝可乐吧。你等我一会儿，我马上回来。", "hē kě lè ba. nǐ děng wǒ yī huì ér, wǒ mǎ shàng huí lái.", "Тогда колу. Подожди меня немного, я сейчас вернусь.", "Let's have cola. Wait for me a moment; I'll be right back."],
        ["B", "小丽，你去哪儿？你去哪儿我就去哪儿。", "xiǎo lì, nǐ qù nǎ ér? nǐ qù nǎ ér wǒ jiù qù nǎ ér.", "Сяоли, ты куда? Куда ты, туда и я.", "Xiaoli, where are you going? Wherever you go, I'll go."],
        ["A", "我去洗手间。", "wǒ qù xǐ shǒu jiān.", "Я иду в туалет.", "I'm going to the restroom."],
      ],
      words: [
        ["安静", "ānjìng", "тихий, спокойный", "quiet"],
        ["可乐", "kělè", "кола", "cola, Coke"],
        ["一会儿", "yīhuìer", "немного, некоторое время", "a moment"],
        ["马上", "mǎshàng", "сейчас же, немедленно", "immediately, at once"],
        ["洗手间", "xǐshǒujiān", "туалет", "bathroom, restroom"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["安静", l("тихий, спокойный", "quiet")], ["可乐", l("кола", "cola, Coke")], ["一会儿", l("немного, некоторое время", "a moment")], ["马上", l("сейчас же, немедленно", "immediately, at once")]]),
        choice(l("Что значит «一会儿»?", "What does “一会儿” mean?"), [l("немного, некоторое время", "a moment"), l("важный", "important"), l("кола", "cola, Coke")], 0),
        choice(l("Как переводится: «你坐哪儿我就坐哪儿。»?", "How do you translate: “你坐哪儿我就坐哪儿。”?"), [l("Где сядешь ты, там и я.", "Wherever you sit, I'll sit."), l("Да, мне совсем не хочется покидать Пекин.", "Yes, I really don't want to leave Beijing."), l("Да, вчера ходила смотреть, сегодня снова ходила, а завтра ещё раз пойду.", "Yes. I went to look yesterday, went again today, and will go again tomorrow.")], 0),
      ],
    },
    {
      scene: l("У Чжоу Мина дома", "At Zhou Ming's home"),
      audio: "08-4",
      lines: [
        ["A", "快五年了，你几乎没变化。", "kuài wǔ nián le, nǐ jǐ hū méi biàn huà.", "Скоро пять лет прошло, а ты почти не изменилась.", "It's nearly five years, and you've hardly changed."],
        ["B", "谁说的？我胖了，以前的衣服都不能穿了。", "shuí shuō de? wǒ pàng le, yǐ qián de yī fú dōu bù néng chuān le.", "Кто это сказал? Я поправилась, прежняя одежда уже не налезает.", "Who says so? I've put on weight and can't wear my old clothes."],
        ["A", "健康最重要，胖瘦没关系。", "jiàn kāng zuì zhòng yào, pàng shòu méi guān xì.", "Здоровье важнее всего, полная или худая — неважно.", "Health matters most; being fat or thin doesn't."],
        ["B", "是啊，想吃什么就吃什么。", "shì a, xiǎng chī shén me jiù chī shén me.", "Да, что хочется, то и ем.", "Yes — I eat whatever I want."],
        ["A", "你做饭还是周明做饭？", "nǐ zuò fàn hái shì zhōu míng zuò fàn?", "Ты готовишь или Чжоу Мин?", "Do you cook, or does Zhou Ming?"],
        ["B", "我做，我想吃什么就做什么，想吃多少就做多少。", "wǒ zuò, wǒ xiǎng chī shén me jiù zuò shén me, xiǎng chī duō shǎo jiù zuò duō shǎo.", "Я готовлю: что хочу съесть, то и делаю, сколько хочу съесть, столько и готовлю.", "I do. I cook whatever I feel like eating, as much as I want."],
      ],
      words: [
        ["老", "lǎo", "старый", "old"],
        ["几乎", "jīhū", "почти", "almost, nearly"],
        ["变化", "biànhuà", "изменение, меняться", "to change; change"],
        ["健康", "jiànkāng", "здоровый; здоровье", "healthy"],
        ["重要", "zhòngyào", "важный", "important"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["老", l("старый", "old")], ["几乎", l("почти", "almost, nearly")], ["变化", l("изменение, меняться", "to change; change")], ["健康", l("здоровый; здоровье", "healthy")]]),
        choice(l("Что значит «变化»?", "What does “变化” mean?"), [l("быть довольным", "to be satisfied"), l("немного, некоторое время", "a moment"), l("изменение, меняться", "to change; change")], 2),
        choice(l("Как переводится: «谁说的？我胖了，以前的衣服都不能穿了。»?", "How do you translate: “谁说的？我胖了，以前的衣服都不能穿了。”?"), [l("Да, что хочется, то и ем.", "Yes — I eat whatever I want."), l("Где сядешь ты, там и я.", "Wherever you sit, I'll sit."), l("Кто это сказал? Я поправилась, прежняя одежда уже не налезает.", "Who says so? I've put on weight and can't wear my old clothes.")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("«又» и «再»", "Comparison of “又” and “再”"),
      blocks: [
        { type: 'p', text: l("Оба наречия ставятся перед глаголом и говорят о повторении. «又 + V» — повторение уже произошло, «再 + V» — повторение ещё не произошло.", "Both adverbs go before the verb and show repetition. “又 + V” means the repetition has already happened; “再 + V” means it has not happened yet.") },
        { type: 'examples', items: [
          { ko: "上个星期我买了一条裤子，昨天又买了一条。", tr: l("На прошлой неделе я купил брюки, а вчера купил ещё одни.", "I bought a pair of trousers last week and bought another pair yesterday.") },
          { ko: "你上午已经喝了一杯咖啡，下午怎么又喝了一杯？", tr: l("Ты уже выпил чашку кофе утром. Почему днём опять?", "You already had a coffee this morning. Why another one this afternoon?") },
          { ko: "你只吃了一点儿饭，再吃一点儿吧。", tr: l("Ты съел совсем мало, поешь ещё немного.", "You've only eaten a little. Have a bit more.") },
          { ko: "明天还要再去看看。", tr: l("Завтра ещё раз схожу посмотреть.", "I'll go and take another look tomorrow.") },
        ] },
      ],
    },
    {
      title: l("Гибкое использование вопросительных слов (1)", "Flexible use of interrogative pronouns (1)"),
      blocks: [
        { type: 'p', text: l("Слово «就» может стоять между двумя одинаковыми вопросительными словами. Тогда они не задают вопрос, а обозначают один и тот же неопределённый человек, предмет или способ: «что… — то и…», «где… — там и…». Если подлежащие разные, второе ставится перед «就».", "“就” can link two identical interrogative pronouns. They then don't ask a question but refer to the same indefinite person, thing or manner: “whatever… I…”, “wherever… I…”. If the two clauses have different subjects, the second subject goes before “就”.") },
        { type: 'examples', items: [
          { ko: "什么东西便宜我就买什么。", tr: l("Что дёшево, то я и покупаю.", "I buy whatever is cheap.") },
          { ko: "你哪天有时间就哪天来我家吧。", tr: l("В какой день у тебя будет время, в тот и приходи ко мне.", "Come to my place on whichever day you have time.") },
          { ko: "你坐哪儿我就坐哪儿。", tr: l("Где сядешь ты, там и я.", "Wherever you sit, I'll sit.") },
          { ko: "想吃什么就吃什么。", tr: l("Что хочется, то и ем.", "Eat whatever you feel like.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «洗手间»?", "What does “洗手间” mean?"), [l("туалет", "bathroom, restroom"), l("бояться", "to be afraid, to be scared"), l("немного, некоторое время", "a moment")], 0),
    choice(l("Какое слово значит «тихий, спокойный»?", "Which word means “quiet”?"), ["一会儿", "几乎", "安静"], 2),
    choice(l("Как переводится: «你喝什么我就喝什么。»?", "How do you translate: “你喝什么我就喝什么。”?"), [l("Да, мне совсем не хочется покидать Пекин.", "Yes, I really don't want to leave Beijing."), l("Да, вчера ходила смотреть, сегодня снова ходила, а завтра ещё раз пойду.", "Yes. I went to look yesterday, went again today, and will go again tomorrow."), l("Что будешь ты, то и я.", "Whatever you drink, I'll drink.")], 2),
    choice(l("Что значит «一会儿»?", "What does “一会儿” mean?"), [l("этаж", "floor, storey"), l("немного, некоторое время", "a moment"), l("быть довольным", "to be satisfied")], 1),
    tf(l("«变化» — «изменение, меняться».", "“变化” means “to change; change”."), true),
    listen("电梯", [l("быть довольным", "to be satisfied"), l("старый", "old"), l("лифт", "elevator, lift")], 2),
    choice(l("Какое слово значит «важный»?", "Which word means “important”?"), ["健康", "重要", "一会儿"], 1),
    choice(l("Как переводится: «喝可乐吧。你等我一会儿，我马上回来。»?", "How do you translate: “喝可乐吧。你等我一会儿，我马上回来。”?"), [l("Тогда колу. Подожди меня немного, я сейчас вернусь.", "Let's have cola. Wait for me a moment; I'll be right back."), l("Да, мне совсем не хочется покидать Пекин.", "Yes, I really don't want to leave Beijing."), l("Слишком высоко, как страшно смотреть вниз!", "It's too high — how scary to look down!")], 0),
    choice(l("Что значит «老»?", "What does “老” mean?"), [l("лифт", "elevator, lift"), l("тихий, спокойный", "quiet"), l("старый", "old")], 2),
    choice(l("Какое слово значит «панда»?", "Which word means “panda”?"), ["几乎", "熊猫", "满意"], 1),
    choice(l("Как переводится: «快五年了，你几乎没变化。»?", "How do you translate: “快五年了，你几乎没变化。”?"), [l("Ни одна не понравилась?", "Aren't you satisfied with any of them?"), l("Да, что хочется, то и ем.", "Yes — I eat whatever I want."), l("Скоро пять лет прошло, а ты почти не изменилась.", "It's nearly five years, and you've hardly changed.")], 2),
    choice(l("Что значит «满意»?", "What does “满意” mean?"), [l("изменение, меняться", "to change; change"), l("быть довольным", "to be satisfied"), l("кола", "cola, Coke")], 1),
    tf(l("«层» — «этаж».", "“层” means “floor, storey”."), true),
    listen("见面", [l("встречаться, видеться", "to meet"), l("важный", "important"), l("тихий, спокойный", "quiet")], 0),
    choice(l("Какое слово значит «почти»?", "Which word means “almost, nearly”?"), ["变化", "重要", "几乎"], 2),
    choice(l("Как переводится: «太高了，往下看多害怕啊！»?", "How do you translate: “太高了，往下看多害怕啊！”?"), [l("Я иду в туалет.", "I'm going to the restroom."), l("Слишком высоко, как страшно смотреть вниз!", "It's too high — how scary to look down!"), l("Ничего, занимайся своими делами.", "That's OK, you carry on with your work.")], 1),
    choice(l("Что значит «害怕»?", "What does “害怕” mean?"), [l("лифт", "elevator, lift"), l("сейчас же, немедленно", "immediately, at once"), l("бояться", "to be afraid, to be scared")], 2),
    choice(l("Какое слово значит «кола»?", "Which word means “cola, Coke”?"), ["层", "可乐", "熊猫"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["洗手间", l("туалет", "bathroom, restroom")], ["安静", l("тихий, спокойный", "quiet")], ["一会儿", l("немного, некоторое время", "a moment")], ["变化", l("изменение, меняться", "to change; change")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["电梯", l("лифт", "elevator, lift")], ["重要", l("важный", "important")], ["老", l("старый", "old")], ["熊猫", l("панда", "panda")]]),
  ],
};
