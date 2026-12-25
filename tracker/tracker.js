'use strict';

const localTracker = location.protocol === 'file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
if (localTracker) {
  const personal = document.createElement('script');
  personal.src = 'personal.js';
  personal.onload=()=>{if (!practice && !materials) render();};
  document.head.append(personal);
}
let params,book,test,skill,inTest,practice,materials,testId,testFolder;
const prefix = 'ielts.practice.v1/';
const memory = new Map();
const content = document.getElementById('content');
const practiceHost=document.getElementById('practice');
const practiceRoot=practiceHost.attachShadow({mode:'open'});
let unmountPractice=null;
let routeVersion=0;
const practicePacks=Object.create(null);
const loadingPacks=new Map();
const objective = s => s==='Reading' || s==='Listening';
const states = ['Not started','In progress','Completed','Needs review','Reviewed','Skipped'];
function url(b,t,s,part) {
  const p=new URLSearchParams({book:b,test:t});
  if(s) p.set('skill',s);
  if(part) p.set('part',part);
  return 'index.html?'+p;
}
function message(text) { document.getElementById('notice').textContent=text; }
function read(key) {
  let value = memory.get(key) || null;
  try {
    if(!memory.has(key)) value=JSON.parse(localStorage.getItem(prefix+key));
  } catch {}
  // Re-mark old attempts saved before the Q33 practice variant was accepted.
  if (key==='18-1/Listening/part/4' && value?.review) {
    const q=value.review.find(row=>String(row.question)==='33');
    if (q && q.points===0 && normalize(q.response)==='helicopter') {
      q.points=1; q.key=firstTestKeys.Listening[32].split('|').join(' / ');
      value.correct++;
      write(key,value);
    }
  }
  // Older exports kept the key even when a question had an empty slot.
  if (Array.isArray(value?.review)) {
    for (const q of value.review) if (answeredSlots(q)<q.max) q.key='';
  }
  return value;
}
function write(key,value) {
  try {
    localStorage.setItem(prefix+key,JSON.stringify(value));
    memory.delete(key);
    return true;
  } catch {
    memory.set(key,value);
    message('Browser storage is unavailable. Export results before closing this page.');
    return false;
  }
}
function clearRecord(key) {
  try { localStorage.removeItem(prefix+key); memory.delete(key); }
  catch { memory.set(key,null); }
}
function id(b,t,s,kind,n) { return [b+'-'+t,s,kind,n].filter(v=>v!==undefined).join('/'); }
function report(b,t,s,n) {return read(id(b,t,s,'part',n));}
function draft(b,t,s) {return read(id(b,t,s,'draft')) || {answers:{}};}
function snapshot(b,t,s,n,answers) {
  if (!objective(s)) return {[s==='Writing'?'task'+n:'notes'+n]:answers[(s==='Writing'?'task':'notes')+n] || ''};
  const [from,to]=testKeys[b+'-'+t].ranges[s][n-1];
  return Object.fromEntries(Object.entries(answers).filter(([key])=>{
    const q=Number(key.slice(1).split('-')[0]);
    return q>=from && q<=to;
  }).sort(([a],[b])=>a.localeCompare(b)));
}
function hasContent(answers) {
  return Object.values(answers).some(a=>Array.isArray(a)?a.length:String(a).trim().length);
}
function recordedState(b,t,s,n) {
  if(s==='Listening') return listeningResultFor(b,t)?'Completed':null;
  if(s==='Reading') return readingResultsFor(b,t).length?'Completed':null;
  if(s==='Speaking') return speakingEstimateFor(b,t)?'Completed':null;
  if(s==='Writing') return reviewsForTest(b,t).some(item=>item.tasks.some(task=>task.number===n))?'Reviewed':null;
  return null;
}
function partState(b,t,s,n) {
  const r=report(b,t,s,n);
  const ans=snapshot(b,t,s,n,draft(b,t,s).answers);
  if(r?.snapshot && JSON.stringify(r.snapshot)!==JSON.stringify(ans)) return 'Revised draft';
  if(r?.status==='Completed' && r.review && markedCount(r)<r.total) return 'In progress';
  if(r) return r.status;
  const recorded=recordedState(b,t,s,n);
  if(recorded) return recorded;
  return hasContent(ans)?'In progress':'Not started';
}
function field(label,el) {const wrap=node('label',label+' ');wrap.append(el);return wrap;}
function numeric(max,value,step=1) {
  const el=node('input');el.type='number';el.min='0';el.max=max;el.step=step;el.value=value??'';return el;
}
function rawTotal(b,t,s) {
  const records=Array.from({length:partCounts[s]},(_,i)=>report(b,t,s,i+1));
  const marked=records.filter(r=>r?.correct!=null && markedCount(r)>0 && r.status!=='Skipped');
  if(!marked.length)return '';
  return marked.reduce((v,r)=>v+r.correct,0)+'/'+marked.reduce((v,r)=>v+markedCount(r),0)+' across '+marked.length+'/'+records.length+' marked';
}
function skillSummary(b,t,s) {
  const band=read(id(b,t,s,'band'));
  const statesForSkill=Array.from({length:partCounts[s]},(_,i)=>partState(b,t,s,i+1));
  const done=statesForSkill.filter(v=>['Completed','Needs review','Reviewed'].includes(v)).length;
  let text=done+'/'+partCounts[s]+' completed';
  const skipped=statesForSkill.filter(v=>v==='Skipped').length;
  if(skipped)text+=' · '+skipped+' skipped';
  const raw=rawTotal(b,t,s);
  if(raw)text+=' · '+raw;
  if(band?.value!=null)text+=' · band '+band.value;
  return text;
}
function answerReview(questions) {
  const detail=node('details',undefined,'answer-review');
  const missed=questions.filter(q=>q.points<answeredSlots(q)).length;
  const incomplete=questions.some(q=>answeredSlots(q)<q.max);
  detail.append(node('summary','Review saved answers'));
  const heading=node('div',undefined,'review-head');
  const showMisses=node('input');
  showMisses.type='checkbox';
  showMisses.checked=missed>0;
  showMisses.disabled=missed===0;
  const filter=node('label');
  filter.append(showMisses,' Missed only');
  heading.append(node('strong',missed ? missed+' to review' : incomplete?'No incorrect responses':'All answers correct'),filter);
  const table=node('table');
  const head=table.createTHead().insertRow();
  for(const col of ['Question','Your answer','Correct answer','Marks']) {
    const th=node('th',col); th.scope='col'; head.append(th);
  }
  const body=table.createTBody();
  for(const q of questions) {
    const row=body.insertRow();
    const filled=answeredSlots(q);
    row.dataset.correct=filled?String(q.points===filled):'unanswered';
    const response=node('td',filled?q.response:'Unanswered');
    if(q.points<filled) response.append(node('small',q.points?'Partly correct':'Incorrect','answer-error'));
    if(filled && filled<q.max) response.append(node('small','1 choice unanswered'));
    row.append(node('th',q.question),response,node('td',filled===q.max?q.key:''),node('td',filled?q.points+' / '+filled:'—'));
    row.firstChild.scope='row';
  }
  const filterRows=()=>{
    for(const row of body.rows)row.hidden=showMisses.checked && row.dataset.correct!=='false';
  };
  showMisses.onchange=filterRows;
  filterRows();
  const scroll=node('div',undefined,'review-table');
  scroll.append(table);
  detail.append(heading,scroll);
  return detail;
}
function resultLine(b,t,s,n,editable) {
  const row=node('div',undefined,'partline');
  const state=partState(b,t,s,n), r=report(b,t,s,n);
  row.append(node('span',partLabels[s]+' '+n),node('strong',state,'status state-'+state.toLowerCase().replace(/ /g,'-')));
  if(r?.correct!=null && r.total && state!=='Skipped')row.append(node('span',scoreSummary([r])));
  if(r?.words!=null)row.append(node('span',r.words+' words'));
  if(r?.feedback && s!=='Writing')row.append(node('small',r.feedback));
  if(editable)row.append(link(state==='Not started'?'Start':'Open',url(b,t,s,n),'button'));
  if(r?.review?.length)row.append(answerReview(r.review));
  if(editable && localTracker) {
    const d=node('details'); d.append(node('summary','Status & feedback'));
    d.append(editor(b,t,s,n,r,state));row.append(d);
  }
  return row;
}
function editor(b,t,s,n,r,current) {
  const f=node('form',undefined,'manual');
  const select=node('select');
  for(const a of states)select.add(new Option(a,a));
  select.value=states.includes(current)?current:'In progress';
  f.append(field('Status',select));
  const note=node('textarea'); note.value=r?.feedback || '';
  f.append(field('Feedback',note),node('button','Save'));
  f.onsubmit=e=>{
    e.preventDefault();
    const values={...r,status:select.value,feedback:note.value,updated:new Date().toISOString()};
    if(select.value==='Skipped' || select.value==='Not started') {
      for(const k of ['correct','total','review','answered','words','snapshot']) delete values[k];
    }
    write(id(b,t,s,'part',n),values);render();
  };
  return f;
}
function bandEditor(s) {
  const f=node('form',undefined,'bandform');
  const band=numeric(9,read(id(book,test,s,'band'))?.value,0.5);
  f.append(field('Assessed '+s+' band',band),node('button','Save band'));
  f.onsubmit=e=>{e.preventDefault();write(id(book,test,s,'band'),{value:band.value===''?null:Number(band.value)});render();};
  return f;
}
const finishedStates = new Set(['Completed','Reviewed','Needs review']);
const fullTestParts = Object.values(partCounts).reduce((sum,n) => sum+n,0);
const libraryBooks = [18,19,20,21];
let selectedBook=18;

