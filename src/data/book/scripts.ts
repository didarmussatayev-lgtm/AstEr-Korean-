import type { Block } from '../../lib/types';
import { l } from '../helpers';

type Row = [who: string, ko: string, ru: string, en: string];
const sc = (rows: Row[]): Block => ({
  type: 'script',
  title: l('Слушаем (текст аудио из учебника)', 'Listen (the audio script from the textbook)'),
  lines: rows.map(([who, ko, ru, en]) => ({ who, ko, tr: l(ru, en) })),
});

/**
 * Listening scripts of the textbook («듣고 말하기 지문», appendix). The book's CD is not included, so every
 * line is read aloud by text-to-speech and shown with a translation. Key = unit number; the block is put
 * right after the «listen» picture of the unit (see index.ts).
 */
export const scripts: Record<number, Block> = {
  1: sc([
    ['쯔엉', '안녕하세요? 저는 쯔엉이에요.', 'Здравствуйте! Я Чыонг.', 'Hello! I am Truong.'],
    ['나타샤', '안녕하세요? 저는 나타샤예요.', 'Здравствуйте! Я Наташа.', 'Hello! I am Natasha.'],
    ['쯔엉', '나타샤 씨는 어느 나라 사람이에요?', 'Наташа, вы из какой страны?', 'Natasha, which country are you from?'],
    ['나타샤', '저는 러시아 사람이에요.', 'Я из России.', 'I am Russian.'],
    ['쯔엉', '저는 베트남 사람이에요. 학생이에요.', 'Я вьетнамец. Я студент.', 'I am Vietnamese. I am a student.'],
  ]),
  2: sc([
    ['쯔엉', '우리 가족이에요. 제 부모님이에요.', 'Это наша семья. Это мои родители.', 'This is my family. These are my parents.'],
    ['나타샤', '이 사람이 동생이에요?', 'Этот человек — младший брат?', 'Is this person your younger brother?'],
    ['쯔엉', '아니에요. 그 사람은 동생이 아니에요. 누나예요.', 'Нет. Это не младший брат. Это старшая сестра.', "No. That person isn't my younger brother. She's my older sister."],
    ['나타샤', '누나는 회사원이에요?', 'Сестра — офисный работник?', 'Is your older sister an office worker?'],
    ['쯔엉', '네, 회사원이에요.', 'Да, офисный работник.', "Yes, she's an office worker."],
  ]),
  3: sc([
    ['선생님', '리사 씨 지금 뭘 합니까?', 'Лиза, что вы сейчас делаете?', 'Lisa, what are you doing now?'],
    ['리사', '한국 노래를 듣습니다.', 'Слушаю корейские песни.', "I'm listening to Korean songs."],
    ['선생님', '한국 노래를 좋아합니까?', 'Вам нравятся корейские песни?', 'Do you like Korean songs?'],
    ['리사', '네, 한국 노래가 좋습니다. 그리고 한국 드라마도 좋아합니다.', 'Да, корейские песни хороши. А ещё мне нравятся корейские дорамы.', 'Yes, I like Korean songs. And I like Korean dramas too.'],
    ['선생님', '저도 드라마를 좋아합니다. 아주 재미있습니다.', 'Я тоже люблю дорамы. Очень интересно.', 'I like dramas too. They are very interesting.'],
  ]),
  4: sc([
    ['리사', '여기가 지훈 씨의 학교입니까?', 'Это школа Чжихуна?', "Is this Jihun's school?"],
    ['지훈', '네, 우리 학교입니다.', 'Да, это наша школа.', "Yes, it's our school."],
    ['리사', '학교가 좋습니다. 저 건물은 무엇입니까?', 'Хорошая школа. Что это за здание?', "It's a nice school. What is that building?"],
    ['지훈', '도서관입니다. 저는 친구를 만납니다. 친구와 같이 공부합니다.', 'Это библиотека. Я встречаюсь с другом. Мы занимаемся вместе.', "It's the library. I meet my friend. We study together."],
  ]),
  5: sc([
    ['나타샤', '요즘 한국 날씨가 어때요?', 'Какая сейчас погода в Корее?', "How's the weather in Korea these days?"],
    ['지훈', '날씨가 좋지 않아요. 흐려요.', 'Погода не очень. Пасмурно.', "The weather isn't good. It's cloudy."],
    ['나타샤', '지금 비가 와요?', 'Сейчас идёт дождь?', 'Is it raining now?'],
    ['지훈', '아니요. 비는 안 와요. 러시아 날씨는 어때요?', 'Нет, дождя нет. А какая погода в России?', "No, it isn't raining. How's the weather in Russia?"],
    ['나타샤', '아주 추워요. 그리고 눈이 많이 와요.', 'Очень холодно. И идёт много снега.', "It's very cold. And it snows a lot."],
  ]),
  6: sc([
    ['쯔엉', '리사 씨, 지금 뭘 해요?', 'Лиза, что вы сейчас делаете?', 'Lisa, what are you doing now?'],
    ['리사', '고향 친구들한테 편지를 써요. 친구의 생일이에요.', 'Пишу письма друзьям на родине. У подруги день рождения.', "I'm writing letters to my friends back home. It's a friend's birthday."],
    ['쯔엉', '그래요? 고향 친구들한테 자주 편지를 써요?', 'Правда? Вы часто пишете друзьям на родину?', 'Really? Do you often write to your friends back home?'],
    ['리사', '네, 자주 편지하고 카드를 보내요. 쯔엉 씨는요?', 'Да, часто пишу письма и отправляю открытки. А вы, Чыонг?', 'Yes, I often write letters and send cards. And you, Truong?'],
    ['쯔엉', '저는 보통 전화만 해요.', 'Я обычно только звоню.', 'I usually just make phone calls.'],
  ]),
  7: sc([
    ['쯔엉', '나타샤 씨, 안녕하세요? 지금 어디에 있어요?', 'Наташа, здравствуйте! Где вы сейчас?', 'Natasha, hello! Where are you now?'],
    ['나타샤', '학교 앞 서점에 있어요.', 'Я в книжном магазине перед школой.', "I'm at the bookstore in front of the school."],
    ['쯔엉', '서점에서 뭐 해요?', 'Что вы делаете в магазине?', 'What are you doing at the bookstore?'],
    ['나타샤', '한국어 책을 사요. 쯔엉 씨는요?', 'Покупаю книгу по корейскому. А вы, Чыонг?', "I'm buying a Korean book. And you, Truong?"],
    ['쯔엉', '저는 지금 집에 있어요.', 'Я сейчас дома.', "I'm at home now."],
  ]),
  8: sc([
    ['가영', '지훈 씨, 주말 잘 보냈어요?', 'Чжихун, как прошли выходные?', 'Jihun, did you have a good weekend?'],
    ['지훈', '지난 토요일이 친구 생일이었어요. 그래서 토요일 오후에 친구를 만났어요.', 'В прошлую субботу был день рождения друга. Поэтому в субботу днём я встретился с другом.', "Last Saturday was my friend's birthday. So I met my friend on Saturday afternoon."],
    ['가영', '그래요? 같이 생일 파티를 했어요?', 'Правда? Вы вместе устроили праздник?', 'Really? Did you have a birthday party together?'],
    ['지훈', '네, 친구가 정말 좋아했어요. 그런데 가영 씨는 생일이 언제예요?', 'Да, другу очень понравилось. А когда у вас день рождения, Гаён?', "Yes, my friend really liked it. By the way, when is your birthday, Gayeong?"],
    ['가영', '제 생일은 1월 27일이에요.', 'Мой день рождения 27 января.', 'My birthday is on January 27.'],
  ]),
  9: sc([
    ['지훈', '쯔엉 씨는 매일 수영해요?', 'Чыонг, вы плаваете каждый день?', 'Truong, do you swim every day?'],
    ['쯔엉', '네, 지난달부터 수영을 다시 시작했어요. 지훈 씨도 수영을 좋아해요?', 'Да, с прошлого месяца снова начал плавать. Вы тоже любите плавать, Чжихун?', 'Yes, I started swimming again last month. Do you like swimming too, Jihun?'],
    ['지훈', '아니요. 저는 수영을 못해요. 하지만 축구를 잘해요.', 'Нет, я не умею плавать. Но хорошо играю в футбол.', "No. I can't swim. But I'm good at soccer."],
    ['쯔엉', '언제부터 축구를 했어요?', 'Когда вы начали играть в футбол?', 'Since when have you played soccer?'],
    ['지훈', '초등학교에서 축구를 배웠어요. 그때부터 좋아해요.', 'Научился в начальной школе. С тех пор люблю.', "I learned soccer in elementary school. I've liked it since then."],
  ]),
  10: sc([
    ['가영', '금요일에 같이 점심을 먹을까요?', 'Давайте пообедаем вместе в пятницу?', 'Shall we have lunch together on Friday?'],
    ['리사', '미안해요. 그날 약속이 있어요. 다음 주 수요일은 어때요?', 'Простите, в этот день у меня встреча. А как насчёт среды на следующей неделе?', "Sorry, I have plans that day. How about next Wednesday?"],
    ['가영', '그럼 쯔엉 씨한테도 연락할까요? 저하고 같이 수업을 들어요.', 'Тогда позвонить и Чыонгу? Он учится со мной на одних занятиях.', 'Then shall I contact Truong too? He takes class with me.'],
    ['리사', '네, 쯔엉 씨도 같이 만나요.', 'Да, давайте встретимся и с Чыонгом.', "Yes, let's meet Truong too."],
    ['가영', '그럼 한 시에 학교 정문에서 만납시다.', 'Тогда встретимся в час у главных ворот школы.', "Then let's meet at one o'clock at the school's main gate."],
    ['리사', '좋아요. 학교 앞 식당에 가요. 그 식당이 싸고 맛있어요.', 'Хорошо. Пойдём в столовую перед школой. Там дёшево и вкусно.', "Good. Let's go to the restaurant in front of the school. It's cheap and delicious."],
  ]),
  11: sc([
    ['지훈', '뭘 먹을까요? 저는 떡볶이가 먹고 싶어요.', 'Что будем есть? Я хочу токпокки.', 'What shall we eat? I want to eat tteokbokki.'],
    ['나타샤', '떡볶이는 매워서 잘 못 먹어요.', 'Токпокки острые, я их плохо ем.', "Tteokbokki is spicy, so I can't eat it well."],
    ['지훈', '그럼 김밥을 먹을까요? 어때요?', 'Тогда, может, кимпап? Как вам?', 'Then shall we eat gimbap? How about it?'],
    ['나타샤', '좋아요. 김밥을 먹읍시다.', 'Хорошо. Давайте съедим кимпап.', "Good. Let's eat gimbap."],
    ['지훈', '여기요! 김밥 주세요.', 'Подойдите, пожалуйста! Кимпап, пожалуйста.', 'Excuse me! Gimbap, please.'],
  ]),
  12: sc([
    ['점원', '뭘 찾으세요?', 'Что вы ищете?', 'What are you looking for?'],
    ['리사', '운동화를 좀 보고 싶어요.', 'Я хочу посмотреть кроссовки.', "I'd like to look at some sneakers."],
    ['점원', '이 운동화는 어떠세요? 다른 운동화보다 가격은 조금 비싸지만 인기가 많아요.', 'Как вам эти кроссовки? Они немного дороже других, но очень популярны.', 'How about these sneakers? The price is a bit higher than other sneakers, but they are very popular.'],
    ['리사', '와, 정말 예뻐요. 그거 주세요.', 'Ого, очень красивые. Дайте их, пожалуйста.', "Wow, they're really pretty. I'll take them."],
  ]),
  13: sc([
    ['샤오위', '나타샤 씨, 주말에 뭐 해요?', 'Наташа, что вы делаете на выходных?', 'Natasha, what do you do on weekends?'],
    ['나타샤', '요즘 케이 팝 댄스를 배우고 있어요. 그래서 케이 팝 댄스 학원에 가요.', 'Сейчас учусь танцевать K-pop. Поэтому хожу в школу K-pop танцев.', "I'm learning K-pop dance these days. So I go to a K-pop dance academy."],
    ['샤오위', '케이 팝 댄스를 출 수 있어요? 어렵지 않아요?', 'Вы умеете танцевать K-pop? Это не трудно?', "Can you dance K-pop? Isn't it difficult?"],
    ['나타샤', '어렵지 않아요. 아주 재미있어요.', 'Не трудно. Очень интересно.', "It isn't difficult. It's very fun."],
    ['샤오위', '그래요? 저도 배우고 싶어요. 같이 가요.', 'Правда? Я тоже хочу научиться. Пойдём вместе.', "Really? I want to learn too. Let's go together."],
  ]),
  14: sc([
    ['선생님', '한국에서 여행을 많이 했어요?', 'Вы много путешествовали по Корее?', 'Have you travelled a lot in Korea?'],
    ['쯔엉', '아니요. 많이 못 했어요. 그래서 고향에 돌아가기 전에 많이 할 거예요.', 'Нет, не много. Поэтому перед возвращением на родину буду много путешествовать.', "No, not much. So I'm going to travel a lot before I go back home."],
    ['선생님', '어디에 가고 싶어요?', 'Куда вы хотите поехать?', 'Where do you want to go?'],
    ['쯔엉', '우선 제주도에 가려고 준비하고 있어요. 그다음에 경주와 부산, 전주에도 갈 거예요.', 'Сначала готовлюсь поехать на Чеджу. Потом поеду в Кёнджу, Пусан и Чонджу.', "First I'm preparing to go to Jeju Island. After that I'll go to Gyeongju, Busan, and Jeonju too."],
  ]),
  15: sc([
    ['지연', '쯔엉 씨, 왜 그래요? 어디 아파요?', 'Чыонг, что случилось? Вам где-то больно?', "Truong, what's wrong? Are you sick?"],
    ['쯔엉', '배가 너무 아파요.', 'У меня очень болит живот.', 'My stomach hurts a lot.'],
    ['지연', '병원에 같이 갈까요?', 'Может, вместе пойдём в больницу?', 'Shall we go to the hospital together?'],
    ['쯔엉', '아니에요. 약이 있어서 먹으려고 해요.', 'Нет. У меня есть лекарство, хочу его принять.', "No. I have medicine, so I'm going to take it."],
    ['지연', '그럼 약을 먹은 후에 푹 쉬세요.', 'Тогда после лекарства хорошо отдохните.', 'Then take the medicine and get a good rest.'],
  ]),
  16: sc([
    ['리사', '실례합니다. 여기에서 서울역까지 어떻게 가요?', 'Извините. Как отсюда доехать до вокзала Сеул?', 'Excuse me. How do I get from here to Seoul Station?'],
    ['남자', '저기 버스 정류장에서 백 번 버스를 타십시오. 그 버스가 서울역까지 갑니다.', 'На той автобусной остановке сядьте на автобус номер сто. Он идёт до вокзала Сеул.', 'Take bus number 100 at that bus stop. That bus goes to Seoul Station.'],
    ['리사', '감사합니다. 그런데 여기에서 서울역까지 많이 멀어요?', 'Спасибо. А отсюда до вокзала Сеул далеко?', 'Thank you. Is it very far from here to Seoul Station?'],
    ['남자', '아니요. 멀지 않아요. 이십 분쯤 걸립니다.', 'Нет, недалеко. Езды минут двадцать.', "No, it isn't far. It takes about twenty minutes."],
  ]),
  17: sc([
    ['지훈', '내일 샤오위 씨 집들이가 몇 시예요?', 'Во сколько завтра новоселье у Сяоюй?', "What time is Xiaoyu's housewarming party tomorrow?"],
    ['리사', '저녁 6시예요. 그런데 집들이에 뭘 사가야 돼요?', 'В шесть вечера. А что нужно принести на новоселье?', 'At 6 in the evening. By the way, what should I bring to a housewarming?'],
    ['지훈', '보통 세제를 사 가요. 휴지도 괜찮고요.', 'Обычно приносят моющее средство. Туалетная бумага тоже подойдёт.', 'People usually bring detergent. Toilet paper is fine too.'],
    ['리사', '그럼 휴지를 선물합시다. 제가 사 갈까요?', 'Тогда подарим туалетную бумагу. Мне купить?', "Then let's give toilet paper. Shall I buy it?"],
    ['지훈', '좋아요. 그럼 샤오위 씨 집에서 봐요.', 'Хорошо. Тогда увидимся у Сяоюй дома.', "Good. Then I'll see you at Xiaoyu's house."],
  ]),
  18: sc([
    ['쯔엉', '이번 주 토요일에 시간이 있어요? 케이 팝(K-pop) 콘서트 표가 생겼어요. 같이 가요.', 'Вы свободны в эту субботу? У меня появились билеты на K-pop концерт. Пойдёмте вместе.', 'Are you free this Saturday? I got tickets to a K-pop concert. Let\'s go together.'],
    ['나타샤', '정말요? 좋아요. 같이 가요. 몇 시 공연이에요?', 'Правда? Здорово. Пойдём. Во сколько представление?', "Really? Great. Let's go together. What time is the performance?"],
    ['쯔엉', '저녁 7시 공연이에요.', 'Представление в семь вечера.', "It's a 7 p.m. performance."],
    ['나타샤', '그 시간에는 길이 많이 막히니까 공연장까지 지하철로 갑시다.', 'В это время большие пробки, поэтому поедем до зала на метро.', "The roads are very congested at that time, so let's take the subway to the concert hall."],
  ]),
  19: sc([
    ['리사', '지훈 씨, 근처에 빵집이 있어요?', 'Чжихун, поблизости есть пекарня?', 'Jihun, is there a bakery nearby?'],
    ['지훈', '네, 있어요. 여기에서 오른쪽으로 가세요. 은행이 나와요. 빵집은 은행 옆에 있어요.', 'Да, есть. Идите отсюда направо. Увидите банк. Пекарня рядом с банком.', "Yes, there is. Go right from here. You'll come to a bank. The bakery is next to the bank."],
    ['리사', '고마워요. 배가 고파서 빵을 사 먹으려고요.', 'Спасибо. Я проголодалась и хочу купить хлеба.', "Thanks. I'm hungry, so I'm going to buy some bread to eat."],
    ['지훈', '그래요? 저도 배가 고팠어요. 저랑 같이 사러 가요.', 'Правда? Я тоже проголодался. Пойдёмте за хлебом вместе.', "Really? I was hungry too. Let's go buy some together."],
    ['리사', '좋아요. 같이 가요.', 'Хорошо. Пойдём вместе.', "Good. Let's go together."],
  ]),
  20: sc([
    ['쯔엉', '지연 씨, 어머니께서 뭘 좋아하세요?', 'Чжиён, что любит ваша мама?', 'Jiyeon, what does your mother like?'],
    ['지연', '저희 어머니는 꽃을 좋아하세요. 케이크도 좋아하시고요. 왜요?', 'Моя мама любит цветы. И торт тоже любит. А почему вы спрашиваете?', 'My mother likes flowers. She likes cake too. Why do you ask?'],
    ['쯔엉', '내일 지연 씨 집에 사 가려고요.', 'Завтра собираюсь принести что-нибудь к вам домой.', "I'm going to bring something to your house tomorrow."],
    ['지연', '아니에요. 너무 신경 쓰지 마세요.', 'Не стоит. Не беспокойтесь так.', "You don't have to. Please don't go to too much trouble."],
  ]),
};
