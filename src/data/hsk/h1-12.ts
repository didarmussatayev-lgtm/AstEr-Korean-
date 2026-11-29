import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 12 · 明天天气怎么样 (textbook pp. 90–97): weather, health, "too …" (太…了), "will" (会). */
export const spec: Spec = {
  n: 12,
  emoji: '🌦️',
  title: l('Какая завтра погода (明天天气怎么样)', 'What will the weather be like tomorrow (明天天气怎么样)'),
  goal: l(
    'Говорить о погоде и здоровье: вопрос «怎么样», предложение с подлежащим-сказуемым, наречие «太…了» и «会» как «будет».',
    'Talk about weather and health: the question 怎么样, the subject-predicate predicate, the adverb 太…了 and 会 for "will".',
  ),
  texts: [
    {
      scene: l('По дороге', 'On the road'),
      audio: '12-1',
      lines: [
        ['A', '昨天北京的天气怎么样？', 'Zuótiān Běijīng de tiānqì zěnmeyàng?', 'Какая вчера была погода в Пекине?', 'How was the weather in Beijing yesterday?'],
        ['B', '太热了。', 'Tài rè le.', 'Слишком жарко.', 'It was too hot.'],
        ['A', '明天呢？明天天气怎么样？', 'Míngtiān ne? Míngtiān tiānqì zěnmeyàng?', 'А завтра? Какая будет погода?', 'What about tomorrow? What will the weather be like?'],
        ['B', '明天天气很好，不冷不热。', 'Míngtiān tiānqì hěn hǎo, bù lěng bú rè.', 'Завтра погода хорошая, не холодно и не жарко.', 'It will be fine, neither cold nor hot.'],
      ],
      words: [
        ['天气', 'tiānqì', 'погода', 'weather'],
        ['怎么样', 'zěnmeyàng', 'как, какой', 'how'],
        ['太', 'tài', 'слишком, очень', 'too, excessively'],
        ['热', 'rè', 'жаркий', 'hot'],
        ['冷', 'lěng', 'холодный', 'cold'],
      ],
      ex: [
        choice(l('Как спросить «Какая погода?»', 'How do you ask "How is the weather?"'), ['天气怎么样？', '天气是谁？', '天气几点？'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['热', l('жарко', 'hot')], ['冷', l('холодно', 'cold')], ['天气', l('погода', 'weather')], ['太', l('слишком', 'too')]]),
        listen('今天太热了', [l('Сегодня слишком жарко', 'It is too hot today'), l('Сегодня холодно', 'It is cold today'), l('Сегодня хорошая погода', 'The weather is nice today')], 0),
      ],
    },
    {
      scene: l('В спортзале', 'In the gym'),
      audio: '12-2',
      lines: [
        ['A', '今天会下雨吗？', 'Jīntiān huì xià yǔ ma?', 'Сегодня будет дождь?', 'Will it rain today?'],
        ['B', '今天不会下雨。', 'Jīntiān bú huì xià yǔ.', 'Дождя не будет.', "No, it won't rain."],
        ['A', '王小姐今天会来吗？', 'Wáng xiǎojiě jīntiān huì lái ma?', 'Госпожа Ван сегодня придёт?', 'Will Miss Wang come today?'],
        ['B', '不会来，天气太冷了。', 'Bú huì lái, tiānqì tài lěng le.', 'Не придёт, слишком холодно.', "No, she won't. It's too cold."],
      ],
      words: [
        ['下雨', 'xià yǔ', 'идёт дождь', 'to rain'],
        ['小姐', 'xiǎojiě', 'госпожа, барышня', 'miss, young lady'],
        ['来', 'lái', 'приходить, приезжать', 'to come'],
      ],
      ex: [
        choice(l('Как сказать «Завтра будет дождь»?', 'How do you say "It will rain tomorrow"?'), ['明天会下雨。', '明天是下雨。', '明天下雨会。'], 0),
        build(l('Собери фразу: «Сегодня не будет дождя»', 'Build: "It will not rain today"'), ['今天', '不会', '下雨'], ['很']),
        tf(l('В тексте 2 госпожа Ван не придёт, потому что холодно.', 'In text 2 Miss Wang will not come because it is cold.'), true),
      ],
    },
    {
      scene: l('В палате', 'In the sickroom'),
      audio: '12-3',
      lines: [
        ['A', '你身体怎么样？', 'Nǐ shēntǐ zěnmeyàng?', 'Как ты себя чувствуешь?', 'How are you?'],
        ['B', '我身体不太好。天气太热了，不爱吃饭。', 'Wǒ shēntǐ bú tài hǎo. Tiānqì tài rè le, bú ài chī fàn.', 'Не очень хорошо. Слишком жарко, не хочется есть.', 'Not very well. It’s too hot. I have no appetite.'],
        ['A', '你多吃些水果，多喝水。', 'Nǐ duō chī xiē shuǐguǒ, duō hē shuǐ.', 'Ешь больше фруктов и пей больше воды.', 'Eat more fruit and drink more water.'],
        ['B', '谢谢你，医生。', 'Xièxie nǐ, yīshēng.', 'Спасибо, доктор.', 'Thank you, doctor.'],
      ],
      words: [
        ['身体', 'shēntǐ', 'тело, здоровье', 'body'],
        ['爱', 'ài', 'любить', 'to like, to love'],
        ['些', 'xiē', 'несколько, немного', 'some, a few'],
        ['水果', 'shuǐguǒ', 'фрукты', 'fruit'],
        ['水', 'shuǐ', 'вода', 'water'],
      ],
      ex: [
        choice(l('Как спросить «Как твоё здоровье?»', 'How do you ask "How is your health?"'), ['你身体怎么样？', '你身体几点？', '你身体是谁？'], 0),
        cloze('你多吃些___，多喝水。', l('Ешь больше фруктов, пей больше воды.', 'Eat more fruit and drink more water.'), ['水果', '电影', '汉字'], 0),
        listen('我身体不太好', [l('Я себя не очень хорошо чувствую', "I don't feel very well"), l('Я очень здоров', 'I am very healthy'), l('Мне жарко', 'I am hot')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Вопросительное слово «怎么样»', 'Note 1 · The question word 怎么样'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**怎么样** спрашивает о **состоянии, качестве**: «как?». 你的汉语怎么样？ 你妈妈身体怎么样？ 明天天气怎么样？',
            '**怎么样** asks about **a condition or quality**: "how?". 你的汉语怎么样？ 你妈妈身体怎么样？ 明天天气怎么样？',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你的汉语怎么样？', tr: l('Как твой китайский?', 'How is your Chinese?') },
            { ko: '你妈妈身体怎么样？', tr: l('Как здоровье твоей мамы?', "How is your mother's health?") },
            { ko: '明天天气怎么样？', tr: l('Какая завтра погода?', 'How will the weather be tomorrow?') },
          ],
        },
      ],
      ex: [choice(l('Как спросить «Как твой китайский?»', 'How do you ask "How is your Chinese?"'), ['你的汉语怎么样？', '你的汉语几点？', '你的汉语谁？'], 0)],
    },
    {
      title: l('Заметка 2 · Сказуемое-предложение', 'Note 2 · A subject-predicate predicate'),
      blocks: [
        {
          type: 'p',
          text: l(
            'В таких предложениях **сказуемое само состоит из подлежащего и сказуемого**: **общее подлежащее + (частное подлежащее + сказуемое)**. 我身体不太好。 明天天气很好。 你身体怎么样？',
            'In such sentences **the predicate itself is a subject + predicate**: **overall subject + (subject + predicate)**. 我身体不太好。 明天天气很好。 你身体怎么样？',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Подлежащее 2', 'Subject 2'), l('Сказуемое', 'Predicate')],
          rows: [['我', '身体', '不太好。'], ['明天', '天气', '很好。'], ['你', '身体', '怎么样？']],
        },
      ],
      ex: [
        build(l('Собери фразу: «Завтра погода очень хорошая»', 'Build: "Tomorrow the weather will be very good"'), ['明天', '天气', '很', '好'], ['吗']),
        choice(l('«我身体不太好» — что не очень хорошо?', '"我身体不太好" — what is not very good?'), ['здоровье', 'погода', 'вода'], 0),
      ],
    },
    {
      title: l('Заметка 3 · Наречие «太»', 'Note 3 · The adverb 太'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**太** — высокая степень: «слишком, очень». Часто в конце ставят **了**: 太热了。 天气太冷了。 В отрицании **了** не нужно: 我身体不太好。',
            '**太** shows a high degree: "too, extremely". **了** is often put at the end: 太热了。 天气太冷了。 In the negative **了** is not used: 我身体不太好。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '太热了。', tr: l('Слишком жарко.', "It's too hot.") },
            { ko: '天气太冷了。', tr: l('Погода слишком холодная.', "The weather is too cold.") },
            { ko: '我身体不太好。', tr: l('Я себя не очень хорошо чувствую.', "I'm not feeling very well.") },
          ],
        },
      ],
      ex: [
        cloze('天气太冷___。', l('Слишком холодно.', "It's too cold."), ['了', '吗', '呢'], 0),
        choice(l('Как сказать «не очень хорошо»?', 'How do you say "not very good"?'), ['不太好', '太不好了', '好太不'], 0),
      ],
    },
    {
      title: l('Заметка 4 · Модальный глагол «会» (2)', 'Note 4 · The modal verb 会 (2)'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**会** может значить и **«будет, возможно»** — вероятность. 爸爸八点前会回家吗？ — 会。 明天她会来吗？ — 她会来。 今天会下雨吗？ — 今天不会下雨。',
            '**会** can also mean **"will, is likely to"** — possibility. 爸爸八点前会回家吗？ — 会。 明天她会来吗？ — 她会来。 今天会下雨吗？ — 今天不会下雨。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '爸爸八点前会回家吗？ — 会。', tr: l('Папа вернётся домой до восьми? — Да.', 'Will Dad be home before eight? — Yes.') },
            { ko: '明天她会来吗？ — 她会来。', tr: l('Завтра она придёт? — Придёт.', 'Will she come tomorrow? — Yes, she will.') },
            { ko: '今天会下雨吗？ — 今天不会下雨。', tr: l('Сегодня будет дождь? — Дождя не будет.', "Will it rain today? — No, it won't.") },
          ],
        },
      ],
      ex: [
        choice(l('Как спросить «Завтра будет дождь?»', 'How do you ask "Will it rain tomorrow?"'), ['明天会下雨吗？', '明天下雨是吗？', '明天雨会下吗？'], 0),
        choice(l('Как сказать «Дождя не будет»?', 'How do you say "It will not rain"?'), ['不会下雨。', '会不下雨。', '没下雨会。'], 0),
      ],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '昨天北京的天气怎么样？', tr: l('Zuótiān Běijīng de tiānqì zěnmeyàng? — Какая вчера погода в Пекине?', 'How was the weather in Beijing yesterday?') },
            { ko: '明天天气怎么样？', tr: l('Какая завтра погода?', 'How will the weather be tomorrow?') },
            { ko: '今天会下雨吗？', tr: l('Сегодня будет дождь?', 'Will it rain today?') },
            { ko: '王小姐会来吗？', tr: l('Госпожа Ван придёт?', 'Will Miss Wang come?') },
            { ko: '他的身体怎么样？', tr: l('Как его здоровье?', 'How is his health?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 妈妈＿＿不太好。 / 明天天气很好，不会＿＿。 / 王小姐爱吃＿＿，不爱吃饭。 / 今天天气＿＿，你多喝水。', 'Describing pictures: 妈妈＿＿不太好。 / 明天天气很好，不会＿＿。 / 王小姐爱吃＿＿，不爱吃饭。 / 今天天气＿＿，你多喝水。'),
        },
      ],
      ex: [choice(l('Что значит «爱吃»?', 'What does "爱吃" mean?'), ['любить есть', 'не есть', 'уметь готовить'], 0)],
    },
    {
      title: l('Пиньинь: трёхсложные слова, начинающиеся с 1-го тона', 'Pinyin: three-syllable words starting with a first tone'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Трёхсложные слова: **1-й тон + …**. Основные схемы: 1+1+1 (xīngqī yī), 1+1+2 (bīngjilíng), 1+1+3 (xīngqī wǔ), 1+1+4 (xīngqī liù) и т. д.',
            'Three-syllable words: **1st tone + …**. Patterns: 1+1+1 (xīngqī yī), 1+1+2 (bīngjilíng), 1+1+3 (xīngqī wǔ), 1+1+4 (xīngqī liù), and so on.',
          ),
        },
        { type: 'audio', src: tbAudio('12-4'), title: l('Запись 12-4: трёхсложные слова (1)', 'Track 12-4: three-syllable words (1)') },
        {
          type: 'table',
          head: [l('Схема', 'Pattern'), l('Слово', 'Word'), l('Значение', 'Meaning')],
          rows: [
            ['1+1+1', 'xīngqī yī', l('понедельник', 'Monday')], ['1+1+3', 'xīngqī wǔ', l('пятница', 'Friday')], ['1+1+4', 'xīngqī liù', l('суббота', 'Saturday')],
            ['1+2+2', 'zhuōmícáng', l('прятки', 'hide and seek')], ['1+2+3', 'chī píngguǒ', l('есть яблоко', 'to eat an apple')], ['1+2+4', 'Jiānádà', l('Канада', 'Canada')],
            ['1+3+4', 'chī mǐfàn', l('есть рис', 'to eat rice')], ['1+4+3', 'bōlànggǔ', l('барабан-погремушка', 'rattle-drum')], ['1+4+4', 'yīwùshì', l('медпункт', 'medical room')],
          ],
        },
      ],
      ex: [
        listen('xīngqī liù', [l('Суббота', 'Saturday'), l('Пятница', 'Friday'), l('Понедельник', 'Monday')], 0),
        listen('Jiānádà', [l('Канада', 'Canada'), l('Китай', 'China'), l('Америка', 'America')], 0),
      ],
    },
    {
      title: l('Иероглифы: 天, 气, 雨 и радикалы 女, 饣', 'Characters: 天, 气, 雨 and the radicals 女, 饣'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '天', tr: l('tiān — небо, день', 'tiān — sky, day') },
            { ko: '气', tr: l('qì — воздух, газ', 'qì — air') },
            { ko: '雨', tr: l('yǔ — дождь', 'yǔ — rain') },
          ],
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['女', l('связано с женщинами', 'women'), '姐 jiě, 妈 mā'], ['饣', l('связано с едой', 'food'), '饭 fàn, 饮 yǐn']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['天', l('небо, день', 'sky, day')], ['雨', l('дождь', 'rain')], ['气', l('воздух', 'air')], ['水', l('вода', 'water')]]),
        choice(l('Какой радикал связан с едой?', 'Which radical relates to food?'), ['饣', '女', '亻'], 0),
      ],
    },
    {
      title: l('Применение: погода в городах', 'Application: weather in cities'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '昨天北京天气好吗？', py: 'Zuótiān Běijīng tiānqì hǎo ma?', tr: l('Вчера в Пекине была хорошая погода?', 'Was the weather in Beijing good yesterday?') },
            { who: 'B', ko: '昨天很好。不冷不热。', py: 'Zuótiān hěn hǎo. Bù lěng bú rè.', tr: l('Вчера была хорошая. Не холодно и не жарко.', 'It was good. Neither cold nor hot.') },
            { who: 'A', ko: '明天会下雨吗？', py: 'Míngtiān huì xià yǔ ma?', tr: l('Завтра будет дождь?', 'Will it rain tomorrow?') },
            { who: 'B', ko: '明天不会下雨。', py: 'Míngtiān bú huì xià yǔ.', tr: l('Дождя не будет.', "It won't rain.") },
          ],
        },
        {
          type: 'p',
          text: l('Оценка с «太……了»: 北京的天气 — 冷/热; 中国菜 — 好吃; 那个电影 — 好看; 王老师写的汉字 — 好.', 'Comments with 太……了: 北京的天气 — 冷/热; 中国菜 — 好吃; 那个电影 — 好看; 王老师写的汉字 — 好.'),
        },
      ],
      ex: [choice(l('Что значит «好看»?', 'What does "好看" mean?'), ['красивый, интересный (для глаз)', 'вкусный', 'жаркий'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «天气»?', 'What does "天气" mean?'), ['погода', 'вода', 'здоровье'], 0),
    choice(l('Что значит «身体»?', 'What does "身体" mean?'), ['тело, здоровье', 'погода', 'фрукты'], 0),
    choice(l('Что значит «下雨»?', 'What does "下雨" mean?'), ['идёт дождь', 'жарко', 'холодно'], 0),
    choice(l('Как спросить «Какая завтра погода?»', 'How do you ask "What will the weather be like tomorrow?"'), ['明天天气怎么样？', '明天天气几点？', '明天天气谁？'], 0),
    choice(l('Как сказать «Слишком жарко»?', 'How do you say "It is too hot"?'), ['太热了', '很热太', '热太了'], 0),
    choice(l('Как сказать «Дождя не будет»?', 'How do you say "It will not rain"?'), ['不会下雨', '会不下雨', '没下雨会'], 0),
    cloze('明天会下雨___？', l('Завтра будет дождь?', 'Will it rain tomorrow?'), ['吗', '了', '的'], 0),
    cloze('我身体不___好。', l('Я чувствую себя не очень хорошо.', "I don't feel very well."), ['太', '会', '想'], 0),
    listen('明天会下雨吗', [l('Завтра будет дождь?', 'Will it rain tomorrow?'), l('Сегодня жарко?', 'Is it hot today?'), l('Сегодня холодно?', 'Is it cold today?')], 0),
    listen('今天天气太冷了', [l('Сегодня слишком холодно', "It's too cold today"), l('Сегодня жарко', "It's hot today"), l('Сегодня не будет дождя', "It won't rain today")], 0),
    listen('你多喝水', [l('Пей больше воды', 'Drink more water'), l('Ешь больше фруктов', 'Eat more fruit'), l('Не пей воду', "Don't drink water")], 0),
    build(l('Собери фразу: «Завтра погода хорошая»', 'Build: "Tomorrow the weather is good"'), ['明天', '天气', '很', '好'], ['太']),
    build(l('Собери вопрос: «Как твоё здоровье?»', 'Build: "How is your health?"'), ['你', '身体', '怎么样'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['热', l('жарко', 'hot')], ['冷', l('холодно', 'cold')], ['水果', l('фрукты', 'fruit')], ['水', l('вода', 'water')]]),
    tf(l('В отрицании после «太» не ставят «了».', 'In a negative sentence 了 is not used after 太.'), true),
    tf(l('«会» может значить «будет».', '会 can mean "will".'), true),
    choice(l('Какой радикал связан с женщинами?', 'Which radical relates to women?'), ['女', '饣', '亻'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['天', l('небо, день', 'sky')], ['雨', l('дождь', 'rain')], ['气', l('воздух', 'air')], ['来', l('приходить', 'to come')]]),
  ],
};
