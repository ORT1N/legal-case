export const VERSION = '1.0.0-alpha.1';
export const LOCALES = Object.freeze(['kk','ru','en']);
export function locale(value) { return LOCALES.includes(value) ? value : 'kk'; }
export const MODULES = Object.freeze(['academy','cases','simulator','exam','path','flashcards','dictionary','library','review','career','arena','literacy']);
export function createRegistry(enabled = []) {
  const active = new Set(enabled.filter(x => MODULES.includes(x)));
  return Object.freeze(MODULES.map(id => Object.freeze({id, enabled: active.has(id)})));
}
// No network, authentication, or production storage access in this core.
export function gradeSingle(selected, expected) {
  if (typeof selected !== 'string' || typeof expected !== 'string' || !selected || !expected) throw new TypeError('Invalid answer');
  return selected === expected ? 1 : 0;
}
