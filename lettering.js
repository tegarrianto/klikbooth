const newFaces=["Barriecito", "Barrio", "Rubik Vinyl", "Rye", "Ultra", "Freckle Face", "Graduate", "Chelsea Market", "Courier Prime", "Cutive Mono", "Cabin Sketch", "Rock Salt", "Gochi Hand", "Gloria Hallelujah", "Reenie Beanie", "Kalam", "Homemade Apple", "Covered By Your Grace", "Amatic SC", "Shadows Into Light"]
// Stable font IDs keep existing design links and drafts readable.
newFaces.push(...["Anton", "Bagel Fat One", "Bungee", "Caprasimo", "Chewy", "Coiny", "Concert One", "Corben", "DynaPuff", "Fascinate", "Henny Penny", "Lilita One", "Luckiest Guy", "Modak", "Monoton", "Permanent Marker", "Righteous", "Sacramento", "Special Elite", "Yellowtail"])
const faceGroups=[
 ['Pop',[40,41,42,43,44,45,46,47,48,49]],
 ['Retro',[50,51,52,53,54,55,56,57,58,59]],
 ['Scrapbook',[20,21,22,23,24,25,26,27,28,29,18]],
 ['Tangan',[30,31,32,33,34,35,36,37,38,39,0,15,11,14]],
 ['Pixel',[4,5,6,7,8,9]],
 ['Lainnya',[12,10,19,13,16,17,1,2,3]]
]
function drawLetters(c,text,x,y,width,size,font,ink,outline=false){
 if(!text)return
 c.save()
 c.textAlign='center';c.textBaseline='alphabetic';c.font='700 '+size+'px '+fonts[font]
 const m=c.measureText(text),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 const scale=Math.min(1.35,size*.82/(h||size))
 const w=Math.max(m.width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight)
 c.translate(x,y);c.scale(Math.min(scale,width/(w||1)),scale)
 const baseline=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
 c.fillStyle=ink
 if(outline){c.lineWidth=size*(outline===true?.08:outline);c.lineJoin='round';c.strokeStyle=contrast(ink);c.strokeText(text,0,baseline)}
 c.fillText(text,0,baseline);c.restore()
}
function letterLine(c,p,value,x,y,width,size,color,outline=false){
 const mode=p.letter||0
 if(mode===4)return printStrip(c,p,value,x,y,width,size,outline)
 if(!mode){
 if(p.font>=20)return drawLetters(c,value,x,y,width,size,p.font,color,outline)
 c.save();c.fillStyle=color;c.font='700 '+size+'px '+fonts[p.font];c.textAlign='center';c.textBaseline='middle'
 if(outline){c.strokeStyle=contrast(color);c.strokeText(value,x,y,width)}
 c.fillText(value,x,y,width);c.restore();return
 }
 const chars=Array.from(value.trim())
 if(!chars.length)return
 c.save()
 const label=p.id==='label',custom=label?p.color!=='#ffffff':!!p.ink
 const paperInk=label?p.color:p.ink
 const base=custom?(contrast(paperInk)==='#241e33'?'#241830':'#fff6df'):'#fff5df'
 if(mode===3){
 const w=Math.min(width,Math.max(size*1.4,size*.64*chars.length+size*.56))
 pasteAt(c,x,y,-2,()=>{
 ripped(c,-w/2+2,-size*.49+4,w,size,'#21132555',14,6)
 ripped(c,-w/2,-size*.49,w,size,base,40,7)
 drawLetters(c,value,0,0,w*.91,size*.86,p.font,custom?paperInk:'#302240',outline&&.045)
 })
 }else{
 const step=Math.min(size*.82,width/chars.length),unit=Math.min(size,step*1.53)
 const colors=mode===1?['#ffd262','#2f305e','#ff92b3','#ffeeda','#e44840','#99d9c2']:['#f4ecdd','#38312c','#e5cfaa','#f5f3eb','#262225']
 chars.forEach((ch,i)=>{
 if(!ch.trim())return
 const k=(i*7+Math.floor(i/3))%colors.length,bg=custom?base:colors[k]
 const w=step*(i%2?.97:1.03),h=unit*(1+.055*(i%3))
 pasteAt(c,x+(i-(chars.length-1)/2)*step,y+unit*[0,-.047,.042,.01][i%4],[-6,4,-3,7,-4,2][i%6],()=>{
 ripped(c,-w/2+1,-h/2+4,w,h,'#26183255',i+3,3)
 ripped(c,-w/2,-h/2,w,h,bg,i+13,mode===2?5:2)
 if(mode===2)for(let line=0;line<4;line++)zBox(c,-w*.43,-h*.41+line*h*.256,w*.86,1,contrast(bg)+'25')
 drawLetters(c,ch,0,0,w*.86,h*.87,p.font,custom?paperInk:contrast(bg),outline&&.035)
 })
 })
 }
 c.restore()
}
function refreshSamples(){panel.querySelector('.letterMenu')?.redraw?.()}
function fontGrid(parent,selected,apply){
 const isLabel=parent===panel,model=isLabel?state.items[chosen]:state
 const input=$(isLabel?'labelText':'caption')
 const root=document.createElement('div'),nav=document.createElement('div'),box=document.createElement('div'),styles=document.createElement('div')
 root.className='letterMenu';nav.className='faceGroups';styles.className='paperStyles';box.className='fontGrid'
 const classic=!isLabel&&paperOf(state)&&state.cutout
 root.append(styles)
 const mag=model.letter===4?magazineEditor(root,model,input):null
 const current=()=>mag?mag.active():selected
 let active=selected>=20?faceGroups.findIndex(g=>g[1].includes(selected)):0
 function tabs(){
 Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-pressed',active===i))
 box.replaceChildren()
 for(const i of faceGroups[active][1]){
 const name=familyNames[i]
 const b=button(name,()=>{
 const y=box.scrollTop,index=active
 if(mag){mag.choose(i);tabs();box.scrollTop=y;return}
 apply(i)
 const next=panel.querySelector('.fontGrid')
 if(next){next.setGroup(index);next.scrollTop=y}
 },null,'fontOption')
 const cv=canvas(340,78)
 b.title=b.ariaLabel=name;b.dataset.face=i;b.prepend(cv);b.setAttribute('aria-pressed',current()===i)
 box.append(b)
 }
 box.repaint()
 }
 box.repaint=()=>{
 const text=mag?mag.sample():Array.from(input.value.trim()||'Kedipita').slice(0,13).join('')
 for(const b of box.children){
 const cv=b.firstChild,c=cv.getContext('2d')
 c.clearRect(0,0,cv.width,cv.height)
 drawLetters(c,text,170,39,310,61,+b.dataset.face,'#fff0c7')
 }
 }
 box.setGroup=index=>{active=index;tabs()}
 input.addEventListener('input',box.repaint)
 for(let i=0;i<faceGroups.length;i++){
 const b=button(faceGroups[i][0],()=>{box.setGroup(i);box.scrollTop=0},null,'fontTab')
 nav.append(b)
 }
 for(const [i,name] of ['Polos','Gunting','Koran','Pita','Majalah'].entries()){
 const b=button(name,()=>{
 const index=active,y=box.scrollTop
 commit(()=>{model.letter=i;if(i===4)studioStats("feature","magazine");if(i===4)model.pieces=makeStrip(glyphs(input.value),model.pieces);if(!isLabel){model.custom=true;if(paperOf(model))model.cutout=false}})
 const next=panel.querySelector('.fontGrid');if(next&&i!==4){next.setGroup(index);next.scrollTop=y}
 },null,'letterOption')
 b.setAttribute('aria-pressed',!classic&&(model.letter||0)===i);b.ariaLabel='Gaya '+name
 const cv=canvas(154,74)
 letterLine(cv.getContext('2d'),{letter:i,font:20},'Abc',77,37,130,48,'#fff3dd')
 b.prepend(cv);styles.append(b)
 }
 root.append(nav,box);parent.append(root)
 root.redraw=()=>{box.repaint();mag?.paint()}
 root.showFace=()=>{
 active=Math.max(0,faceGroups.findIndex(g=>g[1].includes(current())))
 tabs();box.scrollTop=0
 requestAnimationFrame(()=>{
 const b=box.querySelector('[aria-pressed=true]')
 if(b&&box.isConnected&&!box.scrollTop&&b.offsetTop+b.offsetHeight>box.clientHeight)box.scrollTop=b.offsetTop
 })
 }
 if(mag||selected>=20)root.showFace()
 else tabs()
}
