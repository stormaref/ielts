'use strict';

const listeningResults = [
  {book:18,test:1,date:'2026-12-03',raw:38,writingId:'18-1-2026-12-04',
    note:'Practice marking accepts “helicopter” for question 33. The printed key gives “helicopters”.'},
  {book:18,test:2,date:'2026-12-10',raw:37,writingId:'18-2-2026-12-10'}
];
function listeningResultFor(book,test) {
  return listeningResults.find(r=>r.book===book && r.test===test);
}
const readingResults = [
  {book:18,test:1,date:'2026-12-04',raw:39,writingId:'18-1-2026-12-04'},
  {book:18,test:2,date:'2026-12-10',raw:37,writingId:'18-2-2026-12-10'}
];
function readingResultsFor(book,test) {
  return readingResults.filter(r=>r.book===book && r.test===test).sort((a,b)=>a.date.localeCompare(b.date));
}

// Personal practice scoring: use 80% of the nine available pronunciation points.
function speakingPracticeBand(otherCriteriaMean) {
  const pronunciation=9*0.8;
  return practiceBand((3*otherCriteriaMean+pronunciation)/4);
}
const speakingReviews = [
  {book:18,test:1,otherCriteriaMean:6,date:'2026-12-04',writingId:'18-1-2026-12-04'},
  {book:18,test:2,otherCriteriaMean:(6+7+6)/3,date:'2026-12-10',writingId:'18-2-2026-12-10',
    coverage:'4 recordings across Parts 1–3',
    feedback:'Your two-minute description connected a childhood visit to your sense of heritage. In the gallery discussion, give your position first, then explain how an admission fee could help an artist cover costs.'}
];
function speakingEstimateFor(book,test) {
  const entry=speakingReviews.find(r=>r.book===book && r.test===test);
  return entry ? {...entry,band:speakingPracticeBand(entry.otherCriteriaMean)} : null;
}

