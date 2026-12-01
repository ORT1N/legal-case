"use strict";

const translations = {
  kk: {
    title: "Құқығыңды біл. Жауапкершілікпен әрекет ет.",
    intro: "Студенттер құқық пен цифрлық қауіпсіздік туралы білімін күнделікті жағдайда қолдануды үйренеді.",
    begin: "Демонстрацияны бастау", library: "Кейстер жинағы",
    practice: "Бес оқу жағдаяты",
    privacy: "Барлық оқиға ойдан шығарылған. Жауаптар осы бет ашық тұрғанда ғана сақталады.",
    themes: "Байқау бағыттары", law: "Құқықтық сауаттылық", digital: "Цифрлық қауіпсіздік",
    campus: "Қауіпсіз кампус", responsibility: "Жауапты мінез-құлық",
    security: "Цифрлық инфрақұрылымды қорғау", team: "Жоба командасы",
    topicHint: "Бағытты таңдасаңыз, жаңа өту сол жағдаяттан басталады.",
    lawExample: "Төлем мен қайтару шарттары", digitalExample: "Банк атынан келген қоңырау",
    campusExample: "Университет чатындағы қорлау", responsibilityExample: "Топ чатындағы жеке сурет",
    securityExample: "Ортақ компьютердегі ашық аккаунт", guest: "Қазылар мен қонақтарға кіру",
    names: "Әділет, Рамина, Інкәр", about: "Команда туралы",
    correct: "Дұрыс.", wrong: "Қауіпсіз әрекет төменде түсіндірілген.",
    next: "Келесі жағдаят", finish: "Нәтижені көру", restart: "Қайта бастау",
    step: (current, total) => `Жағдаят ${current} / ${total}`,
    score: (correct, total) => `Дұрыс жауап: ${correct} / ${total}`,
    summary: "Бұл бес оқу тапсырмасының нәтижесі."
  },
  ru: {
    title: "Знай свои права. Действуй ответственно.",
    intro: "Студенты учатся применять знания о праве и цифровой безопасности в повседневных ситуациях.",
    begin: "Начать демонстрацию", library: "Библиотека кейсов",
    practice: "Пять учебных ситуаций",
    privacy: "Все ситуации вымышлены. Ответы сохраняются, пока открыта эта страница.",
    themes: "Направления конкурса", law: "Правовая грамотность", digital: "Цифровая безопасность",
    campus: "Безопасный кампус", responsibility: "Ответственное поведение",
    security: "Защита цифровой инфраструктуры", team: "Команда проекта",
    topicHint: "Выберите направление, чтобы начать новое прохождение с этой ситуации.",
    lawExample: "Условия оплаты и возврата", digitalExample: "Звонок от имени банка",
    campusExample: "Травля в чате университета", responsibilityExample: "Личное фото в чате группы",
    securityExample: "Открытый аккаунт на общем компьютере", guest: "Вход для жюри и гостей",
    names: "Адилет, Рамина, Инкар", about: "О команде",
    correct: "Верно.", wrong: "Безопасное действие описано ниже.",
    next: "Следующая ситуация", finish: "Посмотреть результат", restart: "Начать заново",
    step: (current, total) => `Ситуация ${current} из ${total}`,
    score: (correct, total) => `Правильные ответы: ${correct} из ${total}`,
    summary: "Это результат пяти учебных заданий."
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
    }
  },
  {
    answer: 1,
    kk: {
      question: "Топ чатында студенттің жеке суретін оның келісімінсіз жариялады. Не істейсіз?",
      choices: ["Суретті басқа чатқа жіберемін", "Суретті таратпаймын және оны өшіруді сұраймын", "Хабарламаға жеке мәліметтер қосамын"],
      explanation: "Суретті әрі қарай таратпаңыз. Жариялаған адамнан немесе чат әкімшісінен оны өшіруді сұраңыз."
    },
    ru: {
      question: "В чат группы без согласия студента выложили его личное фото. Что вы сделаете?",
      choices: ["Перешлю фото в другой чат", "Воздержусь от пересылки и попрошу удалить фото", "Добавлю личные сведения к сообщению"],
      explanation: "Остановите распространение фото. Попросите автора сообщения или администратора чата удалить его."
    }
  },
  {
    answer: 2,
    kk: {
      question: "Ортақ компьютерде басқа адамның университет аккаунты ашық қалған. Не істейсіз?",
      choices: ["Құжаттарын қарап шығамын", "Оның атынан хабарлама жіберемін", "Аккаунттан шығып, жауапты қызметкерге хабарлаймын"],
      explanation: "Ашық сессияны аяқтап, компьютерге жауапты қызметкерге хабарлаңыз. Аккаунттағы деректерді көшірмеңіз."
    },
    ru: {
      question: "На общем компьютере остался открытым чужой университетский аккаунт. Как поступить?",
      choices: ["Посмотреть документы", "Отправить сообщение от имени владельца", "Выйти из аккаунта и сообщить ответственному сотруднику"],
      explanation: "Завершите открытую сессию и сообщите сотруднику, который отвечает за компьютер. Сохраните конфиденциальность данных аккаунта."
    }
  }
];

let language = "kk";
let position = 0;
let startTopic = 0;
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
  const scenario = position < scenarios.length ? scenarios[(startTopic + position) % scenarios.length] : null;
  document.documentElement.lang = language;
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
document.querySelectorAll("[data-topic]").forEach(link => {
  link.addEventListener("click", () => {
    startTopic = Number(link.dataset.topic);
    position = 0;
    selected = null;
    score = 0;
    render();
    question.focus();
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
