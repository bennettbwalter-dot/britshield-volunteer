const nav=$('navigation');
function menu(v){
 nav.classList.toggle('open',v);
 $('toggle').setAttribute('aria-expanded',String(v));
 if(v)nav.querySelector('a')?.focus({preventScroll:true});
}
$('toggle').onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)});
document.addEventListener('focusin',e=>{
 if(nav.classList.contains('open')&&!e.target.closest('header'))menu(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){
  menu(false);
  $('toggle').focus();
 }
});
matchMedia('(max-width:900px)').addEventListener('change',()=>menu(false));
$('get').onclick=()=>$('info').showModal();
$('close').onclick=()=>$('info').close();
function focusMessage(){
 msg.focus({preventScroll:true});
 $('entry').scrollIntoView({block:'start',behavior:'instant'});
}
$('edit').onclick=()=>{intro();focusMessage()};
$('again').onclick=()=>{clearAll();focusMessage()};
// Keep feedback, including screenshot progress and errors, next to the input.
(()=>{
 const submit=$('checkNow'),wipe=$('wipe'),again=$('again');
 const hint=el('p','Choose Use an example or paste a made-up message.');
 hint.id='checkerHint';
 readout.setAttribute('aria-atomic','true');
 msg.before(hint,readout);
 msg.setAttribute('aria-describedby','checkerHint readout');
 msg.setAttribute('aria-keyshortcuts','Control+Enter Meta+Enter');
 picker.setAttribute('aria-describedby','imageHint');
 const formats=el('p','PNG, JPG or WebP up to 12 MB. Crop to one message.');
 formats.id='imageHint';
 picker.parentElement.after(formats);
 again.textContent='Clear message';
 const restart=el('button','Check another message');
 restart.className='button outline restartCheck';
 restart.onclick=()=>again.click();
 out.after(restart);
 const resetError=()=>msg.removeAttribute('aria-invalid');
 msg.addEventListener('input',resetError);
 msg.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing&&!busy){
   e.preventDefault();submit.click();
  }
 });
 wipe.onclick=()=>{
  const cancelled=busy;
  clearAll();resetError();
  readout.textContent=cancelled?'Screenshot reading cancelled.':'';
  focusMessage();
 };
 new MutationObserver(()=>{
  wipe.textContent=busy?'Cancel reading':'Clear';
  msg.setAttribute('aria-busy',String(busy));
  if(busy||msg.value)resetError();
 }).observe(submit,{attributes:true,attributeFilter:['disabled']});
 const check=submit.onclick;
 submit.onclick=()=>{
  resetError();
  check();
  if(!$('entry').hidden){
   msg.setAttribute('aria-invalid','true');
   focusMessage();
   return;
  }
  // A brief message still goes through every warning check. Never hide a warning.
  const text=normal(msg.value);
  if(text.split(' ').length<=3&&out.querySelector('.eyebrow')?.textContent.endsWith('Inconclusive')){
   const note=el('div');
   note.className='shortCheck';
   const add=el('button','Add more text');
   add.onclick=()=>$('edit').click();
   note.append(el('p','There’s little wording to check. Include the full request if you can, leaving out personal details.'),add);
   out.querySelector('h2').after(note);
  }
 };
})();
const sample='Hi Mum, my phone broke. This is my new number. Can you transfer £450 to pay a bill today?';
function showExample(text=sample){
 if(busy||(msg.value.trim()&&!confirm('Replace your message with an example?')))return false;
 clearAll();msg.value=text;
 readout.textContent='Fictional example. Choose Check message to see the warning signs.';$('checkNow').focus();return true
}
$('example').onclick=()=>showExample();
const storyEmail='Refund available. We can recover your £480 today. Pay a £25 release fee to receive your refund. Release funds';
$('try').onclick=()=>{
 if(!showExample(storyEmail))return;
 $('checkNow').click();
 out.prepend(el('small','Emma’s fictional email · '+storyEmail));
 $('result').scrollIntoView({block:'start',behavior:'instant'});
};
let limit=3,category='All';
function render(){
 const terms=normal($('search').value).split(' ');
 const found=rows.filter(r=>(category==='All'||r[3]===category)&&terms.every(t=>normal(r.slice(1,8).join(' ')).includes(t)));
 $('cards').replaceChildren();
 for(const r of found.slice(0,limit)){
  const card=el('article'),a=el('a','Read original guidance ↗');
  a.href=r[8];a.target='_blank';a.rel='noreferrer noopener';
  card.append(el('small',r[3]+' · '+r[2]),el('h3',r[5]),el('p',r[7]),a);$('cards').append(card)
 }
 if(!found.length)$('cards').append(el('p','No results. Try another topic or a shorter search.'));
 $('more').hidden=found.length<=limit
}
$('search').oninput=()=>{limit=3;render()};
for(const b of $('chips').children)b.onclick=()=>{
 category=b.textContent;limit=3;$('search').value='';
 for(const item of $('chips').children)item.setAttribute('aria-pressed',String(item===b));render()
};
$('more').onclick=()=>{limit+=6;render()};render();

// The invitation stays in memory. The fragment is never sent to the public host.
(()=>{
 const field=$('privateLink'),error=$('inviteError');
 field.addEventListener('paste',e=>e.stopPropagation());
 field.oninput=()=>error.textContent='';
 window.addEventListener('pagehide',()=>{field.value=''});
 $('openInvite').onclick=()=>{
  const raw=field.value.trim();
  field.value='';
  if(!/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com\/i\/[a-zA-Z0-9_-]{32}#V(?:0[1-9]|10)\.[A-Za-z0-9_-]{22}$/.test(raw)){
   error.textContent='Use the full private link, including the # part. Ask your organiser if you need a new one.';
   field.focus();return;
  }
  if(confirm('Open volunteer '+raw.split('#')[1].slice(0,3)+' at '+new URL(raw).hostname+'? Only continue if you confirmed this link with your organiser.'))location.assign(raw);
 };
 field.onkeydown=e=>{if(e.key==='Enter')$('openInvite').click()};
})();