// Approximate Academic practice bands from IDP's published raw-score table.
// The table starts at 3/40. Below it, show the raw result alone.
function estimatedBand(raw) {
  const minimums = [3,5,7,10,13,16,20,23,27,30,33,35,37,39];
  const steps = minimums.filter(n=>raw>=n).length;
  return steps ? 2 + steps/2 : null;
}
function overallBand(bands) {
  if (!skills.every(s=>Number.isFinite(bands[s]))) return null;
  return Math.round(skills.reduce((sum,s)=>sum+bands[s],0)/2)/2;
}
function savedScore(b,t,s) {
  const assessment = read(id(b,t,s,'band'));
  let band = assessment?.value ?? null, raw = null;
  const dates = band != null ? [assessment.updated] : [];
  if (objective(s)) {
    const parts = Array.from({length:partCounts[s]},(_,i)=>report(b,t,s,i+1));
    if (parts.every(p=>p && p.status!=='Skipped' && markedCount(p)===p.total && Number.isInteger(p.correct)) &&
        parts.reduce((sum,p)=>sum+p.total,0)===40) {
      raw = parts.reduce((sum,p)=>sum+p.correct,0);
      if (band == null) band = estimatedBand(raw);
      for (const p of parts) dates.push(p.updated);
    }
  }
  const date = dates.filter(d=>typeof d==='string' && /^\d{4}-\d{2}-\d{2}/.test(d)).sort().at(-1);
  return {band,raw,date:date?.slice(0,10) || ''};
}
function scoreHistory() {
  const rows = [];
  for (const b of libraryBooks) for (let t=1;t<=4;t++) {
    const scores = {}, raw = {}, dates = [];
    for (const s of skills) {
      const result = savedScore(b,t,s);
      scores[s] = result.band;
      if (result.raw != null) raw[s] = result.raw;
      if (result.date) dates.push(result.date);
    }
    const attempts = reviewsForTest(b,t).filter(item=>writingEstimate(item)!=null);
    const latest = attempts.at(-1);
    const label = 'Cambridge '+b+' · Test '+t;
    const listening=listeningResultFor(b,t);
    const speaking=speakingEstimateFor(b,t);
    const readings=readingResultsFor(b,t);
    const reading=readings.at(-1);
    for (const submission of attempts.slice(0,-1)) {
      const bands={Writing:writingEstimate(submission)}, rawMarks={};
      if (listening && submission.id===listening.writingId) {
        bands.Listening=estimatedBand(listening.raw); rawMarks.Listening=listening.raw;
      }
      if (speaking?.writingId===submission.id) bands.Speaking=speaking.band;
      const pairedReading=readings.find(r=>r.writingId===submission.id);
      if (pairedReading) {
        rawMarks.Reading=pairedReading.raw;
        bands.Reading=estimatedBand(pairedReading.raw);
      }
      rows.push({label,b,t,submission,date:[submission.date,pairedReading?.date || ''].sort().at(-1),scores:bands,raw:rawMarks});
    }
    const recorded = listening && (!latest || latest.id===listening.writingId);
    const archivedScores = {}, archivedRaw = {};
    if (recorded) {
      archivedScores.Listening = estimatedBand(listening.raw);
      archivedRaw.Listening = listening.raw;
    }
    const includeReading=reading && (!reading.writingId || latest?.id===reading.writingId);
    for (const attempt of readings) {
      if ((includeReading && attempt===reading) || attempts.some(w=>w.id===attempt.writingId)) continue;
      rows.push({label,b,t,date:attempt.date,scores:{Reading:estimatedBand(attempt.raw)},raw:{Reading:attempt.raw}});
    }
    if (includeReading) {
      archivedRaw.Reading=reading.raw;
      archivedScores.Reading=estimatedBand(reading.raw);
    }
    const includeSpeaking=speaking && (!speaking.writingId || latest?.id===speaking.writingId);
    if (includeSpeaking) archivedScores.Speaking=speaking.band;
    if (latest) archivedScores.Writing = writingEstimate(latest);
    const retake = Object.entries(archivedRaw).some(([s,n])=>raw[s]!=null && raw[s]!==n) ||
      Object.entries(archivedScores).some(([s,value])=>scores[s]!=null && scores[s]!==value);
    const archiveDate=[latest?.date,includeReading && reading.date,recorded && listening.date,includeSpeaking && speaking.date].filter(Boolean).sort().at(-1);
    if (retake) {
      rows.push({label,b,t,submission:latest,date:archiveDate,scores:archivedScores,raw:archivedRaw});
    } else {
      Object.assign(scores,archivedScores); Object.assign(raw,archivedRaw);
      if (archiveDate) dates.push(archiveDate);
    }
    if (!Object.keys(raw).length && !skills.some(s=>scores[s]!=null)) continue;
    rows.push({label:'Cambridge '+b+' · Test '+t+(retake?' · Retake':''),b,t,submission:retake?null:latest,date:dates.sort().at(-1) || '',scores,raw});
  }
  rows.sort((a,b)=>a.date.localeCompare(b.date));
  if (localTracker && window.ieltsMockBands) rows.unshift({label:'Initial mock',scores:window.ieltsMockBands,raw:{}});
  return rows;
}
function scoreChart() {
  const section = node('section',undefined,'score-chart');
  section.append(node('h2','Band progress'));
  const table = node('table');
  table.setAttribute('aria-label','IELTS practice bands by test, on a scale from 0 to 9');
  const header = table.createTHead().insertRow();
  for (const title of ['Test',...skills,'Overall']) {
    const th = node('th',title); th.scope='col'; header.append(th);
  }
  const body = table.createTBody();
  const entries=scoreHistory();
  section.append(lineChart(entries));
  for (const entry of entries) {
    const row = body.insertRow(), label = node('th');
    label.scope='row';
    label.append(entry.b ? link(entry.label,url(entry.b,entry.t)) : entry.label);
    if (entry.date) {
      const time = node('time',new Date(entry.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}));
      time.dateTime=entry.date; label.append(time);
    }
    const reviewed=entry.submission?.tasks.filter(task=>reviewedByExaminer(entry.submission,task));
    if(reviewed?.length) {
      const reviews=node('span',undefined,'score-reviews');
      reviews.append(examinerBadge());
      for(const task of reviewed) {
        const anchor=link('Writing Task '+task.number,reviewUrl(entry.submission,task.number));
        anchor.setAttribute('aria-label',entry.label+' Writing Task '+task.number+' examiner review');
        reviews.append(anchor);
      }
      label.append(reviews);
    }
    row.append(label);
    for (const s of [...skills,'Overall']) {
      const value = chartBand(entry,s);
      const td = row.insertCell(); td.dataset.skill=s;
      const number = node('strong',value==null?'—':value.toFixed(1));
      if (value==null) number.setAttribute('aria-label','Awaiting score');
      td.append(number);
      if (entry.raw[s]!=null) td.append(node('small',entry.raw[s]+'/40'));
      if (value!=null) {
        const bar=node('span',undefined,'band-track'), fill=node('span');
        bar.setAttribute('aria-hidden','true');
        fill.style.width=(100*value/9)+'%'; bar.append(fill); td.append(bar);
      }
    }
  }
  section.append(table,node('p','Listening and Reading bands are estimated from complete tests. Overall uses all four bands from the same test.','quiet'));
  return section;
}
function recordedScoreCard(listening) {
  const box=node('section',undefined,'recorded-score');
  box.append(node('h2','Recorded Listening result'),node('strong',listening.raw+'/40 · estimated band '+estimatedBand(listening.raw)),
    node('p',listening.date));
  if (listening.note) box.append(node('small',listening.note));
  return box;
}
