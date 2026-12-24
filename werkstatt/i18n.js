/* Language is a display preference. Learner-state identity and quiz versions stay German. */
(() => {
  'use strict';
  const storageKey='wue-conduction-v04-draft-20260929-language';
  let language='de';
  try { if(localStorage.getItem(storageKey)==='en')language='en'; } catch {}
  const rendered=new Map();
  function t(key,...values){
    const entry=window.WUE_UI_TEXTS[key];
    if(!entry)throw new Error('Missing language key: '+key);
    const render=lang=>entry[lang].replace(/@@(\d+)@@/g,(_,i)=>String(values[Number(i)]??''));
    const de=render('de'),en=render('en');
    if(rendered.size>2000)rendered.clear();
    rendered.set(de,{key,values});rendered.set(en,{key,values});
    return language==='en'?en:de;
  }
  function retranslate(value){
    if(typeof value==='string'&&!value.trim())return value;
    const record=rendered.get(String(value));
    if(record)return t(record.key,...record.values);
    for(const [key,entry] of Object.entries(window.WUE_UI_TEXTS))if(entry.de===value||entry.en===value)return t(key);
    return value;
  }
  function attributes(root=document){
    for(const element of root.querySelectorAll('[data-i18n]'))element.textContent=t(element.dataset.i18n);
    for(const name of ['aria-label','placeholder','content'])for(const element of root.querySelectorAll('[data-i18n-'+name+']'))element.setAttribute(name,t(element.getAttribute('data-i18n-'+name)));
    document.documentElement.lang=language;
    const toggle=document.getElementById('language-toggle');
    if(toggle){
      toggle.setAttribute('aria-label',t('language_toggle'));toggle.dataset.language=language;toggle.setAttribute('aria-pressed',String(language==='en'));
      toggle.replaceChildren();
      const flag=document.createElement('span'),label=document.createElement('span'),switchTo=document.createElement('span');
      flag.className='language-flag';flag.setAttribute('aria-hidden','true');flag.textContent=language==='de'?'🇩🇪':'🇬🇧';
      label.textContent=language==='de'?'DE':'EN';switchTo.className='language-switch-to';switchTo.setAttribute('aria-hidden','true');switchTo.textContent=language==='de'?'↔ EN':'↔ DE';
      toggle.append(flag,label,switchTo);
    }
  }
  function notice(page){
    const element=document.getElementById('content-notice');
    element.replaceChildren();
    if(language==='en'&&page.notTranslated){const hint=document.createElement('small');hint.className='translation-fallback';hint.textContent=t('untranslated');element.append(hint);}
    if(page.hinweis){const line=document.createElement('div');line.textContent=page.hinweis;element.append(line);}
    element.hidden=!element.childNodes.length;
  }
  function fallback(block){return language==='en'&&block?.notTranslated?'<small class="translation-fallback" lang="en">'+t('untranslated')+'</small>':'';}
  // Source TeX is unchanged. Only the display of decimal/thousands separators is localised.
  function formula(tex,sourceLanguage=language){
    if(language!=='en')return tex;
    // A dot in English source is decimal. Only explicitly German source may
    // use it for grouping; the pilot's generated TeX has German separators.
    let value=String(tex);
    if(sourceLanguage==='de')value=value.replace(/(?<![\d.])(\d{1,3})\.(\d{3})(?=\\|\s|$)/g,'$1\\,$2');
    return value.replace(/(\d+)\{,\}(\d+)/g,'$1.$2');
  }
  function pythonMessage(message){
    let text=String(message);
    if(language==='de'){
      text=text.replace(/Python is simulating: (\d+) % …/g,(_,n)=>t('python_simulating',n));
      text=text.replace(/Python is drawing animation: (\d+)\/(\d+) frames …/g,(_,n,total)=>t('python_drawing',n,total));
      return retranslate(text);
    }
    for(const key of ['python_load_limit','python_radius','python_geometry','python_parameter','python_stability_1d','python_stability_2d','python_calculating','zero_flow'])text=text.replaceAll(window.WUE_UI_TEXTS[key].de,window.WUE_UI_TEXTS[key].en);
    text=text.replace(/Python simuliert: (\d+) % …/g,(_,n)=>t('python_simulating',n));
    text=text.replace(/Python zeichnet Animation: (\d+)\/(\d+) Bilder …/g,(_,n,total)=>t('python_drawing',n,total));
    text=text.replace(/([^\n:]+): Bitte eine Zahl eingeben\./g,(_,name)=>t('python_number',name));
    text=text.replace(/([^\n:]+): zulässig sind ([^\n]+?) bis ([^\n]+?)\.(?=[\x22\x27\n)]|$)/g,(_,name,lo,hi)=>t('python_bounds',name,lo,hi));
    text=text.replace(/([A-Za-z_]+) muss ganzzahlig sein\./g,(_,name)=>t('python_integer',name));
    text=text.replace(/([^\n:]+): Schrittweite ([^\n]+?) einhalten\.(?=[\x22\x27\n)]|$)/g,(_,name,step)=>t('python_step',name,step));
    return retranslate(text);
  }
  function setLanguage(next){
    if(!['de','en'].includes(next)||next===language)return;
    const previous=language;language=next;
    try{localStorage.setItem(storageKey,language);}catch{document.getElementById('save-state').textContent=t('language_saved_error');}
    window.WUE_SET_TOPIC_LANGUAGE(language);
    attributes();
    window.dispatchEvent(new CustomEvent('wue-language-change',{detail:{previous,language}}));
  }
  window.WUE_I18N={t,retranslate,attributes,notice,fallback,formula,pythonMessage,setLanguage,get language(){return language;},get locale(){return language==='en'?'en-GB':'de-DE';}};
  attributes();
  document.getElementById('language-toggle').addEventListener('click',()=>setLanguage(language==='de'?'en':'de'));
})();
