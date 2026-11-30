import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 13 · 我是走回来的 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 13,
  emoji: "🚶",
  title: l("Я пришёл пешком (我是走回来的)", "I walked back (我是走回来的)"),
  goal: l("Описывать направление движения сложными дополнениями («принести обратно», «встать», «выйти») и два одновременных действия («一边……一边……»).", "Describe movement with compound direction complements (\"bring back\", \"stand up\", \"come out\") and two simultaneous actions (\"while … while …\")."),
  texts: [
    {
      scene: l("Дома", "At home"),
      audio: "13-1",
      lines: [
        ["A", "你终于回来了！从哪儿买回来这么多东西啊？", "nǐ zhōng yú huí lái le! cóng nǎ ér mǎi huí lái zhè me duō dōng xī a?", "Ты наконец вернулся! Откуда столько всего накупил?", "You're finally back! Where did you buy so many things?"],
        ["B", "都是从那边的商店买回来的。", "dōu shì cóng nà biān de shāng diàn mǎi huí lái de.", "Всё куплено в магазине вон там.", "It's all from the shop over there."],
        ["A", "怎么还买红酒回来了？谁喝啊？", "zěn me hái mǎi hóng jiǔ huí lái le? shuí hē a?", "А зачем ещё красное вино? Кто его будет пить?", "Why did you buy red wine too? Who's going to drink it?"],
        ["B", "这是给爷爷的礼物，明天我们一起送过去，看看爷爷奶奶。", "zhè shì gěi yé yé de lǐ wù, míng tiān wǒ men yī qǐ sòng guò qù, kàn kàn yé yé nǎi nǎi.", "Это подарок дедушке. Завтра вместе отвезём и навестим дедушку с бабушкой.", "It's a gift for Grandpa. Tomorrow we'll take it over together and visit Grandpa and Grandma."],
        ["A", "那我的礼物呢？快拿出来让我看看。", "nà wǒ de lǐ wù ne? kuài ná chū lái ràng wǒ kàn kàn.", "А где мой подарок? Скорее доставай, покажи.", "Then where's my present? Bring it out and let me see."],
        ["B", "我不是已经回来了吗？", "wǒ bù shì yǐ jīng huí lái le ma?", "Разве я сам уже не вернулся?", "Haven't I come back already?"],
      ],
      words: [
        ["终于", "zhōngyú", "наконец", "finally"],
        ["爷爷", "yéyé", "дедушка (по отцу)", "grandfather"],
        ["礼物", "lǐwù", "подарок", "gift, present"],
        ["奶奶", "nǎinǎi", "бабушка (по отцу)", "grandmother"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["终于", l("наконец", "finally")], ["爷爷", l("дедушка (по отцу)", "grandfather")], ["礼物", l("подарок", "gift, present")], ["奶奶", l("бабушка (по отцу)", "grandmother")]]),
        choice(l("Что значит «礼物»?", "What does “礼物” mean?"), [l("подарок", "gift, present"), l("директор школы, ректор", "headmaster"), l("наконец", "finally")], 0),
        choice(l("Как переводится: «都是从那边的商店买回来的。»?", "How do you translate: “都是从那边的商店买回来的。”?"), [l("Сегодня я видела, как ты с какой-то женщиной зашёл в кофейню. Кто она?", "I saw you go into a café with a woman today. Who is she?"), l("Всё куплено в магазине вон там.", "It's all from the shop over there."), l("А где мой подарок? Скорее доставай, покажи.", "Then where's my present? Bring it out and let me see.")], 1),
      ],
    },
    {
      scene: l("Дома", "At home"),
      audio: "13-2",
      lines: [
        ["A", "我今天看见你和一个女的进了咖啡店，她是谁啊？", "wǒ jīn tiān kàn jiàn nǐ hé yī gè nǚ de jìn le kā fēi diàn, tā shì shuí a?", "Сегодня я видела, как ты с какой-то женщиной зашёл в кофейню. Кто она?", "I saw you go into a café with a woman today. Who is she?"],
        ["B", "她是我今天在路上遇到的一个老同学。", "tā shì wǒ jīn tiān zài lù shàng yù dào de yī gè lǎo tóng xué.", "Это моя бывшая одноклассница, которую я встретил сегодня на улице.", "She's an old classmate I ran into on the road today."],
        ["A", "你们就一起去喝咖啡了？", "nǐ men jiù yī qǐ qù hē kā fēi le?", "И вы сразу вместе пошли пить кофе?", "And you went for coffee together?"],
        ["B", "是啊，一边喝咖啡一边说了些过去的事。", "shì a, yī biān hē kā fēi yī biān shuō le xiē guò qù de shì.", "Да, пили кофе и вспоминали прошлое.", "Yes. We talked about old times while drinking coffee."],
        ["A", "你回来得这么晚，是说了很多过去的事吗？", "nǐ huí lái dé zhè me wǎn, shì shuō le hěn duō guò qù de shì ma?", "Ты вернулся так поздно — столько вспоминали?", "You came back so late — did you talk about the past that much?"],
        ["B", "不是。没有公共汽车了，我是走回来的。", "bù shì. méi yǒu gōng gòng qì chē le, wǒ shì zǒu huí lái de.", "Нет. Автобусов уже не было, я пришёл пешком.", "No. There were no more buses, so I walked back."],
      ],
      words: [
        ["遇到", "yùdào", "встретить, столкнуться", "to come across, to run into"],
        ["一边", "yībiān", "одновременно (… и …)", "at the same time (… while …)"],
        ["过去", "guòqù", "прошлое; прошедшее", "past"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["遇到", l("встретить, столкнуться", "to come across, to run into")], ["一边", l("одновременно (… и …)", "at the same time (… while …)")], ["过去", l("прошлое; прошедшее", "past")]]),
        choice(l("Что значит «一边»?", "What does “一边” mean?"), [l("обычно", "usually"), l("испортиться; плохой", "bad; ruined"), l("одновременно (… и …)", "at the same time (… while …)")], 2),
        choice(l("Как переводится: «她是我今天在路上遇到的一个老同学。»?", "How do you translate: “她是我今天在路上遇到的一个老同学。”?"), [l("Это моя бывшая одноклассница, которую я встретил сегодня на улице.", "She's an old classmate I ran into on the road today."), l("Разве я сам уже не вернулся?", "Haven't I come back already?"), l("Я редко хожу в кино, я предпочитаю смотреть телевизор дома.", "I rarely go to the cinema; I'd rather watch TV at home.")], 0),
      ],
    },
    {
      scene: l("По телефону", "On the phone"),
      audio: "13-3",
      lines: [
        ["A", "小丽，周末你一般跟小刚出去看电影吗？", "xiǎo lì, zhōu mò nǐ yī bān gēn xiǎo gāng chū qù kàn diàn yǐng ma?", "Сяоли, на выходных вы обычно с Сяоганом ходите в кино?", "Xiaoli, do you usually go to the cinema with Xiaogang at weekends?"],
        ["B", "我很少去电影院看电影，我更愿意在家看电视。", "wǒ hěn shǎo qù diàn yǐng yuàn kàn diàn yǐng, wǒ gèng yuàn yì zài jiā kàn diàn shì.", "Я редко хожу в кино, я предпочитаю смотреть телевизор дома.", "I rarely go to the cinema; I'd rather watch TV at home."],
        ["A", "看电视有什么意思啊？", "kàn diàn shì yǒu shén me yì sī a?", "Что интересного в телевизоре?", "What's fun about watching TV?"],
        ["B", "可以一边吃一边看，坐久了还可以站起来休息一会儿。", "kě yǐ yī biān chī yī biān kàn, zuò jiǔ le hái kě yǐ zhàn qǐ lái xiū xī yī huì ér.", "Можно смотреть и есть, а когда долго посидишь, встать и немного отдохнуть.", "You can eat while you watch, and when you've sat for a long time you can stand up and rest a while."],
        ["A", "你应该多出去走走，这样你们的生活会更有意思。", "nǐ yīng gāi duō chū qù zǒu zǒu, zhè yàng nǐ men de shēng huó huì gèng yǒu yì sī.", "Тебе стоит чаще выходить, тогда ваша жизнь станет интереснее.", "You should go out more; then your life will be more interesting."],
        ["B", "有他在，我的生活已经很有意思了。", "yǒu tā zài, wǒ de shēng huó yǐ jīng hěn yǒu yì sī le.", "Когда он рядом, моя жизнь и так очень интересна.", "With him around, my life is already very interesting."],
      ],
      words: [
        ["一般", "yìbān", "обычно", "usually"],
        ["愿意", "yuànyì", "хотеть, быть готовым", "would like to, to be willing"],
        ["起来", "qǐlái", "подниматься, вставать (направление вверх)", "(indicating upward movement)"],
        ["应该", "yīnggāi", "следует, должен", "should"],
        ["生活", "shēnghuó", "жизнь, жить", "life"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["一般", l("обычно", "usually")], ["愿意", l("хотеть, быть готовым", "would like to, to be willing")], ["起来", l("подниматься, вставать (направление вверх)", "(indicating upward movement)")], ["应该", l("следует, должен", "should")]]),
        choice(l("Что значит «起来»?", "What does “起来” mean?"), [l("подниматься, вставать (направление вверх)", "(indicating upward movement)"), l("прошлое; прошедшее", "past"), l("подарок", "gift, present")], 0),
        choice(l("Как переводится: «我很少去电影院看电影，我更愿意在家看电视。»?", "How do you translate: “我很少去电影院看电影，我更愿意在家看电视。”?"), [l("Я редко хожу в кино, я предпочитаю смотреть телевизор дома.", "I rarely go to the cinema; I'd rather watch TV at home."), l("Это моя бывшая одноклассница, которую я встретил сегодня на улице.", "She's an old classmate I ran into on the road today."), l("Когда он рядом, моя жизнь и так очень интересна.", "With him around, my life is already very interesting.")], 0),
      ],
    },
    {
      scene: l("Читаем: муж-директор", "Reading: my husband the headmaster"),
      audio: "13-4",
      lines: [
        ["A", "刚结婚的时候，我丈夫是中学老师，他喜欢每天早上起床后，一边吃早饭一边看报纸。", "gāng jié hūn de shí hòu, wǒ zhàng fū shì zhōng xué lǎo shī, tā xǐ huān měi tiān zǎo shàng qǐ chuáng hòu, yī biān chī zǎo fàn yī biān kàn bào zhǐ.", "Когда мы только поженились, мой муж был школьным учителем. Каждое утро после подъёма он любил завтракать и читать газету.", "When we first got married my husband was a secondary-school teacher. Every morning after getting up he liked to read the newspaper while eating breakfast."],
        ["A", "十年过去了，现在他已经是校长了，因为太忙，每天早上我起床后都看不到他，晚上很晚他才回到家。", "shí nián guò qù le, xiàn zài tā yǐ jīng shì xiào zhǎng le, yīn wèi tài máng, měi tiān zǎo shàng wǒ qǐ chuáng hòu dōu kàn bù dào tā, wǎn shàng hěn wǎn tā cái huí dào jiā.", "Прошло десять лет, теперь он директор, и из-за занятости утром, когда я встаю, я его уже не вижу, а домой он приходит очень поздно.", "Ten years have passed and he is now headmaster. He's so busy that I never see him when I get up, and he only gets home late in the evening."],
        ["A", "我真怕他累坏了。", "wǒ zhēn pà tā lèi huài le.", "Я правда боюсь, что он совсем измучается.", "I really fear he'll be worn out."],
        ["A", "希望他能少一些会议，多一些休息，可以经常和我还有孩子在一起。", "xī wàng tā néng shǎo yī xiē huì yì, duō yī xiē xiū xī, kě yǐ jīng cháng hé wǒ hái yǒu hái zi zài yī qǐ.", "Надеюсь, у него будет меньше совещаний и больше отдыха, и он сможет чаще быть со мной и детьми.", "I hope he'll have fewer meetings and more rest, so he can often be with me and the children."],
      ],
      words: [
        ["校长", "xiàozhǎng", "директор школы, ректор", "headmaster"],
        ["坏", "huài", "испортиться; плохой", "bad; ruined"],
        ["经常", "jīngcháng", "часто", "often"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["校长", l("директор школы, ректор", "headmaster")], ["坏", l("испортиться; плохой", "bad; ruined")], ["经常", l("часто", "often")]]),
        choice(l("Что значит «坏»?", "What does “坏” mean?"), [l("испортиться; плохой", "bad; ruined"), l("обычно", "usually"), l("бабушка (по отцу)", "grandmother")], 0),
        choice(l("Как переводится: «十年过去了，现在他已经是校长了，因为太忙，每天早上我起床后都看不到他，晚上很晚他才回到家。»?", "How do you translate: “十年过去了，现在他已经是校长了，因为太忙，每天早上我起床后都看不到他，晚上很晚他才回到家。”?"), [l("Прошло десять лет, теперь он директор, и из-за занятости утром, когда я встаю, я его уже не вижу, а домой он приходит очень поздно.", "Ten years have passed and he is now headmaster. He's so busy that I never see him when I get up, and he only gets home late in the evening."), l("Когда мы только поженились, мой муж был школьным учителем. Каждое утро после подъёма он любил завтракать и читать газету.", "When we first got married my husband was a secondary-school teacher. Every morning after getting up he liked to read the newspaper while eating breakfast."), l("Что интересного в телевизоре?", "What's fun about watching TV?")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Сложные дополнения направления", "Compound complements of direction"),
      blocks: [
        { type: 'p', text: l("К глаголам направления 上, 下, 进, 出, 回, 过, 起 добавляют 来 или 去 и получают сложное дополнение направления: 上来, 下去, 进去, 出来, 回去, 过来, 起来 и т. д. Оно ставится после другого глагола. Если дополнение — место, оно стоит перед «来/去». Предмет может стоять и до, и после «来/去».", "A directional verb (上, 下, 进, 出, 回, 过, 起) plus 来 or 去 forms a compound complement of direction (上来, 下去, 进去, 出来, 回去, 过来, 起来…) placed after another verb. If the object is a place it goes before 来/去; an ordinary object can go before or after.") },
        { type: 'examples', items: [
          { ko: "老师拿出一本书来。", tr: l("Учитель достал книгу.", "The teacher took out a book.") },
          { ko: "我给你拿过去吧。", tr: l("Давай я тебе отнесу.", "Let me take it over to you.") },
          { ko: "坐久了还可以站起来休息一会儿。", tr: l("Если долго сидел, можно встать и немного отдохнуть.", "After sitting a long time you can stand up and rest a while.") },
          { ko: "老师走进教室来。", tr: l("Учитель вошёл в класс.", "The teacher walked into the classroom.") },
          { ko: "哥哥买回来了一个西瓜。", tr: l("Брат принёс арбуз.", "My elder brother bought a watermelon and brought it home.") },
        ] },
      ],
    },
    {
      title: l("Конструкция «一边……一边……»", "The structure “一边……一边……”"),
      blocks: [
        { type: 'p', text: l("«一边……一边……» показывает два одновременных действия: «一边听音乐一边做作业». «一» можно опустить: «边说边笑».", "“一边……一边……” shows two actions happening at the same time: “一边听音乐一边做作业”. “一” can be dropped: “边说边笑”.") },
        { type: 'examples', items: [
          { ko: "妈妈一边唱歌一边做饭。", tr: l("Мама поёт и готовит.", "Mum sings while cooking.") },
          { ko: "老师边说边笑。", tr: l("Учитель говорит и смеётся.", "The teacher talks and laughs at the same time.") },
          { ko: "我丈夫喜欢一边吃早饭一边看报纸。", tr: l("Мой муж любит завтракать и читать газету.", "My husband likes to read the newspaper while eating breakfast.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «终于»?", "What does “终于” mean?"), [l("прошлое; прошедшее", "past"), l("наконец", "finally"), l("следует, должен", "should")], 1),
    choice(l("Какое слово значит «испортиться; плохой»?", "Which word means “bad; ruined”?"), ["礼物", "坏", "经常"], 1),
    choice(l("Как переводится: «你终于回来了！从哪儿买回来这么多东西啊？»?", "How do you translate: “你终于回来了！从哪儿买回来这么多东西啊？”?"), [l("И вы сразу вместе пошли пить кофе?", "And you went for coffee together?"), l("Ты наконец вернулся! Откуда столько всего накупил?", "You're finally back! Where did you buy so many things?"), l("Можно смотреть и есть, а когда долго посидишь, встать и немного отдохнуть.", "You can eat while you watch, and when you've sat for a long time you can stand up and rest a while.")], 1),
    choice(l("Что значит «经常»?", "What does “经常” mean?"), [l("директор школы, ректор", "headmaster"), l("часто", "often"), l("дедушка (по отцу)", "grandfather")], 1),
    tf(l("«遇到» — «часто».", "“遇到” means “often”."), false, l("Нет: 遇到 — встретить, столкнуться.", "No: 遇到 means to come across, to run into.")),
    listen("奶奶", [l("бабушка (по отцу)", "grandmother"), l("хотеть, быть готовым", "would like to, to be willing"), l("жизнь, жить", "life")], 0),
    choice(l("Какое слово значит «одновременно (… и …)»?", "Which word means “at the same time (… while …)”?"), ["一边", "生活", "坏"], 0),
    choice(l("Как переводится: «刚结婚的时候，我丈夫是中学老师，他喜欢每天早上起床后，一边吃早饭一边看报纸。»?", "How do you translate: “刚结婚的时候，我丈夫是中学老师，他喜欢每天早上起床后，一边吃早饭一边看报纸。”?"), [l("Сегодня я видела, как ты с какой-то женщиной зашёл в кофейню. Кто она?", "I saw you go into a café with a woman today. Who is she?"), l("Ты вернулся так поздно — столько вспоминали?", "You came back so late — did you talk about the past that much?"), l("Когда мы только поженились, мой муж был школьным учителем. Каждое утро после подъёма он любил завтракать и читать газету.", "When we first got married my husband was a secondary-school teacher. Every morning after getting up he liked to read the newspaper while eating breakfast.")], 2),
    choice(l("Что значит «愿意»?", "What does “愿意” mean?"), [l("одновременно (… и …)", "at the same time (… while …)"), l("хотеть, быть готовым", "would like to, to be willing"), l("директор школы, ректор", "headmaster")], 1),
    choice(l("Какое слово значит «обычно»?", "Which word means “usually”?"), ["一般", "过去", "遇到"], 0),
    choice(l("Как переводится: «我不是已经回来了吗？»?", "How do you translate: “我不是已经回来了吗？”?"), [l("Сяоли, на выходных вы обычно с Сяоганом ходите в кино?", "Xiaoli, do you usually go to the cinema with Xiaogang at weekends?"), l("Разве я сам уже не вернулся?", "Haven't I come back already?"), l("Прошло десять лет, теперь он директор, и из-за занятости утром, когда я встаю, я его уже не вижу, а домой он приходит очень поздно.", "Ten years have passed and he is now headmaster. He's so busy that I never see him when I get up, and he only gets home late in the evening.")], 1),
    choice(l("Что значит «过去»?", "What does “过去” mean?"), [l("прошлое; прошедшее", "past"), l("подарок", "gift, present"), l("хотеть, быть готовым", "would like to, to be willing")], 0),
    tf(l("«校长» — «встретить, столкнуться».", "“校长” means “to come across, to run into”."), false, l("Нет: 校长 — директор школы, ректор.", "No: 校长 means headmaster.")),
    listen("生活", [l("наконец", "finally"), l("жизнь, жить", "life"), l("следует, должен", "should")], 1),
    choice(l("Какое слово значит «следует, должен»?", "Which word means “should”?"), ["应该", "爷爷", "坏"], 0),
    choice(l("Как переводится: «看电视有什么意思啊？»?", "How do you translate: “看电视有什么意思啊？”?"), [l("И вы сразу вместе пошли пить кофе?", "And you went for coffee together?"), l("Разве я сам уже не вернулся?", "Haven't I come back already?"), l("Что интересного в телевизоре?", "What's fun about watching TV?")], 2),
    choice(l("Что значит «礼物»?", "What does “礼物” mean?"), [l("следует, должен", "should"), l("подарок", "gift, present"), l("одновременно (… и …)", "at the same time (… while …)")], 1),
    choice(l("Какое слово значит «подниматься, вставать (направление вверх)»?", "Which word means “(indicating upward movement)”?"), ["校长", "起来", "过去"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["终于", l("наконец", "finally")], ["坏", l("испортиться; плохой", "bad; ruined")], ["经常", l("часто", "often")], ["遇到", l("встретить, столкнуться", "to come across, to run into")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["奶奶", l("бабушка (по отцу)", "grandmother")], ["一边", l("одновременно (… и …)", "at the same time (… while …)")], ["愿意", l("хотеть, быть готовым", "would like to, to be willing")], ["一般", l("обычно", "usually")]]),
  ],
};
