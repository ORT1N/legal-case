// Adapted from legacy exercise lc-1. The question is limited to Article 113(3).
export const laborCase = {
  id: 'lc-1',
  correct: 'debt-and-penalty',
  answers: ['debt', 'debt-and-penalty', 'penalty', 'neither'],
  source: 'https://www.gov.kz/org/shekaraknb/documents/details/1210?lang=ru',
  copy: {
    kk: {
      back: 'Құқықтық кейстер', title: 'Жалақыны екі айға кешіктіру',
      scenario: 'Студент еңбек шартымен жұмыс істейді. Жалақы төлеу мерзімі екі ай бұрын өтіп кеткен, бірақ жұмыс беруші жалақыны әлі төлемеген.',
      question: 'ҚР Еңбек кодексінің 113-бабының 3-тармағына сәйкес жұмыс беруші не төлеуге тиіс?',
      choices: ['Тек жалақы бойынша берешекті', 'Жалақы бойынша берешекті және кешіктірілген кезең үшін өсімпұлды', 'Тек кешіктірілген кезең үшін өсімпұлды', 'Берешекті де, өсімпұлды да төлеуге міндетті емес'],
      check: 'Жауапты тексеру', right: 'Дұрыс.', wrong: 'Жауап қате.',
      explanation: 'Жалақы белгіленген мерзімде толық төленбесе, жұмыс беруші берешекті өтеп, кешіктірілген кезең үшін өсімпұл төлеуге тиіс.',
      source: 'Ресми дереккөз · ҚР Еңбек кодексі, 113-бап',
    },
    ru: {
      back: 'Юридические кейсы', title: 'Задержка зарплаты на два месяца',
      scenario: 'Студент работает по трудовому договору. Срок выплаты зарплаты истёк два месяца назад, а работодатель всё ещё её не выплатил.',
      question: 'Что должен выплатить работодатель по пункту 3 статьи 113 Трудового кодекса РК?',
      choices: ['Только задолженность по зарплате', 'Задолженность по зарплате и пеню за период задержки', 'Только пеню за период задержки', 'Ни задолженность, ни пеню'],
      check: 'Проверить ответ', right: 'Верно.', wrong: 'Ответ неверный.',
      explanation: 'Если зарплата не выплачена полностью в установленный срок, работодатель должен погасить задолженность и уплатить пеню за период задержки.',
      source: 'Официальный источник · Трудовой кодекс РК, статья 113',
    },
    en: {
      back: 'Legal cases', title: 'Wages delayed by two months',
      scenario: 'A student works under an employment contract. Their wages were due two months ago, and the employer has yet to pay.',
      question: 'What must the employer pay under Article 113(3) of the Kazakhstan Labour Code?',
      choices: ['Only the unpaid wages', 'The unpaid wages and a penalty for the delay', 'Only a penalty for the delay', 'Neither the unpaid wages nor a penalty'],
      check: 'Check answer', right: 'Correct.', wrong: 'Incorrect.',
      explanation: 'If wages are not paid in full by the deadline, the employer must pay the outstanding amount and a penalty for the period of delay.',
      source: 'Official source · Kazakhstan Labour Code, Article 113 (Russian)',
    },
  },
};
