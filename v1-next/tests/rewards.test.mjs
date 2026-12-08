import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {ranks,leagues,mechanics,levels,baseXP,levelFor,award,achievements,taskProgress} from '../lib/rewards.mjs';

test('legacy reward helpers validate calculations and reject duplicate awards',()=>{
  assert.equal(levels.length,100);assert.equal(ranks.length,20);assert.equal(leagues.length,6);assert.equal(mechanics.length,16);
  assert.ok([...ranks,...leagues,...mechanics].every(x=>x.length===3&&x.every(Boolean)));
  assert.equal(levelFor(999),1);assert.equal(levelFor(1000),2);assert.equal(levelFor(2100),3);assert.equal(levelFor(-1),null);assert.equal(levelFor(9999999),100);
  const s={xp:0,keys:[]},e={kind:'case',id:'demo',multiplier:1,accuracy:100};const a=award(s,e);
  assert.equal(a.xp,130);assert.equal(award(a,e),a);assert.equal(s.xp,0);assert.equal(award(s,{...e,accuracy:101}),null);
  assert.equal(award(s,{...e,kind:'toString'}),null);assert.equal(award(s,{...e,accuracy:50}).xp,50);
  assert.equal(taskProgress(2,['a','a','b','c']),2);assert.equal(taskProgress(2,['a','a']),1);assert.equal(achievements(0).length,1);
});

test('progress page reports only saved local data and never grants demo XP or ranks',async()=>{
  const page=await readFile(new URL('../app/rewards/page.tsx',import.meta.url),'utf8');
  assert.match(page,/readLocalLearningData\(window\.localStorage, caseOptions, scope\)/);
  assert.match(page,/data\.academyAnswers/);
  assert.match(page,/data\.caseProgress/);
  assert.match(page,/data\.bookmarks\.length/);
  assert.match(page,/data\.caseDrafts/);
  assert.match(page,/Selecting an answer does not confirm/);
  assert.doesNotMatch(page,/award\(| XP|ranks|leagues|Technical demonstration/);
});
