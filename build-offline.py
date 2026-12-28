# index.html + words.js → docs/ (홈 화면에 설치해 인터넷 없이 쓰는 버전)
import re,json,hashlib,pathlib
R=pathlib.Path(__file__).parent;D=R/'docs';D.mkdir(exist_ok=True)
s=(R/'index.html').read_text();w=(R/'words.js').read_text()
s=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',s)
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
A=sorted((D/'audio').glob('*.bin'));AC='toeic-audio-'+hashlib.sha1(b''.join(f.read_bytes() for f in A)).hexdigest()[:10]
s=s.replace('</title>','''</title>
<script>window.CLIPS=%s</script>
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon.png"><link rel="icon" href="icon.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="토익 단어"><meta name="theme-color" content="#ffd234">'''%json.dumps({"cache":AC,"files":['audio/'+f.name for f in A]}),1)
s=s.replace('</body>','''<p id="off" role="status" style="text-align:center;font-size:14px;margin:0;padding:0 16px 24px"></p>
<script>
if('serviceWorker'in navigator){navigator.storage?.persist?.();navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{
  const off=document.getElementById('off'),c=await caches.open(CLIPS.cache),have=new Set((await c.keys()).map(r=>r.url)),need=CLIPS.files.filter(f=>!have.has(new URL(f,location).href));
  for(const[i,f]of need.entries()){off.textContent=`발음 파일 저장 중 ${i+1}/${need.length}`;await c.add(f)}
  off.textContent='오프라인 준비 완료'}).catch(()=>{document.getElementById('off').textContent='오프라인 저장에 실패했어요. 인터넷에 연결하고 다시 열어 주세요.'})}
</script></body>''')
(D/'index.html').write_text(s);(D/'words.js').write_text(w)
(D/'manifest.webmanifest').write_text(json.dumps({"name":"토익 단어 카드","short_name":"토익 단어","start_url":"./","scope":"./","display":"standalone","background_color":"#ffd234","theme_color":"#ffd234","icons":[{"src":"icon.png","sizes":"512x512","type":"image/png"}]},ensure_ascii=False))
v=hashlib.sha1((s+w).encode()).hexdigest()[:10]
(D/'sw.js').write_text('''const C='toeic-%s',A='%s',F=['./','words.js','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('toeic-')&&x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  if(e.request.url.endsWith('.bin'))return e.respondWith(caches.open(A).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
  e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
'''%(v,AC))
