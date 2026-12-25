'use strict';

// Each group can be extended when another submitted essay is reviewed.
// Each example uses {} where the target expression belongs.
const rehearsal='Speaking rehearsal';
const vocabularyGroups = [
  {submission:'18-1-2026-12-04',task:1,use:'Academic Task 1',entries:[
    ['increased by','Verb pattern','use by after the verb to give the size of a change',null,'Malaysia’s urban share {} ten percentage points, from 30% to 40%.'],
    ['an increase of','Noun pattern','use of after the noun to give the size of a change',null,'The rise from 30% to 40% represents {} ten percentage points.'],
    ['followed similar trends','Collocation','changed in much the same way','kept the same distance','During the first two decades, the figures for Thailand and Indonesia {}.'],
    ['stood at','Collocation','was at a particular numerical level','Malaysia were exactly 30%','In 1970, the figure for Malaysia {} 30%.'],
    ['edged up','Collocation','increased by a small amount','experienced a slight increase','The urban share of the Philippines {} between 1970 and 1980.'],
    ['at a similar rate','Collocation','at roughly the same speed','at almost same velocity','For a time, the two urban shares increased {}.'],
    ['converged','Verb','came together after being different','met eachother in just below 30%','The figures for Thailand and Indonesia {} at around 30% in 2000.'],
    ['overtook','Verb','moved ahead of a previously higher figure','became equal in percentage','After the two figures drew level, Indonesia {} the Philippines.'],
    ['peaked at','Collocation','reached the highest value during the period','which had been its peak back then','Before declining, the figure for the Philippines {} just under 50% in 1990.'],
    ['is projected to','Collocation','is expected to reach a future level according to a forecast','the same increase would happen','Malaysia’s urban share {} exceed 80% by 2040.'],
    ['percentage points','Measurement','the arithmetic difference between two percentages',null,'A rise from 30% to 40% is an increase of ten {}.']
  ]},
  {submission:'18-1-2026-12-04',task:2,use:'Academic Task 2',entries:[
    ['pursue knowledge','Collocation','actively seek a deeper understanding','science ought to be seeken','Researchers should be free to {} before its practical value is clear.'],
    ['give priority to','Collocation','treat something as more important than competing aims','limiting them to only do so','A government may {} medical research while still funding basic physics.'],
    ['breakthroughs','Noun','important advances that substantially change what is possible','breaking changes','Work motivated by curiosity can lead to scientific {}.'],
    ['by-product','Noun','a secondary result of an activity','a side product of science and technology','A practical invention can be a {} of basic research.'],
    ['driven by curiosity','Collocation','motivated by the desire to understand something','sheer curiosity','Some discoveries begin with a question {}.'],
    ['shed light on','Idiom · neutral','help explain or clarify something','shed a light on the other belief','Research into gravity can {} how planets move.'],
    ['indispensable','Adjective','so important that something would be difficult to do without it','indispencible','Reliable measurements are {} to a scientific investigation.'],
    ['have far-reaching implications','Collocation','have important consequences across different areas',null,'A discovery in theoretical physics can {} for other disciplines.'],
    ['in its own right','Idiom · neutral','because of its own qualities, independently of other benefits','for the sake of science itself','Understanding the universe has value {}.']
  ]},
  {submission:'18-1-2026-12-04',task:2,use:'Speaking',entries:[
    ['take its toll on','Idiom · neutral','gradually harm or weaken something','can takes its toll on','A long commute can {} my health.'],
    ['in the long run','Idiom · conversational','over a long period, after the immediate effects',null,'The research was expensive, but I think it paid off {}.'],
    ['a double-edged sword','Idiom · conversational','something with both a benefit and a drawback',null,'For me, working from home is {}: I save time, but I miss my colleagues.'],
    ['get to the bottom of','Idiom · conversational','find the real cause of a problem',null,'I like science because I enjoy trying to {} a mystery.'],
    ['a case in point','Idiom · neutral','a specific example that illustrates a claim',null,'Some inventions find unexpected uses. My phone’s navigation system is {}.']
  ]},
  {submission:'18-2-2026-12-10',task:2,use:'Speaking',entries:[
    ['commissioned', 'Verb', 'formally asked for something to be made or built', null, 'The ruler {} a palace and hired local craftspeople to build it.'],
    ['charge admission', 'Collocation', 'ask visitors to pay to enter', null, 'Some independent galleries {} to help pay for exhibitions.'],
    ['cover their costs', 'Collocation', 'earn enough to pay their expenses', null, 'Ticket sales can help independent artists {}.']
  ]},
  {submission:'18-2-2026-12-10',task:1,use:'Academic Task 1',entries:[
    ["income bracket", "Collocation", "a range of incomes used to group households", "annual compensation", "The largest {} in 2015 was the group earning at least $100,000."],
    ["remained broadly stable", "Collocation", "changed very little over a period", "had been the same number", "The number in the $50,000–$74,999 bracket {} at about 21 million."],
    ["regained the lead", "Collocation", "returned to first place after another group briefly moved ahead", "was the highest among all back then", "The highest-income bracket {} in 2015."],
    ["rose sharply", "Collocation", "increased noticeably over a short period", "experienced a big flop in number", "Between 2011 and 2015, the number in the top bracket {} to roughly 33 million."]
  ]},
  {submission:'18-2-2026-12-10',task:2,use:'Academic Task 2',entries:[
    ["devote time to", "Verb pattern", "give time to an activity; follow “to” with a noun or an -ing form", "dedicate their whole time and attention on studying", "Students on clinical placements must {} practising under supervision."],
    ["core requirements", "Collocation", "the compulsory elements of a course or degree", "what university planned for them", "An elective can broaden a degree once students have met its {}."],
    ["at the intersection of", "Academic expression", "where two fields meet or overlap", "in the relation of multiple subjects", "Medical imaging draws on research {} physics and medicine."],
    ["draw on", "Phrasal verb", "make use of knowledge, experience or another resource", "explore other fields", "A computer scientist can {} linear algebra to understand a model’s predictions."],
    ["strike a balance", "Idiom · neutral", "give two competing needs an appropriate share of attention", "dedicate their whole time and attention just to blindly get a qualification", "An elective can help students {} between breadth and depth."]
  ]},
  {submission:'18-3-2026-12-17',task:1,use:'Academic Task 1',entries:[
    ['has been converted into','Passive verb','has changed from one use to another','altered to','The former reading room {} a computer room.'],
    ['has been enlarged','Passive verb','has been made bigger','some rooms structre','The room in the upper left corner {} to provide space for storytelling.'],
    ['now houses','Verb','currently contains or provides space for something','the CD and videos room altered to storytelling events', 'The former media room {} the children’s fiction collection.'],
    ['has been relocated to','Passive verb','has been moved to a different position',null,'The adult fiction section {} the right side of the building.'],
    ['occupies the site of','Location','stands in the same place as an earlier feature','This cafe used to be the enquiry desk','The café now {} the old enquiry desk.'],
    ['has been replaced by','Passive verb','has given way to a new feature in the same place','replaced by a 3 sections','The children’s book room {} a lecture room.'],
    ['immediately to the right of','Location','directly beside something on its right','in the south eastern side','The café is {} the entrance.'],
    ['formerly','Adverb','at an earlier time','used to be where they stored','The room now used for lectures was {} the children’s section.']
  ]},
  {submission:'18-3-2026-12-17',task:2,use:'Academic Task 2',entries:[
    ['rural depopulation','Noun phrase','a decline in the number of people living in the countryside','leaving the countryside to be less populated','One consequence of {} is that village schools may have too few pupils to stay open.'],
    ['an idealised view of','Collocation','a picture of something that overlooks its practical difficulties','eye pleasing mental images of','Television can give viewers {} life in the countryside.'],
    ['labour shortages','Collocation','a situation in which employers cannot find enough workers',null,'Farms may face {} at harvest time when young adults move away.'],
    ['have access to','Verb pattern','be able to use a service or facility. As a verb, access takes the object directly','They access to','Families in larger towns often {} more specialised services.'],
    ['far fewer','Comparison','a much smaller number of countable things','much less facilities','A small village may have {} secondary schools than a city.'],
    ['educational prospects','Collocation','the opportunities someone has to succeed in education','The future of their offsprings','Parents may decide to move to improve their children’s {}.'],
    ['out of reach','Idiom · neutral','unavailable because of distance, cost or another practical barrier',null,'Without a reliable bus service, the nearest college may be {} for rural pupils.'],
    ['outweigh','Verb','be more important than something else in a judgment','this change is positive, but to some extent','For many families, the benefits of better schooling {} the costs of moving.']
  ]},
  {submission:'18-4-2026-12-23',task:1,use:'Academic Task 1',entries:[
    ['month-on-month change','Measurement','the difference between one month and the month immediately before it','average monthly change in prices','The graph shows the {} in the price of each metal as a percentage.'],
    ['fluctuated the most','Comparison','showed the widest swings over a period','experienced a decrease over the given priod','Of the three metals, nickel {} during 2014.'],
    ['the rate of increase slowed','Trend','a value continued to rise, but at a slower pace','nickel have dropped to 4','Nickel prices rose by 6% in January, but {} to 4% in February.'],
    ['fell to','Verb pattern','reached a lower level. Use “by” for the size of the decrease','fell on 2','The monthly growth rate for zinc {} 2% in March.'],
    ['half a percentage point','Measurement','the gap between two rates such as 2% and 1.5%','0.5 percentage','The rate of increase for zinc fell by {} between March and April.'],
    ['held steady at','Collocation','stayed at the same numerical level','copper were consistant','The monthly change for copper {} −0.5% in May and June.'],
    ['the decline eased','Trend','the value continued to fall, but by less than before','nickel increased to -1','Nickel fell by 3% in June, but {} to 1% in July.'],
    ['for three consecutive months','Time expression','for three months in a row','For 2 month straight','From July to September, copper rose by 1% {}.'],
    ['returned to positive growth','Trend','began to rise again after a period of decline','they all experienced an increase','After falling in October, nickel and zinc {} in November.']
  ]},
  {submission:'18-4-2026-12-23',task:2,use:'Academic Task 2',entries:[
    ['life expectancy','Noun phrase','the average number of years a person is expected to live','people lifetime','Better living conditions have helped raise {} in many countries.'],
    ['put pressure on public finances','Collocation','make it harder for a government to pay for services and meet its commitments','bring negative implications for the governments','Rising pension costs can {}.'],
    ['draw a pension','Collocation','receive regular retirement payments','needing government financial support','Some people continue to work part-time after they start to {}.'],
    ['maintain a decent standard of living','Collocation','continue to afford essentials such as housing, food and heating','have a decent life','A state pension helps many older adults {}.'],
    ['be more likely to','Verb pattern','have a greater chance of doing or needing something','it is more probable for them to','People with several chronic conditions may {} need regular medical care.'],
    ['help build','Verb pattern','contribute to creating something. After “help”, use the base verb with or without “to”','helped building','Retired engineers can {} a skilled workforce by training apprentices.'],
    ['pass on their expertise','Collocation','share specialist knowledge gained through experience','can use their experience','Experienced nurses can {} by mentoring new staff.'],
    ['give back to the community','Idiom · neutral','contribute time or skills to the people around you','payback what they gave them','Some retirees {} by tutoring children at a local school.'],
    ['tip the balance in favour of','Idiom · neutral','give one side enough extra weight to decide a close comparison',null,'When parents are deciding where to live, help with childcare can {} moving closer to grandparents.'],
    ['deserve to have','Verb pattern','merit something. Use “deserve” followed by a noun or a to-infinitive','deserve having','After decades of work, retirees {} a secure income.']
  ]},
  {submission:'18-3-2026-12-17',task:2,use:'Academic Task 2',source:'Cambridge 18 · Test 3 · Task 2',entries:[
    ['recreational facilities','Collocation','places or equipment for leisure activities such as swimming or playing sport',null,'The new sports centre gives young people access to {} close to home.'],
    ['amenities','Plural noun','local services and facilities that make everyday life easier or more enjoyable',null,'Families may move to towns for easy access to {} such as shops, parks and libraries.'],
    ['deprived of','Adjective pattern','denied something important or necessary. Use this for a serious lack',null,'When the last bus route closes, some residents are {} their only means of reaching a hospital.'],
    ['lucrative jobs','Collocation','jobs that pay particularly well',null,'Graduates may leave rural areas to take up {} in the city.'],
    ['in turn','Linking phrase','connect one effect to the next step in a chain of consequences',null,'Falling enrolment can force a village school to close. This, {}, may prompt more families to leave.'],
    ['it is up to','Responsibility','identify who has the responsibility or power to act. Follow with a person or body and an infinitive',null,'If a village loses its bus service, {} the local council to arrange an alternative.']
  ]},
  {submission:'18-4-2026-12-23',task:2,use:'Academic Task 2',source:'Cambridge 18 · Test 4 · Task 2',entries:[
    ['take advantage of','Verb phrase','make good use of a resource or opportunity',null,'Junior staff can {} the experience of retired colleagues by inviting them to lead workshops.'],
    ['under the supervision of','Prepositional phrase','with someone overseeing the work and offering guidance',null,'Apprentices practise their skills {} experienced electricians.'],
    ['impulsive behaviour','Collocation','acting without considering the consequences',null,'A short pause before responding to criticism can help prevent {}.'],
    ['make an invaluable contribution to','Collocation','give help that is extremely valuable to someone or something',null,'Retired teachers can {} local schools by tutoring pupils who need extra support.'],
    ['place financial pressure on','Collocation','make it harder for someone to meet their financial commitments',null,'Higher care costs can {} families with limited savings.'],
    ['cancel out','Phrasal verb','balance an opposing effect so that little or no net effect remains. Use “outweigh” when one side matters more',null,'Even modest savings on childcare could {} a small increase in household expenses.'],
    ['usually get up','Adverb position','put a frequency adverb before an ordinary main verb',null,'I {} early on weekdays.'],
    ['am rarely','Adverb position','put a frequency adverb after a form of “be” when it is the main verb',null,'I {} energetic before breakfast.'],
    ['can sometimes be','Adverb position','put “sometimes” after the modal verb “can” and before “be”',null,'Caring for a relative while working full time {} exhausting.']
  ]},
  {use:'Speaking',source:rehearsal,entries:[
    ['who have helped me throughout my life','Relative clause','describe several people whose support has continued over the years',null,'My grandparents are two people {}.'],
    ['a naughty child','Describing people','a child who misbehaves, often in a fairly harmless way',null,'I was quite {} and used to hide my sister’s shoes.'],
    ['tell me off','Phrasal verb','scold me for doing something wrong. Put the person between tell and off',null,'My dad used to {} for drawing on the walls.'],
    ['punish','Verb pattern','give someone a penalty for something they did. Use punish someone for doing something',null,'My parents rarely had to {} me for breaking the rules.'],
    ['As for my feelings','Changing focus','move from describing an event to explaining how you felt about it',null,'{}, I was relieved at first and then quite proud of myself.'],
    ['get the hang of','Idiom','learn how to do something through practice',null,'It took me a few lessons to {} changing gears.'],
    ['tries to teach','Subject–verb agreement','use tries with a singular subject and follow it with to and the base verb',null,'Whenever my brother {} me a new song, I forget the chords.'],
    ['might not turn out','Phrasal verb','express uncertainty about how something will end',null,'I was worried the cake {} as well as I’d hoped.'],
    ['learn the ropes','Idiom','learn the basic routines of a new role or activity',null,'An experienced colleague helped me {} during my first week.'],
    ['people from different walks of life','Idiom','people with a variety of jobs, experiences and social backgrounds',null,'Volunteering at the library gave me the chance to meet {}.'],
    ['Generally speaking','Qualifying an answer','introduce a broad observation that allows for exceptions',null,'{}, I prefer studying alone, but I like practising English with a friend.'],
    ['I can’t vividly recall','Memory','use this when you remember the event but the details are hazy',null,'{} my first day at school, but I remember my teacher’s smile.'],
    ['people who do care about','Emphasis','stress do to emphasise that some people genuinely care',null,'I know {} preserving old buildings in our neighbourhood.'],
    ['I’m currently living','Present continuous','describe your present living arrangement, especially a temporary one',null,'{} with a friend while my flat is being renovated.'],
    ['a five-storey building','Compound adjective','a building with five floors. The US spelling is five-story',null,'Our flat is in {} near the park.'],
    ['on the second floor','Location','use on to say which floor a room or flat is on',null,'We live {}, just above a family with two children.'],
    ['which consists of','Relative clause','introduce the parts of a singular thing using the active form',null,'We share a small flat, {} a bedroom, a kitchen and a living room.'],
    ['how many categories there are','Indirect question','keep statement word order inside an indirect question',null,'I don’t know {}, but I usually enter the portrait competition.'],
    ['façade','Noun','the front or main exterior of a building',null,'They kept the original brick {} when they renovated the cinema.'],
    ['as time goes by','Time expression','as time passes. You can also say as time goes on',null,'I appreciate my parents’ advice more {}.'],
    ['Not necessarily','Short answer','qualify a generalisation before giving an exception',null,'Do bigger homes make people happier? {}. My favourite flat was tiny.'],
    ['I’d go for','Conversational phrase','say which option you would choose',null,'Given the choice, {} a smaller place closer to work.'],
    ['whose name is','Relative clause','give someone’s name while describing them',null,'My old neighbour, {} Reza, taught me to play chess.'],
    ['a pillar of society','Idiom','a respected person who contributes to the community',null,'She ran a free clinic for decades and became {}.'],
    ['make a terrific living from','Collocation','earn a very good income through an activity',null,'Some designers {} selling their work online.'],
    ['make a name for yourself','Idiom','become known for something you do well',null,'It takes time to {} as an independent artist.'],
    ['Thanks to him','Cause and effect','credit a person for a positive result',null,'{}, I had the confidence to apply for my first job.'],
    ['let yourself go','Idiom','relax and stop holding back. In other contexts it can mean neglecting your appearance',null,'When the music starts, you can really {} and enjoy the dance.'],
    ['He’s my role model','Describing people','say that you admire someone and want to follow their example',null,'{} because he always makes time for younger colleagues.'],
    ['with no expectations','Collocation','without assuming what will happen. “With low expectations” means you expect little',null,'I went into the interview {} and ended up really enjoying it.'],
    ['I’ve watched','Present perfect','describe experience up to now before making a comparison',null,'{} lots of interviews, but this one really stayed with me.'],
    ['I’d never seen','Past perfect','describe your experience before a particular moment in the past',null,'Until that day, {} such an interesting interview.'],
    ['for ages','Conversational phrase','for a very long time',null,'We hadn’t seen each other {}, so we had plenty to talk about.'],
    ['interviewer','Noun','the person who asks the questions',null,'The {} asked a follow-up question about her childhood.'],
    ['interviewee','Noun','the person who answers the questions',null,'The {} paused before answering the final question.'],
    ['more persuasive','Comparative adjective','better at convincing someone',null,'Her personal story was {} than the statistics alone.'],
    ['I do know some people who','Emphasis','stress do to introduce an exception or a counterexample',null,'Most of my friends drive, but {} cycle to work.'],
    ['my former manager','Describing people','someone you used to report to. You can also say “my ex-manager”',null,'He was {} at the design studio.'],
    ['devote time to keeping','Verb pattern','devote time to an activity. Follow the preposition to with an -ing form',null,'I try to {} fit even when work gets busy.'],
    ['take up jogging','Phrasal verb','start jogging regularly as a new activity',null,'I decided to {} because I wanted to spend more time outdoors.'],
    ['determination','Noun','the resolve to keep going despite difficulties',null,'It took real {} to finish the race after that injury.'],
    ['make an effort','Collocation','try deliberately to do something',null,'I {} to walk home whenever the weather is good.'],
    ['dedicate','Verb','set aside time or energy for a purpose',null,'I {} an hour every evening to practising English.'],
    ['I don’t feel like','Verb pattern','say you have no desire to do something. Follow like with an -ing form',null,'{} going out tonight, so I’ll cook at home.'],
    ['part and parcel of','Idiom','a normal or unavoidable part of something',null,'Making mistakes is {} learning a language.'],
    ['are used to alleviating','Verb pattern','are accustomed to easing a problem. For a tool’s purpose, say is used to alleviate',null,'Experienced nurses {} patients’ anxiety before surgery.'],
    ['one of which might be','Relative clause','suggest one possible explanation from several',null,'There are several reasons for this, {} the cost of public transport.'],
    ['It differs from person to person','Qualifying an answer','explain that individual preferences or experiences vary',null,'How much time should people spend exercising? {}.']
  ]}
];
const vocabulary = vocabularyGroups.flatMap(group=>group.entries.map(([term,type,meaning,original,example])=>
  ({term,type,meaning,original,example,use:group.use,source:group.source,submission:group.submission,task:group.task})));

