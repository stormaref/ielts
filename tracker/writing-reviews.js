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
function writingResultLabel(item) {
  const combined=writingEstimate(item);
  if(combined!=null) {
    const label=item.tasks.every(t=>t.examinerBand!=null)?'Writing band ':'Estimated Writing band ';
    return label+combined.toFixed(1);
  }
  const task=item.tasks[0];
  const label=task.examinerBand!=null?'examiner band':'estimated band';
  return 'Task '+task.number+' · '+label+' '+practiceBand(taskScore(task)).toFixed(1);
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
  const tools=node('nav',undefined,'study-actions');
  tools.append(link('← Dashboard','index.html','button'),link('Writing structures',structureUrl(2),'button'),
    link('Practise my writing patterns','index.html?view=patterns','button'));
  content.append(tools);
  for(const item of [...writingSubmissions].sort((a,b)=>b.date.localeCompare(a.date))) {
    const box=node('section',undefined,'recorded-score');
    box.append(node('h2','Cambridge '+item.book+' · Test '+item.test),
      node('p',item.date+' · '+writingResultLabel(item)));
    const buttons=node('div',undefined,'study-actions');
    for(const task of item.tasks) buttons.append(taskReviewLink(item,task,'Review Task '+task.number+' · '+task.title));
    box.append(buttons);
    content.append(box);
  }
}
function comparisonParagraph(original,revised,changes) {
  const paragraph=node('p',undefined,'word-paragraph comparison-text');
  for(const part of ReviewComparison.compareWording(original,revised)) {
    if(part.text!=null) {
      paragraph.append(part.text);
      continue;
    }
    const change=node('span',undefined,'word-change');
    if(part.removed) change.append(node('del',part.removed));
    if(part.added) change.append(node('ins',part.added));
    if(part.removed.trim() || part.added.trim()) changes.push(change);
    paragraph.append(change);
  }
  return paragraph;
}

function comparisonControls(section,changes) {
  const bar=node('div',undefined,'comparison-bar');
  const toggle=node('button','Revised text');
  const legend=node('span',undefined,'comparison-key');
  legend.append(node('del','Removed'),node('ins','Added'));
  const navigation=node('div',undefined,'change-navigation');
  const count=node('span',changes.length+' changes');
  count.setAttribute('aria-live','polite');
  let current=-1;
  function move(step) {
    changes[current]?.classList.remove('current-change');
    current=current<0 ? (step>0 ? 0 : changes.length-1) : (current+step+changes.length)%changes.length;
    const target=changes[current];
    target.classList.add('current-change');
    count.textContent=(current+1)+' of '+changes.length;
    target.scrollIntoView({block:'center',inline:'nearest'});
  }
  for(const [step,label] of [[-1,'Previous change'],[1,'Next change']]) {
    const button=node('button',step<0?'↑':'↓');
    button.setAttribute('aria-label',label);
    button.title=label;
    button.onclick=()=>move(step);
    navigation.append(button);
  }
  navigation.prepend(count);
  toggle.onclick=()=>{
    const revised=section.classList.toggle('show-revised');
    toggle.textContent=revised?'Show changes':'Revised text';
    navigation.hidden=revised || !changes.length;
    legend.hidden=revised;
  };
  navigation.hidden=!changes.length;
  bar.append(legend,navigation,toggle);
  return bar;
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
  content.append(node('p','Cambridge '+item.book+' · Test '+item.test+' · '+(task.date || item.date)+
    (task.examinerBand != null ? ' · Examiner task band ' : ' · Estimated task band ')+practiceBand(taskScore(task)).toFixed(1),'review-meta'));
  if(reviewedByExaminer(item,task)) content.querySelector('.review-meta').append(examinerBadge());
  const workspace = 'reviews/examiner.html?submission='+encodeURIComponent(item.id)+'&task='+number;
  content.append(link('Open examiner workspace',workspace,'button examiner-link'));
  const columns=node('div',undefined,'writing-review-columns');
  const essay=node('section',undefined,'submitted-writing'), notes=node('aside',undefined,'writing-feedback');
  essay.append(node('h2','Your submission'));
  if(task.figureAlt) {
    const figure=node('details',undefined,'review-figure');
    const graph=node('img');
    graph.alt=task.figureAlt;
    graph.src='Cambridge Practice Tests/Cambridge IELTS '+item.book+' Academic/Test '+item.test+'/Source text/figures/writing-task-1.jpg';
    figure.append(node('summary','View the original graph'),graph);
    essay.append(figure);
  }
  const examiner = examinerReview(item,task);
  if (examiner) {
    const section = node('section',undefined,'examiner-source');
    section.append(node('h2','Examiner feedback'));
    const originals=task.text.split('\n\n'),changes=[];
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
        if(target) { target.focus();target.scrollIntoView({block:'nearest'}); }
      };
      const comparison=comparisonParagraph(originals[i] || '',para.textContent,changes);
      if(i<originals.length) block.append(jump);
      block.append(comparison,para);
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
    for(const deleted of originals.slice(examiner.document.content.length)) {
      section.append(comparisonParagraph(deleted,'',changes));
    }
    section.querySelector('h2').after(comparisonControls(section,changes));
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
  if(task.model) {
    const example=node('section',undefined,'review-detail practice-model');
    const count=text=>text.trim().split(/\s+/).length;
    example.append(node('h2','Sample report'),node('p',count(task.model)+' words · Your report has '+count(task.text)+' words','quiet'));
    for(const paragraph of task.model.split('\n\n'))example.append(node('p',paragraph));
    example.append(link('Practise writing an overview','index.html?view=patterns&focus=overview','button pattern-link'));
    content.append(example);
  }
  const criteria=node('section',undefined,'review-detail');
  criteria.append(node('h2',task.examinerBand != null ? 'Practice feedback by criterion' : 'Why this estimate'));
  const labels=[task.number===1?'Task achievement':'Task response','Coherence and cohesion','Lexical resource','Grammatical range and accuracy'];
  task.rationales.forEach((reason,i)=>criteria.append(node('h3',labels[i]+' · '+task.scores[i]),node('p',reason)));
  criteria.append(node('p',task.strength));
  criteria.append(node('p',task.examinerBand != null ? 'These criterion estimates and comments come from your practice review. Your examiner supplied the task band above.' : 'This task estimate gives equal weight to the four criterion marks.','quiet'));
  content.append(criteria);
  content.append(link('Open practice dictionary','index.html?view=dictionary&use='+encodeURIComponent('Academic Task '+task.number),'button'));
}
