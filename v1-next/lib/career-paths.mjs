export const careerPaths = [
  {
    id: 'case-analysis',
    title: {kk: 'Құқықтық жағдайларды талдау', ru: 'Анализ правовых ситуаций', en: 'Legal case analysis'},
    summary: {
      kk: 'Жағдайдың фактілерін бөліп, ықтимал құқықтық мәселені және келесі қадамды анықтаңыз.',
      ru: 'Учитесь выделять факты, правовой вопрос и возможный следующий шаг.',
      en: 'Practice separating facts, the legal question, and a possible next step.',
    },
    steps: [
      {href: '/cases', label: {kk: 'Оқу кейстерін қарау', ru: 'Посмотреть учебные кейсы', en: 'Browse practice cases'}},
      {href: '/simulator', label: {kk: 'Тренажёрде жағдайды талдау', ru: 'Разобрать ситуацию в тренажёре', en: 'Analyze a situation in the simulator'}},
      {href: '/academy', label: {kk: 'Академияда түсіндірмесін тексеру', ru: 'Сверить разбор в Академии', en: 'Review the explanation in the Academy'}},
    ],
  },
  {
    id: 'legal-research',
    title: {kk: 'Құқықтық ақпаратты зерттеу', ru: 'Поиск правовой информации', en: 'Legal research'},
    summary: {
      kk: 'Ресми дереккөзді табуды, құқықтық терминді және оқу кейсінің негізін тексеруді үйреніңіз.',
      ru: 'Практикуйтесь находить официальный источник, разбирать термин и проверять основу учебного кейса.',
      en: 'Practice finding official sources, understanding terms, and checking the basis of a learning case.',
    },
    steps: [
      {href: '/legal', label: {kk: 'Ресми құқықтық ресурстарды ашу', ru: 'Открыть официальные правовые ресурсы', en: 'Open official legal resources'}},
      {href: '/study/dictionary', label: {kk: 'Заң сөздігін пайдалану', ru: 'Использовать юридический словарь', en: 'Use the legal dictionary'}},
      {href: '/cases', label: {kk: 'Кейстегі құқықтық негізді тексеру', ru: 'Проверить правовую основу в кейсе', en: 'Check a case legal reference'}},
    ],
  },
  {
    id: 'legal-learning',
    title: {kk: 'Құқықты түсінікті тілмен үйрену', ru: 'Изучение права понятным языком', en: 'Learn law in plain language'},
    summary: {
      kk: 'Жаңа тақырыпты сабақ, сұрақ және қайталау арқылы кезең-кезеңімен меңгеріңіз.',
      ru: 'Изучайте тему последовательно: урок, вопрос, объяснение и повторение.',
      en: 'Build understanding step by step with lessons, questions, explanations, and review.',
    },
    steps: [
      {href: '/academy', label: {kk: 'Оқу бағытын таңдау', ru: 'Выбрать учебное направление', en: 'Choose a learning area'}},
      {href: '/study', label: {kk: 'Карточкалармен білімді қайталау', ru: 'Повторить материал по карточкам', en: 'Review with case flashcards'}},
      {href: '/study/dictionary', label: {kk: 'Терминдерді сөздіктен қарау', ru: 'Найти термины в словаре', en: 'Look up terms in the dictionary'}},
    ],
  },
  {
    id: 'digital-rights',
    title: {kk: 'Цифрлық құқық пен қауіпсіздік', ru: 'Цифровые права и безопасность', en: 'Digital rights and safety'},
    summary: {
      kk: 'Цифрлық ортадағы құқықтық жағдайларды оқу кейстері арқылы қарастырыңыз.',
      ru: 'Разбирайте ситуации в цифровой среде на учебных примерах.',
      en: 'Explore legal situations in digital environments through learning cases.',
    },
    steps: [
      {href: '/academy', label: {kk: 'Академиядан цифрлық құқықты таңдау', ru: 'Выбрать цифровое право в Академии', en: 'Choose digital law in the Academy'}},
      {href: '/cases', label: {kk: 'Цифрлық тақырыптағы кейсті шешу', ru: 'Решить кейс по цифровой теме', en: 'Solve a digital-law case'}},
      {href: '/legal', label: {kk: 'Ресми дереккөзді тексеру', ru: 'Сверить официальный источник', en: 'Check an official source'}},
    ],
  },
];
