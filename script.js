const $=id=>document.getElementById(id);
const controls={her:$('her'),him:$('him'),close:$('close'),chaos:$('chaos')};
const girlWords=['смущена','интерес','симпатия','нежность','сильно увлечена'];
const boyWords=['задумался','интерес','симпатия','увлечён','очень увлечён'];
const closeWords=['дистанция','осторожно','комфорт','доверие','очень близко'];
const chaosWords=['спокойствие','лёгкий хаос','напряжение','эмоции через край','полный хаос'];
function level(v){return Math.min(4,Math.floor(Number(v)/25))}
function setRange(el,value,colorA,colorB){const n=Number(value);el.style.background=`linear-gradient(90deg,${colorA} 0%,${colorB} ${n}%,#343044 ${n}%,#343044 100%)`}
function expression(kind,v){
 const n=level(v),mouth=$(kind+'Mouth'),eyes=document.querySelector('.person-'+(kind==='girl'?'her':'him')+' .doll-eyes'),brows=document.querySelector('.person-'+(kind==='girl'?'her':'him')+' .doll-brows');
 const paths=kind==='girl' ? [
  'M109 169 Q120 168 131 169',
  'M108 169 Q120 176 132 169 Q120 180 108 169Z',
  'M108 169 Q120 174 132 168 Q121 185 108 169Z',
  'M106 168 Q120 180 134 168 Q120 190 106 168Z',
  'M105 167 Q120 184 135 167 Q120 194 105 167Z'
 ] : [
  'M109 170 Q120 169 131 170',
  'M108 169 Q120 173 132 169',
  'M108 169 Q120 176 132 169',
  'M107 168 Q120 181 133 168',
  'M106 167 Q120 184 134 167'
 ];
 mouth.setAttribute('d',paths[n]);
 if(kind==='girl'){mouth.setAttribute('fill',n>1?'#b95f70':'none');mouth.setAttribute('stroke','#8f4e5e');mouth.setAttribute('stroke-width','1.5')}
 else {mouth.setAttribute('fill',n>2?'#b96b77':'none');mouth.setAttribute('stroke','#985b66');mouth.setAttribute('stroke-width','2.5')}
 mouth.style.transform=`scale(${1+n*.025})`;
 eyes.style.transform=`scaleY(${n===0?.92:1})`;
 if(brows){brows.style.transform=`translateY(${n===0?2:n===4?-2:0}px)`;brows.style.transition='transform .3s'}
}
function update(){
 const h=+controls.her.value,m=+controls.him.value,c=+controls.close.value,x=+controls.chaos.value;
 $('vHer').textContent=h+'%';$('vHim').textContent=m+'%';$('vClose').textContent=c+'%';$('vChaos').textContent=x+'%';
 const gh=level(h),bh=level(m),cl=level(c);
 expression('girl',h);expression('boy',m);
 $('girlMood').textContent=girlWords[gh];$('boyMood').textContent=boyWords[bh];
 const avg=Math.round((h+m)/2);
 $('connectionStatus').textContent=(avg<25?'DISTANT':avg<50?'WARMING UP':avg<75?'CONNECTED':'INTENSE')+' / '+avg+'%';
 $('stageCaption').textContent=x>80?'TOO MUCH TO KEEP QUIET... ♡':c>75?'CLOSER THAN EVER... ♡':c>40?'SOMETHING IS CHANGING... ♡':'SOMEWHERE BETWEEN US...';
 const stage=$('portraitStage'),card=$('mainCard');
 const hue=300-Math.round(h*.16),blue=225+Math.round(m*.1);
 stage.style.background=`linear-gradient(130deg,hsl(${hue} ${38+Math.round(h*.25)}% ${64-Math.round(x*.12)}%),hsl(${blue} ${30+Math.round(c*.28)}% ${58-Math.round(x*.1)}%))`;
 stage.style.filter=`saturate(${.82+x/170})`;
 stage.querySelector('.halo-left').style.opacity=.13+h/145;stage.querySelector('.halo-right').style.opacity=.13+m/145;
 stage.querySelector('.halo-left').style.transform=`scale(${.8+h/180})`;stage.querySelector('.halo-right').style.transform=`scale(${.8+m/180})`;
 $('bond').style.filter=`drop-shadow(0 0 ${8+x*.2}px rgba(255,111,205,.65))`;
 $('bond').style.transform=`translate(-50%,-50%) scale(${1+c/500})`;
 card.style.boxShadow=`0 25px 85px #0009,0 0 ${12+x*.35}px rgba(230,105,202,${.08+x/650})`;
 card.style.borderColor=`rgba(${190+Math.round(h*.4)},${115+Math.round(c*.5)},${210+Math.round(m*.35)},${.22+x/400})`;
 const her=$('girlModel'),him=$('boyModel');
 her.style.transform=`translateY(${c>70?-7:0}px) translateX(${c>70?7:0}px) rotate(${x>75?-1.5:0}deg) scale(${1+c/900})`;
 him.style.transform=`translateY(${c>70?-7:0}px) translateX(${c>70?-7:0}px) rotate(${x>75?1.5:0}deg) scale(${1+c/900})`;
 her.style.filter=`drop-shadow(0 12px 14px #08051070) drop-shadow(0 0 ${h*.12}px #ff7bce)`;
 him.style.filter=`drop-shadow(0 12px 14px #08051070) drop-shadow(0 0 ${m*.12}px #8793ff)`;
 setRange(controls.her,h,'#f36cbd','#bd79d7');setRange(controls.him,m,'#8b8dff','#b37fe9');setRange(controls.close,c,'#d37ce8','#8e8dff');setRange(controls.chaos,x,'#bd83e9','#f06dbd');
}
Object.values(controls).forEach(el=>el.addEventListener('input',update));
$('reset').addEventListener('click',()=>{controls.her.value=50;controls.him.value=50;controls.close.value=50;controls.chaos.value=25;update()});
// Tiny floating sparkles, generated as DOM elements rather than image assets.
const stage=$('portraitStage');
for(let i=0;i<20;i++){const s=document.createElement('i');s.className='mini-spark';s.textContent=i%3?'✦':'·';s.style.left=(5+Math.random()*90)+'%';s.style.top=(8+Math.random()*76)+'%';s.style.animationDelay=(-Math.random()*8)+'s';s.style.animationDuration=(5+Math.random()*7)+'s';stage.appendChild(s)}
update();
