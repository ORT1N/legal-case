const DRILLS = Object.freeze([
  Object.freeze({
    id: 'phone-fraud',
    title: Object.freeze({ kk: 'Телефон арқылы алдау', ru: 'Телефонное мошенничество', en: 'Phone scam' }),
    question: Object.freeze({ kk: 'Қоңырау шалушы өзін банк қызметкері деп таныстырып, шотыңызды «қорғау» үшін бір реттік кодты айтуды талап етеді. Не істейсіз?', ru: 'Звонящий представляется сотрудником банка и требует назвать одноразовый код, чтобы «защитить» ваш счёт. Как поступить?', en: 'A caller claims to be from your bank and asks for a one-time code to “protect” your account. What should you do?' }),
    options: Object.freeze({ kk: ['Кодты айтып, әңгімені жалғастыру', 'Қоңырауды тоқтатып, банкке ресми қолданбасы немесе картасындағы нөмір арқылы өзім хабарласу', 'Кодты мессенджерге жіберуді сұрау'], ru: ['Назвать код и продолжить разговор', 'Завершить звонок и самому связаться с банком через официальное приложение или номер на карте', 'Попросить прислать код в мессенджер'], en: ['Share the code and continue the call', 'End the call and contact the bank yourself using its official app or the number on your card', 'Ask them to send the code in a messenger'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Бір реттік кодты қоңырау шалушыға бермеңіз. Байланысты үзіп, ұйыммен өзіңіз ресми арна арқылы хабарласыңыз.', ru: 'Не сообщайте одноразовый код звонящему. Прервите разговор и свяжитесь с организацией самостоятельно по официальному каналу.', en: 'Do not share a one-time code with the caller. End the call and contact the organization yourself through an official channel.' })
  }),
  Object.freeze({
    id: 'sms-phishing',
    title: Object.freeze({ kk: 'Жалған SMS және фишинг', ru: 'Поддельное SMS и фишинг', en: 'Fake SMS and phishing' }),
    question: Object.freeze({ kk: '«Сәлемдемеңіз ұсталды» деген SMS белгісіз сілтемеге өтіп, карта деректерін енгізуді сұрайды. Қауіпсіз қадам қандай?', ru: 'SMS «посылка задержана» ведёт на неизвестную ссылку и просит ввести данные карты. Как поступить безопаснее?', en: 'A text says your parcel is held, links to an unfamiliar site, and asks for card details. What is the safer step?' }),
    options: Object.freeze({ kk: ['Сілтемені ашып, картаны енгізу', 'Сілтемені қолданбай, жеткізу қызметінің ресми қолданбасын не сайтын өзім ашып тексеру', 'SMS жіберушісіне карта нөмірін жауап ретінде жіберу'], ru: ['Открыть ссылку и ввести данные карты', 'Не использовать ссылку и самостоятельно открыть официальное приложение или сайт службы доставки', 'Ответить отправителю SMS номером карты'], en: ['Open the link and enter the card details', 'Ignore the link and open the delivery service’s official app or site yourself', 'Reply to the text with your card number'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Хабарламадағы сілтемені қолданбаңыз. Қызметті өзіңіз ресми арнадан ашып тексеріңіз.', ru: 'Не переходите по ссылке из сообщения. Проверьте информацию, самостоятельно открыв официальный сервис.', en: 'Do not use the message link. Check the information by opening the official service yourself.' })
  }),
  Object.freeze({
    id: 'pyramid',
    title: Object.freeze({ kk: 'Қаржы пирамидасының белгілері', ru: 'Признаки финансовой пирамиды', en: 'Possible pyramid scheme' }),
    question: Object.freeze({ kk: 'Танысыңыз «кепілді күнделікті табыс» уәде етіп, пайда алу үшін жаңа адамдар тартуды сұрайды. Не істеген дұрыс?', ru: 'Знакомый обещает «гарантированный ежедневный доход» и просит приводить новых участников. Как поступить?', en: 'An acquaintance promises “guaranteed daily returns” and asks you to recruit new participants. What is the prudent step?' }),
    options: Object.freeze({ kk: ['Ақшаны бірден аударып, таныстарды шақыру', 'Уәдені тәуелсіз ресми дереккөздерден тексеріп, ақша аудармау және басқаларды тартпау', 'Алдымен аз сомамен сынап, жеке құжаттарды жіберу'], ru: ['Сразу перевести деньги и позвать знакомых', 'Проверить предложение по независимым официальным источникам, не переводить деньги и не привлекать других', 'Сначала вложить небольшую сумму и отправить документы'], en: ['Transfer money immediately and invite others', 'Check the offer through independent official sources; do not transfer money or recruit others', 'Invest a small amount first and send identity documents'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Кепілді жоғары табыс пен жаңа қатысушыларды тарту талабы — сақ болуды қажет ететін белгі. Ұсынысты тәуелсіз тексермей ақша салмаңыз.', ru: 'Обещание гарантированного высокого дохода и набор новых участников требуют осторожности. Не вкладывайте деньги без независимой проверки.', en: 'Guaranteed high returns and pressure to recruit are warning signs. Do not invest before independently checking the offer.' })
  }),
  Object.freeze({
    id: 'social-network',
    title: Object.freeze({ kk: 'Әлеуметтік желідегі алдау', ru: 'Мошенничество в социальной сети', en: 'Social-network scam' }),
    question: Object.freeze({ kk: 'Досыңыздың аккаунтынан шұғыл ақша сұраған хабарлама келді. Сұрауды қалай тексересіз?', ru: 'С аккаунта друга пришла просьба срочно перевести деньги. Как проверить запрос?', en: 'A message from a friend’s account urgently asks you to send money. How should you verify it?' }),
    options: Object.freeze({ kk: ['Ақшаны аударып, скриншотты чатқа жіберу', 'Досыңызға бұрыннан белгілі телефон нөмірі сияқты басқа, сенімді арнамен хабарласу', 'Аккаунттағы соңғы жазбалар шынайы көрінсе, бірден аудару'], ru: ['Перевести деньги и отправить подтверждение в чат', 'Связаться с другом по другому известному каналу, например по сохранённому номеру', 'Сразу перевести, если последние публикации выглядят настоящими'], en: ['Send the money and post a receipt in the chat', 'Contact your friend through another known channel, such as a saved phone number', 'Transfer immediately if recent posts look genuine'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Ақша жібермес бұрын өтінішті басқа, бұрыннан белгілі байланыс арнасымен тексеріңіз.', ru: 'Перед переводом подтвердите просьбу через другой, заранее известный канал связи.', en: 'Before sending money, confirm the request through a separate, previously known contact channel.' })
  }),
  Object.freeze({
    id: 'fake-store',
    title: Object.freeze({ kk: 'Жалған интернет-дүкен', ru: 'Поддельный интернет-магазин', en: 'Fake online shop' }),
    question: Object.freeze({ kk: 'Дүкен тауарды өте арзан ұсынып, ақшаны жеке адамның картасына алдын ала аударуды ғана қабылдайды. Не істейсіз?', ru: 'Магазин предлагает товар по необычно низкой цене и принимает только предоплату на карту физлица. Как поступить?', en: 'A shop offers an unusually low price and accepts only advance transfers to a person’s card. What should you do?' }),
    options: Object.freeze({ kk: ['Ақшаны аударып, түбіртекті жариялау', 'Сатушыны, байланысын және төлемнің қорғалуын тәуелсіз тексермей төлем жасамау', 'Карта деректерін чатта жіберіп, жеңілдікті бекіту'], ru: ['Перевести деньги и опубликовать чек', 'Не платить, пока независимо не проверены продавец, его контакты и защищённость способа оплаты', 'Отправить данные карты в чат, чтобы закрепить скидку'], en: ['Transfer the money and post the receipt', 'Do not pay until the seller, contact details, and payment protection are independently checked', 'Send card details in the chat to secure the discount'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Төлем жасамай тұрып сатушыны және төлем тәсілін тексеріңіз. Қысым не тексерілмейтін деректер болса, сатып алудан бас тартыңыз.', ru: 'До оплаты проверьте продавца и способ расчёта. Если сведения нельзя проверить или вас торопят, откажитесь от покупки.', en: 'Check the seller and payment method before paying. If details cannot be verified or you are pressured, walk away.' })
  }),
  Object.freeze({
    id: 'bank-data',
    title: Object.freeze({ kk: 'Банк деректерін қорғау', ru: 'Защита банковских данных', en: 'Protecting bank details' }),
    question: Object.freeze({ kk: '«Банк қауіпсіздігі қызметі» картаның CVV кодын және SMS кодты сұрап, алаяқтықты тоқтататынын айтады. Не істеу керек?', ru: '«Служба безопасности банка» просит CVV и SMS-код, обещая остановить мошенничество. Что делать?', en: 'A “bank security team” asks for your CVV and text code to stop fraud. What should you do?' }),
    options: Object.freeze({ kk: ['Кодтарды айтып, нұсқауларды орындау', 'Қоңырауды тоқтатып, банктің ресми қолданбасын ашу не картадағы нөмірге өзім қоңырау шалу', 'Кодты айтып, қоңырау шалушының қызметтік нөмірін сұрау'], ru: ['Назвать коды и выполнить инструкции', 'Прервать звонок и самому открыть официальное приложение банка или позвонить по номеру на карте', 'Назвать код и попросить служебный номер звонящего'], en: ['Share the codes and follow the instructions', 'End the call and contact the bank through its official app or the number on your card', 'Share a code and ask for the caller’s employee number'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'CVV, PIN және SMS/бір реттік кодты ешкімге бермеңіз. Банкке өзіңіз ресми арнамен хабарласыңыз.', ru: 'Не сообщайте CVV, PIN и SMS/одноразовые коды. Свяжитесь с банком самостоятельно по официальному каналу.', en: 'Never share your CVV, PIN, or text/one-time codes. Contact the bank yourself through an official channel.' })
  }),
  Object.freeze({
    id: 'qr-code',
    title: Object.freeze({ kk: 'QR кодты қауіпсіз сканерлеу', ru: 'Безопасное сканирование QR-кодов', en: 'Scanning QR codes safely' }),
    question: Object.freeze({ kk: 'Қоғамдық жерде Wi-Fi ұсынатын QR код белгісіз сайт ашып, логин мен құпиясөзді сұрайды. Не істейсіз?', ru: 'QR-код для публичного Wi-Fi открывает неизвестный сайт и просит логин и пароль. Как поступить?', en: 'A public Wi-Fi QR code opens an unfamiliar site that asks for your login and password. What should you do?' }),
    options: Object.freeze({ kk: ['Деректерді енгізіп, қосылу', 'Бетті жабу, деректерді енгізбеу және Wi-Fi желісін ресми нұсқаулықтан өзім таңдау', 'Бірдей құпиясөзді енгізіп, кейін ауыстыру'], ru: ['Ввести данные и подключиться', 'Закрыть страницу, не вводить данные и самостоятельно выбрать сеть по официальной инструкции', 'Ввести повторно используемый пароль и позже сменить его'], en: ['Enter the details and connect', 'Close the page, enter nothing, and choose the network using official instructions', 'Enter a reused password and change it later'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Белгісіз QR сілтемесіне логин не құпиясөз енгізбеңіз. Қызметті немесе желіні ресми нұсқаулық арқылы ашыңыз.', ru: 'Не вводите логин и пароль на неизвестной странице из QR-кода. Откройте нужную службу по официальной инструкции.', en: 'Do not enter credentials on an unfamiliar page opened from a QR code. Access the service using official instructions.' })
  }),
  Object.freeze({
    id: 'personal-data',
    title: Object.freeze({ kk: 'Жеке деректерді қорғау', ru: 'Защита персональных данных', en: 'Protecting personal data' }),
    question: Object.freeze({ kk: 'Сыйлық ұтысына қатысу үшін бейтаныс сайт ЖСН мен жеке куәліктің фотосын сұрайды. Қауіпсіз таңдау қандай?', ru: 'Для участия в розыгрыше неизвестный сайт просит ИИН и фотографию удостоверения. Как поступить безопаснее?', en: 'An unfamiliar giveaway site asks for your national ID number and a photo of your ID. What is the safer choice?' }),
    options: Object.freeze({ kk: ['Қатысу үшін құжатты жүктеу', 'Деректерді жібермеу және сұраудың мақсатын, ұйымды әрі деректерді өңдеу шарттарын тәуелсіз тексеру', 'Құжат фотосын жіберіп, аккаунтқа басқа құпиясөз қою'], ru: ['Загрузить документ ради участия', 'Не отправлять данные и независимо проверить цель запроса, организацию и условия обработки данных', 'Отправить фото документа и поставить другой пароль аккаунта'], en: ['Upload the document to enter', 'Send nothing and independently check the purpose, organization, and data-handling terms', 'Send the ID photo and change your account password'] }),
    correct: 1,
    feedback: Object.freeze({ kk: 'Қажетсіз ЖСН немесе құжат көшірмесін жібермеңіз. Деректер не үшін керек екенін және оларды кім өңдейтінін алдымен тексеріңіз.', ru: 'Не отправляйте ИИН и копию документа без необходимости. Сначала проверьте цель сбора данных и кто будет их обрабатывать.', en: 'Do not share an unnecessary ID number or document copy. First verify why the data is needed and who will handle it.' })
  })
]);

export const LEGAL_SHIELD_DRILL_IDS = Object.freeze(DRILLS.map(drill => drill.id));

export function getLegalShieldDrill(id, language = 'ru') {
  const drill = DRILLS.find(item => item.id === id);
  if (!drill) return null;
  const locale = ['kk', 'ru', 'en'].includes(language) ? language : 'ru';
  return {
    id: drill.id,
    title: drill.title[locale],
    question: drill.question[locale],
    options: [...drill.options[locale]],
    correct: drill.correct,
    feedback: drill.feedback[locale]
  };
}

export function evaluateLegalShieldDrill(id, selectedIndex, language = 'ru') {
  const drill = getLegalShieldDrill(id, language);
  if (!drill || !Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= drill.options.length) return null;
  return { correct: selectedIndex === drill.correct, feedback: drill.feedback };
}

export function evaluateLegalShieldAssessment(answers, language = 'ru') {
  const selected = answers && typeof answers === 'object' ? answers : {};
  const answeredIds = LEGAL_SHIELD_DRILL_IDS.filter(id => {
    const drill = getLegalShieldDrill(id, language);
    return Number.isInteger(selected[id]) && selected[id] >= 0 && selected[id] < drill.options.length;
  });
  if (answeredIds.length !== LEGAL_SHIELD_DRILL_IDS.length) {
    return { complete:false, answered:answeredIds.length, total:LEGAL_SHIELD_DRILL_IDS.length };
  }
  const missed = LEGAL_SHIELD_DRILL_IDS.flatMap(id => {
    const drill = getLegalShieldDrill(id, language);
    return selected[id] === drill.correct ? [] : [{ id, title:drill.title, feedback:drill.feedback }];
  });
  const correct = LEGAL_SHIELD_DRILL_IDS.length - missed.length;
  return { complete:true, correct, total:LEGAL_SHIELD_DRILL_IDS.length, percentage:Math.round(correct / LEGAL_SHIELD_DRILL_IDS.length * 100), missed };
}
