// IDs 0–83 belong to previous editions. Keep links and local drafts compatible.
const paperThemes=[
 // Theme, headline, note, paper, ink, accent, trim, ephemera, layout, motif
 ['Mixtape','Mixtape','play it again','192949','f6cf71','db5268','96c4ef','vinyl headphones cassette music silverStar','music','grid'],
 ['Matinee','Matinee','admit two','812736','ffc663','172237','ffe7c7','popcorn clapper film ticket silverStar','film','curtain'],
 ['Headliner','ENCORE','one more song!','19171f','f89139','fd473a','fee08e','guitar labelStar mic vinyl flame','gig','plain'],
 ['Orbit','ORBIT','lost in space','202042','b3d6ff','9362dd','fff09c','planet silverStar rocket ufo moon','space','glint'],
 ['Level Up','PLAY!','insert coin','472285','c7fb60','ff7aa9','6bdfed','console pixel game floppy alien','game','checker'],
 ['Disco Club','DISCO','after midnight','461b54','ff9ccc','80c5fe','ffe3a0','disco cd lips shoes chrome','disco','grid'],
 ['Air Mail','Bon Voyage','somewhere new','d6dfdf','17345b','b63942','ffcc94','plane post passport stamp cloud','mail','plain'],
 ['Tide Club','Salty Air','meet me at sea','68c6cd','174569','ffe595','ff7956','shell sunshade dolphin wave sun','sea','waves'],
 ['Campfire','Camp Out','under the stars','274636','fbd27a','dc7549','aad6bb','pine moon flame fox foilStar','camp','plain'],
 ['Flower Shop','Bloom','pick your own','f3dec1','324831','c53354','fda477','peony butterfly tulip bee daisies','garden','gingham'],
 ['Dog Park','WOOF!','good dogs only','ffd464','3a2640','347e92','fff0ca','dog paw ball paw boneTag','park','dots'],
 ['Book Club','Book Club','just one more page','6a3731','efd994','bb7255','b9d7ac','books pencil notebook letter quill','book','ruled'],
 ['Kopi Susu','Kopi Susu','jam istirahat','dbb288','402520','9d4634','fff3d2','coffee toast moka doughnut bean','cafe','gingham'],
 ['Matcha','Matcha','slow sips','98b679','233e31','f3acd2','fff0c2','tea leaf frog flower leaf','tea','grid'],
 ['Berry Jam','Berry Jam','made with love','faacc0','a01a35','3c6e51','fff5da','berry pinkBow cherries basket sparkleHeart','jam','gingham'],
 ['Slice Club','Slice!','extra cheese','b73125','ffe075','25583a','fff2d9','pizza flame soda fries labelStar','pizza','checker'],
 ['Ramen Bar','RAMEN','open till late','1b333e','f9a644','eb493c','fbebca','ramen lantern sushi flame fish','ramen','lines'],
 ['Sundae','Sundae','double scoop','bfe9e0','713464','fc82a5','fff098','gelato cherry doughnut candy balloon','sundae','bubble']
].map(([name,title,note,base,ink,red,light,icons,kind,pattern])=>({name,title,note,base:'#'+base,ink:'#'+ink,red:'#'+red,light:'#'+light,icons:icons.split(' '),kind,pattern}))
const paperStart=frames.length, paperPage=groups.length
groups.push('Kolase · Pop','Kolase · Jalan','Kolase · Jajan')
paperThemes.forEach(t=>frames.push([t.name,t.base,t.title,t.icons.join(','),t.pattern,'',16]))
const paperOf=s=>paperThemes[s.frame-paperStart]
const scraps={vinyl:'Piringan hitam',cassette:'Kaset pita',passport:'Paspor',pine:'Pohon pinus',foilStar:'Bintang emas',ball:'Bola tenis',boneTag:'Tulang',letter:'Surat cinta',quill:'Bulu pena',moka:'Moka pot',bean:'Biji kopi',soda:'Minuman soda',lantern:'Lampion'}
Object.assign(stickers,scraps)
stickerSets.Scrapbook=Object.keys(scraps)
const ivory='#fff3db',coal='#201e2b'
function paperPath(c,d,fill,border,width=1){
 const path=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(path)}
 if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke(path)}
}
function scrapObject(c,id){
 const box=(x,y,w,h,col,r=0)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()}
 const circle=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
 const path=(...args)=>paperPath(c,...args)
 const grad=(colors,x=0,y=0,w=100,h=100)=>{let v=c.createLinearGradient(x,y,w,h);colors.forEach((color,i)=>v.addColorStop(i/(colors.length-1),color));return v}
 const metal=grad(['#34343b','#ede1cb','#7d838e','#fff6e4','#939398','#4c525d'],10,3,90,3)
 const red='#d84337'
 const txt=(text,x,y,size,color,f='DM')=>{c.fillStyle=color;c.font='700 '+size+'px '+f;c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y)}
 if(id==='vinyl'){
 circle(50,50,49,ivory)
 circle(50,50,47,grad(['#10121b','#242630','#67626c','#12131a','#34333e','#16161b']))
 for(let r=19;r<47;r+=2){c.strokeStyle=r%4===1?'#ffffff40':'#0006';c.lineWidth=.65;c.beginPath();c.arc(50,50,r,0,Math.PI*2);c.stroke()}
 circle(50,50,18,red);circle(50,50,15,'#a92f33');circle(50,50,9,red);txt('SIDE A',50,40,4,ivory);circle(50,50,3,ivory)
 }else if(id==='cassette'){
 box(1,17,98,66,ivory,6);box(3,19,94,62,coal,4);box(8,24,84,41,'#f5dcb1',3)
 for(let i=0;i<4;i++)box(8,49+i*4,84,4,['#f1b436','#e47934',red,'#8b2d3d'][i])
 box(20,37,60,19,coal,9);box(39,41,22,10,'#92837f',2)
 for(let x of [30,70]){circle(x,46,7,ivory);circle(x,46,4,'#191925')}
 path('M18 79L23 69H77L82 79Z','#46434a')
 for(let x of [27,40,60,73])circle(x,75,2.2,coal)
 txt('MY FAVORITES',50,30,8,coal,'F18');txt('A',14,31,10,coal)
 }else if(id==='passport'){
 box(14,3,72,94,ivory,6);box(16,5,68,90,'#1d3657',5);box(20,5,1,90,'#ffffff40')
 txt('PASSPORT',51,25,10,'#efce82','Georgia')
 c.strokeStyle='#eaCA76';c.lineWidth=1.4
 for(let r of [8,17]){c.beginPath();c.ellipse(51,54,r,17,0,0,Math.PI*2);c.stroke()}
 path('M34 54H68M36 47H66M36 61H66M51 37V71',null,'#efce82',1);box(44,80,13,7,'#efce82');circle(50,83,2,coal)
 }else if(id==='pine'){
 path('M49 2L74 36H65L85 60H72L96 84H58V98H42V84H5L27 60H16L36 36H26Z','#226052',ivory,4)
 path('M50 7V82H88L66 59H80L59 34H68Z','#163d34')
 path('M50 40L39 31M50 57L30 44M50 72L28 62M50 96V26L60 20M50 49L64 40M50 67L70 57',null,'#ffcb83',2)
 }else if(id==='foilStar'){
 const pts=[]
 for(let i=0;i<10;i++){let a=Math.PI*i/5-Math.PI/2,r=i%2?22:48;pts.push([50+Math.cos(a)*r,50+Math.sin(a)*r])}
 path('M'+pts.join('L')+'Z','#efb938',ivory,5)
 for(let i=0;i<10;i++)path('M50 50L'+pts[i]+'L'+pts[(i+1)%10]+'Z',i%2?'#ba7620':grad(['#be8137','#fff7aa','#e7951e']))
 }else if(id==='ball'){
 circle(50,50,48,ivory);circle(50,50,45,grad(['#fafc84','#b7d543','#618b40']))
 path('M16 21Q68 49 16 79M84 21Q32 49 84 79',null,ivory,5)
 }else if(id==='boneTag'){
 path('M21 34C10 8 -11 39 9 50C-8 64 16 89 24 65H76C84 89 108 64 91 50C111 39 90 8 79 34Z',ivory,'#603e34',3)
 txt('GOOD BOY',50,50,10,'#974230','F17')
 }else if(id==='letter'){
 box(4,17,92,66,ivory,2);path('M5 81L50 40 95 81M5 18L50 62 95 18','#fff9e7','#b69e8b',1.8)
 path('M50 46C30 32 26 55 50 68C74 55 70 32 50 46',red)
 }else if(id==='quill'){
 path('M14 87Q2 37 89 4L76 40 58 44 71 46 54 64 37 64 43 70Z','#80987e',ivory,3)
 path('M5 97L76 17M32 66L53 59M48 48V32',null,'#253e32',2.3)
 }else if(id==='moka'){
 path('M63 28Q105 17 78 67',null,coal,9)
 path('M20 20H73L64 59 75 91H20L29 59 20 35 6 25Z',metal,coal,2)
 path('M15 19L47 7 77 19Z',metal,coal,2);box(41,3,13,9,coal,2);box(26,55,42,7,coal,1);circle(55,69,3,coal)
 }else if(id==='bean'){
 c.beginPath();c.ellipse(50,50,34,47,.55,0,Math.PI*2);c.fillStyle=grad(['#a46641','#673525','#2b170e']);c.fill()
 path('M21 84Q58 69 49 47Q46 28 78 15',null,'#e3b681',4)
 }else if(id==='soda'){
 path('M51 32V13L71 3',null,ivory,8);path('M51 32V13L71 3',null,red,4)
 path('M18 26H82L74 96H26Z',ivory,coal,2);box(13,23,74,7,ivory,3);path('M21 40H79L75 78H25Z',red);txt('Cola',49,57,22,ivory,'F13')
 }else if(id==='lantern'){
 box(32,2,36,96,coal,3);box(15,11,70,78,grad(['#982326','#ff5745','#a51d24']),23)
 for(let y=18;y<=82;y+=6)box(18,y,64,1,'#73131286')
 txt('24H',50,52,27,ivory,'F17')
 }
}
function ripped(c,x,y,w,h,fill,seed,edge=4){
 const p=new Path2D()
 let n=seed+324
 const jitter=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5)*edge
 p.moveTo(x,y)
 for(let i=0;i<w;i+=8)p.lineTo(x+i,y+jitter())
 for(let i=0;i<h;i+=9)p.lineTo(x+w+jitter(),y+i)
 for(let i=w;i>0;i-=8)p.lineTo(x+i,y+h+jitter())
 for(let i=h;i>0;i-=9)p.lineTo(x+jitter(),y+i)
 p.closePath();c.fillStyle=fill;c.fill(p)
}
function pasteAt(c,x,y,angle,fn){c.save();c.translate(x,y);c.rotate(angle*Math.PI/180);fn();c.restore()}
function paperType(c,text,x,y,width,size,theme,seed,inks){
 const chars=Array.from(text)
 if(!chars.length)return
 const {base,red,ink,light}=theme
 const swatches=[[ivory,coal],[ink,contrast(ink)],[red,contrast(red)],[light,contrast(light)],[coal,ivory],[ivory,red]]
 const faces=['Georgia','F10','F16','F17','F15','F12','F18','DM']
 const step=Math.min(width/chars.length,size*.87)
 size=Math.min(size,step*1.56)
 chars.forEach((ch,i)=>{
 if(!ch.trim())return
 const idx=i+seed,j=(idx*5+Math.floor(idx/4))%faces.length
 let [bg,fg]=swatches[(idx*7+Math.floor(idx/5))%swatches.length]
 if(inks){fg=inks;bg=contrast(fg)=== '#241e33'?coal:ivory}
 const w=step*(1.01+.025*(idx%4)),h=size*(.94+.056*(idx%3))
 pasteAt(c,x+(i-(chars.length-1)/2)*step,y+size*[0,-.06,.045,-.035,.035][idx%5],[-8,4,-2,6,-5,7,-3][idx%7],()=>{
 ripped(c,-w/2+3,-h/2+6,w,h,'#24162743',idx)
 ripped(c,-w/2-2,-h/2-2,w+4,h+4,ivory,idx,5)
 ripped(c,-w/2,-h/2,w,h,bg,idx+2)
 c.fillStyle=fg;c.font='700 '+size+'px '+faces[j];c.textAlign='center';c.textBaseline='alphabetic'
 const metrics=c.measureText(ch),hh=metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent
 const scale=Math.min(1,h*.84/(hh||size))
 c.scale(1,scale);c.fillText(ch,0,(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2,w*.9)
 })
 })
}
let pulp
function paperBacking(c,s,g,t){
 const {width:w,height:h,foot}=g
 const b=h-foot
 if(!pulp){
 pulp=canvas(196);const ctx=pulp.getContext('2d'),data=ctx.createImageData(196,196)
 let n=402;for(let i=0;i<data.data.length;i+=4){
 n=Math.imul(n,1664525)+1013904223>>>0
 data.data[i]=data.data[i+1]=data.data[i+2]=n&1?255:0
 data.data[i+3]=(n>>>24)%37
 }
 ctx.putImageData(data,0,0)
 }
 c.save()
 const tape=(x,y,r,color,width=206)=>pasteAt(c,x,y,r,()=>{c.globalAlpha=.81;ripped(c,-width/2,-26,width,54,color,19,8);c.globalAlpha=1})
 const box=(x,y,l,v,col)=>{c.fillStyle=col;c.fillRect(x,y,l,v)}
 if(s.decor){
 const kind=t.kind
 const paper=['mail','book','tea','cafe','garden','jam','camp'].includes(kind)
 c.save()
 c.translate(paper?-85:600,b+105);c.rotate(paper?-.13:-.19)
 ripped(c,0,0,700,370,paper?'#f7e9ca':'#e0dccf',303,27)
 c.fillStyle='#3027398c';c.font='12px Georgia'
 for(let i=0;i<15;i++)for(let j=0;j<3;j++)c.fillText(['Sunday edition    •    Letter from home','Notes on finding a little bit of magic','Every moment becomes a memory.'][i%3],j*213+5,20+i*15)
 c.restore()
 if(['film','music','gig'].includes(kind)){
 let x=kind==='gig'?898:8
 box(x,0,94,h,'#16141d')
 for(let y=0;y<h;y+=36)for(let v of [x+7,x+72])box(v,y,15,21,'#f3ebca')
 for(let y=0;y<h;y+=78)box(x+26,y,42,69,'#39323b')
 }else if(kind==='mail'){
 for(let i=-90;i<h+90;i+=87)for(let x of [0,948])pasteAt(c,x,i,26,()=>{box(-24,-11,104,34,i%2?t.ink:t.red)})
 }else if(['game','park','pizza','disco'].includes(kind)){
 for(let i=0;i<2;i++)for(let j=0;j<h/39;j++)box((kind==='park'||kind==='pizza'?0:922)+i*39,j*39,39,39,(i+j)%2?ivory:coal)
 }else if(['sea','sundae','garden'].includes(kind)){
 for(let j=0;j<2;j++){c.beginPath();for(let i=0;i<h;i+=50){c.moveTo(j?998:2,i);c.arc(j?998:2,i,32,0,Math.PI*2)}c.fillStyle=ivory;c.fill()}
 }else if(kind==='space'){
 for(let j=0;j<89;j++){const x=(j*313)%1000,y=(j*443)%h;box(x,y,5,5,ivory);if(j%4===0){box(x-8,y,21,4,t.ink);box(x,y-8,4,21,t.ink)}}
 }else if(kind==='ramen'){
 for(let j=0;j<2;j++)for(let i=0;i<h;i+=42){const x=j?923:34;box(x,i,41,41,t.red);box(x+8,i+8,25,25,coal);box(x+11,i+11,19,19,t.ink)}
 }else{
 pasteAt(c,42,h*.45,-2,()=>{ripped(c,-34,-h*.6,67,h*1.3,t.red,29,12)})
 for(let i=0;i<h;i+=34)box(44,i,3,16,ivory)
 }
 tape(117,178,-39,t.light);tape(889,b+20,-35,t.red);tape(905,142,25,'#e3d3b4')
 }
 for(let cell of g.cells){
 const {x,y,w}=cell
 c.save();cellPath(c,x-10,y-10,w+20,(s.radius??3)+9,s.shape)
 box(0,0,1000,h,ivory);c.restore()
 }
 c.fillStyle=c.createPattern(pulp,'repeat');c.fillRect(0,0,w,h)
 c.restore()
}
function paperFront(c,s,g,t){
 const k=s.frame-paperStart
 const b=g.height-g.foot,v=t.icons
 c.save()
 c.textAlign='center';c.textBaseline='middle'
 const tag=(x,y,w,h,label,a,color,face='F18')=>pasteAt(c,x,y,a,()=>{
 ripped(c,-w/2+5,-h/2+6,w,h,'#1d1a224f',k)
 ripped(c,-w/2,-h/2,w,h,color,k,6)
 c.strokeStyle=c.fillStyle=contrast(color);c.lineWidth=2;c.strokeRect(-w/2+6,-h/2+6,w-12,h-12)
 c.font='700 '+h*.59+'px '+face;c.fillText(label,0,1,w-28)
 })
 const put=(id,x,y,size,rot=0)=>{c.save();c.shadowColor='#17142256';c.shadowOffsetY=3;sticker(c,id,x,y,size,rot);c.restore()}
 const titleY=114
 const title=Array.from(s.text).slice(0,50).join('')
 if(s.decor){
 const L=[89,97,94,105,88,106],R=[906,917,902,899,907,887],i=k%6
 const anchors=[
 [[119,155,223,-14],[906,196,171,15],[142,b+39,270,-9],[935,b*.68,121,12],[870,b+76,201,12]],
 [[87,200,164,-18],[866,135,222,11],[883,b+43,216,-8],[99,b-110,176,15],[153,b+79,207,-8]],
 [[108,b-10,269,15],[904,152,166,-7],[912,b-96,182,9],[876,b+71,215,-14],[80,174,164,8]],
 [[148,135,254,-11],[884,202,193,17],[853,b+31,267,10],[119,b+56,181,-13],[924,b*.59,105,16]],
 [[130,b+59,254,-11],[101,171,180,9],[902,149,204,11],[895,b-22,172,-16],[913,b*.63,116,12]],
 [[878,148,223,12],[110,180,213,-13],[87,b-89,141,-12],[874,b+42,237,7],[126,b+45,197,12]]
 ][i]
 if(['camp','garden','tea','sea','gig','sundae'].includes(t.kind)){
 const id=({camp:'pine',garden:'tulip',tea:'leaf',sea:'shell',gig:'music',sundae:'cherry'})[t.kind]
 for(let j=0;j<3;j++)put(id,65+j*48,b+130-(j%2)*53,103+j*12,(j-1)*19)
 }
 const side=['SIDE A','35 MM','LIVE','MOON','P1','DANCE','VIA AIR','WAVE','NORTH','FLEUR','WALK','VOL. 1','BREW','GREEN','FRESH','HOT','24 H','SWEET'][k]
 tag(i%2?R[i]:L[i],(b+196)*.5,197,57,side,i%2?85:-86,ivory,'F17')
 for(let j=0;j<v.length;j++)put(v[j],...anchors[j])
 put(i%2?'foilStar':'silverStar',i%2?77:922,b*.44,101,14)
 pasteAt(c,i%2?116:878,b+152,i%2?5:-4,()=>{
 c.fillStyle=ivory;c.fillRect(-77,-19,154,44)
 for(let j=0;j<34;j++)if(j%4!==1){c.fillStyle=coal;c.fillRect(-69+j*4,-14,1+(j*k+2)%4,33)}
 })
 }
 if(s.cutout!==false){
 const letters=Array.from(title)
 if(letters.length<=16)paperType(c,title,500,titleY,710,s.size*1.46,t,k+s.mix,s.ink)
 else{
 let at=Math.ceil(letters.length/2)
 const gap=letters.findIndex((v,i)=>v===' '&&Math.abs(i-at)<=3)
 if(gap>0)at=gap
 const size=Math.min(72,s.size*1.46)
 paperType(c,letters.slice(0,at).join('').trim(),500,73,695,size,t,k+s.mix,s.ink)
 paperType(c,letters.slice(at).join('').trim(),500,151,695,size,t,k+s.mix+3,s.ink)
 }
 }
 else{c.fillStyle=s.ink||contrast(s.color);letterLine(c,s,title,500,titleY,650,s.size*1.23,c.fillStyle)}
 if(s.note)tag(448,b+76,s.year?411:472,86,s.note,[-3,2,-1,3,-4,1][k%6],ivory,'F18')
 if(s.year)paperType(c,s.year,s.note?699:500,b+(s.note?136:103),s.note?277:475,s.note?83:119,t,k+4+s.mix)
 if(s.stamp){c.fillStyle=contrast(s.color);c.font='700 29px DM';c.fillText(s.stamp,500,g.height-30,480)}
 c.restore()
}
function startPaper(s,k){
 const t=paperThemes[k-paperStart]
 if(!t)return
 if(!s.photo.some(p=>p.img)&&s.frame<paperStart&&!s.mode)s.layout=0
 if(!s.noteEdited)s.note=t.note
 if(s.year==null)s.year=String(new Date().getFullYear())
 if(s.mix==null)s.mix=0
 if(s.cutout==null)s.cutout=true
}
function paperFields(){
 const box=document.createElement('div')
 box.className='block paperFields'
 box.innerHTML='<div class="row"><label>Catatan<input type="text" maxlength="26" id="paperNote" placeholder="Catatan kecil"></label><label>Tahun<input type="text" maxlength="6" id="paperYear" placeholder="2027"></label></div><div class="row"><label class="row"><input type="checkbox" id="cutToggle">Huruf kolase</label><button id="remix" class="link">'+icon('shuffle')+'Acak huruf</button></div>'
 $('caption').parentNode.after(box)
 for(let [id,key] of [['paperNote','note'],['paperYear','year']]){
 let field=$(id),editing=false;field.value=state[key]
 field.oninput=()=>{if(!editing)record();editing=true;state[key]=field.value;if(key==='note')state.noteEdited=true;draw()}
 field.onblur=()=>editing=false
 }
 if(state.letter===4)$('remix').closest('.row').style.display='none'
 $('cutToggle').checked=state.cutout
 $('cutToggle').onchange=e=>commit(()=>{state.cutout=e.target.checked;state.letter=0})
 $('remix').onclick=()=>commit(()=>{state.cutout=true;state.letter=0;state.mix=(state.mix+1)%72})
 $('fontBox').parentNode.querySelector('h3').textContent='Jenis huruf · '+fonts.length
 $('caption').parentNode.querySelector('h3').textContent='Judul kolase'
}
function paperTools(){
 const row=document.createElement('div');row.className='paperBar quickZine'
 for(const [label,index] of [['Memory',29],['Scrapbook',23],['Pixel',19],['Musik',21]]){
 const b=button(label,()=>{commit(()=>{page=index;chooseFrame(state,6*page);slot=chosen=-1;zoomTo(1)});reveal()},null,'link')
 const active=index===29?page>=29:index===23?[14,15,16,17,18,23,24,25,26,27,28].includes(page):index===19?[6,13,19,20].includes(page):[21,22].includes(page)
 b.setAttribute('aria-pressed',active)
 row.append(b)
 }
 $('layouts').parentElement.after(row)
 const mix=document.createElement('div');mix.className='paperBar mixer'
 if(!state.mode)mix.append(button('Potong foto',cutSelector,null,'link cutLink'))
 mix.append(mixButton())
 row.after(mix)
 if(state.mv||paperOf(state)||zineOf(state)||state.music){
 const edit=document.createElement('div');edit.className='paperBar'
 edit.append(button(state.music?'Edit lagu':'Edit tulisan',()=>{tab='Teks';controls();panel.scrollTop=0;reveal()},'Teks','link'),button('PNG transparan',paperExport,'download','link'))
 mix.after(edit)
 }
}
function paperExport(){
 const template={...clone(state),items:state.items.filter(p=>p.id!=='photoSticker'),mode:0,layout:state.mode?0:state.layout,clip:null,photo:Array.from({length:6},blank),overlay:true}
 dialog('PNG transparan','<img id="export" class="cutoutPreview" alt="Bingkai dengan area foto transparan"><p class="sub">Hanya bingkai, stiker, dan tulisan. Area kotak-kotak akan transparan. Letakkan foto di bawah PNG ini di editor lain.</p><button class="primary" disabled id="savePaper">Menyiapkan bingkai…</button>')
 const img=$('export'),save=$('savePaper'),cv=canvas(1)
 let url
 modal.addEventListener('close',()=>{if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)},{once:true})
 render(cv,template,1800)
 cv.toBlob(blob=>{
 if(!img.isConnected)return
 if(!blob){save.textContent='Gagal membuat PNG';return}
 url=URL.createObjectURL(blob);img.src=url;save.disabled=false
 save.textContent='Unduh bingkai PNG'
 save.onclick=()=>{const a=document.createElement('a');a.href=url;a.download='Kedipita-'+frames[template.frame][0].replaceAll(' ','-')+'.png';document.body.append(a);a.click();a.remove();studioStats('download','Bingkai PNG')}
 },'image/png')
}
