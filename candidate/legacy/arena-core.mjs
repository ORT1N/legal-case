const QUESTIONS = Object.freeze({
  kk: Object.freeze([
    { prompt: 'Оқу жауабын дайындағанда белгісіз автордың жазбасынан құқықтық ережені таптыңыз. Не істеген дұрыс?', choices: ['Тексермей-ақ сілтеме жасау', 'Ресми дереккөз бен оның күнін тексеру', 'Сілтемесіз AI жауабын қолдану'], correct: 1, explanation: 'Оқу талдауында бастапқы ресми дереккөзді және оның өзектілігін тексеру маңызды.' },
    { prompt: 'Кейстің шартында нақты факт пен біреудің пікірі аралас берілген. Алғашқы қадам қандай?', choices: ['Белгіленген фактілерді пікірлерден ажырату', 'Барлық сөйлемді факт деп қабылдау', 'Ең эмоциялық пікірді таңдау'], correct: 0, explanation: 'Алдымен белгілі фактілер мен тексеруді қажет ететін тұжырымдарды бөлек қарастырыңыз.' },
    { prompt: 'Оқу кейсінде бейтаныс адам мессенджерге ЖСН жіберуді сұрады. Қауіпсіз әрекет қандай?', choices: ['ЖСН-ді жеке чатқа жіберу', 'Ресми арнаны және деректің шынымен қажет екенін тексеру', 'Тексеру үшін ашық жариялау'], correct: 1, explanation: 'Жеке деректі жібермес бұрын алушыны, ресми арнаны және қажеттілікті тексеріңіз.' }
  ]),
  ru: Object.freeze([
    { prompt: 'Готовя учебный ответ, вы нашли правовое правило в публикации неизвестного автора. Что сделать?', choices: ['Сослаться без проверки', 'Проверить первоисточник и его дату', 'Использовать ответ ИИ без ссылки'], correct: 1, explanation: 'В учебном анализе важно проверить первоисточник и актуальность информации.' },
    { prompt: 'В условии кейса смешаны установленный факт и чьё-то мнение. Какой первый шаг?', choices: ['Отделить факты от утверждений, требующих проверки', 'Считать каждое предложение фактом', 'Выбрать самый эмоциональный комментарий'], correct: 0, explanation: 'Сначала отделите известные факты от утверждений, которые ещё нужно проверить.' },
    { prompt: 'В учебном кейсе незнакомый человек просит отправить ИИН в мессенджер. Как поступить безопасно?', choices: ['Отправить ИИН в личный чат', 'Проверить официальный канал и необходимость этих данных', 'Опубликовать ИИН для проверки'], correct: 1, explanation: 'Перед передачей персональных данных проверьте получателя, официальный канал и необходимость.' }
  ]),
  en: Object.freeze([
    { prompt: 'While preparing a practice answer, you find a legal rule in a post by an unknown author. What should you do?', choices: ['Cite it without checking', 'Check the primary source and its date', 'Use an AI answer without a source'], correct: 1, explanation: 'A practice analysis should check the primary source and whether the information is current.' },
    { prompt: 'A case description mixes an established fact with someone’s opinion. What is the best first step?', choices: ['Separate known facts from claims that need checking', 'Treat every sentence as a fact', 'Choose the most emotional comment'], correct: 0, explanation: 'Start by separating known facts from statements that still need verification.' },
    { prompt: 'In a practice scenario, a stranger asks you to send your IIN in a messenger. What is the safer response?', choices: ['Send the IIN in a private chat', 'Check the official channel and whether the data is necessary', 'Post the IIN publicly for verification'], correct: 1, explanation: 'Before sharing personal data, check the recipient, official channel, and necessity.' }
  ])
});

export function getArenaQuestions(locale = 'ru') {
  return QUESTIONS[locale] || QUESTIONS.ru;
}

export function evaluateArenaAnswers(answers, locale = 'ru') {
  const questions = getArenaQuestions(locale);
  const safeAnswers = Array.isArray(answers) ? answers : [];
  const correct = questions.reduce((total, question, index) => total + (safeAnswers[index] === question.correct ? 1 : 0), 0);
  return Object.freeze({ correct, total: questions.length, percent: Math.round(correct / questions.length * 100) });
}
