'use strict';

// The assignment uses the same prompt as the study guide, with an independent timed draft.
const customWriting = [
  {id:'gap-year', title:'Advantage/Disadvantage on Education', minutes:40, task:2}
];

function customWritingUrl(id) {
  return 'index.html?library=custom&writing='+encodeURIComponent(id);
}

function customWritingData(item) {
  const prompt=writingStructures[item.task].find(plan=>plan.id===item.id).prompt;
  const section=node('section',undefined,'section');
  const question=node('article');
  question.tabIndex=0;
  question.append(node('div','Academic Writing · Task '+item.task,'kicker'),
    node('h2',item.title),node('p','You should spend about '+item.minutes+' minutes on this task.'),
    node('p',prompt),node('p','Give reasons for your answer and include relevant examples from your own knowledge or experience.'),
    node('strong','Write at least 250 words.'));
  const response=node('section',undefined,'response');
  response.setAttribute('aria-label','Response panel');
  const head=node('div',undefined,'answerhead');
  const label=node('label','Task '+item.task+' response');
  const field=node('textarea');
  field.id=field.name=label.htmlFor='task'+item.task;
  field.spellcheck=false;
  field.autocomplete='off';
  field.setAttribute('autocorrect','off');
  const count=node('span','0 words','count');
  count.dataset.for=field.id;
  head.append(label,count);
  response.append(head,field);
  section.append(question,response);
  return {minutes:item.minutes,standaloneTask:item.task,title:item.title,prompt,parts:[section.outerHTML]};
}

function customWritingLibrary() {
  const block=node('section',undefined,'book-list');
  block.setAttribute('aria-label','Custom writing assignments');
  for(const item of customWriting) {
    const row=node('article',undefined,'custom-writing');
    const info=node('div');
    const state=partState('custom',item.id,'Writing',item.task);
    const text=draft('custom',item.id,'Writing').answers['task'+item.task] || '';
    const words=text.match(/\S+/g)?.length || 0;
    info.append(node('h3',item.title),node('small','Writing Task '+item.task+' · '+item.minutes+' minutes · '+words+' words'));
    const action=state==='Not started'?'Start writing':state==='Needs review'?'Open answer':'Resume writing';
    row.append(info,node('strong',state,'status state-'+state.toLowerCase().replace(/ /g,'-')),
      link(action+' →',customWritingUrl(item.id),'button'));
    block.append(row);
  }
  return block;
}
