'use strict';

function validReadingAnnotation(mark) {
  return mark && Number.isInteger(mark.part) && mark.part >= 1 && mark.part <= 3 &&
    ['passage','questions'].includes(mark.pane) && ['highlight','note'].includes(mark.type) &&
    Number.isSafeInteger(mark.start) && Number.isSafeInteger(mark.end) && mark.start >= 0 && mark.end > mark.start &&
    (mark.type !== 'note' || typeof mark.note === 'string');
}

function mountReadingTools(root, draft, save, signal) {
  const marks = draft.annotations = (Array.isArray(draft.annotations) ? draft.annotations : []).filter(validReadingAnnotation);
  const scopes = new Map();
  for (const section of root.querySelectorAll('.section')) {
    const part = Number(section.id.slice(4));
    scopes.set(section.querySelector('article'), {part, pane:'passage'});
    scopes.set(section.querySelector('.response'), {part, pane:'questions'});
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'reading-tools';
  button.textContent = 'Annotate';
  button.title = 'Select text and right-click to highlight or add a note';
  button.setAttribute('aria-expanded','false');
  root.querySelector('.parts').append(button);

  const popup = document.createElement('div');
  popup.className = 'annotation-popup';
  popup.setAttribute('role','dialog');
  popup.setAttribute('aria-label','Reading annotations');
  popup.hidden = true;
  root.append(popup);

  // Count only static text so editing an answer or loading an image cannot move an anchor.
  function textRuns(pane) {
    const walk = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT);
    const runs = [];
    let start = 0, text;
    while ((text = walk.nextNode())) {
      if (!text.length || text.parentElement.closest('button,input,textarea,select,script,style,.media-transfer,.answer-correction')) continue;
      runs.push({text, start, end:start + text.length});
      start += text.length;
    }
    return runs;
  }
  function inPane(mark, pane) {
    const scope = scopes.get(pane);
    return mark.part === scope.part && mark.pane === scope.pane;
  }
  let preview = null; // Only the open menu owns this selection. It is never saved as an annotation.
  function paint(pane) {
    for (const span of pane.querySelectorAll('.reading-mark,.reading-selection')) {
      const parent = span.parentNode;
      span.replaceWith(...span.childNodes);
      parent.normalize();
    }
    const items = marks.filter(m => inPane(m,pane));
    if (preview?.pane===pane) items.push({start:preview.start,end:preview.end,type:'selection'});
    if (!items.length) return;
    for (const {text,start,end} of textRuns(pane)) {
      const hits = items.filter(m => m.start < end && m.end > start);
      if (!hits.length) continue;
      const edges = new Set([start,end]);
      for (const m of hits) {edges.add(Math.max(start,m.start)); edges.add(Math.min(end,m.end));}
      const sorted = [...edges].sort((a,b) => a-b);
      const fragment = document.createDocumentFragment();
      for (let i=1;i<sorted.length;i++) {
        const a = sorted[i-1], b = sorted[i];
        const value = text.data.slice(a-start,b-start);
        const active = hits.filter(m => m.start < b && m.end > a);
        if (!active.length) {fragment.append(value); continue;}
        const span = document.createElement('span');
        const saved = active.filter(m => m.type!=='selection');
        if (saved.length) {
          span.classList.add('reading-mark',...saved.map(m => 'mark-'+m.type));
          span.tabIndex = 0;
          span.setAttribute('role','button');
          span.dataset.start = a;
          span.dataset.end = b;
        }
        if (active.length>saved.length) span.classList.add('reading-selection');
        const notes = active.filter(m => m.type==='note');
        if (notes.length) {
          span.title = notes.map(m => m.note).join('\n');
          span.setAttribute('aria-label',value+' · Read note');
        }
        span.textContent = value;
        fragment.append(span);
      }
      text.replaceWith(fragment);
    }
  }
  function readingRange(selection) {
    if (!selection) return null;
    const inside = range => range && !range.collapsed &&
      root.contains(range.startContainer) && root.contains(range.endContainer);
    const ordinary = selection.rangeCount ? selection.getRangeAt(0) : null;
    if (inside(ordinary)) return ordinary;

    // WebKit can report a collapsed document range for selected text inside the practice shadow root.
    if (!selection.getComposedRanges) return null;
    let composed;
    try {
      [composed] = selection.getComposedRanges({shadowRoots:[root]});
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
    }
    if (!inside(composed)) {
      // Early Safari versions take the ShadowRoot itself instead of an options dictionary.
      [composed] = selection.getComposedRanges(root);
      if (!inside(composed)) return null;
    }
    const range = document.createRange();
    range.setStart(composed.startContainer,composed.startOffset);
    range.setEnd(composed.endContainer,composed.endOffset);
    return range;
  }
  function selectedText() {
    const range = readingRange(root.getSelection?.() || window.getSelection());
    if (!range || !range.toString().trim()) return null;
    const pane = [...scopes.keys()].find(p => !p.closest('.section').hidden &&
      p.contains(range.startContainer) && p.contains(range.endContainer));
    if (!pane) return null;
    const runs = textRuns(pane).filter(run => range.intersectsNode(run.text));
    if (!runs.length) return null;
    const first = runs[0], last = runs[runs.length-1];
    const start = first.start + (first.text===range.startContainer ? range.startOffset : 0);
    const end = last.text===range.endContainer ? last.start+range.endOffset : last.end;
    return start<end ? {pane,start,end} : null;
  }

  function close(changedPane) {
    const previousPane = preview?.pane;
    preview = null;
    if (previousPane) paint(previousPane);
    if (changedPane && changedPane!==previousPane) paint(changedPane);
    if (popup.contains(root.activeElement)) button.focus({preventScroll:true});
    popup.hidden = true;
    popup.replaceChildren();
    button.setAttribute('aria-expanded','false');
  }
  function action(label,fn) {
    const option = document.createElement('button');
    option.type = 'button';
    option.textContent = label;
    option.onclick = () => fn();
    popup.append(option);
    return option;
  }
  function position(x,y,above) {
    popup.style.left = Math.max(6,Math.min(x,innerWidth-popup.offsetWidth-6))+'px';
    const top = y+popup.offsetHeight+6>innerHeight ? above-popup.offsetHeight : y;
    popup.style.top = Math.max(6,Math.min(top,innerHeight-popup.offsetHeight-6))+'px';
  }
  function open(anchor, x, y, selected, above=y) {
    close();
    if (selected) {
      preview = anchor;
      paint(anchor.pane);
    }
    popup.hidden = false;
    button.setAttribute('aria-expanded','true');
    const changed = () => {close(anchor.pane); save();};
    function editNote(existing) {
      popup.replaceChildren();
      const label = document.createElement('label');
      label.textContent = 'Note';
      const input = document.createElement('textarea');
      input.value = existing?.note || '';
      input.rows = 3;
      label.append(input);
      popup.append(label);
      let mark = existing;
      input.oninput = () => {
        if (!mark && input.value.trim()) {
          mark = {...scopes.get(anchor.pane),start:anchor.start,end:anchor.end,type:'note',note:''};
          marks.push(mark);
        }
        if (mark) {
          mark.note = input.value;
          if (!mark.note.trim()) {marks.splice(marks.indexOf(mark),1); mark=null;}
          paint(anchor.pane);
          save();
        }
      };
      action('Done',close);
      position(x,y,above);
      input.focus();
    }
    if (anchor) {
      const hits = marks.filter(m => inPane(m,anchor.pane) && m.start<anchor.end && m.end>anchor.start);
      const notes = hits.filter(m=>m.type==='note');
      for (const note of notes) {
        const card = document.createElement('section');
        card.className = 'saved-note';
        const title = document.createElement('strong');
        title.textContent = 'Note';
        const body = document.createElement('p');
        body.textContent = note.note;
        card.append(title,body);
        popup.append(card);
      }
      const highlights = hits.filter(m=>m.type==='highlight');
      if (selected && !highlights.some(m=>m.start<=anchor.start && m.end>=anchor.end)) {
        action('Highlight',() => {
          const start = Math.min(anchor.start,...highlights.map(m=>m.start));
          const end = Math.max(anchor.end,...highlights.map(m=>m.end));
          for (const m of highlights) marks.splice(marks.indexOf(m),1);
          marks.push({...scopes.get(anchor.pane),start,end,type:'highlight'});
          changed();
        });
      }
      if (highlights.length) action('Remove highlight',() => {
        for (const m of highlights) {
          marks.splice(marks.indexOf(m),1);
          if (selected && m.start<anchor.start) marks.push({...m,end:anchor.start});
          if (selected && m.end>anchor.end) marks.push({...m,start:anchor.end});
        }
        changed();
      });
      if (!notes.length) action('Add note',()=>editNote(null));
      for (const note of notes) {
        const suffix = notes.length>1 ? ' · '+note.note.slice(0,24) : '';
        action('Edit note'+suffix,()=>editNote(note));
        action('Remove note'+suffix,()=>{marks.splice(marks.indexOf(note),1); changed();});
      }
      if (notes.length) action('Close',close);
    } else {
      const help = document.createElement('p');
      help.textContent = 'Select words in the passage or questions, then right-click or choose Annotate.';
      popup.append(help);
      action('Close',close);
    }
    position(x,y,above);
    popup.querySelector('button')?.focus({preventScroll:true});
  }
  function context(event) {
    if (event.target.closest('input,textarea,select,button,a') || popup.contains(event.target)) return;
    const span = event.target.closest('.reading-mark');
    const pane = event.target.closest('article,.response');
    const selection = selectedText();
    const picked = selection?.pane===pane ? selection : null;
    const anchor = picked || (span && {pane,start:Number(span.dataset.start),end:Number(span.dataset.end)});
    if (!anchor) return;
    event.preventDefault();
    const target = picked ? readingRange(root.getSelection?.() || window.getSelection()) : span;
    const line = Array.from(target?.getClientRects() || []).find(rect =>
      event.clientY>=rect.top && event.clientY<=rect.bottom && event.clientX>=rect.left && event.clientX<=rect.right);
    open(anchor,event.clientX,line ? line.bottom+3 : event.clientY,Boolean(picked),line ? line.top-3 : event.clientY);
  }
  root.addEventListener('contextmenu',context,{signal});
  root.addEventListener('click',event=>{
    const span = event.target.closest('.reading-mark');
    if (!span || selectedText()) return;
    event.preventDefault();
    const line = Array.from(span.getClientRects()).find(r=>event.clientY>=r.top && event.clientY<=r.bottom) || span.getBoundingClientRect();
    open({pane:span.closest('article,.response'),start:Number(span.dataset.start),end:Number(span.dataset.end)},line.left,line.bottom+3,false,line.top-3);
  },{signal});
  let pending;
  button.onpointerdown = event => {pending=selectedText(); if (pending) event.preventDefault();};
  button.onclick = () => {
    const anchor = pending || selectedText();
    pending = null;
    const rect = button.getBoundingClientRect();
    open(anchor,rect.left,rect.bottom+4,Boolean(anchor));
  };
  document.addEventListener('pointerdown',event=>{
    if (!popup.hidden && !event.composedPath().includes(popup) && !event.composedPath().includes(button)) close();
  },{signal,capture:true});
  root.addEventListener('keydown',event=>{
    const span = event.target.closest('.reading-mark');
    if (span && (event.key==='Enter' || event.key===' ')) {
      event.preventDefault();
      const rect=span.getBoundingClientRect();
      open({pane:span.closest('article,.response'),start:Number(span.dataset.start),end:Number(span.dataset.end)},rect.left,rect.bottom,false);
      return;
    }
    if (event.key==='Escape' && !popup.hidden) {event.preventDefault(); close();}
    if (event.key==='F10' && event.shiftKey) {
      const anchor=selectedText();
      if (anchor) {event.preventDefault(); const rect=button.getBoundingClientRect(); open(anchor,rect.left,rect.bottom,true);}
    }
  },{signal});
  for (const pane of scopes.keys()) paint(pane);
  return {
    close,
    clear(part) {
      for (let i=marks.length-1;i>=0;i--) if (marks[i].part===part) marks.splice(i,1);
      for (const [pane,scope] of scopes) if (scope.part===part) paint(pane);
      close();
    }
  };
}