function partsFor(b,t,s) {
  return Array.from({length:partCounts[s]},(_,i)=>partState(b,t,s,i+1));
}
function completedCount(b,t) {
  return skills.flatMap(s=>partsFor(b,t,s)).filter(state=>finishedStates.has(state)).length;
}
function meter(value,max,label) {
  const progress=node('progress');
  progress.max=max;
  progress.value=value;
  progress.setAttribute('aria-label',label);
  return progress;
}
function cambridgeFeature(feature) {
  const candidates=[1,2,3,4].flatMap(t=>['Writing','Speaking','Reading','Listening'].flatMap(s=>
    partsFor(selectedBook,t,s).map((status,i)=>({t,s,n:i+1,status}))));
  const next=candidates.find(p=>['In progress','Revised draft'].includes(p.status))
    || candidates.find(p=>p.status==='Not started');
  const featuredTest=next?.t ?? 1;
  feature.append(node('p','On computer','feature-label'),node('h2','Cambridge '+selectedBook+' · Test '+featuredTest));
  if(next) {
    feature.append(node('p',next.s+'  /  '+partLabels[next.s]+' '+next.n,'feature-part'));
    const action=next.status==='Not started'?'Start '+next.s.toLowerCase():'Resume '+next.s.toLowerCase();
    feature.append(link(action+'  →',url(selectedBook,featuredTest,next.s,next.n),'button primary'));
  } else {
    feature.append(link('Review test results  →',url(selectedBook,featuredTest),'button primary'));
  }
}
function overview() {
  const wrap=node('div',undefined,'overview');
  const feature=node('section',undefined,'practice-card');
  if(selectedBook==='custom'){
    const item=customWriting.find(a=>!finishedStates.has(partState('custom',a.id,'Writing',a.task))) || customWriting[0];
    const state=partState('custom',item.id,'Writing',item.task);
    feature.append(node('p','Custom · Writing Task '+item.task,'feature-label'),node('h2',item.title),
      node('p',item.minutes+' minutes · '+state,'feature-part'),link('Open writing →',customWritingUrl(item.id),'button primary'));
  } else cambridgeFeature(feature);
  const progress=node('section',undefined,'progress-card');
  progress.append(node('h2','Progress by skill'));
  for(const s of skills) {
    const all=libraryBooks.flatMap(b=>[1,2,3,4].flatMap(t=>partsFor(b,t,s)));
    const done=all.filter(x=>finishedStates.has(x)).length;
    const skipped=all.filter(x=>x==='Skipped').length;
    const available=all.length-skipped;
    const line=node('div',undefined,'skill-progress');
    line.append(node('span',s),meter(done,available||1,s+' parts completed'),node('small',done+' / '+available+(skipped?' · '+skipped+' skipped':'')));
    progress.append(line);
  }
  wrap.append(feature,progress);
  return wrap;
}
function renderTest() {
  document.getElementById('title').textContent='Cambridge '+book+' · Test '+test;
  const intro=node('div',undefined,'test-intro');
  intro.append(link('← Test library','index.html?library='+book),node('span',completedCount(book,test)+' of '+fullTestParts+' parts completed'));
  intro.append(link('Extracted materials ↗',url(book,test)+'&view=materials'));
  if(localTracker) {
    const pdf='../Cambridge IELTS '+book+' Academic.pdf';
    intro.append(link('Open book PDF ↗',testFolder+pdf));
    intro.lastChild.target='_blank';
  }
  content.append(intro);
  const writingReviews=reviewsForTest(book,test);
  const published=node('nav',undefined,'study-actions');
  published.setAttribute('aria-label','Published answers');
  for (const section of ['Listening','Reading']) {
    if (publishedAnswerSheets[book+'-'+test+'/'+section]) {
      published.append(link(section+' answer sheet',answerSheetUrl(book,test,section),'button'));
    }
  }
  const reviewedWriting=writingReviews.at(-1);
  if (reviewedWriting) for (const task of reviewedWriting.tasks) {
    published.append(taskReviewLink(reviewedWriting,task,'Writing Task '+task.number));
  }
  if (published.childElementCount) content.append(node('h2','Published answers'),published);
  const listening=listeningResultFor(book,test);
  if (listening) content.append(recordedScoreCard(listening));
  const readings=readingResultsFor(book,test);
  for (const reading of readings) {
    const result=node('section',undefined,'recorded-score');
    result.append(node('h2','Recorded Reading result'),
      node('strong',reading.raw+'/40 · estimated band '+estimatedBand(reading.raw).toFixed(1)),node('p',reading.date));
    content.append(result);
  }
  if (reviewedWriting) {
    const result=node('section',undefined,'recorded-score');
    result.append(node('h2','Reviewed Writing result'));
    result.append(node('strong',writingResultLabel(reviewedWriting)));
    result.append(node('p',reviewedWriting.date));content.append(result);
  }
  if (listening || readings.length || reviewedWriting) content.append(node('h2','Current attempt','attempt-heading'));
  const speaking=speakingEstimateFor(book,test);
  if (speaking) {
    const result=node('section',undefined,'recorded-score');
    result.append(node('h2','Recorded Speaking result'),node('strong','Practice band '+speaking.band.toFixed(1)),
      node('p',new Date(speaking.date+'T12:00:00Z').toLocaleDateString('en-GB',
        {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})+' · '+(speaking.coverage || 'Take 1')));
    if (speaking.feedback) result.append(node('p',speaking.feedback));
    content.insertBefore(result,content.querySelector('.attempt-heading'));
  }
  const grid=node('div',undefined,'test-grid');
  for(const s of skills) {
    const box=node('article',undefined,'skill-card'), head=node('div',undefined,'cardhead');
    const band=read(id(book,test,s,'band'))?.value;
    const estimate=savedScore(book,test,s).band;
    const label=band!=null?'Band '+band:estimate!=null?'Est. band '+estimate:'Band —';
    head.append(node('h2',s),node('span',label,'band'));
    box.append(head,node('p',skillSummary(book,test,s),'summaryline'));
    if (objective(s)) box.append(link('Review '+s+' answers',answerSheetUrl(book,test,s),'button sheet-link'));
    for(let n=1;n<=partCounts[s];n++) {
      const row=resultLine(book,test,s,n,true);
      if(s==='Writing') appendTaskReviewButton(row,writingReviews,n);
      box.append(row);
    }
    if(localTracker) {
      const assessment=node('details',undefined,'assessment');
      assessment.append(node('summary',band==null?'Add assessed band':'Edit assessed band'),bandEditor(s));
      box.append(assessment);
    }
    grid.append(box);
  }
  content.append(grid);
}
function libraryTest(b,t) {
  const box=node('details',undefined,'booktest'), summary=node('summary');
  const done=completedCount(b,t);
  const label=node('span',undefined,'test-name');
  label.append(node('strong','Test '+t),node('small','Computer practice'));
  const prog=node('span',undefined,'test-progress');
  prog.append(meter(done,fullTestParts,'Parts completed'),node('small',done+' / '+fullTestParts+' completed'));
  const score=node('span',undefined,'row-score');
  const marks=[];
  for(const s of skills) {
    const band=read(id(b,t,s,'band'))?.value;
    const raw=rawTotal(b,t,s);
    if(band!=null || raw)marks.push(s+' '+(band!=null?'band '+band:raw.split(' ')[0]));
  }
  const bands=Object.fromEntries(skills.map(s=>[s,savedScore(b,t,s).band]));
  const listening=listeningResultFor(b,t);
  if(listening && !rawTotal(b,t,'Listening') && bands.Listening==null) {
    marks.unshift('Listening '+listening.raw+'/40 recorded');
    bands.Listening=estimatedBand(listening.raw);
  }
  const reading=readingResultsFor(b,t).at(-1);
  if (reading && bands.Reading==null && !rawTotal(b,t,'Reading')) {
    bands.Reading=estimatedBand(reading.raw);
    marks.push('Reading '+reading.raw+'/40 recorded');
  }
  const latest=reviewsForTest(b,t).filter(i=>writingEstimate(i)!=null).at(-1);
  if (latest && bands.Writing==null) {
    bands.Writing=writingEstimate(latest);
    marks.push(writingResultLabel(latest));
  }
  const speaking=speakingEstimateFor(b,t);
  if (speaking && bands.Speaking==null) {
    bands.Speaking=speaking.band;
    marks.push('Speaking '+speaking.band.toFixed(1));
  }
  const overall=overallBand(bands);
  if(overall!=null)marks.unshift('Overall '+overall);
  score.textContent=marks.join(' · ') || '—';
  const destination=link('Open test →',url(b,t),'row-link');
  destination.setAttribute('aria-label',destination.textContent+' Cambridge '+b+', Test '+t);
  summary.append(label,prog,score,destination);
  const detail=node('div',undefined,'breakdown');
  for(const s of skills) {
    const group=node('div');
    group.append(node('h3',s),node('p',skillSummary(b,t,s),'summaryline'));
    for(let n=1;n<=partCounts[s];n++) {
      const row=resultLine(b,t,s,n,false);
      if(s==='Writing') appendTaskReviewButton(row,reviewsForTest(b,t),n);
      group.append(row);
    }
    detail.append(group);
  }
  box.append(summary,detail);
  return box;
}
function renderLibrary() {
  const nav=node('nav',undefined,'study-actions');
  nav.setAttribute('aria-label','Study tools');
  nav.append(link('Practice dictionary',dictionaryPageUrl(),'button'),link('Topic collocations','index.html?view=collocations','button'),
    link('Writing structures',structureUrl(2),'button'),
    link('Writing reviews','index.html?view=reviews','button'),
    link(rehearsal,dictionaryPageUrl(rehearsal),'button'));
  const tips=node('section',undefined,'skill-tips');
  tips.append(node('h2','What to practise'));
  const grid=node('div',undefined,'tips-grid');
  for(const [name,tip] of [
    ['Listening','Replay one missed item at normal speed. Write the exact phrase you hear, including any plural ending, then check the transcript.'],
    ['Reading','For True / False / Not Given, underline the exact comparison in the statement. Find a sentence that confirms or contradicts it before choosing True or False.'],
    ['Writing','For a chart, put the biggest change and the steadiest group in your overview. For an “outweigh” essay, name one cost and one benefit. Finish the sentence “I give more weight to … because …” before you start writing.'],
    ['Speaking','Record a two-minute Part 2 answer. Give one specific example and listen back for a phrase you repeated. Retell it using one natural alternative from your dictionary.']
  ]) {
    const card=node('article');card.append(node('h3',name),node('p',tip));
    if(name==='Writing')card.append(link('Practise my writing patterns','index.html?view=patterns','button pattern-link'));
    grid.append(card);
  }
  tips.append(grid);
  content.append(nav,scoreChart(),tips,overview());
  const heading=node('div',undefined,'library-heading');
  heading.append(node('h2','Test library'),node('span','4 books · 16 tests · Custom writing','quiet'));
  content.append(heading);
  const picker=node('div',undefined,'book-picker');
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label','Choose a practice library');
  const groups=new Map();
  for(const b of [...libraryBooks,'custom']) {
    const btn=node('button',undefined,'book-option');
    btn.dataset.book=b;
    const spine=node('span',b==='custom'?'✎':String(b),'spine');
    spine.setAttribute('aria-hidden','true');
    const text=node('span');
    text.append(node('strong',b==='custom'?'Custom':'Cambridge '+b),node('small',b==='custom'?'Writing':'Academic'));
    btn.append(spine,text);
    btn.setAttribute('aria-pressed',String(b===selectedBook));
    btn.onclick=()=>{
      selectedBook=b;
      content.querySelector('.overview').replaceWith(overview());
      for(const other of picker.children)other.setAttribute('aria-pressed',String(other===btn));
      for(const [number,group] of groups)group.hidden=number!==b;
      changeAddress('index.html?library='+b,true);
    };
    picker.append(btn);
  }
  content.append(picker);
  for(const b of libraryBooks) {
    const block=node('section',undefined,'book-list');
    block.setAttribute('aria-label','Cambridge '+b+' tests');
    const cols=node('div',undefined,'columns');
    for(const col of ['Test','Progress','Scores',''])cols.append(node('span',col));
    block.append(cols);
    for(let t=1;t<=4;t++)block.append(libraryTest(b,t));
    block.hidden=b!==selectedBook;
    groups.set(b,block);
    content.append(block);
  }
  const custom=customWritingLibrary();
  custom.hidden=selectedBook!=='custom';
  groups.set('custom',custom);
  content.append(custom);
}
function render() {
  if(practice)return;
  content.replaceChildren();
  if(!inTest && params.get('view')==='dictionary')renderDictionary();
  else if(!inTest && params.get('view')==='collocations')renderCollocations();
  else if(!inTest && params.get('view')==='structures')renderWritingStructures();
  else if(!inTest && params.get('view')==='patterns')renderWritingPatterns();
  else if(!inTest && params.get('view')==='reviews')renderReviewLibrary();
  else if(inTest && params.get('view')==='answers' && objective(params.get('section')))renderAnswerSheet(params.get('section'));
  else if(materials)renderMaterials();
  else if(inTest && params.get('view')==='writing-review') {
    const items=reviewsForTest(book,test);
    const item=items.find(r=>r.id===params.get('submission')) || items.at(-1);
    if(item) location.replace(reviewUrl(item,Number(params.get('part')) || item.tasks[0].number));
    else renderReviewLibrary();
  }
  else if(inTest)renderTest();
  else renderLibrary();
}
function allRecords() {
  const collected={};
  try {
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(k?.startsWith(prefix))collected[k.slice(prefix.length)]=read(k.slice(prefix.length));
    }
  } catch {}
  for(const k of memory.keys())collected[k]=read(k);
  return Object.fromEntries(Object.entries(collected).filter(([,value])=>value!==null));
}
function exportResults(testOnly) {
  const records=allRecords();
  const selected=testOnly?Object.fromEntries(Object.entries(records).filter(([k])=>k.startsWith(testId+'/'))):records;
  const data={format:'ielts-practice-1',exported:new Date().toISOString(),records:selected};
  const blob=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=link('Download',blob);
  a.download=(testOnly?'IELTS-Cambridge-'+book+'-Test-'+test:'IELTS-results')+'-'+data.exported.slice(0,10)+'.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(blob),30000);
}
const backup=document.getElementById('backup');

