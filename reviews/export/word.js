import { diffWordsWithSpace } from 'diff';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, CommentRangeStart,
  CommentRangeEnd, CommentReference, InsertedTextRun, DeletedTextRun
} from 'docx';

export function changes(original, revised) {
  return diffWordsWithSpace(original, revised);
}

// Keep comment endpoints in the original text even when the examiner rewrites it.
function annotatedParagraph(original, revised, comments, revision) {
  const children = [];
  const endpoints = [...new Set(comments.flatMap(c => [c.start, c.end]))].sort((a,b) => a-b);
  function markers(at) {
    for (const c of comments.filter(c => c.end === at)) {
      children.push(new CommentRangeEnd(c.id), new TextRun({children:[new CommentReference(c.id)]}));
    }
    for (const c of comments.filter(c => c.start === at)) children.push(new CommentRangeStart(c.id));
  }
  function run(value, kind) {
    for (const [i,line] of value.split('\n').entries()) {
      if (!line && !i) continue;
      const options = {text:line, break:i ? 1 : undefined};
      children.push(kind ? new kind({...options, ...revision()}) : new TextRun(options));
    }
  }
  let offset = 0;
  markers(offset);
  for (const part of changes(original, revised)) {
    if (part.added) {
      run(part.value, InsertedTextRun);
      continue;
    }
    const end = offset + part.value.length;
    for (const point of endpoints.filter(p => p > offset && p <= end)) {
      run(original.slice(offset,point), part.removed && DeletedTextRun);
      markers(point);
      offset = point;
    }
    run(original.slice(offset,end), part.removed && DeletedTextRun);
    offset = end;
  }
  return new Paragraph({children,spacing:{after:180}});
}

export async function wordDocument(title, original, draft) {
  const date = new Date(), author = 'Examiner';
  const comments = draft.comments.filter(c => c.text.trim()).map((c,id) => ({...c,id}));
  let next = comments.length;
  const revision = () => ({id:next++, author, date:date.toISOString()});
  const body = [new Paragraph({text:title,heading:HeadingLevel.TITLE})];
  if (draft.band) body.push(new Paragraph('Examiner task band '+draft.band));
  original.forEach((text,i) => body.push(annotatedParagraph(text,draft.paragraphs[i],comments.filter(c=>c.paragraph===i),revision)));
  if (draft.general.trim()) {
    body.push(new Paragraph({text:'Overall feedback',heading:HeadingLevel.HEADING_2}));
    draft.general.split('\n').forEach(line=>body.push(new Paragraph(line)));
  }
  return Packer.toBlob(new Document({
    creator:author, title, comments:{children:comments.map(c=>({
      id:c.id, author, date, children:c.text.split('\n').map(line=>new Paragraph(line))
    }))}, sections:[{children:body}]
  }));
}
