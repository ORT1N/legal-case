const laborCode = 'https://www.gov.kz/org/sud/documents/details/44690';

export const terms = [
  {
    id: 'employment-contract', reviewed: true, source: laborCode, caseId: 'lc-2',
    labels: ['Трудовой договор', 'Еңбек шарты', 'Employment contract'],
    definitions: [
      'Письменное соглашение: работник лично выполняет согласованную работу, а работодатель предоставляет эту работу, обеспечивает условия труда и своевременно выплачивает зарплату.',
      'Жазбаша келісім: жұмыскер келісілген жұмысты өзі орындайды, ал жұмыс беруші сол жұмысты береді, еңбек жағдайын қамтамасыз етіп, жалақыны уақытында төлейді.',
      'A written agreement under which the worker personally performs the agreed duties and the employer provides the work, ensures working conditions and pays wages on time.',
    ],
  },
  {
    id: 'late-wage-penalty', reviewed: true, source: laborCode, caseId: 'lc-1',
    labels: ['Пеня за задержку зарплаты', 'Жалақы кешіккендегі өсімпұл', 'Late wage penalty'],
    definitions: [
      'Сумма, которую работодатель выплачивает сверх задолженности по зарплате за период задержки. Порядок расчёта установлен статьёй 113 Трудового кодекса РК.',
      'Жалақы кешіккен кезең үшін жұмыс беруші берешекке қосымша төлейтін сома. Есептеу тәртібі ҚР Еңбек кодексінің 113-бабында белгіленген.',
      'An amount the employer pays in addition to overdue wages for the delay. Article 113 of the Kazakhstan Labour Code sets out how it is calculated.',
    ],
  },
  {
    id: 'exchange-of-goods', reviewed: true,
    source: 'https://www.gov.kz/org/mti-kzpp/activities/1259?lang=ru', caseId: 'lc-3',
    labels: ['Обмен товара надлежащего качества', 'Сапалы тауарды айырбастау', 'Exchange of goods in satisfactory condition'],
    definitions: [
      'Замена непродовольственного товара на аналогичный, например другого размера, с соблюдением условий закона. Если нужного товара нет, покупатель может вернуть покупку и получить уплаченную сумму.',
      'Заңда белгіленген шарттар сақталса, азық-түлік емес тауарды, мысалы, басқа өлшемдегі ұқсас тауарға ауыстыру. Қажетті тауар болмаса, сатып алушы сатып алған тауарын қайтарып, ақшасын ала алады.',
      'Replacing a non-food item with a comparable one, for example in another size, if the legal conditions are met. If a suitable item is unavailable, the buyer can return the purchase for a refund.',
    ],
  },
  {
    id: 'price-tag', reviewed: true,
    source: 'https://www.gov.kz/org/mti-kzpp/press/news/details/551495?lang=ru', caseId: 'lc-4',
    labels: ['Цена на ценнике', 'Баға белгісіндегі баға', 'Price on the tag'],
    definitions: [
      'Стоимость, указанная продавцом на ценнике товара. В описанном законом случае покупатель вправе потребовать продажи по этой цене, если на кассе указана другая.',
      'Сатушы тауардың баға белгісінде көрсеткен құн. Заңда сипатталған жағдайда кассадағы баға өзгеше болса, сатып алушы тауарды баға белгісіндегі құнмен сатуды талап ете алады.',
      'The price the seller displays on a product’s tag. In the situation covered by the law, the buyer may ask the seller to honour that price if the checkout shows a different amount.',
    ],
  },
];