backup.onclick=()=>exportResults(inTest);
const restore=document.getElementById('restore');
restore.hidden=!localTracker;
if(localTracker)restore.onclick=()=>document.getElementById('file').click();

const isObj=v=>v!==null && typeof v==='object' && !Array.isArray(v);
function validDraft(v) {
  return isObj(v) && isObj(v.answers) &&
    (v.annotations===undefined || Array.isArray(v.annotations) && v.annotations.every(validReadingAnnotation)) &&
    Object.entries(v.answers).every(([k,a])=>
    /^(q\d+(?:-\d+)?|task[12]|notes[123])$/.test(k) &&
    (typeof a==='string' || Array.isArray(a) && a.every(x=>typeof x==='string')));
}
function validRecord(key,v) {
  if(key.startsWith('custom-')) {
    return customWriting.some(item=>{
      if(key===id('custom',item.id,'Writing','draft'))return validDraft(v) && Object.keys(v.answers).every(k=>k==='task'+item.task && typeof v.answers[k]==='string');
      return key===id('custom',item.id,'Writing','part',item.task) && isObj(v) && states.includes(v.status) && validDraft({answers:v.snapshot});
    });
  }
  const m=/^(18|19|20|21)-[1-4]\/(Reading|Writing|Listening|Speaking)\/(band|draft|part|playback)(?:\/([1-4]))?$/.exec(key);
  if(!m || !isObj(v))return false;
  if(m[3]==='playback') return m[2]==='Listening' && Boolean(m[4]) && Number.isFinite(v.seconds) && v.seconds>=0;
  if(m[3]==='draft')return !m[4] && validDraft(v);
  if(m[3]==='band')return !m[4] && (v.value===null || Number.isInteger(v.value*2) && typeof v.value==='number' && v.value>=0 && v.value<=9);
  return Number(m[4])>=1 && Number(m[4])<=partCounts[m[2]] && states.includes(v.status) &&
    (v.correct==null || Number.isInteger(v.correct) && Number.isInteger(v.total) && v.correct>=0 && v.total>=1 && v.total<=40 && v.correct<=v.total) &&
    (!v.review || Array.isArray(v.review) && v.review.every(q=>isObj(q) && typeof q.key==='string')) &&
    (!v.snapshot || validDraft({answers:v.snapshot}));
}
document.getElementById('file').onchange=async e=>{
  if(!localTracker)return;
  const file=e.target.files[0]; if(!file)return;
  try {
    const data=JSON.parse(await file.text());
    if(data.format!=='ielts-practice-1' || !isObj(data.records) || !Object.entries(data.records).every(([k,v])=>validRecord(k,v))) throw Error();
    const entries=Object.entries(data.records);
    const conflicts=entries.filter(([k,v])=>read(k) && JSON.stringify(read(k))!==JSON.stringify(v));
    if(conflicts.length && !confirm('Replace '+conflicts.length+' existing entries with the imported versions?'))return;
    let saved=true;
    for(const [k,v] of entries) {
      if(k.endsWith('/draft'))v.attemptStartedAt=v.editedAt=Date.now();
      if(!write(k,v))saved=false;
    }
    message('Imported '+entries.length+' entries.'+(saved?'':' Export before closing; browser storage is unavailable.'));
    render();
  } catch {message('This file is not a valid IELTS results backup.');}
  finally {e.target.value='';}
};

