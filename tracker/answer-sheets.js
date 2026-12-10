'use strict';

// Published answer sheets approved for public review.
const publishedAnswerSheets={
  "18-1/Reading": {
    "q1": "lettuces",
    "q2": "1000 kg",
    "q3": "consumption",
    "q4": "pesticides",
    "q5": "journeys",
    "q6": "producers",
    "q7": "flavour",
    "q8": "TRUE",
    "q9": "NOT GIVEN",
    "q10": "FALSE",
    "q11": "TRUE",
    "q12": "FALSE",
    "q13": "FALSE",
    "q14": "B",
    "q15": "A",
    "q16": "C",
    "q17": "E",
    "q18": "B",
    "q19": "B",
    "q20": "C",
    "q21": "C",
    "q22": "fire",
    "q23": "nutrients",
    "q24": "cavities",
    "q25": "hawthorn",
    "q26": "rare",
    "q27": "C",
    "q28": "F",
    "q29": "A",
    "q30": "E",
    "q31": "B",
    "q32": "sustainability",
    "q33": "fuel",
    "q34": "explosions",
    "q35": "bankrupt",
    "q36": "C",
    "q37": "D",
    "q38": "B",
    "q39": "D",
    "q40": "A"
  },
  "18-1/Listening": {
    "q1": "dw307yz",
    "q2": "24 april",
    "q3": "dentist",
    "q4": "parking",
    "q5": "claxby",
    "q6": "late",
    "q7": "evening",
    "q8": "supermarket",
    "q9": "pollution",
    "q10": "storage",
    "q11": "C",
    "q12": "A",
    "q13": "A",
    "q14-15": [
      "B",
      "E"
    ],
    "q16": "B",
    "q17": "G",
    "q18": "D",
    "q19": "A",
    "q20": "F",
    "q21": "A",
    "q22": "B",
    "q23": "B",
    "q24": "C",
    "q25": "B",
    "q26": "A",
    "q27-28": [
      "B",
      "E"
    ],
    "q29-30": [
      "A",
      "C"
    ],
    "q31": "fences",
    "q32": "family",
    "q33": "helicopter",
    "q34": "stress",
    "q35": "sides",
    "q36": "breathing",
    "q37": "feet",
    "q38": "employing",
    "q39": "weapons",
    "q40": "tourism"
  },
  "18-2/Reading": {
    "q1": "deer antlers",
    "q2": "timber posts",
    "q3": "tree trunks",
    "q4": "oxen",
    "q5": "glaciers",
    "q6": "druids",
    "q7": "burial ground",
    "q8": "calendar",
    "q9": "TRUE",
    "q10": "FALSE",
    "q11": "FALSE",
    "q12": "TRUE",
    "q13": "NOT GIVEN",
    "q14": "C",
    "q15": "A",
    "q16": "B",
    "q17": "D",
    "q18": "C",
    "q19": "D",
    "q20": "YES",
    "q21": "NOT GIVEN",
    "q22": "NO",
    "q23": "YES",
    "q24": "C",
    "q25": "A",
    "q26": "E",
    "q27": "NOT GIVEN",
    "q28": "NOT GIVEN",
    "q29": "TRUE",
    "q30": "TRUE",
    "q31": "TRUE",
    "q32": "NOT GIVEN",
    "q33": "FALSE",
    "q34": "easy transport",
    "q35": "staircases",
    "q36": "engineering",
    "q37": "rule",
    "q38": "Roman",
    "q39": "Paris",
    "q40": "outwards"
  },
  "18-2/Listening": {
    "q1": "training",
    "q2": "discount",
    "q3": "taxi",
    "q4": "service",
    "q5": "English",
    "q6": "Wivenhoe",
    "q7": "equipment",
    "q8": "9.75",
    "q9": "deliveries",
    "q10": "sunday",
    "q11-12": [
      "B",
      "E"
    ],
    "q13-14": [
      "B",
      "D"
    ],
    "q15": "G",
    "q16": "C",
    "q17": "D",
    "q18": "B",
    "q19": "H",
    "q20": "A",
    "q21": "C",
    "q22": "A",
    "q23": "B",
    "q24": "C",
    "q25-26": [
      "B",
      "D"
    ],
    "q27": "D",
    "q28": "A",
    "q29": "C",
    "q30": "F",
    "q31": "convenient",
    "q32": "suits",
    "q33": "tailor",
    "q34": "profession",
    "q35": "visible",
    "q36": "string",
    "q37": "waist",
    "q38": "perfume",
    "q39": "image",
    "q40": "handbag"
  }
};

