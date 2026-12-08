export const LESSON_GUIDES = Object.freeze({
  kk: Object.freeze({ title: 'Кейсті талдау қадамдары', sources: 'Ресми құқықтық дереккөздер каталогын ашу', note: 'Бұл жалпы оқу әдісі, заңгерлік қорытынды емес. Тек осы жарияланған кейстегі мәліметтерді пайдаланыңыз; ЖСН мен құпия деректерді енгізбеңіз.', steps: Object.freeze(['Маңызды фактілерді бөліп алыңыз: кім, не істеді және қандай нәтиже болды.', 'Шешілуі тиіс құқықтық сұрақты бір сөйлеммен тұжырымдаңыз.', 'Кейсте көрсетілген норманы оқып, оның өзекті ресми редакциясын тексеріңіз.', 'Әр жауап нұсқасын фактілермен және норманың шарттарымен салыстырыңыз.', 'Алдын ала қорытынды жасап, жауап бергеннен кейін оны кейстің түсіндірмесімен салыстырыңыз.']) }),
  ru: Object.freeze({ title: 'Шаги разбора кейса', sources: 'Открыть каталог официальных правовых источников', note: 'Это общий учебный метод, а не юридическое заключение. Используйте только сведения из опубликованного кейса; не вводите ИИН и конфиденциальные данные.', steps: Object.freeze(['Выделите значимые факты: кто, что сделал и к какому результату это привело.', 'Сформулируйте одним предложением правовой вопрос, который нужно решить.', 'Прочитайте указанную в кейсе норму и проверьте её актуальную официальную редакцию.', 'Сопоставьте каждый вариант ответа с фактами и условиями нормы.', 'Сформулируйте предварительный вывод, а после ответа сравните его с объяснением кейса.']) }),
  en: Object.freeze({ title: 'Case analysis steps', sources: 'Open the official legal sources directory', note: 'This is a general study method, not a legal conclusion. Use only the published case facts; do not enter an IIN or confidential information.', steps: Object.freeze(['Identify the relevant facts: who did what, and what happened as a result.', 'State the legal question to resolve in one sentence.', 'Read the rule cited in the case and check its current official version.', 'Compare each answer option with the facts and the rule’s conditions.', 'Form a provisional conclusion, then compare it with the case explanation after answering.']) })
});

export function renderLessonGuide(document, language) {
  const root = document.getElementById('lessonGuide');
  const title = document.getElementById('lessonGuideTitle');
  const note = document.getElementById('lessonGuideNote');
  const list = document.getElementById('lessonGuideSteps');
  const sources = document.getElementById('lessonGuideSources');
  if (!root || !title || !note || !list || !sources) return false;
  const guide = LESSON_GUIDES[language] || LESSON_GUIDES.kk;
  title.textContent = guide.title;
  note.textContent = guide.note;
  sources.textContent = guide.sources;
  sources.href = `legal-index.html?lang=${LESSON_GUIDES[language] ? language : 'kk'}`;
  list.replaceChildren();
  for (const text of guide.steps) {
    const item = document.createElement('li');
    item.textContent = text;
    list.append(item);
  }
  return true;
}
