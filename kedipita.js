function signatureArt(c,g){
 const y=g.height-g.foot
 c.save()
 c.lineWidth=7;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#fffdf7'
 c.stroke(new Path2D('M138 47q46 4 52 -15c6 -24 -29 -15 -14 5q24 33 72 -5q17 -14 45 -8'))
 c.stroke(new Path2D('M705 '+(y+69)+'q30 22 55 -4q29 -38 42 -7q10 -30 32 -19q29 15 -34 62q-38 -20 -36 -44'))
 for(let [x,v,w,a] of [[957,y*.43,66,7],[43,y*.62,60,-7],[735,23,46,-8]]){
 c.save();c.translate(x,v);c.rotate(a*Math.PI/180);c.scale(w/100,w/100)
 const star=new Path2D('M0 -48L13 -15 49 -13 20 7 30 43 0 21 -31 43 -20 7 -49 -15 -12 -15Z')
 c.fillStyle='#ffdc59';c.strokeStyle='#fff';c.lineWidth=13;c.stroke(star);c.fill(star)
 c.strokeStyle='#233154';c.lineWidth=5;c.stroke(star);c.restore()
 }
 sticker(c,'star',92,87,162,-15)
 sticker(c,'hearts',914,83,145,14)
 sticker(c,'flower',903,y-12,162,16)
 c.translate(97,y+2);c.rotate(-.32)
 const ribbon=new Path2D('M-10 1Q-51 -55 -69 -31Q-90 33 -14 6Q-33 46 -64 45L-44 58 -48 74Q-11 59 0 12Q10 55 49 69L44 50 62 43Q35 43 13 6Q90 32 69 -34Q47 -55 10 1Z')
 c.fillStyle='#fffdf7';c.fill(ribbon);c.strokeStyle='#283f72';c.lineWidth=4.5;c.stroke(ribbon)
 c.beginPath();c.roundRect(-13,-8,26,22,8);c.fill();c.stroke()
 c.stroke(new Path2D('M-51 -13L-15 3  -37 6 M53 -14L16 2 39 5'))
 c.restore()
}

function reviewPhotos(images){
 let first=-1
 dialog('Susun foto','<p class="sub" id="tipOrder">Ketuk dua foto untuk menukar urutannya.</p><div id="sortGrid"></div><button class="primary" id="useOrder">Pakai foto</button>')
 const grid=$('sortGrid'),tip=$('tipOrder')
 function display(){
 grid.replaceChildren()
 images.forEach((img,i)=>{
 const tile=button('',()=>{
 if(first===-1){first=i;tip.textContent='Pilih foto kedua atau ketuk lagi untuk membatalkan.'}
 else{[images[first],images[i]]=[images[i],images[first]];first=-1;tip.textContent='Ketuk dua foto untuk menukar urutannya.'}
 display()
 },null,'swapTile')
 tile.setAttribute('aria-pressed',i===first);tile.ariaLabel='Posisi '+(i+1)
 tile.append(squareFrame(img,280,false))
 const label=document.createElement('span');label.textContent=i+1;tile.append(label)
 grid.append(tile)
 })
 }
 display()
 $('useOrder').onclick=()=>{modal.close();addImages(images,-1)}
 $('close').title='Tutup tanpa memakai foto'
 modal.addEventListener('close',()=>{$('close').title='Tutup'},{once:true})
}
const postFormats=[
 ['Asli',0,0],['Story 9:16',1080,1920],['Feed 4:5',1080,1350],['Persegi 1:1',1080,1080],['Cetak 4R',1200,1800]
]
function postCanvas(source,index,background){
 if(!index)return source
 let [,w,h]=postFormats[index],cv=canvas(w,h),c=cv.getContext('2d')
 const printing=index===4
 if(printing)background='white'
 if(background==='blur'){
 const small=canvas(24,Math.round(24*h/w)),ctx=small.getContext('2d'),zoom=Math.max(small.width/source.width,small.height/source.height)
 ctx.drawImage(source,(small.width-source.width*zoom)/2,(small.height-source.height*zoom)/2,source.width*zoom,source.height*zoom)
 c.imageSmoothingQuality='high';c.drawImage(small,0,0,w,h);c.fillStyle='#14233c75'
 }else if(background==='auto'){
 const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,state.color);grad.addColorStop(1,state.end||'#f7f9ff');c.fillStyle=grad
 }else c.fillStyle=background
 c.fillRect(0,0,w,h)
 const copies=printing&&source.height/source.width>2.4?2:1
 const inset=printing?36:54,safety=index===1?200:inset
 const r=Math.min((w-inset*(copies+1))/copies/source.width,(h-safety*2)/source.height)
 let bw=Math.round(source.width*r),bh=Math.round(source.height*r)
 for(let i=0;i<copies;i++){
 if(!printing){c.shadowColor='#09173552';c.shadowOffsetY=14;c.shadowBlur=48}
 let center=copies===2?w/2+(i===0?-1:1)*(bw+inset)/2:w/2
 c.drawImage(source,Math.round(center-bw/2),Math.round((h-bh)/2),bw,bh)
 }
 return cv
}
function exportPhoto(){
 const original=canvas(1)
 render(original,state,[3,5].includes(state.layout)?2400:state.layout===0?1800:1440)
 dialog('Unduh foto','<img id="export" alt="Pratinjau hasil"><div class="row"><select id="ratio" aria-label="Ukuran hasil"></select><select id="format" aria-label="Format file"><option>PNG</option><option>JPG</option></select></div><div class="row" id="bgChoice" hidden><label for="bgStyle">Latar</label><select id="bgStyle"><option value="auto">Senada bingkai</option><option value="blur">Warna foto</option><option value="#ffffff">Putih</option><option value="#142035">Navy</option></select></div><div id="resolution" class="meta"></div><button id="download" class="primary" disabled>'+icon('download')+'Simpan ke perangkat</button>')
 const img=$('export'),btn=$('download'),fmt=$('format'),ratio=$('ratio'),bg=$('bgStyle'),tools=extraExport(img)
 postFormats.forEach(([n],i)=>ratio.add(new Option(n,i)))
 let url,serial=0
 function encode(){
 const index=+ratio.value,ticket=++serial
 btn.disabled=true;tools(null);$('bgChoice').hidden=!index||index===4
 const output=postCanvas(original,index,bg.value)
 $('resolution').textContent=output.width+' × '+output.height+' px'+(index===4&&original.height/original.width>2.4?' · 2 strip per lembar':'')
 output.toBlob(blob=>{
 if(!img.isConnected||ticket!==serial)return
 if(!blob){$('resolution').textContent='Gagal menyimpan. Coba format lain.';return}
 if(url)URL.revokeObjectURL(url)
 img.src=url=URL.createObjectURL(blob);btn.disabled=false;tools(blob)
 },fmt.value==='PNG'?'image/png':'image/jpeg',.96)
 }
 fmt.onchange=ratio.onchange=bg.onchange=encode;encode()
 btn.onclick=()=>{let a=document.createElement('a');a.href=url;a.download='Kedipita-'+postFormats[+ratio.value][0].split(' ')[0]+'-'+Date.now()+'.'+fmt.value.toLowerCase();document.body.append(a);a.click();a.remove();studioStats('download',fmt.value==='PNG'?'PNG':'JPG')}
 modal.addEventListener('close',()=>{if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)},{once:true})
}