function dictionaryPageUrl(filter='All') {
  const p=new URLSearchParams({view:'dictionary'});
  if(filter!=='All')p.set('use',filter);
  return 'index.html?'+p;
}
function dictionaryLabel(entry) {
  return entry.use+' · '+entry.type;
}
function renderDictionary() {
  document.getElementById('title').textContent='Practice dictionary';
  const uses=['All',...new Set(vocabulary.map(e=>e.use)),rehearsal];
  const use=uses.includes(params.get('use'))?params.get('use'):'All';
  const entries=vocabulary.filter(e=>use==='All' || e.use===use || e.source===use);
  const nav=node('nav',undefined,'review-tabs');
  nav.setAttribute('aria-label','Vocabulary use');
  for(const name of uses){
    const a=link(name,dictionaryPageUrl(name));
    if(name===use)a.setAttribute('aria-current','page');
    nav.append(a);
  }
  const summary=node('p',undefined,'quiet'), panel=node('div',undefined,'vocab-panel');
  const start=node('button','Practise these entries'), retry=node('button','Practise missed entries');
  const controls=node('div',undefined,'study-actions');
  controls.append(start,retry);
  content.append(link('← Dashboard','index.html'),nav,summary,controls,panel);
  function rating(entry) {
    try {return localStorage.getItem('ielts.vocab.v1/'+entry.term);} catch {return null;}
  }
  function refresh(){
    const count=entries.filter(e=>rating(e)==='recalled').length;
    summary.textContent=entries.length+' entries · '+count+' recalled';
    retry.hidden=!entries.some(e=>rating(e)==='again');
  }
  function browse(){
    refresh(); controls.hidden=false; panel.replaceChildren();
    const list=node('div',undefined,'dictionary-grid');
    for(const entry of entries){
      const card=node('article',undefined,'vocab-entry');
      card.append(node('small',dictionaryLabel(entry)),node('h2',entry.term),node('p',entry.meaning));
      if(entry.original){
        const source=writingSubmissions.find(s=>s.id===entry.submission);
        const attribution=source?'Cambridge '+source.book+' · Test '+source.test+' · Task '+entry.task:'In your essay';
        card.append(node('p',attribution+' · “'+entry.original+'”','word-origin'));
      }
      else card.append(node('small',entry.source?'Examiner · '+entry.source:'Suggested extension','word-origin'));
      const example=node('p',undefined,'model-example');
      const [before,after]=entry.example.split('{}');
      example.append(before,node('strong',entry.term),after);
      card.append(example);list.append(card);
    }
    panel.append(list);
  }
  function practiceEntries(pool){
    controls.hidden=true;
    practiseVocabulary(panel,pool,{
      labelFor:dictionaryLabel,backLabel:'Back to dictionary',onBack:browse,
      rate(entry,key){
        try {localStorage.setItem('ielts.vocab.v1/'+entry.term,key);} catch {}
        refresh();
      }
    });
  }
  start.onclick=()=>practiceEntries(entries);
  retry.onclick=()=>practiceEntries(entries.filter(e=>rating(e)==='again'));
  browse();
}

