'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const languages = one('#lang-select');
const supported = Array.from(languages.options, item => item.value);
function normalize(language) {
  const code = (language || '').toLowerCase().replaceAll('_','-');
  if (/^zh[-]?(tw|hant|mo|hk)/.test(code)) return 'zh-tw';
  if (code.startsWith('zh')) return 'zh-cn';
  return supported.find(x => x === code.split('-')[0]);
}
function setLanguage(code) {
  try {localStorage.setItem('myme_lang',code)} catch {}
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  url.pathname = '/' + code + '/';
  if (url.href !== location.href) location.replace(url.href);
}
languages.onchange = () => setLanguage(languages.value);
let saved;
try { saved = localStorage.getItem('myme_lang') } catch {}
const requested = normalize(new URLSearchParams(location.search).get('lang'));
if (requested) setLanguage(requested);
else if (/^\/(index.html)?$/.test(location.pathname)) {
  const preferred = normalize(saved) || normalize(navigator.language);
  if (preferred && preferred !== 'en') setLanguage(preferred);
} else {
  try {localStorage.setItem('myme_lang',languages.value)} catch {}
}

const wrap = (i,n) => (i+n)%n;
const count = (pos,total) => String(pos+1).padStart(2,'0')+' / '+String(total).padStart(2,'0');
function pressed(list,index) {
  list.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
}
function bindArrows(parent,move) {
  one(parent+' .prev').onclick = () => move(-1);
  one(parent+' .next').onclick = () => move(1);
}
function swipe(area,move) {
  let origin;
  area.addEventListener('touchstart', e => {origin=e.touches[0]}, {passive:true});
  area.addEventListener('touchend', e => {
    if(!origin) return;
    const dx=e.changedTouches[0].clientX-origin.clientX;
    const dy=e.changedTouches[0].clientY-origin.clientY;
    if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.7)) move(dx<0?1:-1);
    origin=null;
  },{passive:true});
}

const prints=all('.print');
let featured=0;
function focusPrint(i) {
  featured=wrap(i,3);
  pressed(prints,featured);
  prints.forEach((el,j)=>el.dataset.place=['center','left','right'][wrap(j-featured,3)]);
}
prints.forEach((el,i)=>el.onclick=()=>i===featured?compare():focusPrint(i));
bindArrows('.showcase',step=>focusPrint(featured+step));
swipe(one('.fan'),step=>focusPrint(featured+step));

const groups=all('.tabs button');
const cards=all('.gallery button');
let selection=cards, page=0;
function showPage(i) {
  page=wrap(i,selection.length/4);
  const visible=selection.slice(page*4,page*4+4);
  cards.forEach(el=>el.hidden=!visible.includes(el));
  one('#looks .controls').hidden=selection.length===4;
  one('#looks output').textContent=count(page,selection.length/4);
}
groups.forEach((el,i)=>el.onclick=()=>{
  pressed(groups,i);
  selection=i===0?cards:cards.filter(pic=>pic.dataset.category===el.dataset.group);
  showPage(0);
});
bindArrows('#looks',step=>showPage(page+step));
swipe(one('.gallery'), step=>showPage(page+step));

const viewer=one('#viewer'), film=one('#film'), video=one('#film video');
const example=one('#example'), request=one('#request'), copyLine=one('#copy-line');
const copyLabel=copyLine.textContent;
let photos=[], position=0;
function showPhoto(i) {
  position=wrap(i,photos.length);
  const item=photos[position], figure=one('.pictures figure:last-child');
  const compareMode=photos===prints;
  one('.pictures figure:first-child').hidden=!compareMode;
  viewer.classList.toggle('with-line',!compareMode);
  example.hidden=compareMode;
  request.textContent=item.dataset.request || '';
  copyLine.textContent=copyLabel;
  figure.querySelector('img').src=item.querySelector('img').src;
  figure.querySelector('figcaption').textContent=compareMode?item.textContent.trim():item.querySelector('img').alt;
  one('#viewer output').textContent=count(position,photos.length);
  if(!viewer.open) viewer.showModal();
}
copyLine.onclick=async()=>{
  const text=request.textContent;
  if(!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (request.textContent===text) copyLine.textContent=copyLine.dataset.done;
  } catch {
    // Some in-app browsers disable clipboard writes. Leave the exact line selected.
    if(!viewer.open || request.textContent!==text) return;
    const range=document.createRange();
    range.selectNodeContents(request);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyLine.textContent=copyLine.dataset.manual;
  }
};
function compare() {photos=prints;showPhoto(featured)}
one('#compare').onclick=compare;
cards.forEach(card=>card.onclick=()=>{photos=selection;showPhoto(photos.indexOf(card))});
bindArrows('#viewer',step=>showPhoto(position+step));
swipe(one('.pictures'),step=>showPhoto(position+step));
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight') showPhoto(position+1);
  if(e.key==='ArrowLeft') showPhoto(position-1);
};
one('#play').onclick=()=>{
  film.showModal();
  video.play().catch(()=>video.controls=true);
};
film.onclose=()=>{video.pause();video.currentTime=0};
all('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
});

const steps=all('.step-list button'), screenImage=one('#screen');
let current=0;
function stepTo(i) {
  current=wrap(i,steps.length);
  pressed(steps,current);
  screenImage.src=steps[current].dataset.image;
  screenImage.alt=steps[current].lastChild.textContent;
  one('#studio output').textContent=count(current,steps.length);
}
steps.forEach((step,i)=>step.onclick=()=>stepTo(i));
bindArrows('#studio',n=>stepTo(current+n));
swipe(screenImage,n=>stepTo(current+n));
const oldLinks={'#enhance-heading':5,'#feature-heading':5,'#hair-detail':2};
function followLink(){
  if (Object.hasOwn(oldLinks,location.hash)){
    stepTo(oldLinks[location.hash]);
    one('#studio').scrollIntoView();
  }
}
followLink();
window.addEventListener('hashchange',followLink);
