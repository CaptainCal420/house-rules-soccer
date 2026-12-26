#!/usr/bin/env python3
"""Turns the one-file game into the fast website and app.

    python make-app.py path/to/one-file-game.html

Run it for every new version of the game, then commit EVERYTHING it wrote and push.
If the new one-file game was already copied over index.html, run it with no path.
It unpacks sounds, pictures and 3D people into files/, so the page is small, uses far less
memory (Xbox, iPad) and updates download only what changed. Edit the app parts in app/."""
import base64, hashlib, json, pathlib, re, shutil, sys
root = pathlib.Path(__file__).resolve().parent
src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'index.html'
s = src.read_text(encoding='utf-8')
if 'const clips={"' not in s or len(s) < 5_000_000: sys.exit('That is not the one-file game: ' + str(src))
out = root / 'files'
if out.exists(): shutil.rmtree(out)
out.mkdir()
def put(name, ext, data):
    f = f'files/{name}.{hashlib.sha256(data).hexdigest()[:10]}.{ext}'
    (root / f).write_bytes(data); return f
def one(a, b, count=1):
    global s
    n = s.count(a)
    if n != count: sys.exit(f'The game changed: expected {count} but found {n} of: {a[:90]}')
    s = s.replace(a, b)
b64 = r'[A-Za-z0-9+/=]'

# ---- sounds: a few packs instead of 785 pieces of text ----
i = s.index('const clips={"'); j = s.index('}', i) + 1
clips = json.loads(s[i + len('const clips='):j])
# Charlie's shout after his own celebration (same created voice as his other lines)
for n, f in enumerate(sorted((root / 'app/voice').glob('charlie-siu-*.mp3'))): clips[f'p0_siu~{n}'] = base64.b64encode(f.read_bytes()).decode()
STEMS = {'beat', 'drums', 'bass', 'guitar', 'attack', 'danger', 'epic', 'menu', 'bed'}
say = lambda k: k not in STEMS and re.match(r'(mic|p\d+_|[a-z]+\d?~)', k)
kind = lambda k: 3 if re.match(r'bz[A-Z]', k) else 1 if k in STEMS else 2 if say(k) else 0
packs, index, cur = [], {}, None
for k in sorted(clips, key=kind):
    b = base64.b64decode(clips[k]); g = kind(k)
    if cur is None or cur[0] != g or (g == 2 and len(cur[1]) > 2_000_000): cur = [g, bytearray(), []]; packs.append(cur)
    cur[2].append((k, len(cur[1]), len(b))); cur[1].extend(b)
names = ['effects', 'music', 'voices', 'shootout']
for g, data, items in packs:
    f = put(names[g], 'bin', bytes(data))
    for k, o, n in items: index[k] = [f, o, n]
s = s[:i] + 'const clips=' + json.dumps({k: index[k] for k in clips}, separators=(',', ':')) + s[j:]
one('const total=Object.keys(clips)', '''// Sounds come in packs. A pack is dropped as soon as everything in it is ready.
const packs={},packLeft={};for(const k in clips)packLeft[clips[k][0]]=(packLeft[clips[k][0]]||0)+1
const grab=async k=>{const [f,o,n]=clips[k];packs[f]??=fetch(f).then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.arrayBuffer()});let b;try{b=await packs[f]}catch(e){delete packs[f];throw e}const part=b.slice(o,o+n);if(!--packLeft[f])delete packs[f];return part}
const LEAN=!!window.LITE||matchMedia('(hover:none)').matches // tablets and phones: voices stay packed small
const total=Object.keys(clips)''')
one(".sort((a,b)=>isMusic(a)-isMusic(b))", ".sort((a,b)=>rankOf(a)-rankOf(b))")
one("{const order=Object.keys(clips)", "{const isSay=k=>!isMusic(k)&&/^(mic|p\\d+_|[a-z]+\\d?~)/.test(k),rankOf=k=>isSay(k)?2:isMusic(k)?1:0,tries={},order=Object.keys(clips)")
one("  const s=atob(clips[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)\n", "  const u={buffer:await grab(k)}\n")
one("window.LITE?(LITE>1&&say?16000:22050):say?32000:44100).decodeAudioData(u.buffer);if(window.LITE&&say)lean", "window.LITE?(LITE>1&&say?16000:22050):say?(LEAN?24000:32000):44100).decodeAudioData(u.buffer);if(LEAN&&say)lean")
one(" }catch(e){console.warn('audio',k,e)}};for(let i=0;i<(window.LITE?1:4);i++)run()}", " }catch(e){console.warn('audio',k,e);if((tries[k]=(tries[k]||0)+1)<4){await new Promise(r=>setTimeout(r,2500));order.push(k)}}};for(let i=0;i<(window.LITE?1:LEAN?2:4);i++)run()}")
one("const s=atob(clips[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);decoded[k]=await", "const u={buffer:await grab(k)};decoded[k]=await")
one("window.LITE?22050:44100).decodeAudioData(u.buffer)}))}catch(e)", "window.LITE?22050:44100).decodeAudioData(u.buffer);clips[k]=0}))}catch(e)")

