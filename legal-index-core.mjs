const SOURCES = Object.freeze([
  Object.freeze({
    id: 'legal-information-system', category: 'law', host: 'law.gov.kz',
    href: 'https://law.gov.kz/ru/',
    title: Object.freeze({ kk: 'Құқықтық ақпараттың бірыңғай жүйесі', ru: 'Единая система правовой информации', en: 'Unified Legal Information System' }),
    description: Object.freeze({ kk: 'Қазақстан Республикасының нормативтік құқықтық актілерін іздеу және ресми құқықтық ақпарат.', ru: 'Поиск нормативных правовых актов Республики Казахстан и справочная правовая информация.', en: 'Search Republic of Kazakhstan legal acts and consult official legal information.' }),
    tags: 'law legislation acts laws заң құқықтық акт құқық право законодательство нормативные акты'
  }),
  Object.freeze({
    id: 'adilet', category: 'law', host: 'adilet.zan.kz',
    href: 'https://adilet.zan.kz/rus',
    title: Object.freeze({ kk: '«Әділет» құқықтық ақпарат жүйесі', ru: 'Информационно-правовая система «Әділет»', en: 'Adilet Legal Information System' }),
    description: Object.freeze({ kk: 'Қазақстан заңнамасының мәтіндері мен құқықтық құжаттар каталогы.', ru: 'Тексты законодательства Казахстана и каталог правовых документов.', en: 'Kazakhstan legislation texts and a legal-document catalogue.' }),
    tags: 'adilet әділет заңдар нормативті құқықтық акт кодекс adilet law legal acts'
  }),
  Object.freeze({
    id: 'eotinish', category: 'public-services', host: 'eotinish.kz',
    href: 'https://eotinish.kz/ru',
    title: Object.freeze({ kk: 'e-Otinish — мемлекеттік органдарға өтініштер', ru: 'e-Otinish — обращения в государственные органы', en: 'e-Otinish — petitions to public authorities' }),
    description: Object.freeze({ kk: 'Мемлекеттік органдарға өтініш беруге арналған ресми цифрлық платформа. Интерфейс қазақ және орыс тілдерінде.', ru: 'Официальная цифровая платформа для обращений в государственные органы. Интерфейс доступен на казахском и русском языках.', en: 'Official digital platform for petitions to public authorities. The service interface is available in Kazakh and Russian.' }),
    tags: 'өтініш обращения государство госорган арыз government petition'
  }),
  Object.freeze({
    id: 'consumer-protection', category: 'rights', host: 'www.gov.kz',
    href: 'https://www.gov.kz/org/mti-kzpp/activities/1259?lang=ru',
    title: Object.freeze({ kk: 'Тұтынушылардың құқықтарын қорғау комитеті', ru: 'Комитет по защите прав потребителей', en: 'Consumer Protection Committee' }),
    description: Object.freeze({ kk: 'Қазақстан Республикасы мемлекеттік органының тұтынушылар өтініштері мен құқықтарын қорғау туралы ақпараты.', ru: 'Информация государственного органа Республики Казахстан о правах потребителей и рассмотрении обращений.', en: 'Information from a Kazakhstan public authority about consumer rights and handling petitions.' }),
    tags: 'тұтынушы потребитель защита прав consumer protection'
  }),
  Object.freeze({
    id: 'kz-cert', category: 'digital-safety', host: 'cert.gov.kz',
    href: 'https://cert.gov.kz/',
    title: Object.freeze({ kk: 'KZ-CERT — киберинциденттерге әрекет ету қызметі', ru: 'KZ-CERT — служба реагирования на киберинциденты', en: 'KZ-CERT — Computer Incident Response Service' }),
    description: Object.freeze({ kk: 'Ресми киберқауіпсіздік ұсынымдары, ескертулер және байланыс арналары.', ru: 'Официальные рекомендации по кибербезопасности, предупреждения и контакты.', en: 'Official cyber-safety guidance, bulletins, and contact channels.' }),
    tags: 'киберқауіпсіздік киберинцидент кибербезопасность киберинцидент phishing fraud cyber security incident'
  })
]);

const CATEGORIES = Object.freeze(['all', 'law', 'public-services', 'rights', 'digital-safety']);
const ALLOWED_HOSTS = new Set(['law.gov.kz', 'adilet.zan.kz', 'eotinish.kz', 'www.gov.kz', 'cert.gov.kz']);

export function listLegalSources() {
  return SOURCES.map(source => ({ ...source, title: { ...source.title }, description: { ...source.description } }));
}

export function filterLegalSources(query = '', category = 'all', language = 'ru') {
  const safeQuery = String(query).normalize('NFKC').trim().toLocaleLowerCase(language === 'kk' ? 'kk-KZ' : language === 'en' ? 'en' : 'ru');
  const safeCategory = CATEGORIES.includes(category) ? category : 'all';
  const locale = Object.hasOwn({ kk: true, ru: true, en: true }, language) ? language : 'ru';
  return SOURCES.filter(source => {
    if (safeCategory !== 'all' && source.category !== safeCategory) return false;
    if (!safeQuery) return true;
    const searchable = [source.title[locale], source.description[locale], source.host, source.tags].join(' ').normalize('NFKC').toLocaleLowerCase(language === 'kk' ? 'kk-KZ' : language === 'en' ? 'en' : 'ru');
    return searchable.includes(safeQuery);
  }).map(source => ({ ...source, title: { ...source.title }, description: { ...source.description } }));
}

export function isOfficialLegalSource(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && ALLOWED_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}
