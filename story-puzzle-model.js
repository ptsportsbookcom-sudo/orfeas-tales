(function(global){
  'use strict';
  const rows=[
    ['butterfly','🦋','butterfly','πεταλούδα','animals'],['turtle','🐢','turtle','χελώνα','animals'],['bee','🐝','bee','μέλισσα','animals'],['fish','🐟','fish','ψάρι','animals'],['frog','🐸','frog','βάτραχος','animals'],['octopus','🐙','octopus','χταπόδι','animals'],['owl','🦉','owl','κουκουβάγια','animals'],['dog','🐶','dog','σκυλάκι','animals'],['cat','🐱','cat','γατούλα','animals'],['rabbit','🐰','rabbit','κουνελάκι','animals'],['elephant','🐘','elephant','ελέφαντας','animals'],['lion','🦁','lion','λιοντάρι','animals'],['dolphin','🐬','dolphin','δελφίνι','animals'],['snail','🐌','snail','σαλιγκάρι','animals'],['penguin','🐧','penguin','πιγκουίνος','animals'],['horse','🐴','horse','άλογο','animals'],['monkey','🐵','monkey','μαϊμού','animals'],['fox','🦊','fox','αλεπού','animals'],
    ['apple','🍎','apple','μήλο','fruit'],['banana','🍌','banana','μπανάνα','fruit'],['strawberry','🍓','strawberry','φράουλα','fruit'],['grapes','🍇','grapes','σταφύλια','fruit'],['orange','🍊','orange','πορτοκάλι','fruit'],['watermelon','🍉','watermelon','καρπούζι','fruit'],['lemon','🍋','lemon','λεμόνι','fruit'],['cherries','🍒','cherries','κεράσια','fruit'],['pear','🍐','pear','αχλάδι','fruit'],
    ['car','🚗','car','αυτοκίνητο','vehicles'],['bus','🚌','bus','λεωφορείο','vehicles'],['bicycle','🚲','bicycle','ποδήλατο','vehicles'],['train','🚂','train','τρένο','vehicles'],['boat','⛵','sailing boat','ιστιοφόρο','vehicles'],['plane','✈️','aeroplane','αεροπλάνο','vehicles'],['rocket','🚀','rocket','πύραυλος','vehicles'],['helicopter','🚁','helicopter','ελικόπτερο','vehicles'],
    ['drum','🥁','drum','τύμπανο','instruments'],['guitar','🎸','guitar','κιθάρα','instruments'],['violin','🎻','violin','βιολί','instruments'],['trumpet','🎺','trumpet','τρομπέτα','instruments'],
    ['moon','🌙','moon','φεγγάρι','sky'],['star','⭐','star','αστέρι','sky'],['earth','🌍','Earth','Γη','sky'],['sun','☀️','sun','ήλιος','sky'],['cloud','☁️','cloud','σύννεφο','sky'],['rainbow','🌈','rainbow','ουράνιο τόξο','sky'],['snowflake','❄️','snowflake','νιφάδα χιονιού','sky'],
    ['tree','🌳','tree','δέντρο','nature'],['flower','🌻','sunflower','ηλιοτρόπιο','nature'],['mushroom','🍄','mushroom','μανιτάρι','nature'],
    ['book','📚','books','βιβλία','objects'],['clock','⏰','clock','ρολόι','objects'],['key','🗝️','key','κλειδί','objects'],['magnet','🧲','magnet','μαγνήτης','objects'],['bulb','💡','light bulb','λάμπα','objects'],['teddy','🧸','teddy bear','αρκουδάκι','objects'],['balloon','🎈','balloon','μπαλόνι','objects'],['kite','🪁','kite','χαρταετός','objects'],['sock','🧦','socks','κάλτσες','objects'],['shoe','👟','shoe','παπούτσι','objects'],['backpack','🎒','backpack','σχολική τσάντα','objects'],['umbrella','☂️','umbrella','ομπρέλα','objects'],['hat','🎩','hat','καπέλο','objects'],
    ['circle','🔴','red circle','κόκκινος κύκλος','shapes'],['square','🟦','blue square','μπλε τετράγωνο','shapes'],['heart','💜','purple heart','μωβ καρδιά','shapes']
  ];
  const pictures=rows.map(([id,icon,en,gr,group])=>({id,icon,en,gr,group})),byId=Object.fromEntries(pictures.map(p=>[p.id,p]));
  const clues=[
    ['moon','I change shape in the night sky, but I’m never a biscuit. What am I?','Αλλάζω σχήμα στον νυχτερινό ουρανό, αλλά δεν είμαι μπισκότο. Τι είμαι;','Look up after sunset.','Κοίτα ψηλά όταν νυχτώσει.','sun','star','cloud'],
    ['book','Open me and you can visit a jungle without leaving your chair. What am I?','Άνοιξέ με και μπορείς να βρεθείς στη ζούγκλα χωρίς να σηκωθείς από την καρέκλα σου. Τι είμαι;','My pages can tell a story.','Οι σελίδες μου λένε ιστορίες.','key','shoe','clock'],
    ['key','I fit in a pocket, but I can let you into a whole house. What am I?','Χωράω σε μια τσέπη, αλλά μπορώ να σε βάλω μέσα σε ολόκληρο σπίτι. Τι είμαι;','Find the thing that turns in a lock.','Βρες αυτό που γυρίζει μέσα στην κλειδαριά.','balloon','clock','sock'],
    ['clock','I keep moving while I stay on the wall. I help you know when it’s story time. What am I?','Κινούμαι χωρίς να φεύγω από τον τοίχο. Σε βοηθώ να ξέρεις πότε είναι ώρα για ιστορία. Τι είμαι;','I count hours, not footsteps.','Μετράω ώρες, όχι βήματα.','book','bulb','hat'],
    ['rainbow','After rain, I paint a bridge of colours across the sky. What am I?','Μετά τη βροχή ζωγραφίζω μια γέφυρα από χρώματα στον ουρανό. Τι είμαι;','You cannot walk across my colourful bridge.','Δεν μπορείς να περπατήσεις πάνω στη χρωματιστή γέφυρά μου.','cloud','snowflake','moon'],
    ['umbrella','When raindrops race down, I make a little roof you can carry. What am I?','Όταν πέφτουν σταγόνες, γίνομαι μια μικρή στέγη που μπορείς να κρατήσεις. Τι είμαι;','Open me over your head.','Άνοιξέ με πάνω από το κεφάλι σου.','kite','shoe','backpack'],
    ['snail','My home travels on my back, and I never need to pack a suitcase. Who am I?','Το σπίτι μου ταξιδεύει στην πλάτη μου και δεν χρειάζομαι ποτέ βαλίτσα. Ποιος είμαι;','I leave a shiny trail and move slowly.','Αφήνω ένα γυαλιστερό μονοπάτι και κινούμαι αργά.','rabbit','dog','fox'],
    ['bee','I visit flowers wearing yellow and black. My buzzing tells you I’m nearby. Who am I?','Επισκέπτομαι λουλούδια φορώντας κίτρινο και μαύρο. Το ζουζούνισμά μου δείχνει ότι είμαι κοντά. Ποια είμαι;','My family makes honey.','Η οικογένειά μου φτιάχνει μέλι.','butterfly','owl','frog'],
    ['butterfly','I began as a tiny crawler. Now I visit flowers on colourful wings. Who am I?','Ξεκίνησα σαν μικρή κάμπια. Τώρα πετώ στα λουλούδια με χρωματιστά φτερά. Ποια είμαι;','I changed after resting inside a chrysalis.','Άλλαξα αφού ξεκουράστηκα μέσα σε μια χρυσαλλίδα.','bee','owl','fish'],
    ['owl','While many birds sleep, I search the night with wide eyes. Who am I?','Ενώ πολλά πουλιά κοιμούνται, εγώ ψάχνω μέσα στη νύχτα με ορθάνοιχτα μάτια. Ποια είμαι;','Listen for a hoot.','Άκου το κουκουβάου!','lion','penguin','rabbit'],
    ['penguin','I’m a bird in a black-and-white coat. I swim well, but I can’t fly. Who am I?','Είμαι πουλί με ασπρόμαυρο παλτό. Κολυμπώ καλά, αλλά δεν μπορώ να πετάξω. Ποιος είμαι;','My wings work like flippers in the water.','Τα φτερά μου μοιάζουν με πτερύγια μέσα στο νερό.','owl','butterfly','dolphin'],
    ['octopus','I can wave eight arms at once, deep under the sea. Who am I?','Μπορώ να κουνήσω οκτώ πλοκάμια μαζί, βαθιά μέσα στη θάλασσα. Ποιο είμαι;','Count more arms than a person has.','Έχω περισσότερα πλοκάμια από τα χέρια ενός ανθρώπου.','fish','dolphin','turtle'],
    ['dolphin','I leap above the waves, then dive back to my sea playground. Who am I?','Πηδώ πάνω από τα κύματα και βουτώ πάλι στη θαλασσινή παιδική χαρά μου. Ποιο είμαι;','I breathe air and live in the sea.','Αναπνέω αέρα και ζω στη θάλασσα.','rabbit','elephant','snail'],
    ['elephant','My long nose can give me a drink, and my big ears flap like fans. Who am I?','Η μακριά μύτη μου μού δίνει νερό και τα μεγάλα αυτιά μου κουνιούνται σαν βεντάλιες. Ποιος είμαι;','My special nose is called a trunk.','Η ξεχωριστή μύτη μου λέγεται προβοσκίδα.','cat','fox','horse'],
    ['rabbit','My ears stand tall, my nose wiggles, and I hop along the ground. Who am I?','Τα αυτιά μου στέκονται ψηλά, η μύτη μου κουνιέται και κάνω πηδηματάκια στο χώμα. Ποιο είμαι;','Look for the long ears.','Ψάξε τα μακριά αυτιά.','snail','dog','fish'],
    ['rocket','My journey starts with a roar. I carry explorers above the clouds and into space. What am I?','Το ταξίδι μου αρχίζει με βρυχηθμό. Μεταφέρω εξερευνητές πάνω από τα σύννεφα, στο διάστημα. Τι είμαι;','My destination can be the Moon.','Ο προορισμός μου μπορεί να είναι το φεγγάρι.','boat','bicycle','bus'],
    ['train','I carry carriages in a line and follow tracks instead of a road. What am I?','Τραβάω βαγόνια στη σειρά και ακολουθώ ράγες αντί για δρόμο. Τι είμαι;','Listen for the wheels on the rails.','Άκου τους τροχούς πάνω στις ράγες.','car','plane','boat'],
    ['bicycle','Two wheels, two pedals and your own legs make me go. What am I?','Δύο τροχοί, δύο πετάλια και τα πόδια σου με κάνουν να κινούμαι. Τι είμαι;','You wear a helmet when you ride me.','Φοράς κράνος όταν με οδηγείς.','car','bus','train'],
    ['guitar','I have strings but no shoelaces. Strum me and I sing. What am I?','Έχω χορδές αλλά όχι κορδόνια. Παίξε τις χορδές μου και τραγουδώ. Τι είμαι;','You can hold me across your lap to play.','Μπορείς να με κρατήσεις στα γόνατά σου για να παίξεις.','drum','trumpet','shoe'],
    ['drum','Tap my round top with your hands or sticks and I answer with a beat. What am I?','Χτύπα τη στρογγυλή επιφάνειά μου με χέρια ή μπαγκέτες και θα απαντήσω με ρυθμό. Τι είμαι;','No blowing or strings needed.','Δεν χρειάζομαι φύσημα ή χορδές.','guitar','trumpet','violin'],
    ['snowflake','I fall from clouds when it’s cold. Catch me on a warm hand and I vanish. What am I?','Πέφτω από τα σύννεφα όταν κάνει κρύο. Αν με πιάσεις με ζεστό χέρι, χάνομαι. Τι είμαι;','Warmth turns me into water.','Η ζέστη με κάνει νερό.','rainbow','sun','star'],
    ['balloon','A puff of air makes me round. Hold my string so I don’t float away. What am I?','Ο αέρας με κάνει στρογγυλό. Κράτα το κορδόνι μου για να μην πετάξω μακριά. Τι είμαι;','You might see me at a birthday party.','Μπορεί να με δεις σε ένα πάρτι γενεθλίων.','kite','orange','hat'],
    ['magnet','I can pull a paperclip closer without touching it with fingers. What am I?','Μπορώ να τραβήξω έναν συνδετήρα κοντά μου χωρίς να τον πιάσω με δάχτυλα. Τι είμαι;','Some metal objects stick to me.','Μερικά μεταλλικά αντικείμενα κολλούν πάνω μου.','key','bulb','book'],
    ['bulb','Flick a switch and I glow above your book after the sun has gone. What am I?','Πάτα έναν διακόπτη και θα φωτίσω το βιβλίο σου αφού χαθεί ο ήλιος. Τι είμαι;','I brighten a dark room.','Φωτίζω ένα σκοτεινό δωμάτιο.','sun','moon','clock'],
    ['teddy','I’m soft, cuddly and ready for a bedtime hug, even though I’m not alive. What am I?','Είμαι απαλό, χνουδωτό και έτοιμο για αγκαλιά πριν τον ύπνο, παρόλο που δεν είμαι ζωντανό. Τι είμαι;','Look for the toy bear.','Ψάξε την αρκουδίτσα-παιχνίδι.','dog','shoe','lion'],
    ['kite','I dance in the wind while you keep my string in your hand. What am I?','Χορεύω στον άνεμο ενώ κρατάς τον σπάγκο μου στο χέρι σου. Τι είμαι;','I need a breezy day to fly well.','Χρειάζομαι μια μέρα με αεράκι για να πετάξω καλά.','train','sock','bicycle'],
    ['tree','My feet stay in the ground, my arms reach up, and birds can build homes in me. What am I?','Τα πόδια μου μένουν στο χώμα, τα χέρια μου απλώνονται ψηλά και τα πουλιά χτίζουν σπίτια πάνω μου. Τι είμαι;','My arms are branches.','Τα χέρια μου είναι κλαδιά.','flower','mushroom','umbrella'],
    ['flower','I’m a tall flower with a sunny face and seeds in the middle. What am I?','Είμαι ψηλό λουλούδι με ηλιόλουστο πρόσωπο και σπόρους στη μέση. Τι είμαι;','My name reminds you of the sun.','Το όνομά μου θυμίζει τον ήλιο.','tree','mushroom','sun'],
    ['strawberry','I wear tiny seeds on the outside and a green hat on top. My coat is red. What am I?','Φοράω μικρούς σπόρους απ’ έξω κι ένα πράσινο καπέλο στην κορυφή. Το παλτό μου είναι κόκκινο. Τι είμαι;','I’m a small, sweet fruit.','Είμαι μικρό και γλυκό φρούτο.','apple','grapes','banana'],
    ['banana','Peel off my yellow coat and you’ll find a snack curved like a smile. What am I?','Βγάλε το κίτρινο παλτό μου και θα βρεις ένα σνακ καμπυλωτό σαν χαμόγελο. Τι είμαι;','Monkeys in stories often enjoy me.','Οι μαϊμούδες στις ιστορίες συχνά με απολαμβάνουν.','pear','orange','apple'],
    ['watermelon','I hide a juicy red middle inside a big green shell. I’m a picnic snack. What am I?','Κρύβω μια ζουμερή κόκκινη καρδιά μέσα σε μεγάλο πράσινο περίβλημα. Είμαι σνακ για πικνίκ. Τι είμαι;','You usually cut me into slices.','Συνήθως με κόβεις σε φέτες.','lemon','grapes','banana'],
    ['backpack','I carry your pencils to school while riding on your back. What am I?','Μεταφέρω τα μολύβια σου στο σχολείο, ταξιδεύοντας στην πλάτη σου. Τι είμαι;','Put my straps over your shoulders.','Πέρασε τα λουριά μου στους ώμους σου.','book','hat','shoe'],
    ['shoe','I have a tongue but never talk. Tie me before you run outside. What am I?','Έχω γλώσσα αλλά δεν μιλάω ποτέ. Δέσε με πριν τρέξεις έξω. Τι είμαι;','Your foot goes inside me.','Βάζεις το πόδι σου μέσα μου.','sock','hat','backpack']
  ];
  const themes=[['rocket','moon','star'],['cat','dog','rabbit'],['apple','banana','grapes'],['car','bus','bicycle'],['sun','cloud','rainbow'],['turtle','fish','dolphin'],['key','book','clock'],['drum','guitar','trumpet'],['circle','square','heart'],['tree','flower','mushroom'],['shoe','sock','hat'],['balloon','kite','teddy']];
  const groups=['animals','fruit','vehicles','instruments'];
  function shuffle(items,random){const result=items.slice();for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
  function catalog(){
    const pool={math:[],riddle:[],pattern:[],count:[],odd:[],match:[]};
    for(let a=1;a<=10;a++)for(let b=a;a+b<=20;b++)pool.math.push({kind:'math',key:'math:'+a+'+'+b,a,b,answer:a+b,subjects:[]});
    for(const [id,en,gr,hintEn,hintGr,...wrong] of clues)pool.riddle.push({kind:'riddle',key:'riddle:'+id,target:byId[id],clue:{en,gr},hint:{en:hintEn,gr:hintGr},wrong:wrong.map(id=>byId[id]),subjects:[id]});
    themes.forEach((ids,index)=>{const [a,b,c]=ids.map(id=>byId[id]);
      [[a,b,a,b,a],[a,a,b,a,a,b],[a,b,c,a,b,c],[a,b,b,a,b,b]].forEach((sequence,form)=>pool.pattern.push({kind:'pattern',key:'pattern:'+index+':'+form,sequence:sequence.slice(0,-1),target:sequence.at(-1),choices:[a,b,c],subjects:ids}));
    });
    for(const target of pictures){pool.match.push({kind:'match',key:'match:'+target.id,target,subjects:[target.id]});for(let count=3;count<=8;count++)pool.count.push({kind:'count',key:'count:'+target.id+':'+count,target,count,subjects:[target.id]});}
    for(const group of groups){const same=pictures.filter(p=>p.group===group),others=pictures.filter(p=>groups.includes(p.group)&&p.group!==group);
      same.forEach((_,i)=>{const trio=[same[i],same[(i+1)%same.length],same[(i+2)%same.length]];for(const target of others)pool.odd.push({kind:'odd',key:'odd:'+trio.map(p=>p.id).join('-')+':'+target.id,group,trio,target,subjects:[...trio.map(p=>p.id),target.id]});});
    }
    return pool;
  }
  const pool=catalog(),kinds=Object.keys(pool);
  function makePuzzle({recent=[],random=Math.random}={}){
    const seen=new Set(recent.map(p=>p.key)),last=recent.at(-1)?.kind;let available={};
    for(const depth of [5,2,0]){
      const subjects=new Set((depth?recent.slice(-depth):[]).flatMap(p=>Array.isArray(p.subjects)?p.subjects:[]));
      available=Object.fromEntries(kinds.map(kind=>[kind,pool[kind].filter(p=>!seen.has(p.key)&&!p.subjects.some(id=>subjects.has(id)))]));
      if(kinds.some(k=>k!==last&&available[k].length))break;
    }
    let choices=kinds.filter(k=>k!==last&&available[k].length);if(!choices.length)choices=kinds.filter(k=>available[k].length);if(!choices.length){available=pool;choices=kinds.filter(k=>k!==last);}
    const kind=choices[Math.floor(random()*choices.length)],list=available[kind],puzzle={...list[Math.floor(random()*list.length)]};
    if(kind==='math'){
      const wrong=shuffle(Array.from({length:20},(_,i)=>i+1).filter(n=>n!==puzzle.answer&&Math.abs(n-puzzle.answer)<=5),random).slice(0,2);
      puzzle.options=shuffle([puzzle.answer,...wrong],random).map(number=>({number,correct:number===puzzle.answer}));
    }else if(kind==='count'){
      const wrong=shuffle([puzzle.count-2,puzzle.count-1,puzzle.count+1,puzzle.count+2].filter(n=>n>0),random).slice(0,2);
      puzzle.options=shuffle([puzzle.count,...wrong],random).map(number=>({number,correct:number===puzzle.count}));
    }else{
      let candidates;
      if(kind==='match')candidates=[puzzle.target,...shuffle(pictures.filter(p=>p.id!==puzzle.target.id&&!recent.slice(-3).some(old=>old.subjects?.includes(p.id))),random).slice(0,2)];
      else if(kind==='riddle')candidates=[puzzle.target,...shuffle(puzzle.wrong,random).slice(0,2)];
      else if(kind==='pattern')candidates=puzzle.choices;
      else candidates=[...puzzle.trio,puzzle.target];
      puzzle.options=shuffle(candidates,random).map(picture=>({picture,correct:picture.id===puzzle.target.id}));
    }
    return puzzle;
  }
  const api={makePuzzle,kinds,riddleCount:clues.length,pictureCount:pictures.length};
  if(typeof module==='object'&&module.exports)module.exports=api;else global.OrfeasPuzzleModel=api;
})(typeof window==='object'?window:globalThis);
