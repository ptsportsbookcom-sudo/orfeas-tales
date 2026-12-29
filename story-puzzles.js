(function(global){
  'use strict';
  const model=typeof module==='object'&&module.exports?require('./story-puzzle-model.js'):global.OrfeasPuzzleModel;
  const {makePuzzle}=model;
  const api={makePuzzle};
  if(typeof module==='object'&&module.exports){module.exports=api;return;}
  global.OrfeasPuzzles=api;
  const doc=global.document;if(!doc)return;
  const keys={recent:'orfeas-puzzles-recent-v2',enabled:'orfeas-story-puzzles'};
  let local=null;try{local=global.localStorage;}catch(_){}
  const read=(storage,key,fallback)=>{try{return storage.getItem(key)??fallback;}catch(_){return fallback;}};
  const write=(storage,key,value)=>{try{storage.setItem(key,value);}catch(_){}};
  let recent=[];try{const saved=JSON.parse(read(local,keys.recent,'[]'));if(Array.isArray(saved))recent=saved.filter(p=>p&&typeof p.key==='string'&&model.kinds.includes(p.kind)).slice(-24);}catch(_){}
  let enabled=read(local,keys.enabled,'on')!=='off',pending=null,dialog=null,continuing=null;
  const reveal=()=>global.OrfeasPuzzleBoot?.reveal();
  const language=()=>new URLSearchParams(global.location.search).get('lang')==='gr'||doc.documentElement.lang==='el'?'gr':'en';
  const copy={
    en:{badge:'A LITTLE CHALLENGE',title:'A puzzle before the adventure',intro:'One quick puzzle, then it’s story time.',math:'What is',match:'Find the matching picture.',odd:'Which picture is different?',hint:'Give me a hint',skip:'Skip to story',continue:'Open the story',success:'You did it! Ready for the story?',again:'Good try! Have another go, or skip to the story.',matchHint:'Look for the picture that is exactly the same.',oddHint:'Two pictures are the same. Choose the other one.',parents:'For parents',setting:'Puzzles before stories',settingNote:'A fresh puzzle whenever you open a story. Pause, resume and language changes keep your place.',mathHint:(a,b)=>'Start at '+a+' and count '+b+' more.',picture:p=>p.en},
    gr:{badge:'ΜΙΑ ΜΙΚΡΗ ΠΡΟΚΛΗΣΗ',title:'Ένα παιχνίδι πριν την περιπέτεια',intro:'Ένα μικρό παιχνίδι και μετά αρχίζει η ιστορία.',math:'Πόσο κάνει',match:'Βρες την ίδια εικόνα.',odd:'Ποια εικόνα είναι διαφορετική;',hint:'Θέλω μια βοήθεια',skip:'Πήγαινε στην ιστορία',continue:'Άνοιξε την ιστορία',success:'Μπράβο! Έτοιμοι για την ιστορία;',again:'Καλή προσπάθεια! Δοκίμασε ξανά ή πήγαινε στην ιστορία.',matchHint:'Ψάξε την εικόνα που είναι ακριβώς ίδια.',oddHint:'Δύο εικόνες είναι ίδιες. Διάλεξε την άλλη.',parents:'Για γονείς',setting:'Παιχνίδια πριν τις ιστορίες',settingNote:'Ένα νέο παιχνίδι κάθε φορά που ανοίγεις μια ιστορία. Η παύση, η συνέχιση και η αλλαγή γλώσσας κρατούν τη θέση σου.',mathHint:(a,b)=>'Ξεκίνα από το '+a+' και μέτρησε άλλα '+b+'.',picture:p=>p.gr}
  };
  const extra={
    en:{pattern:'Which picture comes next?',count:'How many pictures can you count?',missing:'Missing picture',patternHint:'Say the pictures in order. Find the little group that repeats.',countHint:'Point to each picture once and count slowly.',groupHint:{animals:'Three are animals. Find the other thing.',fruit:'Three are fruit. Find the other thing.',vehicles:'Three can carry people on a journey. Find the other thing.',instruments:'Three are musical instruments. Find the other thing.'},kindName:{math:'NUMBER MISSION',riddle:'WHO AM I?',pattern:'PATTERN PATH',count:'COUNTING CREW',odd:'PICTURE DETECTIVE',match:'FIND MY TWIN'}},
    gr:{pattern:'Ποια εικόνα ακολουθεί;',count:'Πόσες εικόνες μπορείς να μετρήσεις;',missing:'Η εικόνα που λείπει',patternHint:'Πες τις εικόνες με τη σειρά. Βρες τη μικρή ομάδα που επαναλαμβάνεται.',countHint:'Δείξε κάθε εικόνα μόνο μία φορά και μέτρησε αργά.',groupHint:{animals:'Οι τρεις εικόνες είναι ζώα. Βρες την άλλη.',fruit:'Οι τρεις εικόνες είναι φρούτα. Βρες την άλλη.',vehicles:'Τα τρία μπορούν να μεταφέρουν ανθρώπους σε ένα ταξίδι. Βρες το άλλο.',instruments:'Τα τρία είναι μουσικά όργανα. Βρες το άλλο.'},kindName:{math:'ΑΠΟΣΤΟΛΗ ΑΡΙΘΜΩΝ',riddle:'ΠΟΙΟΣ ΕΙΜΑΙ;',pattern:'ΤΟ ΜΟΝΟΠΑΤΙ ΤΩΝ ΕΙΚΟΝΩΝ',count:'ΠΑΜΕ ΝΑ ΜΕΤΡΗΣΟΥΜΕ',odd:'ΜΙΚΡΟΙ ΝΤΕΤΕΚΤΙΒ',match:'ΒΡΕΣ ΤΟ ΤΑΙΡΙ ΜΟΥ'}}
  };for(const lang of ['en','gr'])Object.assign(copy[lang],extra[lang]);
  copy.en.kindTitle={math:'A little number magic',riddle:'Follow the clues',pattern:'Finish the picture trail',count:'Count the little crew',odd:'Find the surprise visitor',match:'Find my picture twin'};
  copy.gr.kindTitle={math:'Λίγη μαγεία με αριθμούς',riddle:'Ακολούθησε τα στοιχεία',pattern:'Συμπλήρωσε το μονοπάτι',count:'Μέτρησε τη μικρή παρέα',odd:'Βρες τον απρόσμενο επισκέπτη',match:'Πού είναι το ταίρι μου;'};
  function element(tag,className,text){const node=doc.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
  function button(className,text,action){const node=element('button',className,text);node.type='button';node.addEventListener('click',action);return node;}
  function setEnabled(value){enabled=value;write(local,keys.enabled,value?'on':'off');doc.querySelectorAll('[data-puzzle-setting]').forEach(input=>input.checked=value);if(!enabled&&pending)finish();}
  function settings(lang){
    const t=copy[lang],details=element('details','story-puzzle-settings');details.lang=lang==='gr'?'el':'en';
    details.append(element('summary','',t.parents));const label=element('label'),input=element('input');input.type='checkbox';input.checked=enabled;input.dataset.puzzleSetting='';input.addEventListener('change',()=>setEnabled(input.checked));label.append(input,doc.createTextNode(' '+t.setting));details.append(label,element('p','',t.settingNote));return details;
  }
  function close(){if(dialog?.open)dialog.close();dialog?.remove();dialog=null;}
  function cancel(){pending=null;close();reveal();}
  function finish(){
    if(!pending)return;const request=pending;pending=null;close();continuing=request.story;
    try{request.continue();}finally{continuing=null;reveal();}
  }
  function show(request){
    global.OrfeasPuzzleBoot?.hide();
    const t=copy[request.lang],p=makePuzzle({recent});recent.push({kind:p.kind,key:p.key,subjects:p.subjects});recent=recent.slice(-24);write(local,keys.recent,JSON.stringify(recent));
    dialog=element('dialog','story-puzzle');dialog.id='story-puzzle';dialog.dataset.kind=p.kind;dialog.lang=request.lang==='gr'?'el':'en';dialog.setAttribute('aria-labelledby','story-puzzle-title');dialog.setAttribute('aria-describedby','story-puzzle-question');
    dialog.addEventListener('cancel',event=>{event.preventDefault();finish();});
    const top=element('div','puzzle-top');top.append(element('p','puzzle-badge',t.kindName[p.kind]),button('puzzle-skip',t.skip,finish));dialog.append(top);const title=element('h2','',t.kindTitle[p.kind]);title.id='story-puzzle-title';title.tabIndex=-1;dialog.append(title,element('p','puzzle-intro',t.intro));
    const question=element('p','puzzle-question');question.id='story-puzzle-question';
    question.textContent=p.kind==='math'?t.math+' '+p.a+' + '+p.b+'?':p.kind==='riddle'?p.clue[request.lang]:t[p.kind];dialog.append(question);
    if(p.kind==='match'){const target=element('div','puzzle-target',p.target.icon);target.setAttribute('role','img');target.setAttribute('aria-label',t.picture(p.target));dialog.append(target);}
    if(p.kind==='pattern'){
      const sequence=element('div','puzzle-sequence');sequence.setAttribute('role','list');
      for(const picture of p.sequence){const token=element('span','puzzle-token',picture.icon);token.setAttribute('role','listitem');token.setAttribute('aria-label',t.picture(picture));sequence.append(token);}
      const missing=element('span','puzzle-token puzzle-missing','?');missing.setAttribute('role','listitem');missing.setAttribute('aria-label',t.missing);sequence.append(missing);dialog.append(sequence);
    }
    if(p.kind==='count'){
      const board=element('div','puzzle-count-board');for(let i=0;i<p.count;i++){const token=element('span','',p.target.icon);token.setAttribute('role','img');token.setAttribute('aria-label',t.picture(p.target));board.append(token);}dialog.append(board);
    }

    const answers=element('div','puzzle-answers'),feedback=element('p','puzzle-feedback'),hint=element('p','puzzle-hint');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');hint.setAttribute('role','status');
    if(p.options.length===4)answers.classList.add('four-answers');
    const proceed=button('puzzle-continue',t.continue,finish);proceed.hidden=true;
    p.options.forEach((option,index)=>{
      const answer=button('puzzle-answer',option.number!==undefined?String(option.number):option.picture.icon,()=>{
        if(option.correct){feedback.textContent=t.success;feedback.classList.add('success');answers.querySelectorAll('button').forEach(b=>b.disabled=true);proceed.hidden=false;proceed.focus();}
        else{answer.disabled=true;feedback.textContent=t.again;const next=[...answers.children].find(b=>!b.disabled);next?.focus();}
      });
      if(option.picture)answer.setAttribute('aria-label',(index+1)+': '+t.picture(option.picture));answers.append(answer);
    });
    const hintButton=button('puzzle-hint-button',t.hint,()=>{hint.textContent=p.kind==='math'?t.mathHint(p.a,p.b):p.kind==='riddle'?p.hint[request.lang]:p.kind==='pattern'?t.patternHint:p.kind==='count'?t.countHint:p.kind==='odd'?t.groupHint[p.group]:t.matchHint;hintButton.setAttribute('aria-expanded','true');});hint.id='story-puzzle-hint';hintButton.setAttribute('aria-controls',hint.id);hintButton.setAttribute('aria-expanded','false');
    dialog.append(answers,feedback,hintButton,hint,proceed,settings(request.lang));doc.body.append(dialog);dialog.showModal();title.focus({preventScroll:true});dialog.scrollTop=0;
  }
  api.gate=function(story,lang,proceed){
    story=Number(story);
    if(!Number.isInteger(story)||story<1||!enabled||continuing===story)return false;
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
    const direct=global.location.pathname.match(/\/story(\d+)\.html$/);
    if(direct){if(!api.gate(Number(direct[1]),language(),()=>requestAnimationFrame(()=>doc.getElementById('play')?.focus())))reveal();}
    else if(!pending)reveal();
  }
  if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
