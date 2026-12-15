'use strict';

function chartBand(entry,skill) {
  if (skill==='Overall') return overallBand(entry.scores);
  return entry.scores[skill] ?? null;
}

function lineChart(entries) {
  const chart=node('figure',undefined,'band-trend');
  const caption=node('figcaption','Band scores by test');
  const legend=node('div',undefined,'trend-legend');
  legend.setAttribute('role','group');
  legend.setAttribute('aria-label','Visible score lines');
  const plot=node('div',undefined,'trend-plot');
  function svgElement(tag,attrs,text) {
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [name,value] of Object.entries(attrs)) el.setAttribute(name,String(value));
    if (text!==undefined) el.textContent=text;
    return el;
  }
  const axis=svgElement('svg',{width:28,height:232,'aria-hidden':'true'});
  const scroll=node('div',undefined,'trend-scroll');
  const svg=svgElement('svg',{width:'100%',height:232,role:'img','aria-label':'IELTS bands by attempt, from 0 to 9. Scores are listed in the table below.'});
  svg.style.minWidth=Math.max(entries.length*7,8)+'rem';
  const values=entries.flatMap(entry=>[...skills,'Overall'].map(skill=>chartBand(entry,skill))).filter(Number.isFinite);
  const low=values.length?Math.max(0,Math.min(Math.floor(Math.min(...values))-1,7)):0;
  const y=band=>194-(band-low)*(184/(9-low));
  svg.setAttribute('aria-label','IELTS bands by attempt, from '+low+' to 9. Scores are listed in the table below.');
  for (let band=low;band<=9;band++) {
    svg.append(svgElement('line',{x1:0,x2:'100%',y1:y(band),y2:y(band),class:'trend-grid'}));
    axis.append(svgElement('text',{x:19,y:y(band)+4,'text-anchor':'end'},band));
  }
  const x=index=>(100*(index+.5)/entries.length)+'%';
  entries.forEach((entry,index)=>{
    let label=entry.b?'C'+entry.b+' · T'+entry.t:entry.label;
    if (entry.label.endsWith(' · Retake')) label+=' retake';
    const tick=svgElement('text',{x:x(index),y:218,'text-anchor':'middle'},label);
    tick.append(svgElement('title',{},[entry.label,entry.date].filter(Boolean).join(' · ')));
    svg.append(tick);
  });
  const series=[...skills,'Overall'];
  series.forEach((skill,k)=>{
    const group=svgElement('g',{'data-series':skill,transform:'translate('+((k-2)*7)+' 0)'});
    const points=[];
    entries.forEach((entry,i)=>{
      const value=chartBand(entry,skill);
      if (!Number.isFinite(value)) return;
      const last=points.at(-1);
      if (last) group.append(svgElement('line',{x1:x(last.i),y1:y(last.value),x2:x(i),y2:y(value),class:'trend-line'}));
      points.push({entry,i,value});
    });
    for (const {entry,i,value} of points) {
      const dot=svgElement('circle',{cx:x(i),cy:y(value),r:3.8,class:'trend-dot'});
      dot.append(svgElement('title',{},entry.label+' · '+skill+' '+value.toFixed(1)));
      group.append(dot);
    }
    svg.append(group);
    const label=node('label');
    label.dataset.series=skill;
    const toggle=node('input');
    toggle.type='checkbox'; toggle.checked=points.length>0; toggle.disabled=!points.length;
    if (!points.length) label.title='Awaiting a '+skill.toLowerCase()+' score';
    toggle.onchange=()=>group.style.display=toggle.checked?'':'none';
    label.append(toggle,skill);legend.append(label);
  });
  scroll.append(svg); plot.append(axis,scroll); chart.append(caption,legend,plot);
  return chart;
}
