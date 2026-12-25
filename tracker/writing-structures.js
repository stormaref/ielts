'use strict';

// Each introduction pairs three sentence frames with their examples. Each other row gives a paragraph's purpose, a reusable frame, a worked example and an optional alternative.
const writingStructures = {
  2: [
    {
      id:'outweigh', name:'Do the benefits outweigh the costs?',
      signal:['“Outweigh” asks which side matters more.',
        'Although this development has both merits and demerits, I believe the benefits outweigh the drawbacks because [reason].'],
      prompt:'To what extent do the advantages of an ageing population outweigh the disadvantages?',
      tip:'Paraphrase the trade-off directly, then say which side carries more weight. Use the paired linkers to contrast the cost with the benefit. The opening and closing phrases below are adapted from your examiner’s Test 4 review.',
      review:'18-4-2026-12-23',
      introduction:[
        ['It is a well-established fact that [established trend].',
          'It is a well-established fact that people in many countries are living longer.'],
        ['[Trend] has implications for [group A] and [group B].',
          'An ageing population has implications for both working families and governments.'],
        ['Although this development has both merits and demerits, I believe [benefit] outweighs [cost] because [reason].',
          'Although this development has both merits and demerits, I believe the benefits slightly outweigh the extra cost of pensions because grandparents can help parents stay in work.']
      ],
      rows:[
        ['Explain the strongest drawback',
          'On the one hand, [trend] can put pressure on [group or service]. This is because [explanation].',
          {linker:'On the one hand,', topic:'an ageing population', idea:'can put pressure on government budgets.',
            support:'If the retirement age stays the same, people who live longer will draw a pension for more years. For example, a government may need to fund an extra five years of payments for each retiree. If tax revenue stays constant, that leaves less money for other services, including education. Alternatively, higher taxes could leave workers with less money to spend on their own families.'},
          'One clear drawback of [trend] is that [specific consequence].'],
        ['Develop the benefit and weigh it against the cost',
          'On the other hand, [group] can [specific contribution]. For instance, [example]. This matters because [longer-term effect].',
          {linker:'On the other hand,', topic:'older people', idea:'can help their adult children stay in work.',
            support:'For instance, grandparents who collect children from school can make it possible for a parent to take a full-time job. The family saves on childcare and the parent continues to pay taxes. These payments help to cover some of the additional cost of pensions. There is also a lasting benefit. A parent who remains in employment can build up years of experience and qualify for better-paid work long after the children leave school. I give this benefit greater weight because its effects can last throughout a working life.'},
          'A more significant benefit, in my view, is [benefit].'],
        ['Restate the balance and your reason',
          'Taking all the aforementioned aspects into consideration, I believe that [verdict] because [decisive reason].',
          'Taking all the aforementioned aspects into consideration, I believe that the long-term benefits to working families slightly outweigh the additional pension costs. A few years of help with childcare can improve a parent’s earning prospects for decades.',
          'On balance, [benefit] outweighs [cost] because [reason].']
      ]
    },
    {
      id:'discussion', name:'Discuss both views',
      signal:['Present two opposing views, then state your own.',
        'Some argue that [A], while others believe [B]. In my view, [position].'],
      prompt:'Should university students explore other subjects or focus entirely on their qualification? Discuss both views and give your opinion.',
      tip:'Use “People are divided over whether…” to introduce the two views. Give each side a reason its supporters would recognise. In your university essay, you challenged specialisation before explaining its appeal.',
      review:'18-2-2026-12-10',
      introduction:[
        ['[Group] often face a choice about [topic].',
          'University students often face a choice about how to spend their limited study time.'],
        ['People are divided over whether [view A] or [view B].',
          'People are divided over whether students should focus entirely on their main subject or explore other disciplines as well.'],
        ['In my view, [position] because [reason].',
          'In my view, students should have room for an elective because skills from another field can improve their professional practice.']
      ],
      rows:[
        ['Give the first view a fair hearing','On the one hand, those who favour [view A] argue that [reason].',
          {linker:'On the one hand,', topic:'those who favour specialisation', idea:'argue that students need time to master essential skills.',
            support:'A nursing student, for example, needs regular supervised practice.'}],
        ['Explain the second view and your preference','On the other hand, supporters of [view B] point out that [reason]. I find this persuasive because [explanation].',
          {linker:'On the other hand,', topic:'supporters of a broader education', idea:'point out that skills transfer across disciplines.',
            support:'I find this persuasive because a nurse who studies another language can communicate with a wider range of patients.'}],
        ['Weigh both views','Although [strength of view A], I favour [view B] because [decisive reason].',
          'Although clinical training must take priority, I favour keeping some electives because they can improve the care graduates provide.']
      ]
    },
    {
      id:'opinion', name:'Agree or disagree',
      signal:['“Agree” or “disagree” tells the reader you are judging a claim. Show how strongly you hold that view.',
        'I largely disagree with [claim] because [reason].'],
      prompt:'Should improving people’s lives be the most important aim of science? To what extent do you agree?',
      tip:'Here both reasons support the same opinion. Use an additional reason in the second body paragraph. Keep “most important” distinct from “only”.',
      review:'18-1-2026-12-04',
      introduction:[
        ['[Topic] has changed [specific aspect of life].',
          'Scientific research has changed how people travel, work and communicate.'],
        ['It is often said that [claim in your own words].',
          'It is often said that improving everyday life should be the highest priority for scientists.'],
        ['I [degree of agreement] because [reason 1] and [reason 2].',
          'I largely disagree because practical applications can be hard to predict and knowledge can be valuable in its own right.']
      ],
      rows:[
        ['Develop your first reason','To begin with, [topic] can [first reason]. For example, [case].',
          {linker:'To begin with,', topic:'the practical uses of a discovery', idea:'can be difficult to predict.',
            support:'A new mathematical technique might remain unused for decades before an engineer finds an application for it.'}],
        ['Add an independent reason','Furthermore, [topic] can [second reason]. [Explain its significance].',
          {linker:'Furthermore,', topic:'scientific knowledge', idea:'can be valuable in its own right.',
            support:'Studying distant galaxies helps us understand how the universe formed, even if that knowledge has few immediate uses.'}],
        ['Return to the precise claim','For these reasons, I [degree of agreement] that [claim], although [qualification].',
          'For these reasons, I largely disagree that practical benefits should be the highest priority for science, although they deserve priority in fields such as medicine.']
      ]
    },
    {
      id:'development', name:'Positive or negative',
      signal:['Use “positive” or “negative” to judge the change itself.',
        'I consider this a largely positive development because [reason].'],
      prompt:'As people move to cities, rural populations decline. Is this a positive or negative development?',
      tip:'Compare the consequences of the change. In your migration essay, the reader needed to know what happened after families moved.',
      review:'18-3-2026-12-17',
      introduction:[
        ['In many countries, [trend].',
          'In many countries, cities are growing as people leave rural areas.'],
        ['This raises the question of whether [consequence] is [judgement].',
          'This raises the question of whether the decline in village populations is a change for the better.'],
        ['Despite [cost], I regard [change] as largely [judgement] because [benefit].',
          'Despite the loss of farm workers, I regard this change as largely positive because it can widen access to education.']
      ],
      rows:[
        ['Acknowledge a cost','Admittedly, [change] can lead to [problem]. This is particularly evident when [case].',
          {linker:'Admittedly,', topic:'rural migration', idea:'can leave farms short of workers.',
            support:'This is particularly evident when growers need seasonal help at harvest time.'}],
        ['Explain the stronger effect','Nevertheless, [group] stands to benefit from [change] because [reason].',
          {linker:'Nevertheless,', topic:'a family', idea:'stands to benefit from moving because a city school may offer a wider range of subjects.',
            support:'A pupil who can finally study physics may qualify for an engineering degree.'}],
        ['Judge the change itself','Overall, despite [cost], I regard [change] as [judgement] because [reason].',
          'Overall, despite the loss of rural workers, I regard migration as largely positive because access to education can shape a child’s entire career.']
      ]
    },
    {
      id:'pros-cons', name:'Advantages and disadvantages',
      signal:['Name an advantage and a disadvantage. You can leave their relative importance open.',
        '[Change] has both merits and demerits. It can [benefit], but it may also [drawback].'],
      prompt:'What are the advantages and disadvantages of working from home?',
      tip:'If the question only asks for advantages and disadvantages, explain both. Add a judgement about which matters more when the question asks you to weigh them.',
      introduction:[
        ['Nowadays, [current practice].',
          'Nowadays, many employees can do their jobs from home.'],
        ['[Change] has both benefits and drawbacks for [group].',
          'Working outside a shared office has both advantages and disadvantages for staff.'],
        ['While [benefit], [drawback].',
          'While employees can save time on travel, they may miss opportunities to learn from colleagues.']
      ],
      rows:[
        ['Show how the benefit arises','On the one hand, [activity] can [specific benefit]. For instance, [example].',
          {linker:'On the one hand,', topic:'working from home', idea:'can save employees hours of travel each week.',
            support:'For instance, a parent might use the extra hour to collect a child from school.'}],
        ['Explain the drawback','On the other hand, [activity] can [specific drawback]. This can be particularly difficult for [group].',
          {linker:'On the other hand,', topic:'remote work', idea:'can limit access to informal guidance.',
            support:'This can be particularly difficult for new recruits who need frequent feedback.'}],
        ['Summarise both effects','In summary, while [benefit], [drawback].',
          'In summary, while remote work gives employees more control over their time, it can limit opportunities to learn from colleagues.']
      ]
    },
    {
      id:'gap-year', name:'Education · Gap year',
      signal:['Name an advantage and a disadvantage for students. The question asks for both effects.',
        'Taking a gap year has both merits and demerits. It can [benefit], but it may also [drawback].'],
      source:'https://info.ielts.idp.com/rs/561-EIU-022/images/IELTS%20Focus%20-%20AC%20Writing%20T2%20-%20Student%20updated.pdf#page=49',
      prompt:'Some students spend a year working or travelling after secondary school. Others start university straight away. What are the advantages and disadvantages of taking a gap year?',
      tip:'Consider the effects on the students who take the year off. Give both sides a clear explanation and a specific example. The question does not ask which side outweighs the other.',
      introduction:[
        ['After [milestone], [group] must decide [choice].',
          'After secondary school, students must decide when to start university.'],
        ['While some [first option], others [second option].',
          'While some enrol immediately, others take a year off to travel or gain work experience.'],
        ['[Choice] has both merits and demerits. It can [benefit], but it may also [drawback].',
          'Taking a gap year has both merits and demerits. It can help students choose a suitable degree, but it can also make it harder to return to full-time study.']
      ],
      rows:[
        ['Develop an advantage for students','On the one hand, [experience] can help students [benefit]. For instance, [specific example].',
          {linker:'On the one hand,', topic:'a year of work', idea:'can help students make a more informed choice of degree.',
            support:'For instance, a school leaver considering a teaching career could spend a year helping in a classroom. Daily contact with pupils would give that student a chance to discover whether teaching suits them before committing to a degree.'}],
        ['Develop a disadvantage for students','On the other hand, [experience] may make it harder to [goal]. This can be a problem when [situation].',
          {linker:'On the other hand,', topic:'a long break', idea:'may make it harder to resume studying.',
            support:'A prospective engineering student who has spent a year travelling may have forgotten how to solve equations that first-year lecturers expect students to know. Catching up could leave less time for new material.'}],
        ['Summarise both effects','In summary, while [benefit], [drawback].',
          'In summary, while a gap year can give students a clearer sense of what to study, it can also leave them less prepared for the demands of their first term.']
      ]
    },
    {
      id:'solutions', name:'Problems and solutions',
      signal:['Pair a problem with an action that addresses it.',
        'One problem caused by [issue] is [effect]. One way to address it is to [solution].'],
      prompt:'What problems does traffic congestion cause, and how could cities address them?',
      tip:'Match each solution to a problem. If the question asks for causes, explain what creates the problem in the first paragraph. A solution follows a problem logically, so a contrast linker would be misleading.',
      introduction:[
        ['[Issue] is a common problem in [setting].',
          'Heavy traffic is a common problem in large cities.'],
        ['[Group] must consider how to limit the impact of [issue] on [people].',
          'City planners must consider how to limit the impact of congestion on commuters.'],
        ['[Issue] can cause [problem], which [group] could address by [action].',
          'Congestion can cause long delays for bus passengers, which councils could address by introducing dedicated lanes.']
      ],
      rows:[
        ['Explain the problem','To begin with, [issue] can [specific effect]. When [situation], [result].',
          {linker:'To begin with,', topic:'congestion', idea:'can disrupt bus timetables.',
            support:'When buses get stuck in rush-hour traffic, passengers can miss connecting trains.'},
          'For causes, use “One major cause of [problem] is [factor].”'],
        ['Connect the solution to the problem','To tackle this problem, [responsible group] could [action]. This would [effect].',
          {linker:'To tackle this problem,', topic:'city councils', idea:'could introduce dedicated bus lanes.',
            support:'This would allow buses to bypass queues and reach stations on time.'}],
        ['Explain why the response fits','In short, [action] could reduce [problem] by [mechanism].',
          'In short, dedicated lanes could reduce delays by separating buses from the worst of the traffic.']
      ]
    },
    {
      id:'two-part', name:'Two questions',
      signal:['Answer “why” with a reason and “how” with an action.',
        '[Group] often [action] because [reason]. [Second group] can help by [action].'],
      prompt:'Why do some adults return to education? How can employers support them?',
      tip:'Write a short answer to each question before drafting. Use the opening of each body paragraph to answer one of them directly.',
      introduction:[
        ['Many [group] continue to [activity] after [event].',
          'Many working adults continue to study after entering the workforce.'],
        ['This raises questions about [first issue] and [second issue].',
          'This raises questions about what motivates people to resume their studies and how employers can help.'],
        ['[Answer to question 1], and [answer to question 2].',
          'Many adults return to education to change careers, and employers can help by offering flexible working hours.']
      ],
      rows:[
        ['Answer the first question','To begin with, [group] may [action] because [reason].',
          {linker:'To begin with,', topic:'many adults', idea:'return to education because a new career may require a formal qualification.',
            support:'A teaching assistant, for example, may need a degree to become a teacher.'}],
        ['Answer the second question','As for [second issue], [group] could [response].',
          {linker:'As for workplace support,', topic:'managers', idea:'could allow staff to swap shifts on lecture days.',
            support:'This would let employees attend classes without losing income.'}],
        ['Bring both answers together','In conclusion, [answer 1], and [answer 2].',
          'In conclusion, a career change can prompt adults to resume their studies, and flexible hours can make that transition possible.']
      ]
    }
  ],
  1: [
    {
      id:'trends', name:'Changes over time',
      prompt:'Compare the monthly percentage changes in the prices of nickel, copper and zinc in 2014.',
      tip:'Read the unit first. A negative rate means a price fell, even if the line moved upwards. Use June as the break between your detail paragraphs. Your overview already summarises the graph.',
      review:'18-4-2026-12-23',
      rows:[
        ['Name the measure, categories and period','The [chart type] shows how [measure] changed for [categories] over [period].',
          'The line graph shows how the prices of nickel, copper and zinc changed each month in 2014. Each figure gives the percentage change from the previous month.',
          'The chart compares [groups] in terms of [measure] between [start] and [end].'],
        ['Give the main trend and contrast','Overall, [series A] fluctuated the most, while [series B] remained relatively stable. [Shared pattern].',
          'Overall, nickel recorded the largest monthly fluctuations, while copper remained relatively stable. All three metals fell in price in June but recorded gains in December.',
          'For steady trends, try “Overall, [A] rose throughout the period, whereas [B] declined.”'],
        ['Compare the starting figures and the turning point','In [period], [A] rose by [amount], compared with [amount] for [B]. By [turning point], [change].',
          'In January, nickel rose by 6%, compared with 2% for copper and 1% for zinc. The monthly increase for nickel slowed to 1% in March. Zinc, by contrast, saw its largest monthly increase in February, at 3%. By June, all three prices were falling, with declines of 3% for nickel, 1% for zinc and 0.5% for copper.'],
        ['Group later changes and compare the final figures','From [start] to [end], [pattern]. By the end of the period, [A] recorded [figure], followed by [B] and [C].',
          'From July to September, copper rose by 1% each month, while nickel and zinc fell by 1% and 0.5% respectively each month. After further falls in October, nickel and zinc both rose in November. In December, zinc recorded the largest gain at 2%, followed by copper at 1.5% and nickel at 1%.',
          'For forecasts, try “[Measure] is projected to reach [value] by [year].”']
      ]
    },
    {
      id:'comparison', name:'Static comparisons',
      prompt:'Compare how households in two cities divided their spending among housing, food and transport in one year.',
      tip:'Use the largest contrast and the closest figures to organise the report. A single snapshot supports comparisons of size. Words such as “rose” and “fell” need a change over time.',
      rows:[
        ['Identify the categories and units','The [chart] compares the proportions of [total] spent on [categories] in [places].',
          'The bar chart compares the proportions of household budgets spent on housing, food and transport in two cities in 2020.'],
        ['Identify the biggest contrast','Overall, [category] accounted for the largest share in [place], whereas [other category] dominated in [other place].',
          'Overall, housing accounted for the largest share in City A, whereas food dominated in City B. Transport accounted for similar shares in both cities.'],
        ['Compare the leading categories','[Category] accounted for [x]% in [A], compared with [y]% in [B]. The reverse was true for [other category].',
          'Housing accounted for 50% of spending in City A, compared with 30% in City B. The reverse was true for food, at 30% and 48% respectively.'],
        ['Group the closest figures','The figures for [category] were similar, at [x]% and [y]% respectively.',
          'The figures for transport in City A and City B were similar, at 20% and 22% respectively.']
      ]
    },
    {
      id:'mixed', name:'Mixed charts',
      prompt:'Compare a table of visitor numbers and a pie chart of modes of travel to a museum.',
      tip:'Check the unit of each visual separately. Include one main feature from each in the overview. Connect them only where their categories or periods match.',
      rows:[
        ['Introduce both visuals','The [first visual] shows [measure], while the [second visual] gives a breakdown of [total] by [category].',
          'The table shows annual museum attendance from 2015 to 2020, while the pie chart gives a breakdown of visitors in 2020 by mode of travel.'],
        ['Summarise both visuals','Overall, [main trend in first visual], and [main feature of second visual].',
          'Overall, attendance doubled over the period, and most visitors travelled by public transport in the final year.'],
        ['Support the first observation','According to the [visual], [measure] rose from [x] to [y] between [dates].',
          'According to the table, attendance rose from 50,000 to 100,000 between 2015 and 2020.'],
        ['Change measures explicitly','Turning to [second measure], [category] accounted for [share] of [total], followed by [category].',
          'Turning to travel in 2020, buses accounted for 45% of journeys, followed by cars at 30%. A further 15% of visitors arrived by train and 10% on foot.']
      ]
    },
    {
      id:'maps', name:'Maps and plans',
      prompt:'Compare the layout of Central Library twenty years ago with its current layout.',
      tip:'Group changes by location. Describe the space when its use changes. For example, a café can occupy the former site of a desk. For a proposed layout, use “will be built” or “is planned”.',
      review:'18-3-2026-12-17',
      rows:[
        ['Identify the two layouts','The plans compare the layout of [place] [earlier time] with its layout [later time].',
          'The plans compare the layout of Central Library twenty years ago with its layout today.'],
        ['Describe the main transformation','Overall, [place] has been adapted to provide [new functions], while [major change or retained feature].',
          'Overall, the library has been adapted to provide more space for technology and events, while the central area has been cleared of furniture.'],
        ['Describe one side','On the [direction] side, [old feature] has been converted into [new feature].',
          'On the western side, the former reading room has been converted into a computer room. The room in the north-west corner now houses children’s fiction and hosts storytelling events.'],
        ['Move to the second area','On the opposite side, [new feature] now occupies the space previously used for [old feature].',
          'On the opposite side, a lecture room now occupies the space previously used for children’s books. A café has opened where the enquiry desk once stood.',
          'Where the plan shows no change, use “[Feature] has remained in its original position.”']
      ]
    },
    {
      id:'process', name:'Processes and cycles',
      prompt:'Describe how used glass bottles are recycled into new containers.',
      tip:'Group related stages. Use the passive when a material is processed and the active voice for natural changes. For a cycle, show how the last stage leads back to the first.',
      rows:[
        ['Name the process','The diagram illustrates how [material] is converted into [product].',
          'The diagram illustrates how used glass bottles are converted into new containers.'],
        ['Summarise the sequence','Overall, the process begins with [first stage] and ends with [final stage].',
          'Overall, the process begins with the collection of used bottles and ends with the production of new glass containers.',
          'For a cycle, try “Overall, the cycle repeats when [final event] leads to [starting event].”'],
        ['Group the early stages','Initially, [material] is [past participle] before being [past participle].',
          'Initially, the bottles are sorted by colour before being washed. The clean glass is then crushed into small pieces.'],
        ['Link the later stages','Once [stage is complete], [next step]. Finally, [last step].',
          'Once the glass has melted, it is poured into moulds. Finally, the new containers are allowed to cool.']
      ]
    }
  ]
};

