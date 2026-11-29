import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 14 · 她买了不少衣服 (textbook pp. 104–111): completed actions (了), "after" (后), 啊, 都. */
export const spec: Spec = {
  n: 14,
  emoji: '👗',
  title: l('Она купила немало одежды (她买了不少衣服)', 'She has bought quite a few clothes (她买了不少衣服)'),
  goal: l(
    'Сказать о завершённом действии с «了», о «после» с «后», выразить мнение с «啊» и «都» — «все, оба».',
    'Talk about completed actions with 了, "after" with 后, add feeling with 啊 and say "all, both" with 都.',
  ),
  texts: [
    {
      scene: l('В общежитии', 'In the dorm'),
      audio: '14-1',
      lines: [
        ['A', '昨天上午你去哪儿了？', 'Zuótiān shàngwǔ nǐ qù nǎr le?', 'Куда ты вчера утром ходил?', 'Where did you go yesterday morning?'],
        ['B', '我去商店买东西了。', 'Wǒ qù shāngdiàn mǎi dōngxi le.', 'Ходил в магазин за покупками.', 'I went shopping.'],
        ['A', '你买什么了？', 'Nǐ mǎi shénme le?', 'Что ты купил?', 'What did you buy?'],
        ['B', '我买了一点儿苹果。', 'Wǒ mǎile yìdiǎnr píngguǒ.', 'Купил немного яблок.', 'I bought some apples.'],
      ],
      words: [
        ['东西', 'dōngxi', 'вещь, предмет', 'thing, stuff'],
        ['一点儿', 'yìdiǎnr', 'немного', 'a few, a little'],
        ['苹果', 'píngguǒ', 'яблоко', 'apple'],
      ],
      ex: [
        choice(l('Как спросить «Что ты купил?»', 'How do you ask "What did you buy?"'), ['你买什么了？', '你买了什么吗？', '你什么买了？'], 0),
        build(l('Собери фразу: «Я купил немного яблок»', 'Build: "I bought some apples"'), ['我', '买了', '一点儿', '苹果'], ['在']),
        listen('我去商店买东西了', [l('Я ходил в магазин за покупками', 'I went shopping'), l('Я иду в магазин', 'I am going to the shop'), l('Я хочу купить вещи', 'I want to buy things')], 0),
      ],
    },
    {
      scene: l('В компании', 'In the company'),
      audio: '14-2',
      lines: [
        ['A', '你看见张先生了吗？', 'Nǐ kànjiàn Zhāng xiānsheng le ma?', 'Ты видел господина Чжана?', 'Have you seen Mr. Zhang?'],
        ['B', '看见了，他去学开车了。', 'Kànjiàn le, tā qù xué kāi chē le.', 'Видел, он пошёл учиться водить.', 'Yes. He has gone to a driving lesson.'],
        ['A', '他什么时候能回来？', 'Tā shénme shíhou néng huílái?', 'Когда он вернётся?', 'When can he come back?'],
        ['B', '40分钟后回来。', 'Sìshí fēnzhōng hòu huílái.', 'Через 40 минут.', 'After 40 minutes.'],
      ],
      words: [
        ['看见', 'kànjiàn', 'увидеть', 'to see'],
        ['先生', 'xiānsheng', 'господин; муж', 'Mr., sir'],
        ['开', 'kāi', 'открывать; вести (машину)', 'to drive'],
        ['车', 'chē', 'машина, транспорт', 'car, vehicle'],
        ['回来', 'huílái', 'вернуться', 'to come back'],
        ['分钟', 'fēnzhōng', 'минута', 'minute'],
        ['后', 'hòu', 'после, позже', 'after, afterwards, later'],
        ['张', 'Zhāng', 'Чжан (фамилия)', 'Zhang, a Chinese family name'],
      ],
      ex: [
        choice(l('Как сказать «Через 40 минут»?', 'How do you say "after 40 minutes"?'), ['40分钟后', '后40分钟', '40后分钟'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['看见', l('увидеть', 'to see')], ['开车', l('вести машину', 'to drive')], ['回来', l('вернуться', 'to come back')], ['先生', l('господин', 'Mr.')]]),
        tf(l('В тексте 2 господин Чжан вернётся через 40 минут.', 'In text 2 Mr. Zhang will be back in 40 minutes.'), true),
      ],
    },
    {
      scene: l('У входа в магазин', 'Outside a store'),
      audio: '14-3',
      lines: [
        ['A', '王方的衣服太漂亮了！', 'Wáng Fāng de yīfu tài piàoliang le!', 'Одежда Ван Фан такая красивая!', "Wang Fang's dress is so pretty!"],
        ['B', '是啊，她买了不少衣服。', 'Shì a, tā mǎile bùshǎo yīfu.', 'Да, она купила немало одежды.', 'Yes. She has bought quite a few clothes.'],
        ['A', '你买什么了？', 'Nǐ mǎi shénme le?', 'А ты что купила?', 'What did you buy?'],
        ['B', '我没买，这些都是王方的东西。', 'Wǒ méi mǎi, zhèxiē dōu shì Wáng Fāng de dōngxi.', 'Я ничего не купила, это всё вещи Ван Фан.', 'I bought nothing. All these are Wang Fang’s stuff.'],
      ],
      words: [
        ['衣服', 'yīfu', 'одежда', 'clothes'],
        ['漂亮', 'piàoliang', 'красивый', 'beautiful, pretty'],
        ['啊', 'a', '(частица подтверждения, эмоции)', 'a modal particle for confirmation'],
        ['少', 'shǎo', 'мало', 'little, few'],
        ['不少', 'bùshǎo', 'немало, довольно много', 'quite a few, many'],
        ['这些', 'zhèxiē', 'эти', 'these'],
        ['都', 'dōu', 'все, оба', 'both, all'],
      ],
      ex: [
        choice(l('Что значит «不少»?', 'What does "不少" mean?'), ['немало', 'очень мало', 'нисколько'], 0),
        cloze('这些___是王方的东西。', l('Всё это вещи Ван Фан.', "All these are Wang Fang's things."), ['都', '吗', '不'], 0),
        choice(l('Как сказать «Я ничего не купила»?', 'How do you say "I bought nothing"?'), ['我没买。', '我不买了。', '我买没了。'], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · «了» — действие совершено', 'Note 1 · 了 — a completed action'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**了** в конце предложения (или после глагола) показывает, что действие **произошло, завершено**: 我去商店了。 他去学开车了。 你买什么了？ Если после глагола идёт дополнение, перед ним обычно стоит определение (число, прилагательное): 她买了**一点儿**苹果。',
            '**了** at the end of a sentence (or after the verb) shows the action **has happened**: 我去商店了。 他去学开车了。 你买什么了？ If the verb has an object, a modifier usually stands before it (a number, an adjective): 她买了**一点儿**苹果。',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Сказуемое', 'Predicate'), '了'],
          rows: [['我', '去商店', '了。'], ['他', '去学开车', '了。'], ['你', '买什么', '了？']],
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), l('Глагол', 'Verb'), '了', l('Определение', 'Modifier'), l('Дополнение', 'Object')],
          rows: [['她', '买', '了', '一点儿', '苹果。'], ['我', '买', '了', '不少', '衣服。'], ['你', '看见', '了', '几个', '人？']],
        },
        {
          type: 'p',
          text: l(
            '**Отрицание**: **没 + глагол** (без 了): 她没去商店。 我没买。 我没看见张先生。',
            '**The negative**: **没 + verb** (without 了): 她没去商店。 我没买。 我没看见张先生。',
          ),
        },
      ],
      ex: [
        choice(l('Как сказать «Я ходил в магазин»?', 'How do you say "I went to the shop"?'), ['我去商店了。', '我去了商店不。', '我没去商店了。'], 0),
        choice(l('Как сказать «Я не видел господина Чжана»?', 'How do you say "I did not see Mr. Zhang"?'), ['我没看见张先生。', '我不看见了张先生。', '我看见没张先生。'], 0),
        build(l('Собери фразу: «Она купила немало одежды»', 'Build: "She bought quite a lot of clothes"'), ['她', '买了', '不少', '衣服'], ['没']),
      ],
    },
    {
      title: l('Заметка 2 · Существительное «后»', 'Note 2 · The noun 后'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**后** после слова времени — «после, через»: 五点后 (после пяти), 40分钟后 (через 40 минут), 星期三后 (после среды). 你什么时候回家？ — 五点后。',
            '**后** after a time word means "after, in": 五点后 (after five), 40分钟后 (in 40 minutes), 星期三后 (after Wednesday). 你什么时候回家？ — 五点后。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你几点去工作？ — 八点后。', tr: l('Во сколько ты идёшь на работу? — После восьми.', 'What time do you go to work? — After eight.') },
            { ko: '你什么时候回家？ — 五点后。', tr: l('Когда ты идёшь домой? — После пяти.', 'When do you go home? — After five.') },
            { ko: '他什么时候能回来？ — 40分钟后回来。', tr: l('Когда он вернётся? — Через 40 минут.', 'When can he come back? — In 40 minutes.') },
          ],
        },
      ],
      ex: [choice(l('Как сказать «после пяти»?', 'How do you say "after five"?'), ['五点后', '后五点', '五后点'], 0)],
    },
    {
      title: l('Заметка 3 · Модальная частица «啊»', 'Note 3 · The modal particle 啊'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**啊** в конце повествовательного предложения добавляет **эмоцию, подтверждение**: 你是王小姐吗？ — 是啊。 你想去吃中国菜吗？ — 好啊。 В речи 啊 может менять звучание в зависимости от предыдущего слога (ya, wa, na…).',
            '**啊** at the end of a statement adds **feeling or confirmation**: 你是王小姐吗？ — 是啊。 你想去吃中国菜吗？ — 好啊。 In speech 啊 changes its sound with the preceding syllable (ya, wa, na…).',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '你是王小姐吗？ — 是啊。', tr: l('Вы госпожа Ван? — Да.', 'Are you Miss Wang? — Yes.') },
            { ko: '你想去吃中国菜吗？ — 好啊。', tr: l('Хочешь пойти поесть китайскую еду? — Конечно.', 'Do you want to go eat Chinese food? — Sure.') },
            { ko: '王方的衣服太漂亮了！ — 是啊，她买了不少衣服。', tr: l('Одежда Ван Фан такая красивая! — Да, она купила немало.', "Wang Fang's clothes are so pretty! — Yes, she bought quite a few.") },
          ],
        },
      ],
      ex: [choice(l('Что добавляет «啊» в конце фразы?', 'What does 啊 add at the end of a sentence?'), ['эмоцию, подтверждение', 'вопрос', 'отрицание'], 0)],
    },
    {
      title: l('Заметка 4 · Наречие «都»', 'Note 4 · The adverb 都'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**都** — «все, оба». То, что охватывается, ставится **перед 都**: 我们都是中国人。 他们都喜欢喝茶。 这些都是王方的东西。',
            '**都** means "both, all". What it covers comes **before 都**: 我们都是中国人。 他们都喜欢喝茶。 这些都是王方的东西。',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '我们都是中国人。', tr: l('Мы все китайцы.', 'We are all Chinese.') },
            { ko: '他们都喜欢喝茶。', tr: l('Они все любят чай.', 'They all like drinking tea.') },
            { ko: '这些都是王方的东西。', tr: l('Это всё вещи Ван Фан.', "These are all Wang Fang's things.") },
          ],
        },
      ],
      ex: [
        build(l('Собери фразу: «Они все любят пить чай»', 'Build: "They all like drinking tea"'), ['他们', '都', '喜欢', '喝茶'], ['也']),
        choice(l('Где стоит «都»?', 'Where does 都 go?'), ['перед глаголом, после того, что охватывает', 'в конце предложения', 'в начале предложения'], 0),
      ],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '昨天上午她去哪儿了？', tr: l('Zuótiān shàngwǔ tā qù nǎr le? — Куда она ходила вчера утром?', 'Where did she go yesterday morning?') },
            { ko: '她买什么了？', tr: l('Что она купила?', 'What did she buy?') },
            { ko: '张先生什么时候能回来？', tr: l('Когда вернётся господин Чжан?', 'When can Mr. Zhang come back?') },
            { ko: '王方买什么了？', tr: l('Что купила Ван Фан?', 'What did Wang Fang buy?') },
            { ko: '王方的朋友买什么了？', tr: l('Что купила подруга Ван Фан?', "What did Wang Fang's friend buy?") },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 妈妈去商店买了＿＿。 / 她下午去学＿＿了。 / 桌子上＿＿是张先生的东西。 / 丽丽买了＿＿衣服。', 'Describing pictures: 妈妈去商店买了＿＿。 / 她下午去学＿＿了。 / 桌子上＿＿是张先生的东西。 / 丽丽买了＿＿衣服。'),
        },
      ],
      ex: [choice(l('Что значит «这些»?', 'What does "这些" mean?'), ['эти', 'тот', 'сколько'], 0)],
    },
    {
      title: l('Пиньинь: трёхсложные слова, начинающиеся с 3-го тона', 'Pinyin: three-syllable words starting with a third tone'),
      blocks: [
        {
          type: 'p',
          text: l(
            'Трёхсложные слова: **3-й тон + …**: 3+1+1 (xǐyījī — стиральная машина), 3+1+4 (huǒchē piào — билет на поезд), 3+3+3 (Mǐlǎoshǔ — Микки-Маус), 3+4+4 (dǎ diànhuà — звонить), 3+4+2 (pǎobù xié — кроссовки).',
            'Three-syllable words: **3rd tone + …**: 3+1+1 (xǐyījī — washing machine), 3+1+4 (huǒchē piào — train ticket), 3+3+3 (Mǐlǎoshǔ — Mickey Mouse), 3+4+4 (dǎ diànhuà — to make a phone call), 3+4+2 (pǎobù xié — running shoes).',
          ),
        },
        { type: 'audio', src: tbAudio('14-4'), title: l('Запись 14-4: трёхсложные слова (3)', 'Track 14-4: three-syllable words (3)') },
        {
          type: 'table',
          head: [l('Схема', 'Pattern'), l('Слово', 'Word'), l('Значение', 'Meaning')],
          rows: [
            ['3+1+1', 'xǐyījī', l('стиральная машина', 'washing machine')], ['3+1+2', 'pǔtōng rén', l('обычные люди', 'common people')], ['3+1+3', 'zǒngjīnglǐ', l('генеральный директор', 'general manager')], ['3+1+4', 'huǒchē piào', l('билет на поезд', 'train ticket')],
            ['3+2+1', 'shǐxuéjiā', l('историк', 'historian')], ['3+2+4', 'měiróngyuàn', l('салон красоты', 'beauty salon')], ['3+3+3', 'Mǐlǎoshǔ', l('Микки-Маус', 'Mickey Mouse')], ['3+4+4', 'dǎ diànhuà', l('звонить', 'to make a phone call')],
          ],
        },
      ],
      ex: [
        listen('huǒchē piào', [l('Билет на поезд', 'Train ticket'), l('Салон красоты', 'Beauty salon'), l('Стиральная машина', 'Washing machine')], 0),
        listen('dǎ diànhuà', [l('Звонить по телефону', 'To make a phone call'), l('Смотреть телевизор', 'To watch TV'), l('Покупать вещи', 'To buy things')], 0),
      ],
    },
    {
      title: l('Иероглифы: 开, 车, 回 и радикалы 月, 扌', 'Characters: 开, 车, 回 and the radicals 月, 扌'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '开', tr: l('kāi — открывать; вести (машину)', 'kāi — to open; to drive') },
            { ko: '车', tr: l('chē — машина, повозка', 'chē — car, vehicle') },
            { ko: '回', tr: l('huí — вернуться', 'huí — to return') },
          ],
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['月', l('«плоть»: тело, части тела', 'flesh: the human body'), '服 fú, 胖 pàng'], ['扌', l('«рука»: действия руками', 'hand: actions with the hand'), '打 dǎ, 找 zhǎo']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['开', l('открывать', 'to open')], ['车', l('машина', 'car')], ['回', l('вернуться', 'to return')], ['打', l('бить; звонить', 'to hit; to call')]]),
        choice(l('Какой радикал связан с действиями руками?', 'Which radical relates to hand actions?'), ['扌', '月', '女'], 0),
      ],
    },
    {
      title: l('Применение: что ты купил?', 'Application: what did you buy?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '你去商店买什么了？', py: 'Nǐ qù shāngdiàn mǎi shénme le?', tr: l('Что ты купил в магазине?', 'What did you buy in the shop?') },
            { who: 'B', ko: '我买了……', py: 'Wǒ mǎile……', tr: l('Я купил …', 'I bought …') },
            { who: 'A', ko: '星期一上午你做什么了？', py: 'Xīngqī yī shàngwǔ nǐ zuò shénme le?', tr: l('Что ты делал в понедельник утром?', 'What did you do on Monday morning?') },
            { who: 'B', ko: '我去电影院了。我看了一个中国电影。', py: 'Wǒ qù diànyǐngyuàn le. Wǒ kànle yí ge Zhōngguó diànyǐng.', tr: l('Я ходил в кино. Посмотрел один китайский фильм.', 'I went to the cinema. I watched a Chinese movie.') },
          ],
        },
        {
          type: 'p',
          text: l('Слова для картинок: 苹果 píngguǒ, 衣服 yīfu, 杯子 bēizi, 桌子 zhuōzi, 书 shū.', 'Words for the pictures: 苹果 píngguǒ, 衣服 yīfu, 杯子 bēizi, 桌子 zhuōzi, 书 shū.'),
        },
      ],
      ex: [choice(l('Как сказать «Я посмотрел один китайский фильм»?', 'How do you say "I watched a Chinese movie"?'), ['我看了一个中国电影。', '我看一个了中国电影。', '我了看一个中国电影。'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «东西»?', 'What does "东西" mean?'), ['вещь', 'восток', 'магазин'], 0),
    choice(l('Что значит «漂亮»?', 'What does "漂亮" mean?'), ['красивый', 'вкусный', 'жаркий'], 0),
    choice(l('Что значит «都»?', 'What does "都" mean?'), ['все, оба', 'тоже', 'только'], 0),
    choice(l('Как сказать «Я ходил в магазин»?', 'How do you say "I went to the shop"?'), ['我去商店了。', '我去了商店不。', '我没去商店了。'], 0),
    choice(l('Как сказать «Я не купил»?', 'How do you say "I did not buy"?'), ['我没买。', '我不买了。', '我买没了。'], 0),
    choice(l('Как сказать «Через 40 минут»?', 'How do you say "in 40 minutes"?'), ['40分钟后', '后40分钟', '40后分钟'], 0),
    cloze('你买什么___？', l('Что ты купил?', 'What did you buy?'), ['了', '吗', '呢'], 0),
    cloze('我们___是中国人。', l('Мы все китайцы.', 'We are all Chinese.'), ['都', '也', '吗'], 0),
    listen('她买了不少衣服', [l('Она купила немало одежды', 'She bought quite a few clothes'), l('Она не купила одежду', "She didn't buy clothes"), l('Она хочет купить одежду', 'She wants to buy clothes')], 0),
    listen('他去学开车了', [l('Он пошёл учиться водить', 'He went to learn to drive'), l('Он купил машину', 'He bought a car'), l('Он вернулся', 'He came back')], 0),
    listen('你看见张先生了吗', [l('Ты видел господина Чжана?', 'Have you seen Mr. Zhang?'), l('Где господин Чжан?', 'Where is Mr. Zhang?'), l('Кто господин Чжан?', 'Who is Mr. Zhang?')], 0),
    build(l('Собери фразу: «Я купил яблоки»', 'Build: "I bought apples"'), ['我', '买了', '苹果'], ['没']),
    build(l('Собери фразу: «Они все любят чай»', 'Build: "They all like tea"'), ['他们', '都', '喜欢', '茶'], ['没']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['看见', l('увидеть', 'to see')], ['回来', l('вернуться', 'to come back')], ['衣服', l('одежда', 'clothes')], ['苹果', l('яблоко', 'apple')]]),
    tf(l('Отрицание «了» — «没», и «了» убирают.', 'The negative of 了 uses 没 and 了 is dropped.'), true),
    tf(l('«啊» в конце фразы делает её вопросом.', '啊 at the end makes a sentence a question.'), false),
    choice(l('Какой радикал связан с действиями руками?', 'Which radical relates to hand actions?'), ['扌', '月', '女'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['开', l('открывать', 'to open')], ['车', l('машина', 'car')], ['回', l('вернуться', 'to return')], ['后', l('после', 'after')]]),
  ],
};
