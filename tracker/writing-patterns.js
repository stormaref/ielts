'use strict';

// A fixed set of original drafts. Keep their examples tied to these reviews after a retake.
const patternSources = ['18-1-2026-12-04','18-2-2026-12-10','18-3-2026-12-17','18-4-2026-12-23'];
const writingPatterns = [
  {
    id:'question', title:'Keep the question in view', scope:'Task 2 · 3 endings drift',
    finding:'In Tests 1, 3 and 4, you end by arguing against a restriction or defending a right. A reader can agree with your final sentence and still give the opposite answer to the question. Test 2 is different. You keep your opinion clear but give the other side little space.',
    drill:'Write a one-sentence answer using the key words of the question. Read it next to your conclusion. Would both give the reader the same verdict?',
    examples:[
      [1, 'limiting them to only do so', 'Should improving lives be the most important aim of science? Your examiner asked you to state the extent of your agreement. “Most important” still allows other aims.',
        'I largely disagree. In basic research, understanding how nature works can deserve priority because the practical uses of a discovery may take decades to emerge.'],
      [2, 'but is that all that matters?', 'Discuss both views. Before challenging specialisation, give a reason that a student who favours it would recognise.',
        'A nursing student might reasonably devote all available study time to clinical training. An extra elective could mean fewer hours practising essential procedures under supervision.'],
      [3, 'they should be free to pick where they like to build their lives', 'Is rural migration a positive or negative development? Your examiner flagged Task Response in the conclusion. Judge the consequences of moving.',
        'I see the move as largely positive. Although villages may lose workers, access to better schooling can expand children’s career choices for the rest of their lives.'],
      [4, 'they deserve having a happy life after years of hardwork', 'How far do the advantages of an ageing population outweigh the costs? Explain which side matters more and why.',
        'I think the benefits slightly outweigh the costs where grandparents can provide regular childcare. Parents can stay in work, which protects family incomes and helps fund pensions through taxes.']
    ]
  },
  {
    id:'development', title:'Finish the example', scope:'Task 2 · 4 essays',
    finding:'You find memorable examples, then often introduce another person or activity before explaining what the first one proves. Your reader has to supply the last step.',
    drill:'Keep one example. Write two more sentences. Who is affected? What changes for them, and how does that support your position?',
    examples:[
      [1, 'he probably did not think about how the fallen apple would make his or others life easier', 'You move from Newton to Einstein and Turing. Stay with curiosity and explain why it deserves priority. You can avoid guessing what Newton thought.',
        'A physicist studying gravity may have no immediate use for the result in mind. If funding depended on a practical application from day one, some fundamental questions would never be investigated.'],
      [2, 'Take math as an example.', 'Your example goes from Hinton to ChatGPT. Bring the focus back to what one student gains from a second subject.',
        'A computer science student who takes linear algebra can see why a learning algorithm fails on certain inputs. That knowledge helps her fix errors she might miss if she only knew how to run the software.'],
      [3, 'given the quality of countryside\'s schools', 'You move on to restaurants and shopping malls. Stay with the school and show how migration changes a pupil’s options.',
        'A village school may have no physics teacher. Moving to a city could allow a pupil to take the physics course required for admission to an engineering degree.'],
      [4, 'Youngsters, on the other hand, can use their experience and avoid making the same mistakes they made.', 'Which younger people? What mistake? Explain how long the benefit lasts.',
        'A retired carpenter can teach an apprentice how to spot warped timber before cutting it. The apprentice can use that skill for decades, saving time and materials on each job.']
    ]
  },
  {
    id:'agreement', title:'Match the subject and verb', scope:'Grammar · 4 essays',
    finding:'Your verb often follows the number of a nearby noun. This happens even when you know the individual words. In Test 4, two things joined by “and” form a plural subject.',
    drill:'Strip out the words between the subject and the verb. Say the short version aloud, choose the verb, then put the detail back.',
    examples:[
      [1, "The effects of science on people's lives over time, is", 'Which word controls the verb? Remove the comma between the subject and verb.',
        'The effects are clear. → The effects of science on people’s lives are clear.'],
      [2, 'moving the boundaries of science require', 'Treat the whole activity as one subject. “Push the boundaries” is the usual expression.',
        'Pushing requires effort. → Pushing the boundaries of science requires collaboration.'],
      [3, 'The future of their offsprings, who are important assets to every country, are not insured', 'The subject is “future”. Use “children” or the unchanged plural “offspring”. Here you mean certainty.',
        'The future is uncertain. → The future of their children is uncertain.'],
      [4, 'their body and immune system is weaker than that of youngsters', 'First fix the plural subject and comparison. Then try a narrower claim that avoids generalising about everyone.',
        'Their bodies and immune systems are weaker than those of younger people. A more precise alternative is “Some older adults need regular treatment for chronic conditions.”']
    ]
  },
  {
    id:'verbs', title:'Learn the words after the verb', scope:'Grammar and vocabulary · 4 essays',
    finding:'You often know the right verb but carry over the ending or preposition from another expression. There is useful range in your relative clauses and concessions already. Practise the short combinations inside them.',
    drill:'Correct the phrase, then write a new sentence on a different topic using the same verb pattern.',
    examples:[
      [1, 'we would never made such an incredible progress', 'For a hypothetical past result, use “would have” plus a past participle. “Progress” is uncountable.',
        'We would never have made such remarkable progress. Similarly, “can takes” becomes “can take”.'],
      [2, 'dedicate their whole time and attention on studying', 'Compare “focus on” with “dedicate time to”. Keep the preposition that belongs to the verb.',
        'Students can dedicate all their time and attention to studying for a qualification.'],
      [3, 'They access to much less facilities', 'Choose the verb “access” or the noun phrase “have access to”. Facilities are countable.',
        'They have access to far fewer facilities. You could also write “They can access far fewer facilities.”'],
      [4, 'helped building their country', 'Compare what follows “help” and “deserve”. Fix “deserve having” as well.',
        'They helped build their country and deserve to have a secure retirement. “Helped to build” also works.']
    ]
  },
  {
    id:'openings', title:'Get to the point sooner', scope:'Style · 4 essays',
    finding:'“Little did I know” appears in Tests 1 and 2, where there is no later surprise. In Tests 3 and 4 you spend an introduction sentence telling the reader what the essay will cover. Use that space to state your reason. “On balance” is fine when you actually weigh two effects.',
    drill:'Remove the introductory phrase. Start with a person, action or consequence. Keep a linking phrase only when it makes the relationship clearer.',
    examples:[
      [1, 'Little did I know, humans have always been and will be amazed by how universe works.', '“Little did I know” introduces a later discovery. You are making a general point about curiosity.',
        'Curiosity about how the universe works has driven generations of scientists to investigate questions with no obvious practical use.'],
      [2, 'Little did I know, if we limit these students', 'Give a consequence of limiting a student’s options. Use a present condition and “may” for a possible result.',
        'If students study only one discipline, they may miss opportunities to apply methods from other fields.'],
      [3, 'In this essay we will try to discuss about this very matter and that whether it is a positive development or a negative one.', '“Discuss” takes a direct object. You can also skip the announcement and give a reason for your position.',
        'I see this trend as largely positive because moving can give rural families access to a wider choice of schools.'],
      [4, 'These are two opposing view, both of which will be addressed in this essay, eventhough I personally lean toward the latter.', '“Two opposing views” and “even though” fix the language. Go further and name the benefit you value most.',
        'I believe that the childcare many grandparents provide can more than offset the extra cost of supporting a larger retired population.']
    ]
  },
  {
    id:'proof', title:'Catch spelling and spacing slips', scope:'Proofreading · 4 essays',
    finding:'You misspelled the same word two ways in Tests 1 and 2. In Test 4 you repeated “problamatic” twice. Revisit words you use across topics first.',
    drill:'Rewrite the excerpt from memory. Then check the other words from the same essay listed in the prompt.',
    examples:[
      [1, 'an indispencible part of our lives', 'Also check “oppisite” and “eachother”.', 'an indispensable part of our lives · opposite · each other'],
      [2, 'an indispensible part of our life', 'Also check “untill” and “fundumentals”.', 'an indispensable part of our lives · until · fundamentals'],
      [3, 'watch starts at clear night sky', 'Check the noun and the preposition. A spellchecker may accept “starts” because it is a word.', 'watch stars in the clear night sky'],
      [4, 'can be sometimes problamatic', 'Also check “eventhough”, “hardwork” and the verb “payback”.', 'can sometimes be problematic · even though · hard work · pay back']
    ]
  },
  {
    id:'overview', title:'Select the main changes', scope:'Task 1 · 4 reports',
    finding:'Your first two reports go straight from the introduction to details. Tests 3 and 4 both have an overview. The next step is to pick out the biggest contrast. All four reports still put most details in one paragraph. For the metals graph, split the year at June.',
    drill:'Write an overview before listing figures or rooms. Give the main trend and one contrast. Then decide which details belong together in each of two paragraphs.',
    examples:[
      [1, 'Starting from the beginning', 'Instead of moving decade by decade, compare the leader with the country that climbs most in the rankings.',
        'Overall, the share of people living in cities rises in all four countries. Malaysia is projected to finish first, while Indonesia moves from last to second.'],
      [2, 'First let us focus on the less than 25,000 dollars group.', 'Your examiner asked for an overview. Contrast the highest income group with the two relatively stable groups.',
        'Overall, the number of households earning at least $100,000 rose sharply after 2011, making this the largest group by 2015. The two brackets between $50,000 and $99,999 changed relatively little.'],
      [3, 'the library were equipped with some rooms that are now gone', 'What can visitors do now, and what happened to the space in the centre?',
        'Overall, the library now provides more space for technology and events. The central seating area has been cleared, leaving an open space near the entrance.'],
      [4, 'Overall, copper and zinc have undergone some changes but in the end they were almost the same place they started.', 'Which metal had the widest range of monthly changes? Which had the narrowest? Compare June and December across all three.',
        'Overall, nickel recorded the largest monthly fluctuations, while copper was the most stable. All three metals fell in price in June but recorded gains in December.']
    ]
  }
];

