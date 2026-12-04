'use strict';

function node(tag,text,cls) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function link(text,url,cls) {
  const a=node('a',text,cls);
  a.href=url;
  return a;
}
