import { l } from '../helpers';
import type { TbLesson } from './tb';

/** HSK 2 student book, lessons 4–5 */
export const tb2b: Record<number, TbLesson> = {
  4: {
    texts: [
      { scene: l('В классе', 'In the classroom'), track: 1,
        lines: [
          ['A', '生日快乐！这是送给你的！', 'Shēngrì kuàilè! Zhè shì sòng gěi nǐ de!', 'С днём рождения! Это тебе!', 'Happy birthday! This is for you.'],
          ['B', '是什么？是一本书吗？', 'Shì shénme? Shì yì běn shū ma?', 'Что это? Книга?', 'What is it? Is it a book?'],
          ['A', '对，这本书是我写的。', 'Duì, zhè běn shū shì wǒ xiě de.', 'Да, эту книгу написал я.', 'Yes. A book written by me.'],
          ['B', '太谢谢你了！', 'Tài xièxie nǐ le!', 'Огромное спасибо!', 'Thank you so much!'],
        ],
        words: [['生日', 'shēngrì', 'день рождения', 'birthday'], ['快乐', 'kuàilè', 'счастливый, весёлый', 'happy, glad'], ['给', 'gěi', 'для, кому (после глагола)', 'to, for']] },
      { scene: l('Дома', 'At home'), track: 2,
        lines: [
          ['A', '早上有你一个电话。', 'Zǎoshang yǒu nǐ yí ge diànhuà.', 'Утром тебе звонили.', 'Someone called you this morning.'],
          ['B', '电话是谁打的？', 'Diànhuà shì shéi dǎ de?', 'Кто звонил?', 'Who?'],
          ['A', '不知道，是儿子接的。', 'Bù zhīdào, shì érzi jiē de.', 'Не знаю, трубку брал сын.', "I don't know. Our son answered it."],
          ['B', '好，晚上我问一下儿子。', 'Hǎo, wǎnshang wǒ wèn yíxià érzi.', 'Хорошо, вечером спрошу у сына.', "OK, I'll ask him this evening."],
        ],
        words: [['接', 'jiē', 'принимать, брать трубку', 'to receive, to take, to accept'], ['晚上', 'wǎnshang', 'вечер', 'evening, night'], ['问', 'wèn', 'спрашивать', 'to ask']] },
      { scene: l('На спортплощадке', 'On the playground'), track: 3,
        lines: [
          ['A', '你喜欢踢足球吗？', 'Nǐ xǐhuan tī zúqiú ma?', 'Ты любишь играть в футбол?', 'Do you like playing football?'],
          ['B', '非常喜欢。', 'Fēicháng xǐhuan.', 'Очень.', 'Yes, very much.'],
          ['A', '你是什么时候开始踢足球的？', 'Nǐ shì shénme shíhou kāishǐ tī zúqiú de?', 'Когда ты начал играть в футбол?', 'When did you begin to play football?'],
          ['B', '我十一岁的时候开始踢足球，已经踢了十年了。', 'Wǒ shíyī suì de shíhou kāishǐ tī zúqiú, yǐjīng tī le shí nián le.', 'Начал в одиннадцать лет, играю уже десять лет.', 'I was 11 when I played football for the first time. It has been 10 years.'],
        ],
        words: [['非常', 'fēicháng', 'очень', 'very, extremely'], ['开始', 'kāishǐ', 'начинать', 'to begin, to start'], ['已经', 'yǐjīng', 'уже', 'already']] },
      { scene: l('В компании', 'In the company'), track: 4,
        lines: [
          ['A', '你在这儿工作多长时间了？', 'Nǐ zài zhèr gōngzuò duō cháng shíjiān le?', 'Сколько ты здесь работаешь?', 'How long have you been working here?'],
          ['B', '已经两年多了，我是2011年来的。', 'Yǐjīng liǎng nián duō le, wǒ shì èr líng yī yī nián lái de.', 'Уже больше двух лет, я пришёл в 2011 году.', 'More than two years, since 2011.'],
          ['A', '你认识谢先生吗？', 'Nǐ rènshi Xiè xiānsheng ma?', 'Ты знаешь господина Се?', 'Do you know Mr. Xie?'],
          ['B', '认识，我们是大学同学，这个工作是他帮我介绍的。', 'Rènshi, wǒmen shì dàxué tóngxué, zhège gōngzuò shì tā bāng wǒ jièshào de.', 'Знаю, мы однокурсники, эту работу мне посоветовал он.', 'Yes. He is my college classmate. He recommended me for this job.'],
        ],
        words: [['长', 'cháng', 'длинный', 'long'], ['两', 'liǎng', 'два', 'two'], ['帮', 'bāng', 'помогать', 'to help, to assist'], ['介绍', 'jièshào', 'знакомить, рекомендовать', 'to introduce, to recommend']] },
    ],
    pron: [
      { title: l('Произношение: логическое ударение в предложении — сказуемое', 'Pronunciation: syntactic stress — stressing the predicate'), track: 5,
        words: 'Wǒ xuéxí Hànyǔ. 我学习汉语。 · Tā gēge shì yì míng yīshēng. 他哥哥是一名医生。 · Wáng xiǎojiě mǎile jǐ jiàn yīfu. 王小姐买了几件衣服。' },
      { title: l('Произношение: логическое ударение — дополнение', 'Pronunciation: stressing the complement'), track: 5,
        words: 'Tāmen gāoxìng de tiàole qǐlai. 他们高兴得跳了起来。 · Dàwèi dǎ lánqiú dǎ de fēicháng hǎo. 大卫打篮球打得非常好。 · Jīntiān de yángròu zuò de hěn hǎochī. 今天的羊肉做得很好吃。' },
    ],
  },
  5: {
    texts: [
      { scene: l('Дома', 'At home'), track: 1,
        lines: [
          ['A', '晚上我们去饭馆吃饭，怎么样？', 'Wǎnshang wǒmen qù fànguǎn chī fàn, zěnmeyàng?', 'Вечером пойдём поужинать в ресторан, как тебе?', "Let's go to a restaurant for dinner. What do you think?"],
          ['B', '我不想去外面吃，我想在家吃。', 'Wǒ bù xiǎng qù wàimiàn chī, wǒ xiǎng zài jiā chī.', 'Не хочу есть вне дома, хочу дома.', "I don't want to eat out. I want to eat at home."],
          ['A', '那你准备做什么呢？', 'Nà nǐ zhǔnbèi zuò shénme ne?', 'Тогда что ты собираешься готовить?', 'What are you planning to cook?'],
          ['B', '就做你爱吃的鱼吧。', 'Jiù zuò nǐ ài chī de yú ba.', 'Приготовлю рыбу, которую ты любишь.', "I'm thinking of fish, your favorite."],
        ],
        words: [['外面', 'wàimiàn', 'снаружи, вне дома', 'outside'], ['准备', 'zhǔnbèi', 'готовиться, собираться', 'to intend, to plan'], ['就', 'jiù', '(тогда, вот)', 'used to indicate a conclusion or resolution'], ['鱼', 'yú', 'рыба', 'fish'], ['吧', 'ba', '(частица предложения)', 'used at the end of a sentence to indicate suggestion']] },
      { scene: l('В магазине', 'In a store'), track: 2,
        lines: [
          ['A', '帮我看一下这件衣服怎么样。', 'Bāng wǒ kàn yíxià zhè jiàn yīfu zěnmeyàng.', 'Посмотри, как тебе эта одежда.', 'What do you think of this garment?'],
          ['B', '颜色还可以，就是有点儿大。', 'Yánsè hái kěyǐ, jiùshì yǒudiǎnr dà.', 'Цвет неплохой, только великовата.', 'The color is OK, but it seems too large.'],
          ['A', '这件小的怎么样？', 'Zhè jiàn xiǎo de zěnmeyàng?', 'А эта, поменьше?', 'What about this small one?'],
          ['B', '这件不错，就买这件吧。', 'Zhè jiàn búcuò, jiù mǎi zhè jiàn ba.', 'Эта хорошая, возьми её.', 'This one is good. Take this one.'],
        ],
        words: [['件', 'jiàn', '(счётное слово для одежды)', 'measure word for clothes'], ['还', 'hái', 'вполне, довольно', 'passably, fairly, rather'], ['可以', 'kěyǐ', 'неплохо, можно', 'not bad'], ['不错', 'búcuò', 'неплохой', 'pretty good']] },
      { scene: l('В классе', 'In the classroom'), track: 3,
        lines: [
          ['A', '今天去不去打球？', 'Jīntiān qù bu qù dǎ qiú?', 'Пойдём сегодня играть в мяч?', 'Will you go to play the ball today?'],
          ['B', '这两天有点儿累，不去打球了。', 'Zhè liǎng tiān yǒudiǎnr lèi, bú qù dǎ qiú le.', 'Эти дни я немного устал, играть не пойду.', "No, I won't. I've been feeling tired lately."],
          ['A', '你在做什么呢？是在想昨天的考试吗？', 'Nǐ zài zuò shénme ne? Shì zài xiǎng zuótiān de kǎoshì ma?', 'Что ты делаешь? Думаешь о вчерашнем экзамене?', "What are you doing? Are you thinking about yesterday's test?"],
          ['B', '是啊，我觉得听和说还可以，读和写不好，很多字我都不知道是什么意思。', 'Shì a, wǒ juéde tīng hé shuō hái kěyǐ, dú hé xiě bù hǎo, hěn duō zì wǒ dōu bù zhīdào shì shénme yìsi.', 'Да, аудирование и говорение вполне, а чтение и письмо плохо: многих иероглифов я не знаю.', "Yes. I think I did OK in listening and speaking, but not in reading and writing. I didn't know the meanings of many characters."],
        ],
        words: [['考试', 'kǎoshì', 'экзамен', 'test, exam'], ['意思', 'yìsi', 'значение, смысл', 'meaning']] },
      { scene: l('В компании', 'In the company'), track: 4,
        lines: [
          ['A', '休息一下吧，喝咖啡吗？', 'Xiūxi yíxià ba, hē kāfēi ma?', 'Давай отдохнём, хочешь кофе?', "Let's take a rest. Would you like some coffee?"],
          ['B', '不喝了，我已经喝了两杯了。', 'Bù hē le, wǒ yǐjīng hē le liǎng bēi le.', 'Не буду, я уже выпил две чашки.', "No, thanks. I've already had two cups."],
          ['A', '是啊，咖啡喝多了对身体不好。', 'Shì a, kāfēi hē duō le duì shēntǐ bù hǎo.', 'Да, много кофе вредно.', 'Right. Too much coffee is bad for our health.'],
          ['B', '以后我少喝一点儿，每天喝一杯。', 'Yǐhòu wǒ shǎo hē yìdiǎnr, měi tiān hē yì bēi.', 'Буду пить поменьше, одну чашку в день.', "I'll drink less coffee. One cup a day."],
        ],
        words: [['咖啡', 'kāfēi', 'кофе', 'coffee'], ['对', 'duì', '(для, по отношению к)', 'to, for'], ['以后', 'yǐhòu', 'после, потом', 'after, afterwards, later']] },
    ],
    pron: [
      { title: l('Произношение: логическое ударение — определение и обстоятельство', 'Pronunciation: stressing the attributive and the adverbial modifier'), track: 5,
        words: 'Nǐ de bēizi jiù zài nàr. 你的杯子就在那儿。 · Dàwèi de gǒu fēi yíyàng de pǎole guòqu. 大卫的狗飞一样地跑了过去。 · Wǒ bàba shì yīshēng, měi tiān cóng zǎo dào wǎn máng gōngzuò. 我爸爸是医生，每天从早到晚忙工作。' },
    ],
  },
};
