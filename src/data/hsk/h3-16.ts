import { choice, l, listen, match, tf } from './h';
import type { Spec } from './h1-build';

/** Lesson 16 · 我现在累得下了班就想睡觉 (textbook «HSK标准教程 3») */
export const spec: Spec = {
  hsk: 3,
  n: 16,
  emoji: "😴",
  title: l("Я так устаю, что после работы сразу хочу спать (我现在累得下了班就想睡觉)", "I am so tired that I want to do nothing but sleep after work (我现在累得下了班就想睡觉)"),
  goal: l("Говорить «если…, то…», описывать состояние развёрнутым дополнением («устал так, что…») и использовать удвоение прилагательных («белый-белый»).", "Say \"if…, then…\", describe a state with a complex complement (\"so tired that…\") and use reduplicated adjectives (\"nice and white\")."),
  texts: [
    {
      scene: l("В компании", "In the company"),
      audio: "16-1",
      lines: [
        ["A", "我不喜欢一直住在同一个城市，想去其他城市看一看。", "wǒ bù xǐ huān yī zhí zhù zài tóng yī gè chéng shì, xiǎng qù qí tā chéng shì kàn yī kàn.", "Мне не нравится всё время жить в одном городе, хочу съездить посмотреть другие города.", "I don't like living in the same city all the time; I'd like to see other cities."],
        ["B", "我年轻的时候也这么想，但是那时候没有钱，如果有钱，就去了。", "wǒ nián qīng de shí hòu yě zhè me xiǎng, dàn shì nà shí hòu méi yǒu qián, rú guǒ yǒu qián, jiù qù le.", "Когда я был молод, я тоже так думал, но тогда не было денег. Если бы были, я бы поехал.", "I thought so when I was young too, but I had no money then. If I had, I would have gone."],
        ["A", "那您现在为什么不去？", "nà nín xiàn zài wèi shén me bù qù?", "А почему вы не едете сейчас?", "Then why don't you go now?"],
        ["B", "现在钱不是问题了，主要是没有时间。", "xiàn zài qián bù shì wèn tí le, zhǔ yào shì méi yǒu shí jiān.", "Теперь деньги не проблема, главное — нет времени.", "Money isn't a problem now; the main thing is I have no time."],
        ["A", "我认为现在您有时间也不会出去玩儿。", "wǒ rèn wèi xiàn zài nín yǒu shí jiān yě bù huì chū qù wán ér.", "Я думаю, что даже если бы время было, вы бы не поехали отдыхать.", "I think that even if you had time you wouldn't go out to enjoy yourself."],
        ["B", "你说得对，我现在累得下了班就想睡觉。", "nǐ shuō dé duì, wǒ xiàn zài lèi dé xià le bān jiù xiǎng shuì jué.", "Ты права, сейчас я так устаю, что после работы сразу хочу спать.", "You're right. I'm so tired now that I just want to sleep after work."],
      ],
      words: [
        ["城市", "chéngshì", "город", "city"],
        ["如果", "rúguǒ", "если", "if, in case"],
        ["认为", "rènwéi", "считать, полагать", "to think, to believe"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["城市", l("город", "city")], ["如果", l("если", "if, in case")], ["认为", l("считать, полагать", "to think, to believe")]]),
        choice(l("Что значит «如果»?", "What does “如果” mean?"), [l("город", "city"), l("метр", "metre"), l("если", "if, in case")], 2),
        choice(l("Как переводится: «我年轻的时候也这么想，但是那时候没有钱，如果有钱，就去了。»?", "How do you translate: “我年轻的时候也这么想，但是那时候没有钱，如果有钱，就去了。”?"), [l("Ты права, сейчас я так устаю, что после работы сразу хочу спать.", "You're right. I'm so tired now that I just want to sleep after work."), l("и если в разговоре чаще использовать слова вроде «здравствуйте» и «спасибо», отношения с людьми станут лучше.", "and if we use words such as “您好” and “谢谢” more when we speak, our relationships with others will get better."), l("Когда я был молод, я тоже так думал, но тогда не было денег. Если бы были, я бы поехал.", "I thought so when I was young too, but I had no money then. If I had, I would have gone.")], 2),
      ],
    },
    {
      scene: l("В гостях у коллеги", "At a colleague's home"),
      audio: "16-2",
      lines: [
        ["A", "谢谢你们来看我女儿。你送的小皮鞋和小帽子真漂亮！", "xiè xiè nǐ men lái kàn wǒ nǚ ér. nǐ sòng de xiǎo pí xié hé xiǎo mào zi zhēn piāo liàng!", "Спасибо, что пришли навестить мою дочь. Ботиночки и шапочка, которые вы подарили, просто прелестны!", "Thank you for coming to see my daughter. The little leather shoes and hat you gave are lovely!"],
        ["B", "别客气，你女儿长得白白的、胖胖的，真可爱！现在多高了？", "bié kè qì, nǐ nǚ ér zhǎng dé bái bái de, pàng pàng de, zhēn kě ài! xiàn zài duō gāo le?", "Не за что. Твоя дочка беленькая, пухленькая, такая милая! Какого она теперь роста?", "You're welcome. Your daughter is so fair and chubby — really lovely! How tall is she now?"],
        ["A", "快一米了，二十五公斤。", "kuài yī mǐ le, èr shí wǔ gōng jīn.", "Почти метр, двадцать пять килограммов.", "Nearly a metre, and 25 kilograms."],
        ["B", "你看她鼻子小小的，头发黑黑的，长得像谁？", "nǐ kàn tā bí zi xiǎo xiǎo de, tóu fā hēi hēi de, zhǎng dé xiàng shuí?", "Посмотри, носик маленький, волосики чёрные. На кого она похожа?", "Look, her nose is so small and her hair so black. Who does she look like?"],
        ["A", "像她爸爸，刚出生时她爸爸高兴得一个晚上都没睡着。", "xiàng tā bà bà, gāng chū shēng shí tā bà bà gāo xīng dé yī gè wǎn shàng dōu méi shuì zhe.", "На папу. Когда она родилась, папа от радости всю ночь не мог уснуть.", "Her dad. When she was just born, he was so happy he couldn't sleep all night."],
      ],
      words: [
        ["皮鞋", "píxié", "кожаные туфли", "leather shoes"],
        ["帽子", "màozi", "шапка, шляпа", "hat, cap"],
        ["长", "zhǎng", "расти, вырастать; выглядеть", "to grow, to develop"],
        ["可爱", "kěài", "милый, очаровательный", "lovely, adorable"],
        ["米", "mǐ", "метр", "metre"],
        ["公斤", "gōngjīn", "килограмм", "kilogramme"],
        ["鼻子", "bízi", "нос", "nose"],
        ["头发", "tóufà", "волосы", "hair"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["皮鞋", l("кожаные туфли", "leather shoes")], ["帽子", l("шапка, шляпа", "hat, cap")], ["长", l("расти, вырастать; выглядеть", "to grow, to develop")], ["可爱", l("милый, очаровательный", "lovely, adorable")]]),
        choice(l("Что значит «米»?", "What does “米” mean?"), [l("метр", "metre"), l("другие люди", "other people"), l("волосы", "hair")], 0),
        choice(l("Как переводится: «别客气，你女儿长得白白的、胖胖的，真可爱！现在多高了？»?", "How do you translate: “别客气，你女儿长得白白的、胖胖的，真可爱！现在多高了？”?"), [l("Не за что. Твоя дочка беленькая, пухленькая, такая милая! Какого она теперь роста?", "You're welcome. Your daughter is so fair and chubby — really lovely! How tall is she now?"), l("Уже несколько раз проверяли, но толку никакого.", "I've had it checked several times, but it's no use."), l("Многие считают, что сейчас отношения между людьми холодные,", "Many people feel that relationships between people are cold these days;")], 0),
      ],
    },
    {
      scene: l("В компании", "In the company"),
      audio: "16-3",
      lines: [
        ["A", "我的牙还是很疼。", "wǒ de yá hái shì hěn téng.", "У меня всё ещё сильно болит зуб.", "My tooth still hurts a lot."],
        ["B", "如果不舒服，就去医院检查一下吧。", "rú guǒ bù shū fú, jiù qù yī yuàn jiǎn chá yī xià ba.", "Если плохо себя чувствуешь, сходи в больницу на обследование.", "If it hurts, go to the hospital and have it checked."],
        ["A", "检查好几次了，但是没什么用。", "jiǎn chá hǎo jǐ cì le, dàn shì méi shén me yòng.", "Уже несколько раз проверяли, но толку никакого.", "I've had it checked several times, but it's no use."],
        ["B", "大夫怎么说的？", "dà fū zěn me shuō de?", "Что говорит врач?", "What does the doctor say?"],
        ["A", "每次医生都告诉我，回家好好儿刷牙。", "měi cì yī shēng dōu gào sù wǒ, huí jiā hǎo hǎo ér shuā yá.", "Каждый раз врач говорит: иди домой и хорошенько чисти зубы.", "Every time the doctor tells me to go home and brush my teeth properly."],
      ],
      words: [
        ["检查", "jiǎnchá", "проверять, обследовать", "to check, to examine"],
        ["刷牙", "shuāyá", "чистить зубы", "to brush the teeth"],
      ],
      ex: [
        choice(l("Что значит «刷牙»?", "What does “刷牙” mean?"), [l("отношения", "relationship"), l("кожаные туфли", "leather shoes"), l("чистить зубы", "to brush the teeth")], 2),
        choice(l("Как переводится: «如果不舒服，就去医院检查一下吧。»?", "How do you translate: “如果不舒服，就去医院检查一下吧。”?"), [l("Если плохо себя чувствуешь, сходи в больницу на обследование.", "If it hurts, go to the hospital and have it checked."), l("Я думаю, что даже если бы время было, вы бы не поехали отдыхать.", "I think that even if you had time you wouldn't go out to enjoy yourself."), l("На папу. Когда она родилась, папа от радости всю ночь не мог уснуть.", "Her dad. When she was just born, he was so happy he couldn't sleep all night.")], 0),
      ],
    },
    {
      scene: l("Читаем: отношения между людьми", "Reading: relationships"),
      audio: "16-4",
      lines: [
        ["A", "很多人都觉得现在人和人的关系冷冷的，", "hěn duō rén dōu jué dé xiàn zài rén hé rén de guān xì lěng lěng de,", "Многие считают, что сейчас отношения между людьми холодные,", "Many people feel that relationships between people are cold these days;"],
        ["A", "这可能是因为工作太忙，忙得没时间跟别人见面，累得不愿意和别人多说话。", "zhè kě néng shì yīn wèi gōng zuò tài máng, máng dé méi shí jiān gēn bié rén jiàn miàn, lèi dé bù yuàn yì hé bié rén duō shuō huà.", "возможно, потому что работа слишком напряжённая: настолько занят, что нет времени встретиться с другими, настолько устал, что не хочется много разговаривать.", "perhaps because work is so busy that people have no time to meet others and are too tired to talk much."],
        ["A", "其实，我们应该多对别人笑笑，", "qí shí, wǒ men yīng gāi duō duì bié rén xiào xiào,", "На самом деле нам следует чаще улыбаться другим,", "In fact we should smile at other people more,"],
        ["A", "说话时如果能多用一些“您好”“谢谢”这样的词语，和别人的关系就会变得更好。", "shuō huà shí rú guǒ néng duō yòng yī xiē\"nín hǎo\"\"xiè xiè\"zhè yàng de cí yǔ, hé bié rén de guān xì jiù huì biàn dé gèng hǎo.", "и если в разговоре чаще использовать слова вроде «здравствуйте» и «спасибо», отношения с людьми станут лучше.", "and if we use words such as “您好” and “谢谢” more when we speak, our relationships with others will get better."],
      ],
      words: [
        ["关系", "guānxì", "отношения", "relationship"],
        ["别人", "biérén", "другие люди", "other people"],
        ["词语", "cíyǔ", "слово, выражение", "word, expression"],
      ],
      ex: [
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [["关系", l("отношения", "relationship")], ["别人", l("другие люди", "other people")], ["词语", l("слово, выражение", "word, expression")]]),
        choice(l("Что значит «别人»?", "What does “别人” mean?"), [l("другие люди", "other people"), l("город", "city"), l("милый, очаровательный", "lovely, adorable")], 0),
        choice(l("Как переводится: «这可能是因为工作太忙，忙得没时间跟别人见面，累得不愿意和别人多说话。»?", "How do you translate: “这可能是因为工作太忙，忙得没时间跟别人见面，累得不愿意和别人多说话。”?"), [l("Спасибо, что пришли навестить мою дочь. Ботиночки и шапочка, которые вы подарили, просто прелестны!", "Thank you for coming to see my daughter. The little leather shoes and hat you gave are lovely!"), l("возможно, потому что работа слишком напряжённая: настолько занят, что нет времени встретиться с другими, настолько устал, что не хочется много разговаривать.", "perhaps because work is so busy that people have no time to meet others and are too tired to talk much."), l("Ты права, сейчас я так устаю, что после работы сразу хочу спать.", "You're right. I'm so tired now that I just want to sleep after work.")], 1),
      ],
    },
  ],
  sections: [
    {
      title: l("Конструкция «如果……(的话)，(S) 就……»", "The structure “如果……(的话)，(S) 就……”"),
      blocks: [
        { type: 'p', text: l("Часть после «如果» — предположение, а после «就» — результат при этом условии. Подлежащее второй части стоит перед «就».", "The clause after “如果” is a hypothesis; the clause after “就” is the result under that hypothesis. The subject of the second clause goes right before “就”.") },
        { type: 'examples', items: [
          { ko: "如果你喜欢，我就给你买。", tr: l("Если тебе нравится, я тебе куплю.", "If you like it, I'll buy it for you.") },
          { ko: "如果有钱的话，我就去旅游。", tr: l("Если у меня будут деньги, я поеду путешествовать.", "If I have money, I'll go travelling.") },
          { ko: "如果不舒服，就去医院检查一下吧。", tr: l("Если плохо себя чувствуешь, сходи в больницу на обследование.", "If you don't feel well, go and have a check-up at the hospital.") },
        ] },
      ],
    },
    {
      title: l("Сложные дополнения состояния", "Complex complements of state"),
      blocks: [
        { type: 'p', text: l("«得» образует дополнение состояния, описывающее состояние. Перед «得» обычно прилагательное или глагол, после — глагольная группа.", "“得” forms a complement of state that describes a condition. Before 得 there is usually an adjective or verb, after it a verb phrase.") },
        { type: 'examples', items: [
          { ko: "孩子们玩儿得不想回家。", tr: l("Дети так заигрались, что не хотят домой.", "The children are playing so much they don't want to go home.") },
          { ko: "弟弟高兴得跳了起来。", tr: l("Брат так обрадовался, что подпрыгнул.", "My younger brother was so happy he jumped up.") },
          { ko: "儿子累得下了班就睡觉了。", tr: l("Сын так устал, что сразу после работы лёг спать.", "My son was so tired he went to bed as soon as he finished work.") },
          { ko: "人们忙得没时间跟别人见面。", tr: l("Люди так заняты, что нет времени встречаться с другими.", "People are so busy they have no time to meet others.") },
        ] },
      ],
    },
    {
      title: l("Удвоение односложных прилагательных", "Reduplication of monosyllabic adjectives"),
      blocks: [
        { type: 'p', text: l("Односложное прилагательное удваивают по схеме «AA的», чтобы усилить степень и описать признак человека или предмета.", "A monosyllabic adjective is reduplicated as “AA的” to deepen the degree and describe a feature of a person or thing.") },
        { type: 'examples', items: [
          { ko: "你送的花红红的，我很喜欢。", tr: l("Цветы, которые ты подарил, такие красные, мне очень нравятся.", "The flowers you gave are so red; I like them very much.") },
          { ko: "这些草绿绿的，真漂亮。", tr: l("Эта трава такая зелёная, просто красота.", "This grass is so green — beautiful.") },
          { ko: "你女儿长得白白的、胖胖的，真可爱！", tr: l("Твоя дочка беленькая, пухленькая — такая милая!", "Your daughter is so fair and chubby — so cute!") },
        ] },
      ],
    },
  ],
  exam: [
    choice(l("Что значит «公斤»?", "What does “公斤” mean?"), [l("кожаные туфли", "leather shoes"), l("метр", "metre"), l("килограмм", "kilogramme")], 2),
    choice(l("Какое слово значит «расти, вырастать; выглядеть»?", "Which word means “to grow, to develop”?"), ["别人", "帽子", "长"], 2),
    choice(l("Как переводится: «我年轻的时候也这么想，但是那时候没有钱，如果有钱，就去了。»?", "How do you translate: “我年轻的时候也这么想，但是那时候没有钱，如果有钱，就去了。”?"), [l("Когда я был молод, я тоже так думал, но тогда не было денег. Если бы были, я бы поехал.", "I thought so when I was young too, but I had no money then. If I had, I would have gone."), l("А почему вы не едете сейчас?", "Then why don't you go now?"), l("Каждый раз врач говорит: иди домой и хорошенько чисти зубы.", "Every time the doctor tells me to go home and brush my teeth properly.")], 0),
    choice(l("Что значит «城市»?", "What does “城市” mean?"), [l("считать, полагать", "to think, to believe"), l("город", "city"), l("нос", "nose")], 1),
    tf(l("«皮鞋» — «кожаные туфли».", "“皮鞋” means “leather shoes”."), true),
    listen("别人", [l("расти, вырастать; выглядеть", "to grow, to develop"), l("отношения", "relationship"), l("другие люди", "other people")], 2),
    choice(l("Какое слово значит «если»?", "Which word means “if, in case”?"), ["如果", "鼻子", "帽子"], 0),
    choice(l("Как переводится: «每次医生都告诉我，回家好好儿刷牙。»?", "How do you translate: “每次医生都告诉我，回家好好儿刷牙。”?"), [l("Каждый раз врач говорит: иди домой и хорошенько чисти зубы.", "Every time the doctor tells me to go home and brush my teeth properly."), l("Я думаю, что даже если бы время было, вы бы не поехали отдыхать.", "I think that even if you had time you wouldn't go out to enjoy yourself."), l("Уже несколько раз проверяли, но толку никакого.", "I've had it checked several times, but it's no use.")], 0),
    choice(l("Что значит «检查»?", "What does “检查” mean?"), [l("кожаные туфли", "leather shoes"), l("проверять, обследовать", "to check, to examine"), l("милый, очаровательный", "lovely, adorable")], 1),
    choice(l("Какое слово значит «считать, полагать»?", "Which word means “to think, to believe”?"), ["皮鞋", "如果", "认为"], 2),
    choice(l("Как переводится: «我不喜欢一直住在同一个城市，想去其他城市看一看。»?", "How do you translate: “我不喜欢一直住在同一个城市，想去其他城市看一看。”?"), [l("Теперь деньги не проблема, главное — нет времени.", "Money isn't a problem now; the main thing is I have no time."), l("Мне не нравится всё время жить в одном городе, хочу съездить посмотреть другие города.", "I don't like living in the same city all the time; I'd like to see other cities."), l("А почему вы не едете сейчас?", "Then why don't you go now?")], 1),
    choice(l("Что значит «可爱»?", "What does “可爱” mean?"), [l("килограмм", "kilogramme"), l("метр", "metre"), l("милый, очаровательный", "lovely, adorable")], 2),
    tf(l("«米» — «слово, выражение».", "“米” means “word, expression”."), false, l("Нет: 米 — метр.", "No: 米 means metre.")),
    listen("帽子", [l("шапка, шляпа", "hat, cap"), l("килограмм", "kilogramme"), l("если", "if, in case")], 0),
    choice(l("Какое слово значит «чистить зубы»?", "Which word means “to brush the teeth”?"), ["刷牙", "关系", "帽子"], 0),
    choice(l("Как переводится: «像她爸爸，刚出生时她爸爸高兴得一个晚上都没睡着。»?", "How do you translate: “像她爸爸，刚出生时她爸爸高兴得一个晚上都没睡着。”?"), [l("А почему вы не едете сейчас?", "Then why don't you go now?"), l("На папу. Когда она родилась, папа от радости всю ночь не мог уснуть.", "Her dad. When she was just born, he was so happy he couldn't sleep all night."), l("Теперь деньги не проблема, главное — нет времени.", "Money isn't a problem now; the main thing is I have no time.")], 1),
    choice(l("Что значит «鼻子»?", "What does “鼻子” mean?"), [l("считать, полагать", "to think, to believe"), l("нос", "nose"), l("другие люди", "other people")], 1),
    choice(l("Какое слово значит «волосы»?", "Which word means “hair”?"), ["别人", "头发", "可爱"], 1),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["公斤", l("килограмм", "kilogramme")], ["长", l("расти, вырастать; выглядеть", "to grow, to develop")], ["城市", l("город", "city")], ["皮鞋", l("кожаные туфли", "leather shoes")]]),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [["别人", l("другие люди", "other people")], ["如果", l("если", "if, in case")], ["检查", l("проверять, обследовать", "to check, to examine")], ["认为", l("считать, полагать", "to think, to believe")]]),
  ],
};
