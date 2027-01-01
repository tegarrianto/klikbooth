// A strip belongs to a heading or a single movable label. Never mutate pieces in
// place: duplicates and history snapshots can safely share the previous strip.
const magSegmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('id',{granularity:'grapheme'}):null
function glyphs(text){
 return magSegmenter?Array.from(magSegmenter.segment(text),s=>s.segment):Array.from(text)
}
const pressFaces=[40,41,42,43,44,46,49,50,52,54,55,58,24,21,12,23,10,30,16,26,20,18,8,25,13,27,35,22,17,29,6,32]
const pressColors=[
 ['#321f4b','#ffce54'],['#fff4cf','#28346c'],['#90234e','#ffc1d6'],['#fff9ea','#b32d39'],
 ['#163c46','#a1eed0'],['#fff2ba','#432951'],['#be2b43','#fff6dc'],['#2d1846','#ccb1ff'],
 ['#fff8ef','#126568'],['#3e2554','#ff9b77'],['#112e66','#b7dffd'],['#ffc9d7','#242132']
]
function randomPiece(prev,old,next,others=[]){
 const avoid=[prev,old,next]
 const unique=(list,used)=>{const unused=list.filter(x=>!used(x));return unused.length?unused:list}
 const pick=list=>list[Math.floor(Math.random()*list.length)]
 const faces=pressFaces.filter(f=>!avoid.some(p=>p?.font===f))
 const font=pick(unique(faces,f=>others.some(t=>t?.font===f)))
 const pairs=pressColors.filter(([i,b])=>!avoid.some(p=>p?.ink===i||p?.paper===b))
 const [ink,paper]=pick(unique(pairs,([i,b])=>others.some(t=>t?.paper===b||t?.ink===i)))
 return {font,ink,paper,tilt:Math.floor(Math.random()*21)-10,locked:false}
}
function makeStrip(chars,old=[],shuffle=false){
 const next=[],fixed=old.filter(t=>t&&(!shuffle||t.locked))
 chars.forEach((ch,i)=>{
 const piece=old[i]
 next.push(!ch.trim()?null:piece&&(!shuffle||piece.locked)?piece:randomPiece(next[i-1],piece,old[i+1],next.concat(fixed)))
 })
 return next
}
// Keep a matching suffix (and locks) attached to its letters when inserting text.
function reflowStrip(model,from,to){
 const a=glyphs(from),b=glyphs(to),old=model.pieces||[]
 let l=0,r=0
 while(l<a.length&&l<b.length&&a[l]===b[l])l++
 while(r<Math.min(a.length,b.length)-l&&a[a.length-1-r]===b[b.length-1-r])r++
 const kept=b.map((_,i)=>i<l?old[i]:i>=b.length-r?old[i+a.length-b.length]:undefined)
 model.pieces=makeStrip(b,kept)
}
// Compact 16 hex digits per piece for fragment links. Whitespace has no tile.
function packStrip(pieces){
 const hex=v=>v.toString(16).padStart(2,'0')
 return pieces?.map(p=>p?hex(p.font)+p.ink.slice(1)+p.paper.slice(1)+hex(p.tilt+20+(p.locked?64:0)):'0000000000000000').join('')
}
function readStrip(data,text,mode){
 if(!data&&mode!==4)return
 const chars=glyphs(text)
 if(typeof data!=='string'||data.length!==chars.length*16||/[^0-9a-f]/i.test(data))return makeStrip(chars)
 return chars.map((ch,i)=>{
 if(!ch.trim())return null
 const s=data.slice(i*16,i*16+16),flags=parseInt(s.slice(14),16)
 return {font:Math.min(fonts.length-1,parseInt(s.slice(0,2),16)),ink:'#'+s.slice(2,8),paper:'#'+s.slice(8,14),tilt:Math.min(40,flags&63)-20,locked:!!(flags&64)}
 })
}
function printPiece(c,ch,p,w,h,i,outline){
 const edge=Math.max(1,Math.min(w,h)*.055)
 pasteAt(c,0,0,p.tilt,()=>{
 ripped(c,-w/2+edge*.35,-h/2+edge,w,h,'#1f123785',i+16,edge)
 ripped(c,-w/2,-h/2,w,h,p.paper,i+16,edge)
 c.fillStyle='#ffffff48';c.fillRect(-w*.46,-h*.465,w*.9,h*.018)
 drawLetters(c,ch,0,0,w*.85,h*.89,p.font,p.ink,outline&&.03)
 })
}
function printStrip(c,model,text,x,y,width,size,outline){
 const chars=glyphs(text),pieces=model.pieces||[]
 const step=Math.min(size*.82,width/(chars.length+.15)),h=Math.min(size,step*1.54)
 chars.forEach((ch,i)=>{
 if(!ch.trim())return
 const [ink,paper]=pressColors[i%pressColors.length]
 const p=pieces[i]||{ink,paper,font:pressFaces[i%pressFaces.length],tilt:[-7,4,-2,6][i%4]}
 pasteAt(c,x+(i-(chars.length-1)/2)*step,y+h*[.01,-.045,.033,-.018][i%4],0,()=>{
 printPiece(c,ch,p,step*(i%2?.97:1.01),h*(1+.035*(i%3)),i,outline)
 })
 })
}
const focusPiece=new WeakMap()
function magazineEditor(root,model,input){
 let chars=glyphs(input.value),index=focusPiece.get(model)??0
 const editor=document.createElement('section')
 editor.className='magEditor'
 editor.innerHTML='<div class="row"><strong>Pilih huruf</strong><button type="button" class="link" id="shuffleStrip">'+icon('shuffle')+'Acak semua</button></div><div class="magStrip" aria-label="Potongan huruf"></div><div class="magTools"><div class="magRow"><button type="button" class="choice" id="shuffleChar">'+icon('shuffle')+'Acak satu</button><button type="button" class="choice" id="lockChar"></button></div><div class="magRow"><label>Tinta<input aria-label="Warna tinta" type="color"></label><label>Kertas<input aria-label="Warna kertas" type="color"></label></div><label class="magAngle">Miring<input type="range" min="-20" max="20" aria-label="Kemiringan huruf"><output></output></label><div class="row"><strong id="pieceName"></strong><span class="meta">Font huruf ini</span></div></div>'
 root.append(editor)
 const one=q=>editor.querySelector(q),strip=one('.magStrip'),lock=one('#lockChar'),spin=one('#shuffleChar'),shuffle=one('#shuffleStrip'),angle=one('[type=range]')
 const inks=editor.querySelectorAll('[type=color]')
 const tile=()=>model.pieces?.[index]
 function paint(){
 const p=tile()
 one('.magTools').hidden=!p
 root.classList.toggle('emptyStrip',!p)
 shuffle.disabled=!model.pieces?.some(a=>a&&!a.locked)
 if(!p)return
 one('#pieceName').textContent=familyNames[p.font]
 lock.textContent=p.locked?'Buka kunci':'Kunci huruf'
 lock.setAttribute('aria-pressed',p.locked)
 inks[0].value=p.ink;inks[1].value=p.paper;angle.value=p.tilt;one('output').textContent=p.tilt+'°'
 for(const b of strip.children){
 const i=+b.dataset.pos,t=model.pieces[i],cv=b.firstChild,c=cv.getContext('2d')
 b.setAttribute('aria-pressed',index===i);b.classList.toggle('pinned',t.locked)
 b.ariaLabel='Huruf '+chars[i]+' ke-'+(i+1)+(t.locked?', terkunci':'')
 c.clearRect(0,0,104,112);c.save();c.translate(52,54);printPiece(c,chars[i],t,72,86,i,false);c.restore()
 }
 }
 function build(){
 if(!tile())index=model.pieces?.findIndex(Boolean)??-1
 strip.replaceChildren()
 chars.forEach((ch,i)=>{
 if(!ch.trim())return
 const b=button('',()=>{index=i;focusPiece.set(model,i);paint();root.showFace?.()},null,'magPiece')
 b.dataset.pos=i;b.prepend(canvas(104,112));strip.append(b)
 })
 if(!strip.children.length)strip.textContent='Ketik dulu di kolom teks.'
 paint()
 }
 function update(patch,save=true){
 if(!tile())return
 if(save)record()
 model.pieces=model.pieces.map((t,i)=>i===index?{...t,...patch}:t)
 paint();draw()
 }
 shuffle.onclick=()=>{
 record();model.pieces=makeStrip(chars,model.pieces,true);paint();draw();root.showFace()
 }
 spin.onclick=()=>{
 update({...randomPiece(tile(),model.pieces[index-1],model.pieces[index+1],model.pieces),locked:tile().locked});root.showFace()
 }
 lock.onclick=()=>update({locked:!tile().locked})
 for(const [node,key] of [[inks[0],'ink'],[inks[1],'paper'],[angle,'tilt']]){
 let editing=false
 node.oninput=()=>{update({[key]:key==='tilt'?+node.value:node.value},!editing);editing=true}
 node.onchange=()=>{if(!editing)node.oninput();editing=false}
 node.onblur=()=>editing=false
 }
 input.addEventListener('input',()=>{chars=glyphs(input.value);build();root.showFace?.()})
 build()
 return {active:()=>tile()?.font,choose:font=>update({font}),sample:()=>chars[index]||'Aa',paint}
}
