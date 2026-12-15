import {diffWordsWithSpace} from 'diff';

// A phrase replacement often appears as several word swaps separated by matching
// spaces. Keep the two phrases together so each version reads in its own order.
export function compareWording(original,revised) {
  const parts=diffWordsWithSpace(original,revised);
  const segments=[];
  let removed='',added='';
  function finishChange() {
    if(!removed && !added) return;
    let space='';
    if(removed.endsWith(' ') && added.endsWith(' ')) {
      removed=removed.slice(0,-1);
      added=added.slice(0,-1);
      space=' ';
    }
    segments.push({removed,added});
    if(space) segments.push({text:space});
    removed=added='';
  }
  for(const [index,part] of parts.entries()) {
    const next=parts[index+1];
    if(part.removed) removed+=part.value;
    else if(part.added) added+=part.value;
    else if((removed || added) && /^ +$/.test(part.value) && (next?.added || next?.removed)) {
      removed+=part.value;
      added+=part.value;
    } else {
      finishChange();
      segments.push({text:part.value});
    }
  }
  finishChange();
  return segments;
}
