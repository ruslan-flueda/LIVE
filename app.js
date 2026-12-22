'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const phone=matchMedia("(max-width:760px)");
const photo = id => 'assets/' + id + '.webp';
const events = [
  ['Noize MC',2450,'24 февраля'],['Хаски',2457,'14 марта'],['Akon','akon','8 марта']
];
const artists = [
  ['Масло чёрного тмина',2834],['Манижа',2838],['Shortparis',2842],
  ['Sutra',2846],['Лил Кавказ',2850],['Саша де Буряк',2854]
];
// Один массив на колонку, сверху вниз. Имена файлов в archive — ID видео на YouTube.
const archive = [
  [['Rammstein',2652],['Молчат Дома','archive/DHbn44-Bg4o'],['Kendrick Lamar','archive/KDorKy-13ak']],
  [['Sabinē','archive/9D-NU-VUT1A'],['Сироткин',2657],['Coldplay','archive/GK6Hwl3WShg']],
  [['Баста','archive/AmGL-MMCx_8'],['Bring Me The Horizon','archive/OGc9W-_C9u0'],['Монеточка',2664]],
  [['Dua Lipa','archive/3DcoC8p9az8'],['Дайте танк (!)','archive/Y2v5eyJfKbw'],['Gorillaz',2655]],
  [['кис-кис','archive/CTNMl_YLWFk'],['Масло чёрного тмина','archive/rkxFl02cPBg'],['Fred again..','archive/4iQmPv_dTI0']],
  [['Billie Eilish','archive/iLXkFZJ3C8w'],['Хаски',2656],['Travis Scott','archive/FDD1krr9bZ8']],
  [['Miyagi и Эндшпиль','archive/e4NtYlwaz48'],['Radiohead','archive/sWqDIZxO-nU'],['Макс Корж',2663]],
  [['Linkin Park','archive/9PSo4PjbDbs'],['Shortparis','archive/_jHygyX8eZQ'],['Florence + the Machine','archive/mMTuXnLiZ2k']],
  [['Ваня Дмитриенко',2665],['Arctic Monkeys','archive/8O_A59PIMt8'],['ЛСП','archive/YsHDkpqRZUc']],
  [['Woodkid','archive/EPKkjUpwwGY'],['OG Buda',2658],['Cream Soda','archive/eW6e36UChMk']],
  [['Jungle','archive/lS0WBxL6tUk'],['Земфира','archive/4xLOJ4N2GOM'],['Noize MC',2654]],
  [['Twenty One Pilots',2653],['ATL','archive/VWVfZF0C5ck'],['Beyoncé и Jay-Z','archive/xDIVUq1vmRs']],
  [['Кино',2662],['Mac DeMarco','archive/sAZJbZc8Xaw'],['Oxxxymiron','archive/pPe_jQtqCs0']],
  [['Пошлая Молли','archive/iapTZdtgEb4'],['Концертный зал',2660],['Paramore','archive/GcTh0qZ0jWs']],
  [['The Prodigy','archive/9-oqqgwYoSM'],['Lana Del Rey','archive/rLCPmF-uxb4'],['Metallica','archive/rt0DC7PFmMs']],
  [['Tame Impala','archive/CnAslAITSD8'],['The Cure','archive/5YJ2H-5a09E'],['Буерак','archive/fSZbcl8CS9U']]
];
const questions = [
  ['Сколько стоит билет на онлайн-концерт?','Есть бесплатные эфиры. Стоимость платных концертов зависит от программы и артиста.'],
  ['Можно ли смотреть концерт вдвоём по одному билету?','Да, вы можете смотреть вместе на одном экране. Для подключения со второго устройства проверьте условия трансляции.'],
  ['Смогу ли я пересмотреть концерт после его окончания?','Это зависит от артиста. Информация о доступности записи будет указана на странице концерта.'],
  ['Что будет, если я опоздаю на концерт?','Ты сможешь присоединиться к прямому эфиру. Если доступна перемотка, вернись к пропущенному моменту.'],
  ['Что делать, если во время концерта пропадёт интернет?','Восстанови подключение и снова открой трансляцию. Если связь нестабильна, попробуй снизить качество видео.'],
  ['Можно ли вернуть билет, если планы изменились?','Условия возврата зависят от организатора. Проверь их перед покупкой билета.']
];
const dialog = $('dialog'), content = $('.content');
function show(title,description=''){
  content.innerHTML='<h2>'+title+'</h2>';
  if(description) content.insertAdjacentHTML('beforeend','<p>'+description+'</p>');
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target.closest('a'))dialog.close()};
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
function card([name,id,date]){
  const item=document.createElement('article');
  item.className='card';
  item.innerHTML='<div><img src="'+photo(id)+'" alt="" loading="lazy"></div>'+name+(date?'<small>'+date+'</small>':'');
  return item;
}
events.forEach(item=>$('#posters').append(card(item)));
artists.forEach(item=>$('#portraits').append(card(item)));
// Непрерывная внутренняя поверхность цилиндра. Маска задаёт дуги из макета.
const wall=$('.wall');
const isFrozen=()=>document.documentElement.classList.contains('live-frozen');
const columnCount=archive.length;
const columns=archive.map(previews=>{
  const column=document.createElement('div');
  column.className='reel';
  for(const [artist,id] of previews){
    const image=new Image();
    image.alt=artist;image.decoding='async';image.draggable=false;
    image.fetchPriority='low';
    image.dataset.src=photo(id);
    column.append(image);
  }
  wall.append(column);
  return column;
});
let phase=0,previousFrame=0,ringRAF=0,ringVisible=false;
function renderRing(){
  const stride=phone.matches?49.7:24.65;
  const radius=stride/(2*Math.tan(Math.PI/columnCount));
  columns.forEach((column,index)=>{
    const angle=(index-1.5-phase)*360/columnCount;
    const front=Math.cos(angle*Math.PI/180)>.2;
    column.hidden=!front;
    if(front)column.style.transform='translateY(-50%) translateZ('+radius+'vw) rotateY('+(-angle)+'deg) translateZ('+(-radius)+'vw)';
  });
}
function spin(now){
  if(previousFrame)phase=(phase+Math.min(64,now-previousFrame)/6700)%columnCount;
  previousFrame=now;
  renderRing();
  ringRAF=requestAnimationFrame(spin);
}
function ringState(){
  cancelAnimationFrame(ringRAF);previousFrame=0;
  renderRing();
  if(ringVisible&&!document.hidden&&!isFrozen()&&!reduced.matches&&!dialog.open)
    ringRAF=requestAnimationFrame(spin);
}
new IntersectionObserver(([entry])=>{ringVisible=entry.isIntersecting;ringState()}).observe(wall);
addEventListener('resize',renderRing);
renderRing();

