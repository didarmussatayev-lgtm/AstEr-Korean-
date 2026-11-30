import { l } from '../helpers';
import type { TbLesson } from './tb';

/** HSK 2 student book, lesson 9 */
export const tb2d: Record<number, TbLesson> = {
  9: {
    texts: [
      { scene: l('По телефону', 'On the phone'), track: 1,
        lines: [
          ['A', '你好！请问张欢在吗？', 'Nǐ hǎo! Qǐngwèn Zhāng Huān zài ma?', 'Здравствуйте! Скажите, Чжан Хуань на месте?', 'Hello! May I speak to Zhang Huan?'],
          ['B', '你打错了，我们这儿没有叫张欢的。', 'Nǐ dǎcuò le, wǒmen zhèr méiyǒu jiào Zhāng Huān de.', 'Вы ошиблись номером, у нас нет никого по имени Чжан Хуань.', "You've got the wrong number. There isn't a person called Zhang Huan here."],
          ['A', '对不起。', 'Duìbuqǐ.', 'Простите.', "I'm sorry."],
        ],
        words: [['错', 'cuò', 'неправильный, ошибка', 'wrong, incorrect']] },
      { scene: l('В школе', 'In the school'), track: 2,
        lines: [
          ['A', '您从几岁开始学习跳舞？', 'Nín cóng jǐ suì kāishǐ xuéxí tiào wǔ?', 'С какого возраста вы начали учиться танцевать?', 'At what age did you start to learn dancing?'],
          ['B', '我第一次跳舞是在七岁的时候。', 'Wǒ dì yī cì tiào wǔ shì zài qī suì de shíhou.', 'Впервые я танцевала в семь лет.', 'I was seven when I danced for the first time.'],
          ['A', '我女儿今年也七岁了。我希望她能跟您学跳舞，可以吗？', 'Wǒ nǚ’ér jīnnián yě qī suì le. Wǒ xīwàng tā néng gēn nín xué tiào wǔ, kěyǐ ma?', 'Моей дочери в этом году тоже семь. Я надеюсь, что она сможет учиться у вас танцам, можно?', 'My daughter is seven now. I hope she can learn to dance from you, can she?'],
          ['B', '没问题，非常欢迎。', 'Méi wèntí, fēicháng huānyíng.', 'Без проблем, будем очень рады.', "Sure. It's my pleasure."],
        ],
        words: [['从', 'cóng', 'от, с', 'from'], ['跳舞', 'tiào wǔ', 'танцевать', 'to dance'], ['第一', 'dì yī', 'первый', 'first'], ['希望', 'xīwàng', 'надеяться', 'to hope, to wish'], ['问题', 'wèntí', 'вопрос, проблема', 'question, problem'], ['欢迎', 'huānyíng', 'приветствовать', 'to welcome']] },
      { scene: l('Дома', 'At home'), track: 3,
        lines: [
          ['A', '你知道吗？大卫找到工作了。', 'Nǐ zhīdào ma? Dàwèi zhǎodào gōngzuò le.', 'Знаешь? Давид нашёл работу.', 'You know what? David has got a job.'],
          ['B', '太好了！他从什么时候开始上班？', 'Tài hǎo le! Tā cóng shénme shíhou kāishǐ shàng bān?', 'Здорово! С какого времени он выходит на работу?', 'That’s great! When will he start to work?'],
          ['A', '从下个星期一开始。', 'Cóng xià ge xīngqī yī kāishǐ.', 'С понедельника на следующей неделе.', 'Next Monday.'],
          ['B', '这是他的第一个工作，希望他能喜欢。', 'Zhè shì tā de dì yī ge gōngzuò, xīwàng tā néng xǐhuan.', 'Это его первая работа, надеюсь, она ему понравится.', 'This is his first job. I hope he will like it.'],
        ],
        words: [['上班', 'shàng bān', 'ходить на работу', 'to work, to do a job']] },
      { scene: l('В классе', 'In the classroom'), track: 4,
        lines: [
          ['A', '昨天的考试怎么样？你都听懂了吗？', 'Zuótiān de kǎoshì zěnmeyàng? Nǐ dōu tīngdǒng le ma?', 'Как вчерашний экзамен? Ты всё понял на слух?', 'How was the test yesterday? Did you understand everything you heard?'],
          ['B', '听懂了。', 'Tīngdǒng le.', 'Понял.', 'Yes, I did.'],
          ['A', '你都做完了没有？', 'Nǐ dōu zuòwán le méiyǒu?', 'А всё ли ты закончил?', 'Did you finish the test paper?'],
          ['B', '题太多，我没做完。', 'Tí tài duō, wǒ méi zuòwán.', 'Заданий слишком много, я не закончил.', "There were too many questions, I didn't finish all of them."],
        ],
        words: [['懂', 'dǒng', 'понимать', 'to understand, to know'], ['完', 'wán', 'закончить', 'to finish, to end'], ['题', 'tí', 'задание, вопрос', 'question, problem']] },
    ],
    pron: [],
  },
};
