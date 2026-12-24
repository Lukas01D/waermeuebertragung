window.WUE_TOPICS = {C01:{lesson:window.PDC_LESSONS[0],simulations:window.WUE_SIMULATIONS,handout:window.WUE_HANDOUT,application:window.PDC_TRANSFER.C01,templates:window.WUE_AI_TEMPLATES,page:window.WUE_PAGE,quiz:{questions:window.WUE_QUIZ_DATA.bank.C01,version:window.WUE_QUIZ_DATA.version,sourceVersion:window.WUE_QUIZ_DATA.sourceVersions.C01}},...window.WUE_TOPIC_DATA};
window.PDC_LESSONS = Object.values(window.WUE_TOPICS).map(topic=>topic.lesson).sort((a,b)=>a.number-b.number);
window.WUE_QUIZ_DATA.versions = {};
for(const [id,topic] of Object.entries(window.WUE_TOPICS)) {
 window.WUE_QUIZ_DATA.bank[id]=topic.quiz.questions;
 window.WUE_QUIZ_DATA.versions[id]=topic.quiz.version;
 window.WUE_QUIZ_DATA.sourceVersions[id]=topic.quiz.sourceVersion;
 if(topic.application)window.PDC_TRANSFER[id]=topic.application;
}
window.WUE_TOPICS_DE = window.WUE_TOPICS;
window.WUE_ACTIVE_TOPIC = 'C01';
window.WUE_ACTIVATE_TOPIC = id=>{
 const topic=window.WUE_TOPICS[id];if(!topic)throw new Error(window.WUE_I18N.t('unknown_topic'));
 window.WUE_ACTIVE_TOPIC=id;window.WUE_SIMULATIONS=topic.simulations;
 window.WUE_HANDOUT=topic.handout;window.WUE_PAGE=topic.page;window.WUE_AI_TEMPLATES=topic.templates;
};
window.WUE_SET_TOPIC_LANGUAGE = language=>{
 window.WUE_TOPICS=Object.fromEntries(Object.entries(window.WUE_TOPICS_DE).map(([id,de])=>[id,language==='en'?(window.WUE_LOCALES?.[id]?.en||de):de]));
 window.PDC_LESSONS.splice(0,window.PDC_LESSONS.length,...Object.values(window.WUE_TOPICS).map(t=>t.lesson).sort((a,b)=>a.number-b.number));
 for(const [id,topic] of Object.entries(window.WUE_TOPICS)){
  window.WUE_QUIZ_DATA.bank[id]=topic.quiz.questions;
  window.WUE_QUIZ_DATA.sourceVersions[id]=topic.quiz.sourceVersion;
  if(topic.application)window.PDC_TRANSFER[id]=topic.application;
 }
 window.WUE_ACTIVATE_TOPIC(window.WUE_ACTIVE_TOPIC);
};
window.WUE_SET_TOPIC_LANGUAGE(window.WUE_I18N.language);
