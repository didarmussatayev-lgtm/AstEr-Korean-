import { l } from '../helpers';
import type { TbLesson } from './tb';

/** HSK 2 student book, lessons 13–15 */
export const tb2f: Record<number, TbLesson> = {
  13: {
    texts: [
      { scene: l('В офисе', 'In the office'), track: 1,
        lines: [
          ['A', '门开着呢，请进。', 'Mén kāizhe ne, qǐng jìn.', 'Дверь открыта, входите.', 'The door is open. Come on in.'],
          ['B', '请问，张先生在吗？', 'Qǐngwèn, Zhāng xiānsheng zài ma?', 'Скажите, господин Чжан на месте?', 'Excuse me, is Mr. Zhang in?'],
          ['A', '他出去了。你下午再来吧。', 'Tā chūqu le. Nǐ xiàwǔ zài lái ba.', 'Он вышел. Приходите после обеда.', "He's gone out. Please come in the afternoon."],
          ['B', '好的，谢谢！', 'Hǎo de, xièxie!', 'Хорошо, спасибо!', 'OK. Thank you!'],
        ],
        words: [['着', 'zhe', '(частица длящегося состояния)', 'used to indicate a state']] },
      { scene: l('В офисе', 'In the office'), track: 2,
        lines: [
          ['A', '那个正在说话的女孩儿是谁？', 'Nàge zhèngzài shuōhuà de nǚháir shì shéi?', 'Кто эта девушка, которая сейчас говорит?', 'Who is the girl speaking?'],
          ['B', '我知道她的名字，她姓杨，叫杨笑笑，她姐姐是我同学。', 'Wǒ zhīdào tā de míngzi, tā xìng Yáng, jiào Yáng Xiàoxiao, tā jiějie shì wǒ tóngxué.', 'Я знаю её имя: фамилия Ян, зовут Ян Сяосяо, её старшая сестра — моя одноклассница.', 'I know her name. Her name is Yang Xiaoxiao. Yang is her family name. Her elder sister is my classmate.'],
          ['A', '那个手里拿着铅笔的呢？', 'Nàge shǒu li názhe qiānbǐ de ne?', 'А та, с карандашом в руке?', 'What about the girl with a pencil in her hand?'],
          ['B', '我不认识。', 'Wǒ bú rènshi.', 'Эту я не знаю.', "That one I don't know."],
        ],
        words: [['手', 'shǒu', 'рука', 'hand'], ['拿', 'ná', 'держать, брать', 'to hold, to take, to bring'], ['铅笔', 'qiānbǐ', 'карандаш', 'pencil'], ['杨笑笑', 'Yáng Xiàoxiao', 'Ян Сяосяо (имя)', 'name of a person']] },
      { scene: l('На спортплощадке', 'On the playground'), track: 3,
        lines: [
          ['A', '听说你有女朋友了？我认识她吗？', 'Tīngshuō nǐ yǒu nǚpéngyou le? Wǒ rènshi tā ma?', 'Слышал, у тебя появилась девушка? Я её знаю?', 'I heard you have a girlfriend now? Do I know her?'],
          ['B', '就是我们班那个长着两个大眼睛，非常爱笑的女孩儿。', 'Jiù shì wǒmen bān nàge zhǎngzhe liǎng ge dà yǎnjing, fēicháng ài xiào de nǚháir.', 'Это девушка из нашего класса с большими глазами, которая очень любит смеяться.', 'She is the girl in our class with big eyes and a smiling face.'],
          ['A', '她不是有男朋友吗？', 'Tā bú shì yǒu nánpéngyou ma?', 'А разве у неё нет парня?', "She's already got a boyfriend, hasn't she?"],
          ['B', '那个已经是她的前男友了。', 'Nàge yǐjīng shì tā de qián nányǒu le.', 'Тот уже её бывший.', "That's her ex now."],
        ],
        words: [['班', 'bān', 'класс, группа', 'class, grade, team'], ['长', 'zhǎng', 'расти; иметь (внешность)', 'to grow, to develop'], ['笑', 'xiào', 'смеяться, улыбаться', 'to smile, to laugh']] },
      { scene: l('На дороге', 'On the road'), track: 4,
        lines: [
          ['A', '请问，这儿离新京宾馆远吗？', 'Qǐngwèn, zhèr lí Xīnjīng Bīnguǎn yuǎn ma?', 'Скажите, отель «Синьцзин» далеко отсюда?', 'Excuse me, is Xinjing Hotel far away from here?'],
          ['B', '不远，走路二十分钟就到。', 'Bù yuǎn, zǒu lù èrshí fēnzhōng jiù dào.', 'Недалеко, пешком двадцать минут.', "No, it's about a 20 minutes' walk."],
          ['A', '你能告诉我怎么走吗？', 'Nǐ néng gàosu wǒ zěnme zǒu ma?', 'Вы не подскажете, как идти?', 'Could you tell me how to get there?'],
          ['B', '从这儿一直往前走，到了前面的路口再往右走。', 'Cóng zhèr yìzhí wǎng qián zǒu, dàole qiánmiàn de lùkǒu zài wǎng yòu zǒu.', 'Идите отсюда прямо, на ближайшем перекрёстке поверните направо.', 'Walk straight ahead from here and turn right at the first crossing.'],
        ],
        words: [['宾馆', 'bīnguǎn', 'гостиница', 'hotel'], ['一直', 'yìzhí', 'всё время прямо', 'straight, all along'], ['往', 'wǎng', 'в сторону', 'to, towards'], ['路口', 'lùkǒu', 'перекрёсток', 'crossing, crossroads']] },
    ],
    pron: [],
  },
  14: {
    texts: [
      { scene: l('В классе', 'In the classroom'), track: 1,
        lines: [
          ['A', '你看过那个电影没有？', 'Nǐ kànguo nàge diànyǐng méiyǒu?', 'Ты смотрел тот фильм?', 'Have you seen that movie?'],
          ['B', '没看过，听说很有意思。', 'Méi kànguo, tīngshuō hěn yǒu yìsi.', 'Не смотрел, говорят, очень интересный.', 'No. I was told it is fantastic.'],
          ['A', '那我们下个星期一起去看吧？', 'Nà wǒmen xià ge xīngqī yìqǐ qù kàn ba?', 'Тогда пойдём на следующей неделе вместе?', "Why don't we see it together next week?"],
          ['B', '可以，但是我女朋友也想去。', 'Kěyǐ, dànshì wǒ nǚpéngyou yě xiǎng qù.', 'Можно, но моя девушка тоже хочет пойти.', 'OK. But my girlfriend also wants to go.'],
        ],
        words: [['有意思', 'yǒu yìsi', 'интересный', 'interesting, fun'], ['但是', 'dànshì', 'но, однако', 'but, still, yet']] },
      { scene: l('В офисе', 'In the office'), track: 2,
        lines: [
          ['A', '听说你去过中国，还想去吗？', 'Tīngshuō nǐ qùguo Zhōngguó, hái xiǎng qù ma?', 'Говорят, ты был в Китае. Хочешь поехать ещё?', "It's said you've been to China. Do you want to go there again?"],
          ['B', '我虽然去过好几次，但是还想再去玩儿玩儿。', 'Wǒ suīrán qùguo hǎojǐ cì, dànshì hái xiǎng zài qù wánrwanr.', 'Хотя я бывал несколько раз, всё равно хочу поехать ещё.', "Though I've been there several times, I still want to go for pleasure again."],
          ['A', '那我们一起去吧。', 'Nà wǒmen yìqǐ qù ba.', 'Тогда поедем вместе.', "Let's go together."],
          ['B', '好啊，到时候我给你打电话。', 'Hǎo a, dào shíhou wǒ gěi nǐ dǎ diànhuà.', 'Отлично, тогда я тебе позвоню.', "Great. I'll call you then."],
        ],
        words: [['虽然', 'suīrán', 'хотя', 'although, though'], ['次', 'cì', 'раз', 'time'], ['玩儿', 'wánr', 'играть, развлекаться', 'to play, to have fun']] },
      { scene: l('В комнате', 'In the room'), track: 3,
        lines: [
          ['A', '明天天气怎么样？', 'Míngtiān tiānqì zěnmeyàng?', 'Какая завтра будет погода?', 'How will the weather be tomorrow?'],
          ['B', '虽然是晴天，但是很冷。', 'Suīrán shì qíngtiān, dànshì hěn lěng.', 'Хотя день ясный, но очень холодно.', 'It will be fine, but cold.'],
          ['A', '那还能去跑步吗？', 'Nà hái néng qù pǎo bù ma?', 'Тогда можно пойти бегать?', 'In that case, is it OK to go jogging?'],
          ['B', '可以，但是你自己去吧，我还有很多事情要做。', 'Kěyǐ, dànshì nǐ zìjǐ qù ba, wǒ hái yǒu hěn duō shìqing yào zuò.', 'Можно, но иди сам, у меня ещё много дел.', "I think so. But I'm afraid you have to go by yourself because I have a lot of work to do."],
        ],
        words: [['晴', 'qíng', 'ясный', 'sunny, fine, clear']] },
      { scene: l('В магазине', 'In a store'), track: 4,
        lines: [
          ['A', '你在这个商店买过东西没有？', 'Nǐ zài zhège shāngdiàn mǎiguo dōngxi méiyǒu?', 'Ты покупал что-нибудь в этом магазине?', 'Have you ever bought anything in this store?'],
          ['B', '买过一次，这儿的东西还可以，就是不便宜。', 'Mǎiguo yí cì, zhèr de dōngxi hái kěyǐ, jiùshì bù piányi.', 'Один раз, товары вполне неплохие, только недешёвые.', 'Yes, once. Things here are pretty good, not cheap though.'],
          ['A', '我喜欢这件衣服，但是觉得有点儿贵。', 'Wǒ xǐhuan zhè jiàn yīfu, dànshì juéde yǒudiǎnr guì.', 'Мне нравится эта одежда, но кажется немного дорогой.', "I like this garment, but I think it's a little expensive."],
          ['B', '两百块还可以，喜欢就买吧。', 'Liǎngbǎi kuài hái kěyǐ, xǐhuan jiù mǎi ba.', 'Двести юаней — вполне нормально, нравится — покупай.', "Two hundred yuan is not that expensive. If you like it, just buy it."],
        ],
        words: [['百', 'bǎi', 'сто', 'hundred']] },
    ],
    pron: [],
  },
  15: {
    texts: [
      { scene: l('В гостях у друга', "At a friend's home"), track: 1,
        lines: [
          ['A', '今天是12月20日，新年就要到了。', 'Jīntiān shì shí’èr yuè èrshí rì, xīnnián jiù yào dào le.', 'Сегодня 20 декабря, скоро Новый год.', 'Today is December 20th. The New Year is coming.'],
          ['B', '新年你准备做什么？', 'Xīnnián nǐ zhǔnbèi zuò shénme?', 'Что ты собираешься делать на Новый год?', 'What plans do you have?'],
          ['A', '我想去北京旅游，北京很不错，我去过一次。', 'Wǒ xiǎng qù Běijīng lǚyóu, Běijīng hěn búcuò, wǒ qùguo yí cì.', 'Хочу поехать в Пекин, там очень хорошо, я был один раз.', "I want to take a trip to Beijing. Beijing is a nice place. I've been there once."],
          ['B', '你买票了吗？', 'Nǐ mǎi piào le ma?', 'Ты уже купил билет?', 'Have you bought the ticket?'],
          ['A', '还没有呢，明天就去火车站买票。', 'Hái méiyǒu ne, míngtiān jiù qù huǒchēzhàn mǎi piào.', 'Ещё нет, завтра пойду на вокзал за билетом.', "Not yet. I'll go to the railway station to buy it tomorrow."],
        ],
        words: [['日', 'rì', 'день, число', 'day, date'], ['新年', 'xīnnián', 'Новый год', 'New Year'], ['票', 'piào', 'билет', 'ticket'], ['火车站', 'huǒchēzhàn', 'железнодорожный вокзал', 'railway station']] },
      { scene: l('В компании', 'In the company'), track: 2,
        lines: [
          ['A', '时间过得真快，新的一年快要到了！', 'Shíjiān guò de zhēn kuài, xīn de yì nián kuàiyào dào le!', 'Как быстро летит время, скоро новый год!', 'How time flies! The New Year is approaching!'],
          ['B', '是啊，谢谢大家这一年对我的帮助！', 'Shì a, xièxie dàjiā zhè yì nián duì wǒ de bāngzhù!', 'Да, спасибо всем за помощь в этом году!', 'Yes. Thank you all for your help during the past year.'],
          ['C', '希望我们的公司明年更好！', 'Xīwàng wǒmen de gōngsī míngnián gèng hǎo!', 'Надеюсь, наша компания в следующем году станет ещё лучше!', 'I hope our company will become even better in the next year.'],
        ],
        words: [['大家', 'dàjiā', 'все, всем', 'all, everybody'], ['更', 'gèng', 'ещё более', 'more, to a greater extent']] },
      { scene: l('На вокзале', 'At the station'), track: 3,
        lines: [
          ['A', '你妹妹怎么还没来？', 'Nǐ mèimei zěnme hái méi lái?', 'Почему твоя младшая сестра ещё не пришла?', "Why hasn't your younger sister arrived yet?"],
          ['B', '都八点四十了！我们再等她几分钟吧。', 'Dōu bā diǎn sìshí le! Wǒmen zài děng tā jǐ fēnzhōng ba.', 'Уже без двадцати девять! Подождём её ещё несколько минут.', "It's already eight forty! Let's wait for a few more minutes."],
          ['A', '都等她半个小时了！', 'Dōu děng tā bàn ge xiǎoshí le!', 'Мы уже полчаса её ждём!', "We've already waited for half an hour."],
          ['B', '她来了，我听见她说话了。', 'Tā lái le, wǒ tīngjiàn tā shuō huà le.', 'Она пришла, я слышу её голос.', 'She is here. I heard her voice.'],
        ],
        words: [['妹妹', 'mèimei', 'младшая сестра', 'younger sister']] },
      { scene: l('У кафе', 'Outside a coffee house'), track: 4,
        lines: [
          ['A', '天阴了，我要回去了。', 'Tiān yīn le, wǒ yào huíqu le.', 'Небо затянуло, мне пора домой.', "It's overcast. I have to go home."],
          ['B', '好的。快要下雨了，你路上慢点儿。', 'Hǎo de. Kuàiyào xià yǔ le, nǐ lùshang màndiǎnr.', 'Хорошо. Скоро дождь, будь осторожен на дороге.', "OK. It's going to rain. Be careful on your way."],
          ['A', '没关系，我坐公共汽车。', 'Méi guānxi, wǒ zuò gōnggòng qìchē.', 'Ничего, я поеду на автобусе.', "Don't worry. I'll take a bus."],
          ['B', '好的。再见。', 'Hǎo de. Zàijiàn.', 'Хорошо. До свидания.', 'Good. Bye.'],
        ],
        words: [['阴', 'yīn', 'пасмурный', 'overcast, cloudy']] },
    ],
    pron: [],
  },
};
