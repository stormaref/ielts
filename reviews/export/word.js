import {diffWordsWithSpace} from 'diff';
import {Document,Packer,Paragraph,TextRun,HeadingLevel,CommentRangeStart,CommentRangeEnd,
  CommentReference,InsertedTextRun,DeletedTextRun} from 'docx';
import {colorPalettes} from './editor.js';
export {paragraphDocument,mapPassage,createEditor,colorPalettes} from './editor.js';

export async function wordDocument(title,original,draft) {
  const author='Examiner', date=new Date();
  const comments=draft.comments.filter(c=>c.text.trim()).map((c,id)=>({...c,id}));
  let next=comments.length;
  const revision=()=>({id:next++,author,date:date.toISOString()});
  const body=[new Paragraph({text:title,heading:HeadingLevel.TITLE})];
  if(draft.band) body.push(new Paragraph('Examiner task band '+draft.band));
  const format=[], paragraphs=[];
  for(const p of draft.document.content) {
    const runs=p.content || [];
    paragraphs.push(runs.map(r=>r.text).join(''));
    for(const run of runs) {
      const marks=run.marks || [];
      const style=marks.length ? {} : undefined;
      for(const {type,attrs} of marks) {
        if(type==='bold') style.bold=true;
        if(type==='italic') style.italics=true;
        if(type==='underline') style.underline={};
        if(type==='highlight') style.highlight=attrs.color;
        if(type==='textColor') style.color=colorPalettes.textColor[attrs.color].slice(1);
      }
      for(let i=0;i<run.text.length;i++) format.push(style);
    }
    format.push(undefined);
  }

  // Each axis has its own anchors. A legacy comment on deleted wording still
  // belongs on that deletion, while a comment on new wording follows the insertion.
  function events() {return {open:new Map(),close:new Map(),point:new Map()};}
  const submitted=events(), edited=events();
  function add(map,at,id) {if(!map.has(at)) map.set(at,[]);map.get(at).push(id);}
  for(const c of comments) {
    const legacy=(c.originalAnchor || c.from===c.to) && c.source && c.source.to>c.source.from;
    const {from,to}=legacy?c.source:c, axis=legacy?submitted:edited;
    if(from===to) add(axis.point,from,c.id);
    else {add(axis.open,from,c.id);add(axis.close,to,c.id);}
  }
  let children=[], buffer='', kind,style;
  function flush() {
    if(!buffer) return;
    const opts={text:buffer,...style};
    if(!kind && style) opts.revision=revision();
    children.push(kind ? new kind({...opts,...revision()}) : new TextRun(opts));
    buffer='';
  }
  function finishParagraph(tracking) {
    flush();
    body.push(new Paragraph({children,spacing:{after:180},run:tracking}));
    children=[];
  }
  function markers(axis,at,stage) {
    const ids=axis[stage].get(at);
    if(!ids) return;
    flush();
    for(const id of ids) {
      if(stage!=='close') children.push(new CommentRangeStart(id));
      if(stage!=='open') children.push(new CommentRangeEnd(id),new TextRun({children:[new CommentReference(id)]}));
    }
  }
  let old=0,now=0;
  for(const part of diffWordsWithSpace(original,paragraphs.join('\n'))) {
    const type=part.added?InsertedTextRun:part.removed?DeletedTextRun:null;
    for(let i=0;i<part.value.length;i++) {
      if(!part.added) markers(submitted,old,'open');
      if(!part.removed) {markers(edited,now,'point');markers(edited,now,'open');}
      const char=part.value[i],currentStyle=part.removed?undefined:format[now];
      if(char==='\n') {
        finishParagraph(type ? {[part.added?'insertion':'deletion']:revision()} : undefined);
      } else {
        if(kind!==type || style!==currentStyle) flush();
        kind=type;style=currentStyle;buffer+=char;
      }
      if(!part.added) markers(submitted,++old,'close');
      if(!part.removed) markers(edited,++now,'close');
    }
  }
  markers(edited,now,'point');
  finishParagraph();
  if(draft.general.trim()) {
    body.push(new Paragraph({text:'Overall feedback',heading:HeadingLevel.HEADING_2}));
    draft.general.split('\n').forEach(line=>body.push(new Paragraph(line)));
  }
  return Packer.toBlob(new Document({
    creator:author,title,comments:{children:comments.map(c=>({id:c.id,author,date,
      children:c.text.split('\n').map(line=>new Paragraph(line))}))},sections:[{children:body}]
  }));
}
