'use strict';

const collocationRatings = new Map();
function renderCollocations(){
  const topic=collocationTopics.find(t=>t.id===params.get('topic')) || collocationTopics[0];
  const set=topic.sets[Number(params.get('set'))-1] || topic.sets[0];
  const all=collocationTopics.flatMap(t=>t.sets.flatMap(s=>s.entries));
  const storageKey=entry=>'ielts.collocations.v1/'+entry.term;
  function rating(entry){
    try {return collocationRatings.get(entry.term) || localStorage.getItem(storageKey(entry));}
    catch {return collocationRatings.get(entry.term);}
  }
  function rate(entry,key){
    try {
      localStorage.setItem(storageKey(entry),key);
      collocationRatings.delete(entry.term);
    } catch {
      collocationRatings.set(entry.term,key);
      message('Storage is unavailable. Recall progress will last until you reload.');
    }
    refreshCounts();
  }
  function topicUrl(t,index=0){
    return 'index.html?view=collocations&topic='+t.id+'&set='+(index+1);
  }
  const intro=node('div',undefined,'test-intro');
  intro.append(link('← Dashboard','index.html'),node('span','Learn three phrases, then use one in a 30-second answer.'));
  const layout=node('div',undefined,'collocations');
  const topics=node('nav'), list=node('div',undefined,'topic-list'), panel=node('section');
  topics.setAttribute('aria-label','Collocation topics');
  const total=node('strong'), meter=node('progress'), picker=node('select');
  picker.setAttribute('aria-label','Choose a topic');
  picker.onchange=()=>navigate(new URL(picker.value,location.href));
  const counts=collocationTopics.map(t=>{
    const a=link(t.name,topicUrl(t)), count=node('span');
    const option=new Option(t.name,topicUrl(t),false,t===topic);
    picker.add(option);
    if(t===topic)a.setAttribute('aria-current','page');
    a.append(count);list.append(a);
    return {t,count,option};
  });
  const retry=node('button');
  topics.append(total,meter,picker,list,retry);
  layout.append(topics,panel);
  content.append(intro,layout);
  function refreshCounts(){
    const recalled=entries=>entries.filter(e=>rating(e)==='recalled').length;
    total.textContent=recalled(all)+' of '+all.length+' recalled';
    meter.max=all.length;meter.value=recalled(all);
    meter.setAttribute('aria-label',total.textContent);
    for(const {t,count,option} of counts){
      const entries=t.sets.flatMap(s=>s.entries);
      count.textContent=recalled(entries)+'/'+entries.length;
      option.textContent=t.name+' · '+count.textContent;
    }
    const missed=all.filter(e=>rating(e)==='again');
    retry.hidden=!missed.length;
    retry.textContent=missed.length>3?'Review 3 of '+missed.length+' missed':'Review missed ('+missed.length+')';
    retry.onclick=()=>{
      const pool=missed.slice();
      const round=[];
      while(pool.length && round.length<3)round.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
      practise(round);
    };
  }
  function practise(entries){
    practiseVocabulary(panel,entries,{
      labelFor:entry=>collocationTopics.find(t=>t.sets.some(s=>s.entries.includes(entry))).name,
      rate,backLabel:'Back to phrases',onBack:browse
    });
  }
  function browse(){
    refreshCounts();
    const start=node('button','Practise these three','topic-start');
    start.onclick=()=>practise(set.entries);
    const header=node('div',undefined,'cardhead');
    header.append(node('h2',topic.name),start);
    const tabs=node('nav',undefined,'topic-sets');
    tabs.setAttribute('aria-label','Phrase sets');
    topic.sets.forEach((s,i)=>{
      const a=link((i+1)+' · '+s.name,topicUrl(topic,i));
      if(s===set)a.setAttribute('aria-current','page');
      tabs.append(a);
    });
    panel.replaceChildren(header,tabs);
    for(const entry of set.entries){
      const card=node('article'), phrase=node('div'), example=node('p');
      const state=rating(entry);
      const status=state==='recalled'?' · Recalled':state==='again'?' · Review again':'';
      const source='PDF '+(entry.pages.length===1?'p. ':'pp. ')+entry.pages.join(', ');
      phrase.append(node('h3',entry.term),node('p',entry.meaning),node('small',source+status));
      const [before,after]=entry.example.split('{}');
      example.append(before,node('mark',entry.term),after);
      card.append(phrase,example);panel.append(card);
    }
    const speaking=node('aside');
    speaking.append(node('strong','Say it aloud'),node('p',set.question));
    if(topic.id==='education')speaking.append(link('Write the gap-year essay →',customWritingUrl('gap-year')));
    panel.append(speaking,node('small','Phrases from Alireza Memarzadeh’s IELTS Maximiser Speaking. Page numbers refer to the PDF. Examples are original.'));
  }
  browse();
}
