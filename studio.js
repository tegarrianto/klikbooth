const motifs={plain:'Polos',dots:'Polkadot',check:'Kotak',heart:'Hati',star:'Bintang',film:'Film',lines:'Garis',waves:'Ombak',cloud:'Awan',cherry:'Ceri',confetti:'Konfeti',stitch:'Jahitan',bubble:'Gelembung',retro:'Retro'}
Object.assign(motifs,extraPatterns)
const collectionKey='klikbooth.designs.v2'
const button=(label,action,symbol,cls='choice wide')=>{
 const b=document.createElement('button');b.className=cls;b.type='button'
 if(symbol)b.innerHTML=icon(symbol)
 b.append(document.createTextNode(label));b.onclick=action;return b
}
function designPanel(){
 panel.innerHTML='<div class="row"><h3>Desain bingkai</h3><button class="link" id="shuffle">'+icon('shuffle')+'Acak</button></div><div class="row" id="studioActions"></div><div class="row"><label for="pattern">Motif</label><select id="pattern"></select></div><div class="row"><label class="row">Warna dasar<input type="color" id="base"></label><label class="row"><input type="checkbox" id="gradient">Gradasi</label><input type="color" id="end" aria-label="Warna gradasi"></div>'
 panel.prepend(mixButton())
 $('studioActions').append(button('Dari nol',()=>commit(()=>{
  let s=initial();Object.assign(s,{photo:state.photo,user:state.user,layout:state.layout,mode:state.mode,clip:state.clip});chooseFrame(s,8);s.text='';s.custom=true;page=1;state=s;chosen=-1
 }), 'plus'),button('Simpan',saveDesign,'bookmark','primary small wide'),button('Bagikan',shareDesign,'share'))
 $('shuffle').onclick=()=>commit(()=>{
  let k=(state.frame+1+Math.floor(Math.random()*(frames.length-1)))%frames.length
  chooseFrame(state,k);page=Math.floor(k/6)
 })
 for(let [k,label] of Object.entries(motifs))$('pattern').add(new Option(label,k))
 $('pattern').value=state.pattern||frames[state.frame][4]||'plain'
 $('pattern').onchange=e=>commit(()=>state.pattern=e.target.value)
 $('gradient').checked=!!state.end;$('end').disabled=!state.end
 $('gradient').onchange=e=>commit(()=>state.end=e.target.checked?'#ffafca':'')
 colorField('base',state,'color');colorField('end',state,'end')
 slider('Lebar tepi',geom().p,0,130,'',v=>{state.padding=v;fit()})
 if(count()>1&&!state.mode)slider('Jarak foto',state.gap??(zineOf(state)?30:layouts[state.layout][0]===2?26:40),0,90,'',v=>{state.gap=v;fit()})
 const sr=document.createElement('label');sr.className='row';sr.textContent='Bentuk foto';let sel=document.createElement('select');sel.className='shape'
 for(let [k,v] of Object.entries(shapes))sel.add(new Option(v,k));sel.value=state.shape;sel.onchange=()=>commit(()=>state.shape=sel.value);sr.append(sel);panel.append(sr)
 if(state.shape==='square')slider('Lengkungan sudut',state.radius??([2,8,11,17].includes(state.frame)?0:10),0,220,'',v=>state.radius=v)
 if(frames[state.frame][3])toggle('Hiasan bawaan',state.decor,v=>state.decor=v)
 toggle('Tanggal hari ini',!!state.stamp,v=>state.stamp=v?dateStamp():'')
 panel.append(button('Buka koleksi desain',library,'bookmark'))
}
function colorField(id,obj,key){
 let el=$(id),started=false;el.value=obj[key]||'#ffafca'
 el.oninput=()=>{if(!started)record();started=true;obj[key]=el.value;draw()}
 el.onchange=()=>{if(!started)record();obj[key]=el.value;started=false;draw()}
}
function dateStamp(){return new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}
function toggle(label,checked,action){
 let row=document.createElement('label');row.className='row';row.textContent=label
 let el=document.createElement('input');el.type='checkbox';el.checked=checked;el.onchange=()=>commit(()=>action(el.checked))
 row.append(el);panel.append(row)
}
function labelHeight(p){return p.id==='label'?Math.max(38,Math.min(p.w*.51,1.9*p.w/Math.max(1,p.value.length))):p.w}
function hitObject(p,dx,dy){
 let a=p.angle*Math.PI/180,x=dx*Math.cos(a)+dy*Math.sin(a),y=dy*Math.cos(a)-dx*Math.sin(a)
 return Math.abs(x)<p.w*.54&&Math.abs(y)<labelHeight(p)*.6
}
function paintLabel(c,p,y){
 c.save();c.translate(p.x,y);c.rotate(p.angle*Math.PI/180)
 let size=labelHeight(p)*.9;c.font='700 '+size+'px '+fonts[p.font];c.textAlign='center';c.textBaseline='middle'
 c.fillStyle=p.color;c.lineWidth=size*.08;c.lineJoin='round'
 letterLine(c,p,p.value,0,0,p.w,size,p.color,p.outline);c.restore()
}
function room(){if(state.items.length<32)return true;notify('Maksimal 32 stiker dan teks per desain.');return false}
function freeLabelButton(){
 panel.append(button('Tambah teks bebas',()=>{
  if(!room())return
  commit(()=>{tab='Stiker';chosen=state.items.push({id:'label',value:'Halo!',color:'#ffffff',outline:true,font:state.font,letter:state.letter||0,pieces:state.letter===4?makeStrip(glyphs('Halo!')):undefined,x:500,y:.45,w:380,angle:-8})-1})
  $('labelText').focus();$('labelText').select()
 },'plus'))
}
function layerTools(p){
 if(p.id==='label'){
 panel.insertAdjacentHTML('beforeend','<input type="text" id="labelText" maxlength="36" aria-label="Teks bebas" placeholder="Tulis di sini"><div class="row"><h3>Jenis huruf · '+fonts.length+'</h3><input type="color" id="layerInk" aria-label="Warna teks bebas"></div>')
 let el=$('labelText');el.value=p.value;let typing=false
 el.oninput=()=>{if(!typing)record();typing=true;if(p.pieces)reflowStrip(p,p.value,el.value);p.value=el.value;draw()};el.onblur=()=>typing=false
 fontGrid(panel,p.font,i=>commit(()=>p.font=i))
 $('layerInk').hidden=p.letter===4; colorField('layerInk',p,'color');toggle('Garis luar',p.outline,v=>p.outline=v)
 }
 let row=document.createElement('div');row.className='row'
 row.append(button('Gandakan',()=>{if(room())commit(()=>{chosen=state.items.push({...p,x:p.x>850?p.x-70:p.x+70,y:p.y>.8?p.y-.06:p.y+.06})-1})},'copy'))
 if(state.items.length>1){
 const atTop=chosen===state.items.length-1
 row.append(button(atTop?'Ke belakang':'Ke depan',()=>commit(()=>{state.items.splice(chosen,1);if(atTop){state.items.unshift(p);chosen=0}else chosen=state.items.push(p)-1})))
 }
 panel.append(row)
}
function swapPanel(){
 if(count()<2)return
 const select=document.createElement('select');select.ariaLabel='Tukar posisi foto'
 select.add(new Option('Tukar posisi dengan…',''))
 for(let i=0;i<count();i++)if(i!==slot)select.add(new Option('Foto '+(i+1),i))
 select.onchange=()=>{if(select.value!=='')commit(()=>{let j=+select.value;[state.photo[slot],state.photo[j]]=[state.photo[j],state.photo[slot]];slot=j})}
 panel.append(select)
}
// Project designs deliberately omit image buffers, camera metadata and crop history.
function designData(s){
 let {mode,beauty,shape,layout,frame,color,end,pattern,padding,gap,radius,decor,text,custom,ink,font,size,stamp,filter,light,items}=s
 return {pieces:packStrip(s.pieces),letter:s.letter,mixBits:s.mixBits,remixPlan:s.remixPlan,zTag:s.zTag,music:s.music,songEdited:s.songEdited,songTitle:s.songTitle,songArtist:s.songArtist,lyrics:s.lyrics,songStyle:s.songStyle,year:s.year,note:s.note,noteEdited:s.noteEdited,mix:s.mix,cutout:s.cutout,mode,beauty,shape,layout,frame,color,end,pattern,padding,gap,radius,decor,text,custom,ink,font,size,stamp:!!stamp,filter,light,items:items.map(p=>({...p,pieces:packStrip(p.pieces),x:Math.round(p.x),y:+p.y.toFixed(5)}))}
}
function parseDesign(d){
 if(!d||!Number.isInteger(d.frame)||!frames[d.frame]||!Array.isArray(d.items)||d.items.length>32)throw Error()
 const n=(x,lo,hi,def=lo)=>Number.isFinite(x)?clamp(Math.round(x),hi,lo):def
 const hex=(x,def='')=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x)?x:def
 const text=(x,limit)=>typeof x==='string'?x.slice(0,limit):''
 const s=initial();chooseFrame(s,d.frame)
 Object.assign(s,{mode:n(d.mode,0,2),beauty:n(d.beauty,0,100),shape:typeof d.shape==="string"&&Object.hasOwn(shapes,d.shape)?d.shape:s.shape,layout:n(d.layout,0,layouts.length-1,3),color:hex(d.color,s.color),end:hex(d.end),pattern:typeof d.pattern==='string'&&Object.hasOwn(motifs,d.pattern)?d.pattern:'',padding:n(d.padding,0,130,null),gap:n(d.gap,0,90,null),radius:n(d.radius,0,220,null),decor:!!d.decor,text:text(d.text,50),custom:!!d.custom,ink:hex(d.ink),font:n(d.font,0,fonts.length-1),size:n(d.size,30,115,92),stamp:d.stamp?dateStamp():'',filter:n(d.filter,0,8),light:n(d.light,-55,55,0)})
 s.letter=n(d.letter,0,4);s.pieces=readStrip(d.pieces,s.text,s.letter)
 s.mixBits=n(d.mixBits,0,15)
 if(Number.isInteger(d.remixPlan)&&spreads[d.remixPlan])s.remixPlan=d.remixPlan
 if(typeof d.zTag==='string'&&zineOf(s))s.zTag=text(d.zTag,25)
 if(typeof d.music==='boolean')Object.assign(s,{music:d.music,songEdited:!!d.songEdited,songTitle:text(d.songTitle,55),songArtist:text(d.songArtist,46),lyrics:text(d.lyrics,105),songStyle:n(d.songStyle,0,2)})
 if(typeof d.note==='string')s.note=text(d.note,26)
 if(typeof d.year==='string')s.year=text(d.year,6)
 if(typeof d.cutout==='boolean')s.cutout=d.cutout
 if(s.letter===4)s.cutout=false
 s.noteEdited=!!d.noteEdited;s.mix=n(d.mix,0,71)
 s.items=d.items.map(p=>{
  if(typeof p.id!=='string'||(p.id!=='label'&&!Object.hasOwn(stickers,p.id)))throw Error()
  const out={id:p.id,x:n(p.x,0,1000),y:Number.isFinite(p.y)?clamp(p.y,1,0):.5,w:n(p.w,50,990),angle:n(p.angle,-180,180,0)}
  if(p.id==='label')Object.assign(out,{value:text(p.value,36),letter:n(p.letter,0,4),pieces:readStrip(p.pieces,text(p.value,36),p.letter),outline:!!p.outline,color:hex(p.color,'#ffffff'),font:n(p.font,0,fonts.length-1)})
  return out
 })
 return s
}
function applyDesign(s){
 state={...s,photo:state.photo,user:state.user,clip:state.clip};page=Math.floor(state.frame/6);chosen=slot=-1;tab='Desain';zoomTo(1)
}
function clearLink(){if(location.hash.startsWith('#d='))history.replaceState(null,'',location.pathname+location.search)}
function openLinkedDesign(){
 if(!location.hash.startsWith('#d='))return
 try{
 let encoded=location.hash.slice(3);if(encoded.length>65536)throw Error()
 let bytes=Uint8Array.from(atob(encoded.replaceAll('-','+').replaceAll('_','/')),a=>a.charCodeAt(0))
 let s=parseDesign(JSON.parse(new TextDecoder().decode(bytes)))
 record();applyDesign(s);notify('Desain dibuka. Tambahkan foto kamu sendiri.')
 }catch{notify('Link desain tidak valid.')}finally{clearLink()}
}
window.addEventListener('hashchange',()=>{openLinkedDesign();refresh()})
function shareDesign(){
 let bytes=new TextEncoder().encode(JSON.stringify(designData(state)))
 let code=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_')
 if(code.length>65536)return notify('Terlalu banyak elemen untuk link. Simpan ke koleksi dulu.')
 const url=location.origin+location.pathname+'?v=10#d='+code
 dialog('Bagikan desain','<p>Link berisi desain, teks dan stiker. Foto kamu tetap di perangkat ini.</p><input type="text" readonly id="shareUrl" aria-label="Link desain"><button id="copyLink" class="primary">'+icon('copy')+'Salin link desain</button>')
 $('shareUrl').value=url;$('shareUrl').onclick=e=>e.target.select()
 $('copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('copyLink').textContent='Link disalin'}catch{$('shareUrl').select();$('copyLink').textContent='Pilih Salin di perangkatmu'}}
 if(navigator.share)$('body').append(button('Bagikan lewat aplikasi',async()=>{try{await navigator.share({title:'Desain Kedipita',url})}catch{}},'share'))
}
function listSaved(){
 try{let a=JSON.parse(localStorage.getItem(collectionKey)||'[]');return Array.isArray(a)?a:[]}catch{return []}
}
function saveDesign(){
 dialog('Simpan desain','<p>Template tersimpan di browser ini tanpa foto. Kamu bisa menggunakannya lagi lewat Koleksi.</p><input id="designName" type="text" maxlength="44" aria-label="Nama desain"><button class="primary" id="storeDesign">'+icon('bookmark')+'Simpan ke koleksi</button>')
 let name=$('designName');name.value=state.text.trim()||frames[state.frame][0];name.focus();name.select()
 $('storeDesign').onclick=()=>{
 let items=listSaved()
 if(!name.value.trim()){name.focus();return}
 items.unshift({name:name.value.trim(),data:designData(state)})
 try{localStorage.setItem(collectionKey,JSON.stringify(items));modal.close();notify('Desain tersimpan di Koleksi.')}catch{$('body').querySelector('p').textContent='Penyimpanan browser tidak tersedia. Bagikan link untuk menyimpan desain.'}
 }
 name.onkeydown=e=>{if(e.key==='Enter')$('storeDesign').click()}
}
function library(){
 let all=listSaved()
 dialog('Koleksi desain','<div class="row" id="libBtns"></div><p>'+(all.length?'Pilih desain untuk menerapkannya ke fotomu.':'Koleksi masih kosong. Simpan desain favoritmu di browser ini untuk dipakai lagi.')+'</p>')
 $('libBtns').append(button('Simpan desain',saveDesign,'bookmark','primary wide small'),button('Bagikan desain',shareDesign,'share'))
 all.forEach((entry,i)=>{
 let s;try{s=parseDesign(entry.data)}catch{return}
 let row=document.createElement('div');row.className='row savedRow'
 let use=button(String(entry.name),()=>{commit(()=>applyDesign(s));modal.close();reveal()},null,'savedUse')
 let cv=canvas(150);render(cv,s.mode?{...s,layout:0}:s,150);use.prepend(cv)
 let del=button('',()=>{dialog('Hapus desain ini?','<p id="delName"></p><div class="row" id="deleteActions"></div>');$('delName').textContent=entry.name;$('deleteActions').append(button('Batal',library),button('Hapus',()=>{all.splice(i,1);localStorage.setItem(collectionKey,JSON.stringify(all));library()},null,'danger wide'))},'trash','dangerText small')
 del.ariaLabel='Hapus '+entry.name;row.append(use,del);$('body').append(row)
 })
}
$('library').onclick=library
function extraExport(img){
 let row=document.createElement('div');row.className='row'
 let file
 const send=button('Bagikan foto',async()=>{try{await navigator.share({files:[file],title:'Kedipita'})}catch(e){if(e.name!=='AbortError')send.textContent='Coba unduh foto'}},'share')
 const paper=button('Cetak',()=>window.print())
 row.append(paper,send);$('body').append(row)
 return blob=>{paper.disabled=!blob;send.hidden=true
 if(blob){file=new File([blob],blob.type==='image/png'?'Kedipita.png':'Kedipita.jpg',{type:blob.type})
 send.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))}
 }
}
