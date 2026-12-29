// Run in the head so story illustrations cannot paint before the first puzzle.
(function(){
  const root=document.documentElement,params=new URLSearchParams(location.search);
  const entry=/\/story\d+\.html$/.test(location.pathname)||['story-reader','comic'].includes(params.get('page'));
  let enabled=true;try{enabled=localStorage.getItem('orfeas-story-puzzles')!=='off';}catch(_){}
  const reveal=()=>root.classList.remove('story-puzzle-pending');
  window.OrfeasPuzzleBoot={hide:()=>root.classList.add('story-puzzle-pending'),reveal};
  if(entry&&enabled){root.classList.add('story-puzzle-pending');setTimeout(reveal,10000);}
})();
