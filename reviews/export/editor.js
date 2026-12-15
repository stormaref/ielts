import {Schema} from 'prosemirror-model';
import {EditorState,TextSelection} from 'prosemirror-state';
import {EditorView,Decoration,DecorationSet} from 'prosemirror-view';
import {history,undo,redo} from 'prosemirror-history';
import {baseKeymap,toggleMark,splitBlock} from 'prosemirror-commands';
import {keymap} from 'prosemirror-keymap';
import {diffWordsWithSpace} from 'diff';

// Highlight names match the native Word highlight palette.
export const colorPalettes={
  highlight:{yellow:'#ffff00',green:'#00ff00',cyan:'#00ffff',magenta:'#ff00ff',lightGray:'#c0c0c0'},
  textColor:{black:'#171717',red:'#c00000',orange:'#a34b00',green:'#16703b',blue:'#1758a6',purple:'#7030a0',gray:'#595959'}
};

function colorMark(name,property) {
  const attribute='data-'+name.toLowerCase(), palette=colorPalettes[name];
  return {
    attrs:{color:{}},
    parseDOM:[{tag:'span['+attribute+']',getAttrs:el=>{
      const color=el.getAttribute(attribute);
      return Object.hasOwn(palette,color)?{color}:false;
    }}],
    toDOM:mark=>['span',{[attribute]:mark.attrs.color,style:property+':'+palette[mark.attrs.color]},0]
  };
}

const schema=new Schema({
  nodes:{
    doc:{content:'paragraph+'},
    paragraph:{group:'block',content:'text*',parseDOM:[{tag:'p'},{tag:'div'}],toDOM:()=>['p',0]},
    text:{group:'inline'}
  },
  marks:{highlight:colorMark('highlight','background-color'),textColor:colorMark('textColor','color'),
    ...Object.fromEntries([['bold','strong','b'],['italic','em','i'],['underline','u']].map(([name,tag,alt])=>
    [name,{parseDOM:[{tag},...(alt?[{tag:alt}]:[])],toDOM:()=>[tag,0]}]))}
});
const textOf=doc=>doc.textBetween(0,doc.content.size,'\n');
export function paragraphDocument(paragraphs) {
  return {type:'doc',content:paragraphs.flatMap(p=>p.split('\n')).map(p=>p
    ? {type:'paragraph',content:[{type:'text',text:p}]} : {type:'paragraph'})};
}
// Convert UTF-16 text offsets (one newline per paragraph boundary) to editor positions.
function position(doc,offset) {
  let cursor=0,pos=1;
  for(let i=0;i<doc.childCount;i++) {
    const size=doc.child(i).content.size;
    if(offset<=cursor+size) return pos+Math.max(0,offset-cursor);
    cursor+=size+1; pos+=size+2;
  }
  return doc.content.size-1;
}
function offsetAt(doc,pos) {
  const loc=doc.resolve(Math.max(1,Math.min(doc.content.size-1,pos)));
  return loc.pos-loc.index(0)-1;
}
// Map a saved passage through a diff, including edits inside the passage.
export function mapPassage(before,after,start,end) {
  const parts=diffWordsWithSpace(before,after);
  function map(offset,right) {
    let old=0,now=0;
    for(const part of parts) {
      if(part.added) {if(old===offset && !right)return now; now+=part.value.length;continue;}
      const next=old+part.value.length;
      if(offset<next) return now+(part.removed?0:offset-old);
      if(!part.removed) now+=part.value.length;
      old=next;
    }
    return now;
  }
  const from=map(start,true);
  return {from,to:Math.max(from,map(end,false))};
}

