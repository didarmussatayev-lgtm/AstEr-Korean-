import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 5 · 我最近越来越胖了 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 5,
  emoji: "👗",
  title: l("Я в последнее время всё больше полнею (我最近越来越胖了)", "I've been getting fatter and fatter lately (我最近越来越胖了)"),
  goal: l("Говорить о здоровье и временах года, об изменениях («теперь уже не так…», «всё больше и больше»).", "Talk about health and seasons and about change (\"not any more\", \"more and more\")."),
  texts: [
    {
      scene: l("У Сяоли дома", "At Xiaoli's home"),
      audio: "05-1",
      lines: [
        ["A", "我听说你身体不舒服，怎么了？", "wǒ tīng shuō nǐ shēn tǐ bù shū fú, zěn me le?", "Я слышал, что тебе нездоровится. Что случилось?", "I heard you weren't feeling well. What happened?"],
        ["B", "前几天有点儿发烧，现在好多了。", "qián jǐ tiān yǒu diǎn ér fā shāo, xiàn zài hǎo duō le.", "Несколько дней назад была небольшая температура, сейчас гораздо лучше.", "I had a bit of a fever a few days ago; I'm much better now."],
        ["A", "喝杯茶吧，这是我为你买的绿茶，很不错。", "hē bēi chá ba, zhè shì wǒ wèi nǐ mǎi de lǜ chá, hěn bù cuò.", "Выпей чаю. Это зелёный чай, который я купил для тебя, очень неплохой.", "Have a cup of tea. This is green tea I bought for you; it's quite good."],
        ["B", "谢谢，我要吃药，不喝茶了。", "xiè xiè, wǒ yào chī yào, bù hē chá le.", "Спасибо, мне нужно принимать лекарство, чай не буду.", "Thanks, but I have to take medicine, so no tea."],
        ["A", "那喝杯水吧。", "nà hē bēi shuǐ ba.", "Тогда выпей воды.", "Then have a glass of water."],
        ["B", "好的。", "hǎo de.", "Хорошо.", "OK."],
      ],
      words: [
        ["发烧", "fāshāo", "иметь температуру", "to have a fever"],
        ["为", "wèi", "для (предлог)", "for"],
      ],
      ex: [
        choice(l("Что значит «为»?", "What does “为” mean?"), [l("для (предлог)", "for"), l("иметь температуру", "to have a fever"), l("заботиться, ухаживать", "to take care of")], 0),
        choice(l("Как переводится: «前几天有点儿发烧，现在好多了。»?", "How do you translate: “前几天有点儿发烧，现在好多了。”?"), [l("Почему? Что случилось?", "Why? What's the matter?"), l("Несколько дней назад была небольшая температура, сейчас гораздо лучше.", "I had a bit of a fever a few days ago; I'm much better now."), l("Простите, завтра я не смогу пойти гулять с вами.", "Sorry, I can't go out with you tomorrow.")], 1),
      ],
    },
    {
      scene: l("По телефону", "On the phone"),
      audio: "05-2",
      lines: [
        ["A", "对不起，我明天不能和你们出去玩儿了。", "duì bù qǐ, wǒ míng tiān bù néng hé nǐ men chū qù wán ér le.", "Простите, завтра я не смогу пойти гулять с вами.", "Sorry, I can't go out with you tomorrow."],
        ["B", "为什么？怎么了？", "wèi shén me? zěn me le?", "Почему? Что случилось?", "Why? What's the matter?"],
        ["A", "我儿子生病了，我要在家照顾他。", "wǒ ér zi shēng bìng le, wǒ yào zài jiā zhào gù tā.", "Мой сын заболел, мне нужно остаться дома и ухаживать за ним.", "My son is ill; I need to stay at home and look after him."],
        ["B", "他吃药了吗？要不要去医院？", "tā chī yào le ma? yào bù yào qù yī yuàn?", "Он принял лекарство? Нужно ли ехать в больницу?", "Has he taken medicine? Does he need to go to the hospital?"],
        ["A", "不用去医院，昨天吃了感冒药，现在好一些了。", "bù yòng qù yī yuàn, zuó tiān chī le gǎn mào yào, xiàn zài hǎo yī xiē le.", "В больницу не нужно: вчера принял лекарство от простуды, сейчас получше.", "No need for the hospital. He took cold medicine yesterday and is a bit better now."],
        ["B", "那我们下次再一起出去玩儿吧。", "nà wǒ men xià cì zài yī qǐ chū qù wán ér ba.", "Тогда в следующий раз погуляем вместе.", "Then let's go out together next time."],
      ],
      words: [
        ["照顾", "zhàogù", "заботиться, ухаживать", "to take care of"],
        ["感冒", "gǎnmào", "простудиться, простуда", "to catch a cold"],
      ],
      ex: [
        choice(l("Что значит «感冒»?", "What does “感冒” mean?"), [l("лето", "summer"), l("простудиться, простуда", "to catch a cold"), l("трава", "grass")], 1),
        choice(l("Как переводится: «为什么？怎么了？»?", "How do you translate: “为什么？怎么了？”?"), [l("Почему? Что случилось?", "Why? What's the matter?"), l("Как это? У тебя тоже есть красивые платья?", "What? You have pretty dresses too?"), l("Мой сын заболел, мне нужно остаться дома и ухаживать за ним.", "My son is ill; I need to stay at home and look after him.")], 0),
      ],
    },
    {
      scene: l("У Сяогана дома", "At Xiaogang's home"),
      audio: "05-3",
      lines: [
        ["A", "你最喜欢哪个季节？", "nǐ zuì xǐ huān nǎ gè jì jié?", "Какое время года тебе нравится больше всего?", "Which season do you like best?"],
        ["B", "当然是春天，天气不那么冷了，草和树都绿了，花也开了。", "dāng rán shì chūn tiān, tiān qì bù nà me lěng le, cǎo hé shù dōu lǜ le, huā yě kāi le.", "Конечно, весна: уже не так холодно, трава и деревья зазеленели, и цветы расцвели.", "Spring, of course. It isn't so cold any more; grass and trees are green and flowers are in bloom."],
        ["A", "我最喜欢夏天，因为我可以穿漂亮的裙子了。", "wǒ zuì xǐ huān xià tiān, yīn wèi wǒ kě yǐ chuān piāo liàng de qún zi le.", "Я больше всего люблю лето, потому что можно носить красивые платья.", "I like summer best, because I can wear pretty dresses."],
        ["B", "那我也喜欢夏天了。", "nà wǒ yě xǐ huān xià tiān le.", "Тогда и я теперь люблю лето.", "Then I like summer too now."],
        ["A", "怎么？你也有漂亮的裙子？", "zěn me? nǐ yě yǒu piāo liàng de qún zi?", "Как это? У тебя тоже есть красивые платья?", "What? You have pretty dresses too?"],
        ["B", "不，我喜欢看你穿漂亮的裙子。", "bù, wǒ xǐ huān kàn nǐ chuān piāo liàng de qún zi.", "Нет, я люблю смотреть, как ты носишь красивые платья.", "No, I like to see you in pretty dresses."],
      ],
      words: [
        ["季节", "jìjié", "время года, сезон", "season"],
        ["当然", "dāngrán", "конечно", "of course"],
        ["春(天)", "chūn(tiān)", "весна", "spring"],
        ["草", "cǎo", "трава", "grass"],
        ["夏(天)", "xià(tiān)", "лето", "summer"],
        ["裙子", "qúnzi", "юбка, платье", "dress, skirt"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["季节", l("время года, сезон", "season")], ["当然", l("конечно", "of course")], ["春(天)", l("весна", "spring")], ["草", l("трава", "grass")]]),
        choice(l("Что значит «草»?", "What does “草” mean?"), [l("иметь температуру", "to have a fever"), l("в последнее время", "lately, recently"), l("трава", "grass")], 2),
        choice(l("Как переводится: «当然是春天，天气不那么冷了，草和树都绿了，花也开了。»?", "How do you translate: “当然是春天，天气不那么冷了，草和树都绿了，花也开了。”?"), [l("Конечно, весна: уже не так холодно, трава и деревья зазеленели, и цветы расцвели.", "Spring, of course. It isn't so cold any more; grass and trees are green and flowers are in bloom."), l("Тогда и я теперь люблю лето.", "Then I like summer too now."), l("В больницу не нужно: вчера принял лекарство от простуды, сейчас получше.", "No need for the hospital. He took cold medicine yesterday and is a bit better now.")], 0),
      ],
    },
    {
      scene: l("У Сяогана дома", "At Xiaogang's home"),
      audio: "05-4",
      lines: [
        ["A", "我最近越来越胖了。", "wǒ zuì jìn yuè lái yuè pàng le.", "В последнее время я всё больше толстею.", "I've been getting fatter and fatter lately."],
        ["B", "谁说的？我觉得你越来越漂亮了。", "shuí shuō de? wǒ jué dé nǐ yuè lái yuè piāo liàng le.", "Кто это сказал? По-моему, ты всё красивее.", "Who says so? I think you're getting prettier and prettier."],
        ["A", "你看，这条裙子是去年买的，今年就不能穿了。", "nǐ kàn, zhè tiáo qún zi shì qù nián mǎi de, jīn nián jiù bù néng chuān le.", "Смотри, это платье я купила в прошлом году, а в этом уже не могу его носить.", "Look, I bought this dress last year and can't wear it this year."],
        ["B", "那是因为你吃得太多了，少吃点儿吧。", "nà shì yīn wèi nǐ chī dé tài duō le, shǎo chī diǎn ér ba.", "Это потому, что ты слишком много ешь. Ешь поменьше.", "That's because you eat too much. Eat a bit less."],
        ["A", "我做的饭越来越好吃，我能少吃吗？", "wǒ zuò de fàn yuè lái yuè hǎo chī, wǒ néng shǎo chī ma?", "Но еда, которую я готовлю, становится всё вкуснее. Как я могу есть меньше?", "The food I cook is more and more delicious. How can I eat less?"],
      ],
      words: [
        ["最近", "zuìjìn", "в последнее время", "lately, recently"],
        ["越来越", "yuèláiyuè", "всё больше и больше", "more and more"],
      ],
      ex: [
        choice(l("Что значит «越来越»?", "What does “越来越” mean?"), [l("всё больше и больше", "more and more"), l("трава", "grass"), l("конечно", "of course")], 0),
        choice(l("Как переводится: «谁说的？我觉得你越来越漂亮了。»?", "How do you translate: “谁说的？我觉得你越来越漂亮了。”?"), [l("Кто это сказал? По-моему, ты всё красивее.", "Who says so? I think you're getting prettier and prettier."), l("Но еда, которую я готовлю, становится всё вкуснее. Как я могу есть меньше?", "The food I cook is more and more delicious. How can I eat less?"), l("Это потому, что ты слишком много ешь. Ешь поменьше.", "That's because you eat too much. Eat a bit less.")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("«了» как знак изменения", "“了” indicating a change"),
      blocks: [
        { type: 'p', text: l("Частица «了» в конце повествовательного предложения показывает, что ситуация изменилась или возникла новая. Например, «我现在没钱了» означает: раньше деньги были, а теперь нет.", "The particle “了” at the end of a statement shows that the situation has changed or a new one has appeared. For example, “我现在没钱了” implies that I used to have money but now don't.") },
        { type: 'examples', items: [
          { ko: "上个月很冷，现在天气不那么冷了。", tr: l("В прошлом месяце было очень холодно, а сейчас уже не так холодно.", "It was very cold last month; now it's not so cold.") },
          { ko: "我前几天有点儿发烧，现在好多了。", tr: l("Несколько дней назад у меня была температура, сейчас гораздо лучше.", "I had a fever a few days ago; now I'm much better.") },
          { ko: "这条裙子是去年买的，今年就不能穿了。", tr: l("Это платье куплено в прошлом году, а в этом его уже не надеть.", "I bought this dress last year; I can't wear it this year.") },
        ] },
      ],
    },
    {
      title: l("Конструкция «越来越 + Adj / глагол чувства»", "The structure “越来越 + Adj / mental verb”"),
      blocks: [
        { type: 'p', text: l("После «越来越» стоит прилагательное или глагол чувства: «越来越冷» (всё холоднее), «越来越喜欢» (всё больше нравится). Это изменение степени со временем. Перед прилагательным нельзя ставить наречие степени: нельзя сказать «越来越很热».", "“越来越” is followed by an adjective or a mental verb: “越来越冷” (colder and colder), “越来越喜欢” (like more and more). It shows a degree changing over time. No degree adverb may be added: “越来越很热” is wrong.") },
        { type: 'examples', items: [
          { ko: "我认识的汉字越来越多。", tr: l("Я знаю всё больше иероглифов.", "I know more and more characters.") },
          { ko: "你越来越漂亮。", tr: l("Ты становишься всё красивее.", "You are getting prettier and prettier.") },
          { ko: "我做的饭越来越好吃。", tr: l("Еда, которую я готовлю, становится всё вкуснее.", "The food I cook gets tastier and tastier.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «越来越»?", "What does “越来越” mean?"), [l("в последнее время", "lately, recently"), l("всё больше и больше", "more and more"), l("для (предлог)", "for")], 1),
    choice(l("Какое слово значит «для (предлог)»?", "Which word means “for”?"), ["季节", "为", "越来越"], 1),
    choice(l("Как переводится: «那喝杯水吧。»?", "How do you translate: “那喝杯水吧。”?"), [l("Но еда, которую я готовлю, становится всё вкуснее. Как я могу есть меньше?", "The food I cook is more and more delicious. How can I eat less?"), l("Тогда выпей воды.", "Then have a glass of water."), l("Смотри, это платье я купила в прошлом году, а в этом уже не могу его носить.", "Look, I bought this dress last year and can't wear it this year.")], 1),
    choice(l("Что значит «季节»?", "What does “季节” mean?"), [l("время года, сезон", "season"), l("лето", "summer"), l("иметь температуру", "to have a fever")], 0),
    tf(l("«发烧» — «простудиться, простуда».", "“发烧” means “to catch a cold”."), false, l("Нет: 发烧 — иметь температуру.", "No: 发烧 means to have a fever.")),
    listen("春(天)", [l("юбка, платье", "dress, skirt"), l("простудиться, простуда", "to catch a cold"), l("весна", "spring")], 2),
    choice(l("Какое слово значит «простудиться, простуда»?", "Which word means “to catch a cold”?"), ["发烧", "感冒", "最近"], 1),
    choice(l("Как переводится: «他吃药了吗？要不要去医院？»?", "How do you translate: “他吃药了吗？要不要去医院？”?"), [l("Я больше всего люблю лето, потому что можно носить красивые платья.", "I like summer best, because I can wear pretty dresses."), l("Он принял лекарство? Нужно ли ехать в больницу?", "Has he taken medicine? Does he need to go to the hospital?"), l("В последнее время я всё больше толстею.", "I've been getting fatter and fatter lately.")], 1),
    choice(l("Что значит «草»?", "What does “草” mean?"), [l("всё больше и больше", "more and more"), l("иметь температуру", "to have a fever"), l("трава", "grass")], 2),
    choice(l("Какое слово значит «юбка, платье»?", "Which word means “dress, skirt”?"), ["裙子", "草", "越来越"], 0),
    choice(l("Как переводится: «谁说的？我觉得你越来越漂亮了。»?", "How do you translate: “谁说的？我觉得你越来越漂亮了。”?"), [l("Я больше всего люблю лето, потому что можно носить красивые платья.", "I like summer best, because I can wear pretty dresses."), l("Кто это сказал? По-моему, ты всё красивее.", "Who says so? I think you're getting prettier and prettier."), l("Хорошо.", "OK.")], 1),
    choice(l("Что значит «最近»?", "What does “最近” mean?"), [l("весна", "spring"), l("заботиться, ухаживать", "to take care of"), l("в последнее время", "lately, recently")], 2),
    tf(l("«照顾» — «время года, сезон».", "“照顾” means “season”."), false, l("Нет: 照顾 — заботиться, ухаживать.", "No: 照顾 means to take care of.")),
    listen("当然", [l("трава", "grass"), l("для (предлог)", "for"), l("конечно", "of course")], 2),
    choice(l("Какое слово значит «лето»?", "Which word means “summer”?"), ["裙子", "夏(天)", "春(天)"], 1),
    choice(l("Как переводится: «对不起，我明天不能和你们出去玩儿了。»?", "How do you translate: “对不起，我明天不能和你们出去玩儿了。”?"), [l("Тогда и я теперь люблю лето.", "Then I like summer too now."), l("Простите, завтра я не смогу пойти гулять с вами.", "Sorry, I can't go out with you tomorrow."), l("В больницу не нужно: вчера принял лекарство от простуды, сейчас получше.", "No need for the hospital. He took cold medicine yesterday and is a bit better now.")], 1),
    choice(l("Что значит «越来越»?", "What does “越来越” mean?"), [l("всё больше и больше", "more and more"), l("иметь температуру", "to have a fever"), l("юбка, платье", "dress, skirt")], 0),
    choice(l("Какое слово значит «для (предлог)»?", "Which word means “for”?"), ["草", "裙子", "为"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["越来越", l("всё больше и больше", "more and more")], ["为", l("для (предлог)", "for")], ["季节", l("время года, сезон", "season")], ["发烧", l("иметь температуру", "to have a fever")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["春(天)", l("весна", "spring")], ["感冒", l("простудиться, простуда", "to catch a cold")], ["草", l("трава", "grass")], ["裙子", l("юбка, платье", "dress, skirt")]]),
  ],
};