function structureUrl(task, type, recall=false) {
  const query=new URLSearchParams({view:'structures',task});
  if(type)query.set('type',type);
  if(recall)query.set('mode','recall');
  return 'index.html?'+query;
}

function sentenceFrame(text) {
  const p=node('p',undefined,'structure-frame');
  for(const part of text.split(/(\[[^\]]+\])/)) {
    p.append(part.startsWith('[')?node('mark',part):part);
  }
  return p;
}

function writingLinkers(task) {
  const guide=node('details',undefined,'structure-guide');
  guide.append(node('summary',task===2?'How to build a body paragraph':'How to connect figures and stages'));
  const rows=task===2?[
    ['Topic sentence','[Linker], [topic] + [controlling idea].','On the other hand, older workers can help apprentices avoid expensive mistakes.'],
    ['Explanation','This is because [reason].','This is because experienced workers recognise early signs of trouble.'],
    ['Example','For instance, [specific case].','For instance, a carpenter can teach an apprentice to spot warped timber before cutting it.'],
    ['Consequence','As a result, [effect].','As a result, the apprentice wastes less time and material on future jobs.'],
    ['If asked to weigh the two sides','This carries more weight than [cost] because [reason].','This can justify the initial cost of training because the savings continue for years.']
  ]:[
    ['Change','[Measure] rose from [start] to [end], an increase of [difference].','The share rose from 20% to 30%, an increase of ten percentage points.'],
    ['Contrast','[A] rose by [amount], whereas [B] fell by [amount].','Sales of tea rose by 4%, whereas sales of coffee fell by 2%.'],
    ['Match two values','[A] and [B] stood at [x] and [y] respectively.','The figures for tea and coffee stood at 30 and 45 tonnes respectively.'],
    ['Location','[Feature] was moved from [old location] to [new location].','The entrance was moved from the north side to the east side.'],
    ['Sequence','After [step], [next step].','After the bottles are washed, they are crushed.']
  ];
  guide.append(node('p',task===2?
    'A topic sentence combines a topic (who or what) with a controlling idea (the specific point you will develop). If you open with a linker, follow it with a comma and complete the sentence. Use “on the one hand” and “on the other hand” for opposing points. For two supporting reasons, try “one reason” and “a further reason”. Choose the steps that help develop your point. You can link sentences simply by repeating a key noun.':
    'Choose the link that fits the data. “By” gives the amount of change. “To” gives the final level.'));
  for(const [name,frame,example] of rows){
    const row=node('div',undefined,'structure-move');
    row.append(node('h3',name),sentenceFrame(frame),node('p',example));
    guide.append(row);
  }
  return guide;
}

