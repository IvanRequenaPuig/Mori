'use strict';
const pours=[
 {name:'El Original',edition:'El matcha original',title:['Verde, a','cámara lenta.'],short:'Nubes de leche fría. Una cinta de matcha. Un momento tranquilo, servido sobre hielo.',note:'Fresco y aterciopelado en el primer sorbo, con un suave final herbáceo. Mantén las capas separadas para la primera cata y luego remuévelas juntas.',ingredients:[['Matcha','2 g'],['Agua tibia','50 ml'],['Leche fría','150 ml'],['Hielo','Al gusto']],finish:'Llena un vaso con hielo y 150 ml de leche fría. Vierte el matcha batido lentamente sobre el hielo para dejar una capa verde encima.'},
 {name:'Frutos Rojos',edition:'Matcha de fresa',title:['Un rosa','más salvaje.'],short:'Fresas machacadas y leche fría se encuentran con el suave final verde del té recién batido.',note:'Una capa brillante de frutos rojos da paso a la leche cremosa y al matcha suave. Deja algunos trozos de fresa enteros para textura.',ingredients:[['Matcha','2 g'],['Agua tibia','50 ml'],['Fresas','3, machacadas'],['Leche fría','140 ml'],['Hielo','Al gusto']],finish:'Machaca tres fresas en el fondo de un vaso. Añade hielo y 140 ml de leche fría. Cubre con el matcha batido por encima.'},
 {name:'Yuzu Fizz',edition:'Matcha de yuzu con gas',title:['Luz de sol,','sobre hielo.'],short:'Un toque brillante de yuzu, un fino rastro de burbujas y el final del té verde.',note:'El cítrico aromático se encuentra con el amargor del té verde. Vierte despacio por el lateral del vaso para mantener las burbujas vivas.',ingredients:[['Matcha','2 g'],['Agua tibia','50 ml'],['Sirope de yuzu','20 ml'],['Agua con gas','120 ml'],['Hielo','Al gusto']],finish:'Mezcla 20 ml de sirope de yuzu con 120 ml de agua con gas. Añade hielo y flota suavemente el matcha batido por encima.'}
];
const $=s=>document.querySelector(s);
const hero=$('.hero'), tabs=[...document.querySelectorAll('.pour-tab')];
const dialog=$('#notes'), motion=matchMedia('(prefers-reduced-motion: reduce)');
let featured=0, recipe=0, opener=null;
function featurePour(index){
 if(index===featured)return;featured=index;const pour=pours[index];hero.dataset.pour=String(index);
 tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===index)));
 $('#edition').textContent=pour.edition;$('#title-a').textContent=pour.title[0];$('#title-b').textContent=pour.title[1];$('#description').textContent=pour.short;
 tiles.forEach((button,i)=>{
  button.setAttribute('aria-pressed',String(i===index));
  button.setAttribute('aria-label',i===index?pour.name+' notas de cata':'Seleccionar '+pours[i].name);
 });
 macroName.textContent=pour.name;
 macroNotes.textContent=tastingProfiles[index];
}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>setPour(index));tab.addEventListener('keydown',event=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();
 const next=event.key==='Home'?0:event.key==='End'?2:(index+(event.key==='ArrowRight'?1:2))%3;setPour(next);tabs[next].focus();
})});
let touchStart=null;
hero.addEventListener('touchstart',e=>{touchStart=e.touches.length===1&&!e.target.closest('a,button')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
hero.addEventListener('touchend',e=>{if(!touchStart)return;const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)setPour((featured+(dx<0?1:2))%3)},{passive:true});
hero.addEventListener('touchcancel',()=>touchStart=null);
function showNotes(index,trigger){
 recipe=index;opener=trigger;const p=pours[index];$('#note-title').textContent=p.name;$('.note-desc').textContent=p.note;dialog.style.setProperty('--note-portrait','var(--c'+index+')');
 dialog.style.setProperty('--note-landscape','var(--a'+index+')');
 const list=$('.recipe');list.replaceChildren(...p.ingredients.map(([ingredient,amount])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=ingredient;dd.textContent=amount;row.append(dt,dd);return row}));
 dialog.showModal();dialog.querySelector('.note-layout').scrollTop=0;syncAir();document.body.style.overflow='hidden';
}
for(const button of document.querySelectorAll('#open-feature,.macro-action')){
 button.addEventListener('click',()=>showNotes(featured,button));
}document.querySelectorAll('[data-notes]').forEach(card=>card.addEventListener('click',()=>showNotes(Number(card.dataset.notes),card)));
$('#close-notes').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{syncAir();document.body.style.overflow='';if(opener){opener.focus({preventScroll:true});opener=null;}});
const steps=[...document.querySelectorAll('.steps details')];
let preparedPour=0;
const ingredientLink=$('.ingredient-link');
ingredientLink.addEventListener('click',()=>showNotes(preparedPour,ingredientLink));
function prepareRecipe(index){
 preparedPour=index;ingredientLink.hidden=false;
 const title=document.createElement('em');title.textContent=pours[index].name+'.';
 $('#ritual-title').replaceChildren('Prepara ',title);$('#finish-copy').textContent=pours[index].finish;
 steps.forEach((step,i)=>step.open=i===0);if(tick)resetClock(false);
}
$('.top-cta').addEventListener('click',()=>prepareRecipe(featured));
$('#make-recipe').addEventListener('click',()=>{prepareRecipe(recipe);opener=null;dialog.close();requestAnimationFrame(()=>{steps[0].querySelector('summary').focus({preventScroll:true});$('#ritual').scrollIntoView({behavior:motion.matches?'instant':'smooth'})})});
steps.forEach(step=>step.querySelector('summary').addEventListener('click',()=>{if(!step.open)steps.forEach(other=>{if(other!==step)other.open=false})}));
let tick=0,end=0;
const clock=$('#clock');
function resetClock(completed){
 clearInterval(tick);tick=0;$('#time').textContent=completed?'0:00':'0:20';$('#clock-label').textContent=completed?'Listo para servir · batir de nuevo':'Iniciar temporizador';clock.setAttribute('aria-label','Iniciar temporizador de 20 segundos');$('#timer-status').textContent=completed?'El tiempo de batido ha terminado. Tu matcha está listo para servir.':'Temporizador reiniciado.';
}
function updateClock(){const left=Math.max(0,Math.ceil((end-Date.now())/1000));$('#time').textContent='0:'+String(left).padStart(2,'0');if(!left)resetClock(true)}
clock.addEventListener('click',()=>{if(tick){resetClock(false);return}end=Date.now()+20000;$('#clock-label').textContent='Reiniciar temporizador';clock.setAttribute('aria-label','Reiniciar temporizador de batido');$('#timer-status').textContent='Temporizador de 20 segundos iniciado.';updateClock();tick=setInterval(updateClock,180)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tick)updateClock()});
// The photographed plate and the masked glass use one coordinate space. The
// three cards cross its depth plane twice on each trip around the ellipse.
const stageRun = hero.parentElement;
const world = hero.querySelector('.landscape');
const tiles = [...document.querySelectorAll('.flavor-card')];
const heroCopy=hero.querySelector('.hero-copy'),macroCaption=hero.querySelector('.macro-note');
const macroName = document.querySelector('.macro-name');
const macroNotes = document.querySelector('.macro-notes');
const tastingProfiles = ['Leche aterciopelada · hierbas frescas','Fresa · crema suave','Cáscara de cítrico · burbujas finas'];
const glassU = 366.2/550;
const TAU = 2 * Math.PI;
const clamp01 = value => Math.min(1, Math.max(0, value));
const smooth = (a,b,t) => {const u=clamp01((t-a)/(b-a));return u*u*(3-2*u)};
let scrollFrame=0, seekFrame=0, lastProgress=-1;
let fw=1, fh=1, plateW=1, plateH=1, plateX=0, plateY=0, tileSize=100, travel=1;
const canvas=$('#air'),ctx=canvas.getContext('2d'),photo=$('.ritual-photo');
let frame=0,heroVisible=true;

