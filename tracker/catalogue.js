'use strict';

const skills = ['Listening', 'Reading', 'Writing', 'Speaking'];
const partCounts = { Listening: 4, Reading: 3, Writing: 2, Speaking: 3 };
const partLabels = { Listening: 'Part', Reading: 'Passage', Writing: 'Task', Speaking: 'Part' };
const firstTestKeys = {
  Listening: [
    'DW30 7YZ|DW307YZ','24 April|24th April|April 24|April 24th','dentist','parking','Claxby','late','evening','supermarket','pollution','storage',
    'C','A','A','B','E','B','G','D','A','F',
    'A','B','A','C','B','A','B','E','A','C',
    'fences','family','helicopters|helicopter','stress','sides','breathing','feet','employment','weapons','tourism'
  ],
  Reading: [
    'lettuces','1,000 kg|1000 kg|1,000kg|1000kg','consumption|food consumption','pesticides','journeys','producers','flavour|flavor','TRUE','NOT GIVEN','FALSE','TRUE','FALSE','NOT GIVEN',
    'B','A','C','E','B','B','C','C','fire','nutrients','cavities','hawthorn','rare',
    'C','F','A','E','B','sustainability','fuel','explosions','bankrupt','C','D','B','D','A'
  ]
};
const firstTestRanges = { Listening: [[1,10],[11,20],[21,30],[31,40]], Reading: [[1,13],[14,26],[27,40]] };
const testKeys = {
  '18-1': {...firstTestKeys, ranges:firstTestRanges, pairs:{Listening:[14,27,29],Reading:[]}},
  ...additionalTestKeys
};
function normalize(value) {
  return String(value || '').trim().replace(/\s+/g,' ').toLowerCase();
}
function scorePart(book, test, skill, part, answers) {
  const pack = testKeys[book+'-'+test];
  const [first,last] = pack.ranges[skill][part-1];
  let correct = 0, answered = 0;
  const review = [];
  for (let n = first; n <= last; n++) {
    const paired = pack.pairs[skill].includes(n);
    if (paired) {
      const response = answers['q'+n+'-'+(n+1)] || [];
      const choices = [...new Set(Array.isArray(response) ? response.map(normalize).filter(Boolean) : [])].slice(0,2);
      const expected = pack[skill].slice(n-1,n+1);
      const points = expected.filter(key => choices.includes(normalize(key))).length;
      answered += choices.length;
      correct += points;
      review.push({question:n+'–'+(n+1),response:choices.join(', ').toUpperCase(),key:expected.join(', '),points,max:2});
      n++;
    } else {
      const response = String(answers['q'+n] || '');
      const variants = pack[skill][n-1].split('|');
      const points = Number(variants.map(normalize).includes(normalize(response)));
      if (normalize(response)) answered++;
      correct += points;
      review.push({question:String(n),response,key:variants.join(' / '),points,max:1});
    }
  }
  return {correct,answered,total:last-first+1,review};
}

function markedAnswerSheet(book,test,skill,answers) {
  const parts=testKeys[book+'-'+test].ranges[skill].map((_,i)=>scorePart(book,test,skill,i+1,answers));
  const correct=parts.reduce((sum,part)=>sum+part.correct,0);
  const total=parts.reduce((sum,part)=>sum+part.total,0);
  const lines=['Cambridge '+book+' - Test '+test+' · '+skill,'Score: '+correct+'/'+total,''];
  for (const part of parts) {
    for (const q of part.review) {
      const number=q.question.replace('–','-');
      const answer=answers['q'+number];
      lines.push('Question '+number,(Array.isArray(answer)?answer.join(', '):answer) || '(blank)');
      if (q.points<q.max) {
        const status=q.points?'Partly correct ('+q.points+'/'+q.max+')':q.response?'Incorrect':'Unanswered';
        const key=q.max===1?'Correct answer: '+q.key:'Correct answers: '+q.key+' (either order)';
        lines.push(status+' — '+key);
      }
      lines.push('');
    }
  }
  return lines.join('\n');
}
