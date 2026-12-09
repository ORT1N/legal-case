import type {Locale} from './messages';

const copy: Record<Locale, {source: string; missing: string}> = {
  kk: {
    source: 'Ресми дереккөзді ашу',
    missing: 'Ресми дереккөзге сілтеме берілмеген. Қолданыстағы заң мәтінін тексеріңіз.',
  },
  ru: {
    source: 'Открыть официальный источник',
    missing: 'Ссылка на официальный источник не указана. Сверьте действующую редакцию нормы.',
  },
  en: {
    source: 'Open official source',
    missing: 'No official source link is provided. Check the current legal text before relying on this learning example.',
  },
};

export function SourceStatus({locale, url}: {locale: Locale; url: string | null}) {
  if (url) return <a href={url} target="_blank" rel="noopener noreferrer">{copy[locale].source} ↗</a>;
  return <span className="source-status-missing" role="note">{copy[locale].missing}</span>;
}