function essayIntroduction(plan) {
  const {introduction:steps,id:type,signal}=plan;
  const guide=node('div',undefined,'structure-intro');
  const grid=node('div',undefined,'intro-steps');
  const titles=['General statement','Paraphrase the question','Answer + short roadmap'];
  const tips=[
    'Give one relevant fact or trend. Skip this sentence if it repeats the prompt.',
    'Change the wording or sentence structure. Keep the scope of the question.',
    'Give your answer and preview the ideas you will develop in the same order.'
  ];
  for(const [i,[pattern,example]] of steps.entries()){
    const step=node('section');
    step.append(node('h4',(i+1)+'. '+titles[i]),node('p',tips[i],'quiet'),sentenceFrame(pattern),node('p',example,'intro-example'));
    grid.append(step);
  }
  const bank=node('details',undefined,'intro-bank');
  bank.append(node('summary','More sentence starters from your lesson'));
  const options=[
    [
      'It is a well-established fact that [fact].',
      'It is often said that [common view].',
      'These days, [trend].',
      'Nowadays, [trend].',
      'We live in an age when [change].',
      '[Issue] is one of the most important challenges facing [group].',
      'There is no denying that [claim].',
      'It is universally accepted that [claim].'
    ],
    type==='discussion'?[
      'Some people believe that [view A], while others argue that [view B].',
      'Many people claim that [view].',
      'Some people opine that [view].',
      'People are divided in their opinions regarding [issue].',
      'While some favour [A], others prefer [B].'
    ]:[
      '[Topic] has implications for [group or service].',
      '[Trend] has changed the way [group] [activity].',
      'One issue is how [change] affects [group].',
      'For [group], [situation] can lead to [consequence].',
      'The question is whether [specific claim].'
    ],
    ['pros-cons','gap-year','solutions','two-part'].includes(type)?[
      'The two main issues are [point A] and [point B].',
      'One [benefit / problem / reason] is [point A]. [Point B].',
      'While [point A], [point B].',
      '[Situation] can [effect A], but it can also [effect B].',
      '[Answer to the first part], and [answer to the second part].'
    ]:[
      'From my perspective, [answer] because [reason].',
      'As far as I am concerned, [view].',
      'I strongly opine that [view].',
      'I strongly believe that [view].',
      type==='outweigh'?'The advantages of [change] far outweigh the disadvantages because [reason].':'In my view, [position] because [main reason].'
    ]
  ];
  const notes=[
    'Use “fact” only for something you can defend. “Universally accepted” and “no denying” are strong claims. A specific observation is usually safer.',
    'Try a change of word class. “People are living longer” can become “Life expectancy is rising”. Keep words such as “most” and “some” if they affect the meaning.',
    type==='outweigh'?'Use “far outweigh” only if you can explain why one side matters much more.':'Check that your answer previews the points you will actually develop, in order.'
  ];
  const columns=node('div',undefined,'intro-steps');
  for(const [i,lines] of options.entries()){
    const section=node('section');
    section.append(node('h4',titles[i]));
    const list=node('ul');
    for(const line of lines){
      const item=node('li');
      item.append(sentenceFrame(line));
      list.append(item);
    }
    section.append(list,node('p',notes[i],'quiet'));
    columns.append(section);
  }
  bank.append(columns);
  const check=node('div',undefined,'question-signal');
  check.append(node('strong','Could a reader identify the question? '),signal[0],sentenceFrame(signal[1]));
  guide.append(check,grid,bank);
  return guide;
}

