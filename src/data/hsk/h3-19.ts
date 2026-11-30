import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 19 · 你没看出来吗 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 19,
  emoji: "📷",
  title: l("Ты не узнал его (你没看出来吗)", "Didn't you recognise him (你没看出来吗)"),
  goal: l("Использовать переносные значения дополнений направления («узнать», «успокоиться», «вспомнить», «выглядит») и слова «使 / 叫 / 让».", "Use the extended meanings of direction complements (\"recognise\", \"calm down\", \"recall\", \"seem\") and the words 使 / 叫 / 让."),
  texts: [
    {
      scene: l("Дома", "At home"),
      audio: "19-1",
      lines: [
        ["A", "女儿最近喜欢把头发放在耳朵后面，你知道为什么吗？", "nǚ ér zuì jìn xǐ huān bǎ tóu fā fàng zài ěr duǒ hòu miàn, nǐ zhī dào wèi shén me ma?", "Дочка в последнее время любит заправлять волосы за ухо. Знаешь почему?", "Our daughter likes to tuck her hair behind her ears lately. Do you know why?"],
        ["B", "这样可以使她的脸看上去漂亮一些。", "zhè yàng kě yǐ shǐ tā de liǎn kàn shàng qù piāo liàng yī xiē.", "Так её лицо выглядит красивее.", "It makes her face look a bit prettier."],
        ["A", "我最近觉得她和以前不太一样了。", "wǒ zuì jìn jué dé tā hé yǐ qián bù tài yī yàng le.", "Мне в последнее время кажется, что она уже не такая, как раньше.", "I've felt lately that she's different from before."],
        ["B", "女儿变化不小，她小时候喜欢短头发，像男孩子一样。", "nǚ ér biàn huà bù xiǎo, tā xiǎo shí hòu xǐ huān duǎn tóu fā, xiàng nán hái zi yī yàng.", "Дочь сильно изменилась: в детстве она любила короткие волосы, как мальчишка.", "She has changed quite a bit. As a child she liked short hair, like a boy."],
        ["A", "我也想起来了。她现在慢慢地开始像个女孩子了。", "wǒ yě xiǎng qǐ lái le. tā xiàn zài màn màn dì kāi shǐ xiàng gè nǚ hái zi le.", "Я тоже вспомнил. Теперь она постепенно становится похожей на девочку.", "I remember too. Now she's slowly starting to look like a girl."],
      ],
      words: [
        ["耳朵", "ěrduǒ", "ухо", "ear"],
        ["脸", "liǎn", "лицо", "face"],
        ["短", "duǎn", "короткий", "short"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["耳朵", l("ухо", "ear")], ["脸", l("лицо", "face")], ["短", l("короткий", "short")]]),
        choice(l("Что значит «脸»?", "What does “脸” mean?"), [l("лицо", "face"), l("Хуанхэ, Жёлтая река", "Yellow River"), l("ухо", "ear")], 0),
        choice(l("Как переводится: «这样可以使她的脸看上去漂亮一些。»?", "How do you translate: “这样可以使她的脸看上去漂亮一些。”?"), [l("Дочь сильно изменилась: в детстве она любила короткие волосы, как мальчишка.", "She has changed quite a bit. As a child she liked short hair, like a boy."), l("Так её лицо выглядит красивее.", "It makes her face look a bit prettier."), l("Мне в последнее время кажется, что она уже не такая, как раньше.", "I've felt lately that she's different from before.")], 1),
      ],
    },
    {
      scene: l("Смотрят фотографию", "Looking at a photo"),
      audio: "19-2",
      lines: [
        ["A", "上次我们参加骑马比赛的照片，我选了几张洗出来了。", "shàng cì wǒ men cān jiā qí mǎ bǐ sài de zhào piàn, wǒ xuǎn le jǐ zhāng xǐ chū lái le.", "Я отобрала и напечатала несколько фотографий с прошлого соревнования по верховой езде.", "I picked a few photos from our horse-riding match last time and had them printed."],
        ["B", "快给我看看。骑得最快的这位是谁？", "kuài gěi wǒ kàn kàn. qí dé zuì kuài de zhè wèi shì shuí?", "Скорее покажи. Кто этот самый быстрый наездник?", "Show me quickly. Who is this person riding the fastest?"],
        ["A", "你没看出来吗？他是小刚啊。", "nǐ méi kàn chū lái ma? tā shì xiǎo gāng a.", "Ты не узнал? Это же Сяоган.", "Can't you tell? It's Xiaogang."],
        ["B", "怎么看上去跟现在不太一样？", "zěn me kàn shàng qù gēn xiàn zài bù tài yī yàng?", "Почему он выглядит не так, как сейчас?", "Why does he look different from now?"],
        ["A", "他上班穿西服、衬衫，比赛的时候穿的是运动服。", "tā shàng bān chuān xī fú, chèn shān, bǐ sài de shí hòu chuān de shì yùn dòng fú.", "На работе он носит костюм и рубашку, а на соревнованиях был в спортивной форме.", "He wears a suit and shirt to work, but wore sports clothes at the match."],
        ["B", "他今天穿蓝西服，看上去像四十多岁，还是穿运动服让他更年轻。", "tā jīn tiān chuān lán xī fú, kàn shàng qù xiàng sì shí duō suì, hái shì chuān yùn dòng fú ràng tā gèng nián qīng.", "Сегодня в синем костюме он выглядит лет на сорок с лишним — в спортивной форме он явно моложе.", "Today in a blue suit he looks forty-something; sports clothes make him look younger."],
      ],
      words: [
        ["马", "mǎ", "лошадь", "horse"],
        ["张", "zhāng", "счётное слово для плоских предметов (фото и т. п.)", "measure word for flat objects (photos, etc.)"],
        ["位", "wèi", "счётное слово для людей (вежливое)", "measure word for people (respectful)"],
        ["蓝", "lán", "синий, голубой", "blue"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["马", l("лошадь", "horse")], ["张", l("счётное слово для плоских предметов (фото и т. п.)", "measure word for flat objects (photos, etc.)")], ["位", l("счётное слово для людей (вежливое)", "measure word for people (respectful)")], ["蓝", l("синий, голубой", "blue")]]),
        choice(l("Что значит «位»?", "What does “位” mean?"), [l("Хуанхэ, Жёлтая река", "Yellow River"), l("счётное слово для людей (вежливое)", "measure word for people (respectful)"), l("плакать", "to cry")], 1),
        choice(l("Как переводится: «快给我看看。骑得最快的这位是谁？»?", "How do you translate: “快给我看看。骑得最快的这位是谁？”?"), [l("Мы же год не виделись?", "We haven't seen each other for a year, have we?"), l("Она родилась прошлой осенью, только что отпраздновала первый день рождения.", "She was born last autumn and has just had her first birthday."), l("Скорее покажи. Кто этот самый быстрый наездник?", "Show me quickly. Who is this person riding the fastest?")], 2),
      ],
    },
    {
      scene: l("У Сяоли дома", "At Xiaoli's home"),
      audio: "19-3",
      lines: [
        ["A", "我们一年没见面了吧？", "wǒ men yī nián méi jiàn miàn le ba?", "Мы же год не виделись?", "We haven't seen each other for a year, have we?"],
        ["B", "听说你都有女儿了？她多大了？", "tīng shuō nǐ dōu yǒu nǚ ér le? tā duō dà le?", "Слышала, у тебя уже есть дочка? Сколько ей?", "I heard you have a daughter now? How old is she?"],
        ["A", "她去年秋天出生的，刚过完一岁生日。", "tā qù nián qiū tiān chū shēng de, gāng guò wán yī suì shēng rì.", "Она родилась прошлой осенью, только что отпраздновала первый день рождения.", "She was born last autumn and has just had her first birthday."],
        ["B", "她喜欢什么？我送给她。", "tā xǐ huān shén me? wǒ sòng gěi tā.", "Что ей нравится? Я ей подарю.", "What does she like? I'll give it to her."],
        ["A", "她就喜欢听她爸爸学小鸟叫。哭的时候，只要她爸爸学小鸟叫，她马上就安静下来了。", "tā jiù xǐ huān tīng tā bà bà xué xiǎo niǎo jiào. kū de shí hòu, zhǐ yào tā bà bà xué xiǎo niǎo jiào, tā mǎ shàng jiù ān jìng xià lái le.", "Она любит слушать, как папа подражает пению птиц. Когда она плачет, стоит папе защебетать, как она тут же успокаивается.", "She just loves hearing her dad imitate birds. When she cries, as soon as her dad imitates a bird she quietens down immediately."],
        ["B", "啊？这个礼物我没办法送。", "a? zhè gè lǐ wù wǒ méi bàn fǎ sòng.", "А? Такой подарок я подарить не смогу.", "Oh? I can't give that kind of present."],
      ],
      words: [
        ["秋(天)", "qiū(tiān)", "осень", "autumn, fall"],
        ["过", "guò", "проводить (время), отмечать", "to spend, to pass"],
        ["鸟", "niǎo", "птица", "bird"],
        ["哭", "kū", "плакать", "to cry"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["秋(天)", l("осень", "autumn, fall")], ["过", l("проводить (время), отмечать", "to spend, to pass")], ["鸟", l("птица", "bird")], ["哭", l("плакать", "to cry")]]),
        choice(l("Что значит «鸟»?", "What does “鸟” mean?"), [l("птица", "bird"), l("лицо", "face"), l("Хуанхэ, Жёлтая река", "Yellow River")], 0),
        choice(l("Как переводится: «听说你都有女儿了？她多大了？»?", "How do you translate: “听说你都有女儿了？她多大了？”?"), [l("Слышала, у тебя уже есть дочка? Сколько ей?", "I heard you have a daughter now? How old is she?"), l("В этой поездке я побывал во многих местах, и каждое из них мне очень запомнилось.", "On this trip I visited quite a few places, each of which I find unforgettable."), l("А? Такой подарок я подарить не смогу.", "Oh? I can't give that kind of present.")], 0),
      ],
    },
    {
      scene: l("Читаем: путешествие", "Reading: a trip"),
      audio: "19-4",
      lines: [
        ["A", "这次旅游，我去了不少地方，每个地方都让我非常难忘。", "zhè cì lǚ yóu, wǒ qù le bù shǎo dì fāng, měi gè dì fāng dōu ràng wǒ fēi cháng nán wàng.", "В этой поездке я побывал во многих местах, и каждое из них мне очень запомнилось.", "On this trip I visited quite a few places, each of which I find unforgettable."],
        ["A", "我先去看了黄河，黄河是中国有名的大河，我坐在船上，一边看一边照相。", "wǒ xiān qù kàn le huáng hé, huáng hé shì zhōng guó yǒu míng de dà hé, wǒ zuò zài chuán shàng, yī biān kàn yī biān zhào xiāng.", "Сначала я поехал посмотреть на Хуанхэ, известную большую реку Китая; я сидел в лодке, смотрел и фотографировал.", "First I went to see the Yellow River, a famous big river in China; sitting in a boat I looked and took photos."],
        ["A", "一路上经过了很多地方，每个地方都不一样。", "yī lù shàng jīng guò le hěn duō dì fāng, měi gè dì fāng dōu bù yī yàng.", "По дороге мы проезжали много мест, и каждое было непохоже на другие.", "On the way I passed through many places, each different."],
        ["A", "我想快点儿把照片发给大家，叫朋友们也高兴高兴。", "wǒ xiǎng kuài diǎn ér bǎ zhào piàn fā gěi dà jiā, jiào péng yǒu men yě gāo xīng gāo xīng.", "Хочу скорее разослать фотографии всем, чтобы друзья тоже порадовались.", "I want to send the photos to everyone soon, so that my friends can be happy too."],
      ],
      words: [
        ["黄河", "huánghé", "Хуанхэ, Жёлтая река", "Yellow River"],
        ["船", "chuán", "лодка, корабль", "boat, ship"],
        ["经过", "jīngguò", "проходить, проезжать мимо", "to pass by"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["黄河", l("Хуанхэ, Жёлтая река", "Yellow River")], ["船", l("лодка, корабль", "boat, ship")], ["经过", l("проходить, проезжать мимо", "to pass by")]]),
        choice(l("Что значит «船»?", "What does “船” mean?"), [l("лицо", "face"), l("плакать", "to cry"), l("лодка, корабль", "boat, ship")], 2),
        choice(l("Как переводится: «我先去看了黄河，黄河是中国有名的大河，我坐在船上，一边看一边照相。»?", "How do you translate: “我先去看了黄河，黄河是中国有名的大河，我坐在船上，一边看一边照相。”?"), [l("Сначала я поехал посмотреть на Хуанхэ, известную большую реку Китая; я сидел в лодке, смотрел и фотографировал.", "First I went to see the Yellow River, a famous big river in China; sitting in a boat I looked and took photos."), l("Почему он выглядит не так, как сейчас?", "Why does he look different from now?"), l("Ты не узнал? Это же Сяоган.", "Can't you tell? It's Xiaogang.")], 0),
      ],
    },
  ],
  sections: [
    {
      title: l("Переносные значения дополнений направления", "Extension of the complements of direction"),
      blocks: [
        { type: 'p', text: l("«Глагол + 出来» может означать появление нового («написать», «придумать», «нарисовать»), а также узнавание, различение («увидеть», «услышать»). «Глагол / прилагательное + 下来» — переход от движения к покою, от сильного к слабому, от быстрого к медленному. «Глагол + 起来» — вспомнить. «看起来 / 看上去» — «выглядит, кажется».", "“Verb + 出来” can mean something new appears (write, think up, draw) or that something is recognised or told apart (see, hear). “Verb / adjective + 下来” means a change from movement to stillness, strong to weak, fast to slow. “Verb + 起来” means recalling something. “看起来 / 看上去” means “looks, seems”.") },
        { type: 'examples', items: [
          { ko: "这个字你能写出来吗？", tr: l("Ты можешь написать этот иероглиф?", "Can you write this character?") },
          { ko: "你没看出来吗？他是小刚啊。", tr: l("Ты не узнал? Это же Сяоган.", "Can't you tell? It's Xiaogang.") },
          { ko: "只要他爸爸学小鸟叫，她马上就安静下来了。", tr: l("Стоит папе подражать птице, как она сразу успокаивается.", "As soon as her dad imitates a bird she quietens down.") },
          { ko: "你记起来我是谁了吗？", tr: l("Ты вспомнил, кто я?", "Do you remember who I am?") },
          { ko: "他今天穿蓝西服，看上去像四十多岁。", tr: l("Сегодня в синем костюме он выглядит лет на сорок.", "In a blue suit today he looks about forty.") },
        ] },
      ],
    },
    {
      title: l("«使», «叫», «让»", "Comparison of “使”, “叫” and “让”"),
      blocks: [
        { type: 'p', text: l("Слова «使», «叫», «让» после которых стоит ещё одно действующее лицо, значат «заставлять, делать так, чтобы». Значение у них почти одинаковое: «使» — больше в письменной речи, «叫» — в разговорной.", "“使”, “叫” and “让” are followed by a pivotal element and mean “to cause”. They basically mean the same; “使” is more written, “叫” more spoken.") },
        { type: 'examples', items: [
          { ko: "读书使我快乐。", tr: l("Чтение делает меня счастливым.", "Reading makes me happy.") },
          { ko: "考试让我很紧张。", tr: l("Экзамен заставляет меня сильно нервничать.", "Exams make me very nervous.") },
          { ko: "穿运动服让他更年轻。", tr: l("В спортивной одежде он выглядит моложе.", "Sports clothes make him look younger.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «马»?", "What does “马” mean?"), [l("лошадь", "horse"), l("Хуанхэ, Жёлтая река", "Yellow River"), l("лодка, корабль", "boat, ship")], 0),
    choice(l("Какое слово значит «синий, голубой»?", "Which word means “blue”?"), ["蓝", "过", "船"], 0),
    choice(l("Как переводится: «女儿变化不小，她小时候喜欢短头发，像男孩子一样。»?", "How do you translate: “女儿变化不小，她小时候喜欢短头发，像男孩子一样。”?"), [l("Хочу скорее разослать фотографии всем, чтобы друзья тоже порадовались.", "I want to send the photos to everyone soon, so that my friends can be happy too."), l("Почему он выглядит не так, как сейчас?", "Why does he look different from now?"), l("Дочь сильно изменилась: в детстве она любила короткие волосы, как мальчишка.", "She has changed quite a bit. As a child she liked short hair, like a boy.")], 2),
    choice(l("Что значит «脸»?", "What does “脸” mean?"), [l("синий, голубой", "blue"), l("лицо", "face"), l("короткий", "short")], 1),
    tf(l("«张» — «счётное слово для плоских предметов (фото и т. п.)».", "“张” means “measure word for flat objects (photos, etc.)”."), true),
    listen("短", [l("короткий", "short"), l("лошадь", "horse"), l("осень", "autumn, fall")], 0),
    choice(l("Какое слово значит «Хуанхэ, Жёлтая река»?", "Which word means “Yellow River”?"), ["黄河", "耳朵", "哭"], 0),
    choice(l("Как переводится: «他上班穿西服、衬衫，比赛的时候穿的是运动服。»?", "How do you translate: “他上班穿西服、衬衫，比赛的时候穿的是运动服。”?"), [l("Хочу скорее разослать фотографии всем, чтобы друзья тоже порадовались.", "I want to send the photos to everyone soon, so that my friends can be happy too."), l("На работе он носит костюм и рубашку, а на соревнованиях был в спортивной форме.", "He wears a suit and shirt to work, but wore sports clothes at the match."), l("Так её лицо выглядит красивее.", "It makes her face look a bit prettier.")], 1),
    choice(l("Что значит «过»?", "What does “过” mean?"), [l("птица", "bird"), l("счётное слово для людей (вежливое)", "measure word for people (respectful)"), l("проводить (время), отмечать", "to spend, to pass")], 2),
    choice(l("Какое слово значит «ухо»?", "Which word means “ear”?"), ["位", "耳朵", "过"], 1),
    choice(l("Как переводится: «怎么看上去跟现在不太一样？»?", "How do you translate: “怎么看上去跟现在不太一样？”?"), [l("Сегодня в синем костюме он выглядит лет на сорок с лишним — в спортивной форме он явно моложе.", "Today in a blue suit he looks forty-something; sports clothes make him look younger."), l("Почему он выглядит не так, как сейчас?", "Why does he look different from now?"), l("Так её лицо выглядит красивее.", "It makes her face look a bit prettier.")], 1),
    choice(l("Что значит «哭»?", "What does “哭” mean?"), [l("лошадь", "horse"), l("плакать", "to cry"), l("синий, голубой", "blue")], 1),
    tf(l("«鸟» — «Хуанхэ, Жёлтая река».", "“鸟” means “Yellow River”."), false, l("Нет: 鸟 — птица.", "No: 鸟 means bird.")),
    listen("船", [l("лицо", "face"), l("лодка, корабль", "boat, ship"), l("плакать", "to cry")], 1),
    choice(l("Какое слово значит «проходить, проезжать мимо»?", "Which word means “to pass by”?"), ["经过", "脸", "黄河"], 0),
    choice(l("Как переводится: «他今天穿蓝西服，看上去像四十多岁，还是穿运动服让他更年轻。»?", "How do you translate: “他今天穿蓝西服，看上去像四十多岁，还是穿运动服让他更年轻。”?"), [l("Скорее покажи. Кто этот самый быстрый наездник?", "Show me quickly. Who is this person riding the fastest?"), l("Сегодня в синем костюме он выглядит лет на сорок с лишним — в спортивной форме он явно моложе.", "Today in a blue suit he looks forty-something; sports clothes make him look younger."), l("На работе он носит костюм и рубашку, а на соревнованиях был в спортивной форме.", "He wears a suit and shirt to work, but wore sports clothes at the match.")], 1),
    choice(l("Что значит «位»?", "What does “位” mean?"), [l("счётное слово для плоских предметов (фото и т. п.)", "measure word for flat objects (photos, etc.)"), l("птица", "bird"), l("счётное слово для людей (вежливое)", "measure word for people (respectful)")], 2),
    choice(l("Какое слово значит «осень»?", "Which word means “autumn, fall”?"), ["过", "秋(天)", "张"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["马", l("лошадь", "horse")], ["蓝", l("синий, голубой", "blue")], ["脸", l("лицо", "face")], ["张", l("счётное слово для плоских предметов (фото и т. п.)", "measure word for flat objects (photos, etc.)")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["短", l("короткий", "short")], ["黄河", l("Хуанхэ, Жёлтая река", "Yellow River")], ["过", l("проводить (время), отмечать", "to spend, to pass")], ["耳朵", l("ухо", "ear")]]),
  ],
};
