import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 6 · 怎么突然找不到了 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 6,
  emoji: "👓",
  title: l("Почему вдруг не могу найти (怎么突然找不到了)", "Why can't I find them all of a sudden (怎么突然找不到了)"),
  goal: l("Говорить о том, можно ли что-то сделать («вижу / не вижу», «не найти»), спрашивать «где…?» и различать «刚» и «刚才».", "Talk about whether something can be done (\"can / can't see\", \"can't find\"), ask \"where is…?\" and tell 刚 from 刚才."),
  texts: [
    {
      scene: l("В гостиной", "In the living room"),
      audio: "06-1",
      lines: [
        ["A", "我的眼镜呢？怎么突然找不到了？你看见了吗？", "wǒ de yǎn jìng ne? zěn me tū rán zhǎo bù dào le? nǐ kàn jiàn le ma?", "Где мои очки? Почему вдруг не могу их найти? Ты их видела?", "Where are my glasses? Why can't I find them all of a sudden? Have you seen them?"],
        ["B", "我没看见啊。", "wǒ méi kàn jiàn a.", "Я не видела.", "No, I haven't."],
        ["A", "我离不开眼镜，没有眼镜，我一个字也看不清楚。", "wǒ lí bù kāi yǎn jìng, méi yǒu yǎn jìng, wǒ yī gè zì yě kàn bù qīng chǔ.", "Я не могу без очков: без них я не вижу ни одного иероглифа.", "I can't do without my glasses. Without them I can't see a single character clearly."],
        ["B", "你去房间找找，是不是刚才放在桌子上了？", "nǐ qù fáng jiān zhǎo zhǎo, shì bù shì gāng cái fàng zài zhuō zi shàng le?", "Поищи в комнате — может, ты только что положил их на стол?", "Go and look in the room — didn't you just put them on the table?"],
        ["A", "我怎么看得到啊？你快过来帮忙啊。", "wǒ zěn me kàn dé dào a? nǐ kuài guò lái bāng máng a.", "Как я могу увидеть? Иди скорее помоги.", "How can I see them? Come and help me quickly."],
        ["B", "好吧，我帮你去找找。", "hǎo ba, wǒ bāng nǐ qù zhǎo zhǎo.", "Хорошо, я пойду поищу для тебя.", "All right, I'll go and look for you."],
      ],
      words: [
        ["眼镜", "yǎnjìng", "очки", "glasses, spectacles"],
        ["突然", "tūrán", "вдруг, внезапно", "suddenly"],
        ["离开", "líkāi", "покидать, расставаться", "to leave, to part with"],
        ["清楚", "qīngchǔ", "чёткий, ясный", "clear, distinct"],
        ["刚才", "gāngcái", "только что", "just now"],
        ["帮忙", "bāngmáng", "помогать", "to help"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["眼镜", l("очки", "glasses, spectacles")], ["突然", l("вдруг, внезапно", "suddenly")], ["离开", l("покидать, расставаться", "to leave, to part with")], ["清楚", l("чёткий, ясный", "clear, distinct")]]),
        choice(l("Что значит «清楚»?", "What does “清楚” mean?"), [l("помогать", "to help"), l("заснуть", "to fall asleep"), l("чёткий, ясный", "clear, distinct")], 2),
        choice(l("Как переводится: «我没看见啊。»?", "How do you translate: “我没看见啊。”?"), [l("Разве ты не говорил, что по вечерам не можешь заснуть?", "Didn't you say you can't sleep at night?"), l("Парк слишком большой, как это утомительно!", "The park is too big — how tiring!"), l("Я не видела.", "No, I haven't.")], 2),
      ],
    },
    {
      scene: l("По телефону", "On the phone"),
      audio: "06-2",
      lines: [
        ["A", "今天的作业你做完了吗？", "jīn tiān de zuò yè nǐ zuò wán le ma?", "Ты сегодняшнее задание сделал?", "Have you finished today's homework?"],
        ["B", "刚做完，你呢？", "gāng zuò wán, nǐ ne?", "Только что закончил. А ты?", "Just finished. And you?"],
        ["A", "今天这些题特别难，我看不懂，不会做，你能帮我吗？", "jīn tiān zhè xiē tí tè bié nán, wǒ kàn bù dǒng, bù huì zuò, nǐ néng bāng wǒ ma?", "Сегодняшние задачи особенно трудные, я не понимаю и не могу решить. Ты поможешь?", "Today's questions are especially hard. I can't understand them or do them. Can you help me?"],
        ["B", "电话里讲不明白，你来我家吧，我给你讲讲。", "diàn huà lǐ jiǎng bù míng bái, nǐ lái wǒ jiā ba, wǒ gěi nǐ jiǎng jiǎng.", "По телефону не объяснить. Приходи ко мне, я тебе объясню.", "It's hard to explain over the phone. Come to my place and I'll explain."],
        ["A", "好啊，我锻炼完了就过去。", "hǎo a, wǒ duàn liàn wán le jiù guò qù.", "Хорошо, закончу тренировку и сразу приду.", "OK, I'll come over as soon as I finish exercising."],
      ],
      words: [
        ["特别", "tèbié", "особенно, особый", "extraordinarily, especially"],
        ["讲", "jiǎng", "объяснять, рассказывать", "to explain"],
        ["明白", "míngbái", "ясный; понимать", "clear; to understand"],
        ["锻炼", "duànliàn", "заниматься физкультурой, тренироваться", "to do physical exercise"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["特别", l("особенно, особый", "extraordinarily, especially")], ["讲", l("объяснять, рассказывать", "to explain")], ["明白", l("ясный; понимать", "clear; to understand")], ["锻炼", l("заниматься физкультурой, тренироваться", "to do physical exercise")]]),
        choice(l("Что значит «明白»?", "What does “明白” mean?"), [l("ясный; понимать", "clear; to understand"), l("помогать", "to help"), l("ещё более, ещё", "more, even more")], 0),
        choice(l("Как переводится: «刚做完，你呢？»?", "How do you translate: “刚做完，你呢？”?"), [l("Парк слишком большой, как это утомительно!", "The park is too big — how tiring!"), l("Ладно, а где молоко?", "All right. Where's the milk?"), l("Только что закончил. А ты?", "Just finished. And you?")], 2),
      ],
    },
    {
      scene: l("В комнате отдыха", "In the lounge"),
      audio: "06-3",
      lines: [
        ["A", "你怎么有点儿不高兴？", "nǐ zěn me yǒu diǎn ér bù gāo xīng?", "Почему ты немного расстроен?", "Why do you look a bit unhappy?"],
        ["B", "我想请小丽吃饭，但是找不到好饭馆。", "wǒ xiǎng qǐng xiǎo lì chī fàn, dàn shì zhǎo bù dào hǎo fàn guǎn.", "Я хочу пригласить Сяоли пообедать, но не могу найти хороший ресторан.", "I want to take Xiaoli out for a meal, but I can't find a good restaurant."],
        ["A", "那你请她听音乐会吧，她喜欢听音乐。", "nà nǐ qǐng tā tīng yīn lè huì ba, tā xǐ huān tīng yīn lè.", "Тогда пригласи её на концерт, она любит музыку.", "Then invite her to a concert; she likes music."],
        ["B", "音乐会人太多，买不到票。", "yīn lè huì rén tài duō, mǎi bù dào piào.", "На концерте слишком много народу, билеты не купить.", "Too many people at concerts; I can't get tickets."],
        ["A", "那去公园走走，聊聊天儿吧。", "nà qù gōng yuán zǒu zǒu, liáo liáo tiān ér ba.", "Тогда прогуляйтесь по парку и поболтайте.", "Then go for a walk in the park and have a chat."],
        ["B", "公园太大，多累啊。", "gōng yuán tài dà, duō lèi a.", "Парк слишком большой, как это утомительно!", "The park is too big — how tiring!"],
      ],
      words: [
        ["音乐", "yīnyuè", "музыка", "music"],
        ["公园", "gōngyuán", "парк", "park"],
        ["聊天(儿)", "liáotiān(ér)", "болтать, беседовать", "to chat"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["音乐", l("музыка", "music")], ["公园", l("парк", "park")], ["聊天(儿)", l("болтать, беседовать", "to chat")]]),
        choice(l("Что значит «公园»?", "What does “公园” mean?"), [l("чёткий, ясный", "clear, distinct"), l("объяснять, рассказывать", "to explain"), l("парк", "park")], 2),
        choice(l("Как переводится: «我想请小丽吃饭，但是找不到好饭馆。»?", "How do you translate: “我想请小丽吃饭，但是找不到好饭馆。”?"), [l("Только что закончил. А ты?", "Just finished. And you?"), l("Почему ты немного расстроен?", "Why do you look a bit unhappy?"), l("Я хочу пригласить Сяоли пообедать, но не могу найти хороший ресторан.", "I want to take Xiaoli out for a meal, but I can't find a good restaurant.")], 2),
      ],
    },
    {
      scene: l("В гостиной", "In the living room"),
      audio: "06-4",
      lines: [
        ["A", "你怎么还喝咖啡？", "nǐ zěn me hái hē kā fēi?", "Почему ты всё ещё пьёшь кофе?", "Why are you still drinking coffee?"],
        ["B", "怎么了？", "zěn me le?", "А что такого?", "What's wrong?"],
        ["A", "你不是说晚上睡不着觉吗？", "nǐ bù shì shuō wǎn shàng shuì bù zhe jué ma?", "Разве ты не говорил, что по вечерам не можешь заснуть?", "Didn't you say you can't sleep at night?"],
        ["B", "没事，我只喝一杯。", "méi shì, wǒ zhǐ hē yī bēi.", "Ничего, я выпью только одну чашку.", "It's fine, I'll only have one cup."],
        ["A", "你还是喝杯牛奶吧，可以睡得更好些。", "nǐ hái shì hē bēi niú nǎi ba, kě yǐ shuì dé gèng hǎo xiē.", "Лучше выпей стакан молока, будешь спать ещё лучше.", "You'd better drink a glass of milk; you'll sleep better."],
        ["B", "好吧，牛奶呢？", "hǎo ba, niú nǎi ne?", "Ладно, а где молоко?", "All right. Where's the milk?"],
        ["A", "还没买呢。", "hái méi mǎi ne.", "Ещё не купили.", "I haven't bought it yet."],
      ],
      words: [
        ["睡着", "shuìzháo", "заснуть", "to fall asleep"],
        ["更", "gèng", "ещё более, ещё", "more, even more"],
      ],
      ex: [
        choice(l("Что значит «更»?", "What does “更” mean?"), [l("заниматься физкультурой, тренироваться", "to do physical exercise"), l("чёткий, ясный", "clear, distinct"), l("ещё более, ещё", "more, even more")], 2),
        choice(l("Как переводится: «怎么了？»?", "How do you translate: “怎么了？”?"), [l("Я хочу пригласить Сяоли пообедать, но не могу найти хороший ресторан.", "I want to take Xiaoli out for a meal, but I can't find a good restaurant."), l("Ещё не купили.", "I haven't bought it yet."), l("А что такого?", "What's wrong?")], 2),
      ],
    },
  ],
  sections: [
    {
      title: l("Дополнения возможности: V得/不 + дополнение", "Complements of possibility: V得/不 + complement"),
      blocks: [
        { type: 'p', text: l("«V得 + дополнение» и «V不 + дополнение» показывают, можно ли достичь результата или цели. «V得» — утвердительная форма, «V不» — отрицательная. Обычно дополнение — результативное или направления, иногда прилагательное или глагол. Вопрос: «V得……V不……?» или «V得……吗?».", "“V得 + complement” and “V不 + complement” show whether a result or goal can be reached. “V得” is positive, “V不” negative. The complement is usually a complement of result or direction, sometimes an adjective or verb. Question: “V得…V不…?” or “V得…吗?”.") },
        { type: 'examples', items: [
          { ko: "我看得清楚那个汉字。", tr: l("Я хорошо вижу этот иероглиф.", "I can see that character clearly.") },
          { ko: "楼太高了，我上不去。", tr: l("Здание слишком высокое, я не могу туда подняться.", "The building is too high; I can't get up there.") },
          { ko: "老师说的话你听得见听不见？", tr: l("Ты слышишь, что говорит учитель?", "Can you hear what the teacher says?") },
          { ko: "我找不到好饭馆。", tr: l("Я не могу найти хороший ресторан.", "I can't find a good restaurant.") },
        ] },
      ],
    },
    {
      title: l("«呢» для вопроса о месте", "“N + 呢” to ask about location"),
      blocks: [
        { type: 'p', text: l("«Существительное + 呢» спрашивает, где находится человек или предмет: «妈妈呢?» — «Где мама?», «小狗呢?» — «Где собака?».", "“Noun + 呢” asks where a person or thing is: “妈妈呢?” means “Where is Mum?”, “小狗呢?” means “Where is the dog?”.") },
        { type: 'examples', items: [
          { ko: "你的书呢？放在哪儿了？", tr: l("Где твоя книга? Куда ты её положил?", "Where is your book? Where did you put it?") },
          { ko: "我的眼镜呢？你看见了吗？", tr: l("Где мои очки? Ты их видела?", "Where are my glasses? Have you seen them?") },
        ] },
      ],
    },
    {
      title: l("«刚» и «刚才»", "Comparison of “刚” and “刚才”"),
      blocks: [
        { type: 'p', text: l("«刚» — наречие, «刚才» — существительное; оба говорят, что действие произошло недавно. «刚才» обычно значит «несколько минут назад», «刚» — «недавно» с точки зрения говорящего (минуты, дни, даже месяцы). «刚» стоит только перед глаголом, а «刚才» — перед глаголом или в начале предложения.", "“刚” is an adverb and “刚才” a noun; both say that something happened not long ago. “刚才” usually means a few minutes ago, while “刚” means a short time from the speaker's point of view (minutes, days, even months). “刚” goes right before the verb; “刚才” can go before the verb or at the start of the sentence.") },
        { type: 'examples', items: [
          { ko: "我刚喝完一杯咖啡。", tr: l("Я только что допил чашку кофе.", "I've just finished a cup of coffee.") },
          { ko: "刚才我喝了一杯咖啡。", tr: l("Только что я выпил чашку кофе.", "I had a cup of coffee just now.") },
          { ko: "儿子刚做完作业。", tr: l("Сын только что закончил уроки.", "My son has just finished his homework.") },
          { ko: "眼镜周明刚才放在桌子上了。", tr: l("Очки Чжоу Мин только что положил на стол.", "Zhou Ming put his glasses on the table just now.") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «明白»?", "What does “明白” mean?"), [l("музыка", "music"), l("ясный; понимать", "clear; to understand"), l("очки", "glasses, spectacles")], 1),
    choice(l("Какое слово значит «заснуть»?", "Which word means “to fall asleep”?"), ["锻炼", "清楚", "睡着"], 2),
    choice(l("Как переводится: «你怎么有点儿不高兴？»?", "How do you translate: “你怎么有点儿不高兴？”?"), [l("Почему ты немного расстроен?", "Why do you look a bit unhappy?"), l("Ты сегодняшнее задание сделал?", "Have you finished today's homework?"), l("Я не могу без очков: без них я не вижу ни одного иероглифа.", "I can't do without my glasses. Without them I can't see a single character clearly.")], 0),
    choice(l("Что значит «讲»?", "What does “讲” mean?"), [l("чёткий, ясный", "clear, distinct"), l("парк", "park"), l("объяснять, рассказывать", "to explain")], 2),
    tf(l("«特别» — «чёткий, ясный».", "“特别” means “clear, distinct”."), false, l("Нет: 特别 — особенно, особый.", "No: 特别 means extraordinarily, especially.")),
    listen("更", [l("покидать, расставаться", "to leave, to part with"), l("заснуть", "to fall asleep"), l("ещё более, ещё", "more, even more")], 2),
    choice(l("Какое слово значит «болтать, беседовать»?", "Which word means “to chat”?"), ["明白", "锻炼", "聊天(儿)"], 2),
    choice(l("Как переводится: «音乐会人太多，买不到票。»?", "How do you translate: “音乐会人太多，买不到票。”?"), [l("Я хочу пригласить Сяоли пообедать, но не могу найти хороший ресторан.", "I want to take Xiaoli out for a meal, but I can't find a good restaurant."), l("Только что закончил. А ты?", "Just finished. And you?"), l("На концерте слишком много народу, билеты не купить.", "Too many people at concerts; I can't get tickets.")], 2),
    choice(l("Что значит «帮忙»?", "What does “帮忙” mean?"), [l("помогать", "to help"), l("особенно, особый", "extraordinarily, especially"), l("вдруг, внезапно", "suddenly")], 0),
    choice(l("Какое слово значит «покидать, расставаться»?", "Which word means “to leave, to part with”?"), ["离开", "明白", "睡着"], 0),
    choice(l("Как переводится: «好啊，我锻炼完了就过去。»?", "How do you translate: “好啊，我锻炼完了就过去。”?"), [l("Хорошо, закончу тренировку и сразу приду.", "OK, I'll come over as soon as I finish exercising."), l("Где мои очки? Почему вдруг не могу их найти? Ты их видела?", "Where are my glasses? Why can't I find them all of a sudden? Have you seen them?"), l("Я не могу без очков: без них я не вижу ни одного иероглифа.", "I can't do without my glasses. Without them I can't see a single character clearly.")], 0),
    choice(l("Что значит «锻炼»?", "What does “锻炼” mean?"), [l("ещё более, ещё", "more, even more"), l("заниматься физкультурой, тренироваться", "to do physical exercise"), l("музыка", "music")], 1),
    tf(l("«清楚» — «чёткий, ясный».", "“清楚” means “clear, distinct”."), true),
    listen("刚才", [l("только что", "just now"), l("ещё более, ещё", "more, even more"), l("заниматься физкультурой, тренироваться", "to do physical exercise")], 0),
    choice(l("Какое слово значит «парк»?", "Which word means “park”?"), ["公园", "帮忙", "聊天(儿)"], 0),
    choice(l("Как переводится: «今天这些题特别难，我看不懂，不会做，你能帮我吗？»?", "How do you translate: “今天这些题特别难，我看不懂，不会做，你能帮我吗？”?"), [l("Сегодняшние задачи особенно трудные, я не понимаю и не могу решить. Ты поможешь?", "Today's questions are especially hard. I can't understand them or do them. Can you help me?"), l("По телефону не объяснить. Приходи ко мне, я тебе объясню.", "It's hard to explain over the phone. Come to my place and I'll explain."), l("Разве ты не говорил, что по вечерам не можешь заснуть?", "Didn't you say you can't sleep at night?")], 0),
    choice(l("Что значит «眼镜»?", "What does “眼镜” mean?"), [l("помогать", "to help"), l("очки", "glasses, spectacles"), l("заниматься физкультурой, тренироваться", "to do physical exercise")], 1),
    choice(l("Какое слово значит «вдруг, внезапно»?", "Which word means “suddenly”?"), ["公园", "锻炼", "突然"], 2),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["明白", l("ясный; понимать", "clear; to understand")], ["睡着", l("заснуть", "to fall asleep")], ["讲", l("объяснять, рассказывать", "to explain")], ["特别", l("особенно, особый", "extraordinarily, especially")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["更", l("ещё более, ещё", "more, even more")], ["聊天(儿)", l("болтать, беседовать", "to chat")], ["帮忙", l("помогать", "to help")], ["离开", l("покидать, расставаться", "to leave, to part with")]]),
  ],
};