function essayClosings() {
  const bank=node('details',undefined,'intro-bank');
  bank.append(node('summary','More ways to conclude'));
  const columns=node('div',undefined,'intro-steps');
  const options=[
    ['Weigh two sides',
      'Taking all the aforementioned aspects into consideration, I believe [benefit] outweighs [cost] because [reason].',
      'On balance, [judgement] because [reason].'],
    ['Restate your position',
      'All things considered, I favour [position] because [reason].',
      'For these reasons, I [fully / partly] agree that [claim].'],
    ['Summarise two answers',
      'In conclusion, [main problem] could be addressed by [solution].',
      'In summary, [first answer], and [second answer].']
  ];
  for(const [title,first,second] of options){
    const section=node('section');
    section.append(node('h4',title),sentenceFrame(first),sentenceFrame(second));
    columns.append(section);
  }
  bank.append(columns,node('p','Choose one ending. Keep the same position as your introduction and use reasons already developed in the body.','quiet'));
  return bank;
}

function topicSentence(example) {
  const block=node('section',undefined,'topic-sentence');
  block.append(node('h4','Topic sentence = topic + controlling idea'));
  const parts=node('dl');
  for(const [label,description,text] of [
    ['Linker','How does this point connect?',example.linker],
    ['Topic','Who or what is this about?',example.topic],
    ['Controlling idea','What will you show about the topic?',example.idea]
  ]){
    const part=node('div');
    const term=node('dt',label);
    term.append(node('small',description));
    part.append(term,node('dd',text));
    parts.append(part);
  }
  block.append(parts);
  return block;
}

