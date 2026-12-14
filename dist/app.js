"use strict";
const form = document.getElementById("quote-form");
for (const link of document.querySelectorAll("[data-service]")) {
  link.addEventListener("click", () => {
    const choice = [...form.elements.service].find(input => input.value === link.dataset.service);
    if(choice) choice.checked = true;
    document.getElementById("result").hidden = true;
  });
}
form.addEventListener("input", () => { document.getElementById("result").hidden = true; });
form.addEventListener("submit", event => {
  event.preventDefault();
  const service = new FormData(form).get("service");
  const model = document.getElementById("model").value.trim();
  const goals = document.getElementById("goals").value.trim();
  const summary = [
    "CRUCES CUSTOM DETAILING — SAMPLE QUOTE REQUEST",
    "Service: " + service,
    "Vehicle: " + document.getElementById("vehicle").value,
    "Concerns: " + new FormData(form).getAll("concern").join(", "),
    ...(model ? ["Model: " + model] : []),
    ...(goals ? ["Goals: " + goals] : []),
    "Demo only. No request was sent. Pricing to be confirmed by the business."
  ].join("\n");
  document.getElementById("summary").textContent = summary;
  document.getElementById("result").hidden = false;
  document.getElementById("feedback").textContent = "";
});
document.getElementById("copy").addEventListener("click", async () => {
  const feedback = document.getElementById("feedback");
  try { await navigator.clipboard.writeText(document.getElementById("summary").textContent); feedback.textContent="Copied to clipboard."; }
  catch { feedback.textContent="Clipboard unavailable. Select and copy the request text instead."; }
});

const films = document.querySelectorAll('.reels video');
for (const film of films) {
  film.addEventListener('play', () => {
    for (const other of films) if (other !== film) other.pause();
  });
}

const byId=id=>document.getElementById(id);
const menu=byId('menu');
function closeNav(){menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeNav();menu.focus()}});

