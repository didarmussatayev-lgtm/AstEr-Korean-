import { l } from '../helpers';
import type { TbLesson } from './tb';

/** HSK 2 student book, lessons 1–3 (texts and pronunciation recordings) */
export const tb2a: Record<number, TbLesson> = {
  1: {
    texts: [
      { scene: l('В школе', 'In the school'), track: 1,
        lines: [
          ['A', '我要去北京旅游，你觉得什么时候去最好？', 'Wǒ yào qù Běijīng lǚyóu, nǐ juéde shénme shíhou qù zuì hǎo?', 'Я хочу поехать в Пекин путешествовать. Как думаешь, когда лучше всего ехать?', "I'm thinking of a trip to Beijing. When do you think is the best time?"],
          ['B', '九月去北京旅游最好。', 'Jiǔ yuè qù Běijīng lǚyóu zuì hǎo.', 'Лучше всего поехать в сентябре.', 'September is the best time to visit Beijing.'],
          ['A', '为什么？', 'Wèi shénme?', 'Почему?', 'Why?'],
          ['B', '九月的北京天气不冷也不热。', 'Jiǔ yuè de Běijīng tiānqì bù lěng yě bú rè.', 'В сентябре в Пекине ни холодно, ни жарко.', "Because it's neither cold nor hot there in September."],
        ],
        words: [['旅游', 'lǚyóu', 'путешествовать', 'to travel, to take a trip'], ['觉得', 'juéde', 'думать, чувствовать', 'to think, to feel'], ['最', 'zuì', 'самый, больше всего', 'most, to the greatest extent'], ['为什么', 'wèishénme', 'почему', 'why'], ['也', 'yě', 'тоже', 'also, too']] },
      { scene: l('Смотрим фото', 'Looking at a picture'), track: 2,
        lines: [
          ['A', '你喜欢什么运动？', 'Nǐ xǐhuan shénme yùndòng?', 'Какой спорт ты любишь?', 'What sport do you like?'],
          ['B', '我最喜欢踢足球。', 'Wǒ zuì xǐhuan tī zúqiú.', 'Больше всего люблю играть в футбол.', 'I like playing football.'],
          ['A', '下午我们一起去踢足球吧。', 'Xiàwǔ wǒmen yìqǐ qù tī zúqiú ba.', 'Давай после обеда вместе сыграем в футбол.', "Let's go to play football this afternoon."],
          ['B', '好啊！', 'Hǎo a!', 'Отлично!', 'Great!'],
        ],
        words: [['运动', 'yùndòng', 'спорт; заниматься спортом', 'sport; to take physical exercise'], ['踢足球', 'tī zúqiú', 'играть в футбол', 'to play football'], ['一起', 'yìqǐ', 'вместе', 'together']] },
      { scene: l('Дома', 'At home'), track: 3,
        lines: [
          ['A', '我们要不要买几个新的椅子？', 'Wǒmen yào bu yào mǎi jǐ ge xīn de yǐzi?', 'Может, купим несколько новых стульев?', "Don't you think we should buy some new chairs?"],
          ['B', '好啊。什么时候去买？', 'Hǎo a. Shénme shíhou qù mǎi?', 'Давай. Когда пойдём?', 'Yes. When shall we go to buy them?'],
          ['A', '明天下午怎么样？', 'Míngtiān xiàwǔ zěnmeyàng?', 'А завтра после обеда?', 'What about tomorrow afternoon?'],
          ['B', '你明天几点能回来？', 'Nǐ míngtiān jǐ diǎn néng huílai?', 'Во сколько ты завтра вернёшься?', 'When will you be back tomorrow?'],
          ['A', '三点多。', 'Sān diǎn duō.', 'Немного после трёх.', 'A little bit after three, maybe later.'],
        ],
        words: [['要', 'yào', 'хотеть, собираться', 'to want to, would like to'], ['新', 'xīn', 'новый', 'new']] },
      { scene: l('Дома', 'At home'), track: 4,
        lines: [
          ['A', '桌子下面有个猫。', 'Zhuōzi xiàmiàn yǒu ge māo.', 'Под столом кошка.', 'There is a cat under the table.'],
          ['B', '那是我的猫，它叫花花。', 'Nà shì wǒ de māo, tā jiào Huāhua.', 'Это моя кошка, её зовут Хуахуа.', "It's my cat Huahua."],
          ['A', '它很漂亮。', 'Tā hěn piàoliang.', 'Она очень красивая.', "It's beautiful."],
          ['B', '是啊，我觉得它的眼睛最漂亮。', 'Shì a, wǒ juéde tā de yǎnjing zuì piàoliang.', 'Да, по-моему, у неё самые красивые глаза.', 'Yes. I think it has the most beautiful eyes.'],
          ['A', '它多大了？', 'Tā duō dà le?', 'Сколько ей лет?', 'How old is it?'],
          ['B', '六个多月。', 'Liù ge duō yuè.', 'Больше полугода.', 'More than six months.'],
        ],
        words: [['它', 'tā', 'оно (о животных)', 'it'], ['眼睛', 'yǎnjing', 'глаза', 'eye'], ['花花', 'Huāhua', 'Хуахуа (кличка кошки)', 'name of a cat']] },
    ],
    pron: [
      { title: l('Произношение: ударение в двусложных словах (1) «среднее + ударное»', 'Pronunciation: stress in two-syllable words (1) "medium + stressed"'), track: 5,
        words: 'bīngxiāng 冰箱 · bāng máng 帮忙 · dǎrǎo 打扰 · gāoxìng 高兴 · lǚyóu 旅游 · kěnéng 可能 · kāishǐ 开始 · kǎo shì 考试' },
      { title: l('Произношение: двусложные слова (2) «ударное + лёгкое»', 'Pronunciation: two-syllable words (2) "stressed + light"'), track: 5,
        words: 'dōngxi 东西 · chuānghu 窗户 · luóbo 萝卜 · shíhou 时候 · zhěntou 枕头 · nǐmen 你们 · gàosu 告诉 · gùshi 故事' },
    ],
  },
  2: {
    texts: [
      { scene: l('На стадионе', 'On the playground'), track: 1,
        lines: [
          ['A', '你很少生病，是不是喜欢运动？', 'Nǐ hěn shǎo shēng bìng, shì bu shì xǐhuan yùndòng?', 'Ты редко болеешь, наверное, любишь спорт?', 'You seldom get sick. I guess you like doing sports, don’t you?'],
          ['B', '是啊，我每天早上都要出去跑步。', 'Shì a, wǒ měi tiān zǎoshang dōu yào chūqu pǎo bù.', 'Да, я каждое утро выхожу бегать.', 'Yes. I go out for a jog every morning.'],
          ['A', '你每天几点起床？', 'Nǐ měi tiān jǐ diǎn qǐ chuáng?', 'Во сколько ты встаёшь каждый день?', 'What time do you get up?'],
          ['B', '我每天六点起床。', 'Wǒ měi tiān liù diǎn qǐ chuáng.', 'Каждый день в шесть.', 'I get up at six every day.'],
        ],
        words: [['生病', 'shēng bìng', 'заболеть', 'to fall ill, to be sick'], ['每', 'měi', 'каждый', 'every, each'], ['早上', 'zǎoshang', 'утро', 'morning'], ['跑步', 'pǎo bù', 'бегать', 'to run, to jog'], ['起床', 'qǐ chuáng', 'вставать', 'to get up, to get out of bed']] },
      { scene: l('В больнице', 'In the hospital'), track: 2,
        lines: [
          ['A', '吃药了吗？现在身体怎么样？', 'Chī yào le ma? Xiànzài shēntǐ zěnmeyàng?', 'Ты принял лекарство? Как самочувствие?', 'Did you take your medicine? How do you feel now?'],
          ['B', '吃了。现在好多了。', 'Chī le. Xiànzài hǎo duō le.', 'Принял. Сейчас гораздо лучше.', 'Yes, I did. I feel much better now.'],
          ['A', '什么时候能出院？', 'Shénme shíhou néng chū yuàn?', 'Когда можно выписаться?', 'When can you leave the hospital?'],
          ['B', '医生说下个星期。', 'Yīshēng shuō xià ge xīngqī.', 'Врач сказал, на следующей неделе.', 'Next week according to the doctor.'],
        ],
        words: [['药', 'yào', 'лекарство', 'medicine, drug'], ['身体', 'shēntǐ', 'тело, здоровье', 'body'], ['出院', 'chū yuàn', 'выписаться из больницы', 'to leave hospital'], ['出', 'chū', 'выходить', 'to come/go out']] },
      { scene: l('На площадке', 'On the playground'), track: 3,
        lines: [
          ['A', '大卫今年多大？', 'Dàwèi jīnnián duō dà?', 'Сколько Давиду лет?', 'How old is David?'],
          ['B', '二十多岁。', 'Èrshí duō suì.', 'Больше двадцати.', 'Above 20 years old.'],
          ['A', '他多高？', 'Tā duō gāo?', 'Какой у него рост?', 'How tall is he?'],
          ['B', '一米八几。', 'Yì mǐ bā jǐ.', 'Метр восемьдесят с небольшим.', 'He is more than 180 centimeters tall.'],
          ['A', '你怎么知道这么多啊？', 'Nǐ zěnme zhīdào zhème duō a?', 'Как ты столько о нём знаешь?', 'How come you know so much about him?'],
          ['B', '他是我同学。', 'Tā shì wǒ tóngxué.', 'Он мой одноклассник.', 'He is my classmate.'],
        ],
        words: [['高', 'gāo', 'высокий', 'tall, high'], ['米', 'mǐ', 'метр', 'meter'], ['知道', 'zhīdào', 'знать', 'to know']] },
      { scene: l('В комнате', 'In the room'), track: 4,
        lines: [
          ['A', '张老师星期六也不休息啊？', 'Zhāng lǎoshī xīngqī liù yě bù xiūxi a?', 'Учитель Чжан и в субботу не отдыхает?', "Doesn't Mr. Zhang take Saturday off?"],
          ['B', '是啊，他这几天很忙，没有时间休息。', 'Shì a, tā zhè jǐ tiān hěn máng, méiyǒu shíjiān xiūxi.', 'Да, он эти дни очень занят, нет времени отдыхать.', 'No. He has been busy lately. He has no time to rest.'],
          ['A', '那会很累吧？', 'Nà huì hěn lèi ba?', 'Наверное, очень устаёт?', 'That must be really tiring.'],
          ['B', '他每天回来都很累。', 'Tā měi tiān huílái dōu hěn lèi.', 'Каждый день возвращается очень уставшим.', 'Every day he comes home exhausted.'],
        ],
        words: [['休息', 'xiūxi', 'отдыхать', 'to have or take a rest'], ['忙', 'máng', 'занятой', 'busy'], ['时间', 'shíjiān', 'время', 'time']] },
    ],
    pron: [
      { title: l('Произношение: ударение в трёхсложных словах «среднее + лёгкое + ударное»', 'Pronunciation: three-syllable words "medium + light + stressed"'), track: 5,
        words: 'húluóbo 胡萝卜 · méiguānxi 没关系 · lǎohúli 老狐狸 · máohái zi 毛孩子' },
      { title: l('Произношение: «ударное + лёгкое + лёгкое»', 'Pronunciation: "stressed + light + light"'), track: 5,
        words: 'shénmede 什么的 · guàibude 怪不得 · gūniangjia 姑娘家 · hǎo zhe ne 好着呢' },
    ],
  },
  3: {
    texts: [
      { scene: l('В комнате', 'In the room'), track: 1,
        lines: [
          ['A', '这块手表是你的吗？', 'Zhè kuài shǒubiǎo shì nǐ de ma?', 'Эти часы твои?', 'Is this watch yours?'],
          ['B', '不是我的。是我爸爸的。', 'Bú shì wǒ de. Shì wǒ bàba de.', 'Не мои. Папины.', "No, it isn't. It's my father's."],
          ['A', '多少钱买的？', 'Duōshao qián mǎi de?', 'За сколько куплены?', 'How much is it?'],
          ['B', '三千多块。', 'Sānqiān duō kuài.', 'Больше трёх тысяч юаней.', 'More than 3,000 yuan.'],
        ],
        words: [['手表', 'shǒubiǎo', 'наручные часы', 'watch'], ['千', 'qiān', 'тысяча', 'thousand']] },
      { scene: l('Дома', 'At home'), track: 2,
        lines: [
          ['A', '这是今天早上的报纸吗？', 'Zhè shì jīntiān zǎoshang de bàozhǐ ma?', 'Это сегодняшняя утренняя газета?', "Is this morning's newspaper?"],
          ['B', '不是，是昨天的。', 'Bú shì, shì zuótiān de.', 'Нет, вчерашняя.', "No, it isn't. It's yesterday's."],
          ['A', '你听，是不是送报纸的来了？', 'Nǐ tīng, shì bu shì sòng bàozhǐ de lái le?', 'Слышишь, не разносчик ли газет пришёл?', 'Listen. Is that the man who delivers newspapers?'],
          ['B', '我看一下。不是，是送牛奶的。', 'Wǒ kàn yíxià. Bú shì, shì sòng niúnǎi de.', 'Сейчас посмотрю. Нет, это молочник.', "Let me see. No, it's the milkman."],
        ],
        words: [['报纸', 'bàozhǐ', 'газета', 'newspaper'], ['送', 'sòng', 'доставлять, провожать', 'to send, to deliver'], ['一下', 'yíxià', '(после глагола: «разок, немного»)', 'used after a verb to show a short act or an attempt'], ['牛奶', 'niúnǎi', 'молоко', 'milk']] },
      { scene: l('Дома', 'At home'), track: 3,
        lines: [
          ['A', '这是谁的房间？', 'Zhè shì shéi de fángjiān?', 'Чья это комната?', 'Whose room is this?'],
          ['B', '这是我和我丈夫的，旁边那个小的房间是我女儿的。', 'Zhè shì wǒ hé wǒ zhàngfu de, pángbiān nàge xiǎo de fángjiān shì wǒ nǚ’ér de.', 'Это наша с мужем, а маленькая рядом — дочери.', "It's my husband's and mine. The small one beside it is my daughter's."],
          ['A', '你女儿的房间真漂亮！都是粉色的。', 'Nǐ nǚ’ér de fángjiān zhēn piàoliang! Dōu shì fěnsè de.', 'Комната твоей дочери такая красивая! Всё розовое.', "Your daughter's room is so pretty! It's all pink."],
          ['B', '是啊，粉色是我女儿最喜欢的颜色。', 'Shì a, fěnsè shì wǒ nǚ’ér zuì xǐhuan de yánsè.', 'Да, розовый — любимый цвет дочери.', 'Yes. Pink is her favorite color.'],
        ],
        words: [['房间', 'fángjiān', 'комната', 'room'], ['丈夫', 'zhàngfu', 'муж', 'husband'], ['旁边', 'pángbiān', 'рядом', 'beside'], ['真', 'zhēn', 'действительно, очень', 'really, indeed'], ['粉色', 'fěnsè', 'розовый цвет', 'pink'], ['颜色', 'yánsè', 'цвет', 'color']] },
      { scene: l('В офисе', 'In the office'), track: 4,
        lines: [
          ['A', '你看见我的杯子了吗？', 'Nǐ kànjiàn wǒ de bēizi le ma?', 'Ты не видел мою чашку?', 'Have you seen my cup?'],
          ['B', '这里有几个杯子，哪个是你的？', 'Zhèli yǒu jǐ ge bēizi, nǎge shì nǐ de?', 'Тут несколько чашек, какая твоя?', 'Here are a few cups. Which one is yours?'],
          ['A', '左边那个红色的是我的。', 'Zuǒbian nàge hóngsè de shì wǒ de.', 'Красная слева — моя.', 'The red one on the left is mine.'],
          ['B', '给你。', 'Gěi nǐ.', 'Держи.', 'Here you are.'],
        ],
        words: [['左边', 'zuǒbian', 'слева', 'left side'], ['红色', 'hóngsè', 'красный цвет', 'red']] },
    ],
    pron: [
      { title: l('Произношение: четырёхсложные слова с лёгким слогом', 'Pronunciation: four-syllable words with a neutral-tone syllable'), track: 5,
        note: l('Во втором слоге — лёгкий тон, четвёртый слог — ударный.', 'The second syllable is light, the fourth is stressed.'),
        words: 'duōduosuōsuo 哆哆嗦嗦 · huànghuangyōuyōu 晃晃悠悠 · mòmojījī 磨磨唧唧 · pīlipālā 噼里啪啦' },
    ],
  },
};
