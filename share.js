// Rebuild from the same allowlisted data that the recipient will open. Never
// sample the editor canvas or pass camera, cutouts, clip buffers or draft data.
const cardHost='https://kedipita-preview.workspace-te-8871.chatgpt.site'
const cardStore='kedipita.publicCards.v1'
const cardPattern=/^[a-f0-9]{32}$/
function makeCard(s){
 const paint=s.mode?{...s,layout:0}:s
 const frame=canvas(560)
 render(frame,paint,560)
 const card=canvas(1200,630),c=card.getContext('2d'),back=canvas(400,210)
 landscape(back.getContext('2d'),400,210,contrast(s.color)==='#241e33'?0:2)
 c.imageSmoothingEnabled=false;c.drawImage(back,0,0,1200,630)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 const shade=c.createLinearGradient(0,0,1200,0)
 shade.addColorStop(0,'#211639dc');shade.addColorStop(.58,'#23163e61');shade.addColorStop(1,'#28143817')
 c.fillStyle=shade;c.fillRect(0,0,1200,630)
 c.textBaseline='middle';c.fillStyle='#fff5de';c.font='700 51px F4'
 c.fillText('Kedipita',78,104)
 sticker(c,'pxLife',321,103,48)
 const title=s.text.trim()||frames[s.frame][0]
 if(paperOf(s)&&s.cutout)paperType(c,title,380,281,600,106,paperOf(s),s.frame-paperStart+s.mix,s.ink)
 else if(s.letter)letterLine(c,s,s.text.trim()?s.text:title,380,281,604,115,'#fff9e9')
 else drawLetters(c,title,380,281,615,110,s.font,'#fff6ef',true)
 const g=geometry(paint.layout,paint)
 c.textAlign='left';c.font='700 40px DM';c.fillStyle='#fff9f0'
 c.fillText(frames[s.frame][0],80,418,610)
 c.font='700 31px DM';c.fillStyle='#f8ddff'
 c.fillText([modes[s.mode],g.cells.length+' foto',s.music?'Kartu musik':''].filter(Boolean).join('   ·   '),82,478,610)
 const scale=Math.min(420/frame.width,524/frame.height),w=scale*frame.width,h=scale*frame.height
 pasteAt(c,938,316,4,()=>{
 c.shadowColor='#1b103d99';c.shadowBlur=18;c.shadowOffsetY=11;c.fillStyle='#fff7ed'
 c.fillRect(-w/2-10,-h/2-10,w+20,h+20)
 c.shadowColor='transparent'
 c.drawImage(frame,-w/2,-h/2,w,h)
 pasteAt(c,0,-h/2,-9,()=>ripped(c,-61,-16,122,32,'#ffe699da',9,5))
 })
 return card
}
function shareSnapshot(){
 const s=parseDesign(designData(state))
 const code=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(designData(s))))).replaceAll('+','-').replaceAll('/','_')
 if(code.length>65536)throw Error('Desain terlalu besar untuk link.')
 return {s,code}
}
function readCards(){
 try{
 const items=JSON.parse(localStorage.getItem(cardStore)||'[]')
 return items.filter(a=>cardPattern.test(a.id)&&cardPattern.test(a.token))
 }catch{return []}
}
function saveCards(list){
 try{localStorage.setItem(cardStore,JSON.stringify(list));return true}catch{return false}
}
async function cardPost(path,body){
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),20000)
 try{
 const res=await fetch(cardHost+'/'+path,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
 headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),signal:abort.signal})
 if(!res.ok)throw Error(String(res.status))
 return await res.json()
 }finally{clearTimeout(timeout)}
}
const cardUrl=id=>cardHost+'/d/'+id
function linkActions(target,url,title){
 const field=document.createElement('input')
 field.type='text';field.readOnly=true;field.value=url;field.id='shareUrl';field.ariaLabel='Link desain'
 field.onclick=()=>field.select()
 const copy=button('Salin link desain',async()=>{
 try{await navigator.clipboard.writeText(url);studioStats('feature','copy');copy.textContent='Link disalin'}
 catch{field.focus();field.select();copy.textContent='Pilih Salin di perangkatmu'}
 },'copy','primary wide')
 copy.id='copyLink';target.append(field,copy)
 if(navigator.share)target.append(button('Bagikan lewat aplikasi',async()=>{
 try{await navigator.share({title,url});studioStats('feature','send')}catch(e){if(e.name!=='AbortError')copy.textContent='Salin link untuk dibagikan'}
 },'share'))
}
function manageCard(item){
 dialog('Link desain','<section class="shareBox"><img class="shareCard" alt="Kartu desain publik"><div class="cardLinks"></div><p class="sub">Menonaktifkan link menghentikan akses baru. Salinan atau preview yang sudah tersimpan di aplikasi chat bisa tetap terlihat.</p><div class="row" id="closeCard"></div></section>')
 $('body').querySelector('img').src=cardHost+'/i/'+item.id+'.jpg'
 linkActions($('body').querySelector('.cardLinks'),cardUrl(item.id),item.title)
 const row=$('closeCard')
 const remove=button('Nonaktifkan link',()=>{
 row.replaceChildren(button('Batal',()=>manageCard(item)),button('Ya, nonaktifkan',async e=>{
 const b=e.currentTarget;b.disabled=true
 try{
 await cardPost('remove',{id:item.id,token:item.token})
 saveCards(readCards().filter(x=>x.id!==item.id))
 if(row.isConnected){modal.close();notify('Link desain dinonaktifkan.')}
 }catch{b.disabled=false;b.textContent='Coba nonaktifkan lagi'}
 },null,'danger wide'))
 },'trash','dangerText')
 row.append(button('Daftar link',cardList,null,'link'),remove)
}
function cardList(){
 dialog('Link di perangkat ini','<p>Ketuk desain untuk menyalin atau menonaktifkan link publiknya.</p><div class="cardList"></div>')
 const box=$('body').querySelector('.cardList')
 for(const a of readCards()){
 const b=button(a.title,()=>manageCard(a),null,'savedUse publicItem')
 const thumb=new Image();thumb.src=cardHost+'/i/'+a.id+'.jpg';thumb.alt='';thumb.loading='lazy';b.prepend(thumb);box.append(b)
 }
 $('body').append(button('Kembali',shareDesign))
}
async function shareDesign(){
 let snapshot
 try{snapshot=shareSnapshot()}catch{return notify('Desain tidak bisa dibagikan. Simpan ke Koleksi dulu.')}
 const {s,code}=snapshot
 const title=s.text.trim()||frames[s.frame][0]
 dialog('Bagikan desain','<section class="shareBox"><div class="cardView">Menyiapkan preview…</div><p class="cardNote">Siapa pun yang punya link bisa lihat desain, teks, dan stikermu. Foto, stiker pribadi, latar upload, dan rekaman tetap di perangkat ini.</p><div class="cardLinks"></div><small role="status" class="cardStatus"></small><div class="cardOptions"></div></section>')
 const box=$('body').querySelector('.shareBox'),view=box.querySelector('.cardView'),actions=box.querySelector('.cardLinks'),status=box.querySelector('.cardStatus'),opts=box.querySelector('.cardOptions')
 const local=button('Link tanpa preview khusus',()=>{
 actions.replaceChildren();linkActions(actions,location.origin+location.pathname+'?v=13#d='+code,title)
 status.textContent='Desain disimpan di link. Aplikasi chat bisa menampilkan sampul umum Kedipita.'
 local.remove()
 },null,'link')
 opts.append(local)
 if(readCards().length)opts.append(button('Kelola link',cardList,null,'link'))
 try{
 await studioAssets
 if(!box.isConnected)return
 const card=makeCard(s);card.ariaLabel='Preview desain tanpa foto';view.replaceChildren(card)
 const jpeg=card.toDataURL('image/jpeg',.89).split(',')[1]
 const save=button('Unduh kartu',()=>{
 const a=document.createElement('a');a.href='data:image/jpeg;base64,'+jpeg;a.download='Kedipita-preview.jpg';a.click()
 },null,'link')
 opts.append(save)
 if(!local.isConnected)return
 const create=button('Buat link dengan preview',async()=>{
 create.disabled=true;local.disabled=true;create.textContent='Membuat link…'
 status.textContent='Menyimpan kartu desain tanpa foto.'
 try{
 const result=await cardPost('create',{code,image:jpeg})
 if(!cardPattern.test(result.id)||!cardPattern.test(result.token))throw Error()
 const item={id:result.id,token:result.token,title}
 const kept=saveCards([item,...readCards()])
 if(!box.isConnected)return
 actions.replaceChildren();linkActions(actions,cardUrl(item.id),title)
 status.textContent=kept?'Link siap. Kelola link di browser ini untuk menonaktifkannya.':'Simpan link sekarang. Riwayat link tidak tersedia di browser ini.'
 local.remove()
 opts.replaceChildren(button('Kelola link ini',()=>manageCard(item),null,'link'),save)
 }catch(e){
 create.disabled=false;local.disabled=false;create.textContent='Coba buat link lagi'
 status.textContent=e.message==='429'?'Terlalu banyak link. Coba lagi sebentar.':'Preview belum tersimpan. Cek internet atau pilih link tanpa preview khusus.'
 }
 },'share','primary wide')
 actions.append(create)
 }catch{view.textContent='Kartu belum bisa dimuat. Gunakan link tanpa preview khusus.'}
}
