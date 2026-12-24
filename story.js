(()=>{
'use strict';
const el=id=>document.getElementById(id);
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const checker='#checker';
const checkerLink='<a href="'+checker+'">Check a message online '+icon('arrow')+'</a>';
const mark='<img alt="" src="mark.svg">';
const scenes=[
 {src:'door.jpg',time:'08:19',heading:'“I’m calling from your bank.”',line:'Emma answers. A stranger says someone just spent £480 on her card. He knows her name. She nearly believes him.',quote:'BritShield reminder — Never share codes or move money for a caller.',tip:'Knowing your name does not prove who is calling. You can end the call and check for yourself.',phone:'guardian',focus:[50,75],length:13},
 {src:'kitchen.png',time:'08:12',heading:'Seven minutes earlier',line:'Emma was expecting a parcel. A text asked for just £1.49 for redelivery. She entered her card details on a fake website.',quote:'We missed you. Pay £1.49 today to rearrange delivery.',tip:'Use the courier’s usual website or the shop’s app to check deliveries. Leave unexpected payment links alone.',phone:'parcel',focus:[47,78],length:14},
 {src:'caller.jpg',time:'08:20',heading:'The caller wants her to stay on the line.',line:'He sounds helpful. If he keeps Emma talking, she won’t have time to ring her real bank.',quote:'“Stay on the line. I’ll help you stop that payment.”',tip:'Pressure to stay on the call is a warning sign. Hang up. Take your time.',phone:'caller',focus:[73,99],length:12},
 {src:'street.jpg',time:'08:22',heading:'He says “cancel”. The text says “approve”.',line:'The caller wants her security code. Emma reads the text again. The code would approve a £480 payment.',quote:'Your code to approve a £480 payment is ••••••. Never share this code.',tip:'Never read a one-time code to a caller. The highlight in the story is an illustration. Guardian cannot see every message.',phone:'code',focus:[50,78],length:14},
 {src:'cafe.png',time:'08:24',heading:'Emma hangs up and calls her bank.',line:'She keeps the code private. Because she entered her card details, she rings the number on her card straight away.',quote:'Get trusted help — Hang up first.',tip:'If you shared details or sent money, contact your bank immediately using its official app or the number on your card. You don’t have to deal with it alone.',phone:'help',focus:[50,78],length:14}
];
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width: 1000px)');
const quick=el('filmToggle');
quick.parentElement.hidden=false;
const captions=['“I’m calling from your bank.”','It began with a £1.49 parcel text.','He keeps Emma on the line.','He says “cancel”. The text says “approve”.','Emma hangs up and calls her bank.'];
// Keep the controls fixed while captions of different lengths take turns.
el('captionSizer').innerHTML=scenes.map(s=>'<div><h2>'+s.heading+'</h2><p>'+s.line+'</p></div>').join('');
const film=el('film'),base=el('picture'),incoming=el('nextPicture'),tiles=el('tiles'),rim=el('rim');
let i=0,playing=false,timer=null,token=0,remaining=0,until=0,moving=[],playingMotion=[];
const source=s=>'story/'+s.src;
const callTop='<div class="avatar">'+icon('person')+'</div><div class="contact">Unknown caller</div><div class="sub">Call in progress</div>';
const hang='<span class="hang">'+icon('phone')+'</span>';
const phone={
 guardian:callTop+'<div class="prompt"><b>'+mark+'BritShield · Pause</b>Never share codes or move money for a caller.<strong>Get trusted help</strong></div>'+hang,
 parcel:'<div class="figure">08:12</div><div class="message"><b>Parcel service</b>We missed you. Pay <mark>£1.49 today</mark> to rearrange delivery.<span class="proof">parcel.invalid</span></div>',
 caller:callTop+'<div class="message"><b>What he says</b>“<mark>Stay on the line.</mark> I’ll help you stop that payment.”</div>'+hang,
 code:'<div class="figure">08:22</div><div class="message"><b>Bank security</b>Your code to <mark>approve a £480 payment</mark> is ••••••.<span class="proof">Never share this code.</span></div>',
 help:'<img class="endmark" src="mark.svg" alt=""><div class="contact">Trusted help</div><div class="message"><b>BritShield</b><mark>Hang up first.</mark><span class="proof">Contact your bank using the number on your card.</span></div>'
};
const bg=(node,s)=>{node.style.backgroundImage='url("'+source(s)+'")';node.style.setProperty('--focus',s.focus[small.matches?1:0]+'%')};
function clearFx(){
 for(const a of moving)a.cancel();moving=[];playingMotion=[];
 for(const node of [tiles,rim,incoming])node.style.display='none';
 tiles.replaceChildren();
}
function tween(node,frames,duration,delay=0){
 const a=node.animate(frames,{duration,delay,easing:'cubic-bezier(.22,.72,.22,1)',fill:'both'});
 moving.push(a);return a;
}
function reveal(s,previous){
 clearFx();bg(base,s);
 if(reduce.matches||!base.animate)return;
 const screen=el('screen');
 tween(screen,[{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],450);
 const m=screen.querySelector('mark');
 if(m)tween(m,[{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}],680,650);
 let artwork=base;
 if(previous!==null){
  bg(base,scenes[previous]);bg(incoming,s);incoming.style.display='block';artwork=incoming;
  if(s.phone==='caller'){
   // Show a second point of view through square windows, then resolve to a full still.
   tiles.style.display='block';const cols=small.matches?6:9;
   const w=film.offsetWidth,h=film.offsetHeight,size=w/cols;
   for(let x=0;x<cols;x++)for(let y=0;y<Math.ceil(h/size);y++){
    const a=document.createElement('div');a.className='tile';bg(a,s);
    a.style.clipPath='inset('+y*size+'px '+Math.max(0,w-(x+1)*size)+'px '+Math.max(0,h-(y+1)*size)+'px '+x*size+'px)';
    tiles.append(a);tween(a,[{opacity:0},{opacity:1}],290,Math.hypot(x-cols*.57,y-h/size*.3)*70);
   }
   const full=tween(incoming,[{opacity:0},{opacity:1}],210,550);
   full.onfinish=()=>tiles.replaceChildren();
  }else if(s.phone==='code'){
   // Reveal from the illustrated handset, without moving the surrounding page.
   const b=film.getBoundingClientRect(),p=el('handset').getBoundingClientRect();
   const x=p.left+p.width/2-b.left,y=p.top+p.height/2-b.top;
   const max=Math.hypot(Math.max(x,b.width-x),Math.max(y,b.height-y));
   const c='px at '+x+'px '+y+'px)';
   tween(incoming,[{clipPath:'circle(0'+c},{clipPath:'circle('+max+c}],900);
   rim.style.cssText='display:block;left:'+(x-40)+'px;top:'+(y-40)+'px';
   tween(rim,[{transform:'scale(.6)',opacity:.45},{transform:'scale('+max/40+')',opacity:0}],900);
  }else tween(incoming,[{opacity:0},{opacity:1}],650);
 }
 if(s.phone!=='help'){
  const drift=tween(artwork,[{transform:'scale(1)'},{transform:'scale(1.038)'}],playing?s.length*1000:3800,previous===null?0:850);
  playingMotion.push(drift);
 }
}
function snap(){clearFx();bg(base,scenes[i])}
function show(n,announce=true){
 const prev=announce?i:null;i=n;const s=scenes[i];
 el('filmCaption').textContent=captions[i];
 el('time').textContent=s.time;el('title').textContent=s.heading;el('line').textContent=s.line;
 el('zoom').setAttribute('aria-label','Read phone in large text. Example '+(i+1)+' of 5.');
 el('part').textContent=(i+1)+' of '+scenes.length;el('screen').innerHTML=phone[s.phone];
 el('rail').style.width=(i+1)*100/scenes.length+'%';
 el('prev').disabled=i===0;el('next').innerHTML=i===scenes.length-1?'Restart':'Next'+icon('arrow');
 el('next').setAttribute('aria-label',i===scenes.length-1?'Restart story':'Next scene');
 el('prev').setAttribute('aria-label','Previous scene');
 if(announce&&!playing)el('announce').textContent='Scene '+(i+1)+'. '+s.heading+' '+s.line+' '+s.quote;
 reveal(s,prev);
 const keep=++token;
 if(i+1<scenes.length)setTimeout(()=>{if(token===keep&&playing){const a=new Image();a.src=source(scenes[i+1])}},1200);
}
function update(){
 const b=el('run');
 b.innerHTML=playing?icon('pause')+'Pause':icon('play')+(remaining?'Resume':i===scenes.length-1?'Replay':'Play story');
 const label=playing?'Pause':remaining?'Resume':i===scenes.length-1?'Replay':'Play';
 quick.innerHTML=icon(playing?'pause':'play')+label;
 quick.setAttribute('aria-label',label+' story');
}
function pause(){
 if(!playing)return;
 remaining=Math.max(500,until-performance.now());clearTimeout(timer);playing=false;
 for(const a of playingMotion)a.pause();
 update();
}
function schedule(){
 const ms=remaining||scenes[i].length*1000;remaining=0;until=performance.now()+ms;
 timer=setTimeout(()=>{
  if(i===scenes.length-1){pause();remaining=0;snap();update();return}
  show(i+1);schedule();
 },ms);update();
}
function change(n){pause();remaining=0;show(n);update()}
el('next').onclick=()=>change((i+1)%scenes.length);
el('prev').onclick=()=>change(Math.max(0,i-1));
function toggleStory(event){
 if(playing){pause();snap();return}
 const stage=document.querySelector('.stage');
 if(event.currentTarget===el('run')&&small.matches&&innerHeight>stage.offsetHeight+150&&el('line').getBoundingClientRect().bottom>innerHeight){
  stage.scrollIntoView({block:'start',behavior:'instant'});
 }
 playing=true;
 if(!remaining&&i===scenes.length-1)show(0);else if(!remaining)show(i,false);
 else for(const a of playingMotion)a.play();
 schedule();
};
quick.onclick=el('run').onclick=toggleStory;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
document.addEventListener('focusin',e=>{if(playing&&e.target!==el('run')&&e.target!==quick)pause()});
document.addEventListener('keydown',e=>{if(playing&&e.key==='Escape'){pause();snap()}});
window.addEventListener('pagehide',pause);
reduce.addEventListener('change',()=>{pause();snap()});
small.addEventListener('change',snap);
const modal=el('info');
function openPanel(title,html){
 pause();snap();el('modalText').innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;el('close').focus({preventScroll:true});
}
el('close').onclick=()=>modal.close();
el('zoom').onclick=()=>{
 const s=scenes[i];
 openPanel(s.phone==='caller'?'What the caller says':'On Emma’s phone',
  '<p>Fictional example · '+s.time+'</p><blockquote>'+s.quote+'</blockquote><p>'+s.tip+'</p><button id="hintHelp" class="neutral">Get trusted help</button>');
 el('hintHelp').onclick=()=>el('helpBtn').click();
};
el('install').onclick=()=>{
 openPanel('BritShield for Android','<p>The Android app is free for invited testers. You need Android 11 or later. The website checks messages, but it can’t show warnings during calls.</p><button class="primary" id="invited">I have an invitation '+icon('arrow')+'</button>'+checkerLink+'<p>You can use the checker on an iPhone too. No installation or sign-in needed.</p>');
 el('invited').onclick=()=>{
  openPanel('Open your private invitation','<p>On your Android phone, open the link from the organiser you know. During your installation session, choose <b>Install Guardian</b>. Keep Play Protect on. If Android blocks the installation, stop and ask the organiser for help.</p><p>If the link has expired, ask your organiser for a fresh invitation. Never install an app because an unexpected caller asks you to.</p><button class="primary" id="setup">See the setup steps '+icon('arrow')+'</button>');
  el('setup').onclick=showSetup;
 };
};
function showSetup(){
 openPanel('Set up call alerts','<p>Open BritShield and choose <b>Set up call alerts</b>. Come back to the app after each Android prompt.</p><ol><li>Allow notifications for warnings.</li><li>Choose BritShield for caller ID only if you want to replace your current spam screening app.</li><li>Allow phone status so the reminder knows when the call ends.</li><li>Allow display over other apps for the movable panel.</li></ol><p>Look for <b>Call panel on</b>. Speech, trusted contacts, banking and message alerts are optional.</p><p>Test with a trusted helper calling from an unsaved number. Some calls or apps may not show a warning. No warning does not mean a call is safe.</p>');
}
el('setupGuide').onclick=showSetup;
el('helpBtn').onclick=()=>openPanel('Worried about a call?','<p><b>Hang up first.</b> You don’t owe the caller an explanation. Don’t give them a code or move money for them.</p><p>If you shared details or sent money, contact your bank straight away using its official app or the number on your card.</p><p>A caller can fake the number you see. Use a contact you already trust.</p><a href="https://www.takefive-stopfraud.org.uk/impolite/">Read Take Five’s advice '+icon('arrow')+'</a>');
el('read').onclick=el('mobileRead').onclick=()=>openPanel('Emma’s story','<p>A fictional example of how a scam can unfold. The phone screens are illustrations. BritShield does not listen to or transcribe calls.</p>'+scenes.map((s,k)=>'<h3>'+(k+1)+'. '+s.heading+'</h3><p>'+s.line+'</p><blockquote>'+s.quote+'</blockquote><p>'+s.tip+'</p>').join('')+checkerLink);
// A link from a modal should close it before moving to the checker.
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href="#checker"]');
 if(!link)return;
 event.preventDefault();
 pause();
 if(modal.open)modal.close();
 if(location.hash!=='#checker')location.hash='checker';
 const target=el('checker');
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start',behavior:'instant'});
});
function followLink(){
 if(location.hash==='#storyReader')el('read').click();
 if(location.hash==='#help')el('help').open=true;
}
window.addEventListener('hashchange',followLink);
const chapter=/^#scene-([1-5])$/.exec(location.hash);
// Start once on mobile entry. Never move focus or scroll the visitor to the player.
playing=small.matches&&!reduce.matches&&!document.hidden&&['','#top','#story'].includes(location.hash);
show(chapter?Number(chapter[1])-1:0,false);
if(playing)schedule();else update();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting&&playing)pause();
 });
 observer.observe(el('story'));
}
if(chapter&&small.matches)requestAnimationFrame(()=>document.querySelector('.stage').scrollIntoView({block:'start'}));

followLink();

})();
