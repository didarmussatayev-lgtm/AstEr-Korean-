import { l } from '../helpers';
import type { TbLesson } from './tb';

/** HSK 2 student book, lessons 6–8 */
export const tb2c: Record<number, TbLesson> = {
  6: {
    texts: [
      { scene: l('В школе', 'In the school'), track: 1,
        lines: [
          ['A', '你知道小王今天什么时候来学校吗？', 'Nǐ zhīdào Xiǎo Wáng jīntiān shénme shíhou lái xuéxiào ma?', 'Ты знаешь, когда Сяо Ван сегодня придёт в школу?', 'Do you know when Xiao Wang will come to school today?'],
          ['B', '他已经来了。', 'Tā yǐjīng lái le.', 'Он уже пришёл.', 'He is already here.'],
          ['A', '你怎么知道他来了？', 'Nǐ zěnme zhīdào tā lái le?', 'Откуда ты знаешь?', 'How do you know?'],
          ['B', '我在门外看见他的自行车了。', 'Wǒ zài mén wài kànjiàn tā de zìxíngchē le.', 'Я видел его велосипед у двери.', 'I saw his bike outside the door.'],
        ],
        words: [['门', 'mén', 'дверь, ворота', 'door, gate'], ['外', 'wài', 'снаружи', 'outer, outside'], ['自行车', 'zìxíngchē', 'велосипед', 'bike']] },
      { scene: l('В ресторане', 'In a restaurant'), track: 2,
        lines: [
          ['A', '今天的羊肉很好吃，你怎么不吃了？', 'Jīntiān de yángròu hěn hǎochī, nǐ zěnme bù chī le?', 'Сегодня баранина очень вкусная, почему ты не ешь?', "The mutton today is excellent. Why don't you eat more?"],
          ['B', '这个星期天天都吃羊肉，不想吃了。', 'Zhège xīngqī tiāntiān dōu chī yángròu, bù xiǎng chī le.', 'Всю неделю каждый день ем баранину, больше не хочу.', "I eat mutton every day this week. I don't want to eat it any more."],
          ['A', '那你还想吃什么？', 'Nà nǐ hái xiǎng chī shénme?', 'А что ещё хочешь?', 'What would you like then?'],
          ['B', '来一点儿面条吧。', 'Lái yìdiǎnr miàntiáo ba.', 'Принесите немного лапши.', 'Some noodles please.'],
        ],
        words: [['羊肉', 'yángròu', 'баранина', 'mutton'], ['好吃', 'hǎochī', 'вкусный', 'delicious, yummy'], ['面条', 'miàntiáo', 'лапша', 'noodles']] },
      { scene: l('В спортзале', 'In the gym'), track: 3,
        lines: [
          ['A', '昨天你们怎么都没去打篮球？', 'Zuótiān nǐmen zěnme dōu méi qù dǎ lánqiú?', 'Почему вы вчера все не пошли играть в баскетбол?', "Why didn't you guys go to play basketball yesterday?"],
          ['B', '因为昨天下雨，所以我们都没去。', 'Yīnwèi zuótiān xià yǔ, suǒyǐ wǒmen dōu méi qù.', 'Потому что шёл дождь, поэтому мы не пошли.', 'Because it rained yesterday.'],
          ['B', '我去游泳了。', 'Wǒ qù yóu yǒng le.', 'Я ходил плавать.', 'I went swimming.'],
          ['A', '你经常游泳吗？', 'Nǐ jīngcháng yóu yǒng ma?', 'Ты часто плаваешь?', 'Do you often swim?'],
          ['B', '这个月我天天游泳，我现在七十公斤了。', 'Zhège yuè wǒ tiāntiān yóu yǒng, wǒ xiànzài qīshí gōngjīn le.', 'В этом месяце плаваю каждый день, сейчас вешу 70 кг.', 'I swim every day this month. I weigh 70 kilograms now.'],
        ],
        words: [['打篮球', 'dǎ lánqiú', 'играть в баскетбол', 'to play basketball'], ['因为', 'yīnwèi', 'потому что', 'because, since'], ['所以', 'suǒyǐ', 'поэтому', 'so, therefore'], ['游泳', 'yóu yǒng', 'плавать', 'to swim'], ['经常', 'jīngcháng', 'часто', 'often, frequently'], ['公斤', 'gōngjīn', 'килограмм', 'kilogram']] },
      { scene: l('В офисе', 'In the office'), track: 4,
        lines: [
          ['A', '这两天怎么没看见小张？', 'Zhè liǎng tiān zěnme méi kànjiàn Xiǎo Zhāng?', 'Эти два дня не видно Сяо Чжан, что случилось?', "I haven't seen Xiao Zhang for days. What's going on?"],
          ['B', '他去北京了。', 'Tā qù Běijīng le.', 'Он уехал в Пекин.', 'He has gone to Beijing.'],
          ['A', '去北京了？是去旅游吗？', 'Qù Běijīng le? Shì qù lǚyóu ma?', 'В Пекин? Путешествовать?', 'Gone to Beijing? For traveling?'],
          ['B', '不是，听说是去看他姐姐。', 'Bú shì, tīngshuō shì qù kàn tā jiějie.', 'Нет, говорят, поехал к старшей сестре.', "No. Visiting his elder sister, as far as I've heard."],
        ],
        words: [['姐姐', 'jiějie', 'старшая сестра', 'elder sister']] },
    ],
    pron: [],
  },
  7: {
    texts: [
      { scene: l('Дома', 'At home'), track: 1,
        lines: [
          ['A', '大卫回来了吗？', 'Dàwèi huílai le ma?', 'Давид вернулся?', 'Is David back?'],
          ['B', '没有，他还在教室学习呢。', 'Méiyǒu, tā hái zài jiàoshì xuéxí ne.', 'Нет, он ещё занимается в классе.', 'No. He is still studying in the classroom.'],
          ['A', '已经九点多了，他怎么还在学习？', 'Yǐjīng jiǔ diǎn duō le, tā zěnme hái zài xuéxí?', 'Уже девятый час, почему он ещё учится?', "It's after 9 o'clock. Why is he still studying?"],
          ['B', '明天有考试，他说今天要好好准备。', 'Míngtiān yǒu kǎoshì, tā shuō jīntiān yào hǎohǎo zhǔnbèi.', 'Завтра экзамен, он сказал, что сегодня надо хорошо подготовиться.', "There will be a test tomorrow. He said he'll work hard in preparation for it today."],
        ],
        words: [['教室', 'jiàoshì', 'класс, аудитория', 'classroom']] },
      { scene: l('По дороге в аэропорт', 'On the way to the airport'), track: 2,
        lines: [
          ['A', '你现在在哪儿呢？', 'Nǐ xiànzài zài nǎr ne?', 'Где ты сейчас?', 'Where are you now?'],
          ['B', '在去机场的路上。你已经到了吗？', 'Zài qù jīchǎng de lùshang. Nǐ yǐjīng dào le ma?', 'По дороге в аэропорт. Ты уже приехал?', "I'm on the way to the airport. Have you arrived?"],
          ['A', '我下飞机了。你还有多长时间能到这儿？', 'Wǒ xià fēijī le. Nǐ hái yǒu duō cháng shíjiān néng dào zhèr?', 'Я уже вышел из самолёта. Сколько тебе ещё ехать?', "I've got off the plane. How many more minutes do you need to get here?"],
          ['B', '二十分钟就到。', 'Èrshí fēnzhōng jiù dào.', 'Через двадцать минут буду.', 'In 20 minutes.'],
        ],
        words: [['机场', 'jīchǎng', 'аэропорт', 'airport'], ['路', 'lù', 'дорога, путь', 'road, path, way']] },
      { scene: l('В спортзале', 'In the gym'), track: 3,
        lines: [
          ['A', '你家离公司远吗？', 'Nǐ jiā lí gōngsī yuǎn ma?', 'Твой дом далеко от работы?', 'Do you live far from your company?'],
          ['B', '很远，坐公共汽车要一个多小时！', 'Hěn yuǎn, zuò gōnggòng qìchē yào yí ge duō xiǎoshí!', 'Очень далеко, на автобусе больше часа!', 'Yes, very far. It takes more than one hour by bus.'],
          ['A', '坐公共汽车太慢了，你怎么不开车？', 'Zuò gōnggòng qìchē tài màn le, nǐ zěnme bù kāi chē?', 'На автобусе слишком медленно, почему не ездишь на машине?', "Buses are slow. Why don't you drive?"],
          ['B', '开车也不快，路上车太多了！', 'Kāi chē yě bú kuài, lùshang chē tài duō le!', 'На машине тоже не быстро, на дороге слишком много машин!', "It's not fast either. There are too many cars on the road."],
        ],
        words: [['离', 'lí', 'от, на расстоянии от', 'to be away from'], ['公司', 'gōngsī', 'компания', 'company, firm'], ['远', 'yuǎn', 'далёкий', 'far, distant'], ['公共汽车', 'gōnggòng qìchē', 'автобус', 'bus'], ['小时', 'xiǎoshí', 'час', 'hour'], ['慢', 'màn', 'медленный', 'slow'], ['快', 'kuài', 'быстрый', 'quick, fast']] },
      { scene: l('По дороге', 'On the way'), track: 4,
        lines: [
          ['A', '今天晚上我们一起吃饭吧，给你过生日。', 'Jīntiān wǎnshang wǒmen yìqǐ chī fàn ba, gěi nǐ guò shēngrì.', 'Давай сегодня вечером поужинаем вместе, отметим твой день рождения.', "Let's have dinner together tonight to celebrate your birthday."],
          ['B', '今天？离我的生日还有一个多星期呢！', 'Jīntiān? Lí wǒ de shēngrì hái yǒu yí ge duō xīngqī ne!', 'Сегодня? До моего дня рождения ещё больше недели!', 'Tonight? My birthday is more than one week later.'],
          ['A', '下个星期我要去北京，今天过吧。', 'Xià ge xīngqī wǒ yào qù Běijīng, jīntiān guò ba.', 'На следующей неделе я еду в Пекин, давай сегодня.', "Next week I'll go to Beijing. Let's celebrate it today."],
          ['B', '好吧，离这儿不远有一个中国饭馆，走几分钟就到了。', 'Hǎo ba, lí zhèr bù yuǎn yǒu yí ge Zhōngguó fànguǎn, zǒu jǐ fēnzhōng jiù dào le.', 'Хорошо, недалеко отсюда есть китайский ресторан, идти несколько минут.', "Fine. There's a Chinese restaurant nearby, only a few minutes' walk away."],
        ],
        words: [['过', 'guò', 'проводить (время), праздновать', 'to pass (time), to spend (time)'], ['走', 'zǒu', 'идти пешком', 'to walk'], ['到', 'dào', 'прибывать', 'to arrive, to reach']] },
    ],
    pron: [],
  },
  8: {
    texts: [
      { scene: l('В классе', 'In the classroom'), track: 1,
        lines: [
          ['A', '我们下午去看电影，好吗？', 'Wǒmen xiàwǔ qù kàn diànyǐng, hǎo ma?', 'Пойдём после обеда в кино?', "Let's go to see a movie this afternoon, shall we?"],
          ['B', '今天下午我没有时间，明天下午再去吧。', 'Jīntiān xiàwǔ wǒ méiyǒu shíjiān, míngtiān xiàwǔ zài qù ba.', 'Сегодня у меня нет времени, пойдём завтра после обеда.', "I'm not free this afternoon. Let's go tomorrow afternoon."],
          ['A', '你想看什么电影？', 'Nǐ xiǎng kàn shénme diànyǐng?', 'Какой фильм хочешь посмотреть?', 'Which movie would you like to see?'],
          ['B', '让我想想再告诉你。', 'Ràng wǒ xiǎngxiang zài gàosu nǐ.', 'Дай подумать, потом скажу.', "Let me think about it and I'll tell you later."],
        ],
        words: [['再', 'zài', 'снова, потом', 'again, once more'], ['让', 'ràng', 'позволять, просить', 'to let, to allow'], ['告诉', 'gàosu', 'сказать', 'to tell']] },
      { scene: l('В общежитии', 'In the dorm'), track: 2,
        lines: [
          ['A', '外边天气很好，我们出去运动运动吧！', 'Wàibian tiānqì hěn hǎo, wǒmen chūqu yùndòng yùndòng ba!', 'На улице хорошая погода, давай выйдем потренироваться!', "It's a nice day outside. Let's go out to do some exercise."],
          ['B', '你等等我，好吗？王老师让我给大卫打个电话。', 'Nǐ děngdeng wǒ, hǎo ma? Wáng lǎoshī ràng wǒ gěi Dàwèi dǎ ge diànhuà.', 'Подожди меня, хорошо? Учитель Ван попросил позвонить Давиду.', 'Please wait for me a minute, will you? Professor Wang asked me to give David a call.'],
          ['A', '回来再打吧。找大卫有什么事情吗？', 'Huílai zài dǎ ba. Zhǎo Dàwèi yǒu shénme shìqing ma?', 'Позвони, когда вернёмся. А что у тебя к Давиду?', "Call him after we come back. What's the matter?"],
          ['B', '听说大卫病了，我想找时间去看看他。', 'Tīngshuō Dàwèi bìng le, wǒ xiǎng zhǎo shíjiān qù kànkan tā.', 'Говорят, Давид заболел, хочу найти время навестить его.', 'I heard that David is sick. I want to visit him sometime.'],
        ],
        words: [['等', 'děng', 'ждать', 'to wait, to await'], ['找', 'zhǎo', 'искать', 'to look for'], ['事情', 'shìqing', 'дело', 'thing, matter, affair']] },
      { scene: l('В холле отеля', 'At the front desk of a hotel'), track: 3,
        lines: [
          ['A', '服务员，我房间的门打不开了。', 'Fúwùyuán, wǒ fángjiān de mén dǎ bu kāi le.', 'Официант, у меня в номере не открывается дверь.', "Excuse me, I can't open my door."],
          ['B', '您住哪个房间？', 'Nín zhù nǎge fángjiān?', 'В каком номере вы живёте?', 'Which room do you stay in?'],
          ['A', '317。', 'Sān yāo qī.', 'Триста семнадцать.', 'Room 317.'],
          ['B', '好的，我叫人去看看。', 'Hǎo de, wǒ jiào rén qù kànkan.', 'Хорошо, я пошлю кого-нибудь посмотреть.', "OK. I'll send someone to have a check."],
        ],
        words: [['服务员', 'fúwùyuán', 'официант, работник сервиса', 'attendant, waiter / waitress']] },
      { scene: l('В магазине', 'In a store'), track: 4,
        lines: [
          ['A', '你看看这几件衣服怎么样？', 'Nǐ kànkan zhè jǐ jiàn yīfu zěnmeyàng?', 'Посмотри, как тебе эти вещи?', 'What do you think of these dresses?'],
          ['B', '这件白的有点儿长，那件黑的有点儿贵。', 'Zhè jiàn bái de yǒudiǎnr cháng, nà jiàn hēi de yǒudiǎnr guì.', 'Эта белая немного длинная, а та чёрная немного дорогая.', 'This white one is a little bit too long. That black one is a bit expensive.'],
          ['A', '这件红的呢？这是今天新来的。', 'Zhè jiàn hóng de ne? Zhè shì jīntiān xīn lái de.', 'А эта красная? Её сегодня привезли.', 'What about this red one? This one has just got here today.'],
          ['B', '让我再看看。', 'Ràng wǒ zài kànkan.', 'Дайте мне ещё посмотреть.', "Thanks. I'll look around."],
        ],
        words: [['白', 'bái', 'белый', 'white'], ['黑', 'hēi', 'чёрный', 'black'], ['贵', 'guì', 'дорогой', 'expensive']] },
    ],
    pron: [],
  },
};
