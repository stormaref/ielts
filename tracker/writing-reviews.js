'use strict';

function reviewsForTest(b,t) {
  return writingSubmissions.filter(item=>item.book===b && item.test===t).sort((a,b)=>a.date.localeCompare(b.date));
}
function taskScore(task) {
  if (task.examinerBand != null) return task.examinerBand;
  return task.scores.reduce((sum,v)=>sum+v,0)/task.scores.length;
}
function practiceBand(mean) {return Math.round(mean*2)/2;}
function writingEstimate(item) {
  const one=item.tasks.find(t=>t.number===1), two=item.tasks.find(t=>t.number===2);
  return one && two ? practiceBand((taskScore(one)+2*taskScore(two))/3) : null;
}
function reviewUrl(item,part=item.tasks[0].number) {
  return 'reviews/task-'+part+'.html?submission='+encodeURIComponent(item.id);
}
function appendTaskReviewButton(container,items,number) {
  const item=items.filter(r=>r.tasks.some(t=>t.number===number)).at(-1);
  if(item)container.append(link('Review Task '+number,reviewUrl(item,number),'button task-review-button'));
}
function renderReviewLibrary() {
  document.getElementById('title').textContent='Writing reviews';
  content.append(link('← Dashboard','index.html'));
  for(const item of [...writingSubmissions].sort((a,b)=>b.date.localeCompare(a.date))) {
    const box=node('section',undefined,'recorded-score');
    const estimate=writingEstimate(item);
    box.append(node('h2','Cambridge '+item.book+' · Test '+item.test),
      node('p',item.date+(estimate==null?'':' · Estimated Writing band '+estimate.toFixed(1))));
    const buttons=node('div',undefined,'study-actions');
    for(const task of item.tasks) buttons.append(link('Review Task '+task.number+' · '+task.title,reviewUrl(item,task.number),'button'));
    box.append(buttons);
    content.append(box);
  }
}
function renderWritingReview(number) {
  const content=document.getElementById('content');
  content.replaceChildren();
  const id=new URLSearchParams(location.search).get('submission');
  const items=writingSubmissions.filter(item=>item.tasks.some(task=>task.number===number));
  const item=id ? items.find(r=>r.id===id) : items.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
  content.append(link('← Writing reviews','index.html?view=reviews','button'));
  if(!item){content.append(node('p','This task review is unavailable.'));return;}
  const task=item.tasks.find(t=>t.number===number);
  const title='Task '+number+' review · '+task.title;
  document.title=title+' · Cambridge '+item.book+' Test '+item.test;
  document.getElementById('title').textContent=title;
  content.append(node('p','Cambridge '+item.book+' · Test '+item.test+' · '+item.date+
    (task.examinerBand != null ? ' · Examiner task band ' : ' · Estimated task band ')+practiceBand(taskScore(task)).toFixed(1),'review-meta'));
  const columns=node('div',undefined,'writing-review-columns');
  const essay=node('section',undefined,'submitted-writing'), notes=node('aside',undefined,'writing-feedback');
  essay.append(node('h2','Your submission'));
  notes.append(node('h2',task.examinerBand != null ? 'Practice feedback on your essay' : 'Feedback beside your text'));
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
  criteria.append(node('h2',task.examinerBand != null ? 'Practice feedback by criterion' : 'Why this estimate'));
  const labels=[task.number===1?'Task achievement':'Task response','Coherence and cohesion','Lexical resource','Grammatical range and accuracy'];
  task.rationales.forEach((reason,i)=>criteria.append(node('h3',labels[i]+' · '+task.scores[i]),node('p',reason)));
  criteria.append(node('p',task.strength));
  criteria.append(node('p',task.examinerBand != null ? 'These criterion estimates and comments come from your practice review. Your examiner supplied the task band above.' : 'This task estimate gives equal weight to the four criterion marks.','quiet'));
  content.append(criteria);
  content.append(link('Open practice dictionary','index.html?view=dictionary&use='+encodeURIComponent('Academic Task '+task.number),'button'));
}