// Каждый ответ раскрывается через анимацию CSS Grid, в том числе при быстром переключении.
questions.forEach(([q,a],i)=>{
  const item=document.createElement('div');
  item.className='faq-item';
  item.innerHTML='<button class="question" type="button" aria-expanded="false" aria-controls="answer-'+i+'">'+q+'</button>'+
    '<div class="answer" id="answer-'+i+'" aria-hidden="true"><div><p>'+a+'</p></div></div>';
  const trigger=item.firstElementChild;
  trigger.onclick=()=>{
    const open=!item.classList.contains('open');
    all('.faq-item').forEach(other=>{
      const active=other===item&&open;
      other.classList.toggle('open',active);
      other.firstElementChild.setAttribute('aria-expanded',String(active));
      other.lastElementChild.setAttribute('aria-hidden',String(!active));
    });
  };
  $('#faq').append(item);
});

// На соседних слайдах видны обложки, играет только центральный фрагмент.
const carousel=$('#behind'),strip=$('.slides'),slides=all('.slides video');
const marking=()=>document.documentElement.classList.contains('live-marking');
const previewStarts=slides.map(video=>Number(video.dataset.start));
let fullClip=false;
const wrap=(value,length)=>((value%length)+length)%length;
let position=0,selected=0,animationId=0,drag=null,stopped=reduced.matches;
let onScreen=false,trackpadAt=-Infinity;
// Для двух материалов слева и справа нужен один и тот же сосед.
// Дальнюю копию рисуем постером, не создавая ещё один видеоплеер.
const mirrors=slides.map(video=>{
  const poster=new Image();
  poster.alt='';poster.draggable=false;poster.src=video.poster;
  poster.setAttribute('aria-hidden','true');
  strip.append(poster);
  return poster;
});
function placeClip(node,x){
  const distance=Math.abs(x);
  node.hidden=distance>1.4;
  if(node.hidden)return;
  const gap=phone.matches?87:69;
  const strength=Math.min(1,distance);
  node.style.transform='translateX('+(x*gap)+'vw) rotateY('+(-x*16)+'deg) scale('+(1-.07*strength)+')';
  node.style.opacity=String(1-.55*strength);
  node.style.zIndex=String(5-Math.round(distance*2));
}
function drawSlides(){
  slides.forEach((video,i)=>{
    const x=wrap(i-position+1,2)-1;
    placeClip(video,x);
    placeClip(mirrors[i],x<0?x+2:x-2);
  });
}
function canPlayClip(){
  return !stopped&&!drag&&!marking()&&!isFrozen()&&onScreen&&!document.hidden&&!dialog.open;
}
function syncClips(){
  const active=slides[selected];
  slides.forEach((video,i)=>{
    video.setAttribute('aria-hidden',String(i!==selected));
    if(i!==selected)video.pause();
  });
  if(!canPlayClip()){active.pause();return}
  if(!fullClip&&active.currentTime<previewStarts[selected]-.05)active.currentTime=previewStarts[selected];
  if(!active.paused)return;
  active.play().catch(err=>{
    if(err.name==='AbortError'||active!==slides[selected]||!canPlayClip())return;
    stopped=true;
    syncClips();
  });
}
function toggleClip(){
  if(!fullClip){
    fullClip=true;
    stopped=false;
    slides[selected].currentTime=0;
  }else stopped=!stopped;
  syncClips();
}
function moveSlide(next){
  if(isFrozen())return;
  cancelAnimationFrame(animationId);
  const previous=selected;
  // Переносим обе координаты на один период при переходе через край.
  selected=wrap(next,slides.length);
  position+=selected-next;
  if(previous!==selected){
    fullClip=false;
    if(reduced.matches)stopped=true;
    if(slides[selected].readyState)slides[selected].currentTime=previewStarts[selected];
  }
  const from=position;
  const delta=selected-from;
  const start=performance.now();
  function frame(now){
    const t=reduced.matches?1:clampSlide((now-start)/650,0,1);
    position=from+delta*(1-Math.pow(1-t,4));
    if(t===1)position=selected;
    drawSlides();
    if(t<1)animationId=requestAnimationFrame(frame);
    else slides.forEach((video,i)=>{
      if(i!==selected&&video.readyState)video.currentTime=previewStarts[i];
    });
  }
  frame(start);syncClips();
}
const clampSlide=(v,min,max)=>Math.max(min,Math.min(v,max));
slides.forEach((video,i)=>{
  video.addEventListener('timeupdate',()=>{
    if(i===selected&&!fullClip&&canPlayClip()&&video.currentTime>=previewStarts[i]+6)moveSlide(i+1);
  });
  video.addEventListener('ended',()=>{
    if(i===selected&&canPlayClip())moveSlide(i+1);
  });
});
carousel.addEventListener('keydown',e=>{
  if(e.key===' '&&e.target===carousel){e.preventDefault();toggleClip();return}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();moveSlide(selected+(e.key==='ArrowRight'?1:-1));
  }
});
new MutationObserver(syncClips).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
strip.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||marking()||isFrozen())return;
  cancelAnimationFrame(animationId);
  drag={id:e.pointerId,x:e.clientX,from:position,at:e.timeStamp,width:slides[0].offsetWidth||innerWidth*.64};
  strip.setPointerCapture(e.pointerId);
  strip.classList.add('dragging');syncClips();
});
strip.addEventListener('pointermove',e=>{
  if(e.pointerId!==drag?.id)return;
  position=drag.from+clampSlide((drag.x-e.clientX)/drag.width,-1.1,1.1);drawSlides();
});
function drop(e){
  if(e.pointerId!==drag?.id)return;
  const distance=drag.x-e.clientX;
  const changed=e.type==='pointerup'&&(Math.abs(distance)>drag.width*.14||(Math.abs(distance)>25&&e.timeStamp-drag.at<350));
  let next=changed?Math.round(drag.from)+Math.sign(distance):Math.round(position);
  if(e.type==='pointerup'&&Math.abs(distance)<6){
    const bounds=slides[selected].getBoundingClientRect();
    if(e.clientX<bounds.left)next=selected-1;
    else if(e.clientX>bounds.right)next=selected+1;
    else {next=selected;toggleClip()}
  }
  drag=null;strip.classList.remove('dragging');moveSlide(next);
}
['pointerup','pointercancel','lostpointercapture'].forEach(type=>strip.addEventListener(type,drop));
strip.addEventListener('wheel',e=>{
  if(drag||marking()||isFrozen()||e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
  e.preventDefault();
  if(Math.abs(e.deltaX)>4&&e.timeStamp-trackpadAt>620){
    trackpadAt=e.timeStamp;moveSlide(selected+Math.sign(e.deltaX));
  }
},{passive:false});
new IntersectionObserver(([entry])=>{onScreen=entry.intersectionRatio>=.15;syncClips()},{threshold:.15}).observe(carousel);
const meeting=$('.call video');
let meetingVisible=false;
function syncMeeting(){
  if(!meetingVisible||document.hidden||dialog.open||isFrozen()||reduced.matches){
    if(!meeting.paused)meeting.pause();
    return;
  }
  if(meeting.paused)meeting.play().catch(()=>{ /* Остаётся статичная обложка. */ });
}
new IntersectionObserver(([entry])=>{
  meetingVisible=entry.intersectionRatio>=.15;
  syncMeeting();
},{threshold:.15}).observe(meeting);
function mediaState(){
  syncMeeting();
  ringState();
  if(isFrozen())cancelAnimationFrame(animationId);
  else if(!drag&&position!==selected)moveSlide(selected);
  syncClips();
}
new MutationObserver(mediaState).observe(dialog,{attributes:true,attributeFilter:['open']});
document.addEventListener('live-review-freeze',mediaState);
document.addEventListener('visibilitychange',mediaState);
reduced.addEventListener('change',()=>{stopped=reduced.matches;mediaState()});
addEventListener('resize',drawSlides);
phone.addEventListener('change',()=>{drawSlides();renderRing();requestRefresh()});
drawSlides();syncClips();

$('#privacy').onclick=()=>show('Конфиденциальность','Этот прототип работает локально. Сообщения из демочата остаются на устройстве до перезагрузки страницы. Регистрация и платежи не подключены.');
const menu=$('#menu'),nav=$('#nav');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.hidden=!open;
}
menu.onclick=()=>toggleMenu(nav.hidden);
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){toggleMenu(false);menu.focus()}});
const preview=$('#preview');
(()=>{
  const video=$('#concert'),sound=$('#sound'),player=$('.player');
  const feed=$('#comments'),fx=$('.hero-fx');
  // First frame of each concert in the 30 fps master.
  const scenes=[
    [0,'Хаски', ['flame','bolt','flame','love'], .59, [
      'Хаскиии','вы видите эту маску?','мне уже страшно ахах','свет в такт 🔥',
      'как он в ней читает','этот флоу ни с чем не спутать','Дима 🖤','в наушниках вообще жесть']],
    [209,'Cream Soda', ['spark','love','bolt','spark'], .49, [
      'ООО КРЕМ СОДА','добавьте баса','я уже встала с дивана','вот это свет',
      'а будет «Плачу на техно»?','у меня кухня теперь клуб','кто тоже танцует?','соседи тоже уже']],
    [412,'Сироткин', ['love','note','spark','love'], .81, [
      'Сироткин ❤️','ребят тише','как же я люблю этот звук','ударные слышно так близко',
      'Серёжа 🥹','этот тёплый свет…','весь зал поёт','можно я тут останусь']],
    [634,'Linkin Park', ['bolt','flame','bolt','flame'], .43, [
      'LINKIN PARK','Майк 🔥','врубаю погромче','я снова в 2007',
      'слышите зал??','ЭМИЛИ','как она к ним вышла 😭','голос сорвал дома']],
    [899,'Noize MC', ['bolt','note','flame','bolt'], .56, [
      'ВАНЯЯЯ','Noize MC 🤘','вот он с гитарой','что за жилет ахаха',
      'техника безопасности','как он успевает дышать','гитару погромче!','ну какой же он']],
    [1155,'Boiler Room · Узбекистан', ['spark','bolt','flame','spark'], .46, [
      'Boiler Room 🇺🇿','салом из Ташкента','кто знает трек?','мне нужен весь сет',
      'ОПА','девушка слева это я','как он по пэдам лупит','таймкод сохранил']],
    [1413,'Mac DeMarco', ['love','note','love','spark'], .85, [
      'Mac DeMarco 🫶','мак в своей кепке','ну всё, я растаяла','как будто поёт на кухне',
      'этот голос…','жду Chamber of Reflection','где моя гитара','ещё одну 🙏']]
  ];
  const users=['tim','anya','stereo','misha','taund_7','trapkid','sanya_808','k1ra.wav','dasha','aziz','mira','nikita'];
  const particles=Array.from({length:4},()=>{
    const el=document.createElement('div'),icon=new Image();
    icon.alt='';el.append(icon);fx.append(el);
    return {el,icon};
  });
  let lastScene=-1,lastLine=-1;
  function render(time){
    const frame=Math.floor(time*30+.001);
    let scene=0;
    while(scene+1<scenes.length&&frame>=scenes[scene+1][0])scene++;
    const [start,,icons,period,lines]=scenes[scene];
    const age=Math.max(0,time-start/30);
    const line=Math.min(lines.length-4,Math.max(0,Math.floor(age/1.45)));
    if(scene!==lastScene||line!==lastLine){
      if(scene!==lastScene||line!==lastLine+1)feed.replaceChildren();
      else feed.firstElementChild.remove();
      for(let i=line+feed.children.length;i<line+4;i++){
        const p=document.createElement('p'),name=document.createElement('span');
        name.textContent=users[(scene*5+i)%users.length]+': ';
        p.append(name,lines[i]);feed.append(p);
      }
      lastScene=scene;lastLine=line;
    }
    // Position each icon from media time so buffering and looping need no timers.
    const beat=reduced.matches ? .25 : age/period+.25;
    particles.forEach(({el,icon},i)=>{
      const progress=(beat+i)%4/4;
      const kind=icons[(Math.floor((beat+i)/4)+i)%4];
      if(icon.dataset.kind!==kind){
        icon.dataset.kind=kind;icon.src='assets/'+kind+'.svg';
      }
      const x=35+[0,113,50,157][i]+Math.sin(progress*6+i)*23;
      const opacity=Math.min(1,progress*7,(1-progress)*4);
      el.style.opacity=opacity;
      el.style.transform='translate('+x+'%,'+(270-progress*345)+'%) rotate('+((progress-.5)*24*(i%2?1:-1))+'deg) scale('+((.88+i*.09)*(.6+.4*opacity))+')';
    });
  }
  let visible=true,paused=reduced.matches,customURL='',raf=0;
  function tick(){
    raf=0;
    if(video.paused||customURL)return;
    render(video.currentTime);
    raf=requestAnimationFrame(tick);
  }
  function soundState(){
    sound.setAttribute('aria-pressed',String(!video.muted));
    sound.setAttribute('aria-label',video.muted?'Включить звук':'Выключить звук');
  }
  // Ease toward the visible fraction, including fast trackpad flicks.
  let fadeFrame=0,lastFade=0;
  function fadeVolume(now){
    fadeFrame=0;
    if(video.muted||video.paused)return;
    const rect=player.getBoundingClientRect();
    const height=Math.min(innerHeight,rect.height);
    const shown=Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top);
    const x=height?Math.max(0,Math.min(1,shown/height)):0;
    const target=visible?x*x*(3-2*x):0;
    const elapsed=Math.max(0,now-lastFade);
    lastFade=now;
    const next=target+(video.volume-target)*Math.exp(-elapsed/75);
    if(Math.abs(next-target)<.002){
      video.volume=target;
      if(!visible)video.pause();
    }else{
      video.volume=next;
      fadeFrame=requestAnimationFrame(fadeVolume);
    }
  }
  function queueFade(){
    if(fadeFrame||video.muted||video.paused)return;
    lastFade=performance.now();
    fadeFrame=requestAnimationFrame(fadeVolume);
  }
  window.addEventListener('scroll',queueFade,{passive:true});
  window.addEventListener('resize',queueFade);
  function playState(){
    const stop=isFrozen()||paused||document.hidden||dialog.open;
    player.classList.toggle('paused',stop||!visible);
    if(stop||(!visible&&video.muted)){video.pause();return}
    if(!visible){queueFade();return}
    video.play().catch(err=>{
      if(err.name==='NotAllowedError'&&!video.muted){
        video.muted=true;soundState();video.play().catch(()=>{});
      }
    });
  }
  video.muted=true;
  soundState();
  sound.onclick=()=>{
    if(video.muted)video.volume=0;
    paused=false;video.muted=!video.muted;soundState();playState();
    queueFade();
  };
  video.onvolumechange=()=>{
    if(sound.getAttribute('aria-pressed')!==String(!video.muted))soundState();
  };
  video.onplaying=()=>{
    video.classList.add('ready');
    queueFade();
    if(!raf)tick();
  };
  video.onseeked=()=>{if(!customURL)render(video.currentTime)};
  video.onerror=()=>{
    video.classList.remove('ready');
    video.muted=true;soundState();
    if(customURL)show('Не получилось открыть ролик','Попробуй MP4 с видеокодеком H.264.');
  };
  player.ondragover=e=>{e.preventDefault();player.classList.add('over')};
  player.ondragleave=()=>player.classList.remove('over');
  player.ondrop=e=>{
    e.preventDefault();player.classList.remove('over');
    const file=e.dataTransfer.files[0];
    if(!file?.type.startsWith('video/'))return;
    if(customURL)URL.revokeObjectURL(customURL);
    customURL=URL.createObjectURL(file);
    paused=false;video.muted=true;soundState();
    $('.feed').hidden=true;
    video.src=customURL;playState();
  };
  document.addEventListener('visibilitychange',playState);
  document.addEventListener('live-review-freeze',()=>{playState();requestRefresh()});
  new MutationObserver(playState).observe(dialog,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playState()}).observe(player);
  reduced.addEventListener('change',()=>{paused=reduced.matches;playState()});
  render(0);
  if(!video.paused&&video.readyState>=2)video.onplaying();
  playState();
})();
// One playback owner for the feature grid. Desktop runs clockwise, mobile follows scroll.
const featureGrid=$('#features .grid');
const featureOrder=['quality','clips','reactions','chat','cameras'].map(id=>document.getElementById(id));
const featureActive=tile=>tile.classList.contains('current');
const cameraMs=9000;
function installSequence(){
  const cards=featureOrder;
  let active=null,visible=false,running=false,remaining=0,started=0,timer=0,frame=0;
  let preferred=cards.find(el=>'#'+el.id===location.hash);
  const editor=$('#chat input');
  const duration={quality:1600,clips:6500,reactions:2500,chat:3000,cameras:cameraMs};
  let hovered=null;
  function advance(){
    if(!running||phone.matches)return;
    const player=active.querySelector('video');
    if(player&&!player.paused&&!player.ended&&active.id==='clips'&&player.currentTime>0&&player.duration-player.currentTime>.2){
      remaining=1500;arm();return;
    }
    choose(cards[(cards.indexOf(active)+1)%cards.length]);
  }
  function arm(){
    clearTimeout(timer);
    started=performance.now();
    if(running&&!phone.matches&&!(active.id==='chat'&&document.activeElement===editor))
      timer=setTimeout(advance,Math.max(remaining,50));
  }
  function update(){
    const play=!!active&&visible&&!document.hidden&&!dialog.open&&!isFrozen()&&!reduced.matches;
    if(running===play)return;
    running=play;
    if(!play){
      clearTimeout(timer);
      remaining=Math.max(0,remaining-(performance.now()-started));
    }else arm();
    featureGrid.classList.toggle('running',play);
    featureGrid.dispatchEvent(new Event('playback'));
  }
  function choose(tile,force=false){
    if(!tile||active===tile&&!force)return;
    clearTimeout(timer);
    const old=active;
    if(old){
      old.querySelector('video')?.pause();
      old.classList.remove('current');
      old.querySelectorAll('.chat-lines p').forEach(p=>p.getAnimations().forEach(a=>a.finish()));
    }
    active=tile;
    tile.classList.add('current');
    remaining=duration[tile.id];
    const movie=tile.querySelector('video');
    if(movie){
      movie.loop=phone.matches||tile.id==='reactions';
      if(tile.id!=='reactions'&&movie.readyState>0)movie.currentTime=0;
    }
    running=false;
    featureGrid.classList.remove('running');
    featureGrid.dispatchEvent(new Event('playback'));
    update();
  }
  function measure(){
    frame=0;
    const r=featureGrid.getBoundingClientRect();
    visible=Math.min(innerHeight,r.bottom)-Math.max(0,r.top)>Math.min(innerHeight,r.height)*.16;
    if(visible&&!hovered){
      if(phone.matches){
        const distance=card=>{
          const rect=card.getBoundingClientRect();
          return Math.abs((rect.top+rect.bottom-innerHeight)/2);
        };
        const nearest=cards.reduce((a,b)=>distance(a)<=distance(b)?a:b);
        if(!active||distance(nearest)+18<distance(active))choose(nearest);
      }else if(!active)choose(preferred||cards[0]);
    }
    update();
  }
  function queue(){if(!frame)frame=requestAnimationFrame(measure)}
  // Resolve the whole tile, including nested video, SVG and controls.
  function trackMouse(e){
    if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)return;
    if(isFrozen()||marking()||dialog.open)return;
    const card=e.type==='blur'||e.type==='pointercancel'||e.type==='mouseleave'
      ? null : cards.find(tile=>{
          const r=tile.getBoundingClientRect();
          return e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom;
        });
    // Remember the pointer's tile independently of the autoplay position.
    if((card||null)===hovered)return;
    hovered=card||null;
    if(card)choose(card,true);
    if(card||phone.matches)queue();
  }
  for(const type of ['pointerover','pointermove','mousemove','pointercancel'])
    document.addEventListener(type,trackMouse,{capture:true,passive:true});
  document.addEventListener('mouseleave',trackMouse);
  window.addEventListener('blur',trackMouse);
  for(const card of cards){
    const movie=card.querySelector('video');
    if(movie)movie.addEventListener('ended',()=>{if(card===active&&movie.ended)advance()});
  }
  function interact(e){
    if(isFrozen()||marking()||reduced.matches)return;
    const tile=e.target.closest('.tile');
    if(!tile||tile.id==='quality'||(hovered&&hovered!==tile&&e.type==='focusin'))return;
    if(tile!==active)choose(tile);
    else if(tile.id!=='clips'){remaining=duration[tile.id];arm()}
  }
  featureGrid.addEventListener('click',interact,true);
  featureGrid.addEventListener('focusin',interact);
  editor.addEventListener('blur',()=>{if(active?.id==='chat'){remaining=duration.chat;arm()}});
  addEventListener('hashchange',()=>{
    preferred=cards.find(el=>'#'+el.id===location.hash);
    if(preferred&&!phone.matches)choose(preferred);
  });
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue);
  phone.addEventListener('change',()=>{hovered=null;choose(active||cards[0],true);queue()});
  document.addEventListener('visibilitychange',update);
  document.addEventListener('live-review-freeze',update);
  new MutationObserver(update).observe(dialog,{attributes:true,attributeFilter:['open']});
  reduced.addEventListener('change',update);
  measure();
}

