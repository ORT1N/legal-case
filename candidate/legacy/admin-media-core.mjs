const NAME_PATTERN = /^[a-z][a-z0-9-]{0,63}$/;
const RESERVED_NAMES = new Set(Object.getOwnPropertyNames(Object.prototype));

export function createMediaCatalog(iconNames = []) {
  const icons = Array.isArray(iconNames)
    ? [...new Set(iconNames.filter(name => typeof name === 'string' && NAME_PATTERN.test(name) && !RESERVED_NAMES.has(name)))].sort()
    : [];
  return [
    { id:'logo', kind:'image', label:'LEGAL CASE', src:'logo.png', copyValue:'logo.png' },
    { id:'favicon', kind:'image', label:'Favicon', src:'favicon.svg', copyValue:'favicon.svg' },
    ...icons.map(name => ({ id:`icon:${name}`, kind:'icon', label:name, icon:name, copyValue:name }))
  ];
}

export function searchMediaCatalog(entries = [], query = '') {
  const normalized = typeof query === 'string' ? query.trim().toLocaleLowerCase() : '';
  const catalog = Array.isArray(entries) ? entries : [];
  if (!normalized) return catalog;
  return catalog.filter(entry => [entry?.label, entry?.id, entry?.kind, entry?.src]
    .some(value => typeof value === 'string' && value.toLocaleLowerCase().includes(normalized)));
}

export function summarizeMediaLibrary({ iconNames = [], logo = {}, favicon = {} } = {}) {
  const validNames = Array.isArray(iconNames)
    && iconNames.every(name => typeof name === 'string' && NAME_PATTERN.test(name) && !RESERVED_NAMES.has(name));
  const uniqueNames = validNames ? new Set(iconNames) : new Set();
  const logoReady = logo.ok === true && String(logo.type || '').toLowerCase().includes('image/png')
    && Number.isSafeInteger(logo.bytes) && logo.bytes > 0 && logo.bytes <= 2_000_000
    && Number.isSafeInteger(logo.width) && logo.width > 0
    && Number.isSafeInteger(logo.height) && logo.height > 0;
  const faviconSource = typeof favicon.source === 'string' ? favicon.source.trim() : '';
  const safeFaviconSource = /^<svg\b/i.test(faviconSource)
    && /\bxmlns=["']http:\/\/www\.w3\.org\/2000\/svg["']/i.test(faviconSource)
    && /\bviewBox=["']0 0 64 64["']/i.test(faviconSource)
    && !/<(?:script|foreignObject|image|iframe|audio|video|use)\b/i.test(faviconSource)
    && !/\b(?:href|xlink:href)\s*=\s*["'](?:https?:|\/\/|data:|javascript:)/i.test(faviconSource);
  const faviconReady = favicon.ok === true && String(favicon.type || '').toLowerCase().includes('image/svg+xml')
    && Number.isSafeInteger(favicon.bytes) && favicon.bytes > 0 && favicon.bytes <= 100_000 && safeFaviconSource;
  const iconsReady = validNames && uniqueNames.size === iconNames.length && uniqueNames.size > 0;
  const logoSize = logoReady ? `${(logo.bytes / 1_000_000).toFixed(2)} MB` : 'unavailable';
  const checks = [
    { id:'logo', passed:logoReady, value:logoReady ? `${logo.width}×${logo.height} · ${logoSize}` : 'unavailable' },
    { id:'favicon', passed:faviconReady, value:faviconReady ? `${favicon.bytes} B` : 'unavailable' },
    { id:'icons', passed:iconsReady, value:iconsReady ? String(uniqueNames.size) : 'unavailable' }
  ];
  return {
    iconCount:iconsReady ? uniqueNames.size : 0,
    logoReady,
    faviconReady,
    iconsReady,
    checks,
    passedCount:checks.filter(check => check.passed).length,
    totalCount:checks.length,
    ready:checks.every(check => check.passed)
  };
}
