import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const projectRoot = new URL('../', import.meta.url);
const repositoryRoot = new URL('../../', import.meta.url);
const outputPath = fileURLToPath(new URL('../app/cases/case-catalog.generated.json', import.meta.url));

export async function buildCaseCatalog() {
  const window = {};
  const context = {window, console: {warn() {}, error() {}}};
  const sources = [
    ['cases.js', new URL('cases.js', repositoryRoot)],
    ['case-translations.en.js', new URL('case-translations.en.js', repositoryRoot)],
    ['case-explorer-metadata.js', new URL('case-explorer-metadata.js', repositoryRoot)],
  ];

  for (const [filename, url] of sources) {
    const source = await readFile(url, 'utf8');
    vm.runInNewContext(source, context, {filename, timeout: 2500});
  }

  const rawCases = window.INITIAL_CASES;
  const english = window.LEGAL_CASE_EN_TRANSLATIONS;
  const categories = window.LEGAL_CASE_PUBLIC_CATEGORIES;
  const explorerMetadata = window.LegalCaseExplorerMetadata;
  if (!Array.isArray(rawCases) || !english || !Array.isArray(categories) || !explorerMetadata) {
    throw new Error('The canonical public case catalog could not be loaded.');
  }

  const published = rawCases.filter(item => item?.status === 'published');
  const ids = new Set();
  if (published.length !== 150) throw new Error(`Expected 150 published cases; found ${published.length}.`);

  const result = published.map(item => {
    if (typeof item.id !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(item.id) || ids.has(item.id)) {
      throw new Error('Published case IDs must be unique and match the learning-position item constraint.');
    }
    ids.add(item.id);
    const translated = english[item.id];
    const difficulty = explorerMetadata.getDifficulty(item);
    const formats = explorerMetadata.getFormats(item);
    const estimatedMinutes = explorerMetadata.estimateMinutes(item, translated);
    const optionSets = {kk: item.options?.kk, ru: item.options?.ru, en: translated?.options};
    const sizes = Object.values(optionSets).map(options => Array.isArray(options) ? options.length : 0);
    if (sizes.some(size => size < 2) || !sizes.every(size => size === sizes[0])) {
      throw new Error(`Case ${item.id} does not have aligned KZ/RU/EN answer choices.`);
    }
    if (!Number.isInteger(item.correct) || item.correct < 0 || item.correct >= sizes[0]) {
      throw new Error(`Case ${item.id} has an invalid answer index.`);
    }
    if (!item.title?.kk || !item.title?.ru || !item.desc?.kk || !item.desc?.ru
      || !item.explanation?.kk || !item.explanation?.ru
      || !translated?.title || !translated?.desc || !translated?.explanation) {
      throw new Error(`Case ${item.id} is missing a KZ/RU/EN learning translation.`);
    }
    if (translated.sourceUrl && !/^https:\/\//i.test(translated.sourceUrl)) {
      throw new Error(`Case ${item.id} has a non-HTTPS English source URL.`);
    }

    const localizedLaw = {
      kk: item.law || 'Оқу материалы',
      ru: item.law || 'Учебный материал',
      en: translated.law || 'Learning material',
    };
    const genericQuestion = {kk: 'Жауап нұсқалары', ru: 'Варианты ответа', en: 'Answer choices'};
    return {
      id: item.id,
      category: item.category,
      difficulty,
      formats,
      estimatedMinutes,
      correct: String(item.correct),
      answers: Array.from({length: sizes[0]}, (_, index) => String(index)),
      sourceUrl: translated.sourceUrl || null,
      law: localizedLaw,
      copy: {
        kk: {title: item.title.kk, scenario: item.desc.kk, question: genericQuestion.kk, choices: optionSets.kk, explanation: item.explanation.kk},
        ru: {title: item.title.ru, scenario: item.desc.ru, question: genericQuestion.ru, choices: optionSets.ru, explanation: item.explanation.ru},
        en: {title: translated.title, scenario: translated.desc, question: genericQuestion.en, choices: optionSets.en, explanation: translated.explanation},
      },
    };
  });

  const availableCategories = new Set(result.map(item => item.category));
  const translatedCategories = categories
    .filter(category => availableCategories.has(category.id))
    .map(({id, kk, ru, en}) => {
      if (!kk || !ru || !en) throw new Error(`Category ${id} is missing a KZ/RU/EN label.`);
      return {id, kk, ru, en};
    });
  if (translatedCategories.length !== availableCategories.size) throw new Error('A published case uses an uncatalogued legal category.');

  return {categories: translatedCategories, cases: result};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const catalog = await buildCaseCatalog();
  await writeFile(outputPath, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
  console.log(`Generated ${catalog.cases.length} unchanged public cases in ${fileURLToPath(projectRoot)}.`);
}
