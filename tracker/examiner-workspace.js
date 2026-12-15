'use strict';

(() => {
  const el=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const item=writingSubmissions.find(row=>row.id===params.get('submission'));
  const task=item?.tasks.find(row=>row.number===Number(params.get('task')));
  if(!task) {el('context').textContent='Open a submitted essay from Writing reviews.';return;}
  const title='Cambridge '+item.book+' · Test '+item.test+' · Writing Task '+task.number;
  document.title=task.title+' · Examiner workspace';
  el('context').textContent=title;
  el('title').textContent=task.title;
  el('back-review').href='reviews/task-'+task.number+'.html?submission='+encodeURIComponent(item.id);
  el('back-review').textContent='← Essay and feedback';

  const originalParagraphs=task.text.split(/\n\s*\n/), original=originalParagraphs.join('\n');
  const review=examinerReview(item,task);
  const previousKey='ielts-examiner-v1/'+item.id+'/'+task.number;
  const useReview=review && params.get('draft')!=='previous';
  const key=useReview?previousKey+'/examiner':previousKey;
  if(reviewedByExaminer(item,task)) el('context').append(examinerBadge());
  let draft={version:2,original:task.text,document:WordReviewTools.paragraphDocument(originalParagraphs),
    comments:[],band:'',general:''};
  let status='Draft saves in this browser';
  if(useReview) {
    draft.document=review.document;
    const revised=review.document.content.map(p=>p.content.map(r=>r.text).join('')).join('\n');
    draft.comments=review.comments.map(comment=>({...comment,
      source:WordReviewTools.mapPassage(revised,original,comment.from,comment.to)}));
    draft.general=review.general;
    draft.band=task.examinerBand?.toFixed(1) || '';
    status='Examiner review loaded';
  }
  try {
    if(review && localStorage.getItem(previousKey)) {
      const other=new URL(location.href);
      if(useReview) other.searchParams.set('draft','previous');
      else other.searchParams.delete('draft');
      el('context').append(link(useReview?'Open previous draft':'Open examiner review',other.href,'draft-switch'));
    }
    const saved=JSON.parse(localStorage.getItem(key));
    if(saved?.original===task.text) {
      if(saved.version===2) draft=saved;
      else if(saved.paragraphs?.length===originalParagraphs.length) {
        draft.document=WordReviewTools.paragraphDocument(saved.paragraphs);
        draft.band=saved.band; draft.general=saved.general;
        let base=0;
        originalParagraphs.forEach((p,i)=>{
          for(const c of saved.comments.filter(c=>c.paragraph===i)) {
            const source={from:base+c.start,to:base+c.end};
            const range=WordReviewTools.mapPassage(p,saved.paragraphs[i],c.start,c.end);
            const prefix=saved.paragraphs.slice(0,i).reduce((total,p)=>total+p.length+1,0);
            draft.comments.push({from:prefix+range.from,to:prefix+range.to,source,originalAnchor:true,
              quote:p.slice(c.start,c.end),text:c.text});
          }
          base+=p.length+1;
        });
      }
      status='Saved draft restored';
    }
  } catch {status='Download your review to keep a copy';}
  el('save-status').textContent=status;
  function save() {
    let message='Saved in this browser';
    try {localStorage.setItem(key,JSON.stringify(draft));}
    catch {message='Local save failed. Download your review.';}
    if(el('save-status').textContent!==message) el('save-status').textContent=message;
  }
  function wordCount(text) {
    const count=text.trim().split(/\s+/).filter(Boolean).length;
    el('count').textContent=count+' '+(count===1?'word':'words');
  }
  for(let i=0;i<=18;i++) {
    const band=(i/2).toFixed(1);
    el('examiner-band').add(new Option(band,band));
  }
  el('examiner-band').value=draft.band;
  el('examiner-band').onchange=event=>{draft.band=event.target.value;save();};
  el('overall-note').value=draft.general;
  el('overall-note').oninput=event=>{draft.general=event.target.value;save();};

  let editor;
  const commandButtons=document.querySelectorAll('[data-command]');
  const palettes=document.querySelectorAll('[data-palette]');
  for(const palette of palettes) {
    const name=palette.dataset.palette;
    const resetLabel=name==='highlight'?'Clear highlight':'Reset text color';
    const colors=WordReviewTools.colorPalettes[name];
    for(const color of [...Object.keys(colors),'']) {
      const label=color==='lightGray'?'Light gray':color;
      const action=color?(name==='highlight'?'Highlight: ':'Text color: ')+label:resetLabel;
      const swatch=node('button',undefined,'color-swatch');
      swatch.type='button';
      swatch.value=color;
      swatch.title=action;
      swatch.setAttribute('aria-label',action);
      if(color) swatch.style.setProperty('--swatch',colors[color]);
      swatch.onpointerdown=event=>{if(event.button===0) event.preventDefault();};
      swatch.onclick=()=>editor.setColor(name,color);
      palette.append(swatch);
    }
  }
  function toolbar() {
    if(!editor) return;
    for(const b of commandButtons) {
      const name=b.dataset.command;
      if(name==='undo' || name==='redo') b.disabled=!editor.can(name);
      else b.setAttribute('aria-pressed',String(editor.pressed(name)));
    }
    for(const palette of palettes) {
      const selected=editor.color(palette.dataset.palette);
      for(const swatch of palette.children) swatch.setAttribute('aria-pressed',String(swatch.value===selected));
    }
    const range=editor.selection();
    el('add-comment').disabled=range.from===range.to;
  }
  function addComment() {
    const c=editor.selection();
    if(!c.quote) return;
    c.text='';
    c.source=WordReviewTools.mapPassage(editor.text(),original,c.from,c.to);
    draft.comments.push(c);editor.refresh();save();
    renderComments();
    el('comment-'+(draft.comments.length-1)).focus();
  }
  function renderComments() {
    const list=el('comments');
    list.replaceChildren();
    if(!draft.comments.length) list.append(node('p','Select a phrase in the essay, then choose Add comment.','quiet'));
    for(const [i,c] of draft.comments.entries()) {
      const card=node('div',undefined,'margin-card');
      const source=node('button',c.quote,'quote-button');
      source.title='Go to passage';
      source.onclick=()=>editor.select(c.from,c.to);
      const note=node('textarea');
      note.rows=3; note.id='comment-'+i;
      note.setAttribute('aria-label','Comment on '+c.quote);note.value=c.text;
      note.oninput=()=>{c.text=note.value;save();};
      const remove=node('button','Remove comment');
      remove.onclick=()=>{
        if(c.text && !confirm('Remove this comment from the review?')) return;
        draft.comments.splice(i,1);editor.refresh();save();renderComments();
      };
      card.append(source,note,remove);list.append(card);
    }
  }
  editor=WordReviewTools.createEditor(el('essay'),original,draft,text=>{wordCount(text);save();},toolbar,addComment,
    i=>el('comment-'+i)?.scrollIntoView({block:'nearest'}));
  commandButtons.forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>editor.command(b.dataset.command);});
  el('add-comment').onmousedown=e=>e.preventDefault();
  el('add-comment').onclick=addComment;
  el('markup').onmousedown=e=>e.preventDefault();
  function showChanges(show) {
    el('markup').setAttribute('aria-pressed',String(show));
    editor.showMarkup(show);
  }
  el('markup').onclick=()=>showChanges(el('markup').getAttribute('aria-pressed')==='false');
  if(useReview) showChanges(true);
  el('export-review').onclick=async event=>{
    const b=event.currentTarget;b.disabled=true;
    try {
      const file=await WordReviewTools.wordDocument(title+' · '+task.title,original,draft);
      const url=URL.createObjectURL(file),a=link('Download',url);
      a.download='Cambridge '+item.book+' - Test '+item.test+' - Writing Task '+task.number+' - Examiner review.docx';
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      el('save-status').textContent='Word review downloaded';
    } catch {el('save-status').textContent='Could not create the Word file. Please try again.';}
    finally {b.disabled=false;}
  };
  el('workspace').hidden=false;
  toolbar();wordCount(editor.text());renderComments();
})();