function ownsStage(tile){
  return featureActive(tile)&&featureGrid.classList.contains('running');
}
// Keep the clip demo independent of a user-supplied main concert.
(()=>{
  const files=[
    ['assets/moment.mp4','assets/moment.webp'],
    ['assets/moment-mobile.mp4','assets/moment-mobile.webp']
  ];

  function playback(){
    if(!ownsStage(preview.parentElement)){
      preview.pause();
      return;
    }
    preview.play().catch(()=>{});
  }
  function selectFormat(){
    const [url,poster]=files[Number(phone.matches)];
    preview.muted=true;
    preview.poster=poster;
    preview.src=url;
    playback();
  }
  selectFormat();
  phone.addEventListener('change',selectFormat);
  featureGrid.addEventListener('playback',playback);
})();

// The edit uses 30 fps timecode 00:03:24 and 00:07:19.
const cuts=[0,114/30,229/30];
function cameraPose(time,duration){
  const t=time+0.0001;
  const index=t<cuts[1]?0:t<cuts[2]?1:2;
  const age=t-cuts[index], left=(cuts[index+1]||duration)-t;
  const ramp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{const u=ramp(x);return u*u*(3-2*u)};
  const move=ease(1-left/(index===2 ? .94 : .72));
  const arc=Math.sin(move*Math.PI);
  const press=ease(1-left/.115)+1-ease(age/.17);
  const click=ramp(age/.42);
  return {index, row:index+move*(index===2?-2:1),
    x:.66-.24*arc -1.02*ease((age-.4)/.86)*ease((left-.7)/.65),
    y:.66+.12*ease((age-.4)/.86)*ease((left-.7)/.65),
    scale:1-.17*press,button:1-.07*press,hit:1-click,ring:.48+1.04*ease(click)};
}
(()=>{
  const box=$('#cameras'), clip=box.querySelector('video');
  const buttons=all('#cameras button'),hand=box.querySelector('.cam-hand'),pulse=hand.firstElementChild;
  let manual=false,previous=-1,handle=null;
  const accurate='requestVideoFrameCallback' in clip;
  function paint(time){
    const p=cameraPose(time,clip.duration||412/30);
    if(p.index!==previous){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===p.index)));
      previous=p.index;
    }
    const b=buttons[p.index];
    buttons.forEach((el,i)=>el.style.scale=i===p.index?p.button:1);
    hand.style.left=100*p.x+'%';
    hand.style.top=(p.row*(buttons[1].offsetTop-buttons[0].offsetTop)+p.y*b.offsetHeight)+'px';
    hand.style.scale=p.scale;
    pulse.style.opacity=p.hit;
    pulse.style.scale=p.ring;
  }
  function frame(_,data){
    handle=null;
    paint(data?.mediaTime??clip.currentTime);
    if(!clip.paused)schedule();
  }
  function schedule(){
    if(handle===null)handle=accurate?clip.requestVideoFrameCallback(frame):requestAnimationFrame(frame);
  }
  function sync(){
    if(!ownsStage(box)){
      clip.pause();return;
    }
    clip.play().catch(err=>{if(err.name==='NotAllowedError')box.classList.add('manual')});
  }
  clip.muted=true;
  // Scale media time so the filmed cuts and the animated controls stay in sync.
  function setCameraSpeed(){
    if(Number.isFinite(clip.duration)&&clip.duration>0)
      clip.defaultPlaybackRate=clip.playbackRate=clip.duration*1000/cameraMs;
  }
  clip.addEventListener('loadedmetadata',setCameraSpeed);
  setCameraSpeed();
  clip.addEventListener('playing',schedule);
  clip.addEventListener('seeked',()=>paint(clip.currentTime));
  buttons.forEach((b,i)=>b.onclick=()=>{
    if(marking()||isFrozen())return;
    manual=true;box.classList.add('manual');
    clip.currentTime=cuts[i]+.001;paint(cuts[i]);sync();
  });
  clip.addEventListener('timeupdate',()=>{
    if(manual&&clip.currentTime-cuts[previous]>.55){
      manual=false;box.classList.remove('manual');if(reduced.matches)sync();
    }
  });
  featureGrid.addEventListener('playback',sync);
  new ResizeObserver(()=>paint(clip.currentTime)).observe(box);
  paint(0);
})();
// Display the badges and chat demo only while their respective cards are visible.
(()=>{
  const quality=$('.quality'),chat=$('.chat'),list=$('.chat-lines');
  const input=chat.querySelector('input'),send=chat.querySelector('button'),demo=$('.typing-demo');
  const audience=['ещё одну 🙏','вот это бас','весь зал поёт','как же красиво','мурашки','что за трек?','это мой любимый','свет 🔥','хочу на бис','слышу весь зал'];
  const drafts=['Пушечное выступление','Слушаю на повторе','Вот это финал 🔥','Жду ещё одну!'];
  let timer=0,room=0,draft=0,typed=0;

  function append(text){
    const p=document.createElement('p');
    p.textContent=text;
    list.firstElementChild.remove();
    list.append(p);
    if(reduced.matches)return;
    for(const line of list.children){
      line.getAnimations().forEach(a=>a.cancel());
      line.animate([{transform:'translateY('+list.clientHeight/3+'px)',opacity:line===p?0:1},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.18,.75,.22,1)'});
    }
  }
  function next(){
    timer=0;
    if(!canRun())return;
    const letters=Array.from(drafts[draft%drafts.length]);
    if(typed<letters.length){
      demo.textContent=letters.slice(0,++typed).join('');
      if(typed===5)append(audience[room++%audience.length]);
      timer=setTimeout(next,typed===letters.length?180:60+Math.random()*25);
    }else{
      append(demo.textContent);
      demo.textContent='';typed=0;draft++;
      timer=setTimeout(next,1850);
    }
  }
  function canRun(){return ownsStage(chat)&&!input.value&&!chat.contains(document.activeElement)}
  function update(){
    quality.classList.toggle('playing',ownsStage(quality));
    send.disabled=!input.value.trim();
    clearTimeout(timer);
    if(!featureActive(chat)||reduced.matches||input.value||chat.contains(document.activeElement)){
      demo.textContent='';typed=0;
    }
    if(canRun())next();
  }
  featureGrid.addEventListener('playback',update);
  chat.addEventListener('focusin',update);
  chat.addEventListener('focusout',()=>queueMicrotask(update));
  input.addEventListener('input',update);
  chat.onsubmit=e=>{
    e.preventDefault();
    if(!input.value.trim()||marking()||isFrozen())return;
    append(input.value.trim());input.value='';input.blur();update();
  };
})();
// The concert stays quiet between taps. Keep one bounded pool per audience.
(()=>{
  const zone=$('#reactions'),movie=zone.querySelector('video');
  const icons=['assets/love.svg','assets/bolt.svg','assets/flame.svg'];
  const live=new Set();
  let timer,energy=0,last=-Infinity,sequence=0;
  const rand=(min,max)=>min+Math.random()*(max-min);
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  function emit(x,y,ambient,index=0){
    if(live.size>=48){
      const oldest=live.values().next().value;
      oldest.getAnimations().forEach(a=>a.cancel());
      oldest.remove();live.delete(oldest);
    }
    const el=new Image();
    const kind=sequence++%3;
    el.alt='';el.className='burst';el.src=icons[kind];el.draggable=false;
    const size=ambient?rand(10,15):index?rand(8,15):20;
    el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'%';
    live.add(el);zone.append(el);
    const reducedMotion=reduced.matches;
    const peak=ambient ? .78 : 1, drift=rand(-1,1);
    const travel=ambient?rand(38,59):Math.min(y+6,rand(34,66));
    const side=clamp(x+drift*(ambient?12:24+energy*3),9,91)-x;
    const tilt=rand(-18,18),arc=rand(-10,10);
    // Convert horizontal distances to icon widths and vertical distances to tile heights.
    const ratio=zone.clientHeight/Math.max(1,zone.clientWidth);
    const point=(p,scale,opacity)=>{
      const dx=(side*p+arc*Math.sin(p*Math.PI))*100/size;
      const dy=(-travel*p+Math.max(0,15-y)*Math.sin(Math.PI*p))*ratio*100/size;
      return {opacity,transform:'translate('+dx+'%,'+dy+'%) rotate('+(tilt*(p*2-1))+'deg) scale('+scale+')'};
    };
    const frames=reducedMotion?[{opacity:1},{opacity:0}]:[
      {...point(0,.35,0),offset:0},
      {...point(.045,1.12,peak),offset:.10},
      {...point(.16,.97,peak),offset:.21},
      {...point(.47,1,peak*.95),offset:.48},
      {...point(.77,.85,peak*.68),offset:.75},
      {...point(1,.54,0),offset:1}
    ];
    const fx=el.animate(frames,{duration:reducedMotion?260:ambient?rand(2450,3150):rand(1020,1570),delay:index*36,fill:'both'});
    fx.onfinish=fx.oncancel=()=>{el.remove();live.delete(el)};
  }
  function background(){
    if(performance.now()-last>520)emit(rand(64,86),rand(83,94),true);
    timer=setTimeout(background,rand(840,1250));
  }
  function sync(){
    clearTimeout(timer);
    if(!ownsStage(zone)){
      movie.pause();
      if(!isFrozen())for(const el of live)el.getAnimations().forEach(a=>a.cancel());
      return;
    }
    movie.play().catch(()=>{});
    background();
  }
  movie.muted=true;
  zone.addEventListener('click',e=>{
    if(marking()||isFrozen())return;
    if(movie.paused&&ownsStage(zone))movie.play().catch(()=>{});
    const rect=zone.getBoundingClientRect();
    const x=e.detail?(e.clientX-rect.left)*100/rect.width:70;
    const y=e.detail?(e.clientY-rect.top)*100/rect.height:75;
    const now=performance.now();
    energy=Math.min(5,energy*Math.exp(-(now-last)/640)+1);
    last=now;
    const count=reduced.matches?1:2+Math.floor(energy*1.6);
    for(let i=0;i<count;i++)emit(clamp(x,5,95),clamp(y,5,96),false,i);
  });
  featureGrid.addEventListener('playback',sync);
})();
installSequence();
const collage=$('.together');
const collageStage=$('.collage-stage');
const photos=all('.together picture');
// Верхняя пара, затем боковые и нижние фото. На телефоне справа один кадр.
const desktopPhotos=[0,4,1,5,2,3].map(i=>photos[i]);
const mobilePhotos=[0,5,1,2,3].map(i=>photos[i]);
let lastProgress=-1,lastSequence;
function stageCollage(rect){
  const sequence=phone.matches?mobilePhotos:desktopPhotos;
  const hold=Math.max(1,rect.height-collageStage.offsetHeight);
  const progress=Math.min(1,Math.max(0,-rect.top/hold));
  if(progress===lastProgress&&sequence===lastSequence)return;
  lastProgress=progress;
  lastSequence=sequence;
  // Один участок прокрутки на фото, последние 6% — собранный коллаж.
  const step=progress*sequence.length/.94;
  sequence.forEach((photo,i)=>{
    const t=Math.max(0,Math.min(1,step-i));
    photo.style.setProperty('--away',((1-t)**3 * (1+1.5*t)).toFixed(5));
  });
}
collage.classList.add('pinned');
const motion=all('.motion');
const storyMedia=new Map(all('#closer article').map(section=>[section,section.querySelector(':scope > div')]));
function stage(distance,start,end){
  const t=Math.max(0,Math.min(1,(distance-start)/(end-start)));
  return (t*t*(3-2*t)).toFixed(3);
}
let scheduled=false;
function refresh(){
  scheduled=false;
  if(isFrozen())return;
  motion.forEach(section=>{
    if(reduced.matches){
      for(const key of ['--offset','--fold','--artist','--media'])section.style.removeProperty(key);
      return;
    }
    const rect=section.getBoundingClientRect();
    if(section===collage){stageCollage(rect);return}
    const media=storyMedia.get(section);
    if(media){
      const track=section.parentElement.getBoundingClientRect();
      // Разница координат растёт только во время фиксации. Последняя четверть — на чтение.
      const pinned=(rect.top-track.top)/Math.max(1,track.height-rect.height);
      const entry=(innerHeight-rect.top-media.offsetTop)/Math.min(innerHeight,rect.height*1.35);
      section.style.setProperty('--media',stage(entry,0,.4));
      section.style.setProperty('--artist',stage(pinned,.06,.74));
    }
    const offset=Math.min(1,Math.max(-1,(rect.top+rect.height*.5-innerHeight*.5)/innerHeight));
    section.style.setProperty('--offset',offset.toFixed(3));
    section.style.setProperty('--fold',Math.min(1,Math.max(0,offset*1.65)).toFixed(3));
  });
}
function requestRefresh(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh)}}
addEventListener('scroll',requestRefresh,{passive:true});
addEventListener('resize',requestRefresh);
reduced.addEventListener('change',requestRefresh);
refresh();
const stack=$('.stack');
$('#tickets').onpointermove=e=>{
  if(document.documentElement.classList.contains('live-frozen')||reduced.matches||e.pointerType!=='mouse')return;
  const rect=e.currentTarget.getBoundingClientRect();
  stack.style.setProperty('--ry',((e.clientX/innerWidth-.5)*12)+'deg');
  stack.style.setProperty('--rx',((.5-(e.clientY-rect.top)/rect.height)*9)+'deg');
};
$('#tickets').onpointerleave=()=>!document.documentElement.classList.contains('live-frozen')&&stack.removeAttribute('style');
const finale=$('.end');
new IntersectionObserver(([entry])=>finale.classList.toggle('in-view',entry.isIntersecting)).observe(finale);
const reveal=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const item=entry.target;
    reveal.unobserve(item);
    if(!reduced.matches)item.animate([{opacity:0,translate:'0 32px'},{opacity:1,translate:'0 0'}],{duration:760,delay:(Number(item.dataset.order)||0)*65,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  });
},{threshold:.08});
all('.cards .card,.tile,.end>div,.wide h2').forEach(el=>{
  if(el.matches('.card,.tile'))el.dataset.order=phone.matches?0:[...el.parentElement.children].indexOf(el);
  reveal.observe(el);
});