# ---- pictures ----
def image(m):
    ext = {'png': 'png', 'jpeg': 'jpg', 'webp': 'webp'}[m.group(1)]
    return put('picture', ext, base64.b64decode(m.group(2)))
s = re.sub(r'data:image/(png|jpeg|webp);base64,(' + b64 + '{1000,})', image, s)
a = s.index('const A={"m":["'); e = s.index(',u=s=>URL.createObjectURL', a)
art = json.loads(s[a + len('const A='):e])
art = {k: [put('club', 'webp', base64.b64decode(x)) for x in v] for k, v in art.items()}
s = s[:a] + 'const A=' + json.dumps(art, separators=(',', ':')) + s[e:]
one("u=s=>URL.createObjectURL(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))],{type:'image/webp'}))", "u=s=>s")

# ---- 3D people ----
a = s.index('<script type="application/json" id=castPacks>'); e = s.index('</script>', a)
cast = json.loads(s[a:e].split('>', 1)[1])
cast = {k: put('cast-' + k, 'bin', base64.b64decode(v)) for k, v in cast.items()}
s = s[:a] + '<script>window.CAST=' + json.dumps(cast, separators=(',', ':')) + s[e:]
one('O1??=JSON.parse(document.getElementById("castPacks").textContent);let e=Uint8Array.from(atob(O1[s]),t=>t.charCodeAt(0));', 'let q=await fetch(window.CAST[s]);if(!q.ok)throw Error("cast "+s);let e=new Uint8Array(await q.arrayBuffer());')
m = re.search(r'\$0\("(' + b64 + r'{1000000,})"\)', s)
s = s[:m.start()] + '$0("' + put('people', 'bin', base64.b64decode(m.group(1))) + '")' + s[m.end():]
one('async function $0(s){let e=Uint8Array.from(atob(s),h=>h.charCodeAt(0)),t=', 'async function $0(s){let q=await fetch(s);if(!q.ok)throw Error(s);let e=new Uint8Array(await q.arrayBuffer()),t=')

# ---- a tablet drops the graphics while the app is in the background: wait until it is back ----
one("window.gfxLost=()=>{window.gfxDown=true;", "window.gfxLost=()=>{window.gfxDown=true;if(document.hidden){document.addEventListener('visibilitychange',()=>setTimeout(()=>{if(window.gfxDown&&!document.hidden)window.gfxLost()},1500),{once:true});return}")
# a steady, cooler picture on tablets: start a little under the sharpest setting
one("cap3=1.6\n", "cap3=matchMedia('(hover:none)').matches?1.4:1.6\n")

# ---- Charlie's own goal celebration (app/charlie.js): let the character rig play it ----
one('V));let Be=e.slide?', 'V));let su=t.win&&t.dance===8&&window.SIU;Se("siu",su?1:0,26,V=>{su&&(c.su=t.beat||0);window.SIU?.pose(c.su||0,V,{Ta,Ae})});su&&(ie=window.SIU.lift(c.su));let Be=e.slide?')