// The optical plates, dry tumbler and liquid surface share the camera's coordinates.
// Draw only the narrow region around the glass while a selection is in flight.
const pourFilm = $('#pour-film');
const fluid = pourFilm.getContext('2d');
const sets = [...document.querySelectorAll('.underlay .scene')];
const shell = [...document.querySelectorAll('.glass-overlay .scene')];
const panelX = 282.2, panelY = 16, panelSize = 336;
const glassScale = 1672/1100;
const pourSeconds = 2.14;
const styles = getComputedStyle(document.documentElement);
function loadPlate(property) {
 const picture = new Image();
 picture.src = styles.getPropertyValue(property).trim().replace(/^url\(["']?|["']?\)$/g,'');
 return picture;
}
const wet = pours.map((_,i)=>loadPlate('--a'+i));
const dry = pours.map((_,i)=>loadPlate('--dry'+i));
const cubes=loadPlate('--cubes'),dye=loadPlate('--dye');
const cubeCuts=[[{"src":[0,0,164,91],"pos":[56.667,57.333],"pivot":[111.08,92.74]},{"src":[169,0,159,85],"pos":[164.0,61.333],"pivot":[211.8,95.1]}],[{"src":[333,0,193,78],"pos":[111.333,46.0],"pivot":[173.51,75.76]},{"src":[531,0,144,56],"pos":[56.667,78.667],"pivot":[104.39,99.08]},{"src":[680,0,198,65],"pos":[144.667,73.333],"pivot":[218.92,99.81]}],[{"src":[0,189,164,119],"pos":[56.0,38.667],"pivot":[109.88,82.96]},{"src":[169,189,205,146],"pos":[138.0,20.0],"pivot":[205.45,82.8]}]];
const surfaceTones = [[[98,92,48],[152,139,90],[161,146,96],[165,150,100],[157,147,92],[143,139,80],[149,144,72],[130,129,62],[105,108,42],[96,101,38],[97,101,40],[91,97,36],[87,95,29],[81,89,28],[53,65,10],[50,60,6],[39,49,4],[34,43,5],[33,40,5],[62,73,4],[153,151,74]],[[116,12,15],[113,4,9],[131,13,18],[151,27,31],[143,18,23],[185,100,91],[193,120,108],[192,122,106],[194,148,128],[189,155,130],[185,149,125],[175,148,107],[150,128,65],[138,117,70],[101,87,35],[71,63,7],[68,60,6],[45,38,2],[37,32,2],[75,63,1],[163,144,56]],[[240,202,75],[226,169,2],[208,153,1],[208,155,1],[208,157,5],[209,162,18],[210,164,16],[206,166,27],[204,164,35],[194,159,42],[200,163,39],[202,165,24],[179,151,12],[140,126,4],[100,94,3],[61,67,1],[41,55,1],[27,45,0],[29,50,0],[34,60,1],[152,162,46]]];
let platesReady = false;
Promise.all([...wet,...dry,cubes,dye].map(im=>im.decode())).then(()=>{platesReady=true;lastProgress=-1;onScroll()}).catch(()=>{});
const rims = [
 {left:[55,69,87],right:[279,267,249],base:438,top:111},
 {left:[56,51,72],right:[278,286,269],base:438,top:108},
 {left:[55,65,83],right:[279,264,246],base:432,top:110}
];
const liquids = [
 [[157,147,113],[240,229,196],[141,154,89]],
 [[137,36,44],[226,122,131],[253,214,200]],
 [[154,100,19],[251,199,80],[255,234,168]]
];
const teaInk = [[63,81,32],[128,152,57],[199,208,119]];
const blend = (a,b,t)=>a+(b-a)*t;
const ink = (a,b,t)=>'rgb('+a.map((c,i)=>Math.round(blend(c,b[i],t))).join(',')+')';
function finishPour(index) {
 sets.forEach((set,i)=>{set.classList.toggle('active',i===index);set.style.removeProperty('mask-image');set.style.removeProperty('z-index')});
 shell.forEach((glass,i)=>glass.classList.toggle('active',i===index));
 pourFilm.hidden=true;
}
function glassEdge(coords,depth) {
 return depth<.5?blend(coords[0],coords[1],depth*2):blend(coords[1],coords[2],depth*2-1);
}
// Use one contact point for the stream, the submerged dye and every free-surface response.
function jetX(y,clock) {
 return 156+43*Math.exp(-(y+48)/96)+2.9*Math.sin(clock*9-y*.019)+.7*Math.sin(clock*15-y*.035);
}
const firstImpact=.304*pourSeconds;
const wavePeriod=.22, waveSpeed=217;
function waveHeight(x,clock,impact,energy) {
 const distance=Math.abs(x-impact),arrival=clock-firstImpact-distance/waveSpeed;
 if(arrival<=0)return 0;
 const phase=arrival*TAU/wavePeriod;
 return energy*smooth(0,.09,arrival)*Math.exp(-distance/161)*
  (2.65*Math.sin(phase)+.63*Math.sin(phase*2-.4));
}
function drawWaves(surface,left,right,tilt,clock,impact,energy) {
 if(energy<.005||clock<=firstImpact||tilt<.05)return;
 const span=(right-left)/2,mid=(left+right)/2,aspect=tilt/span;
 fluid.save();fluid.beginPath();fluid.ellipse(mid,surface,span,tilt+.6,0,0,TAU);fluid.clip();
 // Each crest has a shaded trough and a narrow reflection on the lit face.
 const elapsed=clock-firstImpact;
 for(let pulse=0;pulse<=Math.floor(elapsed/wavePeriod);pulse++){
  const age=elapsed-pulse*wavePeriod,r=2+age*waveSpeed;
  if(r>right-left)continue;
  const opacity=energy*Math.exp(-r/118)*smooth(0,.035,age);
  const cy=surface+.7*Math.sin(pulse*1.8);
  for(const [offset,stroke,weight,gain] of [[1.3,'#333b16',1.5,.54],[0,'#fff1ce',1.04,.70]]){
   fluid.beginPath();fluid.strokeStyle=stroke;fluid.lineWidth=weight;
   fluid.globalAlpha=gain*opacity;
   traceCrest(.09,Math.PI*.93);
   fluid.beginPath();fluid.globalAlpha=gain*opacity*.56;
   traceCrest(Math.PI*1.07,Math.PI*1.94);
   function traceCrest(start,end){
    for(let j=0;j<=28;j++){
     const angle=blend(start,end,j/28);
     const radius=r*(1+.034*Math.sin(angle*3+pulse*1.8))+.65*Math.sin(angle*5+clock*9);
     const x=impact+Math.cos(angle)*radius;
     const y=cy+offset+Math.sin(angle)*radius*aspect+.42*Math.cos(angle*3-pulse);
     if(j)fluid.lineTo(x,y);else fluid.moveTo(x,y);
    }
    fluid.stroke();
   }
  }
 }
 fluid.restore();
}
// The tracer atlas contains consecutive samples of an advected dye field.
// Interpolate neighboring samples to make a slow scroll continuous in either direction.
const dyeFrame=document.createElement('canvas');
const dyeCell=144;
dyeFrame.width=dyeFrame.height=dyeCell;
const dyeLayer=dyeFrame.getContext('2d');
function drawMix(index,time,surface,impact) {
 const tea=smooth(.475,.645,time),settle=1-smooth(.84,.985,time);
 if(!dyeLayer||tea*settle<.003)return;
 const rim=rims[index],available=rim.base-surface;
 const span=index===2?217:263,depth=Math.min(index===2?151:135,available*.95);
 if(depth<1)return;
 const sample=clamp01((time-.475)/.46)*47,frame=Math.floor(sample),fraction=sample-frame;
 fluid.save();
 // Taper the submerged flow inside the actual walls. Preserve the glass base and rim highlights.
 fluid.beginPath();
 for(let side=0;side<2;side++)for(let i=0;i<=8;i++){
  const u=side?1-i/8:i/8,y=surface+u*depth;
  const edge=glassEdge(side?rim.right:rim.left,clamp01((y-65)/(rim.base-65)))+(side?-5:5);
  if(!side&&!i)fluid.moveTo(edge,y);else fluid.lineTo(edge,y);
 }
 fluid.closePath();fluid.clip();
 // The liquid's transmitted light and photographic texture remain visible through thin folds.
 const next=Math.min(47,frame+1);
 dyeLayer.globalCompositeOperation='copy';dyeLayer.globalAlpha=1-fraction;
 dyeLayer.drawImage(dye,(frame%8)*dyeCell,Math.floor(frame/8)*dyeCell,dyeCell,dyeCell,0,0,dyeCell,dyeCell);
 if(fraction>0){
  // Add premultiplied samples so density stays constant between baked frames.
  dyeLayer.globalCompositeOperation='lighter';dyeLayer.globalAlpha=fraction;
  dyeLayer.drawImage(dye,(next%8)*dyeCell,Math.floor(next/8)*dyeCell,dyeCell,dyeCell,0,0,dyeCell,dyeCell);
 }
 fluid.globalAlpha=(index===2?.77:.88)*tea*settle;
 fluid.drawImage(dyeFrame,impact-span/2,surface-2,span,depth);
 fluid.restore();
}
const reflection=document.createElement('canvas');
reflection.width=504;reflection.height=75;
const reflected=reflection.getContext('2d');
const immersion=reflected?.createLinearGradient(0,0,0,50);
immersion?.addColorStop(0,'#000');immersion?.addColorStop(.36,'rgba(0,0,0,.52)');immersion?.addColorStop(1,'transparent');
function drawFloatingIce(index,height,surface,clock,impact,energy) {
 const rim=rims[index],scale=blend(.73,1,height),green=smooth(.55,.84,height);
 const refraction=reflected?energy*smooth(.018,.10,height)*(1-smooth(.92,1,height)):0;
 if(refraction>0)reflected.clearRect(0,0,504,75);
 for(const part of cubeCuts[index]){
  const [sx,sy,w,h]=part.src,[cx,cy]=part.pivot;
  const signedDistance=168+(cx-168)*scale-impact,dir=Math.sign(signedDistance);
  // Pressure reaches the nearest facet first. Sideways motion saturates at
  // the wall; rotation and bobbing continue after the initial shove.
  const age=clock-firstImpact-Math.abs(signedDistance)/490;
  const push=age>0?energy*(1-Math.exp(-age*15))*(1+.23*Math.exp(-age*5)*Math.sin(age*21)):0;
  const proximity=Math.exp(-Math.abs(signedDistance)/76);
  const shove=dir*(7+19*proximity)*push;
  const turn=dir*push*(.095+.18*proximity)+waveHeight(cx,clock,impact,energy)*.013;
  const bob=waveHeight(cx,clock,impact,energy)*.78;
  // A rear cube supported by its neighbors sinks to its own waterline
  // when the jet separates it from the group.
  const dip=push*(cy<80?17:2.8);
  const x=168+(cx-168)*scale+shove,y=(cy-rim.top)*scale+bob+dip;
  const dx=part.pos[0]-cx,dy=part.pos[1]-cy;
  if(refraction>0){
   reflected.save();reflected.scale(1.5,1.5);reflected.translate(x,2-y*.55);
   reflected.scale(1,-.55);reflected.rotate(turn);reflected.scale(scale*(1-.26*push),scale);
   reflected.drawImage(cubes,sx,green>.5?sy+h+2:sy,w,h,dx,dy,w/1.5,h/1.5);
   reflected.restore();
  }
  fluid.save();fluid.translate(x,surface+y);
  fluid.rotate(turn);fluid.scale(scale*(1-.26*push),scale*(1-.045*push));
  if(green<1)fluid.drawImage(cubes,sx,sy,w,h,dx,dy,w/1.5,h/1.5);
  if(green>0){
   fluid.globalAlpha=green;
   fluid.drawImage(cubes,sx,sy+h+2,w,h,dx,dy,w/1.5,h/1.5);
  }
  fluid.restore();
 }
 if(refraction>0){
  reflected.save();reflected.globalCompositeOperation='destination-in';
  reflected.fillStyle=immersion;reflected.fillRect(0,0,504,75);reflected.restore();
  fluid.save();fluid.globalAlpha=refraction*(index===2?.27:.15);
  fluid.drawImage(reflection,0,surface+1,336,50);fluid.restore();
 }
}
function drawContents(index,height,clock,energy,capReveal) {
 const vessel=rims[index], surface=blend(vessel.base,vessel.top,height);
 const depth=clamp01((surface-65)/(vessel.base-65));
 const left=glassEdge(vessel.left,depth)+3,right=glassEdge(vessel.right,depth)-3;
 const impact=jetX(surface,clock);
 fluid.drawImage(dry[index],0,0,panelSize,520);
 // Sample the real drink, keeping its density, bubbles and cream marbling intact.
 // A traveling wave distorts the meniscus independently of the stationary vessel.
 const maskY=surface-capReveal*135;
 const mid=(left+right)/2, radius=(right-left)/2;
 const tilt=(1-capReveal)*(10+4.2*height)*smooth(0,.035,height);
 function curve(x){
  const u=(x-mid)/radius;
  return Math.sqrt(Math.max(0,1-u*u));
 }
 fluid.save();fluid.beginPath();fluid.moveTo(0,520);fluid.lineTo(0,maskY);
 for(let x=0;x<=336;x+=4)fluid.lineTo(x,maskY-tilt*curve(x)+waveHeight(x,clock,impact,energy));
 fluid.lineTo(336,520);fluid.closePath();fluid.clip();fluid.globalCompositeOperation='source-atop';
 fluid.drawImage(wet[index],panelX*2*glassScale,panelY*2*glassScale,336*glassScale,520*glassScale,0,0,336,520);
 fluid.restore();
 // Back and front arcs give the liquid a shallow, lit elliptical surface.
 const toneAt=height*20, lower=Math.floor(toneAt), tones=surfaceTones[index];
 const tone=tones[lower].map((v,i)=>blend(v,tones[Math.min(20,lower+1)][i],toneAt-lower));
 const sheen=fluid.createLinearGradient(0,surface-tilt,0,surface+tilt);
 sheen.addColorStop(0,ink(tone,[255,247,210],.30));sheen.addColorStop(.38,ink(tone,[245,237,198],.17));sheen.addColorStop(1,ink(tone,[246,237,198],.12));
 fluid.save();fluid.fillStyle=sheen;fluid.globalAlpha=(1-smooth(.91,1,height))*.94;
 fluid.beginPath();
 for(let i=0;i<=48;i++){
  const x=blend(left,right,i/48), y=surface-tilt*curve(x)+waveHeight(x,clock,impact,energy);
  if(i)fluid.lineTo(x,y);else fluid.moveTo(x,y);
 }
 for(let i=48;i>=0;i--){
  const x=blend(left,right,i/48);
  fluid.lineTo(x,surface+tilt*.75*curve(x)+waveHeight(x,clock,impact,energy)*.5);
 }
 fluid.closePath();fluid.fill();fluid.restore();
 drawMix(index,clock/pourSeconds,surface,impact);
 if(energy>.01 && height>.006){
  fluid.save();fluid.beginPath();fluid.rect(left+2,surface,right-left-4,Math.max(0,vessel.base-surface));fluid.clip();
  if(index===2){
   for(let i=0;i<12;i++){
    const phase=(clock*(.38+.059*(i%4))+i*.618)%1;
    const x=blend(left+8,right-8,(i*.382+.28)%1)+1.4*Math.sin(phase*8+i);
    const y=blend(vessel.base,surface+1,phase);
    fluid.beginPath();fluid.ellipse(x,y,.64+i%3*.21,.88+i%3*.25,0,0,TAU);
    fluid.strokeStyle='#fff5bb';fluid.lineWidth=.62;fluid.globalAlpha=energy*Math.sin(phase*Math.PI)*.75;fluid.stroke();
   }
  }
  fluid.restore();
 }
 drawWaves(surface,left,right,tilt,clock,impact,energy);
 drawFloatingIce(index,height,surface,clock,impact,energy);
 return surface;
}
function drawStream(index,time,clock,surface,energy,flow) {
 if(flow<=0)return;
 const tea=smooth(.475,.66,time), palette=liquids[index];
 const color=palette.map((c,i)=>ink(c,teaInk[i],tea));
 const strength=energy*(1-smooth(.81,.97,time));
 const jetEnd=blend(-49,surface,smooth(.135,.31,time));
 const jetStart=blend(-69,jetEnd,smooth(.825,.92,time));
 const center=y=>jetX(y,clock);
 const half=y=>flow*(3.15+5.2*Math.exp(-(y+69)/115)+.59*Math.sin(y*.081-clock*23));
 // Thin offset highlights travel down the ribbon; its tail falls into the glass.
 function ribbon(lo,hi,paint,alpha){
  fluid.beginPath();
  const count=Math.max(2,Math.ceil((jetEnd-jetStart)/4));
  for(let i=0;i<=count;i++){const y=blend(jetStart,jetEnd,i/count),x=center(y)+lo*half(y);if(i)fluid.lineTo(x,y);else fluid.moveTo(x,y)}
  for(let i=count;i>=0;i--){const y=blend(jetStart,jetEnd,i/count);fluid.lineTo(center(y)+hi*half(y),y)}
  fluid.closePath();fluid.fillStyle=paint;fluid.globalAlpha=alpha;fluid.fill();
 }
 fluid.save();
 ribbon(-1,1,color[0],.94);ribbon(-.79,.84,color[1],.98);ribbon(-.68,-.23,color[2],.81);
 ribbon(.36,.55,color[2],index===2?.67:.4);
 if(jetEnd>=surface-1 && strength>.005){
  const x=center(surface),y=surface;
  fluid.save();fluid.translate(x,y);fluid.scale(1,.29);
  const plume=fluid.createRadialGradient(0,0,0,0,0,26);
  plume.addColorStop(0,color[2]);plume.addColorStop(1,'transparent');
  fluid.globalAlpha=.67*strength;fluid.fillStyle=plume;fluid.fillRect(-26,-26,52,52);
  fluid.restore();
  // Short ballistic spray remains local to the point of impact.
  for(let i=0;i<9;i++){
   const u=(clock*(2+i%3*.27)+i*.618)%1;
   const dx=(i%2?1:-1)*(5+(i*7)%13)*u;
   const dy=-(5+(i*3)%11)*4*u*(1-u);
   fluid.globalAlpha=(1-u)*.76*strength;fluid.fillStyle=color[i%2+1];
   fluid.beginPath();fluid.ellipse(x+dx,y+dy,.55+(i%3)*.24,.9+(i%2)*.38,-.4,0,TAU);fluid.fill();
  }
 }
 fluid.restore();
}
// A frame depends only on its position within the pour. Backward scrolling
// reconstructs the same meniscus, reflections and lighting as forward scrolling.
function renderPour(from,to,t) {
 const incoming=t>=.18, index=incoming?to:from;
 if(t===0||t===1||!platesReady||!fluid){finishPour(index);return}
 const level=incoming?smooth(.285,.923,t):1-smooth(0,.18,t);
 const iris=smooth(.06,.49,t), r=iris*119;
 sets.forEach((set,i)=>{
  set.classList.toggle('active',(i===from&&iris<1)||(i===to&&iris>0));
  set.style.zIndex=i===to?'1':'0';
  if(i===to&&iris>0&&iris<1){
   set.style.maskImage='radial-gradient(ellipse farthest-corner at 66.58% 50%, black '+(r-17).toFixed(2)+'%, transparent '+r.toFixed(2)+'%)';
  }else set.style.removeProperty('mask-image');
 });
 shell.forEach((s,i)=>s.classList.toggle('active',i===index));
 pourFilm.hidden=false;
 fluid.setTransform(1,0,0,1,0,0);fluid.clearRect(0,0,pourFilm.width,pourFilm.height);
 fluid.setTransform(pourFilm.width/336,0,0,pourFilm.height/552,0,pourFilm.height*32/552);
 const clock=t*pourSeconds;
 const energy=incoming?smooth(.25,.37,t)*(1-smooth(.8,.996,t)):Math.sin(Math.PI*t/.18)*.5;
 const capReveal=incoming?smooth(.92,1,t):1-smooth(0,.07,t);
 const surface=drawContents(index,level,clock,energy,capReveal);
 if(t>.135)drawStream(to,t,clock,surface,energy,smooth(.135,.22,t)*(1-smooth(.88,.925,t)));

}

function measure(){
 fw=hero.clientWidth;fh=hero.clientHeight;
 const phone=fw<=700 && fw/fh<1.4;
 const photoHeight=phone?fh*(innerHeight<=740?.68:.71):fh;
 const cover=Math.max(fw/1672,photoHeight/941);
 plateW=1672*cover;plateH=941*cover;
 const glassPosition=fw*(phone?.515:fw/fh<1?.715:.679);
 plateX=Math.max(fw-plateW,Math.min(0,glassPosition-plateW*glassU));
 plateY=(photoHeight-plateH)*.46;
 tileSize=phone?Math.max(58,Math.min(85,fw*.18)):Math.max(84,Math.min(150,fw*.092,fh*.164));
 for(const [key,val] of Object.entries({'--plate-w':plateW,'--plate-h':plateH,'--plate-x':plateX,'--plate-y':plateY,'--tile':tileSize}))world.style.setProperty(key,val+'px');
 travel=motion.matches?0:Math.max(0,stageRun.offsetHeight-fh);
 const ratio=Math.min(devicePixelRatio||1,1.5);
 canvas.width=Math.round(fw*ratio);canvas.height=Math.round(fh*ratio);
 if(ctx)ctx.setTransform(ratio,0,0,ratio,0,0);
 onScroll();
}

// Flavor controls navigate the same physical scroll track as wheel, touch and
// keyboard input. Interrupting a seek hands the exact current frame to the user.
const cue=$('.scroll-cue');
cue.addEventListener('click',event=>{
 if(!motion.matches&&lastProgress<.965){event.preventDefault();setPour(lastProgress<.48?1:2)}
});
function stopSeek(){
 cancelAnimationFrame(seekFrame);seekFrame=0;
}
function setPour(index){
 stopSeek();
 if(motion.matches||!travel){
  featurePour(index);finishPour(index);paintCamera();return;
 }
 const trackTop=stageRun.getBoundingClientRect().top+scrollY;
 const start=scrollY, distance=trackTop+travel*index/(pours.length-1)-start;
 if(Math.abs(distance)<1)return;
 const duration=650+1050*Math.min(1,Math.abs(distance)/travel);
 const startTime=performance.now();
 function seek(now){
  const t=clamp01((now-startTime)/duration);
  scrollTo({top:start+distance*smooth(0,1,t),behavior:'instant'});
  seekFrame=t<1?requestAnimationFrame(seek):0;
 }
 seekFrame=requestAnimationFrame(seek);
}
for(const event of ['wheel','touchstart','pointerdown']){
 window.addEventListener(event,stopSeek,{passive:true,capture:true});
}
window.addEventListener('keydown',event=>{
 if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape','Tab'].includes(event.key))stopSeek();
},true);
function paintCamera(){
 const progress=motion.matches||!travel?0:clamp01(-stageRun.getBoundingClientRect().top/travel);
 const leg=Math.min(pours.length-2,Math.floor(progress*(pours.length-1)));
 // Leave a short hold around each full glass so a single wheel tick is forgiving.
 const t=clamp01((progress*(pours.length-1)-leg-.045)/.91);
 if(!motion.matches&&progress!==lastProgress){
  renderPour(leg,leg+1,t);
  featurePour(t>=.18?leg+1:leg);
 }
 const cueLabel=motion.matches||progress>=.965?'La colección':'Desplázate para servir';
 if(cue.firstElementChild.textContent!==cueLabel)cue.firstElementChild.textContent=cueLabel;
 lastProgress=progress;
 const orbitAngle=-TAU/(pours.length)*(motion.matches?featured:leg+smooth(0,1,t));
 // Keep the vessel and the orbit in the wide shot through the berry pour.
 // The strongest push-in follows the yuzu surface as it approaches the rim.
 const advance=.40*smooth(0,.52,progress)+.16*smooth(.50,.82,progress)+.44*smooth(.73,1,progress);
 const phone=fw<=700 && fw/fh<1.4;
 const focusX=plateX+plateW*glassU,focusY=plateY+plateH*.36;
 const scale=1+advance*(phone?1.08:.97);
 const cameraX=(fw*(phone?.51:.57)-focusX)*advance - focusX*(scale-1);
 // Hold the foot of the glass in frame as the second pour starts, then follow
 // its surface upward for the final close-up.
 const follow=leg===1?smooth(.03,.29,t)*(1-smooth(.34,.94,t)):0;
 const cameraY=(fh*.395-focusY)*advance-focusY*(scale-1)-follow*plateH*.085;
 world.style.setProperty('--camera-x',cameraX.toFixed(2)+'px');
 world.style.setProperty('--camera-y',cameraY.toFixed(2)+'px');
 world.style.setProperty('--camera-scale',scale.toFixed(5));
 const fade=smooth(.27,.41,progress),macro=smooth(.34,.49,progress);
 hero.style.setProperty('--copy-a',(1-fade).toFixed(4));
 hero.style.setProperty('--copy-y',(-26*fade).toFixed(2)+'px');
 heroCopy.inert=fade>=.995;
 macroCaption.inert=macro<.85;
 hero.style.setProperty('--journey',progress.toFixed(4));
 hero.style.setProperty('--macro-a',macro.toFixed(4));
 hero.style.setProperty('--macro-y',((1-macro)*18).toFixed(2)+'px');
 hero.style.setProperty('--scrim',(1-advance*(phone?.57:.24)).toFixed(4));
 const projectedX=cameraX+focusX*scale;
 const radius=Math.min(fw*(phone?.41:.219/scale),Math.max(tileSize*.68,(Math.min(projectedX,fw-projectedX)-tileSize*scale*.48-6)/scale));
 const orbitY=plateY+plateH*(phone?.475:.46);
 const lift=plateH*(phone?.185:.173);
 const alpha=1-smooth(.86,.985,progress);
 tiles.forEach((tile,index)=>{
  const angle=orbitAngle+index*TAU/3+(phone?0:.19);
  const depth=Math.cos(angle),side=Math.sin(angle);
  const perspective=1/(1-.09*depth);
  const x=focusX+side*radius*perspective;
  const y=orbitY+depth*lift+side*lift*.12;
  const magnification=(.91+.135*depth)*perspective/(1+.62*(scale-1));
  tile.style.zIndex=depth<0?'2':'4';
  tile.style.setProperty('--glint',(66-side*32).toFixed(1)+'%');
  tile.style.opacity=alpha.toFixed(4);
  tile.inert=alpha<.1;
  tile.style.transform='translate3d('+(x-tileSize/2).toFixed(2)+'px,'+(y-tileSize/2).toFixed(2)+'px,0) perspective(700px) rotateZ('+(side*19-3).toFixed(2)+'deg) rotateY('+(-side*19).toFixed(2)+'deg) rotateX('+(-depth*6).toFixed(2)+'deg) scale('+magnification.toFixed(4)+')';
 });
}
tiles.forEach((button,index)=>button.addEventListener('click',()=>{if(index===featured)showNotes(index,button);else setPour(index)}));
const motes=Array.from({length:21},(_,i)=>({x:(i*.61803+.05)%1,y:(i*.381+.12)%1,r:.55+(i%4)*.27,s:.4+(i%5)*.17}));
let airTimer=0;
function draw(now){frame=0;if(motion.matches||!heroVisible||document.hidden||dialog.open||!ctx)return;const t=now*.001;ctx.clearRect(0,0,fw,fh);ctx.fillStyle='#fff5cc';
 for(const [i,m] of motes.entries()){const x=(m.x*fw+Math.sin(t*.16+m.y*13)*16+t*m.s*1.3)%fw;const y=fh-((m.y*fh+t*m.s*3)%fh);ctx.globalAlpha=.17+.14*Math.sin(t*.45+i);ctx.beginPath();ctx.arc(x,y,m.r,0,2*Math.PI);ctx.fill();}
 airTimer=setTimeout(()=>{frame=requestAnimationFrame(draw)},30);}
function syncAir(){clearTimeout(airTimer);cancelAnimationFrame(frame);frame=0;if(ctx)ctx.clearRect(0,0,fw,fh);if(!motion.matches&&heroVisible&&!document.hidden&&!dialog.open)frame=requestAnimationFrame(draw)}
new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;if(heroVisible)onScroll();syncAir()}).observe(hero);
let ritualVisible=false;
new IntersectionObserver(([entry])=>{ritualVisible=entry.isIntersecting;if(ritualVisible)onScroll()}).observe(photo);
function onScroll(){
 if(scrollFrame)return;
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0;
  if(heroVisible)paintCamera();
  if(!ritualVisible)return;
  const r=photo.getBoundingClientRect();
  photo.style.setProperty('--drift',(motion.matches?0:Math.max(-16,Math.min(16,(innerHeight*.5-r.top-r.height*.5)*.055)))+'px');
 });
}
addEventListener('scroll',onScroll,{passive:true});
const stageSize=new ResizeObserver(measure);
stageSize.observe(hero);stageSize.observe(stageRun);
measure();paintCamera();
motion.addEventListener('change',()=>{stopSeek();lastProgress=-1;if(motion.matches)finishPour(featured);measure();paintCamera();syncAir()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSeek();else onScroll();syncAir()});
