const $=id=>document.getElementById(id)
const paths={
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 18h4M12 6v8m-3-3 3 3 3-3',
 draft:'M3 6a2 2 0 0 1 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM9 13h6m-3-3v6',
 bookmark:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
 Desain:'M12 3a9 9 0 0 0 0 18c4 0-1-6 4-6h1c7 0 5-12-5-12ZM7 11v.1m3-4v.1m5 0v.1m3 4v.1',
 share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17h.01',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 camera:'M3 7h4l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9Q2 7 3 7ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 image:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM3 18l5-5 4 4 5-6 4 5M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 undo:'M9 5 3 11l6 6M4 11h10q7 0 7 7v1',redo:'M15 5l6 6-6 6M20 11H10q-7 0-7 7v1',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',minus:'M5 12h14',plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18 18 6',
 Bingkai:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM7 7h10v10H7Z',
 Stiker:'M21.5 11A9.5 9.5 0 1 0 11 21.5q2 0 4-2l4.5-4.5q2-2 2-4ZM14 20v-3q0-3 3-3h3M8 10v.6M14 9v.6M8.5 14q1.5 2 3 1',
 Teks:'M4 7V4h16v3M12 4v16M8 20h8',
 Filter:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',check:'m5 12 4 4 10-10',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',flip:'M12 3v18M8 5 2 18h6ZM16 5l6 13h-6Z',switch:'M20 3v6h-6M4 21v-6h6M20 9A9 9 0 0 0 4 8M4 15a9 9 0 0 0 16 1'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('i').forEach(e=>e.innerHTML=icon(e.dataset.i))
const print=$('print'),panel=$('panel'),modal=$('modal'),view=$('viewport')
const fonts=['Caveat','DM','Georgia','monospace',...Array.from({length:15},(_,i)=>'F'+(4+i)),'Fredoka',...newFaces.map((_,i)=>'F'+(i+20))],filters=['Normal','Hitam putih','Hangat','Vintage','Dingin','Rose','Film','Pudar','Kontras']
const blank=()=>({img:null,z:1,x:0,y:0,flip:false,rot:0})
const initial=()=>({mode:0,clip:null,beauty:0,shape:"square",padding:null,gap:null,radius:null,pattern:'',end:'',stamp:'',layout:3,frame:0,color:frames[0][1],decor:true,text:frames[0][2],custom:false,ink:'',font:0,size:92,filter:0,light:0,photo:Array.from({length:6},blank),user:false,items:[]})
const entryFrame=new Map([['scrapbook',paperStart],['diary',102],['poster',108],['pixel',114],['desktop',120],['musik',126],['8bit',132],['kolase',138],['zine',144],['pos',150],['piknik',156],['gemas',162],['mimpi',168],['memoryverse',174],['retro',174],['love',180],['coffee',186],['surat',192],['dunia',198],['city',204],['dump',210],['denim',216],['digicam',222],['receipt',228],['garden',230]]).get(new URLSearchParams(location.search).get('koleksi'))??174
function startState(){let s=initial();chooseFrame(s,entryFrame,true);return s}
let state=startState(),tab='Bingkai',page=Math.floor(entryFrame/6),chosen=-1,slot=-1,zoom=1,pan={x:0,y:0},drag=null,before=[],after=[],messageTimer
const clone=s=>({...s,mv:s.mv?structuredClone(s.mv):undefined,photo:s.photo.map(p=>({...p})),items:s.items.map(p=>({...p}))})
function record(){before.push(clone(state));if(before.length>24)before.shift();after=[];let reels=new Set([state.clip]);let used=new Set(state.photo.map(p=>p.img).filter(Boolean));for(let k=before.length-1;k>=0;k--){before[k].photo.forEach(p=>{if(p.img)used.add(p.img)});reels.add(before[k].clip);if(used.size>12||reels.size>3){before.splice(0,k+1);break}}}
function commit(fn){record();fn();refresh()}
function historyMove(a,b){if(!a.length)return;b.push(clone(state));state=a.pop();slot=chosen=-1;page=Math.floor(state.frame/6);refresh()}
$('undo').onclick=()=>historyMove(before,after)
$('redo').onclick=()=>historyMove(after,before)
function notify(message){$('toast').textContent=message;$('toast').className='show';clearTimeout(messageTimer);messageTimer=setTimeout(()=>$('toast').className='',3000)}
function canvas(w,h=w){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
const geom=()=>geometry(state.mode?0:state.layout,state)
const count=()=>geometry(state.layout,state).cells.length
const src=(s,i)=>s.photo[i]?.img
let filtered=new WeakMap()
const reduced=new WeakMap()
function previewImage(im){
 if(!im||Math.max(im.width,im.height)<=960)return im
 if(reduced.has(im))return reduced.get(im)
 let scale=960/Math.max(im.width,im.height),mini=canvas(Math.max(1,Math.round(im.width*scale)),Math.max(1,Math.round(im.height*scale)))
 mini.getContext('2d').drawImage(im,0,0,mini.width,mini.height);reduced.set(im,mini);return mini
}
function processPhoto(img,f,l,beauty=0){
 if(!f&&!l&&!beauty)return img
 let key=f+'-'+l+'-'+beauty,cache=filtered.get(img)
 if(cache?.key===key)return cache.el
 let el=canvas(img.width,img.height),c=el.getContext('2d')
 c.drawImage(img,0,0);if(beauty)skinLight(c,el,beauty);let pix=c.getImageData(0,0,el.width,el.height),d=pix.data
 for(let i=0;i<d.length;i+=4){
  let r=d[i],g=d[i+1],b=d[i+2],v=.3*r+.59*g+.11*b
  switch(f){
   case 1:r=g=b=v;break
   case 2:r=r*1.08+8;g=g*1.02+3;b*=.88;break
   case 3:r=r*.58+v*.44+20;g=g*.5+v*.43+15;b=b*.42+v*.35+15;break
   case 4:r*=.87;g=g*1.02+3;b=b*1.06+10;break
   case 5:r=r*1.03+21;g=g*.92+7;b=b*.94+18;break
   case 6:r=r*1.16-15;g=g*1.1-8;b=b*.89+11;break
   case 7:r=r*.76+42;g=g*.76+42;b=b*.76+42;break
   case 8:r=r*1.3-37;g=g*1.3-37;b=b*1.3-37
  }
  d[i]=r+l;d[i+1]=g+l;d[i+2]=b+l
 }
 c.putImageData(pix,0,0);filtered.set(img,{key,el});return el
}
function paintCell(c,img,p,{x,y,w},radius,shape,mini=false){
 c.save();cellPath(c,x,y,w,radius,shape)
 if(img){
 let a=p.rot%180!==0,scale=Math.max(w/img.width,w/img.height)*p.z
 let h=img.height*scale,b=img.width*scale
 let dx=((a?h:b)-w)*.5*p.x,dy=((a?b:h)-w)*.5*p.y
 c.translate(x+w/2+dx,y+w/2+dy);c.scale(p.flip?-1:1,1);c.rotate(p.rot*Math.PI/180);c.drawImage(img,-b/2,-h/2,b,h)
 }else emptyCell(c,x,y,w,mini)
 c.restore()
}
function render(el,s,width,editing=false){
 let g=geometry(s.layout,s),h=Math.round(width*g.height/1000)
 if(el.width!==width||el.height!==h){el.width=width;el.height=h}
 let c=el.getContext('2d');c.setTransform(width/1000,0,0,h/g.height,0,0);c.imageSmoothingQuality='high'
 const full=g;g={...full,height:full.contentH}
 if(s.mv)mvBackdrop(c,s,g);else if(zineOf(s))renderZine(c,s,g,editing);else{
 backdrop(c,s,g)
 const theme=paperOf(s)
 if(theme)paperBacking(c,s,g,theme)
 if(s.overlay){
 for(const cell of g.cells){
 c.save();cellPath(c,cell.x,cell.y,cell.w,s.radius??10,s.shape);c.clearRect(0,0,1000,g.height);c.restore()
 }
 }else g.cells.forEach((cell,i)=>{if(activeCut(s.photo[i])&&s.photo[i].style!=='pop'){if(s.photo[i].style==='paper')zBox(c,cell.x,cell.y,cell.w,cell.w,'#fff9f2');return}let im=src(s,i);if(editing&&(s.filter||s.beauty||s.light))im=previewImage(im);if(activeCut(s.photo[i]))return paintPop(c,processPhoto(im,s.filter,s.light,s.beauty),s.photo[i],cell,s,g);paintCell(c,im&&processPhoto(im,s.filter,s.light,s.beauty),s.photo[i],cell,s.radius??([2,8,11,17].includes(s.frame)?0:10),s.shape,!editing)})
 if(theme)paperFront(c,s,g,theme)
 else {
 decorations(c,s,g)
 c.fillStyle=s.ink||contrast(s.end||s.color);c.textAlign='center';c.textBaseline='middle';c.font='700 '+s.size+'px '+fonts[s.font]
 letterLine(c,s,s.text,500,g.height-g.foot*.51-(s.stamp?22:0),s.decor&&[0,24].includes(s.frame)?450:s.frame>=78&&s.decor?536:650,s.size,c.fillStyle)
 if(s.stamp){c.font='700 30px DM';c.fillText(s.stamp,500,g.height-32,570)}
 }
 }
 if(s.mv)mvLayers(s,full).forEach(r=>mvDrawLayer(c,s,full,r,editing));else showCuts(c,s,g,editing)
 mixDecor(c,s,g)
 if(s.music)drawSong(c,s,g)
 g=full
 if(!s.mv)mvLayers(s,full).forEach(r=>mvDrawLayer(c,s,full,r,editing))
 if(s.mv&&s.stamp)zText(c,s.stamp,500,g.contentH-34,460,30,contrast(s.color))
 if(editing&&g.cells[slot]&&!activeCut(s.photo[slot])){let {x,y,w,a}=g.cells[slot];c.save();c.translate(x+w/2,y+w/2);c.rotate((a||0)*Math.PI/180);c.translate(-x-w/2,-y-w/2);c.lineWidth=6;c.strokeStyle='white';c.setLineDash([16,9]);c.strokeRect(x+3,y+3,w-6,w-6);c.restore()}
}
function fit(){
 let {width:w,height:h}=view.getBoundingClientRect(),mobile=innerWidth<=900,ratio=geom().height/1000
 let size=Math.min(w*(mobile ? .82 : .74),w-(mobile?52:108),(h-(mobile?130:192))/ratio)*zoom
 let maxX=Math.max(0,(size-w)/2+10),maxY=Math.max(0,(size*ratio-h)/2+60)
 pan.x=Math.min(maxX,Math.max(-maxX,pan.x));pan.y=Math.min(maxY,Math.max(-maxY,pan.y))
 print.style.width=size+'px';print.style.height=size*ratio+'px';print.style.transform='translate('+pan.x+'px,'+(pan.y+(mobile?1:0))+'px)'
 $('percent').textContent=Math.round(zoom*100)+'%';$('less').disabled=zoom<=.5;$('more').disabled=zoom>=2
}
function draw(){view.classList.toggle('scrollable',zoom<=1&&slot<0&&state.items.length===0&&!state.mv&&!state.photo.some(activeCut));renderPreview();$('undo').disabled=!before.length;$('redo').disabled=!after.length}
function refresh(){fit();syncMode();draw();controls()}
function zoomTo(z){zoom=Math.min(2,Math.max(.5,z));pan={x:0,y:0};view.classList.toggle('scrollable',zoom<=1&&slot<0&&state.items.length===0&&!state.mv&&!state.photo.some(activeCut));fit()}
$('more').onclick=()=>zoomTo(zoom+.25);$('less').onclick=()=>zoomTo(zoom-.25);$('percent').onclick=()=>zoomTo(1)
function expand(){
 const full=$('stage').classList.toggle('full'),toggle=$('expand')
 document.body.classList.toggle('studioFull',full)
 toggle.innerHTML=icon(full?'close':'expand')
 toggle.ariaLabel=toggle.title=full?'Tutup layar penuh':'Layar penuh'
 fit()
}
$('expand').onclick=expand
new ResizeObserver(fit).observe(view)
function coord(e){let r=print.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*1000,y:(e.clientY-r.top)/r.height*geom().height}}
const clamp=(v,max=1,min=-max)=>Math.max(min,Math.min(max,v))
view.onpointerdown=e=>{
 if(e.button!==0||drag)return
 let {x,y}=coord(e),g=geom(),i=state.items.findLastIndex(p=>!p.locked&&hitObject(p,x-p.x,y-p.y*g.height))
 let k=hitCut(state,g,x,y)
 if(k<0)k=g.cells.findLastIndex((b,j)=>inPrint(b,x,y)&&(!activeCut(state.photo[j])||state.photo[j].style!=='free'||state.mode))
 const layer=state.mv&&!state.mode?mvLayerAt(x,y,g):null
 if(state.mv&&!state.mode){i=layer?.k==='item'?layer.i:-1;k=layer?.k==='photo'?layer.i:-1}
 drag={x,y,i,k,layer,cx:e.clientX,cy:e.clientY,px:pan.x,py:pan.y,moved:false,old:clone(state)}
 view.setPointerCapture(e.pointerId)
}
view.onpointermove=e=>{
 if(!drag)return
 let d=drag,dx=e.clientX-d.cx,dy=e.clientY-d.cy
 if(!d.moved&&Math.hypot(dx,dy)<4)return
 let {x,y}=coord(e),g=geom()
 if(d.layer&&d.layer.k!=='item'&&(d.k<0||(!activeCut(state.photo[d.k])&&!d.layer.p.crop))){
 const key=d.layer.k,p=d.layer.p,old=key==='photo'?d.old.mv.cells[d.k]:d.old.mv[key]
 if(!d.moved){record();chosen=-1;slot=d.k>=0&&src(state,d.k)?d.k:-1}
 p.x=Math.round(clamp(old.x+x-d.x,1000,0));p.y=Math.round(clamp(old.y+y-d.y,1440,0));draw()
 }else if(d.i>=0){
 if(!d.moved){record();chosen=d.i;slot=-1;tab='Stiker'}
 let p=state.items[d.i],old=d.old.items[d.i];p.x=clamp(old.x+x-d.x,1000,0);p.y=clamp(old.y+(y-d.y)/g.height,1,0);draw()
 }else if(!state.mode&&d.k>=0&&activeCut(state.photo[d.k])){
 const p=state.photo[d.k],b=g.cells[d.k],o=cutPose(d.old.photo[d.k],b,g)
 if(!d.moved){record();slot=d.k;chosen=-1}
 p.moveX=(clamp(o.x+x-d.x,970,30)-b.x-b.w/2)/1000
 p.moveY=(clamp(o.y+y-d.y, g.contentH-30,30)-b.y-b.w/2)/g.contentH
 draw()
 }else if(!state.mode&&d.k>=0&&src(state,d.k)&&(zoom<=1||slot===d.k)){
 let p=state.photo[d.k],img=src(state,d.k),old=d.old.photo[d.k],side=g.cells[d.k].w,r=img.width/img.height
 if(p.rot%180)r=1/r
 let mx=(Math.max(1,r)*p.z-1)*side/2,my=(Math.max(1,1/r)*p.z-1)*side/2
 if(!d.moved){record();slot=d.k;chosen=-1}
 const delta=rotatePoint(x-d.x,y-d.y,-g.cells[d.k].a||0);p.x=mx?clamp(old.x+delta.x/mx):0;p.y=my?clamp(old.y+delta.y/my):0;draw()
 }else{pan={x:d.px+dx,y:d.py+dy};fit()}
 d.moved=true
}
function reveal(){if(innerWidth<=900&&!$('stage').classList.contains('full'))window.scrollTo({top:document.querySelector('main').offsetTop,behavior:'smooth'})}
view.onpointerup=e=>{
 let d=drag;drag=null;if(!d)return
 if(d.moved){controls();return}
 if(d.layer&&d.k<0){mvPick(d.layer);return}
 chosen=d.i;slot=-1
 if(chosen>=0)tab='Stiker'
 else if(state.mode&&d.k>=0){if(!track().length){pick();return}playPause();return}
 else if(d.k>=0){if(!src(state,d.k)){pick(d.k);return}slot=d.k}
 else if(d.x>0&&d.x<1000&&d.y<geom().height&&(d.y>geom().contentH-geom().foot||(paperOf(state)||zineOf(state))&&d.y>0&&d.y<201))tab='Teks'
 refresh();reveal()
}
view.onpointercancel=()=>{drag=null;controls()}
const tabs=['Bingkai','Desain','Stiker','Teks','Filter']
$('tabs').innerHTML=tabs.map(t=>'<button id="tab'+t+'">'+icon(t)+t+'</button>').join('')
tabs.forEach(t=>$('tab'+t).onclick=()=>{slot=-1;if(t!=='Stiker')chosen=-1;tab=t;refresh();if(matchMedia('(max-width:900px) and (min-height:650px)').matches)reveal()})
const palette=['#c5acff','#ffaac9','#ff947f','#ffe28a','#a2e4bd','#a5d6ff','#fffdf7','#252529']
function colors(val,cb){
 let list=palette.slice()
 if(!list.includes(val))list[0]=val
 let el=document.createElement('div');el.className='palette'
 list.forEach((k,i)=>{let b=document.createElement('button');b.className='color'+(val===k?' selected':'');b.style.setProperty('--c',k);b.ariaLabel='Warna '+k;b.onclick=()=>commit(()=>cb(k));el.append(b)})
 el.insertAdjacentHTML('beforeend','<label class="color rainbow">'+icon('plus')+'<input type="color" aria-label="Warna kustom" value="'+val+'"></label>')
 let input=el.querySelector('input'),started=false;input.oninput=()=>{if(!started)record();started=true;cb(input.value);draw()};input.onchange=()=>{if(!started){record();cb(input.value)}refresh()}
 $('colors').append(el)
}
function slider(label,val,min,max,unit,cb){
 let el=document.createElement('label');el.className='block'
 el.innerHTML='<div class="row"><span>'+label+'</span><span class="meta">'+val+unit+'</span></div><input type="range" min="'+min+'" max="'+max+'" value="'+val+'">'
 let input=el.querySelector('input'),editing=false
 input.oninput=()=>{if(!editing)record();editing=true;cb(+input.value);el.querySelector('.meta').textContent=input.value+unit;draw()};input.onchange=()=>editing=false;panel.append(el)
}
function controls(){
 if(cutting&&state.photo[slot]!==cutting.p)cutting.stop()
 tabs.forEach(t=>{let b=$('tab'+t);b.classList.toggle('active',tab===t&&slot<0);b.setAttribute('aria-pressed',b.classList.contains('active'))})
 panel.innerHTML=''
 if(tab==='Kanvas'&&!state.mv)tab='Bingkai'
 if(slot>=0){editPhoto();if(!state.mode)mvTop();return}
 if(tab==='Kanvas')mvPanel()
 if(tab==='Lapisan')mvStack()
 if(tab==='Bingkai')framesPanel();if(tab==='Desain')designPanel()
 if(tab==='Teks')textPanel()
 if(tab==='Stiker')stickerPanel()
 if(tab==='Filter')filterPanel()
 if(!state.mode)mvTop()
}
function layoutIcon(i){
 let [cols,rows]=layouts[i],w=[18,16,14,20,11,17][i],h=[18,20,21,20,22,22][i],a=(w-(cols-1)*2.5)/cols,b=(h-(rows-1)*2)/rows
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55">'+Array.from({length:cols*rows},(_,k)=>'<rect x="'+((24-w)/2+k%cols*(a+2.5))+'" y="'+((24-h)/2+Math.floor(k/cols)*(b+2))+'" width="'+a+'" height="'+b+'" rx="1.25"/>').join('')+'</svg>'
}
function chooseFrame(s,k,boot=false){
 if(!boot&&s===state)studioStats("frame",k)
 startPaper(s,k)
 s.shape=frames[k][7]||'square';s.end=frames[k][5]||'';s.pattern='';s.frame=k;s.color=frames[k][1];s.decor=true;pickZine(s);mvChoose(s);if(s.letter===4)s.cutout=false
 if(!s.custom){s.text=frames[k][2];s.font=frames[k][6]??([2,11,17].includes(k)?3:0);s.size=k>=78?84:s.font?66:92;s.ink=''}
}
function tile(label,selected,fn,el,extra=''){
 let btn=document.createElement('button');btn.className='thumb '+extra+(selected?' selected':'');btn.setAttribute('aria-pressed',selected)
 btn.innerHTML='<span class="tile">'+(selected?'<span class="tick">'+icon('check')+'</span>':'')+'</span>'+label
 let cv=canvas(180);btn.firstChild.prepend(cv);btn.onclick=fn;el.append(btn);return cv
}
function framesPanel(){
 panel.innerHTML='<div class="block"><h3>Tata letak</h3><div class="layouts" id="layouts"></div></div><div class="block"><div class="row"><select class="pack" id="pack" aria-label="Koleksi bingkai"></select><div class="pages"><span>'+(galleryOrder.indexOf(page)+1)+' / '+groups.length+'</span><button id="prev" aria-label="Bingkai sebelumnya">'+icon('left')+'</button><button id="next" aria-label="Bingkai berikutnya">'+icon('right')+'</button></div></div><div class="grid" id="frames"></div></div><div class="block bottom" id="colors"><h3>Warna bingkai</h3></div>'
 initPack();paperTools()
 layouts.forEach((l,i)=>{let b=document.createElement('button');b.title=b.ariaLabel=l[2];b.innerHTML=layoutIcon(i);b.setAttribute('aria-pressed',i===state.layout);if(i===state.layout)b.className='selected';b.onclick=()=>commit(()=>{mvSetLayout(i);zoomTo(1)});$('layouts').append(b)})
 $('prev').onclick=()=>{page=galleryOrder[(galleryOrder.indexOf(page)+groups.length-1)%groups.length];controls()};$('next').onclick=()=>{page=galleryOrder[(galleryOrder.indexOf(page)+1)%groups.length];controls()}
 for(let k=page*6;k<page*6+6;k++){
 let cv=tile(frames[k][0],k===state.frame,()=>commit(()=>chooseFrame(state,k)),$('frames'))
 let s=initial();chooseFrame(s,k);if(state.mode||paperOf(s))s.layout=0;render(cv,s,230)
 }
 colors(state.color,v=>state.color=v)
}
function textPanel(){
 panel.innerHTML='<div class="block"><h3>Teks bingkai</h3><input id="caption" aria-label="Teks bingkai" type="text" maxlength="50" placeholder="Tulis sesuatu…"></div><div class="block"><h3>Jenis huruf · '+fonts.length+'</h3><div id="fontBox"></div></div><div class="block" id="colors"><h3>Warna teks</h3></div>'
 $('caption').value=state.text;let typing=false;$('caption').oninput=e=>{if(!typing)record();typing=true;state.custom=true;if(state.pieces)reflowStrip(state,state.text,e.target.value);state.text=e.target.value;draw()};$('caption').onblur=()=>typing=false
 if(paperOf(state))paperFields()
 songControls()
 fontGrid($('fontBox'),paperOf(state)&&state.cutout?-1:state.font,i=>commit(()=>{state.font=i;state.custom=true;if(paperOf(state))state.cutout=false}))
 if(state.letter===4)$('colors').hidden=true
 else colors(state.ink||contrast(state.end||state.color),v=>{state.ink=v;state.custom=true})
 slider('Ukuran teks',state.size,30,115,'',v=>{state.size=v;state.custom=true})
 let b=document.createElement('button');b.className='choice';b.textContent='Kembalikan teks asli';b.onclick=()=>commit(()=>{let s=initial();chooseFrame(s,state.frame);Object.assign(state,{text:s.text,font:s.font,size:s.size,custom:false,ink:'',letter:0,pieces:undefined,zTag:s.zTag});if(paperOf(state))Object.assign(state,{mix:0,noteEdited:false,note:s.note,year:s.year,cutout:true})});panel.append(b);freeLabelButton()
}
function stickerPanel(){
 panel.innerHTML='<div class="row"><h3>Aksesori & stiker</h3><span class="meta">384 stiker</span></div>'
 let p=state.items[chosen]
 if(p){
 panel.insertAdjacentHTML('beforeend','<div class="row"><strong>'+(p.id==='label'?'Teks bebas':p.id==='popup'?'Pop-up retro':p.id==='player'?'Widget musik':p.id==='photoSticker'?'Stiker foto':stickers[p.id])+'</strong><button class="dangerText" id="remove">'+icon('trash')+'Hapus</button></div>')
 $('remove').onclick=removeSticker;mvItemTools(p);layerTools(p)
 slider('Ukuran',p.w/10,5,99,'%',v=>p.w=v*10);slider('Rotasi',p.angle,-180,180,'°',v=>p.angle=v)
 }
 stickerLibrary(p)
 if(frames[state.frame][3]){let label=document.createElement('label');label.className='row';label.innerHTML='Hiasan bawaan bingkai<input type="checkbox" '+(state.decor?'checked':'')+'>';label.querySelector('input').onchange=e=>commit(()=>state.decor=e.target.checked);panel.append(label)}
}
function removeSticker(){if(chosen>=0)commit(()=>{state.items.splice(chosen,1);chosen=-1})}
function filterPanel(){
 panel.innerHTML='<div class="row"><h3>Beauty</h3><button class="link" id="beautyReset">Reset</button></div>';slider('Kulit halus',state.beauty,0,100,'%',v=>state.beauty=v);$('beautyReset').onclick=()=>commit(()=>{state.beauty=state.light=state.filter=0});panel.insertAdjacentHTML('beforeend','<h3>Filter foto</h3><div id="filters" class="grid"></div>')
 let im=(state.mode?track()[0]?.img:src(state,0))||state.photo.find(p=>p.img)?.img,mini=canvas(200)
 if(im)paintCell(mini.getContext('2d'),im,blank(),{x:0,y:0,w:200},0)
 if(!im){let tiny=canvas(96);landscape(tiny.getContext('2d'),96,96,world);mini.getContext('2d').drawImage(tiny,0,0,200,200)}
 filters.forEach((label,i)=>{let cv=tile(label,state.filter===i,()=>commit(()=>{state.filter=i;studioStats("feature","filter")}),$('filters'),'filter');cv.getContext('2d').drawImage(processPhoto(mini,i,0),0,0,180,180)})
 slider('Kecerahan',state.light,-55,55,'',v=>state.light=v)
}
function editPhoto(){
 let p=state.photo[slot]
 panel.innerHTML='<div class="row"><h3>Foto '+(slot+1)+'</h3><button class="small" id="done">'+icon('check')+'Selesai</button></div><div class="row"><button id="replace" class="choice wide">'+icon('image')+'Ganti foto</button><button class="choice wide" id="retake">'+icon('camera')+'Jepret</button></div><p>Geser foto untuk mengatur posisinya. Di kanvas bebas, aktifkan opsi geser isi untuk menyesuaikan potongan.</p>'
 $('done').onclick=()=>{slot=-1;refresh()};$('replace').onclick=()=>pick(slot);$('retake').onclick=()=>camera(slot)
 if(activeCut(p))panel.querySelector('p').remove()
 panel.append(button('Jadikan stiker foto',()=>mvConvertPhoto(p),'copy'))
 if(state.mv)mvPhotoTools(state.mv.cells[slot])
 cutTools(p)
 if(!activeCut(p))slider('Perbesar foto',Math.round(p.z*100),100,350,'%',v=>p.z=v/100)
 panel.insertAdjacentHTML('beforeend','<div class="row"><button id="rotate" class="choice wide">'+icon('reset')+'Putar</button><button id="flip" class="choice wide">'+icon('flip')+'Cermin</button></div><button class="choice" id="center">Atur ulang posisi</button>')
 $('rotate').onclick=()=>commit(()=>{p.rot=(p.rot+90)%360;p.x=p.y=0});$('flip').onclick=()=>commit(()=>p.flip=!p.flip)
 $('center').onclick=()=>commit(()=>Object.assign(p,blank(),{img:p.img,moveX:0,moveY:0,tilt:0,cutScale:1.18}))
 if(!activeCut(p))addFitButton();if(state.user){swapPanel();panel.insertAdjacentHTML('beforeend','<button class="dangerText small" id="erase">'+icon('trash')+'Hapus foto</button>');$('erase').onclick=()=>commit(()=>{state.photo[slot]=blank();slot=-1})}
}
function dialog(title,html){$('title').textContent=title;$('body').innerHTML=html;modal.showModal()}
$('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()}
const showGuide=()=>dialog('Cara pakai Kedipita','<p><strong>Memoryverse</strong>Geser elemen di kanvas bebas. Pilih Lapisan untuk mengunci dan mengubah urutan. Ketuk foto untuk memilih jenis bingkai, termasuk Digicam. Tambahkan lagu lewat Widget musik di Kanvas bebas atau Stiker. Simpan Draf untuk menyertakan media pribadi.</p><p><strong>1. Pilih mode</strong>Pilih Foto untuk kolase, Live GIF untuk animasi berulang, atau Boomerang untuk gerak bolak-balik. Untuk animasi, rekam langsung atau unggah 2–20 gambar. Pilih Scrapbook untuk bingkai kolase. Di tab Teks kamu bisa mengganti judul, catatan dan tahun. Pilih Majalah lalu ketuk huruf yang ingin diedit. Kunci huruf favorit agar tetap sama saat memilih Acak semua. Ketuk kotak bertanda tambah untuk memilih foto. Tombol bulan mengganti suasana studio tanpa mengubah hasil fotomu.</p><p><strong>2. Isi bingkai</strong>Buka kamera untuk mengambil foto berurutan atau unggah dari galeri. Ketuk kotak kosong untuk menambah foto, atau ketuk foto untuk memotong dan menggantinya.</p><p><strong>3. Kreasikan fotomu</strong>Pilih warna dan bingkai, lalu tambahkan stiker. Geser stiker dengan jari atau mouse. Pilih Pasang otomatis di tab Stiker untuk menempatkan aksesori pada wajah dalam foto. Gunakan slider Beauty di tab Filter. Ubah tulisan di tab Teks dan coba Filter.</p><p><strong>4. Simpan desain</strong>Buka Desain untuk mengatur motif, gradasi dan bentuk foto. Koleksi menyimpan template tanpa foto. Buka Draf untuk menyimpan sesi lengkap beserta fotonya di browser ini, lalu lanjutkan kapan saja. <br><br><strong>5. Simpan hasilnya</strong>Unduh dalam format PNG atau JPG sebelum menutup halaman. Pilih Story untuk ukuran 9:16 atau Feed untuk 4:5. Simpan draf jika kamu mau mengedit lagi setelah menutup halaman.</p>')
$('reset').onclick=()=>{
 dialog('Mulai ulang sesi?','<p>Semua perubahan di sesi ini akan dihapus. Draf tersimpan dan koleksi tetap ada. Unduh dulu kalau kamu ingin menyimpan hasilnya.</p><div class="row"><button class="secondary wide" id="cancel">Batal</button><button class="danger wide" id="confirm">Mulai ulang</button></div>')
 $('cancel').onclick=()=>modal.close();$('confirm').onclick=()=>{modal.close();clearLink();currentDraft=null;playing=true;phase=0;speed=1;$('rate').value='1';selectSet='Real · Jurnal';findSticker='';state=startState();before=[];after=[];page=Math.floor(entryFrame/6);slot=chosen=-1;tab='Bingkai';zoomTo(1);refresh()}
}
let target=-1
function pick(index=-1){target=index;$('file').multiple=index===-1;$('file').click()}
$('upload').onclick=()=>pick()
function photoCanvas(img){
 let w=img.videoWidth||img.naturalWidth||img.width,h=img.videoHeight||img.naturalHeight||img.height
 if(!w||!h)throw Error('Tidak ada gambar')
 let scale=Math.min(1,1920/Math.max(w,h)),el=canvas(Math.round(w*scale),Math.round(h*scale));el.getContext('2d').drawImage(img,0,0,el.width,el.height);return el
}
function addImages(images,index){
 if(state.mode&&images.length){addClip(images);return}
 if(!images.length)return
 let n=count(),order=Array.from({length:n},(_,i)=>i)
 if(index>=0)order=[index]
 else order.sort((a,b)=>Number(!!state.photo[a].img)-Number(!!state.photo[b].img))
 commit(()=>{
 if(!state.user){state.photo=Array.from({length:6},blank);state.user=true}
 images.slice(0,order.length).forEach((img,k)=>{state.photo[order[k]]={...blank(),img}})
 slot=chosen=-1;zoomTo(1)
 })
 let rem=state.photo.slice(0,n).filter(p=>!p.img).length
 if(rem)notify('Sisa '+rem+' foto. Ketuk kotak kosong untuk mengisinya.')
}
async function uploadFiles(files,index,native=false){
 const directCut=index===-2;if(directCut)index=0
 let pictures=[],failed=0,max=state.mode?20:index<0?count():1
 for(let file of files.slice(0,max)){
 let url=URL.createObjectURL(file),img=new Image()
 try{img.src=url;await img.decode();pictures.push(state.mode?squareFrame(img,640,false):photoCanvas(img))}catch{failed++}finally{URL.revokeObjectURL(url)}
 }
 if(pictures.length)studioStats(native?"capture":"feature","upload")
 if(!state.mode&&pictures.length>1&&index<0)reviewPhotos(pictures);else addImages(pictures,index)
 if(directCut&&pictures.length&&!state.mode){slot=0;refresh();removeBackground(state.photo[0]);reveal()}
 if(failed)notify('Ada foto yang tidak terbaca. Coba JPG atau PNG.')
 else if(files.length>max)notify('Hanya '+max+' foto pertama yang dimasukkan sesuai tata letak.')
}
$('file').onchange=e=>{let files=[...e.target.files];e.target.value='';uploadFiles(files,target)}
view.ondragover=e=>e.preventDefault();view.ondrop=e=>{e.preventDefault();uploadFiles([...e.dataTransfer.files],-1)}
let stream=null,sequence=0
function stop(){sequence++;stream?.getTracks().forEach(t=>t.stop());stream=null}
modal.addEventListener('close',()=>{stop();$('body').replaceChildren()})
window.addEventListener('pagehide',()=>{if(stream){modal.close();stop()}})
$('camera').onclick=()=>camera()
function camera(index=-1){
 let front=true,mirror=true,total=state.mode?1:index<0?count():1
 dialog(index<0?'Buka kamera':'Foto '+(index+1),'<div class="live"><video muted playsinline autoplay id="video"></video><span id="counter">Menyiapkan kamera…</span></div><div class="cameraOpts"><select id="delay" aria-label="Timer"><option value="3">Timer 3 detik</option><option value="5">Timer 5 detik</option><option value="10">Timer 10 detik</option><option value="0">Tanpa timer</option></select><button class="choice selected" title="Cermin" aria-label="Cermin" id="mirror">'+icon('flip')+'</button><button class="choice" title="Ganti kamera" aria-label="Ganti kamera" id="switch">'+icon('switch')+'</button></div><button class="primary" id="shoot" disabled>'+icon('camera')+'Ambil '+total+' foto</button>')
 const video=$('video'),counter=$('counter'),shoot=$('shoot'),flip=$('mirror'),swap=$('switch'),delay=$('delay')
 const tips=['Senyum ke kamera','Coba gaya peace','Lihat ke samping','Pose paling kocak','Bentuk hati dengan tangan','Pose bebas!']
 const strip=document.createElement('div');strip.className='cameraStrip'
 for(let k=0;k<total;k++){let cell=document.createElement('span');cell.textContent=k+1;strip.append(cell)}
 if(total>1)video.parentElement.after(strip)
 let tip=document.createElement('small');tip.className='tip';video.parentElement.append(tip);tip.hidden=true
 if(state.mode)shoot.innerHTML=icon('gif')+'Rekam 2 detik';const effects=cameraEffects(video,shoot)
 function reflect(){video.style.transform=mirror?'scaleX(-1)':'';flip.classList.toggle('selected',mirror);flip.setAttribute('aria-pressed',mirror);effects.reflect(mirror)}
 function fail(e){
 stop();$('title').textContent='Kamera belum bisa dibuka'
 $('body').innerHTML='<p>'+(e.name==='NotAllowedError'?'Izinkan akses kamera di pengaturan browser, lalu coba lagi.':'Pastikan kamera tersedia dan tidak dipakai aplikasi lain.')+' Kalau kamu membuka link dari aplikasi, coba buka di Chrome atau Safari.</p><button id="retry" class="secondary">Coba lagi</button><button id="fallback" class="primary">'+icon('image')+'Unggah foto</button>'
 if(!state.mode&&'capture' in document.createElement('input')){
 const native=document.createElement('input');native.type='file';native.accept='image/*';native.capture='user';native.onchange=()=>{modal.close();uploadFiles([...native.files],index,true)}
 $('body').append(button('Ambil satu foto dengan kamera HP',()=>native.click(),'camera'))
 }
 $('fallback').onclick=()=>{modal.close();pick(index)};$('retry').onclick=()=>camera(index)
 }
 async function start(){
 stop();let run=sequence;shoot.disabled=swap.disabled=true;counter.textContent='Menyiapkan kamera…';reflect()
 try{
 let s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:front?'user':'environment'},width:{ideal:1920},height:{ideal:1440}}})
 if(run!==sequence||!modal.open){s.getTracks().forEach(t=>t.stop());return}
 stream=s;video.srcObject=s;await video.play();studioStats("feature","camera")
 if(run!==sequence)return
 swap.disabled=shoot.disabled=false;counter.textContent=''
 }catch(e){if(run===sequence)fail(e)}
 }
 flip.onclick=()=>{mirror=!mirror;reflect()}
 swap.onclick=()=>{front=!front;mirror=front;start()}
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 shoot.onclick=async()=>{
 let run=sequence,results=[]
 shoot.disabled=swap.disabled=delay.disabled=flip.disabled=true
 try{
 effects.lock();if(state.mode){await recordClip(video,mirror,+delay.value,counter,run,effects);return}
 for(let k=0;k<total;k++){
 shoot.textContent='Foto '+(k+1)+' dari '+total
 strip.children[k].classList.add('taking');tip.textContent=tips[k];tip.hidden=+delay.value===0
 counter.className='count'
 for(let n=+delay.value;n>0;n--){counter.textContent=n;await wait(1000);if(run!==sequence||!modal.open)return}
 if(!stream?.active)throw Error()
 let size=Math.min(video.videoWidth,video.videoHeight)
 if(!size)throw Error()
 let cv=canvas(Math.min(1800,size)),c=cv.getContext('2d')
 if(mirror){c.translate(cv.width,0);c.scale(-1,1)}
 c.drawImage(video,(video.videoWidth-size)/2,(video.videoHeight-size)/2,size,size,0,0,cv.width,cv.width);c.setTransform(1,0,0,1,0,0);effects.stamp(cv);results.push(cv);studioStats("capture")
 let thumb=canvas(110);thumb.getContext('2d').drawImage(cv,0,0,110,110)
 strip.children[k].replaceChildren(thumb);strip.children[k].classList.remove('taking');tip.hidden=true
 counter.textContent='';counter.style.background='#ffffffcf';await wait(125);counter.style.background=''
 await wait(+delay.value?340:950);if(run!==sequence||!modal.open)return
 }
 stop();if(index<0&&results.length>1)reviewPhotos(results);else{modal.close();addImages(results,index)}
 }catch(e){if(run===sequence)fail(e)}
 }
 start()
}
$('save').onclick=()=>{
 if(state.mode){exportMotion();return}
 {
 let missing=geom().cells.findIndex((_,i)=>!state.photo[i].img)
 if(missing>=0){
 dialog('Bingkai belum lengkap','<p>Isi semua kotak, gunakan foto yang sama untuk kotak kosong, atau pilih tata letak dengan lebih sedikit foto.</p><button class="primary" id="fill">Tambah foto</button>'+(state.photo.some(p=>p.img)?'<button class="secondary" id="repeat">Ulangi foto yang ada</button>':''))
 $('fill').onclick=()=>{modal.close();pick()}
 if($('repeat'))$('repeat').onclick=()=>{let available=state.photo.filter(p=>p.img),k=0;commit(()=>geom().cells.forEach((_,i)=>{if(!state.photo[i].img)state.photo[i]={...available[k++%available.length]}}));$('save').click()}
 return
 }}
 exportPhoto()
}
document.addEventListener('keydown',e=>{
 if(modal.open||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return
 if(e.key==='Escape'){if($('stage').classList.contains('full'))expand();else{slot=chosen=-1;refresh()}}
 if(e.key==='Delete'||e.key==='Backspace')removeSticker()
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
})
let studioAssets
async function init(){
 await Promise.allSettled([mvLoad(),preloadIcons(),...fonts.map(f=>document.fonts.load('700 64px '+f))])
}
window.addEventListener('DOMContentLoaded',()=>{if(!location.hash&&new URLSearchParams(location.search).get('gaya')==='majalah'){
 tab='Teks';state.letter=4;state.custom=true;state.cutout=false;state.pieces=makeStrip(glyphs(state.text))
 }
 openLinkedDesign();refresh();studioAssets=init();studioAssets.then(()=>{draw();refreshSamples();if(['Bingkai','Stiker'].includes(tab)&&slot<0&&!panel.contains(document.activeElement))controls()})})