export function createEditor(host,original,draft,onSave,onSelection,onComment,onCommentClick) {
  let markup=false;
  let comparedDoc, parts;
  const commands={undo,redo};
  for(const name of ['bold','italic','underline']) commands[name]=toggleMark(schema.marks[name]);
  function decorations(state) {
    const doc=state.doc, decor=[];
    for(const [i,c] of draft.comments.entries()) {
      if(c.from<c.to) decor.push(Decoration.inline(position(doc,c.from),position(doc,c.to),
        {class:'annotated','data-comment':String(i)}));
    }
    if(markup) {
      if(doc!==comparedDoc) {parts=diffWordsWithSpace(original,textOf(doc));comparedDoc=doc;}
      let offset=0;
      for(const part of parts) {
        const from=position(doc,offset);
        if(part.removed) {
          decor.push(Decoration.widget(from,()=>{
            const del=document.createElement('del');
            del.className='deleted';del.textContent=part.value;return del;
          },{side:-1,ignoreSelection:true}));
        } else {
          offset+=part.value.length;
          if(part.added) decor.push(Decoration.inline(from,position(doc,offset),{class:'inserted'}));
        }
      }
    }
    return DecorationSet.create(doc,decor);
  }
  const state=EditorState.create({doc:schema.nodeFromJSON(draft.document),plugins:[
    history(),keymap({'Mod-z':undo,'Mod-Shift-z':redo,'Mod-y':redo,'Mod-b':commands.bold,
      'Mod-i':commands.italic,'Mod-u':commands.underline,'Shift-Enter':splitBlock,
      'Mod-Alt-m':()=>{onComment();return true;}}),keymap(baseKeymap)
  ]});
  const view=new EditorView(host,{state,decorations,attributes:{role:'textbox',
    'aria-label':'Essay text','aria-multiline':'true',spellcheck:'true'},
    handleClick(_view,_pos,event) {
      const mark=event.target.closest('[data-comment]');
      if(mark) onCommentClick(Number(mark.dataset.comment));
      return false;
    },
    dispatchTransaction(tr) {
      const before=view.state.doc, next=view.state.apply(tr);
      if(tr.docChanged) {
        for(const c of draft.comments) {
          // At an insertion boundary keep the original word, excluding adjacent typing.
          const from=tr.mapping.map(position(before,c.from),1);
          const to=tr.mapping.map(position(before,c.to),-1);
          c.from=offsetAt(next.doc,from);
          c.to=Math.max(c.from,offsetAt(next.doc,to));
        }
        draft.document=next.doc.toJSON();
      }
      view.updateState(next);
      if(tr.docChanged) onSave(textOf(next.doc));
      onSelection();
    }
  });
  return {
    command(name) {commands[name](view.state,view.dispatch);view.focus();},
    can(name) {return commands[name](view.state);},
    pressed(name) {
      const {from,to,empty,$from}=view.state.selection, mark=schema.marks[name];
      return empty ? !!mark.isInSet(view.state.storedMarks || $from.marks()) : view.state.doc.rangeHasMark(from,to,mark);
    },
    setColor(name,color) {
      const {state}=view, {empty,from,to}=state.selection, type=schema.marks[name];
      const tr=state.tr, mark=color ? type.create({color}) : null;
      if(empty) {
        if(mark) tr.addStoredMark(mark); else tr.removeStoredMark(type);
      } else if(mark) tr.addMark(from,to,mark);
      else tr.removeMark(from,to,type);
      view.dispatch(tr);view.focus();
    },
    color(name) {
      const {doc,selection,storedMarks}=view.state, type=schema.marks[name];
      const value=marks=>type.isInSet(marks)?.attrs.color || '';
      if(selection.empty) return value(storedMarks || selection.$from.marks());
      const values=new Set();
      doc.nodesBetween(selection.from,selection.to,n=>{if(n.isText) values.add(value(n.marks));});
      return values.size>1?'mixed':values.values().next().value || '';
    },
    selection() {
      const {doc,selection:{from,to}}=view.state;
      return {from:offsetAt(doc,from),to:offsetAt(doc,to),quote:doc.textBetween(from,to,'\n')};
    },
    select(from,to) {
      const doc=view.state.doc;
      view.dispatch(view.state.tr.setSelection(TextSelection.create(doc,position(doc,from),position(doc,to))).scrollIntoView());
      view.focus();
    },
    refresh() {view.updateState(view.state);},
    showMarkup(value) {markup=value;view.updateState(view.state);},
    text(){return textOf(view.state.doc);}
  };
}
