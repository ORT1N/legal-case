import test from 'node:test';import assert from 'node:assert/strict';import {modules,pathProgress,nextReview,searchTerms,libraryItems,reviewQueue,compareSkills} from '../lib/study-tools.mjs';test('study tools',()=>{assert.equal(modules.length,6);assert.ok(modules.every(x=>x.length===4&&x.every(Boolean)));assert.equal(pathProgress(['a','b'],['a','a']),50);assert.equal(pathProgress([],[]),null);assert.equal(nextReview(0,0),600000);assert.equal(nextReview(0,3),604800000);assert.equal(nextReview(0,4),null);assert.equal(searchTerms([{reviewed:true,labels:['Тест','Сынақ','Test']}],'test',2).length,1);assert.equal(searchTerms([{reviewed:false,labels:['Тест','Сынақ','Test']}],'test',2).length,0);assert.equal(libraryItems([{reviewed:true,rightsCleared:false,source:'https://example.org'}]).length,0);assert.equal(libraryItems([{reviewed:true,rightsCleared:true,source:'https://example.org'}]).length,1);assert.equal(reviewQueue([{id:'a',correct:false},{id:'a',correct:true}]).length,0);assert.equal(reviewQueue([{id:'a',correct:false}]).length,1);assert.deepEqual(compareSkills(['a','b','b'],['a']),['b']);});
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
