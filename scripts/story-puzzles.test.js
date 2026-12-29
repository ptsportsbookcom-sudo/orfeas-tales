const {test}=require('node:test'),assert=require('node:assert/strict');
const {makePuzzle}=require('../story-puzzles.js');
function seeded(){let state=91731;return ()=>{state=(state*16807)%2147483647;return (state-1)/2147483646;};}
test('random puzzles avoid the previous type and eighteen recent questions',()=>{
 const random=seeded(),recent=[],types=new Set();
 for(let i=0;i<1000;i++){
  const p=makePuzzle({recent,random});assert(!recent.some(old=>old.key===p.key));assert.notEqual(p.kind,recent.at(-1)?.kind);
  types.add(p.kind);recent.push({kind:p.kind,key:p.key});if(recent.length>18)recent.shift();
 }
 assert.deepEqual([...types].sort(),['match','math','odd']);
});
test('addition stays within twenty and has three unique choices with one correct answer',()=>{
 const random=seeded();let count=0;
 for(let i=0;i<1000;i++){const p=makePuzzle({random});if(p.kind!=='math')continue;count++;
  assert(p.a>=1&&p.b>=1);assert(p.a+p.b<=20);assert.equal(p.answer,p.a+p.b);assert.equal(new Set(p.options.map(o=>o.number)).size,3);
  assert.equal(p.options.filter(o=>o.correct).length,1);assert.equal(p.options.find(o=>o.correct).number,p.answer);assert(p.options.every(o=>o.number>=1&&o.number<=20));
 }assert(count>100);
});
test('picture puzzles have an unambiguous answer and translated accessible names',()=>{
 const random=seeded();let match=0,odd=0;
 for(let i=0;i<600;i++){const p=makePuzzle({random});if(p.kind==='math')continue;
  assert.equal(p.options.length,3);assert.equal(p.options.filter(o=>o.correct).length,1);
  assert(p.options.every(o=>o.picture.en&&o.picture.gr&&o.picture.icon));
  const correct=p.options.find(o=>o.correct);
  if(p.kind==='match'){match++;assert.equal(correct.picture.id,p.target.id);assert.equal(new Set(p.options.map(o=>o.picture.id)).size,3);}
  else{odd++;assert.notEqual(correct.picture.id,p.target.id);assert.equal(p.options.filter(o=>o.picture.id===p.target.id).length,2);}
 }assert(match>50&&odd>50);
});
test('deterministic random boundaries still produce valid puzzles',()=>{
 for(const value of [0,.999999]){const p=makePuzzle({random:()=>value});assert(p.options);assert.equal(p.options.filter(o=>o.correct).length,1);}
});
