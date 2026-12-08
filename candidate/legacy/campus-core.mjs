const LANGUAGE_KEYS = Object.freeze(['kk', 'ru', 'en']);

const CONTENT = Object.freeze({
  kk: Object.freeze({
    pageTitle: 'LEGAL CAMPUS · Қауіпсіз университет', pageDescription: 'Ойдан шығарылған университет жағдайындағы қауіпсіз әрі құпиялылықты сақтайтын әрекеттерді үйреніңіз.',
    brandSub: 'Құқықтық тренажер', navLabel: 'Негізгі навигация', navHome: 'Басты бет', navCases: 'Кейстер', navAcademy: 'Академия', navCode: 'Құқықтық ұғымдар', navHelp: 'Көмек',
    langLabel: 'Тіл', skip: 'Негізгі мазмұнға өту', kicker: 'LEGAL CAMPUS · ОҚУ СЦЕНАРИЙІ', title: 'Университеттегі жағдайды қауіпсіз шешіп көріңіз',
    intro: 'Бұл — тек оқу үшін жасалған ойдан шығарылған жағдай. Нақты өтініштерді жіберу немесе жеке жағдайларды сипаттау мүмкіндігі жоқ.',
    scenarioTitle: 'Жеке дерек топтық чатқа түсті', scenarioDisclosure: 'Ойдан шығарылған жағдай', context: 'Оқу тобындағы чатта студенттің жеке ақпараты бар скриншот пайда болды. Бірнеше адам оны басқа топтарға жіберуді ұсынады. Скриншотта нақты адам да, нақты дерек те жоқ.',
    question: 'Қай әрекет жеке өмірді көбірек қорғайды?', choiceForward: 'Көбірек адам байқасын деп скриншотты басқа топтарға жіберу', choicePublic: 'Топта жауап беріп, автордың жеке деректерін жариялау', choicePrivate: 'Материалды қайта таратпау, өшіруді сұрау және университеттің ресми арнасын жеке тексеру',
    feedbackTitle: 'Таңдауыңыз', feedbackSafe: 'Қауіпсіздеу бағыт: материалды таратпаңыз. Чат әкімшісінен оны өшіруді сұраңыз және қажет болса, университеттің ресми сайтында өзіңіз тексерген арнаға жүгініңіз.',
    feedbackForward: 'Қайта жіберу жеке мәліметтердің таралуын ұлғайтады. Материалды басқа чаттарға көшірмей, өшіруді сұрап, ресми қолдау арнасын тексерген дұрыс.',
    feedbackPublic: 'Жеке деректерді жария жауапта қайталау жағдайды ушықтыруы мүмкін. Қауіпсіз арнаны университеттің ресми сайтынан өзіңіз тауып, қажет болса сонда хабарласыңыз.',
    safetyTitle: 'Есте сақтайтын үш қағида', safety1: 'Жеке ақпаратты ашық чатқа көшірмеңіз және оны өзгелерге таратпаңыз.', safety2: 'Университет атынан келген хабарламаны ресми сайттан табылған арнамен тексеріңіз.', safety3: 'Нақты қауіп болса, жергілікті шұғыл қызметке немесе мекеменің тексерілген ресми арнасына өзіңіз хабарласыңыз.',
    privacyLabel: 'Құпиялылық туралы', privacyNote: 'Бұл бетте өтініш формасы, файл тіркеу немесе жеке мәлімет енгізу өрісі жоқ. Таңдауыңыз серверге жіберілмейді және браузерде сақталмайды.',
    reset: 'Сценарийді қайта бастау', footer: 'Оқу материалы · Нақты өтініш қабылданбайды'
  }),
  ru: Object.freeze({
    pageTitle: 'LEGAL CAMPUS · Безопасный университет', pageDescription: 'Учебный сценарий о бережном и безопасном поведении в вымышленной ситуации в университете.',
    brandSub: 'Правовой тренажёр', navLabel: 'Основная навигация', navHome: 'Главная', navCases: 'Кейсы', navAcademy: 'Академия', navCode: 'Правовые понятия', navHelp: 'Помощь',
    langLabel: 'Язык', skip: 'Перейти к содержимому', kicker: 'LEGAL CAMPUS · УЧЕБНЫЙ СЦЕНАРИЙ', title: 'Попробуйте безопасно решить ситуацию в университете',
    intro: 'Это вымышленная ситуация только для обучения. Здесь нельзя отправить реальное обращение или описать личный случай.',
    scenarioTitle: 'Личные данные появились в групповом чате', scenarioDisclosure: 'Вымышленная ситуация', context: 'В чате учебной группы появился скриншот с личной информацией студента. Несколько человек предлагают переслать его в другие группы. На скриншоте нет реального человека или настоящих данных.',
    question: 'Какой вариант лучше защищает приватность?', choiceForward: 'Переслать скриншот в другие группы, чтобы его увидели', choicePublic: 'Ответить в чате и опубликовать личные данные автора', choicePrivate: 'Не распространять материал, попросить удалить его и самостоятельно проверить официальный канал университета',
    feedbackTitle: 'Ваш выбор', feedbackSafe: 'Более безопасный вариант: не распространяйте материал. Попросите администратора чата удалить его и при необходимости самостоятельно найдите проверенный канал на официальном сайте университета.',
    feedbackForward: 'Пересылка увеличивает распространение личных данных. Не копируйте материал в другие чаты: попросите удалить его и проверьте официальный канал поддержки.',
    feedbackPublic: 'Повтор публикации личных данных в ответе может усилить ситуацию. Найдите безопасный канал на официальном сайте университета и обратитесь туда при необходимости.',
    safetyTitle: 'Три полезных правила', safety1: 'Не копируйте личную информацию в открытый чат и не пересылайте её другим.', safety2: 'Проверяйте сообщения от имени университета через контакты, найденные на его официальном сайте.', safety3: 'При непосредственной опасности самостоятельно свяжитесь с местной экстренной службой или проверенным каналом учреждения.',
    privacyLabel: 'Конфиденциальность', privacyNote: 'На странице нет формы обращения, загрузки файлов или полей для личных данных. Выбор не отправляется на сервер и не сохраняется в браузере.',
    reset: 'Начать сценарий заново', footer: 'Учебный материал · Реальные обращения не принимаются'
  }),
  en: Object.freeze({
    pageTitle: 'LEGAL CAMPUS · Safer campus', pageDescription: 'A learning scenario about privacy-aware choices in a fictional university situation.',
    brandSub: 'Legal learning platform', navLabel: 'Primary navigation', navHome: 'Home', navCases: 'Cases', navAcademy: 'Academy', navCode: 'Legal concepts', navHelp: 'Help',
    langLabel: 'Language', skip: 'Skip to main content', kicker: 'LEGAL CAMPUS · LEARNING SCENARIO', title: 'Practise a safer response to a campus situation',
    intro: 'This is a fictional situation for learning only. You cannot submit a real report or describe a personal case here.',
    scenarioTitle: 'Personal details appear in a group chat', scenarioDisclosure: 'Fictional situation', context: 'A study-group chat contains a screenshot with a student’s personal information. Several people suggest forwarding it to other groups. The screenshot contains no real person or actual data.',
    question: 'Which choice better protects privacy?', choiceForward: 'Forward the screenshot to more groups so people notice it', choicePublic: 'Reply in the chat and publish the author’s personal details', choicePrivate: 'Do not redistribute it, ask for its removal, and independently verify the university’s official channel',
    feedbackTitle: 'Your choice', feedbackSafe: 'Safer direction: do not redistribute the material. Ask a chat administrator to remove it and, if needed, independently find a verified contact on the university’s official website.',
    feedbackForward: 'Forwarding can spread personal information further. Avoid copying it into other chats; ask for its removal and check the official support channel.',
    feedbackPublic: 'Repeating personal information in a public reply can make the situation worse. Find a safe contact on the university’s official website and use it if needed.',
    safetyTitle: 'Three useful principles', safety1: 'Do not copy personal information into a public chat or forward it to others.', safety2: 'Verify messages claiming to be from a university using a channel found on its official website.', safety3: 'If there is immediate danger, contact a local emergency service or a verified institutional channel yourself.',
    privacyLabel: 'Privacy information', privacyNote: 'This page has no report form, file upload, or personal-data fields. Your choice is not sent to a server or saved in the browser.',
    reset: 'Restart the scenario', footer: 'Learning material · Real reports are not accepted'
  })
});

export function getCampusContent(language = 'ru') {
  const locale = LANGUAGE_KEYS.includes(language) ? language : 'ru';
  return CONTENT[locale];
}

export function getCampusFeedback(choice, language = 'ru') {
  const copy = getCampusContent(language);
  const feedbackKey = {
    'privacy-first': 'feedbackSafe',
    'forward-again': 'feedbackForward',
    'publish-details': 'feedbackPublic'
  }[choice];
  return feedbackKey ? copy[feedbackKey] : '';
}

export const campusLanguages = LANGUAGE_KEYS;
