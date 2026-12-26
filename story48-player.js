(() => {
  'use strict';
  const data=window.story48Player,$=id=>document.getElementById(id);
  const audio=$('narration'),video=$('animation'),still=$('still'),slider=$('seek');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let pendingStart=null;
  let lang='en',active=-1,loadGeneration=0,videoGeneration=0,lastVideoTarget=-1,videoStarting=false,mediaError=false;
  const copy={en:{play:'▶ Play story',pause:'Ⅱ Pause',replay:'↻ Replay story',start:'Press Play to begin.',waiting:'Loading narration…',end:'The end. Ready for another adventure?',panel:'Scene',of:'of',motion:'Play animations',read:'Read this part',intro:'One scene at a time. Follow the adventure.',jump:'Jump to a scene',quad:'The mantis',cerberus:'Protector Robot',tiger:'Baby Geena',error:'The narration could not load. Press Play to retry.',videoError:'Showing the illustration while narration continues.',note:''},gr:{play:'▶ Ακρόαση',pause:'Ⅱ Παύση',replay:'↻ Ξανά από την αρχή',start:'Πάτησε Ακρόαση για να ξεκινήσει η ιστορία.',waiting:'Φόρτωση αφήγησης…',end:'Τέλος! Πάμε για άλλη μια περιπέτεια;',panel:'Σκηνή',of:'από',motion:'Κινούμενες εικόνες',read:'Διάβασε αυτό το μέρος',intro:'Μία σκηνή κάθε φορά. Ακολούθησε την περιπέτεια.',jump:'Πήγαινε σε μια σκηνή',quad:'Το αλογάκι της Παναγίας',cerberus:'Προστάτης Ρομπότ',tiger:'Η μικρή Γένα',error:'Η αφήγηση δεν φορτώθηκε. Πάτησε Ακρόαση για νέα προσπάθεια.',videoError:'Η αφήγηση συνεχίζεται με την εικόνα.',note:'Το κείμενο είναι στα κοινά ελληνικά. Η ηχογράφηση είναι η αρχική κυπριακή αφήγηση.'}};
  const text=()=>copy[lang],cues=()=>data.languages[lang].cues;
  const time=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
  function status(s,error=false){$('status').textContent=s;$('status').classList.toggle('error',error);}
  function cueAt(seconds){let i=0;while(i+1<cues().length&&cues()[i+1].start<=seconds+.001)i++;return i;}
  let screenLock=null,wakeRequest=null,wakeGeneration=0;
  const wantsScreenAwake=()=>!audio.paused&&!audio.ended&&!audio.error&&document.visibilityState==='visible';
  function releaseScreenLock(){
    wakeGeneration++;const lock=screenLock;screenLock=null;
    if(lock&&!lock.released)Promise.resolve().then(()=>lock.release()).catch(()=>{});
  }
  function requestScreenLock(){
    if(!navigator.wakeLock?.request||!wantsScreenAwake()||wakeRequest||(screenLock&&!screenLock.released))return;
    const generation=wakeGeneration;
    wakeRequest=Promise.resolve().then(()=>navigator.wakeLock.request('screen')).then(async lock=>{
      if(generation!==wakeGeneration||!wantsScreenAwake()){await lock.release();return;}
      screenLock=lock;lock.addEventListener('release',()=>{if(screenLock===lock)screenLock=null;});
    }).catch(()=>{}).finally(()=>{
      wakeRequest=null;
      if(generation!==wakeGeneration&&wantsScreenAwake()&&!screenLock)requestScreenLock();
    });
  }
  function pauseVideo(){video.pause();videoStarting=false;}
  function resetVideo(){videoGeneration++;pauseVideo();video.classList.remove('ready');video.loop=false;video.removeAttribute('src');video.load();lastVideoTarget=-1;mediaError=false;}
  function updateVideo(force=false){
    const cue=cues()[active],clip=cue&&data.panels[cue.panel-1].animation;
    if(pendingStart!==null||!clip||!$('motion').checked||mediaError){pauseVideo();video.classList.remove('ready');return;}
    const desired=Math.max(0,audio.currentTime-cue.start);
    if(!Number.isFinite(video.duration)||video.readyState<1)return;
    if(video.readyState>=2)video.classList.add('ready');
    // Loop only reviewed clips; narration remains the clock for seeks and scene changes.
    const looping=video.loop&&video.duration>0;
    const target=looping?desired%video.duration:Math.min(desired,Math.max(0,video.duration-.045));
    const distance=Math.abs(video.currentTime-target);
    const drift=looping?Math.min(distance,Math.abs(video.duration-distance)):distance;
    if(force||lastVideoTarget<0||drift>.45){video.currentTime=target;lastVideoTarget=target;}
    if(audio.paused||audio.ended||(!looping&&desired>=video.duration-.045)||document.hidden){pauseVideo();return;}
    if(video.paused&&!videoStarting){const generation=videoGeneration;videoStarting=true;video.play().then(()=>{if(generation!==videoGeneration||audio.paused||document.hidden)video.pause();}).catch(()=>{if(generation===videoGeneration){mediaError=true;video.classList.remove('ready');status(text().videoError);}}).finally(()=>{if(generation===videoGeneration)videoStarting=false;});}
  }
  function showCue(index){
    if(index===active)return;
    active=index;resetVideo();const cue=cues()[index],panel=data.panels[cue.panel-1];
    still.src=panel.src;still.alt=panel.alt[lang];$('position').textContent=text().panel+' '+(index+1)+' '+text().of+' '+cues().length;
    $('prev').disabled=index===0;$('next').disabled=index===cues().length-1;
    $('scene-text').textContent=data.languages[lang].paragraphs.slice(cue.block,cues()[index+1]?.block||data.languages[lang].paragraphs.length).join('\n\n');

    if(panel.animation&&$('motion').checked){video.muted=true;video.defaultMuted=true;video.loop=panel.loop===true;video.src=panel.animation;video.poster=panel.src;video.preload='auto';video.load();}
    const next=cues()[index+1];if(next){const preload=new Image();preload.src=data.panels[next.panel-1].src;}
  }
  function update(){
    const clock=pendingStart??(audio.currentTime||0);showCue(cueAt(clock));updateVideo();
    const total=Number.isFinite(audio.duration)?audio.duration:data.languages[lang].duration;
    slider.max=String(total);slider.value=String(clock);slider.setAttribute('aria-valuetext',time(clock)+' / '+time(total));
    $('elapsed').textContent=time(clock);$('duration').textContent=time(total);
    $('play').textContent=audio.ended?text().replay:audio.paused?text().play:text().pause;
    $('play').setAttribute('aria-label',$('play').textContent.replace(/^[^\p{L}]+/u,''));
  }
  function jump(index,play=false){const cue=cues()[Math.max(0,Math.min(index,cues().length-1))];if(pendingStart!==null)pendingStart=cue.start;else audio.currentTime=cue.start;showCue(cueAt(cue.start));updateVideo(true);update();if(play)start();}
  async function start(){if(audio.ended)audio.currentTime=0;if(audio.error){audio.load();status(text().waiting);}try{await audio.play();status('');}catch{status(text().error,true);}update();}
  async function toggle(){if(audio.paused)await start();else audio.pause();}
  function changeLanguage(next,initial=false){
    const oldBlock=cues()[Math.max(0,active)]?.block??0,wasPlaying=!audio.paused;audio.pause();resetVideo();lang=next;active=-1;
    let nextIndex=0;while(nextIndex+1<cues().length&&cues()[nextIndex+1].block<=oldBlock)nextIndex++; 
    document.documentElement.lang=lang==='gr'?'el':'en';$('title').textContent=data.languages[lang].title;document.title=data.languages[lang].title+' — Orfeas Tales';history.replaceState(null,'','story48.html?lang='+lang);$('classic-reader').href='index.html?page=comic&story=48&classic=1&lang='+lang;$('classic-reader').textContent=lang==='gr'?'Κλασική προβολή':'Classic reader';$('back-stories').textContent=lang==='gr'?'← Πίσω στις Ιστορίες':'← Back to Stories';
    $('intro').textContent=lang==='gr'?'Μία σκηνή κάθε φορά. Ακολούθησε την περιπέτεια.':text().intro;$('text-label').textContent=text().read;$('text-note').textContent=text().note;$('motion-label').textContent=text().motion;
    $('jump-label').textContent=text().jump;document.querySelector('[data-jump="8"]').textContent=text().quad;document.querySelector('[data-jump="20"]').textContent=text().cerberus;document.querySelector('[data-jump="28"]').textContent=text().tiger;
    $('en').setAttribute('aria-pressed',String(lang==='en'));$('gr').setAttribute('aria-pressed',String(lang==='gr'));$('prev').setAttribute('aria-label',lang==='gr'?'Προηγούμενη σκηνή':'Previous scene');$('next').setAttribute('aria-label',lang==='gr'?'Επόμενη σκηνή':'Next scene');slider.setAttribute('aria-label',lang==='gr'?'Θέση στην ιστορία':'Story position');
    document.querySelector('.preview-label').textContent=lang==='gr'?'Ιστορία 48':'Story 48';document.querySelector('nav').setAttribute('aria-label',lang==='gr'?'Γλώσσα αφήγησης':'Narration language');$('player').setAttribute('aria-label',lang==='gr'?'Αναπαραγωγή ιστορίας':'Story player');$('stage').setAttribute('aria-label',lang==='gr'?'Τρέχουσα εικόνα της ιστορίας':'Current story illustration');document.querySelector('.extras').setAttribute('aria-label',lang==='gr'?'Επιλογές ιστορίας':'Story options');
    const generation=++loadGeneration;pendingStart=initial?0:cues()[nextIndex].start;audio.src=data.languages[lang].audio;audio.onloadedmetadata=()=>{if(generation!==loadGeneration)return;audio.currentTime=pendingStart??0;pendingStart=null;update();updateVideo(true);if(wasPlaying)start();};audio.load();showCue(initial?0:nextIndex);update();status(text().start);updatePictureFit();
  }
  function updatePictureFit(){const fit=$('player').classList.contains('fit-picture');$('picture-fit').textContent=lang==='gr'?(fit?'Γέμισμα εικόνας':'Ολόκληρη εικόνα'):(fit?'Fill picture':'Fit picture');}
  $('picture-fit').addEventListener('click',()=>{$('player').classList.toggle('fit-picture');updatePictureFit();});
  $('play').addEventListener('click',toggle);$('prev').addEventListener('click',()=>jump(active-1));$('next').addEventListener('click',()=>jump(active+1));
  $('en').addEventListener('click',()=>{if(lang!=='en')changeLanguage('en');});$('gr').addEventListener('click',()=>{if(lang!=='gr')changeLanguage('gr');});
  slider.addEventListener('input',()=>{if(pendingStart!==null)pendingStart=Number(slider.value);else audio.currentTime=Number(slider.value);update();updateVideo(true);});
  document.querySelectorAll('[data-jump]').forEach(button=>button.addEventListener('click',()=>jump(cues().findIndex(c=>c.panel===Number(button.dataset.jump)),true)));
  $('motion').checked=!reduced.matches;
  $('motion').addEventListener('change',()=>{const index=active;active=-1;showCue(index);updateVideo(true);});
  reduced.addEventListener('change',()=>{if(reduced.matches){$('motion').checked=false;const index=active;active=-1;showCue(index);}});
  window.addEventListener('pagehide',()=>{audio.pause();pauseVideo();releaseScreenLock();});
  window.addEventListener('pageshow',requestScreenLock);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseVideo();releaseScreenLock();}else{updateVideo(true);requestScreenLock();}});
  audio.addEventListener('timeupdate',update);audio.addEventListener('seeked',()=>{update();updateVideo(true);});
  audio.addEventListener('play',()=>{status('');update();updateVideo(true);requestScreenLock();});audio.addEventListener('pause',()=>{pauseVideo();update();releaseScreenLock();});
  audio.addEventListener('ended',()=>{pauseVideo();update();status(text().end);releaseScreenLock();});audio.addEventListener('error',()=>{status(text().error,true);releaseScreenLock();});
  audio.addEventListener('waiting',()=>{pauseVideo();status(text().waiting);});audio.addEventListener('playing',()=>{status('');updateVideo(true);});
  video.addEventListener('loadedmetadata',()=>updateVideo(true));video.addEventListener('loadeddata',()=>{if(!mediaError&&$('motion').checked){video.classList.add('ready');updateVideo(true);}});
  video.addEventListener('error',()=>{if(video.getAttribute('src')){mediaError=true;video.classList.remove('ready');status(text().videoError);}});
  $('stage').addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();toggle();}else if(e.key==='ArrowRight'){e.preventDefault();jump(active+1);}else if(e.key==='ArrowLeft'){e.preventDefault();jump(active-1);}});
  changeLanguage(new URLSearchParams(location.search).get('lang')==='gr'?'gr':'en',true);
})();