function renderWritingPatterns() {
  const current=writingPatterns.find(p=>p.id===params.get('focus')) || writingPatterns[0];
  const part=current.id==='overview'?1:2;
  const nav=node('nav',undefined,'study-actions');
  nav.append(link('← Writing reviews','index.html?view=reviews'),link('Practice dictionary',dictionaryPageUrl('Academic Task '+part)));
  const intro=node('section',undefined,'pattern-intro');
  intro.append(node('small','Cambridge 18 · Tests 1–4 · Practice feedback'),
    node('h2',part===1?'Select the main features first.':'Start with the verdict, then prove it.'),
    node('p',part===1?'For each report, write a two-sentence overview. Compare it with the suggested revision, then choose a point to divide your detail paragraphs.':'For your next 15 minutes, rewrite the endings of Tests 3 and 4, finish one example, then check the subject and verb in each new sentence.'));
  const layout=node('div',undefined,'pattern-layout');
  const picker=node('nav',undefined,'pattern-picker');
  picker.setAttribute('aria-label','Writing practice focus');
  for(const [i,pattern] of writingPatterns.entries()){
    const item=link((i+1)+'. '+pattern.title,'index.html?view=patterns&focus='+pattern.id);
    item.append(node('small',pattern.scope));
    if(current===pattern)item.setAttribute('aria-current','page');
    picker.append(item);
  }
  const panel=node('section',undefined,'pattern-panel');
  const storage=node('small','Your rewrites stay in this browser. Compare them with the examples when you’re ready.');
  function unavailable(){storage.textContent='Browser storage unavailable. Copy your rewrites before leaving this page.';}
  panel.append(node('h2',current.title),node('p',current.finding),node('p',current.drill,'model-example'),storage);
  for(const [test,quote,prompt,answer] of current.examples){
    const id=patternSources[test-1];
    const entry=writingSubmissions.find(s=>s.id===id);
    const task=entry.tasks.find(t=>t.number===part);
    const card=node('article',undefined,'pattern-drill');
    const title=node('h3');
    title.append(link('Test '+test+' · '+task.title,reviewUrl(entry,part)));
    const label=node('label','Your rewrite');
    const input=node('textarea');
    input.setAttribute('aria-label','Your rewrite for Test '+test+' · '+current.title);
    const key='ielts.writing-practice.v1/'+id+'/'+current.id;
    try {input.value=localStorage.getItem(key) || '';} catch {unavailable();}
    input.oninput=()=>{
      try {
        if(input.value) localStorage.setItem(key,input.value);
        else localStorage.removeItem(key);
      } catch {unavailable();}
    };
    label.append(input);
    const model=node('details');
    model.append(node('summary','Compare with a possible revision'),node('p',answer));
    card.append(title,node('blockquote',quote),node('p',prompt),label,model);
    panel.append(card);
  }
  layout.append(picker,panel);
  content.append(nav,intro,layout);
}
