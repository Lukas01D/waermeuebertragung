/* Delayed pointer hints with explicit keyboard/touch controls. */
(() => {
  'use strict';
  const t=window.WUE_I18N.t;
  let active=null;
  const close=()=>{if(active){clearTimeout(active.timer);active.tip.hidden=true;active.button.setAttribute('aria-expanded','false');active.pinned=false;active=null;}};
  document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
  document.addEventListener('pointerdown',event=>{if(active&&!active.button.contains(event.target)&&!active.tip.contains(event.target))close();});
  document.getElementById('workspace-scroll').addEventListener('scroll',close,{passive:true});
  window.addEventListener('resize',close);
  window.WUE_PARAMETER_HELP={mount(panel,nameOf){
    close();
    document.querySelectorAll(`.pilot-tooltip[data-owner="${panel.dataset.model}"]`).forEach(e=>e.remove());
    for(const field of panel.querySelectorAll('.pilot-field')){
      const input=field.querySelector('.pilot-value'),name=input.name;
      const key=window.WUE_UI_TEXTS['help_'+panel.dataset.model+'_'+name]?'help_'+panel.dataset.model+'_'+name:'help_'+name;
      if(!window.WUE_UI_TEXTS[key]||key==='help_'+name&&window.WUE_EXTRA_MODELS?.[panel.dataset.model]?.labels)continue;
      const button=document.createElement('button'),tip=document.createElement('div');
      button.type='button';button.className='parameter-help';button.textContent='?';
      button.setAttribute('aria-label',t('parameter_help_open',nameOf?.(name)||field.querySelector('.parameter-label').textContent));
      button.setAttribute('aria-expanded','false');
      tip.id='parameter-tip-'+panel.dataset.model+'-'+name;tip.className='pilot-tooltip';tip.dataset.owner=panel.dataset.model;tip.hidden=true;tip.setAttribute('role','tooltip');tip.textContent=t(key);
      for(const control of [button,input,field.querySelector('.pilot-slider')])control.setAttribute('aria-describedby',tip.id);
      field.append(button);document.body.append(tip);
      const state={field,button,tip,timer:null,pinned:false,inside:false};
      const show=()=>{
        if(!field.isConnected||field.closest('[hidden]'))return;
        if(active!==state)close();active=state;tip.hidden=false;button.setAttribute('aria-expanded','true');
        const r=button.getBoundingClientRect(),w=tip.getBoundingClientRect().width,h=tip.getBoundingClientRect().height;
        tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';
        tip.style.top=(r.bottom+h+12<innerHeight?r.bottom+6:Math.max(8,r.top-h-6))+'px';
      };
      button.addEventListener('pointerenter',()=>{state.inside=true;clearTimeout(state.timer);state.timer=setTimeout(show,500);});
      button.addEventListener('pointerleave',()=>{state.inside=false;clearTimeout(state.timer);if(!state.pinned&&document.activeElement!==button)state.timer=setTimeout(()=>{if(active===state)close();},150);});
      tip.addEventListener('pointerenter',()=>clearTimeout(state.timer));
      tip.addEventListener('pointerleave',()=>{if(!state.pinned&&!state.inside&&active===state)close();});
      button.addEventListener('focus',show);
      button.addEventListener('blur',()=>{state.pinned=false;if(!state.inside&&active===state)close();});
      button.addEventListener('click',()=>{clearTimeout(state.timer);if(state.pinned){close();}else{show();state.pinned=true;}});
    }
  }};
})();
