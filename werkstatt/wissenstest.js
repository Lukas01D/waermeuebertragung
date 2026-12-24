/* Quiz-Verwaltung; Fragen werden ausschließlich aus inhalte/ erzeugt. */
(() => {
  const t=window.WUE_I18N.t;
  const bank = window.WUE_QUIZ_DATA.bank;
  const legacyBank = {};
  const VERSION = window.WUE_QUIZ_DATA.version;
  const versionFor=id=>window.WUE_QUIZ_DATA.versions?.[id] ?? VERSION;
  const questionsFor = (id, version) => version === 1 ? legacyBank[id] : version === versionFor(id) ? bank[id] : null;
  const valid = (id, answers, version = versionFor(id)) => {
    const questions = questionsFor(id, version);
    return Boolean(questions?.length) && Array.isArray(answers) && answers.length === questions.length && Array.from(answers).every(a => Number.isInteger(a) && a >= 0 && a < 4);
  };
  function score(id, answers, version = versionFor(id)) {
    if (!valid(id, answers, version)) throw new Error(t("quiz_0248"));
    const questions = questionsFor(id, version);
    const correct = questions.filter((q,i) => q.correct === answers[i]).length;
    return {correct,total:questions.length,percent:Math.round(correct/questions.length*100)};
  }
  function normalize(id, value) {
    const VERSION=versionFor(id);
    const length = bank[id]?.length || 0;
    // Earlier wording must never be scored against the current question bank.
    // Preserve its drafts and attempts in the export, separately from this test.
    const withMode=attempt=>({...attempt,feedbackMode:attempt?.feedbackMode==='immediate'?'immediate':'delayed'});
    const archive = Array.isArray(value?.archive) ? value.archive.filter(item=>item&&Number.isInteger(item.bankVersion)&&item.bankVersion!==VERSION).map(item=>({...item,feedbackMode:item.feedbackMode==='immediate'?'immediate':'delayed',attempts:Array.isArray(item.attempts)?item.attempts.map(withMode):[]})) : [];
    if(Number.isInteger(value?.bankVersion)&&value.bankVersion!==VERSION&&!archive.some(item=>item.bankVersion===value.bankVersion)){
      archive.push({...value,bankVersion:value.bankVersion,draft:Array.isArray(value.draft)?[...value.draft]:[],submitted:Boolean(value.submitted),feedbackMode:value.feedbackMode==='immediate'?'immediate':'delayed',attempts:Array.isArray(value.attempts)?value.attempts.map(a=>({...a,feedbackMode:a?.feedbackMode==='immediate'?'immediate':'delayed'})):[]});
    }
    // Some earlier exports stored older versions alongside current attempts.
    // Keep those attempts even when their source bank is unavailable for scoring.
    for(const attempt of Array.isArray(value?.attempts)?value.attempts:[]){
      if(!Number.isInteger(attempt?.bankVersion)||attempt.bankVersion===VERSION)continue;
      let item=archive.find(entry=>entry.bankVersion===attempt.bankVersion);
      if(!item){item={bankVersion:attempt.bankVersion,feedbackMode:'delayed',draft:[],submitted:false,attempts:[]};archive.push(item);}
      if(!item.attempts.some(saved=>saved.date===attempt.date&&JSON.stringify(saved.answers)===JSON.stringify(attempt.answers)))item.attempts.push(withMode(attempt));
    }
    return {
      bankVersion: VERSION,
      archive,
      // A missing mode belongs to the existing, end-of-test workflow.
      feedbackMode: ['immediate','delayed'].includes(value?.feedbackMode)?value.feedbackMode:(value?.draft?.some(Number.isInteger)||value?.submitted?'delayed':'immediate'),
      checked: Array.from({length},(_,i)=>value?.bankVersion===VERSION&&Boolean(value?.checked?.[i])&&Number.isInteger(value?.draft?.[i])&&value.draft[i]>=0&&value.draft[i]<4),
      draft: Array.from({length}, (_,i) => value?.bankVersion === VERSION && Number.isInteger(value?.draft?.[i]) && value.draft[i]>=0 && value.draft[i]<4 ? value.draft[i] : null),
      cursor: value?.bankVersion===VERSION&&Number.isInteger(value?.cursor) ? Math.max(0,Math.min(length-1,value.cursor)) : 0,
      submitted: value?.bankVersion === VERSION && Boolean(value?.submitted) && valid(id,value?.draft),
      attempts: (Array.isArray(value?.attempts) ? value.attempts : [])
        .filter(a => a && [1,VERSION].includes(a.bankVersion) && valid(id,a.answers,a.bankVersion) && typeof a.date==='string' && Number.isFinite(Date.parse(a.date)))
        .map(a => ({...a,bankVersion:a.bankVersion,date:a.date,answers:[...a.answers],feedbackMode:a.feedbackMode==='immediate'?'immediate':'delayed'}))
    };
  }
  function stats(lessonStates) {
    const all = Object.keys(bank).filter(id=>bank[id]?.length).map(id=>({id,attempts:normalize(id,lessonStates[id]?.quiz).attempts}));
    const done = all.map(x=>({...x,attempts:x.attempts.filter(a=>a.bankVersion===versionFor(x.id))})).filter(x=>x.attempts.length);
    const mean = select => done.length ? Math.round(done.reduce((s,x)=>s+score(x.id,select(x.attempts).answers).percent,0)/done.length) : null;
    return {covered:done.length,total:all.length,latest:mean(a=>a.at(-1)),first:mean(a=>a[0]),attempts:done.reduce((s,x)=>s+x.attempts.length,0),legacyAttempts:Object.keys(bank).reduce((sum,id)=>sum+normalize(id,lessonStates[id]?.quiz).archive.reduce((n,item)=>n+item.attempts.length,0),0)};
  }
  window.PDC_QUIZ={VERSION,versionFor,bank,legacyBank,valid,score,normalize,stats};
})();
