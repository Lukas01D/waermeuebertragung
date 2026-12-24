(() => {
  "use strict";
  const t=window.WUE_I18N.t;
  const topicLabel=lesson=>t("app_0112",String(lesson.number).padStart(2,"0"));

  const lessons = Array.isArray(window.PDC_LESSONS) ? window.PDC_LESSONS : [];
  const notice=document.getElementById('content-notice');
  window.WUE_I18N.notice(window.WUE_PAGE);
  const storageKey = "wue-conduction-v04-draft-20260929-v1";
  const statusRank = {
    not_started: 0,
    read: 1,
    submitted: 2,
    guided: 3,
    independent: 4,
    applied: 5,
    repeated: 6,
  };

  const elements = {
    nav: document.querySelector("#lesson-nav"),
    search: document.querySelector("#lesson-search"),
    sidebar: document.querySelector("#sidebar"),
    scrollArea: document.querySelector("#workspace-scroll"),
    menuButton: document.querySelector("#menu-button"),
    currentId: document.querySelector("#current-id"),
    currentShortTitle: document.querySelector("#current-short-title"),
    lessonKicker: document.querySelector("#lesson-kicker"),
    lessonTitle: document.querySelector("#lesson-title"),
    inputView: document.querySelector("#input-view"),
    practiceView: document.querySelector("#practice-view"),
    reviewOverview: document.querySelector("#review-overview"),
    reviewWorkspace: document.querySelector("#review-workspace"),
    reviewQuizView: document.querySelector("#review-quiz-view"),
    reviewTransferView: document.querySelector("#review-transfer-view"),
    reviewSelfView: document.querySelector("#review-self-view"),
    learningView: document.querySelector("#learning-view"),
    reviewCenter: document.querySelector("#review-center"),
    pdfLink: document.querySelector("#pdf-link"),
    docxLink: document.querySelector("#docx-link"),
    previous: document.querySelector("#previous-lesson"),
    next: document.querySelector("#next-lesson"),
    notes: document.querySelector("#topic-notes"),
    copyNotes: document.querySelector("#copy-notes-prompt"),
    progressLabel: document.querySelector("#progress-label"),
    progressPercent: document.querySelector("#progress-percent"),
    progressBar: document.querySelector("#progress-bar"),
    progressTrack: document.querySelector(".progress-track"),
    masteryCount: document.querySelector("#mastery-count"),
    openCount: document.querySelector("#open-count"),
    coreProgress: document.querySelector("#core-progress"),
    exerciseProgress: document.querySelector("#exercise-progress"),
    exportProgress: document.querySelector("#export-progress"),
    importProgress: document.querySelector("#import-progress"),
    importProgressButton: document.querySelector("#import-progress-button"),
    main: document.querySelector("#main-content"),
    skipLink: document.querySelector(".skip-link"),
    saveState: document.querySelector("#save-state"),
    reviewList: document.querySelector("#review-list"),
    reviewBars: document.querySelector("#review-bars"),
    reviewDistribution: document.querySelector("#review-distribution"),
    readinessRing: document.querySelector("#readiness-ring"),
    readinessValue: document.querySelector("#readiness-value"),
    readinessText: document.querySelector("#readiness-text"),
    assessedStat: document.querySelector("#assessed-stat"),
    assessedDetail: document.querySelector("#assessed-detail"),
    qualityStat: document.querySelector("#quality-stat"),
    coreReviewStat: document.querySelector("#core-review-stat"),
    exerciseReviewStat: document.querySelector("#exercise-review-stat"),
    nextFocusStat: document.querySelector("#next-focus-stat"),
    nextFocusDetail: document.querySelector("#next-focus-detail"),
    toast: document.querySelector("#toast"),
  };

  const defaultReviewState = () => ({
    criteria: { explain: false, terms: false, reasoning: false, oral: false },
    goalCriteria: { explain: false, terms: false, reasoning: false, oral: false },
    criteriaVersion: "learning-goals-r7",
    confidence: "none",
    repeat: false,
    feedback: "",
  });
  const defaultLessonState = (id) => ({ status: "not_started", output: "", notes: "", notesMerged: true, application: {}, experiments: {}, review: defaultReviewState(), goalLevels: Object.fromEntries(goalKeys(id).map(key=>[key,"none"])), goalLevelsMigrated: true, transfer: {answer:"",compared:false}, quiz: id ? window.PDC_QUIZ.normalize(id) : {draft:[],checked:[],feedbackMode:'immediate',submitted:false,attempts:[]} });
  const defaultState = () => ({
    project: "wue-conduction-v04-draft-20260929",
    version: 7,
    topicSchema: 3,
    currentLesson: lessons[0]?.id || "C01",
    activeView: "learn",
    reviewLesson: lessons[0]?.id || "C01",
    reviewMode: "overview",
    updatedAt: new Date().toISOString(),
    lessons: Object.fromEntries(lessons.map((lesson) => [lesson.id, defaultLessonState(lesson.id)])),
  });

  function parseImport(raw) {
    const imported=JSON.parse(raw);
    if(!imported||imported.project!=="wue-conduction-v04-draft-20260929"||![1,2,3,4,5,6,7].includes(imported.version)||!imported.lessons||typeof imported.lessons!=='object'||Array.isArray(imported.lessons)||!lessons.some(l=>Object.hasOwn(imported.lessons,l.id)))throw new Error(t("app_0127"));
    return imported;
  }
  function exportPayload(){return JSON.stringify({...state,exportedAt:new Date().toISOString()},null,2);}
  function validTimestamp(value) { return typeof value==='string' && Number.isFinite(Date.parse(value)) ? value : null; }
  function normalizeConfidence(value, version) {
    if (version>=6) return ['none','unsure','rather_unsure','rather_secure','secure'].includes(value)?value:'none';
    return ({none:'none',unsure:'unsure',guided:'rather_unsure',neutral:'rather_unsure',secure:'rather_secure',exam:'secure',2:'rather_unsure'})[value] || 'none';
  }
  function normalizeExperiment(value={}) {
    return {selected:Number.isInteger(value.selected)&&value.selected>=0?value.selected:null,revealed:Boolean(value.revealed),skipped:Boolean(value.skipped)};
  }

  function normalizeState(value) {
    const fresh = defaultState();
    if (!value || typeof value !== "object" || value.project !== fresh.project) return fresh;
    let migration = value.legacyConductionV02 || null;
    if (!value.topicSchema && (value.lessons?.C02 || value.lessons?.C03)) {
      migration = JSON.parse(JSON.stringify(value.lessons));
      const ids=['C01','C02','C03'], names=window.WUE_SIMULATIONS.map(sim=>sim.shortName);
      const merged=JSON.parse(JSON.stringify(value.lessons.C01 || defaultLessonState()));
      for (const key of ['notes','output']) merged[key]=ids.map((id,i)=>{
        const text=value.lessons[id]?.[key];return typeof text==='string' && text.trim() ? names[i]+':\n'+text : '';
      }).filter(Boolean).join('\n\n');
      merged.status=ids.every(id=>value.lessons[id]?.status==='not_started')?'not_started':'read';
      merged.review=defaultReviewState();
      merged.notesMerged=false;
      value={...value,lessons:{C01:merged}};
    }
    if(migration) fresh.legacyConductionV02=migration;
    fresh.currentLesson = lessons.some((lesson) => lesson.id === value.currentLesson)
      ? value.currentLesson
      : fresh.currentLesson;
    for (const lesson of lessons) {
      const candidate = value.lessons?.[lesson.id];
      if (!candidate || typeof candidate !== "object") continue;
      fresh.lessons[lesson.id] = {
        status: Object.hasOwn(statusRank, candidate.status) ? candidate.status : "not_started",
        output: typeof candidate.output === "string" ? candidate.output : "",
        notes: candidate.notesMerged ? (typeof candidate.notes === "string" ? candidate.notes : "") : [candidate.output,candidate.notes].filter(text=>typeof text==='string'&&text.length).join('\n\n'),
        notesMerged: true,
        application: Object.fromEntries(Object.entries(candidate.application||{}).filter(([,answer])=>answer&&typeof answer==='object').map(([id,answer])=>[id,{answer:typeof answer.answer==='string'?answer.answer:'',checks:Array.isArray(answer.checks)?answer.checks.map(Boolean):[],firstViewedAt:validTimestamp(answer.firstViewedAt),firstTypedAt:validTimestamp(answer.firstTypedAt),revealed:Boolean(answer.revealed)}])),
        experiments: Object.fromEntries(Object.entries(candidate.experiments||{}).filter(([,item])=>item&&typeof item==='object').map(([id,item])=>[id,normalizeExperiment(item)])),
        quiz: window.PDC_QUIZ.normalize(lesson.id, candidate.quiz),
        transfer: {answer:typeof candidate.transfer?.answer === "string" ? candidate.transfer.answer : "",compared:Boolean(candidate.transfer?.compared)},
        // Retain every legacy review field, including the old confidence.
        review: candidate.review && typeof candidate.review==='object' ? JSON.parse(JSON.stringify(candidate.review)) : defaultReviewState(),
        goalLevels: Object.fromEntries(goalKeys(lesson.id).map(key=>[key,candidate.goalLevelsMigrated===true
          ? (['none','unsure','rather_unsure','rather_secure','secure'].includes(candidate.goalLevels?.[key])?candidate.goalLevels[key]:'none')
          : (candidate.review?.criteriaVersion==='learning-goals-r7'&&candidate.review.goalCriteria?.[key]?'secure':'none')])),
        goalLevelsMigrated: true,
      };
    }
    fresh.activeView = value.activeView === "review" ? "review" : "learn";
    fresh.version = 7;
    fresh.reviewLesson = fresh.currentLesson; // K2: one active topic; the current URL is applied by readRoute.
    fresh.reviewMode = ["quiz","transfer","self"].includes(value.reviewMode) ? value.reviewMode : "overview";
    fresh.updatedAt = typeof value.updatedAt === "string" ? value.updatedAt : fresh.updatedAt;
    return fresh;
  }

  let storageWriteBlocked = false;
  // Preserve exact incoming bytes before normalization; keep additional imports separately.
  function preserveStateRaw(raw, value, imported = false) {
    if (!raw || value?.project !== "wue-conduction-v04-draft-20260929" || ![1,2,3,4,5,6,7].includes(value.version)) return;
    const base = storageKey + "-r7-schema" + value.version + "-raw";
    const stableState = input => JSON.stringify(input, (_key, item) =>
      item && typeof item === "object" && !Array.isArray(item)
        ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b)))
        : item);
    const migrationPending = stableState(normalizeState(value)) !== stableState(value);
    if (!imported && !migrationPending && localStorage.getItem(base) !== null) return;
    for (let index = 0; index < 1024; index++) {
      const key = base + (index ? "-" + index : "");
      const previous = localStorage.getItem(key);
      if (previous === raw && !migrationPending) return;
      if (previous !== null) continue;
      localStorage.setItem(key, raw);
      if (localStorage.getItem(key) !== raw) throw new Error(t("app_0003"));
      return;
    }
    throw new Error(t("app_0003"));
  }
  function loadState() {
    let value;
    try {
      const raw = localStorage.getItem(storageKey);
      value = JSON.parse(raw);
      preserveStateRaw(raw, value);
      return normalizeState(value);
    } catch {
      storageWriteBlocked = true;
      return normalizeState(value);
    }
  }

  let state = loadState();
  let saveTimer;
  let toastTimer;

  function setActiveTopic(id){
    if(!lessons.some(lesson=>lesson.id===id))return false;
    state.currentLesson=id;state.reviewLesson=id;
    return true;
  }
  function currentLesson() {
    return lessons.find((lesson) => lesson.id === state.currentLesson) || lessons[0];
  }

  function currentLessonState() {
    const lesson = currentLesson();
    return state.lessons[lesson.id] || (state.lessons[lesson.id] = defaultLessonState());
  }

  function saveState(message = t("app_0001")) {
    state.updatedAt = new Date().toISOString();
    try {
      if (storageWriteBlocked) throw new Error(t("app_0003"));
      localStorage.setItem(storageKey, JSON.stringify(state));
    }
    catch {
      clearTimeout(saveTimer);
      elements.saveState.textContent = t("app_0002");
      showToast(t("app_0003"));
      return false;
    }
    elements.saveState.textContent = message;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { elements.saveState.textContent = t("app_0001"); }, 1200);
    return true;
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2400);
  }

  function markStarted(id) {
    const item=state.lessons[id];
    if(!item)return;
    if(item.status==='not_started')item.status='read';
    saveState();updateProgress();renderNavigation(elements.search.value);
  }
  window.WUE_LEARNING_STATE={
    getExperiment(id,experimentId){return normalizeExperiment(state.lessons[id]?.experiments?.[experimentId]);},
    saveExperiment(id,experimentId,value){
      const item=state.lessons[id];if(!item)return;
      item.experiments ||= {};item.experiments[experimentId]=normalizeExperiment({...item.experiments[experimentId],...value});
      saveState();
      window.dispatchEvent(new CustomEvent('wue:learning-state-changed',{detail:{topicId:id,experimentId}}));
      return {...item.experiments[experimentId]};
    },
    resetExperiments(id,model,origin){
      const simulation=window.WUE_TOPICS[id]?.simulations.find(item=>item.model===model);
      if(!simulation)return;
      const ids=(simulation.experiments||[]).map(card=>card.id);
      if(!window.WUE_LEARNING_STATE.hasExperiments(id,model))return;
      confirmResetDialog({name:'experiment',title:t('r10_experiments_title'),body:t('r10_experiments_body',simulation.shortName),cancel:t('r10_experiments_cancel'),confirm:t('r10_experiments_confirm'),origin,onConfirm(){
        for(const key of ids)delete state.lessons[id].experiments[key];
        saveState(t('r10_experiments_saved'));
        window.dispatchEvent(new CustomEvent('wue:learning-state-changed',{detail:{topicId:id,model}}));
        if(origin?.isConnected)origin.focus({preventScroll:true});
      }});
    },
    hasExperiments(id,model){
      return window.WUE_TOPICS[id]?.simulations.find(item=>item.model===model)?.experiments.some(card=>{const saved=state.lessons[id].experiments[card.id];return saved&&(Number.isInteger(saved.selected)||saved.revealed||saved.skipped);})||false;
    },
    markStarted,
  };
  window.addEventListener('wue-simulation-started',event=>markStarted(event.detail?.topicId||window.WUE_ACTIVE_TOPIC||state.currentLesson));

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function mathText(value) {
    let text = escapeHtml(value.trim().replace(/^\$\$|\$\$$/g, ""));
    const replacements = [
      [/\\mathcal\s*L/g, "ℒ"], [/\\Delta/g, "Δ"], [/\\theta/g, "θ"],
      [/\\tau/g, "τ"], [/\\infty/g, "∞"], [/\\approx/g, "≈"],
      [/\\Rightarrow/g, "⇒"], [/\\rightarrow/g, "→"], [/\\cdot/g, "·"],
      [/\\int/g, "∫"], [/\\min/g, "min"], [/\\left|\\right/g, ""],
      [/\\qquad|\\quad|\\,/g, " "], [/\\text\{([^{}]+)\}/g, "$1"],
      [/\\bar\{([^{}]+)\}/g, "$1̄"], [/\\sqrt\{([^{}]+)\}/g, "√($1)"],
    ];
    replacements.forEach(([pattern, replacement]) => { text = text.replace(pattern, replacement); });
    for (let pass = 0; pass < 5; pass += 1) {
      text = text.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
    }
    text = text
      .replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>")
      .replace(/_([A-Za-z0-9]+)/g, "<sub>$1</sub>")
      .replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>")
      .replace(/\^([A-Za-z0-9+\-]+)/g, "<sup>$1</sup>")
      .replaceAll("{", "").replaceAll("}", "")
      .replace(/\\([A-Za-z]+)/g, "$1");
    return text;
  }

  function mathFormula(value, display = false) {
    const source = String(value).trim().replace(/^\$\$|\$\$$/g, "");
    return window.PDC_MATH?.render
      ? window.PDC_MATH.render(window.WUE_I18N.formula(source), display)
      : `<span class="math-fallback">${mathText(source)}</span>`;
  }

  function proseMarkup(value){
    const text=String(value).replace(/\b(Vorlesung|Abschnitt|Thema|Lecture|Section|Topic)[ \t]+(?=\d)/g,'$1\u00a0')
      .replace(/(\d)[ \t]+(?=(?:°C|%|[kM]?W|K|kg|[cmk]?m[²³]?|s|min)(?![\p{L}\d]))/gu,'$1\u00a0')
      .replace(/\b([zdu])\.[ \t]+([BhaÄ])\./g,'$1.\u00a0$2.');
    return escapeHtml(text).replace(/[\p{L}]+(?:&#039;|’)[\p{L}]+/gu,word=>`<span class="prose-name">${word}</span>`);
  }
  function quizInline(value) {
    const text=String(value); let end=0, html='';
    for(const match of text.matchAll(/\$([^$]+)\$/g)) {
      html+=proseMarkup(text.slice(end,match.index))+mathFormula(match[1],false);
      end=match.index+match[0].length;
    }
    return (html+proseMarkup(text.slice(end))).replace(/\*\*(?=\S)([^*]+?)\*\*/g,'<strong>$1</strong>');
  }

  function tableFormulaParts(formula) {
    // Break only between complete top-level terms; fractions, indices and
    // parenthesized expressions remain native MathML groups.
    const parts=[];let start=0,braces=0,parentheses=0;
    for(let i=0;i<formula.length;i++){
      const ch=formula[i];
      if(ch==='\\'){
        const command=formula.slice(i).match(/^\\[a-zA-Z]+/);
        if(command){
          if(command[0]==='\\cdot'&&!braces&&!parentheses&&i>start){parts.push(formula.slice(start,i));start=i;}
          i+=command[0].length-1;continue;
        }
        i++;continue;
      }
      if(ch==='{')braces++;else if(ch==='}')braces--;
      else if(!braces&&ch==='(')parentheses++;else if(!braces&&ch===')')parentheses--;
      else if(!braces&&!parentheses&&'=+-'.includes(ch)&&i>start){parts.push(formula.slice(start,i));start=i;}
    }
    parts.push(formula.slice(start));return parts;
  }

  function inlineMarkdown(value, tableCell = false) {
    const placeholders = [];
    let text = String(value).replace(/`([^`]+)`/g, (_, code) => {
      const token = `@@CODE${placeholders.length}@@`;
      placeholders.push(`<code>${escapeHtml(code)}</code>`);
      return token;
    });
    text = text.replace(/\$([^$]+)\$/g, (match, formula, offset, source) => {
      const token = `@@CODE${placeholders.length}@@`;
      const parts=tableCell?tableFormulaParts(formula):[formula];
      placeholders.push(parts.map(part=>`<span class="inline-formula${source[offset+match.length]===':'?' formula-before-colon':''}">${mathFormula(part, false)}</span>`).join('<wbr>'));
      return token;
    });
    text = text.replace(/T([ₛᵦ])/g, (_, index) => {
      const token = `@@CODE${placeholders.length}@@`;
      placeholders.push(`<span class="inline-formula">${mathFormula('T_{\\mathrm{'+(index==='ₛ'?'s':'b')+'}}',false)}</span>`);
      return token;
    });
    text = proseMarkup(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    placeholders.forEach((content, index) => { text = text.replace(`@@CODE${index}@@`, content); });
    return text;
  }

  function renderMarkdown(markdown, options = {}) {
    const lines = String(markdown || "").replace(/(\d)[ \t]+(?=(?:°C|W|K|kg|m(?:[²³]|\b)|s\b))/g,'$1\u00a0').split(/\r?\n/);
    const html = [];
    let index = 0;
    while (index < lines.length) {
      const raw = lines[index];
      const line = raw.trim();
      if (!line || line === "---") { index += 1; continue; }
      if (line.startsWith("$$")) {
        let formula = line;
        while (!formula.endsWith("$$") || formula === "$$") {
          index += 1;
          if (index >= lines.length) break;
          formula += ` ${lines[index].trim()}`;
        }
        html.push(`<div class="formula">${mathFormula(formula, true)}</div>`);
        index += 1;
        continue;
      }
      const nextLine = (lines[index + 1] || "").trim();
      if (line.startsWith("|") && nextLine.startsWith("|") && /^\|?[\s:|-]+\|?$/.test(nextLine) && nextLine.includes("-")) {
        const cells = (value) => value.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
        const columnCount = cells(line).length;
        const headers = cells(line).map((cell) => `<th scope="col">${inlineMarkdown(cell,true)}</th>`).join("");
        const rows = [],rawRows=[cells(line)];
        index += 2;
        while (index < lines.length && lines[index].trim().startsWith("|")) {
          const row=cells(lines[index]);rawRows.push(row);
          rows.push(`<tr>${row.map((cell) => `<td>${inlineMarkdown(cell,true)}</td>`).join("")}</tr>`);
          index += 1;
        }
        const weights=Array.from({length:columnCount},(_,i)=>Math.sqrt(Math.max(6,...rawRows.map(row=>Math.min(48,(row[i]||'').replace(/\\[a-zA-Z]+/g,'x').replace(/[*_{}$`]/g,'').length)))));
        const total=weights.reduce((sum,value)=>sum+value,0);
        const columns=columnCount<=4?`<colgroup>${weights.map(value=>`<col style="--table-column-width:${(100*value/total).toFixed(3)}%">`).join('')}</colgroup>`:'';
        html.push(`<div class="lesson-table-wrap"><table class="lesson-table${columnCount > 2 ? ' lesson-table-wide' : ''}"${columnCount<=4?' data-compact-columns="'+columnCount+'"':''}>${columns}<thead><tr>${headers}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`);
        continue;
      }
      const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (image) {
        html.push(`<figure class="lesson-figure"><img src="${escapeHtml(window.WUE_BUNDLE?.assets?.[image[2]] || image[2])}" alt="${escapeHtml(image[1])}" loading="lazy" />${options.captionlessImages?.includes(image[2])?'':`<figcaption>${inlineMarkdown(image[1])}</figcaption>`}</figure>`);
        index += 1;
        continue;
      }
      if (line.startsWith("### ")) { html.push(`<h3>${inlineMarkdown(line.slice(4))}</h3>`); index += 1; continue; }
      if (line.startsWith("## ")) { html.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`); index += 1; continue; }
      if (line.startsWith("# ")) { index += 1; continue; }
      if (/^>\s?/.test(line)) {
        const quoted=[];
        while(index<lines.length && /^>\s?/.test(lines[index].trim())) quoted.push(lines[index++].trim().replace(/^>\s?/,''));
        html.push(`<blockquote${/^\*\*(?:Beispiel|Example)\b/.test(quoted[0])?' class="example-box"':/^\*\*(?:Platzhalter|Placeholder|Text folgt|Text to follow|Entwurf|Draft)\b/.test(quoted[0])?' class="text-placeholder"':''}>${renderMarkdown(quoted.join('\n'),options)}</blockquote>`);continue;
      }
      if (/^-\s+/.test(line)) {
        const items = [];
        while (index < lines.length && /^-\s+/.test(lines[index].trim())) {
          items.push(`<li>${inlineMarkdown(lines[index].trim().replace(/^-\s+/, ""))}</li>`);
          index += 1;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }
      if (/^\d+\.\s+/.test(line)) {
        const items = [];
        while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
          items.push(`<li>${inlineMarkdown(lines[index].trim().replace(/^\d+\.\s+/, ""))}</li>`);
          index += 1;
        }
        html.push(`<ol class="${options.questions ? "question-list" : ""}">${items.join("")}</ol>`);
        continue;
      }
      html.push(`<p>${inlineMarkdown(line)}</p>`);
      index += 1;
    }
    return html.join("");
  }

  window.WUE_RENDER_MARKDOWN=renderMarkdown;

  function renderPracticeWindow(lesson) {
    const practice = window.PDC_PRACTICE?.[lesson.id];
    if (!practice) return "";
    const rows = (practice.rows || []).map((row) => {
      const nodes = row.map((label, index) => `${index ? '<span class="sketch-arrow" aria-hidden="true">→</span>' : ''}<span class="sketch-node">${escapeHtml(label)}</span>`).join("");
      return `<div class="sketch-row">${nodes}</div>`;
    }).join("");
    const actions = (practice.actions || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    return t("app_0004",(escapeHtml(lesson.id)),(escapeHtml(lesson.id)),(escapeHtml(practice.title)),(escapeHtml(practice.intro)),(escapeHtml(practice.caption)),(rows),(escapeHtml(practice.caption)),(actions));
  }

  function guidedHtml(lesson) {
    const example=window.PDC_GUIDED?.[lesson.id];
    return example ? t("app_0005",(escapeHtml(example.title)),(renderMarkdown(example.markdown)),(escapeHtml(example.source))) : '';
  }

  function renderLessonInput(lesson, input) {
    const start = '## 8. Antwortkern – erst nach dem eigenen Versuch lesen';
    const end = '## 9. Weiterführende Verständnisfragen';
    if (lesson.id === 'H12' && input.includes(start) && input.includes(end)) {
      const a = input.indexOf(start), b = input.indexOf(end, a);
      return renderMarkdown(input.slice(0,a)) + t("app_0006") + renderMarkdown(input.slice(a,b)) + '</details>' + renderMarkdown(input.slice(b));
    }
    return renderMarkdown(input);
  }

  function splitLesson(markdown) {
    const lines = String(markdown).split(/\r?\n/);
    const start = Math.max(0, lines.findIndex((line) => line.startsWith("Quellenbasis:")) + 1);
    const summary = lines.findIndex((line) => line.startsWith("## Das Wichtigste aus diesem Thema"));
    const questions = lines.findIndex((line) => line.startsWith("## Aufgaben zur Selbstüberprüfung"));
    const inputEnd = summary >= 0 ? summary : (questions >= 0 ? questions : lines.length);
    return {
      input: lines.slice(start, inputEnd).join("\n"),
      summary: summary >= 0 ? lines.slice(summary + 1, questions >= 0 ? questions : lines.length).join("\n") : "",
      questions: questions >= 0 ? lines.slice(questions + 1).join("\n") : "",
    };
  }

  function navStatusClass(status) {
    if (statusRank[status] >= statusRank.independent) return "mastered";
    if (statusRank[status] > 0) return "started";
    return "";
  }
  function scoreColor(percent){
    const points=[[194,77,71],[207,155,54],[47,145,98]],score=Math.max(0,Math.min(100,percent));
    const index=score<50?0:1,ratio=index===0?score/50:(score-50)/50;
    return 'rgb('+points[index].map((v,n)=>Math.round(v+(points[index+1][n]-v)*ratio)).join(',')+')';
  }
  function bestQuizScore(id){
    const attempts=currentAttempts(id);return attempts.length?Math.max(...attempts.map(a=>window.PDC_QUIZ.score(id,a.answers).percent)):null;
  }
  function navigationScore(id){
    const attempt=currentAttempts(id).at(-1);
    if(!attempt)return null;
    const result=window.PDC_QUIZ.score(id,attempt.answers);
    return {...result,color:result.percent<50?'#ff7b76':result.percent<75?'#ffd267':'#63dbad'};
  }

  function sourceHtml(lesson) {
    const s=window.PDC_SOURCES?.[lesson.id];
    return s ? t("app_0008",(escapeHtml(s[0])),(escapeHtml(s[1]))):'';
  }

  function renderNavigation(filter = "") {
    const query = filter.trim().toLocaleLowerCase(window.WUE_I18N.language);
    const visible = lessons.filter((lesson) => !query || `${lesson.id} ${topicLabel(lesson)} ${lesson.title} ${lesson.prerequisites || ""} ${lesson.markdown}`.toLocaleLowerCase(window.WUE_I18N.language).includes(query));
    const groups = [
      { key: "core", label: lessons.length>1 ? t("app_0009") : t("app_0010",(window.WUE_PAGE.thema.nummer),(window.WUE_PAGE.thema.kurz)) },
      { key: "exercise", label: t("app_0011") },
    ];
    const navigation = groups.map((group) => {
      const groupLessons = visible.filter((lesson) => (lesson.track || "core") === group.key);
      if (!groupLessons.length) return "";
      const buttons = groupLessons.map((lesson) => {
          const lessonState = state.lessons[lesson.id] || defaultLessonState();
          const score=navigationScore(lesson.id),scoreTitle=score===null?t(statusRank[lessonState.status]>0?'r6_started':'r6_not_started'):t('r71_w07',score.correct,score.total);
          return `<button class="nav-lesson ${group.key === "exercise" ? "exercise" : ""} ${lesson.id === state.currentLesson ? "is-active" : ""}" data-lesson="${lesson.id}" type="button">
            <span class="nav-id">${topicLabel(lesson)}</span>
            <span class="nav-title">${escapeHtml(lesson.shortTitle)}</span>
            <span class="status-dot ${score===null?navStatusClass(lessonState.status):'has-score'+(score.percent===100?' is-perfect':'')}" style="${score===null?'':'--mastery-color:'+score.color}" title="${escapeHtml(scoreTitle)}" aria-hidden="true">${score?.percent===100?'✓':''}</span><span class="sr-only">${escapeHtml(scoreTitle)}</span>
          </button>`;
        }).join("");
      return `<div class="nav-section-label">${group.label}</div>${buttons}`;
    }).join("");
    elements.nav.innerHTML = visible.length
      ? navigation
      : t("app_0012");
    elements.nav.querySelectorAll("[data-lesson]").forEach((button) => {
      button.addEventListener("click", () => state.activeView === "review" ? openReviewLesson(button.dataset.lesson, state.reviewMode === "overview" ? "quiz" : state.reviewMode) : selectLesson(button.dataset.lesson));
    });
  }

  function updateProgress() {
    const available = lessons.filter(lesson=>!lesson.placeholder);
    const lessonStates = available.map((lesson) => state.lessons[lesson.id] || defaultLessonState());
    const begun = lessonStates.filter((item) => statusRank[item.status] > 0).length;
    const mastered = available.filter(lesson=>reviewResult(lesson).level==='ready').length;
    const percent = Math.round((begun / Math.max(lessons.length, 1)) * 100);
    elements.progressLabel.textContent = t("app_0013",(begun),(available.length));
    elements.progressPercent.hidden=true;
    elements.progressTrack.hidden=true;
    elements.masteryCount.textContent = t("app_0014",(mastered));
    elements.openCount.textContent = t("app_0015",(available.length - begun));
    const coreLessons = available.filter((lesson) => (lesson.track || "core") === "core");
    const exerciseLessons = available.filter((lesson) => lesson.track === "exercise");
    const begunIn = (set) => set.filter((lesson) => statusRank[(state.lessons[lesson.id] || defaultLessonState()).status] > 0).length;
    elements.coreProgress.textContent = `${lessons.length>1?t("app_0009"):window.WUE_PAGE.thema.kurz}: ${begunIn(coreLessons)}/${coreLessons.length}`;
    elements.exerciseProgress.hidden = !exerciseLessons.length;
    elements.exerciseProgress.textContent = t("app_0016",(begunIn(exerciseLessons)),(exerciseLessons.length));
  }

  const customCriteria = lesson=>window.WUE_TOPICS[lesson.id].page.selbstcheck;
  function goalKeys(id){return Object.keys(window.WUE_TOPICS[id]?.page.selbstcheck||{});}
  const reviewCriteria = lesson => Object.entries(customCriteria(lesson)||{});
  const confidenceOptions = () => [
    ["unsure", t("r6_confidence_unsure")],
    ["rather_unsure", t("r6_confidence_rather_unsure")],
    ["rather_secure", t("r6_confidence_rather_secure")],
    ["secure", t("r6_confidence_secure")],
  ];
  const confidenceValue = { none: 0, unsure: 0, rather_unsure: 1, rather_secure: 2, secure: 3 };

  function lessonReview(id) {
    const lessonState = state.lessons[id] || (state.lessons[id] = defaultLessonState());
    if (!lessonState.review) lessonState.review = defaultReviewState();
    return lessonState.review;
  }

  // „Bereit“ heißt: selbst eingeschätzt. Was danach hilft, hängt vom letzten Versuch im Wissenstest ab.
  function readyFeedback(id){
    const last=currentAttempts(id).at(-1);if(!last)return 'app_0028';
    const result=window.PDC_QUIZ.score(id,last.answers);
    return result.correct<result.total?'r16_ready_errors':'r16_ready_passed';
  }
  function reviewResult(lesson) {
    const review = lessonReview(lesson.id);
    const levels=state.lessons[lesson.id].goalLevels;
    const values=reviewCriteria(lesson).map(([key])=>levels[key]||'none');
    const checked = values.filter(value=>confidenceValue[value]>=2).length;
    const assessed = values.some(value=>value!=='none') || review.repeat;
    const score = values.length?Math.round(values.reduce((sum,value)=>sum+confidenceValue[value],0)/values.length/3*100):0;
    const level = !assessed ? "open" : review.repeat ? "repeat" : values.length&&checked===values.length ? "ready" : checked>=values.length/2 ? "steady" : "repeat";
    const feedback = !assessed
      ? t("app_0026")
      : review.repeat
        ? t("app_0027")
        : level === "ready"
          ? t(readyFeedback(lesson.id))
          : level === "steady"
            ? t("app_0029")
            : t("app_0030");
    return { review, checked, assessed, score, level, feedback };
  }

  function reviewFormHtml(lesson, scope = "lesson") {
    const result = reviewResult(lesson);
    const displayId = topicLabel(lesson);
    const criteria = reviewCriteria(lesson).map(([key,label])=>`
      <fieldset class="goal-level" data-goal="${escapeHtml(key)}">
        <legend>${escapeHtml(label)}</legend>
        <div class="confidence-grid" role="radiogroup" aria-label="${escapeHtml(t('goal_confidence_label'))}">
          ${confidenceOptions().map(([value,text])=>`<label class="confidence-option"><input type="radio" name="goal-${scope}-${lesson.id}-${escapeHtml(key)}" value="${value}" data-review-lesson="${lesson.id}" data-goal-level="${escapeHtml(key)}" ${state.lessons[lesson.id].goalLevels[key]===value?'checked':''}><span>${escapeHtml(text)}</span></label>`).join('')}
        </div>
      </fieldset>`).join('');
    const confidence = '';
    const last=currentAttempts(lesson.id).at(-1);
    const comparison=`<div class="confidence-comparison"><p>${escapeHtml(last?t('r6_confidence_comparison',result.checked,window.PDC_QUIZ.score(lesson.id,last.answers).correct,window.PDC_QUIZ.bank[lesson.id].length,reviewCriteria(lesson).length):t('r7_confidence_only',result.checked,reviewCriteria(lesson).length))}</p>${last?`<p class="confidence-comparison-hint">${escapeHtml(t('r6_confidence_comparison_hint'))}</p>`:''}</div>`;
    return t("app_0037",(result.level),(lesson.id),(lesson.track === "exercise" ? "exercise" : ""),(displayId),(escapeHtml(lesson.shortTitle)),(result.assessed ? t("r7_assessed") : t("app_0035")),(criteria),(confidence),(lesson.id),(result.review.repeat ? "checked" : ""),(lesson.id),(escapeHtml(result.review.feedback)),(result.level),(escapeHtml(result.feedback)),(scope === "dashboard" ? t("app_0036",(lesson.id)) : "")).replace('</article>',`${comparison}</article>`).replace('class="score-badge"',`class="score-badge" style="${result.assessed?'--score-color:'+scoreColor(result.score):''}"`);
  }

  function averageScore(set, onlyAssessed = false) {
    const results = set.map(reviewResult).filter((result) => !onlyAssessed || result.assessed);
    if (!results.length) return 0;
    return Math.round(results.reduce((sum, result) => sum + result.score, 0) / results.length);
  }

  function renderReviewDashboard() {
    const results = lessons.map((lesson) => ({ lesson, ...reviewResult(lesson) }));
    const assessed = results.filter((item) => item.assessed);
    const readiness = assessed.length ? Math.round(assessed.reduce((sum, item) => sum + item.score, 0) / assessed.length) : 0;
    const quality = assessed.length ? Math.round(assessed.reduce((sum, item) => sum + item.score, 0) / assessed.length) : 0;
    const core = lessons.filter((lesson) => (lesson.track || "core") === "core");
    const exercises = lessons.filter((lesson) => lesson.track === "exercise");
    elements.readinessValue.textContent = `${readiness} %`;
    elements.readinessRing.style.setProperty("--score", `${readiness * 3.6}deg`);
    elements.readinessText.textContent = !assessed.length ? t("app_0038") : t("app_0039");
    elements.assessedStat.textContent = `${assessed.length} / ${lessons.length}`;
    elements.assessedDetail.textContent = assessed.length ? t("app_0041",(lessons.length - assessed.length),(lessons.length - assessed.length===1?t("app_0040"):t("app_0009"))) : t("app_0042");
    elements.qualityStat.textContent = `${quality} %`;
    elements.coreReviewStat.textContent = core.some(l=>reviewResult(l).assessed) ? `${averageScore(core,true)} %` : t("app_0035");
    elements.exerciseReviewStat.textContent = exercises.some(l=>reviewResult(l).assessed) ? `${averageScore(exercises,true)} %` : t("app_0035");

    const focus = results.find((item) => item.review.repeat)
      || results.filter((item) => item.assessed && item.score < 80).sort((a, b) => a.score - b.score)[0]
      || results.find((item) => !item.assessed);
    elements.nextFocusStat.textContent = focus ? (topicLabel(focus.lesson)) : t("app_0043");
    elements.nextFocusDetail.textContent = focus ? (focus.review.repeat ? t("app_0044") : focus.assessed ? t("app_0045",(focus.score)) : t("app_0046")) : t("app_0047");

    const distribution = {
      ready: assessed.filter((item) => item.level === "ready").length,
      steady: assessed.filter((item) => item.level === "steady").length,
      repeat: assessed.filter((item) => item.level === "repeat").length,
      open: results.filter((item) => !item.assessed).length,
    };
    elements.reviewDistribution.innerHTML = t("app_0048",(distribution.ready),(distribution.steady),(distribution.repeat),(distribution.open));
    elements.reviewBars.innerHTML = results.map((item) => t("app_0049",(item.lesson.id),(topicLabel(item.lesson)),(topicLabel(item.lesson)),(item.level),(item.score),(item.assessed ? `${item.score} %` : t("app_0035")))).join("");
    elements.reviewList.innerHTML = lessons.map(lesson => t("app_0050",(lesson.id),(escapeHtml(topicLabel(lesson))),(escapeHtml(lesson.shortTitle)))).join("");
    renderQuizDashboard();
  }

  function quizState(id) {
    const item = state.lessons[id];
    if (item.quiz?.bankVersion !== window.PDC_QUIZ.versionFor(id)) item.quiz = window.PDC_QUIZ.normalize(id, item.quiz);
    return item.quiz;
  }

  function currentAttempts(id) {
    return quizState(id).attempts.filter(a => a.bankVersion === window.PDC_QUIZ.versionFor(id));
  }

  function quizImage(question) {
    if(!question.bild)return '';
    return window.WUE_I18N.fallback(question)+`<img class="quiz-sketch" src="${escapeHtml(window.WUE_BUNDLE?.assets?.[question.bild.src]||question.bild.src)}" alt="${escapeHtml(question.bild.alt)}">`;
  }

  function sourceTarget(id, topicId=window.WUE_ACTIVE_TOPIC) {
    const topic=window.WUE_TOPICS[topicId];if(!topic)return null;
    if(topic.handout.referenceAliases?.[id])return {topicId,kind:'practice',label:t('reference_'+topic.handout.referenceAliases[id])};
    for(const section of [topic.handout.overview,...topic.handout.sections]){
      const block=section.blocks.find(item=>item.id===id);if(!block)continue;
      const ownHeading=block.markdown.match(/^#{1,4}\s+(.+)$/m)?.[1];
      const heading=ownHeading||(section.id==='kernaussagen'?section.title:block.markdown.match(/(?:^|\n)>?\s*\*\*([^*]+)\*\*/)?.[1]||section.title);
      return {topicId,kind:block.reiter||['problem','copilot','ergebnisse'].includes(section.id)?'practice':'learn',label:plainMarkdown(heading).replace(/:\s*$/,'')};
    }
    for(const simulation of topic.simulations){
      const experiment=simulation.experiments?.find(item=>item.id===id);
      if(experiment)return {topicId,kind:'practice',model:simulation.model,label:plainMarkdown(experiment.markdown.match(/^#{1,4}\s+(.+)$/m)?.[1]||simulation.shortName)};
      const part=simulation.mathParts?.find(item=>item.id===id);
      if(part)return {topicId,kind:'practice',model:simulation.model,label:plainMarkdown(part.markdown.match(/^#{1,4}\s+(.+)$/m)?.[1]||simulation.shortName)};
    }
    return null;
  }
  function sourceLink(id,topicId=window.WUE_ACTIVE_TOPIC) {
    const target=sourceTarget(id,topicId);if(!target)return '';
    return `<a class="review-source-link" href="${topicHash(topicId)}/${escapeHtml(id)}" data-source-target="${escapeHtml(id)}" data-source-topic="${escapeHtml(topicId)}">${quizInline(target.label)}</a>`;
  }
  function explanation(question,index){
    let value=question.why[index].replace(/^(?:Richtig|Falsch|Correct|Incorrect)\.\s*/i,'');
    if(question.nachlesen?.length)value=value.replace(/(?:^|\s)(?:Nachlesen|Further reading):[\s\S]*$/i,'').trim();
    return quizInline(value);
  }
  function quizFeedback(question,selected,index,topicId){
    const correct=selected===question.correct;
    const links=(question.nachlesen||[]).map(id=>sourceLink(id,topicId)).filter(Boolean).join(' · ');
    return `<article id="${question.id}" data-content-id="${question.id}" class="quiz-result r6-quiz-feedback ${correct?'correct':'incorrect'}"><header class="quiz-feedback-head"><h3>${index+1}. ${quizInline(question.text)}</h3><strong class="quiz-verdict" role="status"><span aria-hidden="true">${correct?'✓':'×'}</span> ${t(correct?'quiz_correct':'quiz_incorrect')}</strong></header><div class="quiz-result-body">${quizImage(question)}<p class="answer-own">${correct?'<span aria-hidden="true">✓</span> ':''}<strong>${t('r6_your_answer')}</strong> ${quizInline(question.options[selected])}</p><p>${explanation(question,selected)}</p>${correct?'':`<p class="answer-correct"><strong>${t('r6_correct_answer')}</strong> ${quizInline(question.options[question.correct])}</p><p>${explanation(question,question.correct)}</p>`}${links?`<nav class="quiz-source-links" aria-label="${t('r6_read_more')}">${links}</nav>`:''}<details class="quiz-all-options"><summary>${t('r6_all_options')}</summary>${question.options.map((option,j)=>`<p><strong>${quizInline(option)}</strong><br>${explanation(question,j)}</p>`).join('')}</details></div></article>`;
  }
  function quizHtml(lesson) {
    if (!window.PDC_QUIZ.bank[lesson.id]?.length) return window.WUE_TOPIC.quizPlaceholder();
    const quiz=quizState(lesson.id),questions=window.PDC_QUIZ.bank[lesson.id];
    const result=quiz.submitted&&window.PDC_QUIZ.valid(lesson.id,quiz.draft)?window.PDC_QUIZ.score(lesson.id,quiz.draft):null;
    const answered=quiz.draft.filter(Number.isInteger).length,i=quiz.cursor,q=questions[i],immediate=quiz.feedbackMode==='immediate';
    const visibleFeedback=Boolean(result||quiz.checked[i]);
    const firstUnchecked=quiz.checked.findIndex(value=>!value),modeLocked=quiz.submitted;
    const historyHtml=t('app_0054',quiz.attempts.length,quiz.attempts.length?[...quiz.attempts].reverse().map(a=>{
      const r=window.PDC_QUIZ.score(lesson.id,a.answers,a.bankVersion);
      return t('app_0052',escapeHtml(new Date(a.date).toLocaleString(window.WUE_I18N.locale)),r.correct,r.total,r.percent,t(a.feedbackMode==='immediate'?'r6_mode_immediate':'r6_mode_delayed'));
    }).join(''):t('app_0053'));
    const olderAttempts=quiz.archive?.reduce((sum,item)=>sum+(item.attempts?.length||0),0)||0;
    const olderHistory=olderAttempts?`<p class="quiz-older-history">${earlierAttemptsText(olderAttempts)}</p>`:'';
    const steps=questions.map((item,n)=>{
      const saved=Number.isInteger(quiz.draft[n]),graded=Boolean(result||quiz.checked[n]),correct=graded&&quiz.draft[n]===item.correct;
      const status=graded?t(correct?'quiz_correct':'quiz_incorrect'):t(saved?'app_0061':'app_0062');
      const disabled=false;
      const css=(n===i?'is-active ':'')+(saved?'is-answered ':'')+(graded?(correct?'is-correct':'is-incorrect'):'');
      return t('app_0063',n,css,'',`${n===i?'aria-current="step"':''} ${disabled?'disabled':''}`,n+1,graded?t('quiz_result_suffix',status):status,n+1,graded?`<span aria-hidden="true"> ${correct?'✓':'×'}</span>`:'');
    }).join('');
    let actions;
    if(result)actions=`<button class="ghost-button" type="button" data-quiz-action="retry">${t('quiz_retry')}</button><button class="primary-button" type="button" data-review-mode="self">${t('quiz_selfcheck')}</button>`;
    else{
      const previousDisabled=i===0;
      actions=`<button class="ghost-button" type="button" data-quiz-step="${i-1}" ${previousDisabled?'disabled':''}>${t('quiz_previous')}</button>`;
      if(immediate&&!quiz.checked[i])actions+=`<button class="primary-button" type="button" data-quiz-action="check" ${Number.isInteger(quiz.draft[i])?'':'disabled'}>${t('r6_check_answer')}</button>`;
      else if(immediate&&firstUnchecked>=0&&(i===questions.length-1||i+1>firstUnchecked&&!Number.isInteger(quiz.draft[i+1])))actions+=t('app_0069',firstUnchecked);
      else if(i<questions.length-1)actions+=t('app_0069',i+1);
      else actions+=t('app_0070');
    }
    const content=visibleFeedback?`<div class="quiz-results">${quizFeedback(q,quiz.draft[i],i,lesson.id)}</div>`:`<p class="question-kind">${t('quiz_question_count',i+1,questions.length)} · ${escapeHtml(q.kind||t('app_0064'))}</p><fieldset class="quiz-question" id="${q.id}" data-content-id="${q.id}"><legend>${window.WUE_I18N.fallback(q)+quizInline(q.text)}</legend><div class="quiz-question-layout"><div class="quiz-options">${q.options.map((option,j)=>`<label class="quiz-option ${quiz.draft[i]===j?'is-selected':''}"><input type="radio" name="quiz-${q.id}" data-quiz-index="${i}" value="${j}" ${quiz.draft[i]===j?'checked':''}><span>${quizInline(option)}</span></label>`).join('')}</div>${q.bild?`<aside class="quiz-sketch-panel">${quizImage(q)}</aside>`:''}</div></fieldset>`;
    const count=result?t('quiz_result_count',result.correct,result.total):t('quiz_answered_count',answered,questions.length);
    const message=result?'':visibleFeedback?t('r6_answer_locked'):immediate?t('r6_select_then_check'):answered===questions.length?t('app_0065'):t('app_0068',questions.length-answered,questions.length-answered===1?t('app_0066'):t('app_0067'));
    const modes=`<fieldset class="quiz-feedback-mode"><legend>${t('r6_feedback')}</legend><div role="group" aria-label="${t('r6_feedback')}">${['immediate','delayed'].map(mode=>`<button type="button" class="quiz-mode-button" data-quiz-feedback-mode="${mode}" aria-pressed="${quiz.feedbackMode===mode}" ${modeLocked?'disabled':''} title="${modeLocked?t('r6_mode_locked'):t('r6_mode_'+mode)}">${t('r6_mode_'+mode)}</button>`).join('')}</div>${result?'':`<button class="ghost-button quiz-reset-button" type="button" data-quiz-action="reset" ${answered?'':'disabled'}>${t('r61_quiz_reset')}</button>`}</fieldset>`;
    const lead=result?(result.correct===result.total?'r16_quiz_lead_all':'r16_quiz_lead_wrong'):immediate?'r6_quiz_lead_immediate':quiz.checked.some(Boolean)?'r61_quiz_lead_mixed':'quiz_lead';
    return `<section class="knowledge-check" aria-label="${t('quiz_title')} ${topicLabel(lesson)}"><div class="quiz-intro"><div><div class="eyebrow">${topicLabel(lesson)}</div><h2>${t('quiz_title')}</h2></div><span class="quiz-count" role="status">${count}</span></div><p class="quiz-lead">${t(lead)}</p>${modes}<div class="quiz-navigation"><nav class="quiz-steps" aria-label="${t('quiz_step_nav')}">${steps}</nav><div class="quiz-actions">${actions}</div></div><div class="quiz-current">${content}</div>${message?`<p class="quiz-status" role="status">${message}</p>`:''}${historyHtml}${olderHistory}</section>`;
  }

  const pageText=(key,fallback)=>{
    const value=window.WUE_PAGE.texte?.[key];
    return !value||value==='Inhalt folgt.'||/^Content (?:to follow|follows)\.$/.test(value)?fallback:value;
  };
  function applicationState(lessonId,taskId) {
    const answers=state.lessons[lessonId].application;
    return answers[taskId]||(answers[taskId]={answer:'',checks:[],firstViewedAt:null,firstTypedAt:null,revealed:false});
  }
  function applicationCanReveal(answer) { return Boolean(answer.trim()); }
  function configureTransferCards(lesson,{recordViewed=true}={}){
    let changed=false;
    elements.reviewTransferView.querySelectorAll('[data-application-task]').forEach(card=>{
      const saved=applicationState(lesson.id,card.dataset.applicationTask);
      if(!saved.firstViewedAt&&recordViewed){saved.firstViewedAt=new Date().toISOString();changed=true;}
      card.dataset.applicationTopic=lesson.id;
      card.querySelector('.application-solution').hidden=!saved.revealed;
      const copy=card.querySelector('[data-application-copy]'),hint=card.querySelector('.application-ki-hint');
      card.querySelector('.application-solution').before(copy,hint);
      copy.hidden=!applicationCanReveal(saved.answer)||!window.WUE_AI_TEMPLATES.anwenden;
      if(copy.hidden)hint.hidden=true;
      card.querySelectorAll('[aria-controls]').forEach(button=>button.setAttribute('aria-expanded',String(saved.revealed)));
      card.querySelector('[data-application-reveal]').classList.toggle('is-empty',!applicationCanReveal(saved.answer));
    });
    if(changed)saveState();
  }
  function setApplicationSolution(card, visible) {
    const topicId=card.dataset.applicationTopic||state.reviewLesson;
    applicationState(topicId,card.dataset.applicationTask).revealed=Boolean(visible);saveState();
    updateApplicationReset(topicId);
    card.querySelector('.application-solution').hidden = !visible;
    card.querySelectorAll('[aria-controls]').forEach(button=>button.setAttribute('aria-expanded',String(visible)));
    if (!visible) {
      const reveal = card.querySelector('[data-application-reveal]');
      reveal.focus({preventScroll:true});
    }
  }
  function transferHtml(lesson) {
    const tasks=window.PDC_TRANSFER?.[lesson.id]?.aufgaben||[];
    return `<p class="application-intro">${escapeHtml(pageText('anwenden_hinweis',t("app_0072")))}</p><button class="ghost-button application-reset-button" type="button" data-application-reset ${applicationHasContent(lesson.id)?'':'disabled'}>${t('r8_application_reset')}</button>${tasks.map(task=>{
      const saved=applicationState(lesson.id,task.id);
      return t("app_0075",(task.id),(task.id),(task.id),(window.WUE_I18N.fallback(task)+escapeHtml(task.titel)),(renderMarkdown(task.text)+quizImage(task)),(task.denkanstoss?t("app_0073",(renderMarkdown(task.denkanstoss))):''),(task.id),(task.id),(task.id),(escapeHtml(saved.answer)),(task.id),(task.id),(applicationCanReveal(saved.answer)?'':'is-empty'),(task.id),(task.id),(task.id),(renderMarkdown(task.musterantwort)),(task.checkliste.map((point,i)=>`<li><label><input type="checkbox" data-application-check="${task.id}" data-check-index="${i}" ${saved.checks[i]?'checked':''}><span>${quizInline(point)}</span></label></li>`).join('')),(task.id),(task.id),(task.id),(escapeHtml(pageText('anwenden_knopf_ki',t("app_0074")))));
    }).join('')}`;
  }
  function applicationHasContent(topicId){
    return Object.values(state.lessons[topicId].application).some(saved=>saved.answer.length||saved.checks.some(Boolean)||saved.revealed);
  }
  function updateApplicationReset(topicId){
    const button=elements.reviewTransferView.querySelector('[data-application-reset]');
    if(button)button.disabled=!applicationHasContent(topicId);
  }
  function confirmResetDialog({name,title,body,cancel,confirm,origin=document.activeElement,onConfirm}){
    if(document.querySelector('.quiz-reset-dialog'))return;
    const dialog=document.createElement('dialog');
    dialog.className=`quiz-reset-dialog ${name}-reset-dialog`;
    dialog.setAttribute('aria-labelledby',`${name}-reset-title`);
    dialog.setAttribute('aria-describedby',`${name}-reset-description`);
    dialog.innerHTML=`<h2 id="${name}-reset-title">${escapeHtml(title)}</h2><p id="${name}-reset-description">${escapeHtml(body)}</p><form method="dialog" class="quiz-reset-actions"><button class="ghost-button" type="submit" value="cancel" autofocus>${escapeHtml(cancel)}</button><button class="primary-button" type="submit" value="reset">${escapeHtml(confirm)}</button></form>`;
    dialog.addEventListener('close',()=>{
      const confirmed=dialog.returnValue==='reset';dialog.remove();
      if(confirmed)onConfirm();
      else if(origin?.isConnected)origin.focus({preventScroll:true});
    },{once:true});
    document.body.appendChild(dialog);dialog.showModal();
  }
  function confirmApplicationReset(lesson){
    if(!applicationHasContent(lesson.id))return;
    confirmResetDialog({name:'application',title:t('r8_application_title'),body:t('r8_application_body'),cancel:t('r8_application_cancel'),confirm:t('r8_application_confirm'),onConfirm(){
      for(const taskId of Object.keys(state.lessons[lesson.id].application)){
        state.lessons[lesson.id].application[taskId]={answer:'',checks:[],revealed:false,firstViewedAt:null,firstTypedAt:null};
      }
      if(state.activeView==='review'&&state.reviewMode==='transfer'&&state.reviewLesson===lesson.id){
        elements.reviewTransferView.innerHTML=transferHtml(lesson);
        configureTransferCards(lesson,{recordViewed:false});
        const heading=elements.reviewTransferView.querySelector('[data-application-task] h2');
        if(heading){heading.setAttribute('tabindex','-1');heading.focus();}
      }
      saveState(t('r8_application_saved'));updateProgress();renderNavigation(elements.search.value);
    }});
  }
  function plainMarkdown(markdown) {
    const formulas=[];
    return String(markdown).replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g,formula=>`@@FORMULA${formulas.push(formula)-1}@@`)
      .replace(/!\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1')
      .replace(/^\s*[#>]\s*/gm,'').replace(/\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g,(_,bold,italic,code)=>bold||italic||code)
      .replace(/@@FORMULA(\d+)@@/g,(_,i)=>formulas[Number(i)]);
  }
  function aiPrompt(name,values) {
    return (window.WUE_AI_TEMPLATES[name]||'').replace(/\{\{([a-z_]+)\}\}/g,(_,key)=>values[key]??'');
  }

  function reviewLesson() { return lessons.find(l=>l.id===state.reviewLesson) || lessons[0]; }

  function renderReviewWorkspace() {
    const overview = state.reviewMode === 'overview', lesson = reviewLesson();
    window.WUE_TOPIC.use(lesson.id);
    if (!overview && state.reviewMode === 'transfer' && !window.PDC_TRANSFER[lesson.id]) state.reviewMode = 'self';
    elements.reviewOverview.hidden = !overview;
    elements.reviewWorkspace.hidden = overview;
    elements.currentId.textContent = topicLabel(lesson);
    elements.currentShortTitle.textContent = overview ? lesson.shortTitle : t("app_0078",(lesson.shortTitle));
    if (overview) { renderReviewDashboard(); renderNavigation(elements.search.value); return; }
    for (const mode of ['quiz','transfer','self']) {
      const active = mode === state.reviewMode;
      const tab = document.querySelector(`#review-tab-${mode}`);
      tab.setAttribute('aria-selected',String(active));
      tab.classList.toggle('is-active',active);
      document.querySelector(`#review-${mode}-view`).hidden = !active;
    }
    if (state.reviewMode === 'quiz') {
      if(elements.reviewQuizView.dataset.quizLesson!==lesson.id||!quizState(lesson.id).submitted)elements.reviewQuizView.style.minHeight='';
      elements.reviewQuizView.dataset.quizLesson=lesson.id;
      elements.reviewQuizView.innerHTML = quizHtml(lesson);
    }
    if (state.reviewMode === 'transfer') {
      elements.reviewTransferView.innerHTML = lesson.placeholder || !window.PDC_TRANSFER[lesson.id]?.aufgaben?.length ? t("app_0080") : transferHtml(lesson);
      configureTransferCards(lesson);
    }
    if (state.reviewMode === 'self') elements.reviewSelfView.innerHTML = lesson.placeholder ? t("app_0080") : t("app_0081",(reviewFormHtml(lesson,'workspace')));
    renderNavigation(elements.search.value);
  }

  // Schließt das Menü schmaler Fenster. Lag der Fokus darin, geht er zurück an den Menüknopf.
  function closeMenu(){
    const inside=elements.sidebar.classList.contains('is-open')&&elements.sidebar.contains(document.activeElement);
    elements.sidebar.classList.remove('is-open');elements.menuButton.setAttribute('aria-expanded','false');
    if(inside)elements.menuButton.focus({preventScroll:true});
  }

  function openReviewLesson(id, mode='quiz') {
    if (!lessons.some(l=>l.id===id)) return;
    setActiveTopic(id);
    state.reviewMode=['quiz','transfer','self'].includes(mode)?mode:'quiz';
    setAppView('review');
    closeMenu();
    document.querySelector(`#review-${state.reviewMode}-view`).focus({preventScroll:true});
  }

  function nextPractice() {
    const eligible=lessons.filter(l=>window.PDC_QUIZ.bank[l.id]?.length);
    const repeated = eligible.find(l => lessonReview(l.id).repeat);
    if (repeated) return { lesson: repeated, reason: t("app_0082") };
    const missed = eligible.find(l => {
      const attempt = currentAttempts(l.id).at(-1);
      return attempt && window.PDC_QUIZ.score(l.id, attempt.answers).percent < 100;
    });
    if (missed) return { lesson: missed, reason: t("app_0083") };
    const untested = eligible.find(l => !currentAttempts(l.id).length);
    if (untested) return { lesson: untested, reason: t("app_0084") };
    return { lesson: lessons[0], reason: t("app_0085"), self: true };
  }

  function earlierAttemptsText(count){
    return t(count===1?'app_0100_one':'app_0100_many',count);
  }
  function attemptStatisticsHtml(markup,count){
    return count===1?markup.replace('1 current attempts.','1 current attempt.').replace('1 aktuelle Versuche.','1 aktueller Versuch.'):markup;
  }
  function renderQuizDashboard() {
    const box = document.querySelector('#quiz-dashboard');
    if (!box) return;
    if (!Object.keys(window.PDC_QUIZ.bank).length) {
      const lesson = lessons[0];
      box.innerHTML = t("app_0086",(escapeHtml(lesson.shortTitle)),(lesson.id),(lesson.id));
      return;
    }
    const stats = window.PDC_QUIZ.stats(state.lessons), next = nextPractice();
    const groups = [
      [t("app_0087"), lessons.filter(l => l.track !== 'exercise')],
      [t("app_0088"), lessons.filter(l => l.track === 'exercise')]
    ];
    const rows = group => group.map(l => {
      const attempts = currentAttempts(l.id), last = attempts.at(-1);
      const result = last ? window.PDC_QUIZ.score(l.id, last.answers) : null;
      const repeat = lessonReview(l.id).repeat;
      const row = t("app_0094",(l.track === 'exercise' ? 'exercise' : ''),(escapeHtml(topicLabel(l))),(escapeHtml(l.shortTitle)),(repeat ? t("app_0089") : last ? `${attempts.length} ${attempts.length === 1 ? t("app_0090") : t("app_0091")}` : t("app_0092",(window.PDC_QUIZ.bank[l.id]?.length || 0))),(result ? 'has-result' : ''),(result ? t("app_0093",(result.correct),(result.total)) : '—'),(l.id),(escapeHtml(topicLabel(l))),(escapeHtml(l.shortTitle)));
      return window.PDC_QUIZ.bank[l.id]?.length ? row : row.replace(/<button class="topic-practice"[\s\S]*?<\/button>/, `<span class="topic-in-work">${escapeHtml(t('r6_topic_in_work'))}</span>`);
    }).join('');
    box.innerHTML = attemptStatisticsHtml(t("app_0101",(stats.covered),(stats.total),(stats.total - stats.covered),(stats.latest === null ? '—' : stats.latest + ' %'),(stats.latest === null ? t("app_0095") : t("app_0096")),(escapeHtml(topicLabel(next.lesson))),(escapeHtml(next.lesson.shortTitle)),(escapeHtml(next.reason)),(next.lesson.id),(next.self ? 'data-open-review-mode="self"' : ''),(next.self ? t("app_0097") : t("app_0098")),(groups.filter(([,group])=>group.length).map(([title,group])=>`<section class="review-topic-group"><header><h2>${title}</h2><span>${group.length} ${group.length===1?t("app_0040"):t("app_0009")}</span></header><ul>${rows(group)}</ul></section>`).join('')),(stats.first === null ? t("app_0099") : stats.first + ' %'),(stats.attempts),(stats.legacyAttempts ? earlierAttemptsText(stats.legacyAttempts) : "")),stats.attempts);
  }

  function handleQuiz(event) {
    const target=event.target, lesson=reviewLesson(), id=lesson.id, quiz=quizState(id);
    if (event.type==='input' && target.hasAttribute('data-quiz-index')) {
      if (quiz.submitted) return;
      const index=Number(target.dataset.quizIndex), value=Number(target.value);
      if (!Number.isInteger(index)||index<0||index>=quiz.draft.length||!Number.isInteger(value)||value<0||value>3||quiz.checked[index]) return;
      quiz.draft[index]=value;
      markStarted(id);
      saveState(t('app_0102'));
      elements.reviewQuizView.innerHTML=quizHtml(lesson);
      elements.reviewQuizView.querySelector(`[data-quiz-index="${index}"][value="${value}"]`)?.focus({preventScroll:true});
      return;
    }
    if (event.type!=='click') return;
    const mode=target.closest('[data-quiz-feedback-mode]');
    if(mode){
      if(quiz.submitted||!['immediate','delayed'].includes(mode.dataset.quizFeedbackMode))return;
      quiz.feedbackMode=mode.dataset.quizFeedbackMode;saveState();
      elements.reviewQuizView.innerHTML=quizHtml(lesson);
      elements.reviewQuizView.querySelector(`[data-quiz-feedback-mode="${quiz.feedbackMode}"]`)?.focus({preventScroll:true});
      return;
    }
    const step=target.closest('[data-quiz-step]');
    if (step) {
      const index=Number(step.dataset.quizStep),firstUnchecked=quiz.checked.findIndex(value=>!value);
      if (!Number.isInteger(index)||index<0||index>=window.PDC_QUIZ.bank[id].length) return;
      quiz.cursor=index;
      saveState(t('app_0103'));
      elements.reviewQuizView.innerHTML=quizHtml(lesson);
      revealQuizQuestion();focusQuizContent();
      return;
    }
    const button=target.closest('[data-quiz-action]');
    if (!button) return;
    const action=button.dataset.quizAction;
    if(action==='reset'){
      if(!quiz.submitted&&quiz.draft.some(Number.isInteger))confirmQuizReset(lesson);
      return;
    }else if(action==='retry'){
      resetQuizAttempt(id);
    }else if(action==='check'){
      if(quiz.submitted||quiz.feedbackMode!=='immediate'||quiz.checked[quiz.cursor]||!Number.isInteger(quiz.draft[quiz.cursor]))return;
      quiz.checked[quiz.cursor]=true;
    }else if(action==='submit'){
      if(quiz.submitted)return;
      if(!window.PDC_QUIZ.valid(id,quiz.draft)||quiz.feedbackMode==='immediate'&&quiz.checked.some(value=>!value)){
        quiz.cursor=quiz.draft.findIndex((answer,i)=>!Number.isInteger(answer)||quiz.feedbackMode==='immediate'&&!quiz.checked[i]);
        elements.reviewQuizView.innerHTML=quizHtml(lesson);
        elements.reviewQuizView.querySelector('.quiz-status').textContent=t('app_0104');
        elements.reviewQuizView.focus({preventScroll:true});saveState(t('app_0105'));return;
      }
      elements.reviewQuizView.style.minHeight=Math.ceil(elements.reviewQuizView.getBoundingClientRect().height)+'px';
      quiz.submitted=true;
      const firstWrong=quiz.draft.findIndex((answer,i)=>answer!==window.PDC_QUIZ.bank[id][i].correct);if(firstWrong>=0)quiz.cursor=firstWrong;
      quiz.attempts.push({bankVersion:window.PDC_QUIZ.versionFor(id),date:new Date().toISOString(),answers:[...quiz.draft],feedbackMode:quiz.feedbackMode});
    }else return;
    saveState(t('app_0106'));renderNavigation();
    elements.reviewQuizView.innerHTML=quizHtml(lesson);elements.reviewQuizView.focus({preventScroll:true});
    if(action==='retry'||action==='submit')scrollWorkspaceToTop();else{revealQuizQuestion();focusQuizContent();}
  }
  function resetQuizAttempt(id){
    const quiz=quizState(id);
    quiz.draft=window.PDC_QUIZ.bank[id].map(()=>null);
    quiz.checked=quiz.draft.map(()=>false);
    quiz.submitted=false;quiz.cursor=0;
    elements.reviewQuizView.style.minHeight='';
  }
  function confirmQuizReset(lesson){
    if(document.querySelector('.quiz-reset-dialog'))return;
    const origin=document.activeElement,dialog=document.createElement('dialog');
    dialog.className='quiz-reset-dialog';
    dialog.setAttribute('aria-labelledby','quiz-reset-title');
    dialog.setAttribute('aria-describedby','quiz-reset-description');
    dialog.innerHTML=`<h2 id="quiz-reset-title">${t('r61_quiz_reset_title')}</h2><p id="quiz-reset-description">${t('r61_quiz_reset_body')}</p><form method="dialog" class="quiz-reset-actions"><button class="ghost-button" type="submit" value="cancel" autofocus>${t('r61_quiz_reset_cancel')}</button><button class="primary-button" type="submit" value="reset">${t('r61_quiz_reset_confirm')}</button></form>`;
    dialog.addEventListener('close',()=>{
      const confirmed=dialog.returnValue==='reset';dialog.remove();
      if(!confirmed){if(origin?.isConnected)origin.focus({preventScroll:true});return;}
      resetQuizAttempt(lesson.id);saveState(t('r61_quiz_reset_saved'));renderNavigation();
      if(state.activeView==='review'&&state.reviewMode==='quiz'&&state.reviewLesson===lesson.id){
        elements.reviewQuizView.innerHTML=quizHtml(lesson);
        elements.reviewQuizView.querySelector('[data-quiz-index="0"]')?.focus({preventScroll:true});
        scrollWorkspaceToTop();
      }
    },{once:true});
    document.body.appendChild(dialog);dialog.showModal();
  }
  function focusQuizContent(){
    const target=elements.reviewQuizView.querySelector('.quiz-verdict,fieldset.quiz-question')||elements.reviewQuizView;
    if(target!==elements.reviewQuizView)target.tabIndex=-1;
    target.focus({preventScroll:true});
  }
  function revealQuizQuestion(){
    const nav=elements.reviewQuizView.querySelector('.quiz-navigation'),body=elements.reviewQuizView.querySelector('.quiz-current');
    if(!nav||!body||getComputedStyle(nav).position!=='sticky')return;
    const content=body.firstElementChild;
    const covered=content.getBoundingClientRect().top-nav.getBoundingClientRect().bottom-8;
    if(covered<0)elements.scrollArea.scrollTop+=covered;
  }

  function handleTransferInput(event) {
    const target=event.target;
    if(target.dataset.applicationAnswer){
      const answer=applicationState(reviewLesson().id,target.dataset.applicationAnswer);
      answer.answer=target.value;
      if(target.value.length&&!answer.firstTypedAt)answer.firstTypedAt=new Date().toISOString();
      const card=target.closest('[data-application-task]');
      card.querySelector('[data-application-reveal]').classList.toggle('is-empty',!applicationCanReveal(answer.answer));
      card.querySelector('[data-application-copy]').hidden=!applicationCanReveal(answer.answer)||!window.WUE_AI_TEMPLATES.anwenden;
      if(!applicationCanReveal(answer.answer))card.querySelector('.application-ki-hint').hidden=true;
      saveState(t("app_0107"));
      updateApplicationReset(reviewLesson().id);
    } else if(target.dataset.applicationCheck){
      applicationState(reviewLesson().id,target.dataset.applicationCheck).checks[Number(target.dataset.checkIndex)]=target.checked;
      saveState(t("app_0108"));
      updateApplicationReset(reviewLesson().id);
    }
  }

  function scrollWorkspaceToTop() {
    const area=elements.scrollArea;
    if(typeof area.scrollTo==="function")area.scrollTo({top:0,behavior:"auto"});else area.scrollTop=0;
  }
  function topicHash(id){
    const lesson=lessons.find(item=>item.id===id);
    return lesson?`#topic-${String(lesson.number).padStart(2,'0')}`:'#topic-01';
  }
  function routeTopic(value){
    const canonical=value?.match(/^topic-(\d+)$/i);
    return canonical?lessons.find(item=>item.number===Number(canonical[1]))?.id:lessons.find(item=>item.id===(/^T01$/i.test(value||'')?'C01':value?.toUpperCase()))?.id;
  }
  // R7-07: UI navigation writes history; rendering and history traversal do not.
  function currentViewRoute(){
    if(state.activeView==='review'&&state.reviewMode==='overview')return '#review';
    if(state.activeView==='review')return `#review/${topicHash(state.currentLesson).slice(1)}/${state.reviewMode}`;
    return topicHash(state.currentLesson)+(elements.practiceView.hidden?'':`/simulation/${window.WUE_TOPIC.model()}`);
  }
  function writeRoute(url,mode='push'){
    if(mode==='none')return;
    if(mode==='push'&&location.hash===url)return;
    history[mode==='push'?'pushState':'replaceState'](null,'',url);
  }
  function updateViewRoute(mode='push'){writeRoute(currentViewRoute(),mode);}
  function focusContent(id){
    const target=document.getElementById(id);if(!target)return false;
    target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
    elements.scrollArea.scrollTop+=target.getBoundingClientRect().top-elements.scrollArea.getBoundingClientRect().top-12;
    return true;
  }
  function openTarget(id,topicId=state.currentLesson,{history:historyMode='push'}={}){
    const target=sourceTarget(id,topicId);
    selectLesson(topicId,false);
    if(target?.kind==='practice'){
      activateTab('practice');
    }else{activateTab('input');}
    if(window.WUE_TOPIC.navigateToContent)window.WUE_TOPIC.navigateToContent(id,{focus:true,scroll:true});else focusContent(id);
    const url=`${topicHash(topicId)}/${id}`;
    writeRoute(url,historyMode);
  }
  window.WUE_NAVIGATION={top:scrollWorkspaceToTop,activateTab,openTarget,updateViewRoute,replaceTarget(id){writeRoute(`${topicHash(state.currentLesson)}/${id}`,'replace');}};
  document.addEventListener('click',event=>{
    const link=event.target.closest('[data-source-target]');if(!link)return;
    event.preventDefault();openTarget(link.dataset.sourceTarget,link.dataset.sourceTopic||state.currentLesson);
  });


  function setAppView(name, persist = true) {
    state.reviewLesson=state.currentLesson;
    const reviewActive = name === "review";
    elements.learningView.hidden = reviewActive;
    elements.reviewCenter.hidden = !reviewActive;
    state.activeView = reviewActive ? "review" : "learn";
    if (reviewActive) {
      renderLesson();renderReviewWorkspace();
    } else {
      renderLesson();
    }
    if (persist) {
      updateViewRoute();
      saveState(reviewActive ? t("app_0109") : t("app_0110"));
    }
    syncTopicTabs();
    scrollWorkspaceToTop();
  }

  function handleReviewInput(event) {
    const target = event.target;
    const lessonId = target.dataset.reviewLesson;
    if (!lessonId) return;
    const review = lessonReview(lessonId);
    if (target.dataset.goalLevel) state.lessons[lessonId].goalLevels[target.dataset.goalLevel] = target.value;
    if (target.hasAttribute("data-review-repeat")) review.repeat = target.checked;
    if (target.hasAttribute("data-review-feedback")) review.feedback = target.value;
    saveState(t("app_0111"));updateProgress();
    if (!target.hasAttribute("data-review-feedback")) {
      renderReviewWorkspace();
      const scope=elements.reviewSelfView;
      const selector=target.dataset.goalLevel ? '[data-review-lesson="'+lessonId+'"][data-goal-level="'+target.dataset.goalLevel+'"][value="'+target.value+'"]' : '[data-review-lesson="'+lessonId+'"][data-review-repeat]';
      scope.querySelector(selector)?.focus();
    }
  }

  function syncTopicTabs(){
    const overview=state.activeView==='review'&&state.reviewMode==='overview';
    document.getElementById('topic-header').hidden=overview;
    const selected=state.activeView==='review'?state.reviewMode:elements.practiceView.hidden?'input':'practice';
    document.querySelectorAll('.lesson-mode-tabs [role="tab"]').forEach(button=>{
      const active=(button.dataset.topicView||button.dataset.reviewMode)===selected;
      button.setAttribute('aria-selected',String(active));button.classList.toggle('is-active',active);button.tabIndex=active?0:-1;
    });
    revealActiveTab();
  }
  // Am Handy ist die Leiste breiter als das Bild: Der aktive Reiter bleibt sichtbar, auch nach dem Neuladen.
  function revealActiveTab(){
    const bar=document.querySelector('.lesson-mode-tabs'),tab=bar.querySelector('[aria-selected="true"]');
    if(!tab||bar.scrollWidth<=bar.clientWidth)return;
    const frame=bar.getBoundingClientRect(),box=tab.getBoundingClientRect();
    if(box.left<frame.left)bar.scrollLeft-=frame.left-box.left;else if(box.right>frame.right)bar.scrollLeft+=box.right-frame.right;
  }
  function activateTab(name,{history:historyMode='none'}={}) {
    const tabs = ["input", "practice"];
    tabs.forEach((tabName) => {
      const button = document.querySelector(`#tab-${tabName}`);
      const panel = document.querySelector(`#${tabName}-view`);
      const active = tabName === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      panel.hidden = !active;
    });
    scrollWorkspaceToTop();
    window.dispatchEvent(new CustomEvent('wue:content-changed',{detail:{topicId:state.currentLesson,tab:name}}));
    syncTopicTabs();
    updateViewRoute(historyMode);
  }

  const showSourceDownloads=false;
  function renderLesson() {
    const lesson = currentLesson();
    if (!lesson) return;
    window.WUE_TOPIC.use(lesson.id);
    const lessonState = currentLessonState();
    const sections = splitLesson(lesson.markdown);
    const displayId = topicLabel(lesson);
    elements.currentId.textContent = topicLabel(lesson);
    elements.currentShortTitle.textContent = lesson.shortTitle;
    elements.lessonKicker.textContent = t("app_0010",(String(lesson.number).padStart(2,"0")),(lesson.shortTitle));
    elements.lessonTitle.textContent = lesson.title;
    const banner=elements.lessonTitle.closest('.lesson-intro')||elements.lessonTitle.parentElement;
    let duration=document.getElementById('topic-duration');
    if(!duration){duration=document.createElement('p');duration.id='topic-duration';duration.className='topic-duration';banner.append(duration);}
    duration.textContent=window.WUE_PAGE.texte?.bearbeitungszeit||'';duration.hidden=!duration.textContent;
    document.title = t("app_0113",(lesson.shortTitle));
    elements.inputView.innerHTML = lesson.placeholder?`<aside class="topic-in-work"><strong>${t('r6_topic_in_work')}</strong><p>${t('r6_topic_in_work_text')}</p></aside>`:window.WUE_TOPIC.handout(renderMarkdown);
    elements.inputView.querySelector('[data-open-simulations]')?.addEventListener('click',()=>{
      activateTab('practice',{history:'push'});document.querySelector('#tab-practice').focus({preventScroll:true});
    });
    window.WUE_TOPIC.mount(elements.practiceView,renderMarkdown,simulation=>{
      document.querySelectorAll('[data-lesson-download]').forEach(a=>{
        a.href=simulation[a.dataset.lessonDownload];
        a.textContent=simulation.shortName+' · '+(a.dataset.lessonDownload==='python'?'Python':'Notebook');
      });
    });
    const files=(window.WUE_DOWNLOADS?.[lesson.id]?.[window.WUE_I18N.language]||[]).filter(item=>showSourceDownloads||!/_sources_/.test(item.pdf));
    document.querySelector('#document-downloads').innerHTML=files.map(item=>`<div class="document-download"><span>${escapeHtml(item.title)}</span><span><a href="${item.pdf}" download>PDF</a><a href="${item.docx}" download>DOCX</a></span></div>`).join('');
    elements.notes.value = lessonState.notes;
    document.querySelector('#notes-title').textContent=pageText('notizen_titel',t("app_0115"));
    document.querySelector('#notes-help').textContent=pageText('notizen_hinweis',t('notes_help_short'));
    elements.copyNotes.textContent=pageText('notizen_knopf',t("app_0116"));
    elements.copyNotes.disabled=!window.WUE_AI_TEMPLATES.notizen || currentLesson().placeholder;
    // Themen ohne KI-Vorlage: Knopf und Hinweis ausblenden, statt einen leeren Text zu kopieren.
    elements.copyNotes.hidden=!window.WUE_AI_TEMPLATES.notizen;
    const kiHint=document.querySelector('#notes-ki-hint');kiHint.textContent=pageText('ki_hinweis','');kiHint.hidden=!kiHint.textContent||elements.copyNotes.hidden;
    const lessonIndex = lessons.findIndex((item) => item.id === lesson.id);
    elements.previous.disabled = lessonIndex <= 0;
    elements.next.disabled = lessonIndex >= lessons.length - 1;
    elements.next.textContent = lessonIndex >= lessons.length - 1 ? t("app_0118") : t("app_0119",(topicLabel(lessons[lessonIndex + 1])));
    renderNavigation(elements.search.value);
    updateProgress();
    activateTab("input");
    window.dispatchEvent(new CustomEvent('wue:content-changed',{detail:{topicId:lesson.id,tab:'input'}}));
  }

  function selectLesson(id, updateHash = true) {
    if (!lessons.some((lesson) => lesson.id === id)) return;
    const wasReviewView = state.activeView === "review";
    setActiveTopic(id);
    state.activeView = "learn";
    saveState(t("app_0120"));
    if (wasReviewView) setAppView("learn", false);
    else renderLesson();
    if(updateHash)updateViewRoute();
    closeMenu();
    scrollWorkspaceToTop();
  }

  async function copyText(text, confirmation) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(confirmation);
      return true;
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch {}
      helper.remove();
      showToast(copied ? confirmation : t("app_0121"));
      return copied;
    }
  }

  function moveLesson(offset) {
    const index = lessons.findIndex((lesson) => lesson.id === state.currentLesson);
    const target = lessons[index + offset];
    if (target) selectLesson(target.id);
  }

  document.querySelector('#learn-to-review').addEventListener('click',()=>{state.reviewMode='overview';setAppView('review');});
  const topicTabs=document.querySelector('.lesson-mode-tabs');
  if(typeof ResizeObserver==='function')new ResizeObserver(revealActiveTab).observe(topicTabs);
  function openTopicTab(button){
    if(button.dataset.reviewMode)openReviewLesson(state.currentLesson,button.dataset.reviewMode);
    else{
      if(state.activeView==='review')setAppView('learn',false);
      activateTab(button.dataset.topicView,{history:'push'});saveState();
      if(button.dataset.topicView==='practice')window.WUE_TOPIC.scrollToSimulation({smooth:true});
    }
  }
  topicTabs.addEventListener('click',event=>{const button=event.target.closest('[role="tab"]');if(button)openTopicTab(button);});
  topicTabs.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();const buttons=[...topicTabs.querySelectorAll('[role="tab"]')],index=buttons.indexOf(event.target);
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:buttons.length-1))%buttons.length;
    openTopicTab(buttons[next]);buttons[next].focus({preventScroll:true});buttons[next].scrollIntoView({block:'nearest',inline:'nearest'});
  });
  elements.reviewCenter.addEventListener('input',handleReviewInput);
  elements.reviewCenter.addEventListener('input',handleQuiz);
  elements.reviewCenter.addEventListener('input',handleTransferInput);
  elements.reviewCenter.addEventListener('click',handleQuiz);
  elements.reviewCenter.addEventListener('click',(event)=>{
    const target=event.target;
    const topic=target.closest('[data-open-review-lesson]');
    if (topic) {openReviewLesson(topic.dataset.openReviewLesson,topic.dataset.openReviewMode);return;}
    const mode=target.closest('[data-review-mode]');
    if (mode) {openReviewLesson(state.reviewLesson,mode.dataset.reviewMode);return;}
    if (target.closest('[data-review-overview]')) {state.reviewMode='overview';setAppView('review');return;}
    if (target.closest('[data-review-learn]')) {selectLesson(state.reviewLesson);return;}
    if(target.closest('[data-application-reset]')){confirmApplicationReset(reviewLesson());return;}
    const reveal=target.closest('[data-application-reveal]');
    if(reveal){
      const card=reveal.closest('[data-application-task]');
      setApplicationSolution(card, true);
      return;
    }
    const hide=target.closest('[data-application-hide]');
    if(hide){
      setApplicationSolution(hide.closest('[data-application-task]'), false);
      return;
    }
    const copy=target.closest('[data-application-copy]');
    if(copy){
      if(!applicationCanReveal(applicationState(reviewLesson().id,copy.dataset.applicationCopy).answer))return;
      const lesson=reviewLesson(),task=window.PDC_TRANSFER[lesson.id].aufgaben.find(task=>task.id===copy.dataset.applicationCopy);
      const prompt=aiPrompt('anwenden',{thema:lesson.shortTitle,aufgabe:plainMarkdown(task.text),checkliste:task.checkliste.map(point=>'- '+point).join('\n'),antwort:applicationState(lesson.id,task.id).answer});
      copyText(prompt,t("app_0122")).then(copied=>{if(copied){const hint=copy.closest('[data-application-task]').querySelector('.application-ki-hint');hint.textContent=pageText('ki_hinweis','');hint.hidden=false;}});
    }
  });
  elements.search.addEventListener("input", () => renderNavigation(elements.search.value));
  elements.menuButton.addEventListener("click", () => {
    const open = elements.sidebar.classList.toggle("is-open");
    elements.menuButton.setAttribute("aria-expanded", String(open));
    if(open)elements.sidebar.querySelector('a,button')?.focus({preventScroll:true});
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  elements.previous.addEventListener("click", () => moveLesson(-1));
  elements.next.addEventListener("click", () => moveLesson(1));
  elements.notes.addEventListener('input',()=>{
    currentLessonState().notes=elements.notes.value;
    saveState(t("app_0123"));
  });
  elements.copyNotes.addEventListener('click',async()=>{
    const copied=await copyText(aiPrompt('notizen',{thema:currentLesson().shortTitle,notizen:elements.notes.value}),t("app_0124"));
    if(copied){const hint=document.querySelector('#notes-ki-hint');hint.textContent=pageText('ki_hinweis','');hint.hidden=false;}
  });
  elements.exportProgress.addEventListener("click", () => {
    const payload = exportPayload();
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `Waermeuebertragung_Python_Pilot_Lernstand_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(t("app_0125"));
  });
  elements.importProgressButton.addEventListener("click", () => elements.importProgress.click());
  elements.skipLink.addEventListener("click", (event) => {
    event.preventDefault();
    elements.main.focus();
    scrollWorkspaceToTop();
  });
  elements.importProgress.addEventListener("change", async () => {
    const file = elements.importProgress.files?.[0];
    if (!file) return;
    try {
      if(file.size>5*1024*1024)throw new Error(t("app_0126"));
      const importedRaw=await file.text();
      const imported=parseImport(importedRaw);
      preserveStateRaw(importedRaw, imported, true);
      state = normalizeState(imported);
      history.replaceState(null,"",state.activeView==='review' ? (state.reviewMode==='overview' ? '#review' : `#review/${topicHash(state.reviewLesson).slice(1)}/${state.reviewMode}`) : topicHash(state.currentLesson));
      const persisted=saveState(t("app_0128"));
      window.dispatchEvent(new CustomEvent('wue:learning-state-changed',{detail:{imported:true}}));
      if (state.activeView === "review") {
        renderReviewDashboard();
        setAppView("review", false);
      } else {
        setAppView("learn", false);
      }
      updateProgress();
      showToast(persisted ? t("app_0129") : t("app_0130"));
    } catch {
      showToast(t("app_0131"));
    } finally {
      elements.importProgress.value = "";
    }
  });
  let pendingRoute=null;
  function readRoute() {
    const hash=location.hash.slice(1),parts=hash.split('/');pendingRoute=null;
    // C02 was historically the transient conduction model, not topic 2.
    // Topic 2 is unambiguous at #topic-02; its old #T02 also remains valid.
    if(['C02','C03'].includes(hash.toUpperCase())){
      setActiveTopic('C01');state.activeView='learn';
      pendingRoute={model:hash.toUpperCase()==='C02'?'unsteady':'heat2d'};
      history.replaceState(null,'',topicHash('C01')+'/simulation/'+pendingRoute.model);return;
    }
    if(parts[0]==='review'){
      state.activeView='review';state.reviewMode='overview';
      const id=routeTopic(parts[1]);if(id){setActiveTopic(id);state.reviewMode=['quiz','transfer','self','overview'].includes(parts[2])?parts[2]:'quiz';}
    }else{
      const id=routeTopic(parts[0]);if(!id)return;
      setActiveTopic(id);state.activeView='learn';
      if(parts[1]==='simulation')pendingRoute={model:parts[2]};
      else if(parts[1]){let contentId=parts[1];try{contentId=decodeURIComponent(contentId);}catch{}pendingRoute={contentId};}
      if(!parts[0].startsWith('topic-'))history.replaceState(null,'',[topicHash(id),...parts.slice(1)].join('/'));
    }
  }
  function applyPendingRoute(){
    const route=pendingRoute;pendingRoute=null;if(!route)return;
    if(route.contentId){
      if(route.contentId.startsWith('r6-section-')){
        const navigate=()=>{
          window.WUE_READING_LAYOUT?.prepare();
          window.WUE_TOPIC.navigateToContent(route.contentId,{offset:18});
        };
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',navigate,{once:true});else navigate();
      }else openTarget(route.contentId,state.currentLesson,{history:'none'});
    }
    else if(route.model){
      window.WUE_TOPIC.select(route.model);renderLesson();activateTab('practice');
      document.querySelector('#tab-practice').focus({preventScroll:true});window.WUE_TOPIC.scrollToSimulation();
    }
  }
  window.addEventListener('hashchange',()=>{readRoute();setAppView(state.activeView,false);applyPendingRoute();saveState();});
  for(const type of ['click','keydown'])document.addEventListener(type,event=>{
    if(event.target.closest('.reference-tabs button'))updateViewRoute('replace');
  });
  // Re-render display text without reloading the app or normalising learner state.
  window.addEventListener('wue-language-change',event=>{
    const practice=!elements.practiceView.hidden;
    const scrollPositions=[elements.scrollArea,elements.sidebar,elements.nav].map(el=>[el,el.scrollTop]);
    const focus=document.activeElement;
    const focusId=focus?.id;
    const selection=typeof focus?.selectionStart==='number'?[focus.selectionStart,focus.selectionEnd]:null;
    function pathFor(node){
      const parts=[];
      while(node&&node!==document.documentElement){
        if(node.id){parts.unshift('#'+node.id);break;}
        const siblings=[...node.parentElement.children].filter(x=>x.tagName===node.tagName);
        parts.unshift(node.tagName.toLowerCase()+':nth-of-type('+(siblings.indexOf(node)+1)+')');node=node.parentElement;
      }
      return parts.join(' > ');
    }
    const openDetails=[...document.querySelectorAll('details[open]')].map(pathFor);
    const solutions=[...document.querySelectorAll('.application-solution:not([hidden])')].map(node=>node.id);
    const saveMessage=window.WUE_I18N.retranslate(elements.saveState.textContent);
    const toastMessage=window.WUE_I18N.retranslate(elements.toast.textContent);
    renderLesson();activateTab(practice?'practice':'input');
    renderReviewDashboard();
    if(state.activeView==='review')renderReviewWorkspace();
    window.WUE_PILOT.languageChanged(event.detail.previous);
    for(const selector of openDetails){const node=document.querySelector(selector);if(node)node.open=true;}
    for(const id of solutions){const node=document.getElementById(id);if(node)setApplicationSolution(node.closest('[data-application-task]'),true);}
    elements.saveState.textContent=saveMessage;elements.toast.textContent=toastMessage;
    for(const [el,top] of scrollPositions)el.scrollTop=top;
    if(focusId){const node=document.getElementById(focusId);node?.focus({preventScroll:true});if(selection&&typeof node?.setSelectionRange==='function')node.setSelectionRange(...selection);}
  });
  readRoute();
  saveState(); // Persist the single active topic after URL precedence and normalization.
  renderLesson();
  renderReviewDashboard();
  setAppView(state.activeView, false);
  applyPendingRoute();
  if(!location.hash)updateViewRoute('replace');
  window.WUE_APP_READY=true;
})();