const clips=byId('clips'), [prev,next]=document.querySelectorAll('.film-nav button');
const cards=[...clips.querySelectorAll('figure')];
function currentClip(){
 const step=cards[1].offsetLeft-cards[0].offsetLeft;
 return Math.min(cards.length-1,Math.max(0,Math.round(clips.scrollLeft/step)||0));
}
function updateClips(){
 const i=clips.scrollLeft+clips.clientWidth>=clips.scrollWidth-2?cards.length-1:currentClip();
 prev.disabled=clips.scrollLeft<2;
 next.disabled=i===cards.length-1;
 document.querySelector('.film-nav span').textContent=(i+1)+' / '+cards.length;
}
function moveClip(dir){
 const i=dir<0&&next.disabled?cards.length-1:currentClip();
 const target=cards[i+dir];
 if(target)clips.scrollTo({left:target.offsetLeft-cards[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
prev.onclick=()=>moveClip(-1);
next.onclick=()=>moveClip(1);
clips.addEventListener('scroll',updateClips,{passive:true});
window.addEventListener('resize',updateClips);
updateClips();
for(const film of films){
 const box=document.createElement('div'), btn=document.createElement('button');
 box.className='frame';film.before(box);box.append(film,btn);
 btn.className='playfilm';btn.textContent='▶';
 btn.setAttribute('aria-label','Play '+film.getAttribute('aria-label'));
 film.controls=false;
 btn.onclick=()=>{film.controls=true;film.play().catch(()=>{film.controls=true;btn.hidden=true})};
 film.addEventListener('play',()=>{btn.hidden=true;});
 film.addEventListener('ended',()=>{btn.hidden=false;film.controls=false});
}
if('IntersectionObserver' in window){
 const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('inview');watcher.unobserve(entry.target)}
 }),{threshold:.08});
 document.querySelectorAll('.section-head,.service,.quote-copy').forEach(el=>watcher.observe(el));
}
const guide=byId('guide'), aim=byId('aim'), state=byId('state'), advice=byId('advice');
const quoteIssues=byId('condition');
const boxes=root=>[...root.querySelectorAll('input[type=checkbox]')];
function validateIssues(root){
 const visible=boxes(root).filter(x=>!x.disabled);
 visible[0].setCustomValidity(visible.some(x=>x.checked)?'':'Choose at least one concern or select Not sure yet.');
}
function filterIssues(){
 const excluded={clean:['Paint','Care'],restore:['Inside','Outside','Care'],shield:['Inside','Outside'],combo:['Inside','Outside']}[aim.value]||[];
 for(const box of boxes(state)){
  const hide=excluded.some(group=>box.parentElement.classList.contains('c'+group));
  box.setCustomValidity('');
  box.disabled=box.parentElement.hidden=hide;
  if(hide)box.checked=false;
 }
 validateIssues(state);
}
for(const root of [state,quoteIssues]){
 root.addEventListener('change',({target})=>{
  if(target.checked)for(const other of boxes(root)){
   if(other!==target&&(other.dataset.key==='unsure'||target.dataset.key==='unsure'))other.checked=false;
  }
  validateIssues(root);
 });
 validateIssues(root);
}
filterIssues();
aim.addEventListener('change',filterIssues);
guide.onchange=()=>advice.hidden=true;
guide.onsubmit=e=>{
 e.preventDefault();
 const selected=boxes(state).filter(x=>x.checked&&!x.disabled);
 const has=group=>selected.some(x=>x.parentElement.classList.contains('c'+group));
 const dirt=has('Inside')||has('Outside');
 const paint=has('Paint'), protection=has('Care');
 const inferred=dirt?(paint||protection?'Help me decide':'Full detail'):paint?(protection?'Correction + coating':'Paint correction'):protection?'Ceramic coating':'Help me decide';
 const service={clean:'Full detail',restore:'Paint correction',shield:paint?'Correction + coating':'Ceramic coating',combo:'Correction + coating',help:inferred}[aim.value];
 const option=[...form.elements.service].find(x=>x.value===service);
 advice.querySelector('strong').textContent=service;
 advice.querySelector('p').textContent={
 'Help me decide':'Share your concerns with the detailer before choosing a service. A photo can help show what needs attention.',
 'Full detail':'Start with a full interior and exterior detail. No coating is required.',
 'Paint correction':'Ask for a paint assessment. Deep scratches may need more than polishing.',
 'Ceramic coating':'Ask about a coating for easier washing and a glossy finish.',
 'Correction + coating':'Ask whether the paint needs polishing before a coating. Deep scratches may need other repairs.'
 }[service];
 advice.hidden=false;
 advice.querySelector('a').onclick=()=>{
  option.checked=true;
  for(const box of boxes(quoteIssues))box.checked=selected.some(x=>x.value===box.value);
  validateIssues(quoteIssues);
  byId('result').hidden=true;
 };
 advice.scrollIntoView({block:'center'});
};
const photos=byId('photos'), thumbs=byId('thumbs'), note=byId('photoNote');
photos.onchange=()=>{
 let skipped=0;
 for(const file of photos.files){
 if(thumbs.childElementCount>=3||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10000000){skipped++;continue}
 const tile=document.createElement('div'),img=new Image(),remove=document.createElement('button');
 tile.className='thumb';img.alt='Vehicle preview';img.src=URL.createObjectURL(file);
 remove.type='button';remove.textContent='Remove';
 remove.onclick=()=>{URL.revokeObjectURL(img.src);tile.remove();thumbs.hidden=!thumbs.childElementCount;byId('result').hidden=true};
 img.onerror=()=>{remove.onclick();note.textContent='Unable to preview this image. Try a JPG.'};
 tile.append(img,remove);thumbs.append(tile);
 }
 photos.value='';thumbs.hidden=!thumbs.childElementCount;
 note.textContent=skipped?'Some files skipped. Use up to 3 JPG, PNG or WebP images, 10 MB each.':'Preview only. Photos stay on this device.';
};
form.addEventListener('submit',()=>{
 if(thumbs.childElementCount)byId('summary').textContent+='\nPhotos previewed locally: '+thumbs.childElementCount+' (not attached)';
 byId('result').scrollIntoView({block:'start'});
});