// Local drafts are opt-in. Images stay in IndexedDB and are never serialized into template links.
let currentDraft=null
function draftDB(){
 return new Promise((ok,fail)=>{
  const request=indexedDB.open('kedipita-local',1)
  request.onupgradeneeded=()=>{request.result.createObjectStore('sessions',{keyPath:'id'});request.result.createObjectStore('titles',{keyPath:'id'})}
  request.onsuccess=()=>ok(request.result)
  request.onerror=()=>fail(request.error)
  request.onblocked=()=>fail(Error('Draf diblokir'))
 })
}
async function draftStore(op,id,entry){
 const db=await draftDB()
 try{return await new Promise((ok,fail)=>{
 const write=op==='put'||op==='delete'
 const tx=db.transaction(['sessions','titles'],write?'readwrite':'readonly')
 const titles=tx.objectStore('titles'),sessions=tx.objectStore('sessions')
 let result
 tx.oncomplete=()=>ok(result?.result)
 tx.onabort=()=>fail(tx.error)
 if(op==='list')result=titles.getAll()
 if(op==='read')result=sessions.get(id)
 if(op==='delete'){sessions.delete(id);titles.delete(id)}
 if(op==='put'){sessions.put(entry);titles.put(entry.info)}
 })}finally{db.close()}
}
async function packPhotos(list){
 if(!list)return null
 const out=[]
 for(const p of list){
 const {img,...settings}=p
 const blob=img?await new Promise((ok,fail)=>img.toBlob(b=>b?ok(b):fail(Error()),'image/png')):null
 out.push({...settings,blob})
 }
 return out
}
async function unpackPhotos(list){
 if(!list)return null
 const out=[]
 for(const p of list){
 const {blob,...settings}=p
 let img=null
 if(blob){
 let url=URL.createObjectURL(blob)
 try{const image=new Image();image.src=url;await image.decode();img=photoCanvas(image)}
 finally{URL.revokeObjectURL(url)}
 }
 out.push({...settings,img})
 }
 return out
}
function draftSaveForm(existing){
 dialog(existing?'Perbarui draf':'Simpan draf','<p class="sub">Draf memuat foto, rekaman, dan hasil edit sesi ini. Orang lain yang memakai profil browser ini juga bisa membukanya.</p><input type="text" maxlength="48" id="draftName" aria-label="Nama draf" placeholder="Nama draf"><div class="draftStatus" id="draftStatus" role="status"></div><div class="row" id="saveDraftControls"></div>')
 let field=$('draftName'),status=$('draftStatus')
 field.value=existing?.name||state.text.trim()||frames[state.frame][0]
 field.focus();field.select()
 const save=button(existing?'Perbarui':'Simpan',async()=>{
 if(!field.value.trim()){field.focus();return}
 save.disabled=true;status.textContent='Menyimpan di browser ini…'
 let id=existing?.id||crypto.randomUUID?.()||String(Date.now()),snapshot=clone(state)
 try{
 const info={id,name:field.value.trim(),modified:Date.now(),mode:snapshot.mode}
 const media=snapshot.items.map((p,idx)=>({...p,idx})).filter(p=>p.id==='photoSticker')
 const entry={id,info,privateMedia:await packPhotos(media),background:snapshot.background?await packPhotos([{img:snapshot.background}]):null,design:designData(snapshot),photo:await packPhotos(snapshot.photo),clip:await packPhotos(snapshot.clip),stamp:snapshot.stamp,user:snapshot.user,speed}
 if(!status.isConnected||!modal.open)return
 await draftStore('put',id,entry);studioStats('feature','draft')
 if(status.isConnected){currentDraft=id;modal.close();notify('Draf tersimpan di perangkat ini.')}
 }catch{status.textContent='Gagal menyimpan. Cek ruang penyimpanan dan izin browser.';save.disabled=false}
 },'draft','primary wide')
 $('saveDraftControls').append(button('Kembali',draftMenu),save)
}
async function draftMenu(){
 dialog('Draf di perangkat ini','<p class="sub">Simpan sesi lengkap untuk diedit lagi di browser yang sama. Menghapus data situs akan menghapus draf juga.</p><button id="saveDraft" class="primary">'+icon('plus')+'Simpan draf baru</button><div id="draftList" class="draftList"><p>Memuat…</p></div>')
 const list=$('draftList');$('saveDraft').onclick=()=>draftSaveForm()
 try{
 let entries=await draftStore('list')
 if(!list.isConnected)return
 list.replaceChildren()
 if(!entries.length)list.textContent='Belum ada draf tersimpan.'
 entries.sort((a,b)=>b.modified-a.modified)
 entries.forEach(info=>{
 let item=document.createElement('div');item.className='draftItem'
 const title=document.createElement('strong');title.textContent=info.name
 let note=document.createElement('p');note.textContent=modes[info.mode]+' · '+new Date(info.modified).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})
 let actions=document.createElement('div');actions.className='row'
 const open=button('Lanjutkan',async()=>{
 try{
 list.inert=true;note.textContent='Membuka…'
 const d=await draftStore('read',info.id)
 const restored={...parseDesign(d.design),photo:await unpackPhotos(d.photo),clip:await unpackPhotos(d.clip),stamp:d.stamp,user:d.user}
 if(d.background)restored.background=(await unpackPhotos(d.background))[0].img
 for(const p of await unpackPhotos(d.privateMedia)||[])restored.items.splice(p.idx,0,p)
 if(!list.isConnected||!modal.open)return
 currentDraft=d.id;speed=d.speed||1;$('rate').value=String(speed);phase=0;playing=true
 commit(()=>{state=restored;slot=chosen=-1;page=Math.floor(state.frame/6);tab='Bingkai';zoomTo(1)})
 modal.close();notify('Draf dibuka.');reveal()
 }catch{note.textContent='Draf tidak bisa dibuka.';list.inert=false}
 },null,'choice wide')
 const del=button('',()=>{
 dialog('Hapus draf?','<p id="draftToDelete"></p><div class="row" id="askDelete"></div>')
 $('draftToDelete').textContent='Draf “'+info.name+'” beserta salinan foto dan rekamannya akan dihapus dari browser ini.'
 $('askDelete').append(button('Batal',draftMenu),button('Hapus',async()=>{
 try{await draftStore('delete',info.id);if(currentDraft===info.id)currentDraft=null;draftMenu()}catch{$('draftToDelete').textContent='Gagal menghapus draf.'}
 },null,'danger wide'))
 },'trash','dangerText')
 del.ariaLabel='Hapus draf '+info.name
 actions.append(open);if(currentDraft===info.id)actions.append(button('Perbarui',()=>draftSaveForm(info)));actions.append(del)
 item.append(title,note,actions);list.append(item)
 })
 }catch{list.textContent='Penyimpanan lokal tidak tersedia. Gunakan browser biasa dan aktifkan data situs.';$('saveDraft').disabled=true}
}
$('drafts').onclick=draftMenu
