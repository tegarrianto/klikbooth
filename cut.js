// Masks are immutable grayscale arrays. Photos, masks and edits stay inside the session or local draft.
const activeCut=p=>!!(p?.img&&p.mask&&p.cut)
const cutCache=new WeakMap()
function getMatte(mask,raw=false){
 const n=Math.round(Math.sqrt(mask.length)),a=canvas(n),ctx=a.getContext('2d'),d=ctx.createImageData(n,n)
 for(let i=0;i<mask.length;i++)d.data[i*4+3]=raw?mask[i]:Math.max(0,Math.min(255,(mask[i]-44)*1.55))
 ctx.putImageData(d,0,0);return a
}
function matteBounds(mask){
 const n=Math.round(Math.sqrt(mask.length))
 let x=n,y=n,x2=0,y2=0
 for(let i=0;i<mask.length;i++)if(mask[i]>=105){
 let u=i%n,v=Math.floor(i/n)
 x=Math.min(x,u);y=Math.min(y,v);x2=Math.max(x2,u+1);y2=Math.max(y2,v+1)
 }
 return x>=x2||y>=y2?null:[x/n,y/n,(x2-x)/n,(y2-y)/n]
}
// Two distance sweeps produce a uniform round border, including edges that touch the source photo.
function borderMatte(ctx,w,h,r,color){
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data,dist=new Float32Array(w*h)
 for(let n=0;n<dist.length;n++)dist[n]=d[n*4+3]>=108?0:1e5
 for(let y=1;y<h;y++)for(let i=y*w+1,end=(y+1)*w-1;i<end;i++)
 dist[i]=Math.min(dist[i],dist[i-w]+1,dist[i-1]+1,dist[i-w-1]+1.414,dist[i-w+1]+1.414)
 const rgb=parseInt(color.slice(1),16)
 for(let y=h-2;y>=0;y--)for(let i=(y+1)*w-2,end=y*w;i>end;i--){
 const delta=dist[i]=Math.min(dist[i],dist[i+w]+1,dist[i+1]+1,dist[i+w+1]+1.414,dist[i+w-1]+1.414)
 let k=i*4;d[k]=rgb>>16;d[k+1]=rgb>>8&255;d[k+2]=rgb&255;d[k+3]=255*(r+.5-delta)
 }
 ctx.putImageData(pixels,0,0)
}
function makeCut(p,img,mini){
 const {mask,bounds:[x,y,w,h]}=p,edge=p.line??20,color=p.lineColor||'#ffffff'
 let old=cutCache.get(mask)
 if(old&&old.img===img&&old.edge===edge&&old.color===color&&old.mini===mini)return old
 const long=mini?690:1560,sw=w*img.width,sh=h*img.height,scale=long/Math.max(sw,sh)
 const W=Math.max(1,Math.round(sw*scale)),H=Math.max(1,Math.round(sh*scale)),r=long*edge/1000,m=Math.ceil(r)+4
 const cut=canvas(W+m*2,H+m*2),ctx=cut.getContext('2d'),alpha=getMatte(mask),n=alpha.width
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(img,x*img.width,y*img.height,sw,sh,m,m,W,H)
 ctx.globalCompositeOperation='destination-in'
 ctx.drawImage(alpha,x*n,y*n,w*n,h*n,m,m,W,H)
 ctx.globalCompositeOperation='source-over'
 if(edge){
 const backing=canvas(cut.width,cut.height),b=backing.getContext('2d')
 b.drawImage(cut,0,0);borderMatte(b,cut.width,cut.height,r,color)
 ctx.globalCompositeOperation='destination-over';ctx.drawImage(backing,0,0);ctx.globalCompositeOperation='source-over'
 }
 const cached={cut,img,edge,color,mini,W,H,long}
 cutCache.set(mask,cached);return cached
}
function cutPose(p,b,g){
 const size=b.w*(p.cutScale??1.18),cx=b.x+b.w/2,cy=b.y+b.w/2
 const x=clamp(cx+(p.moveX||0)*1000,965,35),y=clamp(cy+(p.moveY||0)*g.contentH,g.contentH-35,35)
 return {x,y,size,angle:(b.a||0)+(p.tilt||0)+(p.rot||0)}
}
function paintPop(c,img,p,b,s,g){
 // Keep the unmasked photo aligned with the foreground during scale and drag.
 c.save();cellPath(c,b.x,b.y,b.w,s.radius??4,s.shape)
 const pose=cutPose(p,b,g),center=rotatePoint(pose.x-b.x-b.w/2,pose.y-b.y-b.w/2,-b.a||0)
 const [x,y,w,h]=p.bounds,k=pose.size/Math.max(img.width*w,img.height*h)
 c.fillStyle='#fffaf1';c.fillRect(b.x,b.y,b.w,b.w)
 c.translate(b.x+b.w/2+center.x,b.y+b.w/2+center.y)
 c.rotate((pose.angle-(b.a||0))*Math.PI/180);c.scale(p.flip?-k:k,k)
 c.drawImage(img,-(x+w/2)*img.width,-(y+h/2)*img.height)
 c.restore()
}
function showCuts(c,s,g,editing,only){
 if(s.overlay)return
 g.cells.forEach((b,i)=>{
 if(only!=null&&i!==only)return;const p=s.photo[i];if(!activeCut(p))return
 const img=processPhoto(editing?previewImage(p.img):p.img,s.filter,s.light,s.beauty)
 const {cut,long}=makeCut(p,img,editing),pose=cutPose(p,b,g)
 pasteAt(c,pose.x,pose.y,pose.angle,()=>{
 const ratio=pose.size/long
 c.scale(p.flip?-ratio:ratio,ratio)
 c.drawImage(cut,-cut.width/2,-cut.height/2)
 if(editing&&i===slot){c.lineWidth=3/ratio;c.setLineDash([10/ratio,9/ratio]);c.strokeStyle='#fff';c.strokeRect(-cut.width/2,-cut.height/2,cut.width,cut.height)}
 })
 })
}
function hitCut(s,g,x,y,only){
 if(s.mode)return -1
 return g.cells.findLastIndex((b,i)=>{
 if(only!=null&&i!==only)return false
 const p=s.photo[i]
 if(!activeCut(p))return false
 const pose=cutPose(p,b,g),q=rotatePoint(x-pose.x,y-pose.y,-pose.angle)
 const [u,v,w,h]=p.bounds,sw=w*p.img.width,sh=h*p.img.height,k=Math.max(sw,sh)/pose.size
 const fx=.5+q.x*k*(p.flip?-1:1)/sw,fy=.5+q.y*k/sh
 if(fx<0||fx>=1||fy<0||fy>=1)return false
 const n=Math.round(Math.sqrt(p.mask.length))
 return p.mask[Math.floor((v+fy*h)*n)*n+Math.floor((u+fx*w)*n)]>55
 })
}
function activateCut(p,mask){
 const bounds=matteBounds(mask)
 if(!bounds){notify('Orang belum terdeteksi. Coba foto yang lebih dekat atau pakai kuas.');return false}
 studioStats('feature','removeBG');commit(()=>Object.assign(p,{mask,bounds,cut:true,style:p.style||'free',line:p.line??20,lineColor:p.lineColor||'#ffffff',cutScale:p.cutScale||1.18}))
 return true
}
let cutting=null
function removeBackground(p){
 if(p.mask){activateCut(p,p.mask);return}
 if(cutting)return
 const source=canvas(256),ctx=source.getContext('2d')
 ctx.drawImage(p.img,0,0,256,256)
 const pixels=ctx.getImageData(0,0,256,256).data
 let worker,timer
 const task=cutting={p,stop:()=>{clearTimeout(timer);worker?.terminate();cutting=null}}
 function finish(data){
 if(task!==cutting)return
 task.stop()
 if(!state.photo.includes(p)||slot!==state.photo.indexOf(p)){controls();return}
 if(!data||data.error){notify('Pemotong otomatis gagal dimuat. Coba lagi atau pakai kuas.');controls();return}
 if(!activateCut(p,data))controls()
 }
 try{
 worker=new Worker('cut-worker.js?v=8.0')
 worker.onmessage=e=>finish(e.data);worker.onerror=()=>finish(null)
 worker.postMessage(pixels.buffer,[pixels.buffer]);timer=setTimeout(()=>finish(null),60000);controls()
 }catch{finish(null)}
}
function cutSelector(){
 const available=geom().cells.map((_,i)=>i).filter(i=>state.photo[i]?.img)
 const open=i=>{slot=i;chosen=-1;refresh();panel.scrollTop=0;reveal()}
 if(!available.length){pick(-2);return}
 if(available.length===1){open(available[0]);const p=state.photo[slot];if(!p.mask)removeBackground(p);return}
 dialog('Pilih foto','<p class="sub">Pilih foto yang mau dijadikan stiker.</p><div id="cutList" class="grid"></div>')
 for(const i of available){
 const btn=button('Foto '+(i+1),()=>{modal.close();open(i);if(!state.photo[i].mask)removeBackground(state.photo[i])},null,'thumb')
 const preview=canvas(158);preview.getContext('2d').drawImage(squareFrame(state.photo[i].img,158,false),0,0)
 btn.prepend(preview);$('cutList').append(btn)
 }
}
function exportCut(p){
 const img=processPhoto(p.img,state.filter,state.light,state.beauty),{cut}=makeCut(p,img,false)
 const r=((p.tilt||0)+p.rot)*Math.PI/180,a=Math.abs(Math.cos(r)),b=Math.abs(Math.sin(r))
 const cv=canvas(Math.ceil(a*cut.width+b*cut.height),Math.ceil(b*cut.width+a*cut.height)),c=cv.getContext('2d')
 c.translate(cv.width/2,cv.height/2);c.rotate(r);c.scale(p.flip?-1:1,1);c.drawImage(cut,-cut.width/2,-cut.height/2)
 cv.toBlob(blob=>{
 if(!blob){notify('Stiker gagal disimpan');return}
 const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Kedipita-Stiker.png';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 })
}
function cutTools(p){
 const active=activeCut(p),tools=document.createElement('div');tools.className='block cutTools';panel.append(tools)
 const row=document.createElement('div');row.className='row';tools.append(row)
 if(!active){
 const busy=cutting?.p===p
 let start=button(busy?'Memotong… Batal':p.mask?'Pakai stiker lagi':'Hapus latar otomatis',()=>{
 if(busy){cutting.stop();controls()}else removeBackground(p)
 },null,'primary wide')
 start.disabled=!!cutting&&!busy
 const brush=button('Kuas',()=>refineMask(p),null,'choice');brush.disabled=busy;row.append(start,brush)
 tools.insertAdjacentHTML('beforeend','<small>Untuk foto orang. Hasilnya bisa digeser keluar bingkai dengan garis putih.</small>')
 return
 }
 const select=document.createElement('select');select.ariaLabel='Gaya potongan'
 for(const [v,n] of [['free','Stiker bebas'],['pop','Keluar bingkai'],['paper','Kertas kosong']])select.add(new Option(n,v))
 select.value=p.style;select.onchange=()=>commit(()=>p.style=select.value)
 row.append(select,button('Foto asli',()=>commit(()=>p.cut=false),null,'choice'))
 tools.insertAdjacentHTML('beforeend','<small>Seret orangnya di kanvas. Pilih Keluar bingkai untuk mempertahankan foto asli di belakangnya.</small><div class="row"><label class="row">Outline <input type="color" id="edgeColor"></label><button id="whiteLine" class="link">Putih</button><button id="brushCut" class="choice">Kuas</button></div>')
 const color=$('edgeColor');color.value=p.lineColor;color.onchange=()=>commit(()=>p.lineColor=color.value)
 $('whiteLine').onclick=()=>commit(()=>p.lineColor='#ffffff');$('brushCut').onclick=()=>refineMask(p)
 slider('Tebal outline',p.line,0,65,'',v=>p.line=v)
 slider('Ukuran stiker',Math.round(p.cutScale*100),20,300,'%',v=>p.cutScale=v/100)
 slider('Kemiringan',p.tilt||0,-90,90,'°',v=>p.tilt=v)
 panel.append(button('Unduh stiker PNG',()=>exportCut(p),'download','choice wide'))
}
function refineMask(p){
 dialog('Rapikan potongan','<div class="maskBrush"><div class="row" id="brushRow"></div><canvas id="maskCanvas"></canvas><label class="row">Kuas<input aria-label="Ukuran kuas" id="brushWidth" type="range" min="4" max="94" value="29"></label><small>Bagian ungu akan dihapus. Usap untuk mengoreksi.</small><button id="commitMask" class="primary">Pakai potongan</button></div>')
 const cv=$('maskCanvas'),ctx=cv.getContext('2d'),base=canvas(512),b=base.getContext('2d',{willReadFrequently:true}),hist=[]
 const ratio=p.img.width/p.img.height
 cv.width=Math.max(1,Math.round(840*Math.min(1,ratio)));cv.height=Math.max(1,Math.round(840*Math.min(1,1/ratio)))
 if(p.mask)b.drawImage(getMatte(p.mask,true),0,0,512,512);else b.fillRect(0,0,512,512)
 const shade=canvas(cv.width,cv.height),sc=shade.getContext('2d')
 let erase=true,prev=null
 function redraw(){
 ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(p.img,0,0,cv.width,cv.height)
 sc.globalCompositeOperation='source-over';sc.clearRect(0,0,cv.width,cv.height);sc.fillStyle='#522793c9';sc.fillRect(0,0,cv.width,cv.height)
 sc.globalCompositeOperation='destination-out';sc.drawImage(base,0,0,cv.width,cv.height);ctx.drawImage(shade,0,0)
 del.setAttribute('aria-pressed',erase);add.setAttribute('aria-pressed',!erase);undo.disabled=!hist.length
 }
 const del=button('Hapus',()=>{erase=true;redraw()}),add=button('Pulihkan',()=>{erase=false;redraw()}),undo=button('Urungkan',()=>{if(hist.length)b.putImageData(hist.pop(),0,0);redraw()})
 $('brushRow').append(del,add,undo);redraw()
 function stroke(e){
 if(!prev||prev.id!==e.pointerId)return
 const rect=cv.getBoundingClientRect(),x=(e.clientX-rect.left)*cv.width/rect.width,y=(e.clientY-rect.top)*cv.height/rect.height
 b.save();b.scale(512/cv.width,512/cv.height);b.globalCompositeOperation=erase?'destination-out':'source-over';b.lineWidth=+$('brushWidth').value*cv.width/rect.width;b.lineCap='round';b.beginPath();b.moveTo(prev.x??x,prev.y??y);b.lineTo(x,y);b.stroke();b.restore();prev={x,y,id:e.pointerId};redraw()
 }
 cv.onpointerdown=e=>{if(prev)return;cv.setPointerCapture(e.pointerId);hist.push(b.getImageData(0,0,512,512));if(hist.length>10)hist.shift();prev={id:e.pointerId};stroke(e)}
 cv.onpointermove=stroke;cv.onpointerup=cv.onpointercancel=()=>prev=null
 $('commitMask').onclick=()=>{
 const data=b.getImageData(0,0,512,512).data,mask=new Uint8ClampedArray(512*512)
 for(let i=0;i<mask.length;i++)mask[i]=data[i*4+3]
 if(!matteBounds(mask)){$('body').querySelector('small').textContent='Pulihkan dulu bagian yang ingin disimpan.';return}
 if(activateCut(p,mask))modal.close()
 }
}