function practiseVocabulary(panel,pool,{labelFor,rate,backLabel,onBack}){
  if(!pool.length)return;

  let i=0, correct=0;
  function show(){
    panel.replaceChildren();
    const card=node('section',undefined,'recall-card');
    const exit=node('button',backLabel);
    exit.onclick=onBack;
    panel.append(card);
    if(i===pool.length){
      card.append(node('h2','Practice complete'),node('p',correct+' of '+pool.length+' recalled this round.'),exit);
      exit.focus();return;
    }
    const entry=pool[i];
    const prompt=node('h2',entry.example.replace('{}','______'));
    const form=node('form'), input=node('input'), label=node('label','Your expression');
    input.autocomplete='off';input.spellcheck=false;label.append(input);
    const reveal=node('button','Reveal expression');reveal.type='submit';form.append(label,reveal);
    card.append(node('small',(i+1)+' / '+pool.length+' · '+labelFor(entry)),prompt,node('p',entry.meaning),form,exit);
    input.focus();
    form.onsubmit=event=>{
      event.preventDefault();input.readOnly=true;reveal.remove();
      const answer=node('div',undefined,'recall-answer'), actions=node('div',undefined,'study-actions');
      answer.append(node('strong',entry.term),node('p',entry.example.replace('{}',entry.term)));
      for(const [key,title] of [['again','Practise again'],['recalled','I recalled it']]){
        const b=node('button',title);b.type='button';
        b.onclick=()=>{
          rate(entry,key);
          if(key==='recalled')correct++;
          i++;show();
        };actions.append(b);
      }
      answer.append(actions);form.replaceWith(answer);
      if(input.value.trim())answer.prepend(node('p','Your answer: '+input.value.trim()));
      actions.firstChild.focus();
    };
  }
  show();
}
