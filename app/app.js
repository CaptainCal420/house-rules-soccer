'use strict';
/* House Rules Soccer as an app: installs, plays offline, brings saves over from the browser. */
(()=>{
 const BOX='hrs-carry',KEYS=['rushfiveFamily1','rushfiveBackup','rushAudio'],MAIN=KEYS[0];
 const installed=navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
 const apple=/iPad|iPhone/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,touch=matchMedia('(hover:none)').matches;
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const pack=()=>{const o={};for(const k of KEYS){const v=get(k);if(v!=null)o[k]=v}return o};
 const good=o=>{try{return !!o&&typeof o==='object'&&Array.isArray(JSON.parse(o[MAIN]).teams)}catch{return false}};
 const put=o=>{for(const k of KEYS)if(typeof o[k]==='string')localStorage.setItem(k,o[k])};
 const st={have:0,all:0,done:false,failed:false},watch=new Set(),tell=()=>watch.forEach(f=>f());let ask=null;

 /* the Home Screen app starts with an empty save: leave a copy where it may find one */
 async function carry(){
  if(!('caches'in window))return;
  try{const c=await caches.open(BOX);
   if(!installed){let last=get(MAIN);const keep=()=>{const o=pack();if(good(o))c.put('./save.json',new Response(JSON.stringify(o))).catch(()=>{})};keep();setInterval(()=>{const v=get(MAIN);if(v!==last){last=v;keep()}},5000);document.addEventListener('visibilitychange',()=>{if(document.hidden)keep()});addEventListener('pagehide',keep)}
   else if(window.HRS_NEW){const r=await c.match('./save.json'),o=r&&await r.json();if(good(o)&&document.body.dataset.mode==='home'){put(o);location.reload()}}
  }catch(e){console.warn('carry',e)}
 }
 const through=async(bytes,S,k)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new S(k))).arrayBuffer());
 async function code(){const z=await through(new TextEncoder().encode(JSON.stringify(pack())),CompressionStream,'gzip');let s='';for(const b of z)s+=String.fromCharCode(b);return 'HRS-'+btoa(s)}
 async function restore(t){const m=/HRS-([A-Za-z0-9+/=]+)/.exec(t.replace(/\s+/g,''));if(!m)return false;try{const o=JSON.parse(new TextDecoder().decode(await through(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0)),DecompressionStream,'gzip')));if(!good(o))return false;put(o);location.reload();return true}catch{return false}}

 async function fill(){
  if(!('serviceWorker'in navigator)||!('caches'in window))return;
  try{
   await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{})}).catch(()=>{});await navigator.serviceWorker.ready;
   const notes=await caches.open(BOX),fresh=await fetch('files.json',{cache:'no-cache'}).then(r=>r.ok?r:null,()=>null);if(fresh)await notes.put('./files.json',fresh.clone());
   const from=fresh||await notes.match('./files.json');if(!from)throw 0;
   const list=await from.json(),box=await caches.open('hrs-game'),root=new URL('./',location.href).href,key=f=>root+f[0]+'?h='+f[1],have=new Set((await box.keys()).map(r=>r.url));
   st.all=list.reduce((n,f)=>n+f[2],0);st.have=list.filter(f=>have.has(key(f))).reduce((n,f)=>n+f[2],0);tell();
   const q=list.filter(f=>!have.has(key(f)));if(q.length)navigator.storage?.persist?.().catch(()=>{});let bad=0;
   const left=[...q].sort((a,b)=>b[2]-a[2]);await Promise.all([0,1,2].map(async()=>{for(let f;f=left.shift();)try{const r=await fetch(key(f));if(r.status!==200)throw 0;await box.put(key(f),r);st.have+=f[2];tell()}catch{bad++}}))
   st.done=!bad;st.failed=!!bad;tell();
  }catch{st.failed=true;tell()}
 }
 const mb=n=>Math.round(n/1e6);
 const steps=()=>ask?'<button data-a=install>Install the app</button>':apple?'<ol><li>Tap the browser’s <b>Share</b> button (the square with an arrow pointing up). In Safari it may be behind <b>•••</b>. In Chrome it is at the end of the address bar.</li><li>Scroll down and tap <b>Add to Home Screen</b>. If it isn’t there, tap <b>View More</b> first.</li><li>Leave <b>Open as Web App</b> on if you see it, then tap <b>Add</b>.</li></ol><p>The icon only shows up after you tap <b>Add</b>.</p>':'<p>Open the browser’s menu and choose <b>Install app</b> or <b>Add to Home screen</b>.</p>';
 function sheet(){
  document.querySelector('.appSheet')?.remove();
  const s=document.createElement('div');s.className='appSheet';
  s.innerHTML='<div class=appCard role=dialog aria-modal=true aria-label="House Rules Soccer app"><h2>'+(installed?'House Rules app':'Get the app')+'</h2>'+(installed?'':steps())+'<div data-a=status></div>'+(installed?'<h3>Bring your career from the browser</h3><p>In the browser, open the game, tap <b>Get the app</b>, then <b>Copy my career</b>. Paste it here.</p><input data-a=code autocapitalize=off autocorrect=off spellcheck=false placeholder="Paste here" aria-label="Paste your career code"><button data-a=paste>Bring it in</button>':'<h3>Take your career with you</h3><p>The app starts fresh. Copy your career here, then open the app, tap <b>App</b> and paste it.</p><button data-a=copy>Copy my career</button>')+'<p data-a=note role=status></p><button class=done>Done</button></div>';
  document.body.append(s);const q=k=>s.querySelector('[data-a='+k+']'),note=t=>q('note').textContent=t,close=()=>{watch.delete(show);s.remove()};
  function show(){const p=st.all?Math.min(100,st.have/st.all*100):0;q('status').innerHTML=st.done?'<p>✅ The game files are saved'+(installed?'. It works without Wi-Fi.':' in this browser.')+'</p>':st.failed?'<p>Not all saved yet. Connect to Wi-Fi and open the game again.</p>':'<p>Saving for playing without Wi-Fi… '+mb(st.have)+' of '+(mb(st.all)||'…')+' MB</p><div class=appBar><i style="width:'+p+'%"></i></div>'}
  watch.add(show);show();s.querySelector('.done').onclick=close;s.onclick=e=>{if(e.target===s)close()};s.querySelector('.done').focus();
  if(q('install'))q('install').onclick=async()=>{const p=ask;ask=null;p.prompt();await p.userChoice.catch(()=>{});close()};
  if(q('copy')){let text='';code().then(t=>text=t);q('copy').onclick=async()=>{if(!text)return note('One moment, then tap again.');try{await navigator.clipboard.writeText(text);note('Copied! Now open the app, tap App and paste it.')}catch{let i=s.querySelector('[readonly]');if(!i){i=document.createElement('input');i.readOnly=true;q('copy').after(i)}i.value=text;i.select();note('Press and hold the code, then tap Copy.')}}}
  if(q('paste'))q('paste').onclick=async()=>{const v=q('code').value;if(!v.trim())return note('Paste the code first.');if(get(MAIN)&&!q('paste').dataset.sure){q('paste').dataset.sure=1;q('paste').textContent='Yes, replace';return note('This replaces the career already in the app. Tap again to go ahead.')}if(!await restore(v))note('That code didn’t work. Copy it again in the browser.')};
 }
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
 const minis=document.querySelector('#home .minis');
 if(minis&&(touch||'onbeforeinstallprompt'in window)){const b=document.createElement('button');b.id='getApp';b.textContent=installed?'App':'Get the app';b.onclick=sheet;minis.append(b)}
 if(touch){
  const t=document.createElement('div');t.id='turnIt';t.innerHTML='<i>📱</i><b>TURN IT SIDEWAYS</b><span>Soccer needs the wide screen.</span><button>Play this way anyway</button>';t.querySelector('button').onclick=()=>t.classList.add('no');document.body.append(t);
  for(const k of ['gesturestart','contextmenu','dblclick'])document.addEventListener(k,e=>{if(!e.target.closest?.('input'))e.preventDefault()},{passive:false});
 }
 /* a new version: switch to it if nobody has touched anything yet, otherwise offer it on the menu. Never during a match. */
 if('serviceWorker'in navigator){
  const sw=navigator.serviceWorker,had=!!sw.controller,started=performance.now();let ready=false,touched=false;
  for(const k of ['pointerdown','keydown'])addEventListener(k,()=>touched=true,{capture:true,once:true});
  sw.addEventListener('controllerchange',()=>{if(!had||ready)return;ready=true;
   const mode=document.body.dataset.mode;if(!touched&&(!mode||mode==='home')&&performance.now()-started<90000)return location.reload();
   if(!minis)return;const b=document.createElement('button');b.id='newVersion';b.textContent='New version ready! Tap to update';b.onclick=()=>location.reload();minis.prepend(b)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sw.getRegistration().then(r=>r?.update()).catch(()=>{})});
 }
 if(document.readyState==='complete')carry();else addEventListener('load',carry);
 /* the stadium loads first; everything else follows once the menu is up */
 const wait=setInterval(()=>{if(window.stage3){clearInterval(wait);setTimeout(fill,3000)}},500);
 window.HRSApp={sheet,installed,state:st};
})();
