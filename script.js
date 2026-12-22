(()=>{'use strict';
const $=id=>document.getElementById(id), controls={her:$('her'),him:$('him'),close:$('close'),chaos:$('chaos')}, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=v=>Math.max(0,Math.min(100,+v||0)), level=v=>Math.min(4,Math.floor(clamp(v)/25));
const words={girl:['смущена','интерес','симпатия','нежность','сильно увлечена'],boy:['задумался','интерес','симпатия','увлечён','очень увлечён']};
const mouths={girl:['M109 169 Q120 169 131 169','M108 169 Q120 174 132 169 Q120 180 108 169Z','M108 169 Q120 176 132 168 Q121 185 108 169Z','M106 168 Q120 181 134 168 Q120 190 106 168Z','M105 167 Q120 184 135 167 Q120 194 105 167Z'],boy:['M109 170 Q120 169 131 170','M108 169 Q120 173 132 169','M108 169 Q120 176 132 169','M107 168 Q120 181 133 168','M106 167 Q120 184 134 167']};
class CharacterController{
 constructor(kind){this.kind=kind;this.model=$(kind==='girl'?'girlModel':'boyModel');this.article=document.querySelector(kind==='girl'?'.person-her':'.person-him');this.mood=$(kind==='girl'?'girlMood':'boyMood');this.eyes=this.model.querySelector('.doll-eyes');this.brows=this.model.querySelector('.doll-brows');this.mouth=$(kind==='girl'?'girlMouth':'boyMouth');this.gaze=0;this.lock=0;this.value=50;}
 setEmotion(v,chaos=0){this.value=v;let n=level(v);this.mouth.setAttribute('d',mouths[this.kind][n]);this.mouth.setAttribute('fill',this.kind==='girl'?(n>1?'#b95f70':'none'):(n>2?'#b96b77':'none'));this.mouth.setAttribute('stroke',this.kind==='girl'?'#8f4e5e':'#985b66');this.brows.style.transform=`translateY(${n===0?2:n===4?-3:0}px) scaleY(${chaos>75?1.08:1})`;this.eyes.style.transform=`translate(${this.gaze*3}px,${n===0?1:0}px) scaleY(${n===0?.91:1})`;this.mood.textContent=words[this.kind][n];}
 setGaze(v){this.gaze=v;this.eyes.style.transform=`translate(${v*3}px,0) scaleY(1)`}
 play(action,duration=1100){if(Date.now()<this.lock)return;this.lock=Date.now()+duration;this.model.classList.remove('act-hair','act-tilt','act-bounce','act-shy','act-look');void this.model.offsetWidth;this.model.classList.add('act-'+action);setTimeout(()=>this.model.classList.remove('act-'+action),duration+80)}
 blink(){if(reduced)return;this.model.classList.remove('blink-now');void this.model.offsetWidth;this.model.classList.add('blink-now');setTimeout(()=>this.model.classList.remove('blink-now'),240)}
 interact(){this.setGaze(this.kind==='girl'?1:-1);this.play(this.kind==='girl'?['hair','shy','bounce'][Math.floor(Math.random()*3)]:['tilt','bounce','look'][Math.floor(Math.random()*3)],1300);this.setEmotion(Math.min(100,this.value+18));}
}
const girl=new CharacterController('girl'),boy=new CharacterController('boy');
class AnimationController{
 constructor(){this.timer=0;this.active=false;this.sequenceTimer=0}
 start(){if(this.active||reduced)return;this.active=true;this.schedule()}
 stop(){this.active=false;clearTimeout(this.timer);clearTimeout(this.sequenceTimer)}
 schedule(){if(!this.active)return;let chaos=+controls.chaos.value;this.timer=setTimeout(()=>{this.tick();this.schedule()},Math.max(1250,6200-chaos*43)+Math.random()*1100)}
 pairMoment(intensity){
  if(!this.active)return;
  girl.setGaze(1);boy.setGaze(-1);
  girl.play(intensity>65?'bounce':'shy',1050);boy.play(intensity>65?'bounce':'tilt',1050);
  this.sequenceTimer=setTimeout(()=>{
   if(!this.active)return;
   girl.setEmotion(Math.min(100,+controls.her.value+12));boy.setEmotion(Math.min(100,+controls.him.value+12));
   girl.blink();boy.blink();
   this.sequenceTimer=setTimeout(()=>{girl.setGaze(0);boy.setGaze(0);girl.setEmotion(+controls.her.value,+controls.chaos.value);boy.setEmotion(+controls.him.value,+controls.chaos.value)},850);
  },650);
 }
 tick(){let c=+controls.close.value,x=+controls.chaos.value,a=Math.random()<.5?girl:boy,r=Math.random();
  if(c>22&&r<(.08+c/210)){this.pairMoment(x);return}
  if(r<.20){a.blink();return}
  if(r<.40){a.play(a===girl?(x>55?'hair':'shy'):(x>55?'bounce':'tilt'));return}
  if(r<.64){a.setGaze(a===girl?1:-1);setTimeout(()=>a.setGaze(0),700+Math.random()*900);return}
  if(x>35){let base=a.value,v=Math.max(0,Math.min(100,base+(Math.random()<.5?18:-18)));a.setEmotion(v,x);a.play(a===girl?'shy':'look',900);setTimeout(()=>a.setEmotion(base,x),850)}
 }
}
const animation=new AnimationController();
function update(){
 let h=+controls.her.value,m=+controls.him.value,c=+controls.close.value,x=+controls.chaos.value;
 [['vHer',h],['vHim',m],['vClose',c],['vChaos',x]].forEach(([id,v])=>$(id).textContent=v+'%');
 girl.setEmotion(h,x);boy.setEmotion(m,x);
 $('girlMood').textContent=words.girl[level(h)];$('boyMood').textContent=words.boy[level(m)];
 let avg=Math.round((h+m)/2),stage=$('portraitStage'),card=$('mainCard');
 $('connectionStatus').textContent=(c<20?'FAR APART':c<48?'GETTING CLOSER':c<78?'IN EACH OTHER’S ORBIT':'ALMOST TOUCHING')+' / '+c+'%';
 $('stageCaption').textContent=x>80?'UNPREDICTABLE LITTLE HEARTS... ♡':x>45?'A LITTLE BEAUTIFULLY CHAOTIC... ♡':c>75?'CLOSER THAN EVER... ♡':c>40?'SOMETHING IS DRAWING THEM TOGETHER... ♡':'SOMEWHERE BETWEEN US...';
 stage.style.background=`linear-gradient(130deg,hsl(${300-h*.16} ${38+h*.25}% ${64-x*.12}%),hsl(${225+m*.1} ${30+c*.28}% ${58-x*.1}%))`;stage.style.filter=`saturate(${.82+x/170})`;
 stage.querySelector('.halo-left').style.opacity=.13+h/145;stage.querySelector('.halo-right').style.opacity=.13+m/145;
 stage.querySelector('.halo-left').style.transform=`scale(${.8+h/180})`;stage.querySelector('.halo-right').style.transform=`scale(${.8+m/180})`;
 $('bond').style.filter=`drop-shadow(0 0 ${8+x*.2}px rgba(255,111,205,.65))`;$('bond').style.transform=`translate(-50%,-50%) scale(${1+c/500})`;
 card.style.boxShadow=`0 25px 85px #0009,0 0 ${12+x*.35}px rgba(230,105,202,${.08+x/650})`;
 card.style.borderColor=`rgba(${190+h*.4},${115+c*.5},${210+m*.35},${.22+x/400})`;
 // Closeness moves the character cards themselves, not just decorative UI.
 // At 0% they drift apart; at 100% their inner shoulders approach the center.
 const inward=(c-50)*.88, lean=1.5+c*.045, scale=1+c*.0009;
 girl.article.style.transform=`translateX(${inward}px) rotate(${lean*-1}deg) scale(${scale})`;
 boy.article.style.transform=`translateX(${-inward}px) rotate(${lean}deg) scale(${scale})`;
 girl.model.style.filter=`drop-shadow(0 12px 14px #08051070) drop-shadow(0 0 ${h*.12}px #ff7bce)`;
 boy.model.style.filter=`drop-shadow(0 12px 14px #08051070) drop-shadow(0 0 ${m*.12}px #8793ff)`;
 stage.style.setProperty('--chaos-factor',(1+x/38).toFixed(2));
 stage.classList.toggle('chaos-active',x>8);
 stage.classList.toggle('chaos-wild',x>68);
 girl.model.classList.toggle('chaos-motion',x>35);boy.model.classList.toggle('chaos-motion',x>35);
 $('bond').style.opacity=.35+c*.0065;
 $('bond').style.setProperty('--bond-beat',`${2.8-c*.014}s`);
 Object.entries(controls).forEach(([k,el])=>{let v=+el.value,p={her:['#f36cbd','#bd79d7'],him:['#8b8dff','#b37fe9'],close:['#d37ce8','#8e8dff'],chaos:['#bd83e9','#f06dbd']}[k];el.style.background=`linear-gradient(90deg,${p[0]},${p[1]} ${v}%,#343044 ${v}%,#343044)`});
}
Object.values(controls).forEach(el=>el.addEventListener('input',update));
$('reset').addEventListener('click',()=>{controls.her.value=50;controls.him.value=50;controls.close.value=50;controls.chaos.value=25;update()});
girl.article.addEventListener('click',()=>girl.interact());boy.article.addEventListener('click',()=>boy.interact());
[girl,boy].forEach(ch=>{ch.article.tabIndex=0;ch.article.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ch.interact()}})});
let stage=$('portraitStage');for(let i=0;i<20;i++){let s=document.createElement('i');s.className='mini-spark';s.textContent=i%3?'✦':'·';s.style.left=5+Math.random()*90+'%';s.style.top=8+Math.random()*76+'%';s.style.animationDelay=-Math.random()*8+'s';stage.appendChild(s)}
update();animation.start();document.addEventListener('visibilitychange',()=>document.hidden?animation.stop():animation.start());
})();