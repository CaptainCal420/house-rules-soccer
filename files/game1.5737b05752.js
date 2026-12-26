
const $=id=>document.getElementById(id),ctx=document.querySelector('canvas').getContext('2d'),rand=Math.random,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),nearest=(a,b)=>a.reduce((p,q)=>dist(p,b)<dist(q,b)?p:q),esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';')
let data,stored=true
try{data=JSON.parse(localStorage.rushfiveFamily1||'null')}catch{}
data??={season:1,log:[],teams:['Monsters of the Midwest','Inferno','Royals','Tide'].map((name,i)=>({name,c:['#0ebcb6','#ff5270','#b198ff','#37dafa'][i],trim:'#121e35',pts:0,gf:0,ga:0,w:0,d:0,p:['Jo Kai Alex Sam Max','Vic Eli Ada Lou Rex','Ari Ray Ivy Zac Jay','Sky Mia Kit Rio Bea'][i].split(' ').map(name=>({name,g:0,a:0,t:0,s:0,l:0}))}))}
const family=['Charlie','Jovie','Mom','Dad','Uncle Matt','Uncle Conner','Grandpa','Grandma'];family[13]='Leo';family[14]='Connor'
const NUMS=[10,7,8,1,4,9,5,3];NUMS[13]=11;NUMS[14]=12
const looks=['#ffbd89','#ffc798','#ffc29a','#ecab81','#de976e','#f4b284','#e4a17c','#ffbd9a']
// ---- graphics level: 0 full, 1 light (Xbox, or after the graphics cut out), 2 lightest ----
const gfxGet=k=>{try{return localStorage.getItem(k)}catch{return null}},gfxSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}
// Edge on Xbox. It reports a screen without a mouse, like a phone, so also accept desktop Edge without a mouse or touch.
const isXbox=/xbox/i.test(navigator.userAgent)||/Windows NT/.test(navigator.userAgent)&&/Edg\//.test(navigator.userAgent)&&matchMedia('(hover:none)').matches&&!navigator.maxTouchPoints
// ---- playing with a controller: TV layout, no touch buttons. In "browsing" mode the Xbox hides the pad from the game, so say how to switch. ----
let padPlay=false
function setPadPlay(on){if(padPlay===on)return;padPlay=on;finePointer=on||matchMedia('(hover:hover) and (pointer:fine)').matches;document.body.classList.toggle('padPlay',on);if(on)document.getElementById('padTip')?.remove()}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!isXbox)setPadPlay(false)},true)
if(isXbox)setTimeout(()=>{if(padPlay)return;const d=document.createElement('div');d.id='padTip';d.innerHTML='<i>🎮</i><p><b>Is the controller moving a mouse pointer?</b>Hold the <b class=key>☰ Menu</b> button until the game controls turn on. The red X on the controller at the top of the browser goes away.</p><button aria-label="Hide this tip">×</button>';d.children[2].onclick=()=>d.remove();document.body.append(d)},2500)
window.LITE=(()=>{const q=new URLSearchParams(location.search).get('lite'),pick=gfxGet('hrs-gfx');if(q!=null)return +q||0
 let [n,at]=(gfxGet('hrs-lite')||'0,0').split(',').map(Number);if(!isXbox&&Date.now()-at>864e5)n=0 // a one-off hiccup is forgotten after a day
 return Math.max(n||0,pick==='light'||isXbox&&pick!=='full'?1:0)})()
let gfxTimer=0,gfxTimes=[],gfxGoing=false
function gfxNote(title,text,button){
 document.getElementById('gpuNote')?.remove();const d=document.createElement('div');d.id='gpuNote';d.innerHTML='<b></b><span></span><button class="hot shine">'+button+' ▶</button>'
 d.children[0].textContent=title;d.children[1].textContent=text;const go=d.children[2];go.onclick=gfxReload;document.body.append(d);go.focus()
 let ready=false;const t=setInterval(()=>{if(!d.isConnected){clearInterval(t);return}const on=[...(navigator.getGamepads?.()||[])].some(g=>g?.buttons.some(b=>b.pressed));if(!on)ready=true;else if(ready){clearInterval(t);gfxReload()}},50)
}
function gfxReload(){location.reload()}
function gfxSwitch(){if(gfxGoing)return;gfxGoing=true;gfxSet('hrs-lite',Math.min(2,window.LITE+1)+','+Date.now());gfxNote('Switching to lighter graphics…','Your career and trophies are saved. If it does not come back by itself, press A.','Restart now');setTimeout(gfxReload,2200)}
window.gfxLost=()=>{window.gfxDown=true;if(document.hidden){document.addEventListener('visibilitychange',()=>setTimeout(()=>{if(window.gfxDown&&!document.hidden)window.gfxLost()},1500),{once:true});return}const t=Date.now();gfxTimes=gfxTimes.filter(x=>t-x<120000).concat(t);clearTimeout(gfxTimer);if(gfxTimes.length>2)gfxSwitch();else gfxTimer=setTimeout(gfxSwitch,3000)}
window.gfxBack=()=>{if(gfxGoing)return;window.gfxDown=false;clearTimeout(gfxTimer);document.getElementById('gpuNote')?.remove()}
window.gfxFail=()=>{const n=+(gfxGet('hrs-gfx-try')||0)+1;gfxSet('hrs-gfx-try',n);gfxSet('hrs-lite','2,'+Date.now());document.getElementById('webLoad')?.remove()
 if(n<4){gfxNote('Getting the graphics back…','This can take a few seconds. Try '+n+' of 3.','Try now');setTimeout(gfxReload,n*4000)}
 else{gfxSet('hrs-gfx-try',null);gfxNote('The browser turned off 3D graphics.',isXbox?'Press the Xbox button, highlight Microsoft Edge, press Menu and choose Quit. Then open the game again.':'Close the browser completely, then open the game again.','Try again')}}
window.gfxFine=()=>setTimeout(()=>gfxSet('hrs-gfx-try',null),15000)
function gfxPick(){const o=['auto','light','full'],n=o[(o.indexOf(gfxGet('hrs-gfx')||'auto')+1)%3];gfxSet('hrs-gfx',n==='auto'?null:n);gfxSet('hrs-lite',null);padSetup()}
const faces=new Image();faces.src='files/picture.289298b574.png'
if(!data.bench){
 data.teams[0].p.forEach((p,j)=>{p.face=[3,4,2,1,0][j];p.name=family[p.face]})
 data.bench=[5,6,7].map(face=>({name:family[face],face,g:0,a:0,t:0,s:0,l:0}))
}
if(data.arena?.park==='Orchard Park')data.arena.park='Franklin Field'
if(/^charlie fc$/i.test(data.teams[0].name))data.teams[0].name='Monsters of the Midwest'
{const q=data.teams[1].p.find(p=>p.name==='Leo');if(q)q.name='Rex'}
for(const face of [13,14])if(![...data.teams[0].p,...data.bench].some(p=>p.face===face))data.bench.push({name:family[face],face,g:0,a:0,t:0,s:0,l:0})
const T=data.teams,save=()=>{try{localStorage.rushfiveFamily1=JSON.stringify(data)}catch{stored=false}},opp=()=>[1,2,3,1,2,3][data.log.length]||1,rank=()=>[...T].sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf)
let HU=null,cur=0,MIR=false,mirLater=[],crew=[],padOver=null,padLast=0,prevOf={};let P,B,me,owner,score,time,mode='home',freeze=0,keys={},joy=[0,0],boost=false,energy=1,lastTouch,assist,lock,flash=0,ac
// ---------- audio: arena announcer, layered impacts, live soundtrack ----------
const clips={"equal~1":["files/voices.50b4e27a58.bin",0,6453],"equal~0":["files/voices.50b4e27a58.bin",6453,16029],"draw~0":["files/voices.50b4e27a58.bin",22482,17373],"box~1":["files/voices.50b4e27a58.bin",39855,7797],"box~0":["files/voices.50b4e27a58.bin",47652,12501],"goal~0":["files/voices.50b4e27a58.bin",60153,7293],"fire~2":["files/voices.50b4e27a58.bin",67446,8133],"fire~1":["files/voices.50b4e27a58.bin",75579,8637],"fire~0":["files/voices.50b4e27a58.bin",84216,33324],"familyfire~0":["files/voices.50b4e27a58.bin",117540,21741],"hit~2":["files/voices.50b4e27a58.bin",139281,8805],"hit~1":["files/voices.50b4e27a58.bin",148086,7125],"hit~0":["files/voices.50b4e27a58.bin",155211,7965],"half~0":["files/voices.50b4e27a58.bin",163176,19029],"goal~1":["files/voices.50b4e27a58.bin",182205,15357],"late~0":["files/voices.50b4e27a58.bin",197562,16701],"intro~1":["files/voices.50b4e27a58.bin",214263,30789],"intro~0":["files/voices.50b4e27a58.bin",245052,18021],"hurt~0":["files/voices.50b4e27a58.bin",263073,15861],"hit~3":["files/voices.50b4e27a58.bin",278934,7461],"mica5~0":["files/voices.50b4e27a58.bin",286395,19221],"mica10~0":["files/voices.50b4e27a58.bin",305616,16365],"loss~0":["files/voices.50b4e27a58.bin",321981,12837],"lead~1":["files/voices.50b4e27a58.bin",334818,10485],"lead~0":["files/voices.50b4e27a58.bin",345303,9981],"micAri~0":["files/voices.50b4e27a58.bin",355284,5781],"micankle~1":["files/voices.50b4e27a58.bin",361065,10989],"micankle~0":["files/voices.50b4e27a58.bin",372054,12165],"micAlex~0":["files/voices.50b4e27a58.bin",384219,5949],"micAda~0":["files/voices.50b4e27a58.bin",390168,5445],"micblock~0":["files/voices.50b4e27a58.bin",395613,6117],"micBea~0":["files/voices.50b4e27a58.bin",401730,5445],"micback~0":["files/voices.50b4e27a58.bin",407175,18213],"micassist~1":["files/voices.50b4e27a58.bin",425388,12333],"micassist~0":["files/voices.50b4e27a58.bin",437721,9813],"miccalc~0":["files/voices.50b4e27a58.bin",447534,7797],"micbrick~0":["files/voices.50b4e27a58.bin",455331,20901],"micbrace~0":["files/voices.50b4e27a58.bin",476232,7797],"micbox~0":["files/voices.50b4e27a58.bin",484029,9477],"micblock~1":["files/voices.50b4e27a58.bin",493506,9309],"miccook~0":["files/voices.50b4e27a58.bin",502815,9141],"miccookF~0":["files/voices.50b4e27a58.bin",511956,9981],"miccombo~0":["files/voices.50b4e27a58.bin",521937,15693],"micclear~0":["files/voices.50b4e27a58.bin",537630,11493],"micCharlie~0":["files/voices.50b4e27a58.bin",549123,6453],"micfeed~0":["files/voices.50b4e27a58.bin",555576,18045],"micEli~0":["files/voices.50b4e27a58.bin",573621,6285],"micdouble~0":["files/voices.50b4e27a58.bin",579906,8301],"micdeep~0":["files/voices.50b4e27a58.bin",588207,17205],"micDad~0":["files/voices.50b4e27a58.bin",605412,5781],"micg15~0":["files/voices.50b4e27a58.bin",611193,18717],"micg10~0":["files/voices.50b4e27a58.bin",629910,15693],"micg100~0":["files/voices.50b4e27a58.bin",645603,20733],"micfive~0":["files/voices.50b4e27a58.bin",666336,18213],"micfirst~0":["files/voices.50b4e27a58.bin",684549,8133],"micg40~0":["files/voices.50b4e27a58.bin",692682,18045],"micg35~0":["files/voices.50b4e27a58.bin",710727,19053],"micg30~0":["files/voices.50b4e27a58.bin",729780,15693],"micg25~0":["files/voices.50b4e27a58.bin",745473,18213],"micg20~0":["files/voices.50b4e27a58.bin",763686,18045],"micg60~0":["files/voices.50b4e27a58.bin",781731,18717],"micg5~0":["files/voices.50b4e27a58.bin",800448,15861],"micg55~0":["files/voices.50b4e27a58.bin",816309,18885],"micg50~0":["files/voices.50b4e27a58.bin",835194,16533],"micg45~0":["files/voices.50b4e27a58.bin",851727,18213],"micg85~0":["files/voices.50b4e27a58.bin",869940,17709],"micg80~0":["files/voices.50b4e27a58.bin",887649,17037],"micg75~0":["files/voices.50b4e27a58.bin",904686,19893],"micg70~0":["files/voices.50b4e27a58.bin",924579,17037],"micg65~0":["files/voices.50b4e27a58.bin",941616,19221],"micgoal~2":["files/voices.50b4e27a58.bin",960837,15357],"micgoal~1":["files/voices.50b4e27a58.bin",976194,15525],"micgoal~0":["files/voices.50b4e27a58.bin",991719,13845],"micg95~0":["files/voices.50b4e27a58.bin",1005564,19557],"micg90~0":["files/voices.50b4e27a58.bin",1025121,16365],"micIvy~0":["files/voices.50b4e27a58.bin",1041486,6285],"micheat~0":["files/voices.50b4e27a58.bin",1047771,7797],"michat~0":["files/voices.50b4e27a58.bin",1055568,17037],"micGrandpa~0":["files/voices.50b4e27a58.bin",1072605,6957],"micGrandma~0":["files/voices.50b4e27a58.bin",1079562,6957],"micKit~0":["files/voices.50b4e27a58.bin",1086519,4605],"micKai~0":["files/voices.50b4e27a58.bin",1091124,5949],"micJo~0":["files/voices.50b4e27a58.bin",1097073,6285],"micJovie~0":["files/voices.50b4e27a58.bin",1103358,6957],"micJay~0":["files/voices.50b4e27a58.bin",1110315,6285],"micLou~0":["files/voices.50b4e27a58.bin",1116600,6117],"miclong~0":["files/voices.50b4e27a58.bin",1122717,18717],"micline~0":["files/voices.50b4e27a58.bin",1141434,12165],"micLeo~0":["files/voices.50b4e27a58.bin",1153599,6621],"miclateGoal~0":["files/voices.50b4e27a58.bin",1160220,15189],"miconfire~0":["files/voices.50b4e27a58.bin",1175409,10149],"miconfireF~0":["files/voices.50b4e27a58.bin",1185558,11325],"micMom~0":["files/voices.50b4e27a58.bin",1196883,6285],"micMia~0":["files/voices.50b4e27a58.bin",1203168,5949],"micMax~0":["files/voices.50b4e27a58.bin",1209117,6117],"micpick3~0":["files/voices.50b4e27a58.bin",1215234,20229],"micperfect~1":["files/voices.50b4e27a58.bin",1235463,17373],"micperfect~0":["files/voices.50b4e27a58.bin",1252836,17709],"micpass~0":["files/voices.50b4e27a58.bin",1270545,9285],"micpair~0":["files/voices.50b4e27a58.bin",1279830,13173],"micSam~0":["files/voices.50b4e27a58.bin",1293003,6453],"micRio~0":["files/voices.50b4e27a58.bin",1299456,6453],"micRay~0":["files/voices.50b4e27a58.bin",1305909,6453],"micpower~0":["files/voices.50b4e27a58.bin",1312362,9813],"micpick~0":["files/voices.50b4e27a58.bin",1322175,7125],"micsheet~0":["files/voices.50b4e27a58.bin",1329300,16365],"micseason~0":["files/voices.50b4e27a58.bin",1345665,8301],"micsave~2":["files/voices.50b4e27a58.bin",1353966,7797],"micsave~1":["files/voices.50b4e27a58.bin",1361763,8805],"micsave~0":["files/voices.50b4e27a58.bin",1370568,8133],"micsteal~1":["files/voices.50b4e27a58.bin",1378701,8301],"micsteal~0":["files/voices.50b4e27a58.bin",1387002,6957],"micslide~1":["files/voices.50b4e27a58.bin",1393959,16029],"micslide~0":["files/voices.50b4e27a58.bin",1409988,9813],"micSky~0":["files/voices.50b4e27a58.bin",1419801,6957],"micthief~0":["files/voices.50b4e27a58.bin",1426758,16365],"micten~0":["files/voices.50b4e27a58.bin",1443123,15693],"micstuff~0":["files/voices.50b4e27a58.bin",1458816,7797],"micstop~0":["files/voices.50b4e27a58.bin",1466613,18045],"micsteal~2":["files/voices.50b4e27a58.bin",1484658,11325],"micUncle Matt~0":["files/voices.50b4e27a58.bin",1495983,7293],"micUncle Conner~0":["files/voices.50b4e27a58.bin",1503276,7797],"mictriple~0":["files/voices.50b4e27a58.bin",1511073,18717],"micthree~0":["files/voices.50b4e27a58.bin",1529790,8637],"micthread~0":["files/voices.50b4e27a58.bin",1538427,20733],"micwreck~2":["files/voices.50b4e27a58.bin",1559160,8301],"micwreck~1":["files/voices.50b4e27a58.bin",1567461,9645],"micwreck~0":["files/voices.50b4e27a58.bin",1577106,9141],"micwall~0":["files/voices.50b4e27a58.bin",1586247,16701],"micVic~0":["files/voices.50b4e27a58.bin",1602948,4941],"post~0":["files/voices.50b4e27a58.bin",1607889,4433],"passfire~1":["files/voices.50b4e27a58.bin",1612322,8469],"passfire~0":["files/voices.50b4e27a58.bin",1620791,8301],"micZac~0":["files/voices.50b4e27a58.bin",1629092,5781],"micwreck~3":["files/voices.50b4e27a58.bin",1634873,7797],"test~0":["files/voices.50b4e27a58.bin",1642670,14829],"start~0":["files/voices.50b4e27a58.bin",1657499,7797],"second~0":["files/voices.50b4e27a58.bin",1665296,18045],"redfire~0":["files/voices.50b4e27a58.bin",1683341,17877],"check~1":["files/voices.50b4e27a58.bin",1701218,4798],"bed":["files/music.86fb2561aa.bin",0,246745],"check~0":["files/voices.50b4e27a58.bin",1706016,3335],"win~0":["files/voices.50b4e27a58.bin",1709351,18381],"together~0":["files/voices.50b4e27a58.bin",1727732,17541],"fall~0":["files/voices.50b4e27a58.bin",1745273,3335],"crush~3":["files/voices.50b4e27a58.bin",1748608,4798],"crush~2":["files/voices.50b4e27a58.bin",1753406,4798],"crush~1":["files/voices.50b4e27a58.bin",1758204,5164],"crush~0":["files/voices.50b4e27a58.bin",1763368,4067],"gruntF~0":["files/effects.17fdf12ae9.bin",0,6627],"groan~0":["files/voices.50b4e27a58.bin",1767435,60858],"fall~2":["files/voices.50b4e27a58.bin",1828293,3335],"fall~1":["files/voices.50b4e27a58.bin",1831628,3335],"gruntM~0":["files/effects.17fdf12ae9.bin",6627,4798],"gruntF~4":["files/effects.17fdf12ae9.bin",11425,6261],"gruntF~3":["files/effects.17fdf12ae9.bin",17686,6627],"gruntF~2":["files/effects.17fdf12ae9.bin",24313,8455],"gruntF~1":["files/effects.17fdf12ae9.bin",32768,6261],"kick~0":["files/voices.50b4e27a58.bin",1834963,3335],"gruntM~4":["files/effects.17fdf12ae9.bin",39029,4798],"gruntM~3":["files/effects.17fdf12ae9.bin",43827,5164],"gruntM~2":["files/effects.17fdf12ae9.bin",48991,5530],"gruntM~1":["files/effects.17fdf12ae9.bin",54521,5530],"ooh~0":["files/voices.50b4e27a58.bin",1838298,39228],"kick~3":["files/voices.50b4e27a58.bin",1877526,2970],"kick~2":["files/voices.50b4e27a58.bin",1880496,3335],"kick~1":["files/voices.50b4e27a58.bin",1883831,3335],"whistle~0":["files/voices.50b4e27a58.bin",1887166,14673],"slide~0":["files/voices.50b4e27a58.bin",1901839,5895],"roar~0":["files/voices.50b4e27a58.bin",1907734,96907],"crunch":["files/effects.17fdf12ae9.bin",60051,10650],"beat":["files/music.86fb2561aa.bin",246745,296535],"boom":["files/effects.17fdf12ae9.bin",70701,47221],"bass":["files/music.86fb2561aa.bin",543280,296535],"attack":["files/music.86fb2561aa.bin",839815,415130],"epic":["files/music.86fb2561aa.bin",1254945,415130],"drums":["files/music.86fb2561aa.bin",1670075,415130],"danger":["files/music.86fb2561aa.bin",2085205,415130],"menu":["files/music.86fb2561aa.bin",2500335,415130],"stLoss":["files/effects.17fdf12ae9.bin",117922,96227],"guitar":["files/music.86fb2561aa.bin",2915465,415130],"stGoal":["files/effects.17fdf12ae9.bin",214149,61118],"stWin":["files/effects.17fdf12ae9.bin",275267,82330],"p0_ball~0":["files/voices.101587685b.bin",0,13653],"p0_cook~0":["files/voices.101587685b.bin",13653,10125],"p0_cook~1":["files/voices.101587685b.bin",23778,15669],"p0_fine~0":["files/voices.101587685b.bin",39447,13821],"p0_fruit~0":["files/voices.101587685b.bin",53268,10293],"p0_goal~0":["files/voices.101587685b.bin",63561,11133],"p0_goal~1":["files/voices.101587685b.bin",74694,18189],"p0_goal~2":["files/voices.101587685b.bin",92883,10125],"p0_hit~0":["files/voices.101587685b.bin",103008,11805],"p0_miss~0":["files/voices.101587685b.bin",114813,17349],"p0_shoot~0":["files/voices.101587685b.bin",132162,10461],"p0_shoot~1":["files/voices.101587685b.bin",142623,8613],"p0_start~0":["files/voices.101587685b.bin",151236,15837],"p0_win~0":["files/voices.101587685b.bin",167073,15333],"p1_ball~0":["files/voices.101587685b.bin",182406,5421],"p1_concede~0":["files/voices.101587685b.bin",187827,8949],"p1_goal~0":["files/voices.101587685b.bin",196776,10125],"p1_hit~0":["files/voices.101587685b.bin",206901,13317],"p1_run~0":["files/voices.101587685b.bin",220218,8781],"p1_start~0":["files/voices.101587685b.bin",228999,22221],"p1_tackle~0":["files/voices.101587685b.bin",251220,5253],"p1_tackle~1":["files/voices.101587685b.bin",256473,11973],"p1_tackle~2":["files/voices.101587685b.bin",268446,8949],"p1_tackle~3":["files/voices.101587685b.bin",277395,7773],"p1_win~0":["files/voices.101587685b.bin",285168,23565],"p2_assist~0":["files/voices.101587685b.bin",308733,20037],"p2_not~0":["files/voices.101587685b.bin",328770,9621],"p2_pass~0":["files/voices.101587685b.bin",338391,8445],"p2_pass~1":["files/voices.101587685b.bin",346836,9285],"p2_pass~2":["files/voices.101587685b.bin",356121,8781],"p2_start~0":["files/voices.101587685b.bin",364902,13821],"p2_start~1":["files/voices.101587685b.bin",378723,10797],"p2_tackle~0":["files/voices.101587685b.bin",389520,15165],"p2_win~0":["files/voices.101587685b.bin",404685,20205],"p2_worry~0":["files/voices.101587685b.bin",424890,13821],"p2_worry~1":["files/voices.101587685b.bin",438711,19197],"p3_concede~0":["files/voices.101587685b.bin",457908,10461],"p3_concede~1":["files/voices.101587685b.bin",468369,15333],"p3_hit~0":["files/voices.101587685b.bin",483702,11805],"p3_kid~0":["files/voices.101587685b.bin",495507,9285],"p3_kid~1":["files/voices.101587685b.bin",504792,14325],"p3_matt~0":["files/voices.101587685b.bin",519117,11805],"p3_not~0":["files/voices.101587685b.bin",530922,10629],"p3_save~0":["files/voices.101587685b.bin",541551,10461],"p3_save~1":["files/voices.101587685b.bin",552012,9621],"p3_save~2":["files/voices.101587685b.bin",561633,14997],"p3_start~0":["files/voices.101587685b.bin",576630,26421],"p3_start~1":["files/voices.101587685b.bin",603051,25245],"p3_win~0":["files/voices.101587685b.bin",628296,21045],"p3_yell~0":["files/voices.101587685b.bin",649341,8781],"p3_yell~1":["files/voices.101587685b.bin",658122,17181],"p3_yell~2":["files/voices.101587685b.bin",675303,10125],"p4_concede~0":["files/voices.101587685b.bin",685428,23733],"p4_kid~0":["files/voices.101587685b.bin",709161,13821],"p4_matt~0":["files/voices.101587685b.bin",722982,7437],"p4_pass~0":["files/voices.101587685b.bin",730419,15333],"p4_start~0":["files/voices.101587685b.bin",745752,19029],"p4_start~1":["files/voices.101587685b.bin",764781,18021],"p4_tackle~0":["files/voices.101587685b.bin",782802,12645],"p4_tackle~1":["files/voices.101587685b.bin",795447,14157],"p4_tackle~2":["files/voices.101587685b.bin",809604,9453],"p4_win~0":["files/voices.101587685b.bin",819057,18525],"p4_wreck~0":["files/voices.101587685b.bin",837582,14661],"p4_wreck~1":["files/voices.101587685b.bin",852243,8781],"p6_are~0":["files/voices.101587685b.bin",861024,5589],"p6_goal~0":["files/voices.101587685b.bin",866613,17517],"p6_hit~0":["files/voices.101587685b.bin",884130,12813],"p6_kid~0":["files/voices.101587685b.bin",896943,7605],"p6_pass~0":["files/voices.101587685b.bin",904548,26085],"p6_start~0":["files/voices.101587685b.bin",930633,12813],"p6_tackle~0":["files/voices.101587685b.bin",943446,7605],"p6_win~0":["files/voices.101587685b.bin",951051,14157],"p7_are~0":["files/voices.101587685b.bin",965208,10125],"p7_goal~0":["files/voices.101587685b.bin",975333,13821],"p7_hit~0":["files/voices.101587685b.bin",989154,14829],"p7_kid~0":["files/voices.101587685b.bin",1003983,12813],"p7_pass~0":["files/voices.101587685b.bin",1016796,7269],"p7_start~0":["files/voices.101587685b.bin",1024065,20037],"p7_tackle~0":["files/voices.101587685b.bin",1044102,14997],"p7_tackle~1":["files/voices.101587685b.bin",1059099,8613],"p7_win~0":["files/voices.101587685b.bin",1067712,19365],"miccalc~1":["files/voices.101587685b.bin",1087077,14157],"miccalc~2":["files/voices.101587685b.bin",1101234,17349],"micwreck~4":["files/voices.101587685b.bin",1118583,18525],"micwreck~5":["files/voices.101587685b.bin",1137108,16677],"micwreck~6":["files/voices.101587685b.bin",1153785,17181],"rules~0":["files/voices.101587685b.bin",1170966,19029],"rules~1":["files/voices.101587685b.bin",1189995,21885],"rules~2":["files/voices.101587685b.bin",1211880,24909],"champs~0":["files/voices.101587685b.bin",1236789,23229],"cup1~0":["files/voices.101587685b.bin",1260018,15669],"cup2~0":["files/voices.101587685b.bin",1275687,26253],"cup3~0":["files/voices.101587685b.bin",1301940,23061],"cupadv1~0":["files/voices.101587685b.bin",1325001,28605],"cupadv2~0":["files/voices.101587685b.bin",1353606,26085],"cupfinal~0":["files/voices.101587685b.bin",1379691,44565],"cuplate~0":["files/voices.101587685b.bin",1424256,16845],"cupout~0":["files/voices.101587685b.bin",1441101,14829],"cupqf~0":["files/voices.101587685b.bin",1455930,40701],"cupsf~0":["files/voices.101587685b.bin",1496631,34653],"cupstart~0":["files/voices.101587685b.bin",1531284,40701],"golden~0":["files/voices.101587685b.bin",1571985,22221],"lift~0":["files/voices.101587685b.bin",1594206,11133],"micConnor~0":["files/voices.101587685b.bin",1605339,5589],"miccup~0":["files/voices.101587685b.bin",1610928,13485],"miccup~1":["files/voices.101587685b.bin",1624413,20373],"micRex~0":["files/voices.101587685b.bin",1644786,5757],"monsters~0":["files/voices.101587685b.bin",1650543,17517],"win~1":["files/voices.101587685b.bin",1668060,18861],"win~2":["files/voices.101587685b.bin",1686921,22053],"p0_cup~0":["files/voices.101587685b.bin",1708974,20373],"p0_cup~1":["files/voices.101587685b.bin",1729347,18021],"p13_concede~0":["files/voices.101587685b.bin",1747368,14325],"p13_cup~0":["files/voices.101587685b.bin",1761693,11805],"p13_focus~0":["files/voices.101587685b.bin",1773498,11301],"p13_goal~0":["files/voices.101587685b.bin",1784799,14325],"p13_goal~1":["files/voices.101587685b.bin",1799124,12477],"p13_hit~0":["files/voices.101587685b.bin",1811601,23565],"p13_kid~0":["files/voices.101587685b.bin",1835166,11637],"p13_pass~0":["files/voices.101587685b.bin",1846803,13989],"p13_run~0":["files/voices.101587685b.bin",1860792,10797],"p13_run~1":["files/voices.101587685b.bin",1871589,16173],"p13_start~0":["files/voices.101587685b.bin",1887762,14325],"p13_start~1":["files/voices.101587685b.bin",1902087,15669],"p13_tackle~0":["files/voices.101587685b.bin",1917756,11637],"p13_win~0":["files/voices.101587685b.bin",1929393,21549],"p14_concede~0":["files/voices.101587685b.bin",1950942,10125],"p14_cup~0":["files/voices.101587685b.bin",1961067,12813],"p14_fact~0":["files/voices.101587685b.bin",1973880,17349],"p14_fact~1":["files/voices.101587685b.bin",1991229,17181],"p14_goal~0":["files/voices.847500720c.bin",0,16005],"p14_hit~0":["files/voices.847500720c.bin",16005,17013],"p14_kid~0":["files/voices.847500720c.bin",33018,9621],"p14_pass~0":["files/voices.847500720c.bin",42639,10461],"p14_same~0":["files/voices.847500720c.bin",53100,14325],"p14_save~0":["files/voices.847500720c.bin",67425,11301],"p14_save~1":["files/voices.847500720c.bin",78726,16677],"p14_start~0":["files/voices.847500720c.bin",95403,23733],"p14_tackle~0":["files/voices.847500720c.bin",119136,13989],"p14_win~0":["files/voices.847500720c.bin",133125,13989],"p1_cup~0":["files/voices.847500720c.bin",147114,25917],"p2_cup~0":["files/voices.847500720c.bin",173031,26757],"p3_cup~0":["files/voices.847500720c.bin",199788,17181],"p4_cup~0":["files/voices.847500720c.bin",216969,17517],"p5_concede~0":["files/voices.847500720c.bin",234486,21045],"p5_cup~0":["files/voices.847500720c.bin",255531,11133],"p5_goal~0":["files/voices.847500720c.bin",266664,18357],"p5_goal~1":["files/voices.847500720c.bin",285021,12645],"p5_hit~0":["files/voices.847500720c.bin",297666,13821],"p5_kid~0":["files/voices.847500720c.bin",311487,27429],"p5_pass~0":["files/voices.847500720c.bin",338916,14997],"p5_same~0":["files/voices.847500720c.bin",353913,9117],"p5_start~0":["files/voices.847500720c.bin",363030,20205],"p5_start~1":["files/voices.847500720c.bin",383235,19701],"p5_tackle~0":["files/voices.847500720c.bin",402936,10125],"p5_tackle~1":["files/voices.847500720c.bin",413061,16509],"p5_win~0":["files/voices.847500720c.bin",429570,17181],"p5_wreck~0":["files/voices.847500720c.bin",446751,8445],"p5_yell~0":["files/voices.847500720c.bin",455196,16509],"p6_cup~0":["files/voices.847500720c.bin",471705,19029],"p7_cup~0":["files/voices.847500720c.bin",490734,22053],"monwin~0":["files/voices.847500720c.bin",512787,18861],"monwin~1":["files/voices.847500720c.bin",531648,22053],"p0_sorry~0":["files/voices.847500720c.bin",553701,28437],"p1_happy~0":["files/voices.847500720c.bin",582138,20541],"p1_nudge~0":["files/voices.847500720c.bin",602679,30621],"p1_sad~0":["files/voices.847500720c.bin",633300,12141],"p1_sad~1":["files/voices.847500720c.bin",645441,16677],"p2_alone~0":["files/voices.847500720c.bin",662118,18861],"p2_happy~0":["files/voices.847500720c.bin",680979,17685],"p2_nudge~0":["files/voices.847500720c.bin",698664,19029],"p2_sad~0":["files/voices.847500720c.bin",717693,23229],"p2_sad~1":["files/voices.847500720c.bin",740922,12981],"p3_alone~0":["files/voices.847500720c.bin",753903,18693],"p3_happy~0":["files/voices.847500720c.bin",772596,11469],"p3_nudge~0":["files/voices.847500720c.bin",784065,18525],"p3_sad~0":["files/voices.847500720c.bin",802590,24405],"p3_sad~1":["files/voices.847500720c.bin",826995,12645],"p4_happy~0":["files/voices.847500720c.bin",839640,9285],"p4_nudge~0":["files/voices.847500720c.bin",848925,15165],"p4_sad~0":["files/voices.847500720c.bin",864090,19029],"p4_sad~1":["files/voices.847500720c.bin",883119,12813],"p13_happy~0":["files/voices.847500720c.bin",895932,11469],"p13_nudge~0":["files/voices.847500720c.bin",907401,20541],"p13_sad~0":["files/voices.847500720c.bin",927942,19365],"p13_sad~1":["files/voices.847500720c.bin",947307,18525],"p14_happy~0":["files/voices.847500720c.bin",965832,12477],"p14_nudge~0":["files/voices.847500720c.bin",978309,23061],"p14_sad~0":["files/voices.847500720c.bin",1001370,19029],"p14_sad~1":["files/voices.847500720c.bin",1020399,11805],"p5_happy~0":["files/voices.847500720c.bin",1032204,18021],"p5_nudge~0":["files/voices.847500720c.bin",1050225,11805],"p5_sad~0":["files/voices.847500720c.bin",1062030,20709],"p5_sad~1":["files/voices.847500720c.bin",1082739,12813],"p6_alone~0":["files/voices.847500720c.bin",1095552,20373],"p6_happy~0":["files/voices.847500720c.bin",1115925,16341],"p6_nudge~0":["files/voices.847500720c.bin",1132266,30117],"p6_sad~0":["files/voices.847500720c.bin",1162383,21717],"p6_sad~1":["files/voices.847500720c.bin",1184100,21381],"p7_happy~0":["files/voices.847500720c.bin",1205481,22557],"p7_nudge~0":["files/voices.847500720c.bin",1228038,16845],"p7_sad~0":["files/voices.847500720c.bin",1244883,14325],"p7_sad~1":["files/voices.847500720c.bin",1259208,16173],"rage~0":["files/voices.847500720c.bin",1275381,13821],"rage~1":["files/voices.847500720c.bin",1289202,17349],"solo~0":["files/voices.847500720c.bin",1306551,20541],"solo~1":["files/voices.847500720c.bin",1327092,17181],"spirit~0":["files/voices.847500720c.bin",1344273,13989],"p101_f1~0":["files/voices.847500720c.bin",1358262,21045],"p101_f2~0":["files/voices.847500720c.bin",1379307,20541],"p101_idle~0":["files/voices.847500720c.bin",1399848,12645],"p101_idle~1":["files/voices.847500720c.bin",1412493,6429],"p101_tackle~0":["files/voices.847500720c.bin",1418922,12477],"p101_tackle~1":["files/voices.847500720c.bin",1431399,12981],"p101_tackle~2":["files/voices.847500720c.bin",1444380,14661],"p104_catch~0":["files/voices.847500720c.bin",1459041,26421],"p104_concede~0":["files/voices.847500720c.bin",1485462,17349],"p104_f0~0":["files/voices.847500720c.bin",1502811,22221],"p104_f3~0":["files/voices.847500720c.bin",1525032,18693],"p104_f6~0":["files/voices.847500720c.bin",1543725,20037],"p104_goal~0":["files/voices.847500720c.bin",1563762,10125],"p104_lose~0":["files/voices.847500720c.bin",1573887,12981],"p104_tackle~0":["files/voices.847500720c.bin",1586868,12813],"p104_v2~0":["files/voices.847500720c.bin",1599681,20373],"p104_v3~0":["files/voices.847500720c.bin",1620054,22557],"p104_v4~0":["files/voices.847500720c.bin",1642611,13317],"p104_v5~0":["files/voices.847500720c.bin",1655928,21885],"p104_v6~0":["files/voices.847500720c.bin",1677813,17853],"p104_v7~0":["files/voices.847500720c.bin",1695666,23229],"p104_win~0":["files/voices.847500720c.bin",1718895,16341],"p201_f2~0":["files/voices.847500720c.bin",1735236,15837],"p201_f4~0":["files/voices.847500720c.bin",1751073,18525],"p201_goal~0":["files/voices.847500720c.bin",1769598,10965],"p201_idle~0":["files/voices.847500720c.bin",1780563,12645],"p201_idle~1":["files/voices.847500720c.bin",1793208,13821],"p201_tackle~0":["files/voices.847500720c.bin",1807029,17685],"p201_tackle~1":["files/voices.847500720c.bin",1824714,17013],"p203_catch~0":["files/voices.847500720c.bin",1841727,15501],"p203_concede~0":["files/voices.847500720c.bin",1857228,21213],"p203_f0~0":["files/voices.847500720c.bin",1878441,18525],"p203_f3~0":["files/voices.847500720c.bin",1896966,22389],"p203_f7~0":["files/voices.847500720c.bin",1919355,17853],"p203_goal~0":["files/voices.847500720c.bin",1937208,18021],"p203_idle~0":["files/voices.847500720c.bin",1955229,14829],"p203_lose~0":["files/voices.847500720c.bin",1970058,18189],"p203_tackle~0":["files/voices.847500720c.bin",1988247,9453],"p203_v1~0":["files/voices.847500720c.bin",1997700,23565],"p203_v3~0":["files/voices.749bbe7c96.bin",0,23397],"p203_v4~0":["files/voices.749bbe7c96.bin",23397,18189],"p203_v5~0":["files/voices.749bbe7c96.bin",41586,34485],"p203_v6~0":["files/voices.749bbe7c96.bin",76071,16509],"p203_v7~0":["files/voices.749bbe7c96.bin",92580,24573],"p203_win~0":["files/voices.749bbe7c96.bin",117153,20037],"p301_catch~0":["files/voices.749bbe7c96.bin",137190,7773],"p301_concede~0":["files/voices.749bbe7c96.bin",144963,19365],"p301_f0~0":["files/voices.749bbe7c96.bin",164328,21045],"p301_f3~0":["files/voices.749bbe7c96.bin",185373,21549],"p301_f6~0":["files/voices.749bbe7c96.bin",206922,21885],"p301_goal~0":["files/voices.749bbe7c96.bin",228807,27261],"p301_lose~0":["files/voices.749bbe7c96.bin",256068,21885],"p301_tackle~0":["files/voices.749bbe7c96.bin",277953,19365],"p301_v1~0":["files/voices.749bbe7c96.bin",297318,16845],"p301_v2~0":["files/voices.749bbe7c96.bin",314163,20541],"p301_v4~0":["files/voices.749bbe7c96.bin",334704,14661],"p301_v5~0":["files/voices.749bbe7c96.bin",349365,23061],"p301_v6~0":["files/voices.749bbe7c96.bin",372426,20205],"p301_v7~0":["files/voices.749bbe7c96.bin",392631,27765],"p301_win~0":["files/voices.749bbe7c96.bin",420396,23565],"p303_f5~0":["files/voices.749bbe7c96.bin",443961,24237],"p303_idle~0":["files/voices.749bbe7c96.bin",468198,13485],"p303_idle~1":["files/voices.749bbe7c96.bin",481683,18861],"p303_idle~2":["files/voices.749bbe7c96.bin",500544,15669],"p303_idle~3":["files/voices.749bbe7c96.bin",516213,12141],"p303_miss~0":["files/voices.749bbe7c96.bin",528354,10293],"p303_miss~1":["files/voices.749bbe7c96.bin",538647,15669],"p303_miss~2":["files/voices.749bbe7c96.bin",554316,8613],"p303_tackle~0":["files/voices.749bbe7c96.bin",562929,10965],"p402_f7~0":["files/voices.749bbe7c96.bin",573894,15333],"p402_goal~0":["files/voices.749bbe7c96.bin",589227,22221],"p402_idle~0":["files/voices.749bbe7c96.bin",611448,16845],"p402_idle~1":["files/voices.749bbe7c96.bin",628293,19197],"p402_tackle~0":["files/voices.749bbe7c96.bin",647490,5085],"p402_tackle~1":["files/voices.749bbe7c96.bin",652575,14493],"p404_catch~0":["files/voices.749bbe7c96.bin",667068,23733],"p404_concede~0":["files/voices.749bbe7c96.bin",690801,11469],"p404_f0~0":["files/voices.749bbe7c96.bin",702270,22221],"p404_f1~0":["files/voices.749bbe7c96.bin",724491,15837],"p404_f4~0":["files/voices.749bbe7c96.bin",740328,23229],"p404_goal~0":["files/voices.749bbe7c96.bin",763557,14661],"p404_lose~0":["files/voices.749bbe7c96.bin",778218,13653],"p404_tackle~0":["files/voices.749bbe7c96.bin",791871,20037],"p404_v1~0":["files/voices.749bbe7c96.bin",811908,20709],"p404_v2~0":["files/voices.749bbe7c96.bin",832617,14493],"p404_v3~0":["files/voices.749bbe7c96.bin",847110,17349],"p404_v5~0":["files/voices.749bbe7c96.bin",864459,18525],"p404_v6~0":["files/voices.749bbe7c96.bin",882984,13821],"p404_v7~0":["files/voices.749bbe7c96.bin",896805,14325],"p404_win~0":["files/voices.749bbe7c96.bin",911130,11637],"p501_f2~0":["files/voices.749bbe7c96.bin",922767,23397],"p501_idle~0":["files/voices.749bbe7c96.bin",946164,13317],"p501_idle~1":["files/voices.749bbe7c96.bin",959481,10629],"p501_idle~2":["files/voices.749bbe7c96.bin",970110,8445],"p501_miss~0":["files/voices.749bbe7c96.bin",978555,21381],"p501_tackle~0":["files/voices.749bbe7c96.bin",999936,14493],"p501_tackle~1":["files/voices.749bbe7c96.bin",1014429,10797],"p503_catch~0":["files/voices.749bbe7c96.bin",1025226,12981],"p503_concede~0":["files/voices.749bbe7c96.bin",1038207,16845],"p503_f0~0":["files/voices.749bbe7c96.bin",1055052,20205],"p503_f3~0":["files/voices.749bbe7c96.bin",1075257,17685],"p503_f4~0":["files/voices.749bbe7c96.bin",1092942,11805],"p503_goal~0":["files/voices.749bbe7c96.bin",1104747,15165],"p503_lose~0":["files/voices.749bbe7c96.bin",1119912,13149],"p503_tackle~0":["files/voices.749bbe7c96.bin",1133061,18357],"p503_v1~0":["files/voices.749bbe7c96.bin",1151418,22557],"p503_v2~0":["files/voices.749bbe7c96.bin",1173975,22893],"p503_v3~0":["files/voices.749bbe7c96.bin",1196868,13149],"p503_v4~0":["files/voices.749bbe7c96.bin",1210017,15837],"p503_v6~0":["files/voices.749bbe7c96.bin",1225854,17517],"p503_v7~0":["files/voices.749bbe7c96.bin",1243371,20541],"p503_win~0":["files/voices.749bbe7c96.bin",1263912,22725],"p601_catch~0":["files/voices.749bbe7c96.bin",1286637,19869],"p601_concede~0":["files/voices.749bbe7c96.bin",1306506,22053],"p601_f0~0":["files/voices.749bbe7c96.bin",1328559,23229],"p601_f3~0":["files/voices.749bbe7c96.bin",1351788,22557],"p601_f5~0":["files/voices.749bbe7c96.bin",1374345,17517],"p601_goal~0":["files/voices.749bbe7c96.bin",1391862,24405],"p601_lose~0":["files/voices.749bbe7c96.bin",1416267,16677],"p601_tackle~0":["files/voices.749bbe7c96.bin",1432944,17181],"p601_v1~0":["files/voices.749bbe7c96.bin",1450125,26925],"p601_v2~0":["files/voices.749bbe7c96.bin",1477050,21045],"p601_v3~0":["files/voices.749bbe7c96.bin",1498095,14661],"p601_v4~0":["files/voices.749bbe7c96.bin",1512756,11805],"p601_v5~0":["files/voices.749bbe7c96.bin",1524561,22053],"p601_v7~0":["files/voices.749bbe7c96.bin",1546614,20541],"p601_win~0":["files/voices.749bbe7c96.bin",1567155,19701],"p604_f6~0":["files/voices.749bbe7c96.bin",1586856,17013],"p604_idle~0":["files/voices.749bbe7c96.bin",1603869,18357],"p604_idle~1":["files/voices.749bbe7c96.bin",1622226,13653],"p604_shoot~0":["files/voices.749bbe7c96.bin",1635879,9957],"p604_shoot~1":["files/voices.749bbe7c96.bin",1645836,4749],"p604_tackle~0":["files/voices.749bbe7c96.bin",1650585,15333],"p702_catch~0":["files/voices.749bbe7c96.bin",1665918,19197],"p702_concede~0":["files/voices.749bbe7c96.bin",1685115,17685],"p702_f0~0":["files/voices.749bbe7c96.bin",1702800,19701],"p702_f1~0":["files/voices.749bbe7c96.bin",1722501,15837],"p702_f3~0":["files/voices.749bbe7c96.bin",1738338,23901],"p702_goal~0":["files/voices.749bbe7c96.bin",1762239,21381],"p702_lose~0":["files/voices.749bbe7c96.bin",1783620,26757],"p702_tackle~0":["files/voices.749bbe7c96.bin",1810377,10293],"p702_v1~0":["files/voices.749bbe7c96.bin",1820670,21717],"p702_v2~0":["files/voices.749bbe7c96.bin",1842387,21885],"p702_v3~0":["files/voices.749bbe7c96.bin",1864272,22053],"p702_v4~0":["files/voices.749bbe7c96.bin",1886325,17853],"p702_v5~0":["files/voices.749bbe7c96.bin",1904178,24405],"p702_v6~0":["files/voices.749bbe7c96.bin",1928583,24573],"p702_win~0":["files/voices.749bbe7c96.bin",1953156,16677],"p704_f7~0":["files/voices.749bbe7c96.bin",1969833,23733],"p704_flop~0":["files/voices.749bbe7c96.bin",1993566,31629],"p704_flop~1":["files/voices.426db94665.bin",0,16677],"p704_flop~2":["files/voices.426db94665.bin",16677,17853],"p704_goal~0":["files/voices.426db94665.bin",34530,18021],"p704_idle~0":["files/voices.426db94665.bin",52551,28941],"p3_beer~0":["files/voices.426db94665.bin",81492,22725],"p3_beer~1":["files/voices.426db94665.bin",104217,16509],"p3_beer~2":["files/voices.426db94665.bin",120726,19869],"p3_beer~3":["files/voices.426db94665.bin",140595,19029],"p3_beer~4":["files/voices.426db94665.bin",159624,18189],"p3_beer~5":["files/voices.426db94665.bin",177813,14325],"p3_concede~2":["files/voices.426db94665.bin",192138,14997],"p3_concede~3":["files/voices.426db94665.bin",207135,14325],"p3_goal~0":["files/voices.426db94665.bin",221460,20877],"p3_goal~1":["files/voices.426db94665.bin",242337,20541],"p3_hit~1":["files/voices.426db94665.bin",262878,16845],"p3_hit~2":["files/voices.426db94665.bin",279723,18021],"p3_kid~2":["files/voices.426db94665.bin",297744,17685],"p3_kid~3":["files/voices.426db94665.bin",315429,18189],"p3_kid~4":["files/voices.426db94665.bin",333618,14997],"p3_lose~0":["files/voices.426db94665.bin",348615,12645],"p3_lose~1":["files/voices.426db94665.bin",361260,18525],"p3_pack~0":["files/voices.426db94665.bin",379785,26421],"p3_pack~1":["files/voices.426db94665.bin",406206,18021],"p3_pack~2":["files/voices.426db94665.bin",424227,22725],"p3_pack~3":["files/voices.426db94665.bin",446952,17685],"p3_pack~4":["files/voices.426db94665.bin",464637,17853],"p3_pack~5":["files/voices.426db94665.bin",482490,18021],"p3_save~3":["files/voices.426db94665.bin",500511,19701],"p3_save~4":["files/voices.426db94665.bin",520212,14661],"p3_save~5":["files/voices.426db94665.bin",534873,17181],"p3_save~6":["files/voices.426db94665.bin",552054,19365],"p3_save~7":["files/voices.426db94665.bin",571419,17349],"p3_save~8":["files/voices.426db94665.bin",588768,16845],"p3_start~2":["files/voices.426db94665.bin",605613,19701],"p3_start~3":["files/voices.426db94665.bin",625314,22389],"p3_vs1~0":["files/voices.426db94665.bin",647703,18693],"p3_vs4~0":["files/voices.426db94665.bin",666396,23229],"p3_vs6~0":["files/voices.426db94665.bin",689625,23733],"p3_vs7~0":["files/voices.426db94665.bin",713358,18189],"p3_win~1":["files/voices.426db94665.bin",731547,18861],"p3_win~2":["files/voices.426db94665.bin",750408,19029],"p3_wreck~0":["files/voices.426db94665.bin",769437,14325],"p3_wreck~1":["files/voices.426db94665.bin",783762,23901],"p3_yell~3":["files/voices.426db94665.bin",807663,20541],"p3_yell~4":["files/voices.426db94665.bin",828204,16005],"p3_yell~5":["files/voices.426db94665.bin",844209,17181],"p3_yell~6":["files/voices.426db94665.bin",861390,16845],"cheap~0":["files/voices.426db94665.bin",878235,18525],"cheap~1":["files/voices.426db94665.bin",896760,11637],"flop~0":["files/voices.426db94665.bin",908397,22221],"foe1~0":["files/voices.426db94665.bin",930618,26085],"foe2~0":["files/voices.426db94665.bin",956703,27597],"foe3~0":["files/voices.426db94665.bin",984300,21381],"foe4~0":["files/voices.426db94665.bin",1005681,24909],"foe5~0":["files/voices.426db94665.bin",1030590,19029],"foe6~0":["files/voices.426db94665.bin",1049619,25077],"foe7~0":["files/voices.426db94665.bin",1074696,35661],"wild~0":["files/voices.426db94665.bin",1110357,15165],"career~0":["files/voices.426db94665.bin",1125522,30285],"champstart~0":["files/voices.426db94665.bin",1155807,27261],"lastyear~0":["files/voices.426db94665.bin",1183068,22725],"micbca~0":["files/voices.426db94665.bin",1205793,14997],"micbcg~0":["files/voices.426db94665.bin",1220790,18693],"micbch~0":["files/voices.426db94665.bin",1239483,14661],"micbcs~0":["files/voices.426db94665.bin",1254144,15669],"micbsg~0":["files/voices.426db94665.bin",1269813,14661],"micDaisy~0":["files/voices.426db94665.bin",1284474,8613],"micdean~0":["files/voices.426db94665.bin",1293087,21045],"micDom~0":["files/voices.426db94665.bin",1314132,5421],"micGino~0":["files/voices.426db94665.bin",1319553,5925],"michaaland~0":["files/voices.426db94665.bin",1325478,23397],"micHank~0":["files/voices.426db94665.bin",1348875,4749],"micheld~0":["files/voices.426db94665.bin",1353624,14829],"miclegend~0":["files/voices.426db94665.bin",1368453,21717],"miclegend~1":["files/voices.426db94665.bin",1390170,16173],"miclegend~2":["files/voices.426db94665.bin",1406343,13821],"micmessi~0":["files/voices.426db94665.bin",1420164,23565],"micpass~1":["files/voices.426db94665.bin",1443729,8109],"micpass~2":["files/voices.426db94665.bin",1451838,10797],"micrank1~0":["files/voices.426db94665.bin",1462635,14829],"micrank2~0":["files/voices.426db94665.bin",1477464,10629],"micrank3~0":["files/voices.426db94665.bin",1488093,9957],"micrca~0":["files/voices.426db94665.bin",1498050,14997],"micrcg~0":["files/voices.426db94665.bin",1513047,15669],"micrch~0":["files/voices.426db94665.bin",1528716,18189],"micrcs~0":["files/voices.426db94665.bin",1546905,18693],"micrma~0":["files/voices.426db94665.bin",1565598,17181],"micrmg~0":["files/voices.426db94665.bin",1582779,16173],"micrmh~0":["files/voices.426db94665.bin",1598952,16509],"micrms~0":["files/voices.426db94665.bin",1615461,17349],"micrsa~0":["files/voices.426db94665.bin",1632810,18357],"micrsg~0":["files/voices.426db94665.bin",1651167,17685],"micrsh~0":["files/voices.426db94665.bin",1668852,17181],"micrss~0":["files/voices.426db94665.bin",1686033,18021],"newyear~0":["files/voices.426db94665.bin",1704054,16509],"record~0":["files/voices.426db94665.bin",1720563,10629],"record~1":["files/voices.426db94665.bin",1731192,19029],"record~2":["files/voices.426db94665.bin",1750221,11973],"retire~0":["files/voices.426db94665.bin",1762194,21717],"p3_chdown~0":["files/voices.426db94665.bin",1783911,16509],"p3_chdown~1":["files/voices.426db94665.bin",1800420,15501],"p3_chlose~0":["files/voices.426db94665.bin",1815921,19701],"p3_chmiss~0":["files/voices.426db94665.bin",1835622,18525],"p3_chmiss~1":["files/voices.426db94665.bin",1854147,13485],"p3_chmiss~2":["files/voices.426db94665.bin",1867632,17349],"p3_chpass~0":["files/voices.426db94665.bin",1884981,17517],"p3_chpass~1":["files/voices.426db94665.bin",1902498,17517],"p3_chstart~0":["files/voices.426db94665.bin",1920015,19701],"p3_chstart~1":["files/voices.426db94665.bin",1939716,17013],"p3_chtake~0":["files/voices.426db94665.bin",1956729,11805],"p3_chtake~1":["files/voices.426db94665.bin",1968534,15333],"p3_chwin~0":["files/voices.426db94665.bin",1983867,22389],"p3_chwin~1":["files/voices.3e5b06563c.bin",0,20709],"p3_ch~0":["files/voices.3e5b06563c.bin",20709,15501],"p3_ch~1":["files/voices.3e5b06563c.bin",36210,17181],"p3_ch~2":["files/voices.3e5b06563c.bin",53391,20205],"p3_ch~3":["files/voices.3e5b06563c.bin",73596,17181],"p3_ch~4":["files/voices.3e5b06563c.bin",90777,22725],"p3_ch~5":["files/voices.3e5b06563c.bin",113502,12645],"p3_kid~5":["files/voices.3e5b06563c.bin",126147,19533],"p3_kid~6":["files/voices.3e5b06563c.bin",145680,19197],"micBella~0":["files/voices.3e5b06563c.bin",164877,5925],"micEnzo~0":["files/voices.3e5b06563c.bin",170802,7269],"micRocco~0":["files/voices.3e5b06563c.bin",178071,8109],"cupsecond~0":["files/voices.3e5b06563c.bin",186180,25917],"cupsecond~1":["files/voices.3e5b06563c.bin",212097,20877],"cuptick~0":["files/voices.3e5b06563c.bin",232974,23733],"flat~0":["files/voices.3e5b06563c.bin",256707,12477],"flat~1":["files/voices.3e5b06563c.bin",269184,13989],"flat~2":["files/voices.3e5b06563c.bin",283173,9285],"lhsopen~0":["files/voices.3e5b06563c.bin",292458,16845],"lhswon~0":["files/voices.3e5b06563c.bin",309303,34149],"replay~0":["files/voices.3e5b06563c.bin",343452,12141],"replay~1":["files/voices.3e5b06563c.bin",355593,9117],"why0~0":["files/voices.3e5b06563c.bin",364710,50445],"why1~0":["files/voices.3e5b06563c.bin",415155,38853],"why2~0":["files/voices.3e5b06563c.bin",454008,37005],"why3~0":["files/voices.3e5b06563c.bin",491013,36669],"why4~0":["files/voices.3e5b06563c.bin",527682,38853],"why5~0":["files/voices.3e5b06563c.bin",566535,31965],"why6~0":["files/voices.3e5b06563c.bin",598500,33981],"why7~0":["files/voices.3e5b06563c.bin",632481,33981],"p0_mob~0":["files/voices.3e5b06563c.bin",666462,20541],"p0_mob~1":["files/voices.3e5b06563c.bin",687003,14661],"p0_party~0":["files/voices.3e5b06563c.bin",701664,19365],"p0_party~1":["files/voices.3e5b06563c.bin",721029,21045],"p0_party~2":["files/voices.3e5b06563c.bin",742074,10629],"p0_why~0":["files/voices.3e5b06563c.bin",752703,27597],"p104_why~0":["files/voices.3e5b06563c.bin",780300,40365],"p13_mob~0":["files/voices.3e5b06563c.bin",820665,16677],"p13_party~0":["files/voices.3e5b06563c.bin",837342,13821],"p13_party~1":["files/voices.3e5b06563c.bin",851163,21717],"p14_mob~0":["files/voices.3e5b06563c.bin",872880,20373],"p14_party~0":["files/voices.3e5b06563c.bin",893253,11805],"p14_party~1":["files/voices.3e5b06563c.bin",905058,12141],"p1_mob~0":["files/voices.3e5b06563c.bin",917199,11133],"p1_mob~1":["files/voices.3e5b06563c.bin",928332,15837],"p1_party~0":["files/voices.3e5b06563c.bin",944169,29445],"p1_party~1":["files/voices.3e5b06563c.bin",973614,14829],"p1_why~0":["files/voices.3e5b06563c.bin",988443,21885],"p203_why~0":["files/voices.3e5b06563c.bin",1010328,34989],"p2_goal~0":["files/voices.3e5b06563c.bin",1045317,15165],"p2_goal~1":["files/voices.3e5b06563c.bin",1060482,21549],"p2_mob~0":["files/voices.3e5b06563c.bin",1082031,22221],"p2_mob~1":["files/voices.3e5b06563c.bin",1104252,19029],"p2_party~0":["files/voices.3e5b06563c.bin",1123281,21381],"p2_party~1":["files/voices.3e5b06563c.bin",1144662,18693],"p2_why~0":["files/voices.3e5b06563c.bin",1163355,23565],"p301_why~0":["files/voices.3e5b06563c.bin",1186920,30285],"p3_mob~0":["files/voices.3e5b06563c.bin",1217205,19029],"p3_mob~1":["files/voices.3e5b06563c.bin",1236234,14997],"p3_why~0":["files/voices.3e5b06563c.bin",1251231,22053],"p404_why~0":["files/voices.3e5b06563c.bin",1273284,44565],"p4_goal~0":["files/voices.3e5b06563c.bin",1317849,14493],"p4_goal~1":["files/voices.3e5b06563c.bin",1332342,10125],"p4_mob~0":["files/voices.3e5b06563c.bin",1342467,10293],"p4_party~0":["files/voices.3e5b06563c.bin",1352760,21381],"p4_party~1":["files/voices.3e5b06563c.bin",1374141,17013],"p4_why~0":["files/voices.3e5b06563c.bin",1391154,27765],"p503_why~0":["files/voices.3e5b06563c.bin",1418919,35493],"p5_mob~0":["files/voices.3e5b06563c.bin",1454412,17685],"p5_mob~1":["files/voices.3e5b06563c.bin",1472097,21381],"p5_party~0":["files/voices.3e5b06563c.bin",1493478,14661],"p5_party~1":["files/voices.3e5b06563c.bin",1508139,20541],"p601_why~0":["files/voices.3e5b06563c.bin",1528680,31965],"p6_mob~0":["files/voices.3e5b06563c.bin",1560645,24237],"p6_party~0":["files/voices.3e5b06563c.bin",1584882,20037],"p6_party~1":["files/voices.3e5b06563c.bin",1604919,20709],"p702_why~0":["files/voices.3e5b06563c.bin",1625628,41373],"p7_mob~0":["files/voices.3e5b06563c.bin",1667001,23397],"p7_party~0":["files/voices.3e5b06563c.bin",1690398,19533],"p7_party~1":["files/voices.3e5b06563c.bin",1709931,20373],"gemdia~0":["files/voices.3e5b06563c.bin",1730304,20037],"gemdone~0":["files/voices.3e5b06563c.bin",1750341,30117],"gemleg~0":["files/voices.3e5b06563c.bin",1780458,20877],"gemup~0":["files/voices.3e5b06563c.bin",1801335,14997],"newgem~0":["files/voices.3e5b06563c.bin",1816332,17517],"newgem~1":["files/voices.3e5b06563c.bin",1833849,15165],"p0_gem~0":["files/voices.3e5b06563c.bin",1849014,15669],"p0_gem~1":["files/voices.3e5b06563c.bin",1864683,14493],"p0_gem~2":["files/voices.3e5b06563c.bin",1879176,13989],"p3_gem~0":["files/voices.3e5b06563c.bin",1893165,16341],"p3_gem~1":["files/voices.3e5b06563c.bin",1909506,15501],"bzBass":["files/shootout.ad7aab8ddc.bin",0,234102],"bzDrums":["files/shootout.ad7aab8ddc.bin",234102,234102],"bzGuitar":["files/shootout.ad7aab8ddc.bin",468204,234102],"bzLead":["files/shootout.ad7aab8ddc.bin",702306,234102],"bzSynth":["files/shootout.ad7aab8ddc.bin",936408,234102],"heart":["files/effects.17fdf12ae9.bin",357597,10494],"thru":["files/effects.17fdf12ae9.bin",368091,5009],"blitz~0":["files/voices.3e5b06563c.bin",1925007,15333],"bzbull~0":["files/voices.3e5b06563c.bin",1940340,13989],"bzgold~0":["files/voices.3e5b06563c.bin",1954329,17349],"bzlast~0":["files/voices.3e5b06563c.bin",1971678,14325],"bzover~0":["files/voices.3e5b06563c.bin",1986003,22221],"bzsave~0":["files/voices.3baca62055.bin",0,20205],"bzsd~0":["files/voices.3baca62055.bin",20205,17349],"bzwide~0":["files/voices.3baca62055.bin",37554,13485],"cup4~0":["files/voices.3baca62055.bin",51039,22557],"bikestop~0":["files/voices.3baca62055.bin",73596,22893],"bike~0":["files/voices.3baca62055.bin",96489,16341],"bike~1":["files/voices.3baca62055.bin",112830,23565],"bike~2":["files/voices.3baca62055.bin",136395,19029],"mdankle~0":["files/voices.3baca62055.bin",155424,8949],"mdapoc~0":["files/voices.3baca62055.bin",164373,11469],"mdbuzz~0":["files/voices.3baca62055.bin",175842,8613],"mdcome~0":["files/voices.3baca62055.bin",184455,11301],"mddko~0":["files/voices.3baca62055.bin",195756,10629],"mdds~0":["files/voices.3baca62055.bin",206385,7941],"mdlast~0":["files/voices.3baca62055.bin",214326,13149],"mdopen~0":["files/voices.3baca62055.bin",227475,20205],"mdpayback~0":["files/voices.3baca62055.bin",247680,6933],"mdpuppet~0":["files/voices.3baca62055.bin",254613,8949],"mdrob~0":["files/voices.3baca62055.bin",263562,10965],"mdstreet~0":["files/voices.3baca62055.bin",274527,11301],"mdtko~0":["files/voices.3baca62055.bin",285828,10293],"mdts~0":["files/voices.3baca62055.bin",296121,8949],"mduntouch~0":["files/voices.3baca62055.bin",305070,9453],"mdwall~0":["files/voices.3baca62055.bin",314523,9117],"mdwreck~0":["files/voices.3baca62055.bin",323640,10293],"gembackyard~0":["files/voices.3baca62055.bin",333933,17013],"gemgolden~0":["files/voices.3baca62055.bin",350946,16845],"gemhouse~0":["files/voices.3baca62055.bin",367791,17853],"gemseason~0":["files/voices.3baca62055.bin",385644,20877],"p0_siu~0":["files/voices.3baca62055.bin",406521,13341],"p0_siu~1":["files/voices.3baca62055.bin",419862,14349]}, SAY={"base":{"test":["HOUSE RULES... SOCCER!"],"intro":["Welcome... to HOUSE RULES SOCCER!","HOUSE RULES! No fouls! No cards! NO mercy!"],"start":["FIGHT for it!"],"goal":["ENEMY goal!","They strike! Hit them BACK!"],"equal":["All square! It's WAR!","Dead even!"],"lead":["You TAKE the lead!","You SEIZE the lead!"],"fire":["IGNITE!","Golden strike!","UNLEASH it!"],"familyfire":["FAMILY... FIRE! UNSTOPPABLE!"],"redfire":["ENEMY on FIRE! SURVIVE!"],"passfire":["Perfect link!","LOCKED ON!"],"box":["Get OUT of my box!","REJECTED!"],"hit":["KNOCKDOWN!","FLATTENED!","DESTROYED!","CRUSHED!"],"post":["OFF the wall!"],"half":["HALF time! House rules STILL apply!"],"second":["Second half! FINISH the job!"],"late":["Thirty seconds! NO mercy!"],"win":["VICTORY! TOTAL domination!","The MONSTERS of the Midwest... WIN!","VICTORY! The house ALWAYS wins!"],"loss":["You have been DEFEATED!"],"draw":["DRAW! Nobody survives!"],"together":["Now THAT'S a family that works together!"],"hurt":["That had to HURT!"],"rules":["House rules! You can check ANYBODY!","House rules! If it MOVES... you can HIT it!","No whistles! No fouls! Check EVERYBODY!"],"monsters":["MONSTERS... of the MIDWEST!"],"cupstart":["Eight houses enter. SEVEN will fall. This... is LAST HOUSE STANDING!"],"cupqf":["LAST HOUSE STANDING! The QUARTERFINAL! Lose... and your house FALLS!"],"cupsf":["The SEMIFINAL! Four houses left! LEGENDS are made right here!"],"cupfinal":["This is IT! The FINAL! Everything you have EVER worked for... comes down to THIS!"],"golden":["GOLDEN GOAL! Next goal... WINS!"],"cupadv1":["Your house... still STANDS! On to the SEMIFINAL!"],"cupadv2":["ONE match from IMMORTALITY! On to the FINAL!"],"cupout":["Your house... has FALLEN!"],"champs":["CHAMPIONS! CHAMPIONS! CHAMPIONS!"],"lift":["LIFT that TROPHY!"],"cup1":["The WARHORN has a new KING!"],"cup2":["The STORMKEEP has FALLEN! The house is YOURS!"],"cup3":["The JUGGERNAUT! You are... LEGENDS!"],"cuplate":["Thirty seconds... from GLORY!"],"monwin":["The MONSTERS of the Midwest... WIN!","VICTORY! The house ALWAYS wins!"],"rage":["The rivals are FURIOUS!","They're playing HARDER! Here they COME!"],"solo":["Family Fire? More like CHARLIE fire!","The family... is NOT impressed!"],"spirit":["The TEAM... is BACK!"],"foe1":["INFERNO! They hit first... and they hit LATE!"],"foe2":["The ROYALS! So polite... so DANGEROUS!"],"foe3":["The TIDE! All gas... NO aim!"],"foe4":["The WOLVES! One bites... they ALL bite!"],"foe5":["The LEGENDS! They tried their BEST!"],"foe6":["The CRUSHERS! Slow feet... HEAVY boots!"],"foe7":["DEEP DISH UNITED! Mamma mia! Here come the drama kings!"],"cheap":["NOWHERE near the ball! DIRTY!","What did he ever do to YOU?!"],"flop":["OH, the DRAMA! Give that man a TROPHY!"],"wild":["That one... left the STADIUM!"],"career":["TWENTY seasons! ONE family! Your career starts NOW!"],"newyear":["A brand NEW season begins!"],"champstart":["The season is OVER! Now... the CHAMPIONSHIP!"],"lastyear":["The FINAL season! Make it LEGENDARY!"],"retire":["TWENTY years! A HALL OF FAME career!"],"record":["NEW LEAGUE RECORD!","HISTORY! That record is SHATTERED!","Tear up the record book!"],"lhsopen":["LAST... HOUSE... STANDING!"],"why0":["The MONSTERS of the Midwest! One family! One kitchen table! One empty space... for a TROPHY!"],"why1":["INFERNO! ONE goal short last year! They came back... for REVENGE!"],"why2":["The ROYALS! One empty shelf in the palace! They came... to FILL it!"],"why3":["The TIDE! They already TOLD everyone they won! Now... they have to DO it!"],"why4":["The WOLVES! Their old captain NEVER lifted this trophy! They hunt... for HIM!"],"why5":["The LAKESIDE LEGENDS! Win this... and they SAVE their summer camp!"],"why6":["The CRUSHERS! An entire TOWN drove through the night... to see THIS!"],"why7":["DEEP DISH! Nonna turns NINETY! And they PROMISED her this trophy!"],"lhswon":["There is only ONE... HOUSE... STANDING! And it is YOURS!"],"cupsecond":["Second half! THIS is where legends are MADE!","Nobody remembers second place! FIGHT!"],"cuptick":["Thirty seconds! Your HOUSE... is on the LINE!"],"replay":["Let's see that AGAIN!","Look at THIS!"],"flat":["He took the goalie WITH it!","The goalie is in the NET!","GOODNIGHT, goalie!"],"newgem":["A NEW GEM... for THE IMMORTAL!","Look at that trophy SHINE!"],"gemdia":["A DIAMOND! For an ALL-TIME record!"],"gemup":["That gem just got BIGGER!"],"gemleg":["A LEGEND's piece... for a LEGEND's trophy!"],"gemdone":["THE IMMORTAL is COMPLETE! There has NEVER been another like it!"],"blitz":["LAST... BOOT... BLITZ!"],"bzbull":["BULLSEYE! TWO points!"],"bzgold":["The GOLDEN BALL! Worth DOUBLE!"],"bzsd":["SUDDEN DEATH! One shot each!"],"bzsave":["Oh, he got ALL of that! SAVED!"],"bzwide":["That one's in the PARKING LOT!"],"bzlast":["This is for EVERYTHING!"],"bzover":["The BLITZ is OVER! What a FINISH!"],"cup4":["The THUNDERCROWN! CHAMPIONS of the season!"],"bike":["BICYCLE KICK! Are you KIDDING me?!","UPSIDE DOWN! The whole STADIUM just SHOOK!","OVER the HEAD! EVERYBODY goes DOWN!"],"bikestop":["He STOPPED the BICYCLE KICK?! UNREAL!"],"mdstreet":["STREET FIGHTER!"],"mdlast":["LAST MAN STANDING!"],"mdwreck":["WRECKING BALL!"],"mddko":["DOUBLE KNOCKOUT!"],"mdtko":["TRIPLE KNOCKOUT!"],"mdds":["DOUBLE STRIKE!"],"mdts":["TRIPLE STRIKE!"],"mdapoc":["GOAL-POCALYPSE!"],"mdankle":["ANKLE BREAKER!"],"mdpayback":["PAYBACK!"],"mdpuppet":["PUPPET MASTER!"],"mdrob":["HIGHWAY ROBBERY!"],"mdwall":["BRICK WALL!"],"mduntouch":["UNTOUCHABLE!"],"mdbuzz":["BUZZER BEATER!"],"mdcome":["COMEBACK KINGS!"],"mdopen":["MEDALS! Let's see what you EARNED!"],"gembackyard":["A new gem... for the WARHORN!"],"gemhouse":["The STORMKEEP... shines BRIGHTER!"],"gemgolden":["The JUGGERNAUT... has a new GEM!"],"gemseason":["The THUNDERCROWN... claims another STONE!"]},"mic":{"hat":["HAT TRICK! Total DOMINATION!"],"season":["THIS season!"],"double":["Double assist!"],"triple":["TRIPLE assist! Mastermind!"],"feed":["ANOTHER assist! RUTHLESS!"],"assist":["DEADLY assist!","Set up... for the KILL!"],"deep":["LONG range! ANNIHILATED!"],"lateGoal":["CLUTCH! At the DEATH!"],"combo":["C-C-COMBO! DEVASTATING!"],"first":["FIRST strike!"],"brace":["DOUBLE strike!"],"goal":["GOAL! BURIED it!","GOAL! OBLITERATED!","GOAL! No MERCY!"],"perfect":["PERFECT strike! ANNIHILATION!","GOLDEN strike! WRECKED them!"],"save":["DENIED!","SHUT down!","NOT today!"],"power":["STOPPED the rocket!"],"wall":["Three saves! FORTRESS!"],"five":["FIVE saves! IMPENETRABLE!"],"ten":["TEN saves! IMMORTAL!"],"box":["OWNS the box!"],"sheet":["CLEAN sheet! FLAWLESS!"],"steal":["STOLEN!","RIPPED away!","Taken by FORCE!"],"thief":["Three steals! RUTHLESS!"],"clear":["LAST second tackle!"],"slide":["Chopped DOWN!","SLIDE! DEMOLISHED!"],"wreck":["BRUTAL hit!","BONE crusher!","WIPED out!","LIGHTS out!","That's LEGAL here! HOUSE RULES!","NO foul! HOUSE RULES!","CHECKED! House rules, baby!"],"pick":["INTERCEPTED!"],"pick3":["Three interceptions! MIND reader!"],"block":["BLOCKED!","Body on the line!"],"line":["Cleared OFF the line!"],"long":["LONG range! Target LOCKED!"],"pass":["Moves PAST...","LEAPS over...","BLOWS right by..."],"thread":["Three perfect passes! LETHAL!"],"ankle":["Ankles... BROKEN!","LEFT in the dust!"],"stuff":["STUFFED!"],"brick":["FIVE more saves! UNBREAKABLE!"],"stop":["FIVE steals! LOCKDOWN!"],"three":["THREE goals!"],"a5":["FIVE assists! UNSTOPPABLE!"],"a10":["TEN assists! GODLIKE!"],"back":["From the BACK line! SAVAGE!"],"pair":["DENIED... AGAIN!"],"cook":["He's COOKING!"],"cookF":["She's COOKING!"],"heat":["Heating UP!"],"onfire":["He's ON FIRE!"],"onfireF":["She's ON FIRE!"],"calc":["CALCULATED!","Oh, that was CALCULATED!","CALCULATED! What a pass!"],"cup":["A goal worth a TROPHY!","WHAT a goal! The cup is SHAKING!"],"rmg":["Most goals in a match... EVER!"],"rma":["Most assists in a match... EVER!"],"rms":["Most SAVES in a match... EVER!"],"rmh":["Most HITS in a match... EVER!"],"rsg":["Most goals in a SEASON... EVER!"],"rsa":["Most assists in a SEASON... EVER!"],"rss":["Most saves in a SEASON... EVER!"],"rsh":["Most hits in a SEASON... EVER!"],"rcg":["The ALL-TIME leading SCORER!"],"rca":["The ALL-TIME assist KING!"],"rcs":["The GREATEST keeper of ALL TIME!"],"rch":["The BIGGEST hitter of ALL TIME!"],"legend":["LEGEND status! Just like the GREATS!","That is HALL OF FAME stuff!","One for the HISTORY books!"],"haaland":["Thirty-six goals! That's HAALAND territory!"],"dean":["SIXTY goals! Just like DIXIE DEAN!"],"messi":["NINETY-ONE goals! Those are MESSI numbers!"],"held":["Breaking the record... held by..."],"bcg":["On the ALL-TIME goals list!"],"bca":["On the ALL-TIME assists list!"],"bcs":["On the ALL-TIME saves list!"],"bch":["On the ALL-TIME hits list!"],"bsg":["In this season's GOAL race!"],"rank1":["And takes over FIRST place!"],"rank2":["Up to SECOND place!"],"rank3":["Up to THIRD place!"]},"names":["Charlie","Jovie","Mom","Dad","Uncle Matt","Uncle Conner","Grandpa","Grandma","Jo","Kai","Alex","Sam","Max","Vic","Eli","Ada","Lou","Leo","Ari","Ray","Ivy","Zac","Jay","Sky","Mia","Kit","Rio","Bea","Connor","Rex","Daisy","Hank","Gino","Dom","Rocco","Bella","Enzo"]}
const linesPA=SAY.mic, takes={}
for(const k in clips){const [n,i]=k.split('~');if(i!=null)takes[n]=Math.max(takes[n]||0,+i+1)}
let chatBus=null,decoded={},voiceNode=null,voiceUntil=0,sfx=null,pa=null,hiss,mus=null,duck=null,muffle=null,bedGain=null,panBus=null,lastTake={}
// Sounds come in packs. A pack is dropped as soon as everything in it is ready.
const packs={},packLeft={};for(const k in clips)packLeft[clips[k][0]]=(packLeft[clips[k][0]]||0)+1
const grab=async k=>{const [f,o,n]=clips[k];packs[f]??=fetch(f).then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.arrayBuffer()});let b;try{b=await packs[f]}catch(e){delete packs[f];throw e}const part=b.slice(o,o+n);if(!--packLeft[f])delete packs[f];return part}
const LEAN=!!window.LITE||matchMedia('(hover:none)').matches // tablets and phones: voices stay packed small
const total=Object.keys(clips).filter(k=>!/^bz[A-Z]/.test(k)).length,isMusic=k=>k in STEMS||k==='bed'
const STEMS={beat:0,drums:0,bass:0,guitar:0,attack:0,danger:0,epic:0,menu:0}
// Decode ahead of time so the first hit and the first call are instant.
// Light mode keeps voices packed small (16 bit) and unpacks each one only while it plays.
const packed=new Set(),lean=(k,b)=>{const f=b.getChannelData(0),q=new Int16Array(f.length),r=b.sampleRate;for(let i=0;i<f.length;i++)q[i]=Math.max(-1,Math.min(1,f[i]))*32767
 packed.add(k);Object.defineProperty(decoded,k,{enumerable:true,configurable:true,get(){const o=new AudioBuffer({length:q.length,numberOfChannels:1,sampleRate:r}),c=o.getChannelData(0);for(let i=0;i<q.length;i++)c[i]=q[i]/32767;return o}});lean.bytes=(lean.bytes||0)+q.byteLength}
{const isSay=k=>!isMusic(k)&&/^(mic|p\d+_|[a-z]+\d?~)/.test(k),rankOf=k=>isSay(k)?2:isMusic(k)?1:0,tries={},order=Object.keys(clips).filter(k=>!/^bz[A-Z]/.test(k)).sort((a,b)=>rankOf(a)-rankOf(b)),run=async()=>{for(let k;k=order.shift();)try{
  const u={buffer:await grab(k)}
  const say=!isMusic(k)&&/^(mic|p\d+_|[a-z]+\d?~)/.test(k),b=await new OfflineAudioContext(1,1,window.LITE?(LITE>1&&say?16000:22050):say?(LEAN?24000:32000):44100).decodeAudioData(u.buffer);if(LEAN&&say)lean(k,b);else decoded[k]=b;clips[k]=1
 }catch(e){console.warn('audio',k,e);if((tries[k]=(tries[k]||0)+1)<4){await new Promise(r=>setTimeout(r,2500));order.push(k)}}};for(let i=0;i<(window.LITE?1:LEAN?2:4);i++)run()}
const has=n=>!!takes[n]
function pick(n,want){ // a random take, never the same one twice in a row
 const c=takes[n]||0;if(!c)return null
 let i=want??Math.floor(Math.random()*c);if(want==null&&c>1&&i===lastTake[n])i=(i+1)%c;lastTake[n]=i;return n+'~'+i
}
function unlock(){
 try{
 if(!ac||ac.state==='closed'){
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  ac=new (window.AudioContext||window.webkitAudioContext)()
  ac.onstatechange=()=>{if(ac.state==='running')soundError='';statusAudio()};sfx=pa=mus=null;voiceUntil=micEnd=0;playing=false
 }
 if(ac.state!=='running')ac.resume().then(()=>{statusAudio();if(ac.state==='running'&&voicePending){const k=voicePending;voicePending='';voice(k,true)}}).catch(audioFail)
 if(sfx){statusAudio();return}
 const out=ac.createDynamicsCompressor();out.threshold.value=-10;out.knee.value=6;out.ratio.value=10;out.attack.value=.003;out.release.value=.16;
 const lim=ac.createWaveShaper(),cv=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i-1024)/1024*2,a=Math.abs(x);cv[i]=Math.sign(x)*(a<.7?a:.7+.27*Math.tanh((a-.7)/.27))}lim.curve=cv;lim.oversample='2x' // soft limiter: loud, never clips
 const half2=ac.createGain();half2.gain.value=.5;out.connect(half2);half2.connect(lim);lim.connect(ac.destination)
 const G=(v,to)=>{const g=ac.createGain();g.gain.value=v;g.connect(to);return g}
 chatBus=G(prefs.voice/100*1.25,out);sfx=G(prefs.fx/100,out);pa=G(prefs.voice/100*1.15,out);mus=G(prefs.music/100,out)
 // stadium PA echo behind the announcer
 const sr=ac.sampleRate,ir=ac.createBuffer(2,sr*2.1,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(Math.random()*2-1)*Math.exp(-t*3.1)*.5;for(const [e,g] of [[.11,3],[.23,2],[.37,1.2]])if(Math.abs(t-e-c*.013)<.0006)d[i]+=g*(Math.random()-.5)}}
 const room=ac.createConvolver();room.buffer=ir;const cut=ac.createBiquadFilter();cut.type='bandpass';cut.frequency.value=1250;cut.Q.value=.45
 pa.connect(cut);cut.connect(room);room.connect(G(.34,out));sfx.connect(G(.10,cut))
 duck=G(1,mus);muffle=ac.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=20000;muffle.Q.value=.8;muffle.connect(duck)
 bedGain=G(0,sfx)
 hiss=ac.createBuffer(1,sr*2,sr);const b=hiss.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1
 soundError='';statusAudio()
 }catch(e){audioFail(e)}
}
let playing=false,stemGain={},level={},scene='',sceneHold=0
function startLoops(){
 if(playing||!sfx||ac.state!=='running'||!decoded.bed||Object.keys(STEMS).some(k=>!decoded[k]))return
 playing=true;const at=ac.currentTime+.06
 for(const k of [...Object.keys(STEMS),'bed']){
  const n=ac.createBufferSource(),g=ac.createGain(),bars=k==='bed'?20:64*60/132;n.buffer=decoded[k];n.loop=true;n.loopStart=.25;n.loopEnd=.25+bars
  g.gain.value=0;n.connect(g);g.connect(k==='bed'?bedGain:muffle);n.start(at,.25);stemGain[k]=g;level[k]=0
 }
 stemGain.bed.gain.value=1
}
// What the soundtrack does in each situation: layer volumes, plus a low-pass "underwater" cutoff.
const SCENES={
 menu:   {menu:.95,beat:.18,cut:20000},
 lineup: {menu:.8,beat:.75,bass:.5,danger:.35,cut:20000},
 neutral:{beat:.8,bass:.75,drums:.42,cut:20000},
 attack: {beat:.5,bass:.9,drums:.9,guitar:.95,attack:.85,cut:20000},
 danger: {beat:.35,bass:.7,drums:.35,danger:1,cut:20000},
 clutch: {bass:1,drums:1,guitar:1,danger:.55,epic:.8,cut:20000},
 blaze:  {bass:1,drums:1,guitar:1,attack:.6,epic:1,cut:20000},
 aim:    {beat:.6,danger:.6,epic:.5,cut:520},
 scored: {bass:1,drums:1,guitar:1,epic:1,cut:20000},
 hurt:   {bass:.8,danger:.7,cut:620},
 half:   {menu:.75,beat:.5,bass:.35,cut:20000},
 victory:{beat:.6,bass:.8,drums:.8,guitar:.7,epic:1,cut:20000},
 defeat: {menu:.8,cut:900},
 paused: {beat:.5,bass:.6,cut:300}
}
function readScene(){
 if(mode==='pause')return 'paused'
 if(mode==='finale')return score[0]>=score[1]?'victory':'defeat'
 if(mode==='walk'||mode==='half')return fullTime?(score[0]>=score[1]?'victory':'defeat'):'half'
 if(mode==='intro')return 'lineup'
 if(mode!=='play')return 'menu'
 if(goal>=0)return goal===0?'scored':'hurt'
 if(fire)return 'aim'
 if(showTime||blue>0)return 'blaze'
 if(half===2&&time<=30&&Math.abs(score[0]-score[1])<=1)return 'clutch'
 const third=(right-left)*.36,k=owner?owner.k:lastTouch?.k
 if(k===0&&B.x>right-third)return 'attack'
 if(k===1&&B.x<left+third)return 'danger'
 return 'neutral'
}
function crowd(){ // runs every frame
 if(!sfx||ac.state!=='running')return
 startLoops();if(!playing)return
 const now=ac.currentTime,want=readScene(),jump=['scored','hurt','aim','paused','blaze','half','victory','defeat','lineup','menu'].includes(want)||['aim','paused','scored','hurt'].includes(scene)
 if(want!==scene&&(jump||now>sceneHold)){
  const was=scene;scene=want;sceneHold=now+1.6;const s=SCENES[want]
  for(const k in STEMS){level[k]=s[k]||0;stemGain[k].gain.setTargetAtTime(level[k],now,jump?.05:.28)}
  muffle.frequency.setTargetAtTime(s.cut,now,.09)
  if(want==='attack'||want==='clutch')riser()
  if(want==='victory')cue('stWin',.8);if(want==='defeat'&&was!=='paused')cue('stLoss',.8)
 }
 const live=mode==='play'||mode==='walk'||mode==='finale'||mode==='intro'||mode==='blitz'
 bedGain.gain.setTargetAtTime(!live?mode==='half'?.12:0:goal>=0?.55:{attack:.5,danger:.42,clutch:.6,blaze:.55}[scene]||.3,now,.4)
}
function duckMusic(to,hold){if(!duck)return;const t=ac.currentTime,g=duck.gain;g.cancelScheduledValues(t);g.setTargetAtTime(to,t,.02);g.setTargetAtTime(1,t+hold,.18)}
function riser(){layer('noise',500,5200,.10,.55)}
// One sample: random take, optional pitch, stereo position and delay.
function smp(n,vol=1,{rate=1,pan=0,wait=0,take}={}){
 if(!sfx||ac.state!=='running')return null
 const b=decoded[takes[n]?pick(n,take):n];if(!b)return null
 const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();s.buffer=b;s.playbackRate.value=rate;g.gain.value=vol;p.pan.value=clamp(pan,-.8,.8)
 s.connect(g);g.connect(p);p.connect(sfx);s.start(ac.currentTime+wait);smp.count++;return s
}
smp.count=0
function cue(n,vol=1){const b=decoded[n];if(!b||!mus)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=vol*1.5;s.connect(g);g.connect(mus);s.start()}
const rnd=(a,b)=>a+Math.random()*(b-a),panOf=q=>me?(q.x-me.x)/620:0
const nearVol=q=>me&&q!==me?clamp(1.15-dist(q,me)/1500,.35,1):1
const WOMEN=/^(jovie|mom|grandma|ada|ivy|mia|bea|daisy)$/i
function grunt(q,force=1,wait=.045){
 if(clock<(q.ouch||0))return;q.ouch=clock+.5
 const kid=!q.k&&(who(q)<2||who(q)>12),w=WOMEN.test(q.p.name.trim()),keeper=!q.j
 smp(w||kid?'gruntF':'gruntM',clamp(.55+.35*force,.5,1.1)*nearVol(q),{rate:(kid?1.16:keeper?.86:w?1:.95)*rnd(.94,1.06),pan:panOf(q),wait})
}
// A full body check: crack, bone, sub, then the body meets the turf, the grunt and the crowd.
function crushHit(q,force=1){
 const v=nearVol(q),pan=panOf(q),f=clamp(force,.6,1.6)
 smp('crush',1.0*v*f,{rate:rnd(.80,.95)/Math.sqrt(f),pan});smp('check',.9*v,{rate:rnd(.82,1),pan,wait:.008});smp('crunch',.75*v*f,{rate:rnd(.88,1.08),pan})
 if(f>.95)smp('boom',.42*v*f,{rate:rnd(.9,1.05)})
 smp('fall',1.0*v,{rate:rnd(.78,.95),pan,wait:rnd(.24,.32)});layer('sine',72,30,.55*v,.26,.27)
 grunt(q,f);duckMusic(.38,.22)
 if(f>.85&&clock>(crushHit.ooh||0)){crushHit.ooh=clock+5;smp('ooh',.5*f,{rate:rnd(.95,1.05),wait:.16})}
}
function layer(w,f,end,vol,d,delay=0){
 if(!sfx)return
 let t=ac.currentTime+delay,n=w==='noise'?ac.createBufferSource():ac.createOscillator(),a=ac.createGain(),o=n
 if(w==='noise'){n.buffer=hiss;o=ac.createBiquadFilter();o.type='bandpass';o.Q.value=.72;n.connect(o)}else n.type=w
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d)
 a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(vol,t+.009);a.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(a);a.connect(sfx);n.start(t);n.stop(t+d+.01)
}
function sound(f,d=.09){layer('triangle',f,Math.max(44,f*.62),.13,d)}
function fx(kind){
 if(kind==='slide'){smp('slide',.95,{rate:rnd(.88,1.05)});layer('noise',2600,240,.28,.42)}
 if(kind==='kick'){smp('kick',1.15,{rate:rnd(.80,.92)});layer('sine',150,42,.7,.2);layer('noise',900,2600,.12,.32,.03)}
 if(kind==='pass'){smp('kick',.7,{rate:rnd(1.02,1.16)});layer('sine',190,60,.26,.12)}
 if(kind==='hit'){smp('check',.55,{rate:rnd(.95,1.1)});layer('sine',140,38,.5,.2);rumble(.55,120)}
 if(kind==='post'){smp('post',.9,{rate:rnd(.92,1.05)});layer('sine',96,48,.5,.2)}
 if(kind==='fire'){smp('fire',1.05,{rate:.95});smp('boom',.9);duckMusic(.3,.5)}
 if(kind==='whistle')smp('whistle',.6)
 if(kind==='goal'){smp('roar',goal===0?1:.35);smp('boom',.8);if(goal===0)cue('stGoal',.8);else smp('groan',.9,{wait:.1});rumble(.88,240)}
}
function sayNow(list,after){ // play announcer clips back to back; tails ring out in the PA echo
 let t=ac.currentTime,first=null
 for(const k of list){const b=decoded[k];if(!b)continue;const n=ac.createBufferSource();n.buffer=b;n.connect(pa);n.start(t);first=n;voiceNodes.push(n);t+=b.duration-.03}
 if(!first)return 0
 voiceNode=first;duckMusic(.42,t-ac.currentTime);micEnd=t+.05;voiceUntil=t+after;return t
}
let voiceNodes=[]
function hush(){for(const n of voiceNodes)try{n.stop()}catch{}voiceNodes=[];voiceNode=null}
function voice(k,priority=false){
 if(ac&&ac.currentTime<micEnd&&k!=='test'){if(priority)deferPA(k);return}
 if(!priority&&micQueue.length)return
 if(!prefs.voice||!has(k))return
 if(!pa||ac.state!=='running'){if(priority)voicePending=k;statusAudio();return}
 if(!priority&&ac.currentTime<voiceUntil)return
 try{hush();voice.last=k;sayNow([pick(k)],priority?.45:2.3)}catch(e){audioFail(e)}
}

let prefs={dead:16,fx:75,voice:95,music:60,pad:0,vibe:true,swap:false}
try{Object.assign(prefs,JSON.parse(localStorage.rushAudio||'{}'))}catch{}
function pref(k,v){
 if(k==='voice'&&!Number(v)&&voiceNode)hush()
 prefs[k]=v;statusAudio()
 try{localStorage.rushAudio=JSON.stringify(prefs)}catch{}
 if(sfx){sfx.gain.value=prefs.fx/100;pa.gain.value=prefs.voice/100*1.15;chatBus.gain.value=prefs.voice/100*1.25;mus.gain.value=prefs.music/100}
}
let soundError='',lastRetry=0,voicePending='',fallback=null
function statusAudio(){
 const ok=ac?.state==='running'&&sfx
 const silent=!prefs.fx&&!prefs.voice&&!prefs.music
 $('listen').textContent=silent?'Unmute':ok?'♪ Sound':'Enable sound'
 $('listen').style.color=ok&&!silent?'#7fffea':'#ffd04a'
 const read=$('readAudio')
 $('listen').classList.toggle('pending',!ok||silent)
 if(read)read.textContent=soundError|| (silent?'All volume sliders are at zero.':ok?'Audio engine running · '+Object.keys(decoded).length+' of '+total+' sounds ready. If silent, check tab mute and the selected audio output.':'Tap Test sound to activate browser audio.')
}
function audioFail(e){soundError='Audio unavailable · '+(e?.message||e||'Try tapping Enable sound.');statusAudio()}


let honors=[],micQueue=[],micEnd=0,micLive=null,lowerTime=0,quietTeam={}
let paWait=[]
function deferPA(k){if(!paWait.includes(k)){if(k==='familyfire'||k==='redfire')paWait.unshift(k);else paWait.push(k)}}
function clearMic(){paWait=[];cookAt=togetherAt=0;passRun=[0,0];
 honors=[];micQueue=[];quietTeam={};lowerTime=0;$('spotlight').hidden=true
 
 hush();voiceUntil=micEnd=0
}
const sheIs=p=>WOMEN.test(p.p.name.trim())||made(p.p)&&/girl|woman|grandma/.test(p.p.look.base)||[1,2,7,11].includes(p.p.face??(p.k?[9,11,10,8,12][p.j]:-1))
let cookAt=0,passRun=[0,0],togetherAt=0
// three big moments from one player inside 12 seconds: they're cooking
function cooking(p){
 const v=p.vibe=(p.vibe||[]).filter(t=>t<=clock&&clock-t<12);v.push(clock)
 if(v.length<3||clock<cookAt)return
 cookAt=clock+35;p.vibe=[];praise(p,sheIs(p)?'cookF':'cook',3)
}
function together(){if(clock<togetherAt)return false;togetherAt=clock+30;voice('together',true);return true}
function praise(p,key,priority=1,tag='',season=false){
 if(!/^(cookF?|heat|onfireF?|calc|sheet)$/.test(key)&&!season)cooking(p)
 const name=p.p.name.trim(),n=(takes['mic'+key]||1),take=Math.floor(Math.random()*n),msg=(linesPA[key]?.[take]||key.slice(1)+' goals!')+(season?' This season!':'')
 const row={name,key,take,msg,priority,season,tag,team:p.team.name,at:stamp(halfLength*half-time),ts:clock}
 honors.unshift(row)
 if(priority<=2){
  if(clock<(quietTeam[key]||0)||micQueue.length||clock<(quietTeam.any||0))return
  quietTeam.any=clock+(priority===1?6:4)
  quietTeam[key]=clock+19
 }
 if(priority>=3)micQueue=micQueue.filter(q=>q.priority>=3)
 micQueue.push(row);micQueue.sort((a,b)=>b.priority-a.priority)
}
function honorList(){
 return honors.length?'<details style="margin:12px auto;text-align:left;max-width:780px"><summary style="color:#d9ff33;cursor:pointer;padding:10px">★ Match highlights ('+honors.length+')</summary>'+honors.map(h=>'<div style="padding:8px;border-top:1px solid #344865"><small>'+h.at+' · '+esc(h.team)+'</small> <b>'+esc(h.name)+'</b> '+esc(h.msg)+(h.tag?' · '+esc(h.tag):'')+'</div>').join('')+'</details>':''
}
function callMic(dt){
 let bar=$('spotlight')
 lowerTime-=dt;bar.hidden=mode!=='play'||!!reel||lowerTime<=0||!!showTime
 if(paWait.length&&!micLive&&ac&&ac.currentTime>=micEnd&&(!micQueue.length||micQueue[0].priority<4||paWait.includes('familyfire'))){voice(paWait.shift(),true);return}
 if(!micQueue.length||lowerTime>.16||mode==='pause'||mode==='half'||showTime)return
 const live=!!(prefs.voice&&pa&&ac?.state==='running')
 if(live&&(ac.currentTime<micEnd||micLive))return
 const q=micQueue.shift()
 if(q.priority<3&&(clock-q.ts>4||mode!=='play'))return
 bar.textContent='★ '+q.name+'  ·  '+q.msg+(q.tag?'  /  '+q.tag:'')
 lowerTime=q.priority>=3?2.25:1.72;bar.hidden=mode!=='play'||!!reel
 if(!live)return
 const id='mic'+Object.keys(takes).map(k=>k.slice(3)).find(k=>SAY.names.includes(k)&&k.toLowerCase()===q.name.toLowerCase())
 try{hush();sayNow(q.seq?q.seq.filter(k=>decoded[k]):[...(has(id)?[id+'~0']:[]),'mic'+q.key+'~'+q.take,...(q.season?['micseason~0']:[])],.13)}catch(e){audioFail(e)}
}
function goalKey(g){return g===3?'hat':g>=5&&g<=100&&g%5===0?'g'+g:null}
function goalCredit(k){
 Object.assign(P.find(q=>!q.j&&q.k!==k),{runSaves:0,fuse:0})
 const p=lastTouch
 if(p.k!==k)return
 const total=(match.type==='season'?p.p.g:0)+p.g,mark=goalKey(p.g),season=total!==p.g&&(total===3?"three":goalKey(total))
 const far=B.origin!=null&&(B.origin-450)*p.dir<0
 const clutch=half===2&&time<=15&&Math.abs(score[0]-score[1])<=1&&score[k]>=score[1-k]
 const key=clutch?'lateGoal':fire&&B.combo?'combo':far&&p.j<=1?'back':far?'deep':fire?'perfect':p.g===2?(chain===2?'heat':'brace'):score[0]+score[1]===1?'first':'goal'
 if(cupFinal()&&!k&&(key==='goal'||key==='brace'||key==='first')){praise(p,'cup',3,p.g+' G');return}
 if(mark)praise(p,mark,5,'Match')
 if(season)praise(p,season,5,'',true)
 if(!mark&&!season||far||clutch||key==='combo')praise(p,key,3,p.g+' G')
 if(assist&&assist!==p&&assist.k===k){
  const n=assist.a
  const team=!k&&passRun[0]>=3&&together()
  if(!team)praise(assist,n!==5&&n!==10?'calc':n===1?'assist':n===2?'double':n===3?'triple':n===5?'a5':n===10?'a10':'feed',n>1?4:3,n+' A')
 }
}
function saveCredit(p,power){shotResult(1-p.k,'Saved');counterSave(p);
 const n=p.s
 p.runSaves=(p.runSaves||0)+1
 praise(p,n===3?'wall':n===5?'five':n===10?'ten':n%5===0?'brick':p.runSaves===2?'pair':power?'power':'save',n===3||n%5===0?4:p.runSaves===2?3:power?2:1,n+' saves')
}
function winCredit(p,sliding){passRun=[0,0]
 const danger=Math.abs(p.x-(p.k?right:left))<146&&Math.abs(p.y-252)<143
 praise(p,p.t===3?'thief':p.t===5?'stop':danger?'clear':sliding?'slide':'steal',p.t===3||p.t===5?4:danger||sliding?2:1,p.t+' won')
}



function listenNow(){
 soundError='';voicePending=''
 if(!prefs.fx&&!prefs.voice){pref('fx',75);pref('voice',95);pref('music',60)}
 unlock()
 if(sfx){fx('whistle');voice('test',true);rumble(.45,135)}
 statusAudio()
}
function retrySound(){
 if(!ac||!sfx||ac.state!=='running'){
  let old=ac?.state
  unlock()
  if(old==='suspended'||old==='interrupted')lastRetry=Date.now()
 }
}






let half=1,padNow=null,prev=[],axes=[0,0],rt=false,armed=false,deviceId='',boxWait=0,boxPulse=0
function rumble(n,d){
 if(!prefs.vibe)return
 try{padNow?.vibrationActuator?.playEffect('dual-rumble',{duration:d,strongMagnitude:n,weakMagnitude:n*.55}).catch(()=>{})}catch{}
}
function padSetup(){
 let inMatch=mode==='pause'
 const slider=(k,label,max)=>'<label>'+label+' <output>'+prefs[k]+'%</output><input type=range min=0 max='+max+' value='+prefs[k]+' oninput="this.previousElementSibling.value=this.value+\'%\';pref(\''+k+'\',+this.value)"></label>'
 panel('Xbox & audio',`<section id=controls><div class=row><b id=detected>Press a controller button to connect</b><button onclick="listenNow()">Test sound</button></div>
 <p id=readAudio>Tap Test sound for the whistle and announcer.</p><p id=buttons>Connect your Xbox controller, then press A. Tap this screen once to enable sound.</p>
 <div class=opts>${slider('dead','Left stick dead zone',40)}${slider('fx','Arena & effects',100)}${slider('voice','Announcer',100)}${slider('music','Music',100)}
 <label>Controller <select onchange="pref('pad',+this.value)"><option value=0>First connected</option>${[1,2,3,4].map(i=>'<option value='+i+(prefs.pad===i?' selected':'')+'>Slot '+i+'</option>').join('')}</select></label>
 <label><input type=checkbox ${prefs.vibe?'checked':''} onchange="pref('vibe',this.checked)"> Vibration if supported</label>
 <label><input type=checkbox ${prefs.swap?'checked':''} onchange="pref('swap',this.checked)"> Swap B and X</label>
 <button onclick="gfxPick()">Graphics: ${{auto:'Automatic',light:'Light',full:'Full'}[gfxGet('hrs-gfx')||'auto']}</button>${inMatch?'<small>Graphics change next time the game loads.</small>':'<button onclick="gfxReload()">Reload to use it</button><button onclick="freshMenu()">Start fresh (reset all stats)</button>'}</div>
 <p><b>Classic</b> · Left stick moves · RT sprints · A passes or steals · Hold B to shoot · RB jukes · LB switches · B standing tackle · X slide · Click RS for keeper shove · View changes camera · Menu pauses or resumes.</p>
 <p>Practice here without triggering game actions. Menu goes back. Use a standard Xbox layout. If no pad appears, try opening the game over HTTPS or localhost in a browser with controller support.</p></section>`,inMatch?'pauseMenu()':'home()','Back')
}
// Menus with a controller: stick or D-pad moves the glow, A picks, B goes back
// menus redraw themselves after a choice: keep the highlight and the scroll where the player left them
document.addEventListener('click',ev=>{
 const e=ev.target.closest?.('button,select,summary'),box=e?.closest('#panel,#home,#looks3,#report');if(!box)return
 const r=e.getBoundingClientRect(),title=()=>box.querySelector('h1')?.textContent,was={t:title(),on:e.getAttribute('onclick'),say:e.getAttribute('aria-label')||e.textContent,x:r.x+r.width/2,y:r.y+r.height/2,top:box.scrollTop},m=mode
 setTimeout(()=>{
  if(e.isConnected||box.hidden||mode!==m||title()!==was.t||box.contains(document.activeElement))return
  box.scrollTop=was.top
  const L=[...box.querySelectorAll('button,select,summary')].filter(q=>q.offsetParent&&!q.disabled),far_=q=>{const b=q.getBoundingClientRect();return Math.hypot(b.x+b.width/2-was.x,b.y+b.height/2-was.y)}
  const same=L.filter(q=>was.on&&q.getAttribute('onclick')===was.on),named=L.filter(q=>(q.getAttribute('aria-label')||q.textContent)===was.say),pickd=(same.length?same:named.length?named:L).sort((p,q)=>far_(p)-far_(q))[0]
  pickd?.focus({focusVisible:!!padNow||!ev.detail,preventScroll:true})
 })
},true)
// Edge on Xbox: ask for a real controller instead of a mouse pointer
try{if('gamepadInputEmulation' in navigator)navigator.gamepadInputEmulation='gamepad'}catch{}
function menuPad(tap,x,y){
 const open=!$('panel').hidden,box=open?$('panel'):$('home'),L=[...box.querySelectorAll('button,select,summary')].filter(e=>e.offsetParent&&!e.disabled);if(!L.length)return
 let cur=L.includes(document.activeElement)?document.activeElement:null
 if(tap(1)&&open){box.querySelector('.row button')?.click();return}
 if(tap(0)){(cur||box.querySelector('.hot')||L[0]).click();return}
 const go=Date.now()>scrollDelay,dx=tap(15)||x>.6&&go?1:tap(14)||x<-.6&&go?-1:0,dy=tap(13)||y>.6&&go?1:tap(12)||y<-.6&&go?-1:0;if(!dx&&!dy)return
 scrollDelay=Date.now()+210;if(!cur){(box.querySelector('.hot')||L[0]).focus({focusVisible:true});return}
 const r=cur.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;let best=null,bv=1e9
 for(const e of L){if(e===cur)continue;const q=e.getBoundingClientRect(),a=q.x+q.width/2-cx,b=q.y+q.height/2-cy,al=dx?a*dx:b*dy,off=Math.abs(dx?b:a);if(al<6)continue;const v=al+off*2.4;if(v<bv){bv=v;best=e}}
 if(best){best.focus({focusVisible:true});best.scrollIntoView({block:'nearest'});sound(700,.03)}
}
function poll(){
 if(window.case3?.state()||window.caseShut){ // the display case reads the pad itself; wait for its last button to come up
  let held=false;try{held=[...navigator.getGamepads?.()||[]].some(p=>p&&p.buttons?.some(b=>b.pressed))}catch{}
  if(window.case3.state()||held)return;window.caseShut=false}
 let list=[]
 try{list=Array.from(navigator.getGamepads?.()||[])}catch{}
 let g=padOver?padOver:prefs.pad?list[prefs.pad-1]:list.find(p=>p&&p.connected!==false)
 let id=g?g.index+' '+g.id:''
 if(deviceId!==id){
 if(deviceId&&mode==='play')pauseGame()
 deviceId=id;prev=[];armed=false;rt=false;axes=[0,0]
 }
 padNow=g;if(g&&(g.buttons.some(q=>q.pressed||q.value>.45)||Math.hypot(g.axes[0]||0,g.axes[1]||0)>.6))setPadPlay(true)
 const setting=!$('panel').hidden&&$('panel').querySelector('#controls')
 let state=setting&&$('detected')
 if(state)state.textContent=g?'Slot '+(g.index+1)+' · '+g.id:'Press a controller button to connect'
 if(!g){if(setting)$('buttons').textContent='Waiting for Xbox controller · Tap the screen to enable sound.';return}
 let b=Array.from(g.buttons,x=>x.pressed||x.value>.45)
 let x=g.axes[0]||0,y=g.axes[1]||0,d=Math.hypot(x,y),z=prefs.dead/100,k=d>z?Math.min(1,(d-z)/(1-z))/d:0
 axes=[x*k,y*k];rt=!!b[7]
 if(setting){
 let names=['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','↑','↓','←','→']
 $('buttons').textContent='Stick '+axes.map(n=>n.toFixed(2)).join(' / ')+'   •   '+(names.filter((n,i)=>b[i]).join(' + ')||'No buttons held')
 }
 let tap=i=>b[i]&&!prev[i],shot=prefs.swap?2:1,slide=prefs.swap?1:2
 if(!b.some(Boolean))armed=true
 if(armed&&setting&&tap(9)){if(mode==='pause')pauseMenu();else home()}else if(armed&&!setting){
 if(skippable()&&!tap(0)&&!tap(9)&&b.some((v,i)=>v&&!prev[i]))wrongSkip()
 if(mode==='intro'){if(tap(0)||tap(9))kickoff()}else if(mode==='finale'){if(tap(0)||tap(9))afterFinale()}else if(mode==='home'||mode==='setup'||mode==='pause'&&!tap(9)){menuPad(tap,x,y)}else if(mode==='walk'){if(tap(0)||tap(9))showStats()}
 else if(mode==='half'&&medalsOn()){if(tap(0)||tap(1)||tap(9))medalNext()}
 else if(mode==='half'){
  if(tap(9))continueMatch()
  else if(tap(4)||tap(14))statsPage(statsTab-1)
  else if(tap(5)||tap(15))statsPage(statsTab+1)
  else if(tap(0)){if(statsTab===1)pickRow(focusRow);else statsPage(1)}
  else if(tap(2))nextSort()
  else if(tap(3))nextTeam()
  else if(tap(1))statsPage(0)
  else if(tap(12)||tap(13)||((b[12]||b[13]||Math.abs(y)>.55)&&Date.now()>scrollDelay)){
   moveRow(b[12]?-1:b[13]?1:y<0?-1:1);scrollDelay=Date.now()+185
  }
  if(mode==='half'&&Math.abs(x)>.55)($('report').querySelector('.scroller')||$('report')).scrollLeft+=x*14
 }
 else if(mode==='pause'&&tap(9))resume()
 else if(mode==='blitz'){if(tap(9))pauseGame();else{if([0,1,2].some(i=>tap(i)))bzPress();if([0,1,2].some(i=>!b[i]&&prev[i]))bzRelease()}}
 else if(mode==='play'){
  if(tap(9))pauseGame()
  else{
  if((reel||fiesta)&&tap(0)){skipReplay();prev=b;return}
  if(tap(8))camera()
  if(tap(0)){if(me===owner){padDown=0;beginPass('pad')}else padDown=clock+.001}if(!b[0]&&prev[0]){if(padDown&&clock-padDown<.2&&me!==owner&&!(freeze>0)&&!flight&&!fire&&!showTime)hit(me);padDown=0;sendPass('pad')}
  padGuard=!!(b[6]||b[0]&&padDown&&clock-padDown>=.2);padCall=!!b[5]&&me!==owner
  {const u=g.axes[2]||0,v=g.axes[3]||0;if(Math.hypot(u,v)>.7){if(!poll.flick)flickSwitch(u,v);poll.flick=true}else if(Math.hypot(u,v)<.4)poll.flick=false}
  if(tap(4)&&me!==owner)act(false)
 if(tap(12))chooseFire(0)
 if(tap(13))chooseFire(1)
 if(tap(14))chooseFire(2)
 if(tap(15))chooseFire(4)
  if(tap(5))juke()
  if(tap(3))throughPass()
  if(tap(11))rsClick()
  if(tap(slide))slideTackle(me)
  if(tap(shot))press('pad')
  if(!b[shot]&&prev[shot])release('pad')
  }
 }
 }
 prev=b
}
let resumeText='',walkTime=0,statsTab=0,focusRow=0,scrollDelay=0,review=false,goalLog=[]
function statInit(){return {dist:0,top:0,offHits:0,perfectPass:0,shots:0,on:0,passes:0,done:0,intercepts:0,blocks:0,tries:0,slides:0,slideWins:0,ballTime:0,boosts:0,perfect:0,bikes:0,jukes:0,knocks:0}}
function markOn(){
 if(B.attempt&&!B.counted){B.counted=true;lastTouch.on++}
}
function receive(p){
 if(B.pass&&lastTouch&&lastTouch!==p){
  if(lastTouch.k===p.k){
   const n=++lastTouch.done;passRun[1-p.k]=0;if(++passRun[p.k]===6&&!p.k)together()
   if(n===10)praise(lastTouch,'pass',3)
   else if(Math.abs(p.x-B.origin)>710)praise(lastTouch,'long',2)
  }
  else {passRun=[0,0];p.intercepts++;badge(p,1);praise(p,p.intercepts===3?'pick3':'pick',p.intercepts===3?3:1)}
 }
 if(B.shot&&lastTouch&&p.k!==lastTouch.k){
  if(!p.j)markOn()
  else {p.blocks++;shotResult(1-p.k,'Blocked');const line=Math.abs(p.x-(p.k?right:left))<52&&Math.abs(p.y-252)<GW-1;praise(p,line?'line':'block',line?3:2)}
 }
 B.pass=B.attempt=false
}
function scoreEvent(k){
 if(lastTouch.k===k){
  if(!B.attempt){B.attempt=true;B.counted=false;lastTouch.shots++}
  markOn()
 }
 goalLog.push({k,at:Math.floor(half*halfLength-time),name:lastTouch.k===k?lastTouch.p.name:'Own goal',perfect:!!fire})
}
const pct=(n,d)=>d?Math.round(n/d*100)+'%':'—'
function stamp(t){let v=Math.floor(t);return Math.floor(v/60)+':'+String(v%60).padStart(2,'0')}
function teamTotals(k){
 const o={};for(let key of [...Object.keys(statInit()),'g','a','t','s'])o[key]=P.filter(q=>q.k===k).reduce((n,q)=>n+q[key],0)
 return o
}







function showStats(){
 if(mode!=='walk'&&mode!=='half'&&mode!=='finale')return
 mode='half';$('skip').hidden=true;$('panel').hidden=false;$('panel').classList.add('intermission')
 $('panel').style.setProperty('--homeKit',P[0].team.c);$('panel').style.setProperty('--awayKit',P[5].team.c)
 $('panel').innerHTML='<div id=statTitle><strong>'+(fullTime?'Full time':review?'Match stats':'Half time')+'</strong><nav id=statTabs></nav><button class=hot onclick="continueMatch()">'+(fullTime?(match.type==='cup'?'Bracket':shortMatch&&match.type!=='quick'?'Done':'Results'):review?'Resume':'Second half')+' ▶</button></div><div id=report tabindex="0"></div><div class=statFoot><button onclick="replay()">↻ '+(fullTime?'Celebration':'Tunnel cam')+'</button><span>LB / RB tabs · X next sort · Y team · A compare · Menu '+(fullTime?'finish':review?'resume':'start')+'</span><button onclick="moveRow(-1)">↑</button><button onclick="moveRow(1)">↓</button></div>'
 focusRow=clamp(focusRow,0,9);statsPage(0);$('report').focus?.({preventScroll:true})
}
function continueMatch(){if(fullTime&&mode==='half'){closeMatch();return}
 if(mode!=='half')return
 $('panel').classList.remove('intermission')
 $('camera').hidden=false;$('pad').hidden=false
 if(review){review=false;$('call').textContent=resumeText;resume()}else secondHalf()
}
function replay(){
 if(mode!=='half')return
 closePanel();mode=fullTime?'finale':'walk';finalAge=walkTime=0;$('skip').hidden=false
}
function halftime(preview=false){
 review=preview;resumeText=$('call').textContent;$('call').textContent=''
 if(!preview)time=0
 mode='walk';walkTime=0;focusRow=Math.max(0,P.findIndex(p=>p.p.face===0))
 clearInput();closePanel();$('pause').hidden=$('camera').hidden=$('pad').hidden=true
 $('skip').hidden=false;board()
 if(!preview){fx('whistle');voice('half',true)}
}
function liveStats(){halftime(true);showStats()}
function statKeys(e){
 if(medalsOn()){if(!e.repeat&&['Space','Enter','Escape'].includes(e.code)){e.preventDefault();medalNext()}return}
 if(mode==='walk'){if(e.target.tagName==='BUTTON')return;if(!e.repeat&&['Space','Enter','Escape'].includes(e.code)){e.preventDefault();showStats()}return}
 if(mode!=='half')return
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter'].includes(e.code)&&!['BUTTON','SELECT'].includes(e.target.tagName)){
 e.preventDefault()
 if(e.code==='ArrowLeft')statsPage(statsTab-1)
 if(e.code==='ArrowRight')statsPage(statsTab+1)
 if(e.code==='ArrowUp')moveRow(-1)
 if(e.code==='ArrowDown')moveRow(1)
 if(e.code==='Enter'&&!e.repeat)continueMatch()
 }
}






function secondHalf(){unlock();
 if(mode!=='half')return
 closePanel();half=2;time=halfLength;if(match.swap)match.flip=!match.flip;energy=1;freeze=.85;mode='play';reset(1);$('call').textContent='SECOND HALF';$('pause').hidden=false;board();voice(match.type==='cup'?'cupsecond':'second',true);fx('whistle')
}
function squad(){P=(sides||[T[0],T[opp()]]).flatMap((tm,k)=>tm.p.map((p,j)=>({p,k,j,team:tm,dir:k?-1:1,g:0,a:0,t:0,s:0,hot:0,grace:0,...statInit()})))}
// PITCH: SPREAD scales each side. 1.732 = three times the area of the Club Edition pitch, 50% more than Stadium v1.
const SPREAD=Math.sqrt(3),factor=2.5*SPREAD,left=450-428*factor,right=900-left,topY=252-226*factor,bottom=504-topY
const LENS=1500,BOXD=245,BOXW=236,GOALTOP=126,GW=130,GS=GW/73 // GS: how much wider the goal is than the first one. Shots and the goalie's reach grow with it, so the scoring rate stays put
let KR=[1.15,1.07] // how far the goalie reaches sideways, tuned with qa/goalrate.cjs
const gapTo=(p,b)=>p.j?dist(p,b):Math.hypot(p.x-b.x,(p.y-b.y)/(KR[p.k]*(p.k?goalieOf():1)))
window.FIELD={l:left,r:right,t:topY,b:bottom,lens:LENS,goalW:GW,goalH:140,boxD:BOXD,boxW:BOXW,inD:98,inW:178,spot:160,R:108}
let shooter=null,charge=0,source=null,jukeTime=0,jukeWait=0,cut=[0,0],notice='',noticeTime=0
function hint(msg){notice=msg;noticeTime=.66}
function cancelShot(){shooter=null;charge=0;source=null}
let fire=null
const pads=[],sideColors=['#26eeff','#ff7355']
let nitro=0,streaks=[],pulses=[],cpuFuel=0,enemyNitro=0
// ---------- fruit powers ----------
// Colour = what the fruit does. One boost of each type can run at once, so combos are the skill.
const TYPES={
 speed:{name:'Speed',c:'#ffd21f',say:v=>'+'+Math.round(v*100)+'% speed'},
 power:{name:'Power',c:'#ff3d3d',say:v=>'+'+Math.round(v*100)+'% power'},
 score:{name:'Scoring',c:'#c05cff',say:v=>'+'+Math.round(v*100)+'% shot window'},
 pass:{name:'Passing',c:'#3d8bff',say:v=>'+'+Math.round(v*100)+'% passing'},
 guard:{name:'Defense',c:'#2fe07a',say:v=>'+'+Math.round(v*100)+'% tackle reach'},
 fuel:{name:'Energy',c:'#ff8f1f',say:()=>'Full turbo tank'}
}
const FRUITS={
 banana:{name:'Banana',type:'speed',val:.32,time:2.2,period:10,fuel:1,free:true,big:true,tag:'Full tank and fuel-free turbo. Waits out on the wings.'},
 pineapple:{name:'Pineapple',type:'speed',val:.45,time:1.6,period:14,fuel:.5,free:true,big:true,tag:'Short and explosive. Breaks a defensive line.'},
 strawberry:{name:'Strawberry',type:'power',val:.25,time:8,period:9,fuel:.15,tag:'Harder shots, heavier tackles. Keepers struggle to hold them.'},
 grapes:{name:'Grapes',type:'score',val:.40,time:9,period:13,fuel:.15,team:true,tag:'Bigger gold zone on the shot meter for your whole team.'},
 dragon:{name:'Dragon Fruit',type:'score',val:1.1,time:9,period:26,fuel:.6,big:true,tag:'Rare. The gold zone more than doubles, from any range.'},
 blueberry:{name:'Blueberry',type:'pass',val:.30,time:9,period:9,fuel:.15,team:true,tag:'Faster passes and an easier perfect pass, for the whole team.'},
 watermelon:{name:'Watermelon',type:'guard',val:.35,time:9,period:12,fuel:.25,team:true,tag:'Longer tackles and quicker recovery. Win it back.'},
 orange:{name:'Orange',type:'fuel',val:0,time:.9,period:8,fuel:1,tag:'Refills the turbo tank instantly.'}
}
for(const f of Object.values(FRUITS))f.c=TYPES[f.type].c
const bonus=f=>TYPES[f.type].say(f.val)
let boosts=[{},{}]
const lift=(k,type)=>boosts[k][type]?.t>0?boosts[k][type].val:0
const topBoost=k=>Object.entries(boosts[k]).filter(([,b])=>b.t>0).sort((a,b)=>b[1].t/b[1].max-a[1].t/a[1].max)
// ---------- shots ----------
let shotLog=[],lastShot=null
function logShot(p,golden){lastShot={x:p.x,y:p.y,k:p.k,name:p.p.name,j:p.j,at:Math.floor(half*halfLength-time),res:'Off target',golden:!!golden,range:Math.round(Math.hypot((p.k?left:right)-p.x,252-p.y)/41)};shotLog.push(lastShot)}
function shotResult(k,res){if(lastShot&&lastShot.k===k&&lastShot.res!=='Goal'&&half*halfLength-time-lastShot.at<8)lastShot.res=res}

// ---------- match centre ----------
const POS=['Goalkeeper','Defender','Left Wing','Right Wing','Striker'],roles=POS
const TABS=['Overview','Players','Compare','Shot map','Timeline','Medals']
const sheet={src:'match',sort:'rating',desc:true,team:'all',pos:'all',group:'All',a:4,b:9,res:'All',shot:-1,tl:'All'}
const metres=v=>v/41,num=v=>v
const ratingOf=p=>clamp(5.8+.75*p.g+.55*p.a+.28*p.s+.22*p.t+.22*p.blocks+.18*p.intercepts+.035*p.done-.03*(p.passes-p.done)+.05*p.jukes+.08*p.offHits,4,10)
const COLS=[
 ['rating','Rating','Summary',ratingOf,v=>v.toFixed(1)],['g','Goals','Attack'],['a','Assists','Attack'],['shots','Shots','Attack'],['on','On target','Attack'],
 ['conv','Conversion','Attack',p=>p.shots?p.g/p.shots:-1,v=>v<0?'–':Math.round(v*100)+'%'],['perfect','Golden goals','Attack'],['bikes','Bicycle kicks','Attack'],['jukes','Jukes','Attack'],
 ['done','Passes made','Passing'],['passes','Passes tried','Passing'],['rate','Pass accuracy','Passing',p=>p.passes?p.done/p.passes:-1,v=>v<0?'–':Math.round(v*100)+'%'],['perfectPass','Perfect passes','Passing'],
 ['t','Tackles won','Defense'],['tries','Tackles tried','Defense'],['slideWins','Slides won','Defense'],['intercepts','Interceptions','Defense'],['blocks','Blocks','Defense'],['s','Saves','Defense'],['offHits','Off-ball hits','Defense'],
 ['dist','Distance','Physical',p=>metres(p.dist||0),v=>v>=1000?(v/1000).toFixed(2)+' km':Math.round(v)+' m'],['top','Top speed','Physical',p=>metres(p.top||0)*3.6,v=>v.toFixed(1)+' km/h'],['ballTime','Time on ball','Physical',p=>p.ballTime,v=>stamp(v)],['boosts','Fruit eaten','Physical']]
const SEASON=[['g','Goals','Season'],['a','Assists','Season'],['ga','Goals + assists','Season',p=>p.g+p.a],['t','Tackles won','Season'],['s','Saves','Season'],['l','Skill level','Season',p=>p.l,v=>'+'+v]]
const col=k=>[...COLS,...SEASON].find(c=>c[0]===k),val=(c,p)=>c[3]?c[3](p):p[c[0]]||0,show_=(c,v)=>c[4]?c[4](v):v
const chip=(on,label,act)=>'<button class="chip'+(on?' on':'')+'" aria-pressed="'+!!on+'" onclick="'+act+'">'+label+'</button>'
const setSheet=o=>{Object.assign(sheet,o);statsPage(statsTab,true)}
function sortBy(k){if(sheet.sort===k)sheet.desc=!sheet.desc;else{sheet.sort=k;sheet.desc=!['name','pos'].includes(k)}drawSheet()}
function drawSheet(){if($('report')&&mode==='half')statsPage(statsTab,true);else if($('seasonStats'))$('seasonStats').innerHTML=playersView('season')}
function people_(src){return src==='season'?T.flatMap((t,k)=>t.p.map((p,j)=>({q:p,name:p.name,j,team:t,k,i:-1}))):P.map((p,i)=>({q:p,name:p.p.name,j:p.j,team:p.team,k:p.k,i}))}
const clubList=src=>src==='season'?T:[P[0].team,P[5].team]
function rowsFor(src){
 const c=col(sheet.sort)&&(src==='season'?SEASON:COLS).some(c=>c[0]===sheet.sort)?col(sheet.sort):null
 return people_(src).filter(r=>(sheet.team==='all'||r.team===clubList(src)[sheet.team])&&(sheet.pos==='all'||r.j===+sheet.pos)).sort((a,b)=>{
  const d=sheet.sort==='name'?a.name.localeCompare(b.name):sheet.sort==='pos'?a.j-b.j:c?val(c,a.q)-val(c,b.q):0;return (sheet.desc?-d:d)||a.k-b.k||a.j-b.j})
}
function playersView(src){
 const all=src==='season'?SEASON:COLS,cols=src==='season'||sheet.group==='All'?all:all.filter(c=>c[2]===sheet.group||c[2]==='Summary')
 const rows=rowsFor(src),max=Object.fromEntries(cols.map(c=>[c[0],Math.max(.001,...rows.map(r=>val(c,r.q)))])),call=src==='season'?'setSeason':'setSheet'
 const L_=clubList(src),teams=L_.map((t,i)=>i)
 const head=(k,n)=>'<th aria-sort="'+(sheet.sort===k?sheet.desc?'descending':'ascending':'none')+'" class="'+(sheet.sort===k?'on':'')+'"><button onclick="sortBy(\''+k+'\')">'+n+'<i>'+(sheet.sort===k?sheet.desc?'▼':'▲':'↕')+'</i></button></th>'
 return '<div class=filters>'+(src==='season'?'':'<div>'+['All','Attack','Passing','Defense','Physical'].map(g=>chip(sheet.group===g,g,"setSheet({group:'"+g+"'})")).join('')+'</div>')+
 '<div>'+chip(sheet.team==='all','All teams',call+"({team:'all'})")+teams.map(i=>chip(sheet.team===i,'<i class=dot style="--c:'+L_[i].c+'"></i>'+esc(L_[i].name),call+'({team:'+i+'})')).join('')+'</div>'+
 '<label>Position <select onchange="'+call+'({pos:this.value})"><option value=all>All positions</option>'+POS.map((n,i)=>'<option value='+i+(String(sheet.pos)===String(i)?' selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'+
 '<div class=scroller><table class="box sheet"><thead><tr><th class=rk>#</th>'+head('name','Player')+head('pos','Position')+cols.map(c=>head(c[0],c[1])).join('')+'</tr></thead><tbody>'+
 rows.map((r,n)=>'<tr '+(r.i>=0?'id=row'+r.i+' onclick="pickRow('+r.i+')" ':'')+'class="'+(r.i>=0&&r.i===focusRow?'selected':'')+'"><td class=rk>'+(n+1)+'</td><td><i class=dot style="--c:'+r.team.c+'"></i>'+esc(r.name)+'</td><td>'+POS[r.j]+'</td>'+
  cols.map(c=>{const v=val(c,r.q),on=sheet.sort===c[0];return '<td class="n'+(on?' on':'')+(v>0&&v===max[c[0]]?' best':'')+'"'+(on?' style="--w:'+Math.max(0,100*v/max[c[0]])+'%"':'')+'>'+show_(c,v)+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>'+
 '<p class=tip>'+(rows.length?'Tap a column to sort. Tap it again to flip the order.'+(src==='match'?' Tap a player to compare them.':''):'No players match these filters.')+'</p>'
}
const setSeason=o=>{Object.assign(sheet,o);drawSheet()}
function statTeam(k){const o=teamTotals(k);o.dist=P.filter(p=>p.k===k).reduce((n,p)=>n+(p.dist||0),0);return o}
function overview(){
 const a=statTeam(0),b=statTeam(1),all=a.ballTime+b.ballTime,pos=all?Math.round(100*a.ballTime/all):50
 const line=(key,title,x,y,f=v=>v)=>'<button class=metric onclick="openMetric(\''+key+'\')" title="Rank players by this"><div><b>'+f(x)+'</b><span>'+title+'</span><b>'+f(y)+'</b></div><div class=track style="--ratio:'+(x+y?100*x/(x+y):50)+'%;opacity:'+(x+y?1:.25)+'"></div></button>'
 const p_=v=>v+'%',r=o=>o.passes?Math.round(100*o.done/o.passes):0
 const best=[...P].sort((x,y)=>ratingOf(y)-ratingOf(x)).slice(0,3)
 return '<div class=stars>'+best.map((p,i)=>'<button onclick="pickRow('+P.indexOf(p)+')" style="--c:'+p.team.c+'"><small>'+['Top performer','Second','Third'][i]+'</small><strong>'+esc(p.p.name)+'</strong><span>'+POS[p.j]+'</span><b>'+ratingOf(p).toFixed(1)+'</b></button>').join('')+'</div>'+
 '<div class=statsGrid>'+line('ballTime','Possession',pos,100-pos,p_)+line('shots','Shots',a.shots,b.shots)+line('on','On target',a.on,b.on)+line('rate','Pass accuracy',r(a),r(b),p_)+line('done','Passes made',a.done,b.done)+line('t','Tackles won',a.t,b.t)+line('intercepts','Interceptions',a.intercepts,b.intercepts)+line('s','Saves',a.s,b.s)+line('perfect','Golden goals',a.perfect,b.perfect)+line('boosts','Fruit eaten',a.boosts,b.boosts)+line('dist','Distance covered',Math.round(metres(a.dist)),Math.round(metres(b.dist)),v=>v+' m')+line('jukes','Jukes',a.jukes,b.jukes)+'</div><p class=tip>Tap any stat to see which players it came from.</p>'
}
function openMetric(k){sheet.sort=k;sheet.desc=true;sheet.group='All';sheet.team=sheet.pos='all';statsPage(1)}
function compareView(){
 const A=P[sheet.a],B_=P[sheet.b],pick=(w,s)=>'<select onchange="setSheet({'+w+':+this.value})">'+P.map((p,i)=>'<option value='+i+(i===s?' selected':'')+'>'+esc(p.p.name)+' · '+POS[p.j]+' · '+esc(p.team.name)+'</option>').join('')+'</select>'
 const side=(p,w,s)=>'<div class=who style="--c:'+p.team.c+'">'+pick(w,s)+'<strong>'+esc(p.p.name)+'</strong><small>'+POS[p.j]+'</small><b>'+ratingOf(p).toFixed(1)+'</b></div>'
 return '<div class=versus>'+side(A,'a',sheet.a)+'<button class=chip onclick="setSheet({a:sheet.b,b:sheet.a})">⇄ Swap</button>'+side(B_,'b',sheet.b)+'</div><div class=filters><div>'+['All','Attack','Passing','Defense','Physical'].map(g=>chip(sheet.group===g,g,"setSheet({group:'"+g+"'})")).join('')+'</div></div><div class=duel style="--a:'+A.team.c+';--b:'+B_.team.c+'">'+
 COLS.filter(c=>c[0]!=='rating'&&(sheet.group==='All'||c[2]===sheet.group)).map(c=>{const x=Math.max(0,val(c,A)),y=Math.max(0,val(c,B_)),m=Math.max(x,y,.001);return '<div><b class="'+(x>y?'win':'')+'">'+show_(c,val(c,A))+'</b><i class=l><u style="width:'+100*x/m+'%"></u></i><span>'+c[1]+'</span><i class=r><u style="width:'+100*y/m+'%"></u></i><b class="'+(y>x?'win':'')+'">'+show_(c,val(c,B_))+'</b></div>'}).join('')+'</div>'
}
function shotView(){
 const w=right-left,h=bottom-topY,X=v=>v-left,Y=v=>v-topY,list=shotLog.map((s,i)=>({...s,i})).filter(s=>(sheet.team==='all'||s.k===sheet.team)&&(sheet.res==='All'||s.res===sheet.res)),sel=shotLog[sheet.shot]
 const box=x=>'<rect x="'+x+'" y="'+(h/2-BOXW)+'" width="'+BOXD+'" height="'+2*BOXW+'"/>'
 return '<div class=filters><div>'+['All','Goal','Saved','Blocked','Off target'].map(r=>chip(sheet.res===r,r+' '+shotLog.filter(s=>r==='All'||s.res===r).length,"setSheet({res:'"+r+"'})")).join('')+'</div><div>'+chip(sheet.team==='all','Both teams',"setSheet({team:'all'})")+clubList().map((t,i)=>chip(sheet.team===i,'<i class=dot style="--c:'+t.c+'"></i>'+esc(t.name),'setSheet({team:'+i+'})')).join('')+'</div></div>'+
 '<div class=shots><svg viewBox="-30 -30 '+(w+60)+' '+(h+60)+'" role=img aria-label="Shot map"><rect x=-30 y=-30 width='+(w+60)+' height='+(h+60)+' fill="#123b22"/><g fill=none stroke="#ffffff70" stroke-width=7><rect width='+w+' height='+h+' /><path d="M'+w/2+' 0V'+h+'"/><circle cx='+w/2+' cy='+h/2+' r=108 />'+box(0)+box(w-BOXD)+'</g>'+
 list.map(s=>{const c=P[s.k*5].team.c,r=s.res==='Goal'?34:25;return '<g class=shot onclick="setSheet({shot:'+s.i+'})"><title>'+esc(s.name)+' · '+s.res+' · '+s.range+' m</title><path d="M'+X(s.x)+' '+Y(s.y)+'L'+(s.k?0:w)+' '+h/2+'" stroke="'+c+'" stroke-width='+(s.i===sheet.shot?9:3)+' opacity='+(s.i===sheet.shot?1:.28)+' /><circle cx='+X(s.x)+' cy='+Y(s.y)+' r='+r+' fill="'+(s.res==='Goal'?c:'#0a1730')+'" stroke="'+(s.i===sheet.shot?'#d8ff3a':s.res==='Goal'?'#fff':c)+'" stroke-width=9 /></g>'}).join('')+'</svg><aside>'+
 (sel?'<small>Shot '+(sheet.shot+1)+' of '+shotLog.length+' · '+stamp(sel.at)+'</small><strong>'+esc(sel.name)+'</strong><span>'+POS[sel.j]+'</span><b>'+sel.res+(sel.golden?' ★':'')+'</b><span>'+sel.range+' m out</span><div>'+chip(0,'◀',"setSheet({shot:Math.max(0,sheet.shot-1)})")+chip(0,'▶',"setSheet({shot:Math.min(shotLog.length-1,sheet.shot+1)})")+'</div>':'<strong>'+list.length+' shot'+(list.length===1?'':'s')+'</strong><span>'+(list.length?'Tap a dot to see who took it.':'Nothing here yet.')+'</span><span>Filled dots are goals.</span>')+'</aside></div>'
}
function timelineView(){
 const ev=[...goalLog.map(e=>({at:e.at,type:'Goals',c:P[e.k*5].team.c,a:e.name,b:'Goal for '+P[e.k*5].team.name+(e.perfect?' · golden shot':'')})),...shotLog.filter(s=>s.res!=='Goal').map(s=>({at:s.at,type:s.res==='Saved'?'Saves':'Shots',c:P[s.k*5].team.c,a:s.name,b:s.res+' from '+s.range+' m'})),...honors.map(h=>{const [m,s]=String(h.at).split(':').map(Number);return {at:(m||0)*60+(s||0),type:'Highlights',c:clubList().find(t=>t.name===h.team)?.c||'#fff',a:h.name,b:h.msg+(h.tag?' · '+h.tag:'')}})].filter(e=>sheet.tl==='All'||e.type===sheet.tl).sort((a,b)=>sheet.desc?b.at-a.at:a.at-b.at)
 return '<div class=filters><div>'+['All','Goals','Shots','Saves','Highlights'].map(t=>chip(sheet.tl===t,t,"setSheet({tl:'"+t+"'})")).join('')+'</div><div>'+chip(0,sheet.desc?'Newest first':'Oldest first','setSheet({desc:!sheet.desc})')+'</div></div><div class=feed>'+(ev.map(e=>'<div style="--c:'+e.c+'"><b>'+stamp(e.at)+'</b><strong>'+esc(e.a)+'</strong><span>'+esc(e.b)+'</span></div>').join('')||'<p>Nothing here yet.</p>')+'</div>'
}
function pickRow(i){focusRow=i;sheet.a=i;if(sheet.b===i)sheet.b=(i+5)%10;statsPage(2)}
function moveRow(dir){
 if(statsTab===1){const r=rowsFor('match').map(r=>r.i);if(!r.length)return;$('row'+focusRow)?.classList.remove('selected');focusRow=r[(Math.max(0,r.indexOf(focusRow))+dir+r.length)%r.length];const e=$('row'+focusRow);e?.classList.add('selected');e?.scrollIntoView({block:'nearest'});return}
 if(statsTab===2){sheet.a=(sheet.a+dir+10)%10;focusRow=sheet.a;setSheet({});return}
 if(statsTab===3&&shotLog.length){setSheet({shot:(sheet.shot+dir+shotLog.length)%shotLog.length});return}
 $('report').scrollTop+=dir*82
}
function nextSort(){if(statsTab!==1)statsPage(1);const c=['name','pos',...COLS.map(c=>c[0])];sheet.sort=c[(c.indexOf(sheet.sort)+1)%c.length];sheet.desc=!['name','pos'].includes(sheet.sort);sheet.group='All';statsPage(1,true);document.querySelector('th.on')?.scrollIntoView({block:'nearest',inline:'center'})}
function nextTeam(){const o=['all',0,1];setSheet({team:o[(o.indexOf(sheet.team)+1)%3]})}
function statsPage(i,keep){
 statsTab=(i+TABS.length)%TABS.length;const r=$('report'),y=r.scrollTop,sx=r.querySelector('.scroller')?.scrollLeft||0
 $('statTabs').innerHTML=TABS.map((n,j)=>'<button class="'+(j===statsTab?'active':'')+'" onclick="statsPage('+j+')">'+n+'</button>').join('')
 r.innerHTML=[overview,()=>playersView('match'),compareView,shotView,timelineView,medalsView][statsTab]()
 r.scrollTop=keep?y:0;const q=r.querySelector('.scroller');if(q&&keep)q.scrollLeft=sx
}

// ---------- in-stadium cutscenes ----------
let shotNo=''
function stageFrame(dt){
 clock+=dt;fxTick(dt);C=ctx;const cv=C.canvas,w=cv.clientWidth||1200,h=cv.clientHeight||675;H=1200*h/w
 const res=Math.min(window.LITE?1:1.6,w/1200*(devicePixelRatio||1));if(cv.width!==Math.round(1200*res)||cv.height!==Math.round(H*res)){cv.width=Math.round(1200*res);cv.height=Math.round(H*res)}
 C.setTransform(res,0,0,res,0,0);rect(0,0,1200,H,'#071226')
 for(const s of sparks){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.vz-=(s.drift?0:360)*dt}sparks=sparks.filter(s=>s.life>0&&s.z>0)
}
// whoever is on fire stays on fire in the celebrations: blue for Family Fire, red for a hot streak
let litNow=null
function latchFire(){litNow={blue:blue>0,hot:new Set(P.filter(p=>p.hot>0).map(p=>p.k+'_'+p.j))}}
function burn(cast){
 if(!['play','finale','half','blitz'].includes(mode))return
 const L=litNow
 for(const {p} of cast){
  if(!p||p.k===undefined)continue
  const b=!p.k&&(blue>0||L?.blue),r=p.hot>0||L?.hot.has(p.k+'_'+p.j)
  if(b)window.stage3?.flame(p.x,p.y-11,'#0a4dff','#6feaff',84,r?140:118,mode==='finale'?.7:.5)
  if(r)window.stage3?.flame(p.x,p.y-9,'#ff1c0a','#ffc04d',b?62:92,130,.85)
 }
}
function film(cut,cam,cast,hype=false){
 window.stage3?.begin(1,0,1,0);burn(cast);for(const f of stageMore.flames||[])window.stage3?.flame(...f)
 const st={...stageState(),hidePads:true,hideBall:true,hype,rush:0}
 window.renderSquad?.(C,{w:C.canvas.width,h:C.canvas.height,H,zoom:1.2,ca:1,sa:0,cs:1,sn:0,x:cam.at[0],y:cam.at[2],clock,stage:st,free:cam},cast.map(q=>({...q,cut})))
 const layer=$('gameFX'),tr=C.getTransform();if(layer.width!==C.canvas.width||layer.height!==C.canvas.height){layer.width=C.canvas.width;layer.height=C.canvas.height}
 layer.hidden=false;C=layer.getContext('2d');C.resetTransform();C.clearRect(0,0,layer.width,layer.height);C.setTransform(tr)
}
const calm=(p,x,y,fx,fy)=>({...p,x,y,fx,fy,down:null,slide:null,dive:null,boot:0,moving:true})
const moodOf=k=>Math.sign(score[k]-score[1-k])
function walker(p,x,y,fx,fy){const m=moodOf(p.k);return {p:calm(p,x,y,fx,fy),mood:m,win:m>0&&p.j%2===0,dance:p.j===2?2:4,act:p.j%3===1&&m>0?'talk':null}}
function strap(title,sub){
 const y=H-104;plate(60,y,1080,62,'#071226ea',18);plate(60,y,232,62,'#d8ff3a',18);label(title,174,y+42,32,'#071226')
 const a=P[0].team,b=P[5].team;C.textAlign='right';C.font='700 27px Bahnschrift,Arial';C.fillStyle='#fff';C.fillText(a.name.toUpperCase(),598,y+41,290);C.textAlign='left';C.fillText(b.name.toUpperCase(),744,y+41,380)
 plate(612,y+9,118,44,'#f4f8ff');label(score.join(' – '),671,y+42,31,'#071226');plate(604,y+13,6,36,a.c);plate(732,y+13,6,36,b.c)
 if(sub){C.textAlign='left';C.font='700 16px Bahnschrift,Arial';C.strokeStyle='#071226c0';C.lineWidth=4;C.strokeText(sub,78,y-12);C.fillStyle='#dbe7fa';C.fillText(sub,78,y-12)}
}
function huddle(dt){ // drinks and a team talk on the touchline
 const t=clock,cx=450-300,cz=topY+66,cast=[]
 P.slice(0,5).forEach((p,i)=>{const lead=i===0,a=lead?Math.PI*.5:-Math.PI*.98+(i-1)*.62+.03,r=lead?34:52,x=cx+Math.cos(a)*r,y=cz+Math.sin(a)*r*.8;cast.push({p:calm(p,x,y,cx-x+(lead?.01:0),(lead?cz-60:cz+26)-y),mood:0,pace:0,act:lead?'talk':['','drink','stretch','listen','drink'][i],look:lead?null:{x:cx,y:cz+34}})})
 P.slice(5).forEach((p,i)=>{const x=750+(i-2)*37,y=topY+70+(i%2)*24;cast.push({p:calm(p,x,y,(750-x)*.03,i%2?-1:1),mood:0,pace:0,act:['talk','drink','listen','stretch','drink'][i]})})
 const a=.55+.16*Math.sin(t*.16);film('huddle',{eye:[cx+Math.sin(a)*300,74,cz+Math.cos(a)*300],at:[cx+42,42,cz-6],fov:25,span:300},cast)
}
function walkScene(dt){
 if(!document.hidden)walkTime+=dt
 stageFrame(document.hidden?0:dt)
 const t=walkTime,cast=[],V=62
 if(t<3.5){
  for(const p of P){const s=p.k?1:-1,x0=450+s*(70+p.j*62),y0=topY+300+(p.j*137)%230,gx=450+s*24,gy=topY-60,d=Math.hypot(gx-x0,gy-y0),u=Math.min(1,(t+.4)*V*(p.j===3?1.12:1)/d);cast.push(walker(p,x0+(gx-x0)*u,y0+(gy-y0)*u,gx-x0,gy-y0))}
  film('wide',{eye:[450-430+t*24,150-t*7,topY+640],at:[450-20,34,topY+110],fov:31-t*.8,span:620},cast)
 }else if(t<10.3){
  const k=t<6.9?0:1,u=t-(k?6.9:3.5),s=k?1:-1
  P.slice(k*5,k*5+5).forEach((p,i)=>{const z=topY+196+[0,62,20,88,40][i]-u*V,x=450+[-2,-34,32,30,-62][i]*(k?-1:1);cast.push(walker(p,x,z,-(x-450)*.10,-60))})
  film('team'+k,{eye:[450+s*52,50,topY-92+u*5],at:[450-s*4,45,topY+120-u*24],fov:31,span:330},cast)
 }else huddle(dt)
 const a=statTeam(0),b=statTeam(1),all=a.ballTime+b.ballTime
 if(t>.5)strap(review?'REPLAY':fullTime?'FULL TIME':'HALF TIME',t<3.5?'Possession '+(all?Math.round(100*a.ballTime/all):50)+'%   ·   Shots '+a.shots+' to '+b.shots:t<6.9?P[0].team.name+(moodOf(0)>0?' lead at the break':moodOf(0)<0?' have work to do':' and '+P[5].team.name+' are level'):t<10.3?P[5].team.name+' head down the tunnel':'Team talk')
 if(t>14)showStats()
}

// ---------- match intro film: the players you picked, in their own scenes, cut to the 132 BPM soundtrack ----------
const BEAT=60/132,TAGS=[['THE STAR OF THE SHOW','#ffcf29'],['SNEAKY LITTLE THIEF','#ff7ac2'],['QUEEN OF ASSISTS','#ff5a4d'],['NOTHING GETS PAST DAD','#ffb81c'],['CAPTAIN OF MATTERS','#ff3b3b'],['THE FASTEST UNCLE ALIVE','#ff9a2e'],['TOO CHILL TO RUN','#5ad1ff'],['SWEET. UNTIL KICKOFF.','#c79bff']];TAGS[13]=['WATCH HIM FLY','#ff7b6b'];TAGS[14]=['FUN FACTS, BIG SAVES','#a8e6ff']
const tall=p=>({0:1,1:0,2:2,7:2,13:1,14:1}[p.p.face]??3)
let introPlan=null,introCut=-1,introWarp=0,introSeen=false
const mx=(a,b,u)=>a+(b-a)*u,c1=u=>clamp(u,0,1),io3=u=>{u=c1(u);return u*u*(3-2*u)},outq=u=>1-Math.pow(1-c1(u),3)
const around=(x,y,a,r,h)=>[x+Math.sin(a)*r,h,y+Math.cos(a)*r]
const act_=(p,x,y,fx,fy,more={},o={})=>({p:{...calm(p,x,y,fx,fy),...more},mood:0,...o})
// each scene: hit = when slow motion starts, slow = its speed, f(action time, real time) -> camera, cast, ball
const SOLO=[
 {len:7,say:['shoot',0],hit:.62,slow:.09,back:2.74,f:(p,t,r)=>{const k=c1((t-.60)/.42),bx=450+16,by=268,ex=486,ey=462; // Charlie: a rocket straight at the lens
  return {cam:{eye:[mx(505,486,io3(r/2)),mx(16,27,io3(r/2)),ey],at:[454,35,252],fov:mx(27,24,io3(r/2)),span:260},ball:[mx(bx,ex,k*k),mx(by,ey-6,k*k),mx(9,27,k)],cast:[act_(p,450,252,.06,1,{},{strikeAge:t+.10,pace:0})],rush:r>1.9?1.2:.2}}},
 {say:['tackle',0],hit:.86,slow:.12,f:(p,t,r,foe)=>{const u=t/.86,x=450-120+u*150,y=226+u*78,got=t>.42; // Jovie: in from behind, off with the ball
  return {cam:{eye:[508,mx(30,24,u),476],at:[mx(440,474,c1(u)),34,270],fov:mx(30,24,io3(r/1.8)),span:300},ball:got?[x+10,y+15,9]:[450+6,266,9],cast:[act_(p,x,y,.75,.75,{},{pace:5.2}),act_(foe,456,246,got?-.5:.1,1,{},{pace:0,look:got?{x:380,y:300}:{x:520,y:420}})]}}},
 {say:['pass',1],hit:.58,slow:.10,f:(p,t,r,foe)=>{const k=Math.max(0,t-.60); // Mom: threads one through
  return {cam:{eye:around(450,252,mx(.95,.5,io3(r/1.8)),176,mx(20,34,io3(r/1.8))),at:[460,37,252],fov:30,span:260},ball:[466+k*520,260+k*60,9+k*30],cast:[act_(p,450,252,1,.15,{},{strikeAge:t+.10,pace:0})]}}},
 {say:['save',0],hit:.40,slow:.08,f:(p,t,r)=>{const R=FIELD.r,d=c1(t/.46),y=252-d*36,b=c1(t/.42); // Dad: full stretch
  return {cam:{eye:[R-205,mx(18,30,io3(r/1.8)),mx(232,214,io3(r/1.8))],at:[R-14,45,228],fov:mx(36,31,io3(r/1.8)),span:300},ball:[mx(R-190,R-24,b),mx(262,190,b)-Math.max(0,t-.42)*220,mx(14,64,b)],cast:[act_(p,R-16,y,-1,0,{dive:{age:t,side:-1},dir:-1,j:0},{live:true})]}}},
 {say:['tackle',2],hit:.46,slow:.08,f:(p,t,r,foe)=>{const h=.44,x=342+Math.min(t,h)*215+Math.max(0,t-h)*90,on=t>h; // Uncle Matt: takes everything
  return {cam:{eye:[mx(590,560,io3(r/1.8)),mx(12,20,io3(r/1.8)),mx(420,392,io3(r/1.8))],at:[438,27,252],fov:mx(30,27,io3(r/1.8)),span:280},ball:[on?470+(t-h)*190:470,268+(on?(t-h)*90:0),on?9+Math.sin(c1((t-h)*2)*3.1)*30:9],cast:[act_(p,x,254,1,0,{slide:{x:1,y:0,age:Math.min(.4,t*.7)}},{live:true}),act_(foe,on?462+(t-h)*120:474-t*26,250,-1,0,on?{down:{age:t-h,duration:1.7,dx:1,dy:.1,force:1.5,twist:.5}}:{},{live:true})]}}},
 {hit:.95,slow:.2,f:(p,t,r,foe)=>{const x=260+t*330; // Uncle Conner: gone
  return {cam:{eye:[x+mx(150,96,io3(r/1.8)),24,252+mx(150,120,io3(r/1.8))],at:[x+2,37,252],fov:36,span:280},ball:[x+30,262,9],cast:[act_(p,x,252,1,0,{},{pace:9.2}),act_(foe,x-62-t*70,228,1,0,{},{pace:7})],rush:.8}}},
 {say:['tackle',0],hit:1.05,slow:.2,f:(p,t,r,[a,b])=>{const h=.55,on=t>h,k=Math.min(t,h)/h; // Grandpa: has a drink while they crash into each other
  const f=(d)=>on?{down:{age:t-h,duration:2,dx:d,dy:.2,force:1.1,twist:.4*d}}:{};
  return {cam:{eye:around(450,262,mx(.22,-.12,io3(r/1.8)),190,40),at:[450,38,250],fov:28,span:300},ball:[450+26,276,9],cast:[act_(p,450,264,0,1,{},{pace:0,act:'drink'}),act_(a,mx(330,432,k)-(on?(t-h)*50:0),214,1,0,f(-1),{live:true}),act_(b,mx(570,468,k)+(on?(t-h)*50:0),214,-1,0,f(1),{live:true})]}}},
 {say:['tackle',0],hit:.8,slow:.2,f:(p,t,r,foe)=>{const x=590-t*240; // Grandma: sways out of the way
  return {cam:{eye:around(450,252,mx(-.35,.1,io3(r/1.8)),185,mx(24,38,io3(r/1.8))),at:[450,36,252],fov:29,span:300},ball:[450+14,268,9],cast:[act_(p,450,252,0,1,{},{pace:0,win:t>.35,dance:3}),act_(foe,x,216,-1,0,{slide:{x:-1,y:0,age:Math.min(.4,t*.5)}},{live:true})]}}},
]
SOLO[5].say=['start',0];SOLO[13]={say:['run',0],hit:.95,slow:.2,f:SOLO[5].f};SOLO[14]={say:['save',0],hit:.40,slow:.08,f:SOLO[3].f}
const RUNNER={hit:.95,slow:.2,f:SOLO[5].f}
function planIntro(){
 const mine=P.slice(0,5),star=mine.find(p=>p.p.face===0)||mine[4],cast=[...mine.filter(p=>p!==star),star];let t=0;const L=[],add=(kind,beats,x={})=>{L.push({kind,at:t,len:beats*BEAT,...x});t+=beats*BEAT}
 if(!introSeen){add('open',6);add('tunnel',6);cast.forEach((p,i)=>{const s=SOLO[p.p.face]||RUNNER;add('solo',s.len||6,{p,s,foe:P[5+[1,2,3,4,1][i]],foe2:P[5+[2,3,4,1,2][i]]})})}
 add('team',4);add('faceoff',7);introSeen=true;return {L,end:t,star,mine}
}
function introText(t,x,y,n,c,al='left',w){C.textAlign=al;C.font='800 '+n+'px "Bahnschrift Condensed",Bahnschrift,"Arial Narrow",Arial';if(w){const m=C.measureText(t).width;if(m>w){n*=w/m;C.font='800 '+n+'px "Bahnschrift Condensed",Bahnschrift,"Arial Narrow",Arial'}}C.lineJoin='round';C.lineWidth=n*.10;C.strokeStyle='#071226d8';C.strokeText(t,x,y,w);C.fillStyle=c;C.fillText(t,x,y,w)}
function introFilm(cut,o){
 window.stage3?.begin(1,0,1,0)
 const st={...stageState(),hidePads:true,hideBall:!o.ball,hype:!!o.hype,rush:o.rush||0,goal:-1};if(o.ball)st.B={...B,x:o.ball[0],y:o.ball[1],z:o.ball[2]??9}
 window.renderSquad?.(C,{w:C.canvas.width,h:C.canvas.height,H,zoom:1.2,ca:1,sa:0,cs:1,sn:0,x:o.cam.at[0],y:o.cam.at[2],clock,stage:st,free:o.cam},o.cast.map(q=>({...q,cut})))
 const g=$('gameFX'),tr=C.getTransform();if(g.width!==C.canvas.width||g.height!==C.canvas.height){g.width=C.canvas.width;g.height=C.canvas.height}
 g.hidden=false;C=g.getContext('2d');C.resetTransform();C.clearRect(0,0,g.width,g.height);C.setTransform(tr)
}
function pitchIntro(dt){
 $('present').hidden=true
 if(!introPlan){introPlan=planIntro();introCut=-1;sparks=[]}
 if(!document.hidden)fly+=dt
 const {L,end,star,mine}=introPlan;if(fly>=end){introPlan=null;sparks=[];kickoff();return}
 let n=L.findIndex(s=>fly<s.at+s.len);const s=L[n],r=fly-s.at,u=r/s.len,fresh_=n!==introCut
 // action time, with slow motion after the hit
 const S=s.s,warp=r=>S?(r<S.hit?r:S.hit+(Math.min(r,S.back||9)-S.hit)*S.slow+Math.max(0,r-(S.back||9))*.9):s.kind==='tunnel'?r*.62:r
 const t=warp(r);if(fresh_)introWarp=t;const step_=Math.max(0,t-introWarp);introWarp=t
 stageFrame(fresh_?.016:Math.min(.1,step_));const T0=FIELD.t,A=P[0].team,E=P[5].team;let o
 if(fresh_){introCut=n;sparks=[]
  layer('noise',2600,280,.16,.34);if(s.kind==='solo'){smp('boom',.45);layer('triangle',290+n*40,520+n*50,.10,.2);if(has('mic'+s.p.p.name))voice('mic'+s.p.p.name,true);if(S.say)chat(s.p.p.face,S.say[0],{pri:3,take:S.say[1],within:2.4,wait:.35});s.boom=false}
  if(s.kind==='team'){smp('boom',.8);cue('stWin',.45)}if(s.kind==='faceoff')smp('ooh',.35)
 }
 if(s.kind==='open'){const k=outq(u);o={cam:{eye:[450+mx(-1050,-46,k),mx(620,58,k),mx(1150,T0+330,k)],at:[450,mx(20,62,k),mx(100,T0-60,k)],fov:mx(50,36,k),span:mx(900,420,k)},cast:[],hype:1}}
 else if(s.kind==='tunnel'){const z=T0-92+t*62,row=[star,...mine.filter(p=>p!==star).sort((a,b)=>tall(a)-tall(b))];o={cam:{eye:[450+mx(-44,44,io3(u)),mx(17,30,io3(u)),z+178],at:[450,42,z-10],fov:mx(43,38,io3(u)),span:360},cast:row.map((p,i)=>act_(p,450+[0,-37,37,-18,18][i],z-[0,14,14,48,48][i],0,1)),hype:1}}
 else if(s.kind==='solo'){o=S.f(s.p,t,r,s.p.p.face===6?[s.foe,s.foe2]:s.foe);if(r>S.hit&&!s.boom){s.boom=true
   if(s.p.p.face===4){smp('crush',.8);smp('fall',.7,{wait:.3});for(let i=0;i<46;i++)sparks.push({x:460,y:258,z:8,vx:rand()*240-60,vy:rand()*240-90,vz:50+rand()*190,life:1.1,c:['#7cc24a','#4a8a30','#ffffff','#a4e86d'][i%4]})}
   else if([0,2].includes(s.p.p.face)){layer('sine',150,40,.5,.2);layer('noise',900,200,.3,.12);for(let i=0;i<34;i++)sparks.push({x:466,y:266,z:8,vx:rand()*200-100,vy:rand()*200-60,vz:40+rand()*170,life:.9,c:['#7cc24a','#ffffff','#a4e86d'][i%3]})}
   else if(s.p.p.face===3)smp('check',.7);else if(s.p.p.face===6){smp('crunch',.6);smp('fall',.7,{wait:.2})}}}
 else if(s.kind==='team'){const a=mx(-.5,.32,io3(u)),row=mine.filter(p=>p!==star);row.splice(2,0,star);if(fresh_)burst(40,{x:450,y:252});skyShow(.35,[A.c,'#ffd21f','#ffffff'],560)
  o={cam:{eye:around(450,252,a,mx(300,262,u),mx(22,44,io3(u))),at:[450,44,252],fov:mx(35,32,u),span:340},cast:row.map((p,i)=>act_(p,450+(i-2)*44,252+Math.abs(i-2)*14,(2-i)*.12,1,{},{win:true,pace:0})),hype:1}}
 else{sparks=[];const k=io3(u),foes=[P[9],...P.slice(5,9)],row=[star,...mine.filter(p=>p!==star)],side=(q,d)=>q.map((p,i)=>act_(p,450+d*(27+i*31),252-[0,34,8,52,24][i],-d,.55,{},{pace:0,look:{x:450-d*60,y:270}}))
  o={cam:{eye:[450+mx(-70,40,k),mx(20,34,k),mx(452,500,k)],at:[450,mx(35,40,k),240],fov:mx(27,38,k),span:380},ball:[450,272,9],cast:[...side(row,-1),...side(foes,1)],hype:1}}
 introFilm('intro'+n,o)
 // graphics
 if(s.kind==='open'||s.kind==='tunnel'){const g=s.kind==='open'?outq((r-.5)*3):1,x=70-(1-g)*300;C.globalAlpha=c1(g);introText((match.type==='cup'?cupTitle().toUpperCase()+'  ·  '+ROUNDS[data[cupKey].round].toUpperCase():'LIVE FROM '+(data.arena?.park||'Franklin Field').toUpperCase()),x,H-150,24,'#9fe8ff');introText(s.kind==='open'?A.name.toUpperCase()+' vs '+E.name.toUpperCase():'HERE COMES THE FAMILY',x,H-84,66,'#ffffff','left',1000);C.fillStyle=A.c;C.fillRect(x,H-66,250,8);C.fillStyle=E.c;C.fillRect(x+254,H-66,120,8);C.globalAlpha=1}
 if(s.kind==='solo'){const f=s.p.p.face,[tag,c]=TAGS[f]||[(['GOALKEEPER','DEFENDER','LEFT WING','RIGHT WING','STRIKER'][s.p.j]),A.c],g=outq((r-.16)*4),g2=outq((r-.34)*4),num=s.p.p.kit?.number??NUMS[who(s.p)]??'',x=60-(1-g)*520
  C.save();C.transform(1,0,-.16,1,H*.12,0);C.fillStyle='#071226e8';C.fillRect(x-120,H-176,640,92);C.fillStyle=c;C.fillRect(x+520,H-176,16,92);C.fillRect(x-120+(g2-1)*620,H-80,520,40);C.restore()
  introText(num,x+4,H-98,84,c);introText(s.p.p.name.toUpperCase(),x+(String(num).length>1?100:64),H-104,68,'#ffffff','left',400);if(g2>0){C.globalAlpha=c1(g2);C.textAlign='left';C.font='800 25px "Bahnschrift Condensed",Bahnschrift,Arial';C.fillStyle='#071226';C.fillText(tag,64-(1-g2)*300,H-51,380);C.globalAlpha=1}}
 if(s.kind==='team'){const g=outq(r*3.4),z=mx(1.9,1,g);C.save();C.translate(600,118);C.scale(z,z);C.globalAlpha=c1(g);introText(A.name.toUpperCase(),0,0,92,'#ffffff','center',1000);C.restore()}
 if(s.kind==='faceoff'){const g=outq(r*3);introText(A.name.toUpperCase(),500-(1-g)*600,H-70,62,'#ffffff','right',430);introText(E.name.toUpperCase(),700+(1-g)*600,H-70,62,'#ffffff','left',430);C.fillStyle=A.c;C.fillRect(500-(1-g)*600-260,H-54,260,8);C.fillStyle=E.c;C.fillRect(700+(1-g)*600,H-54,260,8);const z=mx(3,1,outq((r-.25)*4));if(r>.25){C.save();C.translate(600,H-66);C.scale(z,z);introText('VS',0,0,70,'#d8ff3a','center');C.restore()}}
 // hard cuts get a flash; the last frame of the star's shot goes white as the ball reaches the lens
 let w=s.kind==='open'?1-c1(r*2):.75*(1-c1(r*8));if(s.kind==='solo'&&s.p.p.face===0)w=Math.max(w,c1((r-(s.len-.16))/.16))
 if(w>.01){C.fillStyle=s.kind==='open'?'rgba(4,9,22,'+w+')':'rgba(255,255,255,'+w+')';C.fillRect(0,0,1200,H)}
 C=ctx
}

// ---------- player voices: each family member has their own voice and says things about what just happened ----------
const CHAT={"p0_start~0":"Give me the ball. I got this!","p0_shoot~0":"Watch THIS!","p0_shoot~1":"Boom time!","p0_goal~0":"LET'S GOOO!","p0_goal~1":"Did you see that?! Did you SEE that?!","p0_goal~2":"Too easy!","p0_cook~0":"I'm COOKIN'!","p0_cook~1":"Ohhh, I'm cookin' now!","p0_miss~0":"Okay... next one's going in.","p0_hit~0":"I'm okay! I'm okay!","p0_fruit~0":"Banana power!","p0_fine~0":"Mom! I'm FINE!","p0_win~0":"That's how we do it in this family!","p0_ball~0":"Jovie, where'd you get that ball?","p1_start~0":"Shhh... I'm being sneaky.","p1_tackle~0":"Yoink!","p1_tackle~1":"Mine now! Hee hee!","p1_tackle~2":"Finders keepers!","p1_tackle~3":"You dropped this!","p1_run~0":"Can't catch me!","p1_hit~0":"Hey! I'm little!","p1_goal~0":"I stole a goal!","p1_concede~0":"I'll steal it back.","p1_win~0":"Can I keep the trophy? I already have it.","p1_ball~0":"What ball?","p2_start~0":"Charlie, are your shoes tied?","p2_start~1":"Did everybody drink some water?","p2_pass~0":"Here you go, sweetie!","p2_pass~1":"Special delivery!","p2_pass~2":"Mom's got you!","p2_assist~0":"I made that! The goal AND the kid!","p2_worry~0":"CHARLIE! Are you okay?!","p2_worry~1":"Excuse me! That is MY child!","p2_tackle~0":"Sorry! Not sorry.","p2_win~0":"I'm so proud! Now put a jacket on.","p2_not~0":"Don't yell at him!","p3_start~0":"Listen up! Nobody scores on me today. NOBODY!","p3_start~1":"Go Pack Go! Wrong sport. Don't care!","p3_save~0":"NOT IN MY HOUSE!","p3_save~1":"Get that outta here!","p3_save~2":"I've dropped cold ones harder than that!","p3_concede~0":"WHO was marking him?!","p3_concede~1":"That one doesn't count. I was blinking.","p3_yell~0":"MOVE YOUR FEET!","p3_yell~1":"DEFENSE! It's not a suggestion!","p3_yell~2":"CHARLIE! SHOOT IT!","p3_kid~0":"THAT'S MY BOY!","p3_kid~1":"I'm not crying. It's the wind.","p3_hit~0":"I've had worse at Lambeau!","p3_win~0":"First round's on me! Juice boxes for the kids!","p3_not~0":"I'M NOT YELLING!","p3_matt~0":"MATT! COVER THE LEFT!","p4_start~0":"Easy, crew. We've sailed through worse.","p4_start~1":"Captain of Matters, reporting for business.","p4_tackle~0":"That's my ball now, friend.","p4_tackle~1":"Nothing personal. Just Matters.","p4_tackle~2":"Walk the plank.","p4_wreck~0":"You were warned. Politely.","p4_wreck~1":"House rules, friend.","p4_pass~0":"Precious cargo. Don't drop it.","p4_concede~0":"Breathe. We take it back. With interest.","p4_kid~0":"The kid's worth his weight in gold.","p4_win~0":"Split the treasure even. Family rules.","p4_matt~0":"Already handled.","p6_start~0":"Wake me at halftime.","p6_pass~0":"Back in my day, we passed uphill. Both ways.","p6_tackle~0":"Pardon me, young fella.","p6_goal~0":"Still got it. Where'd I put it?","p6_hit~0":"Well, that'll predict the weather.","p6_kid~0":"Gets it from me.","p6_win~0":"Good game. Who's got snacks?","p6_are~0":"Are we winning?","p7_start~0":"Have fun, dears! Now crush them.","p7_pass~0":"Here you are, honey.","p7_tackle~0":"Oops! Did Grandma do that?","p7_tackle~1":"Bless your heart.","p7_goal~0":"And I've got cookies in the oven!","p7_hit~0":"Ooh! Good thing I stretched.","p7_kid~0":"That's my grandbaby!","p7_win~0":"Cookies for everyone! Even the other team.","p7_are~0":"We just started, dear.","p5_start~0":"Oh good. We're letting anyone play now.","p5_start~1":"I stretched once. In two thousand nine.","p5_pass~0":"Here. Try not to embarrass us.","p5_tackle~0":"Oh, was that yours?","p5_tackle~1":"I'd say sorry, but I'd be lying.","p5_wreck~0":"Walk it off, champ.","p5_goal~0":"Hold your applause. Actually, don't.","p5_goal~1":"Was the goalie on a coffee break?","p5_concede~0":"Great defending, everybody. Really inspiring.","p5_hit~0":"Ow. My dignity.","p5_kid~0":"Not bad, kid. I taught him that. I didn't, but still.","p5_win~0":"And I barely tried. Obviously.","p5_same~0":"I had it first, kid.","p5_yell~0":"Great yelling. Super helpful.","p5_cup~0":"Does this thing hold nachos?","p13_start~0":"Watch me fly down the wing!","p13_start~1":"My whole family is watching!","p13_run~0":"Too fast for you!","p13_run~1":"Hajde! Hajde! Let's go!","p13_goal~0":"THE EAGLE HAS LANDED!","p13_goal~1":"Did somebody record that?!","p13_tackle~0":"Thank you very much!","p13_pass~0":"Charlie! Go, go, go!","p13_hit~0":"That's a foul! Oh, right. House rules.","p13_concede~0":"It's okay! I have a plan!","p13_kid~0":"That's my best friend!","p13_focus~0":"Connor! Focus!","p13_win~0":"My grandma's making burek! Everybody's invited!","p13_cup~0":"I'm sleeping with it tonight!","p14_start~0":"I ate three waffles. I can block anything!","p14_save~0":"BOOM! Blocked!","p14_save~1":"Did that hit my face? Worth it!","p14_concede~0":"My shoe was untied!","p14_tackle~0":"Got it! Wait, now what?","p14_pass~0":"Here comes the big one!","p14_hit~0":"That was awesome! Do it again!","p14_goal~0":"I scored? I SCORED!","p14_fact~0":"Did you know an octopus has three hearts?","p14_fact~1":"Did you know sharks don't have any bones?","p14_same~0":"Hey! We have the same name!","p14_kid~0":"Nice one, Charlie!","p14_win~0":"Pizza! Pizza! Pizza!","p14_cup~0":"It's bigger than my dog!","p0_cup~0":"WE WON THE CUP! WE WON THE CUP!","p0_cup~1":"Lift it higher! Higher!","p1_cup~0":"The trophy is mine now! Hee hee!","p2_cup~0":"Careful, it's heavy! Oh, I'm crying.","p3_cup~0":"That's going right next to the beer fridge!","p4_cup~0":"Now that... is treasure.","p6_cup~0":"I could fit a lot of soup in that.","p7_cup~0":"Smile, everybody! Grandma needs a picture!","p3_nudge~0":"CHARLIE! There are FIVE of you out there!","p3_sad~0":"I remember TEAM fire. Not CHARLIE fire.","p3_sad~1":"I even stretched for this.","p3_happy~0":"NOW THAT'S a team!","p3_alone~0":"Great game, Charlie. All one of you.","p4_nudge~0":"Captains share the treasure, kid.","p4_sad~0":"A crew of one is just a guy in a boat.","p4_sad~1":"Why did I even bring the hat?","p4_happy~0":"There's the crew I know.","p1_nudge~0":"Charlie, I'm open! I'm always open!","p1_sad~0":"Do I even get to play?","p1_sad~1":"I don't even want to steal it anymore.","p1_happy~0":"He passed it! He really passed it!","p0_sorry~0":"Okay, okay! My bad. Let's do this together!","p2_nudge~0":"Sweetie, don't forget to share the ball!","p2_sad~0":"I washed five jerseys. Only one got dirty.","p2_sad~1":"Remember when we all played together?","p2_happy~0":"That's my boy! Sharing!","p2_alone~0":"Good win, honey. Next time, together?","p6_nudge~0":"I'm open. I've been open since nineteen sixty-two.","p6_sad~0":"Why am I even here? I could be napping.","p6_sad~1":"I touched the ball once. It was lovely.","p6_happy~0":"Well, I'll be! The ball!","p6_alone~0":"We won? I wasn't sure I was playing.","p7_nudge~0":"Yoo-hoo! Over here, dear!","p7_sad~0":"I'll just stand here and knit.","p7_sad~1":"I remember when it was Family Fire.","p7_happy~0":"Oh, how lovely! Together again.","p5_nudge~0":"Passing is free, you know.","p5_sad~0":"Cool. A one-man family reunion.","p5_sad~1":"Wake me when it's a team sport.","p5_happy~0":"Look at that. He does know our names.","p13_nudge~0":"Charlie! I'm wide open!","p13_sad~0":"I told my whole family I'd touch the ball.","p13_sad~1":"Maybe I'll go home. There's burek.","p13_happy~0":"We're back! Let's go!","p14_nudge~0":"Pass it! Pass it! Pass it!","p14_sad~0":"I counted the grass. There's a lot.","p14_sad~1":"Is it still called a team?","p14_happy~0":"Best day ever!","p104_catch~0":"You bring the ball. We bring the PAIN.","p104_goal~0":"Burn it down.","p104_tackle~0":"Oops. Was that your leg?","p104_concede~0":"Somebody is going to pay for that.","p104_win~0":"Nothing left but ashes.","p104_lose~0":"This is not over, Charlie.","p104_f0~0":"Star of the show? Shows get cancelled, Charlie.","p104_f3~0":"Nice wall, Dad. We break walls.","p104_f6~0":"Grandpa. Stretch first. You'll need it.","p104_v2~0":"Royals? I eat manners for breakfast.","p104_v3~0":"Little Tide. All splash. No crash.","p104_v4~0":"Here, puppies. Fetch your teeth.","p104_v5~0":"Lakeside brought cupcakes. We brought cleats.","p104_v6~0":"The bigger the farm, the better the fire.","p104_v7~0":"Deep Dish falls down for free. We'll make it real.","p101_tackle~0":"Ball? What ball?","p101_tackle~1":"House rules, sweetheart.","p101_tackle~2":"Stay down. It's comfy.","p101_idle~0":"I'm not even looking at the ball.","p101_idle~1":"Who's next?","p101_f2~0":"Aw, Mommy's worried. Good.","p101_f1~0":"Steal from me, little girl. I dare you.","p203_catch~0":"With honor... always.","p203_goal~0":"A fine move by my whole team.","p203_tackle~0":"Pardon me, good sir.","p203_concede~0":"Beautiful goal! Truly well struck.","p203_win~0":"You fought bravely. We salute you.","p203_lose~0":"The better team won today. Bravo!","p203_idle~0":"Clean hands. Clean game.","p203_f0~0":"Charlie, it is an honor to face you.","p203_f3~0":"Sir Dad, your saves are legendary.","p203_f7~0":"Grandmother, you look radiant today.","p203_v1~0":"Inferno, I forgive you. In advance.","p203_v3~0":"Dear Tide, breathe. Then aim.","p203_v4~0":"Noble wolves, may we shake paws?","p203_v5~0":"Lakeside, your hearts are mighty. Your shots... less so.","p203_v6~0":"Crushers, please mind the grass.","p203_v7~0":"Deep Dish, a splendid performance. Of acting.","p201_tackle~0":"So sorry! Are you all right?","p201_tackle~1":"Terribly sorry, that's ours.","p201_goal~0":"Oh, jolly good!","p201_idle~0":"Lovely pass, everyone!","p201_idle~1":"What a delightful afternoon.","p201_f4~0":"What a magnificent hat, Captain Matt!","p201_f2~0":"You've raised wonderful children!","p301_catch~0":"Blink and you MISSED me!","p301_goal~0":"It went IN?! It went in! It actually went in!","p301_tackle~0":"Mine! Bye! See ya! Too slow!","p301_concede~0":"Okay but did you see how FAST we lost it?","p301_win~0":"We won! We won! Did we win? We won!","p301_lose~0":"We were so fast we ran right past winning!","p301_f0~0":"Hey Charlie! Hey! Hey Charlie! You're slow!","p301_f6~0":"Grandpa, I lapped you twice! Three times!","p301_f3~0":"Dad! Dad! You missed it! I missed it too!","p301_v1~0":"Inferno can't hit what they can't catch!","p301_v2~0":"Royals say please, we say zoom!","p301_v4~0":"Bad doggies! Can't catch me!","p301_v5~0":"Lakeside stops at crosswalks! On the FIELD!","p301_v6~0":"I ran around a Crusher and it took ten minutes!","p301_v7~0":"Deep Dish takes forty five minutes! I take two seconds!","p303_idle~0":"Go go go go go go go!","p303_idle~1":"Did I shoot already? I think I shot already!","p303_idle~2":"Talk to me! Never mind, I'll talk!","p303_idle~3":"Anybody see where that shot landed?","p303_miss~0":"I meant to do that!","p303_miss~1":"Wow! Almost hit the parking lot!","p303_miss~2":"The goal moved!","p303_tackle~0":"Zoom! Later!","p303_f5~0":"Uncle Conner, is that you running? Oh. No.","p404_catch~0":"The pack ALWAYS eats.","p404_goal~0":"Awoooooo!","p404_tackle~0":"Two on one. That's how wolves do it.","p404_concede~0":"The pack remembers.","p404_win~0":"Dinner is served.","p404_lose~0":"Even wolves get hungry nights.","p404_f0~0":"We smell fear, Charlie. And bananas.","p404_f4~0":"A pirate? Out here, the hat gets chewed.","p404_f1~0":"Careful, little thief. We bite.","p404_v1~0":"Fire goes out, Inferno. Hunger doesn't.","p404_v2~0":"Royals make very polite dinner.","p404_v3~0":"Run, Tide. We like it when they run.","p404_v5~0":"Lakeside tried to pet us. Once.","p404_v6~0":"Wolves love farms, Crushers.","p404_v7~0":"Deep Dish? We'll have it delivered.","p402_idle~0":"Sam... hungry.","p402_idle~1":"Surround. Surround.","p402_tackle~0":"CHOMP!","p402_tackle~1":"Mine. Grrr.","p402_goal~0":"Awoo. Is Sam good boy?","p402_f7~0":"Grandma... has cookies?","p503_catch~0":"Rules are my FAVORITE part!","p503_goal~0":"We scored?! Is that allowed?","p503_tackle~0":"Excuse me! Pardon me! Thank you!","p503_concede~0":"Great job! Everyone's a winner!","p503_win~0":"We won? Mom's never going to believe this!","p503_lose~0":"We got a participation ribbon!","p503_f0~0":"Charlie, did you stretch? Hydrate? Floss?","p503_f3~0":"Sir, beer is not a sports drink.","p503_f4~0":"Pirates break the law, you know!","p503_v1~0":"Inferno, I'm telling the referee! Is there a referee?","p503_v2~0":"The Royals said please before I did! So unfair!","p503_v3~0":"Tide, no running by the pool!","p503_v4~0":"Wolves should be on a leash. It's the rule!","p503_v6~0":"Crushers, tractors are not regulation!","p503_v7~0":"Deep Dish, fibbing is wrong. So is falling.","p501_idle~0":"Did everyone remember sunscreen?","p501_idle~1":"I brought orange slices!","p501_idle~2":"Is it our turn yet?","p501_tackle~0":"Oh gosh! Did I do that?","p501_tackle~1":"You can have it back if you want!","p501_miss~0":"I shot it! Not at anything, but I shot it!","p501_f2~0":"Your mom is so nice! Can she be our mom?","p601_catch~0":"Go big... or go back to the barn!","p601_goal~0":"Yee-haw! That one had some mustard on it!","p601_tackle~0":"I've moved cows bigger than you, sugar.","p601_concede~0":"Well, butter my biscuit. They scored.","p601_win~0":"And THAT is how you bring in a harvest!","p601_lose~0":"Y'all earned that. Come by for supper.","p601_f0~0":"Charlie, honey, I've got chickens tougher than you.","p601_f5~0":"Uncle Conner, bless your little heart.","p601_f3~0":"Packers hat, huh? I bench press cheese.","p601_v1~0":"Inferno, we put out fires with a bucket and a yawn.","p601_v2~0":"Royals, that crown won't fit on a tractor.","p601_v3~0":"Tide talks more than my rooster.","p601_v4~0":"Shoo, wolves! Git!","p601_v5~0":"Lakeside, eat some corn, you poor things.","p601_v7~0":"Deep Dish falls over if my cow sneezes.","p604_idle~0":"No rush. Corn don't hurry.","p604_idle~1":"I'm fixin' to kick somethin'.","p604_shoot~0":"Timber!","p604_shoot~1":"Duck.","p604_tackle~0":"Scuse me. Didn't see you down there.","p604_f6~0":"Grandpa. Fine day for a sit.","p702_catch~0":"Buon appetito! Delivered HOT, baby!","p702_goal~0":"Mamma mia! Extra cheese on that one!","p702_tackle~0":"No refunds, amico!","p702_concede~0":"Mamma mia! Who left the oven open?","p702_win~0":"Grazie, grazie! Tip your goalkeeper!","p702_lose~0":"We was robbed! ROBBED! Nonna will hear about this!","p702_f0~0":"Hey Charlie! Your game, she's a little undercooked!","p702_f3~0":"A Packers fan? In MY kitchen? Mamma mia!","p702_f1~0":"Bambina! Stop stealing my pepperoni!","p702_v1~0":"Inferno? All burnt crust, no sauce!","p702_v2~0":"Royals eat pizza with a fork. Disgustoso!","p702_v3~0":"Tide runs so fast, they forget the ball! Capisce?","p702_v4~0":"Wolves? No dogs in my ristorante!","p702_v5~0":"Lakeside puts pineapple on pizza! AND says thank you!","p702_v6~0":"Hey Crushers! What do you call salad? Ah, si. Dinner!","p704_flop~0":"My LEG! My beautiful leg! Mamma mia!","p704_flop~1":"Tell Mamma I loved her lasagna!","p704_flop~2":"I see a light! Is it the pizza oven?","p704_idle~0":"I am an ARTIST! Like Michelangelo! Pass me the ball!","p704_goal~0":"Bellissimo! You may applaud now!","p704_f7~0":"Nonna! They pushed me! You saw it!","p3_save~3":"LAMBEAU LEAP! Wait, wrong end!","p3_save~4":"Cold hands, colder beer!","p3_save~5":"Like stealing a brat off my own grill!","p3_save~6":"Denied! Somebody get me a cold one!","p3_save~7":"That's a FROZEN TUNDRA save, baby!","p3_save~8":"Interception! PACKERS BALL!","p3_kid~2":"TOUCHDOWN, CHARLIE! I mean GOAL!","p3_kid~3":"That's MY kid! Drinks are on me!","p3_kid~4":"Put that boy in green and gold!","p3_goal~0":"DAD SCORED! Somebody frame my beer can!","p3_goal~1":"Do the Lambeau Leap! Catch me! CATCH ME!","p3_yell~3":"BLITZ! BLITZ! Whatever soccer calls it!","p3_yell~4":"Hit somebody! It's fourth and goal!","p3_yell~5":"MARK YOUR MAN! And save me a brat!","p3_yell~6":"Two minute warning! That's a beer run!","p3_wreck~0":"That's how we tackle in Green Bay!","p3_wreck~1":"SACKED! Get him some ice! Get ME some ice!","p3_pack~0":"You know what this sport needs? A Packers game on the scoreboard.","p3_pack~1":"Best seat in the house and no cup holder.","p3_pack~2":"I bleed green and gold. And a little cheese.","p3_pack~3":"It's not a cheesehead. It's a helmet.","p3_pack~4":"Anybody got the Packers score? Anybody?","p3_pack~5":"If we win, everybody's wearing green.","p3_beer~0":"Halftime can't come soon enough. I'm parched.","p3_beer~1":"My cooler's behind the net. Don't kick it.","p3_beer~2":"One goal, one cold one. That's the deal.","p3_beer~3":"Root beer for the kids. Real beer for the goalie.","p3_beer~4":"I'm not out of shape. This is a beer vest.","p3_beer~5":"Hey Matt! Did you bring the good cooler?","p3_hit~1":"Watch the belly! That's an investment!","p3_hit~2":"I spilled! You made me SPILL!","p3_concede~2":"Even the Packers give one up sometimes.","p3_concede~3":"I had one hand on my drink!","p3_start~2":"Cooler's full, gloves are on. Let's GO!","p3_start~3":"Same rules as Lambeau. Nobody gets in for free.","p3_win~1":"VICTORY BEER! Best kind there is!","p3_win~2":"Go Pack Go! And go Monsters, too!","p3_lose~0":"Well. The beer's still cold.","p3_lose~1":"We'll get 'em next time. Go Pack Go anyway!","p3_vs1~0":"Inferno? Great. Light my grill.","p3_vs4~0":"Wolves from the Windy City? Smells like BEARS fans.","p3_vs6~0":"Crushers bench press cheese? I EAT the bench.","p3_vs7~0":"Deep dish? That's a casserole, pal!","p3_ch~0":"Head up, Charlie. You've got time.","p3_ch~1":"That's it, Charlie. Nice and easy.","p3_ch~2":"Take him on, Charlie! You're faster than he is!","p3_ch~3":"I've got your back, Charlie. Go have fun.","p3_ch~4":"Look around, Charlie. You've got a whole family open.","p3_ch~5":"Just like the backyard, son!","p3_chmiss~0":"Shake it off, Charlie. Next one's yours.","p3_chmiss~1":"Good look, buddy! Keep shooting.","p3_chmiss~2":"I missed plenty, son. Ask your mom.","p3_chpass~0":"THAT'S the pass, Charlie! Beautiful!","p3_chpass~1":"Smart ball, son. Real smart.","p3_chtake~0":"That's how you take it, Charlie!","p3_chtake~1":"Great hustle, buddy! I saw that!","p3_chdown~0":"You okay, Charlie? Shake it off, buddy.","p3_chdown~1":"Hey! That's my son you just hit!","p3_chstart~0":"Have fun out there, Charlie. That's the whole point.","p3_chstart~1":"You and me, Charlie. Let's go get 'em.","p3_kid~5":"I taught him that! Okay, he taught me.","p3_kid~6":"Love you, Charlie! Now get back on defense!","p3_chwin~0":"Best day ever, Charlie. Don't tell the Packers.","p3_chwin~1":"I'm proud of you, son. Every single day.","p3_chlose~0":"Chin up, Charlie. I'm still your biggest fan.","p0_party~0":"Get in here, everybody! Group hug!","p0_party~1":"That one is going in the highlight reel!","p0_party~2":"Who wants an autograph?!","p0_mob~0":"That was SO cool! Do it again!","p0_mob~1":"I knew you had that in you!","p0_why~0":"This is the one, guys! The one we'll talk about FOREVER!","p1_party~0":"I scored! I scored! Somebody pick me up!","p1_party~1":"Dance party! Right now!","p1_mob~0":"Can I ride on your shoulders?","p1_mob~1":"Yay! Let's do a dance!","p1_why~0":"I already picked a spot for the trophy. It's my room.","p2_goal~0":"Mama has MOVES!","p2_goal~1":"That one was for my babies!","p2_party~0":"Did everyone see that? Somebody call my mother!","p2_party~1":"Okay, hugs first. Then water.","p2_mob~0":"Oh, I am so proud I could burst!","p2_mob~1":"Beautiful! Look at you go!","p2_why~0":"Win or lose, we do it together. But let's win.","p3_mob~0":"Bring it in, team! Big family hug!","p3_mob~1":"That's what the backyard is for!","p3_why~0":"I cleared a spot on the kitchen table, son. Let's go fill it.","p4_goal~0":"Treasure... secured.","p4_goal~1":"That settles that matter.","p4_party~0":"Raise the flag, crew. We take what is ours.","p4_party~1":"Gather round, crew. Well sailed.","p4_mob~0":"Fine work, sailor.","p4_why~0":"Every captain hunts one treasure. This is ours.","p5_party~0":"I'd like to thank me.","p5_party~1":"Somebody check on that goalie. Or don't.","p5_mob~0":"Okay. That was almost as good as me.","p5_mob~1":"Wow. You kicked a ball. Bring it in.","p6_party~0":"Careful! This hip is a rental!","p6_party~1":"Put me down! No, wait. Keep going.","p6_mob~0":"Atta kid! Somebody write that down. I'll forget.","p7_party~0":"Group hug! Watch the hair, dears.","p7_party~1":"And that is how Grandma does it!","p7_mob~0":"Oh, wonderful! Cookies for everybody!","p13_party~0":"Everybody do the eagle!","p13_party~1":"My whole family is going crazy up there!","p13_mob~0":"My best friends are the BEST!","p14_party~0":"Is this real life?!","p14_party~1":"I need another waffle!","p14_mob~0":"That was ONE HUNDRED percent awesome!","p104_why~0":"One goal. We lost by ONE goal. Never... again.","p203_why~0":"There is an empty shelf at home. Grandmother dusts it every single day.","p301_why~0":"Okay, so we kind of already ordered the champion shirts. So we HAVE to win.","p404_why~0":"Old Duke never got to hold it. Tonight, the pack brings it home to him.","p503_why~0":"If we win, camp stays open. So, um, please don't be too good.","p601_why~0":"My whole town is up in them stands. I ain't sendin' 'em home sad.","p702_why~0":"Nonna, she is ninety years old! She wants one thing: the trophy. And maybe a nap.","p0_gem~0":"Whoa! That one's MINE!","p0_gem~1":"It's so SHINY!","p0_gem~2":"I'm gonna need a bigger shelf!","p3_gem~0":"You earned every one of those, son.","p3_gem~1":"We're gonna need a stronger kitchen table."},CHATC=['#ffcf29','#ff7ac2','#ff5a4d','#ffb81c','#ff3b3b','#ff9a2e','#5ad1ff','#c79bff'];CHATC[13]='#ff7b6b';CHATC[14]='#a8e6ff'
let chatQ=[],chatEnd=0,chatGap=0,chatIdle=9,chatLast={},chatLog=[],houseCall=false
const onTeam=f=>f>=100?(clubNow()===Math.floor(f/100)?P[5+f%100]:undefined):P.slice(0,5).find(q=>q.p.face===f)||(mode==='finale'?partyCast.find(q=>!q.k&&q.p.face===f):undefined),mine_=q=>q&&!q.k?q.p.face:-1
const chatWall=()=>performance.now()/1000
// ask for a remark. pri 3 = always, 2 = usually, 1 = only when it's quiet. now = before the announcer speaks
// Dad has a word limit: he waits his turn between remarks, a shorter wait when it is about Charlie
const DADFREE=/^(start|vs\d|not|matt|cup|win|lose|happy|sad|nudge|alone|chstart|chwin|chlose)$/
let dadLast=-99
const dadOK=(gap=22)=>chatWall()>dadLast+gap&&!chatQ.some(q=>q.f===3)
function chat(f,ev,{pri=1,take,within=pri>2?7:pri>1?3.5:.6,now=false,wait=0}={}){
 const n='p'+voiceFace(f)+'_'+ev;if(!has(n)||!onTeam(f))return false
 if(f===3&&!now&&!DADFREE.test(ev)&&!dadOK(/^(ch|kid)/.test(ev)?13:22))return false
 const t=chatWall();if(pri<3&&t<(chatLast[n]??-99)+(pri>1?6:14))return false
 const it={f,n,take,pri,from:t+wait,till:t+wait+within}
 if(now)return chatSay(it)
 chatQ.push(it);chatQ.sort((a,b)=>b.pri-a.pri);if(chatQ.length>4)chatQ.length=4;return true
}
function chatSay(it){
 const k=pick(it.n,it.take),b=decoded[k];if(!k)return false
 const t=chatWall(),live=b&&chatBus&&ac?.state==='running'&&prefs.voice>0,d=b?b.duration:1.6,q=onTeam(it.f)
 chatLast[it.n]=t;if(it.f===3)dadLast=t+d;chatEnd=t+d;chatGap=t+d+(it.pri>2?.12:1.4);chatIdle=0;chatLog.push(k)
 if(live){
  if(ac.currentTime<micEnd)hush()
  const s=ac.createBufferSource(),p=ac.createStereoPanner();const g=ac.createGain();g.gain.value=it.f===3?.82:1;s.buffer=b;p.pan.value=clamp(panOf(q)*.6,-.5,.5);s.connect(p);p.connect(g);g.connect(chatBus);s.start();voiceNodes.push(s)
  micEnd=ac.currentTime+d+.05;voiceUntil=Math.max(voiceUntil,micEnd);duckMusic(.5,d) // the announcer waits for the line to finish
 }
 speaker={p:q,f:it.f,till:t+d};speakCard(q,it.f,CHAT[k]||'');return true
}
function chatTick(dt){
 const t=chatWall(),on=mode==='play'||mode==='intro'||mode==='finale'
 if(!on){chatQ=[];$('chat').hidden=true;return}
 if(t>chatEnd+.35&&!$('chat').hidden){flyOff($('chat'));$('chat').hidden=true}
 chatQ=chatQ.filter(q=>t<q.till)
 if(t>=chatGap||chatQ[0]?.pri>2&&t>=chatEnd+.1){
  const i=chatQ.findIndex(q=>t>=q.from),busy=ac&&ac.state==='running'&&ac.currentTime<micEnd||micQueue.some(q=>q.priority>2)||paWait.length
  if(i>=0&&!busy&&t>chatEnd){chatSay(chatQ.splice(i,1)[0]);return}
 }
 if(mode!=='play'||goal>=0||freeze>0||reel||fire)return
 chatIdle+=dt;if(chatIdle>13&&!chatQ.length){chatIdle=4;banter()}
}
const talk=(...L)=>L.forEach(([f,ev,take],i)=>chat(f,ev,{pri:3,take,within:9,wait:i*.05}))
function banter(){
 const has2=(a,b)=>onTeam(a)&&onTeam(b),L=[]
 if(owner&&mine_(owner)===0&&has2(3,2)&&dadOK(45))L.push(()=>talk([3,'yell',2],[2,'not'],[3,'not']))
 if(has2(0,1))L.push(()=>talk([0,'ball'],[1,'ball']))
 if(has2(6,7))L.push(()=>talk([6,'are'],[7,'are']))
 if(has2(3,4)&&owner?.k)L.push(()=>talk([3,'matt'],[4,'matt']))
 if(has2(5,14))L.push(()=>talk([14,'same'],[5,'same']))
 if(has2(14,13))L.push(()=>talk([14,'fact'],[13,'focus']));else if(onTeam(14))L.push(()=>chat(14,'fact',{pri:2}))
 if(has2(3,5)&&dadOK(45))L.push(()=>talk([3,'yell'],[5,'yell']))
 if(owner&&mine_(owner)===13)L.push(()=>chat(13,'run',{pri:2}))
 if(owner&&mine_(owner)===1)L.push(()=>chat(1,'run',{pri:2}))
 if(!L.length)return;let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===banter.last)i=(i+1)%L.length;banter.last=i;L[i]()
}
// a body check on any rival in reach, ball or no ball
function bodyCheck(p){
 if(p!==me||p.k||flight||fire||goal>=0)return false
 if(owner&&owner.k!==p.k&&owner.j&&dist(p,owner)<96)return false // close to the ball: that button still means steal
 const [ax,ay]=direction(),m=Math.hypot(ax,ay)
 const q=P.filter(q=>eligible(q,p)&&dist(q,p)<56*powerOf(p)&&(m<.2||((q.x-p.x)*ax+(q.y-p.y)*ay)/m/Math.max(1,dist(q,p))>-.1)).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 if(!q)return false
 const d=Math.max(1,dist(p,q)),x=(q.x-p.x)/d,y=(q.y-p.y)/d
 p.fx=x;p.fy=y;p.cool=.5;slideImpact(p,q,{x,y,age:.12});p.knocks++;p.offHits++;badge(p,4);houseHit(p);hint('HOUSE RULES HIT!');flash=.11;burst(12,q);rumble(.49,125);return true
}
function houseHit(p){ // the first off-ball hit of each half always gets the "that's legal" call
 const first=!p.k&&houseCall!==half;if(first)houseCall=half
 praise(p,'wreck',first?3:p===me?2:1)
}
// what sets each remark off
{const w=(f,g)=>g(f)
award=w(award,f=>k=>{
 const s=lastTouch,a=assist,sf=s.k===k?mine_(s):-1;chatQ=[]
 if(k===0&&sf>=0){if(sf===0&&s.g>=1)chat(0,'cook',{pri:3,now:true});else chat(sf,'goal',{pri:3,now:true})}
 f(k)
 if(k===0){if(a&&a!==s&&mine_(a)===2)chat(2,'assist',{pri:3,within:11});else if(a&&a!==s&&mine_(a)===0&&onTeam(3))chat(3,'chpass',{pri:3,within:11});else if(sf===0){const c=[3,3,3,4,5,6,7,13,14].filter(onTeam);if(c.length)chat(c[Math.floor(Math.random()*c.length)],'kid',{pri:3,within:11})}}
 else{const c=[3,4,1,5,13,14].filter(onTeam);if(c.length)chat(c[Math.floor(Math.random()*c.length)],'concede',{pri:3})}
})
praise=w(praise,f=>(p,key,...r)=>{f(p,key,...r);const q=mine_(p);if(q<0)return
 if(/^(steal|slide|clear|thief|pick|pick3|stop)$/.test(key)){if(q===0&&Math.random()<.4&&chat(3,'chtake',{pri:2}))return;chat(q,'tackle',{pri:2})}
 else if(key==='wreck')chat(q,has('p'+q+'_wreck')?'wreck':'tackle',{pri:2})
 else if((key==='cook'||key==='heat'||key==='onfire')&&q===0)chat(0,'cook',{pri:3})
})
fallBack=w(fallBack,f=>(q,...r)=>{f(q,...r);const c=mine_(q);if(c<0)return
 if(c===0&&onTeam(2)&&Math.random()<.6){if(chatWall()>(chatLast.mom??-99)+9){chatLast.mom=chatWall();chat(2,'worry',{pri:3,within:4});chat(0,'fine',{pri:3,within:8,wait:.4})}}
 else if(c===0&&onTeam(3)&&Math.random()<.5)chat(3,'chdown',{pri:3,within:4})
 else chat(c,'hit',{pri:2})})
saveCredit=w(saveCredit,f=>(p,...r)=>{f(p,...r);const q=mine_(p);if(q>=0&&!p.j)chat(q,'save',{pri:2,within:4.5})})
kick=w(kick,f=>(p,t,v,shot)=>{f(p,t,v,shot);const q=mine_(p);if(q<0)return;if(shot){if(q===0&&Math.random()<.5)chat(0,'shoot',{pri:2,within:.5})}else if(q===0&&Math.random()<.14)chat(3,'chpass',{pri:2,within:2,wait:.5});else if(Math.random()<.3)chat(q,'pass',{pri:1})})
shotResult=w(shotResult,f=>(k,res)=>{f(k,res);if(!k&&res!=='Goal'&&lastTouch&&mine_(lastTouch)===0){if(Math.random()<.5&&chat(3,'chmiss',{pri:2,wait:.4}))return;chat(0,'miss',{pri:2})}})
pickup=w(pickup,f=>q=>{const n=q?.boosts;f(q);if(q&&q.boosts!==n&&mine_(q)===0&&FRUITS[boosts[0].speed?.id]?.name==='Banana')chat(0,'fruit',{pri:2})})
const someone=(ev,o)=>{const c=[0,1,2,3,4,5,6,7,13,14].filter(f=>onTeam(f)&&has('p'+f+'_'+ev));if(c.length)chat(c[Math.floor(Math.random()*c.length)],ev,o)}
startMatch=w(startMatch,f=>(...r)=>{f(...r);chatQ=[];chatIdle=0;if(mode==='play'){someone('start',{pri:3})}})
fullWhistle=w(fullWhistle,f=>(...r)=>{const was=fullTime;f(...r);if(!was&&fullTime&&score[0]>score[1]){someone('win',{pri:3,within:9});if(onTeam(0)&&(mood5?.lvl??0)<2&&!chatQ.some(q=>q.f===3))chat(3,'chwin',{pri:3,within:14,wait:3})}})}

// The face card: picture, name and club of whoever is talking, plus a bubble over them on the field
let speaker=null
function speakCard(q,f,text){
 const c=$('chat'),riv=f>=100,club=riv?clubs()[Math.floor(f/100)]:P[0].team,col=riv?club.c:CHATC[f]||'#fff',face=window.portrait?.(q.p,q.team||club,riv?f%100:undefined)
 c.textContent='';c.style.setProperty('--c',club.c);c.className=riv?'riv':'';if(face){const i=new Image;i.src=face.url;i.alt='';c.append(i)}
 const box=document.createElement('span'),n=document.createElement('b'),t=document.createElement('small'),l=document.createElement('q');n.textContent=q.p.name;n.style.color=riv?'':col;t.textContent=club.name;l.textContent=text;box.append(n,t,l);c.append(box);c.style.bottom=mode==='intro'?'82%':'';c.hidden=false
}
function talkBubble(u,v,p){ // three sound waves in a club coloured bubble
 const w=54,h=24,y=v-h-5;C.save();C.fillStyle=p.team.c;C.strokeStyle='#ffffff';C.lineWidth=2.5;C.beginPath();C.roundRect(u-w/2,y,w,h,11);C.fill();C.stroke();C.beginPath();C.moveTo(u-6,y+h);C.lineTo(u+6,y+h);C.lineTo(u,y+h+7);C.fill();C.fillStyle='#ffffff'
 for(let i=0;i<5;i++){const q=4+6*Math.abs(Math.sin(clock*9+i*1.3));C.fillRect(u-17+i*8,y+h/2-q,4,q*2)}C.restore()
}

// ---------- fair play: rivals fight back when you run away with it, and the family wants the ball too ----------
// level 0 happy, 1 asking nicely, 2 sad and slow on defense, 3 sitting down on the grass. Passing brings them back.
const SPIRIT={lead:3,solo:10,soloHint:5,need:[0,1,3,5],pace:[1,1,.74,.6],mark:[1,1,.45,.25]}
let mood5=null
const newMood=()=>({lvl:0,need:0,solo:0,pass:0,cPass:0,ball0:0,said:4,sit:9,bonus:0,pending:null,asked:false,rage:false,turn:0})
mood5=newMood()
const fairOn=()=>!(HU&&HU.some(h=>h.k))&&(fireDrill<0&&match.type!=='test')
// rivals climb up to a tier and a half once the lead passes three goals, and settle again when it closes
const gearUp=()=>score&&fairOn()?clamp((score[0]-score[1]-SPIRIT.lead)*.45,0,1.6):0
const gears={}
function baseGear(){
 const g=gearUp();if(!g)return DIFFS[match.diff]||DIFFS[1]
 const base=match.diff??1,key=base+'|'+g;if(gears[key])return gears[key]
 const at=base+g,i=Math.min(2,Math.floor(at)),u=at-i,a=DIFFS[i],b=DIFFS[i+1],o={n:a.n}
 for(const k in a)if(k!=='n')o[k]=a[k]+(b[k]-a[k])*u
 o.spd=Math.min(1.3,o.spd);o.wait=Math.max(.06,o.wait);o.aim=Math.max(.52,o.aim);o.low=Math.min(.42,o.low);o.pow=Math.min(.8,o.pow);o.keep=Math.min(1.5,o.keep);o.mark=Math.min(1,o.mark)
 return gears[key]=o
}
const spiritPace=()=>mood5.bonus>0?1.12:owner?.k===1?SPIRIT.pace[mood5.lvl]:1,spiritMark=()=>SPIRIT.mark[mood5.lvl]
const gloomy=p=>!p.k&&!HU&&p!==me&&mood5.lvl>1&&goal<0&&!showTime
const family5=ev=>P.slice(0,5).map(p=>p.p.face).filter(f=>f!==0&&has('p'+voiceFace(f)+'_'+ev))
function remark(ev,o){const c=family5(ev);if(!c.length)return;mood5.turn++;chat(c[mood5.turn%c.length],ev,{pri:3,within:8,...o})}
function sadden(lvl,why){
 const m=mood5;if(HU||!fairOn()||lvl<=m.lvl)return
 m.lvl=lvl;m.need=SPIRIT.need[lvl];m.said=lvl>1?1.2:0;m.sit=5;m.bonus=0
 if(lvl>1)voice('solo',true)
 hint(lvl===1?'YOUR FAMILY IS OPEN · PASS IT!':'TEAM SPIRIT IS LOW · PASS THE BALL')
}
function cheerUp(){
 const m=mood5,was=m.lvl;m.lvl=m.need=0;if(was>1)m.solo=0;m.pass=Math.max(1,m.pass);m.cPass=Math.max(1,m.cPass);if(!was)return
 chatQ=chatQ.filter(q=>!/_(sad|nudge)$/.test(q.n))
 if(was<2){remark('happy');return}
 m.bonus=20;hint('TEAM SPIRIT IS BACK!  +12% SPEED');rumble(.4,220);smp('roar',.5);voice('spirit',true)
 P.slice(0,5).forEach((p,i)=>{if(p.down?.sulk){p.stun=0;p.down=null}wave(p.x,p.y,120,'#ffd23a',.8,1.2,i*.1)})
 if(onTeam(0))chat(0,'sorry',{pri:3,within:9});remark('happy',{within:12,wait:.2});remark('happy',{within:14,wait:.4})
}
function shared(){ // a finished pass from the player you control
 const m=mood5;if(!m.lvl){return}
 if(--m.need<=0)cheerUp();else hint('NICE PASS!  '+m.need+' MORE')
}
const charlie=()=>P.find(p=>!p.k&&who(p)===0)
function hogging(part=1){ // nobody passed, or Charlie had plenty of the ball and never gave it up
 const m=mood5,c=charlie(),t=c?c.ballTime-m.ball0:0
 return !m.pass||!!c&&!m.cPass&&t>Math.max(8,halfLength*.12)*part
}
const freshHalf=()=>Object.assign(mood5,{pass:0,cPass:0,asked:false,ball0:charlie()?.ballTime||0})
function spiritTick(dt){
 const m=mood5;if(!fairOn())return
 m.bonus=Math.max(0,m.bonus-dt)
 const g=gearUp();if(g&&!m.rage){m.rage=true;voice('rage',true);hint('RIVALS ARE FIRED UP!')}else if(!g)m.rage=false
 if(!m.asked&&time<halfLength*.4&&!match.golden&&hogging(.6)){m.asked=true;sadden(m.lvl>1?3:1,'half')}
 if(!m.lvl)return
 if((m.said-=dt)<=0){m.said=m.lvl>1?10:15;remark(m.lvl>1?'sad':'nudge')}
 if(m.lvl>2&&owner?.k===1&&(m.sit-=dt)<=0){ // someone just sits down
  m.sit=11;const c=P.filter(p=>!p.k&&p.j&&p!==me&&!p.down&&p.stun<=0&&!p.slide&&dist(p,B)>150)
  if(c.length){const p=c[m.turn%c.length];p.stun=2.6;p.moving=false;p.down={dx:0,dy:0,age:0,duration:2.6,seated:true,sulk:true,thud:true};if(has('p'+voiceFace(who(p))+'_sad'))chat(who(p),'sad',{pri:3})}
 }
}
function spiritTag(){
 const m=mood5;if(!fairOn())return ''
 return (gearUp()?'<strong class=red>RIVALS FIRED UP</strong>':'')+(m.lvl?'<strong class=spirit>'+['','♥♥♡','♥♡♡','♡♡♡'][m.lvl]+' PASS '+(m.need>1?'×'+m.need:'IT')+'</strong>':m.bonus>0?'<strong class=linked>♥♥♥ TEAM SPIRIT '+Math.ceil(m.bonus)+'s</strong>':'')
}
{const w=(f,g)=>g(f)
kick=w(kick,f=>(p,t,v,shot)=>{const mine=!p.k&&p===me&&!shot&&!(p.held>9);f(p,t,v,shot);mood5.pending=null;if(mine){mood5.pass++;if(who(p)===0)mood5.cPass++;mood5.pending=p}})
take=w(take,f=>p=>{const from=mood5.pending;f(p);if(from){mood5.pending=null;if(!p.k&&p!==from)shared()}})
award=w(award,f=>k=>{
 const s=lastTouch,a=assist;f(k);mood5.pending=null;if(k||s.k||!fairOn())return
 const helped=a&&a!==s&&!a.k
 if(who(s)!==0||helped&&who(a)===0){mood5.solo=0;if(mood5.lvl)cheerUp();return}
 mood5.solo++
 if(mood5.solo>=SPIRIT.solo)sadden(mood5.solo>=SPIRIT.solo+3?3:2,'solo');else if(mood5.solo===SPIRIT.soloHint)sadden(1,'solo')
 if(mood5.lvl>1){chatQ=chatQ.filter(q=>!/_kid$/.test(q.n));remark('sad',{within:11})}
})
startMatch=w(startMatch,f=>(...r)=>{mood5=newMood();f(...r);freshHalf()})
halftime=w(halftime,f=>(preview=false)=>{if(!preview&&mode==='play'&&hogging())sadden(2,'half');f(preview)})
secondHalf=w(secondHalf,f=>()=>{const was=mode;f();if(was==='half'&&mode==='play'){freshHalf();mood5.said=2.5}})
fullWhistle=w(fullWhistle,f=>(...r)=>{const was=fullTime,low=mood5.lvl>1;f(...r);if(!was&&fullTime&&low&&score[0]>score[1]){chatQ=chatQ.filter(q=>!/_win$/.test(q.n));const c=family5('alone');if(c.length)chat(c[Math.floor(Math.random()*c.length)],'alone',{pri:3,within:10})}})
heatTick=w(heatTick,f=>dt=>{f(dt);spiritTick(dt)})}

// ---------- team personalities: how each rival club plays, talks and insults people ----------
// gear values multiply the difficulty setting. low = slide tackles, wait = patience before tackling, aim = wildness, pow = power shots, mark = tight defense
const STYLE={
 1:{tag:'The Bad Guys',line:'Heavy defense. Late slides, even when you don’t have the ball.',say:[104,101],talk:13,gear:{low:2.1,wait:.62,mark:1.3,pow:1.1,aim:1.08},cheap:5},
 2:{tag:'The Perfect Angels',line:'Balanced, clean and painfully polite. No weak spot.',say:[203,201],talk:14,gear:{low:.12,aim:.86,keep:1.1,mark:1.12,spd:1.02},soft:.62},
 3:{tag:'The Motormouths',line:'Fastest team in the league. Can’t aim. Can’t stop talking.',say:[301,303],talk:4.2,gear:{spd:1.15,aim:1.95,wait:.8,mark:.85,keep:.8,smart:.2},range:560,goalie:.62},
 4:{tag:'The Pack',line:'They hunt in twos. Pass early or get surrounded.',say:[404,402],talk:13,gear:{wait:.8,spd:1.03,mark:.95},pack:true},
 5:{tag:'The Goody Two-Shoes',line:'Very nice. Very careful. Not very good.',say:[503,501],talk:10,gear:{spd:.9,aim:1.55,wait:1.8,low:0,keep:.62,mark:.62,pow:.4,smart:.35},soft:.6,weak:.8,goalie:.4},
 6:{tag:'The Heavyweights',line:'Slow feet, cannon legs. They shoot from anywhere.',say:[601,604],talk:13,gear:{spd:.89,pow:1.9,aim:1.02,keep:1.05,mark:1.1},range:640,strong:1.14,tough:.62},
 7:{tag:'The Drama Kings',line:'Good hands, big mouths, and the worst fake falls in soccer.',say:[702,704],talk:10,gear:{keep:1.14,aim:.95,wait:.9},flop:true}}
const clubOf=new WeakMap()
function clubNow(){const t=P?.[5]?.team;if(!t)return 0;let n=clubOf.get(t);if(n==null){n=Math.max(0,clubs().findIndex((c,i)=>i&&c.name===t.name));clubOf.set(t,n)}return n}
const styleNow=()=>fairOn()?STYLE[clubNow()]:null
const goalieOf=()=>MIR?1:styleNow()?.goalie||1 // how good the other goalie's hands are: only the bad ones leak goals in the bigger net
const GOALIE={1:['Mean and solid',4],2:['Calm hands',4],3:['Too busy talking',2],4:['Sharp',4],5:['Very nice. Not very good.',1],6:['Huge',4],7:['Best in the league',5]}
const styled={}
function rivalGear(){
 const g=baseGear(),s=styleNow();if(!s)return g
 const key=clubNow()+'|'+g.spd+'|'+g.low,had=styled[key];if(had)return had
 const o={...g,range:s.range,pack:s.pack};for(const k in s.gear)o[k]=g[k]*s.gear[k]
 o.low=Math.min(.8,o.low);o.pow=Math.min(.95,o.pow);o.mark=Math.min(1,o.mark);o.spd=Math.min(1.34,o.spd)
 return styled[key]=o
}
const captain=c=>STYLE[c]?.say[0],capName=c=>(foeTeam(c).p[captain(c)%100]||{}).name||''
const team5={talk:6,dad:9,cheap:4,flop:6,said:[]}
const mouth=(c,ev,j)=>{const L=STYLE[c].say.filter(f=>has('p'+f+'_'+ev));return L.find(f=>f%100===j)??L[Math.floor(Math.random()*L.length)]} // whoever did it talks if they have a line, else a teammate
function rival(ev,o={},j){const c=clubNow();if(!styleNow())return false;const f=mouth(c,ev,j);return f?chat(f,ev,o):false}
function trashTalk(){ // small talk and digs at whoever is on the field
 const c=clubNow(),L=[];for(const f of STYLE[c].say){if(has('p'+f+'_idle'))for(let i=0;i<takes['p'+f+'_idle'];i++)L.push([f,'idle',i]);for(let q=0;q<8;q++)if(has('p'+f+'_f'+q)&&onTeam(q))L.push([f,'f'+q,0])}
 const fresh=L.filter(a=>!team5.said.includes(a.join()));if(!fresh.length){team5.said=[];return}
 const a=fresh[Math.floor(Math.random()*fresh.length)]
 if(chat(a[0],a[1],{pri:2,take:a[2],within:4})){team5.said.push(a.join());}
}
function dadTalk(){ // now and then: mostly a word for Charlie, sometimes football or beer
 if(!onTeam(3))return;const r=Math.random(),ev=onTeam(0)&&who(owner)===0&&(mood5?.lvl??0)<1&&r<.62?'ch':r<.74?'pack':r<.88?'beer':'yell'
 chat(3,ev,{pri:3,within:4})
}
function cheapShot(){ // a late slide on somebody who doesn't have the ball
 const L=[];for(const p of P)if(p.k&&p.j&&p!==owner&&!p.slide&&!p.down&&p.stun<=0&&p.cool<=0)for(const q of P)if(!q.k&&q.j&&q!==owner&&eligible(q,p)&&dist(p,q)<125&&(q!==me||Math.random()<.4))L.push([p,q])
 if(!L.length)return false
 const [p,q]=L.sort((a,b)=>dist(...a)-dist(...b))[0],x=q.x-p.x+(q.moving?q.fx*22:0),y=q.y-p.y+(q.moving?q.fy*22:0),d=Math.hypot(x,y)||1
 Object.assign(p,{slide:{x:x/d,y:y/d,age:0},fx:x/d,fy:y/d,cool:.9,moving:false,boot:0,intent:0,poke:0});p.slides++;p.tries++;fx('slide');return true
}
function flop(){ // nobody touched them. No foul here, so all it does is give the ball away
 const p=owner;if(!p?.k||!p.j||p.stun>0||p.down||p.dive)return false
 const q=P.find(q=>!q.k&&q.j&&!q.slide&&dist(q,p)<72);if(!q)return false
 const d=Math.max(1,dist(p,q)),x=(p.x-q.x)/d,y=(p.y-q.y)/d
 owner=null;B.x=p.x-x*18;B.y=p.y-y*18;B.z=9;B.vx=-x*70;B.vy=-y*70;B.vz=0;B.shot=B.attempt=B.charged=false;lock=.12
 p.stun=1.9;p.moving=false;p.intent=0;p.boot=0;p.down={dx:x,dy:y,age:0,duration:1.9,seated:false,flip:1,force:1.2,bowled:true,flop:true};p.grace=.3
 smp('ooh',.5);chat(704,'flop',{pri:3,within:3});if(Math.random()<.5)voice('flop');hint('WHAT A FLOP!');return true
}
function packMate(p){ // the second wolf
 if(!owner?.j||owner.k)return false;const L=P.filter(q=>q.k&&q.j&&!q.down&&q.stun<=0).sort((a,b)=>dist(a,owner)-dist(b,owner));return L[1]===p&&dist(p,owner)<820
}
function teamTick(dt){
 const s=styleNow();if(!s||goal>=0)return
 if((team5.talk-=dt)<=0){team5.talk=s.talk*(s.talk<8?1:1.35)*(.75+Math.random()*.5);trashTalk()}
 if((team5.dad-=dt)<=0){team5.dad=5.5;dadTalk()} // asks again until he is heard, then rests
 if(s.cheap&&(team5.cheap-=dt)<=0)team5.cheap=cheapShot()?s.cheap*(1.9-.35*(match.diff??1))*(.7+Math.random()*.7):.4
 if(s.flop&&(team5.flop-=dt)<=0)team5.flop=flop()?11+Math.random()*9:.35
}
// One clip outside of a match (setup screen, bracket battles). Returns the words and how long they take.
function sayClip(n){
 const k=pick(n);if(!k)return null;const b=decoded[k];hush()
 if(b&&chatBus&&ac?.state==='running'&&prefs.voice>0){const s=ac.createBufferSource();s.buffer=b;s.connect(chatBus);s.start();voiceNodes.push(s);micEnd=ac.currentTime+b.duration;voiceUntil=Math.max(voiceUntil,micEnd);duckMusic(.5,b.duration)}
 return {text:CHAT[k]||'',dur:b?.duration||1.8}
}
const dig=(a,b)=>!a?null:has('p'+captain(a)+'_'+(b?'v'+b:'f0'))?'p'+captain(a)+'_'+(b?'v'+b:'f0'):null
{const w=(f,g)=>g(f)
chatSay=w(chatSay,f=>it=>{const r=f(it);if(r&&it.f===3)team5.dad=26+Math.random()*12;return r})
heatTick=w(heatTick,f=>dt=>{f(dt);teamTick(dt)})
startMatch=w(startMatch,f=>(...r)=>{f(...r);if(mode!=='play')return;Object.assign(team5,{talk:9,dad:14,cheap:5,flop:8,said:[]});const c=clubNow();if(!styleNow())return
 voice('foe'+c,true);chat(captain(c),'catch',{pri:3,within:16,wait:.5});if(onTeam(3)&&!chatQ.some(q=>q.f===3)){if(onTeam(0)&&(!has('p3_vs'+c)||Math.random()<.5))chat(3,'chstart',{pri:3,within:18,wait:.8});else chat(3,'vs'+c,{pri:3,within:18,wait:.8})}})
award=w(award,f=>k=>{const s=lastTouch;f(k);const c=clubNow();if(!styleNow())return
 if(k===1)rival('goal',{pri:3,within:9},s?.j);else if(Math.random()<.5)rival('concede',{pri:3,within:10,wait:.6})})
winCredit=w(winCredit,f=>(p,...r)=>{f(p,...r);if(p.k&&Math.random()<.7)rival('tackle',{pri:2,within:2.5},p.j)})
houseHit=w(houseHit,f=>p=>{f(p);if(p.k){if(!rival('tackle',{pri:2,within:2.5},p.j)||Math.random()<.4)voice('cheap')}else if(who(p)!==3&&onTeam(3)&&Math.random()<.2)chat(3,'wreck',{pri:2,within:3,wait:.3})})
fallBack=w(fallBack,f=>(q,dx,dy,t,...r)=>{const s=styleNow();if(s){if(q.k&&s.tough)t*=s.tough;if(!q.k&&s.soft)t*=s.soft}f(q,dx,dy,t,...r)})
cpuShot=w(cpuShot,f=>(p,x,y)=>{f(p,x,y);const s=p.k&&styleNow();if(!s)return
 const m=s.strong||s.weak||1;B.vx*=m;B.vy*=m
 const at=B.y+B.vy*(x-B.x)/(B.vx||-1),wide=Math.abs(at-252)>GW+3
 if(clubNow()===6)chat(604,'shoot',{pri:2,within:.8})
 if(wide){rival('miss',{pri:2,within:3.5,wait:.7},p.j);if(Math.abs(at-252)>GW+52&&Math.random()<.4)voice('wild')}})
fullWhistle=w(fullWhistle,f=>(...r)=>{const was=fullTime;f(...r);if(was||!fullTime||!styleNow())return
 const d=score[0]-score[1];if(d<0&&onTeam(3))chat(3,onTeam(0)&&Math.random()<.65?'chlose':'lose',{pri:3,within:14,wait:9})})}

// After the whistle the camera cuts to their captain, who says it to your face
planShow=(f=>()=>{const L=f(),d=score[0]-score[1],c=captain(clubNow()),q=styleNow()&&P[5+c%100];if(!q||!d)return L
 const team=clubs()[clubNow()],at=Math.min(2,L.length),shot={len:5.4,on:()=>{chatQ=chatQ.filter(x=>x.f<100);chat(c,d<0?'win':'lose',{pri:3,within:4.5,wait:.25})},f:(r,u)=>({cam:{eye:around(450,252,.34-.26*u,150-22*u,40),at:[450,46,252],fov:27,span:230},cast:[{p:calm(q,450,252,.05,1),win:false,pace:0,mood:d>0?-1:0,act:'talk'},...P.slice(5).filter(p=>p!==q).map((p,i)=>({p:calm(p,450+[-78,-42,44,80][i],196-(i%2)*16,0,1),win:d<0,pace:0,mood:d>0?-1:0}))],text:()=>{fitText(q.p.name.toUpperCase(),64,H-104,72,team.c,'left',760);fitText(team.name.toUpperCase()+' CAPTAIN',66,H-64,27,'#ffffff','left',760)}})}
 L.splice(at,0,shot);let t=0;for(const x of L){x.at=t;t+=x.len}return L})(planShow)

// ---------- crash waves, dust and fireworks (no confetti) ----------
let waves=[],puffs=[],fireworks=[],stageMore={}
const wave=(x,y,r,c='#dff6ff',life=.6,o=1,wait=0)=>{if(MIR)x=900-x;if(waves.length>9)waves.shift();waves.push({x,y,r,c,life,o,age:-wait})}
const puff=(x,y,z,r,c,o={})=>{if(MIR){x=900-x;if(o.vx)o={...o,vx:-o.vx}}if(puffs.length>215)puffs.shift();puffs.push({x,y,z,r,c,age:0,life:.7+rand()*.5,vx:0,vy:0,vz:14,o:.42,...o})}
function firework(x,y,z,r,c,d,wait=0,life=2.1){if(fireworks.length>11)fireworks.shift();fireworks.push({x,y,z,r,c,d,life,age:-wait,quiet:wait<0})}
function burst(n,at=B){ // a crash: the grass ripples outward, dust rolls, turf flies
 const big=n>=40,x=at.x,y=at.y,m=big?1:clamp(n/14,.45,1)
 wave(x,y,big?330:70+95*m,big?blue>0?'#4fc8ff':'#ffd98a':'#eafff0',big?1.05:.55,big?1.5:1)
 if(big)wave(x,y,470,blue>0?'#2b6cff':'#ffffff',1.4,.8,.13)
 for(let i=0,c=big?16:Math.ceil(4+6*m);i<c;i++){const a=i*2.4+rand(),v=(big?120:70)*(.5+rand());puff(x+Math.cos(a)*9,y+Math.sin(a)*9,9,(big?46:30)*(.7+rand()*.6),i%3?'#d8d6b4':'#a8bf86',{vx:Math.cos(a)*v,vy:Math.sin(a)*v})}
 for(let i=0,c=Math.min(18,n);i<c;i++){const a=rand()*6.28,v=60+rand()*130;sparks.push({x,y,z:5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:70+rand()*150*m,life:.8,c:['#5f9a3a','#3f7a2c','#6b4a2a'][i%3]})}
}
function fxTick(dt){
 for(const w of waves)w.age+=dt;waves=waves.filter(w=>w.age<w.life)
 for(const p of puffs){p.age+=dt;const k=Math.exp(-3.2*dt);p.vx*=k;p.vy*=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}puffs=puffs.filter(p=>p.age<p.life)
 for(const f of fireworks){const w=f.age;f.age+=dt;if(w<=0&&f.age>0){smp('boom',.16+rand()*.12,{rate:.8+rand()*.5,pan:(f.x-450)/700});layer('noise',5200,1500,.10,.5,.25)}}fireworks=fireworks.filter(f=>f.age<f.life)
 if(mode==='play'&&P)for(const p of P){
  if(p.slide&&(p.dusty=(p.dusty||0)+dt)>.035){p.dusty=0;puff(p.x-p.slide.x*16,p.y-p.slide.y*16,7,20,'#cfe0b0',{vx:-p.slide.x*50,vy:-p.slide.y*50,o:.34})}
  const d=p.down;if(d&&!d.thud&&d.age>(d.flip?.6:.2)){d.thud=true;const f=d.force||.8;wave(p.x,p.y,62+46*f,'#f2ffe2',.5,.9);for(let i=0;i<5;i++){const a=i*1.26;puff(p.x,p.y,7,26*f,'#d5d8b6',{vx:Math.cos(a)*80,vy:Math.sin(a)*80})}if(d.flip)smp('fall',.6*nearVol(p),{pan:panOf(p)})}
 }
}
// what the ball looks like right now: same living flame as the players, blue during Family Fire
function ballHeat(){
 if(mode==='home'||mode==='intro'||mode==='finale'||mode==='walk'||mode==='half')return null
 const bl=blue>0&&(owner?!owner.k:!lastTouch?.k),hot=(owner||lastTouch)?.hot>0,sp=Math.hypot(B.vx||0,B.vy||0);let o=0,len=0,dx=0,dy=0,dz=0,size=1
 if(fire){if(!fire.flight){o=Math.min(1,.35+fire.age);size=.8+fire.age*.6}else{o=1;len=265;size=1.3;dx=fire.dx;dy=fire.dy}}
 else if(flight){const q=flight.to,d=Math.max(1,Math.hypot(q.x-flight.x,q.y-flight.y));o=1;len=165;dx=(q.x-flight.x)/d;dy=(q.y-flight.y)/d;dz=.25*Math.cos(flight.t*Math.PI)}
 else if(!owner&&B.shot&&B.charged){o=.95;len=175}
 else if(bl||hot){o=.8;size=.8;len=owner?owner.moving?58:0:clamp(sp*.17,0,140)}
 if(o&&!dx&&!dy){if(owner){dx=owner.fx;dy=owner.fy}else if(sp>60){dx=B.vx/sp;dy=B.vy/sp;dz=clamp((B.vz||0)/sp,-.5,.5)}else len=0}
 if(netPlay?.hit){o*=Math.max(0,1-netPlay.age*1.1);len=0}
 return o>.02?{o,len,dx,dy,dz,size,a:bl?'#0838ff':'#ff2206',b:bl?'#62e2ff':'#ffbe48'}:null
}

// ---------- clubs, jerseys, difficulty ----------
const CLUBX=[
 {name:'Windy City Wolves',c:'#3f5bff',trim:'#0b1233',kit:{pattern:10,stripe:'#121b4a',cuff:'#c4d0ff'},l:1,n:'Max Ada Sam Jo Alex'},
 {name:'Lakeside Legends',c:'#18a05e',trim:'#06281a',kit:{pattern:2,stripe:'#eafff2',ink:'#06281a'},l:1,n:'Zac Ivy Ray Jay Ari'},
 {name:'Cornfield Crushers',c:'#ffb31f',trim:'#2b1a05',kit:{pattern:11,stripe:'#7a3d06',ink:'#2b1a05'},l:2,n:'Lou Daisy Vic Eli Hank'},
 {name:'Deep Dish United',c:'#d8252c',trim:'#0d5a34',kit:{pattern:4,stripe:'#ffffff',ink:'#0b2b1a',cuff:'#12a05a'},l:2,n:'Rocco Bella Gino Enzo Dom'}]
const clubs=()=>[...T,...CLUBX]
const clubPower=i=>i<4?1+(T[i].p.reduce((n,p)=>n+p.l,0)/5):CLUBX[i-4].l+1
const MON=/^monsters of the midwest$/i
const DIFFS=[{n:'Rookie',spd:.86,wait:1.5,low:.08,aim:1.4,pow:.18,keep:.78,mark:.45,stop:0,brace:0,run:1,smart:0,hot:1},{n:'Pro',spd:1,wait:.6,low:.24,aim:1,pow:.35,keep:1,mark:.75,stop:.36,brace:.15,run:1.12,smart:.35,hot:1.06},{n:'All-Star',spd:1.14,wait:.27,low:.32,aim:.77,pow:.56,keep:1.24,mark:.94,stop:.67,brace:.47,run:1.32,smart:.82,hot:1.2},{n:'Legend',spd:1.2,wait:.15,low:.36,aim:.66,pow:.65,keep:1.34,mark:1,stop:.76,brace:.58,run:1.4,smart:.95,hot:1.27}]
const plainMatch=()=>({type:'season',diff:1,flip:false,swap:false,golden:false,sky:null})
let match=plainMatch(),sides=null,cupKey='cup'
const D_=()=>rivalGear(),flipped=()=>match.flip&&(mode==='play'||mode==='pause')
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),far=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot((x[0]-y[0])*.8,(x[1]-y[1])*1.1,(x[2]-y[2])*.7)}
function kitsOf(t){
 const own={...CLUBKIT[clubs().findIndex(c=>c.name===t.name)],...t.kit},pale=far(t.c,'#f3f6fb')<120
 const L=[{n:'Home',c:t.c,trim:t.trim,kit:own},
  {n:'Away',c:pale?'#23345c':'#f3f6fb',trim:pale?'#0e1830':t.trim,kit:{...own,pattern:own.pattern||3,stripe:t.c,ink:pale?'#ffffff':'#14203a',cuff:t.c,socks:pale?'#23345c':'#f3f6fb',keeper:undefined}},
  {n:'Night',c:'#171b28',trim:'#0c0f18',kit:{...own,pattern:6,stripe:t.c,ink:'#ffffff',cuff:t.c,socks:'#171b28',keeper:undefined}}]
 if(t===T[0])outfits.forEach(([n,c,stripe,trim],i)=>L.push({n,c,trim,kit:{stripe,pattern:i+1}}))
 return L
}
const dressTeam=(t,i)=>{const k=kitsOf(t)[i]||kitsOf(t)[0];return {...t,c:k.c,trim:k.trim,kit:{...k.kit}}}
function foeTeam(i,extra=0){const t=clubs()[i];return {...t,kit:{...CLUBKIT[i],...t.kit},p:t.p?t.p.map((p,j)=>({...castOf(i,j),name:p.name,g:0,a:0,t:0,s:0,l:clamp((p.l||0)+extra,0,5)})):t.n.split(' ').map((name,j)=>({...castOf(i,j),name,g:0,a:0,t:0,s:0,l:clamp(t.l+extra,0,5)}))}}

// ---------- match setup: opponent, end, jerseys, length, difficulty, time of day ----------
let setup=null
const LEN=[60,120,180,300,480],lenName=s=>s<60?s+' sec':s/60+' min'
const seg=(label,key,opts,v)=>'<div class=segs><small>'+label+'</small><div role=group aria-label="'+label+'">'+opts.map(([x,n])=>'<button class="'+(x===v?'on':'')+'" aria-pressed="'+(x===v)+'" onclick="setSetup({'+key+':'+JSON.stringify(x).replace(/"/g,"'")+'})">'+n+'</button>').join('')+'</div></div>'
function openSetup(type,foe){
 if(type==='season'&&data.log.length>=6){league();return}
 if(inspect3)toggle3()
 unlock();const m=data.match||{},c=data[cupKey],row=type==='cup'?cupTie():null,tier=type==='cup'?CUPS[c.id]:null
 setup={type,foe:type==='career'?cFoe():type==='season'?opp():type==='cup'?row.b:foe||m.foe||4,kitA:m.kitA||0,kitB:0,side:m.side||'right',diff:type==='cup'?c.diff??tier.diff:m.diff??1,dur:type==='cup'?c.dur||120:m.dur||data.arena?.duration||180,sky:type==='cup'?c.round===2?'night':c.round===1?'golden':'day':m.sky||data.arena?.sky||'golden'}
 mode='setup';$('menu').hidden=$('home').hidden=true;$('panel').classList.add('setupPanel')
 panel(type==='cup'?cupTitle()+' · '+ROUNDS[c.round]:type==='career'?'Year '+data.career.year+' · Match '+(data.career.week+1):type==='season'?'Season '+data.season+' · Match '+(data.log.length+1):'Quick Play','<div class=versusStage><section id=sideA></section><div id=setupMid><div id=kitStage></div><b class=vsMark>VS</b></div><section id=sideB></section></div><div id=setupOpts></div><button id=kickBtn class="hot shine" onclick="playSetup()">Kick off ▶</button>',type==='cup'?'leaveSetup();cupScreen()':type==='career'?'leaveSetup();careerScreen()':type==='season'?'leaveSetup();league()':'leaveSetup()','← Back')
 noClash('kitB');foeTeam(setup.foe).p.forEach(p=>window.sculptPlayer?.(p));drawSetup();setup.hello=setTimeout(()=>setup&&sayClip('p'+captain(setup.foe)+(setup.type==='cup'&&has('p'+captain(setup.foe)+'_why')?'_why':'_catch')),700)
}
function leaveSetup(){$('panel').classList.remove('setupPanel');$('panel').innerHTML='';setup=null;home()}
function setSetup(o){Object.assign(setup,o);if('foe' in o)foeTeam(setup.foe).p.forEach(p=>window.sculptPlayer?.(p));if('foe' in o){setup.kitB=0;clearTimeout(setup.hello);setup.hello=setTimeout(()=>setup&&sayClip('p'+captain(setup.foe)+(setup.type==='cup'&&has('p'+captain(setup.foe)+'_why')?'_why':'_catch')),450)}noClash('kitA' in o||'foe' in o?'kitB':'kitA');sound(520,.06);drawSetup()}
function noClash(move){ // the two jerseys must never look alike
 const a=T[0],b=clubs()[setup.foe],cs=(k)=>kitsOf(k==='kitA'?a:b)[setup[k]].c;setup.swapNote=''
 if(far(cs('kitA'),cs('kitB'))>95)return
 const L=kitsOf(move==='kitA'?a:b),other=cs(move==='kitA'?'kitB':'kitA');let best=0,bd=-1;L.forEach((k,i)=>{const d=far(k.c,other);if(d>bd&&i<3){bd=d;best=i}});setup[move]=best;setup.swapNote=(move==='kitA'?a:b).name+' changed jerseys so the colors don’t clash.'
}
function shiftFoe(d){let i=setup.foe;do i=(i+d+8)%8;while(!i);setSetup({foe:i})}
function drawSetup(){
 const S=setup,a=T[0],b=clubs()[S.foe],stars=n=>'<span class=power title="Team strength">'+[1,2,3,4,5].map(i=>'<i class="'+(i<=Math.round(n)?'on':'')+'"></i>').join('')+'</span>'
 const kits=(t,key)=>'<div class=kits>'+kitsOf(t).map((k,i)=>'<button class="'+(S[key]===i?'on':'')+'" style="--a:'+k.c+';--b:'+(k.kit.stripe||k.trim)+'" onclick="setSetup({'+key+':'+i+'})" aria-label="'+k.n+' jersey"><i></i>'+k.n+'</button>').join('')+'</div>'
 {const m=$('setupMid').style;m.setProperty('--a',kitsOf(a)[S.kitA].c);m.setProperty('--b',kitsOf(b)[S.kitB].c);$('sideA').style.setProperty('--c',a.c);$('sideB').style.setProperty('--c',b.c)}
 $('sideA').innerHTML=worldHTML(0)+'<small>Your team</small>'+crest(0,'big')+'<h2 style="--c:'+kitsOf(a)[S.kitA].c+'">'+esc(a.name)+'</h2>'+stars(clubPower(0))+'<small>Jersey</small>'+kits(a,'kitA')
 $('sideB').innerHTML=worldHTML(S.foe)+'<small>Opponent</small>'+crest(S.foe,'big')+'<h2 style="--c:'+kitsOf(b)[S.kitB].c+'">'+esc(b.name)+'</h2>'+nicheCard(S.foe)+stars(clubPower(S.foe)+(S.type==='cup'?data[cupKey].round:0))+(S.type==='quick'?'<div class=pickFoe><button onclick="shiftFoe(-1)" aria-label="Previous opponent">◀</button><button onclick="setSetup({foe:1+Math.floor(Math.random()*7)})">Surprise me</button><button onclick="shiftFoe(1)" aria-label="Next opponent">▶</button></div>':'')+'<small>Jersey</small>'+kits(b,'kitB')
 $('setupOpts').innerHTML=seg('Attack','side',[['left','◀ Left'],['right','Right ▶'],['swap','Swap at half']],S.side)+seg('Difficulty','diff',DIFFS.map((d,i)=>[i,d.n]),S.diff)+seg('Each half','dur',LEN.map(s=>[s,lenName(s)]),S.dur)+seg('Time of day','sky',[['day','Day'],['golden','Sunset'],['night','Night']],S.sky)+(S.swapNote?'<p class=note>'+esc(S.swapNote)+'</p>':'')
}
const goalieLine=i=>GOALIE[i]?'<span class=gkLine>Goalie <em aria-label="'+GOALIE[i][1]+' out of 5">'+'★'.repeat(GOALIE[i][1])+'<s>'+'★'.repeat(5-GOALIE[i][1])+'</s></em> '+GOALIE[i][0]+'</span>':''
function nicheCard(i){const s=STYLE[i];if(!s)return '';const say='p'+captain(i)+'_catch';return '<div class=niche style="--c:'+clubs()[i].c+'"><b>'+s.tag+'</b><span>'+s.line+'</span><button onclick="unlock();sayClip(\''+say+'\')" aria-label="Hear '+esc(capName(i))+'">🔊 “'+esc(CHAT[say+'~0']||'')+'” <i>'+esc(capName(i))+', captain</i></button>'+goalieLine(i)+'</div>'}
const capJ=i=>i?captain(i)%100:4 // who stands opposite Charlie on the setup screen
function setupFrame(dt){
 clock+=dt;const stage=$('kitStage');if(!stage||!window.renderSquad)return
 const w=stage.clientWidth,h=stage.clientHeight,ratio=1200*h/Math.max(w,1),A=dressTeam(T[0],setup.kitA),B_=dressTeam(foeTeam(setup.foe),setup.kitB),cap=T[0].p.find(p=>p.face===0)||T[0].p[4],s=.10*Math.sin(clock*.7)
 ctx.setTransform(1,0,0,1,0,0)
 window.renderSquad(ctx,{dressing:true,w:Math.round(w*1.4),h:Math.round(h*1.4),H:ratio,zoom:Math.min(1200/138,ratio/100),ca:1,sa:0,cs:.995,sn:.1,x:0,y:0,clock,show:true,angle:0},[{p:{p:cap,team:A,dir:1,x:-29,y:0,k:0,j:4,run:0,boot:0,fx:0,fy:1},angle:.42+s,win:clock%9>7.2},{p:{p:B_.p[capJ(setup.foe)],team:B_,dir:-1,x:29,y:0,k:1,j:4,run:0,boot:0,fx:0,fy:1},angle:-.42-s}])
}
function playSetup(){
 if(!setup)return;const S=setup,a=dressTeam(T[0],S.kitA),b=dressTeam(S.type==='season'?T[S.foe]:foeTeam(S.foe,S.type==='cup'?data[cupKey].round+CUPS[data[cupKey].id].boost+(cupKey==='ct'?cBoost()+1:0):S.type==='career'?cBoost():0),S.kitB)
 for(const [t,o] of [[a,b],[b,a]])t.kit.keeper??=['#ffd21f','#35d07f','#ff7a1f','#b05cff','#f3f6fb'].sort((x,y)=>Math.min(far(y,a.c),far(y,b.c))-Math.min(far(x,a.c),far(x,b.c)))[t===a?0:1]
 data.match={side:S.side,diff:S.type==='cup'?data.match?.diff??1:S.diff,dur:S.type==='cup'?data.match?.dur??180:S.dur,sky:S.type==='cup'?data.match?.sky:S.sky,kitA:S.kitA,foe:S.type==='quick'?S.foe:data.match?.foe}
 if(S.type==='cup'){data[cupKey].diff=S.diff;data[cupKey].dur=S.dur}save()
 const cfg={type:S.type,foe:S.foe,diff:S.diff,flip:S.side==='left',swap:S.side==='swap',golden:false,sky:S.sky,dur:S.dur,sides:[a,b]}
 $('panel').classList.remove('setupPanel');$('panel').innerHTML='';setup=null;mode='home';start(false,cfg)
}

// ---------- tournaments ----------
const ROUNDS=['Quarterfinal','Semifinal','Final'],CUPS={
 backyard:{name:'The Warhorn',line:'Where every legend starts.',diff:0,boost:0,c:'#e08a48',say:'cup1'},
 house:{name:'The Stormkeep',line:'No fouls. No cards. No mercy.',diff:1,boost:1,c:'#cfdcec',say:'cup2'},
 golden:{name:'The Juggernaut',line:'The big one. Only the best eat.',diff:2,boost:2,c:'#ffc933',say:'cup3'}}
Object.defineProperty(CUPS,'season',{value:{name:'The Thundercrown',line:'',diff:1,boost:-1,c:'#7fd0ff',say:'cup4'}})
data.trophies??=[]
const cupTie=()=>data[cupKey]?.rounds[data[cupKey].round]?.find(m=>!m.a),cupImg=id=>{const u=window.trophyIcons?.[id]||'data:,';return '<u class=cupPic><img alt="" src="'+u+'"><s class=sweep style="-webkit-mask-image:url('+u+');mask-image:url('+u+')"></s>'+[[22,30],[74,22],[50,12],[80,56],[30,66],[60,82]].map(([x,y],i)=>'<s class=glint style="left:'+x+'%;top:'+y+'%;animation-delay:'+(i*.53%2.6).toFixed(2)+'s"></s>').join('')+'</u>'},cupFinal=()=>match.type==='cup'&&data[cupKey]?.round===2
function cupMenu(){
 cupKey='cup'
 const c=data[cupKey],n=data.trophies.length,going=c&&!c.won&&!c.out
 panel(LHS,'<p class=stakes>Eight houses enter. One is left standing. Choose what you are playing for.</p><div class=cups>'+Object.entries(CUPS).map(([id,k])=>{const won=data.trophies.filter(t=>t.id===id).length;return '<button class="cupCard shine" style="--c:'+k.c+'" onclick="newCup(\''+id+'\')"><i class=halo></i>'+cupImg(id)+'<b>'+k.name+'</b><span>'+k.line+'</span><small>8 teams · '+DIFFS[k.diff].n+(won?' · Won '+won+'×':'')+'</small></button>'}).join('')+'</div>'+
 (going?'<button class="hot shine resume" onclick="cupScreen()">Continue '+CUPS[c.id].name+' · '+ROUNDS[c.round]+' ▶</button>':'')+
 '<h2 class=cabTitle>Trophy cabinet</h2><div class=cabinet>'+(n?data.trophies.slice().reverse().map(t=>'<div style="--c:'+CUPS[t.id].c+'">'+cupImg(t.id)+'<b>'+CUPS[t.id].name+'</b><small>'+t.score.join(' – ')+' vs '+esc(t.foe)+'<br>'+DIFFS[t.diff].n+'</small></div>').join(''):'<p>Empty for now. Win three matches in a row and the first one goes here.</p>')+'</div>','home()','Menu ×')
 $('panel').classList.add('cupPanel')
}
function newCup(id){
 const go=data[cupKey]&&!data[cupKey].won&&!data[cupKey].out&&data[cupKey].round>0
 if(go&&newCup.ask!==id){newCup.ask=id;const b=[...document.querySelectorAll('.cupCard')][Object.keys(CUPS).indexOf(id)];b.querySelector('span').textContent='This ends your current cup. Tap again to start.';return}
 newCup.ask='';const o=[1,2,3,4,5,6,7];for(let i=6;i>0;i--){const j=Math.floor(rand()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
 data[cupKey]={id,round:0,redo:false,won:false,out:false,rounds:[[[0,o[0]],[o[1],o[2]],[o[3],o[4]],[o[5],o[6]]].map(([a,b])=>({a,b,s:null}))]};save();unlock();ceremony()
}
const nextRound=r=>{const w=r.map(m=>m.s[0]>m.s[1]?m.a:m.b),out=[];for(let i=0;i<w.length;i+=2)out.push(w[i+1]===0?{a:0,b:w[i],s:null}:{a:w[i],b:w[i+1],s:null});return out}
function simTie(m){const p=[clubPower(m.a),clubPower(m.b)],s=p.map(x=>{let n=0;for(let i=0;i<6;i++)if(rand()<.24+.05*x)n++;return n});m.gg=s[0]===s[1];if(m.gg)s[+(rand()*(p[0]+p[1])>p[0])]++;m.s=s}
function cupRecord(sc,gg,seen=true){
 const c=data[cupKey],m=cupTie();m.s=sc.slice();m.gg=gg;m.seen=seen;c.rounds[c.round].forEach(q=>{if(!q.s)simTie(q)})
 if(sc[0]>sc[1]){if(c.round===2){c.won=true;data.trophies.push({id:c.id,diff:match.diff,score:sc.slice(),foe:clubs()[m.b].name,at:Date.now()})}else c.rounds.push(nextRound(c.rounds[c.round]))}
 else{c.out=true;c.lost=c.rounds.length;while(c.rounds.at(-1).length>1){const r=nextRound(c.rounds.at(-1));r.forEach(simTie);c.rounds.push(r)}}
 if(!c.out&&!c.won)c.round++
 save()
}
function cupRedo(){const c=data[cupKey];if(c.redo||!c.out)return;c.redo=true;c.out=false;c.rounds.length=c.lost;const m=cupTie();m.s=null;save();openSetup('cup')}
function afterMatch(){ // what comes up once the final stats are closed
 const m=match,sc=score.slice(),win=sc[0]>sc[1],foe=P[5].team.name
 if(m.type==='cup'){home();cupScreen();return}
 const f=m.foe;home();panel(win?'Victory!':sc[0]===sc[1]?'Draw':'Defeat','<div class=final><h2>'+esc(T[0].name)+'</h2><strong>'+sc.join(' – ')+'</strong><h2>'+esc(foe)+'</h2></div><div class=cupFoot><button class="hot shine" onclick="openSetup(\'quick\','+f+')">Rematch ▶</button><button onclick="openSetup(\'quick\',1+Math.floor(Math.random()*7))">New opponent</button><button onclick="cupMenu()">Tournament</button></div>'+honorList(),'home()','Menu ×')
}

// ---------- win celebrations ----------
let partyCast=[],showCut=-1,showPlan=null,showNext=0
const fitText=(t,x,y,n,c,al='center',w=1080)=>{C.font='800 '+n+'px "Bahnschrift Condensed",Bahnschrift,"Arial Narrow",Arial';const m=C.measureText(t).width;introText(t,x,y,m>w?n*w/m:n,c,al)}
function skyShow(rate,cols,spread=760){ // steady fireworks over the main stand
 if(clock<showNext)return;showNext=clock+rate*(.6+rand()*.8);const c=cols[Math.floor(rand()*cols.length)]
 firework(450+(rand()-.5)*2*spread,FIELD.t-430-rand()*260,380+rand()*280,240+rand()*150,c,['#ffffff','#ffe9a8','#bff3ff'][Math.floor(rand()*3)])
}
const jets=(L,a,b,h=1)=>L.map(([x,y],i)=>[x,y,a,b,64,(150+40*Math.sin(clock*9+i*2))*h,.75])
function planShow(){
 const draw_=score[0]===score[1],k=draw_?mvp.k:score[0]>score[1]?0:1,mine=!draw_&&!k,cup=mine&&cupFinal(),team=P.filter(q=>q.k===k),t=team[0].team,name=t.name.toUpperCase()
 // the whole family comes on, bench included
 const bench=mine?data.bench.map((p,i)=>({p,k:0,j:5+i,team:t,dir:1,run:0,boot:0,g:0,a:0,s:0,t:0,fx:0,fy:1,...statInit()})):[]
 bench.sort((a,b)=>made(b.p)-made(a.p));partyCast=[...team,...bench].slice(0,10);const star=team.includes(mvp)?mvp:team[4],cap=mine?partyCast.find(q=>q.p.face===0)||star:star
 const rest=partyCast.filter(q=>q!==cap),cols=[t.c,'#ffd23a','#ffffff',t.kit?.stripe||'#4fe6ff'],id=data[cupKey]?.id,O={win:true,pace:0,mood:0},L=[],add=(len,on,f)=>{L.push({at:L.length?L.at(-1).at+L.at(-1).len:0,len,on,f})}
 const row=(z0,gap,o)=>{const n=partyCast.length,ord=[...rest];ord.splice(Math.floor(n/2),0,cap);return ord.map((p,i)=>{const u=i-(n-1)/2;return {p:calm(p,450+u*gap,z0+Math.abs(u)*5+(i%2)*13,-u*.05,1),...O,...(o?o(p,u,i):{})}})}
 const circle=(r,o)=>rest.map((p,i)=>{const a=i/rest.length*6.283+clock*.35,x=450+Math.cos(a)*r,y=252+Math.sin(a)*r;return {p:calm(p,x,y,450-x,252-y),...O,dance:1,...o}})
 const hero=(p,who_,sub)=>[3.4,()=>{wave(450,252,300,t.c,1.2,1.3);smp('boom',.6)},(r,u)=>({cam:{eye:around(450,252,mx(.5,-.05,io3(u)),mx(178,150,u),mx(22,46,io3(u))),at:[450,47,252],fov:28,span:240},cast:[{p:calm(p,450,252,.02,1),...O,dance:2}],text:()=>{fitText(who_,64,H-104,72,'#ffffff','left',760);fitText(sub,66,H-64,27,'#d8ff3a','left',760)}})]
 if(!mine){
  add(...hero(star,star.p.name.toUpperCase(),'PLAYER OF THE MATCH  ·  '+ratingOf(mvp).toFixed(1)))
  add(4.6,null,(r,u)=>({cam:{eye:around(450,252,-.34+u*.4,330,58),at:[450,43,258],fov:27,span:340},cast:partyCast.map((p,i)=>({p:calm(p,450+(i-2)*47,252+Math.abs(i-2)*15,(2-i)*.12,1),...O,win:!draw_})),text:()=>fitText(draw_?'HONORS EVEN':name+' WIN',600,H-70,64,'#ffffff')}))
  return L
 }
 if(cup){
  const k_=CUPS[id],S=1.25,plinth={stand:{x:450,y:252}}
  add(4.6,()=>{smp('boom',.8);wave(450,252,420,'#ffd23a',1.5,1.4)},(r,u)=>({cam:{eye:around(450,252,mx(-.5,.35,io3(u)),mx(225,300,io3(u)),mx(40,88,io3(u))),at:[450,73,252],fov:30,span:240},cast:[],more:{...plinth,trophy:{id,at:[450,23,252],ry:.42*Math.sin(r*.9-.5),s:1.5}},rate:.7,text:()=>{fitText(k_.name.toUpperCase(),600,H-84,92,'#ffd84a');fitText('CHAMPIONS',600,H-44,30,'#ffffff')}}))
  add(5.6,()=>{voice('lift',true);wave(450,252,520,'#ffd23a',1.6,1.6,.3);wave(450,252,640,'#ffffff',1.9,1,.5);smp('boom',1);chat(cap.p.face,'cup',{pri:3,within:9,wait:1.2})},(r,u)=>({cam:{eye:around(450,252,mx(.42,-.30,u),mx(290,345,io3(u)),mx(18,52,io3(u))),at:[450,mx(76,66,u),252],fov:32,span:300},cast:[{p:{...calm(cap,450,252,0,1),lifted:23},...O,dance:6,hold:{id,s:.82}},...circle(92,{})],more:{...plinth,flames:jets([[330,170],[570,170],[290,300],[610,300]],'#ff5a08','#ffd05a')},rate:.38,text:()=>fitText('LIFT IT, '+cap.p.name.toUpperCase()+'!',600,96,66,'#ffd84a')}))
  add(5.2,()=>{chat([3,4,2,1,6,7].filter(f=>onTeam(f))[Math.floor(rand()*3)]??3,'cup',{pri:3,within:8,wait:.4})},(r,u)=>{const x=450-300+r*118;return {cam:{eye:[x+95,30,330-u*20],at:[x-40,46,140],fov:38,span:340},cast:[{p:calm(cap,x+20,150,1,.10),mood:0,win:true,dance:6,pace:4.6,hold:{id,s:.7}},...rest.map((p,i)=>({p:calm(p,x-22-i*22,140+[0,34,-20,46,12,60,-10,28,50][i%9],1,.08),mood:0,win:true,dance:i%2?3:2,pace:4.6}))],rate:.5,text:()=>fitText('LAP OF HONOR',600,H-60,58,'#ffffff')}})
  add(5,()=>{voice(k_.say,true)},(r,u)=>({cam:{eye:around(450,252,mx(-1.2,.9,u),mx(300,250,u),mx(120,46,io3(u))),at:[450,50,252],fov:36,span:330},cast:[{p:{...calm(cap,450,252,Math.sin(r),Math.cos(r)),lifted:23},...O,dance:6,hold:{id,s:.82}},...circle(78+10*Math.sin(r*4),{})],more:{...plinth,flames:jets([[250,120],[650,120],[450,80]],'#ff5a08','#ffd05a',1.2)},rate:.4,text:()=>{}}))
  add(8.2,()=>{if(cupKey==='cup')voice('lhswon',true);wave(450,252,700,'#ffd23a',2,1.4);for(let i=0;i<7;i++)firework(450+(i-3)*230,FIELD.t-460,430+60*(i%2),230,['#ffd23a',t.c,'#ffffff'][i%3],'#fff2b8',.2+i*.16,2.6)},(r,u)=>({cam:{eye:[450+mx(-70,40,u),mx(30,74,io3(u)),252+mx(250,470,io3(u))],at:[450,mx(56,110,io3(u)),200],fov:mx(36,43,u),span:460},cast:row(252,38,(p,x)=>p===cap?{dance:6,hold:{id,s:.82}}:{dance:5,beat:x*.75}),more:{flames:jets([[180,190],[720,190],[90,160],[810,160]],'#ff5a08','#ffd05a',1.2)},rate:.26,text:()=>{const z=mx(2.4,1,outq(r*2.6));C.save();C.translate(600,H-66);C.scale(z,z);fitText('CHAMPIONS',0,0,128,'#ffd84a');C.restore();fitText(name+(cupKey==='cup'?'  ·  LAST HOUSE STANDING':''),600,H-28,30,'#ffffff')}}))
  return L
 }
 add(...hero(star,star.p.name.toUpperCase(),'PLAYER OF THE MATCH  ·  '+ratingOf(mvp).toFixed(1)))
 add(4,()=>{smp('ooh',.4)},(r,u)=>({cam:{eye:[450+mx(-90,70,u),mx(16,34,u),252+290-r*20],at:[450,44,160+r*20],fov:36,span:360},cast:[cap,...rest].map((p,i)=>({p:calm(p,450+[0,-40,40,-78,78,-22,24,-58,60,0][i],70+r*52-[0,18,24,44,50,66,72,92,98,120][i],-[0,-40,40,-78,78,-22,24,-58,60,0][i]*.05,8),mood:0,win:true,dance:[3,2,3,2,3][i%5],pace:5.4})),rate:.8,text:()=>fitText('FULL TIME   '+score.join(' – '),600,H-60,58,'#ffffff')}))
 add(4.6,()=>{wave(450,252,420,t.c,1.4,1.4);wave(450,252,560,'#ffffff',1.7,.9,.22);smp('boom',.8)},(r,u)=>({cam:{eye:around(450,252,mx(-.7,.7,u),mx(230,270,u),mx(16,60,io3(u))),at:[450,46,252],fov:34,span:300},cast:[{p:calm(cap,450,252,Math.sin(r*1.4),Math.cos(r*1.4)),...O,dance:2},...circle(66+9*Math.sin(r*5),{})],more:{flames:jets([[300,150],[600,150]],'#ff4a08','#ffc25a')},rate:.55,text:()=>{}}))
 add(5.6,()=>{for(let i=0;i<5;i++)firework(450+(i-2)*260,FIELD.t-450,430,220,cols[i%4],'#ffffff',.15+i*.18,2.4);wave(450,252,600,t.c,1.8,1.2)},(r,u)=>({cam:{eye:[450+mx(-60,40,u),mx(28,64,io3(u)),252+mx(240,430,io3(u))],at:[450,mx(54,98,io3(u)),200],fov:mx(36,42,u),span:460},cast:row(252,38,(p,x)=>({dance:5,beat:x*.75})),more:{flames:jets([[160,180],[740,180]],'#ff4a08','#ffc25a',1.1)},rate:.4,text:()=>{const z=mx(2.2,1,outq(r*2.6));C.save();C.translate(600,H-74);C.scale(z,z);fitText(name+' WIN!',0,0,96,'#ffffff');C.restore()}}))
 return L
}
function podium(dt){
 if(!finalAge||!showPlan){showPlan=planShow();showCut=-1;sparks=[];waves=[];puffs=[];fireworks=[]}
 finalAge+=dt;const last=showPlan.at(-1);if(finalAge>=last.at+last.len){showPlan=null;stageMore={};afterFinale();return}
 let n=showPlan.length-1;while(n&&finalAge<showPlan[n].at)n--
 const s=showPlan[n],r=finalAge-s.at,mine=score[0]>score[1];stageFrame(dt);if(n!==showCut){showCut=n;waves=[];puffs=[];s.on?.()}
 const o=s.f(r,r/s.len);if(mine&&o.rate)skyShow(o.rate,[P[0].team.c,'#ffd23a','#ff4f7a','#4fe6ff','#b98cff'])
 stageMore={...o.more,ola:mine?1:0};film('show'+n,o.cam,o.cast,mine);o.text?.()
 const w=1-c1(r*6);if(w>.01&&n){C.fillStyle='rgba(255,255,255,'+w*.7+')';C.fillRect(0,0,1200,H)}C=ctx
}

// ---------- every rival club has its own five players: body, face, hair, war paint and gear ----------
// slot 0 is the keeper; b = build (-1 slim .. 1 huge), size = height, g = gear from assets/cast/gear-*
const CLUBKIT={1:{pattern:8,stripe:'#ffc02e',cuff:'#2a0d12'},2:{pattern:12,stripe:'#f2bb3e',ink:'#2a1f4d',cuff:'#f2bb3e'},3:{pattern:9,stripe:'#ffffff',ink:'#0b2f45'}}
const CP=(base,hairstyle,skin,hair,eyes,o={})=>({look:{base,hairstyle,beard:o.beard||'none',glasses:!!o.glasses,gear:o.g||[],bulk:o.b||0,face:o.f||{}},kit:{skin,hair,eyes,size:o.size||1,boot:o.boot,...(o.paint?{paint:o.paint,paintC:o.pc}:{}),...(o.fr?{freckles:true}:{})}})
const CASTS={
 1:[ // Inferno: scorched bruisers
  CP('man','none','#8a4f30','#17110f','#ff9a2e',{g:['horns'],beard:'full',b:.9,size:1.07,paint:1,pc:'#ff5a12',f:{jaw:.8,wide:.5,eyeH:-.6,browY:-.5},boot:'#16181d'}),
  CP('man','crew','#e0a27c','#7a1a10','#6b4423',{g:['warmask'],beard:'chinstrap',b:.6,paint:1,pc:'#1b0f12',f:{jaw:.6,chin:.5,noseW:.6,eyeH:-.5},boot:'#ff6a1f'}),
  CP('woman','ponytail','#c98a5e','#e5260c','#ffb02e',{g:['warmask'],b:.1,paint:1,pc:'#ff5a12',f:{eyeH:-.5,browY:.3,chin:.2},boot:'#ffc02e'}),
  CP('man','locs','#5d3826','#ff5a12','#4a2a18',{beard:'goatee',b:.4,paint:1,pc:'#ffc02e',f:{jaw:.3,noseW:.5,eyeH:-.4},boot:'#ff2a2a'}),
  CP('man','none','#eaa67c','#ff5a12','#ff8a1f',{g:['flamehawk'],beard:'goatee',b:.5,size:1.05,paint:1,pc:'#c8180c',f:{jaw:.7,chin:.8,browY:-.4,eyeH:-.7,noseL:.4},boot:'#ff3b12'})],
 2:[ // Royals: polished and golden
  CP('man','short','#c98a5e','#35211a','#3f8f9a',{g:['circlet'],beard:'full',b:.4,size:1.05,f:{jaw:.4,mouthW:.3},boot:'#f2bb3e'}),
  CP('man','curls','#f5c6a4','#dcaa52','#4a90c8',{g:['laurel'],f:{wide:-.2,eyeS:.3,mouthW:.4},boot:'#ffffff'}),
  CP('woman','crownbraid','#8a5232','#17110f','#6b4423',{g:['circlet'],paint:5,pc:'#f2bb3e',f:{eyeS:.4,mouthW:.3},boot:'#f2bb3e'}),
  CP('man','quiff','#f3b48c','#e3b84c','#3f86c9',{g:['crown'],b:.2,size:1.03,f:{jaw:.4,chin:.4,mouthW:.5},boot:'#ffffff'}),
  CP('boy','sidepart','#f7c9a8','#f0d89a','#5aa6e0',{g:['halo'],f:{eyeS:.4,mouthW:.4},fr:1,boot:'#f2bb3e'})],
 3:[ // Tide: sun-bleached and loud
  CP('man','long','#c5865a','#e9c46a','#3f9a86',{g:['goggles'],b:.1,size:1.04,paint:2,pc:'#ffffff',f:{mouthW:.6,jaw:.2},boot:'#ff8a1f'}),
  CP('woman','longcurls','#a8683f','#35211a','#4b7f52',{g:['visor'],b:-.2,paint:2,pc:'#ff7fb0',f:{mouthW:.7},boot:'#ff4fa0'}),
  CP('boy','tousle','#e8a878','#f3dc94','#2f9fd0',{g:['bandtide'],paint:2,pc:'#39e0c8',f:{mouthW:.7,eyeS:.3},boot:'#d7ff3a'}),
  CP('man','locs','#7a4629','#c98a3a','#4a2815',{g:['visor'],b:-.3,f:{mouthW:.8,wide:-.2},boot:'#20d0d8'}),
  CP('girl','pigtails','#f1b58c','#ff7a4a','#3f9a86',{g:['goggles'],paint:2,pc:'#ffe14a',f:{mouthW:.6},fr:1,boot:'#20d0d8'})],
 4:[ // Windy City Wolves: hooded hunters
  CP('man','none','#c98a5e','#4a4f5c','#ffd23a',{g:['wolfhood'],beard:'full',b:.8,size:1.06,paint:3,pc:'#e8edf6',f:{jaw:.5,eyeH:-.6},boot:'#c4d0ff'}),
  CP('woman','long','#f3c3a4','#dfe4ee','#7fd0ff',{g:['wolfears'],paint:3,pc:'#22314f',f:{eyeH:-.4,chin:.3},boot:'#3f5bff'}),
  CP('man','crew','#6b4028','#17110f','#ffd23a',{g:['wolfears'],beard:'chinstrap',b:.4,paint:3,pc:'#c4d0ff',f:{jaw:.5,eyeH:-.5},boot:'#16181d'}),
  CP('man','quiff','#e8b48e','#5c6474','#6f8194',{beard:'stubble',b:.2,paint:3,pc:'#22314f',f:{noseL:.5,eyeH:-.5,chin:.4},boot:'#c4d0ff'}),
  CP('man','none','#eab58f','#9aa3b4','#ffd23a',{g:['wolfhood'],beard:'goatee',b:.4,size:1.03,paint:3,pc:'#1a2342',f:{jaw:.4,chin:.5,eyeH:-.7,browY:-.4},boot:'#3f5bff'})],
 5:[ // Lakeside Legends: the scout troop
  CP('boy','fringe','#f7cdb0','#8a5a32','#4b7f52',{g:['beanie'],b:.5,f:{wide:.7,eyeS:.3},fr:1,boot:'#8a5a32'}),
  CP('girl','pigtails','#f3bd98','#b4481a','#4b7f52',{glasses:1,f:{eyeS:.4,mouthW:.4},fr:1,boot:'#eafff2'}),
  CP('boy','sidepart','#c08256','#17110f','#5a381e',{glasses:1,b:-.5,f:{wide:-.4,noseL:.3,eyeS:.3},boot:'#8a5a32'}),
  CP('boy','short','#f0b48c','#35211a','#4b7f52',{g:['scouthat'],b:-.2,f:{eyeS:.4,browY:.5,mouthW:.3},boot:'#8a5a32'}),
  CP('boy','curls','#754427','#17110f','#5a381e',{g:['beanie'],b:-.3,f:{eyeS:.4,mouthW:.5},boot:'#eafff2'})],
 6:[ // Cornfield Crushers: farm strong
  CP('man','none','#e39d74','#8a5a32','#4b7f52',{g:['trucker'],beard:'full',b:1.5,size:1.13,paint:4,pc:'#1a120a',f:{wide:.8,jaw:.8,noseW:.7},boot:'#7a3d06'}),
  CP('woman','pigtails','#f3b48c','#e3b84c','#3f86c9',{g:['strawhat','straw'],b:.9,size:1.08,paint:4,pc:'#1a120a',f:{wide:.4,jaw:.4,mouthW:.5},fr:1,boot:'#b3261e'}),
  CP('man','short','#7a4629','#17110f','#4a2815',{g:['bandcrush'],beard:'goatee',b:1.2,size:1.08,paint:4,pc:'#f3d98a',f:{jaw:.7,noseW:.6},boot:'#ffb31f'}),
  CP('man','sidepart','#f0b48c','#b4481a','#4b7f52',{g:['truckerback'],beard:'stubble',b:.9,size:1.06,f:{chin:.6,noseL:.5,mouthW:.4},fr:1,boot:'#2f7a36'}),
  CP('grandpa','bald','#dc9870','#e6e2da','#4a90c8',{g:['strawhat'],beard:'full',b:1,size:1.08,f:{wide:.4,noseW:.6},boot:'#7a3d06'})],
 7:[ // Deep Dish United: the kitchen crew
  CP('man','none','#d99a6c','#17110f','#5a381e',{g:['chefhat'],beard:'mustache',b:1.1,size:1.02,f:{wide:.8,jaw:.7,chin:.3,noseW:.7,noseL:.5},boot:'#ffffff'}),
  CP('woman','longcurls','#eaa67c','#17110f','#4b7f52',{g:['bandtri'],f:{wide:-.2,eyeS:.4,noseL:.2,mouthW:.4},boot:'#12a05a'}),
  CP('man','quiff','#eaa67c','#17110f','#5a381e',{beard:'mustache',b:.2,f:{wide:-.2,jaw:.3,chin:.4,noseL:.7,noseW:.3,browY:.4},boot:'#d8252c'}),
  CP('man','curls','#d99a6c','#35211a','#7a5c28',{g:['bandtri'],beard:'stubble',f:{wide:.1,noseL:.4,eyeS:.3,mouthW:.4},boot:'#ffffff'}),
  CP('man','sidepart','#eaa67c','#17110f','#5a381e',{g:['chefhat'],beard:'goatee',b:-.4,size:1.05,f:{wide:-.5,chin:.6,noseL:.8,browY:.7},boot:'#12a05a'})]}
const castFace=(i,j)=>40+5*(i-1)+j
const castOf=(i,j)=>CASTS[i]?.[j]?{face:castFace(i,j),look:CASTS[i][j].look,kit:CASTS[i][j].kit}:{}
// the locker room and older screens hand over a rival without a face: fill in who it is
window.clubFace=(p,team,j)=>{if(!p||p.face!=null)return p;const i=clubs().findIndex(c=>c===team||c.name===team?.name),c=castOf(i,j??4);return c.look?{...p,...c,kit:{...(team?.kit?.pattern==null?CLUBKIT[i]:{}),...c.kit,...p.kit}}:p}

// ---------- club crests and home worlds: a painted mascot bursting out of a metal shield, with the club's own place behind it ----------
const ART=(()=>{const A={"m":["files/club.3ea4aac47d.webp","files/club.bd48dc6390.webp","files/club.15679df860.webp","files/club.f12a43174a.webp","files/club.b77a03f468.webp","files/club.f4b81f47f7.webp","files/club.0d27742a71.webp","files/club.e4f58626b3.webp"],"s":["files/club.6c61050069.webp","files/club.dc50e151d1.webp","files/club.76aaf24e66.webp","files/club.4a70c0ff60.webp","files/club.f0036baa60.webp","files/club.d0d01412cc.webp","files/club.b92cfc2938.webp","files/club.58dd41522c.webp"],"t":["files/club.de8b5cf813.webp","files/club.d513c2c0a5.webp","files/club.8fe52db7ab.webp","files/club.6f8ab22d67.webp","files/club.c5fab68067.webp","files/club.551ffef607.webp","files/club.0b9d13587f.webp","files/club.7bc988b3ba.webp"]},u=s=>s;return {m:A.m.map(u),s:A.s.map(u),t:A.t.map(u)}})()
ART.s.forEach((u,i)=>document.documentElement.style.setProperty('--s'+i,'url('+u+')'));ART.t.forEach((u,i)=>document.documentElement.style.setProperty('--t'+i,'url('+u+')'))
const RIBBON=['MONSTERS','INFERNO','ROYALS','TIDE','WOLVES','LEGENDS','CRUSHERS','DEEP DISH']
const SHIELD=[ // every club has its own shape
 'M50 15 74 11 93 5Q98 26 92 44 95 82 50 107 5 82 8 44 2 26 7 5L26 11Z',
 'M50 6 60 16 76 8 80 20 95 18 90 40 97 54 86 72 80 88 50 108 20 88 14 72 3 54 10 40 5 18 20 20 24 8 40 16Z',
 'M50 6Q58 16 70 10 84 8 95 16 90 28 94 46 95 84 50 107 5 84 6 46 10 28 5 16 16 8 30 10 42 16 50 6Z',
 'M50 9C78 5 98 25 95 54 92 86 70 100 50 106 30 100 8 86 5 54 2 25 22 5 50 9Z',
 'M50 5 78 15 96 12 93 50 80 82 50 108 20 82 7 50 4 12 22 15Z',
 'M50 6Q60 14 74 11 82 22 94 28 90 42 95 58 84 72 80 88 64 92 50 106 36 92 20 88 16 72 5 58 10 42 6 28 18 22 26 11 40 14 50 6Z',
 'M24 7H76L95 26V76L76 97 50 107 24 97 5 76V26Z',
 'M4 20Q50-4 96 20 92 32 86 42L58 100Q50 112 42 100L14 42Q8 32 4 20Z']
const METAL=[['#fff6c9','#f2b91e','#7a4a00'],['#ffd9a8','#ff6a1a','#3a0a06'],['#fffdf0','#e8c24a','#6b4aa8'],['#f2ffff','#7fdcec','#0b4f74'],['#ffffff','#a9bbd8','#26345e'],['#fffbe0','#dcb64a','#1f5a38'],['#fff0b8','#d9962a','#4a2c08'],['#fff3d6','#ffb23a','#8c1c14']]
{const b=(i,k)=>'<path d="'+SHIELD[i]+'" transform="translate(50 57) scale('+k+') translate(-50 -57)"/>'
 const h=document.createElement('div');h.innerHTML='<svg id=crestDefs width=0 height=0 aria-hidden=true style="position:absolute"><defs><path id=ribArc d="M11 97.500Q50 109.500 89 97.500"/>'+SHIELD.map((d,i)=>{const c=clubs()[i].c,[hi,md,lo]=METAL[i]
  return '<linearGradient id=cm'+i+' x1=0 y1=0 x2=.7 y2=1><stop offset=0 stop-color="'+hi+'"/><stop offset=.32 stop-color="'+md+'"/><stop offset=.5 stop-color="'+hi+'"/><stop offset=.72 stop-color="'+md+'"/><stop offset=1 stop-color="'+lo+'"/></linearGradient><linearGradient id=cn'+i+' x1=1 y1=1 x2=.2 y2=0><stop offset=0 stop-color="'+hi+'"/><stop offset=.5 stop-color="'+lo+'"/><stop offset=1 stop-color="'+md+'"/></linearGradient><linearGradient id=cr'+i+' x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="color-mix(in srgb,'+c+' 82%,#fff)"/><stop offset=.5 stop-color="'+c+'"/><stop offset=1 stop-color="color-mix(in srgb,'+c+' 42%,#050a18)"/></linearGradient><radialGradient id=cv'+i+' cx=.5 cy=.38 r=.72><stop offset=.3 stop-color="'+c+'" stop-opacity=.05 /><stop offset=1 stop-color="#050a18" stop-opacity=.85 /></radialGradient>'+
  '<clipPath id=ci'+i+'>'+b(i,.86)+'</clipPath><clipPath id=co'+i+'><rect x=-20 y=-30 width=140 height=72 />'+b(i,.88)+'</clipPath>'+
  '<g id=cb'+i+'><g fill="url(#cm'+i+')" stroke="#070d1d" stroke-width=3.500 stroke-linejoin=round>'+b(i,1)+'</g><g fill="url(#cn'+i+')">'+b(i,.93)+'</g><g fill="'+c+'">'+b(i,.87)+'</g><g clip-path="url(#ci'+i+')"><image href="'+ART.t[i]+'" x=-8 y=4 width=116 height=90 preserveAspectRatio="xMidYMid slice"/><rect width=100 height=112 fill="url(#cv'+i+')"/></g></g>'+
  '<g id=ca'+i+'><g clip-path="url(#co'+i+')"><image href="'+ART.m[i]+'" x=5 y=-3 width=90 height=94 preserveAspectRatio="xMidYMax meet"/></g></g>'+
  '<g id=cf'+i+'><path d="M3 85 16 88 13 103 1 100 6 93Z M97 85 84 88 87 103 99 100 94 93Z" fill="'+lo+'" stroke="#070d1d" stroke-width=1.600 /><path d="M9 85Q50 98 91 85V99Q50 112 9 99Z" fill="url(#cr'+i+')" stroke="url(#cm'+i+')" stroke-width=2 /><path d="M10 86.500Q50 99.500 90 86.500V91Q50 104 10 91Z" fill="#fff" opacity=.22 /><text font-size="'+(RIBBON[i].length>8?10.4:RIBBON[i].length>6?11.4:12.6)+'" fill="#fff" stroke="#070d1d" stroke-width=2.200 paint-order=stroke text-anchor=middle style="font-family:var(--sport);font-weight:700;letter-spacing:.3px"><textPath href="#ribArc" startOffset="50%">'+RIBBON[i]+'</textPath></text></g>'}).join('')+'</defs></svg>'
 document.body.append(h.firstChild)}
function crest(i,cls=''){
 return '<svg class="crest c'+i+' '+cls+'" viewBox="0 0 100 112" aria-hidden=true><use href="#cb'+i+'"/><use class=masc href="#ca'+i+'"/><g clip-path="url(#ci'+i+')"><path class=glint d="M-60-10H-38L-68 122H-90Z"/></g><use href="#cf'+i+'"/></svg>'
}
// the painted home world with its own weather
const WEATHER=[9,16,9,13,18,12,14,8]
function worldHTML(i,cls=''){
 let s=i*97+13;const r=()=>(s=(s*16807+11)%2147483647)/2147483647
 return '<div class="world w'+i+' '+cls+'" style="--scn:var(--s'+i+');--c:'+clubs()[i].c+'" aria-hidden=true><i class=bg></i><i class=fg></i>'+Array.from({length:WEATHER[i]},()=>'<b style="--x:'+(r()*100).toFixed(1)+'%;--y:'+(r()*100).toFixed(1)+'%;--z:'+(.5+r()).toFixed(2)+';--t:'+(3.5+r()*5).toFixed(1)+'s;--w:-'+(r()*8).toFixed(1)+'s"></b>').join('')+'<em></em></div>'
}
const worldOf=i=>';--scn:var(--t'+i+')'

// ---------- card battles: every simulated game is a shootout between two cards ----------
const MOVES=[['Monster Mash','Midwest Twister','Banana Blitz','House Party'],['Flame Kick','Heat Wave','Meltdown'],['Royal Decree','Crown Crash','Knight Rush'],['Riptide','Tidal Slam','Undertow'],['Howling Strike','Pack Attack','Moonlight Volley'],['Lighthouse Laser','Fog Horn','Shipwreck'],['Corn Popper','Combine Crash','Kernel Barrage'],['Extra Cheese','Hot Slice','Deep Dish Drop']]
const STARJ=[4,4,3,1,4,3,1,2],zz=ms=>new Promise(r=>setTimeout(r,ms))
let fightRun=0,fightFast=false
function fighterCard(i,side){
 const t=clubs()[i],tm=foeTeam(i),j=STARJ[i],p=i?{...tm.p[j],face:tm.p[j].face??[9,11,10,8,12][j]}:T[0].p.find(p=>p.face===0)||T[0].p[4],k=window.portrait?.(p,{...t,p:undefined})
 return '<div class="fighter '+side+'" style="--c:'+t.c+'"><div class=fIn><div class=fTop>'+crest(i)+'<b>'+esc(t.name)+'</b></div><div class=art>'+worldHTML(i)+'<img class=ghost alt="" src="'+ART.m[i]+'">'+(k?'<i class=pic style="background-image:url('+k.url+')"></i>':'')+'<i class=foil></i></div><div class=gloves>'+GLOVES+'</div><div class=hp><span>HP</span><div><i></i><em></em></div><b>100</b></div><div class=fFoot><span>'+esc(p.name)+'</span><span>'+'★'.repeat(Math.round(clubPower(i)))+'</span></div></div></div>'
}
const GLOVES='<svg viewBox="0 0 120 70" aria-hidden=true>'+[0,1].map(k=>'<g transform="'+(k?'translate(120 0) scale(-1 1)':'')+'"><path d="M12 62V34q-9-6-7-13 5-4 11 4V12q0-6 5-6t5 6V9q0-6 5-6t5 6v4q1-5 6-5t5 6v7q1-4 5-3t4 6v20q0 9-7 13v5Z" fill="#fff" stroke="#0b1226" stroke-width="3" stroke-linejoin="round"/><path d="M12 51h37v11H12Z" fill="var(--c)" stroke="#0b1226" stroke-width="3"/><path d="M26 13v16M36 13v16M45 18v12" stroke="#0b1226" stroke-width="2.500" stroke-linecap="round"/></g>').join('')+'</svg>'
function fightPlan(s){ // both cards take turns shooting; the goals add up to the real score and the last one wins it
 const [x,y]=s,w=x===y?-1:x>y?0:1,n=Math.max(3,Math.max(x,y)+1)
 const side=k=>{const g=s[k],own=k===w,m=n-(own?1:0),L=Array.from({length:m},(_,i)=>i<g-(own?1:0));for(let i=m-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}if(own)L.push(true);return L}
 const S=[side(0),side(1)],first=w===0?1:0,E=[];for(let i=0;i<n;i++)for(const k of [first,1-first])E.push({k,hit:S[k][i],post:!S[k][i]&&Math.random()<.2})
 if(w>=0)E.at(-1).ko=true
 return {E,w,dmg:[w===1?100/y:y?62/y:0,w===0?100/x:x?62/x:0]} // damage taken by side 0 / 1 per goal
}
const PENTA=(()=>{const g=1.618034,L=[];for(const a of [-1,1])for(const b of [-g,g])L.push([0,a,b],[a,b,0],[b,0,a]);const n=Math.hypot(1,g);return L.map(v=>{const c=v.map(q=>q/n),u=Math.abs(c[1])<.8?[0,1,0]:[1,0,0],k=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],a=k(c,u),l=Math.hypot(...a),e=a.map(q=>q/l),f=k(c,e);return [0,1,2,3,4].map(i=>{const t=i*1.2566,s=.36;return c.map((q,j)=>q*Math.cos(s)+(e[j]*Math.cos(t)+f[j]*Math.sin(t))*Math.sin(s))})})})()
function drawBall(g,x,y,r,a,b){ // a real rolling soccer ball
 const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),q=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(.65,'#e6ebf4');q.addColorStop(1,'#8b98b4')
 g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=q;g.fill();g.clip();g.fillStyle='#141b2e';g.strokeStyle='#5b6780';g.lineWidth=Math.max(1,r*.05)
 for(const P5 of PENTA){const V=P5.map(([X,Y,Z])=>{const y1=Y*ca-Z*sa,z1=Y*sa+Z*ca;return [X*cb+z1*sb,y1,z1*cb-X*sb]}),mz=V.reduce((n,v)=>n+v[2],0);if(mz<-.3)continue;g.beginPath();V.forEach((v,i)=>g[i?'lineTo':'moveTo'](x+v[0]*r,y+v[1]*r));g.closePath();g.fill();for(const v of V){g.beginPath();g.moveTo(x+v[0]*r,y+v[1]*r);const c=V.reduce((n,o)=>[n[0]+o[0]/5,n[1]+o[1]/5],[0,0]);g.lineTo(x+(v[0]+(v[0]-c[0])*.95)*r,y+(v[1]+(v[1]-c[1])*.95)*r);g.stroke()}}
 g.restore();g.lineWidth=2;g.strokeStyle='#0b122699';g.beginPath();g.arc(x,y,r,0,7);g.stroke()
}
function fightFX(cv){ // balls, flame trails, nets, shards and rings on one canvas
 const g=cv.getContext('2d'),L=[];let on=true,last=performance.now()
 const size=()=>{cv.width=cv.clientWidth;cv.height=cv.clientHeight};size()
 const tick=n=>{if(!on||!cv.isConnected)return;const dt=Math.min(.04,(n-last)/1000);last=n;if(cv.width!==cv.clientWidth||cv.height!==cv.clientHeight)size();g.clearRect(0,0,cv.width,cv.height);const late=[]
  for(let i=L.length-1;i>=0;i--){const p=L[i];p.t+=dt;const k=p.t/p.life;if(k>=1){L.splice(i,1);continue}if(k<0)continue
   g.globalCompositeOperation='lighter'
   if(p.ball){const e=k**1.25,x=p.x+(p.tx-p.x)*e,y=p.y+(p.ty-p.y)*e-Math.sin(e*3.14)*p.h,r=p.r*(1+.35*Math.sin(e*3.14));for(let j=0;j<(p.hot?5:3);j++)L.push({fire:1,x:x+(Math.random()-.5)*r,y:y+(Math.random()-.5)*r,vx:(p.x-p.tx)*.2,vy:-30-Math.random()*60,s:r*(.7+Math.random()*.6),c:p.c,t:0,life:.28+Math.random()*.2});late.push([x,y,r,p.t*13,p.t*17,1])}
   else if(p.loose){p.vy+=1500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;late.push([p.x,p.y,p.r,p.t*9,p.t*7,Math.min(1,(1-k)*4)])}
   else if(p.stuck)late.push([p.x,p.y+k*k*60,p.r,p.t*22*(1-k),p.t*9,Math.min(1,(1-k)*3)])
   else if(p.fire){p.x+=p.vx*dt;p.y+=p.vy*dt;const s=p.s*(1-k*.7),q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,s);q.addColorStop(0,'#fff6c8');q.addColorStop(.35,p.c);q.addColorStop(1,'#0000');g.globalAlpha=.5*(1-k);g.fillStyle=q;g.fillRect(p.x-s,p.y-s,s*2,s*2);g.globalAlpha=1}
   else if(p.net){const b=p.box,N=10,M=9,w=Math.sin(k*16)*(1-k)**2*34;g.globalCompositeOperation='source-over';g.globalAlpha=.8*(1-k);g.strokeStyle='#fff';g.lineWidth=2;const at=(u,v)=>{const x=b[0]+u*b[2],y=b[1]+v*b[3],d=Math.hypot(x-p.x,y-p.y),m=Math.exp(-d*d/(b[2]*b[2]*.09))*w;return [x+(x-p.x)/(d+9)*m,y+(y-p.y)/(d+9)*m+m*.5]};for(let a=0;a<=N;a++){g.beginPath();for(let c=0;c<=12;c++)g.lineTo(...at(a/N,c/12));g.stroke()}for(let a=0;a<=M;a++){g.beginPath();for(let c=0;c<=12;c++)g.lineTo(...at(c/12,a/M));g.stroke()}g.globalAlpha=1}
   else if(p.ring){g.strokeStyle=p.c;g.globalAlpha=1-k;g.lineWidth=16*(1-k)+1;g.beginPath();g.arc(p.x,p.y,p.r*(1-(1-k)**3),0,7);g.stroke();g.globalAlpha=1}
   else{p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=1-k;g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.t*9+p.s);const s=p.s*(1-k*.5);g.beginPath();g.moveTo(0,-s);g.lineTo(s*.6,s*.5);g.lineTo(-s*.6,s*.5);g.fill();g.restore();g.globalAlpha=1}}
  g.globalCompositeOperation='source-over';for(const [x,y,r,a,b,o] of late){g.globalAlpha=o;drawBall(g,x,y,r,a,b)}g.globalAlpha=1
  requestAnimationFrame(tick)};requestAnimationFrame(tick)
 return {shoot:(x,y,tx,ty,c,r,ms,hot)=>new Promise(e=>{L.push({ball:1,x,y,tx,ty,c,r,hot,h:40+Math.random()*90,t:0,life:ms/1000});setTimeout(e,ms)}),bounce:(x,y,vx,vy,r)=>L.push({loose:1,x,y,vx,vy,r,t:0,life:1}),net:(x,y,r,box)=>{L.push({stuck:1,x,y,r:r*.85,t:0,life:.75},{net:1,x,y,box,t:0,life:.9})},burst(x,y,c,n){for(let i=0;i<3;i++)L.push({ring:1,x,y,c:i%2?'#ffffff':c,r:90+n*4+i*50,t:-i*.07,life:.55});for(let i=0;i<n;i++){const a=Math.random()*6.28,v=120+Math.random()*460;L.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,s:6+Math.random()*13,c:[c,'#ffffff','#ffd84a'][i%3],t:0,life:.5+Math.random()*.5})}},stop(){on=false}}
}
// Plays one battle over `host`. Resolves when it ends or is skipped.
async function battle(host,a,b,s,opt={}){
 const run=++fightRun,L=clubs(),from=opt.from?.getBoundingClientRect(),box=document.createElement('div');box.className='battle';fightFast=false
 if(from){const h=host.getBoundingClientRect();box.style.transformOrigin=(from.x+from.width/2-h.x)+'px '+(from.y+from.height/2-h.y)+'px'}
 box.innerHTML=worldHTML(a,'half L')+worldHTML(b,'half R')+'<div class=rays2></div><small class=stageName>'+(opt.title||'Simulated match')+'</small><div class=ring3>'+fighterCard(a,'A')+'<div class=bScore><b>0</b><i>–</i><b>0</b></div>'+fighterCard(b,'B')+'</div><p class=say>'+esc(L[a].name)+' vs '+esc(L[b].name)+'</p><canvas></canvas><div class=bFoot><button onclick="fightFast=true;this.textContent=\'Fast ▶▶\'">Speed up</button><button class="hot shine" onclick="skipFight()">Skip ▶</button>'+(opt.left?'<button onclick="skipFight(true)">Skip all '+opt.left+'</button>':'')+'</div>'
 host.append(box);const fx=fightFX(box.querySelector('canvas')),ok=()=>run===fightRun&&box.isConnected,wait=async ms=>{const end=performance.now()+(fightFast?ms*.4:ms);while(ok()&&performance.now()<end)await zz(Math.min(50,end-performance.now()))},F=[...box.querySelectorAll('.fighter')],N=[...box.querySelectorAll('.bScore b')],say=t=>{box.querySelector('.say').innerHTML=t}
 const mid=k=>{const r=F[k].getBoundingClientRect(),h=box.getBoundingClientRect();return [r.x+r.width/2-h.x,r.y+r.height*.42-h.y]},hp=[100,100],sc=[0,0],P_=fightPlan(s)
 const setHP=k=>{F[k].querySelector('.hp i').style.width=F[k].querySelector('.hp em').style.width=Math.max(0,hp[k])+'%';F[k].querySelector('.hp b').textContent=Math.max(0,Math.round(hp[k]));F[k].classList.toggle('low',hp[k]<34)}
 const pace=Math.max(.5,Math.min(1,9/P_.E.length)),beat=ms=>wait(ms*pace);sound(180,.3);await wait(500)
 for(const [x,y,k] of (opt.left?[Math.random()<.5?[a,b,0]:[b,a,1]]:[[a,b,0],[b,a,1]])){const n=dig(x,y);if(!n||!ok()||fightFast)continue;const c=sayClip(n);if(!c)continue;say('<b style="--c:'+L[x].c+'">'+esc(capName(x))+'</b> “'+esc(c.text)+'”');F[k].animate([{transform:'none'},{transform:'scale(1.06) rotate('+(k?3:-3)+'deg)',offset:.2},{transform:'scale(1.04)',offset:.8},{transform:'none'}],{duration:c.dur*1000,easing:'ease-in-out'});await wait(c.dur*1000+180)}
 smp('whistle',.35);await wait(450)
 for(const e of P_.E){if(!ok())break
  const k=e.k,o=1-k,t=L[k?b:a],mv=MOVES[k?b:a],dir=k?-1:1,h=box.getBoundingClientRect(),A=F[o].querySelector('.art').getBoundingClientRect(),art=[A.x-h.x,A.y-h.y,A.width,A.height],r=art[2]*.13
  say('<b style="--c:'+t.c+'">'+esc(t.name)+'</b> shoot… <strong>'+(e.ko?mv[0]:mv[Math.floor(Math.random()*mv.length)])+'!</strong>')
  // where it goes, and where the keeper dives
  const sx=Math.random()<.5?-1:1,u=e.post?.5+sx*.5:.5+sx*(.16+Math.random()*.14),v=.24+Math.random()*.42,q=[art[0]+u*art[2],art[1]+v*art[3]],p=mid(k),G=F[o].querySelector('.gloves'),gu=e.hit?1-u:e.post?.5+sx*.2:u,fr=F[o].getBoundingClientRect()
  F[k].animate([{transform:'none'},{transform:'translateX('+-22*dir+'px) rotate('+-6*dir+'deg)',offset:.4},{transform:'translateX('+58*dir+'px) rotate('+9*dir+'deg) scale(1.07)',offset:.6},{transform:'none'}],{duration:(fightFast?300:620)*pace,easing:'ease-in-out'})
  await beat(320);if(!ok())break;smp('kick',.9,{pan:k?.4:-.4});const fly=(fightFast?190:e.ko?560:430)*Math.max(.7,pace)
  setTimeout(()=>{G.style.setProperty('--x',(art[0]+gu*art[2]-(fr.x-h.x))+'px');G.style.setProperty('--y',(art[1]+(e.hit?v+.12:v)*art[3]-(fr.y-h.y))+'px');G.style.setProperty('--r',(gu-.5)*70+'deg');G.classList.add('dive')},fly*.45)
  await fx.shoot(p[0]+dir*art[2]*.35,p[1]+art[3]*.25,...q,e.ko?'#ff6a14':t.c,r,fly,e.ko);if(!ok())break
  if(e.hit){sc[k]++;hp[o]=e.ko?0:Math.max(6,hp[o]-P_.dmg[o]);N[k].textContent=sc[k];N[k].animate([{transform:'scale(2.3)',color:'#d8ff3a'},{transform:'none'}],420);setHP(o);fx.net(...q,r,art);fx.burst(...q,t.c,e.ko?60:26);smp(e.ko?'crush':'check',.7,{pan:o?.4:-.4});smp('roar',e.ko?.6:.28);if(e.ko)smp('boom',.8)
   {const m=document.createElement('img');m.className='roar'+(e.ko?' ko':'');m.alt='';m.src=ART.m[k?b:a];m.style.setProperty('--c',t.c);m.style.setProperty('--from',(-dir*42)+'vw');box.append(m);setTimeout(()=>m.remove(),e.ko?1500:850)}
   const n=document.createElement('span');n.className='dmg';n.textContent='GOAL!';n.style.left=q[0]+'px';n.style.top=q[1]+'px';box.append(n);setTimeout(()=>n.remove(),900)
   box.animate([{translate:'0'},{translate:'-11px 5px'},{translate:'9px -6px'},{translate:'-5px 3px'},{translate:'0'}],e.ko?420:240);F[o].animate([{filter:'brightness(2.4)'},{filter:'none'}],300);say('<strong>GOAL!</strong> '+esc(t.name))
  }else{fx.bounce(...q,-dir*(260+Math.random()*260),-420-Math.random()*200,r);fx.burst(...q,'#9fe8ff',7)
   const n=document.createElement('span');n.className='dmg save';n.textContent=e.post?'POST!':'SAVED!';n.style.left=q[0]+'px';n.style.top=q[1]+'px';box.append(n);setTimeout(()=>n.remove(),900)
   smp(e.post?'post':'crunch',.6);smp('ooh',.25);say(e.post?'<strong>OFF THE POST!</strong> So close.':'<strong>SAVED!</strong> '+esc(L[o?b:a].name)+' keep it out')}
  await beat(e.ko?500:560);G.classList.remove('dive');await beat(120)}
 if(ok()){const w=P_.w;N[0].textContent=s[0];N[1].textContent=s[1]
  if(w>=0){F[1-w].classList.add('ko');F[w].classList.add('won');fx.burst(...mid(w),L[w?b:a].c,40);voice('hit',true);smp('roar',.5);say('<b style="--c:'+L[w?b:a].c+'">'+esc(L[w?b:a].name)+'</b> <strong>'+(opt.gg?'win the Last Boot Blitz!':'WIN!')+'</strong>')}else say('<strong>DRAW!</strong> Both still standing.')
  await wait(1700)}
 fx.stop();if(box.isConnected){box.classList.add('out');await zz(180);box.remove()}
 return run===fightRun
}
let skipAll=false
function skipFight(all){if(all)skipAll=true;fightRun++}

// ---------- the bracket ----------
const cupTies=c=>c.rounds.flatMap((r,k)=>r.map((m,i)=>({m,k,i}))),unseen=c=>cupTies(c).filter(q=>q.m.s&&!q.m.seen)
// one tie of a bracket. sub(id) adds a small line under the club name
function tieHTML(c,r,i,ready,sub){
 const L=clubs(),m=c.rounds[r]?.[i],done=!!(m?.s&&m.seen),live=ready&&!c.won&&!c.out&&r===c.round&&m&&!m.a
 const row=n=>{let id=m?.[n?'b':'a'];if(m&&r&&c.rounds[r-1]?.length){const f=[i*2,i*2+1].map(x=>c.rounds[r-1][x]),from=f.findIndex(q=>q.a===id||q.b===id);if(!f[from]?.seen)id=null}else if(!m)id=null
  const t=id==null?null:L[id],win=done&&m.s[n]>m.s[1-n];return '<div class="tm2'+(done?win?' w':' l':'')+(id===0?' me':'')+'" style="--c:'+(t?.c||'#33476b')+(t?worldOf(id):'')+'">'+(t?crest(id):'<span class=mystery>?</span>')+'<span>'+(t?esc(t.name)+(sub?'<small>'+sub(id)+'</small>':''):'Winner')+'</span><b>'+(done?m.s[n]+(m.gg&&win?'<em>GG</em>':''):'')+'</b></div>'}
 return '<div class="tie'+(live?' live':'')+(done?' done':'')+'" data-t="'+r+'-'+i+'" style="--d:'+(r*.18+i*.07)+'s">'+row(0)+'<i class=vsDot>VS</i>'+row(1)+'</div>'
}
const champOf=c=>{const f=c?.rounds[2]?.[0];return f?.s&&f.seen?f.s[0]>f.s[1]?f.a:f.b:null}
const midHTML=(c,champI,text,ready)=>'<div class=mid><div class=halo></div>'+(champI!=null?'<div class=champ>'+crest(champI)+'</div>':'')+'<div class=cupSpin>'+cupImg(c.id)+'</div><small>'+(champI!=null?'Champions':text)+'</small>'+(champI!=null?'<strong>'+esc(clubs()[champI].name)+'</strong>':'')+'<div class=finalTie>'+tieHTML(c,2,0,ready)+'</div></div>'
function cupScreen(){
 if(cupKey==='po'){league();return}
 const c=data[cupKey];if(!c){cupMenu();return}
 const k=CUPS[c.id],L=clubs(),champI=champOf(c),settled=!unseen(c).length,tie=(r,i)=>tieHTML(c,r,i,settled),now=cupTie(),foe=now&&L[now.b]
 panel(k.name,'<div class="bracket'+(champI!=null?' crowned':'')+'" style="--c:'+k.c+';--w:'+(champI!=null?L[champI].c:k.c)+'"><svg class=wires></svg><div class="col q">'+tie(0,0)+tie(0,1)+'</div><div class="col s">'+tie(1,0)+'</div>'+midHTML(c,champI,'The '+(c.round===2||c.out?'final':'road to the final'),settled)+'<div class="col s">'+tie(1,1)+'</div><div class="col q">'+tie(0,2)+tie(0,3)+'</div></div>'+
 '<div class=cupFoot>'+(!settled?'<small>The other matches are being fought now…</small>':(c.won?'<button class="hot shine" onclick="cupMenu()">See the trophy cabinet ▶</button>':c.out?(c.redo?'':'<button class="hot shine" onclick="cupRedo()">House rules do-over ↻</button>')+'<button onclick="newCup(\''+c.id+'\')">New '+k.name+'</button><small>'+(c.redo?'The do-over is used up. Start fresh and take it back.':'House rules: one do-over per tournament.')+'</small>':'<button class="hot shine" onclick="openSetup(\'cup\')">Play the '+ROUNDS[c.round].toLowerCase()+' ▶</button><button class=shine onclick="cupSim()">Simulate it</button><small>vs <b>'+esc(foe.name)+'</b> · a tie goes to golden goal</small>')+'<button onclick="cupMenu()">All cups</button>')+'</div>','home()','Menu ×')
 $('panel').classList.add('cupPanel','cupStage');wires.c=c;wires();setTimeout(wires,700)
 if(!settled&&!cupScreen.busy)runFights()
}

// ---------- the season: six matches set the seeds, then semifinals and a final ----------
const poChamp=()=>champOf(data.po),seedsNow=()=>rank().map(t=>T.indexOf(t))
const semis=o=>{const pair=(x,y)=>({...(y===0?{a:0,b:x}:{a:x,b:y}),s:null});return [pair(o[0],o[3]),pair(o[1],o[2])]}
function startPlayoffs(){
 if(data.log.length<6||data.po)return;const o=seedsNow()
 data.po={id:'season',round:1,redo:false,won:false,out:false,seeds:o,diff:data.match?.diff??1,dur:data.match?.dur||180,rounds:[[],semis(o)]};save();unlock();voice('monsters',true);smp('roar',.5);league()
}
function league(){
 cupKey='po';if(!SEASON.some(c=>c[0]===sheet.sort)){sheet.sort='g';sheet.desc=true}sheet.team=sheet.pos='all'
 const n=data.log.length,po=data.po,seeds=po?.seeds||seedsNow(),c=po||{id:'season',round:1,rounds:[[],semis(seeds)]},settled=!po||!unseen(po).length,champI=champOf(po),over=po&&(po.won||po.out)&&settled,L=clubs()
 const sub=id=>{const t=T[id],gd=t.gf-t.ga;return '<i>#'+(seeds.indexOf(id)+1)+'</i> '+t.w+'W '+t.d+'D '+(n-t.w-t.d)+'L · '+t.pts+' pts · '+(gd>0?'+':'')+gd},tie=(r,i)=>tieHTML(c,r,i,!!po&&settled,sub),foe=po?!over&&settled&&cupTie()&&L[cupTie().b]:n<6&&T[opp()]
 const road=[1,2,3,1,2,3].map((v,i)=>{const s=data.log[i]?.score,x=s?s[0]>s[1]?'win':s[0]===s[1]?'tied':'lost':i===n?'next':'';return '<div class="stop '+x+'" style="--c:'+T[v].c+worldOf(v)+'"><small>'+(x==='next'?'Next':'Match '+(i+1))+'</small>'+crest(v)+'<b>'+(s?s.join(' – '):'VS')+'</b><span>'+esc(T[v].name)+'</span></div>'}).join('')
 const act=!settled?'<small>The other semifinal is being fought now…</small>':over?(po.out&&!po.redo?'<button class="hot shine" onclick="cupRedo()">House rules do-over ↻</button>':'')+'<button class="'+(po.out&&!po.redo?'':'hot ')+'shine" onclick="next()">Start next season ▶</button>':po?'<button class="hot shine" onclick="openSetup(\'cup\')">Play the '+ROUNDS[po.round].toLowerCase()+' ▶</button><button class=shine onclick="cupSim()">Simulate it</button><small>vs <b>'+esc(foe.name)+'</b> · a tie goes to golden goal</small>':n===6?'<button class="hot shine" onclick="startPlayoffs()">Start the playoffs ▶</button><small>The seeds are set. Win two and the season is yours.</small>':'<button class="hot shine" onclick="openSetup(\'season\')">Play match '+(n+1)+' ▶</button><button class=shine onclick="simulate()">Simulate it</button><small>vs <b>'+esc(foe.name)+'</b> · '+(6-n)+' to go before the playoffs</small>'
 panel('Season '+data.season,'<div class="bracket four'+(champI!=null?' crowned':'')+'" style="--c:#ffd36a;--w:'+(champI!=null?L[champI].c:'#ffd36a')+'"><svg class=wires></svg><div class="col s">'+tie(1,0)+'</div>'+midHTML(c,champI,po?po.round===2||po.out?'The final':'The playoffs':n===6?'The playoffs are set':'If the playoffs started today',settled)+'<div class="col s">'+tie(1,1)+'</div></div><div class=cupFoot>'+act+'</div><h2 class=roadTitle>Road to the playoffs</h2><div class=road>'+road+'</div><h2>Player stats</h2><div id=seasonStats>'+playersView('season')+'</div>','home()','Home ×')
 $('panel').classList.add('cupPanel','seasonStage');wires.c=c;wires();setTimeout(wires,700)
 if(!settled&&!cupScreen.busy)runFights()
}
function wires(){ // glowing paths from each tie to the next
 const box=document.querySelector('.bracket'),svg=box?.querySelector('.wires');if(!svg)return;const c=wires.c,h=box.getBoundingClientRect(),L=clubs(),at=t=>{const e=box.querySelector('[data-t="'+t+'"]');if(!e)return null;let x=0,y=0;for(let q=e;q&&q!==box;q=q.offsetParent){x+=q.offsetLeft;y+=q.offsetTop}return {x,y,w:e.offsetWidth,h:e.offsetHeight}}
 svg.setAttribute('viewBox','0 0 '+h.width+' '+h.height);let o='';if(getComputedStyle(box).display==='grid')for(const [f,t] of [['0-0','1-0'],['0-1','1-0'],['0-2','1-1'],['0-3','1-1'],['1-0','2-0'],['1-1','2-0']]){
  const a=at(f),b=at(t);if(!a||!b)continue;const R=b.x>a.x,x=R?a.x+a.w:a.x,y=a.y+a.h/2,X=R?b.x:b.x+b.w,Y=b.y+b.h/2,m=(x+X)/2,d='M'+x+' '+y+'C'+m+' '+y+' '+m+' '+Y+' '+X+' '+Y,[r,i]=f.split('-').map(Number),q=c.rounds[r]?.[i],on=q?.s&&q.seen,col=on?L[q.s[0]>q.s[1]?q.a:q.b].c:'#34507c'
  o+='<path d="'+d+'" stroke="#1a2c4d" stroke-width="9"/><path class="'+(on?'lit':'idle')+'" d="'+d+'" stroke="'+col+'"/>'+(on?'<path class=flow d="'+d+'"/>':'')}
 svg.innerHTML=o
}
addEventListener('resize',()=>wires())
async function runFights(){
 const c=data[cupKey];cupScreen.busy=true;skipAll=false;await zz(750)
 try{while(data[cupKey]===c){
  const L=unseen(c);if(!L.length||mode!=='home'||!document.querySelector('.bracket'))break
  const {m,k,i}=L[0];if(!skipAll)await battle($('panel'),m.a,m.b,m.s,{title:cupTitle()+' · '+ROUNDS[k],gg:m.gg,left:L.length>1?L.length:0,from:document.querySelector('[data-t="'+k+'-'+i+'"]')})
  if(data[cupKey]!==c||mode!=='home'||!document.querySelector('.bracket'))break // left the screen: fight waits for next time
  if(skipAll)L.forEach(q=>q.m.seen=true);else m.seen=true;save();cupScreen()
  if(m===c.rounds[2]?.[0]&&c.won){voice('champs',true);cue('stWin');if(c.id!=='season')setTimeout(()=>voice(CUPS[c.id].say),2600)}
  await zz(skipAll?0:650)}
 }finally{cupScreen.busy=false}
}
function cupSim(){const c=data[cupKey],m=cupTie();if(!m||c.won||c.out)return;match.diff=c.diff??CUPS[c.id].diff;simTie(m);cupRecord(m.s,m.gg,false);cupScreen()}
const instantSim=simulate
simulate=async function(){ // season sims fight it out too
 if(data.log.length>=6||mode!=='home'||simulate.busy)return;simulate.busy=true
 const b=opp();score=simPair(P.slice(0,5),P.slice(5));panel('Season '+data.season+' · Match '+(data.log.length+1),'','skipFight()','Skip ×');$('panel').classList.add('cupPanel','cupStage')
 await battle($('panel'),0,b,score,{title:'Season match'});simulate.busy=false;finish()
}
// ---------- the tournament on the home screen ----------
function cupTease(){
 const e=$('cupHome'),c=data.cup;if(!e)return;const on=c&&!c.won&&!c.out,id=c&&(on||c.won)?c.id:'golden',L=clubs(),m=on&&cupTie(),k=CUPS[id]
 e.style.setProperty('--c',k.c);e.setAttribute('onclick',on||c?.won?"cupKey='cup';cupScreen()":'cupMenu()')
 e.innerHTML='<div class=halo></div>'+cupImg(id)+'<div class=teaseTxt><small>'+(on?ROUNDS[c.round]:c?.won?'Champions':'The big one')+'</small><b>'+LHS+'</b>'+(m?'<span class=mini>'+crest(0)+'<i>VS</i>'+crest(m.b)+'</span>':'<span class=mini>'+[0,1,2,3,4,5,6,7].map(i=>crest(i)).join('')+'</span>')+'<em>'+(on?'Continue ▶':c?.won?'See the bracket ▶':'8 teams. 1 trophy. ▶')+'</em></div>'
}
const homeWas=home
home=function(){fightRun++;homeWas();cupTease()}
{const t=setInterval(()=>{if(window.trophyIcons){clearInterval(t);if(mode==='home')cupTease()}},300)}

function padAt(id,x,y){const f=FRUITS[id];pads.push({id,x:450+x,y:252+y,big:!!f.big,cd:0,period:f.period,c:f.c})}
// Mirrored left/right and top/bottom so neither team gets the better side. Fractions of half the pitch.
{const X=right-450,Y=bottom-252,at=(id,x,y)=>padAt(id,x*X,y*Y)
for(const s of [-1,1]){
 at('dragon',0,.44*s);at('banana',0,.88*s);at('pineapple',.50*s,0);at('strawberry',.79*s,0)
 for(const f of [-1,1]){at('blueberry',.235*f,.21*s);at('orange',.33*f,.66*s);at('watermelon',.52*f,.40*s);at('banana',.70*f,.86*s);at('grapes',.755*f,.36*s);at('strawberry',.90*f,.62*s)}
}}
function refill(){
 energy=1;cpuFuel=nitro=enemyNitro=0;streaks=[];pulses=[];boosts=[{},{}]
 for(const p of pads)p.cd=0
}
function pickup(player){
 if(!player||player.stun>0||!player.j)return
 const cpu=player.k===1,k=player.k
 for(const p of pads){
  if(p.cd>0||dist(player,p)>(p.big?44:34))continue
  const f=FRUITS[p.id]
  player.boosts++;p.cd=p.period
  if(cpu)cpuFuel=Math.min(1,cpuFuel+f.fuel);else energy=Math.min(1,energy+f.fuel)
  const old=boosts[k][f.type]
  if(!(old?.t>0&&old.val>f.val))boosts[k][f.type]={t:f.time,max:f.time,val:f.val,id:p.id}
  if(f.free){if(cpu)enemyNitro=Math.max(enemyNitro,f.time);else nitro=Math.max(nitro,f.time)}
  if(!cpu){
   if(!shooter&&!passHeld){hint(TYPES[f.type].name.toUpperCase()+'  ·  '+bonus(f).toUpperCase());noticeTime=1.05}
   layer('sine',390,700+{speed:760,power:240,score:940,pass:620,guard:420,fuel:520}[f.type],.32,.24)
   if(p.big){layer('triangle',690,1500+f.val*500,.25,.34,.07);rumble(.32,95)}
   if(p.id==='dragon'){layer('noise',220,2400,.5,.8);[523,659,784,1047].forEach((n,i)=>layer('triangle',n,n,.2,.3,i*.06));rumble(.8,260)}
  }
  pulses.push({x:p.x,y:p.y,age:0,c:p.c,big:p.big})
 }
}
function pulseTick(dt){
 nitro=Math.max(0,nitro-dt);enemyNitro=Math.max(0,enemyNitro-dt)
 for(const k of [0,1])for(const b of Object.values(boosts[k]))b.t=Math.max(0,b.t-dt)
 for(const p of pads)p.cd=Math.max(0,p.cd-dt)
 for(const a of pulses)a.age+=dt
 pulses=pulses.filter(p=>p.age<.48)
 for(const a of streaks)a.age+=dt
 streaks=streaks.filter(p=>p.age<.34)
}
function afterburn(p,high){
 const last=p.tail
 if(last&&last.age<.019)return
 p.tail={x:p.x,y:p.y,age:0,fx:p.fx,fy:p.fy,c:lift(p.k,'speed')?TYPES.speed.c:high?'#ffb41c':sideColors[p.k]}
 streaks.push(p.tail)
}
function tile(x,y,r,c,z=1){
 let points=[]
 for(let i=0;i<6;i++){let a=i*pi/3;points.push([x+r*Math.cos(a),y+r*Math.sin(a),z])}
 face(points,c)
}
function magicFruit(big,u,v,k,x){
 C.save();C.translate(u,v-(big?16:11)*k+Math.sin(clock*3.8+x)*3*k)
 let sc=Math.max(big?.72:.54,k*(big?1.17:.9));C.scale(sc,sc)
 C.rotate(.13*Math.sin(clock*2+x))
 function fill(c,stroke,w=2){C.fillStyle=c;C.fill();if(stroke){C.strokeStyle=stroke;C.lineWidth=w;C.stroke()}}
 if(big){
  const gold=C.createLinearGradient(-9,-9,9,13);gold.addColorStop(0,'#fffbd1');gold.addColorStop(.5,'#ffe83c');gold.addColorStop(1,'#ff9700')
  C.beginPath();C.moveTo(-20,6);C.bezierCurveTo(-4,10,10,-1,11,-15);C.lineTo(10,-19);C.lineTo(16,-20);C.lineTo(16,-14);C.bezierCurveTo(25,10,1,27,-20,11);C.closePath();fill(gold,'#543212',2.5)
  C.beginPath();C.moveTo(-15,10);C.quadraticCurveTo(8,16,14,-7);C.strokeStyle='#fff9a4';C.lineWidth=2.6;C.stroke()
  oval(-19,8,2.6,3,'#603114');poly([[9,-20],[16,-21],[16,-17],[10,-16]],'#5f3a22')
 }else{
  let berry=C.createRadialGradient(-6,-5,1,0,1,19);berry.addColorStop(0,'#ff8580');berry.addColorStop(.56,'#ff2445');berry.addColorStop(1,'#b80030')
  C.beginPath();C.moveTo(0,-10);C.bezierCurveTo(-21,-18,-19,6,-3,17);C.quadraticCurveTo(0,20,4,16);C.bezierCurveTo(19,4,20,-17,0,-10);fill(berry,'#690e31',2.4)
  for(let [a,b] of [[-9,-2],[0,-3],[9,-2],[-5,5],[5,5],[0,11]])oval(a,b,1.2,1.8,'#fff2a4')
  poly([[-2,-13],[-5,-20],[0,-21],[3,-14],[13,-16],[8,-10],[14,-7],[4,-7],[1,-3],[-4,-8],[-14,-7],[-9,-12],[-13,-16],[-2,-13]],'#87ef52','#155934',1.8)
  oval(-10,-6,2.4,1.4,'#fff5ee')
 }
 for(let a of [-1,1]){
  let d=3+2*Math.sin(clock*5+a+x),y=a===1?-12:0,z=a*(big?23:18)
  poly([[z,y-d*1.6],[z+d*.35,y-1],[z+d,y],[z+d*.3,y+1],[z,y+d*1.6],[z-d*.3,y+1],[z-d,y],[z-d*.3,y-1]],'#fffdd2')
 }
 C.restore()
}
function park(){
 let sky=C.createLinearGradient(0,0,0,H*.5);sky.addColorStop(0,'#74c6ef');sky.addColorStop(1,'#e5f9f5');rect(0,0,1200,H,sky)
 turf(-1210,-540,3320,1750,'#488d43')
 for(let j=0;j<42;j++){
  let x=-900+j*68,y=topY-115-25*Math.cos(j*7),[u,v,k]=proj(x,y,0)
  if(u< -120||u>1320)continue
  const h=(105+33*Math.sin(j*3.7))*k
  rect(u-k*6,v-h,12*k,h,'#735233')
  for(let i=0;i<4;i++)oval(u+[-29,29,0,-6][i]*k,v-h+[17,12,-11,-28][i]*k,(41+i%2*5)*k,42*k,['#205739','#317541','#459549','#62ab4b'][i])
 }
 const tw=right-left+28,th=bottom-topY+28
 for(let i=0;i<20;i++)turf(left-14+i*tw/20,topY-14,tw/20+.5,th,data.arena?.grass|| (i%2?'#319650':'#258a4c'))
 if(data.arena?.grass)for(let i=0;i<20;i+=2)turf(left-14+i*tw/20,topY-14,tw/20,th,'#ffffff13');for(let j=0;j<28;j++)turf(left-14,topY-14+j*th/28,tw,th/56,'#b8e7680b')
 for(let n=0;n<210;n++){
  let x=left+((n*317.2)% (right-left)),y=topY+(n*n*7.74)%(bottom-topY)
  turf(x,y,3+n%7,1.6,n%2?'#d0fa9639':'#13563429')
 }
 let gl=C.createRadialGradient(511,H*.37,5,600,H*.47,720)
 gl.addColorStop(0,'#fffb9530');gl.addColorStop(1,'#082d2e52');rect(0,0,1200,H,gl)
}


function padArt(){
 for(const p of pads){
  const {x,y,big,cd}=p,[u,v,k]=proj(x,y),r=big?34:23,col=p.c
  if(u< -80||u>1280||v< -80||v>H+80)continue
  tile(x,y,r+4,'#050f26');tile(x,y,r+1,cd?'#426480':col);tile(x,y,r-2,'#132747')
  let n=cd?Math.floor(8*(1-cd/p.period)):8
  for(let i=0;i<n;i++){
   let a=i*pi/4+(cd?0:clock*.65)
   path([a,a+.49].map(t=>[x+Math.cos(t)*(r-6),y+Math.sin(t)*(r-6),2]),col,Math.max(1,k*2.3))
  }
  if(cd){paint(String(Math.ceil(cd)),x,y+4,1,16,'#afc4d7');continue}
  let g=C.createRadialGradient(u,v,0,u,v,r*k*1.66)
  g.addColorStop(0,col+'92');g.addColorStop(1,col+'00')
  oval(u,v,r*k*1.66,r*k*1.66*sn,g)
  magicFruit(big,u,v,k,x)
 }
 padFX()
}
function padFX(){
 for(const q of pulses){
  let d=q.age/.48;ring(q.x,q.y,22+(q.big?84:54)*d,q.c,(q.big?8:5)*(1-d))
  for(let i=0;i<8;i++){let a=pi*i/4;path([0,1].map(t=>[q.x+Math.cos(a)*(26+d*43),q.y+Math.sin(a)*(26+d*43),Math.sin(d*pi)*35+8*t]),q.c,3*(1-d))}
 }
 for(const q of streaks){
  let f=1-q.age/.34
  for(let i of [-1,1]){
   let x=q.x+i*q.fy*7,y=q.y-i*q.fx*7
   path([[x,y,8],[x-q.fx*21,y-q.fy*21,5]],q.c+'af',6*f)
   path([[x,y,8],[x-q.fx*16,y-q.fy*16,5]],'#fffbe6bf',1.7*f)
  }
 }
}
function circuit(){
 for(let s of [-1,1]){
  const x=450+s*(right-450),c=sideColors[+(s>0)]
  for(let a of [-1,1]){
   let y=252+a*(bottom-252)
   path([[450,y,2],[x,y,2],[x,252+a*(GW+1),2]],c,4)
   path([[x,252+a*GW,0],[x,252+a*GW,GOALTOP],[x,252,GOALTOP]],c,5)
   for(let j=0;j<13;j++){
    let t=450+s*(j*56+14),alpha=(Math.floor(clock*5)%13===j?'ff':'6a')
    path([[t,y-a*26],[t+s*14,y-a*15],[t,y-a*4]],c+alpha,3)
   }
   for(let i=0;i<4;i++){
    let k=65+i*17
    path([[x,y-a*k],[x-s*k,y]],c+'77',2)
   }
  }
  for(let i=0;i<10;i++){
   let xx=450+s*(22+75*i)
   path([[xx,topY],[xx,topY,20],[xx+s*62,topY,20]],c+'a8',2)
  }
 }
}
function plate(x,y,w,h,c,k=10){ // rounded glass with a gloss line
 const r=Math.min(h/2,w/2,16);C.beginPath();C.roundRect(x,y,w,h,r);C.fillStyle=c;C.fill();if(h<20)return
 const g=C.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#ffffff3a');g.addColorStop(.46,'#ffffff0c');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00000022');C.fillStyle=g;C.fill();C.strokeStyle='#ffffff2e';C.lineWidth=1.2;C.stroke()}
function radar(){
 if(goal>=0||fire||mode!=='play'||rolling)return
 const w=196,h=w*(bottom-topY)/(right-left),x=1178-w-6,y=finePointer?H-h-22:H*.15 // bottom right; under the top buttons on touch screens, where thumbs need the corner
 C.save();C.globalAlpha=.86;plate(x-6,y-6,w+12,h+12,'#071226');C.beginPath();C.roundRect(x,y,w,h,11);C.clip();for(let i=0;i<10;i++)rect(x+i*w/10,y,w/10,h,i%2?'#1c5a34':'#21673b');C.globalAlpha=1
 C.strokeStyle='#ffffff8c';C.lineWidth=1.1;C.strokeRect(x,y,w,h);C.beginPath();C.moveTo(x+w/2,y);C.lineTo(x+w/2,y+h);C.stroke();C.beginPath();C.arc(x+w/2,y+h/2,w*108/(right-left),0,7);C.stroke()
 const bd=w*BOXD/(right-left),bw=w*BOXW/(right-left);C.strokeRect(x,y+h/2-bw,bd,bw*2);C.strokeRect(x+w-bd,y+h/2-bw,bd,bw*2)
 const fl=flipped();function dot(p,r,c){let a=(p.x-left)/(right-left),b=(p.y-topY)/(bottom-topY);if(fl){a=1-a;b=1-b}oval(x+w*a,y+h*b,r,r,c)}
 for(let p of pads)if(!p.cd)dot(p,p.id==='dragon'?3.4:p.big?2.5:1.5,p.c)
 for(let p of P){dot(p,human(p)?7:5,human(p)?inkOf(p):'#061022');dot(p,4,p.team.c)}
 dot(B,4.6,'#061022');dot(B,3.3,'#fff');C.restore()
}
let finePointer=window.matchMedia?.('(hover:hover) and (pointer:fine)').matches??true
// Broadcast-style player card: name, turbo tank and the fruit currently in play
function playerCard(){
 if(!finePointer)return
 if(HU){crewCards();return}const x=24,y=H-92,col=me.team.c,num=me.p.kit?.number??(NUMS[who(me)]??9)
 plate(x,y,300,74,'#071226e0',14);plate(x+6,y+6,54,62,col,14);label(num,x+33,y+50,34)
 C.textAlign='left';C.fillStyle='#fff';C.font='700 23px Bahnschrift,"Arial Narrow",Arial';C.fillText(me.p.name.toUpperCase(),x+72,y+28)
 const X=x+72,W=206
 plate(X,y+38,W,13,'#1b2a45',4);if(energy>.01)plate(X,y+38,Math.max(8,W*energy),13,nitro>0?'#ffd21f':energy<.2?'#ff5a5a':'#3fe3ff',4)
 C.fillStyle='#9fb6d6';C.font='700 12px Bahnschrift,Arial';C.fillText(nitro>0?'TURBO  ·  NO FUEL BURN':'TURBO  '+Math.round(energy*100)+'%',X,y+65)
 let n=0
 for(const [type,b] of topBoost(0)){
  const g=FRUITS[b.id],T_=TYPES[type],yy=y-50-n++*47,icon=window.fruitIcons?.[b.id]
  plate(x+6,yy,250,42,'#071226e0',10);plate(x+62,yy+32,178,5,'#1b2a45');plate(x+62,yy+32,Math.max(5,178*clamp(b.t/b.max,0,1)),5,T_.c)
  if(icon)C.drawImage(icon,x+14,yy-1,42,42);C.textAlign='left';C.fillStyle=T_.c;C.font='700 19px Bahnschrift,Arial';C.fillText(T_.name.toUpperCase(),x+62,yy+25);C.textAlign='right';C.fillStyle='#fff';C.font='700 14px Bahnschrift,Arial';C.fillText(bonus(g).replace(/ (speed|power|passing|tackle reach|shot window)$/,'')+(g.team?'  TEAM':''),x+240,yy+24)
 }
}


let early=null,quakeAt=-1e9
let passHeld=null,passKey=null,passLevel=0,flight=null,linkPlayer=null,linkTime=0
let blue=0,chain=0,scorer=null,medals=new Set(),showTime=0,queuedBlue=false,celebrateRed=null,shout=0
const tasks=['Charlie · Goal','Jovie · Steal','Mom · Assist','Dad · Save','Matt · Slide']
const skills=['Finisher','Ball thief','Playmaker','Guardian','Slide specialist','Sprinter','Ball control','Quick recovery'];skills[13]='Showtime winger';skills[14]='Fearless keeper'
const ROSTER=[0,1,2,3,4,5,6,7,13,14]
const who=p=>p?.p.face;window.customPlayers=()=>customs().concat([1,2,3,4,5,6,7].map(i=>foeTeam(i).p[STARJ[i]]));window.restOfCast=()=>[1,2,3,4,5,6,7].flatMap(i=>foeTeam(i).p)
const powerOf=p=>1+(p?.hot>0?.2:0)+(p?.k===0&&blue>0?.2:0)
const linked=p=>p===linkPlayer&&linkTime>0&&owner===p
const goldStart=p=>.86-(linked(p)?.09:.03)*(1+lift(p.k,'score'))
function passBand(p){return .82-(who(p)===2?.18:.10)*powerOf(p)*(1+1.8*lift(p.k,'pass'))}
function startHeat(){badgeAge=0;litNow=null;
 blue=chain=showTime=shout=0;scorer=celebrateRed=null;medals.clear();queuedBlue=false;fuseWait=0;showBy=null
 P.forEach(p=>{p.hot=0;p.fuse=0});clearLink()
}
function clearLink(){linkPlayer=null;linkTime=0;flight=null;stopPass()}
function stopPass(){passHeld=passKey=null;passLevel=0;early=null}
function badge(p,id){
 if(!p||p.k||who(p)!==id||medals.has(id))return
 medals.add(id)
 flashBadge='✓ '+p.p.name+'  ·  '+['Goal','Steal','Assist','Save','Slide'][id]+'  ·  '+medals.size+'/5'
 badgeAge=1.65;rumble(.32,125)
 layer('triangle',480,960,.24,.23)
 if(medals.size===5){
 queuedBlue={p,why:'ALL FIVE TASKS DONE'}
 if(fireDrill>=0){fireDrill=5;promptLesson()}
}
}
// Dad can light Team Family Fire by himself: two saves in a row, or a clothesline at the goal
const SHOW=5,BOOM=1.55
let fuseWait=0,showBy=null,showCam=null
function dadFire(p,why){
 if(p.k||who(p)!==3||blue>0||showTime||queuedBlue||fuseWait>0||fireDrill>=0||mode!=='play')return false
 p.fuse=0;fuseWait=75;queuedBlue={p,why};return true
}
function dadSave(p){
 if(p.k||p.j||who(p)!==3)return
 badge(p,3);p.fuse=(p.fuse||0)+1
 if(p.fuse>1)dadFire(p,'BACK-TO-BACK SAVES')
}
function streak(k){
 const p=lastTouch.k===k?lastTouch:null
 chain=p&&p===scorer?chain+1:p?1:0;scorer=p
 if(!p)return
 badge(p,0)
 if(assist?.k===k&&assist!==p)badge(assist,2)
 if(chain%3===0){
  p.hot=30;celebrateRed=p;shout=2.25;if(p.k)voice('redfire',true);else praise(p,sheIs(p)?'onfireF':'onfire',5);rumble(.65,225)
 }
}
function heatTick(dt){
 fuseWait=Math.max(0,fuseWait-dt);blue=Math.max(0,blue-dt);shout=Math.max(0,shout-dt)
 for(const p of P){p.hot=Math.max(0,p.hot-dt);p.grace=Math.max(0,p.grace-dt)}
 if(linkPlayer&&(!linked(linkPlayer)||((linkTime-=dt)<=0))){linkPlayer=null;linkTime=0}
}
function party(dt){
 if(!showTime&&!queuedBlue)return false
 if(!showTime){
  showBy=queuedBlue.p?queuedBlue:{p:me,why:'ALL FIVE TASKS DONE'};queuedBlue=false;showTime=SHOW;showBy.p.fx=.35;showBy.p.fy=flipped()?-1:1;stopPass();rumble(.45,900)
  if(who(showBy.p)===3)chat(3,'save',{pri:3,now:true})
  layer('noise',180,2600,.5,1.5);layer('sawtooth',55,440,.16,1.5);wave(showBy.p.x,showBy.p.y,150,'#4fc8ff',.9,1.3)
 }
 const was=SHOW-showTime;showTime=Math.max(0,showTime-dt);const now=SHOW-showTime
 if(was<BOOM&&now>=BOOM){
  blue=45;flash=.3;voice('familyfire',true);rumble(1,900);fx('fire');smp('roar',1);smp('boom',1);smp('crunch',.7,{rate:.7})
  const q=showBy.p;burst(60,q);wave(q.x,q.y,620,'#74f5ff',1.6,1.6,.1);wave(q.x,q.y,900,'#2b6cff',2.1,1.2,.3)
  P.slice(0,5).forEach((p,i)=>{if(p!==q)wave(p.x,p.y,150,'#4fc8ff',.9,1.3,.25+i*.13)})
  for(let i=0;i<6;i++)firework(450+(i-2.5)*270,FIELD.t-450,430+60*(i%2),220,['#2b8cff','#74f5ff','#ffffff'][i%3],'#ffffff',.15+i*.2,2.5)
 }
 return true
}
function getTarget(){if(fireDrill===3)return P[4];
 let [x,y]=direction(),pool=field(0).filter(p=>p!==me)
 if(!x&&!y)x=1
 let v=q=>((q.x-me.x)*x+(q.y-me.y)*y)/Math.max(1,dist(q,me))-.00052*dist(q,me)
 return pool.sort((a,b)=>v(b)-v(a))[0]
}
function beginPass(id){if(fireDrill===4)return;
 if(mode!=='play'||freeze>0||fire||showTime||passHeld||shooter)return
 if(owner!==me){if(id!=='pad')act(false);return}
 if(!getTarget())return
 passHeld=me;passKey=id;passLevel=0
}
function sendPass(id){
 if(!passHeld||id!==passKey)return
 const p=passHeld,q=getTarget(),value=passLevel
 stopPass()
 if(!q||owner!==p||p!==me||mode!=='play'||showTime||freeze>0||fire)return
 const perfect=value>=passBand(p)&&value<.82
 kick(p,q,540+420*value,false)
 if(perfect){
  flight={h:cur,to:q,from:p,x:p.x,y:p.y,t:0,d:clamp(dist(p,q)/(1150*powerOf(p)),q.j?.62:.3,1.25)}
  if(++p.perfectPass===3)praise(p,'thread',3);else voice('passfire');layer('sine',590,1490,.27,.27);hint('PERFECT PASS!')
 }
}
function movePass(dt){
 const f=flight;f.t=Math.min(1,f.t+dt/f.d);earlyTick(dt)
 const q=f.to,t=f.t
 B.x=f.x+(q.x-f.x)*t;B.y=f.y+(q.y-f.y)*t;B.z=9+Math.sin(t*Math.PI)*34+(early?16*t*t:0)
 if(t>=1){
  const e=early;flight=null;take(q);linkPlayer=q;linkTime=5;q.grace=.55
  B.vx=B.vy=0;if(!e)hint('POWER SHOT READY');rumble(.24,65);if(e)earlyLand(q,e)
 }
}
function heatBar(){
 const msg=$('milestone')
 msg.hidden=mode!=='play'||badgeAge<=0||!!showTime
 if(!msg.hidden)msg.textContent=flashBadge
 $('drill').hidden=mode!=='play'||fireDrill<0||!!showTime||fireDrill===5&&!blue&&!queuedBlue
 const bar=$('quest')
 bar.hidden=mode!=='play'||!!reel
 if(bar.hidden)return
 const hot=P.filter(p=>p.hot>0)
 let left=blue>0?'BLUE FIRE '+Math.ceil(blue)+'s':medals.size===5?'FAMILY FIRE ✓':'FAMILY FIRE '+medals.size+'/5'
 let status=hot.map(p=>'<strong class=red>'+esc(p.p.name)+' '+Math.ceil(p.hot)+'s</strong>').join('')
 if(linked(me))status+='<strong class=linked>★ SHOT '+Math.ceil(linkTime)+'s</strong>'
 const html='<strong>'+left+'</strong>'+tasks.map((n,i)=>{
 let q=P.find(p=>who(p)===i),ok=medals.has(i)&&!(i===3&&q&&!q.j&&q.fuse>0&&!blue&&!fuseWait)
 n=esc(q?.p.name||family[i])+' · '+['Goal','Steal','Assist',q&&who(q)===3&&!q.j&&q.fuse>0&&!blue&&!fuseWait?'1 more = FIRE':'Save','Slide'][i]
 return '<span onclick="chooseFire('+i+')" class="'+(ok?'lit':i===3&&rsWindow>0?'ready':'')+'">'+(ok?'✓ ':'')+n+(!ok&&!q?' (bench)':!ok&&i===3&&q.j!==0?' (needs GK)':'')+'</span>'
 }).join('')+status+spiritTag()
 if(bar.innerHTML!==html)bar.innerHTML=html
}
function showMeter(){
 if(!passHeld&&!shooter)return
 let isPass=!!passHeld,v=isPass?passLevel:charge,l=isPass?passBand(me):goldStart(me),h=isPass?.82:.86,good=v>=l&&v<h
 const target=isPass?(HU&&HU[cur].k?mirror(getTarget):getTarget()):null
 if(target){ring(target.x,target.y,27,'#ffef59',3);paint(target.p.name,target.x,target.y,96,14,'#fffac2')}
 let [u,b]=proj(me.x,me.y,82),x=clamp(u,135,1065),y=clamp(b-56,10,H-67)
 if(b<65)x=clamp(u+(u<600?175:-175),135,1065)
 plate(x-134,y-3,268,60,'#061329f2')
 let title=isPass?(good?'PERFECT PASS':v>=h?'HARD PASS':'PASS'):good?'PERFECT!':v>=h?'TOO MUCH':!isPass&&v<.6&&pressure(me)>.45?'PRESSURED!':linked(me)?'POWER SHOT':v>=.60?'RELEASE!':'SHOOT'
 label(title+'  '+Math.floor(v*100)+'%',x,y+22,16,good?'#ffde62':v>=h?'#ff7373':'white')
 const sx=x-117
 C.save();C.beginPath();C.roundRect(sx,y+29,234,16,8);C.clip();rect(sx,y+29,234,16,'#4ecbff')
 rect(sx+234*(isPass?.4:.6),y+29,234*(h-(isPass?.4:.6)),16,'#a7eb33')
 rect(sx+h*234,y+29,(1-h)*234,16,'#ff465a')
 rect(sx+v*234,y+29,(1-v)*234,16,'#03122c93')
 rect(sx+l*234,y+29,(h-l)*234,16,'#ffd129')
 C.restore();plate(sx+v*234-3,y+24,6,26,'#fff')
}
function aura(p){
 if(mode==='home')return
 const red=p.hot>0,blueGlow=!p.k&&blue>0,lit=showTime?SHOW-showTime:-1
 if(lit>=0&&!p.k&&ground3){const u=lit<BOOM?(p===showBy.p?lit/BOOM:0):Math.max(0,1.5-(lit-BOOM)*.45);if(u>0)stage3.flame(p.x,p.y-12,'#0a4dff','#8ff3ff',90+60*u,110+190*u,.9)}
 if(!red&&!blueGlow)return
 let [x,y,k]=proj(p.x,p.y,14)
 if(x< -120||x>1320||y< -120||y>H+180)return
 const rad=52*k,c=blueGlow?'#008aff':'#ff192a',core=blueGlow?'#79faff':'#ffa552'
 if(ground3){
  ring(p.x,p.y,27,blueGlow?'#60faff':'#ff4333',4)
  if(blueGlow)stage3.flame(p.x,p.y-9,'#0a4dff','#6feaff',96,red?150:128,.85)
  if(red)stage3.flame(p.x,p.y-7,'#ff1c0a','#ffc04d',blueGlow?66:96,132,.9)
  return
 }
 let g=C.createRadialGradient(x,y-16*k,0,x,y-16*k,rad)
 g.addColorStop(0,c+'fa');g.addColorStop(.58,c+'a5');g.addColorStop(1,c+'00')
 oval(x,y-16*k,rad,rad,g)
 ring(p.x,p.y,26,blueGlow?'#60faff':'#ff4333',3)
 for(let i=0;i<13;i++){
  const s=i/12*2-1,w=k*8,u=x+26*k*s,b=y+k*(5-6*Math.abs(s))
  const len=k*(35+13*Math.sin(clock*12+i*9)+22*Math.abs(s)),bend=k*(Math.sin(clock*9+i)*6-10*p.fx*(p.moving?1:0))
  let color=red&&blueGlow&&i%2?'#ff231f':c
  poly([[u-w,b],[u-w*.8,b-len*.48],[u+bend,b-len],[u+w,b-len*.29],[u+w,b]],color+'c9')
  poly([[u-w*.6,b],[u+bend*.4,b-len*.6],[u+w*.6,b]],core+'bf')
 }
}
function showFire(){
 if(mode!=='play')return
 if(flight&&!window.stage3){let [x,y,k]=proj(B.x,B.y,B.z);glow(x,y,k*27,.73)}
 if(!showTime){
  if(shout>0&&!fire&&goal<0){plate(391,108,418,38,'#a3182bee',12);label(celebrateRed.p.name.toUpperCase()+' ON FIRE!  +20%',600,135,23)}
  return
 }
 const t=SHOW-showTime,q=showBy.p,y=H*.40,ease=u=>1-Math.pow(1-clamp(u,0,1),3)
 const big=(txt,x,v,n,fill,edge)=>{C.textAlign='center';C.font='italic 900 '+n+'px Bahnschrift,"Arial Narrow",Arial';C.lineJoin='round';C.lineWidth=n*.16;C.strokeStyle='#020b24';C.strokeText(txt,x,v);C.save();C.shadowColor=edge;C.shadowBlur=n*.4;C.fillStyle=fill;C.fillText(txt,x,v);C.restore()}
 C.save()
 if(t<BOOM){ // close-up: who lit it, and how
  const u=ease(t*3),g=C.createRadialGradient(600,H*.5,H*.28,600,H*.5,760);g.addColorStop(0,'#02113800');g.addColorStop(1,'#020b24e8')
  C.globalAlpha=u;C.fillStyle=g;C.fillRect(0,0,1200,H)
  rect(0,0,1200,H*.09*u,'#000');rect(0,H-H*.09*u,1200,H*.09*u,'#000')
  big(q.p.name.toUpperCase(),600-(1-u)*420,H*.80,64,'#ffffff','#1aa0ff');big(showBy.why,600+(1-u)*420,H*.87,30,'#74f5ff','#1aa0ff')
  C.restore();return
 }
 const v=t-BOOM,out=Math.min(1,showTime*2.5);C.globalAlpha=out
 rect(0,0,1200,H,'#02113866')
 for(let i=0;i<54;i++){const a=i*2.4+v*.15,d=(v*620+i*41)%860,c=Math.cos(a),n=Math.sin(a);poly([[600+c*d,y+n*d],[600+c*(d+110),y+n*(d+110)]],null,i%2?'#17aaffbd':'#5afaffbc',i%4+1)}
 const slam=1+2.2*Math.pow(1-clamp(v*4.5,0,1),2)+.012*Math.sin(v*9),fill=C.createLinearGradient(0,-60,0,20);fill.addColorStop(0,'#ffffff');fill.addColorStop(.5,'#8ff6ff');fill.addColorStop(1,'#1f8bff')
 C.save();C.translate(600,y);C.rotate(-.035);C.scale(slam,slam);big('TEAM FAMILY',0,-52,50,'#ffffff','#1aa0ff');big('FIRE',0,62,132,fill,'#18a4ff');C.restore()
 if(v>.45)big('EVERYONE +20%  ·  45 SECONDS',600,y+112,27,'#ffffff','#1aa0ff')
 P.slice(0,5).forEach((p,i)=>{
  const e=ease((v-.35-i*.12)*4);if(e<=0)return
  const u=336+i*132,w=y+186+(1-e)*160-6*Math.sin(v*7+i)
  oval(u,w,50,50,'#74f5ff');oval(u,w,46,46,'#0a4dd0')
  const k=window.portrait?.(p.p,p.team);if(k){C.save();C.beginPath();C.arc(u,w,46,0,7);C.clip();C.drawImage(k,u-51,w-53,102,102);C.restore()}
  big(p.p.name,u,w+68,18,'#fff','#1aa0ff')
 })
 if(v<.22){C.globalAlpha=1-v/.22;rect(0,0,1200,H,'#dff8ff')}
 C.restore()
}
// the whole screen edge burns blue while the boost lasts
function blueEdge(){
 if(mode!=='play'||!blue||showTime)return
 const o=(blue<5?.5+.5*Math.sin(clock*10):.75+.15*Math.sin(clock*4))*Math.min(1,blue),g=C.createRadialGradient(600,H*.5,H*.52,600,H*.5,790);g.addColorStop(0,'#0a4dff00');g.addColorStop(1,'#1488ffb0')
 C.save();C.globalAlpha=o;C.fillStyle=g;C.fillRect(0,0,1200,H);C.restore()
}

function timing(p){const t=(.10-.063*clamp((Math.hypot(right-p.x,252-p.y)-100)/(1940*SPREAD),0,1))*powerOf(p)*(who(p)===0?1.15:1)*(1+lift(p.k,'score'));return fireDrill>=0?t:Math.max(.034,t*[.95,.68,.58,.5][match.diff??1]*(1-.38*pressure(p))*Math.pow(.88,Math.min(4,p.perfect||0)))}
// how crowded the shooter is, 0 to 1
function pressure(p){let n=0;for(const q of P)if(q.k!==p.k&&q.j&&q.stun<=0&&!q.down){const d=dist(q,p);if(d<130)n+=(1-d/130)*1.15}return Math.min(1,n)}
function shotError(p,power){if(fireDrill>=0)return 0
 const d=clamp((Math.hypot(right-p.x,252-p.y)-140)/900,0,1),run=wind>0?1:0,e=(7+58*d+44*pressure(p)+15*run+(power<.6?0:14))*[.55,1,1.15,1.3][match.diff??1]*(who(p)===0?.86:1)/(1+lift(p.k,'score'))
 return (rand()+rand()-1)*e*GS}
function buildPower(dt){
 let slowAt=linked(me)?.73:.78;if(charge<slowAt){
  const d=Math.min(dt,(slowAt-charge)*1.12)
  charge+=d/1.12;dt-=d
 }
 if(dt>0)charge=Math.min(1,charge+dt*.03/timing(me))
}
function ignite(target,bike=false){const combo=linked(me);clearLink();logShot(me,true);me.shots++;me.perfect++;voice(bike?'bike':'fire',true);
 const x=Math.min(right-1,me.x+16),y=me.y+4
 const d=Math.hypot(right-x,target.y-y)
 fire={h:cur,by:me,age:0,flight:0,duration:.28+d/1630,x,y,end:target.y,dx:(right-x)/d,dy:(target.y-y)/d}
 B={origin:x,combo,x,y,z:9,vx:0,vy:0,shot:false}
 me.fx=1;me.fy=0;me.boot=0;me.moving=false
 wind=jukeTime=noticeTime=0;trail=[];layer('noise',160,1900,.4,.7)
}
function stopChance(p){if(fireDrill>=0||!p.k)return 0;const d=Math.hypot(right-me.x,252-me.y);return clamp((D_().stop||0)*(.72+.5*clamp((d-150)/450,0,1)+.22*pressure(me))*goalieOf()*(blue>0?.6:1)*(fire?.bike?.45:1),0,.9)}
function fireStop(g,s){ // the goalie beats it away and gets flattened doing it
 B.attempt=true;receive(g);g.s++;saveCredit(g,true);lastTouch=g;fire=null;g.dive=null;g.down={dx:s.dx,dy:s.dy,age:0,duration:.95,force:1.2};g.stun=.95;g.moving=false
 B={origin:B.x,x:right-30,y:clamp(B.y,252-GW,252+GW),z:26,vx:-(250+rand()*190),vy:(rand()<.5?-1:1)*(120+rand()*230),vz:150,shot:false};owner=null;lock=.2;burst(30);flash=.12;smp('crush',.8);fx('post');rumble(.8,220);hint(s.bike?'HE STOPPED THE BICYCLE KICK!':'HE STOPPED THE FIRE!');if(s.bike){voice('bikestop',true);me.stun=Math.max(me.stun,.4)}}
function fireStep(dt){
 const s=fire,g=P[5];if(s.bike&&s.age<.72)dt*=.8;s.age+=dt;if(me.bike)me.bike.age+=dt
 if(s.age<.72){if(s.bike)B.z=bikeRise(s.age);return}
 if(owner){
  s.stop=rand()<stopChance(g)&&g.stun<=0&&!g.down;owner=null;lastTouch=me;B.shot=true;B.attempt=true;flash=s.bike?.05:.15;if(!s.bike)burst(22);fx('kick');fx('fire');if(s.bike)bikeBlast(s)
 }
 flash=Math.max(0,flash-dt)
 s.flight=Math.min(1,(s.age-.72)/s.duration)
 const t=s.flight
 B.x=s.x+(right-s.x)*t;B.y=s.y+(s.end-s.y)*t;B.z=s.bike?BIKEZ+(30-BIKEZ)*t:9+23*t+Math.sin(Math.PI*t)*30
 if(s.stop){const left_=(1-t)*s.duration;if(!g.dive&&left_<.24){const d=s.end-g.y;g.dive={age:0,side:Math.sign(d)||1,start:g.y,reach:Math.sign(d)*Math.max(0,Math.abs(d)-14*GS),h:.4}}if(g.dive){g.dive.age+=dt;g.y=g.dive.start+g.dive.reach*Math.sin(Math.min(1,g.dive.age/.2)*Math.PI/2)}if(B.x>=g.x-14){fireStop(g,s);return}}
 for(let p of P){
  if(!p.k||p===g&&s.stop||p.stun>0||dist(p,B)>25)continue
  p.slide=null;me.knocks++;p.down={dx:s.dx,dy:s.dy,age:0,duration:1.15,force:1.4,flip:rand()<.5?1:2};p.stun=1.05;p.moving=false;p.boot=0;burst(9)
 }
 for(let p of P)if(p.down)p.down.age=Math.min(.35,p.down.age+dt)
 if(t===1){B.x=right+2;award(0)}
}
function award(k){scoreEvent(k);shotResult(k,'Goal');
 cancelShot();score[k]++
 if(lastTouch.k===k){lastTouch.g++;if(assist&&assist.k===k)assist.a++}
 goal=k;startNet(k);fx('goal');if(lastTouch.k!==k)voice('goal',true);else if(score[0]===score[1])voice('equal',true);else if(score[k]===score[1-k]+1&&score[k]>1)voice('lead',true)
 if(fire){
  freeze=1.4
 }else{
  $('call').textContent='GOAL!  '+lastTouch.p.name.toUpperCase();freeze=.94
 }
 streak(k);goalCredit(k);latchFire()
}
function glow(x,y,r,alpha){
 let g=C.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'rgba(255,250,147,'+alpha+')');g.addColorStop(.33,'rgba(255,130,0,'+alpha*.85+')');g.addColorStop(1,'#ff350000')
 rect(x-r,y-r,r*2,r*2,g)
}
function flames(){
 const [u,v,r]=proj(B.x,B.y,B.z),a=fire.age,t=fire.flight
 const [px,py]=proj(B.x-fire.dx*40,B.y-fire.dy*40,B.z)
 let angle=t?Math.atan2(py-v,px-u):-Math.PI/2
 let strength=t?1:Math.min(1,.25+a),size=r*strength
 glow(u,v,64*size,.94)
 for(let i=0;i<21;i++){
  const n=i%3,h=Math.sin(i*71+clock*17),q=angle+h*(t?.21:.54),dx=Math.cos(q),dy=Math.sin(q)
  const L=(t?135:49)*size*(.85+.23*Math.sin(clock*27+i*12.2))*(1-n*.23)
  const w=(15-3*n)*size
  poly([[u-dy*w,v+dx*w],[u+dx*L*.45-dy*w*.65,v+dy*L*.45+dx*w*.65],[u+dx*L,v+dy*L],[u+dy*w,v-dx*w]],['#ff390459','#ff990880','#fff57ba8'][n])
 }
 oval(u,v,13*r,13*r,'#fffec2')
}
function fireFX(){
 const s=fire,[u,v,r]=proj(B.x,B.y,B.z)
 if(goal<0){
  if(!s.flight){
   let [x,y]=proj(me.x,me.y);ring(me.x,me.y,25+(s.age*65)%38,'#ffef8399',3)
   label(s.bike?'BICYCLE KICK!':'PERFECT!',600,150,s.bike?58:46,'#ffda47')
  }
  return
 }
 const age=GOALHOLD-freeze,q=Math.min(1,age/.85)
 if(!window.stage3)glow(u,v,105*r*(.25+q),.8*(1-q))
 for(let i=0;i<(window.stage3?0:44);i++){
  let a=i*2.4,x=Math.cos(a),y=Math.sin(a),len=(80+(i*79)%255)*r*q
  if(q<1)poly([[u+x*len*.5,v+y*len*.5],[u+x*len,v+y*len]],null,i%2?'#fff8bd':'#ff8126',Math.max(.3,(1-q)*8))
 }
 for(let i=0;i<3;i++){
  let t=(age-i*.13)/.8
  if(t>0&&t<1){C.beginPath();C.arc(u,v,(18+140*t)*r,0,Math.PI*2);C.lineWidth=10*(1-t);C.strokeStyle='rgba(255,214,78,'+(1-t)+')';C.stroke()}
 }
 if(age>.16){
  let k=Math.min(1,(age-.16)*5),x=600,y=H*.24
  plate(x-262*k,y-50,524*k,94,'#091126ee')
  if(k>.84){label('PERFECT GOAL!',x,y+1,48,'#ffdf49');label(me.p.name.toUpperCase()+'   /   '+score.join(' – '),x,y+30,21)}
 }
}
function press(id){if(fireDrill===3){hint('PASS TO CHARLIE');return}if(flight&&startEarly(id))return;if(passHeld||flight)return;
 if(mode!=='play'||showTime||fire||freeze>0||shooter)return
 if(me!==owner){act(true);return}
 shooter=me;source=id;charge=0
}
function release(id){
 if(early&&early.id===id){if(early.held){early.held=false;early.off=flight?(1-flight.t)*flight.d:0}return}
 if(source!==id||!shooter)return
 let valid=mode==='play'&&freeze<=0&&owner===shooter&&me===shooter,amount=charge
 cancelShot();if(valid)strike(amount)
}
function strike(power){if(!me.j){ // goalie punt: aim with the stick, the nearest teammate chases it
 const p=me,[ax,ay]=direction(),t={x:p.x+(620+power*900),y:clamp(p.y+ay*(500+power*500),topY+80,bottom-80)};kick(p,t,620+power*430,false);B.vz=250+power*130;me=nearest(field(0).filter(q=>!taken(q)&&q!==p),{x:t.x*.72+p.x*.28,y:t.y});hint('PUNT!');return}
if(fireDrill===4)power=Math.min(.81,Math.max(.42,power));
 let y=direction()[1],side=Math.abs(y)>.22?Math.sign(y):B.y<252?1:-1,over=power>=.86
 let target={x:right,y:252+side*(over?GW+36+power*34:(Math.abs(y)>.22?58*Math.abs(y):48)*GS)}
 if(power>=goldStart(me)&&!over){ignite(target);return}
 const crowd=pressure(me);if(!over)target.y+=shotError(me,power)
 const wide=!over&&Math.abs(target.y-252)>GW
 kick(me,target,(410+power*570)*(1+me.p.l*.03),true)
 B.charged=power>=.60;B.over=over;B.vz=over?246:30+power*105
 if(over){hint('OVERPOWER!');sound(95,.25)}
 else if(wide)hint(crowd>.45?'RUSHED IT!':'PULLED IT WIDE!')
 else if(power>=.60){hint('SWEET SPOT');sound(410,.16)}
}
function juke(){
 if(mode!=='play'||showTime||fire||freeze>0||me!==owner||!me.j||jukeWait>0||me.stun>0)return
 let [x,y]=direction(),side=Math.abs(y)>.2?Math.sign(y):me.y>252?-1:1
 if(me.y+side*76<topY+10||me.y+side*76>bottom-10)side*=-1
 cut=[x<-.2?-.56:.56,side*.83];me.jukes++;me.beat=P.find(q=>q.k!==me.k&&q.j&&dist(q,me)<61&&(q.intent>0||q.slide));jukeTime=.21;jukeWait=(perk(me)===13?.95:1.45)/powerOf(me);sound(560,.11)
}
function hud(){
 if(mode!=='play'||fire||showTime)return
 $('keeper').textContent=me===owner&&me.j?(me.lineWait>0?'Clothesline '+Math.ceil(me.lineWait):'Clothesline'):rsWindow>0?'RS Ready':boxWait>0?'RS '+Math.ceil(boxWait):'RS Clothesline'
 let j=$('juke');j.textContent=jukeWait>0?jukeWait.toFixed(1):'Juke';j.style.opacity=me!==owner||jukeWait>0?.45:1
 if(owner!==me){j.textContent=scoopNear()?'Grab':'Slide';j.style.opacity=me.cool>0||me.stun>0?.45:1}
 playerCard()
 if(flight&&!flight.to.k)earlyMeter()
 if(HU)HU.forEach((h,i)=>{if(!h.gone)asH(i,showMeter)});if(shooter||passHeld){if(!HU)showMeter()}else if(noticeTime>0&&freeze<=0&&fireDrill>=0){
 const w=Math.max(230,notice.length*13+50);plate(600-w/2,H*.13,w,40,'#071226e8',12);label(notice,600,H*.13+28,23,notice==='OVERPOWER!'?'#ff6578':'#d2ff39')}
}
function reset(k=0){litNow=null;rsWindow=recentStop=0;clearFilm();netPlay=null;$('call').style.top='';clearLink();refill();boxWait=boxPulse=0;fire=null;cancelShot();jukeTime=jukeWait=noticeTime=0;
P.forEach(q=>{let u=[left+14,450-656*SPREAD,450-360*SPREAD,450-360*SPREAD,423][q.j];q.x=q.k?900-u:u;q.y=[252,252,252-317*SPREAD,252+317*SPREAD,252][q.j];q.dive=null;q.bike=null;q.poke=0;q.beat=null;q.grace=0;q.tail=null;q.intent=0;q.slide=null;q.down=null;q.fx=q.dir;q.fy=0;q.moving=false;q.boot=q.cool=q.stun=q.run=0})
B={x:450,y:252,vx:0,vy:0};me=P[4];owner=P[k*5+4];lastTouch=owner;assist=null;lock=0;owner.cool=.45
 if(!k)owner.grace=.78
 const defender=P[(1-k)*5+4];defender.x=450+(k?-1:1)*143;defender.y=252+(k?1:-1)*54
}
let lastBoard='';function board(){
let r=data.log.length,live=!['home','intro','locker','setup'].includes(mode),a=live?P[0].team:T[0],b=live?P[5].team:T[opp()],sec=Math.ceil(time)
const tm=(t,short)=>'<i class=tm style="--c:'+t.c+'">'+crest(Math.max(0,clubs().findIndex(c=>c.name===t.name)))+esc(short?t.name.replace(/[^A-Za-z0-9]/g,'').slice(0,3):t.name)+'</i>'
const display=live?(mode==='blitz'?'<b class="clk gg">LAST BOOT BLITZ</b>':'<b class=clk>'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'<small>'+(match.type==='cup'?['QF','SF','FINAL'][data[cupKey].round]+' ':'')+'H'+half+'</small></b>')+tm(a,1)+'<span>'+score.join(' – ')+'</span>'+tm(b,1):careerBoard(tm);if(lastBoard!==display){$('board').innerHTML=display;lastBoard=display}
}
function home(){match=plainMatch();sides=null;stageMore={};waves=[];puffs=[];fireworks=[];showPlan=null;$('panel').classList.remove('setupPanel','cupPanel','cupStage','seasonStage');fireDrill=-1;$('drill').hidden=$('milestone').hidden=true;fullTime=false;shortMatch=false;halfLength=300;goal=-1;wind=0;flash=0;sparks=[];clearInput();
mode='home';$('panel').hidden=$('pad').hidden=$('pause').hidden=true;$('home').hidden=$('menu').hidden=false;$('call').textContent='';squad();reset();board()
let r=data.log.length;$('week').textContent='SEASON '+data.season+'  /  '+(r===6?poChamp()==null?'PLAYOFFS':'FINISHED':'MATCH '+(r+1)+' OF 6');$('last').textContent=!stored?'Storage unavailable':r?'Last match  '+data.log.at(-1).score.join(' – '):(data.arena?.park||'Franklin Field')+'   •   2 × '+(data.arena?.duration||300)/60+' min'
$('seasonBtn').innerHTML=r===6?(poChamp()==null?'Season <small>playoffs</small>':'Season results'):'Season <small>match '+(r+1)+' of 6</small>';$('simBtn').hidden=r===6;const c=data.cup;$('cupBtn').innerHTML=LHS+(c&&!c.won&&!c.out?' <small>'+ROUNDS[c.round]+'</small>':data.trophies.length?' <small>'+data.trophies.length+' won</small>':'')}
function panel(title,body,action='home()',label='Close ×'){$('panel').classList.remove('cupPanel','cupStage','seasonStage');$('panel').hidden=false;$('panel').innerHTML='<div class=row><h1>'+title+'</h1><button onclick="'+action+'">'+label+'</button></div>'+body;$('panel').scrollTop=0}
function fruitGuide(){
 panel('Fruit powers','<p>The color tells you what a fruit does. One boost of each color can run at the same time, so chain them: <b>blue</b> to split the defense, <b>yellow</b> to get away, then <b>purple</b> or <b>red</b> to finish. The other team can take them too.</p><div class=fruits>'+Object.entries(FRUITS).map(([id,f])=>'<div style="--c:'+f.c+'"><img alt="" src="'+(window.fruitIcons?.[id]?.toDataURL()||'data:,')+'"><b>'+f.name+' <em>'+TYPES[f.type].name+'</em></b><strong>'+bonus(f)+'</strong><small>'+(f.type==='fuel'?'Instant':f.time+'s')+(f.free?' · free turbo':'')+(f.team?' · whole team':'')+' · back in '+f.period+'s</small><p>'+f.tag+'</p></div>').join('')+'</div>')
}
function guide(){panel('How to play','<p><b>2–4 players</b> · Pick 2–4 Players on the home screen and press A on every controller. Up to two on each team. Each player gets a color, a P number and their own turbo.</p><p><b>Bicycle kick</b> · Hit a perfect pass, then hold shoot while the ball is in the air. When the ring turns gold is the moment to press. If the meter is in the gold as the ball arrives, it is a bicycle kick that flattens everyone nearby. Miss the gold and it is a normal one-touch shot.</p><p><b>Through ball</b> · Aim and press <b>Y</b> (Z on keyboard, Through on touch). The ball skips the first teammate in that direction and runs on for the next one. With only one teammate there, it goes into the space ahead of them.</p><p><b>Shooting</b> · Get close, get free and slow down. A crowd around you, a long range or shooting at full sprint all spoil your aim, and the gold window gets smaller every time you hit it. Good goalies can stop even a perfect shot, more often on All-Star and Legend. Get in close, with nobody on you, to beat them.</p><p><b>Last Boot Blitz</b> · A knockout match that ends level goes to a shootout. Everybody shoots once. Steer the crosshair, hold shoot for power, let go. A goal is 1, a target is 2 and the last ball counts double. When they shoot, you are the goalie: move, then dive.</p><p><b>Before each match</b> · Pick which way you attack, both jerseys, the length of each half, the difficulty and the time of day. Quick Play is one match. Tournament is eight teams, three rounds and a trophy.</p><p><b>Defend like you mean it</b> · Hold <b>A</b> (C on keyboard, or hold Tackle on touch) to contain: your player squares up and stays between the ball and your goal. When the carrier takes a loose step, tap <b>B</b> (Space) to tackle. Miss and you are beaten for a moment. Tackling from straight behind does not win the ball. Hold <b>RB</b> (F) to send a teammate in to press. <b>LB</b> (X) switches to the best-placed defender, or flick the right stick toward the one you want.</p><p><b>Clothesline</b> · With the ball, click the <b>right stick</b> (R) to flatten the nearest defender. It recharges in under three seconds.</p><p><b>Your goalie</b> · When he has the ball, you are him. Walk around the box, hold A to throw or B to punt.</p><p>Use Xbox & audio to test inputs. Aim and slide with X (V on keyboard). House rules: no fouls, no cards. Check any rival, with or without the ball. Get close and press steal, or slide. Only winning possession earns a steal. Open Teams in match stats to review highlights. Your team only challenges a ball carrier on your command. Loose balls and passes can be intercepted automatically.</p><p>Tap Action, High or Side to change camera during play. Use both thumbs in landscape. Drag the left stick to move. Hold Turbo for a burst. Use RT, Shift or Turbo while moving. Fruit color shows its power: yellow speed, red power, purple scoring, blue passing, green defense, orange energy. See Fruits in the menu. Both teams can collect them. Release sprint to recover slowly. Check the radar for available pads.</p><p><b>Attack</b> · Hold Shoot, then release in the green zone (60–82%) to knock defenders down. The shot slows but keeps going. A keeper can catch it while falling and pass after getting up. <b>Gold 83–85%</b> ignites an unblockable perfect shot. The meter accelerates through gold from farther out. Red sends it high and wide off the boards. Steer up or down to pick a corner. Tap Juke while moving to cut past a defender. It recharges in 1.45 seconds. Aim at a teammate and hold A, X on keyboard or Pass on touch. Release in gold (72–81%, or 64–81% for Mom). A perfect pass cannot be intercepted. The receiver gets five seconds with a wider perfect shot zone (77–85%) while keeping possession. A quick tap still passes normally.</p><p><b>Red fire</b> · Score three consecutive goals with one player for +20% to abilities for 30 seconds. <b>Family Fire</b> · Complete all five tasks in any order in one match for 45 seconds of blue fire and +20% for the whole family. Bonuses stack. See Family for the lineup.</p><p><b>Keeper shove</b> · An orange ring warns of an incoming CPU tackle. Click RS or tap RS Shove to knock down an opponent inside your penalty area. It recharges in 7 seconds. All four walls are live. No outs. No offside. Chase the rebound!</p><p>Keyboard · Arrows or WASD, Shift for turbo, C to juke, X to pass or switch, hold and release Space to shoot or tap to tackle, V to slide, R for keeper shove, Esc to pause.</p><p>Win 3 points or draw for 1. Goal difference then goals scored break ties. Season progress saves in this browser after each match.</p>')}
function edit(i,j,key,v){let o=j<0?T[i]:T[i].p[j];o[key]=v.trim()||o[key];save();board()}
let choice=-1
// ---------- create a player: built in the locker room from the same sculpted parts as the family ----------
const LOOKS={base:[['boy','Boy'],['girl','Girl'],['man','Man'],['woman','Woman'],['grandpa','Grandpa'],['grandma','Grandma']],
 hairstyle:[['tousle','Messy'],['fringe','Fringe'],['sidepart','Side part'],['short','Short'],['crew','Buzz cut'],['quiff','Quiff'],['curls','Curls'],['afro','Afro'],['locs','Locs'],['bald','Balding'],['long','Long'],['bob','Bob'],['longcurls','Long curls'],['ponytail','Ponytail'],['pigtails','Pigtails'],['bowtail','Bow'],['sidebun','Side bun'],['crownbraid','Crown braid'],['none','Bald']],
 beard:[['none','None'],['stubble','Stubble'],['goatee','Goatee'],['full','Full beard'],['chinstrap','Chinstrap'],['mustache','Curled mustache']]}
const DYES={skin:['#f9cdb0','#f5b893','#eaa67c','#d99a6c','#c08256','#9c633d','#754427','#4f2c1a'],hair:['#17110f','#35211a','#5b3820','#8a5a32','#dcaa52','#b4481a','#7e3216','#a5a09a','#e6e2da','#ff4fa0','#2f8bff','#2fd06a','#8a4dff'],eyes:['#5a381e','#7a5c28','#4b7f52','#3f86c9','#6f8194','#8a4dff']}
const SHAPE=[['wide','Face width'],['jaw','Jaw'],['chin','Chin'],['noseW','Nose width'],['noseL','Nose length'],['eyeS','Eye size'],['eyeX','Eye spacing'],['browY','Brow height'],['mouthW','Mouth width']]
const HEADGEAR=[['','None'],['bandtide','Sweatband'],['visor','Visor'],['goggles','Goggles'],['trucker','Trucker cap'],['truckerback','Backwards cap'],['beanie','Beanie'],['strawhat','Straw hat'],['scouthat','Scout hat'],['chefhat','Chef hat'],['crown','Crown'],['halo','Halo'],['laurel','Laurel'],['horns','Horns'],['flamehawk','Flame hawk'],['wolfears','Wolf ears'],['wolfhood','Wolf hood']]
const gearSet=g=>lookSet('gear',g?[g]:[])
const PERKS=[[5,'Sprinter','12% faster'],[6,'Ball control','Wider first touch'],[7,'Quick recovery','Back up faster'],[13,'Showtime winger','Jukes more often'],[14,'Fearless keeper','Reaches more shots']]
const VOICES=[[-1,'Quiet'],[0,'Charlie'],[1,'Jovie'],[13,'Leo'],[14,'Connor'],[2,'Mom'],[3,'Dad'],[4,'Uncle Matt'],[5,'Uncle Conner'],[6,'Grandpa'],[7,'Grandma']]
const CUSTOM_MAX=6,made=p=>p?.face>=20&&!!p.look,customs=()=>T[0].p.concat(data.bench).filter(made)
const perk=p=>made(p?.p)?p.p.perk:p?.p.face,voiceFace=f=>{if(!(f>=20&&f<100))return f;const p=T[0].p.concat(data.bench).find(q=>q.face===f);return p?.voice??-1}
const pickOf=L=>L[Math.floor(Math.random()*L.length)]
function randomLook(base){
 const b=base||pickOf(LOOKS.base)[0],fem=/girl|woman|grandma/.test(b),old=/grand/.test(b),grown=!/boy|girl/.test(b)
 return {look:{base:b,hairstyle:pickOf(fem?['fringe','long','bob','longcurls','ponytail','pigtails','bowtail','sidebun','crownbraid','afro','locs']:old?['short','bald','sidepart','crew']:['tousle','fringe','sidepart','short','crew','quiff','curls','afro','locs']),beard:grown&&!fem&&Math.random()<.5?pickOf(['stubble','goatee','full','chinstrap']):'none',glasses:Math.random()<.2,face:Object.fromEntries(SHAPE.map(([k])=>[k,+(Math.random()*1.5-.75).toFixed(1)]))},
  kit:{skin:pickOf(DYES.skin),hair:old?pickOf(['#a5a09a','#e6e2da']):pickOf(DYES.hair.slice(0,7)),eyes:pickOf(DYES.eyes.slice(0,5)),freckles:Math.random()<.25}}
}
function createPlayer(){
 if(customs().length>=CUSTOM_MAX)return
 if(mode!=='locker')locker(0)
 const all=T[0].p.concat(data.bench);let face=20;while(all.some(p=>p.face===face))face++
 let number=20;while(all.some(p=>(p.kit?.number??NUMS[p.face])===number))number++
 const r=randomLook('boy');r.look.beard='none'
 data.bench.push({name:'New Player',face,g:0,a:0,t:0,s:0,l:0,look:r.look,perk:5,voice:-1,kit:{...r.kit,number,boot:pickOf(['#d7ff3a','#ff4fa0','#1d6bff','#f3f5f7','#ff6a1f']),dance:0}})
 club=0;slot=all.length;tab=3;spin=.12;save();redress();const i=document.querySelector('.kitFields input');i?.focus();i?.select()
}
function lookSet(k,v){const p=kitMember();if(!made(p))return;p.look={...p.look,[k]:v};if(k==='base'&&/boy|girl|woman|grandma/.test(v))p.look.beard='none';kitSave();redress()}
function lookDye(k,v){const p=kitMember();p.kit={...p.kit,[k]:v};kitSave();redress()}
function shapeSet(k,v){const p=kitMember();p.look={...p.look,face:{...p.look.face,[k]:+v}};kitSave()}
function surprise(){const p=kitMember(),r=randomLook();p.look=r.look;p.kit={...p.kit,...r.kit};kitSave();redress()}
function creatorForm(p){
 const L=p.look,chips=(k,list)=>'<div class="mk chips" role=group>'+list.map(([v,n])=>'<button class="'+(L[k]===v?'on':'')+'" aria-pressed="'+(L[k]===v)+'" onclick="lookSet(\''+k+'\',\''+v+'\')">'+n+'</button>').join('')+'</div>'
 const dyes=k=>'<div class="mk dyes" role=group>'+DYES[k].map(c=>'<button class="'+(p.kit[k]===c?'on':'')+'" style="--c:'+c+'" aria-label="'+k+' '+c+'" onclick="lookDye(\''+k+'\',\''+c+'\')"></button>').join('')+'</div>'
 const pick=(label,list,v,key,num)=>'<label>'+label+'<select onchange="kitMember().'+key+'=+this.value;kitSave()">'+list.map(([x,n,d])=>'<option value="'+x+'"'+(x===v?' selected':'')+'>'+n+(d?' · '+d:'')+'</option>').join('')+'</select></label>'
 const beards=/^(man|grandpa)$/.test(L.base)
 return '<div class=krow><button class="hot shine" onclick="surprise()">Surprise me</button><button onclick="fieldPlayer()">Put in the lineup ▶</button></div><div class=kitFields><label>Name<input maxlength=15 value="'+esc(p.name)+'" onchange="kitChange(\'name\',this.value)"></label><label>Number<input type=number min=1 max=99 value="'+kitNumber(p)+'" onchange="this.value=Math.round(clamp(+this.value||1,1,99));lookNumber(+this.value)"></label>'+pick('Special skill',PERKS,p.perk,'perk')+pick('Voice',VOICES,p.voice,'voice')+'</div>'+
 '<h3>Player</h3>'+chips('base',LOOKS.base)+'<h3>Hair</h3>'+chips('hairstyle',LOOKS.hairstyle)+dyes('hair')+(beards?'<h3>Beard</h3>'+chips('beard',LOOKS.beard):'')+'<h3>Skin and eyes</h3>'+dyes('skin')+dyes('eyes')+
 '<div class="mk chips"><button class="'+(L.glasses?'on':'')+'" aria-pressed="'+!!L.glasses+'" onclick="lookSet(\'glasses\','+!L.glasses+')">Glasses</button><button class="'+(p.kit.freckles?'on':'')+'" aria-pressed="'+!!p.kit.freckles+'" onclick="lookDye(\'freckles\','+!p.kit.freckles+')">Freckles</button></div>'+
 '<h3>Headgear</h3><div class="mk chips" role=group>'+HEADGEAR.map(([v,n])=>'<button class="'+((L.gear?.[0]||'')===v?'on':'')+'" aria-pressed="'+((L.gear?.[0]||'')===v)+'" onclick="gearSet(\''+v+'\')">'+n+'</button>').join('')+'</div><h3>Face shape</h3><div class=kitFields>'+SHAPE.map(([k,n])=>'<label>'+n+'<input type=range min=-1 max=1 step=.1 value="'+(L.face[k]||0)+'" oninput="shapeSet(\''+k+'\',this.value)"></label>').join('')+'<label>Height<input type=range min=.85 max=1.15 step=.05 value="'+(p.kit.size||1)+'" oninput="kitMember().kit.size=+this.value;kitSave()"></label></div><div class=krow><small>Jersey and boots are on the Player tab.</small><button class=drop onclick="dropPlayer(this)">Delete player</button></div>'
}
function lookNumber(n){const p=kitMember();p.kit={...p.kit,number:n};kitSave()}
function fieldPlayer(){const i=T[0].p.concat(data.bench).indexOf(kitMember());closeLocker();if(i>4)lineup(i);else lineup()}
function dropPlayer(b){ // two taps, and never leaves the team a player short
 const p=kitMember();if(!made(p))return;if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Tap again to delete '+p.name;return}
 const j=T[0].p.indexOf(p),sub=j>=0?data.bench.find(q=>q!==p):null;if(sub)T[0].p[j]=sub;data.bench=data.bench.filter(q=>q!==p&&q!==sub)
 slot=0;tab=1;save();redress()
}

// ---------- career: 20 years. Each year is 7 league matches (every club once), then an 8 team championship ----------
// data.career holds the years, the player totals, the league record book and the legends. The championship bracket lives in data.ct.
const YEARS=20,WEEKS=7,CATS={g:'goals',a:'assists',s:'saves',h:'hits'},SPAN={m:'in a match',s:'in a season',c:'all time'}
// feats by real players, checked on Wikipedia in December 2026. n = what our players need. k: m/s/c = match/season/career + stat
const LEGENDS=[
 {id:'lewa',who:'Robert Lewandowski',real:'5 goals in 9 minutes for Bayern Munich, 2015',goal:'Score 5 goals in one match',k:'mg',n:5},
 {id:'kane',who:'Harry Kane',real:'4 assists in one Premier League match, 2020',goal:'Make 4 assists in one match',k:'ma',n:4},
 {id:'howard',who:'Tim Howard',real:'15 saves against Belgium, 2014 World Cup',goal:'Make 15 saves in one match',k:'ms',n:15},
 {id:'ceni',who:'Rogério Ceni',real:'129 career goals as a goalkeeper',goal:'Score a goal with your goalkeeper',k:'kg',n:1},
 {id:'hurst',who:'Geoff Hurst',real:'First hat trick in a World Cup final, 1966',goal:'Score 3 in the championship final',k:'fg',n:3},
 {id:'haaland',who:'Erling Haaland',real:'36 goals in a Premier League season, 2022–23',goal:'Score 36 goals in one season',k:'sg',n:36,say:'haaland'},
 {id:'dean',who:'Dixie Dean',real:'60 league goals for Everton, 1927–28',goal:'Score 60 goals in one season',k:'sg',n:60,say:'dean'},
 {id:'messi',who:'Lionel Messi',real:'91 goals in one calendar year, 2012',goal:'Score 91 goals in one season',k:'sg',n:91,say:'messi'},
 {id:'bruno',who:'Bruno Fernandes',real:'21 assists in a Premier League season, 2025–26',goal:'Make 21 assists in one season',k:'sa',n:21},
 {id:'cech',who:'Petr Čech',real:'24 clean sheets in a 38 match season, 2004–05',goal:'Keep 3 clean sheets in one season',k:'cs',n:3},
 {id:'fontaine',who:'Just Fontaine',real:'13 goals at one World Cup, 1958',goal:'Score 13 goals in one championship',k:'tg',n:13},
 {id:'arsenal',who:'Arsenal’s Invincibles',real:'A whole league season unbeaten, 2003–04',goal:'Finish the 7 league matches unbeaten',k:'inv',n:7},
 {id:'marta',who:'Marta',real:'17 World Cup goals',goal:'Score 17 championship goals in a career',k:'TG',n:17},
 {id:'sinclair',who:'Christine Sinclair',real:'190 goals for Canada',goal:'Score 190 goals in a career',k:'cg',n:190},
 {id:'ballon',who:'Lionel Messi',real:'8 Ballons d’Or',goal:'Be Player of the Season 8 times',k:'M',n:8},
 {id:'pele',who:'Pelé',real:'3 World Cup wins: 1958, 1962 and 1970',goal:'Win 3 championships',k:'cups',n:3}]
const shuffled=L=>{const o=L.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
const OLDBOOK={mg:[6,'Rex',1],ma:[4,'Rio',3],ms:[12,'Max',4],mh:[16,'Eli',1],sg:[30,'Alex',4],sa:[16,'Ray',2],ss:[60,'Lou',6],sh:[75,'Eli',1],cg:[160,'Daisy',6],ca:[95,'Mia',3],cs:[420,'Lou',6],ch:[480,'Hank',6]}
const BOARDS={cg:['g','G','all-time goals'],ca:['a','A','all-time assists'],cs:['s','S','all-time saves'],ch:['h','H','all-time hits'],sg:['g','g','goals this season']}
function veterans(){ // what the rivals did before you arrived; the record holders match the record book
 const st={},W={G:[1,16,46,54,88],A:[3,22,58,64,30],S:[300,0,0,0,0],H:[14,190,60,56,84]}
 for(let i=1;i<8;i++)foeTeam(i).p.forEach((p,j)=>{const e=st['c'+i+'.'+j]=blankSt({n:p.name.trim(),c:i});for(const k in W)e[k]=Math.round(W[k][j]*(.35+.16*((i*3+j*2)%5)))})
 for(const k of ['cg','ca','cs','ch']){const [v,n,c]=OLDBOOK[k],e=Object.values(st).find(e=>e.c===c&&e.n===n);if(e)e[k[1].toUpperCase()]=v}
 return st
}
const blankTable=()=>Array.from({length:8},()=>({w:0,d:0,l:0,gf:0,ga:0}))
function newCareer(){
 data.career={v:1,on:false,year:1,week:0,order:shuffled([1,2,3,4,5,6,7]),table:blankTable(),log:[],st:veterans(),legends:{},past:[],news:[],cups:0,sealed:false,book:Object.fromEntries(Object.entries(OLDBOOK).map(([k,[v,n,c]])=>[k,{v,n,c,y:0}]))};data.ct=null
}
if(!data.career?.v)newCareer()
{const N={Rio:'Rocco',Bea:'Bella',Kai:'Enzo'},c=data.career;for(const e of [...Object.values(c.st),...Object.values(c.book)])if(e.c===7&&N[e.n])e.n=N[e.n]} // Deep Dish United went Italian; old seasons keep their numbers
const CR=()=>data.career,cFoe=()=>CR().order[Math.min(CR().week,WEEKS-1)],cBoost=()=>Math.floor((CR().year-1)/4),inCareer=()=>match.type==='career'||match.type==='cup'&&cupKey==='ct'
const ptsOf=t=>t.w*3+t.d,cSeeds=()=>CR().table.map((t,i)=>i).sort((a,b)=>{const x=CR().table[a],y=CR().table[b];return ptsOf(y)-ptsOf(x)||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||a-b})
const quarters=o=>[[0,7],[3,4],[1,6],[2,5]].map(([x,y])=>o[y]===0?{a:0,b:o[x],s:null}:{a:o[x],b:o[y],s:null})

// ---------- player lines and totals ----------
const pKey=(club,j,p)=>club?'c'+club+'.'+j:'f'+(p?.face??'x'+j)
const lineOf=(p,club,ga)=>({key:pKey(club,p.j,p.p),n:p.p.name.trim(),c:club,j:p.j,g:p.g,a:p.a,s:p.s,h:p.knocks,cs:!p.j&&!ga?1:0,x:[+ratingOf(p).toFixed(1),p.shots,p.on,p.passes,p.done,p.t]})
function blankSt(l){return ({n:l.n,c:l.c,g:0,a:0,s:0,h:0,cs:0,tg:0,G:0,A:0,S:0,H:0,TG:0,M:0})}
const plus=(e,l,cup)=>({...e,n:l.n,g:e.g+l.g,a:e.a+l.a,s:e.s+l.s,h:e.h+l.h,cs:e.cs+l.cs,tg:e.tg+(cup?l.g:0),G:e.G+l.g,A:e.A+l.a,S:e.S+l.s,H:e.H+l.h,TG:e.TG+(cup?l.g:0)})
const recVal=(cat,e,l)=>cat[0]==='m'?l[cat[1]]:cat[0]==='s'?e[cat[1]]:e[cat[1].toUpperCase()]
const legVal=(k,e,l,final)=>k==='kg'?(l&&!l.j?l.g:0):k==='fg'?(final&&l?l.g:0):k==='cs'||k==='tg'||k==='TG'||k==='M'?e[k]:l||k[0]!=='m'?recVal(k,e,l):0
const mark=(cat,e,l)=>({v:recVal(cat,e,l),n:l.n,c:l.c,key:l.key,y:CR().year})
const isNews=(cat,old,m)=>cat[0]==='m'||old.key!==m.key||cat[0]==='s'&&old.y!==m.y // extending your own record is not news
function shareOut(club,gf,ga){ // believable numbers for a simulated match
 const t=club?foeTeam(club):T[0],W=[.05,1,2,2,4],pickW=no=>{const w=W.map((x,i)=>i===no?0:x);let r=rand()*w.reduce((a,b)=>a+b);return w.findIndex(x=>(r-=x)<0)}
 const L=t.p.map((p,j)=>({key:pKey(club,j,p),n:p.name.trim(),c:club,j,g:0,a:0,s:j?0:2+Math.floor(rand()*6),h:Math.floor(rand()*(j===1?5:3)),cs:!j&&!ga?1:0}))
 for(let i=0;i<gf;i++){const a=pickW(-1);L[a].g++;if(rand()<.7)L[Math.max(1,pickW(a))].a+=1}
 return L
}
function book(lines,cup,final){ // add finished lines to the totals, then settle records and legends
 const c=CR()
 for(const l of lines){
  const e=c.st[l.key]=plus(c.st[l.key]||blankSt(l),l,cup)
  for(const cat in c.book){const old=c.book[cat],m=mark(cat,e,l);if(m.v>old.v){if(isNews(cat,old,m))c.news.push({cat,...m,old:old.v,by:old.n,heard:cw.told.has(cat+l.key)});c.book[cat]=m}}
  if(!l.c)for(const g of LEGENDS)if(!c.legends[g.id]&&e[g.k]!==undefined|| !l.c&&!c.legends[g.id]&&/^(m.|s[gash]|c[gash]|kg|fg)$/.test(g.k)){if(legVal(g.k,e,l,final)>=g.n)gotLegend(g,l.n,cw.told.has('L'+g.id))}
 }
 if(c.news.length>8)c.news=c.news.slice(-8)
}
// every match keeps its box score: [name, position, goals, assists, saves, hits, rating, shots, on target, passes, completed, steals]. The last six only exist for matches that were really played
const boxOf=L=>L.map(l=>[l.n,l.j,l.g,l.a,l.s,l.h,...(l.x||[])]),bySide=L=>[boxOf(L.filter(l=>!l.c)),boxOf(L.filter(l=>l.c))]
// ---------- leaderboards ----------
function ladder(b,over={}){const k=BOARDS[b][1],st={...CR().st,...over};return Object.entries(st).map(([key,e])=>({key,n:e.n,c:e.c,v:e[k]})).filter(e=>e.v>0).sort((a,b)=>b.v-a.v||(a.key<b.key?-1:1))}
// who did this player go past? before and after are ladders; returns the best one they overtook
function overtook(b,key,before,after){const me=after.find(e=>e.key===key);if(!me)return null;const was=before.find(e=>e.key===key)?.v||0,old=Object.fromEntries(before.map(e=>[e.key,e.v]))
 const them=after.filter(e=>e.key!==key&&e.v<me.v&&(old[e.key]||0)>=Math.max(was,1)&&(old[e.key]||0)>=was);if(!them.length)return null
 const rank=1+after.filter(e=>e.v>me.v).length,top=b==='sg'?8:25;return rank<=(me.c?3:top)&&(b!=='sg'||me.v>=2)?{b,key,n:me.n,c:me.c,v:me.v,rank,by:them[0].n,byC:them[0].c}:null}
const micName=n=>{const k=SAY.names.find(k=>k.toLowerCase()===String(n).trim().toLowerCase());return k&&has('mic'+k)?'mic'+k+'~0':null}
function passSeq(o){const a=micName(o.n),z=micName(o.by),t='micpass~'+Math.floor(rand()*3);return [...(a?[a]:[]),...(z?[t,z]:[]),'micb'+o.b+'~0',...(o.rank<=3?['micrank'+o.rank+'~0']:[])]}
function recSeq(cat,n,by){const a=micName(n),z=by&&by!==n?micName(by):null;return [...(a?[a]:[]),'micr'+cat+'~0',...(z?['micheld~0',z]:[])]}
const passText=o=>'Passes '+esc(o.by)+' for <strong>#'+o.rank+'</strong> in '+BOARDS[o.b][2]+' ('+o.v+')'
function notePasses(before){for(const p of T[0].p){const key=pKey(0,0,p);for(const b in BOARDS){const o=overtook(b,key,before[b],ladder(b));if(o)CR().news.push({pass:1,...o,heard:cw.told.has('P'+b+key+o.by)})}}if(CR().news.length>8)CR().news=CR().news.slice(-8)}
const allLadders=()=>Object.fromEntries(Object.keys(BOARDS).map(b=>[b,ladder(b)]))
function gotLegend(g,n,heard){const c=CR();if(c.legends[g.id])return;c.legends[g.id]={n,y:c.year};c.news.push({leg:g.id,n,c:0,heard})}
const tally=(id,gf,ga)=>{const t=CR().table[id];t.gf+=gf;t.ga+=ga;t[gf>ga?'w':gf===ga?'d':'l']++}
function simScore(a,b){const L=clubs();const one=(x,y)=>{let n=0;for(let i=0;i<7;i++)if(rand()<.22+.05*clubPower(x)+(STYLE[x]?.gear.spd-1||0)*.3-.02*clubPower(y))n++;return n};return [one(a,b),one(b,a)]}
function playWeek(sc,lines){ // your league match plus the other three
 const was=allLadders(),c=CR(),foe=cFoe();tally(0,sc[0],sc[1]);tally(foe,sc[1],sc[0]);c.log.push({foe,score:sc.slice(),box:bySide(lines)});book(lines,false,false);notePasses(was)
 const rest=shuffled([1,2,3,4,5,6,7].filter(i=>i!==foe))
 for(let i=0;i<6;i+=2){const [a,b]=[rest[i],rest[i+1]],s=simScore(a,b);tally(a,s[0],s[1]);tally(b,s[1],s[0]);book([...shareOut(a,s[0],s[1]),...shareOut(b,s[1],s[0])],false,false)}
 for(const p of T[0].p){const l=lines.find(l=>l.key===pKey(0,0,p));if(l&&(l.g||l.a||l.h>=3||l.s>=2)&&p.l<5)p.l++}
 c.week++;c.on=true
 if(c.week===WEEKS){if(!c.table[0].l)gotLegend(LEGENDS.find(g=>g.id==='arsenal'),T[0].name)}
 save()
}
function startChampionship(){
 const c=CR();if(c.week<WEEKS||data.ct)return
 cupKey='ct';data.ct={id:'season',round:0,redo:false,won:false,out:false,seeds:cSeeds(),diff:data.match?.diff??1,dur:data.match?.dur||180,rounds:[quarters(cSeeds())]}
 save();unlock();voice('champstart',true);smp('roar',.5);careerScreen()
}
function sealSeason(){ // the championship is over: player of the season, then the history line
 const c=CR(),k=data.ct;if(c.sealed||!k||!(k.won||k.out))return
 c.sealed=true;const all=Object.entries(c.st),worth=e=>e.g*4+e.a*3+e.s*.9+e.h*.15,best=all.sort((a,b)=>worth(b[1])-worth(a[1]))[0],top=all.slice().sort((a,b)=>b[1].g-a[1].g)[0]
 if(k.won){c.cups++;if(c.cups>=3)gotLegend(LEGENDS.find(g=>g.id==='pele'),T[0].name)}
 if(best){best[1].M++;if(!best[1].c&&best[1].M>=8)gotLegend(LEGENDS.find(g=>g.id==='ballon'),best[1].n)}
 const f=k.rounds[2]?.[0]||{};c.past.push({y:c.year,log:c.log,run:runOf(k),place:cSeeds().indexOf(0)+1,t:{...c.table[0]},champ:f.s?f.s[0]>f.s[1]?f.a:f.b:0,mvp:best&&{n:best[1].n,c:best[1].c,g:best[1].g,a:best[1].a,s:best[1].s},top:top&&{n:top[1].n,c:top[1].c,g:top[1].g}});save()
}
// ---------- look back at any match ----------
const runOf=k=>k?k.rounds.map((r,i)=>{const m=r.find(t=>(t.a===0||t.b===0)&&t.s);return m&&{foe:m.a?m.a:m.b,score:m.a?[m.s[1],m.s[0]]:m.s.slice(),box:m.box,name:ROUNDS[i]}}).filter(Boolean):[]
const yearGames=y=>{const c=CR(),p=c.past.find(p=>p.y===y);return p?[...(p.log||[]),...(p.run||[])]:y===c.year?[...c.log,...runOf(data.ct)]:[]}
const stopHTML=(g,i,y,name)=>{const L=clubs(),s=g.score,x=s[0]>s[1]?'win':s[0]===s[1]?'tied':'lost';return '<button class="stop past '+x+'" style="--c:'+L[g.foe].c+worldOf(g.foe)+'" onclick="gameCard('+y+','+i+')"><small>'+(name||g.name||'Match '+(i+1))+'</small>'+crest(g.foe)+'<b>'+s.join(' – ')+'</b><span>'+esc(L[g.foe].name)+'</span><em>Stats ▸</em></button>'}
const PLACE=['Goalkeeper','Defender','Left wing','Right wing','Striker']
function yearCard(y){const c=CR(),G=yearGames(y),p=c.past.find(p=>p.y===y);panel('Year '+y,(G.length?'<p class=hintP>Tap a match to see its stats.</p><div class="road seven">'+G.map((g,i)=>stopHTML(g,i,y)).join('')+'</div>':'<p class=hintP>No match stats were kept for this year.</p>')+(p?.mvp?'<div class=poty>'+crest(p.mvp.c)+'<span><small>Player of the Season</small><b>'+esc(p.mvp.n)+'</b><em>'+p.mvp.g+' goals · '+p.mvp.a+' assists</em></span></div>':''),"careerScreen()",'← Career');$('panel').classList.add('cupPanel')}
function gameCard(y,i){
 const G=yearGames(y),g=G[i];if(!g)return;const L=clubs(),N=[T[0].name,L[g.foe].name],C_=[T[0].c,L[g.foe].c],B=g.box,real=B&&B[0][0]?.length>6,sum=(k,n)=>B[k].reduce((a,p)=>a+(p[n]||0),0),worth=p=>real?p[6]:p[2]*4+p[3]*3+p[4]*.9+p[5]*.15
 let h='<div class=gHead><div style="--c:'+C_[0]+worldOf(0)+'">'+crest(0,'big')+'<b>'+esc(N[0])+'</b></div><strong>'+g.score.join(' – ')+'</strong><div style="--c:'+C_[1]+worldOf(g.foe)+'">'+crest(g.foe,'big')+'<b>'+esc(N[1])+'</b></div></div>'
 if(!B)h+='<p class=hintP>Only the score was kept for this match.</p>'
 else{
  const all=[...B[0].map(p=>({p,k:0})),...B[1].map(p=>({p,k:1}))],top=all.slice().sort((a,b)=>worth(b.p)-worth(a.p))[0],bars=[['Goals',2],['Assists',3],['Saves',4],['Big hits',5],...(real?[['Shots',7],['On target',8],['Passes completed',10],['Steals',11]]:[])]
  h+='<div class=poty>'+crest(top.k?g.foe:0)+'<span><small>Player of the match</small><b>'+esc(top.p[0])+'</b><em>'+[[2,'goal'],[3,'assist'],[4,'save'],[5,'big hit']].filter(([n])=>top.p[n]).map(([n,w])=>top.p[n]+' '+w+(top.p[n]>1?'s':'')).join(' · ')+(real?' · rated '+top.p[6]:'')+'</em></span></div>'+
  '<div class=gBars>'+bars.map(([n,k])=>{const a=k===2?g.score[0]:sum(0,k),b=k===2?g.score[1]:sum(1,k),w=a+b?a/(a+b)*100:50;return '<div><strong>'+a+'</strong><span><small>'+n+'</small><u><s style="width:'+w+'%;--c:'+C_[0]+'"></s><s style="width:'+(100-w)+'%;--c:'+C_[1]+'"></s></u></span><strong>'+b+'</strong></div>'}).join('')+'</div>'+
  '<div class=gTeams>'+[0,1].map(k=>'<section><h3>'+esc(N[k])+'</h3>'+B[k].slice().sort((a,b)=>worth(b)-worth(a)).map(p=>{const fam=!k&&[...T[0].p,...data.bench].find(q=>q.name.trim()===p[0]),im=window.portrait?.(fam||{name:p[0]},k?L[g.foe]:T[0],k?p[1]:undefined);return '<div class=gp style="--c:'+C_[k]+'">'+(im?'<img alt="" src="'+im.url+'">':'')+'<span><b>'+esc(p[0])+'</b><small>'+PLACE[p[1]]+'</small></span><p>'+[[2,'goal'],[3,'assist'],[4,'save'],[5,'hit'],[11,'steal']].filter(([n])=>p[n]).map(([n,w])=>'<i>'+p[n]+' '+w+(p[n]>1?'s':'')+'</i>').join('')+'</p>'+(real?'<strong>'+p[6].toFixed(1)+'</strong>':'')+'</div>'}).join('')+'</section>').join('')+'</div>'+(real?'':'<p class=hintP>This match was simulated, so only the main numbers exist.</p>')
 }
 h+='<div class="cupFoot gNav">'+(i?'<button class=shine onclick="gameCard('+y+','+(i-1)+')">◀ Previous match</button>':'')+(G[i+1]?'<button class=shine onclick="gameCard('+y+','+(i+1)+')">Next match ▶</button>':'')+'</div>'
 panel('Year '+y+' · '+(g.name||'Match '+(i+1)),h,y===CR().year?'careerScreen()':'yearCard('+y+')','← Back');$('panel').classList.add('cupPanel');$('panel').scrollTop=0
}
function nextYear(){
 const c=CR();sealSeason();if(!c.sealed)return
 if(c.year>=YEARS){(data.hall??=[]).push({at:Date.now(),cups:c.cups,legends:Object.keys(c.legends).length});newCareer();CR().on=true;save();voice('career',true);careerScreen();return}
 c.year++;c.week=0;c.order=shuffled(c.order);c.table=blankTable();c.log=[];c.sealed=false;c.news=[];data.ct=null;T[0].p.concat(data.bench).forEach(p=>p.l=0)
 for(const k in c.st)Object.assign(c.st[k],{g:0,a:0,s:0,h:0,cs:0,tg:0})
 save();unlock();voice(c.year===YEARS?'lastyear':'newyear',true);careerScreen()
}
function beginCareer(){CR().on=true;save();unlock();voice('career',true);careerScreen()}

// ---------- during a match: watch every player for records and legends ----------
const cw={told:new Set(),t:0,q:[],show:0,was:null,next:0}
function careerWatch(dt){
 const b=$('recBan');if(cw.show>0&&((cw.show-=dt)<=0||goal>=0)){cw.show=0;flyOff(b);b.hidden=true}
 if(cw.show<=0&&cw.q.length&&goal<0&&!reel&&!fire){const r=cw.q.shift();b.innerHTML='<i>'+(r.c===0&&r.cat?gemSVG(r.cat):crest(r.c))+'</i><span><small>'+r.top+'</small><b>'+esc(r.who)+'</b><em>'+r.txt+'</em></span>';b.className=r.leg?'leg':r.pass?'pass':'';b.hidden=false;cw.show=5.2;smp('roar',.45);if(!r.leg&&!r.pass)voice('record',true);praise(r.p,r.key,4,r.tag);const m=micQueue.find(m=>m.key===r.key&&m.name===r.who);if(m&&r.seq)m.seq=r.seq;if(m&&r.pass&&r.tag){m.msg=r.tag;m.tag=''}cw.log.push(r)}
 if(!inCareer()||(cw.t-=dt)>0)return;cw.t=.4
 const c=CR(),cup=match.type==='cup',final=cupFinal(),live={};cw.was??=allLadders()
 for(const p of P){
  const club=p.k?match.foe:0,l=lineOf(p,club,1);if(!l.g&&!l.a&&!l.s&&!l.h)continue
  const e=plus(c.st[l.key]||blankSt(l),l,cup);l.cs=0
  const L=[];for(const cat in c.book){const old=cw.top[cat]||c.book[cat],m=mark(cat,e,l);if(m.v<=old.v)continue;const fresh=isNews(cat,c.book[cat],m)&&!cw.told.has(cat+l.key);cw.top[cat]=m;if(fresh){cw.told.add(cat+l.key);L.push({cat,m,old})}}
  // one goal can break several records at once: call the biggest, list the rest
  if(L.length){L.sort((a,b)=>'csm'.indexOf(a.cat[0])-'csm'.indexOf(b.cat[0]));const {cat,m,old}=L[0];cw.q.push({p,c:club,cat,who:l.n,top:club?'New league record':'New record · a gem for the trophy',txt:'Most '+CATS[cat[1]]+' '+SPAN[cat[0]]+': <strong>'+m.v+'</strong> (was '+old.v+', '+esc(old.n)+')'+(L.length>1?' +'+(L.length-1)+' more':''),key:'r'+cat,seq:recSeq(cat,l.n,old.n),tag:m.v+' '+CATS[cat[1]]})}
  live[l.key]=e
  if(!club)for(const g of LEGENDS)if(!c.legends[g.id]&&!cw.told.has('L'+g.id)&&!/^(inv|cups|M|cs)$/.test(g.k)&&legVal(g.k,e,l,final)>=g.n){cw.told.add('L'+g.id);cw.q.push({p,c:0,who:l.n,leg:true,top:'Legend unlocked: '+esc(g.who),txt:g.goal,key:g.say||'legend',tag:g.who})}
 }
 passWatch(live)
}
// going up the leaderboards, live. The name comes from who really was in front.
function passWatch(live){
 if(clock<cw.next||cw.q.length||cw.show>0)return
 let best=null;for(const b in BOARDS){const now=ladder(b,live);for(const p of P){const club=p.k?match.foe:0,o=overtook(b,pKey(club,p.j,p.p),cw.was[b],now);if(o&&!cw.told.has('P'+b+o.key+o.by)&&(!best||o.rank<best.rank))best={...o,p,now}}}
 if(!best)return
 cw.told.add('P'+best.b+best.key+best.by);cw.was[best.b]=[...cw.was[best.b].filter(e=>e.key!==best.key),{key:best.key,n:best.n,c:best.c,v:best.v}].sort((a,b)=>b.v-a.v);cw.next=clock+(best.rank>10?24:12)
 cw.q.push({p:best.p,c:best.c,who:best.n,pass:true,top:'Climbing the leaderboard',txt:passText(best),key:'pass',seq:passSeq(best),tag:'PASSES '+best.by.toUpperCase()+' FOR #'+best.rank})
}
function commitMatch(){
 const cup=match.type==='cup',fin=cupFinal(),L=P.map(p=>lineOf(p,p.k?match.foe:0,(match.reg||score)[1-p.k]))
 if(cup){const was=allLadders(),m=cupTie();if(m)m.box=bySide(L);book(L,true,fin);notePasses(was);save()}else playWeek(score,L)
}

// ---------- the whole squad and the locker room, without leaving the career ----------
let trip=null
function careerGo(where,i=0){const from=mode==='setup'?'setup':'screen';if(mode==='setup')leaveSetup();else home();trip=from;if(where==='lineup')lineup();else{locker(0);slot=i;redress()}}
function lineupBack(){if(!trip)return;const b=$('panel').querySelector('.row button');b.textContent='← Career';b.setAttribute('onclick','careerReturn()')}
function careerReturn(){const t=trip;trip=null;home();careerScreen();if(t==='setup'){if(data.ct){if(!data.ct.won&&!data.ct.out)openSetup('cup')}else if(CR().week<WEEKS)openSetup('career')}}
function squadHTML(){const c=CR(),all=T[0].p.concat(data.bench);return '<h2 class=roadTitle>Your team</h2><div class=squad5>'+all.map((p,i)=>{const e=c.st[pKey(0,0,p)],im=window.portrait?.(p,T[0]),n=e?[[e.g,'goal'],[e.a,'assist'],[e.s,'save'],[e.h,'hit']].filter(([v])=>v).map(([v,w])=>v+' '+w+(v>1?'s':'')).slice(0,3).join(' · '):'';return '<button class="sq'+(i<5?'':' sub')+'" onclick="careerGo(\'locker\','+i+')">'+(im?'<img alt="" src="'+im.url+'">':'')+'<span><small>'+(i<5?PLACE[i]:'Bench')+'</small><b>'+esc(p.name)+'</b><em>'+(n||'No stats yet this year')+'</em></span></button>'}).join('')+'</div>'}
// ---------- the career screen ----------
let cTab='boards'
const recText=r=>'Most '+CATS[r.cat[1]]+' '+SPAN[r.cat[0]]
function famNow(){const c=CR(),seen=new Set(T[0].p.map((p,j)=>pKey(0,j,p)));return [...seen,...Object.keys(c.st).filter(k=>k[0]==='f'&&!seen.has(k))].map(k=>({k,e:c.st[k]||{...blankSt({n:T[0].p.find((p,j)=>pKey(0,j,p)===k)?.name||'',c:0})}}))}
function legBest(g){const c=CR();if(g.k==='inv')return c.table[0].l?0:c.week;if(g.k==='cups')return c.cups;if(/^m|^kg|^fg/.test(g.k))return null;return Math.max(0,...famNow().map(({e})=>legVal(g.k,e,null)))}
function careerTab(){
 const c=CR(),L=clubs()
 if(cTab==='boards')return '<div class=boards>'+['sg','cg','ca','cs','ch'].map(b=>{const D=ladder(b),top=D.slice(0,5),us=D.map((e,i)=>({...e,i})).filter(e=>!e.c&&e.i>4).slice(0,2),row=(e,i)=>'<div class="bd'+(e.c?'':' us')+(i?'':' first')+'" style="--c:'+L[e.c].c+'"><i>'+(i+1)+'</i>'+crest(e.c)+'<b>'+esc(e.n)+'</b><strong>'+e.v+'</strong></div>';return '<section><h3>'+BOARDS[b][2]+'</h3>'+(top.length?top.map(row).join('')+us.map(e=>row(e,e.i)).join(''):'<p class=hintP>Nobody yet. Play match 1.</p>')+'</section>'}).join('')+'</div>'
 if(cTab==='book')return '<div class=recs>'+Object.entries(c.book).map(([cat,r])=>'<div class="rec'+(r.c===0?' ours':'')+'" style="--c:'+L[r.c].c+'">'+crest(r.c)+'<strong>'+r.v+'</strong><small>'+recText({cat})+'</small><b>'+esc(r.n)+'</b><em>'+(r.y?'Year '+r.y:'Before your time')+'</em></div>').join('')+'</div><p class=hintP>Anyone in the league can break these, rivals included. The announcer calls it when it happens.</p>'
 if(cTab==='family')return '<div class=recs>'+famNow().map(({e})=>'<div class="rec ours fam" style="--c:'+T[0].c+'"><b>'+esc(e.n)+'</b><div class=four4>'+[['Goals',e.g,e.G],['Assists',e.a,e.A],['Saves',e.s,e.S],['Hits',e.h,e.H]].map(([n,x,y])=>'<span><strong>'+y+'</strong><small>'+n+'</small><em>'+x+' this year</em></span>').join('')+'</div>'+(e.M?'<em>★ Player of the Season ×'+e.M+'</em>':'')+'</div>').join('')+'</div>'
 if(cTab==='years')return '<div class=years>'+Array.from({length:YEARS},(_,i)=>{const p=c.past[i],now=i===c.year-1&&!p;return '<button '+(p||now?'onclick="yearCard('+(i+1)+')"':'disabled')+' class="yr'+(p?p.champ===0?' gold':' done':now?' now':'')+'"><small>Year '+(i+1)+'</small>'+(p?crest(p.champ)+'<b>'+(p.champ===0?'Champions!':esc(L[p.champ].name))+'</b><em>You: #'+p.place+' · '+p.t.w+'W '+p.t.d+'D '+p.t.l+'L</em>'+(p.mvp?'<em>★ '+esc(p.mvp.n)+'</em>':''):'<b>'+(now?'Now':'?')+'</b>')+'</button>'}).join('')+'</div>'
 return '<div class=legs>'+LEGENDS.map(g=>{const got=c.legends[g.id],v=legBest(g);return '<div class="lg'+(got?' got':'')+'"><i>'+(got?'★':'☆')+'</i><div><b>'+g.goal+'</b><small>'+g.who+': '+g.real+'</small>'+(got?'<em>'+esc(got.n)+', year '+got.y+'</em>':v===null?'':'<u><s style="width:'+Math.min(100,v/g.n*100)+'%"></s></u><em>'+v+' / '+g.n+'</em>')+'</div></div>'}).join('')+'</div>'
}
function careerPick(t){cTab=t;const e=$('cBody');if(!e)return;e.innerHTML=careerTab();document.querySelectorAll('.cTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}
function careerScreen(){
 cupKey='ct';const c=CR(),k=data.ct,L=clubs();if(k&&!unseen(k).length)sealSeason()
 const seeds=k?.seeds||cSeeds(),b=k||{id:'season',round:0,rounds:[quarters(seeds)]},settled=!k||!unseen(k).length,champI=champOf(k),over=k&&(k.won||k.out)&&settled,foe=k?!over&&settled&&L[cupTie().b]:L[cFoe()]
 const sub=id=>{const t=c.table[id];return '<i>#'+(seeds.indexOf(id)+1)+'</i> '+t.w+'W '+t.d+'D '+t.l+'L · '+ptsOf(t)+' pts'},tie=(r,i)=>tieHTML(b,r,i,!!k&&settled,r?null:sub)
 const run=runOf(k),road=c.order.map((v,i)=>{if(c.log[i])return stopHTML(c.log[i],i,c.year);const s=null,x=s?s[0]>s[1]?'win':s[0]===s[1]?'tied':'lost':i===c.week?'next':'';return '<div class="stop '+x+'" style="--c:'+L[v].c+worldOf(v)+'"><small>'+(x==='next'?'Next':'Match '+(i+1))+'</small>'+crest(v)+'<b>'+(s?s.join(' – '):'VS')+'</b><span>'+esc(L[v].name)+'</span></div>'}).join('')
 const old=!c.week&&!k&&data.log.length&&poChamp()==null?'<button class=shine onclick="league()">Finish your old season</button>':''
 const act=!c.on&&!c.week?'<button class="hot shine" onclick="beginCareer()">Start your career ▶</button><small>20 years. Seven matches a year, then the championship.</small>'+old
  :!settled?'<small>The other matches are being fought now…</small>'
  :over?(k.out&&!k.redo&&!c.redoOff?'<button class=shine onclick="careerRedo()">House rules do-over ↻</button>':'')+'<button class="hot shine" onclick="nextYear()">'+(c.year>=YEARS?'Start a new career ▶':'Start year '+(c.year+1)+' ▶')+'</button>'
  :k?'<button class="hot shine" onclick="openSetup(\'cup\')">Play the '+ROUNDS[k.round].toLowerCase()+' ▶</button><button class=shine onclick="cupSim()">Simulate it</button><small>vs <b>'+esc(foe.name)+'</b> · a tie goes to the Last Boot Blitz</small>'
  :c.week===WEEKS?'<button class="hot shine" onclick="startChampionship()">Start the championship ▶</button><small>Seeds are set. Win three and the year is yours.</small>'
  :'<button class="hot shine" onclick="openSetup(\'career\')">Play match '+(c.week+1)+' ▶</button><button class=shine onclick="simCareer()">Simulate it</button><small>vs <b>'+esc(foe.name)+'</b> · '+(WEEKS-c.week)+' to go before the championship</small>'+old
 const p=over&&c.past.at(-1),news=c.news.slice(-4)
 panel('Career · Year '+c.year+' of '+YEARS,'<div class="bracket cBr'+(champI!=null?' crowned':'')+'" style="--c:#ffd36a;--w:'+(champI!=null?L[champI].c:'#ffd36a')+'"><svg class=wires></svg><div class="col q">'+tie(0,0)+tie(0,1)+'</div><div class="col s">'+tie(1,0)+'</div>'+midHTML(b,champI,k?k.round===2||k.out?'The final':'The championship':c.week===WEEKS?'The championship is set':'If it started today',settled)+'<div class="col s">'+tie(1,1)+'</div><div class="col q">'+tie(0,2)+tie(0,3)+'</div></div><div class=cupFoot>'+act+'<span class=teamBtns><button class=shine onclick="careerGo(\'locker\')">Locker room</button><button class=shine onclick="careerGo(\'lineup\')">Change lineup</button></span></div>'+
  (p?.mvp?'<div class=poty>'+crest(p.mvp.c)+'<span><small>Player of the Season</small><b>'+esc(p.mvp.n)+'</b><em>'+p.mvp.g+' goals · '+p.mvp.a+' assists'+(p.mvp.s?' · '+p.mvp.s+' saves':'')+'</em></span></div>':'')+
  (news.length?'<div class=news>'+news.map(n=>'<div class="'+(n.leg?'leg':n.pass?'up':'')+'">'+crest(n.c)+'<span><b>'+esc(n.n)+'</b> '+(n.pass?'passed '+esc(n.by)+' for #'+n.rank+' in '+BOARDS[n.b][2]+' ('+n.v+')':n.leg?'matched '+esc(LEGENDS.find(g=>g.id===n.leg).who)+': '+LEGENDS.find(g=>g.id===n.leg).goal:'set a new league record. '+recText(n)+': '+n.v+' (was '+n.old+', '+esc(n.by)+')')+'</span></div>').join('')+'</div>':'')+
  '<h2 class=roadTitle>Road to the championship</h2><div class="road seven">'+road+'</div>'+(run.length?'<h2 class=roadTitle>Championship run</h2><div class="road seven">'+run.map((g,i)=>stopHTML(g,c.log.length+i,c.year)).join('')+'</div>':'')+''+squadHTML()+'<div class=cTabs>'+[['boards','Leaderboards'],['legends','Legends '+Object.keys(c.legends).length+'/'+LEGENDS.length],['book','Record book'],['family','Family stats'],['years','20 years']].map(([t,n])=>'<button data-t='+t+' class="'+(t===cTab?'on':'')+'" onclick="careerPick(\''+t+'\')">'+n+'</button>').join('')+'</div><div id=cBody>'+careerTab()+'</div>','home()','Home ×')
 $('panel').classList.add('cupPanel','seasonStage');wires.c=b;wires();setTimeout(wires,700)
 if(!settled&&!cupScreen.busy)runFights()
 else if(c.news.some(n=>!n.heard)){const F=c.news.filter(n=>!n.heard),n=F.find(n=>n.leg)||F.find(n=>n.cat)||F.sort((a,b)=>a.rank-b.rank)[0];c.news.forEach(n=>n.heard=true);save();if(n.cat)voice('record',true);queueSay(n)}
 if(over&&c.year===YEARS&&!c.bye){c.bye=true;save();setTimeout(()=>voice('retire',true),2600)}
}
function queueSay(n){ // name + record, outside of a match
 const id=Object.keys(takes).find(k=>k.startsWith('mic')&&SAY.names.includes(k.slice(3))&&k.slice(3).toLowerCase()===n.n.toLowerCase()),g=n.leg&&LEGENDS.find(g=>g.id===n.leg)
 setTimeout(()=>{if(mode==='home'&&prefs.voice&&ac?.state==='running'&&$('cBody'))try{hush();sayNow(n.pass?passSeq(n):n.cat?recSeq(n.cat,n.n,n.by):[...(id?[id+'~0']:[]),'mic'+(g?.say||'legend')+'~0'],.4)}catch(e){audioFail(e)}},2300)
}
function careerRedo(){const c=CR();if(c.sealed){const p=c.past.pop();const b=p?.mvp&&Object.values(c.st).find(e=>e.n===p.mvp.n&&e.c===p.mvp.c);if(b)b.M--;c.sealed=false}cupKey='ct';cupRedo()}
async function simCareer(){
 const c=CR();if(c.week>=WEEKS||mode!=='home'||simCareer.busy)return;if(data.ct||!c.on)c.on=true;simCareer.busy=true
 try{const f=cFoe(),s=simScore(0,f);cw.told.clear();panel('Year '+c.year+' · Match '+(c.week+1),'','skipFight()','Skip ×');$('panel').classList.add('cupPanel','cupStage')
  await battle($('panel'),0,f,s,{title:'Career match'});playWeek(s,[...shareOut(0,s[0],s[1]),...shareOut(f,s[1],s[0])])}finally{simCareer.busy=false}
 if(mode==='home'){home();careerScreen()}
}
function careerBoard(tm){const c=CR(),k=data.ct,L=clubs(),live=k&&!k.won&&!k.out,f=live?L[cupTie().b]:L[cFoe()];if(k&&!live)return '<small>CAREER · YEAR '+c.year+' FINISHED</small>'+tm(T[0])
 return c.week===WEEKS&&!k?'<small>CAREER · YEAR '+c.year+'</small>'+tm(T[0])+'<span>CHAMPIONSHIP NEXT</span>':'<small>YEAR '+c.year+' OF '+YEARS+' · '+(live?ROUNDS[k.round].toUpperCase():'NEXT MATCH')+'</small>'+tm(T[0])+'<span>VS</span>'+tm(f)}
function careerHome(){
 const c=CR(),k=data.ct,s=k?k.won||k.out?'year '+c.year+' done':ROUNDS[k.round].toLowerCase():c.on?'year '+c.year+' · '+(c.week<WEEKS?'match '+(c.week+1):'championship'):'20 years'
 $('week').textContent='CAREER  /  YEAR '+c.year+' OF '+YEARS;$('seasonBtn').innerHTML='Career <small>'+s+'</small>';$('simBtn').hidden=c.week>=WEEKS
 const l=c.log.at(-1);if(l)$('last').textContent='Last match  '+l.score.join(' – ')+' vs '+clubs()[l.foe].name
}
{const w=(f,g)=>g(f)
home=w(home,f=>(...r)=>{trip=null;f(...r);careerHome()})
closeLocker=w(closeLocker,f=>()=>{const t=trip;f();trip=t;if(t)careerReturn()})
fieldPlayer=w(fieldPlayer,f=>()=>{const t=trip;trip=null;f();trip=t;if(t)lineupBack()})
lineup=w(lineup,f=>(...r)=>{f(...r);lineupBack()})
drawSetup=w(drawSetup,f=>(...r)=>{f(...r);if(setup&&(setup.type==='career'||setup.type==='cup'&&cupKey==='ct'))$('sideA').insertAdjacentHTML('beforeend','<div class=teamBtns><button onclick="careerGo(\'locker\')">Locker room</button><button onclick="careerGo(\'lineup\')">Lineup</button></div>')})
cupScreen=w(cupScreen,f=>()=>{if(cupKey==='ct'){data.ct?careerScreen():(cupKey='cup',f())}else f()})
cupRecord=w(cupRecord,f=>(...r)=>{f(...r);if(cupKey!=='ct')return;for(const q of data.ct.rounds.flat())if(q.s&&q.a&&q.b&&!q.cnt){q.cnt=1;book([...shareOut(q.a,q.s[0],q.s[1]),...shareOut(q.b,q.s[1],q.s[0])],true,false)}save()})
cupSim=w(cupSim,f=>()=>{if(cupKey!=='ct'){f();return}const m=cupTie(),fin=data.ct.round===2;if(!m)return;cw.told.clear();const was=allLadders(),real=cupScreen;cupScreen=()=>{};try{f()}finally{cupScreen=real}const L=[...shareOut(0,m.s[0],m.s[1]),...shareOut(m.b,m.s[1],m.s[0])];m.box=bySide(L);book(L,true,fin);notePasses(was);save();careerScreen()})
closeMatch=w(closeMatch,f=>()=>{if(fullTime&&inCareer())commitMatch();f()})
afterMatch=w(afterMatch,f=>()=>{if(match.type==='career'){home();careerScreen()}else f()})
startMatch=w(startMatch,f=>(...r)=>{f(...r);cw.told.clear();cw.top={};cw.q=[];cw.show=0;cw.t=1;cw.was=null;cw.next=0;cw.log=[];$('recBan').hidden=true})
fullWhistle=w(fullWhistle,f=>(...r)=>{f(...r);cw.q=[];cw.show=0;$('recBan').hidden=true})
award=w(award,f=>k=>{if(cw.show>0){cw.show=0;flyOff($('recBan'));$('recBan').hidden=true}f(k)})
heatTick=w(heatTick,f=>dt=>{f(dt);careerWatch(dt)})}
cw.top={};cw.log=[]

// ---------- fly-bys: 3D words that drift past the edge of the screen instead of sitting in the middle ----------
const flyLayer=document.createElement('div');flyLayer.id='fly';$('arena').insertBefore(flyLayer,$('panel'))
let flySeen={},flyLane=0
function flyWord(text,{big=false,color='',hold=0}={}){
 text=String(text||'').trim();if(!text||mode!=='play'||showTime>0)return null
 const t=performance.now();if(t<(flySeen[text]||0))return null;flySeen[text]=t+(big?500:1500)
 const kind=big?'sweep':'drift',live=[...flyLayer.querySelectorAll('.'+kind)];if(live.length>(big?0:2))live[0].remove()
 const e=document.createElement('div');e.className='fw '+kind;e.style.setProperty('--n',Math.max(6,text.length));if(color)e.style.setProperty('--f',color)
 if(!big)e.style.setProperty('--lane',flyLane=(flyLane+1)%3);if(hold)e.style.animationDuration=hold+'s'
 for(let i=7;i>=0;i--){const s=document.createElement('span');s.textContent=text;s.style.transform='translateZ('+-i*2.2+'px)';if(i)s.className='deep';e.append(s)} // real depth, not a shadow
 e.onanimationend=x=>{if(x.target===e)e.remove()};flyLayer.append(e);return e
}
// a card leaving the screen flips away instead of vanishing
function flyOff(el){if(el.hidden||mode!=='play')return;const g=el.cloneNode(true);g.removeAttribute('id');g.classList.add('gone',el.id==='chat'?'goneChat':'goneBan');g.onanimationend=x=>{if(x.target===g)g.remove()};flyLayer.append(g)}
new MutationObserver(()=>{const s=$('call').textContent;if(s)flyWord(s,{big:true})}).observe($('call'),{childList:true,characterData:true,subtree:true})
new MutationObserver(()=>{if(!$('milestone').hidden)flyWord($('milestone').textContent,{color:'#ffd84a',hold:3})}).observe($('milestone'),{attributes:true,attributeFilter:['hidden']})
hint=(f=>m=>{f(m);if(fireDrill<0)flyWord(m,{color:/OVERPOWER|RECOVER/.test(m)?'#ff8a96':''})})(hint)
home=(f=>(...r)=>{f(...r);flyLayer.replaceChildren()})(home)

// ---------- LAST HOUSE STANDING: the tournament, and why every club needs it ----------
const LHS='Last House Standing',WHY=[
 ['For the kitchen table','One family, one table, and one empty spot where the trophy goes.'],
 ['For revenge','They lost last year’s final by one goal. They have not forgiven anybody.'],
 ['For the empty shelf','One bare shelf in the palace. Grandmother dusts it every single day.'],
 ['Because they already bragged','The champion shirts are printed. The whole beach has been told.'],
 ['For Old Duke','Their first captain never got to lift it. The pack is bringing it home to him.'],
 ['For summer camp','The prize keeps their camp open. They have never needed anything more.'],
 ['For their whole town','Everybody drove through the night to be in the stands.'],
 ['For Nonna','She turns ninety, and they promised her the trophy.']]
const isLHS=()=>match.type==='cup'&&cupKey==='cup',cupTitle=()=>cupKey==='cup'?LHS:CUPS[data[cupKey]?.id]?.name||LHS
const whoWhy=i=>i?captain(i):0,whyCard=i=>{const f=whoWhy(i),q=CHAT['p'+f+'_why~0'];return '<div class="niche whyBox" style="--c:'+clubs()[i].c+'"><b>'+WHY[i][0]+'</b><span>'+WHY[i][1]+'</span>'+(q?'<button onclick="unlock();sayClip(\'p'+f+'_why\')" aria-label="Hear '+esc(i?capName(i):'Charlie')+'">🔊 “'+esc(q)+'” <i>'+esc(i?capName(i)+', captain':T[0].p.concat(data.bench).find(p=>p.face===0)?.name||'Charlie')+'</i></button>':'')+(i?goalieLine(i):'')+'</div>'}
nicheCard=(f=>i=>setup?.type==='cup'?whyCard(i):f(i))(nicheCard)
drawSetup=(f=>(...r)=>{f(...r);if(setup?.type==='cup')$('sideA').querySelector('.kits')?.previousElementSibling?.insertAdjacentHTML('beforebegin',whyCard(0))})(drawSetup)

// the opening ceremony: the announcer calls out each house and what it is fighting for
let rite=0
async function ceremony(){
 const run=++rite,c=data.cup,k=CUPS[c.id],order=c.rounds[0].flatMap(m=>[m.a,m.b]);order.push(order.shift())
 const on=()=>run===rite&&mode==='home'&&!!$('rite'),hold=async(clip,min)=>{const d=(decoded[clip+'~0']?.duration||3)+.45,till=performance.now()+Math.max(min,d)*1000;ceremony.next=false;while(on()&&!ceremony.next&&performance.now()<till)await zz(60);return on()}
 const say=n=>{hush();micEnd=0;micQueue=[];paWait=[];voice(n,true)}
 panel(LHS,'<div id=rite role=button tabindex=0 aria-label="Next" onclick="ceremony.next=true"></div><div class=cupFoot><small>Tap for the next house</small><button class="hot shine" onclick="riteEnd()">Go to the bracket ▶</button></div>','riteEnd()','Skip ×');$('panel').classList.add('cupPanel','cupStage','riteStage')
 smp('boom',.9);$('rite').innerHTML='<div class="riteTitle" style="--c:'+k.c+'"><i class=halo></i>'+cupImg(c.id)+'<h2><span>Last</span> <span>House</span> <span>Standing</span></h2><p>Eight houses. Seven will fall.<br>Playing for '+k.name.replace(/^The /,'the ')+'.</p></div>'
 say('lhsopen');if(!await hold('lhsopen',2.4))return;say('cupstart');if(!await hold('cupstart',3))return
 for(const [n,i] of order.entries()){const L=clubs()[i];smp('boom',.6);$('rite').innerHTML='<div class="riteHouse'+(n%2?' flip':'')+'" style="--c:'+L.c+'">'+worldHTML(i)+crest(i,'big')+'<div><small>House '+(n+1)+' of 8</small><h2>'+esc(L.name)+'</h2><b>'+WHY[i][0]+'</b><p>'+WHY[i][1]+'</p></div></div><div class=riteDots>'+order.map((q,j)=>'<i class="'+(j<=n?'on':'')+'" style="--c:'+clubs()[q].c+'">'+crest(q)+'</i>').join('')+'</div>'
  say('why'+i);if(!await hold('why'+i,2.6))return}
 if(on())riteEnd()
}
function riteEnd(){rite++;hush();cupScreen()}
const cupWas=cupScreen
cupScreen=function(){cupWas();const c=data[cupKey];if(cupKey!=='cup'||!c||mode!=='home')return;const m=cupTie(),h=$('panel').querySelector('.row h1');if(h&&h.textContent===CUPS[c.id].name)h.innerHTML=LHS+' <small class=prize>for '+CUPS[c.id].name.replace(/^The /,'the ')+'</small>'
 const f=$('panel').querySelector('.cupFoot');if(f&&m&&!c.won&&!c.out&&!unseen(c).length)f.insertAdjacentHTML('beforebegin','<p class=stakes><b style="--c:'+clubs()[m.b].c+'">'+esc(clubs()[m.b].name)+'</b> '+WHY[m.b][0].replace(/^./,x=>x.toLowerCase())+'. <b style="--c:'+clubs()[0].c+'">'+esc(T[0].name)+'</b> '+WHY[0][0].replace(/^./,x=>x.toLowerCase())+'. Only one house stands.</p>')
}
// on the day: the prize waits beside the pitch, both sides say what it means to them
startMatch=(f=>(...r)=>{f(...r);if(mode!=='play'||match.type!=='cup')return
 stageMore={...stageMore,stand:{x:450,y:topY-46},trophy:{id:data[cupKey].id,at:[450,23,topY-46],ry:.3,s:1.25}}
 if(!isLHS())return;const c=clubNow(),fam=[0,1,2,3,4].filter(q=>onTeam(q)&&has('p'+q+'_why'));chatQ=[];if(fam.length)chat(fam.includes(0)&&data.cup.round===2?0:fam[Math.floor(Math.random()*fam.length)],'why',{pri:3,within:20,wait:.4});if(onTeam(captain(c)))chat(captain(c),'why',{pri:3,within:24,wait:1})
})(startMatch)

// ---------- goals: suck up a loose ball, what happens after the ball goes in, the team party, three replays ----------
const GOALHOLD=1.75,SCOOP=165
let fiesta=null,scoop=null,scoopWait=0,scoopWant=0,partyN=0,goalBlast=false
const replayCount=()=>data.arena?.replays===2?0:data.arena?.replays===3?1:3

// --- the juke button without the ball: pull a loose ball in ---
function canScoop(){return mode==='play'&&goal<0&&!showTime&&!fire&&!flight&&freeze<=0&&!owner&&!scoop&&me?.j&&me.stun<=0&&!me.down&&!me.slide&&!B.over&&!(B.shot&&Math.hypot(B.vx,B.vy)>430)&&(B.z||9)<95}
const scoopNear=()=>canScoop()&&scoopWait<=0&&dist(me,B)<SCOOP
function tryScoop(){
 if(!scoopNear())return false
 const d=dist(me,B);scoop={p:me,age:0,x:B.x,y:B.y,z:B.z||9,len:.10+d/950,side:(B.x-me.x)*me.fy-(B.y-me.y)*me.fx>0?1:-1};scoopWant=0;B.shot=false;B.charged=false
 layer('sine',210,760,.16,.13);layer('noise',600,2400,.16,.10);rumble(.18,70);return true
}
function scoopStep(dt){
 scoopWait=Math.max(0,scoopWait-dt);scoopWant=Math.max(0,scoopWant-dt);if(scoopWant>0&&!scoop)tryScoop()
 if(!scoop)return false
 const s=scoop,p=s.p;if(owner||p!==me||p.stun>0||p.down||p.slide){scoop=null;return false}
 s.age+=dt;const u=Math.min(1,s.age/s.len),e=u*u*(3-2*u),tx=p.x+(p.fx||0)*15,ty=p.y+(p.fy||0)*15+4,d=Math.max(1,Math.hypot(tx-s.x,ty-s.y)),w=Math.sin(u*Math.PI)*Math.min(26,d*.2)*s.side
 B.x=clamp(s.x+(tx-s.x)*e-(ty-s.y)/d*w,left+1,right-1);B.y=clamp(s.y+(ty-s.y)*e+(tx-s.x)/d*w,topY+6,bottom-6);B.z=s.z+(9-s.z)*e+Math.sin(u*Math.PI)*10;B.vx=B.vy=B.vz=0
 if(u>=1){scoop=null;scoopWait=.8;take(p);wave(p.x,p.y,70,'#4fe6ff',.45,.8);hint('SUCKED IT UP!');sound(700,.07)}
 return true
}
function scoopFX(){
 if(scoop){const s=scoop,u=Math.min(1,s.age/s.len),p=s.p;for(let i=0;i<3;i++)ring(p.x,p.y,18+((1-u+i/3)%1)*74,'#4fe6ff'+['cc','88','55'][i],3);path([[s.x,s.y,s.z],[(s.x+B.x)/2,(s.y+B.y)/2,(s.z+B.z)/2+5],[B.x,B.y,B.z]],'#a9f6ff',4)}
 else if(scoopNear())ring(B.x,B.y,17+3*Math.sin(clock*14),'#4fe6ffcc',3)
}
juke=(f=>()=>{if(me!==owner){if(fireDrill<0){scoopWant=.32;tryScoop()}return}f()})(juke)

// --- the ball is in: everyone finishes what they were doing ---
award=(f=>k=>{
 const g=P.find(q=>!q.j&&q.k!==k),dir=k?-1:1,sp=fire?1400:Math.hypot(B.vx||0,B.vy||0),line=k?left:right,hard=!!fire||B.charged||B.heavy||sp>640,near=Math.abs(B.y-g.y)<(fire?62:46)&&(line-g.x)*dir<70&&(B.z||9)<92,shot=!owner||!!fire,by=B.y
 f(k);freeze=GOALHOLD;goalBlast=false
 if(g.down&&(fire||g.down.age<.5)){goalBlast=true}
 else if(shot&&hard&&near){ // it takes the goalie into the net with it
  goalBlast=true;g.dive=g.slide=g.grab=null;const s=Math.sign(g.y-by)||1;g.down={dx:dir*.93,dy:s*.36,age:0,duration:2.3,force:1.45,flip:rand()<.55?1:2};g.fx=-dir;g.fy=0;g.boot=0
  crushHit(g,1.45);burst(20,g);puff(g.x,g.y,30,34,'#dfe8c4',{o:.4});wave(g.x,g.y,130,'#ffffff',.6,1.2);flash=.16;hitStop=.11;rumble(1,320)
 }else if(!g.dive&&!g.down){g.dive={age:0,side:Math.sign(by-g.y)||1,start:g.y,reach:clamp(by-g.y,-30*GS,30*GS),h:clamp(((B.z||9)-24)/30,-1,1)};if(Math.abs(by-g.y)<10)g.dive.reach=12*g.dive.side}
 if(goalBlast)g.down.duration=Math.max(g.down.duration,2.3)
})(award)
function aftermath(dt){
 for(const p of P){
  p.boot=Math.max(0,p.boot-dt);if(p.bike&&(p.bike.age+=dt)>1.5)p.bike=null
  if(p.down){const d=p.down,keep=!p.j;d.age+=dt
   const slide=Math.max(0,1-d.age/.34)*(p.j?230:250)*(d.force||1)*dt,wide=keep?(p.dir<0?[left,right+44]:[left-44,right]):[left+3,right-3]
   p.x=clamp(p.x+slide*d.dx,wide[0],wide[1]);p.y=clamp(p.y+slide*d.dy,keep?252-GW+16:topY+12,keep?252+GW-16:bottom-12)
   if(!d.thud&&d.age>.42&&keep){d.thud=true;smp('check',.7,{rate:.7,pan:panOf(p)});puff(p.x,p.y,24,22,'#dfe8c4',{o:.3})}
   if(d.age>=d.duration)p.down=null}
  if(p.dive){const d=p.dive;d.age+=dt;p.y=clamp(d.start+d.reach*Math.sin(Math.min(1,d.age/.22)*Math.PI/2),252-72*GS,252+72*GS);if(!d.thud&&d.age>.44){d.thud=true;smp('check',.35,{rate:.8,pan:panOf(p)});puff(p.x,p.y+d.side*18,16,16,'#dfe8c4',{o:.28})}if(d.age>.82)p.dive=null}
  if(p.slide){p.slide.age+=dt;if(p.slide.age>.6)p.slide=null}
 }
}

// --- the party ---
function startParty(){
 const k=goal,own=lastTouch.k!==k,star=own?P.filter(q=>q.k===k&&q.j).sort((a,b)=>dist(a,B)-dist(b,B))[0]:lastTouch
 $('call').textContent=''
 if(!replayCount()||fireDrill>=0){endGoal();return}
 clearInput();freeze=.1;sparks=[]
 fiesta={age:0,k,star,own,help:!own&&assist&&assist!==star&&assist.k===k?assist:null,style:partyN++%4,cut:-1,a:k?1.15:1.6,len:k?2.9:5.2}
 smp('roar',k?.3:.8)
 if(!k){
  const f=mine_(star),mates=P.filter(q=>!q.k&&q!==star).map(mine_).filter(f=>f>=0&&has('p'+f+'_mob'));if(!own)chat(f,'party',{pri:3,within:4.5,wait:.2})
  if(mates.length&&!(f===0&&chatQ.some(q=>/_kid/.test(q.n))))chat(mates[Math.floor(Math.random()*mates.length)],'mob',{pri:3,within:9,wait:1.4})
 }
}
function endGoal(){fiesta=reel=null;freeze=0;$('call').textContent='';if(match.golden){fullWhistle();return}nextKickoff()}
function goalShow(dt){
 if(fiesta){fiesta.age+=dt;if(fiesta.age>=fiesta.len){fiesta=null;if(!beginReel())endGoal()}return true}
 if(reel){reel.e+=dt;if(reel.e>=reel.shots[reel.i].len){reel.i++;reel.e=0;if(reel.i>=reel.shots.length)endGoal();else layer('noise',300,2600,.24,.12)}return true}
 return false
}
function fiestaFrame(dt){
 skipLabel('cutReplay')
 const F=fiesta,k=F.k,star=F.star,t=star.team,dir=k?-1:1,cx=(k?left:right)-dir*250,cy=300,mates=P.filter(q=>q.k===k&&q!==star),O={win:true,mood:0},n=F.age<F.a?0:1,r=n?F.age-F.a:F.age,u=r/(n?F.len-F.a:F.a),first=n!==F.cut
 if(first){F.cut=n;waves=[];puffs=[]}
 const who_=(q,x,y,fx,fy,o)=>({p:calm(q,x,y,fx,fy),...O,say:speaker?.p===q&&chatWall()<speaker.till,cut:'gp'+partyN+'_'+n,...o})
 stageFrame(dt)
 let cam,cast,flames=[]
 if(!n){ // wheeling away with the whole team chasing
  const y=cy-70+r*105;cam={eye:[cx+mx(66,-40,io3(u)),mx(18,30,u),y+mx(168,140,u)],at:[cx,42,y-14],fov:mx(38,33,io3(u)),span:380}
  cast=[who_(star,cx,y,Math.sin(r*2)*.12,1,{dance:3,pace:6}),...mates.map((q,i)=>who_(q,cx+[-46,44,-22,74][i]+Math.sin(r*3+i)*5,y-[46,58,82,96][i],-[-46,44,-22,74][i]*.004,1,{dance:i%2?1:2,pace:6.2}))]
  if(first&&!k)smp('boom',.7)
 }else if(F.style===1&&!k){ // knee slide, then everyone piles in
  const s=outq(r/1.1),x=cx-dir*(1-s)*150,In=io3((r-.75)/.7),rr=mx(150,40,In);if(r<.9&&rand()<.5)puff(x-dir*10,cy+4,9,10,'#8fd06a',{o:.35})
  cam={eye:[x+mx(40,-60,io3(u)),mx(12,34,io3(u)),cy+mx(150,200,io3(u))],at:[x,mx(26,38,u),cy-8],fov:mx(40,34,u),span:380}
  cast=[who_(star,x,cy,dir*.75*(1-In),1,{dance:7,pace:0}),...mates.map((q,i)=>{const a=[-2.5,-.9,3.3,.1][i],X=x+Math.cos(a)*rr,Y=cy-14+Math.sin(a)*rr*.6-10;return who_(q,X,Y,x-X,cy-Y+20,{dance:[1,4,2,1][i],pace:In<1?5.5:0})})]
 }else if(F.style===2&&!k){ // the airplane train
  const team=[star,...mates],a0=-1.2+r*.95,R=112;cam={eye:around(cx,cy,a0*.35+.2,mx(300,260,u),mx(46,72,io3(u))),at:[cx,34,cy],fov:36,span:420}
  cast=team.map((q,i)=>{const a=a0*1.9-i*.44;return who_(q,cx+Math.sin(a)*R,cy+Math.cos(a)*R*.72,Math.cos(a),-Math.sin(a)*.72,{dance:3,pace:6.3})})
 }else if(F.style===3){ // arm in arm, facing the crowd
  const team=mates.slice();team.splice(2,0,star);cam={eye:[cx+mx(-90,60,io3(u)),mx(18,40,u),cy+mx(210,250,u)],at:[cx,46,cy],fov:mx(38,34,u),span:400}
  cast=team.map((q,i)=>who_(q,cx+(i-2)*37,cy-Math.abs(i-2)*7,-(i-2)*.06,1,{dance:q===star?1:5,beat:(i-2)*.8}))
 }else{ // the jumping huddle
  const R=mx(76,43,io3(r/.5))+4*Math.sin(r*9);cam={eye:around(cx,cy,mx(-.75,.65,io3(u)),mx(235,190,u),mx(20,58,io3(u))),at:[cx,45,cy],fov:35,span:360}
  cast=[who_(star,cx,cy,Math.sin(-.3+u),1,{dance:1}),...mates.map((q,i)=>{const a=i/mates.length*6.283+.8+r*.5,X=cx+Math.cos(a)*R,Y=cy+Math.sin(a)*R;return who_(q,X,Y,cx-X,cy-Y,{dance:[1,4,1,2][i]})})]
 }
 if(!k){skyShow(n?.42:.8,[t.c,'#ffd23a','#ffffff'],520);if(n)flames=jets([[cx-150,cy-120],[cx+150,cy-120]],'#ff4a08','#ffc25a',1.05)}
 stageMore={...stageMore,flames,ola:k?0:1};film('gp'+partyN+'_'+n,cam,cast,!k);stageMore.flames=[]
 const z=mx(2.5,1,outq(F.age*3.4)),name=star.p.name.toUpperCase();C.save();C.globalAlpha=c1(F.age*6);C.translate(60,H*.62);C.scale(z,z);fitText(F.own?'OWN GOAL!':'GOAL!',0,0,96,'#ffffff','left',620);C.restore()
 if(F.age>.28){const v=outq((F.age-.28)*4),x=60-(1-v)*420;plate(x-8,H*.62+14,Math.min(470,60+name.length*27),46,t.c+'ee',14);fitText(F.own?t.name.toUpperCase():name,x+10,H*.62+49,37,'#ffffff','left',430)
  if(!F.own)fitText((star.g>1?star.g+' GOALS TODAY':'FIRST OF THE DAY')+(F.help?'   ·   ASSIST: '+F.help.p.name.toUpperCase():''),62-(1-v)*420,H*.62+88,22,'#ffe08a','left',520)}
 if(n&&r<.14){C.fillStyle='rgba(255,255,255,'+(.7*(1-r/.14))+')';C.fillRect(0,0,1200,H)}
 C=ctx
}

// --- one-timers: hold shoot while a perfect pass is in the air ---
const BIKEZ=86,bikeGold=p=>.86-.09*(1+lift(p.k,'score')),bikeRise=a=>{const u=clamp((a-.2)/.52,0,1);return 25+(BIKEZ-25)*Math.sin(u*Math.PI/2)},FILL=.36
function startEarly(id){const q=flight?.to;if(early||!q?.j||q.k||fireDrill>=0||mode!=='play'||showTime||freeze>0||HU&&q!==me)return false;early={id,v:0,held:true,off:0};sound(420,.05);return true}
function earlyTick(dt){
 if(!early?.held||!flight)return
 const g=bikeGold(flight.to);if(early.v<g){const d=Math.min(dt,(g-early.v)*FILL/g);early.v+=d*g/FILL;dt-=d}
 if(dt>0)early.v=Math.min(1,early.v+dt*.65)
}
function earlyLand(q,e){
 if(me!==q||owner!==q||!q.j||mode!=='play')return
 if(!e.held&&e.off>.2){hint('TOO EARLY');return}
 if(e.v>=bikeGold(q)&&e.v<.86){bikeKick();return}
 if(e.v<.35){if(e.held){shooter=me;source=e.id;charge=e.v}return}
 strike(e.v);if(!B.over){B.vx*=1.1;B.vy*=1.1;hint('ONE-TIMER!')}
}
function bikeKick(){
 const y=direction()[1],side=Math.abs(y)>.22?Math.sign(y):B.y<252?1:-1
 ignite({x:right,y:252+side*(Math.abs(y)>.22?58*Math.abs(y):48)*GS},true)
 fire.bike=true;fire.age=.2;B.z=bikeRise(.2);me.fx=-1;me.fy=0;me.bike={age:0};me.bikes=(me.bikes||0)+1;layer('sine',180,920,.45,.25);rumble(.35,260)
}
function bikeBlast(s){ // the strike shakes the ground and drops everyone near it
 quakeAt=performance.now();hitStop=.13;rumble(1,480);smp('boom',1);smp('crush',.9,{rate:.8});smp('roar',1)
 for(const [r,l,w] of [[280,.7,.07],[420,1,.16]])wave(me.x,me.y,r,'#ffe27a',l,1,w)
 for(let i=0;i<6;i++)puff(me.x+Math.cos(i*1.05)*46,me.y+Math.sin(i*1.05)*46,12,16,'#dfe8c4',{o:.22})
 for(const p of P){const d=dist(p,me);if(!p.k||!p.j||d>330||p.down||p.stun>0)continue
  const x=(p.x-me.x)/Math.max(1,d),y=(p.y-me.y)/Math.max(1,d);p.slide=p.bump=null;p.down={dx:x,dy:y,age:0,duration:1.35,force:1.5-d/420,flip:rand()<.5?1:2};p.stun=1.25;p.moving=false;p.boot=0;puff(p.x,p.y,16,16,'#dfe8c4',{o:.3})}
}
function earlyMeter(){
 const q=flight.to,left_=(1-flight.t)*flight.d;if(!q.j||fireDrill>=0)return
 if(!early){const now=left_<=FILL+.12&&left_>=FILL;ring(q.x,q.y,24+left_*95,now?'#ffd129':'#ffffff99',now?6:3);return}
 const v=early.v,l=bikeGold(q),h=.86,good=v>=l&&v<h
 ring(q.x,q.y,24+left_*95,good?'#ffd129':'#ffffffcc',good?6:3)
 const [u,b]=proj(q.x,q.y,82),x=clamp(u,135,1065),y=clamp(b-56,10,H-67),sx=x-117
 plate(x-134,y-3,268,60,'#061329f2');label(good?'BICYCLE KICK!':v>=h?'TOO MUCH':'ONE-TIMER',x,y+22,16,good?'#ffde62':v>=h?'#ff7373':'white')
 C.save();C.beginPath();C.roundRect(sx,y+29,234,16,8);C.clip();rect(sx,y+29,234,16,'#4ecbff')
 rect(sx+234*.35,y+29,234*(h-.35),16,'#a7eb33');rect(sx+h*234,y+29,(1-h)*234,16,'#ff465a');rect(sx+v*234,y+29,(1-v)*234,16,'#03122c93');rect(sx+l*234,y+29,(h-l)*234,16,'#ffd129')
 C.restore();plate(sx+v*234-3,y+24,6,26,'#fff')
}

// --- three replays, three cameras ---
function clearFilm(){tape=[];filmTime=nextSample=0;reel=fiesta=scoop=null;scoopWait=scoopWant=0;rolling=false;$('cutReplay').hidden=true}
function beginReel(){
 const gi=tape.findIndex(q=>q.g!==-1);if(gi<3)return false
 const g=tape[gi].t,t0=tape[0].t,t1=tape.at(-1).t,k=tape[gi].g;let si=gi;while(si>0&&tape[si-1].own<0)si--
 const hit=clamp(tape[si].t,g-1.5,g-.12),s0=tape[si].ball,s1=tape[gi].ball,d=Math.max(1,Math.hypot(s1.x-s0.x,s1.y-s0.y)),far_=d>40,dir=k?-1:1
 const cut=(tag,cam,a,b,R)=>{a=Math.max(t0,a);b=Math.min(t1,b);const segs=[];let x=a;for(const [to,rate] of R){const y=Math.min(b,to);if(y>x+.001){segs.push([x,y,rate]);x=y}}let len=segs.reduce((n,[p,q,r])=>n+(q-p)/r,0);const sp=Math.max(1,len/3.3);segs.forEach(s=>s[2]*=sp);return {tag,cam,segs,len:len/sp}}
 const all=[cut('THE BUILD-UP','side',hit-1.25,g+.6,[[hit-.1,1.05],[g+.1,.6],[99,.8]]),cut('BALL CAM','ball',hit-.22,g+1,[[hit,.6],[g-.12,.5],[g+.32,.27],[99,.6]]),cut('IN THE NET','net',Math.max(hit-.1,g-.75),g+1.45,[[g-.1,.5],[g+.34,.24],[99,.72]])]
 reel={i:0,e:0,g,hit,k,shots:replayCount()===1?[all[1]]:all,dx:far_?(s1.x-s0.x)/d:dir,dy:far_?(s1.y-s0.y)/d:0,gy:s1.y,name:lastTouch.k===k?lastTouch.p.name:'Own goal',last:0,blast:goalBlast,team:lastTouch.k===k?lastTouch.team:P[k*5].team}
 freeze=.1;sparks=[];waves=[];puffs=[];fireworks=[];$('call').textContent='';if(!chatQ.length&&rand()<.55)voice('replay',true)
 return true
}
// the corner button just says Skip; press the wrong thing and it shows the right button for a moment
let skipHint=0
const skippable=()=>mode==='intro'||mode==='play'&&!!(reel||fiesta)
function wrongSkip(){if(skippable()){skipHint=performance.now()+2200;skipLabel(mode==='intro'?'flySkip':'cutReplay')}}
function skipLabel(id){const on=performance.now()<skipHint,t=on?(padNow?'A':'Space'):'Skip',e=$(id);if(e.textContent!==t)e.textContent=t;e.classList.toggle('nudge',on)}
function skipReplay(){if((reel||fiesta&&fiesta.age>.45)&&mode==='play')endGoal()}
const reelAt=(s,e)=>{for(const [a,b,r] of s.segs){const n=(b-a)/r;if(e<=n)return a+e*r;e-=n}return s.segs.at(-1)[1]}
function replayFrame(dt=.016){
 skipLabel('cutReplay')
 const q=reel,s=q.shots[q.i],f=clamp(q.e/s.len,0,1),t=reelAt(s,q.e);stageFrame(dt)
 let j=tape.findIndex(x=>x.t>=t);if(j<0)j=tape.length-1
 const a=tape[Math.max(0,j-1)],b=tape[j],k=clamp((t-a.t)/(b.t-a.t||1),0,1),num=(l,r)=>l+(r-l)*k
 const blend=(l,r)=>{if(!l||!r)return r;const o={...r};for(const n in r)if(typeof r[n]==='number'&&typeof l[n]==='number'&&!/^(k|j|dir|flip|duration|style|side)$/.test(n))o[n]=num(l[n],r[n]);return o}
 const save=[P,B,me,goal,fire,netPlay,clock,owner],dir=q.k?-1:1,L=q.k?left:right,inNet=c1((t-q.g)/.22)
 try{
  rolling=true
  P=b.list.map((r,i)=>{const l=a.list[i],o=blend(l,r);for(const n of ['bike','down','dive','slide','line','bump','ram','grab'])o[n]=blend(l[n],r[n]);return o})
  B=blend(a.ball,b.ball);me=P[b.player];fire=blend(a.fi,b.fi);netPlay=blend(a.net,b.net);if(netPlay)netPlay.hit=b.net.hit;goal=b.g;clock=t;owner=b.own>=0?P[b.own]:null
  const slam=netPlay?.hit?Math.exp(-7*(netPlay.age-netPlay.hit.t)):0,sh=5*slam*Math.sin(q.e*70)
  let cam
  if(s.cam==='side'){const x=mx(B.x,L-dir*70,.32+.3*f);cam={eye:[x-dir*mx(150,60,io3(f)),mx(70,44,io3(f)),mx(620,545,io3(f))],at:[mx(B.x,L-dir*60,.25),30,mx(B.y,252,.25)],fov:mx(36,27,io3(f)),span:620}}
  else if(s.cam==='ball'){const back=mx(92,62,io3(f)),z=B.z||9;let ex=B.x-q.dx*back,ey=B.y-q.dy*back;if((ex-(L+dir*4))*dir>0)ex=L+dir*4 // right in through the goal mouth
   cam={eye:[ex,mx(z+24,z+12,inNet)+sh*.4,ey+sh],at:[B.x+q.dx*70*(1-inNet)+dir*8*inNet,mx(z*.6+14,z,inNet),B.y+q.dy*70*(1-inNet)],fov:mx(50,56,io3(f)),span:420}}
  else cam={eye:[L+dir*mx(118,104,io3(f)),mx(20,34,io3(f))+sh,252+(q.gy-252)*.55+mx(34,-26,io3(f))],at:[mx(B.x,L-dir*70,.45),mx(34,30,f),mx(B.y,252,.35)],fov:mx(52,46,io3(f)),span:420}
  window.stage3?.begin(1,0,1,0);burn(P.map(p=>({p})))
  const st={...stageState(),hidePads:true,hideBall:false,hype:false,rush:s.cam==='ball'&&t<q.g?.9:0}
  window.renderSquad?.(C,{w:C.canvas.width,h:C.canvas.height,H,zoom:1.6,ca:1,sa:0,cs:1,sn:0,x:cam.at[0],y:cam.at[2],clock,stage:st,free:cam},P.map(p=>({p,live:true,look:{x:B.x,y:B.y},holding:owner===p&&!p.j,win:goal===p.k&&!p.down,mood:goal>=0&&goal!==p.k&&!p.j?-1:undefined,strikeAge:fire&&p===me&&goal<0?fire.age:null,cut:'reel'+partyN+'_'+q.i})))
  if(netPlay?.hit&&q.last<=q.g&&t>q.g){smp('boom',.55);smp('check',q.blast?.85:.4,{rate:.62});rumble(.5,160);if(q.blast&&s.cam!=='side')voice('flat')}
  q.last=t
 }finally{[P,B,me,goal,fire,netPlay,clock,owner]=save;rolling=false}
 const lay=$('gameFX'),tr=C.getTransform();if(lay.width!==C.canvas.width||lay.height!==C.canvas.height){lay.width=C.canvas.width;lay.height=C.canvas.height}
 lay.hidden=false;C=lay.getContext('2d');C.resetTransform();C.clearRect(0,0,lay.width,lay.height);C.setTransform(tr)
 rect(0,0,1200,16,'#051328');rect(0,H-16,1200,16,'#051328');rect(0,H-16,1200*(q.i+f)/q.shots.length,5,q.team.c)
 plate(24,64,150,40,'#e92d54',12);label('▶▶ REPLAY',99,91,21);const tx=s.tag+(q.shots.length>1?'   '+(q.i+1)+' / '+q.shots.length:'');C.font='700 20px Bahnschrift,"Arial Narrow",Arial';const w1=C.measureText(tx).width+36;plate(182,64,w1,40,'#0d1633ee',12);label(tx,182+w1/2,91,20,'#ffe08a')
 const nm=q.name.toUpperCase();C.font='700 24px Bahnschrift,"Arial Narrow",Arial';const w2=C.measureText(nm).width+40;plate(24,110,w2,42,q.team.c+'ee',12);label(nm,24+w2/2,139,24)
 const wp=q.e<.2?1-q.e/.2:s.len-q.e<.16?-(1-(s.len-q.e)/.16):0;if(wp){const x=wp>0?(1-wp)*1900-200:-1900+(1+wp)*0+(-wp)*1700;for(const [o,w,c] of [[0,1500,q.team.c],[1500,60,'#ffffff'],[-70,60,'#ffd23a']]){C.fillStyle=c;C.beginPath();C.moveTo(x+o,0);C.lineTo(x+o+w,0);C.lineTo(x+o+w-260,H);C.lineTo(x+o-260,H);C.fill()}}
 C=ctx
}

// ---------- Charlie's Legacy Trophy: every record is a gem, every legend is a new piece ----------
const GSTAT={g:['Ruby','#ff2447'],a:['Sapphire','#3f8bff'],s:['Emerald','#12e07e'],h:['Amethyst','#b95cff']},GCAT=['m','s','c'].flatMap(a=>['g','a','s','h'].map(b=>a+b))
const PIECE={lewa:'Five golden balls',kane:'The burst of blades',howard:'Eagle wings',ceni:'The keeper’s star',hurst:'Three stars',haaland:'Viking horns',dean:'Twin lions',messi:'The crown',bruno:'Golden handles',cech:'Lion claw feet',fontaine:'The ring of fire',arsenal:'Crossed swords',marta:'Seventeen jewels',sinclair:'The diamond collar',ballon:'Golden orbits',pele:'The emerald throne'}
data.legacy??={gems:{},legs:{},fresh:[]}
const LT=()=>data.legacy,charlieName=()=>T[0].p.concat(data.bench).find(p=>p.face===0)?.name.trim()||'Charlie'
const gemName=c=>c==='cg'?'Diamond':(c[0]==='c'?'Royal ':'')+GSTAT[c[1]][0],gemCol=c=>c==='cg'?'#d6f4ff':GSTAT[c[1]][1],pieces=()=>Object.keys(LT().gems).length+Object.keys(LT().legs).length,PIECES=GCAT.length+LEGENDS.length
const gemSVG=(c,cls='')=>'<svg class="gemS '+cls+'" style="--g:'+gemCol(c)+'" viewBox="0 0 60 60" aria-hidden=true><path d="M16 6H44L56 22 30 56 4 22Z" fill="var(--g)"/><path d="M16 6 22 22 4 22ZM44 6 38 22 56 22Z" fill="#fff" opacity=".38"/><path d="M16 6H44L38 22H22Z" fill="#fff" opacity=".62"/><path d="M22 22H38L30 56Z" fill="#fff" opacity=".2"/><path d="M4 22H22L30 56Z" fill="#000" opacity=".16"/></svg>'
{const c=CR();for(const k of GCAT){const r=c.book[k];if(r&&r.c===0&&r.y&&!LT().gems[k])LT().gems[k]={lv:1,v:r.v,n:r.n,y:r.y}}for(const id in c.legends)LT().legs[id]??={...c.legends[id]}} // whatever was already earned is on it from the start
let iconL='',iconU=''
const legacyImg=()=>{const k=JSON.stringify([LT().gems,LT().legs]);if(k!==iconL&&window.legacy3){const u=window.legacy3.icon(LT());if(u){iconL=k;iconU=u;if(window.stage3)window.stage3.trophyGeo.legacy=window.legacy3.geo(LT())}}return iconU||'data:,'}
function gemWon(cat,m,old){
 const l=LT(),g=l.gems[cat],waiting=l.fresh.find(f=>f.cat===cat)
 l.gems[cat]={lv:waiting?g.lv:(g?.lv||0)+1,v:m.v,n:m.n,y:CR().year};if(waiting)Object.assign(waiting,{v:m.v,n:m.n});else l.fresh.push({cat,lv:l.gems[cat].lv,v:m.v,n:m.n,was:old.v,by:old.n})
}
{const w=(f,g)=>g(f)
book=w(book,f=>(lines,...r)=>{const c=CR(),was={...c.book};f(lines,...r);for(const k in was){const a=was[k],b=c.book[k];if(a===b||b.c!==0)continue;if(isNews(k,a,b)||k[0]==='c'&&b.v>=(LT().gems[k]?.v||0)*1.25)gemWon(k,b,a)}}) // your own all-time record grows a size every 25%
gotLegend=w(gotLegend,f=>(g,n,h)=>{f(g,n,h);if(!LT().legs[g.id]){LT().legs[g.id]={n,y:CR().year};LT().fresh.push({leg:g.id,n})}})
// match records count in Quick Play and Last House Standing too
closeMatch=w(closeMatch,f=>()=>{if(fullTime&&!match.mp&&!inCareer()&&/^(quick|cup)$/.test(match.type)){const b=CR().book;for(const p of P)if(!p.k){const l=lineOf(p,0,(match.reg||score)[1]);for(const k of ['mg','ma','ms','mh']){const old=b[k],m=mark(k,null,l);if(m.v>old.v){b[k]=m;gemWon(k,m,old)}}}save()}f()})
afterMatch=w(afterMatch,f=>()=>{if(!LT().fresh.length||match.type==='career'||match.type==='cup'&&cupKey==='ct'){f();return}const m=match,s=score.slice(),t=P[5].team;home();gemShow(()=>{match=m;score=s;f()})})
careerScreen=w(careerScreen,f=>()=>{if(LT().fresh.length&&mode==='home'&&(!data.ct||!unseen(data.ct).length)){gemShow(()=>careerScreen());return}f();$('panel').querySelector('.teamBtns')?.insertAdjacentHTML('beforeend','<button class=shine onclick="trophyRoom(\'careerScreen()\')">💎 Trophy '+pieces()+'/'+PIECES+'</button>')})
cupMenu=w(cupMenu,f=>(...r)=>{f(...r);$('panel').querySelector('.cabTitle')?.insertAdjacentHTML('beforebegin',(window.trophyIcons&&(window.trophyIcons.legacy=legacyImg()),'<button class="legCard shine" style="--c:#ffd23a" onclick="trophyRoom(\'cupMenu()\')"><span class=legArt><i class=halo></i>'+cupImg('legacy')+'</span><span class=legTxt><small>The one that matters most</small><b>The Immortal</b><em>Break a record and a gem locks on. Match a real legend and it grows a whole new piece.</em><span class=legGems>'+GCAT.map(k=>gemSVG(k,LT().gems[k]?'on':'')).join('')+'</span><span class=legBar><s style="width:'+Math.max(2,pieces()/PIECES*100)+'%"></s></span><strong>'+pieces()+' of '+PIECES+' pieces <u>Open it ▶</u></strong></span></button>'))})
startMatch=w(startMatch,f=>(...r)=>{f(...r);if(mode==='play'&&match.type==='career'&&pieces()){legacyImg();stageMore={...stageMore,stand:{x:450,y:topY-46},trophy:{id:'legacy',at:[450,23,topY-46],ry:.3,s:1.2}}}})
}
function gemShow(done){ // one new piece at a time: it flies in, locks on, everybody goes wild
 const l=LT(),f=l.fresh[0];if(!f||!window.legacy3){l.fresh=[];save();done();return}
 gemShow.done=done;const leg=f.leg&&LEGENDS.find(g=>g.id===f.leg),up=!leg&&f.lv>1,title=leg?PIECE[f.leg]:up?gemName(f.cat)+' · size '+Math.min(5,f.lv):gemName(f.cat),c=leg?'#ffd23a':gemCol(f.cat)
 panel('The Immortal','<div class=gemStage id=gemStage style="--g:'+c+'"><i class=gemRays></i></div><div class=gemTxt id=gemTxt style="--g:'+c+'"><small>'+(leg?'A legend’s piece':up?'The gem grows':'New gem')+'</small><h2>'+title+'</h2><p><b>'+esc(f.n)+'</b> '+(leg?'matched <b>'+esc(leg.who)+'</b>. '+leg.goal+'.':'has the record for most '+CATS[f.cat[1]]+' '+SPAN[f.cat[0]]+': <strong>'+f.v+'</strong> <em>(was '+f.was+', '+esc(f.by)+')</em>')+'</p><button class="hot shine" onclick="gemNext()">'+(l.fresh.length>1?'Next piece ▶ <small>'+(l.fresh.length-1)+' more</small>':'Keep it shining ▶')+'</button><span class=gemN>'+pieces()+' of '+PIECES+' pieces</span></div>','gemNext(true)','Skip ×');$('panel').classList.add('cupPanel','cupStage','gemPanel')
 const others=l.fresh.slice(1),st={gems:{...l.gems},legs:{...l.legs}};for(const o of others)if(o.leg)delete st.legs[o.leg];else if(o.lv>1)st.gems[o.cat]={...st.gems[o.cat],lv:o.lv-1};else delete st.gems[o.cat]
 layer('sine',220,980,1.7,.10);const run=gemShow.run=(gemShow.run||0)+1
 window.legacy3.show($('gemStage'),st,{key:f.leg||f.cat,lv:f.lv||1,old:up?f.lv-1:0},()=>{if(run!==gemShow.run||!$('gemStage'))return
  $('panel').classList.add('landed');smp('boom',.9);smp('crush',.5);smp('roar',.8,{wait:.1});[880,1320,1760].forEach((q,i)=>setTimeout(()=>sound(q,.16),i*90));rumble(.9,260)
  hush();micEnd=0;micQueue=[];const all=pieces()===PIECES&&l.fresh.length===1;voice(all?'gemdone':leg?'gemleg':up?'gemup':f.cat==='cg'?'gemdia':'newgem',true)
  const who_=f.n.trim()===charlieName()?0:3,say=who_===0&&Math.random()<.7?0:3;setTimeout(()=>{if(run===gemShow.run&&$('gemStage')&&has('p'+say+'_gem')){const q=sayClip('p'+say+'_gem');if(q)$('gemTxt').insertAdjacentHTML('beforeend','<q class=gemQ>'+esc(q.text)+' <i>'+(say?'Dad':esc(charlieName()))+'</i></q>')}},3400)})
}
function gemNext(all){const l=LT();if(all)l.fresh=[];else l.fresh.shift();save();gemShow.run++;hush();if(l.fresh.length)gemShow(gemShow.done);else{const d=gemShow.done;gemShow.done=null;d?.()}}
function trophyRoom(back='home()'){
 const l=LT(),c=CR();unlock()
 panel('The Immortal','<div class=tRoom><div class=gemStage id=gemStage style="--g:#ffd23a"><i class=gemRays></i><small class=spinTip>Drag to spin</small></div><div class=tList><p><b>'+pieces()+' of '+PIECES+' pieces</b><u><s style="width:'+pieces()/PIECES*100+'%"></s></u>Break a league record and a gem goes on. Break it again and the gem grows. Match a real legend and a whole new piece locks on.</p>'+
  [['m','One match'],['s','One season'],['c','All time']].map(([a,t])=>'<h3>'+t+'</h3><div class=slots>'+['g','a','s','h'].map(b=>{const k=a+b,g=l.gems[k],r=c.book[k];return '<div class="slot'+(g?' got':'')+'" style="--g:'+gemCol(k)+'">'+gemSVG(k)+'<span><b>'+(g?gemName(k)+(g.lv>1?' ×'+g.lv:''):CATS[b].replace(/^./,x=>x.toUpperCase()))+'</b><small>'+(g?g.v+' '+CATS[b]+' · '+esc(g.n):'Beat '+r.v+' ('+esc(r.n)+')')+'</small></span></div>'}).join('')+'</div>').join('')+
  '<h3>Legend pieces</h3><div class="slots legsL">'+LEGENDS.map(g=>'<div class="slot'+(l.legs[g.id]?' got':'')+'" style="--g:#ffd23a"><i>'+(l.legs[g.id]?'★':'☆')+'</i><span><b>'+PIECE[g.id]+'</b><small>'+(l.legs[g.id]?esc(l.legs[g.id].n)+' matched '+esc(g.who):g.goal)+'</small></span></div>').join('')+'</div></div></div>',back,'← Back');$('panel').classList.add('cupPanel','cupStage','roomPanel')
 window.legacy3?.show($('gemStage'),l)
}

// ---------- through pass (Y): over the first teammate in the lane, into the path of the second ----------
const THRU=1.34 // how much faster than a normal pass
function lane(p,x,y){ // teammates in the direction you aim, nearest first
 return P.filter(q=>q!==p&&q.k===p.k&&q.j&&q.stun<=0&&!q.down).map(q=>{const dx=q.x-p.x,dy=q.y-p.y;return {q,along:dx*x+dy*y,off:Math.abs(dx*y-dy*x)}}).filter(e=>e.along>34&&e.off<Math.max(58,e.along*.47)).sort((a,b)=>a.along-b.along)
}
function throughPlan(p,x,y){
 const L=lane(p,x,y),skip=L[1]?L[0].q:null,to=(L[1]||L[0])?.q||null,v=q=>{ // meet the runner: ball and player arrive together
  let gx=(to?q.x-p.x:x),gy=(to?q.y-p.y:y),d=Math.hypot(gx,gy)||1;gx/=d;gy/=d
  let rx=gx*.75+(q.moving?q.fx*.55:0)+q.dir*.3,ry=gy*.75+(q.moving?q.fy*.55:0),m=Math.hypot(rx,ry)||1;rx/=m;ry/=m
  let X=q.x,Y=q.y;for(let i=0;i<5;i++){const D=Math.hypot(X-p.x,Y-p.y),sp=Math.max(540,Math.min(1290,535+.45*D))*1.25*powerOf(p)*THRU,T=D/(sp*.94),run=clamp(300*T+34,60,250);X=clamp(q.x+rx*run,left+34,right-34);Y=clamp(q.y+ry*run,topY+30,bottom-30)}
  return {x:X,y:Y}}
 if(to)return {to,skip,spot:v(to)}
 const spot={x:clamp(p.x+x*520,left+34,right-34),y:clamp(p.y+y*520,topY+30,bottom-30)},f=field(p.k).filter(q=>q!==p) // nobody there at all: open space, whoever is closest goes
 return {to:f.length?nearest(f,spot):null,skip:null,spot}
}
function throughPass(){
 if(mode!=='play'||fireDrill>=0||freeze>0||fire||showTime||flight||shooter||owner!==me||me.stun>0)return false
 const p=me;let [x,y]=direction(),m=Math.hypot(x,y);if(m<.2){x=p.fx||p.dir;y=p.fy||0;m=Math.hypot(x,y)||1}x/=m;y/=m
 const {to,skip,spot}=throughPlan(p,x,y);if(!to)return false
 stopPass();kick(p,spot,540,false);B.vx*=THRU;B.vy*=THRU;B.vz=30;B.thru={to,skip,at:clock,x:spot.x,y:spot.y};me=taken(to)?p:to
 smp('thru',1);layer('sawtooth',320,1500,.09,.24);layer('noise',900,5200,.22,.34,.02);rumble(.4,90);wave(p.x,p.y,120,'#4fe6ff',.5,1.3);puff(p.x,p.y,8,18,'#dfe8c4',{o:.3})
 hint(skip?'THROUGH BALL TO '+to.p.name.toUpperCase()+'!':'INTO SPACE!');return true
}
const thruSkips=p=>!!B.thru&&B.thru.skip===p&&clock-B.thru.at<3
function thruRun(p){ // hands off the stick: the receiver runs onto it
 const t=B.thru;if(!t||t.to!==p||owner||clock-t.at>3)return null
 const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy),bx=B.x-p.x,by=B.y-p.y,b=Math.hypot(bx,by)||1
 const past=(t.x-B.x)*B.vx+(t.y-B.y)*B.vy<0;return past||d<12?b<9?[0,0]:[bx/b,by/b]:[dx/d,dy/d]}

// ---------- Last Boot Blitz: the arcade shootout for a match that has to have a winner ----------
let bz=null
const BZ={d:320,aim:5,stems:['bzDrums','bzBass','bzSynth','bzGuitar','bzLead']}
const bzNow=()=>bz.seq[bz.i],bzR=()=>right,bzRnd=()=>rand()*2-1
const bzInside=(y,z)=>Math.abs(y-252)<GW-7&&z<GOALTOP-7
function startBlitz(){
 stopPass();cancelShot();clearInput();clearFilm();fire=flight=netPlay=null;goal=-1;freeze=0;owner=null;sparks=[];waves=[];puffs=[];fireworks=[];micQueue=[];chatQ=[];$('call').textContent='';$('quest').hidden=$('milestone').hidden=$('recBan').hidden=$('chat').hidden=true;$('camera').hidden=$('skip').hidden=true;flyLayer.replaceChildren()
 const line=k=>{const L=P.filter(p=>p.k===k),star=k?L.find(p=>p.j===capJ(match.foe)%100):L.find(p=>p.p.face===0);const s=star||L.at(-1);return [...L.filter(p=>p!==s),s]} // the star takes the last one
 const team=[line(0),line(1)],n=Math.max(team[0].length,team[1].length),seq=[]
 for(let i=0;i<n;i++)for(const k of [0,1])seq.push({k,p:team[k][(i+team[k].length*n-n)%team[k].length],round:i,gold:i===n-1})
 bz={seq,team,n,i:0,pts:[0,0],run:[0,0],log:[[],[]],sd:0,phase:'intro',t:0,shake:0,flash:0,slow:1,ky:252,dive:null,charge:0,hold:false,big:null,cut:0}
 for(const s of seq)window.portrait?.(s.p.p,s.p.team,s.p.j)
 mode='blitz';hush();voice('blitz',true);bzMusic();smp('boom',1);board();$('pad').hidden=false;$('pause').hidden=false;$('help').textContent='';$('shoot').textContent='Shoot';$('call').style.top=''
}
function bzLast(){return !bz.sd&&bz.i===bz.seq.length-1||bz.sd&&bz.i%2===1}
function bzTurn(){
 const s=bzNow(),r=Math.min(12,s.round);bz.phase='splash';bz.t=0;bz.cut++;bz.ky=252;bz.dive=null;bz.charge=0;bz.hold=false;bz.left=BZ.aim;bz.res=null;bz.big=null;bz.slow=1;netPlay=null;goal=-1;bz.by=252;bz.bz=62;bz.seed=rand()*6
 const size=s.sd?Math.max(11,18-r*.5):27-r*.8,A=[[-GW+34,GOALTOP-28],[GW-34,GOALTOP-28],[-GW+32,32],[GW-32,32],[0,GOALTOP-24]].sort(()=>rand()-.5)
 bz.targets=A.slice(0,s.sd?1:r<2?3:2).map(([y,z],i)=>({y:252+y,z,r:size,m:r>=2&&!s.sd?14:0,q:i*2+rand()*3}))
 if(s.k){const D=match.diff??1,t=bz.targets[Math.floor(rand()*bz.targets.length)],go=rand()<.22+.1*D;let y=go?t.y+bzRnd()*20:252+(rand()<.5?-1:1)*(38+rand()*80),z=go?t.z+bzRnd()*16:16+rand()*88;if(rand()<[.2,.11,.07,.04][D]){y=252+Math.sign(y-252)*(GW+14+rand()*40);z+=rand()*30}
  bz.cpu={y,z,at:1.5+rand()*1.9,fake:rand()<[0,.08,.18,.28][D]}}
 const nm=Object.keys(takes).find(k=>k.startsWith('mic')&&SAY.names.includes(k.slice(3))&&k.slice(3).toLowerCase()===s.p.p.name.trim().toLowerCase())
 hush();if(s.gold&&s.k===0)voice('bzgold',true);else if(nm)voice(nm,true);smp('check',.5);layer('noise',400,3800,.2,.22);bzMix()
}
function bzFire(pow){
 const s=bzNow(),lit=bz.run[s.k]>=2;let y,z,T
 if(s.k){y=bz.cpu.y;z=bz.cpu.z;T=[.86,.74,.65,.58][match.diff??1]*(lit?.88:1)}
 else{[y,z]=bzAim();const over=Math.max(0,pow-.86)/.14;y+=bzRnd()*(7+over*165);z+=bzRnd()*6+over*(18+rand()*105);z=Math.max(9,z);T=mx(.68,.38,Math.min(1,pow/.86))*(lit?.84:1)}
 bz.shot={y,z,T,t:0,pow,lit,over:pow>.86};bz.phase='wind';bz.t=0
}
function bzPlanKeeper(){ // the other goalie reads the shot, or guesses wrong. Quicker every round
 const s=bzNow(),q=bz.shot,g=P[5],r=Math.min(9,s.round),D=match.diff??1,skill=clamp((.50+.05*r+[-.24,0,.1,.18][D])*goalieOf(),.12,.93),reads=rand()<skill,V=(225+30*r)*Math.min(1.1,goalieOf()),react=mx(.18,.09,skill)
 const want=reads?q.y:252-(q.y-252)*(.3+rand()*.7),go=clamp(want-bz.ky,-1,1)*Math.min(Math.abs(want-bz.ky),108,Math.max(0,V*(q.T-react)))
 bz.dive={from:bz.ky,to:bz.ky+go,at:react,len:Math.max(.16,q.T-react),h:q.z>72?1:q.z<30?-.5:0,age:0};const reach=31-Math.max(0,q.z-90)*.5,gap=Math.abs(bz.ky+go-q.y)
 q.saved=bzInside(q.y,q.z)&&gap<reach;q.close=bzInside(q.y,q.z)&&Math.abs(gap-reach)<26||!bzInside(q.y,q.z)&&Math.abs(q.y-252)<GW+16&&q.z<GOALTOP+16
}
const bzDiveY=()=>{const d=bz.dive;return d?d.from+(d.to-d.from)*outq(clamp((d.age-(d.at||0))/d.len,0,1)):bz.ky}
function bzDive(){ // your goalie: the stick picks the side, the timing is yours
 if(!bz||!bzNow().k||!['aim','wind','fly'].includes(bz.phase)||bz.dive||bz.stuck>0)return
 const [x,y]=bzStick(),s=Math.abs(x)>.25?Math.sign(x):0;bz.dive={from:bz.ky,to:clamp(bz.ky+s*102,252-GW+10,252+GW-10),at:0,len:.24,h:y<-.3?1:y>.3?-.5:0,side:s,age:0,mine:true};smp('slide',.5);layer('noise',500,2400,.16,.2);rumble(.3,80)
}
const bzCovers=(y,z)=>{const d=bz.dive,k=bzDiveY();if(!d)return Math.abs(k-y)<27&&z<92;if(d.age>.66)return false;return Math.abs(k-y)<(d.side?35:30)&&(d.h>0?z>34:d.h<0?z<62:z<98)}
function bzStick(){return [clamp((axes[0]||0)+joy[0]+ +!!(keys.KeyD||keys.ArrowRight)- +!!(keys.KeyA||keys.ArrowLeft),-1,1),clamp((axes[1]||0)+joy[1]+ +!!(keys.KeyS||keys.ArrowDown)- +!!(keys.KeyW||keys.ArrowUp),-1,1)]}
function bzAim(){ // the crosshair never sits still; holding the shot steadies it
 const s=bzNow(),t=clock*(1.5+.13*Math.min(6,s.round))+bz.seed;let a=bz.hold?17:46,b=bz.hold?9:25
 if(s.k){const u=io3((bz.t-bz.cpu.at+.62)/.5),y=bz.cpu.fake?504-bz.cpu.y:bz.cpu.y;return [mx(252+Math.sin(t*1.5)*88,clamp(y,252-GW+8,252+GW-8),u),mx(62+Math.sin(t*2.3)*34,Math.min(bz.cpu.z,GOALTOP-8),u)]}
 bz.amp??=a;return [bz.by+Math.sin(t*1.35)*bz.amp,Math.max(10,bz.bz+Math.sin(t*2.1+1)*bz.amp*.52)]
}
function bzPress(){
 if(!bz)return;if(bz.phase==='intro'){if(bz.t>1.2)bz.t=99;return}if(bz.phase==='over'){if(bz.t>1)bz.t=99;return}
 if(bz.phase==='splash'&&bz.t>.4)bz.t=99
 if(bzNow().k){bzDive();return}
 if(bz.phase==='aim'&&!bz.hold){bz.hold=true;bz.charge=0}
}
function bzRelease(){if(bz&&bz.phase==='aim'&&bz.hold&&!bzNow().k){bz.hold=false;bzFire(bz.charge)}}
function bzScore(kind){ // goal, target, save, wide, post
 const s=bzNow(),q=bz.shot,k=s.k,n=(kind==='target'?2:kind==='goal'?1:0)*(s.gold?2:1);bz.pts[k]+=n;bz.run[k]=n?bz.run[k]+1:0;bz.log[k].push({n,gold:s.gold,kind});bz.phase='result';bz.t=0;bz.res=kind
 const mine=k===0,good=mine===!!n;bz.big={goal:'GOAL!',target:'BULLSEYE!',save:'SAVED!',wide:'WIDE!',post:'OFF THE POST!'}[kind];bz.sub=n?'+'+n+(s.gold?'  GOLDEN BALL':''):'';bz.shake=n?1:kind==='save'?.8:.4;bz.flash=n?.9:.4
 bzMix(true);hush();const c=s.p.team.c
 if(n){smp('boom',1);smp('roar',mine?1:.4);cue('stGoal',mine?.7:.3);voice(kind==='target'?'bzbull':'goal',true);if(!mine)smp('groan',.7);rumble(1,320);wave(bzR(),q.y,260,c,1,1.4);for(let i=0;i<(kind==='target'||bz.run[k]>2?5:2);i++)firework(bzR()+120+i*60,252+(i-2)*170,360+rand()*120,220,[c,'#ffd23a','#ffffff'][i%3],'#ffffff',.05+i*.12,1.7);goal=k?1:0}
 else if(kind==='save'){smp('crush',.8);smp('check',.8);smp(mine?'ooh':'roar',.9);voice('bzsave',true);rumble(.9,220);for(let i=0;i<6;i++)puff(bzR()-14,q.y+(i-2.5)*7,8,16,'#dfe8c4',{vx:-60,vy:(i-2.5)*22,o:.4});wave(bzR()-10,q.y,150,'#4fe6ff',.6,1.3)}
 else{fx('post');smp(mine?'groan':'roar',.6);voice(kind==='wide'?'bzwide':'post',true);rumble(.4,120)}
 if(bz.run[k]===2)setTimeout(()=>{if(bz&&bz.phase==='result')fx('fire')},260)
}
function bzNext(){
 bz.i++;const even=bz.i%2===0,done=bz.i>=bz.seq.length
 if(done){
  if(bz.pts[0]!==bz.pts[1]){bzOver();return}
  bz.sd++;const r=bz.n+bz.sd-1;for(const k of [0,1]){const t=bz.team[k];bz.seq.push({k,p:t.at(-1-(bz.sd-1)%t.length),round:r,sd:true})} // stars first
  bz.phase='sudden';bz.t=0;hush();voice('bzsd',true);smp('boom',1);bz.big=null;bzMix();return
 }
 bzTurn()
}
function bzOver(){bz.phase='over';bz.t=0;bz.won=bz.pts[0]>bz.pts[1]?0:1;bz.big=null;goal=-1;netPlay=null;hush();voice('bzover',true);smp('roar',bz.won?.4:1);smp('boom',1);bzMix(true)}
function bzFinish(){ // the shootout adds one goal to the winner, the way a golden goal did, so every bracket reads the right winner
 match.reg=score.slice();match.blitz={pts:bz.pts.slice(),sudden:bz.sd};score[bz.won]++;match.wentGolden=true;bzQuiet();bz=null;stageMore={};goal=-1;netPlay=null;mode='play';board();fullWhistle()
}
function bzStep(dt){
 bz.shake=Math.max(0,bz.shake-dt*1.7);bz.flash=Math.max(0,bz.flash-dt*3);bz.stuck=Math.max(0,(bz.stuck||0)-dt)
 const s=bzNow(),ph=bz.phase
 if(ph==='fly'||ph==='wind'){const c=ph==='fly'&&bz.shot.t/bz.shot.T>.55&&bz.shot.close;bz.slow+=((c?.3:1)-bz.slow)*Math.min(1,dt*22)}else bz.slow=1
 const d=dt*bz.slow;bz.t+=d
 if(bz.dive){bz.dive.age+=d;if(bz.dive.mine&&bz.dive.age>.98){bz.ky=bzDiveY();bz.dive=null;bz.stuck=.12}}
 if(ph==='intro'){const was=bz.t-d;for(const c of [1.05,1.45])if(was<c&&bz.t>=c){smp('check',.9,{rate:.6});layer('sine',90,40,.5,.3)}if(was<2&&bz.t>=2){smp('boom',1);smp('crush',.8);bz.shake=1.2;bz.flash=.8}if(bz.t>5.6)bzTurn();return}
 if(ph==='splash'){if(bz.t>1.55){bz.phase='aim';bz.t=0;bz.amp=46;if(bzLast())voice('bzlast',true)}return}
 if(ph==='sudden'){if(bz.t>2.2)bzTurn();return}
 if(ph==='over'){if(bz.won===0&&rand()<dt*3)firework(bzR()+60+rand()*160,252+bzRnd()*500,340+rand()*200,240,[P[0].team.c,'#ffd23a','#ffffff'][Math.floor(rand()*3)],'#ffffff',0,1.8);if(bz.t>4.2)bzFinish();return}
 if(s.k&&(ph==='aim'||ph==='wind'||ph==='fly')&&!bz.dive&&!bz.stuck){const v=bzStick()[0]*(190+9*Math.min(9,s.round));bz.kv=v;bz.ky=clamp(bz.ky+v*d,252-GW+22,252+GW-22)}
 if(ph==='aim'){
  if(!s.k){
   const [x,y]=bzStick();bz.by=clamp(bz.by+x*265*d,252-GW-6,252+GW+6);bz.bz=clamp(bz.bz-y*175*d,14,GOALTOP+4);bz.amp+=((bz.hold?17:46)-bz.amp)*Math.min(1,d*5)
   const r=Math.min(9,s.round),w=1.25+.2*r,o=bz.ky;bz.ky=252+Math.sin(bz.t*w+bz.seed)*66;bz.kv=(bz.ky-o)/Math.max(d,1e-4) // the goalie slides, faster each round
   if(bz.hold)bz.charge=Math.min(1,bz.charge+d/(bz.charge<.6?1.05:1.35))
   const was=Math.ceil(bz.left);bz.left=Math.max(0,bz.left-d);if(Math.ceil(bz.left)<was&&bz.left>0&&was<=4)sound(was<3?1150:820,.08)
   if(bz.left<=0){bz.hold=false;bzFire(Math.max(.34,bz.charge))}
  }else{bz.left=Math.max(0,bz.left-d);if(bz.t>=bz.cpu.at||bz.left<=0)bzFire(.7)}
  return
 }
 if(ph==='wind'){if(bz.t>=.24){bz.phase='fly';bz.t=0;fx('kick');smp('thru',.7,{rate:.9});if(bz.shot.lit)fx('fire');rumble(.5,90);if(!s.k)bzPlanKeeper();else bz.shot.close=Math.abs(bz.shot.y-252)<GW+14&&bz.shot.z<GOALTOP+14&&Math.abs(bzDiveY()-bz.shot.y)<120}return}
 if(ph==='fly'){
  const q=bz.shot;q.t+=d;if(q.t<q.T)return
  const on=bzInside(q.y,q.z),post=!on&&Math.abs(q.y-252)<GW+7&&q.z<GOALTOP+7,saved=on&&(s.k?bzCovers(q.y,q.z):q.saved),hit=on&&!saved&&bz.targets.some(t=>{const [y,z]=bzTarget(t);return Math.hypot(q.y-y,q.z-z)<t.r+5})
  B={x:bzR(),y:q.y,z:q.z,vx:620,vy:(q.y-252)*.5,vz:(q.z-20)*.6};if(on&&!saved){const o=fire;fire=null;startNet(0);fire=o;$('call').style.top=''}
  bz.off={x:bzR(),y:q.y,z:q.z,vx:saved||post?-190:520,vy:saved?(q.y-252>0?1:-1)*150:(q.y-252)*1.2,vz:saved?130:post?90:60};bzScore(saved?'save':on?hit?'target':'goal':post?'post':'wide');return
 }
 if(ph==='result'){
  if(netPlay)netStep(Math.min(.05,d));else{const o=bz.off;o.vz-=330*d;o.x+=o.vx*d;o.y+=o.vy*d;o.z+=o.vz*d;if(o.z<9){o.z=9;o.vz=Math.abs(o.vz)*.45;o.vx*=.7}}
  if(bz.t>2.05)bzNext()
 }
}
const bzTarget=t=>[t.y+Math.sin(clock*1.7+t.q)*t.m,t.z+Math.cos(clock*1.3+t.q)*t.m*.4]
// ---- what you see ----
function bzCam(){
 const R=bzR(),u=bz.phase==='intro'?io3((bz.t-1.6)/3):1,sh=bz.shake*bz.shake*9,f=bz.phase==='fly'?io3(bz.shot.t/bz.shot.T):bz.phase==='result'?1:0,sx=Math.sin(clock*91)*sh,sy=Math.cos(clock*77)*sh
 if(bz.phase==='over'){const a=mx(-.4,.35,io3(bz.t/4));return {eye:[R-210+Math.sin(a)*150,46,252+Math.cos(a)*165],at:[R-210,44,252],fov:36,span:420}}
 return {eye:[mx(R-800,R-BZ.d-215,u)+f*50,mx(200,50,u)+sy,mx(252,304,u)+f*10+sx],at:[R,mx(40,56,u)+sy*.5,252+sx*.5],fov:mx(46,29,u)-f*2,span:520}
}
function bzProj(cam){
 const n=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
 const f=n(cam.at.map((a,i)=>a-cam.eye[i])),r=n(x(f,[0,1,0])),u=x(r,f),s=H/2/Math.tan(cam.fov*Math.PI/360)
 return {to:(X,h,Y)=>{const d=[X-cam.eye[0],h-cam.eye[1],Y-cam.eye[2]],z=Math.max(1,dot(d,f));return [600+dot(d,r)*s/z,H/2-dot(d,u)*s/z,s/z]},
  hit:(px,py)=>{const a=(px-600)/s,b=(H/2-py)/s,d=f.map((v,i)=>v+r[i]*a+u[i]*b),t=(bzR()-cam.eye[0])/d[0];return [cam.eye[2]+d[2]*t,cam.eye[1]+d[1]*t]}}
}
function blitzFrame(dt){
 dt=Math.min(.05,dt);stageFrame(dt);bzStep(dt);if(!bz)return
 const R=bzR(),s=bzNow()||bz.seq.at(-1),ph=bz.phase,cam=bzCam(),pr=bz.pr=bzProj(cam),lit=bz.run[s.k]>=2,col=s.gold?['#ffb000','#fff3a0']:['#ff2206','#ffbe48'],over=ph==='over'
 let ball=null,heat=null
 if(['splash','aim','wind'].includes(ph))ball=[R-BZ.d,252,9]
 else if(ph==='fly'){const q=bz.shot,u=q.t/q.T;ball=[mx(R-BZ.d,R,u),mx(252,q.y,u),mx(9,q.z,u)+Math.sin(u*Math.PI)*13]}
 else if(ph==='result')ball=netPlay?[B.x,B.y,B.z]:[bz.off.x,bz.off.y,bz.off.z]
 if(ball&&(lit||s.gold)&&(ph!=='result'||bz.t<.4)){const q=bz.shot,fl=ph==='fly',d=fl?Math.hypot(BZ.d,q.y-252):1;heat={o:ph==='result'?1-bz.t/.4:fl?1:.6,len:fl?lit?230:120:0,dx:fl?BZ.d/d:1,dy:fl?(q.y-252)/d:0,dz:fl?(q.z-9)/d:0,size:fl?1.35:.8,a:col[0],b:col[1]}}
 // players
 const cast=[];let gone=false
 if(!over){
  const shooter_=s.p,keep=P[s.k?0:5],age=ph==='wind'?.46+bz.t:ph==='fly'?.70+bz.shot.t:ph==='result'?null:null
  if(ph!=='intro'&&ph!=='sudden')cast.push({p:{...calm(shooter_,R-BZ.d-13,ph==='aim'||ph==='splash'?241:243,1,.05),dir:1},pace:0,mood:ph==='result'?bz.res==='goal'||bz.res==='target'?1:-1:0,win:ph==='result'&&(bz.res==='goal'||bz.res==='target'),dance:2,strikeAge:age,live:false})
  const d=bz.dive,y=bzDiveY(),kp=calm(keep,R-15,y,-1,0);Object.assign(kp,{dir:-1,j:0,moving:Math.abs(bz.kv||0)>25&&!d,run:keep.run=(keep.run||0)+dt*Math.abs(bz.kv||0)*.05})
  if(d&&d.age>(d.at||0)){const side=Math.sign(d.to-d.from)||1;kp.dive={age:Math.min(.8,(d.age-(d.at||0))*(d.mine?.85:1)),side,h:d.h>0?.8:d.h<0?-.8:0}}
  if(ph!=='intro'||bz.t>1)cast.push({p:kp,live:true,look:ball?{x:ball[0],y:ball[1]}:{x:R-300,y:252},win:ph==='result'&&bz.res!=='goal'&&bz.res!=='target'&&!d,mood:0})
 }else bz.team[bz.won].forEach((p,i)=>cast.push({p:calm(p,R-210+[-70,-36,36,70,0][i],244+[6,-14,-14,6,22][i],[.1,.05,-.05,-.1,0][i],1),win:true,mood:0,pace:0,dance:[1,4,2,1,5][i]}))
 window.stage3?.begin(1,0,1,0);burn(cast)
 if(ph==='fly'){const q=bz.shot,L=[];for(let i=0;i<9;i++){const u=Math.max(0,q.t/q.T-i*.045);L.push([mx(R-BZ.d,R,u),mx(252,q.y,u),mx(9,q.z,u)+Math.sin(u*Math.PI)*13])}for(let i=1;i<L.length;i++)window.stage3.path([L[i-1],L[i]],lit?'#ffb040aa':'#bff3ffaa',(9-i)*1.6)}
 if(s.gold&&ball&&!over)window.stage3?.flame(ball[0],ball[1],'#ffa800','#fff0a0',46,56,.5)
 const dark=ph==='intro'?bz.t<.12?0:bz.t<.5?.98:.9:ph==='sudden'?.95:over?.4:.74,g=pr.to(R,58,252),h2=pr.to(R-BZ.d,28,252),on=ph!=='intro'||bz.t>1.05,on2=ph!=='intro'||bz.t>1.45
 if(ball)B={...B,x:ball[0],y:ball[1],z:ball[2]}
 const st={...stageState(),hidePads:true,hideBall:!ball,hype:ph==='result'&&!!bz.pts,rush:ph==='fly'?1.1:0,heat,netPlay,ola:over&&!bz.won?1:0,dim:{d:dark,a:[g[0]/1200,1-g[1]/H,on?.30:0],b:[h2[0]/1200,1-h2[1]/H,on2&&!over?.2:over?.42:0]}}
 window.renderSquad?.(C,{w:C.canvas.width,h:C.canvas.height,H,zoom:1.4,ca:1,sa:0,cs:1,sn:0,x:cam.at[0],y:cam.at[2],clock,stage:st,free:cam},cast.map(q=>({...q,cut:'bz'+bz.cut+(over?'o':'')})))
 const lay=$('gameFX'),tr=C.getTransform();if(lay.width!==C.canvas.width||lay.height!==C.canvas.height){lay.width=C.canvas.width;lay.height=C.canvas.height}
 lay.hidden=false;C=lay.getContext('2d');C.resetTransform();C.clearRect(0,0,lay.width,lay.height);C.setTransform(tr);bzHud(pr,s);C=ctx
}
const slam=(t,x,y,n,c,u,w=1080)=>{const z=mx(3.2,1,outq(u*4.4));C.save();C.globalAlpha=c1(u*7);C.translate(x,y);C.scale(z,z);C.rotate(-.035);fitText(t,0,0,n,c,'center',w);C.restore()}
function bzHud(pr,s){
 const ph=bz.phase,t=bz.t,R=bzR(),top=bz.top??=Math.max(12,($('pause').getBoundingClientRect().bottom-$('arena').getBoundingClientRect().top)/Math.max(1,$('arena').clientWidth)*1200+8)
 if(bz.flash>0){C.fillStyle='rgba(255,255,255,'+bz.flash*.6+')';C.fillRect(0,0,1200,H)}
 if(ph==='intro'){
  for(const [at,x] of [[1.05,.35],[1.45,.65]])if(t>at){const g=pr.to(R,20,252+(x-.5)*180),a=.20*c1((t-at)*6),q=C.createLinearGradient(1200*x,0,g[0],g[1]);q.addColorStop(0,'rgba(230,245,255,'+a*2+')');q.addColorStop(1,'rgba(230,245,255,'+a*.35+')');C.fillStyle=q;C.beginPath();C.moveTo(1200*x-14,-10);C.lineTo(1200*x+14,-10);C.lineTo(g[0]+130,g[1]+30);C.lineTo(g[0]-130,g[1]+30);C.fill()}
  if(t>2){slam('LAST BOOT BLITZ',600,H*.46,138,'#ffd23a',t-2);if(t>2.6)fitText('EVERYBODY SHOOTS ONCE  ·  GOAL 1  ·  TARGET 2  ·  GOLDEN BALL ×2',600,H*.46+58,29,'#ffffff')}
  if(t>3.4)fitText(finePointer?'STEER THE CROSSHAIR   ·   HOLD '+(padNow?'B':'SPACE OR CLICK')+' FOR POWER   ·   LET GO TO SHOOT':'STEER WITH THE STICK   ·   HOLD SHOOT FOR POWER   ·   LET GO',600,H-46,23,'#d8ff3a');return
 }
 if(bz.targets&&['splash','aim','wind','fly'].includes(ph))for(const t of bz.targets){const [y,z]=bzTarget(t),[X,Y,k]=pr.to(R-3,z,y),r=t.r*k*(1+.05*Math.sin(clock*7+t.q)),g=C.createRadialGradient(X,Y,r*.2,X,Y,r*1.55);g.addColorStop(0,'rgba(255,60,220,.10)');g.addColorStop(.62,'rgba(255,60,220,.42)');g.addColorStop(1,'rgba(255,60,220,0)');C.fillStyle=g;C.beginPath();C.arc(X,Y,r*1.55,0,7);C.fill()
  for(const [q,c,w] of [[1,'#ff4fdc',5.5],[.64,'#ffffff',4],[.3,'#ffe14a',5]]){C.strokeStyle=c;C.lineWidth=w;C.beginPath();C.arc(X,Y,r*q,0,7);C.stroke()}introText('2',X,Y-r-7,21,'#ff9aec','center')}
 // scoreboard
 const n=bz.n,cell=26,w=250+n*cell
 for(const k of [0,1]){const T=P[k*5].team,x=k?1200-w-18:18,on=s.k===k&&ph!=='over',pop=ph==='result'&&s.k===k?Math.max(0,1-t*2.4):0
  plate(x,top,w,56,on?'#0b1c3cf2':'#071226c8',16);C.fillStyle=T.c;C.beginPath();C.roundRect(x+5,top+5,8,46,4);C.fill()
  introText(T.name.toUpperCase(),x+20,top+22,18,'#ffffff','left',n*cell+90)
  for(let i=0;i<n;i++){const e=bz.log[k][bz.sd?bz.log[k].length-n+i+(bz.log[k].length-n<0?0:0):i],cx=x+32+i*cell,cy=top+39;C.fillStyle=e?e.n?e.n>1||e.gold?'#ffd23a':'#43e07c':'#ff4a5c':'#ffffff26';C.beginPath();C.arc(cx,cy,9,0,7);C.fill();if(i===n-1&&!bz.sd){C.strokeStyle='#ffd23a';C.lineWidth=2.4;C.stroke()}if(e)introText(e.n?String(e.n):'×',cx,cy+6,16,'#ffffff','center')}
  if(bz.run[k]>=2)introText('ON FIRE',x+34+n*cell,top+45,17,'#ff9a2e','left',70)
  C.save();C.translate(x+w-42,top+42);C.scale(1+pop*.9,1+pop*.9);introText(String(bz.pts[k]),0,0,44,pop>.05?'#ffd23a':'#ffffff','center');C.restore()}
 introText(bz.sd?'SUDDEN DEATH':'SHOT '+(Math.min(bz.i,bz.seq.length-1)+1)+' OF '+bz.seq.length,600,top+35,25,bz.sd?'#ff5a5a':'#ffffff','center',330)
 if(ph==='sudden'){slam('SUDDEN DEATH',600,H*.5,140,'#ff4a4a',t);fitText('ONE SHOT EACH. SMALLER TARGETS.',600,H*.5+54,32,'#ffffff');return}
 if(ph==='over'){slam(P[bz.won*5].team.name.toUpperCase()+' WIN IT!',600,H-96,96,'#ffd23a',t);fitText('LAST BOOT BLITZ   '+bz.pts.join(' – ')+(bz.sd?'   ·   SUDDEN DEATH':''),600,H-48,34,'#ffffff');return}
 if(ph==='splash'){
  const u=outq(t*4.2),o=1-c1((t-1.25)*4),x=mx(s.k?1500:-700,s.k?560:60,u),y=H*.52,T=s.p.team,im=window.portrait?.(s.p.p,T,s.p.j);C.save();C.globalAlpha=o;plate(x,y-90,580,190,'#081531f4',26);const g=C.createLinearGradient(x,0,x+580,0);g.addColorStop(0,T.c+'cc');g.addColorStop(.62,T.c+'00');C.fillStyle=g;C.beginPath();C.roundRect(x,y-90,580,190,16);C.fill()
  if(im){C.save();C.beginPath();C.roundRect(x+10,y-80,170,170,22);C.clip();C.drawImage(im,x+10,y-80,170,170);C.restore()}
  introText(s.p.p.name.toUpperCase(),x+200,y+18,78,'#ffffff','left',360);introText(s.k?'GET IN GOAL, '+P[0].p.name.toUpperCase()+'!':s.gold?'GOLDEN BALL · WORTH DOUBLE':bz.run[0]>=2?'ON FIRE!':'YOUR SHOT',x+202,y+58,29,s.gold?'#ffd23a':'#d8ff3a','left',360);C.restore();return
 }
 if(ph==='aim'){
  const [ay,az]=bzAim(),[x,y,k]=pr.to(R-1,az,ay),r=26+(s.k?0:(1-bz.charge)*9),c=s.k?'#ff5a5a':bz.charge>.86?'#ff4a4a':bz.charge>.55?'#d8ff3a':'#ffffff'
  C.lineWidth=4;C.strokeStyle='#04102488';C.beginPath();C.arc(x,y,r+1,0,7);C.stroke();C.strokeStyle=c;C.lineWidth=3;C.beginPath();C.arc(x,y,r,0,7);C.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/2;C.beginPath();C.moveTo(x+Math.cos(a)*(r-9),y+Math.sin(a)*(r-9));C.lineTo(x+Math.cos(a)*(r+13),y+Math.sin(a)*(r+13));C.stroke()}C.fillStyle=c;C.beginPath();C.arc(x,y,3.5,0,7);C.fill()
  if(!s.k){
   const bw=420,bx=600-bw/2,by=H-(finePointer?64:52);plate(bx-10,by-9,bw+20,42,'#061329ee',18);C.save();C.beginPath();C.roundRect(bx,by,bw,24,12);C.clip();rect(bx,by,bw,24,'#12284c');rect(bx+bw*.55,by,bw*.31,24,'#2f7a35');rect(bx+bw*.86,by,bw*.14,24,'#7a1f2c');rect(bx,by,bw*bz.charge,24,bz.charge>.86?'#ff465a':bz.charge>.55?'#a7eb33':'#4ecbff');C.restore();if(bz.charge>.86)introText('TOO MUCH!',600,by-18,26,'#ff6a6a','center')
   const tx=600,ty=by-58,k_=bz.left/BZ.aim;if(bz.charge<=.86){C.lineWidth=8;C.strokeStyle='#061329cc';C.beginPath();C.arc(tx,ty,28,0,7);C.stroke();C.strokeStyle=bz.left<2?'#ff5a5a':'#ffd23a';C.beginPath();C.arc(tx,ty,28,-Math.PI/2,-Math.PI/2+k_*6.283);C.stroke();introText(String(Math.ceil(bz.left)),tx,ty+12,34,'#ffffff','center')}
  }
 }
 if(s.k&&['aim','wind','fly'].includes(ph)&&(bz.i<4||ph==='aim'))introText(finePointer?'MOVE LEFT AND RIGHT   ·   '+(padNow?'B':'SPACE')+' TO DIVE   ·   HOLD UP FOR A HIGH ONE':'STICK TO MOVE   ·   TAP SHOOT TO DIVE',600,H-26,23,'#ffffff','center',900)
 if(ph==='fly'&&bz.slow<.7){C.fillStyle='#000a';C.fillRect(0,0,1200,H*.055);C.fillRect(0,H*.945,1200,H*.055)}
 if(ph==='result'){const good=bz.res==='goal'||bz.res==='target',c=bz.res==='target'?'#ff5ae0':good?'#ffd23a':bz.res==='save'?'#4fe6ff':'#ffffff';slam(bz.big,600,H*.60,176,c,t);if(bz.sub)slam(bz.sub,600,H*.60+74,60,'#ffffff',t-.14)}
}
// ---- the soundtrack: five layers in step, stacked as the shootout goes on ----
let bzNodes=null,bzHeart=0
async function bzMusic(){
 const me_=bz;try{await Promise.all(BZ.stems.map(async k=>{if(decoded[k]||!clips[k])return;const u={buffer:await grab(k)};decoded[k]=await new OfflineAudioContext(1,1,window.LITE?22050:44100).decodeAudioData(u.buffer);clips[k]=0}))}catch(e){audioFail(e);return}
 if(bz!==me_||!sfx||ac.state!=='running'||bzNodes)return
 const at=ac.currentTime+.05,L=16*4*60/168;bzNodes={};for(const k of BZ.stems){const n=ac.createBufferSource(),g=ac.createGain();n.buffer=decoded[k];n.loop=true;n.loopStart=.25;n.loopEnd=.25+L;g.gain.value=0;n.connect(g);g.connect(muffle);n.start(at,.25);bzNodes[k]={n,g}}
 bzMix()
}
function bzMix(full){ // which layers are up right now
 if(!bz)return;const u=bz.i/Math.max(1,bz.seq.length-1),hush_=!full&&bzLast()&&['splash','aim','wind','fly'].includes(bz.phase);bz.heart=hush_
 bz.mix=hush_?[0,0,0,0,0]:full&&bzLast()?[1,1,1,1,1]:bz.phase==='intro'?[0,.9,.35,0,0]:[1,1,u>.15?1:0,u>.38||bz.sd?1:0,u>.68||bz.sd||bz.phase==='over'?1:0]
 if(!bzNodes)return;const t=ac.currentTime;BZ.stems.forEach((k,i)=>{const g=bzNodes[k].g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(bz.mix[i],t,full?.03:.22)})
}
function bzQuiet(){if(!bzNodes)return;const t=ac.currentTime;for(const k in bzNodes){const {n,g}=bzNodes[k];g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.25);n.stop(t+1.5)}bzNodes=null}
{const w=(f,g)=>g(f)
readScene=w(readScene,f=>()=>mode==='blitz'?'blitz':f());SCENES.blitz={cut:20000}
home=w(home,f=>(...r)=>{if(bz){bz=null;bzQuiet()}f(...r)})
crowd=w(crowd,f=>()=>{f();if(mode==='blitz'&&bz){if(!bzNodes&&sfx&&ac.state==='running'&&decoded.bzLead)bzMusic();if(bz.heart&&performance.now()>bzHeart){bzHeart=performance.now()+(bz.phase==='aim'?720:950);smp('heart',1.5);rumble(.3,60)}}})
press=w(press,f=>id=>{if(mode==='blitz')bzPress();else f(id)});release=w(release,f=>id=>{if(mode==='blitz')bzRelease();else f(id)})
const el=$('arena'),spot=e=>{const r=canvas_().getBoundingClientRect();return bz?.pr?.hit((e.clientX-r.left)/r.width*1200,(e.clientY-r.top)/r.height*H)},canvas_=()=>$('gameFX').hidden?el.querySelector('canvas'):$('gameFX')
el.addEventListener('pointermove',e=>{if(mode!=='blitz'||!bz||bz.phase!=='aim'||bzNow().k||e.target.closest('#pad,button'))return;const h=spot(e);if(h){bz.by=clamp(h[0],252-GW-6,252+GW+6);bz.bz=clamp(h[1],14,GOALTOP+4)}})
el.addEventListener('pointerdown',e=>{if(mode!=='blitz'||e.target.closest('#pad,button')||e.pointerType==='touch'&&['aim','wind','fly'].includes(bz?.phase))return;bzPress()})
window.addEventListener('pointerup',e=>{if(mode==='blitz'&&e.pointerType!=='touch')bzRelease()})
}

// ---------- opening a won trophy in the display case ----------
const GEMTALE={ // name, then the short line about it. Every trophy has its own set
 backyard:{ruby:[['Porch Light Ruby','Glows like the light Mom leaves on when the game runs late.'],['Ketchup Ruby','For every hot dog eaten on the sideline.'],['Skinned Knee Ruby','You got back up. That is the whole story.']],topaz:[['Sunset Topaz','The colour of "one more goal, then dinner".'],['Fence Topaz','For the ball that went over, and whoever climbed after it.']],emerald:[['Fresh Cut Emerald','Smells like Saturday morning grass.'],['Garden Hose Emerald','The best drink of water in all of sports.']],diamond:[['First Whistle Diamond','Small, bright and very loud.']],sapphire:[['Rain Delay Sapphire','They played anyway.']],amethyst:[['Grape Soda Amethyst','Halftime in a stone.']]},
 house:{sapphire:[['Rule One Sapphire','House rules: anybody can check anybody.'],['Front Door Sapphire','Eight houses knocked. One got in.'],['Rooftop Sapphire','You can see every rival from up here.'],['Midnight Sapphire','Cut for the ones still playing after dark.']],diamond:[['Keyhole Diamond','Only a champion has the key.'],['Window Diamond','Somebody definitely broke one.']],topaz:[['Living Room Light','A window left on for the winners.'],['Kitchen Light','Where every match gets replayed out loud.']],ruby:[['Lion Eye Ruby','It watches the door.']],emerald:[['Back Lawn Emerald','Where it all started.']],amethyst:[['Attic Amethyst','Found in a box marked "do not open".']]},
 golden:{ruby:[['Last House Ruby','Seven houses fell so this one could shine.'],['Dragonfruit Ruby','Hot enough to light the ball on fire.'],['Heartbeat Ruby','For the final shot, when nobody could breathe.']],sapphire:[['Blueberry Sapphire','Speed you can hold.'],['Family Fire Sapphire','Burns blue, like the whole team together.']],emerald:[['Kiwi Emerald','Small fruit, big bounce.'],['Lime Emerald','Sour for everybody who lost.']],amethyst:[['Grape Amethyst','Pressed under real pressure.'],['Dragon Eye Amethyst','It never blinks.']],diamond:[['Champion Diamond','The hardest thing on the trophy, after the final.'],['Pineapple Diamond','Sharp on the outside. Worth it.'],['Pressure Diamond','The same thing that breaks coal made this.']],topaz:[['Golden Goal Topaz','Next goal wins. It did.']]},
 season:{emerald:[['Home Turf Emerald','For every blade of grass at Franklin Field.'],['Long Season Emerald','Six matches, one table, no days off.'],['Clean Sheet Emerald','Dad polishes this one himself.']],diamond:[['First Place Diamond','There is only one spot like it.'],['Extra Time Diamond','For the runs nobody saw.'],['Team Diamond','Five faces cut it.']],ruby:[['Rivalry Ruby','You know who this one is about.']],sapphire:[['Away Day Sapphire','Won in somebody else’s backyard.']],topaz:[['Lightning Topaz','Struck twice.']],amethyst:[['Storm Amethyst','For the match played in the rain.']]}}
const CASEMETAL={backyard:['#e59256','#7a3d1a'],house:['#e6eefa','#28508f'],golden:['#ffc93a','#8a5a12'],season:['#e9e2b8','#126a58'],legacy:['#f2a98c','#8a3d52']}
const legSpot=k=>{const [r,y]={m:[17.4,35.6],s:[15.2,3.1],c:[19.6,45.6]}[k[0]],a={g:-1.02,a:-.34,s:.34,h:1.02}[k[1]];return [0,1].map(b=>{const t=(b?-1:1)*Math.PI/2-a;return [Math.cos(t)*r,y,Math.sin(t)*r]})}
function gemStory(id){
 const L=LT();if(id!=='legacy')return (kind,i)=>{const set=GEMTALE[id],l=set[kind]||Object.values(set)[0],[n,t]=l[i%l.length],r=['','II','III','IV','V','VI','VII','VIII'][Math.min(7,Math.floor(i/l.length))];return {n:n+(r?' '+r:''),t}}
 const spots=Object.keys(L.gems).flatMap(k=>legSpot(k).map(p=>[k,p])),legs=Object.keys(L.legs)
 return (kind,i,g)=>{let k=null,d=5.5;for(const [c,p] of spots){const q=Math.hypot(g.c.x-p[0],g.c.y-p[1],g.c.z-p[2]);if(q<d){d=q;k=c}}
  if(k){const r=L.gems[k];return {n:gemName(k)+(r.lv>1?' · size '+Math.min(5,r.lv):''),t:r.n+' set the record for most '+CATS[k[1]]+' '+SPAN[k[0]]+': '+r.v+(r.y?', in year '+r.y:'')+'.'}}
  const c=g.c,rr=Math.hypot(c.x,c.z),at={pele:c.y<0,cech:c.y>=0&&c.y<4&&rr>12,ceni:c.y>15&&c.y<22&&rr>5,sinclair:c.y>=22&&c.y<27&&rr<8,howard:Math.abs(c.x)>14&&c.y>18&&c.y<36,dean:c.y>28&&c.y<38&&rr>17,marta:c.y>38&&c.y<43&&rr>16,messi:c.y>56&&c.y<67,hurst:c.y>=67},id=legs.find(k=>at[k]),x=id&&LEGENDS.find(q=>q.id===id);return x?{n:'Legend’s stone',t:PIECE[id]+': '+L.legs[id].n+' matched '+x.who+'.'}:{n:'Founder’s stone',t:'Set the day the trophy was made, waiting for the first record.'}}
}
const caseGeo=id=>id==='legacy'?(legacyImg(),window.legacy3.geo(LT())):window.stage3?.trophyGeo?.[id]
function openTrophy(i){ // i: place in the cabinet, or 'legacy'
 const own=i==='legacy',t=own?null:data.trophies[i],id=own?'legacy':t?.id,geo=(own?pieces()>0:!!t)&&caseGeo(id);if(!geo||!window.case3)return false
 const [metal,glow]=CASEMETAL[id]||CASEMETAL.golden,day=t?.at?new Date(t.at).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):''
 unlock();smp('check',.35,{rate:1.5});window.case3.open(document.body,{id,geo,metal,glow,name:own?'The Immortal':CUPS[id].name,engraving:own?charlieName().toUpperCase()+'’S RECORDS  ·  '+pieces()+' OF '+PIECES+' PIECES EARNED':(T[0].name+' '+t.score.join(' – ')+' '+t.foe+(day?'  ·  '+day:'')).toUpperCase(),tell:gemStory(id)});return true
}
const caseOpen=()=>!!window.case3?.state()
{const w=(f,g)=>g(f)
cupMenu=w(cupMenu,f=>(...r)=>{f(...r);const cab=$('panel').querySelector('.cabinet');if(!cab)return;const has=new Set(data.trophies.map(t=>t.id))
 ;[...cab.querySelectorAll(':scope>div')].forEach((d,k)=>{const b=document.createElement('button');b.className='tro shine';b.style.cssText=d.style.cssText;b.innerHTML=d.innerHTML+'<em>View in 3D</em>';b.onclick=()=>openTrophy(data.trophies.length-1-k);d.replaceWith(b)})
 cab.insertAdjacentHTML('beforeend',Object.keys(CUPS).filter(id=>!has.has(id)).map(id=>'<button class="tro locked" disabled aria-label="'+CUPS[id].name+', locked">'+cupImg(id)+'<b>'+CUPS[id].name+'</b><small>🔒 Win it to open it</small></button>').join(''))})
trophyRoom=w(trophyRoom,f=>(...r)=>{f(...r);if(pieces())$('gemStage')?.insertAdjacentHTML('beforeend','<button class="caseBtn shine" onclick="openTrophy(\'legacy\')">🔍 View up close</button>')})}

// ---------- match medals: everything cool you did, slammed on screen one by one after the whistle ----------
// Hits, steals, clotheslines and jukes count only when YOU did them. Goals, assists, saves, blocks and interceptions count for the whole family.
const MI={ // icons, 48 x 48
 ball:'<circle cx=24 cy=24 r=15 /><path class=k d="M24 16l7 5-3 8h-8l-3-8Z"/><path class=s d="M24 16V9M31 21l7-3M28 29l4 7M20 29l-4 7M17 21l-7-3"/>',
 fist:'<path d="M10 21q0-7 6-7 2-4 6-3 3-3 7 0 5-1 6 4 4 2 3 8l-2 8q-2 7-9 7H20q-6 0-8-6Z"/><path class=s d="M17 15v9M23 12v12M29 12v12M12 28h14q4 0 4-4"/>',
 fists:'<path d="M4 18q1-6 6-5 3-4 7-1 5 0 5 6v9q-1 7-8 7-7 0-8-6ZM44 18q-1-6-6-5-3-4-7-1-5 0-5 6v9q1 7 8 7 7 0 8-6Z"/><path class=s d="M10 14v8M16 13v9M38 14v8M32 13v9"/><path d="M24 2l2 6-2 3-2-3ZM24 46l2-6-2-3-2 3Z"/>',
 boot:'<path d="M14 8h11l1 14q3 4 12 5 5 1 5 7v3H12Z"/><path class=s d="M26 16h-6M27 21h-6M12 32h31"/><path d="M15 38h4v4h-4ZM25 38h4v4h-4ZM35 38h4v4h-4Z"/>',
 arm:'<path d="M5 19h25l3-5h8q3 2 3 9t-3 9h-8l-3-4H5Z"/><path class=s d="M31 18v10M36 18h6M36 23h7M36 28h6M8 23h16"/>',
 wreck:'<circle cx=28 cy=31 r=13 /><path class=l d="M4 4l15 17"/><path class=s d="M22 26q3-5 8-5"/><path d="M4 36l5 1-3 4ZM10 43l5-1-1 5Z"/>',
 swords:'<path d="M8 5l22 22-4 4L5 9ZM40 5L18 27l4 4L43 9Z"/><path class=l d="M12 28l8 8M36 28l-8 8M14 34l-7 8M34 34l7 8"/>',
 back:'<path class=l d="M12 30a14 14 0 1 0 3-15"/><path d="M8 8l2 14 11-6Z"/><path d="M24 17l3 6 6 1-5 4 1 7-5-3-6 3 2-7-5-4 6-1Z"/>',
 bolt:'<path d="M28 3L9 27h12l-4 18 22-27H26Z"/>',bolt2:'<path d="M21 4L5 26h9l-3 17 17-23H18ZM39 6L26 25h7l-3 15 14-20h-8Z"/>',
 flame:'<path d="M25 3q2 9 9 15 7 7 4 16-3 11-14 11T10 34q-2-8 5-15 1 5 4 6-1-12 6-22Z"/><path class=k d="M24 26q6 6 5 11-1 5-5 5t-5-5q0-5 5-11Z"/>',
 bike:'<circle cx=34 cy=10 r=7 /><path class=l d="M8 40l10-9 9 2M18 31l3-12 8-6M21 19l-10-2"/><circle cx=8 cy=26 r=4 /><path class=s d="M42 20q4 10-3 19"/>',
 target:'<circle class=l cx=24 cy=24 r=17 /><circle class=l cx=24 cy=24 r=9 /><circle cx=24 cy=24 r=4 /><path class=l d="M24 2v9M24 37v9M2 24h9M37 24h9"/>',
 clock:'<circle class=l cx=24 cy=27 r=16 /><path class=l d="M24 17v10l7 5M19 4h10M24 4v6"/>',
 link:'<circle cx=9 cy=36 r=6 /><circle cx=39 cy=12 r=6 /><path class=l d="M14 31Q18 14 31 13"/><path d="M27 6l9 6-9 7Z"/>',
 puppet:'<path class=l d="M6 9h36M12 9v17M24 9v13M36 9v17"/><circle cx=12 cy=31 r=5 /><circle cx=24 cy=28 r=6 /><circle cx=36 cy=31 r=5 /><path d="M14 45q0-10 10-10t10 10Z"/>',
 hand:'<path d="M13 23V11q3-3 5 0v9-13q3-3 5 0v13-14q3-3 5 0v14-10q3-3 5 0v18l5-6q4-1 3 3l-8 14q-3 5-11 5-12 0-12-11Z"/>',
 wall:'<path d="M5 9h17v8H5ZM25 9h18v8H25ZM5 20h9v8H5ZM17 20h15v8H17ZM35 20h8v8h-8ZM5 31h17v8H5ZM25 31h18v8H25Z"/>',
 glove:'<path d="M12 22V12q3-3 5 0v7-11q3-3 5 0v11-12q3-3 5 0v12-9q3-3 5 0v14l4-4q4 0 3 4l-6 10v9H14v-8q-2-4-2-13Z"/><path class=s d="M14 38h19"/>',
 eye:'<path d="M3 24q21-26 42 0-21 26-42 0Z"/><circle class=k cx=24 cy=24 r=9 /><circle cx=26 cy=22 r=3 />',
 shield:'<path d="M24 3l17 6v14q0 15-17 22Q7 38 7 23V9Z"/><path class=s d="M15 23l7 7 12-14"/>',
 ghost:'<path d="M9 44V22Q9 5 24 5t15 17v22l-5-5-5 5-5-5-5 5-5-5Z"/><circle class=k cx=18 cy=21 r=3 /><circle class=k cx=30 cy=21 r=3 />',
 zig:'<path class=l d="M8 42l10-13-9-7L24 6"/><path d="M19 3l13-1-4 13Z"/><path class=s d="M28 42l8-10M36 44l7-9"/>',
 fruit:'<path d="M24 15q-13-6-16 7-1 14 9 21 4 1 7-1 3 2 7 1 10-7 9-21-3-13-16-7Z"/><path class=l d="M24 14q0-7 5-10"/><path d="M29 8q7-6 12-1-6 6-12 1Z"/>',
 house:'<path d="M24 4L3 23h6v20h30V23h6Z"/><path class=k d="M19 43V29h10v14Z"/>',
 up:'<path d="M24 3l17 18H31v10H17V21H7Z"/><path d="M17 34h14v4H17ZM17 41h14v4H17Z"/>',
 crown:'<path d="M5 38L2 12l12 10L24 5l10 17 12-10-3 26ZM6 41h36v4H6Z"/>',
 cup:'<path d="M13 5h22v13q0 12-9 14v6h7v6H15v-6h7v-6q-9-2-9-14Z"/><path class=l d="M13 9H5q0 11 9 13M35 9h8q0 11-9 13"/>',
 star:'<path d="M24 3l6 14 15 1-11 10 4 15-14-8-14 8 4-15L3 18l15-1Z"/>'
}
// id: [name, tier 0 bronze 1 silver 2 gold 3 legendary, icon, what for, voice]
const MEDALS={
 goal:['Goal',0,'ball','Put it in the net'],assist:['Helping Hand',0,'link','Set up a goal'],steal:['Pickpocket',0,'hand','Took the ball off them'],slide:['Lawn Mower',0,'boot','Won it with a slide'],
 check:['House Rules',0,'fist','Took one down off the ball'],line:['Clothesline',0,'arm','Hung one out to dry'],save:['Not In My House',0,'glove','Made the save'],pick:['Mind Reader',0,'eye','Cut out a pass'],
 block:['Human Shield',0,'shield','Threw a body in front of it'],juke:['Too Slow',0,'zig','Left a defender grabbing air'],laser:['Laser Guided',0,'target','Hit a perfect pass'],
 first:['First Strike',1,'bolt','Scored the first goal of the match'],golden:['Golden Boot',1,'flame','Hit a perfect shot for a goal'],needle:['Skip the Line',1,'link','Scored off a through ball'],brace:['Seeing Double',1,'ball','Two goals by one player'],
 far:['From Downtown',1,'target','Scored from way out'],blue:['Blue Blaze',1,'flame','Scored with Family Fire burning'],payback:['Payback',1,'back','Flattened the one who flattened you','mdpayback'],off3:['Bully Ball',1,'fists','3 off-ball takedowns'],
 dko:['Double Knockout',1,'swords','2 takedowns in 5 seconds','mddko'],steal3:['Sticky Fingers',1,'hand','3 steals'],save3:['Locked Door',1,'glove','3 saves'],pick3:['Radar',1,'eye','3 interceptions'],fruit:['Fruit Salad',1,'fruit','Ate 8 fruits'],calc:['Calculated',1,'link','3 assists'],
 win:['Victory',1,'cup','Won the match'],
 off5:['Wrecking Ball',2,'wreck','5 off-ball takedowns','mdwreck'],ds:['Double Strike',2,'bolt2','2 goals in 45 seconds','mdds'],ankle:['Ankle Breaker',2,'zig','Juked 3 defenders','mdankle'],hat:['Hat Trick',2,'crown','3 goals by one player'],
 rob:['Highway Robbery',2,'hand','6 steals','mdrob'],laundry:['Laundry Day',2,'arm','3 clotheslines'],wall:['Brick Wall',2,'wall','5 saves','mdwall'],clean:['Clean Sheet',2,'shield','They scored nothing'],buzz:['Buzzer Beater',2,'clock','Scored in the last 15 seconds of a half','mdbuzz'],
 puppet:['Puppet Master',2,'puppet','5 assists','mdpuppet'],family:['Family Fire',2,'house','The whole family lit it up'],blowout:['Mercy Rule',2,'up','Won by 5 or more'],blitz:['Last Boot Standing',2,'boot','Won the Last Boot Blitz'],bike:['Gravity Is Optional',2,'bike','Scored a bicycle kick'],still:['Still Standing',2,'house','Survived a Last House Standing match'],
 tko:['Triple Knockout',3,'swords','3 takedowns in 8 seconds','mdtko'],off10:['Street Fighter',3,'fists','10 off-ball takedowns','mdstreet'],off20:['Last Man Standing',3,'star','20 off-ball takedowns','mdlast'],ts:['Triple Strike',3,'bolt2','3 goals in 90 seconds','mdts'],
 apoc:['Goal-pocalypse',3,'flame','5 goals by one player','mdapoc'],untouch:['Untouchable',3,'ghost','Won without being knocked down once','mduntouch'],comeback:['Comeback Kings',3,'back','Won after being 2 goals down','mdcome'],slayer:['Legend Slayer',3,'crown','Beat them on Legend'],champ:['Champions',3,'cup','Won the whole thing']
}
const MTIER=['bronze','silver','gold','legend'],MPTS=[50,150,300,750],MRANK=[[0,'Warm-up'],[500,'Backyard Hero'],[1200,'Starter'],[2200,'All-Star'],[3600,'Monster'],[5200,'Unstoppable'],[7500,'LEGENDARY']]
data.medals??={}
const mmNew=()=>({n:{},by:{},off:0,steal:0,line:0,juke:0,down:0,behind:0,ko:[],goals:[],grudge:null,thru:-99,list:null,score:0,shown:false})
let mm=mmNew(),mdRun=null
const mAdd=(id,n=1,by)=>{mm.n[id]=(mm.n[id]||0)+n;if(by)mm.by[id]=by},mOnce=(id,by)=>{if(!mm.n[id])mAdd(id,1,by)},mAt=()=>half*halfLength-time
function mKO(q){ // one of yours sent somebody flying
 const t=clock;mm.ko=mm.ko.filter(x=>t-x<8);mm.ko.push(t)
 if(mm.ko.length>=3){mAdd('tko');mm.ko=[]}else if(mm.ko.length===2&&t-mm.ko[0]<=5)mAdd('dko')
 if(q&&mm.grudge&&mm.grudge.p===q&&t-mm.grudge.at<25){mAdd('payback',1);mm.grudge=null}
}
{const w=(f,g)=>g(f),mine=p=>!!p&&p===me&&!p.k&&!HU&&fireDrill<0;let hitOn=null
startMatch=w(startMatch,f=>(...r)=>{mm=mmNew();endMedals();f(...r)})
slideImpact=w(slideImpact,f=>(p,q,s)=>{f(p,q,s);if(p.k&&q===me)mm.grudge={p,at:clock};hitOn=mine(p)?q:null})
houseHit=w(houseHit,f=>p=>{f(p);if(!mine(p))return;mm.off++;mAdd('check');mKO(hitOn||P.find(q=>q.k&&q.down&&!q.down.age));hitOn=null})
clothesline=w(clothesline,f=>(...r)=>{hitOn=null;const p=me,n=p.offHits,o=f(...r);if(p.offHits>n){mm.line++;mAdd('line')}return o})
winCredit=w(winCredit,f=>(p,sl)=>{f(p,sl);if(!mine(p))return;mm.steal++;mAdd('steal');if(sl){mAdd('slide');mKO(hitOn)}hitOn=null})
fallBack=w(fallBack,f=>(q,...r)=>{f(q,...r);if(q===me&&mode==='play')mm.down++})
juke=w(juke,f=>(...r)=>{const p=me,n=p.jukes;f(...r);if(p.jukes>n&&p.beat){mm.juke++;mAdd('juke')}})
throughPass=w(throughPass,f=>(...r)=>{const o=f(...r);if(o)mm.thru=clock;return o})
party=w(party,f=>dt=>{const b=blue,o=f(dt);if(blue>b+10)mAdd('family');return o})
award=w(award,f=>k=>{const s=score.slice(),fr=fire,far=lastShot&&lastShot.k===0&&lastTouch?.p.name===lastShot.name?lastShot.range:0,thr=clock-mm.thru<7;f(k)
 mm.behind=Math.max(mm.behind,score[1]-score[0]);if(k||!lastTouch||lastTouch.k||fireDrill>=0)return
 const p=lastTouch,n=p.p.name,t=mAt();mAdd('goal',1,n);if(s[0]+s[1]===0)mOnce('first',n);if(fr?.bike)mAdd('bike',1,n);else if(fr)mAdd('golden',1,n);if(far>=26)mAdd('far',1,n);if(thr)mAdd('needle',1,n);if(blue>0)mAdd('blue',1,n)
 if(assist&&assist!==p&&!assist.k)mAdd('assist',1,assist.p.name);if(time<=15)mAdd('buzz',1,n)
 mm.goals.push(t);const g=mm.goals,l=g.length;if(l>2&&t-g[l-3]<=90){mAdd('ts');mm.goals=[]}else if(l>1&&t-g[l-2]<=45)mAdd('ds')})
fullWhistle=w(fullWhistle,f=>(...r)=>{const was=fullTime;f(...r);if(!was&&fullTime&&!mm.list)try{mTally()}catch(e){console.warn(e)}})
closeMatch=w(closeMatch,f=>(...r)=>{endMedals();f(...r)});home=w(home,f=>(...r)=>{endMedals();f(...r)})
overview=w(overview,f=>()=>heroScore()+f())
}
function mTally(){
 const A=P.filter(p=>!p.k),sum=k=>A.reduce((n,p)=>n+(p[k]||0),0),top=k=>A.reduce((a,b)=>b[k]>a[k]?b:a),set=(id,n,by)=>{if(n>0){mm.n[id]=n;if(by)mm.by[id]=by}},g=top('g'),a=top('a'),reg=match.reg||score,won=score[0]>score[1],cup=match.type==='cup'
 set('save',sum('s'));set('pick',sum('intercepts'));set('block',sum('blocks'));set('laser',sum('perfectPass'))
 for(const p of A){if(p.g>=2)mAdd(p.g>=5?'apoc':p.g>=3?'hat':'brace',1,p.p.name);if(p.g>=5)mAdd('hat',1,p.p.name)}
 if(a.a>=5)set('puppet',1,a.p.name);else if(a.a>=3)set('calc',1,a.p.name)
 if(mm.off>=20)set('off20',1);if(mm.off>=10)set('off10',1);if(mm.off>=5)set('off5',1);else if(mm.off>=3)set('off3',1)
 if(mm.steal>=6)set('rob',1);else if(mm.steal>=3)set('steal3',1);if(mm.line>=3)set('laundry',1);if(mm.juke>=3)set('ankle',1)
 if(sum('s')>=5)set('wall',1);else if(sum('s')>=3)set('save3',1);if(sum('intercepts')>=3)set('pick3',1);if(sum('boosts')>=8)set('fruit',1)
 if(!reg[1])set('clean',1)
 if(won){set('win',1);if(score[0]-score[1]>=5)set('blowout',1);if(match.blitz)set('blitz',1);if(!mm.down)set('untouch',1);if(mm.behind>=2)set('comeback',1);if(cup)set(cupFinal()?'champ':'still',1);if(/legend/i.test((D_().n||"")))set('slayer',1)}
 const ids=Object.keys(MEDALS);mm.list=Object.keys(mm.n).filter(k=>MEDALS[k]).map(id=>({id,n:mm.n[id],by:mm.by[id]||'',tier:MEDALS[id][1],pts:MPTS[MEDALS[id][1]]*mm.n[id],fresh:!data.medals[id]})).sort((x,y)=>x.tier-y.tier||ids.indexOf(x.id)-ids.indexOf(y.id))
 mm.score=mm.list.reduce((n,m)=>n+m.pts,0);if(!match.mp)for(const m of mm.list)data.medals[m.id]=(data.medals[m.id]||0)+m.n
 if(!match.mp)data.medalBest=Math.max(data.medalBest||0,mm.score);save()
}
const mRank=s=>MRANK.filter(r=>s>=r[0]).at(-1)[1]
const MBODY=['M50 6 88 28V72L50 94 12 72V28Z','M32 6H68L94 32V68L68 94H32L6 68V32Z',(()=>{let d='';for(let i=0;i<24;i++){const a=i*Math.PI/12-Math.PI/2,r=i%2?37:47;d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}return d+'Z'})(),(()=>{let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?33:49;d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}return d+'Z'})()]
const MCOL=[['#ffd9b0','#c9773a','#5a2a10','#3a1a0c'],['#ffffff','#a9b9d2','#46587c','#17233f'],['#fff7c4','#f3b71c','#7a4700','#2b1a04'],['#e9fdff','#59e0ff','#6a2bff','#160a3d']]
{const h=document.createElement('div');h.innerHTML='<svg width=0 height=0 aria-hidden=true style="position:absolute"><defs>'+MCOL.map(([a,b,c,d],i)=>'<linearGradient id=mg'+i+' x1=0 y1=0 x2=.8 y2=1><stop offset=0 stop-color="'+a+'"/><stop offset=.36 stop-color="'+b+'"/><stop offset=.52 stop-color="'+a+'"/><stop offset=.75 stop-color="'+b+'"/><stop offset=1 stop-color="'+c+'"/></linearGradient><radialGradient id=mi'+i+' cx=.5 cy=.32 r=.8><stop offset=0 stop-color="'+c+'"/><stop offset=1 stop-color="'+d+'"/></radialGradient>').join('')+'</defs></svg>';document.body.append(h.firstChild)}
function medalSVG(id,cls=''){
 const m=MEDALS[id],t=m[1],b=MBODY[t],k=t===3?.72:.8,wings=t===3?'<path d="M22 58Q-8 60-16 30q14 6 22 5Q-6 26-8 12 10 26 26 30ZM78 58q30 2 38-28-14 6-22 5 12-9 14-23-18 14-34 18Z" fill="url(#mg2)" stroke="#070d1d" stroke-width=2 />':''
 return '<svg class="medal t'+t+' '+cls+'" viewBox="-18 -2 136 104" aria-hidden=true>'+wings+'<path d="'+b+'" fill="url(#mg'+t+')" stroke="#070d1d" stroke-width=3 stroke-linejoin=round /><path d="'+b+'" transform="translate(50 50) scale('+k+') translate(-50 -50)" fill="url(#mi'+t+')" stroke="#00000066" stroke-width=1.500 /><g class=mic transform="translate('+(t===3?28.4:26)+' '+(t===3?28.4:26)+') scale('+(t===3?.9:1)+')" fill="url(#mg'+t+')">'+MI[m[2]]+'</g><path class=mshine d="M18 34Q50 6 82 34 50 24 18 34Z" fill="#fff" opacity=.28 /></svg>'
}
const medalsOn=()=>!!mdRun
function endMedals(){if(!mdRun)return;clearTimeout(mdRun.t);cancelAnimationFrame(mdRun.raf);mdRun=null;$('medalShow')?.remove()}
// called by A / Space / the button / the end of the celebration
function afterFinale(){
 if(mdRun){medalNext();return}
 if(mode!=='finale')return
 if(!mm.list?.length||mm.shown||match.mp){showStats();return}
 mm.shown=true;mode='half';clearInput();closePanel();showPlan=null;stageMore={};$('skip').hidden=true;hush();micEnd=0;micQueue=[];paWait=[]
 const d=document.createElement('div');d.id='medalShow';d.onclick=()=>medalNext()
 d.innerHTML='<div class=mdTop><span>'+crest(0)+'<b>'+score[0]+'</b><i>–</i><b>'+score[1]+'</b>'+crest(clubNow())+'</span><strong>MATCH MEDALS</strong><span class=mdScore><small>MEDAL SCORE</small><b id=mdPts>0</b></span></div><div id=mdStage></div><div id=mdTray></div><div id=mdEnd></div>'
 $('arena').append(d);const L=mm.list,base=[.50,.72,1.05,1.75],sum=L.reduce((n,m)=>n+base[m.tier],0);mdRun={i:-1,pts:0,show:0,pace:Math.min(1,17/sum),base}
 voice('mdopen',true);smp('boom',.7);layer('sine',160,640,.30,.5);mdRun.t=setTimeout(medalStep,Math.min(1700,decoded['mdopen~0']?.duration*1000||900));const tick=()=>{if(!mdRun)return;mdRun.show+=(mdRun.pts-mdRun.show)*.22;if(mdRun.pts-mdRun.show<1)mdRun.show=mdRun.pts;const e=$('mdPts');if(e)e.textContent=Math.round(mdRun.show).toLocaleString();mdRun.raf=requestAnimationFrame(tick)};tick()
}
const medalChip=m=>'<div class="mdChip t'+m.tier+'" title="'+MEDALS[m.id][0]+'">'+medalSVG(m.id)+(m.n>1?'<em>×'+m.n+'</em>':'')+'</div>'
function medalStep(){
 const R=mdRun;if(!R)return;const L=mm.list;if(R.i>=0)$('mdTray').insertAdjacentHTML('beforeend',medalChip(L[R.i]))
 if(++R.i>=L.length){medalDone();return}
 const m=L[R.i],M=MEDALS[m.id],t=m.tier,old=$('mdStage').lastElementChild;if(old){old.classList.add('by');setTimeout(()=>old.remove(),420)}
 $('mdStage').insertAdjacentHTML('beforeend','<div class="mdOne t'+t+'"><i class=mdRays></i><i class=mdRing></i>'+medalSVG(m.id,'big')+'<div><small>'+(m.fresh?'<u>FIRST TIME</u> ':'')+(m.by?esc(m.by):MTIER[t]==='legend'?'Legendary':MTIER[t])+'</small><h2>'+M[0]+(m.n>1?' <em>×'+m.n+'</em>':'')+'</h2><p>'+M[3]+'</p><b>+'+m.pts+'</b></div></div>')
 R.pts+=m.pts;const f=R.i/L.length;smp('check',.35+.15*t,{rate:.95+f*.6});layer('sine',520*(1+f),1040*(1+f),.12,.20)
 let hold=R.base[t]*R.pace
 if(t>1){smp(t===3?'crush':'crunch',.6);smp('boom',t===3?1:.5);rumble(t===3?.8:.4,t===3?320:130)}
 if(t===3){smp('roar',.7);const s=$('medalShow');s.classList.remove('slam');void s.offsetWidth;s.classList.add('slam')}
 if(M[4]&&decoded[M[4]+'~0']){hush();voice(M[4],true);hold=Math.max(hold,decoded[M[4]+'~0'].duration+.08)}
 R.t=setTimeout(medalStep,hold*1000)
}
function medalNext(){const R=mdRun;if(!R)return;if(R.end){endMedals();mode='half';showStats();return}
 clearTimeout(R.t);hush();const L=mm.list;for(let i=Math.max(0,R.i);i<L.length;i++)$('mdTray').insertAdjacentHTML('beforeend',medalChip(L[i]));medalDone()}
function medalDone(){
 const R=mdRun;R.end=true;R.pts=mm.score;$('mdStage').replaceChildren();$('medalShow').classList.add('done');smp('boom',.8);smp('roar',.6);rumble(.5,220)
 const best=mm.score>=(data.medalBest||0)&&mm.score>0,n=mm.list.reduce((a,m)=>a+m.n,0),fresh=mm.list.filter(m=>m.fresh).length
 $('mdTray').innerHTML=[...mm.list].reverse().map((m,i)=>'<div class="mdCard t'+m.tier+'" style="--d:'+Math.min(i,14)*.035+'s">'+medalSVG(m.id)+'<b>'+MEDALS[m.id][0]+(m.n>1?' <em>×'+m.n+'</em>':'')+'</b><small>'+(m.fresh?'<u>NEW</u> ':'')+(m.by?esc(m.by)+' · ':'')+'+'+m.pts+'</small></div>').join('')
 $('mdEnd').innerHTML='<div><small>'+n+' medal'+(n===1?'':'s')+(fresh?' · '+fresh+' new':'')+(best?' · your best score yet':'')+'</small><h2>'+mRank(mm.score)+'</h2></div><button class="hot shine">Full stats ▶</button>';$('mdEnd').querySelector('button').focus({preventScroll:true})
}
function heroScore(){
 const s=fullTime||!match.reg?score:match.reg,won=s[0]-s[1],g=k=>{const by={};goalLog.filter(e=>e.k===k).forEach(e=>(by[e.name]??=[]).push(stamp(e.at)));return Object.entries(by).map(([n,t])=>'<span>⚽ '+esc(n)+' <i>'+t.join(', ')+'</i></span>').join('')},side=k=>'<div class="hsSide s'+k+'">'+crest(k?clubNow():0)+'<strong>'+esc(P[k*5].team.name)+'</strong><div>'+g(k)+'</div></div>'
 return '<section class="heroScore '+(fullTime?won>0?'won':won<0?'lost':'':'')+'" aria-label="Score '+s[0]+' to '+s[1]+'" style="--a:'+P[0].team.c+';--b:'+P[5].team.c+'">'+side(0)+'<div class=hsMid><small>'+(fullTime?won>0?'You win':won<0?'Full time':'Draw':review?'Score so far':'Half time')+'</small><p><b class="'+(won>0?'up':'')+'">'+s[0]+'</b><i>–</i><b class="'+(won<0?'up':'')+'">'+s[1]+'</b></p>'+(match.blitz?'<small>Last Boot Blitz '+match.blitz.pts.join('–')+'</small>':'')+'</div>'+side(1)+'</section>'
}
function medalsView(){
 const got=mm.list||[],own=data.medals,ids=Object.keys(MEDALS).sort((a,b)=>MEDALS[b][1]-MEDALS[a][1]),have=ids.filter(k=>own[k]).length
 return (fullTime&&got.length?'<h3 class=mdH>This match <b>'+mm.score.toLocaleString()+'</b><span>'+mRank(mm.score)+'</span></h3><div class=mdGrid>'+[...got].reverse().map(m=>'<div class="mdCard t'+m.tier+'">'+medalSVG(m.id)+'<b>'+MEDALS[m.id][0]+(m.n>1?' <em>×'+m.n+'</em>':'')+'</b><small>'+(m.by?esc(m.by)+' · ':'')+MEDALS[m.id][3]+'</small></div>').join('')+'</div>':'<p class=tip>Medals for this match are handed out at the final whistle.</p>')+
 '<h3 class=mdH>Your collection <b>'+have+' / '+ids.length+'</b></h3><div class=mdGrid>'+ids.map(k=>'<div class="mdCard t'+MEDALS[k][1]+(own[k]?'':' locked')+'">'+medalSVG(k)+'<b>'+MEDALS[k][0]+(own[k]>1?' <em>×'+own[k]+'</em>':'')+'</b><small>'+MEDALS[k][3]+'</small></div>').join('')+'</div>'
}

// ---------- tournament trophies start bare: every colour of gem is won by a challenge in that tournament ----------
const GEMHUE={ruby:'#ff2447',sapphire:'#3f8bff',emerald:'#12e07e',amethyst:'#b95cff',diamond:'#d6f4ff',topaz:'#ffb300'}
// kind: [what to do, test(c = the tournament run, r = this match)]
const GEMGOAL={
 backyard:{topaz:['Win the tournament',(c,r)=>r.won&&r.final],emerald:['Win a match without letting in a goal',(c,r)=>r.won&&!r.sc[1]],ruby:['Score 15 goals in one tournament',c=>c.tg>=15]},
 house:{sapphire:['Win the tournament',(c,r)=>r.won&&r.final],ruby:['Land 3 clotheslines in one match',(c,r)=>r.m.line>=3],topaz:['Make 6 steals in one match',(c,r)=>r.m.steal>=6],diamond:['10 off-ball takedowns in one match',(c,r)=>r.m.off>=10]},
 golden:{ruby:['Win the tournament',(c,r)=>r.won&&r.final],amethyst:['Score a bicycle kick',(c,r)=>r.m.n.bike>0],sapphire:['Score 2 goals with Family Fire burning in one match',(c,r)=>r.m.n.blue>=2],emerald:['Win the final and let in 1 goal or less',(c,r)=>r.won&&r.final&&r.sc[1]<=1],diamond:['Win every match on Legend',(c,r)=>r.won&&r.final&&!c.soft]},
 season:{emerald:['Win the championship',(c,r)=>r.won&&r.final],ruby:['Win a playoff match by 4 or more',(c,r)=>r.won&&r.sc[0]-r.sc[1]>=4],sapphire:['Come from behind to win a playoff match',(c,r)=>r.won&&r.m.behind>0],diamond:['Win every playoff match on Legend',(c,r)=>r.won&&r.final&&!c.soft]}}
data.cupGems??={};data.cupFresh??=[]
window.cupHave=id=>Object.keys(data.cupGems[id]||{})
const cupGot=(id,k)=>!!data.cupGems[id]?.[k],gemPic=(k,cls='')=>gemSVG('mg',cls).replace(/--g:[^"]+/,'--g:'+GEMHUE[k])
const gemList=id=>'<span class=gemGoals>'+Object.entries(GEMGOAL[id]).map(([k,[t]])=>'<span class="'+(cupGot(id,k)?'got':'')+'">'+gemPic(k)+'<span>'+t+'</span>'+(cupGot(id,k)?'<i>✓</i>':'')+'</span>').join('')+'</span>',gemCount=id=>cupHave(id).length+' of '+Object.keys(GEMGOAL[id]).length+' gems'
{const w=(f,g)=>g(f)
cupRecord=w(cupRecord,f=>(sc,gg,seen=true)=>{
 const c=data[cupKey],id=c.id,final=c.round===2,r={won:sc[0]>sc[1],final,sc:(match.reg||sc).slice(),m:mm}
 if(!seen||match.diff!==3)c.soft=true;if(seen)c.tg=(c.tg||0)+r.sc[0]
 if(seen&&GEMGOAL[id])for(const [k,[,test]] of Object.entries(GEMGOAL[id]))if(!cupGot(id,k)&&test(c,r)){(data.cupGems[id]??={})[k]=Date.now();data.cupFresh.push({id,k})}
 f(sc,gg,seen)
})
afterMatch=w(afterMatch,f=>()=>{if(!data.cupFresh.length){f();return}const m=match,s=score.slice();home();cupGemShow(()=>{match=m;score=s;f()})})
cupMenu=w(cupMenu,f=>(...r)=>{window.dressCups?.();f(...r);const L=Object.keys(CUPS);[...$('panel').querySelectorAll('.cupCard')].forEach((b,i)=>{b.querySelector('small').insertAdjacentHTML('afterend','<strong class=gemCount>'+gemCount(L[i])+'</strong>'+gemList(L[i]))})})
const under=id=>{const p=$('panel');if(!p.querySelector('.gemStrip'))p.insertAdjacentHTML('beforeend','<div class=gemStrip><h2>Gems to win · '+gemCount(id)+'</h2>'+gemList(id)+'</div>')}
cupScreen=w(cupScreen,f=>(...r)=>{window.dressCups?.();f(...r);const c=data[cupKey];if(cupKey==='cup'&&c&&mode==='home'&&$('panel').querySelector('.bracket'))under(c.id)})
league=w(league,f=>(...r)=>{window.dressCups?.();f(...r);if(data.po)under('season')})
careerScreen=w(careerScreen,f=>(...r)=>{f(...r);if(data.ct&&cupKey==='ct'&&!data.cupFresh.length&&$('panel').querySelector('.bracket'))under('season')})
}
function cupGemShow(done){ // the camera flies to the new stone, one colour at a time
 const x=data.cupFresh.shift();save();if(!x){done();return}
 window.dressCups?.();const geo=window.stage3?.trophyGeo?.[x.id],[metal,glow]=CASEMETAL[x.id],name=x.k[0].toUpperCase()+x.k.slice(1)
 if(!geo||!window.case3){cupGemShow(done);return}
 try{window.case3.open(document.body,{id:x.id,geo,metal,glow,name:CUPS[x.id].name,engraving:gemCount(x.id).toUpperCase(),tell:gemStory(x.id),focus:x.k,note:'<div class=gemNew style="--g:'+GEMHUE[x.k]+'">'+gemPic(x.k)+'<span><small>New gems won</small><b>'+name+'</b><em>'+GEMGOAL[x.id][x.k][0]+'</em></span><button class="hot shine">'+(data.cupFresh.length?'Next gem ▶':'Keep going ▶')+'</button></div>'},()=>cupGemShow(done))
 hush();micEnd=0;micQueue=[];voice('gem'+x.id,true);smp('boom',.8);setTimeout(()=>{smp('crush',.4);smp('roar',.7);layer('sine',880,1760,.3,.14)},1000);rumble(.6,240)}catch(e){console.warn(e);cupGemShow(done)}
}
// ---------- start fresh: every stat, record, medal, trophy and gem goes back to zero. Names, looks, jerseys and settings stay ----------
function freshMenu(){
 let old=null;try{old=localStorage.getItem('rushfiveBackup')}catch{}
 panel('Start fresh','<div class=freshBox><p>This sets every stat, record, medal, trophy, gem, season and career on <b>this device</b> back to zero.</p><p>Your players, team names, jerseys and settings stay.</p><div class=row><button class="hot shine" id=freshGo onclick="freshStart()">Reset everything</button>'+(old?'<button class=shine onclick="freshUndo()">Undo the last reset</button>':'')+'</div></div>','home()','Cancel ×')
}
function freshStart(){
 try{localStorage.setItem('rushfiveBackup',JSON.stringify(data))}catch{}
 const keep=['teams','bench','arena','match'];for(const k of Object.keys(data))if(!keep.includes(k))delete data[k]
 Object.assign(data,{season:1,log:[]});for(const t of data.teams){Object.assign(t,{pts:0,gf:0,ga:0,w:0,d:0});if('losses' in t)t.losses=0}
 for(const p of data.teams.flatMap(t=>t.p).concat(data.bench||[]))for(const k in p)if(typeof p[k]==='number'&&k!=='face')p[k]=0
 save();location.replace(location.pathname+location.search)
}
function freshUndo(){try{const b=localStorage.getItem('rushfiveBackup');if(b){localStorage.setItem('rushfiveBackup',JSON.stringify(data));localStorage.rushfiveFamily1=b;location.replace(location.pathname+location.search)}}catch{}}
if(location.hash==='#fresh'){const t=setInterval(()=>{if(mode==='home'&&window.trophyIcons){clearInterval(t);freshMenu()}},250)}

// ---------- two to four players on one screen: up to two on each team, the computer plays the rest ----------
// HU = the humans in this match. The globals (me, axes, charge, energy...) always belong to HU[cur]; asH() swaps another human's set in.
// Away humans act in a mirrored field (MIR), so every move written for the home side works for them unchanged.
const PCOL=['#d9ff33','#ff6ec4','#4fc3ff','#ffa01f'],PNAME=['Lime','Pink','Blue','Orange'],SAVEH=()=>({me,axes,rt,energy,nitro,shooter,charge,source,passHeld,passKey,passLevel,jukeTime,jukeWait,cut,padGuard,padCall,padDown,wind,scoopWant,scoopWait,keys,joy,boost,touchTackle,autoSwitch,padNow})
const LOADH=s=>{({me,axes,rt,energy,nitro,shooter,charge,source,passHeld,passKey,passLevel,jukeTime,jukeWait,cut,padGuard,padCall,padDown,wind,scoopWant,scoopWait,keys,joy,boost,touchTackle,autoSwitch,padNow}=s)}
const BLANK=m=>({me:m,axes:[0,0],rt:false,energy:1,nitro:0,shooter:null,charge:0,source:null,passHeld:null,passKey:null,passLevel:0,jukeTime:0,jukeWait:0,cut:[0,0],padGuard:false,padCall:false,padDown:0,wind:0,scoopWant:0,scoopWait:0,keys:{},joy:[0,0],boost:false,touchTackle:0,autoSwitch:0,padNow:null})
function asH(i,fn){if(i===cur)return fn();const was=cur;HU[was].s=SAVEH();LOADH(HU[i].s);cur=i;try{return fn()}finally{HU[i].s=SAVEH();LOADH(HU[was].s);cur=was}}
const meOf=i=>i===cur?me:HU[i].s.me,setMe=(i,p)=>{if(i===cur)me=p;else HU[i].s.me=p},hIdx=p=>HU?HU.findIndex((h,i)=>!h.gone&&meOf(i)===p):-1
const human=p=>HU?hIdx(p)>=0:p===me,taken=q=>!!HU&&HU.some((h,i)=>i!==cur&&!h.gone&&h.s.me===q)
const juking=p=>HU?HU.some((h,i)=>meOf(i)===p&&(i===cur?jukeTime:h.s.jukeTime)>0):p===me&&jukeTime>0
const chargeOf=p=>{if(!HU)return p===shooter?charge:0;const i=hIdx(p);if(i<0)return 0;return i===cur?(shooter===p?charge:0):HU[i].s.shooter===p?HU[i].s.charge:0},shooting=p=>{if(!HU)return p===shooter;const i=hIdx(p);return i>=0&&(i===cur?shooter:HU[i].s.shooter)===p}
const inkOf=p=>{const i=hIdx(p);return i<0?'#d9ff33':PCOL[HU[i].n]}
function flipField(){
 for(const p of P){p.x=900-p.x;p.k=1-p.k;p.dir=-p.dir;p.fx=-(p.fx||0);if(p.slide)p.slide.x=-p.slide.x;if(p.down){p.down.dx=-p.down.dx;if(p.down.twist)p.down.twist=-p.down.twist}if(p.lunge)p.lunge.x=-p.lunge.x;if(p.bump)p.bump.x=-p.bump.x;if(p.line)p.line.side=-p.line.side;if(p.ram)p.ram.side=-p.ram.side}
 P=[...P.slice(5),...P.slice(0,5)];B.x=900-B.x;B.vx=-(B.vx||0);if(B.origin!=null)B.origin=900-B.origin;if(B.thru)B.thru.x=900-B.thru.x
 if(fire){fire.x=900-fire.x;fire.dx=-fire.dx}if(flight)flight.x=900-flight.x;if(scoop){scoop.x=900-scoop.x;scoop.side=-scoop.side}cut=[-cut[0],cut[1]];boosts=[boosts[1],boosts[0]]
}
function mirror(fn){
 if(MIR)return fn();const b=blue,n=sparks.length,sl=shotLog.length;flipField();MIR=true;blue=0
 try{return fn()}finally{MIR=false;blue=b;flipField();for(const s of sparks.slice(n)){s.x=900-s.x;s.vx=-s.vx}for(const s of shotLog.slice(sl)){s.x=900-s.x;s.k=1-s.k}const L=mirLater;mirLater=[];for(const f of L)f()}
}
const doH=(i,fn)=>asH(i,()=>HU[i].k?mirror(fn):fn())
function mpGuard(m,k){ // the best defender nobody is holding
 const s=k?-1:1,L=P.filter(q=>q.k===k&&q.j&&q.stun<=0&&!q.slide&&q!==m&&hIdx(q)<0),v=q=>dist(q,B)+((q.x-B.x)*s>40?190:0);return L.sort((a,b)=>v(a)-v(b))[0]||null
}
function mpTake(p){ // somebody has the ball: a human on that team gets that player
 const k=MIR?1-p.k:p.k;let i=hIdx(p)
 if(i<0){const L=HU.map((h,n)=>n).filter(n=>HU[n].k===k&&!HU[n].gone);if(L.length){i=L.sort((a,b)=>dist(meOf(a),p)-dist(meOf(b),p))[0];setMe(i,p)}}
 if(i>=0&&!p.j&&mode==='play'){p.held=0;hint('P'+(HU[i].n+1)+' HAS THE GOALIE · A THROW · B PUNT');noticeTime=1.5}
 HU.forEach((h,n)=>{if(n===i||h.gone)return;const m=meOf(n);if(n!==cur){h.s.shooter=h.s.passHeld=h.s.passKey=null;h.s.charge=h.s.passLevel=0}
  if(h.k!==k&&p.j&&clock>(h.auto||0)&&dist(m,p)>430){const q=MIR?null:mpGuard(m,h.k);if(q){setMe(n,q);h.auto=clock+1.2}}})
}
function mpTick(dt){ // the other humans' clocks. The first human's run in step()
 HU.forEach((h,i)=>{if(i!==cur)doH(i,()=>{if(passHeld&&owner!==passHeld)stopPass();if(shooter&&owner!==shooter)cancelShot();if(passHeld)passLevel=Math.min(1,passLevel+dt/.86);jukeTime=Math.max(0,jukeTime-dt);jukeWait=Math.max(0,jukeWait-dt);nitro=Math.max(0,nitro-dt);if(me.beat&&!jukeTime)me.beat=null;if(shooter)buildPower(dt)
   const want=!!(boost||rt||keys.ShiftLeft||keys.ShiftRight);h.sprint=want&&energy>0&&me.stun<=0&&!me.slide&&Math.hypot(...direction())>.1;energy=clamp(energy+dt*(h.sprint?(nitro>0?0:-.36):want?0:.085),0,1)})
  if(!h.gone&&!meOf(i).j&&owner!==meOf(i)&&!flight){const q=mpGuard(meOf(i),h.k);if(q)setMe(i,q)}})
 HU.forEach((h,i)=>{if(!h.gone&&HU.some((g,n)=>n<i&&!g.gone&&meOf(n)===meOf(i))){const q=mpGuard(meOf(i),h.k);if(q)setMe(i,q)}})
}
function mpFruit(){
 HU.forEach((h,i)=>{if(i===cur||h.gone)return;asH(i,()=>{const n=enemyNitro,f=cpuFuel;if(me.k)enemyNitro=0;pickup(me);if(me.k){nitro=Math.max(nitro,enemyNitro);enemyNitro=n;energy=Math.min(1,energy+cpuFuel-f);cpuFuel=f}if((h.sprint||lift(me.k,'speed'))&&me.moving)afterburn(me,nitro>0)})})
}
function mpScoop(dt){
 let r=false;HU.forEach((h,i)=>{if(!h.gone)doH(i,()=>{if(scoop&&scoop.p!==me){scoopWait=Math.max(0,scoopWait-dt);scoopWant=Math.max(0,scoopWant-dt)}else if(scoopStep(dt))r=true})})
 if(scoop&&hIdx(scoop.p)<0)scoop=null;return r
}
function crewPts(){ // who the camera must keep in the picture
 const far_=700;return HU.flatMap((h,i)=>{const m=meOf(i);return !h.gone&&Math.abs(m.x-B.x)<far_?[[m.x,m.y,92],[m.x,m.y,0]]:[]}).concat([[B.x,B.y,B.z||9]])
}
function crewArrows(){HU.forEach((h,i)=>{const m=meOf(i);if(h.gone||m===owner)return;const [a,b]=proj(m.x,m.y,25);if(a<0||a>1200||b<0||b>H){const n='P'+(h.n+1);label(a<0?'◀ '+n:a>1200?n+' ▶':b<0?'▲ '+n:'▼ '+n,clamp(a,46,1150),clamp(b,95,H-250)+(a<0||a>1200?h.n*25:0),22,PCOL[h.n])}})}
function crewCards(){
 HU.forEach((h,i)=>{const m=meOf(i),e=i===cur?energy:h.s.energy,z=i===cur?nitro:h.s.nitro,x=20,y=H-18-(HU.length-HU.filter(o=>o.n<h.n).length)*46,c=PCOL[h.n]
  plate(x,y,232,41,'#071226e0',13);plate(x+4,y+4,40,33,h.gone?'#56627c':c,10);label('P'+(h.n+1),x+24,y+27,19,'#0a1430');C.textAlign='left';C.fillStyle='#fff';C.font='700 17px Bahnschrift,"Arial Narrow",Arial';C.fillText(h.gone?'NO CONTROLLER':m.p.name.toUpperCase(),x+53,y+18)
  plate(x+53,y+25,166,8,'#1b2a45',4);if(e>.02)plate(x+53,y+25,Math.max(6,166*e),8,z>0?'#ffd21f':e<.2?'#ff5a5a':c,4);plate(x+224,y+7,4,27,m.team.c,2)})
}
{const w=(f,g)=>g(f)
award=w(award,f=>k=>{if(MIR){mirLater.push(()=>award(1-k));return}f(k)})
saveCredit=w(saveCredit,f=>(p,pw)=>{if(MIR){mirLater.push(()=>saveCredit(p,pw));return}f(p,pw)})
badge=w(badge,f=>(...a)=>{if(!MIR)f(...a)});praise=w(praise,f=>(...a)=>{if(!MIR)f(...a)});dadFire=w(dadFire,f=>(...a)=>MIR?false:f(...a))
kick=w(kick,f=>(...a)=>{const m=mood5.pass,c=mood5.cPass;f(...a);if(MIR){mood5.pass=m;mood5.cPass=c;mood5.pending=null}})
clearInput=w(clearInput,f=>()=>{f();if(HU)HU.forEach((h,i)=>{if(i!==cur){const s=h.s;Object.assign(s,{padGuard:false,padCall:false,padDown:0,shooter:null,charge:0,source:null,passHeld:null,passKey:null,passLevel:0,keys:{},joy:[0,0],boost:false,axes:[0,0],rt:false})}})})
reset=w(reset,f=>(...a)=>{f(...a);if(!HU)return;const n=[0,0],spot=[[P[4],P[2]],[P[9],P[7]]];HU.forEach((h,i)=>{const p=spot[h.k][n[h.k]++];if(i===cur)me=p;else h.s=BLANK(p);h.auto=0})})
startMatch=w(startMatch,f=>(...a)=>{f(...a);if(HU&&mode==='play')$('call').textContent=''})
home=w(home,f=>(...a)=>{HU=null;cur=0;MIR=false;mirLater=[];f(...a)})
openSetup=w(openSetup,f=>(...a)=>{if(!openSetup.crew)crew=[];f(...a);if(setup&&crew.length){setup.mp=true;$('panel').querySelector('h1').textContent=crew.filter(c=>c.k).length?crew.length+' Player Match':'Team Up · '+crew.length+' Players'}})
playSetup=w(playSetup,f=>(...a)=>{const mp=setup?.mp;f(...a);if(mp&&mode==='intro'){match.mp=true;const L=[...crew].sort((a,b)=>a.k-b.k||a.pad-b.pad);HU=L.map(c=>({...c,s:BLANK(P[4]),sprint:false,gone:false,armed:false,flick:false}));cur=0;reset()}})
afterMatch=w(afterMatch,f=>()=>{const mp=match.mp;f();if(mp)for(const b of $('panel').querySelectorAll('.cupFoot button')){const o=b.getAttribute('onclick')||'';if(o.startsWith("openSetup('quick',"))b.setAttribute('onclick','mpSetup('+o.slice(18))}})
cupMenu=w(cupMenu,f=>(...a)=>{crew=[];f(...a)});careerScreen=w(careerScreen,f=>(...a)=>{crew=[];f(...a)})
poll=w(poll,f=>()=>{
 if(window.case3?.state()||window.caseShut||mode==='blitz'){f();return}
 let list=[];try{list=[...navigator.getGamepads?.()||[]].filter(g=>g&&g.connected!==false&&g.buttons)}catch{}
 if(mode==='join'){joinPoll(list);return}
 if(!HU&&!crew.length){f();return}
 if(HU&&mode==='play'){crewPoll(list);return}
 // menus: whichever controller was touched last is in charge
 for(const g of list)if(g.buttons.some(b=>b.pressed||b.value>.5)||Math.hypot(g.axes[0]||0,g.axes[1]||0)>.6)padLast=g.index
 const g=list.find(g=>g.index===padLast)||list[0];if(!g){f();return}
 padOver=g;deviceId=g.index+' '+g.id;armed=true;prev=prevOf[g.index]||g.buttons.map(()=>true);try{f()}finally{padOver=null}
 for(const q of list)prevOf[q.index]=q.buttons.map(b=>b.pressed||b.value>.45)
})
}
function crewPoll(list){
 const shot=prefs.swap?2:1,slide=prefs.swap?1:2;let stop=false,skip=false
 HU.forEach((h,i)=>{
  if(h.pad<0)return;const g=list.find(g=>g.index===h.pad)
  if(!g){if(!h.gone){h.gone=true;stop=true;crewNote='Player '+(h.n+1)+'’s controller turned off. Turn it back on, or keep playing and the computer takes over.'}return}
  if(h.gone){h.gone=false;const q=P.filter(p=>p.k===h.k&&p.j&&hIdx(p)<0||p===meOf(i));if(HU.some((o,n)=>n!==i&&!o.gone&&meOf(n)===meOf(i))&&q.length)setMe(i,nearest(q.filter(p=>p!==meOf(i)).length?q.filter(p=>p!==meOf(i)):q,B))}
  const b=g.buttons.map(x=>x.pressed||x.value>.45),was=prevOf[g.index]||b.map(()=>true),tap=n=>b[n]&&!was[n],up=n=>!b[n]&&was[n];prevOf[g.index]=b;if(!b.some(Boolean))h.armed=true
  const x=g.axes[0]||0,y=g.axes[1]||0,d=Math.hypot(x,y),z=prefs.dead/100,k=d>z?Math.min(1,(d-z)/(1-z))/d:0
  asH(i,()=>{axes=[x*k,y*k];rt=!!b[7];padNow=g})
  if(!h.armed)return
  if(tap(9)){stop=true;return}if((reel||fiesta)&&tap(0)){skip=true;return}if(tap(8))camera()
  const u=g.axes[2]||0,v=g.axes[3]||0,rs=Math.hypot(u,v),id='pad'+i
  if(b.some((q,n)=>q!==!!was[n])||rs>.7||b[0]||b[6]||b[5])doH(i,()=>{
   if(tap(0)){if(me===owner){padDown=0;beginPass(id)}else padDown=clock+.001}if(up(0)){if(padDown&&clock-padDown<.2&&me!==owner&&!(freeze>0)&&!flight&&!fire&&!showTime)hit(me);padDown=0;sendPass(id)}
   padGuard=!!(b[6]||b[0]&&padDown&&clock-padDown>=.2);padCall=!!b[5]&&me!==owner
   if(rs>.7){if(!h.flick)flickSwitch(u,v);h.flick=true}
   if(tap(4)&&me!==owner)act(false)
   if(tap(5))juke();if(tap(3))throughPass();if(tap(11))rsClick();if(tap(slide))slideTackle(me);if(tap(shot))press(id);if(up(shot))release(id)})
  else asH(i,()=>{padGuard=padCall=false})
  if(rs<.4)h.flick=false
 })
 if(skip)skipReplay();if(stop){pauseGame();if(crewNote){$('panel').insertAdjacentHTML('afterbegin','<p class=crewNote>'+crewNote+'</p>');crewNote=''}}
}
// ---------- the join screen ----------
let crewNote='',joinMsg=''
function joinScreen(){
 crew=[];joinMsg='';if(inspect3)toggle3();unlock();mode='join';$('menu').hidden=$('home').hidden=true;document.activeElement?.blur?.();let L=[];try{L=[...navigator.getGamepads?.()||[]].filter(g=>g&&g.buttons)}catch{}for(const g of L)prevOf[g.index]=g.buttons.map(()=>true);joinDraw()
}
function joinDraw(){
 const side=k=>{const L=crew.filter(c=>c.k===k),slot=c=>c?'<div class="seat in'+(c.fresh?' pop':'')+'" style="--p:'+PCOL[c.n]+'"><b>P'+(c.n+1)+'</b><span>'+(c.pad<0?'Keyboard':'Controller '+(c.pad+1))+'<small>'+(c.ready?'READY!':c.pad<0?'Enter when ready':'A when ready · ◀ ▶ switch team')+'</small></span>'+(c.ready?'<i>✓</i>':'')+'</div>':'<div class=seat><b>+</b><span>Open<small>Press A to join</small></span></div>';return slot(L[0])+slot(L[1])}
 panel('Who’s Playing?','<div class=joinBox><section style="--c:'+T[0].c+'">'+crest(0,'big')+'<h2>'+esc(T[0].name)+'</h2>'+side(0)+'</section><div class=joinVs><b>VS</b></div><section style="--c:#ff5270"><div class=rivalQ>?</div><h2>The Rivals</h2>'+side(1)+'</section></div><p class=joinHelp>'+(joinMsg||'Every player presses <b>A</b> on their own controller. Two on each team at most. The computer plays everybody else.')+'</p><div class=joinRow>'+(crew.some(c=>c.pad<0)?'':'<button onclick="joinKey()">Join with the keyboard</button>')+'<button class="hot shine" '+(crew.length>1?'':'disabled ')+'onclick="joinGo()">Pick the match ▶</button></div>','joinLeave()','Back ×');for(const c of crew)c.fresh=false;$('panel').classList.add('joinPanel')
}
const joinRoom=k=>crew.filter(c=>c.k===k).length<2
function joinAdd(pad){
 if(crew.length>3||crew.some(c=>c.pad===pad))return;const used=crew.map(c=>c.n),n=[0,1,2,3].find(i=>!used.includes(i)),h=crew.filter(c=>!c.k).length,k=pad<0?0:h<=crew.length-h&&joinRoom(0)?0:joinRoom(1)?1:0
 if(pad<0&&!joinRoom(0)){const m=crew.find(c=>!c.k);if(joinRoom(1))m.k=1;else return}
 crew.push({pad,k,n,ready:false,fresh:true});joinMsg='';sound(660+n*110,.09);smp('check',.4,{rate:1.2});joinDraw()
}
const joinKey=()=>{joinAdd(-1);document.activeElement?.blur?.()}
function joinMove(c,k){if(c.k===k)return;if(c.pad<0){joinMsg='The keyboard always plays for '+esc(T[0].name)+'.';joinDraw();return}if(!joinRoom(k)){joinMsg='That team already has two players.';joinDraw();return}c.k=k;c.ready=false;joinMsg='';sound(520,.06);joinDraw()}
function joinReady(c){c.ready=!c.ready;sound(c.ready?880:440,.08);joinMsg=crew.length<2?'Need one more player. Press A on another controller.':'';joinDraw();if(crew.length>1&&crew.every(q=>q.ready))joinGo()}
function joinGo(){
 if(crew.length<2)return;if(!crew.some(c=>!c.k)){for(const c of crew)c.ready=false;joinMsg='Somebody has to play for '+esc(T[0].name)+'. Push ◀ to switch.';joinDraw();return}
 mpSetup()
}
function mpSetup(foe){$('panel').classList.remove('joinPanel');for(const c of crew)c.ready=false;mode='home';openSetup.crew=true;try{openSetup('quick',foe)}finally{openSetup.crew=false}}
function joinLeave(){crew=[];$('panel').classList.remove('joinPanel');home()}
function joinPoll(list){
 for(const g of list){
  const b=g.buttons.map(x=>x.pressed||x.value>.45),was=prevOf[g.index]||b.map(()=>true),tap=n=>b[n]&&!was[n],x=g.axes[0]||0,c=crew.find(c=>c.pad===g.index),fl=joinPoll.f??={};prevOf[g.index]=b;if(b.some(Boolean))setPadPlay(true)
  const go=Math.abs(x)>.6?Math.sign(x):tap(14)?-1:tap(15)?1:0,push=go&&(tap(14)||tap(15)||!fl[g.index]);fl[g.index]=Math.abs(x)>.45
  if(c){if(tap(0)||tap(9)){joinReady(c);if(mode!=='join')return}else if(tap(1)){crew.splice(crew.indexOf(c),1);joinDraw()}else if(push)joinMove(c,go>0?1:0)}
  else if(tap(0)||tap(9))joinAdd(g.index);else if(tap(1)&&!crew.length){joinLeave();return}
 }
 for(const c of [...crew])if(c.pad>=0&&!list.some(g=>g.index===c.pad)){crew.splice(crew.indexOf(c),1);joinDraw()}
}
window.addEventListener('keydown',e=>{if(mode!=='join'||e.repeat)return;const c=crew.find(c=>c.pad<0);if(e.code==='Escape'){joinLeave()}else if(!c&&(e.code==='Space'||e.code==='Enter')&&!document.activeElement?.closest?.('button')){e.preventDefault();joinKey()}else if(c&&e.code==='Enter'&&!document.activeElement?.closest?.('button')){e.preventDefault();joinReady(c)}})

let club=0,slot=0,tab=0,spin=.12,celebrating=false,turning=false
const kitPatterns=['Solid','Stripes','Hoops','Sash','Halves','Checkers','Chevron','Fade']
const crests=['Number','Star','Heart','Bolt','Crown','Ball','None']
const outfits=[['Lagoon','#008e96','#7fffe7','#12213e'],['Cherry','#d61b42','#ffc541','#310d23'],['Galaxy','#3620b6','#e462ff','#0b0b29'],['Ice','#effaff','#3eb9ff','#0b367a'],['Volt','#c3f631','#202a48','#0c1831']]
const kitPool=()=>club?T[club].p:T[0].p.concat(data.bench)
const kitMember=()=>kitPool()[slot]
const kitNumber=p=>p.kit?.number??(NUMS[p.face]??[1,4,7,8,10][slot])
const teamLabel=(p)=>p.name
function kitSave(){
 save();$('saved').textContent=stored?'✓ Saved on this device':'Session only'
 $('previewName').textContent=kitMember().name+'   /   #'+kitNumber(kitMember())
 $('pselect').options[slot].textContent=kitMember().name
 $('tselect').options[club].textContent=T[club].name
 board()
}
function kitChange(key,value){
 const a=T[club],p=kitMember()
 if(key==='team')a.name=value.trim()||a.name
 else if(key==='name')p.name=value.trim().replace(/[<>"]/g,'')||p.name
 else if(key==='c'||key==='trim')a[key]=value
 else if(tab===2){data.arena??={};data.arena[key]=value}
 else{let target=tab===0?a:p;target.kit??={};target.kit[key]=value}
 kitSave()
}
function locker(i=0){
 if(inspect3)toggle3()
 club=i;slot=0;tab=0;spin=.12;celebrating=turning=false;mode='locker'
 $('menu').hidden=$('home').hidden=true
 $('panel').classList.add('clubPanel')
 panel('Locker room','<div class=clubGrid><section id=kitLook><div id=kitStage></div><b id=previewName></b><div class=kitTools><button onclick="spin-=.72">↶</button><button onclick="spin+=Math.PI">Flip</button><button onclick="spin+=.72">↷</button><button onclick="celebrating=!celebrating">Celebrate</button></div></section><section id=kitForm><div class=krow><select id=tselect aria-label="Team" onchange="club=+this.value;slot=0;redress()"></select><select id=pselect aria-label="Player" onchange="slot=+this.value;redress()"></select><button id=mkBtn class="hot shine" onclick="createPlayer()">＋ Create a player</button></div><nav id=kitTabs></nav><div id=choices></div><div class=krow><small id=saved></small><button onclick="closeLocker();show(club)">Team stats</button></div></section></div>','closeLocker()','Done ✓')
 redress()
}
function closeLocker(){
 $('panel').classList.remove('clubPanel');$('panel').innerHTML='';home()
}
function redress(){
 const a=T[club],p=kitMember();if(tab===3&&!made(p))tab=1;$('mkBtn').disabled=customs().length>=CUSTOM_MAX;const inherited={shirt:a.c,shorts:a.trim,stripe:'#ffffff',socks:'#fff9ef',boot:'#18142a',cuff:'#ffcf29',ink:'#ffffff',crestColor:'#ffcf29',keeper:a.c,...a.kit}
 const k=tab===2?{sky:'golden',grass:'#5d8f3c',ball:'#ffffff',park:'Franklin Field',duration:300,pace:1,...data.arena}:tab===1?{...inherited,...p.kit}:inherited
 const opts=(arr,selected)=>arr.map((n,i)=>'<option value="'+i+'" '+(i===selected?'selected':'')+'>'+esc(n)+'</option>').join('')
 $('tselect').innerHTML=opts(T.map(t=>t.name),club)
 $('pselect').innerHTML=opts(kitPool().map(o=>o.name),slot)
 $('kitTabs').innerHTML=['Team kit','Player','Match',...(made(p)?['Look']:[])].map((n,i)=>'<button class="'+(tab===i?'hot':'')+'" onclick="tab='+i+';redress()">'+n+'</button>').join('')
 function textBox(label,id,v,max=15){return '<label>'+label+'<input maxlength="'+max+'" value="'+esc(v)+'" onchange="kitChange(\''+id+'\',this.value)"></label>'}
 function select(label,id,choices,n=0,str=false){return '<label>'+label+'<select id="k'+id+'" onchange="kitChange(\''+id+'\','+(str?'this.selectedOptions[0].textContent':'+this.value')+')">'+opts(choices,n)+'</select></label>'}
 function dye(label,id,v){return '<label class=dye>'+label+'<input type=color id=k'+id+' value="'+(v||k[id])+'" oninput="kitChange(\''+id+'\',this.value)"></label>'}
 let controls=''
 if(tab===2){
 controls=textBox('Stadium','park',k.park,22)+'<label>Kick-off<select id=ksky onchange="kitChange(\'sky\',[\'golden\',\'day\',\'night\'][+this.value])">'+opts(['Golden hour','Daytime','Under the lights'],['golden','day','night'].indexOf(k.sky))+'</select></label>'+dye('Grass','grass')+dye('Ball','ball')+'<label>Half length<select onchange="kitChange(\'duration\',+this.value)">'+[60,120,180,300,480,600].map(x=>'<option value='+x+(x===k.duration?' selected':'')+'>'+x/60+' min</option>').join('')+'</select></label><label>Run speed<select onchange="kitChange(\'pace\',+this.value)">'+[.85,1,1.15,1.3].map((x,i)=>'<option value='+x+(x===k.pace?' selected':'')+'>'+['Relaxed','Turbo','Faster','Maximum'][i]+'</option>').join('')+'</select></label><label>Replays<select onchange="kitChange(\'replays\',+this.value)">'+opts(['Party and 3 replays','Party and 3 replays, always','Off','Party and 1 replay'],k.replays||0)+'</select></label>'
 }else{
 controls=tab===0?textBox('Team name','team',a.name,24)+dye('Keeper','keeper'):textBox('Player name','name',p.name)+'<label>Number<input type=number min=1 max=99 value="'+kitNumber(p)+'" onchange="this.value=Math.round(clamp(+this.value,1,99));kitChange(\'number\',+this.value)"></label>'
 controls+=select('Pattern','pattern',kitPatterns,k.pattern||0)+select('Crest','crest',crests,crests.indexOf(k.crest||(tab===1&&p.face===0?'Star':'Number')),true)
 controls+=dye('Jersey',tab?'shirt':'c',k.shirt)+dye('Design','stripe')+dye('Shorts',tab?'shorts':'trim',k.shorts)+dye('Socks','socks')+dye('Boots','boot')+dye('Trim','cuff')+dye('Number','ink')+dye('Badge','crestColor')
 if(tab===1)controls+=dye('Hair','hair',k.hair||'#66351c')+dye('Skin','skin',k.skin||'#ffbc87')+select('Celebration','dance',['Signature','Spin','Super jump','Airplane'],k.dance||0)+'<label>Size<input type=range min=".85" max="1.15" step=".05" value="'+(k.size||1)+'" oninput="kitChange(\'size\',+this.value)"></label>'
 }
 if(tab===3){$('choices').innerHTML=creatorForm(p);kitSave();return}
 $('choices').innerHTML=(tab===0?'<div class=swatches>'+outfits.map(([n,c,b],i)=>'<button title="'+n+'" style="background:linear-gradient(115deg,'+c+' 60%,'+b+' 60%)" onclick="preset('+i+')">'+n+'</button>').join('')+'</div>':'')+'<div class=kitFields>'+controls+'</div><div class=krow><button onclick="restoreKit()">'+['Reset team kit','Use team kit','Reset match'][tab]+'</button>'+(tab===1?'<button onclick="kitChange(\'letter\','+(k.letter===false)+');redress()">'+(k.letter===false?'Show':'Hide')+' name on back</button>':tab===0?'<small>Player overrides take priority</small>':'<small>Quick Test stays at 30s</small>')+'</div>'
 kitSave()
}
function preset(i){
 const a=T[club],[name,c,stripe,trim]=outfits[i];a.c=c;a.trim=trim;a.kit={...a.kit,stripe,pattern:i+1};redress()
}
function restoreKit(){
 if(tab===0){const a=T[club];a.c=['#0ebcb6','#ff5270','#a198ff','#37dafa'][club];a.trim='#121e35';a.kit={}}
 if(tab===1){const k=kitMember().kit||{};kitMember().kit={number:k.number,hair:k.hair,skin:k.skin,eyes:k.eyes,freckles:k.freckles,dance:k.dance,size:k.size}}
 if(tab===2)data.arena={}
 redress()
}
function kitFrame(dt){
 clock+=dt
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0a1730';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height)
 const stage=$('kitStage');if(!stage)return
 const p=kitMember(),team=T[club],w=stage.clientWidth,h=stage.clientHeight
 const ratio=1200*h/Math.max(w,1)
 if(!window.renderSquad){stage.textContent='3D preview needs WebGL 2';return}
 window.renderSquad(ctx,{dressing:true,w:Math.round(w*1.4),h:Math.round(h*1.4),H:ratio,zoom:Math.min(12,ratio/(celebrating?137:111)),ca:1,sa:0,cs:.995,sn:.1,x:0,y:0,clock,show:true,angle:spin},[{p:{p,team,dir:1,x:0,y:0,k:club?1:0,j:slot,run:0,boot:0,fx:0,fy:1},win:celebrating}])
}


let recentStop=0,rsWindow=0,fireDrill=-1,drillWait=0,flashBadge='',badgeAge=0
function chooseFire(i){
 if(mode!=='play'||freeze>0||reel||fire||flight||showTime||fireDrill>=0)return
 const q=P.find(p=>who(p)===i)
 if(!q||!q.j||q.stun>0||q.slide||me===owner||taken(q))return
 me=q;hint(q.p.name.toUpperCase())
}
function counterSave(p){
 dadSave(p)
 if(!p.k&&!p.j&&!rsWindow)recentStop=.9
 if(!p.k&&!p.j&&rsWindow>0){recentStop=0;
  badge(p,3);rsWindow=0;boxWait=3;boxPulse=.55
  hint('RS POWER SAVE!');voice('box',true)
 }
}
function fireSchool(){
 if(mode!=='home')return
 if(inspect3)toggle3()
 match={...plainMatch(),type:'test'};sides=null
 shortMatch=true;halfLength=120;fullTime=false;fireDrill=0
 const pool=T[0].p.concat(data.bench)
 const line=[3,4,2,1,0].map(i=>pool.find(p=>p.face===i))
 squad();P.slice(0,5).forEach((p,j)=>p.p=line[j])
 reset();startMatch();lesson(0)
}
function lesson(n){
 fireDrill=n;clearInput();reset();freeze=0;goal=-1;rsWindow=0;drillWait=0
 $('call').textContent='';$('drill').hidden=false
 const a=P[9]
 P.forEach((q,j)=>{q.x=430+j*42;q.y=topY+70;q.cool=q.grace=0})
 me=P[[3,1,1,2,4][n]]
 me.x=400;me.y=252;owner=lastTouch=a;a.x=437;a.y=252
 if(n===1){a.x=500;owner=lastTouch=P[8]}
 if(n===2){P[0].x=left+14;P[0].y=252;a.x=left+76;a.y=252;me.x=left+200}
 if(n===3){me.x=right-375;me.y=252;P[4].x=right-211;P[4].y=252;owner=lastTouch=me;P[5].x=right-15;P[5].y=topY+75}
 B.x=owner.x+owner.dir*16;B.y=owner.y;B.z=9
 camX=B.x;camY=B.y
 promptLesson()
}
function promptLesson(){
 const prompts=['Jovie · Tap A, B or Tackle to steal','Matt · Slide with X, V or Slide','Dad · Click RS or R for a clothesline','Mom · Tap A, X on keyboard or Pass','Charlie · Tap B, Space or Shoot','BLUE FIRE · Play with +20% for 45 seconds']
 $('drill').textContent=prompts[fireDrill]||''
}
function drillStep(dt){
 if(fireDrill<0||fireDrill>=5)return false
 if(fireDrill<3&&medals.has([1,4,3][fireDrill])){
  drillWait+=dt;if(drillWait>.5)lesson(fireDrill+1);return true
 }
 if(fireDrill===4&&owner===me)return false
 if(fireDrill===4)return false
 if(fireDrill===3&&owner===P[4]){fireDrill=4;promptLesson();return true}
 if(fireDrill===3&&!owner)return false
 for(let p of P){
  p.cool=Math.max(0,p.cool-dt);p.stun=Math.max(0,p.stun-dt)
  if(p.down)p.down.age+=dt
  if(p.slide)glide(p,dt)
 }
 if(passHeld)passLevel=Math.min(1,passLevel+dt/.86)
 if(fireDrill===1&&me.x>520&&!me.slide)lesson(1)
 return true
}

function starters(){
 const all=T[0].p.concat(data.bench)
 T[0].p=[3,4,2,1,0].map(i=>all.find(p=>p.face===i));data.bench=all.filter(p=>p.face>4)
 save();squad();reset();lineup()
}
function face3(p,cls='portrait'){const k=window.portrait?.(p,T[0]);return k?'<div class="'+cls+' p3" style="background:center/cover url('+k.url+')"></div>':'<div class='+cls+(p.face<8?' style="background-position:'+(p.face%4*100/3)+'% '+(p.face>3?100:0)+'%"':'')+'></div>'}
function lineup(first=-1){
 choice=first
 let pool=T[0].p.concat(data.bench)
 let cards=pool.map((p,j)=>'<button class="'+(first===j?'chosen':p.face===0?'star':'')+'" onclick="trade('+j+')"><small class="'+(p.face===0?'hero':'')+'">'+(p.face===0?'★ ':'')+(['Keeper','Defender','Left wing','Right wing','Striker'][j]||'Bench')+'</small>'+face3(p)+'<b>'+esc(p.name)+'</b><small>'+(made(p)?PERKS.find(k=>k[0]===p.perk)?.[1]:skills[p.face])+'</small><small>'+p.g+' G · '+p.a+' A · +'+p.l+' SKILL</small></button>').join('')
 panel('Family lineup','<div class=row><button onclick="starters()">Family Fire lineup</button><button class=shine onclick="createPlayer()">＋ Create a player</button><div id=pick>'+(first<0?'Tap two players to swap positions. Names, stats and skill levels move with them.':'Swap <b>'+esc(pool[first].name)+'</b> with another player. Tap again to cancel.')+'</div></div><div id=familyGrid>'+cards+'</div><p>Family Fire needs Charlie’s goal, Mom’s assist, Jovie’s steal or interception, Matt’s slide hit and any save by Dad as keeper. Dad can also set it off by himself: two saves in a row without giving up a goal, or a clothesline (RS or R) on a rival at the goal. Start all five together.</p><p><b>Share the ball</b> · If nobody passes for a whole half, or Charlie scores ten in a row, the family gets sad and slows down on defense. Finished passes, an assist or a teammate’s goal win them back. Go up by more than three and the rivals play harder.</p><p> Uncle Conner runs faster, Grandpa has a wider first touch, Grandma recovers faster, Leo jukes more often and Connor reaches more shots in goal.</p>')
}
function trade(n){
 if(choice<0){lineup(n);return}
 let pool=T[0].p.concat(data.bench)
 ;[pool[n],pool[choice]]=[pool[choice],pool[n]]
 T[0].p=pool.slice(0,5);data.bench=pool.slice(5)
 save();squad();reset();lineup()
}
function show(i){
let a=T[i],field=(o,j,key='name')=>`<input type=${key=='name'?'text':'color'} maxlength=12 value="${esc(o[key])}" onchange="edit(${i},${j},'${key}',this.value)">`
panel('Locker room',`<div class=row><select onchange="show(+this.value)">${T.map((t,n)=>'<option value='+n+(n===i?' selected':'')+'>'+esc(t.name)+(n?'':' • You')+'</option>').join('')}</select>${field(a,-1)} Shirt ${field(a,-1,'c')} Shorts ${field(a,-1,'trim')}</div><table><tr><th>Role</th><th>Name</th><th>Goals</th><th>Ast</th><th>Hits</th><th>Saves</th><th>Skill</th></tr>${a.p.map((p,j)=>'<tr><td>'+POS[j]+'</td><td>'+field(p,j)+'</td><td>'+[p.g,p.a,p.t,p.s,'+'+p.l].join('</td><td>')+'</td></tr>').join('')}</table><p>Each match with a goal, assist, two hits or two saves adds one skill level. Each level adds 3% speed and shot power, up to +5. Bonuses reset next season. Pick distinct shirt colors.</p>`)}
function closePanel(){$('panel').hidden=true}
function next(){data.bench.forEach(p=>p.g=p.a=p.s=p.t=p.l=0);data.season++;data.log=[];data.po=null;T.forEach(a=>{a.pts=a.gf=a.ga=a.w=a.d=0;a.p.forEach(p=>p.g=p.a=p.s=p.t=p.l=0)});save();home()}
function result(a,b,x,y){a.gf+=x;a.ga+=y;if(x>y){a.w++;a.pts+=3}else if(x===y){a.d++;a.pts++}}
function simPair(a,b){let s=[0,0];[a,b].forEach((t,k)=>{for(let n=0;n<9;n++){let p=t[1+Math.floor(rand()*4)],q=(k?a:b);if(rand()<.28+.025*p.p.l){s[k]++;p.g++;let other=t[1+Math.floor(rand()*4)];if(other!=p)other.a++}else if(rand()<.5)q[0].s++;else q[1+Math.floor(rand()*4)].t++}});return s}
function simulate(){score=simPair(P.slice(0,5),P.slice(5));finish()}
function recordResult(){
let b=opp(),[u,v]=[1,2,3].filter(i=>i!==b),other=[u,v].map(i=>T[i].p.map(p=>({p,g:0,a:0,t:0,s:0}))),[x,y]=simPair(...other)
result(T[u],T[v],x,y);result(T[v],T[u],y,x);result(T[0],T[b],...score);result(T[b],T[0],score[1],score[0])
let notes=[];for(let q of [...P,...other.flat()]){let p=q.p;for(let k of ['g','a','t','s'])p[k]+=q[k];if((q.g||q.a||q.t>=2||q.s>=2)&&p.l<5){p.l++;if(q.k===0)notes.push(esc(p.name)+' +'+p.l)}}
data.log.push({score:score.slice()});save();return {b,notes}
}
let finalResult=null
function finish(){
const {b,notes}=finalResult||recordResult();finalResult=null;home();panel(score[0]>score[1]?'Victory!':score[0]===score[1]?'Draw':'Defeat','<h1>'+esc(T[0].name)+' <b>'+score.join(' – ')+'</b> '+esc(T[b].name)+'</h1><p>Skill upgrades · '+(notes.join(' / ')||'None this match')+'</p>'+honorList()+'<button onclick="show(0)">Player stats</button>','home();league()','Season bracket ▶')}
let shortMatch=false,fullTime=false,finalAge=0,mvp=null,filmGuard=0,halfLength=300
let fly=0
function start(quick=false,cfg=null){
 if(mode!=='home'||!cfg&&!quick&&data.log.length>=6)return
 match=cfg||{...plainMatch(),type:quick?'test':'season'};sides=cfg?.sides||null
 if(inspect3)toggle3()
 clearMic();clearInput();unlock();shortMatch=quick||match.type==='quick';halfLength=cfg?.dur||(quick?30:(data.arena?.duration||300))
 fullTime=false;mode='intro';$('panel').hidden=true;$('menu').hidden=$('home').hidden=true;$('flySkip').hidden=false
 introPlan=null;fly=0;fx('whistle');voice(match.type==='cup'?['cupqf','cupsf','cupfinal'][data[cupKey].round]:'intro',true);if(isLHS())voice('why'+match.foe,true);squad();if(!match.type.startsWith('t')&&MON.test(P[0].team.name)&&match.type!=='cup')voice('monsters',true);reset();board()
}
function kickoff(){
 if(mode!=='intro')return
 $('flySkip').hidden=true;squad();reset();startMatch()
}
function fullWhistle(){
 if(fullTime)return
 time=0;fullTime=true;review=false;mode='finale';latchFire();finalAge=0;clearInput()
 $('call').textContent='';$('pause').hidden=$('pad').hidden=$('camera').hidden=true
 $('skip').hidden=false;$('skip').textContent=match.mp?'See stats ▶':'Medals ▶'
 const rating=p=>p.g*4+p.a*3+p.s*2.4+p.blocks*1.8+p.t*1.6+p.intercepts*1.2+p.done*.18+p.offHits*.2
 mvp=P.reduce((a,b)=>rating(a)>=rating(b)?a:b)
 focusRow=P.indexOf(mvp);if(match.type==='season')finalResult=recordResult();const wasFinal=cupFinal()
 for(const p of P)if(!p.j&&!(match.reg||score)[1-p.k])praise(p,'sheet',4)
 micQueue=[];paWait=[];lowerTime=0;board()
 const won=score[0]>score[1],rd=match.type==='cup'?data[cupKey].round:-1;fx('whistle')
 voice(wasFinal&&won?'champs':score[0]===score[1]?'draw':won?MON.test(P[0].team.name)&&rand()<.6?'monwin':'win':rd>=0?'cupout':'loss',true)
 if(won&&rd>=0&&rd<2)voice(['cupadv1','cupadv2'][rd],true)
 showPlan=null;match.golden=false;goal=-1;fire=null;flight=null
}

function closeMatch(){
 if(!fullTime)return
 fullTime=false;$('skip').textContent='See stats ▶';$('camera').hidden=false
 $('panel').classList.remove('intermission');closePanel()
 if(match.type==='cup'){cupRecord(score,match.wentGolden);shortMatch=false;afterMatch();return}
 if(match.type==='quick'||match.type==='career'){shortMatch=false;halfLength=300;afterMatch();return}
 if(shortMatch){shortMatch=false;halfLength=300;home();return}
 finish()
}


function startMatch(){if(inspect3)toggle3();if(match.type==='season'&&data.log.length>=6)return;clearMic();startHeat();goalLog=[];shotLog=[];lastShot=null;Object.assign(sheet,{shot:-1,team:'all',pos:'all',res:'All',tl:'All'});unlock();half=1;fx('whistle');voice(has('rules')?'rules':'start',true);houseCall=false;mode='play';time=halfLength;score=[0,0];freeze=.75;energy=1;$('menu').hidden=$('home').hidden=$('panel').hidden=true;$('pad').hidden=$('pause').hidden=false;$('call').textContent=match.flip?'← GO!':'GO! →';board()}
function clearInput(){padGuard=padCall=false;padDown=touchTackle=0;stopPass();cancelShot();joy=[0,0];keys={};boost=false;$('knob').style.transform=''}
function pauseGame(){if(mode!='play'&&mode!=='blitz')return;mode='pause';clearInput();$('pause').hidden=true;pauseMenu()}
function pauseMenu(){panel('Time out','<p>Family Fire · Tap a task to select that player off the ball. D-pad up Charlie, down Jovie, left Mom, right Matt. House rules: anyone can check any rival. Dad lights Family Fire by himself with two saves in a row, or a clothesline (RS or R) at the goal. Goals and assists count across both halves.</p><p>With the ball: X pass, Z (or Y on Xbox) through ball, C juke, R clothesline, hold Space and release in green to shoot. Without it: hold C to contain, tap Space to tackle, hold F for a second man, V slides, X switches. Shift is turbo.</p><button class=hot onclick="liveStats()">Match stats</button> <button onclick="padSetup()">Xbox & audio</button> <button onclick="home()">Quit match</button>','resume()','Resume ▶')}
function resume(){unlock();mode=bz?'blitz':'play';closePanel();$('pause').hidden=false}
document.onvisibilitychange=()=>{if(document.hidden)pauseGame()};window.onblur=pauseGame
function direction(){let x=axes[0]+joy[0]+ +(keys.KeyD||keys.ArrowRight||0)- +(keys.KeyA||keys.ArrowLeft||0),y=axes[1]+joy[1]+ +(keys.KeyS||keys.ArrowDown||0)- +(keys.KeyW||keys.ArrowUp||0),d=Math.max(1,Math.hypot(x,y))*(match.flip?-1:1);if(MIR)x=-x;return [x/d,y/d]}
let pointer
function drag(e){if(pointer!==e.pointerId)return;let r=$('stick').getBoundingClientRect(),w=r.width/2,x=e.clientX-r.left-w,y=e.clientY-r.top-w,d=Math.max(w*.6,Math.hypot(x,y));joy=[x/d,y/d];$('knob').style.transform='translate('+x/d*w*.55+'px,'+y/d*w*.55+'px)'}
$('stick').onpointerdown=e=>{pointer=e.pointerId;e.currentTarget.setPointerCapture(pointer);drag(e)};$('stick').onpointermove=drag;$('stick').onlostpointercapture=()=>{joy=[0,0];pointer=null;$('knob').style.transform=''}
$('turbo').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);boost=true};$('turbo').onlostpointercapture=()=>boost=false
$('thru').onpointerdown=e=>{e.preventDefault();throughPass()}
$('pass').onpointerdown=e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);beginPass(e.pointerId)}
$('pass').onpointerup=e=>sendPass(e.pointerId)
$('pass').onpointercancel=$('pass').onlostpointercapture=e=>{if(passKey===e.pointerId)stopPass()}
$('juke').onpointerdown=()=>owner===me||scoopNear()?juke():slideTackle(me);$('keeper').onpointerdown=rsClick
$('shoot').onpointerdown=e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);if(me!==owner)touchTackle=clock+.001;press(e.pointerId)}
$('shoot').onpointerup=e=>{touchTackle=0;release(e.pointerId)}
$('shoot').onpointercancel=$('shoot').onlostpointercapture=e=>{touchTackle=0;if(source===e.pointerId)cancelShot()}
window.onkeydown=e=>{if(!e.repeat&&skippable()&&!/^(Space|Escape|Shift|Control|Alt|Meta)/.test(e.code)&&!(mode==='intro'&&e.code==='Enter'))wrongSkip();if(mode==='blitz'){if(/^(Arrow|Space|Enter)/.test(e.code))e.preventDefault();keys[e.code]=true;if(!e.repeat){if(e.code==='Escape')pauseGame();if(/^(Space|Enter|KeyX)$/.test(e.code))bzPress()}return}if(mode==='locker'){if(e.code==='Escape')closeLocker();return}if(mode==='setup'){if(e.code==='Escape')leaveSetup();return}
if(mode==='play'&&/^Digit[1-5]$/.test(e.code)){chooseFire(+e.code.slice(-1)-1);return}if((mode==='intro'||mode==='finale')&&['Enter','Escape','Space'].includes(e.code)){e.preventDefault();if(!e.repeat){if(mode==='intro')kickoff();else afterFinale()}return}if((reel||fiesta)&&e.code==="Space"){e.preventDefault();skipReplay();return}if(mode==='half'||mode==='walk'){statKeys(e);return}if(mode!='play')return;e.preventDefault();keys[e.code]=true;if(!e.repeat){if(e.code=='Escape')pauseGame();if(e.code=='Space'){keys.spaceAt=clock;press('key')};if(e.code=='KeyX')beginPass('key');if(e.code=='KeyC')juke();if(e.code=='KeyZ')throughPass();if(e.code=='KeyV')slideTackle(me);if(e.code=='KeyR')rsClick()}};window.onkeyup=e=>{keys[e.code]=false;if(mode==='blitz'){if(/^(Space|Enter|KeyX)$/.test(e.code))bzRelease();return}if(e.code=='KeyX')sendPass('key');if(e.code==='Space')release('key')}
function field(k){return P.filter(p=>p.k===k&&p.j&&p.stun<=0&&!p.slide)}
function kick(p,target,speed,shot){if(shot)p.shots++;else p.passes++;
cancelShot();jukeTime=0;p.boot=.22;let d=Math.max(1,dist(p,target));if(!shot)speed=Math.max(speed,Math.min(1290,535+.45*d))*(who(p)===2?1.12:1);
speed*=powerOf(p)*(shot?1.16:1.25)*(1+lift(p.k,shot?'power':'pass'));if(shot)logShot(p);clearLink();B={heavy:shot&&lift(p.k,'power')>0,origin:p.x,z:9,vz:shot?90:45,x:p.x,y:p.y,vx:(target.x-p.x)*speed/d,vy:(target.y-p.y)*speed/d,shot,pass:!shot,attempt:shot};owner=null;lastTouch=p;lock=.115;p.cool=.35;fx(shot?'kick':'pass');if(!shot&&!p.k)me=taken(target)?me:target
}
function take(p){clearLink();receive(p);p.slide=null;p.intent=0;cancelShot();jukeTime=0;B.charged=false;B.over=false;B.z=9;B.vz=0;B.origin=null;assist=lastTouch?.k===p.k&&lastTouch!==p?lastTouch:null;owner=lastTouch=p;p.cool=.27;B.thru=null;B.roll=false;if(HU)mpTake(p);else if(!p.k){me=p;if(!p.j&&mode==='play'&&fireDrill<0){p.held=0;hint(padNow?'YOU ARE THE GOALIE · A THROW · B PUNT':'YOU ARE THE GOALIE');noticeTime=1.5}}else if(p.j&&me&&fireDrill<0&&clock>autoSwitch&&dist(me,p)>430){const q=bestGuard();if(q){me=q;autoSwitch=clock+1.2}}B.shot=false}
let hitStop=0
function ramBy(q,dx,dy){ // whoever landed the hit drives through it
 const a=P.filter(a=>a.k!==q.k&&a.j&&!a.down&&!a.slide&&!a.line&&dist(a,q)<74).sort((a,b)=>dist(a,q)-dist(b,q))[0];if(a)a.ram={age:0,side:Math.sign((q.x-a.x)*a.fy-(q.y-a.y)*a.fx)||1}}
function bumpBoth(a,b,nx,ny,f){a.bump={x:-nx,y:-ny,age:0,f};b.bump={x:nx,y:ny,age:0,f};a.bumpAt=b.bumpAt=clock+.55
 const v=nearVol(a);smp('check',.42*v*f,{rate:.95+rand()*.2,pan:panOf(a)});puff((a.x+b.x)/2,(a.y+b.y)/2,16,15*f,'#dfe8c4',{o:.3});if(a===me||b===me)rumble(.22*f,70)}
function fallBack(q,dx,dy,duration,seated=false){const behind=(q.fx||0)*dx+(q.fy||0)*dy>.45&&q.j;ramBy(q,dx,dy);if(duration>.9&&mode==='play')hitStop=.075;q.dive=q.bump=null;
 crushHit(q,duration>1.2?1.35:.55+duration*.62);if(duration>.95&&Math.random()<.45)voice('hurt');q.stun=duration;q.down={dx,dy,age:0,duration,seated,style:behind?2:rand()<.4?1:0};q.moving=false;q.slide=null;q.intent=0;q.boot=0
}
function keeperPush(){
 if(mode!=='play'||showTime||fire||freeze>0)return
 let keeper=P[0]
 if(recentStop>0&&owner===keeper&&!field(1).some(q=>dist(q,keeper)<96)){recentStop=0;badge(keeper,3);boxWait=3;boxPulse=.55;hint('RS POWER SAVE!');voice('box',true);return}if(boxWait>0||keeper.stun>0){hint('KEEPER RECOVERING');return}
 let a=field(1).filter(q=>q.x<=left+BOXD&&Math.abs(q.y-252)<=BOXW)
 rsWindow=1.8
 if(!a.length){hint('RS READY · 1.8s');boxPulse=.55;return}
 const q=a.includes(owner)?owner:nearest(a,keeper)
 let y=clamp((q.y-keeper.y)/145,-.5,.5)
 fallBack(q,1,y,1.5,true);if(q.down)Object.assign(q.down,{force:1.45,flip:1,twist:0});keeper.line={age:0,side:Math.sign((q.x-keeper.x)*keeper.fy-(q.y-keeper.y)*keeper.fx)||1};burst(14,q);boxWait=(who(keeper)===3?5.5:7)/powerOf(keeper);boxPulse=.55
 if(q===owner){praise(keeper,"box",3);badge(keeper,3);keeper.t++;take(keeper);keeper.cool=.72;B.x=keeper.x+16;B.y=keeper.y;B.vx=B.vy=0}
 keeper.tries++;keeper.knocks++;keeper.boot=.22;flash=.17;hint('KEEPER CLOTHESLINE!');rumble(.7,160);badge(keeper,3);if(!dadFire(keeper,'CLOTHESLINE AT THE GOAL')&&owner!==keeper)voice('box',true)
}

function contactStep(dt){
 if(flight||goal>=0)return
 for(let i=0;i<P.length;i++){
  const a=P[i]
  if(!a.j||a.down||a.slide||a.grace||a.stun>0||juking(a))continue
  for(let j=i+1;j<P.length;j++){
   const b=P[j]
   if(!b.j||b.down||b.slide||b.grace||b.stun>0||juking(b))continue
   const dx=b.x-a.x,dy=b.y-a.y,r=Math.hypot(dx,dy),space=a.k===b.k?24:29
   if(r>=space)continue
   const nx=r>.1?dx/r:1,ny=r>.1?dy/r:0
   if(a.k!==b.k&&clock>(a.bumpAt||0)&&clock>(b.bumpAt||0)){const va=a.moving?a.speedNow||0:0,vb=b.moving?b.speedNow||0:0,close=(a.fx*nx+a.fy*ny)*va-(b.fx*nx+b.fy*ny)*vb;if(close>150)bumpBoth(a,b,nx,ny,clamp(close/420,.45,1.2))}
   const move=(space-r)*Math.min(.5,dt*20)
   const weight=a===owner?.68:b===owner?1.32:1
   a.x=clamp(a.x-nx*move*weight,left+4,right-4);a.y=clamp(a.y-ny*move*weight,topY+10,bottom-10)
   b.x=clamp(b.x+nx*move*(2-weight),left+4,right-4);b.y=clamp(b.y+ny*move*(2-weight),topY+10,bottom-10)
  }
 }
}
function slideImpact(p,q,s){
 const closing=q.moving?clamp(-q.fx*s.x-q.fy*s.y,-1,1):0
 const force=clamp((1-s.age*.95+.2*closing)*powerOf(p)*(1+lift(p.k,'power')),.7,1.6)
 const twist=clamp(((q.x-p.x)*s.y-(q.y-p.y)*s.x)/23,-1,1)
 fallBack(q,s.x,s.y,.64+.31*force)
 Object.assign(q.down,{force,twist});if(force>1&&rand()<.65)q.down.flip=rand()<.5?1:2
 for(let j=0;j<15;j++)sparks.push({x:q.x,y:q.y,z:3,vx:Math.cos(j*2.4)*86-40*s.x,vy:Math.sin(j*2.4)*86-40*s.y,vz:35+j*5,life:.33,c:j%2?'#a4e86d':'#3a6e32'})
}

// Tactical defending: contain, time the tackle, call a second man, switch to the best placed defender.
let padGuard=false,padCall=false,padDown=0,touchTackle=0,autoSwitch=0
const guarding=()=>!!me&&me!==owner&&(padGuard||keys.KeyC||(touchTackle||keys.Space)&&clock-(touchTackle||keys.spaceAt||0)>.24),calling=()=>!!(padCall||keys.KeyF||HU&&HU.some((h,i)=>i!==cur&&!h.k&&!h.gone&&h.s.padCall))
const goalX=k=>k?right:left
// Team defending. wits = how well a side reads the game, from the difficulty and the club's style
const wits=k=>k?clamp(D_().mark,.3,1):.8
function helpD(p,k,first,x,y,dt){
 const c=owner;if(!c||c.k===k||!c.j||p===first||p.stun>0||p.down||p.slide)return null
 const w=wits(k),gx=goalX(k),far=Math.abs(c.x-gx);if(far>500+900*w)return null
 const spot=goalSide(p,c,150),rest=field(k).filter(q=>q!==first&&q!==me&&q.stun<=0&&!q.down&&!q.slide).sort((a,b)=>Math.hypot(a.x-spot[0],a.y-spot[1])-Math.hypot(b.x-spot[0],b.y-spot[1]))
 const lead=k===0&&me.j&&me!==c&&dist(me,c)<dist(first||me,c)?me:first,beaten=!lead||lead.stun>0||lead.down||(lead.x-c.x)*(gx-c.x)<0&&dist(lead,c)>34
 if(rest[0]===p){ // cover: stay behind the first defender, step up the moment they are beaten
  if(beaten&&dist(p,c)<56&&p.cool<=0&&k&&rand()<dt*3*w)hit(p)
  const s=beaten?goalSide(p,c,26):spot;return [s[0],s[1],beaten?1+.12*w:1+.04*w]}
 if(rest[1]===p){ // cut the pass: sit in the lane to whoever is most dangerous
  let q=null,b=1e9;for(const r of field(1-k))if(r!==c&&r.stun<=0){const d=Math.abs(r.x-gx)+.35*Math.abs(r.y-252);if(d<b){b=d;q=r}}
  if(q&&dist(q,c)<900){const u=.7,m=.8*w;return [x+(c.x+(q.x-c.x)*u-x)*m,y+(c.y+(q.y-c.y)*u-y)*m,1+.05*w]}}
 return null
}
function bestGuard(ex){const L=field(0).filter(q=>q!==ex&&!taken(q));return L.length?L.sort((a,b)=>dist(a,B)+(a.x>B.x+40?190:0)-dist(b,B)-(b.x>B.x+40?190:0))[0]:null}
function flickSwitch(x,y){ // right stick: the defender in that direction
 if(match.flip){x=-x;y=-y}if(MIR)x=-x;const L=field(0).filter(q=>q!==me&&!taken(q)&&((q.x-me.x)*x+(q.y-me.y)*y)/Math.max(1,dist(q,me))>.35)
 if(L.length&&me!==owner&&!flight){me=nearest(L,me);sound(640,.05)}
}
// The spot between the carrier and our goal
const goalSide=(p,q,gap)=>{const gx=goalX(p.k),d=Math.max(1,Math.hypot(gx-q.x,252-q.y)),lead=q.moving?(q.speedNow||200)*.13:0;return [q.x+(gx-q.x)/d*gap+q.fx*lead,q.y+(252-q.y)/d*gap+q.fy*lead]}
// Clothesline: on the ball, arm out, clear the defender
function clothesline(){
 if(mode!=='play'||showTime||fire||flight||freeze>0||owner!==me||!me.j||me.stun>0||me.slide)return false
 if((me.lineWait||0)>0){hint('CLOTHESLINE '+Math.ceil(me.lineWait));return true}
 const p=me,[ax,ay]=direction(),m=Math.hypot(ax,ay)||1,x=ax||p.fx,y=ay||p.fy
 const q=P.filter(q=>q.k!==p.k&&q.j&&q.stun<=0&&!q.down&&dist(q,p)<96*powerOf(p)).sort((a,b)=>dist(a,p)-((a.x-p.x)*x+(a.y-p.y)*y)/m*.35-dist(b,p)+((b.x-p.x)*x+(b.y-p.y)*y)/m*.35)[0]
 p.line={age:0,side:q?Math.sign((q.x-p.x)*p.fy-(q.y-p.y)*p.fx)||1:1};p.lineWait=q?2.6/powerOf(p):1.1;layer('noise',900,200,.24,.16)
 if(!q){hint('CLOTHESLINE!');return true}
 const d=Math.max(1,dist(p,q)),dx=(q.x-p.x)/d,dy=(q.y-p.y)/d
 if(rand()<(D_().brace||0)&&!(blue>0)){bumpBoth(p,q,dx,dy,1);p.slow=.45;p.lineWait=2;hint('SHRUGGED IT OFF!');return true}
 fallBack(q,dx,dy,1.5);Object.assign(q.down,{force:1.45,flip:1,twist:0});p.knocks++;p.offHits++;p.grace=Math.max(p.grace,.7);houseHit(p);burst(14,q);flash=.14;rumble(.7,170);hint('CLOTHESLINE!');if(p.x<left+BOXD+40||p.x>right-BOXD-40)dadFire(p,'CLOTHESLINE AT THE GOAL');return true
}
function rsClick(){if(fireDrill<0&&owner===me&&me.j){clothesline();return}keeperPush()}
function eligible(q,p){
 return q.k!==p.k&&q.stun<=0&&!q.down&&q.grace<=0&&!q.dive&&(q.j||q!==owner)&&!juking(q)
}
function standingWin(p){
 if(!owner||!owner.j||!eligible(owner,p))return false
 let reach=(p===me?59:37)*(1+lift(p.k,'guard'))*powerOf(p)*(who(p)===1?1.18:1)
 if(dist(p,owner)>reach)return false
 const old=owner
 old.stun=.34;old.intent=0;old.poke=0;p.t++;badge(p,1);p.poke=0;take(p);p.grace=.41
 burst(6,p);smp('check',.75*nearVol(old),{rate:rnd(.9,1.05),pan:panOf(old)});smp('crunch',.3*nearVol(old),{rate:1.15,pan:panOf(old)});grunt(old,.45);winCredit(p,false)
 if(!p.k){hint('STEAL!');rumble(.33,85)}
 return true
}
function hit(p){
 if(p.cool>0||p.stun>0||p.slide||owner===p)return
 p.tries++;p.cool=.36;p.boot=.17;p.intent=0
 layer('noise',1400,320,.19,.12)
 const o=owner,car=p===me&&fireDrill<0&&o&&o.k!==p.k&&o.j?o:null,d=car?Math.max(1,dist(p,car)):0
 const behind=car&&d>30&&((p.x-car.x)*car.fx+(p.y-car.y)*car.fy)/d<-.6 // chasing from straight behind: you get legs, not ball
 if(!behind&&standingWin(p)||bodyCheck(p)||p!==me||!o||o.k===p.k)return
 if(car&&d<150){p.lunge={x:(car.x-p.x)/d,y:(car.y-p.y)/d,age:0};p.cool=.62;p.slow=.5;hint(behind?'GET GOAL SIDE!':'MISSED! TIME IT');rumble(.12,50)}else p.poke=.12
}
function slideTackle(p){
 if(mode!=='play'||showTime||flight||fire||freeze>0||p.stun>0||p.slide||p.cool>0||owner===p||!p.j)return
 let [x,y]=fireDrill===1?[1,0]:p===me?direction():[0,0],d=Math.hypot(x,y),manual=d>.22
 if(manual){x/=d;y/=d}
 const opts=P.filter(q=>eligible(q,p)&&dist(q,p)<230)
 const quality=q=>{
  const r=Math.max(1,dist(q,p)),dot=manual?((q.x-p.x)*x+(q.y-p.y)*y)/r:1
  if(manual&&dot<.48&&r>35)return -999
  return dot*190-r*.68+(owner===q?(manual?15:74):0)
 }
 let target=opts.sort((a,b)=>quality(b)-quality(a))[0]
 if(target&&quality(target)<-900)target=null
 if(p!==me)target=owner
 if(!manual||target){
  const a=target||B,r=dist(p,a)
  const lead=a.moving?clamp((r-28)/660,0,.17)*(a.speedNow||210):0
  x=a.x-p.x+lead*(a.fx||0);y=a.y-p.y+lead*(a.fy||0)
  if(!x&&!y)x=p.dir
 }
 d=Math.hypot(x,y)||1
 p.poke=0;p.slides++;p.tries++;p.slide={x:x/d,y:y/d,age:0};p.fx=x/d;p.fy=y/d;p.cool=.71;p.moving=false;p.boot=0;p.intent=0
 fx('slide')
}
function glide(p,dt){
 const s=p.slide;s.age+=dt
 const speed=(p===me?795:590)*powerOf(p)*(who(p)===4?1.13:1)*Math.max(0,1-s.age/.46)
 const ox=p.x,oy=p.y
 p.x=clamp(ox+s.x*speed*dt,left+4,right-4);p.y=clamp(oy+s.y*speed*dt,topY+12,bottom-12)
 if(s.age<.405){
  const reach=(p===me?40:31)*(1+lift(p.k,'guard')*.7)*powerOf(p),end=Math.hypot(p.x-ox,p.y-oy)+24
  let victim=null,best=Infinity
  for(const q of P){
   if(!eligible(q,p))continue
   const dx=q.x-ox,dy=q.y-oy,along=dx*s.x+dy*s.y,side=Math.abs(dy*s.x-dx*s.y)
   if(along< -14||Math.hypot(side,Math.max(0,along-end))>reach)continue
   const value=Math.max(0,along)+side*.85-(q===owner?9:0)
   if(value<best){best=value;victim=q}
  }
  if(victim){
   const q=victim,won=q===owner
   slideImpact(p,q,s);q.poke=0;p.knocks++;p.slide=null;p.cool=.27
   if(won){
    badge(p,4);badge(p,1);p.slideWins++;p.t++;take(p);p.grace=.5;winCredit(p,true)
    B.x=p.x+p.dir*15;B.y=p.y+4;B.vx=B.vy=0
    if(!p.k)hint('SLIDE STEAL!')
   }else {badge(p,4);p.offHits++;houseHit(p);hint('HOUSE RULES HIT!')}
   flash=.11;burst(12,q);rumble(.49,125);return
  }
 }
 if(s.age>.48)p.slide=null
}


function slidePose(p,a,b,z){
 const s=p.slide,t=clamp(Math.min(s.age/.09,(.56-s.age)/.18),0,1)
 let r=a+t*((23-z)*.78+(z<15?9:0))
 return proj(p.x+s.x*r-s.y*b,p.y+s.y*r+s.x*b,z*(1-t)+t*(6+Math.max(0,z-25)*.52))
}
function act(primary){if(flight||passHeld)return;
if(mode!='play'||showTime||fire||freeze>0)return
if(me===owner){let [x,y]=direction()
if(primary)strike(.4)
else{let options=field(0).filter(q=>q!==me),value=q=>((q.x-me.x)*(x||(!y?1:0))+(q.y-me.y)*y)/Math.max(1,dist(q,me))-.0006*dist(q,me);if(options.length)kick(me,options.sort((a,b)=>value(b)-value(a))[0],570,false)}
}else if(primary){if(me.cool<=0&&me.stun<=0)hit(me)}
else{const q=bestGuard(me);if(q){me=q;sound(640,.05)}}}
function impact(p){p.dive=null;p.slide=null;p.intent=0;
 const speed=Math.hypot(B.vx,B.vy)||1
 let dx=B.vx/speed,dy=B.vy/speed
 if(!p.j){
  const side=Math.sign(B.y-p.y)||Math.sign(dy)||1
  dx=-p.dir*.52;dy=side*.854
 }
 p.down={dx,dy,age:0,duration:p.j?1.05:.94};if(p.j&&rand()<.7)p.down.flip=rand()<.6?1:2
 p.stun=p.down.duration;p.moving=false;p.boot=0;p.fx=-dx;p.fy=-dy
 burst(p.j?14:8);flash=.105;if(p.j)crushHit(p,B.heavy?1.4:1.15);else{fx('hit');grunt(p,.8)}
 if(p.j){
  lastTouch.knocks++;hint('KNOCKDOWN!');voice(B.heavy||Math.random()<.4?'hurt':'hit')
  B.vx*=.78;B.vy*=.78;B.vz*=.72
 }else{
  p.s++;take(p);p.cool=p.stun+.16;B.vx=B.vy=0
  holdSave(p);hint('POWER SAVE!');saveCredit(p,true)
 }
}
function fallPoint(p,a,b,z){
 const {dx,dy,age,duration}=p.down
 const t=clamp(Math.min(age/.2,(duration-age)/.32),0,1)
 const theta=t*t*(3-2*t)*Math.PI/2
 if(p.down.seated){let r=(z<23?z-23:(z-23)*.23)*t-a;return [p.x+dx*r+dy*b,p.y+dy*r-dx*b,z*(1-t)+t*(7+Math.max(0,z-23)*.83)]}
 const cs=Math.cos(theta),sn=Math.sin(theta)
 const forward=a*cs-(z-23)*sn
 return [p.x-dx*forward+dy*b,p.y-dy*forward-dx*b,23-13*sn+(z-23)*cs+a*sn]
}
function holdSave(p){
 const [x,y,z]=fallPoint(p,16,0,32)
 B.x=clamp(x,left+1,right-1);B.y=y;B.z=z
}
function cpuShot(p,x,y){
 const eye=p.k&&rand()<(D_().smart||0),gk=P[0];if(eye)y=252+(Math.abs(gk.y-252)>8*GS?-Math.sign(gk.y-252):rand()<.5?-1:1)*61*GS
 const power=rand()<(p.k?D_().pow:.35)
 kick(p,{x,y:y+(rand()-.5)*(eye?74:152)*GS*(p.k?D_().aim:1)},(power?785:515)*(p.k?D_().hot||1:1)*(1+.03*p.p.l),true)
 if(power){B.charged=true;B.vz=108}
}
let tape=[],reel=null,filmTime=0,nextSample=0,rolling=false
function recordTick(dt){
 if(netPlay?.age>1.6||mode!=='play'||reel||showTime||freeze>0&&goal<0)return
 filmTime+=dt
 if(filmTime<nextSample)return
 nextSample=filmTime+1/48
 let list=P.map(p=>({x:p.x,y:p.y,fx:p.fx,fy:p.fy,k:p.k,j:p.j,dir:p.dir,boot:p.boot,speedNow:p.speedNow,run:p.run,team:p.team,p:p.p,hot:p.hot,stun:p.stun,moving:p.moving,line:p.line&&{...p.line},bump:p.bump&&{...p.bump},bike:p.bike&&{...p.bike},ram:p.ram&&{...p.ram},grab:p.grab&&{...p.grab},guard:p.guard,down:p.down&&{...p.down},slide:p.slide&&{...p.slide},dive:p.dive&&{...p.dive}}))
 tape.push({t:filmTime,flip:match.flip,list,ball:{...B},fi:fire&&{...fire},player:P.indexOf(me),own:P.indexOf(owner),last:P.indexOf(lastTouch),net:netPlay&&{...netPlay},g:goal})
 if(tape.length>250)tape.shift()
}
function nextKickoff(){
 reset(1 - goal);goal=-1;camX=450;camY=252;yaw=0;zoom=view===1?.7:1.08;freeze=.17;clearInput()
}
function keeperTrack(p,dt){
 if(p.j)return
 if(p.dive){p.dive.age+=dt;if(p.dive.age>.82)p.dive=null;return}
 rollIn(p)
 if(p.stun>0||owner||!B.shot||B.over||lastTouch.k===p.k||B.vx*p.dir>=0)return
 let eta=(p.x-B.x)/B.vx,dy=B.y+B.vy*eta-p.y
 if(eta<0||eta>.19||Math.abs(dy)<14||Math.abs(dy)>(p.k?58*D_().keep:perk(p)===14?82:67)*GS||Math.abs(p.y+dy-252)>80*GS)return
 p.dive={age:Math.max(0,.19-eta),side:Math.sign(dy),start:p.y,reach:clamp(dy,(p.k?-18:-24)*GS,(p.k?18:24)*GS),h:clamp((B.z+B.vz*eta-160*eta*eta-20)/14,-1,1)}
}
// A pass, a long kick or a loose ball that is about to roll in counts as a shot for the goalie
function rollIn(p){
 if(owner||flight||B.shot||B.over||lastTouch.k===p.k||B.vx*p.dir>=-120)return
 const eta=((p.k?right:left)-B.x)/B.vx;if(eta>0&&eta<.3&&Math.abs(B.y+B.vy*eta-252)<=GW&&!(p.fooled>clock)){if(rand()<.5)B.shot=B.roll=true;else p.fooled=clock+.8}
}
// Dribbling it over the line: the goalie comes out and falls on it. Juke to get past
function smother(p){
 const c=owner,deep=Math.abs(B.x-(p.k?right:left));if(deep>70||Math.abs(B.y-252)>GW+20||p.stun>0||p.down||p.dive)return false
 if(p.cool<=0&&!juking(c)&&c.cool<=.6&&Math.hypot(p.x-B.x,p.y-B.y)<25*(p.k?goalieOf():1)*powerOf(p)){take(p);p.t++;p.cool=.7;c.cool=.7;p.grab={age:0,z:9,y:0};fx('hit');puff(p.x,p.y,12,16,'#dfe8c4',{o:.3});hint('SMOTHERED!');rumble(.4,120);return false}
 return true
}
function keeperCatch(p){
 const d=p.dive
 p.s++;saveCredit(p,!!B.charged)
 take(p);p.dive=d;p.stun=.82-d.age;p.cool=p.stun+.2
 B.vx=B.vy=B.vz=0;glove(p);fx('hit');grunt(p,.4);rumble(.33,105);hint('DIVING SAVE!')
}
function glove(p){
 const d=p.dive,t=Math.min(1,d.age/.2,Math.max(0,(.82-d.age)/.25))
 B.x=p.x+p.dir*10;B.y=p.y+t*d.side*22*GS;B.z=29-15*t+Math.sin(Math.min(1,d.age/.45)*Math.PI)*9
}

function step(dt){
 if(goalShow(dt))return
 recordTick(dt)

if(fireDrill===4&&owner&&owner!==P[4]){lesson(3);return}
if(freeze>0){if(goal>=0){netStep(dt);aftermath(dt)}freeze-=dt;if(freeze<=0){$('call').textContent='';if(goal>=0)startParty()};return}
if(fire){if(HU)doH(fire.h,()=>fireStep(dt));else fireStep(dt);return}
if(party(dt))return
recentStop=Math.max(0,recentStop-dt);rsWindow=Math.max(0,rsWindow-dt)
if(drillStep(dt))return
heatTick(dt)
if(passHeld)passLevel=Math.min(1,passLevel+dt/.86)
if(owner)owner.ballTime+=Math.min(time,dt);if(time>30&&time-dt<=30)voice(cupFinal()&&score[0]>score[1]?'cuplate':match.type==='cup'?'cuptick':'late')
if(!match.golden)time-=dt;if(time<=0&&!match.golden){if(half===2&&match.type==='cup'&&score[0]===score[1]){time=0;fx('whistle');startBlitz();return}
if(half===1)halftime();else fullWhistle();return}
boxWait=Math.max(0,boxWait-dt);boxPulse=Math.max(0,boxPulse-dt)
lock-=dt;flash-=dt
noticeTime-=dt;jukeTime=Math.max(0,jukeTime-dt);jukeWait=Math.max(0,jukeWait-dt)
if(me.beat&&!jukeTime){if(owner===me&&dist(me,me.beat)>65)praise(me,'ankle',2);me.beat=null}pulseTick(dt);if(shooter)buildPower(dt);if(HU)mpTick(dt)
let closest=[0,1].map(k=>{let a=field(k).filter(q=>!human(q));return a.length?nearest(a,B):null}),sprint=!!(boost||rt||keys.ShiftLeft||keys.ShiftRight)&&energy>0&&me.stun<=0&&!me.slide&&Math.hypot(...direction())>.1
let rival=owner?.k===1&&!(HU&&human(owner))?owner:closest[1],cpuRun=cpuFuel>0&&rival?.j&&rival.stun<=0&&!rival.slide
energy=clamp(energy+dt*(sprint?(nitro>0?0:-.36):(boost||rt||keys.ShiftLeft||keys.ShiftRight)?0:.085),0,1)
if(cpuRun&&enemyNitro<=0)cpuFuel=Math.max(0,cpuFuel-.52*dt/(D_().run||1))
if(!me.j&&owner!==me&&!flight&&fireDrill<0){const q=HU?mpGuard(me,0):bestGuard();if(q)me=q}
const mover=p=>{
if(p.line&&(p.line.age+=dt)>.55)p.line=null;if(p.bump&&(p.bump.age+=dt)>.6)p.bump=null;if(p.bike&&(p.bike.age+=dt)>1.5)p.bike=null;if(p.ram&&(p.ram.age+=dt)>.45)p.ram=null;if(p.grab&&(p.grab.age+=dt)>.5)p.grab=null;p.lineWait=Math.max(0,(p.lineWait||0)-dt);p.slow=Math.max(0,(p.slow||0)-dt);p.guard=false
keeperTrack(p,dt)
if(p.intent&&(!owner||owner.k===p.k||p!==closest[p.k]))p.intent=0;p.boot-=dt;p.cool-=dt*powerOf(p);p.stun=Math.max(0,p.stun-dt*(1+lift(p.k,'guard'))*powerOf(p)*(perk(p)===7?1.18:1))
if(p.poke>0){p.poke=Math.max(0,p.poke-dt);if(p===me&&!p.stun&&!p.slide)standingWin(p);else p.poke=0}
if(p.down){
 let d=p.down;d.age+=dt*(1+lift(p.k,'guard'))*powerOf(p)*(perk(p)===7?1.18:1)
 let slide=Math.max(0,1-d.age/.22)*(d.seated?460:p.j?255*(d.force||1):76)*dt
 p.x=clamp(p.x+slide*(d.dx-(d.twist||0)*d.dy*.46),left+3,right-3)
 p.y=clamp(p.y+slide*(d.dy+(d.twist||0)*d.dx*.46),topY+12,bottom-12)
 if(d.force>1.05&&d.age<.3&&p.j&&!d.bowled){const q=P.find(q=>q!==p&&q.k===p.k&&q.j&&q!==me&&!q.down&&q.stun<=0&&dist(q,p)<31);if(q){d.bowled=true;fallBack(q,d.dx,d.dy,.85,true);burst(10,q);if(p.k)hint('CRASH! TWO DOWN!')}} // bodies take out bodies
 if(p.stun<=0){p.down=null;if(owner===p)B.z=9}
}
if(p.dive){
 let d=p.dive;p.y=clamp(d.start+d.reach*Math.sin(Math.min(1,d.age/.22)*Math.PI/2),252-72*GS,252+72*GS);p.moving=false;return
}
if(p.stun>0)return
if(p.slide){glide(p,dt);return}
if(fireDrill===3||fireDrill===4)return
let k=p.k,j=p.j,f=p.dir,dx=0,dy=0,speed=(p===me?(sprint?468:298)*(1+lift(k,'speed')):p===rival?(cpuRun?343:226)*(1+lift(1,'speed')):k?240:272)*(1+.03*p.p.l)
if(k&&p!==me){speed*=D_().spd;if(j&&owner&&owner.k!==k)speed*=D_().run||1;else if(p===owner)speed*=1+((D_().run||1)-1)*.45}else if(p!==me)speed*=spiritPace()
if(p===me){[dx,dy]=direction();if(B.thru&&Math.hypot(dx,dy)<.2){const r=thruRun(p);if(r){[dx,dy]=r;speed=Math.max(speed,430)}}if(jukeTime>0){[dx,dy]=cut;speed=410}
 const car=owner&&owner.k!==k&&owner.j?owner:null
 if(p.lunge){p.lunge.age+=dt;if(p.lunge.age<.15){dx=p.lunge.x;dy=p.lunge.y;speed=520}else p.lunge=null}
 else if(car&&guarding()&&dist(p,car)<560){ // contain: stay goal side, square up, let the stick shade you
  const [tx,ty]=goalSide(p,car,60),ex=tx-p.x+dx*30,ey=ty-p.y+dy*30,e=Math.hypot(ex,ey);p.guard=true;speed=sprint?440:340;const w=clamp(e/26,0,1)/Math.max(1,e);dx=ex*w;dy=ey*w}
 if(!j){p.held=(p.held||0)+dt;speed=250;if(p.held>9&&!passHeld&&!shooter){const a=field(k).filter(q=>q!==p);if(a.length)kick(p,nearest(a,p),560,false)}}}
else{
let x=p.x,y=p.y
if(!j){x=k?right-13:left+13;y=clamp(252+(B.y-252)*.69,252-62*GS,252+62*GS);speed=134*GS*(1+p.p.l*.03)*(k?D_().keep:1)*(perk(p)===14?1.35:1)
if(owner?.j&&owner.k!==k&&smother(p))[x,y,speed]=[B.x,B.y,speed*1.25]
if(owner===p&&p.cool<=0){let a=field(k);if(a.length)kick(p,nearest(a,p),510,false)}}
else if(owner===p){
x=k?left-8:right+8;y=252+48*Math.sin(time*1.8)
if(p.cool<=0&&(k?p.x<left+(D_().range||360):p.x>right-415))cpuShot(p,x,252)
else if(k&&p.cool<=0&&(D_().smart||0)>0&&P.some(q=>!q.k&&q.j&&q.stun<=0&&dist(q,p)<80&&(q.x-p.x)*f>-12)&&rand()<dt*3.2*D_().smart){const a=field(k).filter(q=>q!==p&&(q.x-p.x)*f>-140&&!P.some(o=>!o.k&&o.j&&dist(o,q)<70)).sort((a,b)=>(b.x-a.x)*f);if(a.length)kick(p,a[0],520,false)}
else if(p.cool<=0&&rand()<dt*.68){let a=field(k).filter(q=>(q.x-p.x)*f>45);if(a.length)kick(p,nearest(a,p),480,false)}
}else if(closest[k]===p&&owner?.k!==k){x=B.x;y=B.y;if(!owner&&fireDrill<0){const t=Math.min(.55,dist(p,B)/420)*wits(k);x=clamp(B.x+B.vx*t,left+10,right-10);y=clamp(B.y+B.vy*t,topY+14,bottom-14)};const near=owner?dist(p,owner):999
 if(owner){ // second man or CPU: hold the line first, then go
  if(!owner.j){[x,y]=goalSide(p,owner,-190)}
  else if(!k){const go=calling();[x,y]=goalSide(p,owner,go?26:112);if(go){speed*=1.12;p.hunt=near<56?(p.hunt||0)+dt:0;if(p.hunt>.42&&p.cool<=0){p.hunt=0;hit(p)}}else p.hunt=0}
  else{p.hold=near<150?(p.hold||0)+dt:0;if(p.hold<D_().wait)[x,y]=goalSide(p,owner,64);if(shooter&&owner===me&&fireDrill<0&&dist(p,owner)<260){[x,y]=goalSide(p,owner,24);speed*=1+.1*wits(1)}}
 }
 if(k&&owner?.j&&p.cool<=0&&p.hold>=D_().wait){
 if(p.intent>0){p.intent-=dt;if(p.intent<=0){if(p.goLow)slideTackle(p);else hit(p)}}
 else if(dist(p,owner)<54){p.intent=.23;p.goLow=rand()<D_().low}
 }else p.intent=0}
else{let attack=owner?.k===k,u=(k?900-B.x:B.x);x=clamp((u-450)*(j===1?.44:.63)+450+(j===1?-536:j===4?250:attack?64:-252)*SPREAD,left+50,right-72);if(k)x=900-x;y=[0,252,252-283*SPREAD,252+283*SPREAD,252][j]+.34*(B.y-252)+25*Math.sin(time+j)
if(owner&&!attack&&fireDrill<0){ // mark a runner goal side and shade the pass to them
 const q=P[(1-k)*5+[0,4,2,3,1][j]],gx=goalX(k),deep=1-Math.abs(B.x-gx)/(right-left),w=(j===4?.14:.28+.5*deep)*(k?D_().mark:.95*spiritMark())
 if(q&&q!==owner&&q.stun<=0){const mx_=q.x+(gx-q.x)*.07+(B.x-q.x)*.09,my_=q.y+(252-q.y)*.10+(B.y-q.y)*.09;x+=(mx_-x)*w;y+=(my_-y)*w}}}
if(fireDrill<0){const h=helpD(p,k,closest[k],x,y,dt);if(h){x=h[0];y=h[1];speed*=h[2]}}
if(k&&D_().pack&&packMate(p)){x=owner.x+owner.fx*18;y=owner.y+owner.fy*18;speed*=1.08;if(dist(p,owner)<46&&p.cool<=0&&rand()<dt*2.2)hit(p)}
let d=Math.max(1,Math.hypot(x-p.x,y-p.y));if(d>3){dx=(x-p.x)/d;dy=(y-p.y)/d}}
if(p===owner&&j&&!(p===me&&jukeTime>0)&&P.some(q=>q.k!==k&&q.j&&q.stun<=0&&dist(q,p)<44))speed*=p===me?.93:.84;if(p.slow>0&&!p.lunge)speed*=.5
speed*=(data.arena?.pace||1)*powerOf(p)*(perk(p)===5?1.12:1);p.speedNow=speed;{const m=speed*Math.hypot(dx,dy);p.dist+=m*dt;if(m>p.top)p.top=m}p.moving=Math.hypot(dx,dy)>.1;if(p.moving){p.fx=dx;p.fy=dy}else{p.fx=p.dir;p.fy=0}if(p.guard){const d=Math.max(1,dist(p,owner));p.fx=(owner.x-p.x)/d;p.fy=(owner.y-p.y)/d}if(p===me)wind=(sprint||jukeTime>0)&&p.moving?1:0;p.run+=dt*Math.hypot(dx,dy)*clamp(speed*.067,10,22);p.x=clamp(p.x+dx*speed*dt,left+3,right-3);p.y=clamp(p.y+dy*speed*dt,topY+12,bottom-12)
if(!j&&p===me){p.x=k?clamp(p.x,right-BOXD+8,right-3):clamp(p.x,left+3,left+BOXD-8);p.y=clamp(p.y,252-BOXW,252+BOXW)}
}
for(const p of [...P]){const i=HU?hIdx(p):-1;if(i>=0&&i!==cur)asH(i,()=>{const was=sprint;sprint=HU[i].sprint;mover(p);sprint=was});else mover(p)}
contactStep(dt)
pickup(me);if(HU)mpFruit()
if(rival?.j&&rival.moving&&(rival===owner||closest[1]===rival))pickup(rival)
if((sprint||lift(0,'speed'))&&me.moving)afterburn(me,nitro>0)
if((cpuRun||lift(1,'speed')&&rival?.j)&&rival.moving)afterburn(rival,enemyNitro>0)
if(flight){if(HU){const i=hIdx(flight.to);doH(i<0?flight.h:i,()=>movePass(dt))}else movePass(dt);return}
if(HU?mpScoop(dt):scoopStep(dt))return
if(owner?.dive){glove(owner)}else if(owner?.down&&!owner.j){holdSave(owner)}else if(owner){B.x=owner.x+owner.dir*16;B.y=owner.y+5;if(Math.abs(B.y-252)>GW)B.x=clamp(B.x,left+2,right-2)}
else{
B.z+=B.vz*dt;B.vz-=320*dt;if(B.z<9){B.z=9;B.vz=Math.abs(B.vz)*.43}B.x+=B.vx*dt;B.y+=B.vy*dt;B.vx*=1-.26*dt;B.vy*=1-.26*dt
if(B.y<topY+6||B.y>bottom-6){B.y=clamp(B.y,topY+6,bottom-6);B.vy*=-.965;B.thru=null;smp('kick',.35,{rate:.75,pan:panOf(B)})}
if(B.x<left||B.x>right){
 if(Math.abs(B.y-252)>GW||B.z>GOALTOP||B.over){
  B.x=clamp(B.x,left,right);B.vx*=-.935;B.vy*=.935;B.vz=-Math.max(85,Math.abs(B.vz)*.65);B.thru=null
  if(B.over){hint('REBOUND!');voice('post');burst(10)}
  fx('post');B.charged=false;B.over=false;B.shot=false;B.attempt=false;lock=0
 }
}
if(B.x>=left&&B.x<=right)for(let p of P){
const hard=B.shot&&B.charged&&p.k!==lastTouch.k
if(p.dive&&B.shot&&!B.over&&p.k!==lastTouch.k&&B.z<=48&&p.dive.age<=.36&&gapTo(p,B)<(p.k?29:33)*powerOf(p)*(B.heavy?.72:1)){
 keeperCatch(p);break
}
if(p.dive)continue
if((B.over&&(!hard||!p.j))||B.z>(p.j?(hard?54:32):48)||p.stun>0||(p===lastTouch&&lock>0)||gapTo(p,B)>(p.j?19:23+p.p.l)*powerOf(p)*(perk(p)===6?1.2:1))continue
if(B.shot&&!B.roll&&p.k===lastTouch.k&&Math.abs(B.vx)>210)continue
if(B.thru&&thruSkips(p))continue
if(hard){impact(p);if(owner)break;continue}
if(!p.j)p.grab={age:0,z:B.z,y:clamp((B.y-p.y)/30,-1,1)}
if(!p.j&&B.shot&&lastTouch.k!==p.k){p.s++;saveCredit(p,false)}
take(p);break}}
if((B.x<left||B.x>right)&&Math.abs(B.y-252)<=GW&&B.z<=GOALTOP&&!B.over)award(+(B.x<left))
}
function rect(x,y,w,h,c){C.fillStyle=c;C.fillRect(x,y,w,h)}
function oval(x,y,w,h,c){C.fillStyle=c;C.beginPath();C.ellipse(x,y,w,h,0,0,7);C.fill()}
function label(s,x,y,n,c='#fff'){C.fillStyle=c;C.textAlign='center';C.font='700 '+n+'px Bahnschrift,"Arial Narrow",Arial';C.fillText(s,x,y)}
let camH=0,ground3=false,shellsOn=!window.LITE
// Hands the 3D stadium everything it needs for this frame
function stageState(){
 ground3=false
 const live=!['home','intro','locker','setup'].includes(mode),a=P[0].team,b=P[5].team,sec=Math.max(0,Math.ceil(time))
 if(cap3<.95)shellsOn=false
 return {camH,B,netPlay,pads,sparks,goal,arena:match.sky?{...data.arena,sky:match.sky}:data.arena||{},time:clock,quality:shellsOn?1:0,hidePads:mode==='home'||mode==='intro',hideBall:mode==='intro',waves,puffs,fireworks,flip:flipped(),heat:ballHeat(),ola:goal===0||showTime&&SHOW-showTime>BOOM?1:0,...stageMore,hype:mode==='intro'||showTime>0||blue>0&&shout>0,
 rush:mode==='play'&&!rolling&&wind?(lift(0,'speed')?1:.25):fire&&fire.flight&&goal<0?1.2:0,
 board:{a:a.name,b:b.name,ca:a.c,cb:b.c,live,score:live&&score?score.join(' – '):'',clock:'H'+half+'   '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}}
}
let view=0,camX=450,camY=252,zoom=1,tilt=.77,yaw=0,goal=-1,clock=0,wind=0,H=650,scale=1,cs,sn,ca,sa,sparks=[],trail=[]
const pi=Math.PI
function camera(){view=(view+1)%3;$('camera').textContent=['◆ Action','◆ High','◆ Side'][view]}
function proj(x,y,z=0){
z-=camH;let u=(x-camX)*ca+(y-camY)*sa,v=(y-camY)*ca-(x-camX)*sa,k=zoom*LENS/Math.max(LENS*.08,LENS-v*cs-z*sn)
return [600+u*k,H*.51+(v*sn-z*cs)*k,k]}
function poly(points,fill,line,w=1){
C.beginPath();for(let p of points)C.lineTo(p[0],p[1]);if(fill){C.closePath();C.fillStyle=fill;C.fill()}if(line){C.lineWidth=w;C.strokeStyle=line;C.stroke()}}
function path(a,c,w=2){if(ground3){stage3.path(a,c,w);return}poly(a.map(p=>proj(...p)),null,c,w)}
function face(a,c){poly(a.map(p=>proj(...p)),c)}
function turf(x,y,w,h,c){face([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c)}
function ring(x,y,r,c,w=2){let a=[];for(let i=0;i<=48;i++)a.push([x+r*Math.cos(i*pi/24),y+r*Math.sin(i*pi/24)]);path(a,c,w)}
function paint(s,x,y,z,n,c){let [u,v,k]=proj(x,y,z);label(s,u,v,n*k,c)}
let netPlay=null
function startNet(k){
 const dir=k?-1:1,speed=fire?245:owner?96:clamp(Math.abs(B.vx)*.36,90,230)
 netPlay={dir,d:clamp((B.x-(k?left:right))*dir,0,18),v:speed,
 side:fire?0:owner?0:clamp(B.vy*.34,-110,110),up:fire?4:owner?0:clamp((B.vz||0)*.38,-90,65),
 spin:clock*(!owner?13:4),age:0,hit:null}
 B.z=owner?9:clamp(B.z||9,9,GOALTOP);owner=null
 $('call').style.top='8%'
}
function netStep(dt){
 let n=netPlay
 while(dt>0){
  const h=Math.min(dt,1/180);dt-=h;n.age+=h
  n.up-=330*h;B.z+=n.up*h
  if(B.z<=9){B.z=9;n.up=n.up< -42?-n.up*.29:0;n.side*=Math.exp(-3*h)}
  if(B.z>GOALTOP){B.z=GOALTOP;n.up*=-.34}
  B.y+=n.side*h
  if(Math.abs(B.y-252)>GW-9){n.side=-Math.sign(B.y-252)*Math.abs(n.side)*.32;B.y=clamp(B.y,261-GW,243+GW)}
  let prev=n.d
  n.d+=n.v*h
  const stretch=n.d-(59-.3*B.z)
  if(!n.hit&&stretch>=0){
   n.hit={t:n.age,y:B.y,z:B.z,speed:n.v};n.side*=.55
   layer('sine',132,54,.15,.17);burst(fire?84:46)
  }
  if(n.hit){
   if(stretch>0)n.v-=h*(60*stretch+6*n.v)
   else n.v*=Math.exp(-h*5)
   if(B.z===9&&stretch<=0&&Math.abs(n.v)<.6)n.v=0
  }
  n.spin+=Math.hypot(n.d-prev,n.side*h)/9
  B.x=(n.dir>0?right:left)+n.dir*n.d
  B.vx=n.dir*n.v;B.vy=n.side;B.vz=n.up
 }
}
function drawNet(x,f,front=false){
 const n=netPlay?.dir===-f?netPlay:null,hit=n?.hit
 const grid=zoom<.75?10:20,rows=grid*.4
 function point(i,j,u=1){
  const y=252-GW+2*GW*i/grid,z=60*j/rows
  let depth=68-.3*z
  if(hit){
   const r=Math.hypot(y-hit.y,z-hit.z),t=n.age-hit.t-r*.0025
   const edge=Math.min(1,(GW-Math.abs(y-252))/13+.27,z/8+.16,(60-z)/10+.3)
   const wave=t>0?hit.speed*.11*Math.sin(15*t)*Math.exp(-5*t-r/45):0
   const push=Math.max(0,n.d+9-(68-.3*B.z))*Math.exp(-((y-B.y)**2+(z-B.z)**2)/670)
   depth+=Math.max(push,0)*Math.min(1,edge*1.6)+edge*wave
   const contact=81-(y-B.y)**2-(z-B.z)**2
   if(contact>0)depth=Math.max(depth,n.d+Math.sqrt(contact))
  }
  return [x-f*u*depth,y,z]
 }
 const mesh=(a,b,fn,c)=>{
  for(let i=0;i<=a;i++)path(Array.from({length:b+1},(_,j)=>fn(i,j)),c,zoom<.75?.62:1.1)
  for(let j=0;j<=b;j++)path(Array.from({length:a+1},(_,i)=>fn(i,j)),c,zoom<.75?.62:1.1)
 }
 if(!front){
  face([[x,179],point(0,0),point(grid,0),[x,325]],'#06213933')
  mesh(grid,rows,(i,j)=>point(i,j),'#e1f8ff99')
  mesh(rows,rows,(j,l)=>point(0,j,l/rows),'#ddf4ff70')
  path([[x,179],[x,179,60]],'#ffffff',3)
 }else{
  mesh(grid,rows,(i,l)=>point(i,rows,l/rows),'#ffffff69')
  mesh(rows,rows,(j,l)=>point(grid,j,l/rows),'#ffffff66')
  path([[x,325],point(grid,0),point(grid,rows),[x,325,60]],'#d7eff8b0',1.8)
  path([[x,179,60],[x,325,60],[x,325]],'#ffffff',Math.max(2,3*zoom))
 }
}

function arena3(){
if(window.stage3){ground3=true;stage3.begin(ca,sa,cs,sn);if(mode!=='intro'&&mode!=='home')padFX();return}
park();let white='#f6fff6dd'
for(let i=0;i<4;i++){
let y=topY-52-i*14,z=8+i*8
face([[-780,y,z],[1680,y,z],[1680,y,z-12],[-780,y,z-12]],i%3?'#172a45':'#304764')
for(let j=-64;j<140;j++){if((j+100)%18<2)continue
let [x,v,k]=proj(j*12+5*(i%2),y,z+4+Math.sin(clock*3+j*5+i)*1.6)
if(x<0||x>1200)continue
rect(x-4*k,v,9*k,8*k,['#617397','#405172','#c7d5dd','#c1f23c','#456196','#f55769','#36455a'][(j*j+3*i+j*i+8000)%7]);rect(x-2*k,v-4*k,5*k,5*k,'#c49678')}}
for(let x=-750;x<1650;x+=144){
face([[x,topY-19,0],[x+144,topY-19,0],[x+144,topY-19,27],[x,topY-19,27]],'#0d1a30')
let c=x<450?'#26eeff':'#ff795a'
path([[x,topY-19,27],[x+144,topY-19,27]],c,3)
paint('★ ORCHARD FC',x+72,topY-19,7,15,c)}

path([[left,topY],[right,topY],[right,bottom],[left,bottom],[left,topY]],white,3)
path([[450,topY],[450,bottom]],white)
ring(450,252,80,white);ring(450,252,73,'#ffffff38')
for(let x of [left+95,450,right-95])ring(x,252,2,white,4)
for(let f of [1,-1]){
let x=f===1?left:right
for(let [w,h] of [[146,143],[56,92]])path([[x,252-h],[x+f*w,252-h],[x+f*w,252+h],[x,252+h]],white)
let arc=[];for(let i=-12;i<=12;i++)arc.push([x+f*(96+70*Math.cos(i*.064)),252+70*Math.sin(i*.064)]);path(arc,white)
drawNet(x,f)
for(let y of [topY,bottom]){path([[x,y],[x,y,29]],'#fff',2);face([[x,y,29],[x+16*f,y,24],[x,y,19]],'#ffb01a')}}
for(let x of [left,right])for(let [a,b] of [[topY,179],[325,bottom]]){
 face([[x,a],[x,b],[x,b,19],[x,a,19]],'#18375cca');path([[x,a,19],[x,b,19]],'#63e5ff',3)}
path([[left,bottom+10],[right,bottom+10]],'#6deafa',4)
if(mode!=='intro')padArt()
}
function rod(a,b,r,c){
let w=r*(a[2]+b[2])*.5
C.lineCap='round';poly([a,b],null,'#071427',w+2);poly([a,b],null,c,w)
poly([[a[0]-w*.23,a[1]],[b[0]-w*.23,b[1]]],null,'#ffffff36',w*.28);C.lineCap='butt'}
function shade(x,y,z,r,c){
let [u,v,k]=proj(x,y,z);r*=k
let g=C.createRadialGradient(u-r*.4,v-r*.55,r*.05,u,v,r)
g.addColorStop(0,'#fff');g.addColorStop(.34,c);g.addColorStop(1,'#616683')
oval(u,v,r,r,g)}
function character(p){
let {x,y,j,k,team}=p,f=p.fx||p.dir,h=p.fy||0,L=Math.hypot(f,h);f/=L;h/=L;if(Math.abs(h)<.25){f=Math.sign(f)*.82;h=.57}
let move=p.moving?Math.sin(p.run):0,skin=['#a46440','#e6a064','#ffc388','#905132','#dc8854'][j],hair=['#171d2c','#281721','#79472c','#111323','#522d22'][j],c=team.c,t=team.trim
const avatar=p.p.face;if(Number.isInteger(avatar))skin=looks[avatar]||p.p.kit?.skin||'#ffbd89';let hop=Math.abs(move)*3,lean=p.moving?5:1,fall=p.stun>0,boot=p.boot>0?Math.sin(p.boot*14):0
function J(a,b,z){if(p.slide)return slidePose(p,a,b,z);if(p.down)return proj(...fallPoint(p,a,b,z));if(fall)return proj(x+f*(z-25)+h*b,y+h*(z-25)-f*b,8+a*.45)
return proj(x+f*a-h*b,y+h*a+f*b,z+hop*(z/52))}
let mid=J(0,0,26),kz=mid[2]
if(mid[0]<-65||mid[0]>1265)return
for(let side of [-1,1]){
let m=move*side,sw=side===1?boot:0
if(fire&&p===me&&side===1){
 const a=fire.age,back=Math.sin(Math.PI*clamp(a/.76,0,1)),swing=clamp((a-.51)/.21,0,1)*clamp(1-(a-.76)/.28,0,1)
 m=-1.6*back;sw=1.25*swing;lean=1+6*back-3*swing
}
let hip=J(0,side*6,22),knee=J(4+7*m+8*sw,side*7,13+4*Math.max(0,m)+7*sw),foot=J(13*m+19*sw+side*3,side*10,4+6*Math.max(0,-m)+13*sw)
rod(knee,foot,8,'#edf3fc');rod(hip,knee,12,t)
rod(foot,[foot[0]+f*6*kz,foot[1]+h*4*kz,kz],8,'#111d31')}
function arm(side){let a=J(lean,side*15,39),b=J(-move*side*10,side*19,29),d=J(12-move*side*13,side*17,25+Math.abs(move)*6)
if(p.down&&!p.j){b=J(9,side*16,27);d=J(16,side*8,32)}
if(fire&&p===me){let w=Math.sin(Math.PI*clamp(fire.age/.96,0,1));b=J(-side*10*w,side*(19+6*w),29+9*w);d=J(7-side*18*w,side*(17+14*w),25+16*w)}
rod(b,d,9,skin);rod(a,b,12,c);if(avatar===0&&side===1)rod(a,[(a[0]+b[0])/2,(a[1]+b[1])/2,a[2]],12,'#ffbd21')
if(p.down&&!p.j)oval(d[0],d[1],6*d[2],6*d[2],'#f5fdff')}
let front=f>0?1:-1;arm(-front)
rod(J(0,0,23),J(lean,0,36),26,c);rod(J(lean,-11,37),J(lean,11,37),16,c)
arm(front);let chest=J(lean/2+2,0,31);oval(chest[0],chest[1],8*kz,8*kz,'#0c1631');label(avatar===0?'★':[1,4,7,11,9][j],chest[0],chest[1]+4*kz,11*kz,'white')
let [u,v,r]=J(lean+2,0,54);r*=12
if(Number.isInteger(avatar)&&faces.naturalWidth){
 let span=r*(avatar<2?5.5:5.15)
 C.save();C.translate(u,v);C.scale(f<0?-1:1,1)
 if(p.down)C.rotate(.85*p.down.dx*(f<0?-1:1))
 C.drawImage(faces,(avatar%4)*256,Math.floor(avatar/4)*256,256,256,-span/2,-span/2,span,span)
 C.restore()
}else{
oval(u,v,r*1.08,r*1.12,'#071427');oval(u,v,r,r,skin);oval(u-r*.23,v-r*.13,r*.69,r*.78,'#ffffff19')
oval(u-f*r*.16,v-r*.46,r*1.03,r*.7,hair)
if(j===3||j===2)for(let i=-2;i<=2;i++)oval(u+i*r*.36,v-r*(.83-.07*i*i),r*.44,r*.53,hair)
if(h>-.7)for(let s of [-1,1]){let a=u+r*(f*.42+s*.28);rect(a-r*.16,v+r*.23,r*.33,r*.23,'white');rect(a-r*.08+f*r*.08,v+r*.24,r*.17,r*.21,'#14202a');rect(a-r*.18,v+r*.13,r*.38,r*.095,hair)}
}if(p!==shooter&&(p===me||p===owner||mode==='home')){
let a=proj(x,y,p.down?70:fall?28:avatar===4?96:87),n=clamp(13*kz,12,19),w=n*(.68*p.p.name.length+1.4)
rect(a[0]-w/2,a[1]-n-3,w,n+8,'#071329ed');label(p.p.name,a[0],a[1]+1,n,p===me?'#dcff43':'white')
if(p===me)poly([[a[0]-7,a[1]+5],[a[0]+7,a[1]+5],[a[0],a[1]+13]],'#d2ff39')}
}
let inspect3=false,who3=0,pose3=0,turn3=.28
function toggle3(){
 inspect3=!inspect3
 $('looks3').hidden=!inspect3
 $('studio').textContent=inspect3?'Back to pitch':'★ 3D roster'
}
function roster3(){
 let i=ROSTER[who3],team=T[0],name=[...team.p,...data.bench].find(q=>q.face===i)?.name||family[i]
 const poses=['Ready','Sprint','Strike','Slide','Goal!','Dive']
 let v=clock%1.65
 let p={j:team.p.findIndex(q=>q.face===i),dir:1,dive:pose3===5?{age:Math.min(.82,v*.62),side:1}:null,x:0,y:0,p:[...team.p,...data.bench].find(q=>q.face===i),team,moving:pose3===1,run:clock*11,boot:pose3===2&&v<.44?v/2:0,slide:pose3===3?{age:.27,x:Math.sin(turn3),y:Math.cos(turn3)}:null}
 let g=C.createRadialGradient(694,H*.43,5,694,H*.5,700)
 g.addColorStop(0,'#296385');g.addColorStop(.6,'#102948');g.addColorStop(1,'#071228')
 rect(0,0,1200,H,g)
 for(let j=0;j<12;j++){let x=950+j*32;poly([[x,0],[x+12,0],[x-275,H],[x-287,H]],'#9df9ff09')}
 let sc=Math.min(8.4,H/98)
 oval(600,H*.51+37*sc,40*sc,6*sc,'#49edff44');oval(600,H*.51+37*sc,39*sc,5.7*sc,'#091b34');oval(600,H*.51+37*sc,24*sc,3*sc,'#000918aa')
 label('FAMILY   /   '+(who3+1),214,H*.36,21,'#93f2ff')
 label(name,214,H*.36+56,Math.min(49,540/name.length),'#ffffff')
 label(skills[i],214,H*.36+92,24,'#d8ff38')
 label('MOVE   /   0'+(pose3+1),991,H*.36,21,'#93f2ff')
 label(poses[pose3],991,H*.36+56,44,'#fff')
 window.renderSquad(C,{w:C.canvas.width,h:C.canvas.height,H,zoom:sc,ca:1,sa:0,cs:Math.cos(.11),sn:Math.sin(.11),x:0,y:0,clock,show:true,angle:turn3},[{p,win:pose3===4,wind:pose3===2&&v>1.25?(v-1.25)*2:0}])
}
function live3(){
 if(!window.renderSquad)return false
 let entries=[]
 for(let p of P){
  let [x,y,k]=proj(p.x,p.y,36)
  if(x< -120*k||x>1200+120*k||y< -120*k||y>H+120*k)continue
  entries.push({p,live:mode!=='home',say:speaker?.p===p&&chatWall()<speaker.till,holding:owner===p&&!p.j&&mode!=='home',look:mode==='home'?null:{x:B.x,y:B.y},charge:chargeOf(p),strikeAge:fire&&p===(fire.by||me)&&goal<0?fire.age:null,win:(goal===p.k||!!showTime&&!p.k&&(p===showBy.p||SHOW-showTime>BOOM))&&!p.down,dance:showTime?1:undefined,mood:gloomy(p)||goal>=0&&goal!==p.k&&!p.j?-1:undefined,kick:fire&&p===(fire.by||me)?clamp((fire.age-.5)/.22,0,1)*clamp((1.02-fire.age)/.3,0,1):0,wind:fire&&p===(fire.by||me)&&goal<0?Math.sin(Math.PI*clamp(fire.age/.76,0,1)):0})
 }
 if(!window.renderSquad(C,{w:C.canvas.width,h:C.canvas.height,H,zoom,ca,sa,cs,sn,x:camX,y:camY,clock,stage:stageState()},entries))return false
 const layer=$('gameFX')
 if(layer.width!==C.canvas.width||layer.height!==C.canvas.height){layer.width=C.canvas.width;layer.height=C.canvas.height}
 const tr=C.getTransform()
 layer.hidden=false
 C=layer.getContext('2d')
 C.resetTransform();C.clearRect(0,0,layer.width,layer.height);C.setTransform(tr)
 const placed=[]
 for(let {p} of entries.slice().sort((a,b)=>Number(human(b.p))-Number(human(a.p)))){
  const talks=mode!=='home'&&speaker?.p===p&&chatWall()<speaker.till
  const mine=human(p)&&mode!=='home',hn=HU?hIdx(p):-1;if(rolling||shooting(p)||!(mine||p===me||p===owner||talks||mode==='home'))continue
  let [u,v,k]=proj(p.x,p.y,p.down||p.dive?44:p.slide?54:goal===p.k?112:who(p)<2?80:94),n=clamp(13*k,12,19),w=n*(.66*p.p.name.length+1.35)
  if(mode!=='home'&&placed.some(q=>Math.abs(u-q.u)<(w+q.w)/2+3&&Math.abs(v-q.v)<n+10))continue
  placed.push({u,v,w})
  if(mode==='home'){const [a,b]=proj(p.x,p.y+16,-9);C.lineJoin='round';C.lineWidth=5;C.strokeStyle='#061022d9';C.textAlign='center';C.font='700 15px Bahnschrift,"Arial Narrow",Arial';C.strokeText(p.p.name.toUpperCase(),a,b);label(p.p.name.toUpperCase(),a,b,15);continue}
  C.lineJoin='round';C.lineWidth=4.5;C.strokeStyle='#061022d9';C.font='700 '+n+'px Bahnschrift,"Arial Narrow",Arial';C.textAlign='center';C.strokeText(p.p.name,u,v)
  label(p.p.name,u,v,n,HU&&mine?inkOf(p):p===me&&!HU?'#dcff43':'white')
  if(talks)talkBubble(u,v-n*1.1,p)
  if(mine)poly([[u-9,v+6],[u+9,v+6],[u,v+17]],HU?inkOf(p):'#d2ff39','#061022',1.5);if(hn>=0){const t='P'+(HU[hn].n+1),y=v-n-7;plate(u-16,y-15,32,20,inkOf(p),8);label(t,u,y+1,15,'#0a1430')}
 }
 return true
}

// Main menu: the starting five line up on the halfway line under the main stand
function heroShot(dt){
 const t=clock;tilt=.045+.012*Math.sin(t*.21);yaw=.10+.13*Math.sin(t*.16);cs=Math.cos(tilt);sn=Math.sin(tilt);ca=Math.cos(yaw);sa=Math.sin(yaw)
 zoom=Math.min(1.24,H/540);camH=196;camX=450-172/zoom;camY=252
 const order=[2,1,4,0,3];P.forEach((p,j)=>{if(p.k){p.x=90000;return}
  const i=order.indexOf(p.j)-2;p.x=450+i*55;p.y=252+(i%2?-22:14);p.fx=-i*.12-.12;p.fy=1;p.moving=false;p.run=0;p.boot=0})
 B.x=P[4].x+27;B.y=288;B.z=9
}
function draw(dt=.016){if(mode==='pause')dt=0;fxTick(dt);
let canvas=C.canvas,w=canvas.clientWidth||1200,height=canvas.clientHeight||620
H=1200*height/w;let resolution=Math.min(window.LITE?[2,1,.8][LITE]:2,mode==="play"?Math.round(cap3*5)/5:2,(window.devicePixelRatio||1)*w/1200)
if(canvas.width!==Math.round(1200*resolution)||canvas.height!==Math.round(H*resolution)){canvas.width=Math.round(1200*resolution);canvas.height=Math.round(H*resolution)}
C.setTransform(resolution,0,0,resolution,0,0)
let live=mode!=='home',celebrate=live&&goal>=0,follow=live,move=1-Math.exp(-dt*(owner?7:9)),focus=celebrate?B.x:clamp(B.x+(owner?owner.dir*58:B.vx*.18),left+223,right-223)
if(mode!=='pause')clock+=dt
if(inspect3&&mode==='home'&&window.renderSquad){roster3();return}
let aim=celebrate?.4:view===1?.95:view===2?.30:.50
tilt+=(aim-tilt)*move;cs=Math.cos(tilt);sn=Math.sin(tilt)
yaw+=((celebrate?(goal?-.26:.26):follow?(B.x-450)*.00008:0)-yaw)*move;{const Y=yaw+(flipped()?Math.PI:0);ca=Math.cos(Y);sa=Math.sin(Y)}
let split=follow&&!fire&&!celebrate?clamp((dist(me,B)-165)/400,0,1):0
let lookY=clamp(B.y,topY+130,bottom-130)
if(HU&&follow&&!fire&&!celebrate){const L=crewPts(),mid=n=>{const v=L.map(q=>q[n]);return (Math.min(...v)+Math.max(...v))/2};focus=mid(0)*.8+B.x*.2;lookY=mid(1)*.8+B.y*.2;const V=L.map(q=>proj(...q)[1]),off=(Math.min(...V)+Math.max(...V))/2-H*.5;lookY+=clamp(off/Math.max(.3,zoom*sn),-150,150)}else{focus+=((me.x+B.x)*.5-focus)*split
lookY+=((me.y+B.y)*.5-lookY)*split}
camX+=((follow?focus:450)-camX)*move
camY+=((follow?lookY:307)-camY)*move
camH+=((celebrate?26:0)-camH)*move
let target=celebrate?2.5:(view===1?.85:view===2?2.05:1.85)-(B.shot&&!owner?.18:wind?.1:0)
target=Math.min(target,H/(follow?383:1340)/(sn+.19))
if(follow&&!fire&&!celebrate){
 for(let [x,y,z] of HU?crewPts():[[me.x,me.y,92],[me.x,me.y,0],[B.x,B.y,B.z||9]]){
  let [u,v]=proj(x,y,z)
  target=Math.min(target,zoom*(HU?510:540)/Math.max(1,Math.abs(u-600)),zoom*H*(HU?.36:.425)/Math.max(1,Math.abs(v-H*(HU?.5:.525))))
 }
}
if(HU&&follow&&!fire&&!celebrate)target=clamp(target,.68,1.55)
zoom+=(target-zoom)*(target<zoom?Math.min(1,move*(HU?2.6:1.6)):move)
if(fire&&!celebrate&&view!==1){
 const chase=1-Math.exp(-dt*13)
 camX+=(B.x-camX)*chase;camY+=(B.y-camY)*chase
 {const u=1-(performance.now()-quakeAt)/700;if(u>0){camX+=Math.sin(clock*121)*13*u;camY+=Math.cos(clock*97)*10*u}}
 zoom+=((celebrate?2.6:fire.flight?1.32:fire.bike?3:2.35)-zoom)*chase
}
if(!showTime)showCam=null
if(showTime&&mode==='play'){
 const t=SHOW-showTime,q=showBy.p,close=t<BOOM,v=showCam||(showCam={x:camX,y:camY,z:zoom,h:camH}),c=1-Math.exp(-dt*(close?9:4.5))
 v.x+=((close?q.x:450)-v.x)*c;v.y+=((close?q.y:252)-v.y)*c;v.z+=((close?4+t*.6:.9)-v.z)*c;v.h+=((close?34:0)-v.h)*c;camX=v.x;camY=v.y;zoom=v.z;camH=v.h
 if(t>=BOOM){const k=9*Math.max(0,1-(t-BOOM)*1.3);C.translate(Math.sin(clock*116)*k,Math.cos(clock*103)*k)}
}
if(fire&&celebrate){let shake=12*Math.max(0,1-(GOALHOLD-freeze)*2);C.translate(Math.sin(clock*116)*shake,Math.cos(clock*103)*shake)}
if(flash>0&&live)C.translate(Math.sin(clock*171)*flash*35,Math.cos(clock*173)*flash*25)
if(!live){heroShot(dt)}
arena3()
if(boxPulse>0)ring(P[0].x,P[0].y,18+(1-boxPulse/.55)*160,'#6ffaff',5*boxPulse/.55)
for(let p of P){let [x,y,k]=proj(p.x,p.y);oval(x+4*k,y,20*k,9*k*sn,'#06182966')
if(k>.55){C.save();C.translate(x,y);C.rotate(-.46);oval(15*k,0,26*k,7*k,'#04142535');oval(34*k,0,11*k,9*k,'#04142530');C.restore()}
if(p.intent>0)ring(p.x,p.y,24,'#ffbf42',3)
if(p.slide)for(let i=-1;i<=1;i++)path([[p.x,p.y+7*i,3],[p.x-42*p.slide.x,p.y-42*p.slide.y+7*i,2]],'#cafeff88',3)
if(human(p)&&live){ring(p.x,p.y,26,'#0b2343',7);ring(p.x,p.y,26,p.guard&&!HU?'#4fe6ff':inkOf(p),p.guard?6:4);if(p.guard)ring(p.x,p.y,36+3*Math.sin(clock*9),'#4fe6ff99',2);topBoost(p.k).forEach(([q],i)=>ring(p.x,p.y,31+i*5,TYPES[q].c,2.6))}
if(juking(p)&&live)for(let i=-1;i<=1;i++)path([[p.x,p.y+i*7,15],[p.x-32*p.fx,p.y-32*p.fy+i*7,9]],inkOf(p)+'8a',3)}
if(!owner&&mode==='play'&&!celebrate){trail.push([B.x,B.y,B.z||9]);if(trail.length>(B.thru?20:9))trail.shift()}else trail=[]
for(let i=1;i<trail.length;i++){if(B.thru&&!owner){path([trail[i-1],trail[i]],i%2?'#4fe6ffdd':'#ffffffdd',i*.8);path([trail[i-1],trail[i]],'#2b8cff55',i*1.7)}else if(!ballHeat())path([trail[i-1],trail[i]],'#ffffff66',i*.9)}
scoopFX();let [bx,by,bk]=proj(B.x,B.y);oval(bx,by,11*bk,6*bk,'#07172e77')
for(let p of P)aura(p);const solid=live3();if(!solid)for(let p of [...P].sort((a,b)=>a.y-b.y))character(p)
if(fire&&!solid&&!netPlay?.hit)flames();let z=B.z||9;if(!solid){shade(B.x,B.y,z,10,data.arena?.ball||'#ffffff')
let [u,v,r]=proj(B.x,B.y,z);oval(u,v,r*3,r*3,'#101a30')
for(let i=0;i<5;i++){let a=i*1.257+(netPlay?.spin??clock*(!owner?13:4));oval(u+7*r*Math.cos(a),v+7*r*Math.sin(a),2*r,2*r,'#101a30')}
drawNet(left,1,true);drawNet(right,-1,true)}
for(let s of sparks){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.vz-=360*dt;if(!solid){let [a,b]=proj(s.x,s.y,s.z);rect(a,b,6,4,s.c)}}
sparks=sparks.filter(s=>s.life>0&&s.z>0)
if(!showTime)radar();if(fire)fireFX();if(HU&&!celebrate&&!fire&&live)crewArrows();else if(!celebrate&&!fire&&live&&me!==owner){let [a,b]=proj(me.x,me.y,25);if(a<0||a>1200||b<0||b>H)label(a<0?'◀ YOU':a>1200?'YOU ▶':b<0?'▲ YOU':'▼ YOU',clamp(a,48,1152),clamp(b,25,H-12),19,'#d2ff39')}
}
let then=0
let C=ctx
let meanFrame=.016,cap3=matchMedia('(hover:none)').matches?1.4:1.6
// the loop always books the next frame first, so one bad frame can never freeze the game
const shield=f=>{try{f()}catch(e){if(performance.now()-troubleAt>2000){troubleAt=performance.now();console.warn('frame part',e?.stack||e)}}}
let trouble=0,troubleAt=0,introFrom=0
function frame(now){
 requestAnimationFrame(frame)
 if(mode!=='intro')introFrom=0;else if(!document.hidden){introFrom||=now;if(now-introFrom>((introPlan?.end||45)+25)*1000){introFrom=0;introPlan=null;kickoff()}}
 try{frameBody(now);trouble=0}catch(e){
  trouble++;C=ctx;if(now-troubleAt>2000){troubleAt=now;console.warn('frame',mode,e?.stack||e);try{localStorage.setItem('hrs-last-error',mode+' '+new Date().toISOString()+' '+String(e?.stack||e).slice(0,600))}catch{}}
  if(trouble===12)try{if(mode==='intro'){introPlan=null;kickoff()}else if(mode==='finale'){showPlan=null;stageMore={};showStats()}else if(mode==='play'){reel=fiesta=scoop=null}}catch(x){console.warn(x)}
 }
}
function frameBody(now){
 if(window.gfxDown){then=now;return} // the match waits while the graphics are away
 if(document.body.dataset.mode!==mode)document.body.dataset.mode=mode
 document.body.classList.toggle('bigShow',mode==='play'&&showTime>0)
 if(mode==='play'&&!document.hidden){meanFrame=meanFrame*.965+Math.min(.09,(now-then)/1000)*.035
 if(meanFrame>.029)cap3=Math.max(window.LITE?.6:.78,cap3-.012)
 else if(meanFrame<.018)cap3=Math.min(2,cap3+.003)}
 C=ctx;$('gameFX').hidden=true;if($('models'))$('models').hidden=true
let dt=document.hidden?0:Math.min(.15,(now-then)/1000);then=now
if(mode==='play')badgeAge-=dt;shield(poll);if(window.case3?.state()){shield(crowd);0;return}$('cutReplay').hidden=!(reel||fiesta)||mode!=='play';shield(crowd);shield(heatBar);shield(()=>chatTick(dt));shield(()=>callMic(dt));$('keeper').hidden=mode!=='play';if(mode==='play'){const sd=hitStop>0?dt*.14:dt;hitStop-=dt;for(let i=0,n=Math.max(1,Math.ceil(sd*120));i<n&&mode==='play';i++)step(sd/n)
if(mode==='play'){
 board();let meterText=(nitro>0?'MAX':'Turbo')+'<br>'+Math.round(100*energy)+'%';if($('turbo').innerHTML!==meterText)$('turbo').innerHTML=meterText;$('pass').textContent=owner===me?(passHeld?'Release':'Pass'):'Switch';$('shoot').textContent=owner===me?(shooter?'Release':'Shoot'):'Tackle';$('turbo').style.background='linear-gradient(to top,'+(nitro>0?'#94510a ':'#086581 ')+energy*100+'%,#202e49 0)'}}
if(mode==='intro'){skipLabel('flySkip');pitchIntro(dt);0;return}
$('present').hidden=true
if(mode==='locker'){kitFrame(dt);0;return}
if(mode==='setup'){setupFrame(dt);0;return}
if(mode==='blitz')blitzFrame(dt);else if(mode==='finale')podium(dt);else if(fiesta&&mode==="play")fiestaFrame(dt);else if(reel&&mode==="play")replayFrame(dt);else if(mode==='walk')walkScene(dt);else if(mode==='half'){stageFrame(dt);huddle(dt)}else{draw(dt);blueEdge();hud();showFire()}
0}
if(typeof window.addEventListener==='function'){
 for(const e of ['pointerdown','touchend','click','keydown'])window.addEventListener(e,retrySound,{capture:true,passive:true})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)statusAudio()})
}
time=300;save();home();frame(0)
