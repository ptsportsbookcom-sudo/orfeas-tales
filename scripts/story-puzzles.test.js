const {test}=require('node:test'),assert=require('node:assert/strict');
const {makePuzzle,kinds,riddleCount,pictureCount}=require('../story-puzzle-model.js');
function seeded(){let state=91731;return ()=>{state=(state*16807)%2147483647;return (state-1)/2147483646;};}
test('fresh puzzles avoid recent questions, repeated types and recently featured pictures',()=>{
 const random=seeded(),recent=[],types=new Set(),subjects=new Set();
 for(let i=0;i<1500;i++){
  const p=makePuzzle({recent,random});assert(!recent.some(old=>old.key===p.key));assert.notEqual(p.kind,recent.at(-1)?.kind);
  const oldSubjects=new Set(recent.slice(-5).flatMap(old=>old.subjects));assert(p.subjects.every(id=>!oldSubjects.has(id)));
  p.subjects.forEach(id=>subjects.add(id));types.add(p.kind);recent.push({kind:p.kind,key:p.key,subjects:p.subjects});if(recent.length>24)recent.shift();
 }assert.deepEqual([...types].sort(),kinds.slice().sort());assert(subjects.size>=60);assert(riddleCount>=30&&pictureCount>=60);
});
test('addition keeps the existing one-to-twenty range and three unique choices',()=>{
 const random=seeded();let count=0;
 for(let i=0;i<1500;i++){const p=makePuzzle({random});if(p.kind!=='math')continue;count++;
  assert(p.a>=1&&p.b>=1);assert(p.a+p.b<=20);assert.equal(p.answer,p.a+p.b);assert.equal(new Set(p.options.map(o=>o.number)).size,3);
  assert.equal(p.options.filter(o=>o.correct).length,1);assert.equal(p.options.find(o=>o.correct).number,p.answer);assert(p.options.every(o=>o.number>=1&&o.number<=20));
 }assert(count>100);
});
test('riddles, patterns, counts and category questions have unambiguous translated answers',()=>{
 const random=seeded(),seen=new Set();
 for(let i=0;i<1800;i++){
  const p=makePuzzle({random});assert.equal(p.options.filter(o=>o.correct).length,1);seen.add(p.kind);
  if(p.kind==='math')continue;
  if(p.kind==='count'){assert(p.count>=3&&p.count<=8);assert.equal(p.options.find(o=>o.correct).number,p.count);assert.equal(new Set(p.options.map(o=>o.number)).size,3);continue;}
  assert(p.options.every(o=>o.picture.en&&o.picture.gr&&o.picture.icon));assert.equal(new Set(p.options.map(o=>o.picture.id)).size,p.options.length);
  assert.equal(p.options.find(o=>o.correct).picture.id,p.target.id);
  if(p.kind==='riddle'){assert(p.clue.en.length>25&&p.clue.gr.length>25&&p.hint.en&&p.hint.gr);assert.equal(p.options.length,3);}
  if(p.kind==='pattern'){const full=[...p.sequence,p.target];assert([2,3].some(period=>full.every((picture,i)=>picture.id===full[i%period].id)));}
  if(p.kind==='odd'){assert.equal(p.options.length,4);assert(p.trio.every(picture=>picture.group===p.group));assert.notEqual(p.target.group,p.group);}
 }assert.equal(seen.size,6);
});
test('random boundaries keep every question solvable',()=>{
 for(const value of [0,.2,.4,.55,.75,.999999]){const p=makePuzzle({random:()=>value});assert(p.options.length>=3);assert.equal(p.options.filter(o=>o.correct).length,1);}
});
test('classic story URLs keep the story number through reload and history navigation',()=>{
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const source=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),start=source.indexOf('function getUrlForPage('),end=source.indexOf('// Call this before showPage()',start);
 assert(start>=0&&end>start);const context={URL,location:{href:'https://example.test/index.html?page=stories'},window:{}};vm.createContext(context);
 vm.runInContext(source.slice(start,end)+';globalThis.makeUrl=getUrlForPage;',context);
 assert.equal(new URL(context.makeUrl('comic',{storyId:13}),'https://example.test').searchParams.get('story'),'13');
 context.location.href='https://example.test/index.html?page=comic&story=13';
 assert.equal(new URL(context.makeUrl('comic'),'https://example.test').searchParams.get('story'),'13');
 assert.equal(new URL(context.makeUrl('story-reader',{storyId:9}),'https://example.test').searchParams.get('story'),'9');
 assert.equal(new URL(context.makeUrl('stories'),'https://example.test').searchParams.has('story'),false);
});
