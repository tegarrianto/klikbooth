const modes=['Foto','Live GIF','Boomerang']
const scenes=['camera','gif','boomerang']
Object.assign(paths,{
 gif:'M2 6q0-2 2-2h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2ZM9 9H6v6h3v-3H8M12 9v6M16 15V9h3m-3 3h2',
 boomerang:'M12 12C9 8 8 7 6 7a5 5 0 0 0 0 10c5 0 7-10 12-10a5 5 0 0 1 0 10c-2 0-3-1-6-5',
 face:'M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M8 9v1m8-1v1m-7 4q3 4 6 0',
 pause:'M9 5v14m6-14v14',play:'M6 4l13 8-13 8Z'
})
let phase=0,playing=true,lastStep=0,selectSet='Real · Jurnal',findSticker='',speed=1
const track=()=>state.clip||state.photo.slice(0,count()).filter(p=>p.img)
function orderFor(n){
 const order=Array.from({length:n},(_,i)=>i)
 return state.mode===2?order.concat(order.slice(1,-1).reverse()):order
}
function frameDelay(){return Math.round((state.clip?.length>=10?110:state.mode===1?520:320)/speed)}
function motionState(p){
 return {...state,layout:0,photo:[p||blank()],user:true,clip:null}
}
modes.forEach((label,i)=>{
 let el=button(label,()=>{
 if(i===state.mode)return
 if(i)studioStats('feature',i===1?'gif':'boom')
 commit(()=>{state.mode=i;slot=chosen=-1;phase=0;playing=true;zoomTo(1);tab='Bingkai'})
 },scenes[i],'mode')
 $('modes').append(el)
})
$('timeline').innerHTML='<button id="play" aria-label="Jeda"></button><input id="seek" type="range" min="0" value="0" aria-label="Posisi animasi"><select id="rate" aria-label="Kecepatan animasi"><option value="0.5">0.5×</option><option selected value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>'
$('play').onclick=playPause
$('rate').onchange=e=>speed=+e.target.value
$('seek').oninput=e=>{phase=+e.target.value;playing=false;syncMode();draw()}
function playPause(){playing=!playing;syncMode()}
function syncMode(){
 let moving=!!state.mode
 Array.from($('modes').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===state.mode))
 $('timeline').hidden=!moving;$('zoom').hidden=moving
 $('play').ariaLabel=playing?'Jeda':'Putar animasi';$('play').innerHTML=icon(playing?'pause':'play')
 $('camera').innerHTML=icon(moving?'gif':'camera')+(moving?'Rekam 2 detik':'Buka kamera')
 $('save').innerHTML=icon('download')+(moving?'Unduh GIF':'Unduh')
 if(moving){let n=orderFor(track().length).length;$('seek').max=Math.max(0,n-1);$('play').disabled=n<2}
}
function renderPreview(){
 if(!state.mode){render(print,state,[3,5].includes(state.layout)?1320:960,true);return}
 const list=track(),order=orderFor(list.length);phase%=order.length||1;$('seek').value=phase
 render(print,motionState(list[order[phase]]),640,true)
}
function cycle(now){
 if(state.mode&&playing&&track().length>1&&!drag&&!modal.open&&!document.hidden&&now-lastStep>=frameDelay()){
 lastStep=now;phase++;renderPreview()
 }
 requestAnimationFrame(cycle)
}
requestAnimationFrame(cycle)
function initPack(){
 const pack=$('pack')
 // Keep native selection, with a wrapping caption for the current collection.
 const holder=document.createElement('div'),caption=document.createElement('span')
 holder.className='packPicker'
 caption.setAttribute('aria-hidden','true')
 const parts=groups[page].split(' · ')
 if(parts.length>1){
 const series=document.createElement('small')
 series.textContent=parts.shift()
 caption.append(series)
 }
 caption.append(parts.join(' · '))
 pack.before(holder)
 holder.append(caption,pack)
 galleryOrder.forEach(i=>pack.add(new Option(groups[i],i)));pack.value=page;pack.onchange=()=>{page=+pack.value;controls()}
 const wrap=$('layouts').parentElement,top=document.createElement('div')
 top.className='row';top.append(wrap.firstElementChild,button('Galeri · 234',catalog,'Bingkai','link allFrames'));wrap.prepend(top)
 if(state.mode){
 let row=$('layouts').parentElement;row.innerHTML='<div class="row"><h3>'+modes[state.mode]+'</h3><span class="meta">'+track().length+' gambar</span></div><p class="sub">Rekam 2 detik atau unggah 2–20 foto berurutan. Ketuk pratinjau untuk menjeda.</p>'
 row.firstChild.prepend(button("Galeri · 234",catalog,"Bingkai","link allFrames"));if(state.clip)row.append(button('Pakai urutan mode Foto',()=>commit(()=>{state.clip=null;phase=0}),'reset','link'))
 let hidden=document.createElement('div');hidden.id='layouts';hidden.hidden=true;row.append(hidden)
 }
}
function squareFrame(img,w,mirror){
 const sourceW=img.videoWidth||img.naturalWidth||img.width,sourceH=img.videoHeight||img.naturalHeight||img.height
 let crop=Math.min(sourceW,sourceH)
 if(!crop)throw Error('Sumber gambar kosong')
 let cv=canvas(w),ctx=cv.getContext('2d')
 if(mirror){ctx.translate(w,0);ctx.scale(-1,1)}
 ctx.drawImage(img,(sourceW-crop)/2,(sourceH-crop)/2,crop,crop,0,0,w,w)
 ctx.setTransform(1,0,0,1,0,0)
 return cv
}
function addClip(images){
 if(images.length<2){notify('Pilih minimal dua foto sekaligus untuk animasi.');return}
 commit(()=>{state.clip=images.map(img=>({...blank(),img}));phase=0;playing=true;slot=chosen=-1;zoomTo(1)})
}
async function recordClip(video,mirror,delay,counter,run,effects){
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),active=()=>run===sequence&&modal.open
 counter.className='count'
 for(let n=delay;n>0;n--){counter.textContent=n;await wait(1000);if(!active())return}
 counter.textContent='';const frames=[],start=performance.now()
 while(active()&&performance.now()-start<2000&&frames.length<20){
 if(!stream?.active)throw Error()
 const frame=squareFrame(video,640,mirror);effects.stamp(frame);frames.push(frame)
 $('shoot').textContent='Merekam · '+Math.ceil((2000-performance.now()+start)/1000)+' dtk'
 await wait(Math.max(2,100-(performance.now()-start)%100))
 }
 if(active()){stop();modal.close();addClip(frames)}
}
async function exportMotion(){
 const frames=track()
 if(frames.length<2){notify('Pilih minimal dua foto atau rekam gerakan dulu.');return}
 let order=orderFor(frames.length),delay=frameDelay(),w=560,cv=canvas(w)
 dialog('Unduh '+modes[state.mode],'<div id="gifStatus">Menyiapkan animasi…</div><progress id="gifProgress" max="'+order.length+'" value="0"></progress>')
 let worker,url,closed=false
 modal.addEventListener('close',()=>{closed=true;worker?.terminate();if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)},{once:true})
 function fail(){
 worker?.terminate()
 if(!closed)$('body').innerHTML='<p>Animasi gagal diproses. Coba lagi dengan lebih sedikit foto di Chrome atau Safari terbaru.</p>'
 }
 try{
 worker=new Worker('gif-worker.js',{type:'module'});worker.onerror=fail
 function produce(i){
 if(closed)return
 const s=motionState(frames[order[i]]);render(cv,s,w)
 const rgba=cv.getContext('2d').getImageData(0,0,w,cv.height).data
 worker.postMessage({rgba,w,h:cv.height,delay,last:i===order.length-1},[rgba.buffer])
 }
 let i=0
 worker.onmessage=({data})=>{
 if(closed)return
 if(!data.bytes){
 $('gifProgress').value=++i;$('gifStatus').textContent='Memproses animasi '+Math.round(i/order.length*100)+'%'
 try{produce(i)}catch{fail()}
 return
 }
 worker.terminate()
 let blob=new Blob([data.bytes],{type:'image/gif'});url=URL.createObjectURL(blob)
 $('body').innerHTML='<img id="export" alt="Hasil animasi"><p class="sub">'+w+' × '+cv.height+' px · '+order.length+' frame · '+(blob.size/1048576).toFixed(1)+' MB'+'</p>'
 $('export').src=url
 let file=new File([blob],'Kedipita-'+state.mode+'-'+Date.now()+'.gif',{type:blob.type})
 $('body').append(button('Simpan GIF',()=>{let a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();studioStats('download','GIF')},'download','primary'))
 if(navigator.share&&navigator.canShare?.({files:[file]}))$('body').append(button('Bagikan GIF',async()=>{try{await navigator.share({files:[file]})}catch{}},'share','secondary'))
 }
 produce(0)
 }catch{fail()}
}
// A low-frequency, skin-weighted blend reduces small changes in tone without changing facial geometry.
function skinLight(c,img,value){
 let {width:w,height:h}=img,r=Math.max(2,Math.round(Math.min(w,h)/145)),small=canvas(Math.ceil(w/r),Math.ceil(h/r))
 small.getContext('2d').drawImage(img,0,0,small.width,small.height)
 let original=c.getImageData(0,0,w,h),d=original.data
 c.drawImage(small,0,0,w,h)
 let blur=c.getImageData(0,0,w,h).data,gain=value/100
 for(let i=0;i<d.length;i+=4){
 let R=d[i],G=d[i+1],B=d[i+2]
 if(R<G||R<40||R<B||G<25)continue
 let edge=Math.abs(R-blur[i])+Math.abs(G-blur[i+1])+Math.abs(B-blur[i+2])
 let mask=Math.min(1,(R-B)/25,(R-G+5)/15)*gain*Math.max(0,1-Math.abs(R-B-62)/110)
 let weight=mask*.85*Math.max(0,1-edge/125)
 for(let j=0;j<3;j++)d[i+j]+=weight*(blur[i+j]-d[i+j])+mask*(255-d[i+j])*(j===2?.15:.118)
 }
 c.putImageData(original,0,0)
}
function stickerLibrary(active){
 let shell=document.createElement('div');shell.className='block picker'
 if(!active){
 freeLabelButton()
 mvRow(button('Widget musik',mvAddWidget,'plus'),button('Stiker foto',()=>mvFile(false),'image'))
 }
 panel.append(shell)
 if(!state.mode)addFitButton(shell)
 else shell.append(Object.assign(document.createElement('p'),{className:'sub',textContent:'Untuk aksesori yang mengikuti wajah, pilih efek di kamera sebelum merekam.'}))
 shell.insertAdjacentHTML('beforeend','<div class="row"><input type="search" id="stickerSearch" placeholder="Cari stiker…" aria-label="Cari stiker"><select id="stickersBy" aria-label="Kategori stiker"></select></div><div class="grid stickers" id="stickersList"></div>')
 const search=$('stickerSearch'),group=$('stickersBy'),list=$('stickersList')
 group.add(new Option('Semua','*'));for(let name in stickerSets)group.add(new Option(name,name));group.value=selectSet;search.value=findSticker
 function display(){
 list.replaceChildren()
 const keys=(findSticker||selectSet==='*'?Object.keys(stickers):stickerSets[selectSet]).filter(id=>(stickers[id]+' '+id+(id.startsWith('real')?' realistis':'')).toLowerCase().includes(findSticker.toLowerCase()))
 if(!keys.length){list.textContent='Tidak ditemukan.';return}
 for(const id of keys){
 const b=button('',()=>{
 if(!room())return
 studioStats('sticker',id);commit(()=>{let w=id.startsWith('real')?235:id in words?380:id in wearables?280:180;chosen=state.items.push({id,x:500+state.items.length%4*25,y:.46,w,angle:0})-1});reveal()
 },null,'sticker')
 b.title=b.ariaLabel=stickers[id];let cv=canvas(136);sticker(cv.getContext('2d'),id,68,68,128);b.append(cv);list.append(b)
 }
 }
 group.onchange=()=>{selectSet=group.value;findSticker=search.value='';display()}
 search.oninput=()=>{findSticker=search.value;display()};display()
}
// Relative size and displacement from the midpoint between both eyes.
const wearables={shades:[2.45,.01],glasses:[2.45,.01],crown:[2.1,-1.43],cat:[3,-1.22],bunny:[2.9,-1.92],blush:[1.98,.45],mustache:[1.2,.84],headphone:[3.41,-.28],cap:[3,-1.16],pinkBow:[1.52,-1.16,.94],silverStar:[.7,.36,-.92],pixel:[.64,.4,.93]}
let detector
function loadDetector(){
 if(!detector)detector=(async()=>{
 if(!window.faceapi){
 const lib=document.createElement('script');lib.src='face-api.min.js'
 await new Promise((ok,no)=>{lib.onload=ok;lib.onerror=no;document.head.append(lib)})
 }
 const f=window.faceapi
 try{await f.tf.setBackend('cpu')}catch{}
 await Promise.all([f.nets.tinyFaceDetector.loadFromUri('./'),f.nets.faceLandmark68TinyNet.loadFromUri('./')])
 return f
 })().catch(e=>{detector=null;throw e})
 return detector
}
async function detect(img,live=false){
 const f=await loadDetector(),opt=new f.TinyFaceDetectorOptions({inputSize:live?192:320,scoreThreshold:.26})
 let found=await f.detectAllFaces(img,opt).withFaceLandmarks(true)
 const average=pts=>pts.reduce((v,p)=>[v[0]+p.x/pts.length,v[1]+p.y/pts.length],[0,0])
 return found.map(({landmarks})=>{
 const [x,y]=average(landmarks.getLeftEye()),[x2,y2]=average(landmarks.getRightEye())
 return {x:(x+x2)/2/img.width,y:(y+y2)/2/img.width,d:Math.hypot(x2-x,y2-y)/img.width,a:Math.atan2(y2-y,x2-x)}
 }).filter(p=>p.d>.025&&p.d<.65)
}
function positionProp(face,id){
 let [scale,up,side=0]=wearables[id],{x,y,a,d}=face
 return {id,x:x+(side*Math.cos(a)-up*Math.sin(a))*d,y:y+(up*Math.cos(a)+side*Math.sin(a))*d,w:scale*d,angle:Math.round(a*180/Math.PI)}
}
function addFitButton(el=panel){el.append(button('Pasang otomatis di wajah',fitDialog,'face','autoFace choice'))}
function fitDialog(){
 const targets=geom().cells.map((b,i)=>i).filter(i=>src(state,i))
 if(!targets.length){notify('Tambahkan foto terlebih dahulu.');return}
 dialog('Pasang otomatis','<p class="sub">Pilih aksesori untuk semua wajah yang terdeteksi. Kamu bisa menggesernya lagi setelah dipasang.</p><select id="faceTarget" aria-label="Foto untuk aksesori"></select><div class="grid stickers" id="faceOptions"></div><p class="sub" id="faceMsg" role="status">Pemrosesan berlangsung di perangkatmu.</p>')
 const target=$('faceTarget'),result=$('faceMsg'),opts=$('faceOptions')
 target.add(new Option('Semua foto','*'));targets.forEach(i=>target.add(new Option('Foto '+(i+1),i)))
 if(slot>=0)target.value=slot
 for(let id in wearables){
 const b=button('',async()=>{
 let selected=target.value==='*'?targets:[+target.value]
 result.textContent='Menyiapkan deteksi wajah…';opts.inert=true;target.disabled=true
 try{
 await loadDetector()
 const layers=[],g=geom()
 for(let k=0;k<selected.length;k++){
 if(!result.isConnected||!modal.open)return
 const i=selected[k],im=src(state,i),mini=canvas(480),cell=g.cells[i]
 result.textContent='Mendeteksi wajah · '+(k+1)+' / '+selected.length
 paintCell(mini.getContext('2d'),im,state.photo[i],{x:0,y:0,w:480},0)
 const faces=await detect(mini)
 for(let f of faces){
 const p=positionProp(f,id)
 const vec=rotatePoint(p.x-.5,p.y-.5,cell.a);layers.push({...p,angle:(p.angle||0)+(cell.a||0),x:clamp(cell.x+cell.w*(vec.x+.5),1000,0),y:clamp((cell.y+cell.w*(vec.y+.5))/g.height,1,0),w:clamp(Math.round(cell.w*p.w/10)*10,990,50)})
 }
 }
 if(!result.isConnected||!modal.open)return
 if(!layers.length){result.textContent='Wajah belum terbaca. Coba foto lebih terang atau pilih stiker secara manual.';return}
 if(layers.length+state.items.length>32){result.textContent='Maksimal 32 lapisan. Pilih satu foto atau kurangi stiker.';return}
 for(const layer of layers)studioStats('sticker',layer.id);commit(()=>{state.items.push(...layers);chosen=state.items.length-1;slot=-1;tab='Stiker'})
 modal.close();notify(layers.length+' aksesori terpasang. Geser untuk menyesuaikan.');reveal()
 }catch{result.textContent='Deteksi tidak tersedia. Coba muat ulang atau pasang secara manual.'}
 finally{target.disabled=false;opts.inert=false}
 },null,'sticker')
 b.title=b.ariaLabel=stickers[id];let cv=canvas(130);sticker(cv.getContext('2d'),id,65,65,115);b.append(cv);opts.append(b)
 }
}
function cameraEffects(video,shoot){
 const overlay=canvas(560);overlay.className='tracking';video.after(overlay)
 const bar=document.createElement('div');bar.className='row faceLive'
 bar.innerHTML='<select aria-label="Aksesori kamera"><option value="">Tanpa aksesori</option></select><span class="meta" aria-live="polite"></span>'
 const sel=bar.firstChild,status=bar.lastChild
 for(let id in wearables)sel.add(new Option(stickers[id],id))
 shoot.before(bar)
 let mirror=true,faces=[],generation=0,latest=0
 function stamp(cv){
 if(!sel.value||!faces.length||performance.now()-latest>800)return
 for(const face of faces){
 const p=positionProp(face,sel.value)
 sticker(cv.getContext('2d'),p.id,p.x*cv.width,p.y*cv.height,p.w*cv.width,p.angle)
 }
 }
 async function update(n){
 if(!sel.value||generation!==n||!video.isConnected||!modal.open)return
 if(video.readyState>=2){
 try{
 let im=squareFrame(video,260,mirror),found=await detect(im,true)
 if(generation!==n||!sel.value||!video.isConnected)return
 if(found.length){latest=performance.now();faces=found}
 overlay.getContext('2d').clearRect(0,0,560,560);stamp(overlay)
 status.textContent=found.length?found.length+' wajah':'Cari wajah…'
 }catch{sel.value='';status.textContent='Efek tidak tersedia';overlay.getContext('2d').clearRect(0,0,560,560);return}
 }
 setTimeout(()=>update(n),70)
 }
 sel.onchange=()=>{faces=[];overlay.getContext('2d').clearRect(0,0,560,560);status.textContent=sel.value?'Memuat…':'';update(++generation)}
 return {reflect:v=>{mirror=v;faces=[];overlay.getContext('2d').clearRect(0,0,560,560)},lock:()=>{sel.disabled=true},stamp}
}

