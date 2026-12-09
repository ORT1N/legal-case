import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {appearanceDefaults, normalizeAppearancePreferences, readAppearancePreferences, saveAppearancePreferences, applyAppearancePreferences} from '../lib/appearance-preferences.mjs';

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),snapshot:()=>Object.fromEntries(values)};
}

test('appearance preferences accept only known local options and default safely',()=>{
  assert.deepEqual(normalizeAppearancePreferences(null),appearanceDefaults);
  assert.deepEqual(normalizeAppearancePreferences({theme:'light',textSize:'larger',contrast:'high',reduceMotion:true,extra:'ignored'}),{theme:'light',textSize:'larger',contrast:'high',reduceMotion:true});
  assert.deepEqual(normalizeAppearancePreferences({theme:'neon',textSize:'huge',contrast:'invalid',reduceMotion:'true'}),appearanceDefaults);
});

test('appearance settings are saved locally and invalid or unavailable storage fails safely',()=>{
  const store=storage();
  const saved=saveAppearancePreferences(store,{theme:'system',textSize:'large',contrast:'high',reduceMotion:true});
  assert.deepEqual(readAppearancePreferences(store),saved);
  assert.deepEqual(Object.keys(store.snapshot()),['legal-case-v1-appearance']);
  assert.deepEqual(readAppearancePreferences(storage({'legal-case-v1-appearance':'{bad'})),appearanceDefaults);
  assert.deepEqual(readAppearancePreferences(null),appearanceDefaults);
  assert.deepEqual(saveAppearancePreferences({setItem(){throw new Error('blocked')}},saved),saved);
});

test('appearance preferences apply validated data attributes without changing the gold accent choice',async()=>{
  const root={dataset:{}};
  assert.deepEqual(applyAppearancePreferences(root,{theme:'light',textSize:'large',contrast:'high',reduceMotion:true}),{theme:'light',textSize:'large',contrast:'high',reduceMotion:true});
  assert.deepEqual(root.dataset,{theme:'light',textSize:'large',contrast:'high',reduceMotion:'true'});
  const css=await readFile(new URL('../app/globals.css',import.meta.url),'utf8');
  assert.match(css,/data-theme="light"/);
  assert.match(css,/data-text-size="larger"/);
  assert.match(css,/data-contrast="high"/);
  assert.match(css,/data-reduce-motion="true"/);
});

test('profile display controls stay collapsed, localized, and browser-local',async()=>{
  const component=await readFile(new URL('../app/appearance-settings.tsx',import.meta.url),'utf8');
  const provider=await readFile(new URL('../app/appearance-provider.tsx',import.meta.url),'utf8');
  const layout=await readFile(new URL('../app/layout.tsx',import.meta.url),'utf8');
  const profile=await readFile(new URL('../app/profile/dashboard.tsx',import.meta.url),'utf8');
  assert.match(component,/<details className="profile-appearance">/);
  assert.match(component,/satisfies Record<Locale, Record<string, string>>/);
  assert.match(component,/window\.localStorage/);
  assert.match(component,/The gold accent remains in every mode/);
  assert.match(provider,/window\.addEventListener\('storage'/);
  assert.match(layout,/<AppearanceProvider>/);
  assert.match(profile,/AppearanceSettings/);
  assert.doesNotMatch(component,/supabase|fetch\(|client\.from/);
});
