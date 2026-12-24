(() => {
  "use strict";
  const t=window.WUE_I18N.t;
  // Erweiterung des V01-Panels. Ein Worker für alle Themen; keine JS-Modellgleichungen.
  const commonTemps=[["T1",t("pilot_0132"),0,120,1],["T2",t("pilot_0133"),0,120,1]];
  const material=[["k",t("pilot_0134"),.1,400,.1],["rho",t("pilot_0135"),1,20000,1],["cp",t("pilot_0136"),1,5000,1]];
  const configs={
    steady:{title:t("pilot_0137"),defaults:{shape:"plane",T1:100,T2:20,k:15,A:1,L:.05,Lz:1,r1:.02,r2:.05},
      fields:[...commonTemps,["k",t("pilot_0134"),.1,15,.1],["A",t("pilot_0138"),.1,10,.01,"plane"],["L",t("pilot_0139"),.01,.5,.001,"plane"],["Lz",t("pilot_0140"),.1,10,.1,"cyl"],["r1",t("pilot_0141"),.001,.3,.001,"radial"],["r2",t("pilot_0142"),.002,.6,.001,"radial"]]},
    unsteady:{title:t("pilot_0143"),hiddenFields:["A"],defaults:{T1:100,T2:20,Ti:20,k:15,rho:7800,cp:500,L:.05,A:1,t_end:50,Nx:51},
      fields:[...commonTemps,["Ti",t("pilot_0144"),0,120,1],...material,["L",t("pilot_0139"),.001,1,.001],["A",t("pilot_0138"),.1,10,.01],["t_end",t("pilot_0145"),.01,3600,.01],["Nx",t("pilot_0146"),3,201,1]]},
    heat2d:{title:t("pilot_0147"),defaults:{T0:20,T_left:120,T_top:80,k:40,rho:7800,cp:500,Lx:.1,Ly:.06,t_end:30,Nx:121,Ny:81},
      fields:[["T0",t("pilot_0144"),0,120,1],["T_left",t("pilot_0148"),0,120,1],["T_top",t("pilot_0149"),0,120,1],...material,["Lx",t("pilot_0150"),.001,1,.001],["Ly",t("pilot_0151"),.001,1,.001],["t_end",t("pilot_0145"),.01,3600,.01],["Nx",t("pilot_0146"),3,201,1],["Ny",t("pilot_0152"),3,201,1]]}
  };
  Object.assign(configs,window.WUE_EXTRA_MODELS||{});
  const automatic=p=>p.model==='steady'||p.config.auto;
  const m=tex=>window.PDC_MATH.render(window.WUE_I18N.formula(tex,'de'),false);
  const fractionUnit=tex=>'<span class="parameter-unit">'+m('['+tex+']')+'</span>';
  const simpleUnit=value=>'<span class="parameter-unit">['+value+']</span>';
  const fieldLabels=p=>({
    h:t('field_h')+m('\\alpha')+fractionUnit('\\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}'),Tinf:t('field_Tinf')+m('T_\\infty')+simpleUnit('°C'),Ts_case:t('field_Ts_case')+m('T_\\mathrm{W}')+simpleUnit('°C'),Tb:t('field_Tb')+m('T_\\mathrm{W}')+simpleUnit('°C'),
    L_mm:t('field_L_mm')+m('L')+simpleUnit('mm'),w_mm:t('field_w_mm')+m('b')+simpleUnit('mm'),t_mm:t('field_t_mm')+m('s')+simpleUnit('mm'),
    T1:t("pilot_0153")+m('T_{\\mathrm{W}1}')+simpleUnit('°C'),T2:t("pilot_0153")+m('T_{\\mathrm{W}2}')+simpleUnit('°C'),
    Ti:t("pilot_0154")+m('T_0')+simpleUnit('°C'),T0:t("pilot_0154")+m('T_0')+simpleUnit('°C'),
    T_left:t("pilot_0155")+m(window.WUE_I18N.language==='en'?'T_{\\mathrm{left}}':'T_{\\mathrm{links}}')+simpleUnit('°C'),T_top:t("pilot_0156")+m(window.WUE_I18N.language==='en'?'T_{\\mathrm{top}}':'T_{\\mathrm{oben}}')+simpleUnit('°C'),
    k:t("pilot_0157")+m('\\lambda')+fractionUnit('\\frac{\\mathrm{W}}{\\mathrm{m} \\cdot \\mathrm{K}}'),
    rho:t("pilot_0158")+m('\\rho')+fractionUnit('\\frac{\\mathrm{kg}}{\\mathrm{m}^3}'),
    cp:t("field_cp_compact")+m('c_p')+fractionUnit('\\frac{\\mathrm{J}}{\\mathrm{kg} \\cdot \\mathrm{K}}'),
    A:t(p?.model==='convection_no_fin'?'field_convection_no_fin_A':"pilot_0160")+m('A')+simpleUnit('m²'),L:t("pilot_0161")+m('L')+simpleUnit('m'),Lz:t("pilot_0162")+m('L')+simpleUnit('m'),
    r1:t("pilot_0163")+m('r_{\\mathrm{i}}')+simpleUnit('m'),r2:t("pilot_0164")+m('r_{\\mathrm{a}}')+simpleUnit('m'),
    Lx:t("pilot_0165")+m('L_x')+simpleUnit('m'),Ly:t("pilot_0166")+m('L_y')+simpleUnit('m'),Nx:t("pilot_0167")+m('N_x'),Ny:t("pilot_0167")+m('N_y'),
    ...radiationLabels(p),...ownLabels(p)
  });
  const ownLabel=(p,key)=>{const l=p?.config?.labels?.[key];const en=window.WUE_I18N.language==='en';return l&&{...l,name:l[window.WUE_I18N.language]||l.de,tex:en&&l.tex_en||l.tex,zeichen:en&&l.zeichen_en||l.zeichen};};
  function ownLabels(p){
    return Object.fromEntries(Object.keys(p?.config?.labels||{}).map(key=>{
      const l=ownLabel(p,key),tex=p.config.unitsTex?.[key],unit=p.config.units?.[key];
      return [key,l.name+(l.tex?' '+m(l.tex):'')+(tex?fractionUnit(tex):unit?simpleUnit(unit):'')];
    }));
  }
  const radiationSub=(de,en)=>window.WUE_I18N.language==='en'?en:de;
  function radiationLabels(p){
    if(!['radiation_only','radiation_convection'].includes(p?.model))return {};
    return {G:t('field_G')+m('G')+fractionUnit('\\frac{\\mathrm{W}}{\\mathrm{m}^2}'),alpha:t('field_alpha')+m('\\alpha'),eps:t('field_eps')+m('\\varepsilon'),
      Tair_C:t('field_Tair_C')+m('T_\\mathrm{'+radiationSub('Luft','air')+'}')+simpleUnit('°C'),Tsky_C:t('field_Tsky_C')+m('T_\\mathrm{'+radiationSub('Himmel','sky')+'}')+simpleUnit('°C'),
      ...(p.model==='radiation_convection'?{h:t('field_radiation_convection_h')+m('\\alpha_\\mathrm{'+radiationSub('Luft','air')+'}')+fractionUnit('\\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}')}:{})};
  }
  const valueMarkup=value=>{
    if(value!==0 && Math.abs(value)<.001){const [a,b]=value.toExponential(4).split('e');return m(a.replace('.','{,}')+'\\times 10^{'+Number(b)+'}');}
    return number(value);
  };
  const metricUnits={'W/m²':'\\frac{\\mathrm{W}}{\\mathrm{m}^2}','m²/s':'\\frac{\\mathrm{m}^2}{\\mathrm{s}}','1/m':'\\frac{1}{\\mathrm{m}}'};
  function metricLabel(key,label,p){
    if(p.config.kind==='panda')return window.WUE_UI_TEXTS['metric_extra_'+key]?t('metric_extra_'+key):label;
    if(key==='Q')return t("pilot_0168")+m('\\dot Q');
    if(key==='q')return t("pilot_0169")+m('\\dot q');
    if(key==='mid')return t("pilot_0170")+m(p.result.parameters.shape==='plane'?'\\frac{L}{2}':'\\frac{r_\\mathrm{i}+r_\\mathrm{a}}{2}');
    if(key==='alpha')return t("pilot_0171")+m('a');
    if(key==='stability')return m(p.model==='unsteady'?'\\mathrm{Fo}\\leq\\frac{1}{2}':'r_x+r_y\\leq\\frac{1}{2}');
    if(['dx','dy','dt'].includes(key))return (key==='dt'?t("pilot_0172"):t("pilot_0173"))+m('\\Delta '+key[1]);
    return ({delta:()=>t('metric_delta'),qin:()=>t('metric_qin'),qout:()=>t('metric_qout'),steps:()=>t('metric_steps'),end:()=>t('metric_end')}[key]?.()||window.WUE_I18N.retranslate(label));
  }
  // Python strings stay unchanged; only the displayed direction uses lecture names.
  function directionLabel(direction=''){
    return window.WUE_I18N.pythonMessage(direction).replaceAll('r₁ → r₂',t("pilot_0174"))
      .replaceAll('r₂ → r₁',t("pilot_0175"))
      .replaceAll('1 → 2',t("pilot_0176"))
      .replaceAll('2 → 1',t("pilot_0177"));
  }
  const panels=new Map();
  let worker,workerURL,busyPanel=null,sequence=0,timeout,preloadTimeout,preloadPending=false,workerReady=false;
  const colourStorageKey='wue-conduction-colormap';
  let colormap='viridis';
  try{if(localStorage.getItem(colourStorageKey)==='jet')colormap='jet';}catch{}
  const pendingRedraw=new Set();
  const number=value=>value!==0 && Math.abs(value)<.001 ? value.toExponential(4).replace('.',window.WUE_I18N.language==='de'?',':'.') : new Intl.NumberFormat(window.WUE_I18N.locale,{maximumFractionDigits:6}).format(value);
  const query=(p,s)=>s==='.pilot-additional-plots'&&p.sketchContainer?p.sketchContainer:p.el.querySelector(s);
  const compactNumber=value=>new Intl.NumberFormat(window.WUE_I18N.locale,{maximumFractionDigits:3}).format(value);
  function scientificValue(value,math=true){
    const [mantissa,exponent]=value.toExponential(3).split('e');
    const de=window.WUE_I18N.language==='de';
    if(math)return m(mantissa.replace('.','{,}')+(de?'\\cdot':'\\times')+'10^{'+Number(exponent)+'}');
    const powers={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
    return mantissa.replace('.',de?',':'.').replace('-', '−')+(de?' · 10':' × 10')+[...String(Number(exponent))].map(char=>powers[char]).join('');
  }
  const resultNumber=value=>value!==0&&Math.abs(value)<.001?scientificValue(value,false):number(value).replaceAll('-','−');
  const compactValue=value=>value!==0&&Math.abs(value)<.001?scientificValue(value):compactNumber(value).replaceAll('-','−');
  const undefinedEffectiveness=(key,p)=>key==='effectiveness'&&p.model==='convection_fin'&&p.result?.parameters.Tb<=p.result?.parameters.Tinf;
  function metricValue(key,value,p){
    if(undefinedEffectiveness(key,p))return t('metric_effectiveness_undefined');
    if(key==='Ts_eq'){const fixed=v=>new Intl.NumberFormat(window.WUE_I18N.locale,{minimumFractionDigits:2,maximumFractionDigits:2}).format(v).replaceAll('-','−');return fixed(value)+'&#160;K ('+fixed(value-273.15)+'&#160;°C)';}
    if(balanceKey.test(key))return new Intl.NumberFormat(window.WUE_I18N.locale,{minimumFractionDigits:1,maximumFractionDigits:1}).format(value);
    if(key==='alpha'||value!==0&&Math.abs(value)<.001)return scientificValue(value);
    if(['dx','dy'].includes(key))return new Intl.NumberFormat(window.WUE_I18N.locale,{minimumSignificantDigits:3,maximumSignificantDigits:6}).format(value).replaceAll('-','−');
    return p.el.dataset.compact?compactValue(value):valueMarkup(value).replaceAll('-','−');
  }
  const primaryMetrics=new Set(['Q_case','dT','q_fin','q_no_fin','T_tip','effectiveness']);
  // Thema 3: Beiträge der Energiebilanz aus den Eingaben und der berechneten Temperatur T_O.
  // Nur Anzeige: Das Modell und sein Ergebnis bleiben unverändert. Mit Vorzeichen wechselt der Name, nicht das Minus.
  const STEFAN_BOLTZMANN=5.670374419e-8;
  function balanceMetrics(model,result){
    const q=result?.parameters,Ts=result?.metrics?.find(([key])=>key==='Ts_eq')?.[2];
    if(!q||!Number.isFinite(Ts)||!['radiation_only','radiation_convection'].includes(model))return [];
    const Tsky=q.Tsky_C+273.15,sun=q.alpha*q.G,rad=q.eps*STEFAN_BOLTZMANN*(Ts**4-Tsky**4),term=(key,value)=>[Math.abs(value)<.05||value>0?key+'_out':key+'_in','',Math.abs(value),'W/m²'];
    return [['q_sun','',sun,'W/m²'],term('q_rad',rad),...(model==='radiation_convection'?[term('q_conv',q.h*(Ts-273.15-q.Tair_C))]:[])];
  }
  const balanceKey=/^q_(sun|rad_out|rad_in|conv_out|conv_in)$/;
  const orderedMetrics=(p,metrics)=>p.config.kind==='panda'?[...metrics.filter(([key])=>primaryMetrics.has(key)),...metrics.filter(([key])=>!primaryMetrics.has(key))]:metrics;
  const drawingOptions=p=>({comparison:p.comparisonPreference!==false&&(p.requestOperation==='calculate'&&!p.repeated?!!p.result:!!p.previousSnapshot)&&p.model!=='heat2d'&&!p.model.startsWith('convection'),colormap,reset_previous:!!p.resetComparison,repeated:p.requestOperation==='calculate'&&!!p.repeated,current_frame:p.frame});
  const drawingKey=p=>[window.WUE_I18N.language,!!p.comparison,p.model==='heat2d'?colormap:''].join('|');
  function snapshot(result){
    return result?{parameters:{...result.parameters},frame_stats:result.frame_stats?.map(row=>({...row})),T_mid_C:result.T_mid_C,Q_W:result.Q_W}:null;
  }
  function drawingControls(p){
    const form=query(p,'form');form.classList.add('pilot-controls');query(p,'.pilot-stage').classList.add('pilot-visualization');
    const gridFields=['Nx','Ny'].map(name=>query(p,`[name="${name}"]`)?.closest('.pilot-field')).filter(Boolean);
    const hasDrawingControls=['steady','unsteady','heat2d'].includes(p.model);
    if(gridFields.length||hasDrawingControls){
      const advanced=document.createElement('details'),summary=document.createElement('summary'),fields=document.createElement('div');
      advanced.className='pilot-advanced';advanced.open=!!p.advancedOpen;summary.textContent=t('r6_advanced');fields.className='pilot-advanced-fields';
      fields.append(...gridFields);advanced.append(summary,fields);query(p,'.pilot-parameters').after(advanced);
      advanced.addEventListener('toggle',()=>{p.advancedOpen=advanced.open;});
    }
    if(!['steady','unsteady','heat2d'].includes(p.model))return;
    const controls=document.createElement('div');controls.className='pilot-drawing-controls';
    if(p.model!=='heat2d'){
      const label=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span');
      check.type='checkbox';check.className='pilot-compare-toggle';check.checked=p.comparisonPreference!==false;check.disabled=false;text.textContent=t('r6_compare');label.className='pilot-compare-label';label.append(check,text);controls.append(label);const hint=document.createElement('p');hint.className='pilot-comparison-hint';hint.textContent=t('r71_w01');controls.append(hint);
      check.addEventListener('change',()=>{p.comparisonPreference=check.checked;p.comparison=check.checked;p.redrawFailedLanguage=null;requestRedraw(p,true);});
      const changes=document.createElement('p');changes.className='pilot-changed-parameters';controls.append(changes);const parameters=document.createElement('details');parameters.className='pilot-previous-parameters';parameters.innerHTML='<summary>'+t('r71_w03')+'</summary><div></div>';controls.append(parameters);
    }else{
      const label=document.createElement('label'),text=document.createElement('span'),select=document.createElement('select');
      text.textContent=t('r6_colormap');select.className='pilot-colour-select';select.title=t('r7_colormap_help');
      for(const [value,key] of [['viridis','r6_colormap_uniform'],['jet','r6_colormap_rainbow']]){const option=document.createElement('option');option.value=value;option.textContent=t(key);select.append(option);}
      select.value=colormap;label.append(text,select);controls.append(label);
      select.addEventListener('change',()=>{colormap=select.value;try{localStorage.setItem(colourStorageKey,colormap);}catch{}p.redrawFailedLanguage=null;window.WUE_TOPIC?.syncPreview(p.model);if(p.result)requestRedraw(p,true);});
      const comparison=document.createElement('dl');comparison.className='pilot-center-comparison pilot-compact-values';query(p,'.pilot-result-side').append(comparison);
    }
    query(p,'.pilot-advanced').append(controls);
    updateDrawingControls(p);
  }
  function parameterSymbol(key){
    const names={T1:'T_{\\mathrm{W}1}',T2:'T_{\\mathrm{W}2}',Ti:'T_0',T0:'T_0',cp:'c_p',rho:'\\rho',k:'\\lambda',t_end:'t_{\\mathrm{end}}',Nx:'N_x',Ny:'N_y',Lx:'L_x',Ly:'L_y',r1:'r_{\\mathrm{i}}',r2:'r_{\\mathrm{a}}',Lz:'L'};
    return m(names[key]||key);
  }
  function unitMarkup(key,p){
    const tex={k:'\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}',rho:'\\frac{\\mathrm{kg}}{\\mathrm{m}^3}',cp:'\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}',h:'\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}'};
    const unit=unitFor(key,p);return '<span aria-hidden="true">'+(tex[key]?m(tex[key]):unit)+'</span><span class="sr-only">'+unit+'</span>';
  }
  function fieldNameMarkup(p,key){
    const holder=document.createElement('span');holder.innerHTML=fieldLabels(p)[key]||fieldName(p,key);
    holder.querySelectorAll('.parameter-unit').forEach(node=>node.remove());return holder.innerHTML;
  }
  function parameterValue(p,key,value){
    if(key==='shape')return ({plane:t('topic_0243'),cyl:t('topic_0244'),sph:t('topic_0245')})[value]||value;
    return number(value)+(unitFor(key,p)?'&#160;'+unitMarkup(key,p):'');
  }
  function parameterEntry(p,key,value){return (fieldLabels(p)[key]||parameterSymbol(key))+' = '+parameterValue(p,key,value);}
  function updateDrawingControls(p){
    const check=query(p,'.pilot-compare-toggle');
    if(check){check.disabled=!!busyPanel;check.checked=p.comparisonPreference!==false;check.closest('label').hidden=!p.previousSnapshot;query(p,'.pilot-comparison-hint').hidden=!!p.previousSnapshot;}
    const details=query(p,'.pilot-previous-parameters');
    if(details){
      details.hidden=!p.previousSnapshot||!p.comparison;
      if(!details.hidden){
        const parameters=p.previousSnapshot.parameters;
        details.querySelector('div').innerHTML=Object.entries(parameters).map(([key,value])=>parameterEntry(p,key,value)).join(' · ');
      }
    }
    const changes=query(p,'.pilot-changed-parameters');
    if(changes){changes.hidden=!p.previousSnapshot||!p.result;
      if(!changes.hidden){const previous=p.previousSnapshot.parameters,current=p.result.parameters;
        const changed=Object.keys(current).filter(key=>current[key]!==previous[key]);
        changes.innerHTML=changed.length?t('r71_w02',changed.map(key=>parameterSymbol(key)+': '+parameterValue(p,key,previous[key])+' → '+parameterValue(p,key,current[key])).join(' · ')):t('r71_w02b');
      }
    }
    const centre=query(p,'.pilot-center-comparison');
    if(centre){
      centre.hidden=!p.previousSnapshot||!p.result;
      if(!centre.hidden){
        const previous=p.previousSnapshot.frame_stats.at(-1),current=p.result.frame_stats.at(-1);
        compactValues(centre,[['previous-center',t('r6_previous_center'),previous.center_C,'°C'],['previous-time',t('r6_previous_time'),previous.time_s,'s'],['new-center',t('r6_new_center'),current.center_C,'°C'],['new-time',t('r6_new_time'),current.time_s,'s']]);
      }
    }
  }
  function compactValues(target,rows){
    target.replaceChildren(...rows.map(([key,label,value,unit=''])=>{
      const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=label;
      if(typeof value==='number')dd.innerHTML=compactValue(value)+(unit?' '+unit:'');
      else dd.textContent=value+(unit?' '+unit:'');
      dd.dataset.value=String(value);dd.dataset.stat=key;dd.title=typeof value==='number'?resultNumber(value)+(unit?' '+unit:''):value;
      row.append(dt,dd);return row;
    }));
  }
  function compactPreview(p){
    const side=query(p,'.pilot-preview-side');if(!side)return;
    const shape=p.model==='steady'?query(p,'.pilot-shape').value:p.model;
    const example=window.WUE_SIMULATION_EXAMPLES[shape];
    if(!example){side.hidden=true;return;}
    const values=side.querySelector('dl');
    const rows=[['center',t('compact_center'),example.center_C,'°C'],['min',t('compact_min'),example.min_C,'°C'],['max',t('compact_max'),example.max_C,'°C']];
    // Use the same metric labels as actual stationary results.
    if(p.model==='steady'||p.config.kind==='panda'){
      values.replaceChildren(...[...orderedMetrics(p,example.metrics),...balanceMetrics(p.model,example)].map(([key,label,value,unit])=>{
        const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
        dt.innerHTML=metricLabel(key,label,{...p,result:example});dd.innerHTML=metricValue(key,value,p)+(unit?' '+(metricUnits[unit]?m(metricUnits[unit]):unit):'');dd.title=resultNumber(value)+(unit?' '+unit:'');
        row.append(dt,dd);return row;
      }));
    }else compactValues(values,rows);
    if(!p.result||['unsteady','heat2d'].includes(p.model))defaultSketch(p);
  }
  function defaultSketch(p){
    if(p.config.sketch===false){query(p,'.pilot-additional-plots').replaceChildren();return;}
    const shape=p.model==='steady'?query(p,'.pilot-shape').value:p.model;
    const chapter=p.config.chapter||(p.config.kind==='panda'?'02_convection':'01_conduction');
    const name=p.config.sketch||(p.config.kind==='panda'?(p.model==='convection_fin'?'fin':'non_fin')+'_sketch.svg':p.model==='heat2d'?'skizze_2d.svg':shape+'_sketch.svg');
    const file=`${chapter}/${window.WUE_I18N.language==='en'?'en/':''}abbildungen/${name}`;
    const figure=document.createElement('figure'),image=document.createElement('img'),caption=document.createElement('figcaption');
    caption.textContent=t(['unsteady','heat2d'].includes(p.model)?'r10_sketch_plain':'r10_sketch_default');
    image.src=window.WUE_BUNDLE?.assets?.[file]||file;image.alt=caption.textContent;figure.append(image,caption);
    query(p,'.pilot-additional-plots').replaceChildren(figure);
  }
  function attachSketch(p){
    const target=p.el.closest('#simulation-detail')?.querySelector('[data-reference-section="problem"]');
    if(target&&p.sketchContainer)target.append(p.sketchContainer);
  }
  function compactLayout(p){
    p.el.dataset.compact='true';
    const workspace=query(p,'.pilot-workspace'),visual=query(p,'.pilot-visual'),output=query(p,'.pilot-output');
    const stage=document.createElement('div');stage.className='pilot-stage';workspace.prepend(stage);stage.append(visual);
    const preview=document.createElement('aside');preview.className='pilot-inspector pilot-preview-side';
    preview.innerHTML=`<p class="pilot-inspector-heading">${t('compact_example')}</p><dl class="pilot-compact-values"></dl>`;visual.append(preview);
    const inspector=document.createElement('aside');inspector.className='pilot-inspector pilot-result-side';
    inspector.innerHTML=`<p class="pilot-inspector-heading">${t('compact_values')}</p>`;output.append(inspector);
    const grid=document.createElement('div');grid.className='pilot-value-grid';inspector.append(grid);
    grid.append(query(p,'.pilot-frame-values'),query(p,'.pilot-results'));
    inspector.append(query(p,'.pilot-direction'));
    const probe=document.createElement('p');probe.className='pilot-probe';inspector.append(probe);
    const stale=document.createElement('p');stale.className='pilot-stale-result';stale.hidden=true;stale.setAttribute('role','status');inspector.append(stale);
    const more=document.createElement('div');more.className='pilot-more';workspace.append(more);
    p.sketchContainer=p.el.querySelector('.pilot-additional-plots');more.append(p.sketchContainer);
    for(const selector of ['.pilot-error']){const element=query(p,selector);if(element)more.append(element);}
    visual.querySelector(':scope > .pilot-proof')?.remove();query(p,'.pilot-execution').remove();
    const hint=document.createElement('div');hint.className='pilot-reading-hint';
    const simulation=Object.values(window.WUE_TOPICS).flatMap(topic=>topic.simulations).find(sim=>sim.model===p.model);
    hint.innerHTML=window.WUE_RENDER_MARKDOWN(simulation.readingHint||'');visual.append(hint);
    inspector.hidden=true;compactPreview(p);attachSketch(p);
  }
  function arrangeWorkspace(p){
    const workspace=query(p,'.pilot-workspace'),form=query(p,'form');
    const commands=document.createElement('div');commands.className='pilot-commands';
    for(const selector of ['.pilot-actions','.pilot-geometries','.pilot-status']){
      const node=selector==='.pilot-drawing-controls'?p.el.querySelector(selector):form.querySelector(selector);
      if(node)commands.append(node);
    }
    form.prepend(commands);
    const readouts=document.createElement('div');readouts.className='pilot-readouts';
    readouts.append(query(p,'.pilot-preview-side'),query(p,'.pilot-result-side'));workspace.insertBefore(readouts,form);
    query(p,'.pilot-preview-side .pilot-inspector-heading').textContent=t('compact_values');
    p.visibilityObserver?.disconnect();
    const output=query(p,'.pilot-output'),preview=query(p,'.pilot-preview');
    const sync=()=>{
      query(p,'.pilot-preview-side').hidden=preview.hidden;
      query(p,'.pilot-result-side').hidden=output.hidden;
      readouts.hidden=preview.hidden&&output.hidden;
      readouts.setAttribute('aria-busy',output.getAttribute('aria-busy'));
    };
    p.visibilityObserver=new MutationObserver(sync);
    for(const node of [output,preview])p.visibilityObserver.observe(node,{attributes:true,attributeFilter:['hidden','aria-busy']});
    sync();
  }
  const unitFor=(key,p)=>p?.config?.units?.[key]||({T1:'°C',T2:'°C',Ti:'°C',T0:'°C',T_left:'°C',T_top:'°C',k:t("pilot_0178"),rho:t("pilot_0179"),cp:t("pilot_0180"),L:'m',Lz:'m',r1:'m',r2:'m',Lx:'m',Ly:'m',A:'m²',t_end:'s',Nx:t('grid_points_unit'),Ny:t('grid_points_unit')}[key]||'');
  const parseValue=text=>window.WUE_NUMERIC_INPUT.parse(text);
  const fieldNumber=value=>window.WUE_NUMERIC_INPUT.format(value,window.WUE_I18N.language);
  const validField=(key,value,min,max,step)=>window.WUE_NUMERIC_INPUT.valid(key,value,min,max,step);
  function sliderValue(p,field,value){
    const slider=query(p,`[data-key="${field.name}"]`);
    if(field.name==='t_end'&&['unsteady','heat2d'].includes(p.model))slider.value=window.WUE_NUMERIC_INPUT.durationToSlider(value);
    else{
      // Native slider rounds to its grid; the typed field remains unchanged.

      slider.value=value;
    }
    slider.setAttribute('aria-valuetext',fieldNumber(value)+' '+unitFor(field.name,p));
    syncOptions(p);
  }
  // Auswahlfelder (Fall, Stromführung): Der Wert bleibt eine Zahl, sichtbar ist nur die Liste.
  function syncOptions(p){
    for(const key of Object.keys(p.config.options||{})){
      const select=p.el.querySelector(`[data-option="${key}"]`),value=parseValue(query(p,`[name="${key}"]`).value);
      if(select)select.value=String(value);
      for(const [name,cases] of Object.entries(p.config.visible||{})){const box=query(p,`[name="${name}"]`)?.closest('.pilot-field');if(box)box.hidden=!cases.includes(value);}
    }
  }
  function optionFields(p){
    for(const [key,texts] of Object.entries(p.config.options||{})){
      const field=query(p,`[name="${key}"]`),box=field.closest('.pilot-field'),select=document.createElement('select');
      select.className='pilot-option';select.dataset.option=key;select.setAttribute('aria-label',fieldName(p,key));
      (texts[window.WUE_I18N.language]||texts.de).forEach((text,i)=>select.add(new Option(text,String(i+1))));
      box.classList.add('has-options');for(const part of box.querySelectorAll('.pilot-slider,.pilot-value,small'))part.hidden=true;
      box.append(select);select.addEventListener('change',()=>{field.value=select.value;field.dispatchEvent(new Event('change'));});
    }
    syncOptions(p);
  }
  function fieldName(p,key){
    const names={T1:["pilot_0153","T_W1"],T2:["pilot_0153","T_W2"],Ti:["pilot_0154","T_0"],T0:["pilot_0154","T_0"],
      T_left:["pilot_0155",window.WUE_I18N.language==='en'?'T_left':'T_links'],T_top:["pilot_0156",window.WUE_I18N.language==='en'?'T_top':'T_oben'],
      k:["pilot_0157","λ"],rho:["pilot_0158","ρ"],cp:["field_cp_compact","c_p"],A:["pilot_0160","A"],L:["pilot_0161","L"],
      Lz:["pilot_0162","L"],r1:["pilot_0163","r_i"],r2:["pilot_0164","r_a"],Lx:["pilot_0165","L_x"],Ly:["pilot_0166","L_y"],
      Nx:["pilot_0167","N_x"],Ny:["pilot_0167","N_y"],h:["field_h","α"],Tinf:["field_Tinf","T_∞"],Ts_case:["field_Ts_case","TW"],Tb:["field_Tb","TW"],
      L_mm:["field_L_mm","L"],w_mm:["field_w_mm","b"],t_mm:["field_t_mm","s"]};
    if(key==='A'&&p.model==='convection_no_fin')names.A=['field_convection_no_fin_A','A'];
    if(['radiation_only','radiation_convection'].includes(p.model))Object.assign(names,{G:['field_G','G'],alpha:['field_alpha','α'],eps:['field_eps','ε'],
      Tair_C:['field_Tair_C',radiationSub('T_Luft','T_air')],Tsky_C:['field_Tsky_C',radiationSub('T_Himmel','T_sky')],
      ...(p.model==='radiation_convection'?{h:['field_radiation_convection_h',radiationSub('α_Luft','α_air')]}:{})});
    const own=ownLabel(p,key);if(own)return (own.name+' '+own.zeichen.replaceAll('_','')).trim();
    return names[key]?t(names[key][0]).trim()+' '+names[key][1].replaceAll('_',''):window.WUE_I18N.retranslate(p.config.fields.find(row=>row[0]===key)?.[1]||key).replace(/\s*\([^)]*\)\s*$/,'');
  }
  const spokenName=(p,key)=>fieldName(p,key).replace(/\s*\[[^\]]*\]\s*$/,'').replace(/[^\s\p{L}\p{N}()/.,-]+$/u,'').trim();
  function nameControls(p){
    for(const [selector,attribute,key] of [['.pilot-slider','data-key','r16_aria_slider'],['.pilot-value','name','r16_aria_value']])
      for(const control of p.el.querySelectorAll(selector))control.setAttribute('aria-label',t(key,spokenName(p,control.getAttribute(attribute))));
  }
  function fieldError(p,field,message){
    const id='r7-error-'+p.model+'-'+field.name,box=field.closest('.pilot-field');
    let hint=document.getElementById(id);
    if(!hint){hint=document.createElement('small');hint.id=id;hint.className='pilot-field-error';hint.setAttribute('aria-live','polite');box.append(hint);}
    const plain=fieldName(p,field.name),formatted=fieldNameMarkup(p,field.name),safe=document.createElement('span');safe.textContent=message;
    const escaped=document.createElement('span');escaped.textContent=plain;hint.innerHTML=safe.innerHTML.replace(escaped.innerHTML,formatted);hint.hidden=!message;
    const unit=unitFor(field.name,p);
    if(unit&&message.endsWith(unit+'.')){
      const tail=document.createElement('span');tail.textContent=unit+'.';
      hint.innerHTML=hint.innerHTML.slice(0,-tail.innerHTML.length)+unitMarkup(field.name,p)+'.';
    }
    field.setAttribute('aria-invalid',String(!!message));box.classList.toggle('is-invalid',!!message);
    const described=new Set((field.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));
    if(message)described.add(id);else described.delete(id);
    if(described.size)field.setAttribute('aria-describedby',[...described].join(' '));else field.removeAttribute('aria-describedby');
  }
  function resultValidity(p){
    const invalid=[...p.el.querySelectorAll('.pilot-value')].some(field=>!field.disabled&&!field.validity.valid);
    const hint=query(p,'.pilot-stale-result');
    if(hint){hint.hidden=!(p.result&&invalid);hint.textContent=t('r7_result_stale');}
  }
  function syncValue(p,field){
    const value=parseValue(field.value),min=Number(field.dataset.min),max=Number(field.dataset.max),step=Number(field.dataset.step);
    const units=(value-min)/step,valid=validField(field.name,value,min,max,step);
    const message=valid?'':window.WUE_NUMERIC_INPUT.ambiguous(field.value)?t('r7_number_ambiguous',fieldName(p,field.name)):!Number.isFinite(value)?t('r7_field_number',fieldName(p,field.name),number(p.config.defaults[field.name])):
      value<min||value>max?t('r7_field_range',fieldName(p,field.name),number(min),number(max),unitFor(field.name,p)?' '+unitFor(field.name,p):''):
      t('r71_integer_number',fieldName(p,field.name),number(min),number(max));
    field.setCustomValidity(message);fieldError(p,field,message);resultValidity(p);
    if(valid)sliderValue(p,field,value);
    return valid;
  }
  function calculatedMessage(r,p){
    if(p&&!p.config.fields.length)return t('r18_calculated_fixed');
    const Ts=r.metrics?.find(([key])=>key==='Ts_eq')?.[2];if(!Number.isFinite(Ts))return t("pilot_0229");
    const shown=locale=>new Intl.NumberFormat(locale,{minimumFractionDigits:2,maximumFractionDigits:2}).format(Ts-273.15).replace('-','−');
    return t('r16_calculated_temperature',shown('de-DE'),shown('en-GB'));
  }
  function status(p,message,error=false){const el=query(p,'.pilot-status');query(p,'.pilot-status-message').textContent=message;el.dataset.error=String(error);}
  function progress(p,data){
    p.progress=data;const bar=query(p,'.pilot-progress');bar.hidden=false;
    if(Number.isFinite(data.current)&&data.total>0)bar.value=Math.max(0,Math.min(100,100*data.current/data.total));else bar.removeAttribute('value');
    status(p,p.loadingPreload&&busyPanel!==p?t('loading_packages'):data.stage==='animation'&&Number.isFinite(data.current)?t('r7_animation_frame',data.current,data.total):t('loading_'+data.stage));
  }
  function workload(p){
    if(!['heat2d','unsteady'].includes(p.model))return null;
    const parameters={};
    for(const [key,,min,max,step] of p.config.fields){
      const value=parseValue(query(p,`[name="${key}"]`).value);
      if(!validField(key,value,min,max,step))return null;
      parameters[key]=value;
    }
    return {parameters,model:p.model,...window.WUE_WORKLOAD.estimate(parameters,p.model)};
  }
  function budgetMessage(b){
    if(b.maximumDuration<.01)return t(b.model==='unsteady'?'budget_minimum_1d':'budget_minimum');
    return b.allowed?t('budget_available',number(b.maximumDuration)):t(b.model==='unsteady'?'budget_exceeded_1d':'budget_exceeded',number(b.parameters.t_end),number(b.maximumDuration));
  }
  function updateBudget(p){
    const box=query(p,'.pilot-budget'),b=workload(p);
    p.budget=b;box.hidden=!b;
    const durationLimit=query(p,'.pilot-duration-limit');
    if(durationLimit){
      durationLimit.hidden=!b;
      if(b){durationLimit.textContent=t('r7_duration_limit',number(b.maximumDuration));
        const slider=query(p,'[data-key="t_end"]');slider.style.setProperty('--duration-limit',Math.max(0,Math.min(100,window.WUE_NUMERIC_INPUT.durationToSlider(Math.max(.01,b.maximumDuration))/10))+'%');
      }
    }
    if(!b){if(!busyPanel)query(p,'.pilot-run').disabled=false;return;}
    box.dataset.exceeded=String(!b.allowed);
    query(p,'.pilot-budget-text').textContent=budgetMessage(b);
    const duration=query(p,'.pilot-fit-duration'),grid=query(p,'.pilot-fit-grid');
    duration.hidden=b.allowed||b.maximumDuration<.01;
    duration.textContent=t('budget_fit_duration',number(b.maximumDuration));
    p.gridSuggestion=b.allowed?null:window.WUE_WORKLOAD.fitGrid(b.parameters,p.model);
    grid.hidden=b.allowed||!p.gridSuggestion;
    if(p.gridSuggestion)grid.textContent=p.model==='unsteady'?t('budget_fit_grid_1d',p.gridSuggestion.Nx,number(b.parameters.t_end)):t('budget_fit_grid',p.gridSuggestion.Nx,p.gridSuggestion.Ny,number(b.parameters.t_end));
    if(!b.allowed&&!p.gridSuggestion)query(p,'.pilot-budget-text').textContent+=' '+t(p.model==='unsteady'?'budget_no_grid_1d':'budget_no_grid');
    if(!busyPanel)query(p,'.pilot-run').disabled=!b.allowed;
  }
  function setParameter(p,key,value){
    const field=query(p,`[name="${key}"]`);field.value=fieldNumber(value);syncValue(p,field);
  }
  let focusedControl=null;
  function lock(value){if(value){const active=document.activeElement;focusedControl=busyPanel?.el.contains(active)?active:focusedControl;}const parametersLocked=value&&busyPanel?.requestOperation!=='redraw';for(const p of panels.values()){
    query(p,'.pilot-run').disabled=value;
    query(p,'.pilot-reset').disabled=value;
    for(const input of p.el.querySelectorAll('form input, .pilot-shape-button'))input.disabled=parametersLocked;
    for(const select of p.el.querySelectorAll('.pilot-colour-select'))select.disabled=value;
    for(const button of p.el.querySelectorAll('.pilot-budget-actions button'))button.disabled=value;
    updateDrawingControls(p);
  }}
  function restoreFocus(){
    const control=focusedControl;focusedControl=null;
    // Nur wenn seitdem niemand etwas anderes gewählt hat; Textfelder nicht am Touchgerät, sonst öffnet sich die Tastatur.
    if(!control?.isConnected||control.disabled||document.activeElement&&document.activeElement!==document.body)return;
    if(control.matches('.pilot-value')&&matchMedia('(pointer: coarse)').matches)return;
    control.focus({preventScroll:true});
  }
  function stopAnimation(p){clearInterval(p.timer);p.timer=null;if(p.result?.frames){query(p,'.pilot-play').textContent=t("pilot_0182");query(p,'.pilot-playback-status').textContent=t("pilot_0183");}}
  function showFrame(p,index){
    p.frame=index;
    const r=p.result;
    if(!r.frames[index]){const available=r.frames.map((frame,i)=>frame?i:null).filter(i=>i!==null);index=available.reduce((best,i)=>Math.abs(i-index)<Math.abs(best-index)?i:best,available[0]);p.frame=index;}
    const s=r.frame_stats[index];
    query(p,'.pilot-plot').src=r.frames[index];
    query(p,'.pilot-plot').alt=t("pilot_0184",(p.config.title),(number(s.time_s)));
    query(p,'.pilot-frame').value=index;
    if(p.el.dataset.compact){
      const values=query(p,'.pilot-frame-values');
      if(!values.querySelector('dl'))values.innerHTML='<dl class="pilot-compact-values"></dl>';
      compactValues(values.querySelector('dl'),[['center',t('compact_center'),s.center_C,'°C'],['min',t('compact_min'),s.min_C,'°C'],['max',t('compact_max'),s.max_C,'°C'],['frame',t('compact_frame'),`${index+1}/${r.frames.length}`]]);
      const probe=t('compact_probe')+` x = ${number(r.probe_m[0])} m`+(r.probe_m.length>1?`, y = ${number(r.probe_m[1])} m`:'');
      if(query(p,'.pilot-probe').textContent!==probe)query(p,'.pilot-probe').textContent=probe;
    }else query(p,'.pilot-frame-values').textContent=t("pilot_0185",(index+1),(r.frames.length),(number(s.time_s)),(number(r.probe_m[0])),(r.probe_m.length>1?`, y = ${number(r.probe_m[1])} m`:""),(number(s.center_C)),(number(s.min_C)),(number(s.max_C)));
  }
  function play(p){
    if(p.framesPending)return;
    if(p.timer){stopAnimation(p);return;}
    if(p.frame>=p.result.frames.length-1)showFrame(p,0);
    query(p,'.pilot-play').textContent=t("pilot_0186");
    query(p,'.pilot-playback-status').textContent=t("pilot_0187");
    p.timer=setInterval(()=>{
      if(!p.el.isConnected || p.el.closest('[hidden]')) {stopAnimation(p);return;}
      if(p.frame>=p.result.frames.length-1){stopAnimation(p);query(p,'.pilot-playback-status').textContent=t("app_0118");return;}
      showFrame(p,p.frame+1);
    },p.result.interval_ms);
  }
  function geometry(p){
    if(p.model!=="steady")return;
    const shape=query(p,'.pilot-shape').value;
    p.el.querySelectorAll('.pilot-shape-button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shape===shape)));
    window.WUE_TOPIC?.syncPreview(p.model,shape);
    compactPreview(p);
    for(const label of p.el.querySelectorAll('[data-geometry]')){
      const visible=label.dataset.geometry===shape || (label.dataset.geometry==='radial'&&shape!=='plane');
      label.hidden=!visible;label.querySelectorAll('input').forEach(input=>input.disabled=!visible || (!!busyPanel&&busyPanel.requestOperation!=='redraw'));
    }
  }
  function createPanel(model,existing=null){
    const simulation=Object.values(window.WUE_TOPICS).flatMap(topic=>topic.simulations).find(sim=>sim.model===model);
    const config={...configs[model],title:simulation.name+(simulation.subtitle?' · '+simulation.subtitle:'')}, el=existing?.el||document.createElement('section');
    const p=existing||{model,config,el,active:false,result:null,frame:0,timer:null,inputTimer:null,localized:{}};
    p.sketchContainer?.remove();p.sketchContainer=null;
    p.config=config;
    el.className='python-pilot';el.dataset.model=model;el.setAttribute('aria-label',config.title);
    el.innerHTML=t("pilot_0200",(config.kind==='panda'?config.title+t("pilot_0188"):t("pilot_0189")),(config.kind==='panda'?t("app_0117"):model==='steady'?t("pilot_0190"):t("pilot_hint_compact")),(model==='steady'?t("pilot_0192"):''),(config.fields.map(([key,label,min,max,step,geo])=>t("pilot_0194",(geo?`data-geometry="${geo}"`:''),(model),(key),(fieldLabels(p)[key]||(config.kind==='panda'?key+(config.units[key]?' ('+config.units[key]+')':''):window.WUE_I18N.retranslate(label))),(model),(key),(window.WUE_I18N.retranslate(label).replaceAll('/',t("pilot_0193"))),(key),(config.defaults[key]),(min),(max),(step),(number(config.defaults[key])),(unitFor(key,p)),(window.WUE_I18N.retranslate(label).replaceAll('/',t("pilot_0193"))),(key),(number(config.defaults[key])),(min),(max),(step),(number(min)),(number(max)))).join('')),(model==='unsteady'?t("pilot_0195"):model==='heat2d'?t("pilot_0196"):''),('<dl class="pilot-results"></dl>'),(config.kind==='panda'?t("app_0117"):model==='steady'?t("pilot_0198"):t("pilot_0199")),t("pilot_start"),t(workerReady?'r7_python_ready':preloadPending?'loading_packages':'pilot_ready'));
    for(const field of el.querySelectorAll('.pilot-value')){
      field.value=fieldNumber(config.defaults[field.name]);
      if(config.hiddenFields?.includes(field.name))field.closest('.pilot-field').hidden=true;
      // Die Dezimaltastatur des iPhones hat kein Minuszeichen.
      if(Number(field.dataset.min)<0)field.setAttribute('inputmode','text');
    }
    if(['unsteady','heat2d'].includes(model)){
      const slider=query(p,'[data-key="t_end"]'),field=query(p,'[name="t_end"]');
      slider.min=0;slider.max=1000;slider.step=1;
      slider.value=window.WUE_NUMERIC_INPUT.durationToSlider(config.defaults.t_end);
      const limit=document.createElement('small');limit.className='pilot-duration-limit';limit.setAttribute('aria-live','polite');
      field.closest('.pilot-field').append(limit);
    }
    // Set new Panda ranges after all attributes exist, preserving their original defaults.
    if(config.kind==='panda')for(const slider of el.querySelectorAll('.pilot-slider'))slider.value=config.defaults[slider.dataset.key];
    el.querySelectorAll('[data-math]').forEach(e=>e.innerHTML=m(e.dataset.math==='Fo'?'\\mathrm{Fo}=0{,}49':'r_x+r_y=0{,}24'));
    panels.set(model,p);compactLayout(p);drawingControls(p);arrangeWorkspace(p);geometry(p);nameControls(p);optionFields(p);window.WUE_PARAMETER_HELP.mount(el,key=>spokenName(p,key));
    query(p,'form').addEventListener('submit',e=>{
      e.preventDefault();
      run(p);
    });
    function changed(commit=false,typed=false){
      p.loadingPreload=false;p.parametersDirty=true;p.guide=null;resultValidity(p);
      query(p,'.pilot-progress').hidden=true;
      p.budgetRejected=false;p.budgetNotice=null;
      clearTimeout(p.inputTimer);stopAnimation(p);query(p,'.pilot-output').setAttribute('aria-busy',String(busyPanel===p));
      if(!automatic(p))query(p,'.pilot-run').textContent=t("pilot_start");
      status(p,automatic(p)&&p.active?t(commit?'pilot_0202':typed?'r16_press_enter':'pilot_0202'):p.result?t("pilot_0203"):t("pilot_0204"));
      updateBudget(p);
      if(commit&&automatic(p)&&p.active)p.inputTimer=setTimeout(()=>run(p),500);
    }
    for(const slider of el.querySelectorAll('.pilot-slider')){
      // Am Handy beginnt das Hochwischen oft auf einem Regler. Erst wenn der Finger waagrecht zieht oder nur
      // tippt, gilt der neue Wert; scrollt der Browser die Seite, bleibt der alte.
      let touch=null,cancelled=false;
      slider.addEventListener('pointerdown',event=>{cancelled=false;touch=event.pointerType==='touch'?{value:slider.value,x:event.clientX,y:event.clientY,sliding:false}:null;});
      slider.addEventListener('pointermove',event=>{if(touch&&Math.abs(event.clientX-touch.x)>Math.max(6,Math.abs(event.clientY-touch.y)))touch.sliding=true;});
      slider.addEventListener('pointerup',()=>{touch=null;});
      slider.addEventListener('pointercancel',()=>{if(touch&&!touch.sliding){slider.value=touch.value;cancelled=true;}touch=null;});
      const take=()=>{
        const field=query(p,`[name="${slider.dataset.key}"]`);
        field.value=fieldNumber(slider.dataset.key==='t_end'&&['unsteady','heat2d'].includes(p.model)?window.WUE_NUMERIC_INPUT.sliderToDuration(slider.value):Number(slider.value));syncValue(p,field);
        slider.setAttribute('aria-valuetext',field.value+' '+unitFor(slider.dataset.key,p));
      };
      slider.addEventListener('input',()=>{if(touch&&!touch.sliding)return;cancelled=false;take();changed();});
      slider.addEventListener('change',()=>{if(cancelled){cancelled=false;return;}take();changed(true);});
    }
    for(const field of el.querySelectorAll('.pilot-value')){
      const commit=()=>{if(syncValue(p,field)){field.value=fieldNumber(parseValue(field.value));changed(true);}else{field.reportValidity();status(p,t("pilot_0205"),true);}};
      field.addEventListener('input',()=>{syncValue(p,field);changed(false,true);});
      field.addEventListener('change',commit);
      field.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();commit();}});
    }
    el.querySelectorAll('.pilot-shape-button').forEach(button=>button.addEventListener('click',()=>{
      query(p,'.pilot-shape').value=button.dataset.shape;geometry(p);changed(true);
    }));
    if(!p.config.fields.length)query(p,'.pilot-reset').style.display='none';
    query(p,'.pilot-reset').addEventListener('click',()=>{
      if(busyPanel)return;
      clearTimeout(p.inputTimer);stopAnimation(p);
      for(const [key,value] of Object.entries(config.defaults)){
        const field=query(p,`[name="${key}"]`);field.value=key==='shape'?value:fieldNumber(value);
        if(key!=='shape')syncValue(p,field);
      }
      geometry(p);p.parametersDirty=false;p.guide=p.baseline=null;p.result=null;p.previousSnapshot=null;p.comparison=false;p.resetComparison=true;p.localized={};pendingRedraw.delete(p.model);query(p,'.pilot-output').hidden=true;query(p,'.pilot-output').setAttribute('aria-busy','false');query(p,'.pilot-preview').hidden=false;query(p,'.pilot-error').hidden=true;
      if(p.el.dataset.compact){query(p,'.pilot-preview-side').hidden=false;query(p,'.pilot-result-side').hidden=true;query(p,'.pilot-animation').hidden=true;compactPreview(p);}
      status(p,t("pilot_0206"));
      updateDrawingControls(p);
      updateBudget(p);
      if(automatic(p)&&p.active)run(p);
    });
    query(p,'.pilot-fit-duration').addEventListener('click',()=>{
      if(busyPanel)return;updateBudget(p);const b=p.budget;if(!b||b.maximumDuration<.01)return;
      setParameter(p,'t_end',b.maximumDuration);changed();query(p,'.pilot-error').hidden=true;
      p.budgetNotice={key:'budget_duration_applied',values:[b.maximumDuration]};
      status(p,t('budget_duration_applied',number(b.maximumDuration)));query(p,'.pilot-run').focus();
    });
    query(p,'.pilot-fit-grid').addEventListener('click',()=>{
      if(busyPanel)return;updateBudget(p);const grid=p.gridSuggestion;if(!grid)return;
      const duration=p.budget.parameters.t_end;for(const [key,value] of Object.entries(grid))setParameter(p,key,value);
      changed();query(p,'.pilot-error').hidden=true;
      p.budgetNotice=p.model==='unsteady'?{key:'budget_grid_applied_1d',values:[grid.Nx,duration]}:{key:'budget_grid_applied',values:[grid.Nx,grid.Ny,duration]};
      status(p,t(p.budgetNotice.key,...p.budgetNotice.values.map(number)));query(p,'.pilot-run').focus();
    });
    query(p,'.pilot-play').addEventListener('click',()=>play(p));
    query(p,'.pilot-replay').addEventListener('click',()=>{stopAnimation(p);showFrame(p,0);play(p);});
    query(p,'.pilot-frame').addEventListener('input',event=>{stopAnimation(p);showFrame(p,Number(event.target.value));});
    if(busyPanel){lock(true);status(p,t("pilot_0207"));}
    updateBudget(p);
    return p;
  }
  function release(){clearTimeout(timeout);const completed=busyPanel;busyPanel=null;lock(false);restoreFocus();for(const p of panels.values()){p.progress=null;const bar=query(p,'.pilot-progress');bar.hidden=!(p===completed&&p.result&&query(p,'.pilot-error').hidden&&p.requestOperation==='calculate');if(!bar.hidden)bar.value=100;query(p,'.pilot-output').setAttribute('aria-busy','false');geometry(p);updateBudget(p);if(query(p,".pilot-status").textContent.startsWith(t("pilot_0208")))status(p,t("pilot_0209"));}
    setTimeout(()=>{for(const p of panels.values())if(p.result&&p.drawKey!==drawingKey(p)&&p.el.isConnected&&!p.el.closest('[hidden]'))pendingRedraw.add(p.model);
      const next=[...pendingRedraw].map(model=>panels.get(model)).find(p=>p?.el.isConnected&&!p.el.closest('[hidden]'));
      if(next&&!busyPanel){pendingRedraw.delete(next.model);requestRedraw(next);}},0);
  }
  function fail(message,phase='python',fatal=false){
    const p=busyPanel;if(!p)return;p.framesPending=false;
    query(p,'.pilot-output').hidden=true;query(p,'.pilot-error').hidden=false;query(p,'.pilot-error-detail').textContent=window.WUE_I18N.pythonMessage(message);
    p.errorRaw=message;
    if(p.requestOperation==='redraw'){p.redrawFailedLanguage=window.WUE_I18N.language;query(p,'.pilot-output').hidden=!p.result;status(p,t('plot_redraw_error'),true);}
    else if(message.includes('Rechnung zu groß')||message.includes('Calculation too large')){
      p.budgetRejected=true;
      updateBudget(p);status(p,p.budget&&!p.budget.allowed?budgetMessage(p.budget):t('budget_error'),true);
    }else status(p,phase==='load'?t("pilot_0210"):t("pilot_0211"),true);
    release();
    if(fatal){worker?.terminate();worker=null;workerReady=false;preloadPending=false;clearTimeout(preloadTimeout);if(workerURL)URL.revokeObjectURL(workerURL);workerURL=null;}
  }
  function applyResult(p,data,keepSession=false){
      p.active=true;p.result=data.result;
      p.execution=data;p.plotLanguage=data.language||window.WUE_I18N.language;
      p.drawKey=data.drawKey||[p.plotLanguage,!!data.result.drawing_options?.comparison,p.model==='heat2d'?(data.result.drawing_options?.colormap||colormap):''].join('|');
      const r=p.result;
      query(p,'.pilot-results').replaceChildren(...[...orderedMetrics(p,r.metrics),...balanceMetrics(p.model,r)].map(([key,label,value,unit])=>{
        const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
        dt.innerHTML=metricLabel(key,label,p);dd.innerHTML=metricValue(key,value,p)+(unit?' '+(metricUnits[unit]?m(metricUnits[unit]):unit):'');dd.dataset.metric=key;dd.dataset.value=String(value);dd.title=undefinedEffectiveness(key,p)?t('metric_effectiveness_undefined'):resultNumber(value)+(unit?' '+unit:'');
        div.append(dt,dd);return div;
      }));
      query(p,'.pilot-direction').textContent=directionLabel(r.direction);
      query(p,'.pilot-animation').hidden=!r.frames;
      if(r.frames){query(p,'.pilot-frame').max=r.frames.length-1;query(p,'.pilot-play').disabled=!!p.framesPending;query(p,'.pilot-replay').disabled=!!p.framesPending;showFrame(p,data.type==='partial-result'&&data.operation==='calculate'?r.frames.length-1:keepSession?Math.min(p.frame,r.frames.length-1):0);if(!keepSession)stopAnimation(p);else if(p.timer){query(p,'.pilot-play').textContent=t('pilot_0186');query(p,'.pilot-playback-status').textContent=t('pilot_0187');}}
      else{query(p,'.pilot-plot').src=r.plot_data_url;query(p,'.pilot-plot').alt=t("pilot_0224",(({plane:t('topic_0243'),cyl:t('pilot_0223'),sph:t('topic_0245')}[r.parameters.shape]||r.geometry)),(number(r.Q_W)));}
      if(p.config.kind==='panda'||p.model==='steady'){
        if(p.config.kind==='panda'){query(p,'.pilot-plot').alt=r.caption;query(p,'.pilot-plot').closest('figure').querySelector('figcaption').textContent=r.caption;}
        const more=query(p,'.pilot-additional-plots');more.replaceChildren();
        for(const [index,plot] of (r.additional_plots||[]).entries()){
          if(p.model==='convection_no_fin'&&index===0)continue;
          const figure=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');
          figure.className='pilot-figure';img.src=plot.image;img.alt=t('r10_sketch_current');caption.textContent=img.alt;
          figure.append(img,caption);
          more.append(figure);
        }
      }
      query(p,'.pilot-output').hidden=false;query(p,'.pilot-output').setAttribute('aria-busy','false');query(p,'.pilot-preview').hidden=true;
      if(p.el.dataset.compact){query(p,'.pilot-preview-side').hidden=true;query(p,'.pilot-result-side').hidden=false;}
      const example=p.el.closest('#simulation-detail')?.querySelector('.simulation-example');if(example)example.open=false;
      query(p,'.pilot-run').textContent=t("pilot_start");
      if(p.guide&&!keepSession)p.guide.message=p.guide.calculated;
      if(r.frames||!showGuide(p))status(p,keepSession&&p.parametersDirty?t('pilot_0203'):r.frames?t("pilot_0228"):calculatedMessage(r,p));
      updateDrawingControls(p);resultValidity(p);
  }
  function getWorker(){
    if(worker)return worker;
    if(window.WUE_BUNDLE){workerURL=URL.createObjectURL(new Blob([window.WUE_BUNDLE.worker],{type:'text/javascript'}));worker=new Worker(workerURL,{type:'module'});}
    else worker=new Worker(new URL('python-worker.js?v=r16-20261223',document.baseURI),{type:'module'});
    worker.onerror=event=>{if(busyPanel)fail(event.message||t("pilot_0212"),'load',true);else preloadFailed(event.message||t('pilot_0212'));};
    worker.onmessage=({data})=>{
      if(data.operation==='preload'){
        clearTimeout(preloadTimeout);preloadPending=false;
        if(data.type==='ready'){
          workerReady=true;
          for(const item of panels.values())if(item.loadingPreload&&busyPanel!==item){item.loadingPreload=false;query(item,'.pilot-progress').hidden=true;status(item,t('r7_python_ready'));}
        }else if(data.type==='error')preloadFailed(data.message);
        return;
      }
      const p=busyPanel;
      if(!p){
        if(data.type==='status')for(const item of panels.values())if(item.loadingPreload&&item.el.isConnected&&!item.el.closest('[hidden]'))progress(item,data);
        return;
      }
      if(data.type==='status'){if(data.stage)progress(p,data);else status(p,window.WUE_I18N.pythonMessage(data.message));return;}
      if(data.type==='error'){fail(data.message,data.phase,data.phase==='load');return;}
      if(!['result','partial-result'].includes(data.type)||data.id!==p.requestId)return;
      const partial=data.type==='partial-result',alreadyPartial=p.partialRequestId===data.id;
      p.framesPending=partial;if(partial)p.partialRequestId=data.id;
      workerReady=true;
      const keepSession=data.operation==='redraw';
      if(!keepSession&&!alreadyPartial){p.parametersDirty=false;if(p.baseline==='pending')p.baseline='set';else if(p.baseline==='set'&&!p.sameValues)p.baseline='kept';p.previousSnapshot=p.resetComparison||!data.result.previous_available?null:p.repeated?p.previousSnapshot:snapshot(p.result);p.comparison=!!p.previousSnapshot&&p.comparisonPreference!==false;p.resetComparison=false;p.localized={};}
      data.drawKey=[data.language||window.WUE_I18N.language,!!data.result.drawing_options?.comparison,p.model==='heat2d'?(data.result.drawing_options?.colormap||colormap):''].join('|');
      if(!partial)p.localized[data.drawKey]=data;
      applyResult(p,data,keepSession||alreadyPartial);
      if(partial){progress(p,{stage:'animation',current:data.result.frames.filter(Boolean).length,total:data.result.frames.length});return;}
      if(p.drawKey!==drawingKey(p))pendingRedraw.add(p.model);
      release();
    };
    return worker;
  }
  function preloadFailed(message,terminate=true){
    clearTimeout(preloadTimeout);preloadPending=false;workerReady=false;
    for(const p of panels.values())if(p.loadingPreload&&busyPanel!==p){p.loadingPreload=false;query(p,'.pilot-progress').hidden=true;status(p,t('r6_preload_error'),true);}
    if(terminate&&!busyPanel){worker?.terminate();worker=null;if(workerURL)URL.revokeObjectURL(workerURL);workerURL=null;}
  }
  function preload(){
    const p=[...panels.values()].find(item=>item.el.isConnected&&!item.el.closest('[hidden]'));
    if(!p||workerReady||preloadPending||busyPanel)return;
    preloadPending=true;p.loadingPreload=true;progress(p,{stage:'runtime'});
    try{
      getWorker().postMessage({id:++sequence,model:p.model,operation:'preload',drawing:window.WUE_BUNDLE?.drawing,fonts:workerReady?undefined:window.WUE_BUNDLE?.fonts,language:window.WUE_I18N.language,texts:window.WUE_UI_TEXTS});
      preloadTimeout=setTimeout(()=>preloadFailed(t('pilot_0233')),300000);
    }catch(error){preloadFailed(String(error));}
  }
  function run(p){
    clearTimeout(p.inputTimer);if(busyPanel)return;
    const form=query(p,'form');
    p.el.querySelectorAll('.pilot-value:not(:disabled)').forEach(field=>syncValue(p,field));
    if(!form.checkValidity()){form.reportValidity();status(p,t("pilot_0205"),true);query(p,'.pilot-output').hidden=!p.result;resultValidity(p);return;}
    const parameters=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,key==='shape'?value:parseValue(value)]));
    if(p.model==='steady'&&parameters.shape!=='plane'&&parameters.r2<=parameters.r1){status(p,t("pilot_0230"),true);query(p,'.pilot-output').hidden=true;return;}
    updateBudget(p);
    if(p.budget&&!p.budget.allowed){p.budgetRejected=true;status(p,budgetMessage(p.budget),true);query(p,'.pilot-error').hidden=true;return;}
    p.budgetRejected=false;p.budgetNotice=null;
    stopAnimation(p);p.redrawFailedLanguage=null;busyPanel=p;p.requestOperation='calculate';lock(true);query(p,'.pilot-output').setAttribute('aria-busy','true');query(p,'.pilot-error').hidden=true;
    status(p,worker?t("pilot_0231"):t("pilot_0232"));
    // Dieselben Werte noch einmal gerechnet: Der vorige Lauf bleibt zum Vergleich stehen. In einem Versuch von Thema 3
    // bleibt es die Ausgangslage, auch wenn jemand den Regler mehrmals nachstellt.
    p.sameValues=!!p.result&&Object.entries(parameters).every(([key,value])=>p.result.parameters?.[key]===value);
    p.repeated=!!p.result&&!p.resetComparison&&(p.sameValues||p.baseline==='kept');
    p.loadingPreload=false;progress(p,{stage:workerReady?'compute':'runtime'});
    try{
      p.requestId=++sequence;
      p.requestOperation='calculate';
      getWorker().postMessage({id:p.requestId,model:p.model,parameters,drawingOptions:drawingOptions(p),source:window.WUE_BUNDLE?.sources[p.model],drawing:window.WUE_BUNDLE?.drawing,fonts:workerReady?undefined:window.WUE_BUNDLE?.fonts,language:window.WUE_I18N.language,texts:window.WUE_UI_TEXTS});
      window.dispatchEvent(new CustomEvent('wue-simulation-started',{detail:{model:p.model,topicId:window.WUE_ACTIVE_TOPIC,parameters:{...parameters}}}));
      timeout=setTimeout(()=>fail(t("pilot_0233"),'python',true),300000);
    }catch(error){fail(String(error),'load',true);}
  }
  function requestRedraw(p,force=false){
    if(!p.result||(!force&&p.drawKey===drawingKey(p))||p.redrawFailedLanguage===window.WUE_I18N.language)return;
    const cached=p.localized[drawingKey(p)];
    if(cached){applyResult(p,cached,true);return;}
    if(busyPanel){pendingRedraw.add(p.model);return;}
    busyPanel=p;p.requestOperation='redraw';p.requestId=++sequence;lock(true);
    query(p,'.pilot-output').setAttribute('aria-busy','true');status(p,t('redraw'));
    try{
      getWorker().postMessage({id:p.requestId,model:p.model,operation:'redraw',drawingOptions:drawingOptions(p),drawing:window.WUE_BUNDLE?.drawing,fonts:workerReady?undefined:window.WUE_BUNDLE?.fonts,language:window.WUE_I18N.language,texts:window.WUE_UI_TEXTS});
      timeout=setTimeout(()=>fail(t('pilot_0233'),'python',true),300000);
    }catch(error){fail(String(error),'load',true);}
  }
  function languageChanged(previous){
    for(const p of panels.values()){
      const values=[...p.el.querySelectorAll('.pilot-value')].map(field=>{
        const numeric=parseValue(field.value,previous),min=Number(field.dataset.min),max=Number(field.dataset.max),step=Number(field.dataset.step);
        const valid=validField(field.name,numeric,min,max,step);
        return {name:field.name,value:valid?fieldNumber(numeric):field.value,slider:query(p,`[data-key="${field.name}"]`).value};
      });
      const shape=p.model==='steady'?query(p,'.pilot-shape').value:null;
      const guided=!!query(p,'.pilot-start-change'),message=window.WUE_I18N.pythonMessage(window.WUE_I18N.retranslate(query(p,'.pilot-status').textContent)),error=query(p,'.pilot-status').dataset.error==='true';
      const errorText=p.errorRaw||query(p,'.pilot-error-detail').textContent,errorHidden=query(p,'.pilot-error').hidden;
      const outputHidden=query(p,'.pilot-output').hidden,previewHidden=query(p,'.pilot-preview').hidden;
      const runLabel=window.WUE_I18N.retranslate(query(p,'.pilot-run').textContent);
      p.redrawFailedLanguage=null;createPanel(p.model,p);
      for(const item of values){const field=query(p,`[name="${item.name}"]`);field.value=item.value;query(p,`[data-key="${item.name}"]`).value=item.slider;syncValue(p,field);}
      if(shape)query(p,'.pilot-shape').value=shape;
      geometry(p);
      if(p.result)applyResult(p,p.localized[drawingKey(p)]||p.execution,true);
      query(p,'.pilot-output').hidden=outputHidden;query(p,'.pilot-preview').hidden=previewHidden;
      query(p,'.pilot-error-detail').textContent=window.WUE_I18N.pythonMessage(errorText);query(p,'.pilot-error').hidden=errorHidden;
      query(p,'.pilot-run').textContent=runLabel;if(!guided||!showGuide(p))status(p,guided?t(p.result?'pilot_0229':'pilot_0204'):message,error);
      if(busyPanel===p&&p.progress)progress(p,p.progress);
      query(p,'.pilot-output').setAttribute('aria-busy',String(busyPanel===p));
      updateBudget(p);
      if(p.budgetRejected)status(p,p.budget&&!p.budget.allowed?budgetMessage(p.budget):t('budget_error'),true);
      else if(p.budgetNotice)status(p,t(p.budgetNotice.key,...p.budgetNotice.values.map(number)));
    }
    if(busyPanel)lock(true);
    for(const p of panels.values())if(p.el.isConnected&&!p.el.closest('[hidden]')){window.WUE_TOPIC?.syncPreview(p.model,p.model==='steady'?query(p,'.pilot-shape').value:'plane');requestRedraw(p);}
  }
  // Meldung nach „Ausgangslage einstellen“, dahinter die Zeile „Das änderst du“ der Versuchskarte in der aktuellen Sprache.
  function showGuide(p){
    const markup=p.guide?.change?.();if(!p.guide||p.guide.change&&!markup)return false;
    status(p,window.WUE_I18N.retranslate(p.guide.message));if(!markup)return true;
    const note=document.createElement('strong');note.className='pilot-start-change';note.innerHTML=markup;
    query(p,'.pilot-status-message').append(' ',note);return true;
  }
  function setStartingSituation(model,parameters,message,calculated,change=null){
    const p=panels.get(model);if(!p||busyPanel)return false;
    p.loadingPreload=false;stopAnimation(p);clearTimeout(p.inputTimer);
    if(parameters.shape)query(p,'.pilot-shape').value=parameters.shape;
    for(const [key,value] of Object.entries(parameters))if(key!=='shape')setParameter(p,key,value);
    geometry(p);p.parametersDirty=true;resultValidity(p);updateBudget(p);
    query(p,'.pilot-progress').hidden=true;
    // Bis jemand selbst etwas ändert, nennt die Meldung die verlangte Änderung, vor und nach der Rechnung.
    if(['radiation_only','radiation_convection'].includes(model)){p.baseline='pending';p.resetComparison=true;}
    p.guide={message,calculated,change};if(!showGuide(p))status(p,message);
    window.WUE_TOPIC?.syncPreview(model,parameters.shape||'plane');
    // Auch beim ersten Mal selbst rechnen: Sonst fehlt die Ausgangslage als Vergleich, wenn jemand den Regler vor dem ersten Lauf ändert.
    if(automatic(p))run(p);
    return true;
  }
  window.WUE_PILOT={languageChanged,preload,setStartingSituation,get colormap(){return colormap;},openAdvanced(model='heat2d'){
    const p=panels.get(model);if(!p)return false;
    const details=query(p,'.pilot-advanced');if(!details)return false;
    details.open=true;p.advancedOpen=true;query(p,'[name="Nx"]').focus();return true;
  },mount(container,model='steady'){
    for(const p of panels.values())if(p.model!==model)stopAnimation(p);
    const p=panels.get(model)||createPanel(model);container.append(p.el);attachSketch(p);geometry(p);window.WUE_TOPIC?.syncPreview(model,model==='steady'?query(p,'.pilot-shape').value:'plane');requestRedraw(p);preload();
  }};
  const practice=document.getElementById('practice-view');
  if(practice)new MutationObserver(()=>preload()).observe(practice,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('click',event=>{if(event.target.closest('#tab-practice,[data-open-simulations]'))setTimeout(preload,0);});
})();
