const {test}=require('node:test'),assert=require('node:assert/strict');
const {create}=require('../story-animation-player.js');
class Element extends EventTarget {
 constructor(){super();this.attributes=new Map();const items=new Set();this.classList={add:x=>items.add(x),remove:x=>items.delete(x),contains:x=>items.has(x)};}
 setAttribute(k,v){this.attributes.set(k,v);}getAttribute(k){return this.attributes.get(k)||null;}removeAttribute(k){this.attributes.delete(k);}
 emit(name){this.dispatchEvent(new Event(name));}
}
class Video extends Element {
 constructor(){super();this.paused=true;this.ended=false;this.readyState=2;this.duration=8;this._time=0;this.seekWrites=0;this.playCalls=0;this.loadCalls=0;this.error=null;this.playbackRate=1;}
 get src(){return this.getAttribute('src');}set src(v){this.setAttribute('src',v);}
 get currentTime(){return this._time;}set currentTime(v){this.seekWrites++;this._time=v;this.ended=false;}
 load(){this.loadCalls++;this._time=0;this.ended=false;this.error=null;}
 pause(){this.paused=true;}
 play(){this.playCalls++;if(this.playImpl)return this.playImpl();this.paused=false;queueMicrotask(()=>this.emit('playing'));return Promise.resolve();}
}
function fixture(){const video=new Video(),audio=new Element(),page=new Element(),motion={checked:true};Object.assign(audio,{paused:false,ended:false,seeking:false,currentTime:0,readyState:4,buffered:{length:0}});page.hidden=false;let failed=0,blocked=0;const controller=create({audio,video,page,motion,onUnavailable:()=>failed++,onBlocked:()=>blocked++});return {video,audio,page,motion,controller,failures:()=>failed,blocks:()=>blocked};}
const settle=()=>new Promise(r=>setImmediate(r));
test('natural playback does not seek when narration advances ahead',async()=>{
 const f=fixture();f.controller.setScene('clip.mp4');await settle();const seeks=f.video.seekWrites;
 f.video._time=2;for(let i=3;i<40;i++){f.audio.currentTime=i;f.controller.sync();}
 assert.equal(f.video.seekWrites,seeks);assert.equal(f.video.currentTime,2);assert.equal(f.video.paused,false);assert.equal(f.controller.getState().completed,false);assert.equal(f.video.playbackRate,1);f.controller.destroy();
});
test('a late clip starts at zero rather than narration elapsed time',async()=>{
 const f=fixture();f.audio.currentTime=20;f.video.readyState=0;f.video.duration=NaN;f.controller.setScene('late.mp4');
 f.video.readyState=2;f.video.duration=8;f.video.emit('loadedmetadata');f.video.emit('loadeddata');await settle();
 assert.equal(f.video.currentTime,0);assert.equal(f.controller.getState().completed,false);assert.equal(f.video.paused,false);f.controller.destroy();
});
test('an interrupted play request recovers without failing the clip',async()=>{
 const f=fixture();let first=true;f.video.playImpl=()=>{if(first){first=false;return Promise.reject(new DOMException('interrupted','AbortError'));}f.video.paused=false;return Promise.resolve();};
 f.controller.setScene('clip.mp4');await new Promise(r=>setTimeout(r,140));
 assert.equal(f.failures(),0);assert.equal(f.controller.getState().failed,false);assert.equal(f.video.paused,false);assert.equal(f.video.playCalls,2);f.controller.destroy();
});
test('pausing a pending play does not make its rejected promise fatal',async()=>{
 const f=fixture();let reject;f.video.playImpl=()=>new Promise((_,r)=>reject=r);f.controller.setScene('clip.mp4');
 f.audio.paused=true;f.audio.emit('pause');reject(new DOMException('paused','AbortError'));await settle();assert.equal(f.failures(),0);
 f.video.playImpl=null;f.audio.paused=false;f.audio.emit('playing');await settle();assert.equal(f.video.paused,false);f.controller.destroy();
});
test('persistent interruptions stop automatic retries and offer a user retry',async()=>{
 const f=fixture();f.video.playImpl=()=>Promise.reject(new DOMException('interrupted','AbortError'));
 f.controller.setScene('clip.mp4');await new Promise(r=>setTimeout(r,150));
 for(let i=0;i<20;i++)f.controller.sync();await settle();
 assert.equal(f.video.playCalls,2);assert.equal(f.controller.getState().blocked,true);assert.equal(f.failures(),0);
 f.video.playImpl=null;f.controller.retry();await settle();assert.equal(f.video.paused,false);f.controller.destroy();
});
test('a stale play promise cannot stop a later scene',async()=>{
 const f=fixture();let resolve;f.video.playImpl=()=>new Promise(r=>resolve=r);f.controller.setScene('first.mp4');
 f.video.playImpl=null;f.controller.setScene('second.mp4');await settle();resolve();await settle();
 assert.equal(f.video.src,'second.mp4');assert.equal(f.video.paused,false);assert.equal(f.failures(),0);f.controller.destroy();
});
test('one-off completion is based on the video ending; seek back can replay it',async()=>{
 const f=fixture();f.controller.setScene('action.mp4');await settle();f.video._time=8;f.video.ended=true;f.video.emit('ended');const calls=f.video.playCalls;
 f.audio.currentTime=35;f.controller.sync();assert.equal(f.video.playCalls,calls);assert.equal(f.controller.getState().completed,true);
 f.controller.sync({seek:true,offset:2});await settle();assert.equal(f.video.currentTime,2);assert.equal(f.video.paused,false);f.controller.destroy();
});
test('looping and explicit seeks keep their existing meaning',async()=>{
 const f=fixture();f.controller.setScene('loop.mp4',{loop:true});await settle();f.controller.sync({seek:true,offset:19});
 assert.equal(f.video.loop,true);assert.equal(f.video.currentTime,3);assert.equal(f.controller.getState().completed,false);
 const writes=f.video.seekWrites;f.controller.sync({seek:true,offset:19.01});assert.equal(f.video.seekWrites,writes);f.controller.destroy();
});
test('visibility pause resumes at video position without catching up to narration',async()=>{
 const f=fixture();f.controller.setScene('clip.mp4');await settle();f.video._time=2;f.page.hidden=true;f.page.emit('visibilitychange');assert.equal(f.video.paused,true);
 f.audio.currentTime=20;f.page.hidden=false;f.page.emit('visibilitychange');await settle();assert.equal(f.video.currentTime,2);assert.equal(f.video.paused,false);f.controller.destroy();
});
test('a browser policy block offers retry instead of permanent fallback',async()=>{
 const f=fixture();f.video.playImpl=()=>Promise.reject(new DOMException('gesture required','NotAllowedError'));f.controller.setScene('clip.mp4');await settle();
 assert.equal(f.blocks(),1);assert.equal(f.failures(),0);const calls=f.video.playCalls;f.controller.sync();assert.equal(f.video.playCalls,calls);
 f.video.playImpl=null;f.controller.retry();await settle();assert.equal(f.video.paused,false);assert.equal(f.controller.getState().blocked,false);f.controller.destroy();
});
test('new scenes load once and motion-off does not fetch animation',async()=>{
 const f=fixture();f.controller.setScene('clip.mp4');await settle();assert.equal(f.video.loadCalls,1);f.controller.setScene('clip.mp4');await settle();assert.equal(f.video.loadCalls,1);
 f.motion.checked=false;f.controller.setScene('other.mp4');assert.equal(f.video.getAttribute('src'),null);assert.equal(f.video.paused,true);f.controller.destroy();
});
test('a genuine media failure retains the illustration fallback',async()=>{
 const f=fixture();f.controller.setScene('broken.mp4');await settle();f.video.error={code:4};f.video.emit('error');
 assert.equal(f.failures(),1);assert.equal(f.controller.getState().failed,true);assert.equal(f.video.classList.contains('ready'),false);f.controller.destroy();
});