function markPart(book,test,skill,n,state) {
  const key=id(book,test,skill,'draft');
  if((state.attemptStartedAt || 0)<(read(key)?.attemptStartedAt || 0))return 'This attempt was restarted. Reload to continue.';
  write(key,structuredClone(state));
  const answers=snapshot(book,test,skill,n,state.answers);
  const result={status:objective(skill)?'Completed':'Needs review',snapshot:answers,updated:new Date().toISOString()};
  let text;
  if(objective(skill)){
    Object.assign(result,scorePart(book,test,skill,n,answers));
    text=scoreSummary([result]);
    if (result.answered<result.total) result.status='In progress';
  } else {
    if(skill==='Writing')result.words=(answers['task'+n]||'').trim().split(/\s+/).filter(Boolean).length;
    text='Saved for review';
  }
  const prev=report(book,test,skill,n);
  if(prev?.feedback)result.feedback=prev.feedback;
  const saved=write(id(book,test,skill,'part',n),result);
  return partLabels[skill]+' '+n+' · '+text+(saved?'':' · Export results before closing.');
}

function restartSkill(b,t,s) {
  const stamp=Date.now();
  write(id(b,t,s,'draft'),{answers:{},tab:1,attemptStartedAt:stamp,editedAt:stamp});
  clearRecord(id(b,t,s,'band'));
  for(let n=1;n<=partCounts[s];n++) {
    clearRecord(id(b,t,s,'part',n));
    if (s==='Listening') clearRecord(id(b,t,s,'playback',n));
  }
  navigate(b==='custom'?customWritingUrl(t):url(b,t,s),true);
}

