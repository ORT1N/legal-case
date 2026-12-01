"use strict";

const translations = {
  kk: {
    title: "Құқығыңды біл. Жауапкершілікпен әрекет ет.",
    intro: "Студенттер құқық пен цифрлық қауіпсіздік туралы білімін күнделікті жағдайда қолдануды үйренеді.",
    begin: "Демонстрацияны бастау", library: "Кейстер жинағы",
    practice: "Үш оқу жағдаяты",
    privacy: "Барлық оқиға ойдан шығарылған. Жауаптар осы бет ашық тұрғанда ғана сақталады.",
    themes: "Байқау бағыттары", law: "Құқықтық сауаттылық", digital: "Цифрлық қауіпсіздік",
    campus: "Қауіпсіз кампус", responsibility: "Жауапты мінез-құлық",
    security: "Цифрлық инфрақұрылымды қорғау", team: "Жоба командасы",
    names: "Әділет, Рамина, Інкәр", about: "Команда туралы",
    correct: "Дұрыс.", wrong: "Қауіпсіз әрекет төменде түсіндірілген.",
    next: "Келесі жағдаят", finish: "Нәтижені көру", restart: "Қайта бастау",
    step: (current, total) => `Жағдаят ${current} / ${total}`,
    score: (correct, total) => `Дұрыс жауап: ${correct} / ${total}`,
    summary: "Бұл үш оқу тапсырмасының нәтижесі."
  },
  ru: {
    title: "Знай свои права. Действуй ответственно.",
    intro: "Студенты учатся применять знания о праве и цифровой безопасности в повседневных ситуациях.",
    begin: "Начать демонстрацию", library: "Библиотека кейсов",
    practice: "Три учебные ситуации",
    privacy: "Все ситуации вымышлены. Ответы сохраняются, пока открыта эта страница.",
    themes: "Направления конкурса", law: "Правовая грамотность", digital: "Цифровая безопасность",
    campus: "Безопасный кампус", responsibility: "Ответственное поведение",
    security: "Защита цифровой инфраструктуры", team: "Команда проекта",
    names: "Адилет, Рамина, Инкар", about: "О команде",
    correct: "Верно.", wrong: "Безопасное действие описано ниже.",
    next: "Следующая ситуация", finish: "Посмотреть результат", restart: "Начать заново",
    step: (current, total) => `Ситуация ${current} из ${total}`,
    score: (correct, total) => `Правильные ответы: ${correct} из ${total}`,
    summary: "Это результат трёх учебных заданий."
  },
  en: {
    "title": "Know your rights. Act responsibly.",
    "intro": "Practise making informed choices about law and digital safety.",
    "begin": "Start the demo",
    "library": "Case library (KZ/RU)",
    "practice": "Three practice scenarios",
    "privacy": "All situations are fictional. Your answers stay on this page until you close or reload it.",
    "themes": "Competition themes",
    "law": "Legal literacy",
    "digital": "Digital safety",
    "campus": "Campus safety",
    "responsibility": "Responsible behaviour",
    "security": "Digital infrastructure protection",
    "team": "Project team",
    "names": "Adilet, Ramina, Inkar",
    "about": "About the team (KZ/RU)",
    "correct": "Correct.",
    "wrong": "Here is a safer action.",
    "next": "Next scenario",
    "finish": "See result",
    "restart": "Start again",
    "summary": "This score is based on three practice scenarios.",
    step: (current, total) => `Scenario ${current} of ${total}`,
    score: (correct, total) => `Correct answers: ${correct} of ${total}`
  }
};

