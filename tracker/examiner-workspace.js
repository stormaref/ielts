'use strict';

(() => {
  const el = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const item = writingSubmissions.find(row => row.id === params.get('submission'));
  const task = item?.tasks.find(row => row.number === Number(params.get('task')));
  if (!task) {
    el('context').textContent = 'Open a submitted essay from Writing reviews.';
    return;
  }
  const title = 'Cambridge '+item.book+' · Test '+item.test+' · Writing Task '+task.number;
  document.title = title+' · Examiner workspace';
  el('context').textContent = title;
  el('title').textContent = task.title;
  el('back-review').href = 'reviews/task-'+task.number+'.html?submission='+encodeURIComponent(item.id);
  el('back-review').textContent = '← Essay and feedback';

  const original = task.text.split(/\n\s*\n/);
  const key = 'ielts-examiner-v1/'+item.id+'/'+task.number;
  let draft = {original:task.text, paragraphs:[...original], comments:[], band:'', general:''};
  let status = 'Drafts save in this browser. Download the Word file to send your review.';
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.original === task.text && saved.paragraphs.length === original.length) {
      draft = saved;
      status = 'Saved draft restored from this browser.';
    }
  } catch { status = 'Browser storage is unavailable. Download your review before leaving.'; }
  el('save-status').textContent = status;
  function save() {
    try {
      localStorage.setItem(key,JSON.stringify(draft));
      el('save-status').textContent = 'Draft saved in this browser.';
    } catch {
      el('save-status').textContent = 'Could not save locally. Download your review before leaving.';
    }
  }
  function button(label, action) {
    const b = node('button',label);
    b.type = 'button';
    b.onclick = action;
    return b;
  }
  for (let i=0;i<=18;i++) {
    const band = (i/2).toFixed(1);
    el('examiner-band').add(new Option(band,band));
  }
  el('examiner-band').value = draft.band;
  el('examiner-band').onchange = event => {draft.band=event.target.value; save();};
  el('overall-note').value = draft.general;
  el('overall-note').oninput = event => {draft.general=event.target.value; save();};

  const views = {
    original:['Original & comments','Select words in a paragraph and choose Add comment. With no selection, the comment covers the whole paragraph.'],
    edit:['Edit wording','Edit the paragraphs directly. Open Track changes to see your insertions and deletions.'],
    changes:['Track changes','Insertions are underlined. Deletions are struck through.']
  };
  let view = 'original';
  const tabs = new Map();
  for (const [id,[label]] of Object.entries(views)) {
    const tab = button(label,()=>show(id));
    el('modes').append(tab);
    tabs.set(id,tab);
  }
  function fit(field) {
    field.style.height = 'auto';
    field.style.height = (field.scrollHeight+4)+'px';
  }
  function show(id) {
    view = id;
    for (const [name,tab] of tabs) tab.setAttribute('aria-pressed',String(name===id));
    el('paper-heading').textContent = views[id][0];
    el('help').textContent = views[id][1];
    const page = el('paragraphs');
    page.replaceChildren();
    original.forEach((text,i)=>{
      const block = node('div',undefined,'editor-paragraph');
      page.append(block);
      if (id === 'changes') {
        const preview = node('p',undefined,'change-preview');
        for (const part of WordReviewTools.changes(text,draft.paragraphs[i])) {
          preview.append(part.added ? node('ins',part.value) : part.removed ? node('del',part.value) : part.value);
        }
        block.append(preview);
        return;
      }
      const field = node('textarea');
      field.id = 'essay-paragraph-'+i;
      field.setAttribute('aria-label','Paragraph '+(i+1)+(id==='edit'?' suggested wording':' original wording'));
      field.readOnly = id === 'original';
      field.value = field.readOnly ? text : draft.paragraphs[i];
      block.append(field);
      fit(field);
      if (id === 'edit') {
        field.oninput = ()=>{draft.paragraphs[i]=field.value; fit(field); save();};
      } else {
        block.append(button('Add comment',()=>{
          let start = field.selectionStart, end = field.selectionEnd;
          if (start===end) {start=0; end=text.length;}
          const comment = {paragraph:i,start,end,text:''};
          draft.comments.push(comment);
          save();
          renderComments(comment);
        }));
      }
    });
  }
  function renderComments(focus) {
    const list = el('comments');
    list.replaceChildren();
    if (!draft.comments.length) list.append(node('p','Select a passage in Original & comments to leave a note.','quiet'));
    for (const c of draft.comments) {
      const card = node('div',undefined,'margin-card');
      const quote = original[c.paragraph].slice(c.start,c.end);
      const source = button(quote,()=>{
        show('original');
        const field = el('essay-paragraph-'+c.paragraph);
        field.focus();
        field.setSelectionRange(c.start,c.end);
      });
      source.className = 'quote-button';
      source.title = 'Select this passage in the essay';
      const note = node('textarea');
      note.rows = 3;
      note.setAttribute('aria-label','Comment on '+quote);
      note.value = c.text;
      note.oninput = ()=>{c.text=note.value; save();};
      const remove = button('Remove comment',()=>{
        if (c.text && !window.confirm('Remove this comment from the review?')) return;
        draft.comments.splice(draft.comments.indexOf(c),1);
        save(); renderComments();
      });
      card.append(node('h3','Paragraph '+(c.paragraph+1)),source,note,remove);
      list.append(card);
      if (focus===c) note.focus();
    }
  }
  el('export-review').onclick = async event => {
    const b = event.currentTarget;
    b.disabled = true;
    try {
      const file = await WordReviewTools.wordDocument(title+' · '+task.title,original,draft);
      const url = URL.createObjectURL(file);
      const a = link('Download',url);
      a.download = 'Cambridge '+item.book+' - Test '+item.test+' - Writing Task '+task.number+' - Examiner review.docx';
      document.body.append(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      el('save-status').textContent = 'Word review downloaded. You can send this file back to the writer.';
    } catch { el('save-status').textContent = 'Could not create the Word file. Please try again.'; }
    finally { b.disabled=false; }
  };
  el('workspace').hidden = false;
  show(view);
  renderComments();
  let lastWidth = 0;
  new ResizeObserver(([entry])=>{
    if (entry.contentRect.width === lastWidth) return;
    lastWidth = entry.contentRect.width;
    el('paragraphs').querySelectorAll('textarea').forEach(fit);
  }).observe(el('paragraphs'));
})();
