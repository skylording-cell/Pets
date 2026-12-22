const $=id=>document.getElementById(id);
const controls={her:$('her'),him:$('him'),close:$('close'),chaos:$('chaos')};
const girlFiles=Array.from({length:5},(_,i)=>`assets/girl-${i}.webp`);
const boyFiles=Array.from({length:5},(_,i)=>`assets/boy-${i}.svg`);
const girlWords=['безразлично','интерес','симпатия','влюблена','сильно любит'];
const boyWords=['отстранённо','интерес','симпатия','влюблён','очень сильно'];
const closeWords=['дистанция','осторожно','комфорт','доверие','очень близко'];
const chaosWords=['спокойствие','лёгкий хаос','напряжение','эмоции через край','безумие'];
let lastGirl=-1,lastBoy=-1;
function level(v){return Math.min(4,Math.floor(Number(v)/25))}
function setPortrait(img,files,index,lastKey){
 if(index===window[lastKey])return;
 window[lastKey]=index;
 img.classList.add('changing');
 const next=new Image();next.onload=()=>{img.src=next.src;requestAnimationFrame(()=>img.classList.remove('changing'))};next.src=files[index];
}
function setRange(el,value,colorA,colorB){
 const n=Number(value);el.style.background=`linear-gradient(90deg,${colorA} 0%,${colorB} ${n}%,#343044 ${n}%,#343044 100%)`;
}
function update(){
 const h=+controls.her.value,m=+controls.him.value,c=+controls.close.value,x=+controls.chaos.value;
 $('vHer').textContent=h+'%';$('vHim').textContent=m+'%';$('vClose').textContent=c+'%';$('vChaos').textContent=x+'%';
 const gh=level(h),bh=level(m);
 setPortrait($('girlPortrait'),girlFiles,gh,'_lastGirl');
 setPortrait($('boyPortrait'),boyFiles,bh,'_lastBoy');
 $('girlMood').textContent=girlWords[gh];$('boyMood').textContent=boyWords[bh];
 const avg=Math.round((h+m)/2);
 $('connectionStatus').textContent=(avg<25?'DISTANT':avg<50?'WARMING UP':avg<75?'CONNECTED':'INTENSE')+' / '+avg+'%';
 $('stageCaption').textContent=x>80?'TOO MUCH TO KEEP QUIET... ♡':c>75?'CLOSER THAN EVER... ♡':c>40?'SOMETHING IS CHANGING... ♡':'SOMEWHERE BETWEEN US...';
 const stage=$('portraitStage'),card=$('mainCard');
 const hue=300-Math.round(h*.16),blue=225+Math.round(m*.1);
 stage.style.background=`linear-gradient(130deg,hsl(${hue} ${38+Math.round(h*.25)}% ${64-Math.round(x*.12)}%),hsl(${blue} ${30+Math.round(c*.28)}% ${58-Math.round(x*.1)}%))`;
 stage.style.filter=`saturate(${.82+x/170})`;
 stage.querySelector('.halo-left').style.opacity=.13+h/145;
 stage.querySelector('.halo-right').style.opacity=.13+m/145;
 stage.querySelector('.halo-left').style.transform=`scale(${.8+h/180})`;
 stage.querySelector('.halo-right').style.transform=`scale(${.8+m/180})`;
 $('bond').style.filter=`drop-shadow(0 0 ${8+x*.2}px rgba(255,111,205,.65))`;
 $('bond').style.transform=`translate(-50%,-50%) scale(${1+c/500})`;
 card.style.boxShadow=`0 25px 85px #0009,0 0 ${12+x*.35}px rgba(230,105,202,${.08+x/650})`;
 card.style.borderColor=`rgba(${190+Math.round(h*.4)},${115+Math.round(c*.5)},${210+Math.round(m*.35)},${.22+x/400})`;
 document.querySelector('.person-her').style.transform=`translateY(${c>70?-3:0}px)`;
 document.querySelector('.person-him').style.transform=`translateY(${c>70?-3:0}px)`;
 setRange(controls.her,h,'#f36cbd','#bd79d7');setRange(controls.him,m,'#8b8dff','#b37fe9');
 setRange(controls.close,c,'#d37ce8','#8e8dff');setRange(controls.chaos,x,'#bd83e9','#f06dbd');
}
Object.values(controls).forEach(el=>el.addEventListener('input',update));
$('reset').addEventListener('click',()=>{controls.her.value=50;controls.him.value=50;controls.close.value=50;controls.chaos.value=25;update()});
update();