const scenarios = [
  {
    answer: 1,
    kk: {
      question: "Банк атынан қоңырау шалып, SMS-кодты сұрады. Не істейсіз?",
      choices: ["Кодты айтамын", "Қоңырауды аяқтап, банкке ресми арна арқылы хабарласамын", "Кодты хабарламаға жазамын"],
      explanation: "Кодты ешкімге бермеңіз. Банктің ресми қолданбасы немесе картадағы нөмір арқылы өзіңіз хабарласыңыз."
    },
    ru: {
      question: "Вам звонят от имени банка и просят назвать код из SMS. Как поступить?",
      choices: ["Назвать код", "Завершить звонок и связаться с банком по официальному каналу", "Отправить код сообщением"],
      explanation: "Сохраните код в тайне. Позвоните по номеру на карте или свяжитесь с банком через официальное приложение."
    },
    en: {
      "question": "A caller claims to be from your bank and asks for a verification code. What should you do?",
      "choices": [
        "Give them the code",
        "Hang up and contact the bank through an official channel",
        "Send the code in a message"
      ],
      "explanation": "Keep the code private. Call the number on your card or contact the bank through its official app."
    }
  },
  {
    answer: 0,
    kk: {
      question: "Университет чатында студентті қорлап жатыр. Қалай көмектесесіз?",
      choices: ["Студентті қолдап, университеттің сенімді қызметіне жүгінуді ұсынамын", "Хабарламаларды ашық арнаға таратамын", "Басқаларды сол студентке жазуға шақырамын"],
      explanation: "Студентпен жеке сөйлесіңіз. Оның келісімімен университеттің қолдау қызметіне жүгінуге көмектесіңіз."
    },
    ru: {
      question: "В университетском чате травят студента. Как помочь?",
      choices: ["Поддержать студента и предложить обратиться в доверенную службу университета", "Переслать сообщения в открытый канал", "Призвать других написать этому студенту"],
      explanation: "Поговорите со студентом лично. С его согласия помогите связаться со службой поддержки университета."
    },
    en: {
      "question": "Someone is being bullied in a university group chat. How can you help?",
      "choices": [
        "Support the student and offer to help them contact university support",
        "Forward the messages to a public channel",
        "Encourage more people to message the student"
      ],
      "explanation": "Check in privately. With the student’s consent, help them reach a trusted support service."
    }
  },
  {
    answer: 2,
    kk: {
      question: "Курсқа тіркелерде төлем мен қайтару шарттары түсініксіз. Не істейсіз?",
      choices: ["Бірден төлеймін", "Тек жарнамадағы уәдеге сенемін", "Төлемге дейін толық жазбаша шарттарды сұраймын"],
      explanation: "Төлем алдында бағаны, қызмет көлемін және ақшаны қайтару шарттарын тексеріңіз. Шарттардың көшірмесін сақтаңыз."
    },
    ru: {
      question: "При записи на курс непонятны условия оплаты и возврата. Как поступить?",
      choices: ["Заплатить сразу", "Ориентироваться на обещание в рекламе", "Запросить полные письменные условия до оплаты"],
      explanation: "До оплаты проверьте цену, состав услуги и условия возврата. Сохраните копию условий."
    },
    en: {
      "question": "You want to enrol in a course, but the payment and refund terms are unclear. What should you do?",
      "choices": [
        "Pay immediately",
        "Rely on the promise in the advertisement",
        "Ask for the full written terms before paying"
      ],
      "explanation": "Check the price, what is included and the refund terms before you pay. Keep a copy of the terms."
    }
  }
];

const requestedLanguage = new URLSearchParams(location.search).get("lang");
let language = Object.hasOwn(translations, requestedLanguage) ? requestedLanguage : "kk";
let position = 0;
let selected = null;
let score = 0;
const question = document.querySelector("#question");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#progress");
const next = document.querySelector("#next");
const languageButtons = document.querySelectorAll("[data-language]");

function render() {
  const strings = translations[language];
  const scenario = scenarios[position];
  document.documentElement.lang = language;
  document.querySelector("#demo-home").href = language === "en" ? "../en.html" : "../index.html?lang=" + language;
  document.querySelectorAll("[data-text]").forEach(element => {
    element.textContent = strings[element.dataset.text];
  });
  languageButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  choices.replaceChildren();
  if (!scenario) {
    progress.textContent = "";
    question.textContent = strings.score(score, scenarios.length);
    feedback.textContent = strings.summary;
    next.textContent = strings.restart;
    next.hidden = false;
    return;
  }
  const content = scenario[language];
  progress.textContent = strings.step(position + 1, scenarios.length);
  question.textContent = content.question;
  content.choices.forEach((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.disabled = selected !== null;
    button.setAttribute("aria-pressed", String(index === selected));
    button.addEventListener("click", () => {
      if (selected !== null) return;
      selected = index;
      if (index === scenario.answer) score += 1;
      render();
      next.focus();
    });
    choices.append(button);
  });
  feedback.textContent = selected === null ? "" :
    `${selected === scenario.answer ? strings.correct : strings.wrong} ${content.explanation}`;
  next.textContent = position === scenarios.length - 1 ? strings.finish : strings.next;
  next.hidden = selected === null;
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    render();
  });
});
next.addEventListener("click", () => {
  if (position === scenarios.length) {
    position = 0;
    score = 0;
  } else if (selected !== null) {
    position += 1;
  }
  selected = null;
  render();
  question.focus();
});
render();
