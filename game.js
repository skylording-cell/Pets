const W=960,H=540;
const chapters=[
 {name:'YOUR ROOM',sub:'A SMALL PLACE BETWEEN THEN AND NOW',sky:'#293047',floor:'#24283a',accent:'#c4b8a5',goal:'Найди три вещи, которые хранят память.',items:['Фотография','Старая пластинка','Записка на столе'],lines:['Комната выглядит привычно. Но сегодня в ней будто появилось лишнее измерение.','Ты замечаешь, что воспоминания прячутся в самых обычных вещах.','За дверью слышится знакомая мелодия. Пора выйти.']},
 {name:'THE OLD PLAYGROUND',sub:'WHERE THE EVENINGS NEVER ENDED',sky:'#253c4a',floor:'#263c42',accent:'#e3b67d',goal:'Исследуй площадку и найди потерянный брелок.',items:['Брелок','Мел на асфальте','Старая фотография'],lines:['Старые качели скрипят, хотя ветра почти нет.','На асфальте кто-то нарисовал маленькую звезду.','Брелок тихо звенит. Воспоминание становится ярче.']},
 {name:'THE LITTLE STORE',sub:'ONE MORE THING BEFORE HOME',sky:'#4a3c48',floor:'#463846',accent:'#e5c28c',goal:'Помоги продавцу найти три пропавших товара.',items:['Банка лимонада','Сладость','Чек'],lines:['В магазине всё на своих местах. Почти.','Продавец уверен, что товары сами прячутся по ночам.','За кассой лежит чек с датой, которую ты не забыл.']},
 {name:'SUMMER NIGHTS',sub:'WARM AIR / DISTANT MUSIC',sky:'#18233d',floor:'#242b43',accent:'#a4a8d7',goal:'Собери фрагменты летней мелодии.',items:['Музыкальный фрагмент','Светлячок','Кассета с записью'],lines:['Ночь пахнет нагретым асфальтом и чем-то сладким.','Где-то далеко играет музыка. Кажется, она ждёт, когда ты подойдёшь.','Последняя нота открывает путь дальше.']},
 {name:'DREAM PARK',sub:'THE PLACE THAT REMEMBERS YOU',sky:'#34304d',floor:'#3b3452',accent:'#d8a9db',goal:'Пройди парк и разгадай загадку фонарей.',items:['Светящийся жетон','Бумажная звезда','Ключ от павильона'],lines:['Парк невозможен: дорожки меняют направление, когда ты не смотришь.','Три фонаря загораются в ритме твоих шагов.','Ты находишь жетон, на котором выгравировано «вместе».']},
 {name:'UNDERWATER WORLD',sub:'SOME MEMORIES SINK, SOME GLOW',sky:'#123d55',floor:'#15506a',accent:'#8de1e6',goal:'Отыщи три светящихся ракушки.',items:['Ракушка памяти','Морское стекло','Затонувший медальон'],lines:['Под водой удивительно тихо. Даже мысли звучат приглушённо.','Маленькие огни ведут тебя сквозь синие руины.','Внутри ракушки — голос, который ты узнаёшь.']},
 {name:'LAST TRAIN',sub:'NEXT STOP: WHAT WE KEEP',sky:'#30313d',floor:'#3c3b48',accent:'#e2c5a1',goal:'Найди билет и поговори с проводником.',items:['Билет','Пуговица с сиденья','Расписание поездов'],lines:['Поезд стоит на станции, которой нет ни на одной карте.','Проводник смотрит на тебя так, будто вы уже встречались.','Билет ведёт не в город. Он ведёт к следующему воспоминанию.']},
 {name:'DREAM ABOVE THE CLOUDS',sub:'A PLACE MADE OF PROMISES',sky:'#62627f',floor:'#77718f',accent:'#f2d9b8',goal:'Собери три звезды и открой небесные ворота.',items:['Звезда надежды','Облачное перо','Обрывок письма'],lines:['Облака под ногами мягкие, как старое одеяло.','Здесь можно увидеть не только то, что было, но и то, что ещё возможно.','Ворота открываются. Осталась последняя глава.']},
 {name:'OUR FUTURE',sub:'THE STORY IS STILL BEING WRITTEN',sky:'#344052',floor:'#3a4651',accent:'#d8c8b4',goal:'Собери последние фрагменты и заверши путешествие.',items:['Общий снимок','Последняя страница'],lines:['Все дороги привели сюда. Но это не конец дороги.','Воспоминания не обязаны оставаться позади. Их можно нести с собой.','Спасибо, что прошёл этот путь. Дальше — ваша история.']}
];
const SAVE='between_memories_full_v1';
const saved=(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{chapter:0,found:[],flags:{},x:480,y:380}}catch{return {chapter:0,found:[],flags:{},x:480,y:380}}})();
const state={chapter:saved.chapter||0,found:saved.found||[],flags:saved.flags||{},x:saved.x||480,y:saved.y||380,muted:false};
function persist(){state.x=player?.x||480;state.y=player?.y||380;localStorage.setItem(SAVE,JSON.stringify(state))}
function toast(s){let e=document.querySelector('#toast');e.textContent=s;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2100)}
function panel(title,body){document.querySelector('#ovtitle').textContent=title;document.querySelector('#ovbody').textContent=body;document.querySelector('#overlay').classList.remove('hide')}
function closePanel(){document.querySelector('#overlay').classList.add('hide')}
document.querySelector('#close').onclick=closePanel;
document.querySelector('#journal').onclick=()=>panel('ДНЕВНИК',state.found.length?state.found.map((x,i)=>`${String(i+1).padStart(2,'0')}  ✧  ${x}`).join('\n\n'):'Страницы пока пусты. Ищи сияющие предметы в каждой главе.');
document.querySelector('#bag').onclick=()=>panel('КАРМАНЫ',state.found.length?state.found.map(x=>'▣ '+x).join('\n'):'Пока здесь только воздух и пара невидимых крошек.');
document.querySelector('#save').onclick=()=>{persist();toast('ИГРА СОХРАНЕНА')};
document.querySelector('#pause').onclick=()=>panel('ПАУЗА','BETWEEN MEMORIES\n\nПрогресс сохраняется автоматически.\nНажми ×, чтобы вернуться в игру.');
let dialogue=null,di=0;
function say(lines){dialogue=lines;di=0;document.querySelector('#dialogue').classList.remove('hide');showLine()}
function showLine(){document.querySelector('#who').textContent=dialogue[di][0];document.querySelector('#say').textContent=dialogue[di][1]}
document.querySelector('#next').onclick=()=>{if(!dialogue)return;if(++di>=dialogue.length){dialogue=null;document.querySelector('#dialogue').classList.add('hide');persist()}else showLine()};
const svg=(body)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 48 56" shape-rendering="crispEdges">${body}</svg>`);
const heroSVG=svg(`<ellipse cx="24" cy="52" rx="14" ry="3" fill="#080b13" opacity=".5"/><rect x="14" y="29" width="20" height="19" fill="#282b3c"/><rect x="15" y="46" width="8" height="7" fill="#171927"/><rect x="26" y="46" width="8" height="7" fill="#171927"/><rect x="16" y="10" width="17" height="20" fill="#e1b99d"/><path d="M12 17V9h5V5h17v5h5v12h-4V15h-5V12H19v5h-3v9h-4z" fill="#d7d2c8"/><rect x="18" y="19" width="3" height="3" fill="#242332"/><rect x="28" y="19" width="3" height="3" fill="#242332"/><path d="M10 15q-4 9 2 17M37 15q5 9-1 17" fill="none" stroke="#171b2a" stroke-width="3"/><rect x="8" y="19" width="4" height="10" fill="#171b2a"/><rect x="36" y="19" width="4" height="10" fill="#171b2a"/>`);
const friendSVG=svg(`<ellipse cx="24" cy="52" rx="14" ry="3" fill="#080b13" opacity=".5"/><rect x="14" y="29" width="20" height="19" fill="#6a5360"/><rect x="15" y="46" width="8" height="7" fill="#242333"/><rect x="26" y="46" width="8" height="7" fill="#242333"/><rect x="16" y="10" width="17" height="20" fill="#e4bda8"/><path d="M11 18V8h5V5h18v6h4v23h-5V16H17v18h-5V23z" fill="#694b42"/><rect x="18" y="19" width="3" height="3" fill="#28212a"/><rect x="28" y="19" width="3" height="3" fill="#28212a"/><circle cx="34" cy="25" r="2" fill="#d7d5d4"/>`);
const sheet=(base,accent)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="56" viewBox="0 0 192 56">${[0,1,2,3].map((i)=>`<g transform="translate(${i*48},0)"><ellipse cx="24" cy="52" rx="14" ry="3" fill="#080b13" opacity=".5"/><rect x="${14+(i%2)}" y="${29+(i%2)}" width="20" height="19" fill="${base}"/><rect x="${15+(i%2)}" y="${46-(i%2)}" width="8" height="7" fill="#171927"/><rect x="${26-(i%2)}" y="${46+(i%2)}" width="8" height="7" fill="#171927"/><rect x="16" y="10" width="17" height="20" fill="#e1b99d"/><path d="M12 17V9h5V5h17v5h5v12h-4V15h-5V12H19v5h-3v9h-4z" fill="#d7d2c8"/><rect x="18" y="19" width="3" height="3" fill="#242332"/><rect x="28" y="19" width="3" height="3" fill="#242332"/><path d="M10 15q-4 9 2 17M37 15q5 9-1 17" fill="none" stroke="#171b2a" stroke-width="3"/><rect x="8" y="19" width="4" height="10" fill="#171b2a"/><rect x="36" y="19" width="4" height="10" fill="#171b2a"/><rect x="20" y="34" width="8" height="3" fill="${accent}"/></g>`).join('')}</svg>`);
const heroSheet=sheet('#282b3c','#9da2d6');
const katyaSheet=sheet('#6a5360','#d3a9ba');
let player, friend, cursors, keys, interactables=[],chapterText,scene,movePad={},running=false;
class World extends Phaser.Scene{
 constructor(){super('world')}
 preload(){this.load.spritesheet('hero',heroSheet,{frameWidth:48,frameHeight:56});this.load.spritesheet('friend',katyaSheet,{frameWidth:48,frameHeight:56})}
 create(){scene=this;this.drawChapter();this.physics.world.setBounds(35,90,890,410);player=this.physics.add.sprite(state.x,state.y,'hero',0).setDepth(10);player.setCollideWorldBounds(true);player.body.setSize(22,28).setOffset(13,22);friend=this.add.sprite(0,0,'friend',0).setDepth(9).setVisible(false);
 this.anims.create({key:'hero-walk',frames:this.anims.generateFrameNumbers('hero',{start:0,end:3}),frameRate:8,repeat:-1});this.anims.create({key:'katya-idle',frames:this.anims.generateFrameNumbers('friend',{start:0,end:3}),frameRate:3,repeat:-1});
 keys=this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SHIFT,E,ESC');this.input.keyboard.on('keydown-E',()=>act());this.input.keyboard.on('keydown-ESC',()=>panel('ПАУЗА','BETWEEN MEMORIES\n\nНажми ×, чтобы продолжить.'));
 this.add.text(480,91,chapters[state.chapter].name,{fontFamily:'monospace',fontSize:'12px',color:'#f1e8e4',letterSpacing:4,stroke:'#101522',strokeThickness:4}).setOrigin(.5).setDepth(20);
 this.makeObjects();this.questLabel=this.add.text(18,112,chapters[state.chapter].goal,{fontFamily:'monospace',fontSize:'10px',color:'#f0e9e3',backgroundColor:'#101522aa',padding:{x:9,y:7},wordWrap:{width:270}}).setDepth(30).setAlpha(.88);if(!state.flags['intro'+state.chapter]){state.flags['intro'+state.chapter]=true;say([['ТЫ',chapters[state.chapter].lines[0]],['ТЫ',chapters[state.chapter].lines[1]]])}
 this.time.addEvent({delay:5000,loop:true,callback:()=>persist()});
 }
 drawChapter(){
  const c=chapters[state.chapter];this.add.rectangle(480,270,960,540,c.sky);
  // layered distant scenery
  for(let i=0;i<18;i++){let x=i*58-20,h=70+(i*37%100);this.add.rectangle(x,260-h/2,45,h,Phaser.Display.Color.HexStringToColor(c.floor).darken(18).color).setAlpha(.8)}
  this.add.rectangle(480,430,960,220,c.floor);
  for(let i=0;i<20;i++){let x=i*51+10;this.add.rectangle(x,430+(i%3)*15,2,200,0xffffff).setAlpha(.035)}
  // chapter-specific landmark
  const n=state.chapter;
  if(n===0){this.add.rectangle(205,300,190,115,0x59657a).setStrokeStyle(6,0xaaa9b7);this.add.rectangle(205,300,178,103,0x26374a);this.add.rectangle(690,280,230,12,0x806a70);this.add.rectangle(700,300,12,50,0x594e5b);this.add.rectangle(580,360,260,15,0x8c7371)}
  if(n===1){this.add.rectangle(480,290,300,10,0x8b7b68);this.add.circle(350,370,42,0x9b6b64);this.add.circle(610,365,45,0x9b6b64);this.add.rectangle(480,370,8,90,0x6a6274);this.add.rectangle(480,325,260,7,0xb7a58d)}
  if(n===2){this.add.rectangle(480,275,480,230,0x725b61);this.add.rectangle(480,285,440,185,0x2a2a3c);for(let i=0;i<5;i++)this.add.rectangle(320+i*80,250,42,50,[0x9d7775,0x7d91a2,0xc0a77c][i%3])}
  if(n===3){for(let i=0;i<55;i++){let x=(i*173)%930+15,y=140+(i*71)%280;this.add.circle(x,y,1+(i%3),0xf3d79a).setAlpha(.7)}this.add.rectangle(480,335,500,8,0x6b7896)}
  if(n===4){for(let i=0;i<5;i++){let x=160+i*160;this.add.rectangle(x,300,8,150,0x6b627b);this.add.circle(x,225,18,0xe6b8dc).setAlpha(.7)}}
  if(n===5){for(let i=0;i<9;i++){this.add.circle(90+i*100,180+(i%3)*75,20,0x5ab8c6).setAlpha(.18);this.add.circle(90+i*100,180+(i%3)*75,5,0x9cecf1)}}
  if(n===6){this.add.rectangle(480,245,700,140,0x272b37);for(let i=0;i<7;i++)this.add.rectangle(170+i*100,245,5,150,0x8e7c72);this.add.rectangle(480,320,660,12,0x9c8b83)}
  if(n===7){for(let i=0;i<9;i++){this.add.circle(100+i*95,200+(i%2)*70,18,0xf2d9b8).setAlpha(.65)}this.add.rectangle(480,355,700,9,0xc1b4ce)}
  if(n===8){this.add.rectangle(480,270,300,220,0x62677a).setStrokeStyle(8,0xd7c5ad);this.add.rectangle(480,270,250,175,0x9a9bb0);this.add.circle(480,230,30,0xf2d9b8).setAlpha(.55)}
  this.add.rectangle(480,492,960,96,0x080b14).setAlpha(.18);
  // foreground silhouettes, lamps and handcrafted scene dressing
  for(let i=0;i<7;i++){let x=75+i*135;this.add.rectangle(x,408,4,48,0x111522).setAlpha(.55);this.add.circle(x,382,12,c.accent).setAlpha(.12)}
  if(n===0){this.add.rectangle(205,300,150,78,0x192333).setAlpha(.35);this.add.rectangle(205,300,3,103,0x9ca6b7).setAlpha(.6);this.add.rectangle(690,280,190,5,0xc0a1a1);this.add.rectangle(650,300,4,35,0x4c4655);this.add.circle(580,335,12,0xd4b68c).setAlpha(.35)}
  if(n===1){for(let i=0;i<6;i++){this.add.rectangle(110+i*145,455,65,5,0x9b8b79).setAlpha(.55)}this.add.rectangle(480,180,4,70,0x1b2532);this.add.circle(480,145,28,0xf2c98b).setAlpha(.12)}
  if(n===2){this.add.rectangle(480,165,440,12,0x332a36);for(let i=0;i<6;i++){this.add.rectangle(300+i*70,345,8,90,0x2a2330);this.add.circle(300+i*70,300,5,0xf5dca8).setAlpha(.5)}}
  if(n===5){for(let i=0;i<18;i++){let bx=(i*83)%920+20,by=170+(i*47)%260;this.add.ellipse(bx,by,18,8,0x8be2e8).setAlpha(.13)}}
  if(n===6){this.add.rectangle(480,180,600,4,0xb6a28e).setAlpha(.4);for(let i=0;i<5;i++){this.add.rectangle(210+i*135,240,3,95,0xb6a28e).setAlpha(.25)}}
  // ambient dust
  for(let i=0;i<35;i++){let p=this.add.circle((i*97)%960,(i*53)%500,1,0xffffff).setAlpha(.12);this.tweens.add({targets:p,y:p.y-20,alpha:0,duration:3500+(i%5)*500,repeat:-1,yoyo:true})}
 }
 makeObjects(){
  interactables=[];let n=state.chapter, count=n===0?3:3;
  for(let i=0;i<count;i++){let x=[250,480,710][i],y=[350,280,380][i];if(n===0){x=[290,610,720][i];y=[350,300,405][i]}
   let collected=state.found.includes(`Глава ${n+1}: ${chapters[n].items[i%chapters[n].items.length]}`);
   let obj=this.add.container(x,y);let glow=this.add.circle(0,0,24,0xb5b8ff,.12);let gem=this.add.rectangle(0,0,14,18,chapters[n].accent).setStrokeStyle(2,0xffffff,.8);let shine=this.add.circle(-4,-6,3,0xffffff);obj.add([glow,gem,shine]);obj.setDepth(5);obj.setAlpha(collected ? 0.25 : 1);
   this.tweens.add({targets:obj,y:y-5,duration:1000+i*160,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
   interactables.push({obj,x,y,index:i,collected});
  }
  // Katya appears in later chapters and can be approached
  if(n>=1){friend.setPosition(820,365).setVisible(true).play('katya-idle');interactables.push({obj:friend,x:820,y:365,index:99,friend:true,collected:false})}
 }
 update(){
  if(!document.querySelector('#dialogue').classList.contains('hide')||!document.querySelector('#overlay').classList.contains('hide')){player.setVelocity(0);return}
  let dx=0,dy=0;if(keys.A.isDown||keys.LEFT.isDown||movePad.left)dx--;if(keys.D.isDown||keys.RIGHT.isDown||movePad.right)dx++;if(keys.W.isDown||keys.UP.isDown||movePad.up)dy--;if(keys.S.isDown||keys.DOWN.isDown||movePad.down)dy++;
  let l=Math.hypot(dx,dy)||1;let speed=(keys.SHIFT.isDown||running)?190:120;player.setVelocity(dx/l*speed,dy/l*speed);if(dx){player.setFlipX(dx<0);player.play('hero-walk',true)}else player.anims.stop();
  let nearest=null,dist=65;interactables.forEach(o=>{let d=Phaser.Math.Distance.Between(player.x,player.y,o.x,o.y);if(d<dist){dist=d;nearest=o}});
  this.nearest=nearest;let done=state.found.filter(x=>x.startsWith(`Глава ${state.chapter+1}:`)).length;this.questLabel.setText(chapters[state.chapter].goal+`  [${done}/3]`);document.querySelector('#footer').textContent=nearest?'E — ВЗАИМОДЕЙСТВОВАТЬ · '+(nearest.friend?'КАТЯ':chapters[state.chapter].items[nearest.index%chapters[state.chapter].items.length]):'WASD / СТРЕЛКИ — ДВИЖЕНИЕ · SHIFT — БЕГ · E — ДЕЙСТВИЕ · ESC — МЕНЮ';
 }
}
function act(){
 if(!scene?.nearest)return;let o=scene.nearest,n=state.chapter;
 if(o.friend){say([['КАТЯ','Ты опять нашёл способ заблудиться в собственных воспоминаниях?'],['ТЫ','Я называю это исследованием территории. Звучит солиднее.'],['КАТЯ','Тогда исследователь, пойдём. Кажется, здесь есть кое-что важное.']]);return}
 if(n===4 && o.index===2 && !state.flags.parkPuzzle){runParkPuzzle();return}
 let name=`Глава ${n+1}: ${chapters[n].items[o.index%chapters[n].items.length]}`;
 if(!state.found.includes(name)){state.found.push(name);o.collected=true;o.obj.setAlpha(.2);toast('ВОСПОМИНАНИЕ СОХРАНЕНО ✧');persist();
  if(state.found.filter(x=>x.startsWith(`Глава ${n+1}:`)).length>=3 && !state.flags['complete'+n]){state.flags['complete'+n]=true;persist();say([['ТЫ',chapters[n].lines[2]],['СИСТЕМА','Глава завершена. Путь открыт.']]);setTimeout(()=>{if(state.chapter===n)advance()},1800)}
  else say([['ТЫ',`Ты нашёл: ${chapters[n].items[o.index%chapters[n].items.length]}.`],['ДНЕВНИК','Новая запись добавлена в дневник.']]);
 }else say([['ТЫ','Это воспоминание уже со мной.']]);
}
function runParkPuzzle(){
 const body=document.querySelector('#ovbody');document.querySelector('#ovtitle').textContent='ЗАГАДКА ФОНАРЕЙ';
 body.innerHTML='<p>Три фонаря вспыхивают в определённом порядке. Повтори последовательность: <b>2 → 1 → 3</b>.</p><div id="lanterns" style="display:flex;gap:12px;margin:18px 0"><button data-l="1">✦ 1</button><button data-l="2">✦ 2</button><button data-l="3">✦ 3</button></div><p id="puzzle-status">Нажми на фонари по порядку.</p>';
 document.querySelector('#overlay').classList.remove('hide');let seq=[2,1,3],at=0;
 body.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{let v=Number(b.dataset.l);if(v===seq[at]){at++;b.style.background='#6a6ca8';if(at===3){state.flags.parkPuzzle=true;document.querySelector('#puzzle-status').textContent='Все фонари зажглись. Секрет открыт!';toast('ГОЛОВОЛОМКА РЕШЕНА ✧');setTimeout(()=>{closePanel();let target=scene.nearest;let name='Глава 5: Ключ от павильона';if(!state.found.includes(name))state.found.push(name);if(target){target.collected=true;target.obj.setAlpha(.2)}persist();say([['ТЫ','Порядок был не случайным. Фонари показывали дорогу к воспоминанию.']]);if(state.found.filter(x=>x.startsWith('Глава 5:')).length>=3&&!state.flags.complete4){state.flags.complete4=true;setTimeout(()=>advance(),1500)}},900)}}else{at=0;body.querySelector('#puzzle-status').textContent='Не тот порядок. Попробуй ещё раз: 2 → 1 → 3.';body.querySelectorAll('[data-l]').forEach(x=>x.style.background='')}})
}
function advance(){if(state.chapter>=8){panel('BETWEEN MEMORIES — THE END','Ты прошёл девять глав. Но история не заканчивается титрами.\n\nВсе найденные воспоминания сохранены. Спасибо, что был здесь.\n\nМожно продолжить исследование или начать заново через очистку сохранения в меню браузера.');return}
 state.chapter++;state.x=480;state.y=380;persist();scene.scene.restart();toast('ГЛАВА '+(state.chapter+1));}
function makeMinigame(kind){
 if(kind===0)panel('МУЗЫКАЛЬНЫЙ РИТМ','Нажимай E пять раз в такт. Эта мини-игра откроется у сияющего предмета в главе 4.');
}
const config={type:Phaser.AUTO,parent:'game',width:W,height:H,pixelArt:true,roundPixels:true,backgroundColor:'#111522',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{debug:false}},scene:[World]};
const game=new Phaser.Game(config);
game.events.once('ready',()=>{});
// Input helper: mobile controls
document.querySelectorAll('[data-key]').forEach(b=>{let k=b.dataset.key;let on=e=>{e.preventDefault();movePad[k]=true},off=e=>{e.preventDefault();movePad[k]=false};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off)});
document.querySelector('#run').onpointerdown=()=>running=true;document.querySelector('#run').onpointerup=()=>running=false;document.querySelector('#run').onpointerleave=()=>running=false;document.querySelector('#act').onclick=act;
window.addEventListener('beforeunload',persist);
