(function(global){
  'use strict';
  const pictures=[
    ['butterfly','🦋','butterfly','πεταλούδα'],['turtle','🐢','turtle','χελώνα'],
    ['bee','🐝','bee','μέλισσα'],['fish','🐟','fish','ψάρι'],
    ['frog','🐸','frog','βάτραχος'],['octopus','🐙','octopus','χταπόδι'],
    ['owl','🦉','owl','κουκουβάγια'],['dog','🐶','dog','σκυλάκι'],
    ['cat','🐱','cat','γατούλα'],['rabbit','🐰','rabbit','κουνελάκι'],
    ['elephant','🐘','elephant','ελέφαντας'],['lion','🦁','lion','λιοντάρι']
  ].map(([id,icon,en,gr])=>({id,icon,en,gr}));
  function shuffle(items,random){const result=items.slice();for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
  function makePuzzle({recent=[],random=Math.random}={}){
    const seen=new Set(recent.map(p=>p.key)),pool={math:[],match:[],odd:[]};
    for(let a=1;a<=10;a++)for(let b=a;a+b<=20;b++)pool.math.push({kind:'math',key:'math:'+a+'+'+b,a,b,answer:a+b});
    for(const target of pictures){pool.match.push({kind:'match',key:'match:'+target.id,target});for(const other of pictures)if(other!==target)pool.odd.push({kind:'odd',key:'odd:'+target.id+':'+other.id,target,other});}
    let kinds=Object.keys(pool).filter(k=>k!==recent[recent.length-1]?.kind&&pool[k].some(p=>!seen.has(p.key)));
    if(!kinds.length)kinds=Object.keys(pool);
    const kind=kinds[Math.floor(random()*kinds.length)];let available=pool[kind].filter(p=>!seen.has(p.key));if(!available.length)available=pool[kind];
    const puzzle={...available[Math.floor(random()*available.length)]};
    if(kind==='math'){
      const wrong=shuffle(Array.from({length:20},(_,i)=>i+1).filter(n=>n!==puzzle.answer&&Math.abs(n-puzzle.answer)<=5),random).slice(0,2);
      puzzle.options=shuffle([puzzle.answer,...wrong],random).map(number=>({number,correct:number===puzzle.answer}));
    }else if(kind==='match'){
      const wrong=shuffle(pictures.filter(p=>p!==puzzle.target),random).slice(0,2);
      puzzle.options=shuffle([puzzle.target,...wrong],random).map(picture=>({picture,correct:picture===puzzle.target}));
    }else puzzle.options=shuffle([puzzle.target,puzzle.target,puzzle.other],random).map(picture=>({picture,correct:picture===puzzle.other}));
    return puzzle;
  }
  const api={makePuzzle};
  if(typeof module==='object'&&module.exports){module.exports=api;return;}
  global.OrfeasPuzzles=api;
  const doc=global.document;if(!doc)return;
  const keys={passed:'orfeas-puzzles-passed-v1',recent:'orfeas-puzzles-recent-v1',enabled:'orfeas-story-puzzles'};
  let storageReady=true,session=null,local=null;
  try{session=global.sessionStorage;session.setItem('orfeas-puzzles-probe','1');session.removeItem('orfeas-puzzles-probe');}catch(_){storageReady=false;}
  try{local=global.localStorage;}catch(_){}
  const read=(storage,key,fallback)=>{try{return storage.getItem(key)??fallback;}catch(_){return fallback;}};
  const write=(storage,key,value)=>{try{storage.setItem(key,value);}catch(_){}};
  function json(storage,key){try{const value=JSON.parse(read(storage,key,'[]'));return Array.isArray(value)?value:[];}catch(_){return [];}}
  let passed=new Set(json(session,keys.passed).filter(Number.isInteger));
  let recent=json(local,keys.recent).filter(p=>p&&typeof p.key==='string'&&['math','match','odd'].includes(p.kind)).slice(-18);
  let enabled=read(local,keys.enabled,'on')!=='off',pending=null,dialog=null;
  const language=()=>new URLSearchParams(global.location.search).get('lang')==='gr'||doc.documentElement.lang==='el'?'gr':'en';
  const copy={
    en:{badge:'A LITTLE CHALLENGE',title:'A puzzle before the adventure',intro:'One quick puzzle, then it’s story time.',math:'What is',match:'Find the matching picture.',odd:'Which picture is different?',hint:'Give me a hint',skip:'Skip to story',continue:'Open the story',success:'You did it! Ready for the story?',again:'Good try! Have another go, or skip to the story.',matchHint:'Look for the picture that is exactly the same.',oddHint:'Two pictures are the same. Choose the other one.',parents:'For parents',setting:'Puzzles before stories',settingNote:'A quick, optional puzzle for each story. Resuming a story won’t ask again in this tab.',mathHint:(a,b)=>'Start at '+a+' and count '+b+' more.',picture:p=>p.en},
    gr:{badge:'ΜΙΑ ΜΙΚΡΗ ΠΡΟΚΛΗΣΗ',title:'Ένα παιχνίδι πριν την περιπέτεια',intro:'Ένα μικρό παιχνίδι και μετά αρχίζει η ιστορία.',math:'Πόσο κάνει',match:'Βρες την ίδια εικόνα.',odd:'Ποια εικόνα είναι διαφορετική;',hint:'Θέλω μια βοήθεια',skip:'Πήγαινε στην ιστορία',continue:'Άνοιξε την ιστορία',success:'Μπράβο! Έτοιμοι για την ιστορία;',again:'Καλή προσπάθεια! Δοκίμασε ξανά ή πήγαινε στην ιστορία.',matchHint:'Ψάξε την εικόνα που είναι ακριβώς ίδια.',oddHint:'Δύο εικόνες είναι ίδιες. Διάλεξε την άλλη.',parents:'Για γονείς',setting:'Παιχνίδια πριν τις ιστορίες',settingNote:'Ένα σύντομο, προαιρετικό παιχνίδι για κάθε ιστορία. Η συνέχιση μιας ιστορίας δεν ζητά νέο παιχνίδι στην ίδια καρτέλα.',mathHint:(a,b)=>'Ξεκίνα από το '+a+' και μέτρησε άλλα '+b+'.',picture:p=>p.gr}
  };
  function element(tag,className,text){const node=doc.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
  function button(className,text,action){const node=element('button',className,text);node.type='button';node.addEventListener('click',action);return node;}
  function setEnabled(value){enabled=value;write(local,keys.enabled,value?'on':'off');doc.querySelectorAll('[data-puzzle-setting]').forEach(input=>input.checked=value);if(!enabled&&pending)finish();}
  function settings(lang){
    const t=copy[lang],details=element('details','story-puzzle-settings');details.lang=lang==='gr'?'el':'en';
    details.append(element('summary','',t.parents));const label=element('label'),input=element('input');input.type='checkbox';input.checked=enabled;input.dataset.puzzleSetting='';input.addEventListener('change',()=>setEnabled(input.checked));label.append(input,doc.createTextNode(' '+t.setting));details.append(label,element('p','',t.settingNote));return details;
  }
  function close(){if(dialog?.open)dialog.close();dialog?.remove();dialog=null;}
  function cancel(){pending=null;close();}
  function remember(story){passed.add(story);write(session,keys.passed,JSON.stringify([...passed]));}
  function finish(){
    if(!pending)return;const request=pending;pending=null;
    remember(request.story);close();
    request.continue();
  }
  function show(request){
    const t=copy[request.lang],p=makePuzzle({recent});recent.push({kind:p.kind,key:p.key});recent=recent.slice(-18);write(local,keys.recent,JSON.stringify(recent));
    dialog=element('dialog','story-puzzle');dialog.id='story-puzzle';dialog.lang=request.lang==='gr'?'el':'en';dialog.setAttribute('aria-labelledby','story-puzzle-title');dialog.setAttribute('aria-describedby','story-puzzle-question');
    dialog.addEventListener('cancel',event=>{event.preventDefault();finish();});
    const top=element('div','puzzle-top');top.append(element('p','puzzle-badge',t.badge),button('puzzle-skip',t.skip,finish));dialog.append(top);const title=element('h2','',t.title);title.id='story-puzzle-title';dialog.append(title,element('p','puzzle-intro',t.intro));
    const question=element('p','puzzle-question');question.id='story-puzzle-question';
    question.textContent=p.kind==='math'?t.math+' '+p.a+' + '+p.b+'?':t[p.kind];dialog.append(question);
    if(p.kind==='match'){const target=element('div','puzzle-target',p.target.icon);target.setAttribute('role','img');target.setAttribute('aria-label',t.picture(p.target));dialog.append(target);}
    const answers=element('div','puzzle-answers'),feedback=element('p','puzzle-feedback'),hint=element('p','puzzle-hint');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');hint.setAttribute('role','status');
    const proceed=button('puzzle-continue',t.continue,finish);proceed.hidden=true;
    p.options.forEach((option,index)=>{
      const answer=button('puzzle-answer',p.kind==='math'?String(option.number):option.picture.icon,()=>{
        if(option.correct){feedback.textContent=t.success;feedback.classList.add('success');answers.querySelectorAll('button').forEach(b=>b.disabled=true);proceed.hidden=false;proceed.focus();}
        else{answer.disabled=true;feedback.textContent=t.again;const next=[...answers.children].find(b=>!b.disabled);next?.focus();}
      });
      if(option.picture)answer.setAttribute('aria-label',(index+1)+': '+t.picture(option.picture));answers.append(answer);
    });
    const hintButton=button('puzzle-hint-button',t.hint,()=>{hint.textContent=p.kind==='math'?t.mathHint(p.a,p.b):p.kind==='match'?t.matchHint:t.oddHint;hintButton.setAttribute('aria-expanded','true');});hint.id='story-puzzle-hint';hintButton.setAttribute('aria-controls',hint.id);hintButton.setAttribute('aria-expanded','false');
    dialog.append(answers,feedback,hintButton,hint,proceed,settings(request.lang));doc.body.append(dialog);dialog.showModal();answers.querySelector('button').focus();
  }
  api.gate=function(story,lang,proceed){
    story=Number(story);
    if(!storageReady||!Number.isInteger(story)||story<1)return false;
    if(passed.has(story))return false;
    if(!enabled){remember(story);return false;}
    if(pending?.story===story)return true;
    cancel();pending={story,lang:lang==='gr'?'gr':'en',continue:proceed};
    try{show(pending);return true;}catch(_){cancel();return false;}
  };
  api.cancel=cancel;
  global.addEventListener('popstate',cancel);
  global.addEventListener('pagehide',cancel);
  global.addEventListener('storage',event=>{if(event.key===keys.enabled){enabled=event.newValue!=='off';doc.querySelectorAll('[data-puzzle-setting]').forEach(input=>input.checked=enabled);if(!enabled&&pending)finish();}});
  function init(){
    const host=doc.querySelector('#sideNav')||doc.querySelector('.extras');
    if(host){const item=settings(language()),footer=host.querySelector('.nav-footer');host.insertBefore(item,footer);}
    const direct=global.location.pathname.match(/\/story(1|44|45|46|47|48)\.html$/);
    if(direct)api.gate(Number(direct[1]),language(),()=>doc.getElementById('play')?.focus());
  }
  if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
