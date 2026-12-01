import type {PracticeCase} from './case-catalog';

export const consumerCases = [
  {
    id: 'lc-3',
    category: 'consumer',
    answers: ['receipt', 'refund', 'repair', 'discount'],
    correct: 'refund',
    source: 'https://www.gov.kz/org/mti-kzpp/activities/1259?lang=ru',
    copy: {
      kk: {
        title: 'Өлшемі сәйкес келмеген күртешені айырбастау',
        scenario: 'Сатып алушы күртешені бес күн бұрын алған. Күртеше киілмеген, затбелгісі мен чегі сақталған. Дүкенде қажетті өлшемдегі ұқсас күртеше жоқ.',
        question: 'Айырбастауға болатын тауар сатушыда болмаса, сатып алушы не талап ете алады?',
        choices: ['Тек жаңа чек беруді', 'Күртешені қайтарып, төленген ақшаны алуды', 'Күртешені жөндеуді', 'Келесі сатып алуға жеңілдік беруді'],
        explanation: 'Осы жағдайдағы күртешені айырбастауға арналған ұқсас тауар сатушыда болмаса, сатып алушы күртешені қайтарып, төленген соманы ала алады.',
        source: 'Ресми түсіндірме · Тұтынушылардың құқықтарын қорғау комитеті',
      },
      ru: {
        title: 'Обмен куртки, которая не подошла по размеру',
        scenario: 'Покупатель получил куртку пять дней назад. Куртку не носили, ярлыки и чек сохранены. Аналогичной куртки нужного размера в магазине нет.',
        question: 'Что вправе потребовать покупатель, если у продавца нет нужного товара для обмена?',
        choices: ['Только новый чек', 'Принять куртку обратно и вернуть уплаченную сумму', 'Отремонтировать куртку', 'Дать скидку на следующую покупку'],
        explanation: 'В описанной ситуации, если у продавца нет подходящего товара для обмена, покупатель может вернуть куртку и получить уплаченную сумму.',
        source: 'Официальное разъяснение · Комитет по защите прав потребителей',
      },
      en: {
        title: 'Exchanging a jacket that does not fit',
        scenario: 'A buyer received a jacket five days ago. It is unworn, with its tags and receipt intact. The shop has no equivalent jacket in the right size.',
        question: 'What can the buyer request if the shop does not have a suitable item for exchange?',
        choices: ['Only a new receipt', 'A return and a refund of the amount paid', 'A repair to the jacket', 'A discount on the next purchase'],
        explanation: 'In this scenario, if a suitable exchange item is unavailable, the buyer may return the jacket and receive the amount paid.',
        source: 'Official guidance · Consumer Protection Committee (Russian)',
      },
    },
  },
  {
    id: 'lc-4',
    category: 'consumer',
    answers: ['checkout', 'label', 'average', 'free'],
    correct: 'label',
    source: 'https://www.gov.kz/org/mti-kzpp/press/news/details/551495?lang=ru',
    copy: {
      kk: {
        title: 'Баға белгісі мен кассадағы баға',
        scenario: 'Кофенің баға белгісінде 2 500 теңге көрсетілген. Кассада сол тауарға 3 200 теңге сұрайды. Сатып алушы әлі төлемеген.',
        question: 'Сатып алушы қандай бағамен сатуды талап ете алады?',
        choices: ['3 200 теңге', '2 500 теңге', '2 850 теңге', 'Тегін беруді талап ете алады'],
        explanation: 'Сатып алушы сатушыдан тауардың баға белгісінде көрсетілген 2 500 теңге бойынша сатуды талап ете алады.',
        source: 'Ресми түсіндірме · Тұтынушылардың құқықтарын қорғау комитеті',
      },
      ru: {
        title: 'Цена на ценнике и на кассе',
        scenario: 'На ценнике кофе указано 2 500 тенге. На кассе за тот же товар просят 3 200 тенге. Покупатель ещё не заплатил.',
        question: 'По какой цене покупатель вправе потребовать продать кофе?',
        choices: ['3 200 тенге', '2 500 тенге', '2 850 тенге', 'Вправе потребовать товар бесплатно'],
        explanation: 'Покупатель вправе потребовать продажи по цене, указанной на ценнике этого товара, то есть за 2 500 тенге.',
        source: 'Официальное разъяснение · Комитет по защите прав потребителей',
      },
      en: {
        title: 'When the checkout price differs from the price tag',
        scenario: 'The price tag lists coffee at 2,500 tenge. At the checkout the same product costs 3,200 tenge. The buyer has not yet paid.',
        question: 'What price can the buyer require the shop to charge for the coffee?',
        choices: ['3,200 tenge', '2,500 tenge', '2,850 tenge', 'The buyer can require the shop to give it away free'],
        explanation: 'The buyer may require the shop to sell the product at the price displayed on its tag, 2,500 tenge.',
        source: 'Official guidance · Consumer Protection Committee (Russian)',
      },
    },
  },
] satisfies readonly PracticeCase[];
