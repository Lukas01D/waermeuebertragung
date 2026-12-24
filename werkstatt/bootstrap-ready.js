/* Reveal only the current completed UI; fonts and layout settle first. */
if(window.WUE_APP_READY){
  document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
    document.documentElement.setAttribute('data-wue-ready','true');
    document.getElementById('boot-loading')?.remove();
  })));
}
