/* BritShield – a fictional, entirely local story. No example is an active link. */
(() => {
  const root=document.getElementById('story');
  const find=q=>root.querySelector(q);
  const icon=(paths,extra='')=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" '+extra+'>'+paths+'</svg>';
  const path=d=>icon('<path d="'+d+'"/>');
  const call=icon('<path fill="currentColor" d="M6 3l3 5-2 3q2 4 6 6l3-2 5 3q0 4-4 4C9 21 3 15 2 7q0-4 4-4Z"/>');
  const mark='<img src="mark.svg" alt="">';
  const zoom=icon('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>');
  const appIcon=type=>'<span class="appIcon '+type+'">'+({
    sms:'<svg viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M12 3a10 8.5 0 1 1-3.6 16.4l-5 1.8 1.6-4A10 8.5 0 0 1 12 3"/></svg>',
    bank:path('M2 9h20L12 3 2 9Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20'),
    email:icon('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>'),
    guard:mark
  }[type])+'</span>';
  const torch=path('M8 3h8v5l-2 3v9h-4v-9L8 8zm0 4h8m-4 6v2');
  const camera=icon('<path fill="currentColor" d="M2 8q0-2 2-2h4l1-2h6l1 2h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/><circle cx="12" cy="13" r="4" stroke="#272338"/>');
  const notice=(type,from,body)=>'<span class="alertBox"><span class="sender">'+appIcon(type)+'<strong>'+from+'</strong><small>now</small></span><span class="smsText">'+body+'</span></span>';
  const lock=(t,body)=>'<span class="lockPhone"><span class="clockface">'+path('M7 10V7a5 5 0 0 1 10 0v3M6 10h12v10H6Z')+'Thursday, 12 November<strong>'+t+'</strong></span>'+body+'<span class="quick"><i>'+torch+'</i><i>'+camera+'</i></span></span>';
  const transcript=(line,elapsed)=>'<span class="callface"><span class="tinyFace">'+call+'</span><strong>Unknown caller</strong><span>'+elapsed+'</span><span class="quote"><small>Call transcript</small>“'+line+'”</span><i>'+call+'</i></span>';
  const bars='<span class="sonic">'+[7,14,28,35,17,11,6,11,28,50,32,14,18,34,41,32,7,14,26,8,23,7,5,8,20,36,28,11,5,16,10,6].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</span>';
  const scenes=[
    {loc:'kitchen',when:'08:12',name:'The delivery text',title:['It starts with','one text.'],
      story:'Emma’s waiting for a parcel. Over breakfast, a text asks for £1.49 to rearrange delivery.',
      clue:'A tiny fee makes the link feel harmless. Check delivery in the shop’s app or on the courier’s website you normally use.',
      screen:lock('08:12',notice('sms','Parcel Service','We missed you. Pay <u>£1.49</u> today to rearrange delivery.<span class="fakeURL">parcel-help.invalid</span>'))},
    {loc:'door',when:'08:19',name:'The unexpected call',title:['Then her','‘bank’ calls.'],
      story:'She enters her card details. As she grabs her keys, a caller says someone is spending her money. He knows her name.',
      clue:'Knowing your name proves nothing. Hang up and contact your bank through its app or the number on your card.',
      screen:transcript('I’m from your bank. Did you just spend <u>£480</u>?','00:18')},
    {loc:'caller',when:'08:20',name:'The caller’s side',title:['He needs her','to stay afraid.'],
      story:'The caller is the scammer. He wants Emma to trust his voice and stay on the line, so she won’t ring the real bank.',
      clue:'Pressure to stay on the call cuts you off from help. You can hang up at any time and check independently.',
      screen:'<span class="wire"><span class="onAir"><i></i> Caller’s voice</span>'+bars+'<span class="wireQuote">“<u>Stay on the line.</u> I’ll help you stop that payment.”</span><span class="wireTime">01:04</span></span>'},
    {loc:'street',when:'08:22',name:'The security code',title:['What does','it approve?'],
      story:'A real bank text arrives. Emma is rushing to catch her bus. The caller says the code will cancel the payment. She reads it out.',
      clue:'The text says the code approves a payment. Never read a one-time code to a caller, even if they claim to work for your bank.',
      screen:lock('08:22',notice('bank','Bank security','Your code to <u>approve a £480 payment</u> is ••••••. Never share this code with anyone.'))},
    {loc:'bus',when:'08:34',name:'The payment alert',title:['The money','has gone.'],
      story:'On the bus, Emma sees the payment leave her account. Her stomach drops. She calls the number on her card and reports it.',
      clue:'If you’ve shared details or lost money, contact your bank straight away. Keep the messages as evidence. The fraud is the scammer’s fault.',
      screen:lock('08:34',notice('bank','Banking','Card payment <u>completed</u><span class="outflow">−£480.00</span>Today at 08:23'))},
    {loc:'office',when:'10:47',name:'The refund email',title:['A second','chance?'],
      story:'At work, an email promises to get her £480 back. For a moment she feels hopeful. Then she sees the fee.',
      clue:'An unexpected offer to recover lost money for an upfront fee is a warning sign. Don’t pay or reply. Speak to your bank directly.',
      screen:'<span class="mailFace"><span class="mailNav">‹ Inbox '+appIcon('email')+'</span><strong>Refund available</strong><span class="address">Claims Team<small>To Emma · 10:47</small></span><span>We can recover your £480 today.</span><span>Pay a <u>£25 release fee</u> to receive your refund.</span><span class="mailFake">Release funds</span></span>'},
    {loc:'cafe',when:'12:15',name:'The pause',title:['This time,','she checks.'],
      story:'At lunch, Emma checks the full email with BritShield. She leaves the link alone and follows up with her bank through its app.',
      clue:'A warning is a reason to pause. Even if a checker finds nothing, verify the request with someone you already trust before paying.',
      screen:'<span class="guardFace"><span class="guardBrand">'+mark+'BritShield</span><span class="guardTag">Example check</span><strong>High concern</strong><span class="guardMsg">“Pay a <u>£25 release fee</u> to receive your refund.”</span><b>Upfront fee</b><span>Don’t pay. Contact your bank directly.</span></span>'},
    {loc:'shield',name:'Check a message',title:['Is this a scam?','Check it first.']}
  ];
  const end=scenes.length-1;
  const stage=find('.storyStage'),deck=find('.storyLayers'),portal=find('.portal'),instrument=find('.instrument'),
    caption=find('#beat'),finish=find('#storyEnd'),phone=find('#viewScreen'),modal=find('#focusScreen'),clue=find('#clue'),
    prev=find('#prevBeat'),next=find('#nextBeat'),hint=find('#scrollHint'),frames=find('.frames'),aria=find('#storyReadout'),
    reader=find('#storyReader'),pages=find('.readerPages'),resume=document.getElementById('resumeStory');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const pad=n=>String(n+1).padStart(2,'0');
  const cards=scenes.map((item,i)=>{
    const src=i===end?'shield.svg':'story/'+item.loc+([0,4,6].includes(i)?'.png':'.jpg');
    const card=i?document.createElement('div'):deck.firstElementChild;
    if(i){
      card.className='scene';card.dataset.loc=item.loc;
      const photo=new Image();photo.className='still';photo.alt='';photo.decoding='async';photo.fetchPriority='low';photo.src=src;
      card.append(photo);deck.append(card);
    }
    const b=document.createElement('button');
    b.setAttribute('aria-label','Scene '+(i+1)+'. '+item.name);
    b.title=item.name;b.innerHTML='<img alt="" fetchpriority="low" src="'+(i===end?'mark.svg':src)+'">';
    b.onclick=()=>navigate(i);
    frames.append(b);
    return {card,img:card.firstElementChild,b};
  });
  const miniSignal=icon('<path d="M3 17v-2m5 2v-5m5 5V9m5 8V6" stroke-width="3"/>')+path('M2 8a16 16 0 0 1 20 0m-17 4a11 11 0 0 1 14 0m-11 4a7 7 0 0 1 8 0m-4 4h.1')+icon('<rect x="1" y="6" width="20" height="12" rx="3"/><path d="M23 10v4M5 12h12" stroke-width="4"/>');
  function makeDevice(item){
    return '<span class="shell"><span class="display"><span class="statusBar"><span>'+item.when+'</span><i></i><span>'+miniSignal+'</span></span>'+item.screen+'<span class="homeBar"></span></span></span>';
  }
  // Present the same examples and advice as a single, motion-free, large-print story.
  const transcriptText=scenes.slice(0,end).map((item,i)=>{
    const example=document.createElement('div');
    example.innerHTML=item.screen;
    example.querySelectorAll('.mailNav,.address,.quote small').forEach(el=>el.remove());
    const quote=example.querySelector('.smsText,.quote,.wireQuote,.mailFace,.guardMsg');
    quote.querySelectorAll('strong,span').forEach(el=>{el.before(' ');el.after(' ')});
    const words=quote.textContent.trim().replace(/\s+/g,' ');
    const chapter=document.createElement('section');
    chapter.innerHTML='<div class="readerStep"></div><h3></h3><p></p><blockquote></blockquote><div class="readerTip"><strong>BritShield tip</strong> <span></span></div><button type="button"></button>';
    chapter.querySelector('.readerStep').textContent=pad(i)+' / '+pad(end)+'   ·   '+item.when;
    chapter.querySelector('h3').textContent=item.name;
    chapter.querySelector('p').textContent=item.story;
    chapter.querySelector('blockquote').textContent=words;
    chapter.querySelector('.readerTip span').textContent=item.clue;
    const jump=chapter.querySelector('button');
    jump.textContent='View scene '+(i+1)+' →';
    jump.onclick=()=>{reader.close();returnToScene(i)};
    pages.append(chapter);
    return words;
  });
  const lastPage=document.createElement('section');
  lastPage.innerHTML='<div class="readerStep">08 / 08</div><h3>Check a message</h3><p>Try Emma’s fictional refund email to see which words BritShield flags. You can also check your own message.</p><button type="button">Try Emma’s email →</button>';
  lastPage.querySelector('button').onclick=()=>{reader.close();find('#try').click()};
  pages.append(lastPage);
  let current=-1,shown=false,savedScene=0;
  function update(i){
    if(i===current)return;
    current=i;shown=false;
    const item=scenes[i];
    stage.dataset.loc=item.loc;
    stage.classList.remove('revealed');
    caption.hidden=i===end;finish.hidden=i!==end;instrument.hidden=i===end;
    if(i!==end){
      find('#phase').textContent=item.name;find('#moment').textContent=item.when;
      find('#storyTitle').innerHTML=item.title[0]+'<br><em>'+item.title[1]+'</em>';
      find('#storyLine').textContent=item.story;
      clue.setAttribute('aria-pressed','false');
      clue.lastElementChild.textContent='Spot the red flag';
      phone.innerHTML=makeDevice(item)+'<span class="enlarge">'+zoom+' Zoom</span>';
      phone.setAttribute('aria-label','Zoom in on '+([1,2].includes(i)?'the call transcript':'Emma’s phone')+'. '+transcriptText[i]);
    }
    find('.shotCount b').textContent=pad(i);
    cards.forEach(({b},j)=>b.setAttribute('aria-current',i===j?'step':'false'));
    prev.disabled=i===0;
    next.firstElementChild.textContent=i===end?'Check':'Next';
    next.setAttribute('aria-label',i===end?'Check a message':'Next scene');
    updateHint();
    aria.textContent='Scene '+(i+1)+' of '+scenes.length+'. '+item.name+'. '+(item.story||'Try BritShield for free.');
  }
  function updateHint(){
    const label=current===end?'Go to checker':motion.matches?'Next scene':'Scroll to explore';
    hint.lastElementChild.textContent=label;
    hint.setAttribute('aria-label',label);
  }
  clue.onclick=()=>{
    shown=!shown;
    stage.classList.toggle('revealed',shown);
    find('#phase').textContent=shown?'BritShield tip':scenes[current].name;
    clue.setAttribute('aria-pressed',String(shown));
    clue.lastElementChild.textContent=shown?'Back to the story':'Spot the red flag';
    find('#storyLine').textContent=shown?scenes[current].clue:scenes[current].story;
    aria.textContent=find('#storyLine').textContent;
  };
  let enlargedScene=null,restoreUntil=0;
  phone.onclick=()=>{
    interrupt();
    enlargedScene=current;
    modal.classList.toggle('revealed',shown);
    find('#zoomScreen').innerHTML=makeDevice(scenes[current]);
    phone.blur();
    modal.showModal();
    modal.scrollTop=0;
  };
  // Native focus restoration can shift a sticky scene when the dialog closes.
  modal.addEventListener('close',()=>{
    if(enlargedScene===null)return;
    const i=enlargedScene;
    enlargedScene=null;
    snap(i);
    phone.focus({preventScroll:true});
    // A touch browser may scroll a newly focused button into view on the following
    // layout pass. Ignore only this residual scroll, never a drag, key or wheel.
    restoreUntil=performance.now()+320;
  });
  find('.dismissScreen').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  reader.querySelector('button').onclick=()=>reader.close();
  reader.addEventListener('click',e=>{
    const box=reader.getBoundingClientRect();
    if(e.target===reader&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))reader.close();
  });
  function openReader(link){
    interrupt();
    if(link.closest('nav')&&getComputedStyle(document.getElementById('toggle')).display!=='none'){
      document.getElementById('toggle').focus({preventScroll:true});
    }
    reader.showModal();
    const section=pages.children[current];
    reader.scrollTop=section.offsetTop-pages.offsetTop;
  }
  const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
  const smooth=x=>x*x*(3-2*x);
  let duration=0,top=0,w=0,h=0,step=1,frame=0,settle=0,anim=0,goal=-1,dir=1,y=scrollY,position=0;
  let px=0,py=0,atX=0,atY=0,lastPaint=-2,animationY=0;
  const mobileLayout=matchMedia('(max-width:760px) and (orientation:portrait),(max-aspect-ratio:4/5)');
  // Positions in the source photographs before object-fit and parallax.
  const hand=[[.708,.53],null,null,[.633,.56],[.683,.55],[.634,.54],[.666,.49]];
  function pin(){
    const anchor=hand[current];
    if(!anchor||mobileLayout.matches)return;
    const {img}=cards[current],line=find('.pointerLine');
    const width=img.offsetWidth,height=img.offsetHeight;
    const [x,y]=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);
    const imageW=Math.max(width,height*16/9),imageH=imageW*9/16;
    const fromX=img.offsetLeft+(width-imageW)*x+imageW*anchor[0];
    const fromY=img.offsetTop+(height-imageH)*y+imageH*anchor[1];
    const dx=instrument.offsetLeft-fromX,dy=h*.495-fromY;
    line.style.width=Math.hypot(dx,dy)+'px';
    line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
    line.hidden=dx<12;
  }
  let pinned=-1;
  function paint(from,to,t){
    const opening=t>0.001&&t<.999&&from!==to;
    const outgoing=cards[from],incoming=cards[to];
    const focus=from===1?[.45,.34]:from===2?[.58,.4]:[.65,.56];
    const mobile=mobileLayout.matches;
    const cx=w*(mobile?.53:focus[0]),cy=h*(mobile?.325:focus[1]);
    if(t>.999){from=to;t=0;return paint(to,to,0)}
    update(t<.48?from:to);
    for(const card of cards){
      const live=card===outgoing||(opening&&card===incoming);
      if(card.live!==live){card.card.style.display=live?'block':'none';card.live=live}
    }
    if(pinned!==current){pin();pinned=current}
    const k=smooth(clamp((t-.11)/.82));
    const distance=Math.hypot(Math.max(w-cx,cx),Math.max(h-cy,cy));
    const rad=k*distance;
    const offset=motion.matches?0:1;
    const depth=(item,amount)=>{
      item.img.style.transform='translate3d('+(-px*9*offset)+'px,'+(-py*6*offset)+'px,0) scale('+(1.024+amount)+')';
    };
    outgoing.card.style.zIndex='0';outgoing.card.style.clipPath='none';
    outgoing.img.style.transformOrigin=(cx/w*100)+'% '+(cy/h*100)+'%';
    depth(outgoing,t*.63);
    portal.hidden=!opening;
    if(opening){
      incoming.card.style.zIndex='1';
      incoming.card.style.clipPath='circle('+rad+'px at '+cx+'px '+cy+'px)';
      incoming.img.style.transformOrigin='50% 50%';
      depth(incoming,(1-k)*.2);
      portal.style.transform='translate3d('+cx+'px,'+cy+'px,0) scale('+Math.max(.001,rad/300)+')';
      portal.style.opacity=String(Math.min(1,8*k,7*(1-k)));
    }
    const exit=t<.48?smooth(clamp(t/.41)):smooth(clamp((1-t)/.46));
    const move=exit*(t<.48?-1:1);
    const text=current===end?finish:caption;
    text.style.opacity=String(1-exit);
    text.style.transform='translate3d('+move*34+'px,'+(move*8)+'px,0)';
    instrument.style.opacity=String(1-exit);
    instrument.style.transform='translate3d('+(px*11-move*76)+'px,'+(py*9+move*12)+'px,0) scale('+(1-move*.12)+')';
    text.inert=instrument.inert=exit>.65;
  }
  function measure(){
    w=stage.clientWidth;h=stage.clientHeight;
    top=root.getBoundingClientRect().top+scrollY;
    step=Math.round(Math.min(h,innerHeight)*.79);
    duration=motion.matches?0:step*end;
    root.style.height=(duration+h)+'px';
  }
  function read(){
    if(anim||enlargedScene!==null)return;
    position=motion.matches?Math.max(current,0):clamp((scrollY-top)/step,0,end);
    let a=Math.floor(position),t=position-a;
    if(t<.002)t=0;
    if(1-t<.002){a++;t=0}
    if(t===0&&lastPaint===a&&px===atX&&py===atY)return;
    lastPaint=position;
    paint(a,Math.min(a+1,end),t);
  }
  function tick(){
    frame=0;
    px+=(atX-px)*.13;py+=(atY-py)*.13;
    const moving=Math.abs(px-atX)+Math.abs(py-atY)>.008;
    if(!moving){px=atX;py=atY;lastPaint=-2}
    read();
    if(moving&&!anim)queueFrame();
  }
  function queueFrame(){if(!frame)frame=requestAnimationFrame(tick)}
  function stop(){
    restoreUntil=0;
    clearTimeout(settle);
    if(anim){cancelAnimationFrame(anim);anim=0;goal=-1}
  }
  function snap(i){
    stop();
    position=i;
    window.scrollTo({top:motion.matches?top:top+i*step,behavior:'instant'});
    y=scrollY;lastPaint=i;paint(i,i,0);
  }
  function interrupt(){
    if(anim||(!motion.matches&&position%1!==0&&scrollY<top+duration))snap(current);
  }
  function returnToScene(i){
    snap(i);
    (i===end?find('#start'):clue).focus({preventScroll:true});
  }
  function goTo(el){
    stop();el.scrollIntoView({block:'start',behavior:'instant'});
  }
  function openChecker(){
    if(reader.open)reader.close();
    savedScene=current;
    stop();
    if(document.getElementById('entry').hidden)document.getElementById('edit').click();
    else focusMessage();
  }
  resume.onclick=()=>returnToScene(savedScene);
  find('#try').addEventListener('click',()=>{savedScene=current},true);
  function navigate(i,settling=false){
    if(i>end){openChecker();return}
    i=clamp(i,0,end);
    const from=current;
    stop();
    if(motion.matches){
      paint(i,i,0);position=i;return;
    }
    const startAt=performance.now();
    const p0=position;
    const length=settling?Math.max(260,Math.abs(p0-i)*820):1060;
    if(!settling&&from===i){snap(i);return}
    goal=i;animationY=scrollY;
    function run(now){
      const fraction=clamp((now-startAt)/length);
      if(fraction<1){
        if(settling){
          const p=p0+(i-p0)*(1-(1-fraction)**2);
          const a=Math.floor(p);
          paint(a,Math.min(end,a+1),p-a);
        }else paint(from,i,smooth(fraction));
        anim=requestAnimationFrame(run);return;
      }
      anim=0;goal=-1;snap(i);
    }
    anim=requestAnimationFrame(run);
  }
  function onScroll(){
    if(modal.open||reader.open||enlargedScene!==null)return;
    if(scrollY!==y&&performance.now()<restoreUntil){
      window.scrollTo({top:y,behavior:'instant'});return;
    }
    if(anim&&Math.abs(scrollY-animationY)>1)stop();
    if(scrollY!==y)dir=scrollY>y?1:-1;
    y=scrollY;
    if(anim||motion.matches)return;
    clearTimeout(settle);
    if(y<top-2||y>top+duration+step){
      if(y>top+duration&&(current!==end||lastPaint!==end))read();
      return;
    }
    queueFrame();
    if(y<=top||y>=top+duration)return;
    settle=setTimeout(()=>{
      const part=position%1;
      if(!anim&&part>.002&&part<.998&&!touching&&!modal.open&&!reader.open){
        const dest=part<.09?Math.floor(position):part>.91?Math.ceil(position):dir>0?Math.ceil(position):Math.floor(position);
        navigate(dest,true);
      }
    },170);
  }
  next.onclick=hint.onclick=()=>navigate((goal>=0?goal:current)+1);
  prev.onclick=()=>navigate((goal>=0?goal:current)-1);
  function resize(){
    const initial=current<0;
    const oldEnd=top+duration;
    const below=scrollY>oldEnd+1;
    const offset=scrollY-(oldEnd+h);
    stop();measure();lastPaint=-2;pinned=-1;
    if(initial)read();
    else if(below){
      window.scrollTo({top:top+duration+h+offset,behavior:'instant'});
      y=scrollY;
      read();
    }else snap(current);
    updateHint();
  }
  let touching=false;
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',()=>{if(stage.clientWidth!==w||stage.clientHeight!==h)resize()});
  window.addEventListener('wheel',()=>{restoreUntil=0;if(anim)interrupt()},{passive:true});
  window.addEventListener('touchmove',()=>{restoreUntil=0},{passive:true});
  window.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')restoreUntil=0},{passive:true});
  let touch=null;
  stage.addEventListener('touchstart',e=>{
    touching=true;
    if(anim)interrupt();
    clearTimeout(settle);
    touch=e.touches.length===1&&!e.target.closest('header')?e.touches[0]:null;
  },{passive:true});
  function release(e){
    touching=false;
    const start=touch;touch=null;
    if(start&&e.type==='touchend'&&e.changedTouches.length===1){
      const point=e.changedTouches[0],dx=point.clientX-start.clientX,dy=point.clientY-start.clientY;
      if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*2){
        navigate(current+(dx<0?1:-1));return;
      }
    }
    onScroll();
  }
  for(const type of ['touchend','touchcancel'])stage.addEventListener(type,release,{passive:true});
  stage.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||motion.matches)return;
    atX=e.clientX/w-.5;atY=e.clientY/h-.5;
    queueFrame();
  });
  stage.addEventListener('pointerleave',()=>{atX=atY=0;queueFrame()});
  document.addEventListener('keydown',e=>{
    restoreUntil=0;
    if(modal.open||document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select,[contenteditable]')||stage.getBoundingClientRect().bottom<h*.8)return;
    if(anim&&['Home','End','PageUp','PageDown','ArrowUp','ArrowDown',' '].includes(e.key))interrupt();
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();navigate((goal>=0?goal:current)+(e.key==='ArrowRight'?1:-1));
    }
  });
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const target=document.getElementById(link.hash.slice(1));
    if(!target)return;
    e.preventDefault();
    if(link.hash==='#top')snap(0);
    else if(link.hash==='#checker')openChecker();
    else if(target===reader)openReader(link);
    else{goTo(target);target.tabIndex=-1;target.focus({preventScroll:true})}
  });
  motion.addEventListener('change',resize);
  resize();
})();

