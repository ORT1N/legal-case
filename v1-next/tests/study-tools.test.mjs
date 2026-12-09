import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {modules,pathProgress,nextReview,searchTerms,libraryItems,reviewQueue,compareSkills} from '../lib/study-tools.mjs';

test('study tool helpers validate their inputs and keep only eligible materials',()=>{
  assert.equal(modules.length,6);
  assert.ok(modules.every(x=>x.length===4&&x.every(Boolean)));
  assert.equal(pathProgress(['a','b'],['a','a']),50);
  assert.equal(pathProgress([],[]),null);
  assert.equal(nextReview(0,0),600000);
  assert.equal(nextReview(0,3),604800000);
  assert.equal(nextReview(0,4),null);
  assert.equal(searchTerms([{reviewed:true,labels:['Тест','Сынақ','Test']}],'test',2).length,1);
  assert.equal(searchTerms([{reviewed:false,labels:['Тест','Сынақ','Test']}],'test',2).length,0);
  assert.equal(libraryItems([{reviewed:true,rightsCleared:false,source:'https://example.org'}]).length,0);
  assert.equal(libraryItems([{reviewed:true,rightsCleared:true,source:'https://example.org'}]).length,1);
  assert.equal(reviewQueue([{id:'a',correct:false},{id:'a',correct:true}]).length,0);
  assert.equal(reviewQueue([{id:'a',correct:false}]).length,1);
  assert.deepEqual(reviewQueue([
    {id:'a',correct:false}, {id:'b',correct:false}, {id:'a',correct:false},
    {id:'b',correct:true}, {id:'bad',correct:'false'},
  ]).map(item=>item.id), ['a']);
  assert.deepEqual(compareSkills(['a','b','b'],['a']),['b']);
});

test('study page uses published localized cases instead of synthetic demonstration data',async()=>{
  const page=await readFile(new URL('../app/study/page.tsx',import.meta.url),'utf8');
  assert.match(page,/published\(lessons\)/);
  assert.match(page,/academyCategories\.map/);
  assert.match(page,/lesson\.scenario\[locale\]/);
  assert.match(page,/lesson\.choices\[locale\]\[lesson\.correct\]/);
  assert.match(page,/lesson\.explanation\[locale\]/);
  assert.match(page,/lesson\.law\[locale\]/);
  assert.match(page,/href=\{'\/cases\/' \+ lesson\.id\}/);
  assert.match(page,/writeLocalReview/);
  assert.match(page,/dueLocalReviews/);
  assert.match(page,/reviewQueue\(data\.answerHistory\)\.map\(attempt => attempt\.caseId\)/);
  assert.match(page,/window\.addEventListener\('storage', onStorage\)/);
  assert.match(page,/setMistakesOnly\(value => !value\)/);
  assert.match(page,/Соңғы жауабы қате болған кейстерді көрсету/);
  assert.match(page,/Show cases with an incorrect latest answer/);
  assert.match(page,/rating\.map/);
  assert.match(page,/hasConfirmedEmail/);
  assert.doesNotMatch(page,/Technical demonstration|pathProgress\(\['a', 'b'\]|A → A|libraryItems\(\[\]\)|reviewQueue\(\[/);
});
test('published dictionary terms can be found in all three languages', async () => {
  const {terms} = await import('../app/study/dictionary/terms.ts');
  for (const term of terms) {
    assert.equal(term.labels.length, 3);
    assert.equal(term.definitions.length, 3);
    assert.ok(term.definitions.every(text => text.length > 0));
    assert.equal(new URL(term.source).protocol, 'https:');
    for (const [lang, label] of term.labels.entries()) {
      assert.ok(searchTerms(terms, label, lang).some(result => result.id === term.id));
    }
  }
});
