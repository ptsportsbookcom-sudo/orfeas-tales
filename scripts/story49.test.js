const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(name.startsWith('story49/')&&process.env.ORFEAS_STORY49_MEDIA_ROOT?process.env.ORFEAS_STORY49_MEDIA_ROOT:root,name)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
function player(){const c={window:{}};vm.runInNewContext(read('story49-player-data.js').toString(),c);return c.window.story49Player;}
function site(){const c={};vm.runInNewContext(read('stories-data.js').toString()+';globalThis.data={characters,audioFiles,storyText,storyImages,storyCardTextGr};',c);return c.data;}
test('Story 49 covers the approved ending order and every paragraph in both languages',()=>{
 const d=player();assert.equal(d.story,49);assert.equal(d.timingStatus,'reviewed-anchors');assert.equal(d.panels.length,30);
 for(const lang of ['en','gr']){const l=d.languages[lang],text=read('story49/story49_'+lang+'.txt').toString().trim().split(/\n\s*\n/);assert.equal(l.paragraphs.length,105);assert.deepEqual(JSON.parse(JSON.stringify(l.paragraphs)),text);assert.equal(l.cues.length,30);assert.equal(l.cues[0].start,0);assert.equal(l.cues[0].block,0);for(let i=1;i<30;i++){assert(l.cues[i].start>l.cues[i-1].start);assert(l.cues[i].block>l.cues[i-1].block);}assert(l.cues.at(-1).start<l.duration);}
 assert.deepEqual(JSON.parse(JSON.stringify(d.languages.en.cues.slice(-4).map(c=>c.block))),[92,93,101,103]);
 assert(d.panels[27].animation.endsWith('s49p30.mp4'));assert(d.panels[28].animation.endsWith('s49p25.mp4'));assert(d.panels[29].animation.endsWith('s49p28.mp4'));
});
test('Story 49 retains the latest English audio and complete indexed Greek audio',()=>{
 const d=player();assert.equal(hash(read('story49/story49_en.mp3')),'853c3919858ba09629ba18262f6dc2960d9742563168f04f9d059336dc09c4e9');assert.equal(hash(read('story49/story49_gr.m4a')),'efaf33cf25213dfece2587f7afe5d6809bdbf240702fe3ba64c083fb0b7bb1ac');
 assert(Math.abs(d.languages.en.duration-684.031708)<.01);assert(Math.abs(d.languages.gr.duration-573.397333)<.01);
 const s=site();assert.equal(s.audioFiles[49].en,d.languages.en.audio);assert.equal(s.audioFiles[49].gr,d.languages.gr.audio);
});
test('Story 49 uses continuous-motion loops and holds unique plot actions',()=>{
 const d=player();for(const index of [9,14,19,20,21,23,24,25,26,28])assert.notEqual(d.panels[index].loop,true,'Unexpected repeated event at scene '+(index+1));for(const index of [1,3,7,10,12,17,18,22,27,29])assert.equal(d.panels[index].loop,true);
});
function boxes(b,start=0,end=b.length){const out=[];for(let i=start;i+8<=end;){let size=b.readUInt32BE(i),header=8;if(size===1){size=Number(b.readBigUInt64BE(i+8));header=16;}if(size===0)size=end-i;assert(size>=header&&i+size<=end);out.push({type:b.toString('ascii',i+4,i+8),start:i,payload:i+header,end:i+size});i+=size;}return out;}
test('Story 49 web clips are small silent fast-start 960×720 videos at original duration',()=>{
 const paths=[...new Set(player().panels.map(p=>p.animation))];assert.equal(paths.length,29);
 for(const file of paths){const b=read(file),top=boxes(b),moov=top.find(x=>x.type==='moov'),mdat=top.find(x=>x.type==='mdat');assert(b.length<4*1024*1024);assert(moov&&mdat&&moov.start<mdat.start,file);const inner=boxes(b,moov.payload,moov.end),tracks=inner.filter(x=>x.type==='trak');assert.equal(tracks.length,1);const track=boxes(b,tracks[0].payload,tracks[0].end),mdia=track.find(x=>x.type==='mdia'),hdlr=boxes(b,mdia.payload,mdia.end).find(x=>x.type==='hdlr');assert.equal(b.toString('ascii',hdlr.payload+8,hdlr.payload+12),'vide');const tkhd=track.find(x=>x.type==='tkhd');assert.equal(b.readUInt32BE(tkhd.end-8)/65536,960);assert.equal(b.readUInt32BE(tkhd.end-4)/65536,720);const mvhd=inner.find(x=>x.type==='mvhd');assert.equal(b[mvhd.payload],0);const duration=b.readUInt32BE(mvhd.payload+16)/b.readUInt32BE(mvhd.payload+12);assert(Math.abs(duration-8.042)<.02,file);}
});
test('Story 49 story data and new friends retain readable linked assets',()=>{
 const s=site();assert.equal(s.storyImages[49].length,30);assert.equal(s.storyCardTextGr[49],s.storyText[49].gr.text);for(const image of s.storyImages[49]){const b=read(image.src);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');}
 assert.equal(s.characters.find(c=>c.id===23).name,'Ella Bunnella');assert.equal(s.characters.find(c=>c.id===24).name,'Vaya');assert.equal(new Set(s.characters.map(c=>c.id)).size,s.characters.length);
});
