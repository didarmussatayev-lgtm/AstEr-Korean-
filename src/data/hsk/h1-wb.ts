/**
 * HSK 1 workbook (练习册), listening part: the recordings wb-NN-1 / wb-NN-2 with their scripts (from the book's answer key).
 * p2 — Part 2: short dialogues; p3 — Part 3: a sentence read aloud and a question about it.
 */
export type WbLine = [who: 'A' | 'B', zh: string, ru: string, en: string];
export interface WbQ {
  zh: string;
  ru: string;
  en: string;
  q: [ru: string, en: string];
  /** correct answer first, then two wrong ones: [ru, en] each */
  a: [[string, string], [string, string], [string, string]];
}
export interface WbLesson {
  p2: WbLine[][];
  p3: WbQ[];
}

export const wb1: Record<number, WbLesson> = {
  3: {
    p2: [
      [['A', '你是学生吗？', 'Ты студент?', 'Are you a student?'], ['B', '不是，我是老师。', 'Нет, я учитель.', "No, I'm a teacher."]],
      [['A', '你是中国学生吗？', 'Ты китайский студент?', 'Are you a Chinese student?'], ['B', '不是，我是美国学生。', 'Нет, я американский студент.', "No, I'm an American student."]],
      [['A', '您好，您是美国人吗？', 'Здравствуйте, вы американец?', 'Hello, are you American?'], ['B', '是，我是美国人。', 'Да, я американец.', 'Yes, I am.']],
      [['A', '老师，您叫什么名字？', 'Учитель, как вас зовут?', "Teacher, what's your name?"], ['B', '我叫李月。', 'Меня зовут Ли Юэ.', 'My name is Li Yue.']],
    ],
    p3: [
      { zh: '我叫李月，我是老师。', ru: 'Меня зовут Ли Юэ, я учитель.', en: "My name is Li Yue, I'm a teacher.", q: ['Как её зовут?', "What's her name?"], a: [['Ли Юэ', 'Li Yue'], ['Ван Юэ', 'Wang Yue'], ['Лю Юэ', 'Liu Yue']] },
      { zh: '大卫是美国人，他是学生。', ru: 'Давид американец, он студент.', en: 'David is American, he is a student.', q: ['Давид китаец?', 'Is David Chinese?'], a: [['Нет', 'No'], ['Да', 'Yes'], ['Неизвестно', "Don't know"]] },
      { zh: '他叫王心，他是中国人。', ru: 'Его зовут Ван Синь, он китаец.', en: 'His name is Wang Xin, he is Chinese.', q: ['Он из какой страны?', 'Where is he from?'], a: [['Китай', 'China'], ['Япония', 'Japan'], ['США', 'USA']] },
      { zh: '我叫马丁，我是美国人，我是学生。', ru: 'Меня зовут Мартин, я американец, я студент.', en: "My name is Martin, I'm American, I'm a student.", q: ['Из какой страны Мартин?', 'Where is Martin from?'], a: [['США', 'USA'], ['Китай', 'China'], ['Япония', 'Japan']] },
    ],
  },
  4: {
    p2: [
      [['A', '他是谁？', 'Кто он?', 'Who is he?'], ['B', '他是我的汉语老师。', 'Он мой учитель китайского.', 'He is my Chinese teacher.']],
      [['A', '他叫什么名字？', 'Как его зовут?', "What's his name?"], ['B', '他叫大卫，他是美国人。', 'Его зовут Давид, он американец.', "His name is David, he's American."]],
      [['A', '她是哪国人？', 'Она из какой страны?', 'Where is she from?'], ['B', '她是中国人。', 'Она китаянка.', 'She is Chinese.']],
      [['A', '她是谁？', 'Кто она?', 'Who is she?'], ['B', '她是我同学，她叫玛丽。', 'Она моя одноклассница, её зовут Мэри.', 'She is my classmate, her name is Mary.']],
    ],
    p3: [
      { zh: '他叫李朋，他是中国人。', ru: 'Его зовут Ли Пэн, он китаец.', en: 'His name is Li Peng, he is Chinese.', q: ['Он из какой страны?', 'Where is he from?'], a: [['Китай', 'China'], ['США', 'USA'], ['Япония', 'Japan']] },
      { zh: '她是中国人，她是我的汉语老师。', ru: 'Она китаянка, она мой учитель китайского.', en: 'She is Chinese, she is my Chinese teacher.', q: ['Кто она?', 'Who is she?'], a: [['Учитель китайского', 'A Chinese teacher'], ['Одноклассница', 'A classmate'], ['Подруга', 'A friend']] },
      { zh: '她叫安妮，她不是我同学，她是我朋友。', ru: 'Её зовут Энни, она не моя одноклассница, а подруга.', en: "Her name is Annie, she is not my classmate, she is my friend.", q: ['Кто она?', 'Who is she?'], a: [['Подруга', 'A friend'], ['Одноклассница', 'A classmate'], ['Учитель', 'A teacher']] },
      { zh: '她叫李心，是我的中国朋友。', ru: 'Её зовут Ли Синь, она моя китайская подруга.', en: 'Her name is Li Xin, she is my Chinese friend.', q: ['Как её зовут?', "What's her name?"], a: [['Ли Синь', 'Li Xin'], ['Ли Юэ', 'Li Yue'], ['Лю Синь', 'Liu Xin']] },
    ],
  },
  5: {
    p2: [
      [['A', '你女儿今年几岁了？', 'Сколько лет твоей дочери?', 'How old is your daughter this year?'], ['B', '她今年5岁了。', 'Ей пять лет.', 'She is five.']],
      [['A', '你们的汉语老师今年多大了？', 'Сколько лет вашему учителю китайского?', 'How old is your Chinese teacher?'], ['B', '她今年33岁了。', 'Ей тридцать три.', 'She is 33.']],
      [['A', '你家有几口人？', 'Сколько человек в твоей семье?', 'How many people are in your family?'], ['B', '我家有6口人。', 'В моей семье шесть человек.', 'There are six.']],
      [['A', '您今年多大了？', 'Сколько вам лет?', 'How old are you?'], ['B', '我今年80岁了。', 'Мне восемьдесят.', "I'm 80."]],
    ],
    p3: [
      { zh: '李老师的女儿今年4岁了。', ru: 'Дочери учителя Ли в этом году четыре года.', en: "Teacher Li's daughter is four.", q: ['Кому четыре года?', 'Who is four?'], a: [['Дочери учителя Ли', "Teacher Li's daughter"], ['Учителю Ли', 'Teacher Li'], ['Сыну Ли', "Li's son"]] },
      { zh: '他是我的汉语老师，他今年45岁。', ru: 'Он мой учитель китайского, ему сорок пять.', en: 'He is my Chinese teacher, he is 45.', q: ['Сколько лет учителю?', 'How old is the teacher?'], a: [['45', '45'], ['35', '35'], ['54', '54']] },
      { zh: '他是我的中国朋友，他家有3口人。', ru: 'Он мой китайский друг, в его семье три человека.', en: 'He is my Chinese friend, there are three people in his family.', q: ['У кого в семье три человека?', 'Whose family has three people?'], a: [['У китайского друга', "The Chinese friend's"], ['У меня', 'Mine'], ['У учителя', "The teacher's"]] },
      { zh: '他叫大卫，他是美国学生，他今年22岁。', ru: 'Его зовут Давид, он американский студент, ему двадцать два.', en: 'His name is David, he is an American student, he is 22.', q: ['Сколько лет Давиду?', 'How old is David?'], a: [['22', '22'], ['12', '12'], ['32', '32']] },
    ],
  },
  6: {
    p2: [
      [['A', '你们家谁会说汉语？', 'Кто в вашей семье говорит по-китайски?', 'Who in your family can speak Chinese?'], ['B', '我妈妈会说汉语。', 'Моя мама.', 'My mother can.']],
      [['A', '你会做中国菜吗？', 'Ты умеешь готовить китайские блюда?', 'Can you cook Chinese food?'], ['B', '我不会做，我的好朋友会做。', 'Не умею, мой хороший друг умеет.', "I can't, my good friend can."]],
      [['A', '这个汉字怎么写？', 'Как пишется этот иероглиф?', 'How do you write this character?'], ['B', '对不起，我会读，不会写。', 'Простите, я умею читать, но не писать.', "Sorry, I can read it, but I can't write it."]],
      [['A', '中国菜好吃吗？', 'Китайская еда вкусная?', 'Is Chinese food delicious?'], ['B', '中国菜很好吃。', 'Очень вкусная.', 'Chinese food is very tasty.']],
    ],
    p3: [
      { zh: '我会做中国菜，中国菜很好吃。', ru: 'Я умею готовить китайские блюда, они очень вкусные.', en: 'I can cook Chinese food, it is very tasty.', q: ['Что он умеет делать?', 'What can he do?'], a: [['Готовить китайские блюда', 'Cook Chinese food'], ['Писать иероглифы', 'Write characters'], ['Говорить по-китайски', 'Speak Chinese']] },
      { zh: '我的汉语名字是李朋，我会写我的汉语名字。', ru: 'Моё китайское имя — Ли Пэн, я умею писать своё имя.', en: 'My Chinese name is Li Peng, I can write my Chinese name.', q: ['Каково его китайское имя?', "What's his Chinese name?"], a: [['Ли Пэн', 'Li Peng'], ['Ли Юэ', 'Li Yue'], ['Лю Пэн', 'Liu Peng']] },
      { zh: '我的好朋友是中国人，他会说汉语。', ru: 'Мой хороший друг китаец, он говорит по-китайски.', en: 'My good friend is Chinese, he can speak Chinese.', q: ['Что умеет его друг?', 'What can his friend do?'], a: [['Говорить по-китайски', 'Speak Chinese'], ['Писать иероглифы', 'Write characters'], ['Готовить', 'Cook']] },
      { zh: '我妈妈不会写汉字，我会写汉字。', ru: 'Моя мама не умеет писать иероглифы, а я умею.', en: "My mother can't write characters, I can.", q: ['Кто умеет писать иероглифы?', 'Who can write characters?'], a: [['Я', 'I can'], ['Мама', 'Mother'], ['Оба', 'Both']] },
    ],
  },
  7: {
    p2: [
      [['A', '今天是几月几号？', 'Какое сегодня число?', "What's the date today?"], ['B', '今天是9月12号。', 'Сегодня 12 сентября.', "It's September 12th."]],
      [['A', '明天你做什么？', 'Что ты делаешь завтра?', 'What are you doing tomorrow?'], ['B', '明天我去学校看书。', 'Завтра иду в школу читать.', "I'm going to school to read."]],
      [['A', '31号是星期几？', 'Каким днём недели будет 31-е?', 'What day is the 31st?'], ['B', '31号是星期一。', '31-е — понедельник.', 'The 31st is Monday.']],
      [['A', '明天是星期六，你做什么？', 'Завтра суббота, что будешь делать?', "Tomorrow is Saturday, what will you do?"], ['B', '明天我去中国朋友家吃中国菜。', 'Пойду к китайскому другу есть китайскую еду.', "I'll go to my Chinese friend's home to eat Chinese food."]],
    ],
    p3: [
      { zh: '明天是3月19号，星期三。', ru: 'Завтра 19 марта, среда.', en: 'Tomorrow is March 19th, Wednesday.', q: ['Какой завтра день недели?', 'What day is tomorrow?'], a: [['Среда', 'Wednesday'], ['Четверг', 'Thursday'], ['Вторник', 'Tuesday']] },
      { zh: '昨天是8月20号。', ru: 'Вчера было 20 августа.', en: 'Yesterday was August 20th.', q: ['Какое сегодня число?', "What's the date today?"], a: [['21 августа', 'August 21st'], ['20 августа', 'August 20th'], ['19 августа', 'August 19th']] },
      { zh: '妈妈的生日是1月22号。', ru: 'День рождения мамы 22 января.', en: "Mum's birthday is January 22nd.", q: ['Когда день рождения мамы?', "When is Mum's birthday?"], a: [['22 января', 'January 22nd'], ['2 января', 'January 2nd'], ['22 февраля', 'February 22nd']] },
      { zh: '我朋友会做中国菜，明天我去他家吃中国菜。', ru: 'Мой друг умеет готовить китайские блюда, завтра я иду к нему есть.', en: 'My friend can cook Chinese food, tomorrow I go to his home to eat it.', q: ['Что он делает завтра?', 'What does he do tomorrow?'], a: [['Идёт есть китайскую еду к другу', "Goes to a friend's to eat Chinese food"], ['Готовит дома', 'Cooks at home'], ['Идёт в школу', 'Goes to school']] },
    ],
  },
  8: {
    p2: [
      [['A', '你想吃米饭吗？', 'Хочешь риса?', 'Would you like some rice?'], ['B', '好。', 'Хорошо.', 'OK.']],
      [['A', '明天你想吃什么？', 'Что хочешь есть завтра?', 'What do you want to eat tomorrow?'], ['B', '我想吃中国菜。', 'Хочу китайскую еду.', 'I want to eat Chinese food.']],
      [['A', '请问，这个杯子多少钱？', 'Скажите, сколько стоит эта чашка?', 'Excuse me, how much is this cup?'], ['B', '38块。', '38 юаней.', '38 yuan.']],
      [['A', '你朋友家有几口人？', 'Сколько человек в семье твоего друга?', "How many people are in your friend's family?"], ['B', '他家有四口人。', 'Четыре человека.', 'Four people.']],
    ],
    p3: [
      { zh: '明天他想去商店买一个杯子。', ru: 'Завтра он хочет сходить в магазин купить чашку.', en: 'Tomorrow he wants to go to the shop to buy a cup.', q: ['Что он хочет купить?', 'What does he want to buy?'], a: [['Чашку', 'A cup'], ['Книгу', 'A book'], ['Одежду', 'Clothes']] },
      { zh: '我想喝茶。你呢？', ru: 'Я хочу чаю. А ты?', en: 'I want some tea. And you?', q: ['Что он хочет выпить?', 'What does he want to drink?'], a: [['Чай', 'Tea'], ['Воду', 'Water'], ['Кофе', 'Coffee']] },
      { zh: '大卫今天下午去中国朋友家喝茶。', ru: 'Давид сегодня после обеда идёт к китайскому другу пить чай.', en: "David goes to his Chinese friend's home for tea this afternoon.", q: ['Куда идёт Давид после обеда?', 'Where does David go this afternoon?'], a: [['К китайскому другу', "To a Chinese friend's home"], ['В магазин', 'To a shop'], ['В школу', 'To school']] },
      { zh: '这个菜38块，那个菜49块。', ru: 'Это блюдо 38 юаней, то — 49.', en: 'This dish is 38 yuan, that one is 49 yuan.', q: ['Сколько стоит то блюдо?', 'How much is that dish?'], a: [['49 юаней', '49 yuan'], ['38 юаней', '38 yuan'], ['94 юаня', '94 yuan']] },
    ],
  },
  9: {
    p2: [
      [['A', '我的猫呢？', 'А где моя кошка?', 'Where is my cat?'], ['B', '在椅子下面。', 'Под стулом.', 'Under the chair.']],
      [['A', '你妈妈是医生吗？', 'Твоя мама врач?', 'Is your mother a doctor?'], ['B', '不是，我妈妈是老师，她在学校工作。', 'Нет, мама учитель, работает в школе.', 'No, she is a teacher and works in a school.']],
      [['A', '我的狗在哪儿？', 'Где моя собака?', 'Where is my dog?'], ['B', '在椅子上面。', 'На стуле.', 'On the chair.']],
      [['A', '你朋友在哪儿工作？', 'Где работает твой друг?', 'Where does your friend work?'], ['B', '她是医生，在医院工作。', 'Она врач, работает в больнице.', 'She is a doctor and works in a hospital.']],
    ],
    p3: [
      { zh: '这是我的小猫，在椅子下面。', ru: 'Это мой котёнок, он под стулом.', en: 'This is my kitty, under the chair.', q: ['Где его кошка?', 'Where is his cat?'], a: [['Под стулом', 'Under the chair'], ['На стуле', 'On the chair'], ['На столе', 'On the table']] },
      { zh: '他儿子叫李朋，在商店工作。', ru: 'Его сына зовут Ли Пэн, он работает в магазине.', en: 'His son is Li Peng and works in a shop.', q: ['Где работает его сын?', 'Where does his son work?'], a: [['В магазине', 'In a shop'], ['В больнице', 'In a hospital'], ['В школе', 'In a school']] },
      { zh: '他爸爸是医生，妈妈不工作。', ru: 'Его папа врач, мама не работает.', en: "His father is a doctor, his mother doesn't work.", q: ['Где работает мама?', 'Where does his mother work?'], a: [['Не работает', "She doesn't work"], ['В больнице', 'In a hospital'], ['В школе', 'In a school']] },
      { zh: '她儿子在中国，她女儿在美国。', ru: 'Её сын в Китае, а дочь в Америке.', en: 'Her son is in China, her daughter is in America.', q: ['Где её дочь?', 'Where is her daughter?'], a: [['В Америке', 'In America'], ['В Китае', 'In China'], ['Дома', 'At home']] },
    ],
  },
  10: {
    p2: [
      [['A', '你的桌子上有什么？', 'Что у тебя на столе?', 'What is on your desk?'], ['B', '我的桌子上有一个电脑。', 'На моём столе компьютер.', 'There is a computer on my desk.']],
      [['A', '你女儿呢？', 'А где твоя дочь?', 'And your daughter?'], ['B', '在那儿，她在桌子下面。', 'Вон там, под столом.', 'Over there, under the table.']],
      [['A', '谁是大卫？', 'Кто из них Давид?', 'Who is David?'], ['B', '我后面的那个人是大卫。', 'Тот, что позади меня.', 'The person behind me.']],
      [['A', '李老师家在后面吗？', 'Дом учителя Ли сзади?', "Is Teacher Li's home behind?"], ['B', '不是，李老师家在前面。', 'Нет, впереди.', 'No, it is in front.']],
    ],
    p3: [
      { zh: '桌子上有一个杯子和一本书。', ru: 'На столе чашка и книга.', en: 'There is a cup and a book on the desk.', q: ['Что на столе?', 'What is on the desk?'], a: [['Чашка и книга', 'A cup and a book'], ['Компьютер и книга', 'A computer and a book'], ['Только чашка', 'Only a cup']] },
      { zh: '我能看看你的书吗？', ru: 'Можно мне посмотреть твою книгу?', en: 'May I take a look at your book?', q: ['Что он хочет сделать?', 'What does he want to do?'], a: [['Посмотреть книгу', 'Look at the book'], ['Купить книгу', 'Buy the book'], ['Написать книгу', 'Write a book']] },
      { zh: '前面那个人是谢朋的同学，他在学校工作。', ru: 'Человек впереди — одноклассник Се Пэна, он работает в школе.', en: "The person in front is Xie Peng's classmate, he works at a school.", q: ['Кто стоит впереди?', 'Who is in front?'], a: [['Одноклассник Се Пэна', "Xie Peng's classmate"], ['Се Пэн', 'Xie Peng'], ['Учитель', 'A teacher']] },
      { zh: '我的小狗在那儿，桌子下面。', ru: 'Моя собака там, под столом.', en: 'My puppy is over there, under the table.', q: ['Что под столом?', 'What is under the table?'], a: [['Собака', 'A dog'], ['Кошка', 'A cat'], ['Стул', 'A chair']] },
    ],
  },
  11: {
    p2: [
      [['A', '现在几点？', 'Который час?', "What's the time now?"], ['B', '现在五点。', 'Пять часов.', "It's five o'clock."]],
      [['A', '你什么时候见李老师？', 'Когда ты встретишься с учителем Ли?', 'When will you see Teacher Li?'], ['B', '我下午一点十分去学校见李老师。', 'В 13:10 пойду в школу.', "I'll go to school at 1:10 pm."]],
      [['A', '我想看电影。', 'Хочу в кино.', 'I want to see a movie.'], ['B', '好啊，下午我有时间，我们一起去。', 'Давай, после обеда у меня есть время, пойдём вместе.', "OK, I'm free this afternoon, let's go together."]],
      [['A', '你星期六工作吗？', 'Ты работаешь в субботу?', 'Do you work on Saturday?'], ['B', '不工作。', 'Нет.', 'No.']],
      [['A', '你什么时候去北京？', 'Когда ты едешь в Пекин?', 'When do you go to Beijing?'], ['B', '9月17号去，住三天。', '17 сентября, на три дня.', 'On September 17th, for three days.']],
    ],
    p3: [
      { zh: '我十点去工作，现在在家。', ru: 'Я иду на работу в десять, сейчас я дома.', en: "I go to work at ten, I'm at home now.", q: ['Во сколько он идёт на работу?', 'When does he go to work?'], a: [['В десять', 'At ten'], ['В девять', 'At nine'], ['В восемь', 'At eight']] },
      { zh: '现在八点，我们九点前去看电影。', ru: 'Сейчас восемь, до девяти идём в кино.', en: "It's eight now, we go to the movie before nine.", q: ['Когда они идут в кино?', 'When do they go to the movie?'], a: [['До девяти', 'Before nine'], ['В восемь', 'At eight'], ['После девяти', 'After nine']] },
      { zh: '我中午十二点不看书。', ru: 'В двенадцать дня я не читаю.', en: "I don't read at noon.", q: ['Он читает в двенадцать?', 'Does he read at twelve?'], a: [['Нет', 'No'], ['Да', 'Yes'], ['Неизвестно', "Don't know"]] },
      { zh: '他在北京住三天，星期五回家。', ru: 'Он пробудет в Пекине три дня и вернётся в пятницу.', en: 'He stays in Beijing for three days and comes home on Friday.', q: ['Когда он вернётся домой?', 'When does he come home?'], a: [['В пятницу', 'On Friday'], ['В среду', 'On Wednesday'], ['В субботу', 'On Saturday']] },
    ],
  },
  12: {
    p2: [
      [['A', '今天天气不好，会下雨吗？', 'Сегодня погода плохая, будет дождь?', "The weather isn't good, will it rain?"], ['B', '下午会下雨。', 'После обеда будет.', "It'll rain in the afternoon."]],
      [['A', '今天天气太热了。', 'Сегодня слишком жарко.', "It's too hot today."], ['B', '是啊，你多喝水。', 'Да, пей больше воды.', 'Yes, drink more water.']],
      [['A', '明天天气很好，你去学校吗？', 'Завтра хорошая погода, пойдёшь в школу?', "The weather's nice tomorrow, will you go to school?"], ['B', '不去，明天我去医院。', 'Нет, завтра иду в больницу.', "No, I'm going to the hospital tomorrow."]],
      [['A', '你身体怎么样？', 'Как твоё здоровье?', 'How is your health?'], ['B', '不太好，不爱吃饭。', 'Не очень, нет аппетита.', 'Not very good, no appetite.']],
      [['A', '大卫今天会来吗？', 'Давид сегодня придёт?', 'Will David come today?'], ['B', '他身体不好，不会来。', 'Он нездоров, не придёт.', "He isn't well, he won't come."]],
    ],
    p3: [
      { zh: '星期五天气很好，星期六会下雨。', ru: 'В пятницу хорошая погода, в субботу будет дождь.', en: 'Friday is fine, Saturday will rain.', q: ['Какая погода в пятницу?', 'How is the weather on Friday?'], a: [['Хорошая', 'Good'], ['Дождь', 'Rain'], ['Холодная', 'Cold']] },
      { zh: '今天太冷了，我不想去了。', ru: 'Сегодня слишком холодно, не хочу идти.', en: "It's too cold today, I don't want to go.", q: ['Какая сегодня погода?', 'How is the weather today?'], a: [['Очень холодно', 'Too cold'], ['Жарко', 'Hot'], ['Дождь', 'Rainy']] },
      { zh: '明天上午不会下雨，下午会下雨。', ru: 'Завтра утром дождя не будет, после обеда будет.', en: "It won't rain tomorrow morning, it will rain in the afternoon.", q: ['Когда завтра будет дождь?', 'When will it rain tomorrow?'], a: [['После обеда', 'In the afternoon'], ['Утром', 'In the morning'], ['Весь день', 'All day']] },
      { zh: '王小姐八点前会来。', ru: 'Госпожа Ван придёт до восьми.', en: 'Miss Wang will come before eight.', q: ['Когда придёт госпожа Ван?', 'When will Miss Wang come?'], a: [['До восьми', 'Before eight'], ['После восьми', 'After eight'], ['В девять', 'At nine']] },
    ],
  },
  13: {
    p2: [
      [['A', '你昨天上午九点在做什么呢？', 'Что ты делал вчера в девять утра?', 'What were you doing at nine yesterday morning?'], ['B', '我在睡觉呢。', 'Спал.', 'I was sleeping.']],
      [['A', '小猫在哪儿？', 'Где котёнок?', 'Where is the kitty?'], ['B', '小猫在椅子上面。', 'На стуле.', 'On the chair.']],
      [['A', '你喜欢做饭吗？', 'Ты любишь готовить?', 'Do you like cooking?'], ['B', '很喜欢，我在学习做中国菜。', 'Очень, я учусь готовить китайские блюда.', "Very much, I'm learning to cook Chinese food."]],
      [['A', '王老师在做什么呢？', 'Что делает учитель Ван?', 'What is Teacher Wang doing?'], ['B', '我和朋友在家看电视呢。', 'Смотрю с другом телевизор дома.', "I'm watching TV with a friend at home."]],
      [['A', '喂，小明在吗？', 'Алло, Сяо Мин дома?', 'Hello, is Xiao Ming there?'], ['B', '他在打电话呢，你是谁？', 'Он разговаривает по телефону, а вы кто?', 'He is on the phone, who are you?']],
    ],
    p3: [
      { zh: '下午我和朋友在家里喝茶。', ru: 'После обеда мы с другом пьём чай дома.', en: 'In the afternoon my friend and I drink tea at home.', q: ['Где они пьют чай?', 'Where do they drink tea?'], a: [['Дома', 'At home'], ['В школе', 'At school'], ['В кафе', 'In a café']] },
      { zh: '今天天气不好，我们在家吃饭吧。', ru: 'Сегодня погода плохая, давайте поедим дома.', en: "The weather isn't good today, let's eat at home.", q: ['Какая сегодня погода?', 'How is the weather today?'], a: [['Плохая', 'Bad'], ['Хорошая', 'Good'], ['Жаркая', 'Hot']] },
      { zh: '我没看电视，我在学习呢。', ru: 'Я не смотрю телевизор, я занимаюсь.', en: "I'm not watching TV, I'm studying.", q: ['Что он делает?', 'What is he doing?'], a: [['Занимается', 'Studying'], ['Смотрит телевизор', 'Watching TV'], ['Спит', 'Sleeping']] },
      { zh: '她没在打电话，她在睡觉呢。', ru: 'Она не говорит по телефону, она спит.', en: "She isn't on the phone, she is sleeping.", q: ['Что она делает?', 'What is she doing?'], a: [['Спит', 'Sleeping'], ['Звонит', 'Calling'], ['Работает', 'Working']] },
    ],
  },
  14: {
    p2: [
      [['A', '昨天上午你去哪儿了？', 'Куда ты ходил вчера утром?', 'Where did you go yesterday morning?'], ['B', '我去学校学汉语了。', 'Ходил в школу учить китайский.', 'I went to school to study Chinese.']],
      [['A', '你去商店买苹果了吗？', 'Ты ходил в магазин за яблоками?', 'Did you go to the shop to buy apples?'], ['B', '没有，我买了不少菜。', 'Нет, я купил много овощей.', 'No, I bought quite a lot of vegetables.']],
      [['A', '你看见张先生了吗？', 'Ты видел господина Чжана?', 'Have you seen Mr. Zhang?'], ['B', '看见了，他开车去医院了。', 'Видел, он поехал на машине в больницу.', 'Yes, he drove to the hospital.']],
      [['A', '这些是谁的衣服？', 'Чья это одежда?', 'Whose clothes are these?'], ['B', '丽丽的，她昨天买了不少衣服。', 'Лили, она вчера купила много одежды.', "Lili's, she bought quite a few clothes yesterday."]],
      [['A', '喂，请问，王小姐回来了吗？', 'Алло, скажите, госпожа Ван вернулась?', 'Hello, has Miss Wang come back?'], ['B', '没有，她一个小时后回来。', 'Нет, вернётся через час.', 'No, she will be back in an hour.']],
    ],
    p3: [
      { zh: '我上午买了不少菜，中午做饭。', ru: 'Утром я купила много овощей, в полдень готовлю.', en: 'I bought plenty of vegetables in the morning and cook at noon.', q: ['Что она делала утром?', 'What did she do in the morning?'], a: [['Купила овощи', 'Bought vegetables'], ['Готовила', 'Cooked'], ['Спала', 'Slept']] },
      { zh: '这些衣服很漂亮，都是张小姐的。', ru: 'Эта одежда очень красивая, вся принадлежит госпоже Чжан.', en: "These clothes are very pretty, they're all Miss Zhang's.", q: ['Чья это одежда?', 'Whose clothes are these?'], a: [['Госпожи Чжан', "Miss Zhang's"], ['Госпожи Ван', "Miss Wang's"], ['Мои', 'Mine']] },
      { zh: '王老师去学校了，她三点后能回来。', ru: 'Учитель Ван ушла в школу, вернётся после трёх.', en: 'Teacher Wang went to school, she can come back after three.', q: ['Когда вернётся учитель Ван?', 'When will Teacher Wang be back?'], a: [['После трёх', 'After three'], ['До трёх', 'Before three'], ['В пять', 'At five']] },
      { zh: '下午我和大卫去学开车了。', ru: 'После обеда мы с Давидом ходили учиться водить.', en: 'In the afternoon David and I went to learn to drive.', q: ['Что делал Давид после обеда?', 'What did David do in the afternoon?'], a: [['Учился водить', 'Learned to drive'], ['Покупал одежду', 'Bought clothes'], ['Работал', 'Worked']] },
      { zh: '我不爱喝水，不爱吃水果。', ru: 'Я не люблю пить воду и не люблю фрукты.', en: "I don't like drinking water or eating fruit.", q: ['Что он не любит?', "What doesn't he like?"], a: [['Воду и фрукты', 'Water and fruit'], ['Рыбу', 'Fish'], ['Чай', 'Tea']] },
    ],
  },
  15: {
    p2: [
      [['A', '你是什么时候来中国的？', 'Когда ты приехал в Китай?', 'When did you come to China?'], ['B', '我是2011年来的，已经两年了。', 'В 2011 году, уже два года.', 'In 2011, two years already.']],
      [['A', '这些苹果是在哪儿买的？', 'Где куплены эти яблоки?', 'Where were these apples bought?'], ['B', '在前面的商店买的。', 'В магазине впереди.', 'In the shop ahead.']],
      [['A', '你爸爸是怎么去商店的？', 'Как твой папа поехал в магазин?', 'How did your father go to the shop?'], ['B', '我们是一起开车去的。', 'Мы поехали вместе на машине.', 'We drove together.']],
      [['A', '李老师睡觉了吗？', 'Учитель Ли уже спит?', 'Is Teacher Li asleep?'], ['B', '睡了，他是五点睡的。', 'Да, лёг в пять.', 'Yes, he went to bed at five.']],
      [['A', '我们怎么去？', 'Как мы поедем?', 'How shall we go?'], ['B', '小王是坐出租车去的，我们也坐出租车吧。', 'Сяо Ван поехал на такси, поедем тоже на такси.', 'Xiao Wang went by taxi, so shall we.']],
    ],
    p3: [
      { zh: '我们是2008年在北京认识的。', ru: 'Мы познакомились в Пекине в 2008 году.', en: 'We met in Beijing in 2008.', q: ['Когда они познакомились?', 'When did they meet?'], a: [['В 2008 году', 'In 2008'], ['В 2018 году', 'In 2018'], ['В 2000 году', 'In 2000']] },
      { zh: '我的衣服都是在美国买的，我喜欢美国的衣服。', ru: 'Вся моя одежда куплена в Америке, мне нравится американская одежда.', en: 'All my clothes were bought in America, I like American clothes.', q: ['Одежду какой страны он любит?', 'Whose clothes does he like?'], a: [['Американскую', 'American'], ['Китайскую', 'Chinese'], ['Японскую', 'Japanese']] },
      { zh: '王老师不是坐出租车去的。', ru: 'Учитель Ван поехал не на такси.', en: 'Teacher Wang did not go by taxi.', q: ['Как поехал учитель Ван?', 'How did Teacher Wang go?'], a: [['Не на такси', 'Not by taxi'], ['На такси', 'By taxi'], ['На самолёте', 'By plane']] },
      { zh: '李老师是八点去学校的，九点前会到。', ru: 'Учитель Ли выехал в школу в восемь, до девяти будет на месте.', en: 'Teacher Li left for school at eight and will arrive before nine.', q: ['Когда учитель Ли поехал в школу?', 'When did Teacher Li leave for school?'], a: [['В восемь', 'At eight'], ['В девять', 'At nine'], ['В семь', 'At seven']] },
      { zh: '张先生是坐飞机来的。', ru: 'Господин Чжан приехал на самолёте.', en: 'Mr. Zhang came by plane.', q: ['Как приехал господин Чжан?', 'How did Mr. Zhang come?'], a: [['На самолёте', 'By plane'], ['На такси', 'By taxi'], ['На машине', 'By car']] },
    ],
  },
};
