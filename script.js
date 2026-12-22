const $ = id => document.getElementById(id);
const sliders = {her:$('her'),him:$('him'),close:$('close'),chaos:$('chaos')};
const states = [
  ['безразлично','интерес','симпатия','сильный интерес','очень сильно'],
  ['отстранённо','присматривается','симпатия','увлечён','очень сильно'],
  ['дистанция','осторожно','комфорт','доверие','максимальная близость'],
  ['спокойно','лёгкий хаос','напряжение','эмоции через край','полный хаос']
];
function label(v,arr){return arr[Math.min(4,Math.floor(v/20))]}
function update(){
 const h=+sliders.her.value,m=+sliders.him.value,c=+sliders.close.value,x=+sliders.chaos.value;
 $('v1').textContent=h+'%';$('v2').textContent=m+'%';$('v3').textContent=c+'%';$('v4').textContent=x+'%';
 $('girlState').textContent=label(h,states[0]);$('boyState').textContent=label(m,states[1]);
 const avg=(h+m)/2;
 $('statusText').textContent=(avg<25?'DISTANT':avg<50?'WARMING UP':avg<75?'CONNECTED':'INTENSE')+' / '+Math.round(avg)+'%';
 $('sceneCaption').textContent=x>75?'TOO MUCH TO KEEP QUIET':c>65?'CLOSER THAN BEFORE':c>30?'SOMETHING IS CHANGING':'SOMEWHERE BETWEEN US';
 const scene=$('scene');
 scene.style.background=`linear-gradient(125deg,hsl(${320-Math.round(h*.08)} ${38+Math.round(h*.28)}% ${70-Math.round(x*.14)}%),hsl(${245+Math.round(m*.12)} ${28+Math.round(c*.32)}% ${65-Math.round(x*.11)}%))`;
 scene.style.filter=`saturate(${.82+x/180})`;
 $('mainCard').style.boxShadow=`0 28px 100px #0009,0 0 ${18+x*.45}px rgba(236,91,184,${.07+x/520})`;
 $('mainCard').style.borderColor=`rgba(${Math.round(140+h*.8)},${Math.round(100+c*.6)},${Math.round(180+m*.6)},${.2+x/300})`;
 scene.querySelector('.orb-one').style.opacity=.14+h/145;
 scene.querySelector('.orb-two').style.opacity=.14+m/145;
 scene.querySelector('.orb-one').style.transform=`scale(${.78+h/175})`;
 scene.querySelector('.orb-two').style.transform=`scale(${.78+m/175})`;
 document.querySelector('.girl').style.transform=`translateY(${c>70?-5:0}px) translateZ(25px)`;
 document.querySelector('.boy').style.transform=`translateY(${c>70?-5:0}px) translateZ(25px)`;
 document.querySelector('.girl img').style.filter=`saturate(${.75+h/190}) contrast(1.04)`;
 document.querySelector('.boy img').style.filter=`saturate(${.75+m/190}) contrast(1.04)`;
 // Individual slider fills remain readable and update immediately.
 Object.values(sliders).forEach(s=>s.style.background=`linear-gradient(90deg,#ff72bb 0%,#c17cc9 ${s.value}%,#7188ef ${s.value}%,#343044 100%)`);
}
Object.values(sliders).forEach(s=>s.addEventListener('input',update));
$('reset').addEventListener('click',()=>{sliders.her.value=50;sliders.him.value=50;sliders.close.value=50;sliders.chaos.value=25;update()});

// Soft floating light particles inside the portrait scene.
const scene=$('scene');
for(let i=0;i<24;i++){
 const p=document.createElement('i');p.className='particle';
 p.style.left=(4+Math.random()*92)+'%';p.style.top=(35+Math.random()*65)+'%';
 p.style.setProperty('--dur',(6+Math.random()*9)+'s');
 p.style.setProperty('--drift',(-35+Math.random()*70)+'px');
 p.style.animationDelay=(-Math.random()*12)+'s';
 scene.appendChild(p);
}

// Gentle 3D card tilt on pointer devices; disabled on touch and reduced-motion devices.
const card=$('mainCard');
if(window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 card.addEventListener('pointermove',e=>{
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.transform=`perspective(1100px) rotateY(${x*2.8}deg) rotateX(${-y*2.8}deg)`;
 });
 card.addEventListener('pointerleave',()=>card.style.transform='perspective(1100px) rotateY(0) rotateX(0)');
}
update();