function paragraphExample(frame,example,alternative,full) {
  const row=node('div',undefined,'structure-row');
  const template=node('div');
  template.append(node('small','Sentence pattern'),sentenceFrame(frame));
  if(alternative)template.append(node('p',alternative,'structure-alternative'));
  const model=node('div');
  const sample=node('p');
  if(typeof example==='string')sample.textContent=example;
  else {
    const opening=[example.linker,example.topic,example.idea].join(' ');
    sample.append(node('strong',opening),' '+example.support);
  }
  model.append(node('small',full?'Sample paragraph':'Example'),sample);
  row.append(template,model);
  return row;
}

function renderWritingStructures() {
  const task=params.get('task')==='1'?1:2;
  const plans=writingStructures[task];
  const plan=plans.find(p=>p.id===params.get('type')) || plans[0];
  const recall=params.get('mode')==='recall';
  const page=node('section',undefined,'structures');
  const nav=node('nav',undefined,'study-actions');
  nav.setAttribute('aria-label','Writing resources');
  nav.append(link('← Dashboard','index.html'),link('Writing reviews','index.html?view=reviews'),
    link('Writing patterns','index.html?view=patterns&focus='+(task===1?'overview':'question')));
  const tabs=node('nav',undefined,'structure-tabs');
  tabs.setAttribute('aria-label','Writing task');
  for(const n of [1,2]){
    const tab=link('',structureUrl(n,n===task?plan.id:null,recall));
    tab.append(node('strong',n===1?'Task 1 · Academic report':'Task 2 · Essay'),
      node('small',n===1?'About 20 minutes · 150+ words':'About 40 minutes · 250+ words'));
    if(n===task)tab.setAttribute('aria-current','page');
    tabs.append(tab);
  }
  const types=node('nav',undefined,'structure-types');
  types.setAttribute('aria-label','Question type');
  for(const p of plans){
    const a=link(p.name,structureUrl(task,p.id,recall),'button');
    if(p===plan)a.setAttribute('aria-current','page');
    types.append(a);
  }
  const header=node('div',undefined,'structure-question');
  const context=node('div');
  const item=writingSubmissions.find(row=>row.id===plan.review);
  context.append(node('small',item?'Based on Cambridge '+item.book+' · Test '+item.test:'Practice prompt'),
    node('h2',plan.prompt));
  if(item)context.append(link('Read your reviewed answer ↗',reviewUrl(item,task)));
  if(plan.source)context.append(link('Adapted from IDP Academic Writing · p. 49 ↗',plan.source));
  const assignment=customWriting.find(item=>item.id===plan.id);
  if(assignment){
    const open=link('Open timed writing →',customWritingUrl(assignment.id),'button');
    open.classList.add('open-assignment');
    context.append(node('br'),open);
  }
  header.append(context,link(recall?'Back to study':'Practise from memory',structureUrl(task,plan.id,!recall),'button'));
  page.append(nav,tabs,types,header);
  if(!recall){
    page.append(node('p',plan.tip,'structure-tip'));
    if(task===2)page.append(node('p','Start each body paragraph with a topic sentence (topic + controlling idea). After a linker, add a comma and finish the sentence with the specific point you will explain.','structure-tip'));
    page.append(writingLinkers(task));
  }
  const intro=node('div',undefined,'structure-instructions');
  const status=node('small');
  status.setAttribute('role','status');
  const full=['outweigh','trends'].includes(plan.id);
  intro.append(node('p',recall?'Write from memory, then reveal each pattern to check your answer. Your drafts stay in this browser.':
    'Replace the highlighted words with your own ideas. '+(full?'The four examples form a complete sample answer.':'These examples show how to start each paragraph. Expand them in your answer.')));
  if(recall)intro.append(status);
  if(recall && plan.source)intro.prepend(node('strong','Give reasons and include examples from your experience or knowledge. Write at least 250 words in about 40 minutes.'));
  page.append(intro);
  const labels=task===1?['Introduction','Overview','Details 1','Details 2']:['Introduction','Body 1','Body 2','Conclusion'];
  const inputs=[];
  let saved=true;
  function updateCount(){
    const drafts=inputs.map(input=>input.value.trim()).filter(Boolean);
    status.textContent=drafts.length+' / 4 paragraphs · '+(drafts.join(' ').match(/\S+/g)||[]).length+' words'+
      (saved?'':' · Storage unavailable. Copy your writing before leaving.');
  }
  const rows=plan.introduction ? [['Set the scene, paraphrase and answer'],...plan.rows] : plan.rows;
  for(const [index,[purpose,frame,example,alternative]] of rows.entries()){
    const card=node('article',undefined,'structure-card');
    const heading=node('h3');
    heading.append(node('span',String(index+1).padStart(2,'0')+'  '+labels[index]),node('strong',purpose));
    card.append(heading);
    const isIntro=task===2 && index===0;
    const answers=document.createDocumentFragment();
    if(task===2 && (index===1 || index===2))answers.append(topicSentence(example));
    answers.append(isIntro?essayIntroduction(plan):paragraphExample(frame,example,alternative,full));
    if(task===2 && index===3)answers.append(essayClosings());
    if(recall){
      const key='ielts.structures.v1/'+task+'/'+plan.id+'/'+index;
      const field=node('textarea');
      field.setAttribute('aria-label',labels[index]+' · '+purpose);
      field.placeholder='Write your paragraph here…';
      if(isIntro)field.placeholder='General statement → paraphrase → answer with a short roadmap';
      else if(task===2 && index!==3)field.placeholder='Linker, topic + controlling idea. Then explain and give an example…';
      inputs.push(field);
      try {field.value=localStorage.getItem(key)||'';} catch {saved=false;}
      field.oninput=()=>{
        try {
          if(field.value)localStorage.setItem(key,field.value);
          else localStorage.removeItem(key);
        } catch {saved=false;}
        updateCount();
      };
      const reveal=node('details');
      reveal.append(node('summary','Reveal pattern and example'),answers);
      card.append(field,reveal);
    } else card.append(answers);
    page.append(card);
  }
  if(recall)updateCount();
  const foot=node('p',undefined,'structure-foot');
  foot.append('These four-paragraph plans are practice options. Adapt them to the question. ',
    link('IELTS Academic Writing format','https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing'));
  if(task===2)foot.append(' · ',link('IDP guide to body paragraphs','https://ielts.idp.com/prepare/article-how-to-write-good-body-paragraphs'));
  page.append(foot);
  content.append(page);
}
