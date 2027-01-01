const scope=new URL(self.registration.scope)
const prefix='kedipita:'+scope.pathname+':'
const version=prefix+'13.0.2'
const core=['index.html',...Array.from({length:5},(_,i)=>'paper-'+i+'.webp'),'app.webmanifest','camera-180.png','camera-192.png','camera-512.png','maskable-512.png','kedipita-majalah.png',
 'fredoka.woff2','Caveat_700Bold.ttf','DMSans_400Regular.ttf','DMSans_700Bold.ttf',
 'gif-worker.js','gifenc.esm.js','cut-worker.js?v=8.0','tf.min.js','selfie.json','group1-shard1of1.bin',
 'face-api.min.js','face_landmark_68_tiny_model-weights_manifest.json','face_landmark_68_tiny_model.bin',
 'tiny_face_detector_model-weights_manifest.json','tiny_face_detector_model.bin',
 ...'type.css style.css arcade.css logo.svg art.js packs.js icons.js scrapbook.js zine.js pocket.js cut.js mix.js magazine.js lettering.js memory.js app.js studio.js booth.js kedipita.js world.js pixel.js share.js stats.js install.js'.split(' ').map(name=>name+'?v=13.0.2')]
const urls=new Set(core.map(path=>new URL(path,scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith(prefix)&&id!==version)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return
 const path=u.pathname.slice(scope.pathname.length)
 // The design lives in a URL fragment. Never cache share URLs, inputs or photos.
 if(req.mode==='navigate'&&(path===''||path==='index.html')){
 event.respondWith((async()=>{
 try{const fresh=await fetch(req,{cache:'no-cache'});if(fresh.ok||fresh.status<500)return fresh}catch{}
 return (await caches.open(version)).match('index.html')
 })())
 }else if(urls.has(u.href)){
 event.respondWith((async()=>await (await caches.open(version)).match(req)||fetch(req))())
 }
})
