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
function taskReviewLink(item,task,label) {
  const button=link(label,reviewUrl(item,task.number),'button task-review-button');
  if(reviewedByExaminer(item,task)) button.append(examinerBadge());
  return button;
}
function appendTaskReviewButton(container,items,number) {
  const item=items.filter(r=>r.tasks.some(t=>t.number===number)).at(-1);
  if(item)container.append(taskReviewLink(item,item.tasks.find(t=>t.number===number),'Review Task '+number));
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
    for(const task of item.tasks) buttons.append(taskReviewLink(item,task,'Review Task '+task.number+' · '+task.title));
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
  if(reviewedByExaminer(item,task)) content.querySelector('.review-meta').append(examinerBadge());
  const workspace = 'reviews/examiner.html?submission='+encodeURIComponent(item.id)+'&task='+number;
  content.append(link('Open examiner workspace',workspace,'button examiner-link'));
  const columns=node('div',undefined,'writing-review-columns');
  const essay=node('section',undefined,'submitted-writing'), notes=node('aside',undefined,'writing-feedback');
  essay.append(node('h2','Your submission'));
  const examiner = examinerReview(item,task);
  if (examiner) {
    const section = node('section',undefined,'examiner-source');
    section.append(node('h2','Examiner feedback'));
    let start=0;
    for(const [i,paragraph] of examiner.document.content.entries()) {
      const block=node('section',undefined,'examiner-paragraph');
      const para=node('p',undefined,'word-paragraph');
      for(const run of paragraph.content) {
        const color=run.marks?.find(mark=>mark.type==='textColor');
        para.append(color?.attrs.color==='red' ? node('em',run.text,'word-edit') : run.text);
      }
      const jump=node('button','Compare paragraph '+(i+1));
      jump.type='button';
      jump.onclick=()=>{
        const target=document.getElementById('original-'+i);
        target.focus();target.scrollIntoView({block:'nearest'});
      };
      block.append(jump,para);
      const end=start+para.textContent.length;
      for(const comment of examiner.comments) {
        if(comment.from<start || comment.from>=end) continue;
        const card=node('div',undefined,'excerpt-comment');
        card.append(node('blockquote',comment.quote),node('p',comment.text));
        block.append(card);
      }
      start=end+1;
      section.append(block);
    }
    if(examiner.general) {
      const notesList=node('ul');
      for(const note of examiner.general.split('\n')) notesList.append(node('li',note));
      section.append(node('h3','Overall feedback'),notesList);
    }
    notes.append(section);
  }
  notes.append(node('h2','Practice feedback'));
  const body=node('div',undefined,'submitted-text');
  const anchors=[], cards=[];
  let offset=0;
  const located=task.comments.map((comment,i)=>({comment,i,start:task.text.indexOf(comment.quote)}))
    .sort((a,b)=>a.start-b.start);
  for (const [n,paragraph] of task.text.split('\n\n').entries()) {
    const p=node('p',undefined,'original-paragraph');
    p.id='original-'+n;
    p.tabIndex=-1;
    let next=offset;
    for (const {comment,i,start} of located) {
      if (start<next || start+comment.quote.length>offset+paragraph.length) continue;
      p.append(task.text.slice(next,start));
      const mark=node('button',comment.quote,'writing-excerpt');
      mark.type='button';
      mark.setAttribute('aria-label',comment.quote+' · Comment '+(i+1));
      mark.onclick=()=>cards[i].focus();
      anchors[i]=mark;
      p.append(mark);
      next=start+comment.quote.length;
    }
    p.append(task.text.slice(next,offset+paragraph.length));
    body.append(p);
    offset+=paragraph.length+2;
  }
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
