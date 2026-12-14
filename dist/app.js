"use strict";
const range = document.getElementById("comparison-range");
range.addEventListener("input", () => document.getElementById("comparison").style.setProperty("--split", range.value + "%"));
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
    "Main concern: " + document.getElementById("condition").value,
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
const hero=byId('showcase'), motion=byId('motion');
hero.src=films[0].src;
hero.muted=true;
let automatic=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function syncMotion(){
 motion.textContent=hero.paused?'▶':'Ⅱ';
 motion.setAttribute('aria-label',(hero.paused?'Play':'Pause')+' background video');
}
hero.onplay=hero.onpause=syncMotion;
function startHero(){hero.play().catch(syncMotion)}
motion.onclick=()=>{automatic=hero.paused;automatic?startHero():hero.pause()};
for(const film of films){
 const box=document.createElement('div'), btn=document.createElement('button');
 box.className='frame';film.before(box);box.append(film,btn);
 btn.className='playfilm';btn.textContent='▶';
 btn.setAttribute('aria-label','Play '+film.getAttribute('aria-label'));
 film.controls=false;
 btn.onclick=()=>{film.controls=true;film.play().catch(()=>{film.controls=true;btn.hidden=true})};
 film.addEventListener('play',()=>{btn.hidden=true;hero.pause()});
 film.addEventListener('ended',()=>{btn.hidden=false;film.controls=false});
}
if('IntersectionObserver' in window){
 const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.target===hero){if(!entry.isIntersecting)hero.pause();else if(automatic&&[...films].every(f=>f.paused))startHero()}
 else if(entry.isIntersecting){entry.target.classList.add('inview');watcher.unobserve(entry.target)}
 }),{threshold:.08});
 watcher.observe(hero);document.querySelectorAll('.section-head,.service,.quote-copy').forEach(el=>watcher.observe(el));
}else if(automatic)startHero();
const guide=byId('guide'), aim=byId('aim'), state=byId('state'), advice=byId('advice');
state.innerHTML=byId('condition').innerHTML;
guide.onchange=()=>advice.hidden=true;
guide.onsubmit=e=>{
 e.preventDefault();
 const needsCorrection = ['Light swirls / haze','Noticeable scratches / swirls'].includes(state.value);
 const service = {
   'Refresh the interior and exterior': 'Full detail',
   'Remove swirls and haze': 'Paint correction',
   'Protect the finish': needsCorrection ? 'Correction + coating' : 'Ceramic coating',
   'Correct and protect': 'Correction + coating'
 }[aim.value];
 const option = [...form.elements.service].find(input => input.value === service);
 advice.querySelector('strong').textContent=service;
 advice.querySelector('p').textContent={
   'Full detail': 'Start with a full interior and exterior detail. Let us know which areas need extra attention. No coating is required.',
   'Paint correction': 'Ask for a paint assessment to see which marks can be polished out safely. Deep scratches may need other work.',
   'Ceramic coating': 'Ask about a coating for easier washing and a glossy finish. The detailer can check whether polishing is needed first.',
   'Correction + coating': 'Start with a paint assessment. Polishing can reduce visible swirls before a coating protects the prepared finish.'
 }[service];
 advice.hidden=false;
 advice.querySelector('a').onclick=()=>{option.checked=true;byId('condition').value=state.value;byId('result').hidden=true};
 advice.scrollIntoView({block:'nearest'});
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
 byId('result').scrollIntoView({block:'nearest'});
});
