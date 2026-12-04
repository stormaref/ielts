'use strict';

function reviewsForTest(b,t) {
  return writingSubmissions.filter(item=>item.book===b && item.test===t).sort((a,b)=>a.date.localeCompare(b.date));
}
function taskMean(task) {
  return task.scores.reduce((sum,v)=>sum+v,0)/task.scores.length;
}
function practiceBand(mean) {return Math.round(mean*2)/2;}
function writingEstimate(item) {
  const one=item.tasks.find(t=>t.number===1), two=item.tasks.find(t=>t.number===2);
  return one && two ? practiceBand((taskMean(one)+2*taskMean(two))/3) : null;
}
function reviewUrl(item,part=item.tasks[0].number) {
  return url(item.book,item.test)+'&view=writing-review&submission='+encodeURIComponent(item.id)+'&part='+part;
}
function appendWritingResults(container,items) {
  if (!items.length) return;
  const box=node('section',undefined,'recorded-score');
  box.append(node('h2','Reviewed Writing'));
  for (const item of items) {
    const score=writingEstimate(item), line=node('p');
    line.append(link(item.date+' · '+(score==null?'Partial submission':'Estimated band '+score.toFixed(1)),reviewUrl(item)));
    box.append(line);
    for(const task of item.tasks) box.append(link('Task '+task.number+' review',reviewUrl(item,task.number),'review-task-link'));
  }
  container.append(box);
}
function renderWritingReview() {
  const items=reviewsForTest(book,test);
  const item=items.find(i=>i.id===params.get('submission')) || items.at(-1);
  content.append(link('← Test results',url(book,test)));
  if (!item) {content.append(node('p','No reviewed writing for this test yet.'));return;}
  const task=item.tasks.find(t=>t.number===Number(params.get('part'))) || item.tasks[0];
  document.getElementById('title').textContent='Writing review · Cambridge '+book+' · Test '+test;
  const nav=node('nav',undefined,'review-tabs');
  nav.setAttribute('aria-label','Reviewed tasks');
  for (const t of item.tasks) {
    const a=link('Task '+t.number+' · '+t.title,reviewUrl(item,t.number));
    if (t===task) a.setAttribute('aria-current','page');
    nav.append(a);
  }
  const estimate=writingEstimate(item);
  content.append(nav,node('p',item.date+' · Task '+task.number+' estimate '+practiceBand(taskMean(task)).toFixed(1)+
    (estimate==null?'':' · Combined Writing estimate '+estimate.toFixed(1)),'review-meta'));
  const columns=node('div',undefined,'writing-review-columns');
  const essay=node('section',undefined,'submitted-writing'), notes=node('aside',undefined,'writing-feedback');
  essay.append(node('h2','Your submission'));
  notes.append(node('h2','Feedback beside your text'));
  const body=node('div',undefined,'submitted-text');
  const anchors=[], cards=[];
  let position=0;
  const located=task.comments.map((comment,i)=>({comment,i,start:task.text.indexOf(comment.quote)}))
    .sort((a,b)=>a.start-b.start);
  for (const {comment,i,start} of located) {
    if (start<position) continue;
    body.append(task.text.slice(position,start));
    const mark=node('button',comment.quote,'writing-excerpt');
    mark.type='button';
    mark.setAttribute('aria-label',comment.quote+' · Comment '+(i+1));
    mark.onclick=()=>cards[i].focus();
    anchors[i]=mark;
    body.append(mark);
    position=start+comment.quote.length;
  }
  body.append(task.text.slice(position));
  essay.append(body);
  for(const [i,comment] of task.comments.entries()) {
    const card=node('section',undefined,'excerpt-comment');
    card.tabIndex=-1;
    card.append(node('h3',(i+1)+'. '+comment.label));
    const source=node('button',comment.quote,'quoted-excerpt');
    source.type='button';source.onclick=()=>anchors[i]?.focus();
    card.append(source,node('p',comment.reason),node('strong','Possible revision'),node('p',comment.revision));
    cards[i]=card;notes.append(card);
  }
  columns.append(essay,notes);
  content.append(columns);
  const criteria=node('section',undefined,'review-detail');
  criteria.append(node('h2','Why this estimate'));
  const labels=[task.number===1?'Task achievement':'Task response','Coherence and cohesion','Lexical resource','Grammatical range and accuracy'];
  task.rationales.forEach((reason,i)=>criteria.append(node('h3',labels[i]+' · '+task.scores[i]),node('p',reason)));
  criteria.append(node('p',task.strength));
  if (item.moderation) criteria.append(node('h3','Second assessment'),node('p',item.moderation));
  criteria.append(node('p','Practice estimates use the four criterion marks equally. The combined estimate weights Task 2 twice and rounds at the end.','quiet'));
  content.append(criteria);
  const style=node('section',undefined,'review-detail');
  style.append(node('h2','Patterns in your writing'));
  const observed=new Map();
  for (const submission of writingSubmissions.filter(s=>s.date<=item.date)) for (const t of submission.tasks) {
    for (const c of t.comments.filter(c=>c.pattern)) {
      if (!observed.has(c.pattern)) observed.set(c.pattern,new Map());
      observed.get(c.pattern).set(submission.id+'/'+t.number,{submission,t,c});
    }
  }
  for(const pattern of new Set(task.comments.map(c=>c.pattern).filter(Boolean))) {
    const examples=[...observed.get(pattern).values()];
    style.append(node('h3',pattern+' · '+examples.length+(examples.length===1?' response':' responses')));
    if (examples.at(-1).c.insight) style.append(node('p',examples.at(-1).c.insight));
    for (const {submission,t,c} of examples) {
      const p=node('p');
      p.append(link('Cambridge '+submission.book+' · Test '+submission.test+' · Task '+t.number,reviewUrl(submission,t.number)),
        ' — “'+c.quote+'”');
      style.append(p);
    }
  }
  if (style.children.length>1) content.append(style);
}
