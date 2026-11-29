import { l } from '../helpers';
import type { TbLesson } from './tb';

/** HSK 2 student book, lessons 10–12 */
export const tb2e: Record<number, TbLesson> = {
  10: {
    texts: [
      { scene: l('Дома', 'At home'), track: 1,
        lines: [
          ['A', '不要看电视了，明天上午还有汉语课呢。', 'Búyào kàn diànshì le, míngtiān shàngwǔ hái yǒu Hànyǔ kè ne.', 'Хватит смотреть телевизор, завтра утром ещё урок китайского.', "Stop watching TV. You'll have a Chinese class tomorrow morning."],
          ['B', '看电视对学汉语有帮助。', 'Kàn diànshì duì xué Hànyǔ yǒu bāngzhù.', 'Телевизор помогает учить китайский.', 'Watching TV is good for Chinese learning.'],
          ['A', '明天的课你都准备好了吗？', 'Míngtiān de kè nǐ dōu zhǔnbèi hǎo le ma?', 'К завтрашним урокам ты всё подготовил?', 'Are you well prepared for the lessons tomorrow?'],
          ['B', '都准备好了。', 'Dōu zhǔnbèi hǎo le.', 'Всё готово.', 'Yes, I am.'],
        ],
        words: [['课', 'kè', 'урок, занятие', 'class, lesson'], ['帮助', 'bāngzhù', 'помогать; помощь', 'to help, to assist']] },
      { scene: l('В больнице', 'In the hospital'), track: 2,
        lines: [
          ['A', '别看报纸了，医生说你要多休息。', 'Bié kàn bàozhǐ le, yīshēng shuō nǐ yào duō xiūxi.', 'Не читай газету, врач сказал, тебе надо больше отдыхать.', 'Stop reading the newspaper. The doctor said you need more rest.'],
          ['B', '好，不看了。给我一杯茶吧。', 'Hǎo, bú kàn le. Gěi wǒ yì bēi chá ba.', 'Хорошо, не буду. Дай мне чашку чая.', 'OK. Give me a cup of tea.'],
          ['A', '医生说吃药后两个小时不要喝茶。', 'Yīshēng shuō chī yào hòu liǎng ge xiǎoshí búyào hē chá.', 'Врач сказал, что два часа после лекарства чай пить нельзя.', "The doctor said you shouldn't drink tea during the first two hours after you've taken the medicine."],
          ['B', '医生还说什么了？', 'Yīshēng hái shuō shénme le?', 'Что ещё сказал врач?', 'What else did the doctor say?'],
          ['A', '医生让你听我的。', 'Yīshēng ràng nǐ tīng wǒ de.', 'Врач сказал слушаться меня.', 'The doctor said you should listen to me.'],
        ],
        words: [['别', 'bié', 'не (запрет)', "don't"]] },
      { scene: l('Дома', 'At home'), track: 3,
        lines: [
          ['A', '你怎么买了这么多东西啊？', 'Nǐ zěnme mǎile zhème duō dōngxi a?', 'Как ты столько всего накупил?', 'Why did you buy so many things?'],
          ['B', '哥哥今天中午回来吃饭。', 'Gēge jīntiān zhōngwǔ huílai chī fàn.', 'Старший брат придёт сегодня обедать.', 'Our elder brother will come back to have lunch.'],
          ['A', '我看看买什么了。羊肉、鸡蛋、面条、西瓜……真不少！妈妈呢？', 'Wǒ kànkan mǎi shénme le. Yángròu, jīdàn, miàntiáo, xīguā…… zhēn bù shǎo! Māma ne?', 'Посмотрю, что ты купил. Баранина, яйца, лапша, арбуз… ничего себе! А где мама?', "Let me see. Mutton, eggs, noodles, watermelon… That's a lot! Where is Mom?"],
          ['B', '正在准备午饭呢！', 'Zhèngzài zhǔnbèi wǔfàn ne!', 'Готовит обед!', 'She is preparing lunch!'],
        ],
        words: [['哥哥', 'gēge', 'старший брат', 'elder brother'], ['鸡蛋', 'jīdàn', 'яйцо', "(hen's) egg"], ['西瓜', 'xīguā', 'арбуз', 'watermelon'], ['正在', 'zhèngzài', '(идёт процесс) как раз', 'in the process of']] },
      { scene: l('Дома', 'At home'), track: 4,
        lines: [
          ['A', '你在找什么？', 'Nǐ zài zhǎo shénme?', 'Что ты ищешь?', 'What are you looking for?'],
          ['B', '你看见我的手机了吗？白色的。', 'Nǐ kànjiàn wǒ de shǒujī le ma? Báisè de.', 'Ты не видел мой телефон? Белый.', "Have you seen my cell phone? It's white."],
          ['A', '别找了，手机在桌子上呢，电脑旁边。', 'Bié zhǎo le, shǒujī zài zhuōzi shang ne, diànnǎo pángbiān.', 'Не ищи, телефон на столе, рядом с компьютером.', "Stop looking for your cell phone. It's on the desk, beside the computer."],
          ['B', '你看见我的衣服了吗？红色的那件。', 'Nǐ kànjiàn wǒ de yīfu le ma? Hóngsè de nà jiàn.', 'А мою одежду ты видел? Красную.', 'Have you seen my garment? The red one.'],
          ['A', '那件衣服我帮你洗了，在外边呢。', 'Nà jiàn yīfu wǒ bāng nǐ xǐ le, zài wàibian ne.', 'Эту одежду я тебе постирал, она висит на улице.', "I have washed it for you. It's hung outside."],
        ],
        words: [['手机', 'shǒujī', 'мобильный телефон', 'cell phone'], ['洗', 'xǐ', 'мыть, стирать', 'to wash, to bathe']] },
    ],
    pron: [],
  },
  11: {
    texts: [
      { scene: l('В караоке', 'In a karaoke bar'), track: 1,
        lines: [
          ['A', '王方，昨天和你一起唱歌的人是谁？', 'Wáng Fāng, zuótiān hé nǐ yìqǐ chàng gē de rén shì shéi?', 'Ван Фан, кто вчера пел с тобой?', 'Wang Fang, who was the guy with you in the karaoke bar yesterday?'],
          ['B', '一个朋友。', 'Yí ge péngyou.', 'Один друг.', 'A friend.'],
          ['A', '什么朋友？是不是男朋友？', 'Shénme péngyou? Shì bu shì nánpéngyou?', 'Какой друг? Парень?', 'What friend? Boyfriend?'],
          ['B', '不是不是，我同学介绍的，昨天第一次见。', 'Bú shì bú shì, wǒ tóngxué jièshào de, zuótiān dì yī cì jiàn.', 'Нет-нет, меня познакомила одноклассница, вчера увиделись впервые.', 'No. My classmate set me up with him. We met only yesterday.'],
        ],
        words: [['唱歌', 'chàng gē', 'петь', 'to sing'], ['男', 'nán', 'мужской', 'man, male']] },
      { scene: l('В общежитии', 'In the dorm'), track: 2,
        lines: [
          ['A', '左边这个看报纸的女孩子是你姐姐吗？', 'Zuǒbian zhège kàn bàozhǐ de nǚ háizi shì nǐ jiějie ma?', 'Девушка слева с газетой — твоя старшая сестра?', 'Is the girl on the left reading a newspaper your elder sister?'],
          ['B', '是，右边写字的那个人是我哥哥。', 'Shì, yòubian xiě zì de nàge rén shì wǒ gēge.', 'Да, а справа пишущий — мой старший брат.', 'Yes. And the guy on the right writing is my elder brother.'],
          ['A', '你哥哥多大？', 'Nǐ gēge duō dà?', 'Сколько лет твоему брату?', 'How old is he?'],
          ['B', '25岁，他比我大三岁。', 'Èrshíwǔ suì, tā bǐ wǒ dà sān suì.', 'Двадцать пять, он старше меня на три года.', '25. He is three years older than me.'],
        ],
        words: [['女', 'nǚ', 'женский', 'woman, female'], ['孩子', 'háizi', 'ребёнок', 'child, kid'], ['右边', 'yòubian', 'справа', 'right, right side'], ['比', 'bǐ', 'чем (в сравнении)', 'than, (superior or inferior) to']] },
      { scene: l('В магазине', 'At a store'), track: 3,
        lines: [
          ['A', '今天的西瓜怎么卖？', 'Jīntiān de xīguā zěnme mài?', 'Сколько сегодня арбузы?', "What's the price of watermelons today?"],
          ['B', '三块五一斤。', 'Sān kuài wǔ yì jīn.', 'Три с половиной юаня за цзинь.', 'Three yuan and a half per 500 grams.'],
          ['A', '比昨天便宜。', 'Bǐ zuótiān piányi.', 'Дешевле, чем вчера.', "It's cheaper than the price yesterday."],
          ['B', '是，苹果也比昨天便宜一些。您来点儿吧。', 'Shì, píngguǒ yě bǐ zuótiān piányi yìxiē. Nín lái diǎnr ba.', 'Да, яблоки тоже подешевели. Возьмите немного.', 'Yes. The apples are also cheaper.'],
        ],
        words: [['便宜', 'piányi', 'дешёвый', 'cheap, inexpensive']] },
      { scene: l('В школе', 'In the school'), track: 4,
        lines: [
          ['A', '前边说话的那个人就是我的汉语老师。你可能不认识她。', 'Qiánbian shuō huà de nàge rén jiùshì wǒ de Hànyǔ lǎoshī. Nǐ kěnéng bú rènshi tā.', 'Говорящая впереди — мой учитель китайского. Ты, возможно, её не знаешь.', 'The woman speaking in front of us is my Chinese teacher. You may not know her.'],
          ['B', '是新来的汉语老师吗？', 'Shì xīn lái de Hànyǔ lǎoshī ma?', 'Это новая учительница?', 'Is she a new-comer?'],
          ['A', '是去年来的，她姓王，28岁。', 'Shì qùnián lái de, tā xìng Wáng, èrshíbā suì.', 'Пришла в прошлом году, фамилия Ван, 28 лет.', 'She came here last year. Her family name is Wang, 28 years old.'],
          ['B', '她比我们老师小两岁。', 'Tā bǐ wǒmen lǎoshī xiǎo liǎng suì.', 'Она на два года моложе нашей учительницы.', 'She is two years younger than my teacher.'],
        ],
        words: [['说话', 'shuō huà', 'говорить', 'to speak, to talk'], ['可能', 'kěnéng', 'возможно, вероятно', 'maybe, perhaps, probably'], ['去年', 'qùnián', 'прошлый год', 'last year'], ['姓', 'xìng', 'носить фамилию', 'family name, surname']] },
    ],
    pron: [],
  },
  12: {
    texts: [
      { scene: l('В классе', 'In the classroom'), track: 1,
        lines: [
          ['A', '你每天早上几点起床？', 'Nǐ měi tiān zǎoshang jǐ diǎn qǐ chuáng?', 'Во сколько ты встаёшь каждое утро?', 'When do you get up every morning?'],
          ['B', '六点多。', 'Liù diǎn duō.', 'В начале седьмого.', 'A few minutes past six.'],
          ['A', '你比我早起一个小时。', 'Nǐ bǐ wǒ zǎo qǐ yí ge xiǎoshí.', 'Ты встаёшь на час раньше меня.', 'You get up one hour earlier than I do.'],
          ['B', '我睡得也早，我每天晚上十点就睡觉。早睡早起身体好。', 'Wǒ shuì de yě zǎo, wǒ měi tiān wǎnshang shí diǎn jiù shuì jiào. Zǎo shuì zǎo qǐ shēntǐ hǎo.', 'Я и ложусь рано, каждый вечер в десять. Кто рано ложится и рано встаёт, тот здоров.', "I go to bed early also, at 10 o'clock every night. It's healthy to keep early hours."],
        ],
        words: [['得', 'de', '(частица: после глагола, вводит оценку)', 'used after a verb or an adjective to introduce a complement of result or degree']] },
      { scene: l('В гостях у друга', "At a friend's home"), track: 2,
        lines: [
          ['A', '再来点儿米饭吧，你吃得太少了。', 'Zài lái diǎnr mǐfàn ba, nǐ chī de tài shǎo le.', 'Возьми ещё риса, ты слишком мало ешь.', 'Have more rice, please. You ate too little.'],
          ['B', '不少了，今天吃得很好，太谢谢你了。', 'Bù shǎo le, jīntiān chī de hěn hǎo, tài xièxie nǐ le.', 'Достаточно, сегодня я очень хорошо поел, большое спасибо.', "Not a little actually. I've enjoyed the meal a lot. Thank you so much."],
          ['A', '你做饭做得怎么样？', 'Nǐ zuò fàn zuò de zěnmeyàng?', 'А как ты готовишь?', 'How well can you cook?'],
          ['B', '不怎么样，我妻子比我做得好。', 'Bù zěnmeyàng, wǒ qīzi bǐ wǒ zuò de hǎo.', 'Не очень, жена готовит лучше меня.', 'Not very well. My wife is a better cook than I am.'],
        ],
        words: [['妻子', 'qīzi', 'жена', 'wife']] },
      { scene: l('У двери дома', 'At the door of the house'), track: 3,
        lines: [
          ['A', '下雪了，今天真冷。', 'Xià xuě le, jīntiān zhēn lěng.', 'Пошёл снег, сегодня очень холодно.', "It's snowing. It's really cold today."],
          ['B', '有零下10度吧？', 'Yǒu líng xià shí dù ba?', 'Наверное, минус десять?', 'The temperature may be 10 degrees below zero, am I right?'],
          ['A', '是啊，你穿得太少了，我们进房间吧。', 'Shì a, nǐ chuān de tài shǎo le, wǒmen jìn fángjiān ba.', 'Да, ты слишком легко одет, пойдём в комнату.', "Yes. You wear too little. Let's go inside the house, OK?"],
          ['B', '好吧。', 'Hǎo ba.', 'Хорошо.', 'OK.'],
        ],
        words: [['雪', 'xuě', 'снег', 'snow'], ['零', 'líng', 'ноль', 'zero'], ['度', 'dù', 'градус', 'degree'], ['穿', 'chuān', 'носить (одежду)', 'to wear, to put on'], ['进', 'jìn', 'входить', 'to enter, to come/go in']] },
      { scene: l('Дома', 'At home'), track: 4,
        lines: [
          ['A', '你在忙什么呢？', 'Nǐ zài máng shénme ne?', 'Чем ты занят?', 'What are you busy with?'],
          ['B', '我弟弟让我帮他找个房子，现在他家离公司有点儿远。', 'Wǒ dìdi ràng wǒ bāng tā zhǎo ge fángzi, xiànzài tā jiā lí gōngsī yǒudiǎnr yuǎn.', 'Брат попросил найти ему квартиру, сейчас его дом далековато от работы.', 'My younger brother asked me to find an apartment for him. He now lives far from the company.'],
          ['A', '住得远真的很累！', 'Zhù de yuǎn zhēn de hěn lèi!', 'Жить далеко — это правда утомительно!', "It's really exhausting to live far."],
          ['B', '是啊，他也希望能住得近一点儿。', 'Shì a, tā yě xīwàng néng zhù de jìn yìdiǎnr.', 'Да, он тоже хочет жить поближе.', "It's true. He also wants to live nearer."],
        ],
        words: [['弟弟', 'dìdi', 'младший брат', 'younger brother'], ['近', 'jìn', 'близкий', 'near, close']] },
    ],
    pron: [],
  },
};
