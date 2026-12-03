const HOME_BLOCKS = Object.freeze([
  'stats', 'learning', 'continue', 'favorites', 'recommendations',
  'daily', 'question', 'recent', 'about', 'updates'
]);

function countDuplicates(values) {
  const seen = new Set();
  const repeated = new Set();
  for (const value of values) {
    if (seen.has(value)) repeated.add(value);
    seen.add(value);
  }
  return [...repeated].sort();
}

export function summarizePublicHome({ localPage, englishPage }) {
  if (!localPage || !englishPage || !Array.isArray(localPage.blocks) || !Array.isArray(englishPage.blocks)
    || typeof localPage.customize !== 'boolean' || typeof englishPage.customize !== 'boolean') {
    throw new TypeError('Both homepage snapshots are required');
  }
  const inspect = (page) => {
    const ids = page.blocks.filter(id => typeof id === 'string' && /^[a-z][a-z0-9-]{0,39}$/.test(id));
    const set = new Set(ids);
    return {
      blockCount: page.blocks.length,
      missing: HOME_BLOCKS.filter(id => !set.has(id)),
      duplicates: countDuplicates(ids),
      unknown: [...set].filter(id => !HOME_BLOCKS.includes(id)).sort(),
      orderMatches: ids.length === HOME_BLOCKS.length && HOME_BLOCKS.every((id, index) => ids[index] === id),
      customize: page.customize
    };
  };
  const local = inspect(localPage);
  const english = inspect(englishPage);
  const shared = HOME_BLOCKS.filter(id => localPage.blocks.includes(id) && englishPage.blocks.includes(id));
  return Object.freeze({
    local,
    english,
    expectedBlockCount: HOME_BLOCKS.length,
    sharedBlockCount: shared.length,
    sameOrder: local.orderMatches && english.orderMatches
      && localPage.blocks.every((id, index) => englishPage.blocks[index] === id),
    expectedBlocks: HOME_BLOCKS
  });
}