function loadPack(key) {
  if (practicePacks[key]) return Promise.resolve(practicePacks[key]);
  if (!loadingPacks.has(key)) {
    const script=document.createElement('script');
    const promise=new Promise((resolve,reject)=>{
      script.src='practice/tests/'+key+'.js?v=spa1';
      script.onload=()=>practicePacks[key]?resolve(practicePacks[key]):reject(new Error('Invalid test pack'));
      script.onerror=()=>reject(new Error('Test pack unavailable'));
    }).finally(()=>{loadingPacks.delete(key);script.remove();});
    loadingPacks.set(key,promise);
    document.head.append(script);
  }
  return loadingPacks.get(key);
}

function renderMaterials() {
  const pack=practicePacks[testId];
  if (!pack) return;
  document.getElementById('title').textContent='Extracted materials';
  content.append(link('← Cambridge '+book+' · Test '+test,url(book,test)));
  const list=node('ul');
  for(const item of pack.materials) {
    const li=node('li');
    li.append(link(item.label,testFolder+'Source text/'+item.file));
    list.append(li);
  }
  content.append(list);
}

function changeAddress(to,replace=false) {
  const destination=new URL(to,location.href);
  // A fragment also works when the tracker is opened directly from disk.
  const address=location.protocol==='file:'?'#?'+destination.searchParams.toString():destination.pathname+destination.search;
  history[replace?'replaceState':'pushState'](null,'',address);
}
function navigate(to,replace=false) {
  changeAddress(to,replace);
  openRoute();
}
async function openRoute() {
  const version=++routeVersion;
  if (unmountPractice) {unmountPractice();unmountPractice=null;}
  params=new URLSearchParams(location.hash.startsWith('#?')?location.hash.slice(2):location.search);
  book=Number(params.get('book'));test=Number(params.get('test'));skill=params.get('skill');
  inTest=libraryBooks.includes(book) && [1,2,3,4].includes(test);
  const custom=!inTest && params.get('library')==='custom' && customWriting.find(a=>a.id===params.get('writing'));
  if(custom){book='custom';test=custom.id;skill='Writing';}
  practice=Boolean(custom) || (inTest && skills.includes(skill));
  materials=inTest && !practice && params.get('view')==='materials';
  testId=book+'-'+test;
  testFolder='./Cambridge Practice Tests/Cambridge IELTS '+book+' Academic/Test '+test+'/';
  const library=params.get('library');
  selectedBook=library==='custom'?'custom':libraryBooks.includes(Number(library))?Number(library):18;
  const studyView=!inTest && params.get('view');
  const studyTitle=studyView==='collocations'?'Topic collocations':studyView==='dictionary'?'Practice dictionary':studyView==='reviews'?'Writing reviews':studyView==='patterns'?'Writing patterns':studyView==='structures'?'Writing structures':'';
  const title=custom?custom.title:inTest?'Cambridge '+book+' · Test '+test:studyTitle || 'Practice dashboard';
  document.title=(practice?skill+' · ':materials?'Extracted materials · ':'')+title;
  document.getElementById('title').textContent=title;
  document.getElementById('location').textContent=practice?title+' · '+skill:'Academic';
  document.body.classList.toggle('inpractice',practice);
  document.getElementById('dashboard').hidden=practice;
  const loading=document.getElementById('route-loading');
  loading.hidden=!(practice || materials);
  practiceHost.hidden=true;
  const back=document.getElementById('back');
  back.hidden=!practice;
  back.href=custom?'index.html?library=custom':url(book,test);
  back.textContent=custom?'Custom library ↗':'Test results ↗';
  const download=document.getElementById('practice-export');
  download.hidden=!practice || Boolean(custom);download.onclick=()=>exportResults(true);
  backup.hidden=Boolean(studyTitle);
  restore.hidden=!localTracker || Boolean(studyTitle);
  backup.textContent=inTest?'Download test results':'Export results';
  content.replaceChildren();practiceRoot.replaceChildren();
  message(!localTracker && !practice && !studyTitle?'Read-only tracker. Online practice stays in this browser. Download your results to import them into your local tracker.':'');
  if (practice || materials) {
    const target=practice?practiceRoot:content;
    loading.querySelector('span').textContent=materials?'Loading test materials…':'Loading '+skill.toLowerCase()+' practice…';
    try {
      const pack=custom?{Writing:customWritingData(custom)}:await loadPack(testId);
      if (version!==routeVersion)return;
      if (practice) {
        unmountPractice=mountPractice(practiceHost,practiceRoot,book,test,skill,pack[skill],Number(params.get('part')));
        const stylesheet=practiceRoot.querySelector('link[rel=stylesheet]');
        if (!stylesheet.sheet) await new Promise((resolve,reject)=>{
          stylesheet.onload=resolve;
          stylesheet.onerror=()=>reject(new Error('Practice stylesheet unavailable'));
        });
      } else render();
    } catch (error) {
      if (version!==routeVersion)return;
      console.error(error);
      if (unmountPractice) {unmountPractice();unmountPractice=null;}
      const retry=node('button','Retry');retry.onclick=openRoute;
      target.replaceChildren(node('p','This test could not load.'),retry);
    } finally {
      if (version===routeVersion) {
        loading.hidden=true;
        practiceHost.hidden=!practice;
      }
    }
  } else render();
  if(version===routeVersion) {
    if(!practice && selectedBook==='custom' && content.querySelector('.book-picker'))content.querySelector('.book-picker').scrollIntoView({block:'center'});
    else window.scrollTo(0,0);
  }
}

document.addEventListener('click',event=>{
  if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
  const a=event.composedPath().find(el=>el instanceof HTMLAnchorElement);
  if(!a || a.hasAttribute('download') || (a.target && a.target!=='_self'))return;
  const target=new URL(a.href);
  const entry=new URL('index.html',location.href);
  if(target.origin!==entry.origin || target.pathname!==entry.pathname)return;
  event.preventDefault();
  navigate(target);
});
window.addEventListener('popstate',openRoute);
window.addEventListener('storage',e=>{if(!practice && (e.key===null || e.key.startsWith(prefix)))render();});
openRoute();
