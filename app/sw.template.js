/* Made by make-app.py from app/sw.template.js. Keeps the whole game on the device. */
const FILES=/*FILES*/{};
const CORE=/*CORE*/[];
const BOX='hrs-game',ROOT=new URL('./',self.location.href).href,key=p=>ROOT+p+'?h='+FILES[p];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(BOX),have=new Set((await c.keys()).map(r=>r.url));
 for(let i=0;i<CORE.length;i+=6)await Promise.all(CORE.slice(i,i+6).filter(p=>!have.has(key(p))).map(async p=>{const r=await fetch(key(p),{cache:'no-cache'});if(r.status!==200)throw Error(p);await c.put(key(p),r)}));
 await self.skipWaiting(); /* a new version takes over right away, not when every tab is closed */
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* Old files go when the game is next opened, so a match already being played keeps its sounds and players. */
async function tidy(){
 const c=await caches.open(BOX),good=new Set(Object.keys(FILES).map(key));
 for(const r of await c.keys())if(!good.has(r.url))await c.delete(r);
}
/* Some browsers ask for slices of a file. */
async function slice(r,range){
 const m=/^bytes=(\d*)-(\d*)$/.exec(range),b=await r.blob(),n=b.size;if(!m||(!m[1]&&!m[2]))return new Response(b,{status:200,headers:r.headers});
 const from=m[1]?+m[1]:Math.max(0,n-+m[2]),to=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
 if(from>=n||from>to)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(from,to+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+from+'-'+to+'/'+n,'Content-Length':String(to-from+1),'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!u.href.startsWith(ROOT))return;
 let p=decodeURIComponent(u.href.slice(ROOT.length).split(/[?#]/)[0]);if(q.mode==='navigate'&&!p)p='index.html';
 if(q.mode==='navigate')e.waitUntil(tidy());
 if(!FILES[p]&&p.startsWith('files/')&&!u.searchParams.has('h')){e.respondWith(caches.open(BOX).then(c=>c.match(ROOT+p,{ignoreSearch:true})).then(r=>r||fetch(q)));return}
 if(!FILES[p]||(u.searchParams.has('h')&&u.searchParams.get('h')!==FILES[p]))return;
 e.respondWith((async()=>{
  const r=await(await caches.open(BOX)).match(key(p));if(!r)return fetch(q);
  const range=q.headers.get('range');return range?slice(r,range):r;
 })());
});
