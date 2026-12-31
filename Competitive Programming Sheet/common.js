const $=s=>document.querySelector(s);
function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
async function loadData(){
  if(!window.PROBLEM_DATA)throw new Error('PROBLEM_DATA is missing');
  return window.PROBLEM_DATA.problems;
}
function loadError(e){$('main').replaceChildren(el('h2','Could not load problems.js'),
  el('p','Keep problems.js in the same folder as this page and check it for syntax errors. It must start with: window.PROBLEM_DATA = {'),el('pre',String(e)))}

const KEY='rgn-done';
function getDone(){try{return new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch{return new Set()}}
function tickBox(id,label,onChange){
  const b=el('input');b.type='checkbox';b.checked=getDone().has(id);b.setAttribute('aria-label',label);
  b.onchange=()=>{const d=getDone();b.checked?d.add(id):d.delete(id);
    try{localStorage.setItem(KEY,JSON.stringify([...d]))}catch{alert('This browser blocked saving, so the tick will be lost on reload.')}
    onChange&&onChange()};
  return b}
