import { listLegalSources, isOfficialLegalSource } from './legal-index-core.mjs';

const LOCALES = Object.freeze(['kk', 'ru', 'en']);
const REQUIRED_NOTICE_MARKERS = Object.freeze({
  kk: ['ресми сайттарға', 'Сол сайттарда', 'өтініш қабылдамайды'],
  ru: ['официальные сайты', 'их операторами', 'обращения не принимает'],
  en: ['official websites', 'service operators', 'does not receive petitions']
});

export function summarizeLegalIndex({ page = '', script = '' } = {}) {
  const sources = listLegalSources();
  const locales = Object.fromEntries(LOCALES.map(locale => [locale,
    sources.every(source => Boolean(source.title[locale]?.trim() && source.description[locale]?.trim()))
  ]));
  const official = sources.filter(source => {
    try {
      return isOfficialLegalSource(source.href) && new URL(source.href).hostname === source.host;
    } catch {
      return false;
    }
  });
  const notices = Object.fromEntries(LOCALES.map(locale => [locale,
    REQUIRED_NOTICE_MARKERS[locale].every(marker => script.includes(marker))
  ]));
  const checks = [
    { id:'sources', passed:sources.length === 5, value:`${sources.length}/5` },
    { id:'officialUrls', passed:official.length === sources.length, value:`${official.length}/${sources.length}` },
    { id:'localizedContent', passed:Object.values(locales).every(Boolean), value:`${Object.values(locales).filter(Boolean).length}/${LOCALES.length}` },
    { id:'externalLinkSafety', passed:/link\.target\s*=\s*'_blank'/.test(script) && /link\.rel\s*=\s*'noopener noreferrer'/.test(script), value:/link\.target\s*=\s*'_blank'/.test(script) && /link\.rel\s*=\s*'noopener noreferrer'/.test(script) ? 'ready' : 'incomplete' },
    { id:'operatorNotice', passed:Object.values(notices).every(Boolean), value:`${Object.values(notices).filter(Boolean).length}/${LOCALES.length}` },
    { id:'privacyBoundary', passed:/data-index-copy="notice"/.test(page) && /data-index-copy="sourceNote"/.test(page), value:/data-index-copy="notice"/.test(page) && /data-index-copy="sourceNote"/.test(page) ? 'ready' : 'incomplete' }
  ];
  return {
    sourceCount:sources.length,
    officialCount:official.length,
    locales,
    notices,
    checks,
    passedCount:checks.filter(check => check.passed).length,
    totalCount:checks.length,
    ready:checks.every(check => check.passed)
  };
}
