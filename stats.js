// Only emit small, predefined event names and catalog keys. No full referrer,
// URL fragments, caption strings, media, user agents, or camera buffers.
const studioStats=(()=>{
 const endpoint='https://kedipita-preview.workspace-te-8871.chatgpt.site/collect'
 const prefs='kedipita.stats.off',storage='kedipita.stats.browser'
 const random=()=>crypto.randomUUID().replaceAll('-','')
 const privacy=navigator.globalPrivacyControl||navigator.doNotTrack==='1'
 const supported=location.origin==='https://tegarrianto.github.io'&&!!crypto.randomUUID
 let off=false,browser,visit=false,queue=[],timer,started=false
 try{off=localStorage.getItem(prefs)==='1'}catch{}
 function source(){
 const tags=new URLSearchParams(location.search)
 if(tags.has('design'))return 'Kedipita'
 let ref=''
 try{ref=new URL(document.referrer).hostname}catch{}
 const key=(tags.get('utm_source')||ref).toLowerCase()
 if(!key)return 'Langsung'
 for(const [label,re] of Object.entries({
 Instagram:/(^|\.)(instagram|ig)(\.|$)/,Facebook:/(^|\.)(facebook|fb|messenger)(\.|$)/,
 TikTok:/(^|\.)tiktok(\.|$)/,WhatsApp:/(^|\.)(whatsapp|wa)(\.|$)/,X:/(^|\.)(x|twitter|t\.co)(\.|$)/,
 Google:/(^|\.)google(\.|$)/,YouTube:/(^|\.)(youtube|youtu\.be)(\.|$)/,Telegram:/(^|\.)(t\.me|telegram)(\.|$)/
 }))if(re.test(key))return label
 return 'Lainnya'
 }
 const ua=navigator.userAgent
 const device=/iPad|Tablet|Android(?!.*Mobile)/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'Tablet':/Mobile|iPhone|Android/i.test(ua)?'HP':'Desktop'
 const origin=source()
 const enabled=()=>supported&&!privacy&&!off
 function send(force=false){
 clearTimeout(timer)
 if(!enabled()||!started||(!queue.length&&!force&&!visit))return
 const packet={id:random(),browser,visit,device,source:origin,events:queue.splice(0,24)}
 visit=false
 fetch(endpoint,{method:'POST',referrerPolicy:'no-referrer',credentials:'omit',keepalive:true,body:JSON.stringify(packet)}).catch(()=>{})
 if(queue.length)timer=setTimeout(send,300)
 }
 function start(){
 if(!enabled()||document.visibilityState!=='visible')return
 if(!started){
 try{browser=localStorage.getItem(storage)}catch{}
 if(!/^[a-f0-9]{32}$/.test(browser)){
 browser=random();try{localStorage.setItem(storage,browser)}catch{}
 }
 started=true;visit=true
 }
 send(true)
 }
 function log(kind,value){
 if(!enabled())return
 queue.push([kind,value])
 clearTimeout(timer);timer=setTimeout(send,queue.length>=24?0:650)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)send();else start()})
 window.addEventListener('pagehide',()=>send())
 window.addEventListener('online',start)
 setInterval(()=>{if(!document.hidden)start()},55000)
 window.addEventListener('DOMContentLoaded',start)
 $('statsSettings').onclick=()=>{
 dialog('Privasi statistik','<p>Untuk mengukur penggunaan studio, Kedipita menghitung kunjungan dengan ID acak per browser. Statistik mencakup negara, jenis perangkat, sumber kunjungan, dan penggunaan fitur.</p><p>Foto, rekaman, dan isi teks tidak dikirim ke statistik. Link publik yang kamu buat terpisah dari pengaturan ini.</p><p id="statsState"></p>')
 $('statsState').textContent=privacy?'Sinyal privasi browser aktif. Statistik studio dinonaktifkan.':off?'Statistik studio dinonaktifkan di browser ini.':'Statistik studio aktif di situs publik.'
 if(!privacy)$('body').append(button(off?'Aktifkan statistik':'Nonaktifkan statistik',()=>{
 off=!off
 try{localStorage.setItem(prefs,off?'1':'0');if(off)localStorage.removeItem(storage)}catch{}
 if(off){queue=[];started=false;visit=false}else start()
 modal.close();notify(off?'Statistik dinonaktifkan.':'Statistik diaktifkan.')
 }))
 }
 return log
})()