function answerSheetUrl(book,test,skill) {
  return url(book,test)+'&view=answers&section='+encodeURIComponent(skill);
}

function readAnswerSheet(text,book,test,skill) {
  const lines=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
  if (lines[0].trim()!=='Cambridge '+book+' - Test '+test+' · '+skill) {
    throw Error('Choose a '+skill+' answer sheet for Cambridge '+book+' Test '+test+'.');
  }
  const expected=testKeys[book+'-'+test], answers={};
  const names=[];
  for (let n=1;n<=expected[skill].length;n++) {
    if (expected.pairs[skill].includes(n)) { names.push('q'+n+'-'+(n+1)); n++; }
    else names.push('q'+n);
  }
  for (let i=1;i<lines.length;i++) {
    const match=/^Question (\d+(?:[-–]\d+)?)$/.exec(lines[i].trim());
    if (!match) continue;
    const name='q'+match[1].replace('–','-');
    if (!names.includes(name) || Object.hasOwn(answers,name) || i+1===lines.length) throw Error('This answer sheet has an invalid question.');
    const response=lines[++i].trim();
    const value=response==='(blank)'?'':response;
    answers[name]=name.includes('-')?(value?value.split(/,\s*/):[]):value;
  }
  if (names.some(name=>!Object.hasOwn(answers,name))) throw Error('This answer sheet is missing questions.');
  return answers;
}

function renderAnswerSheet(skill) {
  document.getElementById('title').textContent='Cambridge '+book+' · Test '+test+' · '+skill+' answers';
  const pick=node('input'); pick.type='file'; pick.accept='.txt,text/plain';
  const error=node('p');error.setAttribute('role','status');
  const sheet=node('section');
  function display(parts) {
    sheet.replaceChildren();
    const marked=parts.filter(Boolean);
    if (!marked.length) {sheet.append(node('p','Open a downloaded answer sheet to see your answers and corrections here.'));return;}
    sheet.append(node('h2',scoreSummary(marked)));
    parts.forEach((part,index)=>{
      if (!part) return;
      const detail=answerReview(part.review);
      detail.open=true;
      const filter=detail.querySelector('input[type=checkbox]');
      filter.checked=false;filter.dispatchEvent(new Event('change'));
      detail.querySelector('summary').textContent=partLabels[skill]+' '+(index+1)+' · '+scoreSummary([part]);
      sheet.append(detail);
    });
  }
  content.append(link('← Test results',url(book,test)),field('Open a downloaded answer sheet',pick),error,sheet);
  sheet.className='marked-sheet';
  function mark(answers) {
    return testKeys[book+'-'+test].ranges[skill].map((_,i)=>scorePart(book,test,skill,i+1,answers));
  }
  const published=publishedAnswerSheets[book+'-'+test+'/'+skill];
  const parts=Array.from({length:partCounts[skill]},(_,i)=>{
    const n=i+1,record=report(book,test,skill,n);
    const answers=snapshot(book,test,skill,n,draft(book,test,skill).answers);
    if (Object.keys(answers).length) return scorePart(book,test,skill,n,answers);
    return record?.review ? record : null;
  });
  const useBrowser=params.get('attempt')==='browser';
  display(published && !useBrowser?mark(published):parts);
  if (published && (useBrowser || parts.some(Boolean))) {
    error.textContent=useBrowser?'This browser’s answers':'Published sheet';
    const choices=node('div',undefined,'study-actions');
    for (const [label,getParts] of [['Published sheet',()=>mark(published)],['This browser’s answers',()=>parts]]) {
      const button=node('button',label);
      button.onclick=()=>{display(getParts());error.textContent=label;pick.value='';};
      choices.append(button);
    }
    sheet.before(choices);
  }
  pick.onchange=async()=>{
    const file=pick.files[0];
    if (!file) return;
    try {
      const answers=readAnswerSheet(await file.text(),book,test,skill);
      if (!sheet.isConnected || pick.files[0]!==file) return;
      display(mark(answers));
      error.textContent=file.name;
    } catch (e) {error.textContent=e.message;}
  };
}
