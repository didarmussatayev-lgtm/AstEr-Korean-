import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 11 · 现在几点 (textbook pp. 82–89): telling the time, time words before the verb, "before" (前). */
export const spec: Spec = {
  n: 11,
  emoji: '⏰',
  title: l('Который час (现在几点)', "What's the time now (现在几点)"),
  goal: l(
    'Спросить и назвать время; поставить слово времени перед глаголом; сказать «до» с «前».',
    'Ask and tell the time; put a time word before the verb; say "before" with 前.',
  ),
  texts: [
    {
      scene: l('В библиотеке', 'In the library'),
      audio: '11-1',
      lines: [
        ['A', '现在几点？', 'Xiànzài jǐ diǎn?', 'Который сейчас час?', "What's the time now?"],
        ['B', '现在十点十分。', 'Xiànzài shí diǎn shí fēn.', 'Сейчас десять часов десять минут.', "It's ten past ten."],
        ['A', '中午几点吃饭？', 'Zhōngwǔ jǐ diǎn chī fàn?', 'Во сколько обедаем?', 'When shall we have our lunch?'],
        ['B', '十二点吃饭。', 'Shí’èr diǎn chī fàn.', 'В двенадцать.', "At twelve o'clock."],
      ],
      words: [
        ['现在', 'xiànzài', 'сейчас', 'now'],
        ['点', 'diǎn', 'час (на часах)', "o'clock"],
        ['分', 'fēn', 'минута', 'minute'],
        ['中午', 'zhōngwǔ', 'полдень', 'noon'],
        ['吃饭', 'chī fàn', 'есть, обедать', 'to eat a meal'],
      ],
      ex: [
        choice(l('Как спросить «Который час?»', 'How do you ask "What time is it?"'), ['现在几点？', '现在几号？', '现在几岁？'], 0),
        choice(l('Как сказать «Двенадцать часов»?', 'How do you say "twelve o\'clock"?'), ['十二点', '十二分', '二十点'], 0),
        listen('现在十点十分', [l('Сейчас десять часов десять минут', 'It is ten past ten'), l('Сейчас десять часов', 'It is ten o\'clock'), l('Сейчас одиннадцать', 'It is eleven')], 0),
      ],
    },
    {
      scene: l('Дома', 'At home'),
      audio: '11-2',
      lines: [
        ['A', '爸爸什么时候回家？', 'Bàba shénme shíhou huí jiā?', 'Когда папа вернётся домой?', 'When is father coming home?'],
        ['B', '下午五点。', 'Xiàwǔ wǔ diǎn.', 'В пять вечера.', "At five o'clock in the afternoon."],
        ['A', '我们什么时候去看电影？', 'Wǒmen shénme shíhou qù kàn diànyǐng?', 'Когда мы пойдём в кино?', 'When are we going to see the movie?'],
        ['B', '六点三十分。', 'Liù diǎn sānshí fēn.', 'В шесть тридцать.', 'At half past six.'],
      ],
      words: [
        ['时候', 'shíhou', 'время, момент', 'time, moment'],
        ['回', 'huí', 'возвращаться', 'to come/go back, to return'],
        ['我们', 'wǒmen', 'мы', 'we, us'],
        ['电影', 'diànyǐng', 'кино, фильм', 'film, movie'],
      ],
      ex: [
        choice(l('Как спросить «Когда?»', 'How do you ask "When?"'), ['什么时候？', '什么钱？', '哪儿？'], 0),
        build(l('Собери фразу: «Папа возвращается домой в пять»', 'Build: "Dad comes home at five"'), ['爸爸', '五点', '回家'], ['在']),
        tf(l('В тексте 2 они идут в кино в 6:30.', 'In text 2 they go to the movie at 6:30.'), true),
      ],
    },
    {
      scene: l('Дома', 'At home'),
      audio: '11-3',
      lines: [
        ['A', '我星期一去北京。', 'Wǒ xīngqī yī qù Běijīng.', 'В понедельник я еду в Пекин.', "I'll go to Beijing next Monday."],
        ['B', '你想在北京住几天？', 'Nǐ xiǎng zài Běijīng zhù jǐ tiān?', 'Сколько дней ты хочешь пробыть в Пекине?', 'How long will you stay in Beijing?'],
        ['A', '住三天。', 'Zhù sān tiān.', 'Три дня.', 'For three days.'],
        ['B', '星期五前能回家吗？', 'Xīngqī wǔ qián néng huí jiā ma?', 'Ты сможешь вернуться домой до пятницы?', 'Can you come back before Friday?'],
        ['A', '能。', 'Néng.', 'Смогу.', 'Yes, I can.'],
      ],
      words: [
        ['住', 'zhù', 'жить, останавливаться', 'to live, to stay'],
        ['前', 'qián', 'до, раньше', 'before, earlier than'],
        ['北京', 'Běijīng', 'Пекин', 'Beijing, capital of China'],
      ],
      ex: [
        choice(l('Что значит «住»?', 'What does "住" mean?'), ['жить, останавливаться', 'ехать', 'работать'], 0),
        cloze('星期五___能回家吗？', l('Сможешь вернуться до пятницы?', 'Can you come back before Friday?'), ['前', '后', '里'], 0),
        listen('我星期一去北京', [l('В понедельник я еду в Пекин', 'I go to Beijing on Monday'), l('Я живу в Пекине', 'I live in Beijing'), l('Я вернулся из Пекина', 'I came back from Beijing')], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Как называть время', 'Note 1 · Expressing time'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Время идёт **от большего к меньшему**: **点** (час), потом **分** (минута). Ровный час — **…点**: 九点, 十一点, **两点** (2 часа — не 二点). Не ровный: **…点…分**: 五点三十分, 十一点十分. Если минут меньше десяти — **零**: 两点零五分.',
            'Time goes **from the bigger unit to the smaller**: **点** (hour), then **分** (minute). A whole hour is **…点**: 九点, 十一点, **两点** (2 o\'clock — not 二点). Otherwise **…点…分**: 五点三十分, 十一点十分. With minutes under ten add **零**: 两点零五分.',
          ),
        },
        {
          type: 'table',
          head: [l('Время', 'Time'), l('Китайский', 'Chinese')],
          rows: [['9:00', '九点'], ['11:00', '十一点'], ['2:00', '两点'], ['5:30', '五点三十分'], ['11:10', '十一点十分'], ['2:05', '两点零五分'], ['8:00 утра', '上午八点'], ['3:10 дня', '下午三点十分'], ['5:25 дня', '下午五点二十五分']],
        },
      ],
      ex: [
        choice(l('Как сказать «2 часа»?', 'How do you say "2 o\'clock"?'), ['两点', '二点', '两分'], 0),
        choice(l('Как сказать «5:30»?', 'How do you say "5:30"?'), ['五点三十分', '三十点五分', '五分三十点'], 0),
        listen('下午三点十分', [l('3:10 дня', '3:10 pm'), l('10:03 дня', '10:03 pm'), l('3:00 утра', '3:00 am')], 0),
      ],
    },
    {
      title: l('Заметка 2 · Слово времени как обстоятельство', 'Note 2 · A time word as an adverbial'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Слово времени ставится **перед глаголом** (после подлежащего) или в начале предложения: 妈妈六点做饭。 李老师上午八点去学校。 我星期一去北京。',
            'A time word goes **before the verb** (after the subject) or at the start of the sentence: 妈妈六点做饭。 李老师上午八点去学校。 我星期一去北京。',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Время', 'Time'), l('Сказуемое', 'Predicate')],
          rows: [['妈妈', '六点', '做饭。'], ['李老师', '上午八点', '去学校。'], ['我', '星期一', '去北京。']],
        },
        {
          type: 'examples',
          items: [
            { ko: '七点我吃饭。', tr: l('В семь я ем.', 'At seven I eat.') },
            { ko: '中午十二点我们回家。', tr: l('В полдень мы идём домой.', 'At noon we go home.') },
            { ko: '下午五点他们去看电影。', tr: l('В пять они идут в кино.', 'At five they go to the movies.') },
          ],
        },
      ],
      ex: [
        build(l('Собери фразу: «Мы идём домой в двенадцать»', 'Build: "We go home at twelve"'), ['我们', '十二点', '回家'], ['在']),
        choice(l('Где стоит слово времени?', 'Where does the time word go?'), ['перед глаголом', 'после глагола', 'в конце'], 0),
      ],
    },
    {
      title: l('Заметка 3 · Существительное «前»', 'Note 3 · The noun 前'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**前** после слова времени — «до, назад»: 三天前 (три дня назад), 一个星期前, 四点前 (до четырёх), 星期五前 (до пятницы).',
            '**前** after a time word means "before, ago": 三天前 (three days ago), 一个星期前, 四点前 (before four), 星期五前 (before Friday).',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你什么时候去学校？ — 八点前。', tr: l('Когда ты идёшь в школу? — До восьми.', 'When do you go to school? — Before eight.') },
            { ko: '你什么时候回北京？ — 星期六前。', tr: l('Когда ты вернёшься в Пекин? — До субботы.', 'When do you go back to Beijing? — Before Saturday.') },
            { ko: '（你）星期五前能回家吗？ — 能。', tr: l('Ты сможешь вернуться до пятницы? — Смогу.', 'Can you come back before Friday? — Yes.') },
          ],
        },
      ],
      ex: [choice(l('Как сказать «до пятницы»?', 'How do you say "before Friday"?'), ['星期五前', '前星期五', '星期五在'], 0)],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '现在几点？', tr: l('Xiànzài jǐ diǎn? — Который час?', "Xiànzài jǐ diǎn? — What's the time?") },
            { ko: '他们几点吃饭？', tr: l('Во сколько они едят?', 'What time do they have a meal?') },
            { ko: '爸爸什么时候回家？', tr: l('Когда папа возвращается домой?', 'When does Dad come home?') },
            { ko: '他们什么时候去看电影？', tr: l('Когда они идут в кино?', 'When do they go to the movie?') },
            { ko: '他去哪儿？什么时候能回家？', tr: l('Куда он едет? Когда сможет вернуться?', 'Where is he going? When can he come back?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 她＿＿在学校＿＿。 / 王方中午＿＿去商店＿＿。 / 他们很忙，星期六＿＿也工作。 / 她上午不喝茶，下午＿＿前喝茶。', 'Describing pictures: 她＿＿在学校＿＿。 / 王方中午＿＿去商店＿＿。 / 他们很忙，星期六＿＿也工作。 / 她上午不喝茶，下午＿＿前喝茶。'),
        },
      ],
      ex: [choice(l('Что значит «忙»?', 'What does "忙" mean?'), ['занятой', 'усталый', 'свободный'], 0)],
    },
    {
      title: l('Пиньинь: роль нейтрального тона', 'Pinyin: the function of the neutral tone'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Нейтральный тон может **различать слова**: 东西 **dōngxi** — «вещь», а 东西 **dōngxī** — «восток и запад». 买卖 **mǎimai** — «торговля», 买卖 **mǎimài** — «покупать и продавать». 大意 **dàyi** — «небрежный», 大意 **dàyì** — «общий смысл».',
            'The neutral tone can **distinguish words**: 东西 **dōngxi** means "thing", while 东西 **dōngxī** means "east and west". 买卖 **mǎimai** is "business", 买卖 **mǎimài** is "to buy and sell". 大意 **dàyi** is "careless", 大意 **dàyì** is "general idea".',
          ),
        },
        { type: 'audio', src: tbAudio('11-4'), title: l('Запись 11-4: нейтральный тон различает слова', 'Track 11-4: the neutral tone distinguishes words') },
        {
          type: 'table',
          head: [l('Слово', 'Word'), l('С нейтральным тоном', 'With neutral tone'), l('С полным тоном', 'With full tone')],
          rows: [['东西', 'dōngxi — ' + 'вещь', 'dōngxī — восток и запад'], ['买卖', 'mǎimai — бизнес', 'mǎimài — покупать и продавать'], ['大意', 'dàyi — небрежный', 'dàyì — общий смысл']],
        },
      ],
      ex: [choice(l('Что значит «dōngxi» (东西) с нейтральным тоном?', 'What does "dōngxi" (东西) with a neutral tone mean?'), ['вещь', 'восток и запад', 'покупать и продавать'], 0)],
    },
    {
      title: l('Иероглифы: 午, 电 и радикалы 阝, 亻', 'Characters: 午, 电 and the radicals 阝, 亻'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '午', tr: l('wǔ — полдень (время с 11 до 13)', 'wǔ — noon (11 am to 1 pm)') },
            { ko: '电', tr: l('diàn — электричество, молния', 'diàn — electricity') },
          ],
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['阝', l('связано с местностью, расположением', 'landform or location'), '院 yuàn, 阳 yáng'], ['亻', l('«человек» — связано с людьми', 'person'), '你 nǐ, 他 tā']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['午', l('полдень', 'noon')], ['电', l('электричество', 'electricity')], ['你', l('ты', 'you')], ['院', l('двор, учреждение', 'courtyard')]]),
        choice(l('Какой радикал связан с людьми?', 'Which radical relates to people?'), ['亻', '阝', '口'], 0),
      ],
    },
    {
      title: l('Применение: твой распорядок дня', 'Application: your daily routine'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '现在几点？', py: 'Xiànzài jǐ diǎn?', tr: l('Который сейчас час?', "What's the time now?") },
            { who: 'B', ko: '现在八点十八分。', py: 'Xiànzài bā diǎn shíbā fēn.', tr: l('Сейчас 8:18.', "It's 8:18.") },
            { who: 'A', ko: '你几点吃早饭？', py: 'Nǐ jǐ diǎn chī zǎofàn?', tr: l('Во сколько ты завтракаешь?', 'What time do you have breakfast?') },
            { who: 'B', ko: '我七点吃早饭。', py: 'Wǒ qī diǎn chī zǎofàn.', tr: l('Я завтракаю в семь.', 'I have breakfast at seven.') },
          ],
        },
        {
          type: 'table',
          head: [l('Дело', 'Activity'), l('Время (Сяо Ван)', 'Time (Xiao Wang)')],
          rows: [['吃早饭 chī zǎofàn', '7:00'], ['来学校 lái xuéxiào', '8:20'], ['看书 kàn shū', '15:00'], ['回家 huí jiā', '18:00 (傍晚)'], ['看电视 kàn diànshì', '20:00 (晚上)']],
        },
      ],
      ex: [choice(l('Как сказать «Я завтракаю в семь»?', 'How do you say "I have breakfast at seven"?'), ['我七点吃早饭。', '我吃早饭七点在。', '七点我吃在早饭。'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «现在»?', 'What does "现在" mean?'), ['сейчас', 'сегодня', 'потом'], 0),
    choice(l('Что значит «电影»?', 'What does "电影" mean?'), ['кино', 'компьютер', 'телефон'], 0),
    choice(l('Что значит «什么时候»?', 'What does "什么时候" mean?'), ['когда', 'что', 'где'], 0),
    choice(l('Как спросить «Который час?»', 'How do you ask "What time is it?"'), ['现在几点？', '现在几号？', '现在几岁？'], 0),
    choice(l('Как сказать «2 часа»?', 'How do you say "2 o\'clock"?'), ['两点', '二点', '两分'], 0),
    choice(l('Как сказать «5:30»?', 'How do you say "5:30"?'), ['五点三十分', '三十点五分', '五分三十点'], 0),
    cloze('爸爸什么___回家？', l('Когда папа вернётся домой?', 'When does Dad come home?'), ['时候', '地方', '名字'], 0),
    cloze('星期五___能回家吗？', l('Сможешь вернуться до пятницы?', 'Can you come back before Friday?'), ['前', '在', '吗'], 0),
    listen('现在十二点', [l('Сейчас двенадцать часов', "It's twelve o'clock"), l('Сейчас два часа', "It's two o'clock"), l('Сейчас десять часов', "It's ten o'clock")], 0),
    listen('我们六点去看电影', [l('Мы идём в кино в шесть', 'We go to the movie at six'), l('Мы смотрим кино дома', 'We watch a movie at home'), l('Мы идём домой в шесть', 'We go home at six')], 0),
    listen('你想在北京住几天', [l('Сколько дней ты хочешь пробыть в Пекине?', 'How many days do you want to stay in Beijing?'), l('Когда ты едешь в Пекин?', 'When do you go to Beijing?'), l('Где ты живёшь?', 'Where do you live?')], 0),
    build(l('Собери фразу: «В пять я иду домой»', 'Build: "At five I go home"'), ['我', '五点', '回家'], ['在']),
    build(l('Собери вопрос: «Когда ты едешь в Пекин?»', 'Build: "When are you going to Beijing?"'), ['你', '什么时候', '去', '北京'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['点', l('час', "o'clock")], ['分', l('минута', 'minute')], ['住', l('жить', 'to live')], ['回', l('возвращаться', 'to return')]]),
    tf(l('Слово времени ставится перед глаголом.', 'A time word goes before the verb.'), true),
    tf(l('«2 часа» по-китайски — «二点».', '2 o\'clock in Chinese is 二点.'), false),
    choice(l('Что значит «星期五前»?', 'What does "星期五前" mean?'), ['до пятницы', 'после пятницы', 'в пятницу'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['午', l('полдень', 'noon')], ['电', l('электричество', 'electricity')], ['住', l('жить', 'to live')], ['前', l('до, раньше', 'before')]]),
  ],
};