# ---- code in files of its own ----
def scripts():
    global s
    k = 0; pos = 0
    while True:
        a = s.find('<script>', pos)
        if a < 0: return
        e = s.index('</script>', a); body = s[a + 8:e]
        if len(body) > 200_000:
            k += 1; tag = f'<script src="{put("game" + str(k), "js", body.encode())}"></script>'
            s = s[:a] + tag + s[e + 9:]; pos = a + len(tag)
        else: pos = e
scripts()
def style(m): return m.group(0)
big = '\n'.join(re.findall(r'<style>(.*?)</style>', s[:s.index('<div id=webLoad')], re.S)).replace('url(files/', 'url(')
head_end = s.index('<div id=webLoad'); first = s.index('<style>')
pre = s[:first] + re.sub(r'<style>.*?</style>', '', s[first:head_end], flags=re.S)
s = pre + f'<link rel=stylesheet href="{put("game", "css", big.encode())}">\n' + s[head_end:]

# ---- the app ----
ver = lambda f: f'app/{f}?v=' + hashlib.sha256((root / 'app' / f).read_bytes()).hexdigest()[:8]
head = f'''<title>House Rules Soccer</title><script>try{{window.HRS_NEW=!localStorage.rushfiveFamily1}}catch{{}}</script><meta name=theme-color content="#060d1e"><link rel=manifest href="manifest.webmanifest"><link rel=apple-touch-icon href="app/icon-180.png"><link rel=icon type="image/png" href="app/icon-192.png"><meta name=mobile-web-app-capable content=yes><meta name=apple-mobile-web-app-capable content=yes><meta name=apple-mobile-web-app-title content="House Rules"><meta name=apple-mobile-web-app-status-bar-style content=black>'''
s = re.sub(r'<title>.*?</title>', '', s, count=1, flags=re.S)
one('<meta charset=utf-8>', '<meta charset=utf-8>' + head)
one('<div id=webLoad', f'<link rel=stylesheet href="{ver("app.css")}">\n<div id=webLoad')
i = s.rindex('</script>') + 9
s = s[:i] + f'<script src="{ver("charlie.js")}"></script><script src="{ver("app.js")}"></script>' + s[i:]
if re.search(b64 + '{5000,}', s): print('note: something large is still inside index.html')
(root / 'index.html').write_text(s, encoding='utf-8', newline='\n')

# ---- list of files for the app ----
SKIP = {'app/voice/charlie-siu-0.mp3', 'app/voice/charlie-siu-1.mp3', 'sw.js', 'files.json', 'make-app.py', 'README.md', 'app/sw.template.js', '.nojekyll'}
files = []
for p in sorted(root.rglob('*')):
    n = p.relative_to(root).as_posix()
    if p.is_file() and not n.startswith('.git') and n not in SKIP:
        b = p.read_bytes()
        if p.suffix in {'.js', '.css', '.html', '.webmanifest'}: b = b.replace(b'\r\n', b'\n')
        files.append([n, hashlib.sha256(b).hexdigest()[:12], len(b)])
core = [f[0] for f in files if not f[0].endswith('.bin')]
t = (root / 'app/sw.template.js').read_text(encoding='utf-8')
t = t.replace('/*FILES*/{}', json.dumps({f[0]: f[1] for f in files}, separators=(',', ':'))).replace('/*CORE*/[]', json.dumps(core, separators=(',', ':')))
(root / 'sw.js').write_text(t, encoding='utf-8', newline='\n')
(root / 'files.json').write_text(json.dumps(files, separators=(',', ':')), encoding='utf-8', newline='\n')
print(len(files), 'files,', round(sum(f[2] for f in files) / 1e6, 1), 'MB; page', round(len(s.encode()) / 1e6, 2), 'MB')
