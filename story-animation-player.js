// Shared animation playback. Narration selects scenes; video plays at its native speed.
(function (global) {
  'use strict';
  function create(options) {
    const audio=options.audio, video=options.video, motion=options.motion;
    const page=options.page || video.ownerDocument || global.document;
    const listeners=[];
    let scene=null, generation=0, attempt=0, pending=null, queuedSeek=null;
    let completed=false, blocked=false, failed=false, buffering=false, destroyed=false;
    let retryTimer=null, abortRetries=0, lastExplicitSeek=null;
    let nextClip=null, prefetch=null, prefetchAttempted=false;
    const listen=(target,name,fn)=>{target.addEventListener(name,fn);listeners.push(()=>target.removeEventListener(name,fn));};
    const enabled=()=>!!scene?.clip && motion.checked && !failed && !destroyed;
    const wantsPlayback=()=>enabled() && !blocked && !completed && !buffering &&
      !audio.paused && !audio.ended && !audio.seeking && !page.hidden;
    function clearRetry(){if(retryTimer!==null){clearTimeout(retryTimer);retryTimer=null;}}
    function pause() {
      clearRetry();
      if(pending || !video.paused){attempt++;pending=null;video.pause();}
    }
    function cancelPrefetch() {
      if(prefetch){prefetch.abort();prefetch=null;}
      nextClip=null;prefetchAttempted=false;
    }
    function ready() {
      if(enabled() && video.readyState>=2)video.classList.add('ready');
    }
    function applySeek() {
      if(queuedSeek===null || !Number.isFinite(video.duration) || video.duration<=0 || video.readyState<1)return;
      const offset=queuedSeek;queuedSeek=null;
      const loop=scene?.loop===true;
      const end=Math.max(0,video.duration-.04);
      const target=loop ? offset%video.duration : Math.min(offset,end);
      completed=!loop && offset>=end;
      if(Math.abs(video.currentTime-target)>.04 || video.ended)video.currentTime=target;
    }
    function bufferedAudioSeconds() {
      try {for(let i=0;i<audio.buffered.length;i++)if(audio.buffered.start(i)<=audio.currentTime && audio.buffered.end(i)>=audio.currentTime)return audio.buffered.end(i)-audio.currentTime;} catch (_) {}
      return 0;
    }
    function warmNextClip() {
      if(!nextClip || prefetchAttempted || !wantsPlayback() || video.readyState<2 ||
        global.navigator?.connection?.saveData || bufferedAudioSeconds()<12 ||
        typeof global.fetch!=='function' || typeof global.AbortController!=='function')return;
      prefetchAttempted=true;
      const controller=new global.AbortController();prefetch=controller;
      // One low-priority request, at most 4 MB, only after narration has buffered ahead.
      global.fetch(nextClip,{cache:'force-cache',priority:'low',signal:controller.signal}).then(async response=>{
        if(!response.ok)return;
        const maximum=4*1024*1024;
        if(Number(response.headers.get('content-length'))>maximum){controller.abort();return;}
        if(response.body?.getReader){
          const reader=response.body.getReader();let size=0;
          while(true){const part=await reader.read();if(part.done)break;size+=part.value.byteLength;if(size>maximum){await reader.cancel();controller.abort();break;}}
        }else await response.arrayBuffer();
      }).catch(()=>{}).finally(()=>{if(prefetch===controller)prefetch=null;});
    }
    function unavailable() {
      failed=true;pause();video.classList.remove('ready');
      options.onUnavailable?.();
    }
    function startVideo() {
      if(!wantsPlayback() || pending || !video.paused || video.seeking)return;
      if(video.ended){completed=true;return;}
      const currentGeneration=generation, token=++attempt;
      pending={generation:currentGeneration,token};
      let request;
      try {video.playbackRate=1;request=video.play();} catch (error) {request=Promise.reject(error);}
      Promise.resolve(request).then(()=>{
        if(currentGeneration!==generation || token!==attempt)return;
        abortRetries=0;blocked=false;options.onRecovered?.();
        if(!wantsPlayback())pause();else{ready();warmNextClip();}
      }).catch(error=>{
        if(currentGeneration!==generation || token!==attempt)return;
        pending=null;
        if(error?.name==='AbortError'){
          // A pause, seek or buffering interruption is not a failed media file.
          if(wantsPlayback() && abortRetries++<1){
            clearRetry();retryTimer=setTimeout(()=>{retryTimer=null;sync();},100);
          }else if(wantsPlayback()){
            blocked=true;options.onBlocked?.();
          }
        }else if(error?.name==='NotAllowedError'){
          blocked=true;options.onBlocked?.();
        }else unavailable();
      }).finally(()=>{
        if(pending?.token===token && pending.generation===currentGeneration)pending=null;
      });
    }
    function sync(change) {
      if(destroyed)return;
      if(change?.seek && scene){
        const offset=Math.max(0,Number(change.offset)||0),now=Date.now();
        if(!lastExplicitSeek || now-lastExplicitSeek.at>500 || Math.abs(offset-lastExplicitSeek.offset)>.2){
          lastExplicitSeek={offset,at:now};queuedSeek=offset;completed=false;abortRetries=0;
        }
      }
      applySeek();
      if(!enabled()){pause();video.classList.remove('ready');return;}
      ready();
      if(!wantsPlayback()){pause();return;}
      startVideo();warmNextClip();
    }
    function reset() {
      generation++;pause();cancelPrefetch();scene=null;queuedSeek=null;
      completed=false;blocked=false;failed=false;abortRetries=0;lastExplicitSeek=null;
      video.classList.remove('ready');options.onRecovered?.();
    }
    function setScene(clip,settings={}) {
      reset();
      scene=clip?{clip,loop:settings.loop===true}:null;
      video.muted=true;video.defaultMuted=true;video.playsInline=true;
      video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');
      video.playbackRate=1;video.defaultPlaybackRate=1;video.loop=scene?.loop===true;
      if(!enabled()){
        if(video.getAttribute('src')){video.removeAttribute('src');video.load();}
        return;
      }
      video.poster=settings.poster || '';queuedSeek=0;
      // Avoid clearing/loading an empty source before every new clip.
      if(video.getAttribute('src')!==clip || video.error){video.src=clip;video.preload='auto';video.load();}
      sync();
    }
    function preloadNext(clip) {
      if(clip===nextClip)return;
      cancelPrefetch();nextClip=clip || null;warmNextClip();
    }
    function retry() {
      if(failed)return;
      blocked=false;abortRetries=0;options.onRecovered?.();sync();
    }
    listen(video,'loadedmetadata',()=>{applySeek();sync();});
    listen(video,'loadeddata',()=>{ready();sync();});
    listen(video,'canplay',sync);
    listen(video,'seeked',sync);
    listen(video,'playing',()=>{blocked=false;abortRetries=0;ready();options.onRecovered?.();warmNextClip();});
    listen(video,'ended',()=>{if(scene && !scene.loop){completed=true;pause();}});
    listen(video,'error',()=>{if(scene && video.getAttribute('src') && video.error)unavailable();});
    listen(audio,'waiting',()=>{buffering=true;pause();});
    listen(audio,'playing',()=>{buffering=false;sync();});
    listen(audio,'pause',pause);
    listen(audio,'seeking',pause);
    listen(audio,'seeked',()=>{if(audio.readyState>=3)buffering=false;sync();});
    listen(page,'visibilitychange',sync);
    return {
      setScene,preloadNext,sync,pause,reset,retry,
      getState:()=>({completed,blocked,failed,pending:!!pending}),
      destroy(){reset();destroyed=true;listeners.forEach(remove=>remove());}
    };
  }
  const api={create};
  if(typeof module==='object' && module.exports)module.exports=api;
  else global.OrfeasAnimationPlayer=api;
})(typeof window==='object'?window:globalThis);
