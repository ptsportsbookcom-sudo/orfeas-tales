const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');

test('Story 48 includes its animation, fallback and both narrations in the published closure', () => {
  const f=fixture();
  f.put('app.js',"const page='story48.html?lang=gr';");
  f.put('story48.html','<script src="story48-player-data.js?v=1"></script>');
  f.put('story48-player-data.js',"window.player={clip:'story48/animations/web/s48p04.mp4',still:'story48/panels/s48p04.webp',en:'story48/story48_en.mp3',gr:'story48/story48_gr.m4a'};");
  const assets=['story48/animations/web/s48p04.mp4','story48/panels/s48p04.webp','story48/story48_en.mp3','story48/story48_gr.m4a'];
  for(const name of assets)f.put(name,'exact media bytes '+name);
  const result=f.run();assert.equal(result.status,0,result.stderr);
  for(const name of assets)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'orfeas-build-'));
  fs.mkdirSync(path.join(root, 'scripts'));
  fs.copyFileSync(path.join(__dirname, 'build-site.js'), path.join(root, 'scripts/build-site.js'));
  const put = (name, content) => {fs.mkdirSync(path.dirname(path.join(root, name)), {recursive:true}); fs.writeFileSync(path.join(root, name), content);};
  put('scripts/site-budget.json', JSON.stringify({maxBytes:100000}));
  put('index.html', '<img src="story1/panel.png?v=1"><audio src="music/The Pyre.mp3"></audio>');
  put('stories-data.js', `const characters=[{file:'characters/a.webp'}]; const audioFiles={1:{gr:'story1/original.aac'}}; const storyText={1:{en:{textFile:'story1/en.txt'}}}; const storyImages={1:[{src:'story1/panel.png'}]};`);
  for (const name of ['app.js','styles.css','story13-compat.js','robots.txt','sitemap.xml']) put(name, '');
  for (const name of ['story1/panel.png','music/The Pyre.mp3','characters/a.webp','story1/original.aac','story1/en.txt','story1/unused.png','_old_release/duplicate.mp3']) put(name, 'original bytes '+name);
  const run = (...args) => spawnSync(process.execPath, ['scripts/build-site.js', ...args], {cwd:root, encoding:'utf8'});
  return {root,put,run};
}

test('copies exact required bytes including AAC, fetched text and music; excludes source extras', () => {
  const f=fixture(); const result=f.run(); assert.equal(result.status,0,result.stderr);
  for (const name of ['story1/panel.png','music/The Pyre.mp3','characters/a.webp','story1/original.aac','story1/en.txt']) assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)), fs.readFileSync(path.join(f.root,name)));
  assert.equal(fs.existsSync(path.join(f.root,'site-dist/story1/unused.png')),false);
  assert.equal(fs.existsSync(path.join(f.root,'site-dist/_old_release')),false);
  assert.equal(fs.existsSync(path.join(f.root,'story1/unused.png')),true);
});
test('missing dependencies stop a deployment', () => {
  const f=fixture(); f.put('index.html','<img src="missing.png">'); const result=f.run(); assert.notEqual(result.status,0); assert.match(result.stderr,/Missing website dependency/); assert.equal(fs.existsSync(path.join(f.root,'site-dist')),false);
});
test('excess size stops a deployment', () => {
  const f=fixture(); f.put('scripts/site-budget.json','{"maxBytes":1}'); const result=f.run(); assert.notEqual(result.status,0); assert.match(result.stderr,/exceeds reviewed budget/);
});
test('path traversal stops a deployment', () => {
  const f=fixture(); f.put('index.html','<img src="%2e%2e/outside.png">'); const result=f.run(); assert.notEqual(result.status,0); assert.match(result.stderr,/Unsafe asset path/);
});
test('stale output is rejected without deleting any files', () => {
  const f=fixture(); f.put('site-dist/keep.txt','keep'); const result=f.run(); assert.notEqual(result.status,0); assert.match(result.stderr,/already exists/); assert.equal(fs.readFileSync(path.join(f.root,'site-dist/keep.txt'),'utf8'),'keep');
});


