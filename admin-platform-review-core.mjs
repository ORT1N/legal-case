export function summarizePublicPlatform({ buildText, localHtml, englishHtml, worker }) {
  const revision = JSON.parse(buildText)?.revision;
  if (typeof revision !== 'string' || !/^[a-f0-9]{40}$/i.test(revision)) throw new Error('Invalid published revision');
  const hasKazakh = /<html\b[^>]*\blang=["']kk["']/i.test(localHtml);
  const hasRussian = /data-lang=["']ru["']/i.test(localHtml);
  const hasEnglish = /<html\b[^>]*\blang=["']en["']/i.test(englishHtml);
  const shell = worker.match(/CACHE_NAME\s*=\s*['"]legal-case-learning-shell-(\d+)['"]/);
  if (!hasKazakh || !hasRussian || !hasEnglish || !shell) throw new Error('Incomplete public platform configuration');
  return {
    revision: revision.slice(0, 12),
    languages: ['KZ', 'RU', 'EN'],
    shellVersion: `v${shell[1]}`
  };
}
