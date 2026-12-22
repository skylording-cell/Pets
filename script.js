(()=>{'use strict';
const $=id=>document.getElementById(id), controls={her:$('her'),him:$('him'),close:$('close'),chaos:$('chaos')}, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=v=>Math.max(0,Math.min(100,+v||0)), level=v=>Math.min(4,Math.floor(clamp(v)/25)), lerp=(a,b,t)=>a+(b-a)*t;
const words={girl:['спокойна','интерес','смущена','нежность','одержима'],boy:['спокоен','интерес','увлечён','нежность','одержим']};
const mouths={girl:['M109 169 Q120 169 131 169','M108 169 Q120 174 132 169 Q120 180 108 169Z','M108 169 Q120 176 132 168 Q121 185 108 169Z','M106 168 Q120 181 134 168 Q120 190 106 168Z','M105 167 Q120 184 135 167 Q120 194 105 167Z'],boy:['M109 170 Q120 169 131 170','M108 169 Q120 173 132 169','M108 169 Q120 176 132 169','M107 168 Q120 181 133 168','M106 167 Q120 184 134 167']};
class CharacterController{
 constructor(kind){this.kind=kind;this.model=$(kind==='girl'?'girlModel':'boyModel');this.article=document.querySelector(kind==='girl'?'.person-her':'.person-him');this.mood=$(kind==='girl'?'girlMood':'boyMood');this.eyes=this.model.querySelector('.doll-eyes');this.brows=this.model.querySelector('.doll-brows');this.mouth=$(kind==='girl'?'girlMouth':'boyMouth');this.gaze=0;this.lock=0;this.value=50;this.action='';}
 setEmotion(v,chaos=0){this.value=v;let n=level(v);this.mouth.setAttribute('d',mouths[this.kind][n]);this.mouth.setAttribute('fill',this.kind==='girl'?(n>1?'#b95f70':'none'):(n>2?'#b96b77':'none'));this.mood.textContent=words[this.kind][n];this.brows.style.transform=`translateY(${n===0?2:n===4?-3:0}px) scaleY(${chaos>75?1.08:1})`;}
 setGaze(v){this.gaze=v;this.eyes.style.transform=`translate(${v*3}px,0) scaleY(1)`;}
 play(action,duration=1100,force=false){if(!force&&Date.now()<this.lock)return;this.lock=Date.now()+duration;this.model.classList.remove('act-hair','act-tilt','act-bounce','act-shy','act-look');void this.model.offsetWidth;this.model.classList.add('act-'+action);this.action=action;setTimeout(()=>{this.model.classList.remove('act-'+action);this.action='';},duration+80);}
 blink(){if(reduced)return;this.model.classList.remove('blink-now');void this.model.offsetWidth;this.model.classList.add('blink-now');setTimeout(()=>this.model.classList.remove('blink-now'),240);}
 interact(){this.setGaze(this.kind==='girl'?1:-1);this.play(this.kind==='girl'?['hair','shy','bounce'][Math.floor(Math.random()*3)]:['tilt','bounce','look'][Math.floor(Math.random()*3)],1300,true);if(+controls.chaos.value>45)this.model.classList.add('spark-reaction');setTimeout(()=>this.model.classList.remove('spark-reaction'),900);if(+controls.close.value>55){girl.setGaze(1);boy.setGaze(-1)}}
}
const girl=new CharacterController('girl'),boy=new CharacterController('boy');
class ObsessionController{
 updateIntensity(x){this.x=x;let stage=$('portraitStage'),band=x<20?'calm':x<40?'attraction':x<60?'obsession':x<80?'intense':'total';stage.dataset.obsession=band;stage.style.setProperty('--obsession',x/100);stage.classList.toggle('chaos-active',x>20);stage.classList.toggle('chaos-wild',x>60);}
 updateAura(h,m,c){[girl,boy].forEach((ch,i)=>{let feeling=i?m:h, power=clamp(.12+this.x*.006+feeling*.002+c*.002);ch.model.style.setProperty('--aura',power);ch.model.style.setProperty('--aura-hue',i?'238':'330');});}
 updateEyeEffects(){[girl,boy].forEach(ch=>{ch.eyes.style.filter=`drop-shadow(0 0 ${this.x>60?2+this.x*.08:0}px rgba(255,105,180,.95))`;ch.eyes.style.transform=`translate(${ch.gaze*3}px,0) scale(${1+this.x*.0007})`;});}
 updateEmotionalReactions(h,m,c,x){girl.setEmotion(h,x);boy.setEmotion(m,x);girl.model.style.setProperty('--tension',x/100);boy.model.style.setProperty('--tension',x/100);}
 triggerObsessionEvent(){let x=this.x;if(x<20)return;let ch=Math.random()<.5?girl:boy;ch.play(x>78?'shy':x>48?'tilt':'look',900+Math.random()*700,true);if(x>65&&Math.random()<.55){girl.setGaze(1);boy.setGaze(-1)}}
}
class ClosenessController{
 updateDistance(c){let gap=lerp(-34,17,c/100);girl.model.style.setProperty('--pair-x',`${gap}px`);boy.model.style.setProperty('--pair-x',`${-gap}px`);girl.model.style.transform=`translateX(${gap}px) rotate(${lerp(-5,5,c/100)}deg)`;boy.model.style.transform=`translateX(${-gap}px) rotate(${lerp(5,-5,c/100)}deg)`;}
 updateOrientation(c){let t=c/100;girl.setGaze(t>.35?1:0);boy.setGaze(t>.35?-1:0);girl.model.style.setProperty('--lean',t*5+'deg');boy.model.style.setProperty('--lean',-t*5+'deg');}
 updateInteraction(c){$('bond').style.opacity=.22+c*.0078;$('bond').style.transform=`translate(-50%,-50%) scale(${.72+c*.006})`;$('bond').classList.toggle('bond-active',c>65);}
 updateSynchronization(c){$('portraitStage').style.setProperty('--sync',c/100);}
}
class ViewportCharacterController{
 constructor(){this.stage=$('portraitStage');this.placeholder=document.createElement('div');this.placeholder.className='stage-placeholder';this.stage.parentNode.insertBefore(this.placeholder,this.stage);this.kissControl=document.querySelector('.kiss-control-wrap');this.kissPlaceholder=document.createElement('div');this.kissPlaceholder.className='kiss-placeholder';this.kissControl.parentNode.insertBefore(this.kissPlaceholder,this.kissControl);this.settings=document.querySelector('.settings');this.slot=document.createElement('div');this.slot.className='follow-stage-slot';this.settings.insertBefore(this.slot,this.settings.querySelector('.sliders'));this.observer=new IntersectionObserver(entries=>{let e=entries[0];this.move(e.isIntersecting&&e.boundingClientRect.top<innerHeight*.65)}, {threshold:0});this.observer.observe(this.settings);addEventListener('resize',()=>this.updateViewportPosition());}
 move(on){if(on===this.sticky)return;this.sticky=on;if(on){this.slot.appendChild(this.stage);this.slot.appendChild(this.kissControl);this.stage.classList.add('follow-stage');this.kissControl.classList.add('follow-kiss-control');}else{this.stage.classList.remove('follow-stage');this.kissControl.classList.remove('follow-kiss-control');this.placeholder.parentNode.insertBefore(this.stage,this.placeholder);this.kissPlaceholder.parentNode.insertBefore(this.kissControl,this.kissPlaceholder);}}
 updateViewportPosition(){this.stage.classList.toggle('mobile-follow',innerWidth<600&&!!this.sticky);}
 updateStickyState(){this.updateViewportPosition();}
 updateMobileLayout(){this.updateViewportPosition();}
}
class AnimationController{
 constructor(){this.timer=0;this.active=false;this.sequenceTimer=0;this.last=0;}
 start(){if(this.active||reduced)return;this.active=true;this.schedule();}
 stop(){this.active=false;clearTimeout(this.timer);clearTimeout(this.sequenceTimer);}
 schedule(){if(!this.active)return;let x=+controls.chaos.value;this.timer=setTimeout(()=>{this.tick();this.schedule()},Math.max(1700,6900-x*48)+Math.random()*1200);}
 pairMoment(intensity){if(!this.active)return;girl.setGaze(1);boy.setGaze(-1);girl.play(intensity>65?'bounce':'shy',1050,true);boy.play(intensity>65?'bounce':'tilt',1050,true);this.sequenceTimer=setTimeout(()=>{if(!this.active)return;girl.blink();boy.blink();this.sequenceTimer=setTimeout(()=>{if(!this.active)return;girl.setGaze(+controls.close.value>35?1:0);boy.setGaze(+controls.close.value>35?-1:0)},850)},650);}
 tick(){if(kiss.active)return;let c=+controls.close.value,x=+controls.chaos.value,h=+controls.her.value,m=+controls.him.value,a=Math.random()<.5?girl:boy,r=Math.random();if(c>28&&r<.10+c/180&&Math.min(h,m)>25){this.pairMoment(x);return}if(r<.2){a.blink();return}if(r<.42){a.play(a===girl?(x>55?'hair':'shy'):(x>55?'bounce':'tilt'));return}if(r<.66){a.setGaze(c>40?(a===girl?1:-1):0);setTimeout(()=>a.setGaze(0),700+Math.random()*900);return}if(x>20)obsession.triggerObsessionEvent();}
 updateIdle(){girl.model.classList.toggle('chaos-motion',+controls.chaos.value>35);boy.model.classList.toggle('chaos-motion',+controls.chaos.value>35);}
 updateBlink(){girl.blink();boy.blink();}
 updateGaze(){girl.setGaze(+controls.close.value/100);boy.setGaze(-+controls.close.value/100);}
 updateHair(){girl.model.classList.toggle('hair-active',+controls.chaos.value>45);}
 updateEmotion(){girl.setEmotion(+controls.her.value,+controls.chaos.value);boy.setEmotion(+controls.him.value,+controls.chaos.value);}
 updatePairAnimation(){if(+controls.close.value>75&&+controls.chaos.value>65)this.pairMoment(+controls.chaos.value);}
}
class KissController{
 constructor(){this.stage=$('portraitStage');this.button=$('kissButton');this.hint=$('kissHint');this.active=false;this.timer=0;this.button.addEventListener('click',()=>this.play());}
 play(){
  if(this.active)return;
  this.active=true;clearTimeout(this.timer);
  const c=+controls.close.value,x=+controls.chaos.value;
  this.stage.classList.remove('kiss-complete');this.stage.classList.add('is-kissing');
  this.button.disabled=true;this.button.classList.add('is-playing');
  this.button.querySelector('span:last-child').textContent='♡';
  this.hint.textContent='они тянутся друг к другу…';
  girl.setGaze(1);boy.setGaze(-1);
  girl.play('shy',2500,true);boy.play('tilt',2500,true);
  const burst=document.createElement('div');burst.className='kiss-burst';burst.setAttribute('aria-hidden','true');
  burst.innerHTML='<span>♡</span><i>♥</i><b>✦</b><em>♡</em>';
  this.stage.appendChild(burst);
  this.timer=setTimeout(()=>{
   this.stage.classList.remove('is-kissing');this.stage.classList.add('kiss-complete');
   burst.remove();this.active=false;this.button.disabled=false;this.button.classList.remove('is-playing');
   this.button.querySelector('span:last-child').textContent='поцелуй';
   this.hint.textContent='и снова рядом — как настроено';
   // Re-apply the live slider values, not the values from the start of the kiss.
   closeness.updateDistance(+controls.close.value);
   closeness.updateOrientation(+controls.close.value);
   closeness.updateInteraction(+controls.close.value);
   if(x>55){girl.model.classList.add('spark-reaction');boy.model.classList.add('spark-reaction');setTimeout(()=>{girl.model.classList.remove('spark-reaction');boy.model.classList.remove('spark-reaction')},750)}
   setTimeout(()=>{this.stage.classList.remove('kiss-complete');this.hint.textContent='маленький момент для двоих'},950);
  },reduced?80:2850);
 }
}
const obsession=new ObsessionController(),closeness=new ClosenessController(),viewport=new ViewportCharacterController(),animation=new AnimationController();
const kiss=new KissController();
function update(){let h=+controls.her.value,m=+controls.him.value,c=+controls.close.value,x=+controls.chaos.value;[['vHer',h],['vHim',m],['vClose',c],['vChaos',x]].forEach(([id,v])=>$(id).textContent=v+'%');
obsession.updateIntensity(x);obsession.updateEmotionalReactions(h,m,c,x);obsession.updateAura(h,m,c);obsession.updateEyeEffects();closeness.updateDistance(c);closeness.updateOrientation(c);closeness.updateInteraction(c);closeness.updateSynchronization(c);animation.updateIdle();
$('connectionStatus').textContent=(c<20?'FAR APART':c<48?'GETTING CLOSER':c<78?'IN EACH OTHER’S ORBIT':'ALMOST TOUCHING')+' / '+c+'%';$('stageCaption').textContent=x>=80?'TOTAL OBSESSION · ONLY YOU ♡':x>=60?'INTENSE FEELINGS · BEAUTIFUL CHAOS ♡':x>=40?'A LITTLE BEAUTIFULLY CHAOTIC... ♡':c>75?'CLOSER THAN EVER... ♡':c>40?'SOMETHING IS DRAWING THEM TOGETHER... ♡':'SOMEWHERE BETWEEN US...';
let stage=$('portraitStage');stage.style.background=`linear-gradient(130deg,hsl(${300-h*.16} ${38+h*.25}% ${64-x*.12}%),hsl(${225+m*.1} ${30+c*.28}% ${58-x*.1}%))`;stage.style.filter=`saturate(${.82+x/170})`;stage.querySelector('.halo-left').style.opacity=.13+h/145+x/240;stage.querySelector('.halo-right').style.opacity=.13+m/145+x/240;
let card=$('mainCard');card.style.boxShadow=`0 25px 85px #0009,0 0 ${12+x*.35}px rgba(230,105,202,${.08+x/650})`;card.style.borderColor=`rgba(${190+h*.4},${115+c*.5},${210+m*.35},${.22+x/400})`;
Object.entries(controls).forEach(([k,el])=>{let v=+el.value,p={her:['#f36cbd','#bd79d7'],him:['#8b8dff','#b37fe9'],close:['#d37ce8','#8e8dff'],chaos:['#bd83e9','#f06dbd']}[k];el.style.background=`linear-gradient(90deg,${p[0]},${p[1]} ${v}%,#343044 ${v}%,#343044)`});}
Object.values(controls).forEach(el=>el.addEventListener('input',update));
$('reset').addEventListener('click',()=>{controls.her.value=50;controls.him.value=50;controls.close.value=50;controls.chaos.value=25;update()});
[girl,boy].forEach(ch=>{ch.article.addEventListener('click',()=>ch.interact());ch.article.tabIndex=0;ch.article.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ch.interact()}});ch.article.addEventListener('pointermove',e=>{let r=ch.article.getBoundingClientRect(),v=(e.clientX-r.left)/r.width-.5;ch.setGaze(clamp(v*3)*Math.sign(v));});ch.article.addEventListener('pointerleave',()=>ch.setGaze(0));});
let stage=$('portraitStage');for(let i=0;i<24;i++){let s=document.createElement('i');s.className='mini-spark';s.textContent=i%3?'✦':'♡';s.style.left=5+Math.random()*90+'%';s.style.top=8+Math.random()*76+'%';s.style.animationDelay=-Math.random()*8+'s';stage.appendChild(s)}
update();animation.start();document.addEventListener('visibilitychange',()=>document.hidden?animation.stop():animation.start());
})();