const galleryOrder=[29,30,31,32,33,34,35,36,37,38,25,26,27,28,23,24,17,18,19,20,21,22,13,14,15,16,12,...Array.from({length:12},(_,i)=>(i+4)%12)]
function catalog(){
 let liked=new Set()
 try{liked=new Set(JSON.parse(localStorage.getItem('klikbooth-favorites')||'[]'))}catch{}
 dialog('Galeri bingkai','<div class="row"><input type="search" placeholder="Cari tema atau judul…" id="searchFrame" aria-label="Cari bingkai"><button class="choice" id="likeFilter">♡ Favorit</button></div><div id="catalog"></div>')
 const box=$('catalog'),search=$('searchFrame'),filter=$('likeFilter')
 let only=false
 const previews=new Map()
 function update(){
 box.replaceChildren()
 let n=0
 const q=search.value.trim().toLowerCase()
 for(let j of galleryOrder){
 const group=document.createElement('section'),title=document.createElement('h3'),grid=document.createElement('div')
 title.textContent=groups[j];grid.className='grid frameSet';group.append(title,grid)
 for(let i=j*6;i<j*6+6;i++){
 const frame=frames[i]
 if((only&&!liked.has(i))||!(frame[0]+' '+frame[2]+' '+groups[j]+(j>=17?(j>=29?' scrapbook memoryverse kolase ':' kolase ')+(j>=21&&j<=22?' lagu lirik music '+(j===21?'scrapbook':'pixel'):''):'')+(paperOf({frame:i})?' scrapbook twibbon kolase':'')).toLowerCase().includes(q))continue
 n++
 let div=document.createElement('div');div.className='galleryTile'
 const thumb=tile(frame[0],i===state.frame,()=>{modal.close();commit(()=>{page=j;chooseFrame(state,i)});reveal()},div)
 if(!previews.has(i)){
 const s=initial();chooseFrame(s,i);if(state.mode||paperOf(s))s.layout=0
 render(thumb,s,170);previews.set(i,thumb)
 }else thumb.replaceWith(previews.get(i))
 const heart=button('',()=>{
 liked.has(i)?liked.delete(i):liked.add(i)
 try{localStorage.setItem('klikbooth-favorites',JSON.stringify([...liked]))}catch{}
 showHeart();if(only)update();else filter.textContent='♡ Favorit ('+liked.size+')'
 },null,'heartButton')
 function showHeart(){
 heart.ariaLabel=(liked.has(i)?'Hapus favorit ':'Favoritkan ')+frame[0]
 heart.textContent=liked.has(i)?'♥':'♡'
 heart.setAttribute('aria-pressed',liked.has(i))
 }
 showHeart();div.append(heart);grid.append(div)
 }
 if(grid.childElementCount)box.append(group)
 }
 if(!n)box.textContent=only?'Belum ada favorit yang cocok. Ketuk hati di bingkai yang kamu suka.':'Bingkai tidak ditemukan.'
 filter.textContent=(only?'♥':'♡')+' Favorit ('+liked.size+')';filter.classList.toggle('selected',only)
 }
 search.oninput=update;filter.onclick=()=>{only=!only;update()};update()
}
