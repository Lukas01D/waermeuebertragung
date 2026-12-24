(() => {
  'use strict';
  const t=window.WUE_I18N.t;
  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
  let simulations=window.WUE_SIMULATIONS;
  const selections=new Map();
  let activeTopic=window.WUE_ACTIVE_TOPIC || "C01";
  const text=(key,fallback)=>window.WUE_PAGE.texte?.[key]||fallback;
  let mountedSelection=null;
  let activeReference=null;
  let selected='steady';
  function use(id){
    selections.set(activeTopic,selected);window.WUE_ACTIVATE_TOPIC(id);activeTopic=id;
    simulations=window.WUE_SIMULATIONS;selected=selections.get(id)||simulations[0].model;
    window.WUE_I18N.notice(window.WUE_PAGE);
  }
  const introductionSections=new Set(['problem','copilot','ergebnisse']);
  function sectionBlocks(section,render){
    return section.blocks.filter(block=>!block.reiter).map((block,index)=>`<div class="handout-content-block${section.id==='kernaussagen'||section.id==='lernziele'&&index===0?' handout-highlight':''}" id="${block.id}" data-content-id="${block.id}"${block.imageMinWidth?` data-image-min-width="${block.imageMinWidth}"`:''}>${window.WUE_I18N.fallback(block)}${render(block.markdown).replace(/<(\/?)h3>/g,'<$1h4>')}</div>`).join('');
  }
  function handout(render){
    const data=window.WUE_HANDOUT;
    const sections=data.sections.filter(section=>!introductionSections.has(section.id));
    return t("topic_0234",escape(window.WUE_PAGE.thema.kurz),escape(data.overview.title),sectionBlocks(data.overview,render),sections.map((section,i)=>`<section data-handout-section="${section.id}"><div class="handout-heading"><h3>${i+1}. ${escape(section.title)}</h3></div>${sectionBlocks(section,render)}</section>`).join(''));
  }
  function referenceForBlock(contentId){
    for(const section of [window.WUE_HANDOUT.overview,...window.WUE_HANDOUT.sections]){
      const block=section.blocks.find(block=>block.id===contentId);
      if(block)return block.reiter==='probieren'?'experiments':block.reiter==='annahmen'?'annahmen':introductionSections.has(section.id)?section.id:null;
    }
    return window.WUE_HANDOUT.referenceAliases?.[contentId]||null;
  }
  // Keep original wording; select only rows labelled with this simulation's name.
  function simulationMarkdown(markdown,simulation){
    const plain=value=>value.replace(/[*_`]/g,'').trim();
    const names=simulations.map(item=>item.shortName);
    return markdown.split('\n').filter(line=>{
      const label=line.trim().startsWith('|')?plain(line.trim().split('|')[1]||''):line.match(/^- \*\*([^*]+)\*\*/)?.[1]?.replace(/:$/,'');
      if(!label)return true;
      const named=names.find(name=>label===name||label.includes('“'+name+'”')||label.includes('„'+name+'“')||label.includes('"'+name+'"'));
      return !named||named===simulation.shortName;
    }).join('\n');
  }
  function simulationSections(panel,render,simulation){
    const sections=[window.WUE_HANDOUT.overview,...window.WUE_HANDOUT.sections];
    for(const key of ['problem','annahmen','copilot','ergebnisse']){
      const blocks=sections.flatMap(section=>section.blocks.filter(block=>
        (key==='annahmen'?block.reiter==='annahmen':section.id===key&&!block.reiter)&&(!block.models||block.models.includes(simulation.model))));
      const content=document.createElement('section');content.className='simulation-'+key;
      content.innerHTML=blocks.map(block=>`<div class="handout-content-block" id="${block.id}" data-content-id="${block.id}"${block.imageMinWidth?` data-image-min-width="${block.imageMinWidth}"`:''}>${window.WUE_I18N.fallback(block)}${render(simulationMarkdown(block.markdown,simulation))}</div>`).join('');
      panel.append(content);
    }
  }
  function scrollToSimulation({smooth=false}={}){
    const position=()=>{
      const nav=mountedSelection?.container.querySelector('.simulation-tabs'),area=document.getElementById('workspace-scroll');
      if(!nav?.getClientRects().length||!area)return;
      const behavior=smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto';
      area.scrollTo({top:area.scrollTop+nav.getBoundingClientRect().top-area.getBoundingClientRect().top,behavior});
    };
    const ready=()=>requestAnimationFrame(()=>{window.WUE_SIMULATION_LAYOUT?.fit();position();});
    if(document.documentElement.hasAttribute('data-wue-ready'))ready();
    else {
      const observer=new MutationObserver(()=>{if(document.documentElement.hasAttribute('data-wue-ready')){observer.disconnect();ready();}});
      observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-wue-ready']});
    }
  }
  function math(render,s){
    if(!(s.mathParts||[]).length&&!s.math)return '';
    return `<details class="topic-math"><summary>${escape(text('vertiefung_titel',t("topic_0235")))}</summary><div><p>${escape(text('vertiefung_hinweis',t("topic_0236")))}</p>${(s.mathParts||[{markdown:s.math}]).map(part=>part.id?`<div id="${part.id}-${s.model}" data-content-id="${part.id}">${window.WUE_I18N.fallback(part)}${render(part.markdown)}</div>`:window.WUE_I18N.fallback(part)+render(part.markdown)).join('')}</div></details>`;
  }
  function preview(model,shape='plane'){
    let file=window.WUE_EXTRA_MODELS?.[model]?.preview || `01_conduction/abbildungen/${model==='steady'?shape:model}.png`;
    if(model==='heat2d'&&window.WUE_PILOT?.colormap==='jet')file=file.replace(/heat2d\.png$/,'heat2d_jet.png');
    if(window.WUE_I18N.language==='en')file=file.replace('/abbildungen/','/en/abbildungen/');
    return window.WUE_BUNDLE?.assets?.[file]||file+(['steady','unsteady','heat2d'].includes(model)?'?v=runde6-20261010':'');
  }
  const referenceSelections=new Map();
  function experimentState(card){
    const saved=window.WUE_LEARNING_STATE?.getExperiment(activeTopic,card.id)||{};
    const selected=Number.isInteger(saved.selected)&&saved.selected>=0&&saved.selected<(card.vermutung?.optionen.length||0)?saved.selected:null;
    return {selected,revealed:saved.revealed===true,skipped:saved.skipped===true};
  }
  function inline(render,markdown){
    return render(markdown).replace(/^<p>/,'').replace(/<\/p>$/,'');
  }
  function experimentMarkup(card,render,index=0){
    const prediction=card.vermutung;
    const saved=experimentState(card);
    const locked=!!prediction&&saved.selected===null&&!saved.revealed;
    const question=prediction?`<fieldset class="experiment-prediction" data-experiment-prediction="${card.id}"><legend>${inline(render,prediction.frage)}</legend><div class="experiment-options">${prediction.optionen.map((option,index)=>`<label class="experiment-option"><input type="radio" name="prediction-${card.id}" value="${index}" data-experiment-option="${card.id}" ${saved.selected===index?'checked':''} ${saved.revealed?'disabled':''}><span>${inline(render,option)}</span></label>`).join('')}</div></fieldset>`:'';
    const explanation=card.aufloesung?`${question}<div class="experiment-actions"><button class="ghost-button" type="button" data-experiment-reveal="${card.id}" aria-controls="${card.id}-aufloesung" aria-expanded="${saved.revealed}" ${locked?`disabled aria-describedby="${card.id}-prediction-hint"`:''}>${escape(saved.revealed?t('experiment_hide'):text('versuch_knopf',t('topic_0240')))}</button>${prediction?`<span class="experiment-lock-hint" id="${card.id}-prediction-hint" data-experiment-lock-hint="${card.id}" ${locked?'':'hidden'}>${escape(t('r7_prediction_first'))}</span>`:''}${prediction?`<button class="experiment-skip" type="button" data-experiment-skip="${card.id}" ${saved.revealed?'hidden':''}>${escape(t('experiment_skip_prediction'))}</button>`:''}${card.id==='COND-EX06'?`<button class="experiment-advanced ghost-button" type="button" data-experiment-advanced="${card.id}">${escape(t('experiment_advanced'))}</button>`:''}</div><div class="experiment-resolution" id="${card.id}-aufloesung" ${saved.revealed?'':'hidden'}>${prediction?`<div class="experiment-comparison" data-experiment-comparison="${card.id}" role="status" aria-live="polite"></div>`:''}${render(card.aufloesung)}</div>`:'';
    const setup=(card.ausgangslagen||[]).map((s,index)=>`<button type="button" class="ghost-button" data-experiment-start="${card.id}" data-start-index="${index}">${escape(s.part?t('r71_start_part',s.part):t('r71_start'))}</button>`).join('');
    const markup=render(card.markdown),heading=markup.match(/^<h[1-6]>([\s\S]*?)<\/h[1-6]>/);
    return `<details class="experiment-card"${index===0?' open':''}${card.id?` id="${card.id}" data-content-id="${card.id}"`:''}>${heading?`<summary>${heading[1]}</summary>`:''}<div class="experiment-body">${window.WUE_I18N.fallback(card)}${heading?markup.slice(heading[0].length):markup}${setup?`<div class="experiment-start-actions">${setup}</div>`:''}${explanation}</div></details>`;
  }
  const changeLine=card=>card.ausgangslagen?.length===1?card.markdown.match(/\*\*(?:Das änderst du|What you change):\*\*\s*(.+)/)?.[1]||'':'';
  function requiredChange(id){
    const card=(window.WUE_SIMULATIONS||[]).flatMap(simulation=>simulation.experiments||[]).find(item=>item.id===id),line=card&&changeLine(card);
    return line?inline(window.WUE_RENDER_MARKDOWN,line):'';
  }
  function setupStartingSituation(card,index){
    const situation=card.ausgangslagen?.[index];if(!situation)return false;
    // Dieselbe Simulation nicht neu aufbauen, sonst klappt die eigene Versuchskarte zu.
    if(selected!==situation.model)mountedSelection?.select(situation.model);
    const own=document.getElementById(card.id);if(own)own.open=true;
    const message=situation.part?t('r71_start_part_set',situation.part):t('r71_start_set'),calculated=situation.part?t('r16_start_part_done',situation.part):t('r16_start_done');
    const set=window.WUE_PILOT.setStartingSituation(situation.model,situation.parameters,message,calculated,situation.part?null:()=>requiredChange(card.id));
    if(set){scrollToSimulation({smooth:true});window.WUE_NAVIGATION?.updateViewRoute();}
    return set;
  }
  let experimentBindings;
  function bindExperiments(panel,simulation,render){
    experimentBindings?.abort();experimentBindings=new AbortController();
    if(!(simulation.experiments||[]).length){panel.querySelector('.simulation-experiments')?.remove();return;}
    const reset=document.createElement('button');reset.type='button';reset.className='ghost-button experiment-reset-button';reset.dataset.experimentReset=simulation.model;reset.textContent=t('r10_experiments_reset');
    panel.querySelector('.simulation-experiments > div').append(reset);
    const topicId=activeTopic;
    const syncReset=()=>reset.setAttribute('aria-disabled',String(!window.WUE_LEARNING_STATE.hasExperiments(topicId,simulation.model)));
    reset.addEventListener('click',()=>window.WUE_LEARNING_STATE.resetExperiments(topicId,simulation.model,reset));
    const syncAll=()=>{panel.querySelectorAll('.experiment-card').forEach(article=>article._syncExperiment?.());syncReset();};
    window.addEventListener('wue:learning-state-changed',syncAll,{signal:experimentBindings.signal});
    syncReset();
    for(const card of simulation.experiments||[]){
      const article=panel.querySelector(`[data-content-id="${card.id}"]`);
      if(!article||!card.aufloesung)continue;
      const reveal=article.querySelector('[data-experiment-reveal]');
      const skip=article.querySelector('[data-experiment-skip]');
      const lockHint=article.querySelector('[data-experiment-lock-hint]');
      const resolution=article.querySelector('.experiment-resolution');
      const comparison=article.querySelector('[data-experiment-comparison]');
      const options=[...article.querySelectorAll('[data-experiment-option]')];
      article.querySelectorAll('[data-experiment-start]').forEach(button=>button.addEventListener('click',()=>setupStartingSituation(card,Number(button.dataset.startIndex))));
      function sync(){
        const saved=experimentState(card);
        options.forEach(option=>{option.checked=saved.selected===Number(option.value);option.disabled=saved.revealed;});
        reveal.disabled=!!card.vermutung&&saved.selected===null&&!saved.revealed;
        if(lockHint){
          lockHint.hidden=!reveal.disabled;
          if(reveal.disabled)reveal.setAttribute('aria-describedby',lockHint.id);
          else reveal.removeAttribute('aria-describedby');
        }
        reveal.setAttribute('aria-expanded',String(saved.revealed));
        reveal.textContent=saved.revealed?t('experiment_hide'):text('versuch_knopf',t('topic_0240'));
        resolution.hidden=!saved.revealed;
        if(skip)skip.hidden=saved.revealed;
        if(comparison){
          if(!saved.revealed)comparison.replaceChildren();
          else if(saved.skipped||saved.selected===null)comparison.innerHTML=`<p class="experiment-neutral" data-experiment-verdict="skipped">${escape(t('experiment_prediction_skipped'))}</p>`;
          else {
            const correct=saved.selected===card.vermutung.richtig;
            comparison.innerHTML=`<dl data-experiment-verdict="${correct?'correct':'incorrect'}"><div><dt>${escape(t('experiment_your_prediction'))}</dt><dd><span class="experiment-verdict ${correct?'is-correct':'is-incorrect'}" aria-label="${escape(t(correct?'quiz_correct':'quiz_incorrect'))}">${correct?'✓':'×'}</span> ${inline(render,card.vermutung.optionen[saved.selected])}</dd></div><div><dt>${escape(t('experiment_correct_prediction'))}</dt><dd>${inline(render,card.vermutung.optionen[card.vermutung.richtig])}</dd></div></dl>`;
          }
        }
      }
      function save(changes){
        window.WUE_LEARNING_STATE.saveExperiment(activeTopic,card.id,changes);
        sync();
      }
      options.forEach(option=>option.addEventListener('change',()=>save({selected:Number(option.value),skipped:false})));
      reveal.addEventListener('click',()=>{
        const saved=experimentState(card);
        if(!saved.revealed&&card.vermutung&&saved.selected===null)return;
        save({revealed:!saved.revealed});
      });
      skip?.addEventListener('click',()=>save({revealed:true,skipped:true}));
      article.querySelector('[data-experiment-advanced]')?.addEventListener('click',()=>window.WUE_PILOT.openAdvanced(simulation.model));
      article._syncExperiment=sync;
      sync();
    }
  }
  function referenceTabs(panel,model){
    const group=document.createElement('section'),nav=document.createElement('div'),body=document.createElement('div');
    group.className='simulation-reference';nav.className='reference-tabs';nav.setAttribute('role','tablist');nav.setAttribute('aria-label',t('reference_title'));
    const modelContent=document.createElement('div');
    const parts=[['problem','.simulation-problem','reference_problem'],['annahmen','.simulation-annahmen','reference_assumptions'],['copilot','.simulation-copilot','reference_copilot'],['parameters','.simulation-legend','reference_parameters'],['ergebnisse','.simulation-ergebnisse','reference_results']];
    const seen=new Set();
    for(const [key,selector,label] of parts){
      const old=panel.querySelector(selector),section=document.createElement('details');
      section.className='reference-model-section';section.dataset.referenceSection=key;
      section.innerHTML=`<summary>${t(label)}</summary>`;
      if(old){old.querySelector(':scope > summary')?.remove();section.append(...old.childNodes);old.remove();}
      if(key==='copilot'){
        const detail=panel.querySelector('.simulation-model-detail');
        if(detail){detail.querySelector(':scope > summary')?.remove();section.append(detail);}
      }
      // Exact repeated paragraphs/lists appear once; keep their addressable wrappers.
      for(const node of section.querySelectorAll('p,li')){
        if(node.closest('li')!==node&&node.closest('li'))continue;
        const signature=node.innerHTML.trim();if(seen.has(signature))node.remove();else seen.add(signature);
      }
      modelContent.append(section);
    }
    const experiments=panel.querySelector('.simulation-experiments')||document.createElement('div');
    const lead=document.createElement('p');lead.className='experiment-lead';lead.textContent=t('r12_try_first');
    experiments.prepend(lead);
    const sources=[['experiments',experiments,t('reference_experiments')],['model',modelContent,t('r12_reference_model')],['code',panel.querySelector('.topic-math'),t('reference_code')]];
    const items=[];
    for(const [key,old,label] of sources){
      const section=document.createElement('section'),button=document.createElement('button');
      old?.querySelector(':scope > summary')?.remove();
      section.className=(old?.className||'')+' reference-panel';section.id=`reference-${model}-${key}`;section.setAttribute('role','tabpanel');section.tabIndex=0;
      button.type='button';button.id=section.id+'-tab';button.textContent=label;button.setAttribute('role','tab');button.setAttribute('aria-controls',section.id);section.setAttribute('aria-labelledby',button.id);
      if(old){section.append(...old.childNodes);old.remove();}nav.append(button);body.append(section);items.push({key,button,section});
      button.addEventListener('click',()=>{referenceSelections.set(model,key);sync();});
    }
    if(!referenceSelections.has(model))referenceSelections.set(model,'experiments');
    function reveal(button){
      const left=button.offsetLeft-nav.offsetLeft;
      if(left<nav.scrollLeft)nav.scrollLeft=left;
      else if(left+button.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=left+button.offsetWidth-nav.clientWidth;
    }
    nav.addEventListener('focusin',event=>{if(event.target.matches('button'))reveal(event.target);});
    function sync(){
      const selected=referenceSelections.get(model);
      items.forEach((item,n)=>{const active=item.key===selected;item.button.setAttribute('aria-selected',String(active));item.button.tabIndex=active||(!selected&&n===0)?0:-1;item.section.hidden=!active;if(active)requestAnimationFrame(()=>reveal(item.button));});
    }
    nav.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const index=items.findIndex(x=>x.button===document.activeElement);
      const next=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowRight'?1:items.length-1))%items.length;
      referenceSelections.set(model,items[next].key);sync();items[next].button.focus({preventScroll:true});
    });
    group.append(nav,body);panel.querySelector('.simulation-mount').after(group);sync();
    return {show(key){
      const part=parts.find(part=>part[0]===key),tab=part?'model':key;
      if(!items.some(item=>item.key===tab))return false;
      referenceSelections.set(model,tab);sync();
      if(part)group.querySelector(`[data-reference-section="${key}"]`).open=true;
      return true;
    }};
  }
  function mount(container,render,downloads){
    container.innerHTML=t("topic_0239",(escape(window.WUE_PAGE.thema.kurz)),(window.WUE_ACTIVE_TOPIC==='C01'?t("topic_0237"):t("topic_0238")),(simulations.map(s=>`<button type="button" role="tab" id="simulation-tab-${s.model}" aria-controls="simulation-detail" data-simulation="${s.model}">${escape(s.shortName)}</button>`).join('')));
    const nav=container.querySelector('.simulation-tabs');
    document.querySelector('.lesson-tabs > .simulation-tabs')?.remove();
    const panel=container.querySelector('#simulation-detail');
    function select(model,reset=false){
      selected=model;
      if(reset)referenceSelections.delete(model);
      const s=simulations.find(x=>x.model===model);
      nav.querySelectorAll('[data-simulation]').forEach(b=>{const active=b.dataset.simulation===model;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
      panel.setAttribute('aria-labelledby',`simulation-tab-${model}`);
      panel.innerHTML=t("topic_0242",(escape(s.name)),(s.subtitle?` <span>· ${escape(s.subtitle)}</span>`:''),(window.WUE_I18N.fallback(s)+render(s.intro)),(render(s.parameters+'\n\n'+s.units)),((s.experiments||[]).map((card,index)=>experimentMarkup(card,render,index)).join('')),(math(render,s)),(s.python),(s.notebook),(''),(''));
      bindExperiments(panel,s,render);
      const summary=panel.querySelector('.simulation-mount');
      const details=document.createElement('div');details.className='simulation-model-detail';
      const intro=window.WUE_TOPICS[activeTopic].lesson.placeholder?`<ul>${['summary','assumptions','edges'].map(part=>`<li>${inline(render,t('model_'+part+'_'+model))}</li>`).join('')}</ul>`:render(s.intro);
      details.innerHTML=`<div class="model-intro">${intro}</div>`;
      panel.querySelector('.simulation-legend').after(details);
      simulationSections(panel,render,s);activeReference=referenceTabs(panel,model);
      window.WUE_PILOT.mount(summary,model);
      if(window.WUE_TOPICS[activeTopic].lesson.placeholder){
        const legend=panel.querySelector('.simulation-legend');
        legend.innerHTML='<dl class="parameter-explanations">'+[...summary.querySelectorAll('.pilot-field')].map(field=>{
          const slider=field.querySelector('.pilot-slider'),label=field.querySelector('.parameter-label');
          const description=document.getElementById(slider.getAttribute('aria-describedby'))?.textContent||'';
          return `<div><dt>${label.innerHTML}</dt><dd>${escape(description)}</dd></div>`;
        }).join('')+'</dl>';
      }
      downloads(s);
      if(reset){scrollToSimulation({smooth:true});window.WUE_NAVIGATION?.updateViewRoute();}
    }
    nav.addEventListener('click',e=>{const b=e.target.closest('[data-simulation]');if(b)select(b.dataset.simulation,true);});
    nav.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();const index=simulations.findIndex(s=>s.model===selected);
      const next=e.key==='Home'?0:e.key==='End'?simulations.length-1:(index+(e.key==='ArrowRight'?1:simulations.length-1))%simulations.length;
      select(simulations[next].model,true);nav.querySelector(`[data-simulation="${selected}"]`).focus({preventScroll:true});
    });
    mountedSelection={select,container};
    select(selected);
  }
  function syncPreview(model,shape){
    const box=document.querySelector('#simulation-detail .pilot-preview img');
    if(box&&selected===model){box.src=preview(model,shape);if(model==='steady')box.alt=t("topic_0246",({plane:t("topic_0243"),cyl:t("topic_0244"),sph:t("topic_0245")}[shape]));}
  }
  let navigationSequence=0;
  const cancelPendingNavigation=()=>{navigationSequence++;};
  document.addEventListener('pointerdown',cancelPendingNavigation,{capture:true,passive:true});
  document.getElementById('workspace-scroll')?.addEventListener('wheel',cancelPendingNavigation,{passive:true});
  document.getElementById('workspace-scroll')?.addEventListener('touchstart',cancelPendingNavigation,{passive:true});
  document.addEventListener('keydown',event=>{
    if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key))cancelPendingNavigation();
  },{capture:true});
  function navigateToContent(contentId,{focus=true,scroll=true,offset=16}={}){
    const sequence=++navigationSequence;
    let simulation=simulations.find(item=>[...(item.experiments||[]),...(item.mathParts||[])].some(part=>part.id===contentId));
    const reference=referenceForBlock(contentId);
    const block=[window.WUE_HANDOUT.overview,...window.WUE_HANDOUT.sections].flatMap(section=>section.blocks).find(block=>block.id===contentId);
    if(block?.models&&!block.models.includes(selected))simulation=simulations.find(item=>block.models.includes(item.model));
    if(simulation||reference){
      window.WUE_NAVIGATION?.activateTab('practice');
      if(simulation&&!mountedSelection?.container.querySelector(`[data-content-id="${contentId}"]`))mountedSelection?.select(simulation.model);
      const key=reference||((simulation.experiments||[]).some(card=>card.id===contentId)?'experiments':'code');
      if(!activeReference?.show(key))return false;
    }else {
      window.WUE_NAVIGATION?.activateTab('input');
      window.WUE_READING_LAYOUT?.prepare();
    }
    const target=document.getElementById(contentId)||[...document.querySelectorAll('[data-content-id]')].find(item=>item.dataset.contentId===contentId)||(reference==='experiments'?mountedSelection?.container.querySelector('.simulation-experiments.reference-panel'):null);
    if(!target)return false;
    for(let parent=target;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
    const area=document.getElementById('workspace-scroll');
    const heading=target.matches('.experiment-card')?target.querySelector(':scope > summary'):target.matches('.simulation-experiments.reference-panel')?target.querySelector('.experiment-lead'):target.dataset.handoutSection==='overview'?(target.closest('.runde6-reading-column')?.querySelector(':scope > h2')||target):target.matches('h1,h2,h3,h4,h5,h6')?target:target.querySelector('h1,h2,h3,h4,h5,h6')||target;
    const position=()=>{
      if(sequence!==navigationSequence||!target.isConnected||!target.getClientRects().length)return;
      // app.js also opens initial hash routes before the later layout script
      // is loaded. The deferred pass must prepare that newly available layout.
      if(target.closest('#input-view'))window.WUE_READING_LAYOUT?.prepare();
      if(focus){heading.tabIndex=-1;heading.focus({preventScroll:true});}
      if(scroll&&area)area.scrollTo({top:area.scrollTop+heading.getBoundingClientRect().top-area.getBoundingClientRect().top-offset,behavior:'auto'});
    };
    const startPositioning=()=>{
      if(sequence!==navigationSequence||!target.isConnected)return;
      const precedingImages=target.closest('#input-view,.reference-panel')?[...target.closest('#input-view,.reference-panel').querySelectorAll('img')].filter(image=>image.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING):[];
      // Lazy illustrations above a deep link may otherwise never load, so a
      // decode-based final alignment would wait indefinitely.
      precedingImages.forEach(image=>{if(!image.complete)image.loading='eager';});
      position();
      Promise.all(precedingImages.map(image=>image.decode?.().catch(()=>{})||Promise.resolve()))
        .then(()=>requestAnimationFrame(position));
    };
    // Initial hash routing runs before the following layout script. Do not
    // measure or focus nodes until that script can prepare the reading column.
    const afterVisible=()=>{
      if(document.documentElement.hasAttribute('data-wue-ready')){startPositioning();return;}
      // Bootstrap hides the shell with display:none until web fonts settle.
      // A deep link cannot measure its destination before that reveal.
      const observer=new MutationObserver(()=>{
        if(!document.documentElement.hasAttribute('data-wue-ready'))return;
        observer.disconnect();requestAnimationFrame(startPositioning);
      });
      observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-wue-ready']});
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',afterVisible,{once:true});
    else afterVisible();
    return true;
  }
  window.WUE_TOPIC={use,handout,mount,syncPreview,navigateToContent,scrollToSimulation,model:()=>selected,select(model){if(simulations.some(s=>s.model===model)){selected=model;referenceSelections.delete(model);}},quizPlaceholder(){return window.WUE_TOPICS[activeTopic].lesson.placeholder?t("app_0080"):t("topic_0247");}};
})();
