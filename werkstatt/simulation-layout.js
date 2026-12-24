/* Preserve each drawing's intrinsic width; the workspace keeps natural height. */
(() => {
  'use strict';
  const practice=document.getElementById('practice-view');
  if(!practice)return;
  let scheduled=false;
  function fit(){
    scheduled=false;
    practice.querySelectorAll('.pilot-preview img,.pilot-stage .pilot-figure img').forEach(image=>{
      const width=Math.min(780,image.naturalWidth||780)+'px';
      if(image.style.getPropertyValue('--simulation-image-width')!==width)image.style.setProperty('--simulation-image-width',width);
    });
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(fit);}}
  new MutationObserver(schedule).observe(practice,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  practice.addEventListener('load',schedule,true);
  window.addEventListener('wue:content-changed',schedule);
  window.addEventListener('wue-language-change',schedule);
  window.WUE_SIMULATION_LAYOUT={fit};
  schedule();
})();
