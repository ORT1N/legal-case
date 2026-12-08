const REQUIRED_TOKENS = Object.freeze([
  '--bg', '--surface', '--ink', '--ink-muted', '--line', '--gold', '--radius',
  '--font-body', '--font-display', '--focus-ring', '--lc-motion-standard'
]);

const EXPECTED_CARD_KINDS = Object.freeze([
  'case', 'course', 'statute', 'statistic', 'ai', 'notification', 'tournament',
  'user', 'admin', 'module', 'action', 'certificate', 'achievement', 'update',
  'news', 'recommendation', 'exam', 'help'
]);

export function summarizePublicDesign(sources) {
  if (!sources || typeof sources !== 'object' || Array.isArray(sources)) throw new TypeError('Design sources are required');
  const css = Object.values(sources);
  if (css.length < 3 || css.some((value) => typeof value !== 'string' || value.length > 1_000_000)) {
    throw new TypeError('Three bounded stylesheet sources are required');
  }
  const combined = css.join('\n');
  const declaredTokens = new Set([...combined.matchAll(/--[a-z][a-z0-9-]*\s*:/gi)].map((match) => match[0].split(':')[0].trim()));
  const missingTokens = REQUIRED_TOKENS.filter((token) => !declaredTokens.has(token));
  const declaredCardKinds = new Set([...combined.matchAll(/data-lc-card-kind\s*=\s*["']([a-z-]+)["']/gi)].map((match) => match[1]));
  const breakpoints = [...new Set([...combined.matchAll(/@media\s*\([^)]*?max-width\s*:\s*(\d+(?:\.\d+)?)px/gi)].map((match) => Number(match[1])))].sort((a, b) => a - b);
  return Object.freeze({
    stylesheetCount: css.length,
    requiredTokenCount: REQUIRED_TOKENS.length,
    declaredTokenCount: declaredTokens.size,
    missingTokens,
    expectedCardKindCount: EXPECTED_CARD_KINDS.length,
    declaredCardKindCount: EXPECTED_CARD_KINDS.filter((kind) => declaredCardKinds.has(kind)).length,
    breakpoints,
    reducedMotionSupported: /prefers-reduced-motion\s*:\s*reduce/i.test(combined),
    focusTokenDeclared: declaredTokens.has('--focus-ring')
  });
}
