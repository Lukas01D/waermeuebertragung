/* A-006: presentation-only orientation and table accessibility. Existing nodes retain their handlers and identifiers. */
(() => {
  'use strict';
  const area=document.getElementById('workspace-scroll');
  const input=document.getElementById('input-view');
  const sidebar=document.getElementById('sidebar');
  if(!area||!input||!sidebar)return;
  const t=(key)=>window.WUE_I18N.t(key);
  let scheduled=false,links=[],targets=[];
  const pending=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(mount);}};
  const tableResize=typeof ResizeObserver==='function'?new ResizeObserver(()=>updateTables()):null;
  function updateTables(){
    area.querySelectorAll('.lesson-table-wrap').forEach(wrap=>{
      const overflowing=wrap.scrollWidth>wrap.clientWidth+2;
      const hint=wrap.previousElementSibling;
      if(hint?.classList.contains('runde6-table-hint'))hint.hidden=!overflowing;
      wrap.tabIndex=overflowing?0:-1;
      wrap.setAttribute('aria-label',t('r6_table_region'));
    });
  }
  function tables(){
    area.querySelectorAll('.lesson-table-wrap').forEach(wrap=>{
      if(!wrap.dataset.runde6Table){
        wrap.dataset.runde6Table='true';wrap.setAttribute('role','region');
        const hint=document.createElement('p');hint.className='runde6-table-hint';hint.hidden=true;
        hint.id='r6-table-hint-'+document.querySelectorAll('.runde6-table-hint').length;
        wrap.before(hint);wrap.setAttribute('aria-describedby',hint.id);
        wrap.addEventListener('keydown',event=>{
          if(event.target!==wrap||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();
          if(event.key==='Home')wrap.scrollLeft=0;
          else if(event.key==='End')wrap.scrollLeft=wrap.scrollWidth;
          else wrap.scrollLeft+=(event.key==='ArrowRight'?1:-1)*Math.max(80,wrap.clientWidth*.6);
        });
        tableResize?.observe(wrap);
      }
      wrap.previousElementSibling.textContent=t('r6_table_scroll');
    });
    updateTables();
  }
  function updateCurrent(){
    // Vor dem ersten Anzeigen haben alle Abschnitte die Lage null; dann wäre immer der letzte markiert.
    if(input.hidden||input.closest('[hidden]')||!targets.length||!area.clientHeight)return;
    const line=area.getBoundingClientRect().top+100;
    let active=0;
    targets.forEach((target,index)=>{if(target.getBoundingClientRect().top<=line)active=index;});
    links.forEach((link,index)=>{
      if(index===active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function contents(){
    const sections=[...input.querySelectorAll('[data-handout-section]')];
    if(!sections.length){input.querySelector('.runde6-toc')?.remove();targets=[];links=[];return;}
    let column=input.querySelector(':scope > .runde6-reading-column');
    if(!column){
      column=document.createElement('div');column.className='runde6-reading-column';
      column.append(...input.childNodes);input.append(column);
    }
    let nav=input.querySelector(':scope > .runde6-toc');
    if(!nav){nav=document.createElement('nav');nav.className='runde6-toc';input.append(nav);}
    nav.setAttribute('aria-label',t('r6_toc_title'));
    const heading=document.createElement('p');heading.className='runde6-toc-title';heading.textContent=t('r6_toc_title');
    const list=document.createElement('ol');links=[];targets=[];
    sections.forEach((section,index)=>{
      let title=section.querySelector('.handout-heading h3')?.textContent;
      if(section.dataset.handoutSection==='overview')title=column.querySelector(':scope > h2')?.textContent;
      if(!title)return;
      if(!section.id)section.id='r6-section-'+String(window.WUE_ACTIVE_TOPIC||'topic').replace(/[^a-z0-9_-]/gi,'')+'-'+section.dataset.handoutSection.replace(/[^a-z0-9_-]/gi,'');
      section.classList.add('runde6-section-target');section.tabIndex=-1;
      const item=document.createElement('li'),link=document.createElement('a');
      link.href='#'+section.id;link.textContent=title;
      link.addEventListener('click',event=>{
        event.preventDefault();
        // Share W06's image-aware positioning and user-scroll cancellation.
        window.WUE_TOPIC.navigateToContent(section.id,{offset:18});
        window.WUE_NAVIGATION.replaceTarget(section.id);updateCurrent();
      });
      link.addEventListener('keydown',event=>{
        if(!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
        event.preventDefault();const own=links.indexOf(link);
        const next=event.key==='Home'?0:event.key==='End'?links.length-1:(own+(event.key==='ArrowDown'?1:links.length-1))%links.length;
        links[next]?.focus({preventScroll:true});
      });
      item.append(link);list.append(item);links.push(link);targets.push(section);
    });
    nav.replaceChildren(heading,list);updateCurrent();
  }
  function progressMenu(){
    const actions=sidebar.querySelector('.sidebar-actions');
    if(actions&&!actions.parentElement.classList.contains('runde6-progress-menu')){
      const menu=document.createElement('details'),summary=document.createElement('summary');
      menu.className='runde6-progress-menu';summary.textContent=t('r6_progress_menu');
      actions.before(menu);menu.append(summary,actions);
    }
    const summary=sidebar.querySelector('.runde6-progress-menu > summary');
    if(summary)summary.textContent=t('r6_progress_menu');
    let legend=sidebar.querySelector('.runde6-status-legend');
    if(!legend){legend=document.createElement('div');legend.className='runde6-status-legend';sidebar.querySelector('.lesson-nav')?.after(legend);}
    legend.setAttribute('aria-label',t('r6_status_legend'));legend.replaceChildren();
    const item=(status,text)=>{
      const item=document.createElement('span'),dot=document.createElement('i');dot.className='status-dot '+status;dot.setAttribute('aria-hidden','true');
      item.append(dot,document.createTextNode(text));legend.append(item);
    };
    t('r71_w06').split(' · ').forEach((text,index)=>item(index?'started':'',text));
    const heading=document.createElement('strong');heading.dataset.i18n='r71_w04';heading.textContent=t('r71_w04');legend.append(heading);
    t('r71_w05').split(' · ').forEach((text,index)=>item(['score-low','score-middle','score-high','score-high'][index],text));
  }
  function mount(){scheduled=false;contents();tables();progressMenu();}
  // Source links need the same final reading layout as the contents links.
  window.WUE_READING_LAYOUT={prepare:mount};
  new MutationObserver(records=>{if(records.some(r=>![...r.addedNodes,...r.removedNodes].every(n=>n.nodeType===3)))pending();}).observe(input,{childList:true,subtree:false});
  area.addEventListener('scroll',updateCurrent,{passive:true});
  if(typeof ResizeObserver==='function')new ResizeObserver(()=>updateCurrent()).observe(area);
  window.addEventListener('wue:content-changed',pending);
  document.addEventListener('click',event=>{if(event.target.closest('[data-simulation],.reference-tabs button'))pending();});
  window.addEventListener('wue-language-change',()=>{progressMenu();pending();});
  window.addEventListener('resize',()=>{updateTables();updateCurrent();});
  pending();
})();