test('story player includes video and indexed audio while retaining legacy audio', () => {
  const f=fixture();f.put('app.js',"const page='story47.html?lang=en';");f.put('story47.html','<script src="story47-player-data.js?v=1"></script>');f.put('story47-player-data.js',"window.player={clip:'story47/clip.mp4',audio:'story47/greek.m4a'};");
  for(const name of ['story47/clip.mp4','story47/greek.m4a'])f.put(name,'exact media bytes '+name);
  const r=f.run();assert.equal(r.status,0,r.stderr);for(const name of ['story47.html','story47-player-data.js','story47/clip.mp4','story47/greek.m4a','story1/original.aac'])assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('a linked player page cannot be silently omitted', () => {
  const f=fixture();f.put('app.js',"const page='story47.html?lang=en';");const r=f.run();assert.notEqual(r.status,0);assert.match(r.stderr,/Missing website dependency: story47.html/);
});

test('Story 46 reader includes its silent clips, still fallback and indexed narration', () => {
  const f=fixture();
  f.put('app.js',"const page='story46.html?lang=gr';");
  f.put('story46.html','<script src="story46-player-data.js?v=1"></script>');
  f.put('story46-player-data.js',"window.player={clip:'story46/animations/web/p01.mp4',still:'story46/panels/web/p01.webp',audio:'story46/narration.m4a'};");
  const assets=['story46/animations/web/p01.mp4','story46/panels/web/p01.webp','story46/narration.m4a'];
  for(const name of assets)f.put(name,'exact media bytes '+name);
  const result=f.run();assert.equal(result.status,0,result.stderr);
  for(const name of assets)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});
test('Story 45 reader includes its silent clips, still fallback and indexed narration', () => {
  const f=fixture();
  f.put('app.js',"const page='story45.html?lang=gr';");
  f.put('story45.html','<script src="story45-player-data.js?v=1"></script>');
  f.put('story45-player-data.js',"window.player={clip:'story45/animations/web/p01.mp4',still:'story45/panels/web/p01.webp',audio:'story45/narration.m4a'};");
  const assets=['story45/animations/web/p01.mp4','story45/panels/web/p01.webp','story45/narration.m4a'];
  for(const name of assets)f.put(name,'exact media bytes '+name);
  const result=f.run();assert.equal(result.status,0,result.stderr);
  for(const name of assets)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});
test('Story 44 reader includes its silent clips, still fallback and indexed narration', () => {
  const f=fixture();
  f.put('app.js',"const page='story44.html?lang=gr';");
  f.put('story44.html','<script src="story44-player-data.js?v=1"></script>');
  f.put('story44-player-data.js',"window.player={clip:'story44/animations/web/p01.mp4',still:'story44/panels/web/p01.webp',audio:'story44/narration.m4a'};");
  const assets=['story44/animations/web/p01.mp4','story44/panels/web/p01.webp','story44/narration.m4a'];
  for(const name of assets)f.put(name,'exact media bytes '+name);
  const result=f.run();assert.equal(result.status,0,result.stderr);
  for(const name of assets)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});


test('Story 1 animated player publishes all twelve clips and stills with both approved narrations', () => {
  const f=fixture();
  f.put('app.js',"const page='story1.html?lang=gr';");
  f.put('story1.html','<script src="story1-player-data.js?v=1"></script>');
  const panels=Array.from({length:12},(_,i)=>({animation:'story1/animations/web/p'+(i+1)+'.mp4',src:'story1/panels/new/p'+(i+1)+'.webp'}));
  const languages={en:{audio:'story1/latest-en.mp3?v=approved'},gr:{audio:'story1/latest-gr.mp3?v=approved'}};
  f.put('story1-player-data.js','window.player='+JSON.stringify({panels,languages})+';');
  const assets=[...panels.flatMap(p=>[p.animation,p.src]),languages.en.audio.split('?')[0],languages.gr.audio.split('?')[0]];
  assets.forEach(name=>f.put(name,'exact approved bytes '+name));
  f.put('story1/animations/original.mp4','large untouched source');
  const result=f.run();assert.equal(result.status,0,result.stderr);
  assets.forEach(name=>assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name))));
  assert.equal(fs.existsSync(path.join(f.root,'site-dist/story1/animations/original.mp4')),false);
});

	test('animated pages include the shared controller in the published closure',()=>{
 const f=fixture();f.put('app.js',"const page='story1.html';");
 f.put('story1.html','<script defer src="story-animation-player.js?v=abcd"></script><script defer src="story1-player.js?v=efgh"></script>');
 f.put('story-animation-player.js','window.OrfeasAnimationPlayer={};');f.put('story1-player.js','window.OrfeasAnimationPlayer.create();');
 const result=f.run();assert.equal(result.status,0,result.stderr);
 for(const name of ['story-animation-player.js','story1-player.js'])assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('all puzzle scripts and styles are included in the published closure',()=>{
 const f=fixture();f.put('app.js',"const page='story1.html';");
 for(const name of ['index.html','story1.html'])f.put(name,'<link rel="stylesheet" href="story-puzzles.css?v=abc"><script src="story-puzzles.js?v=def"></script>');
 f.put('story-puzzles.js','window.OrfeasPuzzles={};');f.put('story-puzzles.css','.story-puzzle{color:white}');
 const result=f.run();assert.equal(result.status,0,result.stderr);
 for(const name of ['story-puzzles.js','story-puzzles.css'])assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('pre-paint boot and varied puzzle model are included in the published closure',()=>{
 const f=fixture();f.put('app.js',"const page='story1.html';");
 for(const name of ['index.html','story1.html'])f.put(name,'<link rel="stylesheet" href="story-puzzles.css?v=1"><script src="story-puzzle-boot.js?v=1"></script><script src="story-puzzle-model.js?v=1"></script><script src="story-puzzles.js?v=1"></script>');
 for(const name of ['story-puzzle-boot.js','story-puzzle-model.js','story-puzzles.js','story-puzzles.css'])f.put(name,'exact published source '+name);
 const result=f.run();assert.equal(result.status,0,result.stderr);
 for(const name of ['story-puzzle-boot.js','story-puzzle-model.js','story-puzzles.js','story-puzzles.css'])assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('Story 49 includes the shared mobile player, fresh puzzles, scene media and both approved narrations',()=>{
 const f=fixture();f.put('app.js',"const page='story49.html';");
 f.put('story49.html','<link rel="stylesheet" href="story49-player.css?v=1"><script src="story-puzzle-boot.js?v=1"></script><script src="story-puzzle-model.js?v=1"></script><script src="story-puzzles.js?v=1"></script><script src="story-animation-player.js?v=1"></script><script src="story49-player-data.js?v=1"></script><script src="story49-player.js?v=1"></script>');
 f.put('story49-player.css','');f.put('story49-player.js','');f.put('story49-player-data.js',"window.player={clip:'story49/animations/web/s49p30.mp4',still:'story49/panels/web/s49p28.webp',en:'story49/story49_en.mp3',gr:'story49/story49_gr.m4a'};");
 const files=['story-puzzle-boot.js','story-puzzle-model.js','story-puzzles.js','story-animation-player.js','story49/animations/web/s49p30.mp4','story49/panels/web/s49p28.webp','story49/story49_en.mp3','story49/story49_gr.m4a'];for(const name of files)f.put(name,'exact media/source bytes '+name);
 const result=f.run();assert.equal(result.status,0,result.stderr);for(const name of files)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('Story 2 includes the shared mobile player, fresh puzzles, scene media and both approved narrations',()=>{
 const f=fixture();f.put('app.js',"const page='story2.html';");
 f.put('story2.html','<link rel="stylesheet" href="story2-player.css?v=1"><script src="story-puzzle-boot.js?v=1"></script><script src="story-puzzle-model.js?v=1"></script><script src="story-puzzles.js?v=1"></script><script src="story-animation-player.js?v=1"></script><script src="story2-player-data.js?v=1"></script><script src="story2-player.js?v=1"></script>');
 f.put('story2-player.css','');f.put('story2-player.js','');f.put('story2-player-data.js',"window.player={clip:'story2/animations/web/s02p15.mp4',still:'story2/panels/web/s02p08.webp',en:'story2/story2_en.mp3',gr:'story2/story2_gr.mp3'};");
 const files=['story-puzzle-boot.js','story-puzzle-model.js','story-puzzles.js','story-animation-player.js','story2/animations/web/s02p15.mp4','story2/panels/web/s02p08.webp','story2/story2_en.mp3','story2/story2_gr.mp3'];for(const name of files)f.put(name,'exact media/source bytes '+name);
 const result=f.run();assert.equal(result.status,0,result.stderr);for(const name of files)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('Story 3 includes the shared mobile player, fresh puzzles, scene media and both approved narrations',()=>{
 const f=fixture();f.put('app.js',"const page='story3.html';");
 f.put('story3.html','<link rel="stylesheet" href="story3-player.css?v=1"><script src="story-puzzle-boot.js?v=1"></script><script src="story-puzzle-model.js?v=1"></script><script src="story-puzzles.js?v=1"></script><script src="story-animation-player.js?v=1"></script><script src="story3-player-data.js?v=1"></script><script src="story3-player.js?v=1"></script>');
 f.put('story3-player.css','');f.put('story3-player.js','');f.put('story3-player-data.js',"window.player={clip:'story3/animations/web/s3np15.mp4',still:'story3/panels/web/s3np16.webp',en:'story3/story3_en.mp3',gr:'story3/story3_gr.mp3'};");
 const files=['story-puzzle-boot.js','story-puzzle-model.js','story-puzzles.js','story-animation-player.js','story3/animations/web/s3np15.mp4','story3/panels/web/s3np16.webp','story3/story3_en.mp3','story3/story3_gr.mp3'];for(const name of files)f.put(name,'exact media/source bytes '+name);
 const result=f.run();assert.equal(result.status,0,result.stderr);for(const name of files)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});

test('Story 50 includes the shared mobile player, fresh puzzles, scene media and both approved narrations',()=>{
 const f=fixture();f.put('app.js',"const page='story50.html';");
 f.put('story50.html','<link rel="stylesheet" href="story50-player.css?v=1"><script src="story-puzzle-boot.js?v=1"></script><script src="story-puzzle-model.js?v=1"></script><script src="story-puzzles.js?v=1"></script><script src="story-animation-player.js?v=1"></script><script src="story50-player-data.js?v=1"></script><script src="story50-player.js?v=1"></script>');
 f.put('story50-player.css','');f.put('story50-player.js','');f.put('story50-player-data.js',"window.player={clip:'story50/animations/web/s50p30.mp4',still:'story50/panels/web/s50p01.webp',en:'story50/story50_en.mp3',gr:'story50/story50_gr.m4a'};");
 const files=['story-puzzle-boot.js','story-puzzle-model.js','story-puzzles.js','story-animation-player.js','story50/animations/web/s50p30.mp4','story50/panels/web/s50p01.webp','story50/story50_en.mp3','story50/story50_gr.m4a'];for(const name of files)f.put(name,'exact media/source bytes '+name);
 const result=f.run();assert.equal(result.status,0,result.stderr);for(const name of files)assert.deepEqual(fs.readFileSync(path.join(f.root,'site-dist',name)),fs.readFileSync(path.join(f.root,name)));
});
