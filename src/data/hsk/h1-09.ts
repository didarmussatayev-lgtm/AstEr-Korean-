import { build, choice, cloze, listen, l, match, tf } from './h';
import { tbAudio } from './h1-build';
import type { Spec } from './h1-build';

/** Lesson 9 · 你儿子在哪儿工作 (textbook pp. 64–71): where things and people are, where they work. */
export const spec: Spec = {
  n: 9,
  emoji: '🏥',
  title: l('Где работает твой сын (你儿子在哪儿工作)', 'Where does your son work (你儿子在哪儿工作)'),
  goal: l(
    'Сказать, где кто находится и где работает: глагол и предлог «在», вопрос «哪儿», частица «呢» для вопроса о месте.',
    'Say where someone or something is and where they work: the verb and preposition 在, the question 哪儿, and 呢 for asking about a place.',
  ),
  texts: [
    {
      scene: l('Дома', 'At home'),
      audio: '09-1',
      lines: [
        ['A', '小猫在哪儿？', 'Xiǎo māo zài nǎr?', 'Где котёнок?', 'Where is the kitty?'],
        ['B', '小猫在那儿。', 'Xiǎo māo zài nàr.', 'Вон там.', 'The kitty is over there.'],
        ['A', '小狗在哪儿？', 'Xiǎo gǒu zài nǎr?', 'Где щенок?', 'Where is the puppy?'],
        ['B', '小狗在椅子下面。', 'Xiǎo gǒu zài yǐzi xiàmiàn.', 'Щенок под стулом.', 'The puppy is under the chair.'],
      ],
      words: [
        ['小', 'xiǎo', 'маленький', 'small, little'],
        ['猫', 'māo', 'кошка', 'cat'],
        ['在', 'zài', 'быть (где-то); в, на', 'to be in/on/at'],
        ['那儿', 'nàr', 'там', 'there'],
        ['狗', 'gǒu', 'собака', 'dog'],
        ['椅子', 'yǐzi', 'стул', 'chair'],
        ['下面', 'xiàmiàn', 'под, внизу', 'under, below'],
      ],
      ex: [
        choice(l('Как сказать «Собака под стулом»?', 'How do you say "The dog is under the chair"?'), ['狗在椅子下面。', '狗椅子在下面。', '椅子在狗下面。'], 0),
        match(l('Соедини слово и значение', 'Match the word and its meaning'), [['猫', l('кошка', 'cat')], ['狗', l('собака', 'dog')], ['椅子', l('стул', 'chair')], ['下面', l('под', 'under')]]),
        listen('小猫在哪儿', [l('Где котёнок?', 'Where is the kitty?'), l('Где собака?', 'Where is the dog?'), l('Кто это?', 'Who is it?')], 0),
      ],
    },
    {
      scene: l('На вокзале', 'At the railway station'),
      audio: '09-2',
      lines: [
        ['A', '你在哪儿工作？', 'Nǐ zài nǎr gōngzuò?', 'Где ты работаешь?', 'Where do you work?'],
        ['B', '我在学校工作。', 'Wǒ zài xuéxiào gōngzuò.', 'Я работаю в школе.', 'I work in a school.'],
        ['A', '你儿子在哪儿工作？', 'Nǐ érzi zài nǎr gōngzuò?', 'Где работает твой сын?', 'Where does your son work?'],
        ['B', '我儿子在医院工作，他是医生。', 'Wǒ érzi zài yīyuàn gōngzuò, tā shì yīshēng.', 'Мой сын работает в больнице, он врач.', 'My son works in a hospital. He is a doctor.'],
      ],
      words: [
        ['哪儿', 'nǎr', 'где, куда', 'where'],
        ['工作', 'gōngzuò', 'работать; работа', 'to work; job'],
        ['儿子', 'érzi', 'сын', 'son'],
        ['医院', 'yīyuàn', 'больница', 'hospital'],
        ['医生', 'yīshēng', 'врач', 'doctor'],
      ],
      ex: [
        choice(l('Что значит «医生»?', 'What does "医生" mean?'), ['врач', 'больница', 'учитель'], 0),
        build(l('Собери фразу: «Мой сын работает в школе»', 'Build: "My son works in a school"'), ['我', '儿子', '在', '学校', '工作'], ['吗']),
        tf(l('В тексте 2 сын работает врачом в больнице.', 'In text 2 the son works as a doctor in a hospital.'), true),
      ],
    },
    {
      scene: l('Телефонный разговор', 'On the phone'),
      audio: '09-3',
      lines: [
        ['A', '你爸爸在家吗？', 'Nǐ bàba zài jiā ma?', 'Твой папа дома?', 'Is your father at home?'],
        ['B', '不在家。', 'Bú zài jiā.', 'Нет, его нет дома.', "No, he isn't."],
        ['A', '他在哪儿呢？', 'Tā zài nǎr ne?', 'А где он?', 'Where is he?'],
        ['B', '他在医院。', 'Tā zài yīyuàn.', 'Он в больнице.', 'He is in the hospital.'],
      ],
      words: [['爸爸', 'bàba', 'папа', 'father']],
      ex: [
        choice(l('Как сказать «Папы нет дома»?', 'How do you say "Dad is not at home"?'), ['爸爸不在家。', '爸爸在不家。', '爸爸不是家。'], 0),
        cloze('他在哪儿___？', l('А где он?', 'Where is he?'), ['呢', '吗', '的'], 0),
      ],
    },
  ],
  sections: [
    {
      title: l('Заметка 1 · Глагол «在»', 'Note 1 · The verb 在'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**在** как глагол: **подлежащее + 在 + место** — «находится в…». 我朋友在学校。 我妈妈在家。 小狗在椅子下面。 Отрицание: **不在**.',
            '**在** as a verb: **subject + 在 + place** — "is at…". 我朋友在学校。 我妈妈在家。 小狗在椅子下面。 The negative is **不在**.',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), '在', l('Место', 'Locality')],
          rows: [['我朋友', '在', '学校。'], ['我妈妈', '在', '家。'], ['小狗', '在', '椅子下面。']],
        },
      ],
      ex: [
        choice(l('Как сказать «Моя мама дома»?', 'How do you say "My mum is at home"?'), ['我妈妈在家。', '我妈妈家在。', '我在妈妈家。'], 0),
        build(l('Собери фразу: «Мой друг в школе»', 'Build: "My friend is at school"'), ['我', '朋友', '在', '学校'], ['不']),
      ],
    },
    {
      title: l('Заметка 2 · Вопросительное слово «哪儿»', 'Note 2 · The question word 哪儿'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**哪儿** спрашивает о **месте**, где человек или предмет: 我的杯子在哪儿？ 你的中国朋友在哪儿？ 小猫在哪儿？',
            '**哪儿** asks about **a place** where a person or thing is: 我的杯子在哪儿？ 你的中国朋友在哪儿？ 小猫在哪儿？',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '我的杯子在哪儿？', tr: l('Где моя чашка?', 'Where is my cup?') },
            { ko: '你的中国朋友在哪儿？', tr: l('Где твой китайский друг?', 'Where is your Chinese friend?') },
            { ko: '小猫在哪儿？', tr: l('Где котёнок?', 'Where is the kitty?') },
          ],
        },
      ],
      ex: [choice(l('Какое слово спрашивает «где»?', 'Which word asks "where"?'), ['哪儿', '谁', '什么'], 0)],
    },
    {
      title: l('Заметка 3 · Предлог «在»', 'Note 3 · The preposition 在'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**在** перед словом места — предлог «в, на»: показывает, **где происходит действие**: **подлежащее + 在 + место + глагол**. 我在朋友家喝茶。 他们在学校看书。 我儿子在医院工作。',
            '**在** before a place word is a preposition "in, at": it shows **where an action happens**: **subject + 在 + place + verb**. 我在朋友家喝茶。 他们在学校看书。 我儿子在医院工作。',
          ),
        },
        {
          type: 'table',
          head: [l('Подлежащее', 'Subject'), '在', l('Место', 'Place'), l('Глагол', 'Verb')],
          rows: [['我', '在', '朋友家', '喝茶。'], ['他们', '在', '学校', '看书。'], ['我儿子', '在', '医院', '工作。']],
        },
      ],
      ex: [
        build(l('Собери фразу: «Они читают книги в школе»', 'Build: "They read books at school"'), ['他们', '在', '学校', '看书'], ['去']),
        choice(l('«我在朋友家喝茶» — где пьют чай?', '"我在朋友家喝茶" — where is tea drunk?'), ['у друга дома', 'в школе', 'в больнице'], 0),
      ],
    },
    {
      title: l('Заметка 4 · Вопросительная частица «呢» (2)', 'Note 4 · The interrogative particle 呢 (2)'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**呢** в конце предложения спрашивает о **местонахождении**: 我的小猫呢？ 我的杯子呢？ 他在哪儿呢？ — «А где…?»',
            '**呢** at the end of a sentence asks about **location**: 我的小猫呢？ 我的杯子呢？ 他在哪儿呢？ — "Where is…?"',
          ),
        },
        {
          type: 'examples',
          items: [
            { ko: '我的小猫呢？', tr: l('А где мой котёнок?', 'Where is my kitty?') },
            { ko: '我的杯子呢？', tr: l('А где моя чашка?', 'Where is my cup?') },
            { ko: '他在哪儿呢？', tr: l('А где он?', 'Where is he?') },
          ],
        },
      ],
      ex: [choice(l('Как спросить «А где моя чашка?»', 'How do you ask "Where is my cup?"'), ['我的杯子呢？', '我的杯子吗？', '我的杯子的？'], 0)],
    },
    {
      title: l('Упражнения: ответь на вопросы', 'Exercises: answer the questions'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '小狗在哪儿？', tr: l('Xiǎo gǒu zài nǎr? — Где щенок?', 'Xiǎo gǒu zài nǎr? — Where is the puppy?') },
            { ko: '他在哪儿工作？', tr: l('Где он работает?', 'Where does he work?') },
            { ko: '他儿子在哪儿工作？', tr: l('Где работает его сын?', 'Where does his son work?') },
            { ko: '她爸爸在家吗？', tr: l('Её папа дома?', 'Is her father at home?') },
            { ko: '她爸爸在哪儿呢？', tr: l('А где её папа?', 'Where is her father?') },
          ],
        },
        {
          type: 'p',
          text: l('Описание по картинкам: 小猫在＿＿。 / 小孩儿在＿＿上面。 / 我妈妈是＿＿，她在＿＿工作。 / 我女儿是＿＿，她不在＿＿。', 'Describing pictures: 小猫在＿＿。 / 小孩儿在＿＿上面。 / 我妈妈是＿＿，她在＿＿工作。 / 我女儿是＿＿，她不在＿＿。'),
        },
      ],
      ex: [choice(l('«他在哪儿工作？» — о чём вопрос?', 'What does "他在哪儿工作？" ask?'), ['где он работает', 'кто он', 'сколько ему лет'], 0)],
    },
    {
      title: l('Пиньинь: сочетания тонов (4) — 4-й тон и другие', 'Pinyin: tone collocation (4) — 4th tone + other tones'),
      blocks: [
        {
          type: 'p',
          text: l(
            '**4-й тон + 1-й / 2-й / 3-й / 4-й**. Образцы: miànbāo (面包), miàntiáo (面条), diànnǎo (电脑), diànhuà (电话).',
            '**4th tone + 1st / 2nd / 3rd / 4th**. Models: miànbāo (面包), miàntiáo (面条), diànnǎo (电脑), diànhuà (电话).',
          ),
        },
        { type: 'audio', src: tbAudio('09-4'), title: l('Запись 09-4: сочетания тонов', 'Track 09-4: tone collocations') },
        { type: 'p', text: l('xiàtiān · qùnián · tiào wǔ · shuì jiào · diàndēng · diànchí · diànyǐng · diànshì · chàng gē · fùxí · Hànyǔ · Hànzì · jiànkāng · dìtú · dìtiě · jiàn miàn', 'xiàtiān · qùnián · tiào wǔ · shuì jiào · diàndēng · diànchí · diànyǐng · diànshì · chàng gē · fùxí · Hànyǔ · Hànzì · jiànkāng · dìtú · dìtiě · jiàn miàn') },
      ],
      ex: [
        listen('diànhuà', [l('Телефон', 'Telephone'), l('Компьютер', 'Computer'), l('Хлеб', 'Bread')], 0),
        listen('diànnǎo', [l('Компьютер', 'Computer'), l('Телефон', 'Telephone'), l('Лапша', 'Noodles')], 0),
      ],
    },
    {
      title: l('Иероглифы: 在, 子, 工 и охватывающие знаки', 'Characters: 在, 子, 工 and enclosure structures'),
      blocks: [
        {
          type: 'examples',
          items: [
            { ko: '在', tr: l('zài — быть где-то; в, на', 'zài — to be in/on/at') },
            { ko: '子', tr: l('zǐ — ребёнок; суффикс (儿子, 杯子)', 'zǐ — child; suffix (儿子, 杯子)') },
            { ko: '工', tr: l('gōng — работа (工作)', 'gōng — work (工作)') },
          ],
        },
        {
          type: 'p',
          text: l(
            '**Строение (4)**: **полуохватывающие** знаки: 店, 习, 这, 同, 凶, 医 — часть знака окружает остальные.',
            '**Structure (4)**: **half-enclosure** characters: 店, 习, 这, 同, 凶, 医 — one part encloses the rest.',
          ),
        },
        {
          type: 'table',
          head: [l('Радикал', 'Radical'), l('Значение', 'Meaning'), l('Примеры', 'Examples')],
          rows: [['辶', l('«ходьба» — связано с движением', 'walking radical'), '这 zhè, 送 sòng'], ['门', l('«дверь, комната»', 'door, room'), '问 wèn, 间 jiān']],
        },
      ],
      ex: [
        match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['在', l('быть где-то', 'to be at')], ['工', l('работа', 'work')], ['问', l('спрашивать', 'to ask')], ['这', l('этот', 'this')]]),
        choice(l('Какой радикал связан с дверью?', 'Which radical relates to a door?'), ['门', '辶', '口'], 0),
      ],
    },
    {
      title: l('Применение: где ты работаешь?', 'Application: where do you work?'),
      blocks: [
        {
          type: 'script',
          title: l('Образец диалога', 'A model dialogue'),
          lines: [
            { who: 'A', ko: '你在哪儿工作？', py: 'Nǐ zài nǎr gōngzuò?', tr: l('Где ты работаешь?', 'Where do you work?') },
            { who: 'B', ko: '我在……工作，我是……', py: 'Wǒ zài…… gōngzuò, wǒ shì……', tr: l('Я работаю в …, я …', 'I work at …, I am a …') },
            { who: 'A', ko: '李朋在哪儿工作？', py: 'Lǐ Péng zài nǎr gōngzuò?', tr: l('Где работает Ли Пэн?', 'Where does Li Peng work?') },
            { who: 'B', ko: '他是医生，在医院工作。', py: 'Tā shì yīshēng, zài yīyuàn gōngzuò.', tr: l('Он врач, работает в больнице.', 'He is a doctor and works in a hospital.') },
          ],
        },
        {
          type: 'p',
          text: l('В группе расскажи, кем и где работают твои друзья и одноклассники.', 'In a group tell where and as what your friends and classmates work.'),
        },
      ],
      ex: [choice(l('Как сказать «Он врач, работает в больнице»?', 'How do you say "He is a doctor and works in a hospital"?'), ['他是医生，在医院工作。', '他医生是，工作在医院。', '他在医生，是医院工作。'], 0)],
    },
  ],
  exam: [
    choice(l('Что значит «在»?', 'What does "在" mean?'), ['быть где-то; в, на', 'есть', 'идти'], 0),
    choice(l('Что значит «哪儿»?', 'What does "哪儿" mean?'), ['где, куда', 'кто', 'сколько'], 0),
    choice(l('Что значит «医院»?', 'What does "医院" mean?'), ['больница', 'школа', 'магазин'], 0),
    choice(l('Как сказать «Мой сын работает в больнице»?', 'How do you say "My son works in a hospital"?'), ['我儿子在医院工作。', '我儿子工作在医院。', '我在儿子医院工作。'], 0),
    choice(l('Как спросить «Где работает твой сын?»', 'How do you ask "Where does your son work?"'), ['你儿子在哪儿工作？', '你儿子工作哪儿在？', '你儿子在谁工作？'], 0),
    choice(l('Как сказать «Папы нет дома»?', 'How do you say "Dad is not at home"?'), ['爸爸不在家。', '爸爸在不家。', '爸爸家不在。'], 0),
    cloze('小狗___椅子下面。', l('Собака под стулом.', 'The dog is under the chair.'), ['在', '是', '有'], 0),
    cloze('我的杯子___？', l('А где моя чашка?', 'Where is my cup?'), ['呢', '吗', '的'], 0),
    listen('小狗在椅子下面', [l('Собака под стулом', 'The dog is under the chair'), l('Кошка на стуле', 'The cat is on the chair'), l('Стул у собаки', 'The dog has a chair')], 0),
    listen('我儿子在医院工作', [l('Мой сын работает в больнице', 'My son works in a hospital'), l('Мой сын учится в школе', 'My son studies at school'), l('Мой сын врач', 'My son is a doctor')], 0),
    listen('你爸爸在家吗', [l('Твой папа дома?', 'Is your father at home?'), l('Где твой папа?', 'Where is your father?'), l('Кто твой папа?', 'Who is your father?')], 0),
    build(l('Собери фразу: «Моя мама дома»', 'Build: "My mum is at home"'), ['我', '妈妈', '在', '家'], ['不']),
    build(l('Собери вопрос: «Где работает твой папа?»', 'Build: "Where does your father work?"'), ['你', '爸爸', '在', '哪儿', '工作'], ['吗']),
    match(l('Соедини слово и значение', 'Match the word and its meaning'), [['医生', l('врач', 'doctor')], ['儿子', l('сын', 'son')], ['猫', l('кошка', 'cat')], ['狗', l('собака', 'dog')]]),
    tf(l('«在» может быть и глаголом, и предлогом.', '在 can be both a verb and a preposition.'), true),
    tf(l('Отрицание от «在» — «没在»: нет, «不在».', 'The negative of 在 here is 不在.'), true),
    choice(l('Какой радикал связан с ходьбой?', 'Which radical relates to walking?'), ['辶', '门', '口'], 0),
    match(l('Соедини иероглиф и значение', 'Match the character and its meaning'), [['工', l('работа', 'work')], ['问', l('спрашивать', 'to ask')], ['医', l('врач', 'doctor')], ['小', l('маленький', 'small')]]),
  ],
};