// Прогреваем сами элементы, чтобы плееры использовали тот же буфер при скролле.
(()=>{
  const hero=$('#concert'), cover=$('.heroImage');
  const posters=all('.reel img');
  const movies=all('video:not(#concert)');
  const light=reduced.matches||navigator.connection?.saveData;
  const wait=(node,event,ms)=>new Promise(resolve=>{
    const finish=()=>{
      clearTimeout(timer);
      node.removeEventListener(event,finish);
      node.removeEventListener('error',finish);
      resolve();
    };
    const timer=setTimeout(finish,ms);
    node.addEventListener(event,finish);
    node.addEventListener('error',finish);
  });

  function warmImage(img){
    if(img.dataset.src){
      img.src=img.dataset.src;
      delete img.dataset.src;
    }
    img.loading='eager';
    if(!img.complete)return wait(img,'load',4000);
  }
  function warmVideo(video){
    if(video.preload==='auto'||!video.paused)return;
    video.preload='auto';
    if(video.dataset.start && !video.readyState){
      video.addEventListener('loadedmetadata',()=>{
        if(video.paused&&!video.currentTime&&!(fullClip&&video===slides[selected]))
          video.currentTime=Number(video.dataset.start);
      },{once:true});
    }
    if(video.readyState<3)return wait(video,'canplay',5000);
  }

  // Быстрый скролл и ссылки на секцию обходят фоновую очередь.
  const near=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;
      near.unobserve(target);
      if(target===wall)posters.forEach(warmImage);
      else if(target instanceof HTMLVideoElement)warmVideo(target);
      else warmImage(target);
    }
  },{rootMargin:'100% 0px'});
  near.observe(wall);
  const pictures=all('img[loading="lazy"]');
  pictures.forEach(img=>near.observe(img));
  if(!light)movies.forEach(video=>near.observe(video));

  async function drain(queue,warm){
    while(queue.length){
      if(document.hidden)await wait(document,'visibilitychange',30000);
      if(!document.hidden)await warm(queue.shift());
    }
  }
  async function start(){
    if(!cover.complete&&hero.readyState<2)
      await Promise.race([wait(cover,'load',1100),wait(hero,'loadeddata',1100)]);
    intro.classList.add('done');
    if(light)return;
    if(hero.readyState<3)await wait(hero,'canplay',1800);
    if(document.readyState!=='complete')await wait(window,'load',1200);
    const images=[...pictures,...posters];
    drain(images,warmImage);
    drain(images,warmImage);
    drain(movies,warmVideo);
  }
  start();
})();
