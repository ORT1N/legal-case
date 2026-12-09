(function () {
  'use strict';

  const CERT_MIN_SOLVED = 10;
  const CERT_MIN_ACCURACY = 95; // strictly > 95%
  const CASE_EXPLORER_PAGE_SIZE = 12;
  const CATALOG_DISPLAY_KEY = 'lc_case_catalog_display_v1';
  const CASE_DRAFT_MAX_LENGTH = 4000;
  const CASE_PRO_MAX_LENGTH = 1500;
  const CASE_PRO_DOC_MAX_LENGTH = 3000;
  const CASE_PRO_STEPS = [
    { key: 'facts', ru: 'Факты и доказательства', kk: 'Фактілер мен дәлелдер', en: 'Facts and evidence', hintRu: 'Что достоверно известно из условия? Какие факты нужно подтвердить?', hintKk: 'Шарттан қандай деректер белгілі? Қай фактілерді растау керек?', hintEn: 'What is established by the scenario? Which facts still need evidence?' },
    { key: 'issue', ru: 'Правовой вопрос', kk: 'Құқықтық мәселе', en: 'Legal issue', hintRu: 'Сформулируйте конкретный вопрос, который нужно решить.', hintKk: 'Шешілуі тиіс нақты сұрақты тұжырымдаңыз.', hintEn: 'State the specific question that needs to be resolved.' },
    { key: 'rule', ru: 'Норма и источник', kk: 'Норма және дереккөз', en: 'Rule and source', hintRu: 'Какую норму проверить? Используйте указанный в кейсе источник и сверяйте актуальную редакцию.', hintKk: 'Қандай норманы тексеру керек? Кейс көрсеткен дереккөзді қолданып, қолданыстағы редакциясын салыстырыңыз.', hintEn: 'Which rule should be checked? Use the case reference and verify the current official text.' },
    { key: 'apply', ru: 'Применение нормы', kk: 'Норманы қолдану', en: 'Apply the rule', hintRu: 'Свяжите правило с фактами. Отметьте, чего пока не хватает для вывода.', hintKk: 'Норманы фактілермен байланыстырыңыз. Қорытындыға не жетіспейтінін белгілеңіз.', hintEn: 'Connect the rule to the facts. Note what is still missing for a conclusion.' },
    { key: 'conclusion', ru: 'Вывод и следующий шаг', kk: 'Қорытынды және келесі қадам', en: 'Conclusion and next step', hintRu: 'Дайте краткий вывод и безопасный практический следующий шаг.', hintKk: 'Қысқаша қорытынды жасап, қауіпсіз практикалық келесі қадамды көрсетіңіз.', hintEn: 'Give a concise conclusion and a safe, practical next step.' }
  ];
  const CASE_PRO_BRANCHES = [
    {
      id: 'payment-claimed',
      title: { ru: 'Работодатель говорит, что перевод отправлен', kk: 'Жұмыс беруші аударым жіберілгенін айтады', en: 'Employer says a transfer was sent' },
      reply: { ru: 'Вымышленное уточнение: в сообщении работодателя не указаны дата и сумма перевода.', kk: 'Ойдан шығарылған нақтылау: жұмыс берушінің хабарламасында аударым күні мен сомасы көрсетілмеген.', en: 'Fictional update: the employer’s message does not state the transfer date or amount.' },
      question: { ru: 'Что логичнее проверить в первую очередь?', kk: 'Ең алдымен нені тексерген дұрыс?', en: 'What is the most useful first check?' },
      options: [
        { ru: 'Попросить подтверждение перевода и сверить дату и сумму с банковской выпиской.', kk: 'Аударым растамасын сұрап, күн мен соманы банк көшірмесімен салыстыру.', en: 'Ask for transfer confirmation and compare its date and amount with the bank statement.' },
        { ru: 'Считать вопрос закрытым по одному сообщению.', kk: 'Бір хабарлама бойынша мәселе шешілді деп есептеу.', en: 'Treat the matter as resolved based on one message.' },
        { ru: 'Публично обвинить работодателя, не проверяя документы.', kk: 'Құжаттарды тексермей жұмыс берушіні жария түрде айыптау.', en: 'Publicly accuse the employer without checking records.' }
      ],
      feedback: { ru: 'Сначала сопоставьте проверяемые сведения. Само сообщение не подтверждает дату и сумму фактического зачисления.', kk: 'Алдымен тексерілетін мәліметтерді салыстырыңыз. Хабарламаның өзі ақшаның нақты түскен күні мен сомасын растамайды.', en: 'Start by comparing verifiable records. The message alone does not establish when or how much was actually credited.' }
    },
    {
      id: 'period-disputed',
      title: { ru: 'Работодатель оспаривает период задержки', kk: 'Жұмыс беруші кешігу кезеңімен келіспейді', en: 'Employer disputes the delayed period' },
      reply: { ru: 'Вымышленное уточнение: работодатель просит подтвердить даты, за которые, по мнению работника, не выплачена зарплата.', kk: 'Ойдан шығарылған нақтылау: жұмыс беруші қызметкер жалақы төленбеді деп есептейтін күндерді растауды сұрайды.', en: 'Fictional update: the employer asks the worker to support the dates for which wages are said to be unpaid.' },
      question: { ru: 'Как подготовить проверяемую хронологию?', kk: 'Тексеруге болатын хронологияны қалай дайындауға болады?', en: 'How can you prepare a verifiable timeline?' },
      options: [
        { ru: 'Сопоставить условия договора, расчётные сведения и банковские выписки, затем письменно уточнить спорные даты.', kk: 'Шарт талаптарын, есеп айырысу мәліметтері мен банк көшірмелерін салыстырып, даулы күндерді жазбаша нақтылау.', en: 'Compare contract terms, payroll records, and bank statements, then ask in writing about the disputed dates.' },
        { ru: 'Опираясь только на память, сразу утверждать точные даты.', kk: 'Тек есте сақтауға сүйеніп, нақты күндерді бірден мәлімдеу.', en: 'State exact dates from memory alone.' },
        { ru: 'Удалить копии документов, чтобы сократить переписку.', kk: 'Хат алмасуды азайту үшін құжат көшірмелерін жою.', en: 'Delete document copies to shorten the correspondence.' }
      ],
      feedback: { ru: 'Хронология надёжнее, когда её можно сопоставить с документами. Уточнение фактов не предрешает правовой результат.', kk: 'Хронологияны құжаттармен салыстыруға болса, ол сенімдірек. Фактілерді нақтылау құқықтық нәтижені алдын ала шешпейді.', en: 'A timeline is stronger when it can be checked against records. Clarifying facts does not predetermine the legal outcome.' }
    }
  ];
  const CASE_PRO_BRANCHES_BY_CASE = {
    'lc-1': CASE_PRO_BRANCHES,
    'lc-2': [
      {
        id: 'minor-late-shift',
        title: { ru: 'Предлагают позднюю смену', kk: 'Кеш ауысым ұсынылды', en: 'A late shift is offered' },
        reply: { ru: 'Вымышленное уточнение: в кафе предлагают 16-летнему ученику летом работать до 22:30, но письменного графика ещё нет.', kk: 'Ойдан шығарылған нақтылау: дәмхана 16 жастағы оқушыға жазда 22:30-ға дейін жұмыс істеуді ұсынады, бірақ жазбаша кесте әлі берілмеген.', en: 'Fictional update: the café offers a 16-year-old student a summer shift until 10:30 p.m., but has not provided a written schedule.' },
        question: { ru: 'Какой следующий шаг поможет проверить ситуацию?', kk: 'Жағдайды тексеруге қандай келесі қадам көмектеседі?', en: 'What next step helps check the situation?' },
        options: [
          { ru: 'Попросить письменный график и сверить его с актуальным официальным текстом статей, указанных в кейсе.', kk: 'Жазбаша кестені сұрап, оны кейсте көрсетілген баптардың қолданыстағы ресми мәтінімен салыстыру.', en: 'Ask for the written schedule and compare it with the current official text of the articles cited in the case.' },
          { ru: 'Согласиться, потому что смена предложена только на лето.', kk: 'Ауысым тек жазға ұсынылғандықтан келісу.', en: 'Accept because the shift is only for the summer.' },
          { ru: 'Считать устное обещание достаточным подтверждением условий.', kk: 'Ауызша уәдені шарттардың жеткілікті растамасы деп санау.', en: 'Treat a verbal promise as enough proof of the terms.' }
        ],
        feedback: { ru: 'Сопоставьте предложенное время с действующей редакцией Трудового кодекса и письменным графиком. Учебный сценарий не заменяет индивидуальную консультацию.', kk: 'Ұсынылған уақытты Еңбек кодексінің қолданыстағы редакциясымен және жазбаша кестемен салыстырыңыз. Оқу сценарийі жеке кеңесті алмастырмайды.', en: 'Compare the proposed hours with the current Labour Code and a written schedule. This learning scenario is not individual legal advice.' },
        retryFeedback: { ru: 'Летний период не отменяет необходимости проверить предложенные часы. Сначала запросите письменный график и сверяйтесь с актуальным официальным источником.', kk: 'Жаз мезгілі ұсынылған уақытты тексеру қажеттігін жоймайды. Алдымен жазбаша кестені сұрап, қолданыстағы ресми дереккөзден тексеріңіз.', en: 'The summer period does not remove the need to check the proposed hours. Ask for a written schedule and verify it against a current official source.' }
      },
      {
        id: 'minor-contract-later',
        title: { ru: 'Договор обещают оформить позже', kk: 'Шартты кейін жасасуды ұсынды', en: 'The contract is promised later' },
        reply: { ru: 'Вымышленное уточнение: менеджер предлагает выйти на пробную смену, а условия письменно обсудить после неё.', kk: 'Ойдан шығарылған нақтылау: менеджер алдымен сынақ ауысымына шығуды, ал шарттарды одан кейін жазбаша талқылауды ұсынады.', en: 'Fictional update: a manager suggests starting a trial shift and discussing the terms in writing afterward.' },
        question: { ru: 'Какой ответ лучше сохраняет возможность проверить условия до начала работы?', kk: 'Жұмыс басталғанға дейін шарттарды тексеруге қандай жауап мүмкіндік береді?', en: 'Which response makes it possible to check the terms before work begins?' },
        options: [
          { ru: 'Попросить заранее ознакомиться с письменными условиями и проверить их по официальному источнику.', kk: 'Жазбаша шарттармен алдын ала танысуды сұрап, оларды ресми дереккөзден тексеру.', en: 'Ask to review the written terms first and check them against an official source.' },
          { ru: 'Согласиться на любые условия, чтобы не потерять место.', kk: 'Орыннан айырылып қалмау үшін кез келген шартқа келісу.', en: 'Accept any terms to avoid losing the position.' },
          { ru: 'Передать незнакомому человеку личные данные в открытом чате, чтобы ускорить оформление.', kk: 'Рәсімдеуді жылдамдату үшін жеке деректерді ашық чатта бейтаныс адамға жіберу.', en: 'Send personal details to a stranger in an open chat to speed things up.' }
        ],
        feedback: { ru: 'Сначала запросите письменные условия и проверьте их по официальному источнику. Не отправляйте ИИН или документы в открытый чат; при сомнениях обсудите ситуацию с доверенным взрослым.', kk: 'Алдымен жазбаша шарттарды сұрап, ресми дереккөзден тексеріңіз. ЖСН не құжаттарды ашық чатқа жібермеңіз; күмән болса, сенімді ересек адаммен талқылаңыз.', en: 'Request the written terms and check an official source first. Do not send an IIN or documents in an open chat; discuss concerns with a trusted adult.' },
        retryFeedback: { ru: 'Не передавайте личные данные в открытом чате. Запросите условия в письменном виде и обсудите сомнения с доверенным взрослым.', kk: 'Жеке деректерді ашық чатта жібермеңіз. Шарттарды жазбаша сұрап, күмәнді тұстарды сенімді ересек адаммен талқылаңыз.', en: 'Do not send personal details in an open chat. Ask for the terms in writing and discuss concerns with a trusted adult.' }
      }
    ],
    'lc-3': [
      {
        id: 'consumer-size-unavailable',
        title: { ru: 'Нужного размера нет в наличии', kk: 'Қажетті өлшем жоқ', en: 'The requested size is unavailable' },
        reply: { ru: 'Вымышленное уточнение: покупатель просит обменять неиспользованную куртку на другой размер, но продавец говорит, что такого размера сейчас нет, и предлагает только сертификат магазина.', kk: 'Ойдан шығарылған нақтылау: сатып алушы пайдаланылмаған күртені басқа өлшемге айырбастауды сұрайды, бірақ сатушы бұл өлшем қазір жоқ екенін айтып, тек дүкен сертификатын ұсынады.', en: 'Fictional update: the buyer asks to exchange an unused jacket for another size, but the seller says that size is unavailable and offers only store credit.' },
        question: { ru: 'Что следует проверить, прежде чем соглашаться с предложением?', kk: 'Ұсынысқа келіспес бұрын нені тексеру керек?', en: 'What should be checked before accepting the offer?' },
        options: [
          { ru: 'Уточнить наличие подходящего товара, сохранить подтверждение покупки и проверить действующую редакцию указанных в кейсе статей.', kk: 'Қажетті тауардың бар-жоғын нақтылап, сатып алу дәлелін сақтап, кейсте көрсетілген баптардың қолданыстағы редакциясын тексеру.', en: 'Check whether a suitable item is available, keep proof of purchase, and verify the current version of the articles cited in the case.' },
          { ru: 'Сразу принять сертификат, не выясняя условия его использования.', kk: 'Қолдану шарттарын анықтамай, сертификатты бірден қабылдау.', en: 'Accept the store credit without checking its terms.' },
          { ru: 'Оставить куртку в магазине без документа о передаче.', kk: 'Күртені қабылдау құжатынсыз дүкенде қалдыру.', en: 'Leave the jacket with the store without a receipt for the handover.' }
        ],
        feedback: { ru: 'Сопоставьте факты о состоянии товара и наличии нужного размера с актуальным официальным текстом закона. Учебный сценарий не определяет, какое требование применимо в конкретном споре.', kk: 'Тауардың күйі мен қажетті өлшемнің бар-жоғы туралы фактілерді заңның қолданыстағы ресми мәтінімен салыстырыңыз. Оқу сценарийі нақты дауда қандай талап қолданылатынын анықтамайды.', en: 'Compare the item’s condition and the availability of the requested size with the current official law. This learning scenario does not decide which remedy applies to a real dispute.' },
        retryFeedback: { ru: 'Не принимайте решение только по устному предложению. Зафиксируйте состояние товара, наличие нужного размера и условия продавца, затем проверьте официальный источник.', kk: 'Тек ауызша ұсынысқа сүйеніп шешім қабылдамаңыз. Тауардың күйін, қажетті өлшемнің бар-жоғын және сатушы шарттарын тіркеп, ресми дереккөзді тексеріңіз.', en: 'Do not decide based only on a verbal offer. Record the item’s condition, size availability, and the seller’s terms, then check an official source.' }
      },
      {
        id: 'consumer-store-policy',
        title: { ru: 'Магазин ссылается на внутренние правила', kk: 'Дүкен ішкі ережеге сілтеме жасайды', en: 'The store cites its own policy' },
        reply: { ru: 'Вымышленное уточнение: продавец показывает табличку «обмена и возврата нет», но не объясняет, к какой категории относится куртка и какое основание отказа он применяет.', kk: 'Ойдан шығарылған нақтылау: сатушы «айырбастау және қайтару жоқ» деген тақтайшаны көрсетеді, бірақ күртенің қай санатқа жататынын және бас тартудың қандай негізін қолданатынын түсіндірмейді.', en: 'Fictional update: the seller points to a “no exchange or return” sign but does not explain the jacket’s product category or the basis for refusal.' },
        question: { ru: 'Какие сведения помогут проверить отказ?', kk: 'Бас тартуды тексеруге қандай мәліметтер көмектеседі?', en: 'What information can help verify the refusal?' },
        options: [
          { ru: 'Попросить назвать конкретное основание отказа и сверить категорию товара и условия с актуальным официальным текстом закона.', kk: 'Бас тартудың нақты негізін сұрап, тауар санаты мен шарттарды заңның қолданыстағы ресми мәтінімен салыстыру.', en: 'Ask for the specific reason for refusal and compare the product category and conditions with the current official law.' },
          { ru: 'Считать любую табличку магазина заменой закону.', kk: 'Дүкендегі кез келген тақтайшаны заңның орнына қабылдау.', en: 'Treat any store sign as a substitute for the law.' },
          { ru: 'Удалить чек и бирки, чтобы ускорить разговор.', kk: 'Әңгімелесуді жылдамдату үшін чекті және затбелгілерді алып тастау.', en: 'Discard the receipt and labels to speed up the discussion.' }
        ],
        feedback: { ru: 'Попросите объяснить основание отказа и сохраните документы о покупке и состоянии товара. Сверьте факты с актуальным официальным источником; не делайте вывод только по табличке.', kk: 'Бас тарту негізін түсіндіруді сұрап, сатып алу және тауар күйі туралы құжаттарды сақтаңыз. Фактілерді қолданыстағы ресми дереккөзбен салыстырыңыз; тек тақтайшаға қарап қорытынды жасамаңыз.', en: 'Ask for the reason for refusal and keep records of the purchase and item condition. Compare the facts with a current official source rather than relying only on the sign.' },
        retryFeedback: { ru: 'Внутреннюю табличку недостаточно принять на веру. Уточните конкретную категорию товара и основание отказа, затем проверьте их по официальному тексту.', kk: 'Дүкеннің ішкі тақтайшасын бірден қабылдауға болмайды. Тауар санаты мен бас тарту негізін нақтылап, оларды ресми мәтіннен тексеріңіз.', en: 'Do not rely on the store sign alone. Clarify the product category and reason for refusal, then verify them in the official text.' }
      }
    ]
  };
  const CASE_PRO_ROLEPLAY_DEFAULT = {
    counterpart: {
      ru: 'Участник учебной ситуации спрашивает: «Я не уверен, какие сведения здесь важны. Что проверить в первую очередь?»',
      kk: 'Оқу жағдайына қатысушы: «Қандай мәліметтер маңызды екенін білмеймін. Алдымен нені тексеру керек?» деп сұрайды.',
      en: 'A participant in the learning scenario asks: “I am not sure which facts matter here. What should I check first?”'
    },
    followUp: {
      ru: 'Понял. Какие факты установлены, а какие пока нужно подтвердить?',
      kk: 'Түсіндім. Қандай фактілер анықталды, ал қайсысын әлі растау керек?',
      en: 'Understood. Which facts are established, and which still need to be verified?'
    }
  };
  const CASE_PRO_ROLEPLAYS_BY_CASE = {
    'lc-1': {
      counterpart: {
        ru: 'Работодатель в учебной ситуации говорит: «Мы пока не можем подтвердить, за какие даты начислена оплата. Что именно вы просите проверить?»',
        kk: 'Оқу жағдайындағы жұмыс беруші: «Әзірге төлем қай күндер үшін есептелгенін растай алмаймыз. Нені нақты тексеруді сұрайсыз?» дейді.',
        en: 'The employer in the learning scenario says: “We cannot yet confirm which dates the payment covers. What exactly would you like us to check?”'
      },
      followUp: {
        ru: 'Представитель отвечает: «Мы сверим расчётные сведения и подготовим письменное объяснение». Что вы попросите сохранить или уточнить?',
        kk: 'Өкіл: «Есеп айырысу мәліметтерін салыстырып, жазбаша түсініктеме дайындаймыз» деп жауап береді. Нені сақтауды немесе нақтылауды сұрайсыз?',
        en: 'The representative replies: “We will compare the payroll records and prepare a written explanation.” What would you ask them to keep or clarify?'
      }
    },
    'lc-2': {
      counterpart: {
        ru: 'Менеджер в учебной ситуации говорит 16-летнему ученику: «Выйди на пробную смену, а график и условия оформим потом». Как вы ответите?',
        kk: 'Оқу жағдайындағы менеджер 16 жастағы оқушыға: «Алдымен сынақ ауысымына шық, кесте мен шарттарды кейін рәсімдейміз» дейді. Қалай жауап бересіз?',
        en: 'The manager in the learning scenario tells a 16-year-old student: “Start a trial shift; we will put the schedule and terms in writing later.” How would you respond?'
      },
      followUp: {
        ru: 'Менеджер отвечает: «Хорошо, отправлю письменные условия». Что нужно проверить до начала работы?',
        kk: 'Менеджер: «Жақсы, жазбаша шарттарды жіберемін» деп жауап береді. Жұмыс басталғанға дейін нені тексеру керек?',
        en: 'The manager replies: “All right, I will send the terms in writing.” What should be checked before work begins?'
      }
    },
    'lc-3': {
      counterpart: {
        ru: 'Продавец в учебной ситуации говорит: «Обменять размер не можем, вот сертификат магазина. Других вариантов нет». Какой спокойный уточняющий вопрос вы зададите?',
        kk: 'Оқу жағдайындағы сатушы: «Өлшемді айырбастай алмаймыз, міне дүкен сертификаты. Басқа нұсқа жоқ» дейді. Қандай сабырлы нақтылау сұрағын қоясыз?',
        en: 'The seller in the learning scenario says: “We cannot exchange the size; here is store credit. There are no other options.” What calm clarifying question would you ask?'
      },
      followUp: {
        ru: 'Продавец отвечает: «Нужного размера сейчас нет». Какие документы, условия и действующий официальный источник вы проверите?',
        kk: 'Сатушы: «Қажетті өлшем қазір жоқ» деп жауап береді. Қандай құжаттарды, шарттарды және қолданыстағы ресми дереккөзді тексересіз?',
        en: 'The seller replies: “That size is not currently available.” Which records, terms, and current official source would you check?'
      }
    }
  };
  function caseProRolePlayFor(caseId) { return CASE_PRO_ROLEPLAYS_BY_CASE[caseId] || CASE_PRO_ROLEPLAY_DEFAULT; }
  function caseProBranchesFor(caseId) { return CASE_PRO_BRANCHES_BY_CASE[caseId] || []; }
  const EXAM_SESSION_KEY = 'lc_exam_attempt_v1';
  const EXAM_DURATION_MS = 10 * 60 * 1000;
  let catalogScrollSaveTimer = null;
  let homeCloudAuthenticated = window.LEGAL_CASE_HOME_AUTHENTICATED === true;

  const STORAGE_KEYS = {
    LANG: 'lc_lang',
    CASES: 'lc_cases_v2_competition5',
    USERS: 'lc_users_v2_competition5',
    CURRENT_USER: 'lc_current_user_v2_competition5',
    PROGRESS: 'lc_progress_v2_competition5',
    USER_PROGRESS_MAP: 'lc_user_progress_map_v3_competition5',
    BOOKMARKS: 'lc_bookmarks_v4_competition5',
    GUEST_PROGRESS: 'lc_guest_progress_v4_competition5',
    CASE_STATS: 'lc_case_stats_v3_competition5',
    CERTIFICATES: 'lc_certificates_v3_competition5',
    AUDIT_LOG: 'lc_audit_log_v3_competition5',
    ADMINS: 'lc_admins_v2_competition5',
    ACTIVE_ADMIN: 'lc_active_admin_v2_competition5'
  };

  const I18N = {
    kk: {
      brand_sub: 'Құқықтық тренажер',
      nav_home: 'Басты',
      nav_goals: 'Мақсаттар',
      nav_method: 'Әдістеме',
      nav_cases: 'Кейстер',
      nav_faq: 'FAQ',
      nav_team: 'Команда',
      nav_academy: 'Заң академиясы',
      nav_university: 'Оқу бағыттары',
      nav_legal_code: 'Құқықтық ұғымдар',
      nav_menu: 'Мәзірді ашу',
      skip_main: 'Мазмұнға өту',
      language_label: 'Тіл',
      btn_register: 'Бұлттық аккаунт',
      btn_profile: 'Жеке кабинет',
      btn_logout_user: 'Шығу',
      btn_login: 'Кіру',
      hero_badge: 'Қазақстан Республикасының заңнамасы негізінде',
      hero_title: 'Құқықтық сауаттылық — практикалық кейстер арқылы',
      hero_desc: 'Мектеп оқушыларынан бастап кез келген жастағы азаматтарға арналған интерактивті құқықтық практикум. Әрбір бөлім жеке бетте орналасқан.',
      hero_start: 'Тренажерді бастау',
      hero_reg: 'Пайдаланушы ретінде тіркелу',
      stat_branches: 'Құқық саласы',
      stat_cases: 'Практикалық кейс',
      stat_law: 'Нақты баптарға сілтеме',
      preview_tag: 'Мысал кейс • Еңбек құқығы',
      preview_q: 'Жұмыс беруші жалақыны 2 ай кешіктіруде. Қызметкердің заңды әрекеті қандай?',
      preview_opt1: 'Ештеңе істемеу және күту',
      preview_opt2: '✓ Жазбаша талап қою, еңбек инспекциясына немесе сотқа жүгіну',
      preview_opt3: 'Әлеуметтік желіде қоқан-лоққы жасау',
      preview_foot: 'Негіздеме: ҚР Еңбек кодексінің 113-бабы',
      pages_title: 'Жоба бөлімдері',
      pages_sub: 'Қажетті бөлімді жеке бетте ашыңыз:',
      goals_title: 'Жобаның мақсаттары',
      goals_sub: 'Теориялық білімнен — нақты құқықтық шешімдер қабылдау машығына көшу.',
      goal_1_t: 'Құқықтық ойлау',
      goal_1_d: 'Күнделікті өмірде туындайтын жағдайларда құқықтық мәселені дер кезінде анықтау қабілетін дамыту.',
      goal_2_t: 'Заңнаманы қолдану',
      goal_2_d: 'Қазақстан Республикасының кодекстері мен заңдарына сүйене отырып, дұрыс әрекет алгоритмін таңдау.',
      goal_3_t: 'Құқық пен міндет',
      goal_3_d: 'Мектеп оқушылары, студенттер және барлық жастағы азаматтардың өз құқықтары мен жауапкершілігін түсінуі.',
      goal_4_t: 'Құқық бұзушылықтың алдын алу',
      goal_4_d: 'Интернет-алаяқтық, еңбек даулары және тұтынушылық қақтығыстардың алдын алу.',
      method_title: 'Оқыту әдістемесі және алгоритм',
      method_sub: 'Әрбір кейс 6 кезеңдік кәсіби заңгерлік талдау логикасына негізделген.',
      step_1_t: 'Саланы таңдау',
      step_1_d: '16 құқықтық бағыттың бірін таңдаңыз немесе барлық кейстерді шолыңыз.',
      step_2_t: 'Жағдайды зерделеу',
      step_2_d: 'Ұсынылған өмірлік немесе кәсіби фабуланың мән-жайларын мұқият оқыңыз.',
      step_3_t: 'Құқықтық саралау',
      step_3_d: 'Қандай құқық бұзылғанын және заңды маңызы бар фактілерді анықтаңыз.',
      step_4_t: 'Шешім қабылдау',
      step_4_d: 'Ұсынылған әрекет нұсқаларының ішінен заңға сәйкес келетінін таңдаңыз.',
      step_5_t: 'Нормативтік негіз',
      step_5_d: 'Жауаптың ҚР заңнамасының нақты бабымен байланысын тексеріңіз.',
      step_6_t: 'Қателерді талдау',
      step_6_d: 'Дұрыс және бұрыс әрекеттердің құқықтық салдары туралы түсіндірме алыңыз.',
      cases_title: 'Интерактивті кейс-тренажер',
      cases_sub: 'Құқық саласын таңдап, практикалық есептерді шешіңіз.',
      guest_notice: 'Қонақ режимінде прогресс осы браузерде сақталады. Синхрондау үшін бұлттық аккаунтты пайдаланыңыз.',
      score_label: 'Дұрыс жауаптар:',
      btn_reset: 'Қайта бастау',
      btn_claim_cert: 'Сертификат алу (>95%)',
      case_list_title: 'Кейстер тізімі',
      st_all: 'Барлығы',
      st_unsolved: 'Шешілмегендер',
      st_wrong: 'Қатемен',
      st_bookmarked: 'Таңдаулы',
      case_search_placeholder: 'Мәтіннен немесе баптан іздеу…', sort_default: 'Әдепкі рет',
      sort_title_asc: 'Атауы: A–Я', sort_title_desc: 'Атауы: Я–A', sort_label: 'Сұрыптау',
      case_content_language: 'Кейс тілі', case_language_all: 'Барлық тілдер', case_language_kk: 'Қазақша', case_language_ru: 'Орысша', case_language_en: 'Ағылшынша',
      case_difficulty_label: 'Күрделілігі', case_filter_all: 'Барлық кейс', case_difficulty_beginner: 'Бастапқы деңгей', case_difficulty_intermediate: 'Орташа деңгей', case_difficulty_advanced: 'Жоғары деңгей', case_difficulty_unrated: 'Бағаланбаған',
      case_format_label: 'Тапсырма форматы', case_format_standard: 'Жауапты таңдау', case_format_extended: 'Кеңейтілген практикум', case_format_guided: 'Бағытталған талдау', case_format_document: 'Құжатпен тапсырма', case_format_branching: 'Тармақталған сценарий',
      case_time_label: 'Шамамен уақыт', case_time_short: '3 минутқа дейін', case_time_medium: '4–6 минут', case_time_long: '3 минуттан көп',
      case_metadata_note: 'Уақыт — мәтін көлемі мен тапсырма форматына негізделген бағдар. Күрделілік тек материалда белгіленген кейстерге қойылады.',
      catalog_view_label: 'Карточка көрінісі', catalog_view_grid: 'Тор', catalog_view_list: 'Тізім',
      catalog_density_label: 'Карточка тығыздығы', density_comfortable: 'Кең', density_standard: 'Қалыпты', density_compact: 'Ықшам',
      faq_title: 'Жиі қойылатын сұрақтар (FAQ)',
      faq_sub: 'Платформа жұмысы, тіркелу және дербес деректерді қорғау туралы жиі қойылатын сұрақтар.',
      team_title: 'Жоба командасы',
      team_sub: 'Қазақстан Республикасы • LEGAL CASE',
      footer_rights: 'Барлық құқықтар қорғалған. Қазақстан Республикасы.',
      privacy_link: 'Дербес деректерді өңдеу келісімі',
      reg_modal_title: 'Пайдаланушы кабинеті: Тіркелу және Кіру',
      auth_cloud_notice: 'Жаңа аккаунт үшін қорғалған бұлттық тіркеуді пайдаланыңыз. Бұл жергілікті демо жеке деректерді жинамайды.',
      auth_cloud_link: 'Бұлттық аккаунт ашу', auth_guest_continue: 'Қонақ ретінде жалғастыру', auth_legacy_login: 'Ескі жергілікті аккаунтқа кіру',
      label_iin: 'ЖСН / ИИН (12 сан) *',
      label_fio: 'Тегі, Аты, Әкесінің аты (ТАӘ) *',
      label_org: 'Оқу орны / Ұйым / Поток *',
      label_phone: 'Телефон нөмірі *',
      label_email: 'Электрондық пошта (Email) *',
      label_pass_reg: 'Құпиясөз (кемінде 6 таңба) *',
      consent_prefix: 'Мен',
      consent_link: 'дербес деректерді жинауға және өңдеуге келісім',
      consent_suffix: 'беремін (ҚР Заңы).',
      btn_submit_reg: 'Тіркелу және бастау',
      profile_modal_title: 'Жеке кабинет және сертификаттар',
      profile_locked_note: 'ТАӘ мен ЖСН өзгертілмейді. Электрондық пошта мен құпиясөзді жаңартуға болады.',
      label_new_email: 'Жаңа электрондық пошта',
      label_new_pass: 'Жаңа құпиясөз (өзгертпесеңіз, бос қалдырыңыз)',
      btn_save_profile: 'Сақтау',
      login_modal_title: 'Әкімші панелі қолжетімсіз',
      login_note: 'Қауіпсіз серверлік авторизация қосылғанша әкімшіге кіру жабық.',
      label_login: 'Логин',
      label_pass: 'Құпиясөз',
      btn_admin_enter: 'Кіру',
      privacy_title: 'Дербес деректер туралы ескерту',
      privacy_notice: 'Бұл оқу платформасы. Жаттығуларда ойдан шығарылған деректерді пайдаланыңыз; ЖСН мен құпия мәліметтерді кейстерге немесе жазбаларға енгізбеңіз. Бұрын жасалған жергілікті профильде ЖСН болуы мүмкін; ол осы браузерде қалады және автоматты түрде өшірілмейді не көшірілмейді. Кейс жауаптары мен жазбалары әдепкіде осы браузерде сақталады. Қолдау көрсетілетін оқу прогресін бұлтқа бөлек синхрондау әрекетін таңдағанда жіберуге болады. Қолдау өтінішін өзіңіз жіберуге келіссеңіз, аккаунт ID-і, тақырыбы және мәтіні жауап беру үшін қорғалған кезекте сақталады; жабылған өтінішті өшіруге болады. Қолдау мәтіні email арқылы жіберілмейді және ИИ-ға берілмейді; тек аз көлемді әкімшілік аудит жазбасы қалады. Бұлттық аккаунт Supabase Auth арқылы электрондық поштамен кіруді пайдаланады; кейбір сыртқы түр баптаулары кіргеннен кейін синхрондалуы мүмкін. Бұл хабарлама заңдық қорытынды емес.',
      btn_understand: 'Таныстым',
      btn_logout: 'Шығу',
      tab_cases: 'Кейстер',
      tab_certs: 'Сертификаттар (ЖСН)',
      tab_users: 'Пайдаланушылар',
      tab_access: 'Доступ және журнал',
      tab_bulk: 'JSON резерв',
      ws_prev: '← Алдыңғы кейс',
      ws_next: 'Келесі кейс →',
      ws_basis: 'Құқықтық негіздеме:',
      ws_hint_btn: 'Кеңес (НҚА)',
      ws_bookmark_btn: '★ Таңдаулыға',
      err_iin: 'Қате ЖСН/ИИН. 12 саннан тұратын жарамды ҚР ЖСН енгізіңіз.',
      err_fio: 'Толық аты-жөніңізді енгізіңіз (кемінде 2 сөз).',
      err_org: 'Оқу орнын немесе ұйымды көрсетіңіз.',
      err_phone: 'Дұрыс телефон нөмірін енгізіңіз (мысалы: +77001234567).',
      err_email: 'Жарамды электрондық пошта енгізіңіз.',
      err_pass: 'Құпиясөз кемінде 6 таңбадан тұруы керек.',
      err_consent: 'Жалғастыру үшін дербес деректерді өңдеуге келісім беруіңіз қажет.',
      err_login: 'Логин немесе құпиясөз қате.'
    },
    ru: {
      brand_sub: 'Юридический тренажёр',
      nav_home: 'Главная',
      nav_goals: 'Цели',
      nav_method: 'Методика',
      nav_cases: 'Кейсы',
      nav_faq: 'FAQ',
      nav_team: 'Команда',
      nav_academy: 'Академия права',
      nav_university: 'Учебные направления',
      nav_legal_code: 'Правовые понятия',
      nav_menu: 'Открыть меню',
      skip_main: 'Перейти к содержимому',
      language_label: 'Язык',
      btn_register: 'Облачный аккаунт',
      btn_profile: 'Личный кабинет',
      btn_logout_user: 'Выйти',
      btn_login: 'Войти',
      hero_badge: 'На основе законодательства Республики Казахстан',
      hero_title: 'Правовая грамотность через практические юридические кейсы',
      hero_desc: 'Интерактивный юридический практикум для пользователей любого возраста — от школьников до взрослых граждан. Каждый раздел вынесен на отдельную страницу.',
      hero_start: 'Начать тренажёр',
      hero_reg: 'Регистрация пользователя',
      stat_branches: 'Отраслей права',
      stat_cases: 'Практических кейсов',
      stat_law: 'Ссылки на статьи НПА РК',
      preview_tag: 'Пример кейса • Трудовое право',
      preview_q: 'Работодатель задерживает зарплату на два месяца. Как должен поступить работник?',
      preview_opt1: 'Не предпринимать ничего и ждать выплаты',
      preview_opt2: '✓ Обратиться с письменным требованием, в инспекцию труда или суд',
      preview_opt3: 'Угрожать работодателю публикациями в социальных сетях',
      preview_foot: 'Правовая основа: Трудовой кодекс РК, статья 113',
      pages_title: 'Разделы проекта',
      pages_sub: 'Откройте нужный раздел на отдельной странице:',
      goals_title: 'Цели проекта',
      goals_sub: 'Переход от сухой теории к навыкам принятия законных решений в реальной жизни.',
      goal_1_t: 'Правовое мышление',
      goal_1_d: 'Развитие способности своевременно распознавать правовую проблему в повседневных и рабочих ситуациях.',
      goal_2_t: 'Применение законодательства',
      goal_2_d: 'Формирование навыка выбора верного алгоритма действий с опорой на кодексы и законы Республики Казахстан.',
      goal_3_t: 'Права и обязанности',
      goal_3_d: 'Понимание своих прав и ответственности пользователями любого возраста — от школьников до старшего поколения.',
      goal_4_t: 'Профилактика правонарушений',
      goal_4_d: 'Предупреждение интернет-мошенничества, трудовых конфликтов и нарушений прав потребителей.',
      method_title: 'Методика обучения и алгоритм',
      method_sub: 'Каждый кейс построен по 6-этапной логике профессиональной юридической квалификации.',
      step_1_t: 'Выбор отрасли',
      step_1_d: 'Выберите одно из 16 направлений или просматривайте все кейсы.',
      step_2_t: 'Изучение фабулы',
      step_2_d: 'Внимательно проанализируйте обстоятельства предложенной жизненной или учебной ситуации.',
      step_3_t: 'Правовая квалификация',
      step_3_d: 'Определите, какие права нарушены и какие факты имеют юридическое значение.',
      step_4_t: 'Выбор решения',
      step_4_d: 'Выберите из предложенных вариантов действие, соответствующее нормам закона.',
      step_5_t: 'Нормативная база',
      step_5_d: 'Сопоставьте выбранное решение с конкретной статьёй законодательства РК.',
      step_6_t: 'Разбор последствий',
      step_6_d: 'Получите развёрнутое обоснование правильного ответа и последствий ошибочных действий.',
      cases_title: 'Интерактивный кейс-тренажёр',
      cases_sub: 'Выберите отрасль права и приступайте к решению практических ситуаций.',
      guest_notice: 'В гостевом режиме прогресс сохраняется в этом браузере. Для синхронизации используйте облачный аккаунт.',
      score_label: 'Правильных ответов:',
      btn_reset: 'Сбросить',
      btn_claim_cert: 'Получить сертификат (>95%)',
      case_list_title: 'Список кейсов',
      st_all: 'Все',
      st_unsolved: 'Нерешённые',
      st_wrong: 'С ошибкой',
      st_bookmarked: 'Избранное',
      case_search_placeholder: 'Поиск по тексту или статье…', sort_default: 'По умолчанию',
      sort_title_asc: 'Название: А–Я', sort_title_desc: 'Название: Я–А', sort_label: 'Сортировка',
      case_content_language: 'Язык кейса', case_language_all: 'Все языки', case_language_kk: 'Казахский', case_language_ru: 'Русский', case_language_en: 'Английский',
      case_difficulty_label: 'Сложность', case_filter_all: 'Все кейсы', case_difficulty_beginner: 'Начальный уровень', case_difficulty_intermediate: 'Средний уровень', case_difficulty_advanced: 'Высокий уровень', case_difficulty_unrated: 'Не оценена',
      case_format_label: 'Формат задания', case_format_standard: 'Выбор ответа', case_format_extended: 'Расширенная практика', case_format_guided: 'Разбор с подсказками', case_format_document: 'Задание с документом', case_format_branching: 'Ветвящийся сценарий',
      case_time_label: 'Примерное время', case_time_short: 'До 3 минут', case_time_medium: '4–6 минут', case_time_long: 'Более 3 минут',
      case_metadata_note: 'Время — ориентир по объёму текста и формату задания. Сложность указана только там, где она задана в материалах.',
      catalog_view_label: 'Вид карточек', catalog_view_grid: 'Сетка', catalog_view_list: 'Список',
      catalog_density_label: 'Плотность карточек', density_comfortable: 'Свободная', density_standard: 'Обычная', density_compact: 'Компактная',
      faq_title: 'Часто задаваемые вопросы (FAQ)',
      faq_sub: 'Ответы о работе платформы, регистрации и защите персональных данных.',
      team_title: 'Команда проекта',
      team_sub: 'Республика Казахстан • LEGAL CASE',
      footer_rights: 'Все права защищены. Республика Казахстан.',
      privacy_link: 'Согласие на сбор и обработку персональных данных',
      reg_modal_title: 'Аккаунт пользователя: Регистрация и Вход',
      auth_cloud_notice: 'Для нового аккаунта используйте защищённую облачную регистрацию. Эта локальная демо-форма больше не собирает персональные данные.',
      auth_cloud_link: 'Создать облачный аккаунт', auth_guest_continue: 'Продолжить как гость', auth_legacy_login: 'Вход в старый локальный аккаунт',
      label_iin: 'ИИН (12 цифр) *',
      label_fio: 'Фамилия, Имя, Отчество (ФИО) *',
      label_org: 'Учебное заведение / Организация / Поток *',
      label_phone: 'Номер телефона *',
      label_email: 'Электронная почта (Email) *',
      label_pass_reg: 'Пароль (минимум 6 символов) *',
      consent_prefix: 'Я даю',
      consent_link: 'согласие на сбор и обработку персональных данных',
      consent_suffix: '(Закон РК № 94-V).',
      btn_submit_reg: 'Зарегистрироваться и начать',
      profile_modal_title: 'Личный кабинет и сертификаты',
      profile_locked_note: 'ФИО и ИИН изменению не подлежат. Доступно обновление только email и пароля.',
      label_new_email: 'Электронная почта (Email)',
      label_new_pass: 'Новый пароль (оставьте пустым, если менять не нужно)',
      btn_save_profile: 'Сохранить изменения',
      login_modal_title: 'Администрирование недоступно',
      login_note: 'Вход для администраторов закрыт до подключения серверной авторизации и проверки ролей.',
      label_login: 'Логин',
      label_pass: 'Пароль',
      btn_admin_enter: 'Войти',
      privacy_title: 'Уведомление о данных и приватности',
      privacy_notice: 'Это учебная платформа. Для упражнений используйте вымышленные данные; не вводите ИИН и конфиденциальные сведения в кейсы или заметки. В ранее созданном локальном профиле может храниться ИИН: он остаётся в этом браузере и не удаляется или переносится автоматически. Ответы и заметки по кейсам по умолчанию хранятся в этом браузере. Поддерживаемый учебный прогресс можно отправить в облако только отдельным действием синхронизации. Если вы отдельно согласитесь отправить обращение в поддержку, ID аккаунта, тему и текст сохранятся в защищённой очереди для ответа; закрытое обращение можно удалить. Текст не отправляется по email и не передаётся ИИ; остаётся только минимальная административная запись аудита. Для входа в облачный аккаунт используется Supabase Auth с электронной почтой; некоторые настройки оформления могут синхронизироваться после входа. Это информационное уведомление, а не юридическое заключение.',
      btn_understand: 'Ознакомлен(а)',
      btn_logout: 'Выйти',
      tab_cases: 'Кейсы',
      tab_certs: 'Сертификаты (ИИН)',
      tab_users: 'Пользователи',
      tab_access: 'Доступы и журнал',
      tab_bulk: 'JSON резерв',
      ws_prev: '← Предыдущий кейс',
      ws_next: 'Следующий кейс →',
      ws_basis: 'Правовое обоснование:',
      ws_hint_btn: 'Подсказка (НПА)',
      ws_bookmark_btn: '★ В избранное',
      err_iin: 'Некорректный ИИН. Введите действительный 12-значный ИИН РК.',
      err_fio: 'Укажите полное ФИО (минимум 2 слова).',
      err_org: 'Укажите учебное заведение или организацию.',
      err_phone: 'Введите корректный номер телефона (например: +77001234567).',
      err_email: 'Введите корректный адрес электронной почты.',
      err_pass: 'Пароль должен содержать не менее 6 символов.',
      err_consent: 'Для регистрации необходимо дать согласие на обработку персональных данных.',
      err_login: 'Неверный логин или пароль.'
    },
    en: {
      brand_sub: 'Legal learning platform', nav_home: 'Home', nav_goals: 'Goals', nav_method: 'Method',
      nav_cases: 'Cases', nav_faq: 'FAQ', nav_team: 'Team', nav_academy: 'Legal Academy', nav_university: 'Learning paths', nav_legal_code: 'Legal concepts', nav_menu: 'Open navigation', skip_main: 'Skip to main content', language_label: 'Language', btn_register: 'Cloud account',
      auth_cloud_notice: 'Use protected cloud registration for a new account. This local demo no longer collects personal data.', auth_cloud_link: 'Create a cloud account', auth_guest_continue: 'Continue as guest', auth_legacy_login: 'Sign in to an old local account',
      btn_profile: 'Local profile', btn_logout_user: 'Sign out', btn_login: 'Sign in',
      cases_title: 'Interactive case trainer', cases_sub: 'Choose an area of law and work through practice cases.',
      guest_notice: 'Guest progress is saved in this browser. Create a cloud account to keep a separate online copy.',
      score_label: 'Correct answers:', btn_reset: 'Reset progress', btn_claim_cert: 'Certificate (>95%)',
      case_list_title: 'Case list', st_all: 'All cases', st_unsolved: 'Unanswered', st_wrong: 'Review mistakes',
      st_bookmarked: 'Bookmarks', footer_rights: 'All rights reserved. Republic of Kazakhstan.',
      privacy_link: 'Privacy and data notice', privacy_title: 'Privacy and data notice',
      privacy_notice: 'This is a learning platform. Use fictional details in exercises; do not enter IIN or confidential information in cases or notes. An older local profile may contain an IIN; it stays in this browser and is not automatically deleted or transferred. Case answers and notes are stored in this browser by default. Supported learning progress can be sent to the cloud only through a separate sync action. If you separately consent to submit a support request, your account ID, topic, and message are stored in a protected queue so staff can respond; you can delete a closed request. The message is not emailed or sent to AI; a minimal administrative audit record remains. Cloud sign-in uses Supabase Auth with an email address; some appearance preferences may sync after sign-in. This is an informational notice, not a legal opinion.',
      btn_understand: 'Understood', ws_prev: '← Previous case', ws_next: 'Next case →',
      ws_basis: 'Legal reference:', ws_hint_btn: 'Show legal reference', ws_bookmark_btn: '★ Save bookmark',
      case_search_placeholder: 'Search case text or legal reference…', sort_default: 'Default order',
      sort_title_asc: 'Title: A–Z', sort_title_desc: 'Title: Z–A', sort_label: 'Sort',
      case_content_language: 'Case language', case_language_all: 'All languages', case_language_kk: 'Kazakh', case_language_ru: 'Russian', case_language_en: 'English',
      case_difficulty_label: 'Difficulty', case_filter_all: 'All cases', case_difficulty_beginner: 'Beginner', case_difficulty_intermediate: 'Intermediate', case_difficulty_advanced: 'Advanced', case_difficulty_unrated: 'Not rated',
      case_format_label: 'Exercise format', case_format_standard: 'Multiple choice', case_format_extended: 'Extended practice', case_format_guided: 'Guided analysis', case_format_document: 'Document task', case_format_branching: 'Branching scenario',
      case_time_label: 'Estimated time', case_time_short: 'Up to 3 minutes', case_time_medium: '4–6 minutes', case_time_long: 'Over 3 minutes',
      case_metadata_note: 'Time is estimated from text length and exercise format. Difficulty appears only where it is specified in the material.',
      catalog_view_label: 'Card view', catalog_view_grid: 'Grid', catalog_view_list: 'List',
      catalog_density_label: 'Card density', density_comfortable: 'Comfortable', density_standard: 'Standard', density_compact: 'Compact',
      cases_page_title: 'Legal Case — Case library',
      page_goals_title: 'LEGAL CASE — Project goals',
      page_method_title: 'LEGAL CASE — Learning methodology',
      page_faq_title: 'LEGAL CASE — Frequently asked questions',
      page_team_title: 'LEGAL CASE — Project team',
      goals_title: 'Project goals',
      goals_sub: 'Turn legal knowledge into practical decision-making skills.',
      goal_1_t: 'Legal reasoning',
      goal_1_d: 'Build the ability to identify legal issues in everyday situations.',
      goal_2_t: 'Applying the law',
      goal_2_d: 'Choose a sound course of action using the codes and laws of the Republic of Kazakhstan.',
      goal_3_t: 'Rights and responsibilities',
      goal_3_d: 'Help school pupils, students, and people of all ages understand their rights and responsibilities.',
      goal_4_t: 'Preventing violations',
      goal_4_d: 'Learn to prevent online fraud, employment disputes, and consumer conflicts.',
      method_title: 'Learning method and steps',
      method_sub: 'Each case follows a six-step approach to legal analysis.',
      step_1_t: 'Choose an area',
      step_1_d: 'Choose one of 16 areas of law or browse all cases.',
      step_2_t: 'Review the situation',
      step_2_d: 'Read the facts of the everyday or study scenario carefully.',
      step_3_t: 'Identify the legal issue',
      step_3_d: 'Determine which rights may be affected and which facts matter legally.',
      step_4_t: 'Choose an action',
      step_4_d: 'Select the option that best fits the applicable law.',
      step_5_t: 'Check the legal source',
      step_5_d: 'Compare the selected answer with the cited legislation of Kazakhstan.',
      step_6_t: 'Review the outcome',
      step_6_d: 'Read why the answer is correct and what risks other choices may involve.',
      faq_title: 'Frequently asked questions',
      faq_sub: 'Answers about the learning platform, accounts, and use of personal data.',
      team_title: 'Project team',
      team_sub: 'Republic of Kazakhstan · LEGAL CASE',
      back_catalog: '← Case catalog', exam_content_notice: 'Practice exams use English translations for all 150 published cases.',
      english_content_notice: 'English interface. Verified English translations are available for {translated} of {total} published cases.'
    }
  };

  Object.assign(I18N.kk, { btn_manage_cloud:'Бұлттық аккаунт', cloud_account_notice:'Бұлттық аккаунтқа кірдіңіз. Оқу прогресін тек аккаунт бөлімінде өз таңдауыңызбен синхрондай аласыз.' });
  Object.assign(I18N.ru, { btn_manage_cloud:'Облачный аккаунт', cloud_account_notice:'Вы вошли в облачный аккаунт. Учебный прогресс можно синхронизировать только по вашему выбору в разделе аккаунта.' });
  Object.assign(I18N.en, { btn_manage_cloud:'Cloud account', cloud_account_notice:'You are signed in to your cloud account. Learning progress is synced only when you choose to do so in the account section.' });

  document.addEventListener('legal-case-home-auth-state', (event) => {
    if (typeof event.detail?.authenticated !== 'boolean' || homeCloudAuthenticated === event.detail.authenticated) return;
    homeCloudAuthenticated = event.detail.authenticated;
    renderUserStatus();
  });

  const CATALOG_FEEDBACK = {
    layoutSaved: { kk: 'Каталог көрінісі осы құрылғыда сақталды.', ru: 'Вид каталога сохранён на этом устройстве.', en: 'Catalog view saved on this device.' },
    layoutStorageError: { kk: 'Каталог көрінісін сақтау мүмкін болмады.', ru: 'Не удалось сохранить вид каталога.', en: 'Could not save catalog view.' },
    densitySaved: { kk: 'Карточка тығыздығы осы құрылғыда сақталды.', ru: 'Плотность карточек сохранена на этом устройстве.', en: 'Card density saved on this device.' },
    densityStorageError: { kk: 'Карточка тығыздығын сақтау мүмкін болмады.', ru: 'Не удалось сохранить плотность карточек.', en: 'Could not save card density.' },
    bookmarkAdded: { kk: 'Кейс таңдаулыларға қосылды.', ru: 'Кейс добавлен в избранное.', en: 'Case added to bookmarks.' },
    bookmarkRemoved: { kk: 'Кейс таңдаулылардан алынды.', ru: 'Кейс удалён из избранного.', en: 'Case removed from bookmarks.' },
    bookmarkStorageError: { kk: 'Таңдаулыларды осы браузерде сақтау мүмкін болмады.', ru: 'Не удалось сохранить избранное в этом браузере.', en: 'Could not save bookmarks in this browser.' },
    bookmarksEmpty: { kk: 'Кейс таңдаулылардан алынды. Тізім бос.', ru: 'Кейс удалён из избранного. Список пуст.', en: 'Case removed from bookmarks. The list is empty.' }
  };

  const FAQ_DATA = window.LEGAL_CASE_FAQ_DATA || [];
  let state = {
    lang: (() => {
      const saved = (() => { try { return localStorage.getItem(STORAGE_KEYS.LANG); } catch { return null; } })();
      const requested = new URLSearchParams(location.search).get('lang');
      const requestedLocale = ['kk', 'ru', 'en'].includes(requested) ? requested : null;
      const englishAvailable = Boolean(document.querySelector('.lang-btn[data-lang="en"]'));
      const englishDocument = document.documentElement.lang === 'en' && !englishAvailable;
      const language = requestedLocale || (englishDocument || (saved === 'en' && englishAvailable) ? 'en' : ['kk', 'ru'].includes(saved) ? saved : 'kk');
      if (requestedLocale || englishDocument) {
        try { localStorage.setItem(STORAGE_KEYS.LANG, language); } catch {}
      }
      return language;
    })(),
    cases: [],
    selectedCategory: 'all',
    statusFilter: 'all',
    contentLanguage: 'all',
    difficultyFilter: 'all',
    formatFilter: 'all',
    timeFilter: 'all',
    caseSort: 'default',
    explorerPage: 1,
    catalogView: 'catalog',
    catalogLayout: 'grid',
    catalogDensity: 'standard',
    publicSearch: '',
    selectedCaseId: null,
    hintShownForCase: null,
    progress: {},
    userProgressMap: {},
    bookmarks: [],
    caseStats: {},
    certificates: [],
    auditLog: [],
    users: [],
    currentUser: null,
    admins: [],
    activeAdmin: null,
    editorOpen: false,
    editingCaseId: null,
    editorLang: 'ru',
    maskIinInAdmin: true,
    adminCaseSearch: '',
    adminCaseCatFilter: 'all',
    adminCaseStatusFilter: 'all',
    adminUserSearch: '',
    adminCertSearch: '',
    parsedBackupCache: null
  };
  let catalogFeedbackKey = '';

  function logAudit(action, details) {
    const actor = state.activeAdmin ? state.activeAdmin.login : (state.currentUser ? `user:${state.currentUser.iin}` : 'system');
    state.auditLog.unshift({
      ts: new Date().toISOString(),
      actor,
      action,
      details
    });
    if (state.auditLog.length > 150) state.auditLog = state.auditLog.slice(0, 150);
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOG, JSON.stringify(state.auditLog));
  }

  function injectSharedModals() {
    const root = document.getElementById('sharedModalsRoot');
    if (!root) return;
    root.innerHTML = `
      <!-- REGISTRATION / USER LOGIN MODAL -->
      <div class="modal-backdrop" id="registerModal" aria-hidden="true">
        <div class="modal">
          <div class="modal-head">
            <h3 data-i18n="reg_modal_title"></h3>
            <button type="button" class="modal-close" data-close="registerModal">&times;</button>
          </div>
          <div class="lang-pills" style="margin-bottom:12px;">
            <a class="lang-pill-btn active" href="cloud-auth.html" data-i18n="auth_cloud_link"></a>
            <button type="button" class="lang-pill-btn" data-authmode="login" data-i18n="auth_legacy_login"></button>
          </div>
          <div class="modal-body-scroll">
            <section id="localRegistrationNotice" class="auth-migration-notice">
              <p data-i18n="auth_cloud_notice"></p>
              <a class="btn btn-gold btn-full" href="cloud-auth.html" data-i18n="auth_cloud_link"></a>
              <button type="button" class="btn btn-outline btn-full" data-close="registerModal" data-i18n="auth_guest_continue"></button>
            </section>

            <form id="userLoginForm" style="display:none;" novalidate>
              <div class="form-group">
                <label for="loginUserIin" data-i18n="label_iin"></label>
                <input type="text" id="loginUserIin" maxlength="12" inputmode="numeric" placeholder="070221500000" required />
              </div>
              <div class="form-group">
                <label for="loginUserPass" data-i18n="label_pass"></label>
                <input type="password" id="loginUserPass" placeholder="••••••••" required />
              </div>
              <small class="field-hint" id="userLoginError"></small>
              <button type="submit" class="btn btn-gold btn-full">Войти в кабинет / Кіру</button>
            </form>
          </div>
        </div>
      </div>

      <!-- PERSONAL CABINET -->
      <div class="modal-backdrop" id="profileModal" aria-hidden="true">
        <div class="modal modal-lg">
          <div class="modal-head">
            <h3 data-i18n="profile_modal_title"></h3>
            <button type="button" class="modal-close" data-close="profileModal">&times;</button>
          </div>
          <div class="modal-body-scroll">
            <p class="modal-note" data-i18n="profile_locked_note"></p>
            <div class="locked-box">
              <div class="locked-row"><span class="locked-label">ФИО / ТАӘ:</span><span class="locked-val" id="profFioDisplay">—</span></div>
              <div class="locked-row"><span class="locked-label">ИИН / ЖСН:</span><span class="locked-val" id="profIinDisplay">—</span></div>
              <div class="locked-row"><span class="locked-label">Организация / Оқу орны:</span><span class="locked-val" id="profOrgDisplay">—</span></div>
              <div class="locked-row"><span class="locked-label">Результат / Нәтиже:</span><span class="locked-val" id="profStatsDisplay">—</span></div>
            </div>

            <div id="profCertSection" style="margin-bottom:16px;"></div>

            <form id="profileForm" novalidate>
              <div class="form-group">
                <label for="profEmail" data-i18n="label_new_email"></label>
                <input type="email" id="profEmail" required />
                <small class="field-hint" id="profEmailError"></small>
              </div>
              <div class="form-group">
                <label for="profNewPass" data-i18n="label_new_pass"></label>
                <input type="password" id="profNewPass" placeholder="••••••••" />
                <small class="field-hint" id="profPassError"></small>
              </div>
              <small class="field-ok" id="profSavedMsg"></small>
              <button type="submit" class="btn btn-gold btn-full" data-i18n="btn_save_profile"></button>
            </form>
          </div>
        </div>
      </div>

      <!-- CERTIFICATE VIEW / PRINT MODAL -->
      <div class="modal-backdrop" id="certViewModal" aria-hidden="true">
        <div class="modal modal-lg">
          <div class="modal-head">
            <h3>Сертификат LEGAL CASE</h3>
            <div class="header-actions">
              <button type="button" class="btn btn-gold btn-sm" id="printCertBtn">Печать / PDF</button>
              <button type="button" class="modal-close" data-close="certViewModal">&times;</button>
            </div>
          </div>
          <div class="modal-body-scroll" id="certViewBody"></div>
        </div>
      </div>

      <!-- CASE PREVIEW MODAL -->
      <div class="modal-backdrop" id="casePreviewModal" aria-hidden="true">
        <div class="modal modal-lg">
          <div class="modal-head">
            <h3>Предпросмотр кейса (глазами студента)</h3>
            <button type="button" class="modal-close" data-close="casePreviewModal">&times;</button>
          </div>
          <div class="modal-body-scroll" id="casePreviewBody"></div>
        </div>
      </div>

      <!-- ADMIN LOGIN MODAL -->
      <div class="modal-backdrop" id="loginModal" aria-hidden="true">
        <div class="modal">
          <div class="modal-head">
            <h3 data-i18n="login_modal_title"></h3>
            <button type="button" class="modal-close" data-close="loginModal">&times;</button>
          </div>
          <div class="modal-body-scroll">
            <p class="modal-note" data-i18n="login_note"></p>
            <form id="adminLoginForm">
              <div class="form-group">
                <label for="adminLoginInput" data-i18n="label_login"></label>
                <input type="text" id="adminLoginInput" autocomplete="username" required />
              </div>
              <div class="form-group">
                <label for="adminPassInput" data-i18n="label_pass"></label>
                <input type="password" id="adminPassInput" autocomplete="current-password" required />
              </div>
              <small class="field-hint" id="loginError"></small>
              <button type="submit" class="btn btn-gold btn-full" data-i18n="btn_admin_enter"></button>
            </form>
          </div>
        </div>
      </div>

      <!-- PRIVACY MODAL -->
      <div class="modal-backdrop" id="privacyModal" aria-hidden="true">
        <div class="modal modal-lg">
          <div class="modal-head">
            <h3 data-i18n="privacy_title"></h3>
            <button type="button" class="modal-close" data-close="privacyModal">&times;</button>
          </div>
          <div class="modal-scroll" id="privacyContent"></div>
          <div class="modal-foot">
            <button type="button" class="btn btn-gold" data-close="privacyModal" data-i18n="btn_understand"></button>
          </div>
        </div>
      </div>

      <!-- ADMIN PANEL MODAL -->
      <div class="modal-backdrop" id="adminPanelModal" aria-hidden="true">
        <div class="modal modal-xl">
          <div class="modal-head">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h3>LEGAL CASE — Admin Control</h3>
              <span class="user-pill" id="currentAdminBadge">Owner</span>
            </div>
            <div class="header-actions">
              <button type="button" class="btn btn-outline btn-xs" id="toggleMaskIinBtn">Показать ИИН</button>
              <button type="button" class="btn btn-outline btn-sm" id="adminLogoutBtn" data-i18n="btn_logout"></button>
              <button type="button" class="modal-close" data-close="adminPanelModal">&times;</button>
            </div>
          </div>

          <div class="admin-kpi-grid" id="adminKpiGrid"></div>

          <p id="v5AdminAnalytics" class="lc-note"></p><p class="lc-note">Серверная панель управления пока не подключена.</p><div class="admin-tabs">
            <button type="button" class="admin-tab active" data-tab="tabCases" data-i18n="tab_cases"></button>
            <button type="button" class="admin-tab" data-tab="tabCerts" data-i18n="tab_certs"></button>
            <button type="button" class="admin-tab" data-tab="tabUsers" data-i18n="tab_users"></button>
            <button type="button" class="admin-tab" data-tab="tabAccess" data-i18n="tab_access"></button>
            <button type="button" class="admin-tab" data-tab="tabBulk" data-i18n="tab_bulk"></button>
          </div>

          <div class="modal-body-scroll">
            <!-- TAB 1: CASE MANAGER -->
            <div class="admin-tab-content active" id="tabCases">
              <div class="admin-top-bar">
                <div>Всего в базе: <strong id="adminTotalCases">0</strong></div>
                <button type="button" class="btn btn-gold btn-sm" id="toggleCaseEditorBtn">+ Новый кейс</button>
              </div>

              <div class="case-editor-card" id="caseEditorCard" style="display:none;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <strong id="caseEditorHeading" style="color:var(--gold);font-size:13px;">Новый кейс</strong>
                    <div class="lang-pills" style="margin:0;">
                      <button type="button" class="lang-pill-btn active" data-edlang="ru">RU</button>
                      <button type="button" class="lang-pill-btn" data-edlang="kk">KZ</button>
                    </div>
                  </div>
                  <div class="row-actions">
                    <button type="button" class="btn btn-outline btn-xs" id="previewDraftCaseBtn">Предпросмотр</button>
                    <button type="button" class="btn btn-outline btn-xs" id="autoTranslateBtn">Автоперевод (RU ↔ KZ)</button>
                  </div>
                </div>

                <form id="addCaseForm" class="admin-form-grid">
                  <div class="form-group">
                    <label>Отрасль / Сала</label>
                    <select id="newCaseCategory" required></select>
                  </div>
                  <div class="form-group">
                    <label>Статья НПА / Бап</label>
                    <input type="text" id="newCaseLaw" placeholder="ҚР ЕК, 113-бап / ТК РК, ст. 113" required />
                  </div>

                  <!-- RU FIELDS -->
                  <div class="form-group full-col ed-lang-ru">
                    <label>Вопрос / Заголовок (RU)</label>
                    <input type="text" id="newCaseTitleRu" />
                  </div>
                  <div class="form-group full-col ed-lang-ru">
                    <label>Фабула кейса (RU)</label>
                    <textarea id="newCaseDescRu" rows="2"></textarea>
                  </div>
                  <div class="form-group full-col ed-lang-ru">
                    <label>Варианты ответа — по 1 на строку (RU)</label>
                    <textarea id="newCaseOptsRu" rows="3"></textarea>
                  </div>
                  <div class="form-group full-col ed-lang-ru">
                    <label>Обоснование (RU)</label>
                    <input type="text" id="newCaseExpRu" />
                  </div>

                  <!-- KZ FIELDS -->
                  <div class="form-group full-col ed-lang-kk" style="display:none;">
                    <label>Сұрақ / Тақырыбы (KZ)</label>
                    <input type="text" id="newCaseTitleKk" />
                  </div>
                  <div class="form-group full-col ed-lang-kk" style="display:none;">
                    <label>Кейс сипаттамасы (KZ)</label>
                    <textarea id="newCaseDescKk" rows="2"></textarea>
                  </div>
                  <div class="form-group full-col ed-lang-kk" style="display:none;">
                    <label>Жауап нұсқалары — әрқайсысы жаңа жолдан (KZ)</label>
                    <textarea id="newCaseOptsKk" rows="3"></textarea>
                  </div>
                  <div class="form-group full-col ed-lang-kk" style="display:none;">
                    <label>Түсіндірме (KZ)</label>
                    <input type="text" id="newCaseExpKk" />
                  </div>

                  <div class="form-group">
                    <label>Номер верного ответа (1–4)</label>
                    <input type="number" id="newCaseCorrect" min="1" max="4" value="1" required />
                  </div>
                  <div class="form-group">
                    <label>Статус публикации</label>
                    <select id="newCaseStatus">
                      <option value="published">Опубликован сразу</option>
                      <option value="review">На проверке (черновик)</option>
                    </select>
                  </div>

                  <small class="field-hint full-col" id="translateStatusMsg"></small>
                  <div class="full-col" style="display:flex;gap:8px;justify-content:flex-end;">
                    <button type="button" class="btn btn-outline btn-sm" id="cancelCaseEditorBtn">Отмена</button>
                    <button type="submit" class="btn btn-gold btn-sm" id="saveCaseSubmitBtn">Сохранить кейс</button>
                  </div>
                </form>
              </div>

              <div class="admin-filter-row">
                <input type="text" id="adminCaseSearchInput" placeholder="Поиск по заголовку, статье НПА или ID..." />
                <select id="adminCaseCatSelect"></select>
                <select id="adminCaseStatusSelect">
                  <option value="all">Все статусы</option>
                  <option value="published">Опубликованные</option>
                  <option value="review">На проверке</option>
                </select>
              </div>

              <div id="adminCasesTableWrap" class="table-wrap"></div>
            </div>

            <!-- TAB 2: CERTIFICATES BY IIN -->
            <div class="admin-tab-content" id="tabCerts">
              <div class="case-editor-card">
                <strong style="display:block;color:var(--gold);font-size:13px;margin-bottom:10px;">Ручная выдача сертификата по ИИН</strong>
                <form id="issueCertForm" class="admin-form-grid">
                  <div class="form-group">
                    <label>ИИН участника (12 цифр) *</label>
                    <input type="text" id="certIssueIin" maxlength="12" inputmode="numeric" placeholder="070221500000" required />
                  </div>
                  <div class="form-group">
                    <label>ФИО участника *</label>
                    <input type="text" id="certIssueFio" placeholder="Подтянется из базы или введите вручную" required />
                  </div>
                  <div class="form-group">
                    <label>Учебное заведение / Поток</label>
                    <input type="text" id="certIssueOrg" placeholder="Организация" />
                  </div>
                  <div class="form-group">
                    <label>Основание выдачи *</label>
                    <input type="text" id="certIssueReason" value="Учебная программа LEGAL CASE" required />
                  </div>
                  <div class="full-col" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <small class="field-hint" id="certIssueMsg"></small>
                    <button type="submit" class="btn btn-gold btn-sm">Выдать сертификат по ИИН</button>
                  </div>
                </form>
              </div>

              <div class="admin-filter-row">
                <input type="text" id="adminCertSearchInput" placeholder="Поиск сертификата по ИИН, ФИО или номеру..." />
              </div>

              <div id="adminCertsTableWrap" class="table-wrap"></div>
            </div>

            <!-- TAB 3: USERS -->
            <div class="admin-tab-content" id="tabUsers">
              <div class="admin-toolbar">
                <span>Зарегистрировано: <strong id="adminUsersCount">0</strong> (порог сертификата: &gt;95% при ≥10 кейсах)</span>
                <button type="button" class="btn btn-outline btn-sm" id="exportUsersCsvBtn">Экспорт CSV</button>
              </div>
              <div class="admin-filter-row">
                <input type="text" id="adminUserSearchInput" placeholder="Поиск по ИИН, ФИО или учебному заведению..." />
              </div>
              <div id="adminUsersTableWrap" class="table-wrap"></div>
            </div>

            <!-- TAB 4: ADMIN ACCESS & AUDIT LOG -->
            <div class="admin-tab-content" id="tabAccess">
              <p class="modal-note" id="accessRoleNote">Выдача логинов и паролей участникам команды (только для Owner).</p>
              <form id="createAdminForm" class="inline-form">
                <input type="text" id="subAdminName" placeholder="Имя (например, Инкар)" required />
                <input type="text" id="subAdminLogin" placeholder="Логин" required />
                <input type="text" id="subAdminPass" placeholder="Пароль" required />
                <button type="submit" class="btn btn-gold btn-sm">Выдать доступ</button>
              </form>
              <div id="adminAccountsList" class="table-wrap" style="margin-bottom:18px;"></div>

              <div class="admin-toolbar">
                <strong style="color:var(--gold);">Журнал действий в системе</strong>
                <button type="button" class="btn btn-outline btn-xs" id="clearAuditLogBtn">Очистить журнал</button>
              </div>
              <div id="adminAuditLogWrap" class="table-wrap"></div>
            </div>

            <!-- TAB 5: JSON BACKUP / IMPORT / RESET -->
            <div class="admin-tab-content" id="tabBulk">
              <div class="admin-toolbar">
                <span class="modal-note" style="margin:0;">Резервное копирование всей базы (кейсы, пользователи, сертификаты, журнал)</span>
                <div class="row-actions">
                  <button type="button" class="btn btn-gold btn-sm" id="exportFullBackupBtn">Скачать полный JSON-бэкап</button>
                  <button type="button" class="btn btn-outline btn-sm" id="exportJsonBtn">Только кейсы (JSON)</button>
                </div>
              </div>

              <div class="form-group">
                <label>Загрузить JSON-файл или вставить JSON вручную:</label>
                <input type="file" id="jsonFileUploadInput" accept=".json,application/json" style="margin-bottom:8px;" />
                <textarea id="bulkJsonInput" rows="5" placeholder='Вставьте массив кейсов [...] или полный файл бэкапа {"cases":[...], "users":[...], "certificates":[...]}'></textarea>
              </div>

              <div class="row-actions" style="margin-bottom:10px;">
                <button type="button" class="btn btn-outline btn-sm" id="inspectJsonBtn">1. Проверить JSON перед импортом</button>
                <button type="button" class="btn btn-gold btn-sm" id="importMergeJsonBtn">2а. Импорт (объединить без перезаписи)</button>
                <button type="button" class="btn btn-outline btn-sm" id="importReplaceJsonBtn">2б. Импорт (полностью заменить)</button>
              </div>

              <div id="backupPreviewBox" class="backup-preview-box" style="display:none;"></div>

              <hr class="divider" />
              <div class="admin-toolbar">
                <span class="modal-note" style="margin:0;">Восстановить исходный учебный набор:</span>
                <button type="button" class="btn btn-outline btn-xs" id="resetDemoDataBtn">Сбросить базу до демо-версии</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function safeParse(raw, fallback) {
    try {
      const value = JSON.parse(raw);
      if (fallback === null) return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
      if (Array.isArray(fallback)) return Array.isArray(value) ? value : fallback;
      return value && typeof value === 'object' && !Array.isArray(value) ? value : fallback;
    } catch (_) { console.warn('LEGAL CASE: invalid local record ignored'); return fallback; }
  }
  function loadStorage() {
    const savedCases = localStorage.getItem(STORAGE_KEYS.CASES);
    state.cases = savedCases ? safeParse(savedCases, [...INITIAL_CASES]) : [...INITIAL_CASES];
    const contentMigration = window.migrateKnownBundledCaseContent?.(state.cases);
    if (contentMigration && Array.isArray(contentMigration.cases)) state.cases = contentMigration.cases;
    const knownIds = new Set(state.cases.filter(c => c && typeof c.id === 'string').map(c => c.id));
    state.cases = state.cases.filter(c => c && typeof c.id === 'string');
    for (const c of INITIAL_CASES) if (!knownIds.has(c.id)) state.cases.push(c);
    saveCases();

    state.users = safeParse(localStorage.getItem(STORAGE_KEYS.USERS), []);
    state.currentUser = safeParse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER), null);
    state.userProgressMap = safeParse(localStorage.getItem(STORAGE_KEYS.USER_PROGRESS_MAP), {});
    loadPersonalBookmarks();
    state.caseStats = safeParse(localStorage.getItem(STORAGE_KEYS.CASE_STATS), {});
    state.certificates = safeParse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES), []);
    state.auditLog = safeParse(localStorage.getItem(STORAGE_KEYS.AUDIT_LOG), []);
    state.admins = safeParse(localStorage.getItem(STORAGE_KEYS.ADMINS), []);
    // Never treat a role restored from browser storage as authenticated.
    // Leave the old value untouched so a later migration can inspect it.
    state.activeAdmin = null;

    if (state.currentUser) {
      state.currentUser = state.users.find(u => u.iin === state.currentUser.iin && !u.blocked) || null;
    }
    loadPersonalProgress();
    loadPersonalBookmarks();

    const published = getPublishedCases();
    if (published.length > 0) state.selectedCaseId = published[0].id;
  }

  function getPublishedCases() {
    return state.cases.filter((c) => c.status !== 'review' && c.status !== 'archived');
  }

  function loadPublishedCaseReleases() {
    const ready = window.LEGAL_CASE_PUBLICATIONS_READY;
    if (!ready || typeof ready.then !== 'function') return;
    ready.then(async rows => {
      if (!Array.isArray(rows) || !rows.length) return;
      const core = await import('./case-publication-core.mjs?publication=1');
      const releases = core.latestPublishedCaseReleases(rows);
      if (!releases.length) return;
      state.cases = core.mergePublishedCases(state.cases, releases);
      saveCases();
      const visible = getPublishedCases();
      if (!visible.some(item => item.id === state.selectedCaseId)) state.selectedCaseId = visible[0]?.id || null;
      renderCategoryFilters();
      renderCaseList();
      renderWorkspace();
      renderPersonalHome();
    }).catch(() => {});
  }

  function saveCases() { localStorage.setItem(STORAGE_KEYS.CASES, JSON.stringify(state.cases)); }
  function saveUsers() { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users)); }
  function saveCertificates() { localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(state.certificates)); }
  function caseDraftStorageKey(caseId, createScope = false) {
    let scope = 'guest';
    if (sessionStorage.getItem('lc_demo5')) scope = 'demo';
    else if (state.currentUser) {
      scope = state.currentUser.caseDraftScope;
      if (!scope && createScope) {
        const randomPart = window.crypto?.randomUUID?.() || `${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
        scope = `u_${randomPart}`;
        state.currentUser.caseDraftScope = scope;
        try { saveUsers(); }
        catch (_) { delete state.currentUser.caseDraftScope; return null; }
      }
      if (typeof scope !== 'string' || !/^u_[a-zA-Z0-9_-]{12,60}$/.test(scope)) return null;
    }
    return `lc_case_draft_v1:${scope}:${encodeURIComponent(String(caseId))}`;
  }
  function readCaseDraft(caseId) {
    try {
      const key = caseDraftStorageKey(caseId);
      const value = key ? localStorage.getItem(key) : null;
      return typeof value === 'string' ? value.slice(0, CASE_DRAFT_MAX_LENGTH) : '';
    } catch (_) { return ''; }
  }
  function writeCaseDraft(caseId, value) {
    try {
      const key = caseDraftStorageKey(caseId, true);
      if (!key) return false;
      const text = String(value).slice(0, CASE_DRAFT_MAX_LENGTH);
      if (text.trim()) localStorage.setItem(key, text);
      else localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }
  function clearCaseDraft(caseId) {
    try {
      const key = caseDraftStorageKey(caseId);
      if (key) localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }
  function caseProStorageKey(caseId, createScope = false) {
    const draftKey = caseDraftStorageKey(caseId, createScope);
    return draftKey ? draftKey.replace('lc_case_draft_v1:', 'lc_case_pro_v1:') : null;
  }
  function readCasePro(caseId) {
    try {
      const key = caseProStorageKey(caseId);
      const saved = key ? safeParse(localStorage.getItem(key), null) : null;
      if (!saved || saved.version !== 1 || !Array.isArray(saved.answers)) return { step: 0, answers: Array(CASE_PRO_STEPS.length).fill(''), documentDraft: '', branchPath: '', branchChoice: null, rolePlayDraft: '' };
      const branches = caseProBranchesFor(caseId);
      const validBranch = branches.some((branch) => branch.id === saved.branchPath);
      const choiceCount = branches.find((branch) => branch.id === saved.branchPath)?.options.length || 0;
      return {
        step: Number.isInteger(saved.step) ? Math.max(0, Math.min(CASE_PRO_STEPS.length - 1, saved.step)) : 0,
        answers: CASE_PRO_STEPS.map((_, index) => typeof saved.answers[index] === 'string' ? saved.answers[index].slice(0, CASE_PRO_MAX_LENGTH) : ''),
        documentDraft: typeof saved.documentDraft === 'string' ? saved.documentDraft.slice(0, CASE_PRO_DOC_MAX_LENGTH) : '',
        branchPath: validBranch ? saved.branchPath : '',
        branchChoice: Number.isInteger(saved.branchChoice) && saved.branchChoice >= 0 && saved.branchChoice < choiceCount ? saved.branchChoice : null,
        rolePlayDraft: typeof saved.rolePlayDraft === 'string' ? saved.rolePlayDraft.slice(0, CASE_PRO_MAX_LENGTH) : ''
      };
    } catch (_) { return { step: 0, answers: Array(CASE_PRO_STEPS.length).fill(''), documentDraft: '', branchPath: '', branchChoice: null, rolePlayDraft: '' }; }
  }
  function writeCasePro(caseId, value) {
    try {
      const key = caseProStorageKey(caseId, true);
      if (!key) return false;
      const data = {
        version: 1,
        step: Math.max(0, Math.min(CASE_PRO_STEPS.length - 1, Number(value.step) || 0)),
        answers: CASE_PRO_STEPS.map((_, index) => String(value.answers?.[index] || '').slice(0, CASE_PRO_MAX_LENGTH)),
        documentDraft: String(value.documentDraft || '').slice(0, CASE_PRO_DOC_MAX_LENGTH),
        branchPath: caseProBranchesFor(caseId).some((branch) => branch.id === value.branchPath) ? value.branchPath : '',
        branchChoice: Number.isInteger(value.branchChoice) && value.branchChoice >= 0 && value.branchChoice < (caseProBranchesFor(caseId).find((branch) => branch.id === value.branchPath)?.options.length || 0) ? value.branchChoice : null,
        rolePlayDraft: String(value.rolePlayDraft || '').slice(0, CASE_PRO_MAX_LENGTH)
      };
      if (data.answers.some((answer) => answer.trim()) || data.documentDraft.trim() || data.branchPath || data.rolePlayDraft.trim()) localStorage.setItem(key, JSON.stringify(data));
      else localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }
  function clearCasePro(caseId) {
    try {
      const key = caseProStorageKey(caseId);
      if (key) localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }
  function bookmarkKey() { return STORAGE_KEYS.BOOKMARKS + ':' + (state.currentUser ? state.currentUser.iin : sessionStorage.getItem('lc_demo5') ? 'demo' : 'guest'); }
  function loadPersonalBookmarks() { state.bookmarks = safeParse(localStorage.getItem(bookmarkKey()), []); }
  function saveBookmarks() { localStorage.setItem(bookmarkKey(), JSON.stringify(state.bookmarks)); renderPersonalHome(); }
  function loadPersonalProgress() {
    state.progress = state.currentUser ? { ...(state.userProgressMap[state.currentUser.iin] || {}) } : safeParse(sessionStorage.getItem('lc_demo5') ? sessionStorage.getItem('lc_demo_progress5') : localStorage.getItem(STORAGE_KEYS.GUEST_PROGRESS), {});
    state.hintShownForCase = null;
  }
  function saveCaseStats() { localStorage.setItem(STORAGE_KEYS.CASE_STATS, JSON.stringify(state.caseStats)); }

  function saveProgress() {
    if (!state.currentUser) {if(sessionStorage.getItem('lc_demo5'))sessionStorage.setItem('lc_demo_progress5',JSON.stringify(state.progress));else localStorage.setItem(STORAGE_KEYS.GUEST_PROGRESS, JSON.stringify(state.progress));}
    if (state.currentUser) {
      state.userProgressMap[state.currentUser.iin] = { ...state.progress };
      localStorage.setItem(STORAGE_KEYS.USER_PROGRESS_MAP, JSON.stringify(state.userProgressMap));
    }
    renderPersonalHome();
  }

  function computeProgressMetrics(progressObj) {
    const pub = getPublishedCases();
    const answeredIds = Object.keys(progressObj || {}).filter((id) => pub.some((c) => c.id === id));
    const correctCount = answeredIds.filter((id) => {
      const c = pub.find((item) => item.id === id);
      return c && progressObj[id] === c.correct;
    }).length;
    const totalSolved = answeredIds.length;
    const accuracy = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 1000) / 10 : 0;
    const eligible = totalSolved >= CERT_MIN_SOLVED && accuracy > CERT_MIN_ACCURACY;
    return { totalSolved, correctCount, accuracy, eligible, totalPublished: pub.length };
  }

  function formatIinDisplay(iin) {
    if (!iin) return '—';
    if (state.maskIinInAdmin && iin.length === 12) {
      return iin.slice(0, 6) + '******';
    }
    return iin;
  }

  function validateKazakhstanIIN(iin) {
    if (!/^\d{12}$/.test(iin)) return false;
    const month = parseInt(iin.slice(2, 4), 10);
    const day = parseInt(iin.slice(4, 6), 10);
    const centuryGender = parseInt(iin.slice(6, 7), 10);
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    if (centuryGender < 1 || centuryGender > 6) return false;

    const digits = iin.split('').map(Number);
    const w1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const w2 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2];
    let sum = 0;
    for (let i = 0; i < 11; i++) sum += digits[i] * w1[i];
    let check = sum % 11;
    if (check === 10) {
      sum = 0;
      for (let i = 0; i < 11; i++) sum += digits[i] * w2[i];
      check = sum % 11;
    }
    return check === digits[11];
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('.lang-switch').forEach((group) => group.setAttribute('aria-label', t('language_label')));
    renderCatalogFeedback();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const value = I18N[state.lang][el.getAttribute('data-i18n-placeholder')];
      if (value) el.setAttribute('placeholder', value);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const value = I18N[state.lang][el.getAttribute('data-i18n-aria-label')];
      if (value) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      const selected = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });

    const privacyEl = document.getElementById('privacyContent');
    const pageTitle = document.querySelector('title[data-i18n]');
    if (pageTitle && I18N[state.lang][pageTitle.dataset.i18n]) document.title = I18N[state.lang][pageTitle.dataset.i18n];
    if (privacyEl) privacyEl.textContent = I18N[state.lang].privacy_notice;

    const pubCases = getPublishedCases();
    const statCases = document.getElementById('statCasesCount');
    if (statCases) statCases.textContent = pubCases.length;

    const statBranches = document.getElementById('statBranches');
    if (statBranches) statBranches.textContent = LEGAL_CATEGORIES.length - 1;

    const demo = document.getElementById('demoNotice');
    if (demo) demo.textContent = L('Учебная версия • Данные хранятся в этом браузере. Не вводите реальные ИИН и конфиденциальные данные.','Оқу нұсқасы • Деректер осы браузерде сақталады. Нақты ЖСН мен құпия деректерді енгізбеңіз.','Learning demo • Data stays in this browser. Do not enter real IIN or confidential information.');
    const languageNotice = document.getElementById('caseLanguageNotice');
    if (languageNotice) {
      const publishedCases = state.cases.filter((item) => item.status === 'published');
      const translatedCases = publishedCases.filter((item) => window.hasCompleteLegalCaseEnglishTranslation?.(item)).length;
      languageNotice.textContent = (I18N[state.lang].english_content_notice || '')
        .replace('{translated}', String(translatedCases))
        .replace('{total}', String(publishedCases.length));
      languageNotice.hidden = state.lang !== 'en';
    }
    renderUserStatus();
    renderCategoryFilters();
    renderCaseList();
    renderWorkspace();
    renderFAQ();
    renderCompetition();
  }

  function renderUserStatus() {
    const area = document.getElementById('userStatusArea');
    const banner = document.getElementById('trainerUserBanner');
    const heroRegBtn = document.getElementById('heroRegBtn');

    if (heroRegBtn) {
      heroRegBtn.style.display = state.currentUser || homeCloudAuthenticated ? 'none' : 'inline-flex';
    }

    if (area) {
      if (state.lang === 'en') {
        area.innerHTML = state.currentUser
          ? `<button type="button" class="btn btn-outline btn-sm" id="openProfileBtn">${t('btn_profile')}</button><button type="button" class="btn btn-outline btn-sm" id="logoutUserBtn">${t('btn_logout_user')}</button>`
          : homeCloudAuthenticated
            ? `<a class="btn btn-outline btn-sm" href="cloud-auth.html">${t('btn_manage_cloud')}</a>`
            : `<a class="btn btn-outline btn-sm" href="cloud-auth.html">${t('btn_register')}</a>`;
      } else if (state.currentUser) {
        const firstName = escapeHtml(state.currentUser.fio.split(' ')[0]);
        area.innerHTML = `
          <button type="button" class="btn btn-outline btn-sm" id="openProfileBtn">${t('btn_profile')} (${firstName})</button>
          <button type="button" class="btn btn-outline btn-sm" id="logoutUserBtn">${t('btn_logout_user')}</button>
          <button type="button" class="btn btn-gold btn-sm" id="openLoginBtn">${t('btn_login')}</button>
        `;
      } else if (homeCloudAuthenticated) {
        area.innerHTML = `<a class="btn btn-outline btn-sm" href="cloud-auth.html">${t('btn_manage_cloud')}</a>`;
      } else {
        area.innerHTML = `
          <button type="button" class="btn btn-outline btn-sm" id="openRegisterBtn">${t('btn_register')}</button>
          <button type="button" class="btn btn-gold btn-sm" id="openLoginBtn">${t('btn_login')}</button>
        `;
      }
    }

    if (banner) {
      if (state.currentUser) {
        const orgText = state.currentUser.org ? ` • ${escapeHtml(state.currentUser.org)}` : '';
        banner.innerHTML = `<strong>${escapeHtml(state.currentUser.fio)}</strong> • ИИН: ${state.currentUser.iin.slice(0, 6)}******${orgText}`;
      } else if (homeCloudAuthenticated) {
        banner.textContent = t('cloud_account_notice');
      } else {
        banner.innerHTML = `<span>${t('guest_notice')}</span>`;
      }
    }

    const regBtn = document.getElementById('openRegisterBtn');
    if (regBtn) regBtn.onclick = () => openModal('registerModal');

    const profBtn = document.getElementById('openProfileBtn');
    if (profBtn) profBtn.onclick = () => openProfileModal();

    const logoutUserBtn = document.getElementById('logoutUserBtn');
    if (logoutUserBtn) {
      logoutUserBtn.onclick = () => {
        state.currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        loadPersonalProgress();
        loadPersonalBookmarks();
        renderUserStatus();
        renderCaseList();
        renderWorkspace();
      };
    }

    const loginBtn = document.getElementById('openLoginBtn');
    if (loginBtn) {
      loginBtn.onclick = () => { window.location.href = 'cloud-auth.html'; };
    }
    renderPersonalHome();
  }

  function renderPersonalHome() {
    renderHomeFavorites();
    renderHomeRecommendation();
    const localMember = Boolean(state.currentUser);
    const cloudOnlyMember = homeCloudAuthenticated && !localMember;
    const isMember = localMember || cloudOnlyMember;
    const guestHero = document.getElementById('homeGuestHero');
    const memberHero = document.getElementById('homeMemberHero');
    if (guestHero) guestHero.hidden = isMember;
    if (memberHero) memberHero.hidden = !isMember;
    const hero = document.querySelector('.ed-welcome');
    if (hero) hero.setAttribute('aria-labelledby', isMember ? 'homeMemberTitle' : 'homeGuestTitle');
    const panel = document.getElementById('edPersonalHome');
    if (!panel) return;
    panel.hidden = !localMember;
    panel.dataset.homeMember = localMember ? 'true' : 'false';
    window.dispatchEvent(new Event('lc:home-personal-state-changed'));
    const cloudNote = document.getElementById('edCloudHomeNote');
    if (cloudNote) cloudNote.hidden = !cloudOnlyMember;
    const cloudAccountAction = document.getElementById('homePersonalProgress');
    if (cloudAccountAction && cloudOnlyMember) cloudAccountAction.textContent = t('btn_manage_cloud');
    const personalContinue = document.getElementById('homePersonalContinue');
    if (personalContinue && cloudOnlyMember) personalContinue.href = 'cases.html';
    if (!localMember) return;

    const metrics = computeProgressMetrics(state.progress);
    const savedIds = new Set(getPublishedCases().map((item) => item.id));
    const savedCount = state.bookmarks.filter((id) => savedIds.has(id)).length;
    const title = document.getElementById('edPersonalTitle');
    if (title) title.textContent = L('Ваш прогресс', 'Үлгеріміңіз', 'Your progress');
    const solved = document.getElementById('edSolvedCount');
    const correct = document.getElementById('edCorrectCount');
    const bookmarks = document.getElementById('edBookmarkCount');
    if (solved) solved.textContent = String(metrics.totalSolved);
    if (correct) correct.textContent = String(metrics.correctCount);
    if (bookmarks) bookmarks.textContent = String(savedCount);
  }

  document.getElementById('homePersonalProgress')?.addEventListener('click', () => {
    if (homeCloudAuthenticated && !state.currentUser) window.location.assign('cloud-auth.html');
    else document.getElementById('edProfile')?.click();
  });

  function renderHomeRecommendation() {
    const section = document.getElementById('homeRecommendations');
    const note = document.getElementById('homeRecommendationNote');
    const link = document.getElementById('homeRecommendationLink');
    const title = document.getElementById('homeRecommendationCase');
    const category = document.getElementById('homeRecommendationCategory');
    const select = window.LEGAL_CASE_HOME_RECOMMENDATION?.select;
    if (!section || !note || !link || !title || !category || typeof select !== 'function') return;

    const recommendation = select(state.cases, state.progress);
    const item = recommendation.item;
    if (item) {
      const itemTitle = localizeCase(item.title, item, 'title') || L('Кейс', 'Кейс', 'Case');
      const categoryTitle = item.category ? getCategoryLabel(item.category) : '';
      title.textContent = itemTitle;
      category.textContent = categoryTitle;
      category.hidden = !categoryTitle;
      link.href = `cases.html?view=trainer&case=${encodeURIComponent(item.id)}`;
      link.setAttribute('aria-label', `${itemTitle}${categoryTitle ? ` — ${categoryTitle}` : ''}`);
      note.textContent = recommendation.kind === 'focus'
        ? L('Кейс из отрасли, где раньше возникали ошибки.', 'Бұрын қате жіберілген сала бойынша кейс.', 'A new case from an area where earlier answers were incorrect.')
        : recommendation.kind === 'review'
          ? L('Неразобранных кейсов не осталось — повторите кейс с ошибкой.', 'Жаңа кейстер қалмады — қате кеткен кейсті қайталаңыз.', 'No new cases remain. Review a case you answered incorrectly.')
          : L('Подбор использует ответы, сохранённые в этом браузере.', 'Ұсыныс осы браузерде сақталған жауаптарды пайдаланады.', 'This suggestion uses answers saved in this browser.');
      return;
    }

    category.hidden = true;
    title.textContent = recommendation.kind === 'empty'
      ? L('Опубликованные кейсы пока недоступны.', 'Жарияланған кейстер әзірге жоқ.', 'No published cases are available yet.')
      : L('Все опубликованные кейсы пройдены.', 'Барлық жарияланған кейстер аяқталды.', 'You have completed all published cases.');
    category.textContent = '';
    note.textContent = recommendation.kind === 'empty'
      ? L('Откройте каталог позже.', 'Кейінірек каталогты ашыңыз.', 'Check the case library again later.')
      : L('Можно открыть каталог и повторить любой кейс.', 'Каталогтан кез келген кейсті қайта ашуға болады.', 'Open the case library to practise any case again.');
    link.href = 'cases.html';
    link.setAttribute('aria-label', title.textContent);
  }

  function renderHomeFavorites() {
    const list = document.getElementById('homeFavoriteItems');
    if (!list) return;
    const note = document.getElementById('homeFavoritesNote');
    const empty = document.getElementById('homeFavoritesEmpty');
    const published = new Map(state.cases
      .filter((item) => item.status === 'published' && /^[a-zA-Z0-9_-]{1,80}$/.test(item.id))
      .map((item) => [item.id, item]));
    const favorites = state.bookmarks
      .filter((id, index, all) => typeof id === 'string' && all.indexOf(id) === index && published.has(id))
      .map((id) => published.get(id))
      .slice(-3)
      .reverse();

    if (note) note.textContent = L(
      'Избранное хранится в этом браузере.',
      'Таңдаулы кейстер осы браузерде сақталады.',
      'Favorites are stored in this browser. English translations are available for all 150 published cases.'
    );
    if (empty) {
      empty.hidden = favorites.length > 0;
      empty.textContent = L('Пока нет избранных кейсов. Отметьте кейс звёздочкой.', 'Әзірге таңдаулы кейстер жоқ. Кейсті жұлдызшамен белгілеңіз.', 'No saved cases yet. Select the star on a case to save it.');
    }

    list.replaceChildren();
    for (const item of favorites) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = `cases.html?view=trainer&case=${encodeURIComponent(item.id)}`;
      link.textContent = localizeCase(item.title, item, 'title') || L('Кейс', 'Кейс', 'Case');
      row.append(link);
      list.append(row);
    }
  }

  function renderCategoryFilters() {
    const bar = document.getElementById('categoryFilters');
    if (!bar) return;
    const pub = getPublishedCases();
    bar.innerHTML = LEGAL_CATEGORIES.map((cat) => {
      const count = cat.id === 'all' ? pub.length : pub.filter((c) => c.category === cat.id).length;
      const active = state.selectedCategory === cat.id ? 'active' : '';
      return `<button type="button" class="filter-chip ${active}" data-cat="${cat.id}" aria-pressed="${state.selectedCategory === cat.id}">${escapeHtml(cat[state.lang] || cat.ru || cat.kk)} (${count})</button>`;
    }).join('');

    bar.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.onclick = () => {
        state.selectedCategory = btn.dataset.cat;
        state.explorerPage = 1;
        const filtered = getFilteredCases();
        if (filtered.length > 0 && !filtered.some((c) => c.id === state.selectedCaseId)) state.selectedCaseId = filtered[0].id;
        syncCatalogLocation('push');
        renderCategoryFilters();
        renderCaseList();
      };
    });
  }

  function getFilteredCases() {
    let list = getPublishedCases();
    if (state.contentLanguage !== 'all') {
      list = list.filter((item) => window.hasCaseContentLanguage?.(item, state.contentLanguage) === true);
    }
    const metadata = window.LegalCaseExplorerMetadata;
    if (metadata) {
      if (state.difficultyFilter !== 'all') list = list.filter((item) => metadata.getDifficulty(item) === state.difficultyFilter);
      if (state.formatFilter !== 'all') list = list.filter((item) => metadata.matchesFormat(item, state.formatFilter));
      if (state.timeFilter !== 'all') list = list.filter((item) => metadata.getTimeBand(metadata.estimateMinutes(item, window.getLegalCaseEnglishTranslation?.(item))) === state.timeFilter);
    }
    if (state.selectedCategory !== 'all') {
      list = list.filter((c) => c.category === state.selectedCategory);
    }
    if (state.statusFilter === 'unsolved') {
      list = list.filter((c) => state.progress[c.id] === undefined);
    } else if (state.statusFilter === 'wrong') {
      list = list.filter((c) => state.progress[c.id] !== undefined && state.progress[c.id] !== c.correct);
    } else if (state.statusFilter === 'bookmarked') {
      list = list.filter((c) => state.bookmarks.includes(c.id));
    }
    if (state.publicSearch.trim()) {
      const q = state.publicSearch.trim().toLowerCase();
      list = list.filter((c) => {
        const english = window.getLegalCaseEnglishTranslation?.(c);
        const text = `${c.title.ru} ${c.title.kk} ${c.desc.ru} ${c.desc.kk} ${c.law} ${english ? [english.title, english.desc, english.law, ...(english.options || []), english.explanation].join(' ') : ''}`.toLowerCase();
        return text.includes(q);
      });
    }
    if (state.caseSort === 'title-asc' || state.caseSort === 'title-desc') {
      const direction = state.caseSort === 'title-asc' ? 1 : -1;
      const locale = state.lang === 'kk' ? 'kk' : state.lang === 'en' ? 'en' : 'ru';
      list.sort((a, b) => direction * localizeCase(a.title, a, 'title').localeCompare(localizeCase(b.title, b, 'title'), locale));
    }
    return list;
  }

  function readCatalogLocation() {
    if (!document.getElementById('categoryFilters')) return;
    const display = loadCatalogDisplay();
    state.catalogLayout = display.layout;
    state.catalogDensity = display.density;
    updateCatalogDisplayControls();
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    const status = params.get('status');
    const contentLanguage = params.get('caseLanguage');
    const difficulty = params.get('difficulty');
    const format = params.get('format');
    const time = params.get('time');
    state.selectedCategory = LEGAL_CATEGORIES.some((item) => item.id === category) ? category : 'all';
    state.statusFilter = ['all', 'unsolved', 'wrong', 'bookmarked'].includes(status) ? status : 'all';
    state.contentLanguage = ['all', 'kk', 'ru', 'en'].includes(contentLanguage) ? contentLanguage : 'all';
    state.difficultyFilter = ['all', 'intermediate', 'unrated'].includes(difficulty) ? difficulty : 'all';
    state.formatFilter = ['all', 'standard', 'extended', 'guided-analysis', 'document', 'branching'].includes(format) ? format : 'all';
    state.timeFilter = ['all', 'short', 'long'].includes(time) ? time : 'all';
    const sort = params.get('sort');
    state.caseSort = ['default', 'title-asc', 'title-desc'].includes(sort) ? sort : 'default';
    state.publicSearch = (params.get('q') || '').slice(0, 120);
    state.explorerPage = Math.max(1, Number.parseInt(params.get('page') || '1', 10) || 1);
    const selectedId = params.get('case');
    const validSelectedId = selectedId && getPublishedCases().some((item) => item.id === selectedId);
    state.catalogView = params.get('view') === 'trainer' && validSelectedId ? 'trainer' : 'catalog';
    state.selectedCaseId = validSelectedId ? selectedId : null;
    document.body.classList.toggle('catalog-mode', state.catalogView === 'catalog');
    const filtered = getFilteredCases();
    if (!filtered.some((item) => item.id === state.selectedCaseId)) {
      state.selectedCaseId = filtered[0]?.id || null;
    }
    const search = document.getElementById('publicCaseSearch');
    if (search) search.value = state.publicSearch;
    const sortControl = document.getElementById('caseSortSelect');
    if (sortControl) sortControl.value = state.caseSort;
    const contentLanguageControl = document.getElementById('caseContentLanguage');
    if (contentLanguageControl) contentLanguageControl.value = state.contentLanguage;
    const difficultyControl = document.getElementById('caseDifficultyFilter');
    if (difficultyControl) difficultyControl.value = state.difficultyFilter;
    const formatControl = document.getElementById('caseFormatFilter');
    if (formatControl) formatControl.value = state.formatFilter;
    const timeControl = document.getElementById('caseTimeFilter');
    if (timeControl) timeControl.value = state.timeFilter;
    document.querySelectorAll('[data-stfilter]').forEach((button) => {
      button.classList.toggle('active', button.dataset.stfilter === state.statusFilter);
    });
  }

  function syncCatalogLocation(historyMode = 'replace') {
    if (!document.getElementById('categoryFilters')) return;
    const url = new URL(window.location.href);
    const values = {
      category: state.selectedCategory === 'all' ? '' : state.selectedCategory,
      status: state.statusFilter === 'all' ? '' : state.statusFilter,
      caseLanguage: state.contentLanguage === 'all' ? '' : state.contentLanguage,
      difficulty: state.difficultyFilter === 'all' ? '' : state.difficultyFilter,
      format: state.formatFilter === 'all' ? '' : state.formatFilter,
      time: state.timeFilter === 'all' ? '' : state.timeFilter,
      sort: state.caseSort === 'default' ? '' : state.caseSort,
      q: state.publicSearch.trim().slice(0, 120),
      page: state.explorerPage > 1 ? String(state.explorerPage) : '',
      case: state.catalogView === 'trainer' ? (state.selectedCaseId || '') : '',
      view: state.catalogView === 'trainer' ? 'trainer' : ''
    };
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    const currentState = window.history.state && typeof window.history.state === 'object' && !Array.isArray(window.history.state)
      ? window.history.state
      : {};
    const push = historyMode === 'push' || (historyMode === 'search' && currentState.lcCatalogSearchDraft !== true);
    window.history.replaceState({
      ...currentState,
      lcCatalog: true,
      lcCatalogScrollY: window.scrollY,
      lcCatalogSearchDraft: currentState.lcCatalogSearchDraft === true
    }, '', window.location.href);
    const nextState = {
      lcCatalog: true,
      lcCatalogScrollY: window.scrollY,
      lcCatalogSearchDraft: historyMode === 'search'
    };
    if (push) window.history.pushState(nextState, '', url);
    else window.history.replaceState(nextState, '', url);
  }

  function rememberCatalogEntry() {
    if (!document.getElementById('categoryFilters')) return;
    const currentState = window.history.state && typeof window.history.state === 'object' && !Array.isArray(window.history.state)
      ? window.history.state
      : {};
    window.history.replaceState({
      ...currentState,
      lcCatalog: true,
      lcCatalogScrollY: window.scrollY,
      lcCatalogSearchDraft: false
    }, '', window.location.href);
  }

  function loadCatalogDisplay() {
    try {
      const saved = JSON.parse(localStorage.getItem(CATALOG_DISPLAY_KEY) || '{}');
      return {
        layout: saved.layout === 'list' ? 'list' : 'grid',
        density: ['comfortable', 'compact'].includes(saved.density) ? saved.density : 'standard'
      };
    } catch { return { layout: 'grid', density: 'standard' }; }
  }

  function saveCatalogDisplay() {
    try {
      localStorage.setItem(CATALOG_DISPLAY_KEY, JSON.stringify({ layout: state.catalogLayout, density: state.catalogDensity }));
      return true;
    } catch { return false; }
  }

  function updateCatalogDisplayControls() {
    const grid = document.getElementById('caseExplorerGrid');
    if (grid) {
      grid.dataset.layout = state.catalogLayout;
      grid.dataset.density = state.catalogDensity;
    }
    document.querySelectorAll('[data-catalog-layout]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.catalogLayout === state.catalogLayout));
    });
    const density = document.getElementById('caseCatalogDensity');
    if (density) density.value = state.catalogDensity;
  }

  function renderCatalogFeedback(key = catalogFeedbackKey) {
    if (key) catalogFeedbackKey = key;
    const feedback = document.getElementById('caseExplorerFeedback');
    if (feedback) feedback.textContent = CATALOG_FEEDBACK[catalogFeedbackKey]?.[state.lang] || '';
  }

  function getCategoryLabel(catId) {
    const found = LEGAL_CATEGORIES.find((c) => c.id === catId);
    return found ? (found[state.lang] || found.ru || found.kk) : catId;
  }

  function renderCaseList() {
    const list = document.getElementById('caseList');
    if (!list) return;
    const filtered = getFilteredCases();
    renderCaseExplorer(filtered);
    const countEl = document.getElementById('filteredCount');
    if (countEl) countEl.textContent = filtered.length;

    if (filtered.length === 0) {
      list.innerHTML = `<div class="case-empty-state lc-card" data-lc-card-kind="case" data-lc-card-state="empty"><p class="lc-card__state" role="status">${L('По этим условиям кейсов не найдено. Снимите часть фильтров или очистите поиск.','Бұл шарттар бойынша кейстер табылмады. Кейбір сүзгілерді алып тастаңыз немесе іздеуді тазалаңыз.','No cases match these filters. Remove a filter or clear your search.')}</p><button type="button" class="btn btn-outline btn-xs" data-reset-case-filters>${L('Сбросить фильтры','Сүзгілерді тазарту','Reset filters')}</button></div>`;
      list.querySelector('[data-reset-case-filters]').onclick = () => {
        state.selectedCategory = 'all';
        state.statusFilter = 'all';
        state.contentLanguage = 'all';
        state.difficultyFilter = 'all';
        state.formatFilter = 'all';
        state.timeFilter = 'all';
        state.caseSort = 'default';
        state.publicSearch = '';
        state.explorerPage = 1;
        const search = document.getElementById('publicCaseSearch');
        if (search) search.value = '';
        const sortControl = document.getElementById('caseSortSelect');
        if (sortControl) sortControl.value = 'default';
        const contentLanguageControl = document.getElementById('caseContentLanguage');
        if (contentLanguageControl) contentLanguageControl.value = 'all';
        document.getElementById('caseDifficultyFilter').value = 'all';
        document.getElementById('caseFormatFilter').value = 'all';
        document.getElementById('caseTimeFilter').value = 'all';
        document.querySelectorAll('[data-stfilter]').forEach((button) => {
          button.classList.toggle('active', button.dataset.stfilter === 'all');
        });
        state.selectedCaseId = getFilteredCases()[0]?.id || null;
        syncCatalogLocation('push');
        renderCategoryFilters();
        renderCaseList();
        renderWorkspace();
      };
      updateScoreDisplay();
      return;
    }

    list.innerHTML = filtered.map((item, idx) => {
      const active = item.id === state.selectedCaseId ? 'active' : '';
      const answered = state.progress[item.id] !== undefined;
      const isRight = answered && state.progress[item.id] === item.correct;
      const star = state.bookmarks.includes(item.id) ? '★ ' : '';
      const badge = answered ? (isRight ? '✓' : '✕') : `#${idx + 1}`;
      return `
        <button type="button" class="case-item-btn ${active}" data-id="${item.id}">
          <div class="case-item-meta">
            <span>${star}${getCategoryLabel(item.category)}</span>
            <span>${badge}</span>
          </div>
          <div class="case-item-title">${escapeHtml(localizeCase(item.title, item, 'title'))}</div>
        </button>
      `;
    }).join('');

    list.querySelectorAll('.case-item-btn').forEach((btn) => {
      btn.onclick = () => {
        state.selectedCaseId = btn.dataset.id;
        state.hintShownForCase = null;
        syncCatalogLocation('push');
        renderCaseList();
        renderWorkspace();
      };
    });

    updateScoreDisplay();
  }

  function localizeCase(value, item = null, field = '') {
    if (item && field && typeof window.localizeLegalCaseField === 'function') {
      return window.localizeLegalCaseField(item, field, state.lang);
    }
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') return value[state.lang] || value.ru || value.kk || '';
    return value || '';
  }

  function officialCaseSourceLink(item) {
    const links = [];
    try {
      const url = new URL(item?.lawUrl);
      if (url.protocol === 'https:' && url.hostname === 'adilet.zan.kz' && /^\/(?:rus|kaz|eng)\/docs\/[A-Za-z0-9_/-]+$/.test(url.pathname)) {
        links.push(`<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${L('Официальный источник', 'Ресми дереккөз', 'Official legal source')}</a>`);
      }
    } catch {}
    if (state.lang !== 'en' || !window.hasCompleteLegalCaseEnglishTranslation?.(item)) {
      return links.length ? `<div class="case-source-links">${links.join(' · ')}</div>` : '';
    }
    const translation = window.getLegalCaseEnglishTranslation?.(item);
    try {
      const url = new URL(translation?.sourceUrl);
      if (url.protocol === 'https:' && url.hostname === 'adilet.zan.kz' && !links.some(link => link.includes(escapeHtml(url.href)))) {
        links.push(`<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${L('Официальный источник', 'Ресми дереккөз', 'Official legal source')}</a>`);
      }
    } catch {}
    try {
      const url = new URL(translation?.guidanceSourceUrl);
      if (url.protocol === 'https:' && url.hostname === 'www.gov.kz') {
        links.push(`<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${L('Официальное предупреждение (рус.)', 'Ресми ескерту (орысша)', 'Official safety guidance (Russian)')}</a>`);
      }
    } catch {}
    try {
      const url = new URL(translation?.historicalSourceUrl);
      if (url.protocol === 'https:' && ['la.wikisource.org', 'www.fd.unl.pt'].includes(url.hostname)) {
        links.push(`<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${L('Исторический источник', 'Тарихи дереккөз', 'Historical reference')}</a>`);
      }
    } catch {}
    return links.join(' · ');
  }

  function verifiedCaseDocumentSourceLink(item) {
    const translation = window.getLegalCaseEnglishTranslation?.(item);
    try {
      const url = new URL(translation?.sourceUrl);
      if (url.protocol !== 'https:' || url.hostname !== 'adilet.zan.kz' || url.username || url.password) return '';
      return `<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${L('Официальный текст кодекса (англ.)', 'Кодекстің ресми мәтіні (ағылш.)', 'Official Code text (English)')} ↗</a>`;
    } catch (_) { return ''; }
  }

  function renderCaseExplorer(filtered) {
    const grid = document.getElementById('caseExplorerGrid');
    const meta = document.getElementById('caseExplorerMeta');
    const pagination = document.getElementById('caseExplorerPagination');
    if (!grid || !meta || !pagination) return;
    updateCatalogDisplayControls();

    const pageCount = Math.max(1, Math.ceil(filtered.length / CASE_EXPLORER_PAGE_SIZE));
    state.explorerPage = Math.min(Math.max(1, state.explorerPage), pageCount);
    const start = (state.explorerPage - 1) * CASE_EXPLORER_PAGE_SIZE;
    const items = filtered.slice(start, start + CASE_EXPLORER_PAGE_SIZE);
    meta.textContent = L(`Найдено кейсов: ${filtered.length}`, `Табылған кейстер: ${filtered.length}`, `${filtered.length} cases found`);

    if (!items.length) {
      grid.innerHTML = `<div class="case-explorer-empty lc-card" data-lc-card-kind="case" data-lc-card-state="empty"><p class="lc-card__state" role="status">${L('Подходящих кейсов не найдено. Измените фильтры или поиск.', 'Сәйкес кейстер табылмады. Сүзгілерді немесе іздеуді өзгертіңіз.', 'No cases match. Change your filters or search.')}</p><button type="button" class="btn btn-outline" data-explorer-reset>${L('Сбросить фильтры', 'Сүзгілерді тазарту', 'Reset filters')}</button></div>`;
      grid.querySelector('[data-explorer-reset]').onclick = () => {
        state.selectedCategory = 'all'; state.statusFilter = 'all'; state.caseSort = 'default'; state.publicSearch = ''; state.explorerPage = 1;
        state.contentLanguage = 'all';
        state.difficultyFilter = 'all';
        state.formatFilter = 'all';
        state.timeFilter = 'all';
        const search = document.getElementById('publicCaseSearch'); if (search) search.value = '';
        const sort = document.getElementById('caseSortSelect'); if (sort) sort.value = 'default';
        const contentLanguage = document.getElementById('caseContentLanguage'); if (contentLanguage) contentLanguage.value = 'all';
        document.getElementById('caseDifficultyFilter').value = 'all';
        document.getElementById('caseFormatFilter').value = 'all';
        document.getElementById('caseTimeFilter').value = 'all';
        document.querySelectorAll('[data-stfilter]').forEach((button) => button.classList.toggle('active', button.dataset.stfilter === 'all'));
        syncCatalogLocation('push'); renderCategoryFilters(); renderCaseList();
      };
      pagination.innerHTML = '';
      return;
    }

    grid.innerHTML = items.map((item, index) => {
      const answered = state.progress[item.id] !== undefined;
      const isRight = answered && state.progress[item.id] === item.correct;
      const bookmarked = state.bookmarks.includes(item.id);
      const status = answered ? (isRight ? L('Решён верно', 'Дұрыс шешілді', 'Solved correctly') : L('Есть ошибка', 'Қате бар', 'Review needed')) : L('Не пройден', 'Өтілмеген', 'Not started');
      const title = escapeHtml(localizeCase(item.title, item, 'title'));
      const description = escapeHtml(localizeCase(item.desc, item, 'desc'));
      const caseLaw = localizeCase(item.law, item, 'law');
      const metadata = window.LegalCaseExplorerMetadata;
      const difficulty = metadata?.getDifficulty(item) || 'unrated';
      const difficultyLabel = difficulty === 'beginner' ? L('Начальный уровень', 'Бастапқы деңгей', 'Beginner')
        : difficulty === 'intermediate' ? L('Средний уровень', 'Орта деңгей', 'Intermediate')
          : difficulty === 'advanced' ? L('Высокий уровень', 'Жоғары деңгей', 'Advanced')
            : L('Сложность не оценена', 'Күрделілігі бағаланбаған', 'Difficulty not rated');
      const formats = metadata?.getFormats(item) || [];
      const formatLabel = formats.some((format) => format !== 'multiple-choice')
        ? L('Расширенная практика', 'Кеңейтілген практикум', 'Extended practice')
        : L('Выбор ответа', 'Жауапты таңдау', 'Multiple choice');
      const estimatedMinutes = metadata?.estimateMinutes(item, window.getLegalCaseEnglishTranslation?.(item));
      const metadataHtml = Number.isFinite(estimatedMinutes)
        ? `<div class="case-explorer-metadata"><span>${difficultyLabel}</span><span>${formatLabel}</span><span>${L(`≈ ${estimatedMinutes} мин`, `≈ ${estimatedMinutes} мин`, `≈ ${estimatedMinutes} min`)}</span></div>`
        : '';
      const sourceLink = officialCaseSourceLink(item);
      const law = caseLaw ? `<p class="case-explorer-law"><strong>${L('Норма:', 'Норма:', 'Legal reference:')}</strong> ${escapeHtml(caseLaw)} ${sourceLink}</p>` : '';
      const bookmarkLabel = bookmarked
        ? L('Убрать из избранного', 'Таңдаулылардан алып тастау', 'Remove bookmark')
        : L('Добавить в избранное', 'Таңдаулыларға қосу', 'Add bookmark');
      return `<article class="case-explorer-card lc-card" data-lc-card-kind="case"><div class="case-explorer-card-top"><span class="case-explorer-category">${escapeHtml(getCategoryLabel(item.category))}</span><span class="case-explorer-status" data-state="${answered ? (isRight ? 'done' : 'review') : 'new'}">${status}</span><button type="button" class="case-explorer-bookmark" data-explorer-bookmark="${escapeHtml(item.id)}" aria-pressed="${bookmarked}" aria-label="${bookmarkLabel}" title="${bookmarkLabel}">${bookmarked ? '★' : '☆'}</button></div><h2>${title}</h2><p class="case-explorer-description">${description}</p>${metadataHtml}${law}<button type="button" class="btn btn-gold case-explorer-start" data-explorer-case="${escapeHtml(item.id)}">${L('Открыть кейс', 'Кейсті ашу', 'Open case')} <span aria-hidden="true">→</span></button></article>`;
    }).join('');

    grid.querySelectorAll('[data-explorer-bookmark]').forEach((button) => {
      button.onclick = () => {
        const id = button.dataset.explorerBookmark;
        const wasBookmarked = state.bookmarks.includes(id);
        if (wasBookmarked) state.bookmarks = state.bookmarks.filter((savedId) => savedId !== id);
        else state.bookmarks.push(id);
        let bookmarkSaved = true;
        try { saveBookmarks(); } catch { bookmarkSaved = false; }
        if (!bookmarkSaved) {
          if (wasBookmarked) state.bookmarks.push(id);
          else state.bookmarks = state.bookmarks.filter((savedId) => savedId !== id);
          renderCatalogFeedback('bookmarkStorageError');
          return;
        }
        const isSaved = !wasBookmarked;
        renderCatalogFeedback(isSaved ? 'bookmarkAdded' : 'bookmarkRemoved');
        if (state.statusFilter === 'bookmarked' && wasBookmarked) {
          renderCaseList();
          const nextBookmark = grid.querySelector('[data-explorer-bookmark]');
          if (nextBookmark) nextBookmark.focus();
          else renderCatalogFeedback('bookmarksEmpty');
          return;
        }
        const label = isSaved
          ? L('Убрать из избранного', 'Таңдаулылардан алып тастау', 'Remove bookmark')
          : L('Добавить в избранное', 'Таңдаулыларға қосу', 'Add bookmark');
        button.setAttribute('aria-pressed', String(isSaved));
        button.setAttribute('aria-label', label);
        button.title = label;
        button.textContent = isSaved ? '★' : '☆';
      };
    });

    grid.querySelectorAll('[data-explorer-case]').forEach((button) => {
      button.onclick = () => {
        state.selectedCaseId = button.dataset.explorerCase;
        state.catalogView = 'trainer';
        state.hintShownForCase = null;
        document.body.classList.remove('catalog-mode');
        syncCatalogLocation('push'); renderCategoryFilters(); renderCaseList(); renderWorkspace();
      };
    });

    if (pageCount <= 1) { pagination.innerHTML = ''; return; }
    pagination.innerHTML = `<button type="button" class="btn btn-outline" data-page="${state.explorerPage - 1}" ${state.explorerPage === 1 ? 'disabled' : ''} aria-label="${L('Предыдущая страница', 'Алдыңғы бет', 'Previous page')}">← ${L('Назад', 'Артқа', 'Back')}</button><span aria-live="polite">${L('Страница', 'Бет', 'Page')} ${state.explorerPage} ${L('из', '/', 'of')} ${pageCount}</span><button type="button" class="btn btn-outline" data-page="${state.explorerPage + 1}" ${state.explorerPage === pageCount ? 'disabled' : ''} aria-label="${L('Следующая страница', 'Келесі бет', 'Next page')}">${L('Далее', 'Келесі', 'Next')} →</button>`;
    pagination.querySelectorAll('[data-page]').forEach((button) => {
      button.onclick = () => { state.explorerPage = Number(button.dataset.page); syncCatalogLocation('push'); renderCaseExplorer(filtered); document.getElementById('caseExplorer')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
    });
  }

  function renderWorkspace() {
    const ws = document.getElementById('caseWorkspace');
    if (!ws) return;
    const filtered = getFilteredCases();
    const currentIndex = filtered.findIndex((c) => c.id === state.selectedCaseId);
    const current = filtered[currentIndex] || filtered[0];

    if (!current) {
      ws.innerHTML = `<p style="color:var(--ink-muted);">${L('Кейсы не найдены. Измените фильтр.','Кейстер табылмады. Сүзгіні өзгертіңіз.','No cases found. Change your filters.')}</p>`;
      return;
    }

    state.selectedCaseId = current.id;
    if (current.status === 'published' && /^[a-zA-Z0-9_-]{1,80}$/.test(current.id)) {
      try { sessionStorage.setItem('lc_last_opened_case_v1', current.id); } catch (_) {}
    }
    const chosen = state.progress[current.id];
    const hasAnswered = chosen !== undefined;
    const isBookmarked = state.bookmarks.includes(current.id);
    const showHint = state.hintShownForCase === current.id;
    const caseDraft = readCaseDraft(current.id);
    const casePro = readCasePro(current.id);
    const caseProBranches = caseProBranchesFor(current.id);
    const caseProRolePlay = caseProRolePlayFor(current.id);

    const currentTitle = localizeCase(current.title, current, 'title');
    const currentDescription = localizeCase(current.desc, current, 'desc');
    const currentLaw = localizeCase(current.law, current, 'law');
    const currentOptions = localizeCase(current.options, current, 'options') || [];
    const currentExplanation = localizeCase(current.explanation, current, 'explanation');
    const sourceLink = officialCaseSourceLink(current);
    const optionsHtml = currentOptions.map((opt, idx) => {
      let cls = 'option-btn';
      if (hasAnswered) {
        if (idx === current.correct) cls += ' is-correct';
        else if (idx === chosen) cls += ' is-wrong';
      }
      return `<button type="button" class="${cls}" data-opt="${idx}" ${hasAnswered ? 'disabled' : ''}>${idx + 1}. ${escapeHtml(opt)}</button>`;
    }).join('');

    const hintHtml = (!hasAnswered && showHint)
      ? `<div class="hint-box"><strong>${L('Нормативный ориентир:', 'Нормативтік бағдар:', 'Legal reference:')}</strong> ${escapeHtml(currentLaw)} ${sourceLink}</div>`
      : '';

    const explanationHtml = hasAnswered
      ? `<div class="explanation-box">
          <p id="caseAnswerFeedback" class="case-answer-feedback" role="status" aria-live="polite" aria-atomic="true" tabindex="-1"><strong>${chosen === current.correct ? L('Верно.', 'Дұрыс.', 'Correct.') : L('Неверно.', 'Қате.', 'Incorrect.')}</strong></p>
          <strong>${t('ws_basis')} ${escapeHtml(currentLaw)}</strong>
          <div>${escapeHtml(currentExplanation)}</div>
          ${sourceLink}
        </div>`
      : '';

    ws.innerHTML = `
      <div class="ws-meta">
        <span>${getCategoryLabel(current.category)} • ${currentIndex + 1} / ${filtered.length}</span>
        <div class="ws-tools">
          <button type="button" class="btn btn-outline btn-xs" id="toggleHintBtn">${t('ws_hint_btn')}</button>
          <button type="button" class="btn btn-outline btn-xs" id="toggleBookmarkBtn">${isBookmarked ? (state.lang === 'en' ? '★ Bookmarked' : state.lang === 'kk' ? '★ Таңдаулыда' : '★ В избранном') : t('ws_bookmark_btn')}</button>
        </div>
      </div>
      <h3 class="ws-title">${escapeHtml(currentTitle)}</h3>
      <div class="ws-desc">${escapeHtml(currentDescription)}</div>
      <section class="case-draft-panel" aria-labelledby="caseDraftLabel">
        <label id="caseDraftLabel" for="caseReasoningDraft">${L('Черновик разбора','Жағдайды талдау жазбасы','Case analysis draft')}</label>
        <textarea id="caseReasoningDraft" maxlength="${CASE_DRAFT_MAX_LENGTH}" rows="5" aria-describedby="caseDraftStatus" placeholder="${L('Запишите ход рассуждений или вопросы к кейсу…','Талдау жолын немесе кейске қатысты сұрақтарыңызды жазыңыз…','Write your reasoning or questions about this case…')}">${escapeHtml(caseDraft)}</textarea>
        <div class="case-draft-actions">
          <p id="caseDraftStatus" class="case-draft-status" role="status" aria-live="polite">${caseDraft ? L('Черновик сохранён в этом браузере.','Черновик осы браузерде сақталды.','Draft saved in this browser.') : L('Сохраняется только в этом браузере. Не вводите ИИН и конфиденциальные данные.','Тек осы браузерде сақталады. ЖСН мен құпия деректерді енгізбеңіз.','Saved only in this browser. Do not enter IIN or confidential information.')}</p>
          <button type="button" class="btn btn-outline btn-sm" id="clearCaseDraftBtn" ${caseDraft ? '' : 'hidden'}>${L('Очистить черновик','Черновикті тазарту','Clear draft')}</button>
        </div>
      </section>
      <details class="case-pro-panel" id="caseProPanel" ${casePro.answers.some((answer) => answer.trim()) ? 'open' : ''}>
        <summary><strong>CASE PRO</strong> · ${L('Пошаговый разбор кейса','Кейсті кезең-кезеңімен талдау','Step-by-step case analysis')}</summary>
        <p class="case-pro-privacy">${L('Ответы хранятся только в этом браузере и не отправляются в облако. Не вводите ИИН или конфиденциальные сведения.','Жауаптар тек осы браузерде сақталады және бұлтқа жіберілмейді. ЖСН немесе құпия мәліметтерді енгізбеңіз.','Answers stay in this browser and are not sent to the cloud. Do not enter IIN or confidential information.')}</p>
        <div class="case-pro-progress" role="status" aria-live="polite" id="caseProProgress">${L('Этап','Кезең','Step')} ${casePro.step + 1} / ${CASE_PRO_STEPS.length} · ${casePro.answers.filter((answer) => answer.trim()).length} ${L('заполнено','толтырылды','completed')}</div>
        <progress class="case-pro-meter" max="${CASE_PRO_STEPS.length}" value="${casePro.answers.filter((answer) => answer.trim()).length}" aria-label="${L('Заполненные этапы разбора','Толтырылған талдау кезеңдері','Completed analysis steps')}"></progress>
        <label class="case-pro-label" for="caseProAnswer">${state.lang === 'kk' ? CASE_PRO_STEPS[casePro.step].kk : state.lang === 'en' ? CASE_PRO_STEPS[casePro.step].en : CASE_PRO_STEPS[casePro.step].ru}</label>
        <p class="case-pro-hint">${state.lang === 'kk' ? CASE_PRO_STEPS[casePro.step].hintKk : state.lang === 'en' ? CASE_PRO_STEPS[casePro.step].hintEn : CASE_PRO_STEPS[casePro.step].hintRu}</p>
        <textarea id="caseProAnswer" maxlength="${CASE_PRO_MAX_LENGTH}" rows="4" aria-describedby="caseProStatus" placeholder="${L('Ваш учебный ответ…','Жауабыңыз…','Your study response…')}">${escapeHtml(casePro.answers[casePro.step])}</textarea>
        <p id="caseProStatus" class="case-pro-status" role="status" aria-live="polite">${L('Автосохранение в этом браузере.','Осы браузерде автоматты сақталады.','Autosaved in this browser.')}</p>
        <div class="case-pro-actions">
          <button type="button" class="btn btn-outline btn-sm" id="caseProPrev" ${casePro.step === 0 ? 'disabled' : ''}>${L('← Назад','← Артқа','← Back')}</button>
          <button type="button" class="btn btn-gold btn-sm" id="caseProNext" ${casePro.step >= CASE_PRO_STEPS.length - 1 ? 'disabled' : ''}>${L('Следующий этап →','Келесі кезең →','Next step →')}</button>
          <button type="button" class="btn btn-outline btn-sm" id="caseProClear" ${casePro.answers.some((answer) => answer.trim()) ? '' : 'hidden'}>${L('Очистить разбор','Талдауды тазарту','Clear analysis')}</button>
        </div>
        <section class="case-pro-review" id="caseProReview" ${casePro.answers.every((answer) => answer.trim()) ? '' : 'hidden'} aria-label="${L('Сводка разбора','Талдау қорытындысы','Analysis summary')}">
          <h4>${L('Ваш разбор готов к самопроверке','Өзін-өзі тексеруге арналған талдауыңыз дайын','Your analysis is ready for self-review')}</h4>
          <ol>${CASE_PRO_STEPS.map((step, index) => `<li><strong>${state.lang === 'kk' ? step.kk : state.lang === 'en' ? step.en : step.ru}</strong><p>${escapeHtml(casePro.answers[index])}</p></li>`).join('')}</ol>
          <p>${L('Теперь выберите учебный ответ ниже и сравните рассуждение с объяснением и ссылкой на источник.','Енді төмендегі оқу жауабын таңдап, талдауыңызды түсіндірме және дереккөзбен салыстырыңыз.','Now choose an answer below and compare your reasoning with the explanation and source.')}</p>
        </section>
      </details>
      <details class="case-pro-document" id="caseProDocumentPanel" ${casePro.documentDraft ? 'open' : ''}>
        <summary><strong>${L('Документная практика','Құжатпен жұмыс','Document exercise')}</strong> · ${L('Учебная записка по кейсу','Кейс бойынша оқу жазбасы','Case study memo')}</summary>
        <p>${L('Учебное задание по текущему кейсу. Это не юридическая консультация и не официальная форма; данные никуда не отправляются. Не указывайте настоящие ФИО, ИИН, контакты или конфиденциальные сведения.','Ағымдағы кейс бойынша оқу тапсырмасы. Бұл заңгерлік кеңес те, ресми нысан да емес; деректер ешқайда жіберілмейді. Нақты аты-жөнді, ЖСН-ды, байланыс деректерін немесе құпия мәліметтерді жазбаңыз.','A study task for the current case. This is not legal advice or an official form, and nothing is submitted. Do not enter real names, IIN, contact details, or confidential information.')}</p>
        <ol class="case-pro-document-outline">
          <li>${L('Отделите факты из условия от утверждений и предположений.','Шарттағы фактілерді тұжырымдар мен болжамдардан бөліңіз.','Separate scenario facts from claims and assumptions.')}</li>
          <li>${L('Сформулируйте правовой вопрос, который требует проверки.','Тексеруді қажет ететін құқықтық мәселені тұжырымдаңыз.','State the legal question that needs checking.')}</li>
          <li>${L('Запишите применимое правило и проверьте официальный источник и его актуальность.','Қолданылатын норманы жазып, ресми дереккөз бен оның өзектілігін тексеріңіз.','Note the potentially applicable rule and verify the official source and its current version.')}</li>
          <li>${L('Укажите, каких сведений не хватает и где предел вашего вывода.','Қандай мәліметтер жетіспейтінін және қорытындыңыздың шегін көрсетіңіз.','List missing information and the limits of your conclusion.')}</li>
        </ol>
        <div class="case-pro-document-source">${verifiedCaseDocumentSourceLink(current) || L('Проверьте официальный источник, указанный в материалах кейса.','Кейс материалдарында көрсетілген ресми дереккөзді тексеріңіз.','Verify the official source referenced in the case materials.')}</div>
        <label class="case-pro-label" for="caseProDocumentDraft">${L('Ваш учебный черновик','Оқу черновигіңіз','Your study draft')}</label>
        <textarea id="caseProDocumentDraft" maxlength="${CASE_PRO_DOC_MAX_LENGTH}" rows="8" aria-describedby="caseProDocumentStatus" placeholder="${L('Кейс / версия источника:\nФакты:\nВопрос и правило:\nЧто нужно проверить:\nНедостающие сведения и предел вывода:','Кейс / дереккөз нұсқасы:\nФактілер:\nМәселе мен норма:\nНені тексеру керек:\nЖетіспейтін мәліметтер мен қорытынды шегі:','Case / source version:\nFacts:\nIssue and rule:\nWhat to verify:\nMissing information and limits:')}">${escapeHtml(casePro.documentDraft)}</textarea>
        <p id="caseProDocumentStatus" class="case-pro-status" role="status" aria-live="polite">${L('Черновик сохраняется только в этом браузере.','Черновик тек осы браузерде сақталады.','Draft is saved only in this browser.')}</p>
        <button type="button" class="btn btn-outline btn-sm" id="caseProDocumentClear" ${casePro.documentDraft ? '' : 'hidden'}>${L('Очистить документный черновик','Құжат черновигін тазарту','Clear document draft')}</button>
      </details>
      <details class="case-pro-roleplay" id="caseProRolePlayPanel" ${casePro.rolePlayDraft ? 'open' : ''}>
        <summary><strong>${L('Ролевая практика','Рөлдік жаттығу','Role-play practice')}</strong> · ${L('Ответьте участнику учебной ситуации','Оқу жағдайына қатысушыға жауап беріңіз','Respond to a participant in the learning scenario')}</summary>
        <p>${L('Все реплики вымышлены. Вы выступаете в роли учебного помощника: задайте нейтральный вопрос, отделите факты от предположений и назовите, что нужно проверить. Это не консультация; текст не отправляется. Не вводите ИИН и конфиденциальные сведения.','Барлық сөздер ойдан шығарылған. Сіз оқу көмекшісі рөліндесіз: бейтарап сұрақ қойып, фактілерді болжамдардан бөліп, нені тексеру керегін атаңыз. Бұл кеңес емес; мәтін жіберілмейді. ЖСН және құпия мәліметтерді енгізбеңіз.','All dialogue is fictional. You are a learning peer: ask a neutral question, separate facts from assumptions, and say what needs verification. This is not advice; nothing is sent. Do not enter IIN or confidential information.')}</p>
        <div class="case-pro-roleplay-turn"><strong>${L('Собеседник','Әңгімелесуші','Other participant')}</strong><blockquote>${escapeHtml(state.lang === 'kk' ? caseProRolePlay.counterpart.kk : state.lang === 'en' ? caseProRolePlay.counterpart.en : caseProRolePlay.counterpart.ru)}</blockquote></div>
        <label class="case-pro-label" for="caseProRolePlayDraft">${L('Ваш ответ в учебной роли','Оқу рөліндегі жауабыңыз','Your response in the learning role')}</label>
        <textarea id="caseProRolePlayDraft" maxlength="${CASE_PRO_MAX_LENGTH}" rows="4" aria-describedby="caseProRolePlayStatus" placeholder="${L('Напишите нейтральный ответ и укажите, что нужно уточнить…','Бейтарап жауап жазып, нені нақтылау керегін көрсетіңіз…','Write a neutral response and say what needs clarification…')}">${escapeHtml(casePro.rolePlayDraft)}</textarea>
        <p id="caseProRolePlayStatus" class="case-pro-status" role="status" aria-live="polite">${casePro.rolePlayDraft ? L('Ответ сохранён только в этом браузере.','Жауап тек осы браузерде сақталды.','Response saved only in this browser.') : L('Автосохранение в этом браузере.','Осы браузерде автоматты сақталады.','Autosaved in this browser.')}</p>
        <section class="case-pro-roleplay-followup" id="caseProRolePlayFollowup" ${casePro.rolePlayDraft.trim() ? '' : 'hidden'} aria-live="polite"><strong>${L('Собеседник отвечает','Әңгімелесуші жауап береді','Other participant replies')}</strong><p>${escapeHtml(state.lang === 'kk' ? caseProRolePlay.followUp.kk : state.lang === 'en' ? caseProRolePlay.followUp.en : caseProRolePlay.followUp.ru)}</p></section>
        <ul class="case-pro-roleplay-checklist">
          <li>${L('Назовите подтверждённые факты отдельно от предположений.','Расталған фактілерді болжамдардан бөлек атаңыз.','State verified facts separately from assumptions.')}</li>
          <li>${L('Попросите недостающие сведения и проверьте актуальный официальный источник.','Жетіспейтін мәліметтерді сұрап, қолданыстағы ресми дереккөзді тексеріңіз.','Ask for missing information and check the current official source.')}</li>
          <li>${L('Не обещайте исход и не передавайте настоящие персональные данные.','Нәтижеге уәде бермеңіз және нақты дербес деректерді бермеңіз.','Do not promise an outcome or share real personal data.')}</li>
        </ul>
        <button type="button" class="btn btn-outline btn-sm" id="caseProRolePlayClear" ${casePro.rolePlayDraft.trim() ? '' : 'hidden'}>${L('Очистить ответ','Жауапты тазарту','Clear response')}</button>
      </details>
      ${caseProBranches.length ? `
      <details class="case-pro-branch" id="caseProBranchPanel" ${casePro.branchPath ? 'open' : ''}>
        <summary><strong>${L('Разветвлённый кейс','Тармақталған кейс','Branching case')}</strong> · ${L('Выберите продолжение ситуации','Жағдайдың жалғасын таңдаңыз','Choose how the scenario continues')}</summary>
        <p>${L('Все продолжения вымышлены и добавлены только для учебной практики. Они не меняют исходные факты кейса и не предрешают юридический результат. Ответ остаётся в этом браузере.','Барлық жалғасы оқу мақсаты үшін ойдан шығарылған. Олар кейстің бастапқы фактілерін өзгертпейді және құқықтық нәтижені алдын ала анықтамайды. Жауап осы браузерде қалады.','All follow-ups are fictional learning prompts. They do not change the original case facts or determine a legal outcome. Your response stays in this browser.')}</p>
        <div class="case-pro-branch-paths" role="group" aria-label="${L('Варианты продолжения','Жалғастыру нұсқалары','Scenario branches')}">
          ${caseProBranches.map((branch) => `<button type="button" class="case-pro-branch-path ${casePro.branchPath === branch.id ? 'is-selected' : ''}" data-case-pro-branch="${branch.id}" aria-pressed="${casePro.branchPath === branch.id}">${state.lang === 'kk' ? branch.title.kk : state.lang === 'en' ? branch.title.en : branch.title.ru}</button>`).join('')}
        </div>
        ${casePro.branchPath ? (() => {
          const branch = caseProBranches.find((item) => item.id === casePro.branchPath);
          if (!branch) return '';
          const localized = (entry) => state.lang === 'kk' ? entry.kk : state.lang === 'en' ? entry.en : entry.ru;
          return `<section class="case-pro-branch-followup" aria-labelledby="caseProBranchQuestion">
            <p class="case-pro-branch-reply">${localized(branch.reply)}</p>
            <h4 id="caseProBranchQuestion" tabindex="-1">${localized(branch.question)}</h4>
            <div class="case-pro-branch-options">${branch.options.map((option, index) => `<button type="button" class="case-pro-branch-option ${casePro.branchChoice === index ? (index === 0 ? 'is-correct' : 'is-wrong') : ''}" data-case-pro-choice="${index}" aria-pressed="${casePro.branchChoice === index}">${escapeHtml(localized(option))}</button>`).join('')}</div>
            ${casePro.branchChoice !== null ? `<p class="case-pro-branch-feedback" role="status" aria-live="polite">${casePro.branchChoice === 0 ? localized(branch.feedback) : localized(branch.retryFeedback || { ru: 'Попробуйте выбрать проверяемые сведения и не делать вывод только по неподтверждённому утверждению.', kk: 'Тексерілетін мәліметтерді таңдаңыз және расталмаған мәлімдемеге ғана сүйеніп қорытынды жасамаңыз.', en: 'Choose verifiable information and avoid relying only on an unconfirmed statement.' })}</p>` : ''}
          </section>`;
        })() : ''}
        <button type="button" class="btn btn-outline btn-sm" id="caseProBranchClear" ${casePro.branchPath ? '' : 'hidden'}>${L('Сбросить ветку','Тармақты тазарту','Reset branch')}</button>
      </details>` : ''}
      ${hintHtml}
      <div class="options-stack">${optionsHtml}</div>
      ${explanationHtml}
      <div class="ws-nav">
        <button type="button" class="btn btn-outline btn-sm" id="prevCaseBtn" ${currentIndex <= 0 ? 'disabled' : ''}>${t('ws_prev')}</button>
        <button type="button" class="btn btn-gold btn-sm" id="nextCaseBtn" ${currentIndex >= filtered.length - 1 ? 'disabled' : ''}>${t('ws_next')}</button>
      </div>
    `;

    const draftInput = document.getElementById('caseReasoningDraft');
    const draftStatus = document.getElementById('caseDraftStatus');
    const clearDraftBtn = document.getElementById('clearCaseDraftBtn');
    if (draftInput && draftStatus) {
      draftInput.addEventListener('input', () => {
        if (draftInput.value.length > CASE_DRAFT_MAX_LENGTH) draftInput.value = draftInput.value.slice(0, CASE_DRAFT_MAX_LENGTH);
        const saved = writeCaseDraft(current.id, draftInput.value);
        draftStatus.textContent = saved
          ? (draftInput.value.trim() ? L('Черновик сохранён в этом браузере.','Черновик осы браузерде сақталды.','Draft saved in this browser.') : L('Черновик очищен.','Черновик тазартылды.','Draft cleared.'))
          : L('Не удалось сохранить черновик. Скопируйте текст, чтобы не потерять его.','Черновик сақталмады. Мәтінді жоғалтпау үшін көшіріп алыңыз.','Draft could not be saved. Copy the text to avoid losing it.');
        if (clearDraftBtn) clearDraftBtn.hidden = !draftInput.value.trim();
      });
    }
    if (clearDraftBtn && draftInput && draftStatus) {
      clearDraftBtn.onclick = () => {
        const cleared = clearCaseDraft(current.id);
        if (cleared) {
          draftInput.value = '';
          clearDraftBtn.hidden = true;
          draftStatus.textContent = L('Черновик очищен.','Черновик тазартылды.','Draft cleared.');
          draftInput.focus();
        } else {
          draftStatus.textContent = L('Не удалось очистить черновик.','Черновикті тазарту мүмкін болмады.','Draft could not be cleared.');
        }
      };
    }

    const caseProInput = document.getElementById('caseProAnswer');
    const caseProStatus = document.getElementById('caseProStatus');
    const caseProPanel = document.getElementById('caseProPanel');
    const persistCasePro = () => writeCasePro(current.id, casePro);
    if (caseProInput && caseProStatus) {
      caseProInput.addEventListener('input', () => {
        casePro.answers[casePro.step] = caseProInput.value.slice(0, CASE_PRO_MAX_LENGTH);
        caseProStatus.textContent = persistCasePro()
          ? L('Разбор сохранён в этом браузере.','Талдау осы браузерде сақталды.','Analysis saved in this browser.')
          : L('Не удалось сохранить. Скопируйте текст, чтобы не потерять его.','Сақтау мүмкін болмады. Мәтінді көшіріп алыңыз.','Could not save. Copy the text to avoid losing it.');
        const count = casePro.answers.filter((answer) => answer.trim()).length;
        const progress = document.getElementById('caseProProgress');
        if (progress) progress.textContent = `${L('Этап','Кезең','Step')} ${casePro.step + 1} / ${CASE_PRO_STEPS.length} · ${count} ${L('заполнено','толтырылды','completed')}`;
        const meter = caseProPanel?.querySelector('progress');
        if (meter) meter.value = count;
        const clearButton = document.getElementById('caseProClear');
        if (clearButton) clearButton.hidden = count === 0;
        const review = document.getElementById('caseProReview');
        if (review) {
          review.hidden = count !== CASE_PRO_STEPS.length;
          if (!review.hidden) {
            const list = review.querySelector('ol');
            if (list) list.innerHTML = CASE_PRO_STEPS.map((step, index) => `<li><strong>${state.lang === 'kk' ? step.kk : state.lang === 'en' ? step.en : step.ru}</strong><p>${escapeHtml(casePro.answers[index])}</p></li>`).join('');
          }
        }
      });
    }
    const caseProPrev = document.getElementById('caseProPrev');
    if (caseProPrev && casePro.step > 0) caseProPrev.onclick = () => { casePro.answers[casePro.step] = caseProInput?.value || ''; casePro.step -= 1; persistCasePro(); renderWorkspace(); document.getElementById('caseProAnswer')?.focus(); };
    const caseProNext = document.getElementById('caseProNext');
    if (caseProNext && casePro.step < CASE_PRO_STEPS.length - 1) caseProNext.onclick = () => { casePro.answers[casePro.step] = caseProInput?.value || ''; casePro.step += 1; persistCasePro(); renderWorkspace(); document.getElementById('caseProAnswer')?.focus(); };
    const caseProClear = document.getElementById('caseProClear');
    if (caseProClear) caseProClear.onclick = () => {
      casePro.answers = Array(CASE_PRO_STEPS.length).fill('');
      casePro.step = 0;
      persistCasePro();
      renderWorkspace();
      document.getElementById('caseProPanel')?.setAttribute('open', '');
      document.getElementById('caseProAnswer')?.focus();
    };
    const documentDraftInput = document.getElementById('caseProDocumentDraft');
    const documentDraftStatus = document.getElementById('caseProDocumentStatus');
    const documentDraftClear = document.getElementById('caseProDocumentClear');
    if (documentDraftInput && documentDraftStatus) documentDraftInput.addEventListener('input', () => {
      casePro.documentDraft = documentDraftInput.value.slice(0, CASE_PRO_DOC_MAX_LENGTH);
      documentDraftStatus.textContent = persistCasePro()
        ? L('Черновик сохранён только в этом браузере.','Черновик тек осы браузерде сақталды.','Draft saved only in this browser.')
        : L('Не удалось сохранить. Скопируйте текст, чтобы не потерять его.','Сақтау мүмкін болмады. Мәтінді көшіріп алыңыз.','Could not save. Copy the text to avoid losing it.');
      if (documentDraftClear) documentDraftClear.hidden = !casePro.documentDraft.trim();
    });
    if (documentDraftClear && documentDraftInput) documentDraftClear.onclick = () => {
      casePro.documentDraft = '';
      const saved = persistCasePro();
      documentDraftInput.value = '';
      documentDraftClear.hidden = true;
      documentDraftStatus.textContent = saved
        ? L('Черновик очищен.','Черновик тазартылды.','Draft cleared.')
        : L('Не удалось сохранить изменение.','Өзгерісті сақтау мүмкін болмады.','Could not save the change.');
    };
    const rolePlayInput = document.getElementById('caseProRolePlayDraft');
    const rolePlayStatus = document.getElementById('caseProRolePlayStatus');
    const rolePlayFollowup = document.getElementById('caseProRolePlayFollowup');
    const rolePlayClear = document.getElementById('caseProRolePlayClear');
    if (rolePlayInput && rolePlayStatus) rolePlayInput.addEventListener('input', () => {
      casePro.rolePlayDraft = rolePlayInput.value.slice(0, CASE_PRO_MAX_LENGTH);
      rolePlayStatus.textContent = persistCasePro()
        ? L('Ответ сохранён только в этом браузере.','Жауап тек осы браузерде сақталды.','Response saved only in this browser.')
        : L('Не удалось сохранить. Скопируйте текст, чтобы не потерять его.','Сақтау мүмкін болмады. Мәтінді жоғалтпау үшін көшіріп алыңыз.','Could not save. Copy the text to avoid losing it.');
      if (rolePlayFollowup) rolePlayFollowup.hidden = !casePro.rolePlayDraft.trim();
      if (rolePlayClear) rolePlayClear.hidden = !casePro.rolePlayDraft.trim();
    });
    if (rolePlayClear && rolePlayInput && rolePlayStatus) rolePlayClear.onclick = () => {
      casePro.rolePlayDraft = '';
      const saved = persistCasePro();
      rolePlayInput.value = '';
      rolePlayClear.hidden = true;
      if (rolePlayFollowup) rolePlayFollowup.hidden = true;
      rolePlayStatus.textContent = saved
        ? L('Ответ очищен.','Жауап тазартылды.','Response cleared.')
        : L('Не удалось сохранить изменение.','Өзгерісті сақтау мүмкін болмады.','Could not save the change.');
    };
    const caseProBranchPanel = document.getElementById('caseProBranchPanel');
    if (caseProBranchPanel) caseProBranchPanel.querySelectorAll('[data-case-pro-branch]').forEach((button) => {
      button.onclick = () => {
        casePro.branchPath = caseProBranchesFor(current.id).some((branch) => branch.id === button.dataset.caseProBranch) ? button.dataset.caseProBranch : '';
        casePro.branchChoice = null;
        persistCasePro();
        renderWorkspace();
        const panel = document.getElementById('caseProBranchPanel');
        if (panel) panel.open = true;
        document.getElementById('caseProBranchQuestion')?.focus();
      };
    });
    if (caseProBranchPanel) caseProBranchPanel.querySelectorAll('[data-case-pro-choice]').forEach((button) => {
      button.onclick = () => {
        const selected = Number(button.dataset.caseProChoice);
        const branch = caseProBranchesFor(current.id).find((item) => item.id === casePro.branchPath);
        casePro.branchChoice = branch && Number.isInteger(selected) && selected >= 0 && selected < branch.options.length ? selected : null;
        persistCasePro();
        renderWorkspace();
        const panel = document.getElementById('caseProBranchPanel');
        if (panel) panel.open = true;
        document.querySelector(`[data-case-pro-choice="${casePro.branchChoice}"]`)?.focus();
      };
    });
    const caseProBranchClear = document.getElementById('caseProBranchClear');
    if (caseProBranchClear) caseProBranchClear.onclick = () => {
      casePro.branchPath = '';
      casePro.branchChoice = null;
      persistCasePro();
      renderWorkspace();
      const panel = document.getElementById('caseProBranchPanel');
      if (panel) panel.open = true;
      panel?.querySelector('[data-case-pro-branch]')?.focus();
    };

    const hintBtn = document.getElementById('toggleHintBtn');
    if (hintBtn) {
      hintBtn.onclick = () => {
        state.hintShownForCase = showHint ? null : current.id;
        renderWorkspace();
      };
    }

    const bmBtn = document.getElementById('toggleBookmarkBtn');
    if (bmBtn) {
      bmBtn.onclick = () => {
        if (isBookmarked) state.bookmarks = state.bookmarks.filter((id) => id !== current.id);
        else state.bookmarks.push(current.id);
        saveBookmarks();
        renderCaseList();
        renderWorkspace();
      };
    }

    ws.querySelectorAll('.option-btn').forEach((btn) => {
      btn.onclick = () => {
        const picked = parseInt(btn.dataset.opt, 10);
        state.progress[current.id] = picked;
        saveProgress();

        if (!sessionStorage.getItem('lc_demo5')) { if (!state.caseStats[current.id]) state.caseStats[current.id] = { attempts: 0, wrong: 0 };
        state.caseStats[current.id].attempts += 1;
        if (picked !== current.correct) state.caseStats[current.id].wrong += 1;
        saveCaseStats(); }

        renderCaseList();
        renderWorkspace();
        document.getElementById('caseAnswerFeedback')?.focus();
      };
    });

    const prevBtn = document.getElementById('prevCaseBtn');
    if (prevBtn && currentIndex > 0) {
      prevBtn.onclick = () => {
        state.selectedCaseId = filtered[currentIndex - 1].id;
        state.explorerPage = Math.floor((currentIndex - 1) / CASE_EXPLORER_PAGE_SIZE) + 1;
        syncCatalogLocation('push');
        state.hintShownForCase = null;
        renderCaseList();
        renderWorkspace();
      };
    }

    const nextBtn = document.getElementById('nextCaseBtn');
    if (nextBtn && currentIndex < filtered.length - 1) {
      nextBtn.onclick = () => {
        state.selectedCaseId = filtered[currentIndex + 1].id;
        state.explorerPage = Math.floor((currentIndex + 1) / CASE_EXPLORER_PAGE_SIZE) + 1;
        syncCatalogLocation('push');
        state.hintShownForCase = null;
        renderCaseList();
        renderWorkspace();
      };
    }
  }

  function updateScoreDisplay() {
    const el = document.getElementById('scoreDisplay');
    const fill = document.getElementById('trainerProgressFill');
    const meta = document.getElementById('trainerProgressMeta');
    const claimBtn = document.getElementById('claimCertBtn');
    const metrics = computeProgressMetrics(state.progress);

    if (el) {
      el.textContent = `${metrics.correctCount} / ${metrics.totalSolved} (${metrics.accuracy}%)`;
    }
    if (fill) {
      const pctOfAll = metrics.totalPublished > 0 ? Math.min(100, Math.round((metrics.totalSolved / metrics.totalPublished) * 100)) : 0;
      fill.style.width = `${pctOfAll}%`;
    }
    if (meta) {
      meta.innerHTML = `
        <span>${L(`Решено: ${metrics.totalSolved} из ${metrics.totalPublished} • Точность:`,`Шешілді: ${metrics.totalSolved}/${metrics.totalPublished} • Дәлдік:`,`Solved: ${metrics.totalSolved} of ${metrics.totalPublished} • Accuracy:`)} <strong>${metrics.accuracy}%</strong></span>
        <span>${L('Результаты в этом браузере не подтверждают право на сертификат.','Бұл браузердегі нәтиже сертификат алу құқығын растамайды.','Results in this browser do not verify certificate eligibility.')}</span>
      `;
    }
    const dashboard = document.getElementById('learningDashboard');
    if (dashboard) {
      const kk = state.lang === 'kk';
      const pub = getPublishedCases();
      dashboard.innerHTML = `<h3>${L('Личная аналитика обучения','Жеке оқу нәтижелері','Learning results')}</h3><div class="lc-metrics"><span>${L('Решено','Шешілді','Solved')} <b>${metrics.totalSolved}/${metrics.totalPublished}</b></span><span>${L('Верно','Дұрыс','Correct')} <b>${metrics.correctCount}</b></span><span>${L('Ошибки','Қате','Incorrect')} <b>${metrics.totalSolved-metrics.correctCount}</b></span><span>${L('Точность','Дәлдік','Accuracy')} <b>${metrics.accuracy}%</b></span></div><details><summary>${L('Результаты по отраслям права','Құқық салалары бойынша','Results by area of law')}</summary><div class="lc-branches">${LEGAL_CATEGORIES.filter(c=>c.id!=='all').map(c=>{const items=pub.filter(x=>x.category===c.id);const done=items.filter(x=>state.progress[x.id]!==undefined);const correct=done.filter(x=>state.progress[x.id]===x.correct).length;return `<div><span>${escapeHtml(c[state.lang])}</span><progress max="${items.length||1}" value="${correct}"></progress><small>${correct}/${items.length}</small></div>`}).join('')}</div></details><p class="lc-note">${L('Это локальная учебная статистика, а не подтверждённая оценка. LEGAL CASE сейчас не выдаёт и не проверяет сертификаты.','Бұл — браузердегі оқу статистикасы, расталған бағалау емес. Қазір LEGAL CASE сертификат бермейді және тексермейді.','This is browser-local learning history, not a verified grade. LEGAL CASE does not currently issue or verify certificates.')}</p>`;
    }
    renderAchievements(metrics);
    if (claimBtn) {
      claimBtn.style.display = 'none';
      claimBtn.onclick = null;
    }
  }

  function handleAutoCertificateClaim() {
    alert(L('Сервис проверяемых сертификатов пока не подключён. Локальный прогресс не подтверждает личность или результат.','Тексерілетін сертификат қызметі әлі қосылмаған. Браузердегі прогресс тұлға мен нәтижені растамайды.','Verified certificates are not available yet. Browser-local progress does not verify identity or results.'));
  }

  function openCertificateModal(cert) {
    const body = document.getElementById('certViewBody');
    if (!body || !cert) return;
    const issuedDate = Date.parse(cert.issuedAt);
    const locale = state.lang === 'kk' ? 'kk-KZ' : state.lang === 'en' ? 'en-US' : 'ru-RU';
    const dateStr = Number.isFinite(issuedDate) ? new Date(issuedDate).toLocaleDateString(locale) : L('Не указана','Көрсетілмеген','Not recorded');
    const storedIin = String(cert.iin || '');
    const maskedIin = storedIin ? `${'•'.repeat(Math.max(0, storedIin.length - 4))}${storedIin.slice(-4)}` : L('Не указан','Көрсетілмеген','Not recorded');
    const revokedHtml = cert.status === 'revoked'
      ? `<div class="cert-revoked-banner">${L('В старой локальной записи указано «отозвано». Это не проверено сервером.','Ескі жергілікті жазбада «қайтарылды» деп көрсетілген. Сервер тексерген жоқ.','The old local record says “revoked”; this has not been verified by a server.')}</div>`
      : '';
    const dialogTitle = document.querySelector('#certViewModal .modal-head h3');
    if (dialogTitle) dialogTitle.textContent = L('Локальная учебная запись','Жергілікті оқу жазбасы','Local learning record');
    const printButton = document.getElementById('printCertBtn');
    if (printButton) printButton.textContent = L('Печать / PDF','Басып шығару / PDF','Print / PDF');

    body.innerHTML = `
      ${revokedHtml}
      <div class="cert-sheet" id="certPrintArea">
        <div class="cert-demo-label">${L('УЧЕБНАЯ ЗАПИСЬ • НЕ ОФИЦИАЛЬНЫЙ СЕРТИФИКАТ','ОҚУ ЖАЗБАСЫ • РЕСМИ СЕРТИФИКАТ ЕМЕС','LEARNING RECORD • NOT AN OFFICIAL CERTIFICATE')}</div><div class="cert-kicker">LEGAL CASE</div>
        <h2 class="cert-title">${L('Локальная запись обучения','Жергілікті оқу жазбасы','Local learning record')}</h2>
        <p class="cert-verification-notice" role="note">${L('Сведения взяты из локального хранилища браузера. Личность и результат не проверялись сервером; подлинность этой записи нельзя проверить.','Мәліметтер браузердің жергілікті жадынан алынған. Тұлға мен нәтижені сервер тексермеген; жазбаның түпнұсқалығын растау мүмкін емес.','Details come from this browser’s local storage. Identity and results were not server-verified; this record cannot be authenticated.')}</p>
        <div class="cert-recipient">${escapeHtml(String(cert.fio || L('Участник','Қатысушы','Learner')))}</div>
        <div class="cert-meta-grid">
          <div><span>${L('Идентификатор старой записи:','Ескі жазба идентификаторы:','Old record ID:')}</span><br><strong>${escapeHtml(String(cert.certId || '—'))}</strong></div>
          <div><span>${L('ИИН (маскировано):','ЖСН (жасырылған):','IIN (masked):')}</span><br><strong>${escapeHtml(maskedIin)}</strong></div>
          <div><span>${L('Контекст в старой записи:','Ескі жазбадағы контекст:','Context in old record:')}</span><br><strong>${escapeHtml(String(cert.org || '—'))}</strong></div>
          <div><span>${L('Локальный результат:','Жергілікті нәтиже:','Local result:')}</span><br><strong>${cert.accuracy != null ? `${escapeHtml(String(cert.accuracy))}% · ` : ''}${escapeHtml(String(cert.reason || '—'))}</strong></div>
          <div><span>${L('Дата в локальной записи:','Жергілікті жазбадағы күн:','Date in local record:')}</span><br><strong>${dateStr}</strong></div>
        </div>
      </div>
    `;
    openModal('certViewModal');
  }

  function renderFAQ() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQ_DATA.map((item) => `
      <details class="faq-item" data-help-topic="${escapeHtml(item.topic)}">
        <summary class="faq-q">
          <span>${escapeHtml(item.q[state.lang] || item.q.ru || item.q.kk)}</span>
          <span class="faq-toggle" aria-hidden="true">+</span>
        </summary>
        <div class="faq-a">${escapeHtml(item.a[state.lang] || item.a.ru || item.a.kk)}</div>
      </details>
    `).join('');
  }

  const modalReturnFocus = new WeakMap();

  function getModalFocusableElements(modal) {
    return [...modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter((node) => !node.hidden && node.getAttribute('aria-hidden') !== 'true' && node.getClientRects().length > 0);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) {
      if (!el.classList.contains('open')) modalReturnFocus.set(el, document.activeElement);
      const heading = el.querySelector('.modal-head h3, .modal-head h2');
      if (heading) {
        if (!heading.id) heading.id = `${id}-title`;
        el.setAttribute('aria-labelledby', heading.id);
      }
      const closeLabel = state.lang === 'kk' ? 'Терезені жабу' : state.lang === 'en' ? 'Close dialog' : 'Закрыть диалоговое окно';
      el.querySelectorAll('.modal-close').forEach((button) => button.setAttribute('aria-label', closeLabel));
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-hidden', 'false');
      el.classList.add('open');
      el.scrollTop = 0;
      const focusTarget = getModalFocusableElements(el)[0];
      focusTarget?.focus({ preventScroll: true });
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('aria-modal', 'false');
    const opener = modalReturnFocus.get(el);
    modalReturnFocus.delete(el);
    if (opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
  }

  function openProfileModal() {
    if (!state.currentUser) return;
    const metrics = computeProgressMetrics(state.progress);
    document.getElementById('profFioDisplay').textContent = state.currentUser.fio;
    const profileIin = String(state.currentUser.iin || '');
    document.getElementById('profIinDisplay').textContent = profileIin ? `${'•'.repeat(Math.max(0, profileIin.length - 4))}${profileIin.slice(-4)}` : '—';
    document.getElementById('profOrgDisplay').textContent = state.currentUser.org || '—';
    document.getElementById('profStatsDisplay').textContent = `Решено ${metrics.totalSolved} из ${metrics.totalPublished} • Точность ${metrics.accuracy}%`;
    document.getElementById('profEmail').value = state.currentUser.email || '';
    document.getElementById('profNewPass').value = '';
    document.getElementById('profEmailError').textContent = '';
    document.getElementById('profPassError').textContent = '';
    document.getElementById('profSavedMsg').textContent = '';

    const userCerts = state.certificates.filter((c) => c.iin === state.currentUser.iin);
    const certBox = document.getElementById('profCertSection');
    if (userCerts.length > 0) {
      certBox.innerHTML = `
        <div class="locked-box">
          <div style="font-weight:600;color:var(--gold);margin-bottom:8px;">${L(`Старые локальные записи (${userCerts.length}) — не подтверждены`,`Ескі жергілікті жазбалар (${userCerts.length}) — расталмаған`,`Earlier local records (${userCerts.length}) — unverified`)}</div>
          ${userCerts.map((c) => `
            <div class="locked-row" style="align-items:center;">
              <span><strong>${escapeHtml(String(c.certId || '—'))}</strong> · ${L('не проверено сервером','сервер тексермеген','not server-verified')}</span>
              <button type="button" class="btn btn-gold btn-xs" data-open-user-cert="${escapeHtml(String(c.certId || ''))}">${L('Просмотреть / Печать','Қарау / Басып шығару','View / Print')}</button>
            </div>
          `).join('')}
        </div>
        <p class="modal-note">${L('Это сохранённые в браузере записи, а не официальные сертификаты. Записи оставлены без изменений.','Бұлар браузерде сақталған жазбалар, ресми сертификаттар емес. Жазбалар өзгертілмеді.','These are browser-stored records, not official certificates. The records were left unchanged.')}</p>
      `;
      certBox.querySelectorAll('[data-open-user-cert]').forEach((btn) => {
        btn.onclick = () => {
          const found = state.certificates.find((x) => x.certId === btn.dataset.openUserCert);
          if (found) openCertificateModal(found);
        };
      });
    } else {
      certBox.innerHTML = `<p class="modal-note">${L('Проверяемые сертификаты пока не выдаются. Локальный прогресс не подтверждает личность или результат.','Тексерілетін сертификаттар әзірге берілмейді. Жергілікті прогресс тұлға мен нәтижені растамайды.','Verified certificates are not available yet. Local progress does not verify identity or results.')}</p>`;
    }

    openModal('profileModal');
  }

  function initRegistrationAndProfile() {
    document.querySelectorAll('[data-authmode]').forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.authmode;
        document.querySelectorAll('[data-authmode]').forEach((b) => b.classList.toggle('active', b === btn));
        document.getElementById('localRegistrationNotice').style.display = mode === 'register' ? 'grid' : 'none';
        document.getElementById('userLoginForm').style.display = mode === 'login' ? 'block' : 'none';
      };
    });

    const userLoginForm = document.getElementById('userLoginForm');
    if (userLoginForm) {
      userLoginForm.onsubmit = (e) => {
        e.preventDefault();
        const iin = document.getElementById('loginUserIin').value.trim();
        const pass = document.getElementById('loginUserPass').value;
        const errEl = document.getElementById('userLoginError');
        errEl.textContent = '';

        const found = state.users.find((u) => u.iin === iin && u.pass === pass && !u.blocked);
        if (!found) {
          errEl.textContent = L('Пользователь с таким ИИН не найден или пароль неверный.', 'Мұндай ЖСН бар пайдаланушы табылмады немесе құпиясөз қате.', 'No local profile matched that IIN and password.');
          return;
        }
        sessionStorage.removeItem('lc_demo5'); state.currentUser = found;
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(found));
        loadPersonalProgress();
        loadPersonalBookmarks();
        userLoginForm.reset();
        saveProgress();

        closeModal('registerModal');
        renderUserStatus();
        renderCaseList();
        renderWorkspace();
      };
    }

    const profForm = document.getElementById('profileForm');
    if (profForm) {
      profForm.onsubmit = (e) => {
        e.preventDefault();
        if (!state.currentUser) return;

        const email = document.getElementById('profEmail').value.trim();
        const newPass = document.getElementById('profNewPass').value;
        document.getElementById('profEmailError').textContent = '';
        document.getElementById('profPassError').textContent = '';
        document.getElementById('profSavedMsg').textContent = '';

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          document.getElementById('profEmailError').textContent = t('err_email');
          return;
        }
        if (newPass && newPass.length < 6) {
          document.getElementById('profPassError').textContent = t('err_pass');
          return;
        }

        const updatedUser = {
          ...state.currentUser,
          email,
          pass: newPass ? newPass : state.currentUser.pass
        };

        state.currentUser = updatedUser;
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));

        const idx = state.users.findIndex((u) => u.iin === updatedUser.iin);
        if (idx >= 0) {
          state.users[idx] = { ...state.users[idx], email: updatedUser.email, pass: updatedUser.pass };
          saveUsers();
        }

        renderUserStatus();
        document.getElementById('profSavedMsg').textContent = state.lang === 'kk' ? 'Деректер сақталды.' : 'Изменения сохранены.';
      };
    }
  }

  async function translateText(text, langpair) {
    if (!text.trim()) return '';
    throw new Error('External translation disabled in competition build; enter both languages manually.');
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langpair)}`;
    const res = await fetch(url);
    const data = await res.json();
    return (data && data.responseData && data.responseData.translatedText) ? data.responseData.translatedText : text;
  }

  function resetCaseEditor() {
    state.editingCaseId = null;
    document.getElementById('addCaseForm').reset();
    document.getElementById('caseEditorHeading').textContent = 'Новый кейс';
    document.getElementById('saveCaseSubmitBtn').textContent = 'Сохранить кейс';
    document.getElementById('translateStatusMsg').textContent = '';
  }

  function openCaseEditorForEdit(caseObj, isDuplicate = false) {
    state.editorOpen = true;
    state.editingCaseId = isDuplicate ? null : caseObj.id;
    document.getElementById('caseEditorCard').style.display = 'block';
    document.getElementById('caseEditorHeading').textContent = isDuplicate ? `Копия кейса (${caseObj.id})` : `Редактирование (${caseObj.id})`;
    document.getElementById('saveCaseSubmitBtn').textContent = isDuplicate ? 'Создать копию' : 'Обновить кейс';

    document.getElementById('newCaseCategory').value = caseObj.category;
    document.getElementById('newCaseLaw').value = caseObj.law || '';
    document.getElementById('newCaseTitleRu').value = caseObj.title.ru || '';
    document.getElementById('newCaseDescRu').value = caseObj.desc.ru || '';
    document.getElementById('newCaseOptsRu').value = (caseObj.options.ru || []).join('\n');
    document.getElementById('newCaseExpRu').value = caseObj.explanation.ru || '';

    document.getElementById('newCaseTitleKk').value = caseObj.title.kk || '';
    document.getElementById('newCaseDescKk').value = caseObj.desc.kk || '';
    document.getElementById('newCaseOptsKk').value = (caseObj.options.kk || []).join('\n');
    document.getElementById('newCaseExpKk').value = caseObj.explanation.kk || '';

    document.getElementById('newCaseCorrect').value = (Number(caseObj.correct) || 0) + 1;
    document.getElementById('newCaseStatus').value = isDuplicate ? 'review' : (caseObj.status || 'published');
    document.getElementById('translateStatusMsg').textContent = '';
  }

  function showCasePreviewModal(caseObj) {
    const body = document.getElementById('casePreviewBody');
    const lang = state.lang;
    const opts = (caseObj.options[lang] || caseObj.options.ru || []).map((o, idx) => {
      const isCorr = idx === Number(caseObj.correct);
      return `<div class="option-btn ${isCorr ? 'is-correct' : ''}" style="margin-bottom:8px;">${idx + 1}. ${escapeHtml(o)} ${isCorr ? '✓ (Верный)' : ''}</div>`;
    }).join('');
    body.innerHTML = `
      <div class="ws-meta"><span>${getCategoryLabel(caseObj.category)}</span><span>${escapeHtml(caseObj.status === 'review' ? 'Черновик' : 'Опубликован')}</span></div>
      <h3 class="ws-title">${escapeHtml(caseObj.title[lang] || caseObj.title.ru)}</h3>
      <div class="ws-desc">${escapeHtml(caseObj.desc[lang] || caseObj.desc.ru)}</div>
      <div>${opts}</div>
      <div class="explanation-box">
        <strong>${escapeHtml(caseObj.law)}</strong>
        <div>${escapeHtml(caseObj.explanation[lang] || caseObj.explanation.ru)}</div>
      </div>
    `;
    openModal('casePreviewModal');
  }

  function initAdmin() {
    const loginForm = document.getElementById('adminLoginForm');
    if (!loginForm) return;
    loginForm.onsubmit = (e) => {
      e.preventDefault();
      document.getElementById('loginError').textContent = t('login_note');
      loginForm.reset();
    };

    document.getElementById('adminLogoutBtn').onclick = () => {
      logAudit('ADMIN_LOGOUT', `Выход: ${state.activeAdmin ? state.activeAdmin.login : ''}`);
      state.activeAdmin = null;
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_ADMIN);
      closeModal('adminPanelModal');
      renderUserStatus();
    };

    document.getElementById('toggleMaskIinBtn').onclick = () => {
      state.maskIinInAdmin = !state.maskIinInAdmin;
      document.getElementById('toggleMaskIinBtn').textContent = state.maskIinInAdmin ? 'Показать ИИН' : 'Скрыть ИИН';
      renderAdminTables();
    };

    document.querySelectorAll('.admin-tab').forEach((tab) => {
      tab.onclick = () => {
        document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.admin-tab-content').forEach((c) => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
      };
    });

    const editorCard = document.getElementById('caseEditorCard');
    document.getElementById('toggleCaseEditorBtn').onclick = () => {
      if (state.editorOpen && state.editingCaseId) {
        resetCaseEditor();
        return;
      }
      state.editorOpen = !state.editorOpen;
      if (state.editorOpen) resetCaseEditor();
      editorCard.style.display = state.editorOpen ? 'block' : 'none';
    };
    document.getElementById('cancelCaseEditorBtn').onclick = () => {
      resetCaseEditor();
      state.editorOpen = false;
      editorCard.style.display = 'none';
    };

    document.querySelectorAll('.lang-pill-btn[data-edlang]').forEach((btn) => {
      btn.onclick = () => {
        state.editorLang = btn.dataset.edlang;
        document.querySelectorAll('.lang-pill-btn[data-edlang]').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.ed-lang-ru').forEach((el) => el.style.display = state.editorLang === 'ru' ? 'block' : 'none');
        document.querySelectorAll('.ed-lang-kk').forEach((el) => el.style.display = state.editorLang === 'kk' ? 'block' : 'none');
      };
    });

    document.getElementById('previewDraftCaseBtn').onclick = () => {
      const optsKk = document.getElementById('newCaseOptsKk').value.split('\n').map((s) => s.trim()).filter(Boolean);
      const optsRu = document.getElementById('newCaseOptsRu').value.split('\n').map((s) => s.trim()).filter(Boolean);
      showCasePreviewModal({
        category: document.getElementById('newCaseCategory').value,
        law: document.getElementById('newCaseLaw').value.trim() || 'НПА РК',
        status: document.getElementById('newCaseStatus').value,
        title: { kk: document.getElementById('newCaseTitleKk').value, ru: document.getElementById('newCaseTitleRu').value },
        desc: { kk: document.getElementById('newCaseDescKk').value, ru: document.getElementById('newCaseDescRu').value },
        options: { kk: optsKk.length ? optsKk : optsRu, ru: optsRu.length ? optsRu : optsKk },
        correct: Math.max(0, (parseInt(document.getElementById('newCaseCorrect').value, 10) || 1) - 1),
        explanation: { kk: document.getElementById('newCaseExpKk').value, ru: document.getElementById('newCaseExpRu').value }
      });
    };

    document.getElementById('autoTranslateBtn').disabled = true;
    document.getElementById('autoTranslateBtn').onclick = async () => {
      const statusMsg = document.getElementById('translateStatusMsg');
      statusMsg.style.color = '#eab308';
      statusMsg.textContent = 'Переводим... Проверьте перевод перед публикацией.';

      try {
        if (state.editorLang === 'ru') {
          const titleRu = document.getElementById('newCaseTitleRu').value;
          const descRu = document.getElementById('newCaseDescRu').value;
          const optsRu = document.getElementById('newCaseOptsRu').value.split('\n').filter((s) => s.trim());
          const expRu = document.getElementById('newCaseExpRu').value;

          document.getElementById('newCaseTitleKk').value = await translateText(titleRu, 'ru|kk');
          document.getElementById('newCaseDescKk').value = await translateText(descRu, 'ru|kk');
          document.getElementById('newCaseExpKk').value = await translateText(expRu, 'ru|kk');

          const trOpts = [];
          for (const o of optsRu) trOpts.push(await translateText(o, 'ru|kk'));
          document.getElementById('newCaseOptsKk').value = trOpts.join('\n');
        } else {
          const titleKk = document.getElementById('newCaseTitleKk').value;
          const descKk = document.getElementById('newCaseDescKk').value;
          const optsKk = document.getElementById('newCaseOptsKk').value.split('\n').filter((s) => s.trim());
          const expKk = document.getElementById('newCaseExpKk').value;

          document.getElementById('newCaseTitleRu').value = await translateText(titleKk, 'kk|ru');
          document.getElementById('newCaseDescRu').value = await translateText(descKk, 'kk|ru');
          document.getElementById('newCaseExpRu').value = await translateText(expKk, 'kk|ru');

          const trOpts = [];
          for (const o of optsKk) trOpts.push(await translateText(o, 'kk|ru'));
          document.getElementById('newCaseOptsRu').value = trOpts.join('\n');
        }

        document.getElementById('newCaseStatus').value = 'review';
        statusMsg.style.color = '#22c55e';
        statusMsg.textContent = 'Перевод выполнен. Установлен статус «На проверке» — проверьте и опубликуйте.';
      } catch (err) {
        statusMsg.style.color = '#f87171';
        statusMsg.textContent = 'Ошибка автоперевода (проверьте сеть/лимит API): ' + err.message;
      }
    };

    const catSelect = document.getElementById('newCaseCategory');
    catSelect.innerHTML = LEGAL_CATEGORIES.filter((c) => c.id !== 'all')
      .map((c) => `<option value="${c.id}">${c.kk} / ${c.ru}</option>`)
      .join('');

    const adminCatFilter = document.getElementById('adminCaseCatSelect');
    adminCatFilter.innerHTML = LEGAL_CATEGORIES
      .map((c) => `<option value="${c.id}">${c.ru}</option>`)
      .join('');

    document.getElementById('adminCaseSearchInput').oninput = (e) => {
      state.adminCaseSearch = e.target.value;
      renderAdminTables();
    };
    adminCatFilter.onchange = (e) => {
      state.adminCaseCatFilter = e.target.value;
      renderAdminTables();
    };
    document.getElementById('adminCaseStatusSelect').onchange = (e) => {
      state.adminCaseStatusFilter = e.target.value;
      renderAdminTables();
    };
    document.getElementById('adminUserSearchInput').oninput = (e) => {
      state.adminUserSearch = e.target.value;
      renderAdminTables();
    };
    document.getElementById('adminCertSearchInput').oninput = (e) => {
      state.adminCertSearch = e.target.value;
      renderAdminTables();
    };

    document.getElementById('addCaseForm').onsubmit = (e) => {
      e.preventDefault();
      const optsKk = document.getElementById('newCaseOptsKk').value.split('\n').map((s) => s.trim()).filter(Boolean);
      const optsRu = document.getElementById('newCaseOptsRu').value.split('\n').map((s) => s.trim()).filter(Boolean);

      if (optsKk.length < 2 || optsRu.length < 2) {
        alert('Заполните минимум 2 варианта ответа на обоих языках (RU и KZ).');
        return;
      }

      const payload = {
        id: state.editingCaseId || ('lc-' + Date.now()),
        category: catSelect.value,
        law: document.getElementById('newCaseLaw').value.trim(),
        status: document.getElementById('newCaseStatus').value || 'published',
        title: {
          kk: document.getElementById('newCaseTitleKk').value.trim() || document.getElementById('newCaseTitleRu').value.trim(),
          ru: document.getElementById('newCaseTitleRu').value.trim() || document.getElementById('newCaseTitleKk').value.trim()
        },
        desc: {
          kk: document.getElementById('newCaseDescKk').value.trim() || document.getElementById('newCaseDescRu').value.trim(),
          ru: document.getElementById('newCaseDescRu').value.trim() || document.getElementById('newCaseDescKk').value.trim()
        },
        options: { kk: optsKk, ru: optsRu },
        correct: Math.max(0, Math.min(optsKk.length - 1, parseInt(document.getElementById('newCaseCorrect').value, 10) - 1)),
        explanation: {
          kk: document.getElementById('newCaseExpKk').value.trim() || document.getElementById('newCaseExpRu').value.trim(),
          ru: document.getElementById('newCaseExpRu').value.trim() || document.getElementById('newCaseExpKk').value.trim()
        }
      };

      if (state.editingCaseId) {
        const idx = state.cases.findIndex((x) => x.id === state.editingCaseId);
        if (idx >= 0) state.cases[idx] = payload;
        logAudit('EDIT_CASE', `Изменён кейс ${payload.id}: ${payload.title.ru}`);
      } else {
        state.cases.unshift(payload);
        logAudit('ADD_CASE', `Добавлен кейс ${payload.id}: ${payload.title.ru}`);
      }

      saveCases();
      resetCaseEditor();
      state.editorOpen = false;
      editorCard.style.display = 'none';
      applyTranslations();
      renderAdminTables();
    };

    // Autofill FIO & Org when typing valid 12-digit IIN in manual certificate form
    document.getElementById('certIssueIin').oninput = (e) => {
      const val = e.target.value.trim();
      if (val.length === 12) {
        const u = state.users.find((x) => x.iin === val);
        if (u) {
          document.getElementById('certIssueFio').value = u.fio;
          document.getElementById('certIssueOrg').value = u.org || '';
        }
      }
    };

    document.getElementById('issueCertForm').onsubmit = (e) => {
      e.preventDefault();
      const iin = document.getElementById('certIssueIin').value.trim();
      const fio = document.getElementById('certIssueFio').value.trim();
      const org = document.getElementById('certIssueOrg').value.trim();
      const reason = document.getElementById('certIssueReason').value.trim();
      const msg = document.getElementById('certIssueMsg');
      msg.textContent = '';

      if (!validateKazakhstanIIN(iin)) {
        msg.style.color = '#f87171';
        msg.textContent = 'Некорректный 12-значный ИИН РК.';
        return;
      }
      if (fio.split(/\s+/).length < 2) {
        msg.style.color = '#f87171';
        msg.textContent = 'Укажите полное ФИО участника.';
        return;
      }

      const uProg = state.userProgressMap[iin];
      const metrics = uProg ? computeProgressMetrics(uProg) : null;

      const cert = {
        certId: `LC-2026-${String(state.certificates.length + 101).padStart(4, '0')}`,
        iin,
        fio,
        org: org || 'Республика Казахстан',
        accuracy: metrics ? metrics.accuracy : null,
        solved: metrics ? metrics.totalSolved : 0,
        issueType: 'manual',
        reason,
        issuedAt: new Date().toISOString(),
        status: 'active',
        revokeReason: ''
      };

      state.certificates.unshift(cert);
      saveCertificates();
      logAudit('ISSUE_CERT_MANUAL', `${cert.certId} для ИИН ${iin} (${fio})`);
      e.target.reset();
      document.getElementById('certIssueReason').value = 'Учебная программа LEGAL CASE';
      msg.style.color = '#22c55e';
      msg.textContent = `Сертификат ${cert.certId} успешно выдан для ИИН ${iin}.`;
      renderAdminTables();
    };

    document.getElementById('createAdminForm').onsubmit = (e) => {
      e.preventDefault();
      if (!state.activeAdmin || !state.activeAdmin.isOwner) {
        alert('Только владелец проекта (Owner) может выдавать логины администраторам.');
        return;
      }
      const name = document.getElementById('subAdminName').value.trim();
      const login = document.getElementById('subAdminLogin').value.trim();
      const pass = document.getElementById('subAdminPass').value.trim();
      state.admins.push({ name, login, pass });
      localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(state.admins));
      logAudit('GRANT_ADMIN', `Выдан доступ: ${name} (${login})`);
      e.target.reset();
      renderAdminTables();
    };

    document.getElementById('clearAuditLogBtn').onclick = () => {
      if (!state.activeAdmin || !state.activeAdmin.isOwner) {
        alert('Только Owner может очищать журнал.');
        return;
      }
      state.auditLog = [];
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOG, '[]');
      renderAdminTables();
    };

    document.getElementById('exportUsersCsvBtn').onclick = () => {
      const rows = [['ИИН', 'ФИО', 'Организация', 'Телефон', 'Email', 'Решено', 'Точность %', 'Порог >95%']];
      state.users.forEach((u) => {
        const m = computeProgressMetrics(state.userProgressMap[u.iin] || {});
        rows.push([u.iin, u.fio, u.org || '', u.phone, u.email || '', m.totalSolved, m.accuracy, m.eligible ? 'Да' : 'Нет']);
      });
      const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
      downloadFile(`legal_case_users_${new Date().toISOString().slice(0, 10)}.csv`, csv, 'text/csv;charset=utf-8;');
    };

    document.getElementById('exportJsonBtn').onclick = () => {
      downloadFile(`legal_case_cases_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state.cases, null, 2), 'application/json');
    };

    document.getElementById('exportFullBackupBtn').onclick = () => {
      const backup = {
        app: 'LEGAL CASE',
        exportedAt: new Date().toISOString(),
        cases: state.cases,
        users: state.users,
        userProgressMap: state.userProgressMap,
        certificates: state.certificates,
        caseStats: state.caseStats,
        admins: state.admins
      };
      logAudit('EXPORT_BACKUP', 'Выгружен полный JSON-бэкап');
      downloadFile(`legal_case_full_backup_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(backup, null, 2), 'application/json');
    };

    document.getElementById('jsonFileUploadInput').onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        document.getElementById('bulkJsonInput').value = ev.target.result;
        inspectJsonPayload();
      };
      reader.readAsText(file, 'utf-8');
    };

    function inspectJsonPayload() {
      const box = document.getElementById('backupPreviewBox');
      try {
        const raw = JSON.parse(document.getElementById('bulkJsonInput').value.trim());
        let summary = '';
        if (Array.isArray(raw)) {
          state.parsedBackupCache = { type: 'cases_array', cases: raw };
          summary = `Обнаружен массив кейсов: <strong>${raw.length}</strong> шт.`;
        } else if (raw && typeof raw === 'object' && Array.isArray(raw.cases)) {
          state.parsedBackupCache = { type: 'full_backup', data: raw };
          summary = `Обнаружен полный бэкап (${raw.exportedAt ? raw.exportedAt.slice(0, 10) : 'без даты'}):<br>
            • Кейсов: <strong>${raw.cases.length}</strong><br>
            • Пользователей: <strong>${Array.isArray(raw.users) ? raw.users.length : 0}</strong><br>
            • Сертификатов: <strong>${Array.isArray(raw.certificates) ? raw.certificates.length : 0}</strong>`;
        } else {
          throw new Error('Ожидается массив кейсов [...] или объект бэкапа с полем "cases".');
        }
        box.style.display = 'block';
        box.innerHTML = `<span style="color:#22c55e;">✓ Структура корректна.</span><br>${summary}`;
        return state.parsedBackupCache;
      } catch (err) {
        state.parsedBackupCache = null;
        box.style.display = 'block';
        box.innerHTML = `<span style="color:#f87171;">✕ Ошибка JSON: ${escapeHtml(err.message)}</span>`;
        return null;
      }
    }

    document.getElementById('inspectJsonBtn').onclick = () => inspectJsonPayload();

    function applyJsonImport(mode) {
      const inspected = inspectJsonPayload();
      if (!inspected) return;

      const normalizeCase = (item, idx) => ({
        id: item.id || `lc-imp-${Date.now()}-${idx}`,
        category: item.category || 'civil',
        law: item.law || 'Законодательство РК',
        status: item.status || 'published',
        title: item.title,
        desc: item.desc,
        options: item.options,
        correct: Number(item.correct) || 0,
        explanation: item.explanation
      });

      if (inspected.type === 'cases_array') {
        const incoming = inspected.cases.map(normalizeCase);
        if (mode === 'replace') {
          state.cases = incoming;
        } else {
          const existingIds = new Set(state.cases.map((c) => c.id));
          const novel = incoming.filter((c) => !existingIds.has(c.id));
          state.cases = [...novel, ...state.cases];
        }
        saveCases();
        logAudit('IMPORT_CASES', `Режим: ${mode}, загружено кейсов: ${incoming.length}`);
      } else if (inspected.type === 'full_backup') {
        const b = inspected.data;
        const incomingCases = (b.cases || []).map(normalizeCase);
        if (mode === 'replace') {
          state.cases = incomingCases;
          if (Array.isArray(b.users)) state.users = b.users;
          if (Array.isArray(b.certificates)) state.certificates = b.certificates;
          if (b.userProgressMap) state.userProgressMap = b.userProgressMap;
          if (b.caseStats) state.caseStats = b.caseStats;
        } else {
          const cIds = new Set(state.cases.map((c) => c.id));
          state.cases = [...incomingCases.filter((c) => !cIds.has(c.id)), ...state.cases];

          if (Array.isArray(b.users)) {
            const uIins = new Set(state.users.map((u) => u.iin));
            state.users = [...state.users, ...b.users.filter((u) => !uIins.has(u.iin))];
          }
          if (Array.isArray(b.certificates)) {
            const certIds = new Set(state.certificates.map((c) => c.certId));
            state.certificates = [...state.certificates, ...b.certificates.filter((c) => !certIds.has(c.certId))];
          }
          if (b.userProgressMap) {
            state.userProgressMap = { ...b.userProgressMap, ...state.userProgressMap };
          }
        }
        saveCases();
        saveUsers();
        saveCertificates();
        saveCaseStats();
        localStorage.setItem(STORAGE_KEYS.USER_PROGRESS_MAP, JSON.stringify(state.userProgressMap));
        logAudit('IMPORT_FULL_BACKUP', `Режим: ${mode}`);
      }

      document.getElementById('bulkJsonInput').value = '';
      applyTranslations();
      renderAdminTables();
      alert('Импорт успешно выполнен.');
    }

    document.getElementById('importMergeJsonBtn').onclick = () => applyJsonImport('merge');
    document.getElementById('importReplaceJsonBtn').onclick = () => {
      if (confirm('Внимание: текущие данные будут полностью заменены данными из JSON. Продолжить?')) {
        applyJsonImport('replace');
      }
    };

    document.getElementById('resetDemoDataBtn').onclick = () => {
      if (!confirm('Сбросить базу кейсов до исходного набора из cases.js?')) return;
      state.cases = [...INITIAL_CASES];
      saveCases();
      logAudit('RESET_DEMO_CASES', 'База кейсов сброшена до демо-набора');
      applyTranslations();
      renderAdminTables();
    };
  }

  function openAdminPanel() {
    document.getElementById('currentAdminBadge').textContent = state.activeAdmin.name;
    const isOwner = Boolean(state.activeAdmin && state.activeAdmin.isOwner);
    document.getElementById('createAdminForm').style.display = isOwner ? 'grid' : 'none';
    document.getElementById('accessRoleNote').textContent = isOwner
      ? 'Вы вошли как Owner: доступно создание и удаление логинов администраторов.'
      : 'Вы вошли как администратор: управление ролями доступно только владельцу (Owner).';
    renderAdminTables();
    openModal('adminPanelModal');
  }

  function renderAdminTables() {
    const pubCount = getPublishedCases().length;
    const activeCertsCount = state.certificates.filter((c) => c.status === 'active').length;
    document.getElementById('adminKpiGrid').innerHTML = `
      <div class="kpi-card"><span>Опубликовано кейсов</span><strong>${pubCount} / ${state.cases.length}</strong></div>
      <div class="kpi-card"><span>Пользователей (ИИН)</span><strong>${state.users.length}</strong></div>
      <div class="kpi-card"><span>Выдано сертификатов</span><strong>${activeCertsCount}</strong></div>
      <div class="kpi-card"><span>Записей в журнале</span><strong>${state.auditLog.length}</strong></div>
    `;

    document.getElementById('adminTotalCases').textContent = state.cases.length;
    document.getElementById('adminUsersCount').textContent = state.users.length;

    // Filter cases for admin table
    let filteredAdminCases = [...state.cases];
    if (state.adminCaseCatFilter !== 'all') {
      filteredAdminCases = filteredAdminCases.filter((c) => c.category === state.adminCaseCatFilter);
    }
    if (state.adminCaseStatusFilter !== 'all') {
      filteredAdminCases = filteredAdminCases.filter((c) => (c.status || 'published') === state.adminCaseStatusFilter);
    }
    if (state.adminCaseSearch.trim()) {
      const q = state.adminCaseSearch.trim().toLowerCase();
      filteredAdminCases = filteredAdminCases.filter((c) =>
        `${c.id} ${c.title.ru} ${c.title.kk} ${c.law}`.toLowerCase().includes(q)
      );
    }

    document.getElementById('adminCasesTableWrap').innerHTML = `
      <table>
        <thead><tr><th>Кейс и статья НПА</th><th>Статистика</th><th>Статус</th><th>Действия</th></tr></thead>
        <tbody>
          ${filteredAdminCases.map((c) => {
            const isReview = c.status === 'review';
            const badge = isReview
              ? '<span class="status-badge status-review">На проверке</span>'
              : '<span class="status-badge status-published">Опубликован</span>';
            const toggleBtn = isReview
              ? `<button type="button" class="btn btn-gold btn-xs" data-pub-case="${c.id}">Опубликовать</button>`
              : `<button type="button" class="btn btn-outline btn-xs" data-rev-case="${c.id}">В черновик</button>`;
            const st = state.caseStats[c.id] || { attempts: 0, wrong: 0 };
            const errRate = st.attempts > 0 ? Math.round((st.wrong / st.attempts) * 100) + '% ошибок' : 'нет попыток';
            return `
              <tr>
                <td>
                  <strong>${escapeHtml(c.title[state.lang] || c.title.ru || c.title.kk)}</strong><br>
                  <small style="color:var(--ink-muted)">${getCategoryLabel(c.category)} • ${escapeHtml(c.law)}</small>
                </td>
                <td><small style="color:var(--ink-muted);">${st.attempts} поп. / ${errRate}</small></td>
                <td>${badge}</td>
                <td>
                  <div class="row-actions">
                    <button type="button" class="btn btn-outline btn-xs" data-prev-case="${c.id}" title="Предпросмотр">👁</button>
                    <button type="button" class="btn btn-outline btn-xs" data-edit-case="${c.id}" title="Редактировать">✎</button>
                    <button type="button" class="btn btn-outline btn-xs" data-dup-case="${c.id}" title="Создать копию">⧉</button>
                    ${toggleBtn}
                    <button type="button" class="btn btn-outline btn-xs" data-del-case="${c.id}" title="Удалить">✕</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    document.querySelectorAll('[data-prev-case]').forEach((btn) => {
      btn.onclick = () => {
        const item = state.cases.find((x) => x.id === btn.dataset.prevCase);
        if (item) showCasePreviewModal(item);
      };
    });

    document.querySelectorAll('[data-edit-case]').forEach((btn) => {
      btn.onclick = () => {
        const item = state.cases.find((x) => x.id === btn.dataset.editCase);
        if (item) openCaseEditorForEdit(item, false);
      };
    });

    document.querySelectorAll('[data-dup-case]').forEach((btn) => {
      btn.onclick = () => {
        const item = state.cases.find((x) => x.id === btn.dataset.dupCase);
        if (item) openCaseEditorForEdit(item, true);
      };
    });

    document.querySelectorAll('[data-pub-case]').forEach((btn) => {
      btn.onclick = () => {
        const item = state.cases.find((x) => x.id === btn.dataset.pubCase);
        if (item) {
          item.status = 'published';
          saveCases();
          logAudit('PUBLISH_CASE', `Опубликован кейс ${item.id}`);
          applyTranslations();
          renderAdminTables();
        }
      };
    });

    document.querySelectorAll('[data-rev-case]').forEach((btn) => {
      btn.onclick = () => {
        const item = state.cases.find((x) => x.id === btn.dataset.revCase);
        if (item) {
          item.status = 'review';
          saveCases();
          logAudit('DRAFT_CASE', `Переведён в черновик ${item.id}`);
          applyTranslations();
          renderAdminTables();
        }
      };
    });

    document.querySelectorAll('[data-del-case]').forEach((btn) => {
      btn.onclick = () => {
        if (!confirm('Удалить выбранный кейс?')) return;
        const id = btn.dataset.delCase;
        state.cases = state.cases.filter((c) => c.id !== id);
        saveCases();
        logAudit('DELETE_CASE', `Удалён кейс ${id}`);
        applyTranslations();
        renderAdminTables();
      };
    });

    // Certificates table
    let filteredCerts = [...state.certificates];
    if (state.adminCertSearch.trim()) {
      const q = state.adminCertSearch.trim().toLowerCase();
      filteredCerts = filteredCerts.filter((c) =>
        `${c.certId} ${c.iin} ${c.fio} ${c.org || ''}`.toLowerCase().includes(q)
      );
    }

    document.getElementById('adminCertsTableWrap').innerHTML = `
      <table>
        <thead><tr><th>Номер</th><th>ИИН</th><th>ФИО и организация</th><th>Основание</th><th>Статус</th><th>Действия</th></tr></thead>
        <tbody>
          ${filteredCerts.length === 0 ? '<tr><td colspan="6" style="color:var(--ink-muted);">Сертификатов пока нет.</td></tr>' : filteredCerts.map((c) => {
            const isRev = c.status === 'revoked';
            const badge = isRev
              ? `<span class="status-badge status-revoked">Отозван</span>`
              : `<span class="status-badge status-published">Активен</span>`;
            return `
              <tr>
                <td><strong>${escapeHtml(c.certId)}</strong><br><small style="color:var(--ink-muted);">${new Date(c.issuedAt).toLocaleDateString('ru-RU')}</small></td>
                <td>${formatIinDisplay(c.iin)}</td>
                <td><strong>${escapeHtml(c.fio)}</strong><br><small style="color:var(--ink-muted);">${escapeHtml(c.org || '—')}</small></td>
                <td><small>${escapeHtml(c.reason)}</small></td>
                <td>${badge}</td>
                <td>
                  <div class="row-actions">
                    <button type="button" class="btn btn-gold btn-xs" data-view-cert="${escapeHtml(c.certId)}">Бланк</button>
                    ${!isRev ? `<button type="button" class="btn btn-outline btn-xs" data-revoke-cert="${escapeHtml(c.certId)}">Отозвать</button>` : ''}
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    document.querySelectorAll('[data-view-cert]').forEach((btn) => {
      btn.onclick = () => {
        const found = state.certificates.find((x) => x.certId === btn.dataset.viewCert);
        if (found) openCertificateModal(found);
      };
    });

    document.querySelectorAll('[data-revoke-cert]').forEach((btn) => {
      btn.onclick = () => {
        const found = state.certificates.find((x) => x.certId === btn.dataset.revokeCert);
        if (!found) return;
        const reason = prompt('Укажите причину аннулирования сертификата:', 'Ошибка в данных / повторная проверка');
        if (reason === null) return;
        found.status = 'revoked';
        found.revokeReason = reason.trim() || 'Отозван администратором';
        saveCertificates();
        logAudit('REVOKE_CERT', `Отозван ${found.certId}: ${found.revokeReason}`);
        renderAdminTables();
      };
    });

    // Users table
    let filteredUsers = [...state.users];
    if (state.adminUserSearch.trim()) {
      const q = state.adminUserSearch.trim().toLowerCase();
      filteredUsers = filteredUsers.filter((u) =>
        `${u.iin} ${u.fio} ${u.org || ''} ${u.email || ''}`.toLowerCase().includes(q)
      );
    }

    document.getElementById('adminUsersTableWrap').innerHTML = `
      <table>
        <thead><tr><th>ИИН</th><th>ФИО и ВУЗ/Поток</th><th>Контакты</th><th>Прогресс</th><th>Порог &gt;95%</th></tr></thead>
        <tbody>
          ${filteredUsers.length === 0 ? '<tr><td colspan="5" style="color:var(--ink-muted);">Пользователей пока нет.</td></tr>' : filteredUsers.map((u) => {
            const m = computeProgressMetrics(state.userProgressMap[u.iin] || {});
            const passBadge = m.eligible
              ? '<span class="status-badge status-published">Допущен</span>'
              : `<span class="status-badge status-review">${m.accuracy}%</span>`;
            return `
              <tr>
                <td>${formatIinDisplay(u.iin)}</td>
                <td><strong>${escapeHtml(u.fio)}</strong><br><small style="color:var(--ink-muted);">${escapeHtml(u.org || '—')}</small></td>
                <td><small>${escapeHtml(u.email || '—')}<br>${escapeHtml(u.phone)}</small></td>
                <td>${m.correctCount}/${m.totalSolved} (${m.accuracy}%)</td>
                <td>${passBadge}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    const userWrap = document.getElementById('adminUsersTableWrap');
    const controls = document.createElement('div'); controls.className='v5-user-controls';
    filteredUsers.forEach(u=>{
      const row=document.createElement('div'); row.className='v5-user-row';
      const name=document.createElement('span'); name.textContent=u.fio+' • '+(u.blocked?L('Блокирован','Бұғатталған'):L('Активен','Белсенді')); row.append(name);
      const action=(label,fn)=>{const b=document.createElement('button'); b.type='button';b.className='btn btn-outline btn-xs';b.textContent=label;b.onclick=fn;row.append(b);};
      action(u.blocked?L('Разблокировать','Бұғаттан шығару'):L('Блокировать','Бұғаттау'),()=>{if(!state.activeAdmin||!confirm(L('Изменить статус?','Күйін өзгерту керек пе?')))return;u.blocked=!u.blocked;saveUsers();if(u.blocked&&state.currentUser?.iin===u.iin){state.currentUser=null;localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);loadPersonalProgress();loadPersonalBookmarks();renderUserStatus();renderWorkspace();}logAudit('USER_STATUS','DEMO');renderAdminTables();});
      action(L('Сброс прогресса','Нәтижені тазарту'),()=>{if(!state.activeAdmin||!confirm(L('Сбросить прогресс и отозвать сертификаты?','Нәтижені тазалап, сертификаттарды қайтарып алу керек пе?')))return;state.userProgressMap[u.iin]={};localStorage.setItem(STORAGE_KEYS.USER_PROGRESS_MAP,JSON.stringify(state.userProgressMap));state.certificates.filter(c=>c.iin===u.iin&&c.status==='active').forEach(c=>{c.status='revoked';c.revokeReason='Progress reset';});saveCertificates();if(state.currentUser?.iin===u.iin){loadPersonalProgress();renderCaseList();renderWorkspace();}logAudit('USER_RESET','DEMO');renderAdminTables();});controls.append(row);
    });userWrap.append(controls);
    const dash=document.getElementById('v5AdminAnalytics');if(dash){const m=state.users.map(u=>computeProgressMetrics(state.userProgressMap[u.iin]||{}));const total=m.reduce((a,b)=>a+b.totalSolved,0),correct=m.reduce((a,b)=>a+b.correctCount,0);dash.textContent=L('Ответов: ','Жауаптар: ')+total+' • '+L('Точность: ','Дәлдік: ')+(total?Math.round(correct/total*100):0)+'% • '+L('Локальные данные','Жергілікті деректер');}
    // Admins & Audit Log
    const isOwner = Boolean(state.activeAdmin && state.activeAdmin.isOwner);
    document.getElementById('adminAccountsList').innerHTML = `
      <table>
        <thead><tr><th>Имя</th><th>Логин</th><th>Пароль</th><th>Роль</th></tr></thead>
        <tbody>
          <tr><td colspan="4">Список серверных администраторов появится после подключения защищённой авторизации.</td></tr>
          ${state.admins.map((a, idx) => `
            <tr>
              <td>${escapeHtml(a.name)}</td>
              <td>${escapeHtml(a.login)}</td>
              <td>Хранится только на сервере</td>
              <td>${isOwner ? `<button type="button" class="btn btn-outline btn-xs" data-del-admin="${idx}">Удалить</button>` : 'Admin'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    document.querySelectorAll('[data-del-admin]').forEach((btn) => {
      btn.onclick = () => {
        if (!isOwner) return;
        const removed = state.admins[Number(btn.dataset.delAdmin)];
        state.admins.splice(Number(btn.dataset.delAdmin), 1);
        localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(state.admins));
        logAudit('REVOKE_ADMIN', `Удалён админ: ${removed ? removed.login : ''}`);
        renderAdminTables();
      };
    });

    document.getElementById('adminAuditLogWrap').innerHTML = `
      <table>
        <thead><tr><th>Время</th><th>Кто</th><th>Событие</th><th>Детали</th></tr></thead>
        <tbody>
          ${state.auditLog.length === 0 ? '<tr><td colspan="4" style="color:var(--ink-muted);">Журнал пуст.</td></tr>' : state.auditLog.slice(0, 50).map((entry) => `
            <tr>
              <td><small>${new Date(entry.ts).toLocaleString('ru-RU')}</small></td>
              <td><small>${escapeHtml(entry.actor)}</small></td>
              <td><strong>${escapeHtml(entry.action)}</strong></td>
              <td><small>${escapeHtml(entry.details)}</small></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }


  function L(ru,kk,en=ru){return state.lang==='kk'?kk:state.lang==='en'?en:ru;}
  function renderAchievements(m){const el=document.getElementById('v5Achievements');if(!el)return;el.textContent=L('Достижения: ','Жетістіктер: ')+[[m.totalSolved>=1,L('Первый кейс','Алғашқы кейс')],[m.totalSolved>=10,L('10 кейсов','10 кейс')],[m.eligible,L('Правовой практикум','Құқықтық практикум')]].map(([ok,t])=>(ok?'✓ ':'○ ')+t).join(' • ');}
  let exam = null;
  let examTimer = null;

  function saveActiveExam() {
    if (!exam) return false;
    try {
      sessionStorage.setItem(EXAM_SESSION_KEY, JSON.stringify({
        version: 1,
        caseIds: exam.items.map((item) => item.id),
        answers: exam.answers,
        end: exam.end
      }));
      exam.persisted = true;
      return true;
    } catch (_) {
      exam.persisted = false;
      return false;
    }
  }

  function restoreActiveExam() {
    try {
      const raw = sessionStorage.getItem(EXAM_SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || saved.version !== 1 || !Array.isArray(saved.caseIds) || saved.caseIds.length < 1 || saved.caseIds.length > 10 || !Number.isFinite(saved.end)) throw new Error('Invalid saved exam');
      const byId = new Map(getPublishedCases().map((item) => [item.id, item]));
      const items = saved.caseIds.map((id) => byId.get(id));
      if (items.some((item) => !item)) throw new Error('Saved exam references unavailable cases');
      const answers = {};
      if (saved.answers && typeof saved.answers === 'object' && !Array.isArray(saved.answers)) {
        for (const [rawIndex, rawChoice] of Object.entries(saved.answers)) {
          const index = Number(rawIndex);
          const choice = Number(rawChoice);
          const options = items[index]?.options?.ru || items[index]?.options?.kk || [];
          if (Number.isInteger(index) && index >= 0 && index < items.length && Number.isInteger(choice) && choice >= 0 && choice < options.length) answers[index] = choice;
        }
      }
      exam = { items, answers, end: saved.end, persisted: true };
    } catch (_) {
      try { sessionStorage.removeItem(EXAM_SESSION_KEY); } catch (_) {}
      exam = null;
    }
  }

  function updateExamTrigger() {
    const button = document.getElementById('v5ExamStart');
    if (!button) return;
    button.textContent = exam
      ? L('Продолжить экзамен', 'Емтиханды жалғастыру', 'Continue exam')
      : L('Начать экзамен', 'Емтиханды бастау', 'Start exam');
    button.setAttribute('aria-controls', 'v5Exam');
  }

  function updateExamClock() {
    if (!exam) return;
    const left = Math.max(0, Math.ceil((exam.end - Date.now()) / 1000));
    const clock = document.getElementById('examClock');
    if (clock) clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (left === 0) finishExam();
  }

  function startExamTimer() {
    clearInterval(examTimer);
    updateExamClock();
    if (exam) examTimer = setInterval(updateExamClock, 1000);
  }

  function startExam() {
    const pool = getPublishedCases().slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    if (!pool.length) {
      const area = document.getElementById('v5Exam');
      if (area) {
        area.hidden = false;
        area.textContent = L('Сейчас нет опубликованных кейсов для экзамена.', 'Емтиханға арналған жарияланған кейстер жоқ.', 'There are no published cases available for an exam right now.');
      }
      return;
    }
    exam = { items: pool.slice(0, 10), answers: {}, end: Date.now() + EXAM_DURATION_MS, persisted: false };
    saveActiveExam();
    drawExam();
    updateExamTrigger();
    startExamTimer();
  }

  function drawExam() {
    const area = document.getElementById('v5Exam');
    if (!area || !exam) return;
    area.hidden = false;
    const savedMessage = exam.persisted
      ? L('Ответы и время попытки сохраняются в этой вкладке. Экзамен не меняет общий прогресс.', 'Жауаптар мен уақыт осы қойындыда сақталады. Емтихан жалпы оқу барысын өзгертпейді.', 'Answers and time are saved in this tab. This exam does not change overall progress.')
      : L('Не удалось сохранить попытку в этой вкладке. Не закрывайте страницу до завершения.', 'Әрекетті осы қойындыда сақтау мүмкін болмады. Аяқталғанша бетті жаппаңыз.', 'This attempt could not be saved in this tab. Keep the page open until you finish.');
    const questions = exam.items.map((item, index) => {
      const options = localizeCase(item.options, item, 'options') || [];
      return `<fieldset><legend>${index + 1}. ${escapeHtml(localizeCase(item.title, item, 'title'))}</legend><p>${escapeHtml(localizeCase(item.desc, item, 'desc'))}</p>${options.map((option, choice) => `<label class="v5-option"><input type="radio" name="exam${index}" value="${choice}" ${exam.answers[index] === choice ? 'checked' : ''}> ${escapeHtml(option)}</label>`).join('')}</fieldset>`;
    }).join('');
    area.innerHTML = `
      <h2>${L('Экзамен • 10 минут', 'Емтихан • 10 минут', 'Practice exam • 10 minutes')} <span id="examClock" role="timer" aria-live="off">10:00</span></h2>
      <p>${L('Выберите один ответ в каждом вопросе. Верные варианты и объяснения появятся только после завершения попытки. Результат учебный и не меняет ваш прогресс.', 'Әр сұрақта бір жауапты таңдаңыз. Дұрыс жауаптар мен түсіндірмелер әрекет аяқталғаннан кейін ғана көрсетіледі. Нәтиже оқу үшін беріліп, жалпы прогресті өзгертпейді.', 'Choose one answer for each question. Correct answers and explanations appear only after the attempt ends. This is a practice result and does not change your overall progress.')}</p>
      <p id="examSaveStatus" role="status" aria-live="polite">${savedMessage}</p>
      ${questions}
      <div class="exam-actions"><button type="button" class="btn btn-gold" id="examFinish">${L('Завершить попытку', 'Әрекетті аяқтау', 'Submit attempt')}</button><button type="button" class="btn btn-outline" id="examRestart">${L('Начать заново', 'Қайта бастау', 'Restart exam')}</button></div>`;
    area.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.onchange = () => {
        const index = Number(input.name.slice(4));
        exam.answers[index] = Number(input.value);
        const saved = saveActiveExam();
        const status = document.getElementById('examSaveStatus');
        if (status) status.textContent = saved
          ? L('Ответ сохранён в этой вкладке.', 'Жауап осы қойындыда сақталды.', 'Answer saved in this tab.')
          : L('Ответ не удалось сохранить. Не закрывайте страницу.', 'Жауап сақталмады. Бетті жаппаңыз.', 'Answer could not be saved. Keep the page open.');
      };
    });
    document.getElementById('examFinish').onclick = finishExam;
    document.getElementById('examRestart').onclick = () => {
      if (confirm(L('Удалить ответы текущей попытки и начать заново?', 'Ағымдағы жауаптарды өшіріп, қайта бастау керек пе?', 'Discard this attempt and start over?'))) startExam();
    };
  }

  function finishExam() {
    if (!exam) return;
    clearInterval(examTimer);
    const completed = exam;
    exam = null;
    try { sessionStorage.removeItem(EXAM_SESSION_KEY); } catch (_) {}
    const score = completed.items.filter((item, index) => completed.answers[index] === item.correct).length;
    const area = document.getElementById('v5Exam');
    if (!area) return;
    area.hidden = false;
    area.innerHTML = `<h2>${L('Результат учебного экзамена', 'Оқу емтиханының нәтижесі', 'Practice exam result')}: ${score}/${completed.items.length}</h2><p>${L('Результат не является официальной оценкой и не изменяет учебный прогресс. Ответы показаны после завершения попытки.', 'Нәтиже ресми баға емес және оқу барысын өзгертпейді. Жауаптар әрекет аяқталғаннан кейін көрсетілді.', 'This is not an official grade and does not change learning progress. Answers are shown after the attempt ends.')}</p>${completed.items.map((item, index) => `<p>${completed.answers[index] === item.correct ? '✓' : '✗'} ${escapeHtml(localizeCase(item.title, item, 'title'))} — ${escapeHtml(localizeCase(item.explanation, item, 'explanation'))}</p>`).join('')}`;
    updateExamTrigger();
  }

  function renderCompetition() {
    const nav = document.getElementById('v5Tools');
    if (nav) nav.innerHTML = `<a class="btn btn-outline" href="project.html">${L('Паспорт и словарь', 'Паспорт және сөздік', 'Project and glossary')}</a>`;
    const examButton = document.getElementById('v5ExamStart');
    if (examButton) {
      updateExamTrigger();
      examButton.onclick = () => {
        if (exam) document.getElementById('v5Exam')?.scrollIntoView({ behavior: 'smooth' });
        else startExam();
      };
    }
    const wrong = document.getElementById('v5Wrong');
    if (wrong) {
      wrong.textContent = L('Работа над ошибками', 'Қателермен жұмыс', 'Review mistakes');
      wrong.onclick = () => document.querySelector('[data-stfilter="wrong"]').click();
    }
    if (exam) drawExam();
    const glossary = document.getElementById('v5Glossary');
    if (glossary) {
      const search = document.getElementById('v5Search');
      const passport = document.getElementById('v5Passport');
      const draw = () => {
        const query = search.value.toLowerCase();
        glossary.innerHTML = LC_GLOSSARY.filter((item) => (item.ru + ' ' + item.kk).toLowerCase().includes(query)).map((item) => `<article><h3>${escapeHtml(item[state.lang] || item.ru)}</h3><p>${escapeHtml(item.desc[state.lang] || item.desc.ru)}</p></article>`).join('');
      };
      search.oninput = draw;
      draw();
      passport.textContent = L('Цель: развитие правовой грамотности через практические задачи. Аудитория: учащиеся и граждане. Метод: анализ ситуации, выбор решения, обратная связь. Оценка: точность и число решённых кейсов. Новые задания — учебные модели, не судебные дела; требуют экспертной проверки.', 'Мақсат: практикалық тапсырмалар арқылы құқықтық сауаттылықты дамыту. Аудитория: оқушылар және азаматтар. Әдіс: жағдайды талдау, шешім таңдау, кері байланыс. Бағалау: дәлдік және шешілген кейстер саны. Жаңа тапсырмалар — оқу үлгілері, сот істері емес; сараптамалық тексеру қажет.', 'Goal: build legal literacy through practical scenarios. Audience: students and the public. Method: analyze a situation, choose a response, and review feedback. New tasks are learning examples, not court cases, and need expert review.');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectSharedModals();
    loadStorage();
    loadPublishedCaseReleases();
    restoreActiveExam();
    readCatalogLocation();
    rememberCatalogEntry();
    applyTranslations();
    if (exam) startExamTimer();
    initRegistrationAndProfile();
    ['regIin','loginUserIin','certIssueIin'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => { el.value = el.value.replace(/[^0-9]/g, '').slice(0,12); });
    });
    document.addEventListener('keydown', e => {
      const open = [...document.querySelectorAll('.modal-backdrop.open')];
      if (!open.length) return;
      const modal = open[open.length - 1];
      if (e.key === 'Escape') { closeModal(modal.id); return; }
      if (e.key !== 'Tab') return;
      const focusable = getModalFocusableElements(modal);
      if (!focusable.length) { e.preventDefault(); modal.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    });
    initAdmin();

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.onclick = () => {
        state.lang = btn.dataset.lang;
        try { localStorage.setItem(STORAGE_KEYS.LANG, state.lang); } catch {}
        const url = new URL(location.href);
        url.searchParams.set('lang', state.lang);
        history.replaceState(history.state, '', `${url.pathname}${url.search}${url.hash}`);
        applyTranslations();
      };
    });

    document.querySelectorAll('[data-stfilter]').forEach((btn) => {
      btn.onclick = () => {
        state.statusFilter = btn.dataset.stfilter;
        state.explorerPage = 1;
        document.querySelectorAll('[data-stfilter]').forEach((b) => b.classList.toggle('active', b === btn));
        const filtered = getFilteredCases();
        if (filtered.length > 0) state.selectedCaseId = filtered[0].id;
        syncCatalogLocation('push');
        renderCaseList();
        renderWorkspace();
      };
    });

    const pubSearch = document.getElementById('publicCaseSearch');
    if (pubSearch) {
      pubSearch.oninput = (e) => {
        state.publicSearch = e.target.value;
        state.explorerPage = 1;
        const filtered = getFilteredCases();
        if (filtered.length > 0 && !filtered.some((c) => c.id === state.selectedCaseId)) {
          state.selectedCaseId = filtered[0].id;
        }
        syncCatalogLocation('search');
        renderCaseList();
        renderWorkspace();
      };
    }

    const sortControl = document.getElementById('caseSortSelect');
    if (sortControl) {
      sortControl.onchange = (e) => {
        state.caseSort = ['default', 'title-asc', 'title-desc'].includes(e.target.value) ? e.target.value : 'default';
        state.explorerPage = 1;
        const filtered = getFilteredCases();
        if (filtered.length && !filtered.some((item) => item.id === state.selectedCaseId)) {
          state.selectedCaseId = filtered[0].id;
        }
        syncCatalogLocation('push');
        renderCaseList();
        renderWorkspace();
      };
    }

    const contentLanguageControl = document.getElementById('caseContentLanguage');
    if (contentLanguageControl) {
      contentLanguageControl.onchange = () => {
        state.contentLanguage = ['all', 'kk', 'ru', 'en'].includes(contentLanguageControl.value) ? contentLanguageControl.value : 'all';
        state.explorerPage = 1;
        const filtered = getFilteredCases();
        if (!filtered.some((item) => item.id === state.selectedCaseId)) state.selectedCaseId = filtered[0]?.id || null;
        syncCatalogLocation('push');
        renderCaseList();
        renderWorkspace();
      };
    }

    for (const filter of [
      { id: 'caseDifficultyFilter', stateKey: 'difficultyFilter', values: ['all', 'intermediate', 'unrated'] },
      { id: 'caseFormatFilter', stateKey: 'formatFilter', values: ['all', 'standard', 'extended', 'guided-analysis', 'document', 'branching'] },
      { id: 'caseTimeFilter', stateKey: 'timeFilter', values: ['all', 'short', 'long'] }
    ]) {
      const control = document.getElementById(filter.id);
      if (!control) continue;
      control.onchange = () => {
        state[filter.stateKey] = filter.values.includes(control.value) ? control.value : 'all';
        state.explorerPage = 1;
        const filtered = getFilteredCases();
        if (!filtered.some((item) => item.id === state.selectedCaseId)) state.selectedCaseId = filtered[0]?.id || null;
        syncCatalogLocation('push');
        renderCaseList();
        renderWorkspace();
      };
    }

    document.querySelectorAll('[data-catalog-layout]').forEach((button) => {
      button.onclick = () => {
        state.catalogLayout = button.dataset.catalogLayout === 'list' ? 'list' : 'grid';
        const saved = saveCatalogDisplay();
        updateCatalogDisplayControls();
        renderCatalogFeedback(saved ? 'layoutSaved' : 'layoutStorageError');
      };
    });
    const densityControl = document.getElementById('caseCatalogDensity');
    if (densityControl) {
      densityControl.onchange = () => {
        state.catalogDensity = ['comfortable', 'compact'].includes(densityControl.value) ? densityControl.value : 'standard';
        const saved = saveCatalogDisplay();
        updateCatalogDisplayControls();
        renderCatalogFeedback(saved ? 'densitySaved' : 'densityStorageError');
      };
    }

    window.addEventListener('popstate', (event) => {
      if (catalogScrollSaveTimer !== null) {
        window.clearTimeout(catalogScrollSaveTimer);
        catalogScrollSaveTimer = null;
      }
      const restoredState = event.state && typeof event.state === 'object' && !Array.isArray(event.state)
        ? event.state
        : {};
      readCatalogLocation();
      state.hintShownForCase = null;
      renderCategoryFilters();
      renderCaseList();
      renderWorkspace();
      const scrollY = Number(restoredState.lcCatalogScrollY);
      if (restoredState.lcCatalogSearchDraft === true) {
        window.history.replaceState({ ...restoredState, lcCatalogSearchDraft: false }, '', window.location.href);
      }
      if (Number.isFinite(scrollY)) requestAnimationFrame(() => window.scrollTo(0, Math.max(0, scrollY)));
    });

    window.addEventListener('scroll', () => {
      if (catalogScrollSaveTimer !== null) window.clearTimeout(catalogScrollSaveTimer);
      catalogScrollSaveTimer = window.setTimeout(() => {
        catalogScrollSaveTimer = null;
        const currentState = window.history.state && typeof window.history.state === 'object' && !Array.isArray(window.history.state)
          ? window.history.state
          : {};
        if (currentState.lcCatalog !== true) return;
        window.history.replaceState({ ...currentState, lcCatalogScrollY: window.scrollY }, '', window.location.href);
      }, 180);
    }, { passive: true });

    const cleanBack = document.getElementById('cleanBack');
    if (cleanBack) cleanBack.onclick = () => {
      state.catalogView = 'catalog';
      document.body.classList.add('catalog-mode');
      syncCatalogLocation('push');
      renderCategoryFilters();
      renderCaseList();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const printCertBtn = document.getElementById('printCertBtn');
    if (printCertBtn) printCertBtn.onclick = () => window.print();

    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');
    const closeMobileNav = () => {
      if (!burgerBtn || !mainNav) return;
      mainNav.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    };
    if (burgerBtn && mainNav) {
      burgerBtn.onclick = () => {
        const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
        mainNav.classList.toggle('open', !expanded);
        burgerBtn.setAttribute('aria-expanded', String(!expanded));
      };
      mainNav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMobileNav(); });
      document.addEventListener('click', (event) => {
        if (mainNav.classList.contains('open') && !mainNav.contains(event.target) && !burgerBtn.contains(event.target)) closeMobileNav();
      });
      document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMobileNav(); });
    }

    const heroRegBtn = document.getElementById('heroRegBtn');
    if (heroRegBtn) heroRegBtn.onclick = () => openModal('registerModal');

    const consentFromReg = document.getElementById('openConsentFromReg');
    if (consentFromReg) consentFromReg.onclick = () => openModal('privacyModal');

    const privacyFooterBtn = document.getElementById('openPrivacyFooterBtn');
    if (privacyFooterBtn) privacyFooterBtn.onclick = () => openModal('privacyModal');
    if (new URLSearchParams(window.location.search).get('openPrivacy') === '1') openModal('privacyModal');

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.onclick = () => closeModal(btn.dataset.close);
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      };
    });

    const resetBtn = document.getElementById('resetProgressBtn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        const confirmation = state.lang === 'kk'
          ? 'Ағымдағы нәтижелерді өшіріп, прогресті қайта бастау керек пе?'
          : state.lang === 'en'
            ? 'Clear your current results and start over?'
            : 'Сбросить текущие результаты и начать заново?';
        if (!confirm(confirmation)) return;
        state.progress = {};
        saveProgress();
        renderCaseList();
        renderWorkspace();
      };
    }
  });
})();
