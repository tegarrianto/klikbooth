// Memoryverse. Six layouts per collection. All coordinates are in print units.
const mvStart=frames.length
const mvSets=[
 ['Retro Desktop','Sky Paint|Dream OS|Pixel Mail|Cloud.exe|Dial Up|Reboot','paint my day|loading love|dear inbox|on cloud nine|call me later|restart here','81bdf9 d4b8fa c4dfb2 93e1fa ffacbf 73cabd','173997', [3,4,5,0,1,2],[1,2,6,3,5,4],[93,94,95,99,103,105,108,111,137,1],6],
 ['Love Archive','Monochrome|Flashback|Two of Us|Proof Sheet|Replay Noir|Stay Still','love archive|last night|you & i|outtakes|on repeat|still here','282735 595253 c9c6c4 292733 191921 44404c','241e2a',[10,11,9,7,11,9],[2,1,4,5,3,7],[39,56,46,95,115,106,143,135],58],
 ['Coffee Date','Kopi Susu|Slow Bar|First Sip|Brunch Club|Café Window|Sunset Latte','kopi berdua|sweet & slow|first sip|brunch club|window seat|sore itu','c59d80 f6dab6 b89568 ebceb7 cba78f e3ac83','734030',[0,1,13,2,0,12],[3,4,1,6,2,8],[8,2,3,5,19,13,143,43,23],59],
 ['Burgundy Letters','Sealed Kiss|Velvet Note|From Paris|Rose Ink|Paper Hearts|Dear Diary','sealed with love|velvet crush|wish you were here|rose letters|forever yours|dear diary','751e35 952f52 64182e a63b55 85203a 5f2232','812139',[18,13,19,21,20,14],[4,2,5,7,0,1],[39,61,32,33,34,46,58,59,48],57],
 ['Our Little World','Us Again|Sunday Club|Pink Promise|Just Peachy|Picnic Stories|Puppy Love','our little world|lazy sunday|pinky promise|peach please|outside today|good company','b9caee f1dc96 f6bad6 f3bc97 c0dfc0 b7d5ec','48395b',[13,17,16,14,15,1],[8,3,0,6,4,2],[125,124,131,123,31,135,10,64,101],41],
 ['City Memories','Last Train|Street Light|Blue Hour|Day Ticket|Sunday Market|Postcode','city memories|late night|blue hour|one way|jalan santai|love from here','e3d4b5 222436 6795b8 eeb484 f4d687 9cc5bf','172e52',[7,11,22,23,8,6],[5,2,8,3,6,1],[117,118,107,90,100,57,40,46,14],40],
 ['Photo Dump','Messy Roll|Extra Takes|After Class|Just Because|Camera Roll|Weekend File','photo dump|no context|after class|just because|off the record|weekend.zip','ffd7be bde4f5 e1d6ba ccd5b7 f1c4e1 e0eaf0','373849',[6,8,7,24,9,1],[7,5,6,8,1,4],[109,104,106,21,145,44,53,97,96],55],
 ['Denim Pocket','Pocket Notes|Midnight Denim|Jeans Diary|Patchwork|Blue Pocket|Red Stitch','denim pocket|midnight denim|blues on film|patch me up|in my pocket|red thread','355383 142444 496a9e 6588ae 243d68 532844','233759',[3,4,5,3,4,5],[3,7,1,2,8,6],[30,42,33,34,99,49,50,136,91,47],46],
 ['Digicam Diary','Blue Compact|Pink Flash|Silver Shot|Night Cam|Lucky Lens|Candy Zoom','digicam diary|flash on|film memories|low light|point & shoot|candy zoom','223e64 ffbcd6 c7ccda 241836 b0d5ae e2baf4','293450',[4,14,9,22,15,12],[9,0,9,4,9,1],[30,34,62,91,78,44,46,95,50,107],42],
 ['Receipt & Garden','Receipt Memories|Cherry Picnic|Lazy Cat Garden|Garden Bill|Fruit Stand|Meadow Nap','receipt memories|cherry picnic|lazy cat garden|flower market|sweet receipt|slow afternoon','e6cfad ffdfd8 729744 8da568 ffdf9d 9abc71','374832',[2,15,27,26,16,28],[3,4,8,2,5,1],[36,0,120,60,8,1,121,62,7,124],43]
]
const mvStyles=['Polaroid','Foto polos','Film 35','Paint','Pop-up','Struk','Prangko','Jahit','Klip','Digicam']
const mvCams=['Azure Mini','Rose Zoom','Silver 02','Onyx Pro','Pistachio','Lilac Snap','Tangerine','Pearl White','Crimson','Midnight']
const mvTunes=['CD desktop','Vinyl','Kaset','Karaoke','Struk lagu','Radio','Kartu kaca','Gelombang','Pita film','Compact disc','Pianola','Status pixel','Konser','Label hati','Minimal']
const mvTextures=['Kraft','Kertas daur ulang','Struk termal','Denim','Selvedge','Chambray','Kertas kotak','Koran','Buku tulis','Grain film','Halftone','Fotokopi','Satin','Beludru','Renda','Gingham merah','Gingham pastel','Taplak piknik','Kertas surat','Marmer','Hati timbul','Kanvas','Debu bintang','Karcis','Gabus','Langit retro','Botani','Rumput','Aster','Vinyl']
const mvPlans=[
 [[500,716,694,-4]],
 [[369,452,463,-9],[630,980,478,8]],
 [[512,492,575,3],[274,1038,372,-8],[706,1012,403,7]],
 [[694,366,304,3],[682,738,304,3],[670,1110,304,3],[281,606,374,-7]],
 [[322,498,436,-8],[694,916,463,9]],
 [[289,385,312,-8],[682,421,371,6],[295,805,360,5],[686,923,410,-6],[255,1153,224,-8],[572,1194,173,6]],
 [[322,466,422,-5],[708,443,330,6],[314,998,342,-10],[669,986,432,5]],
 [[261,372,280,-5],[660,380,302,5],[288,728,282,-5],[624,735,297,5],[317,1080,284,-5],[596,1087,296,5]],
 [[655,628,527,5],[242,398,283,-7],[203,745,275,-6],[240,1084,272,6]],
 [[458,417,428,-6],[468,1005,441,6]]
]
const mvSkins=[[3,4,3,4],[2,0,1],[0,8,6],[8,0,6],[6,0,7],[2,5,1],[0,2,8,1],[7,0,7],[9],[5,0,6]]
const mvCatalog=[]
mvSets.forEach(([category,names,titles,palette,accent,textures,plans,deco,font],group)=>{
 groups.push('Memoryverse · '+category)
 names.split('|').forEach((name,i)=>{
 const title=titles.split('|')[i],base='#'+palette.split(' ')[i]
 const ids=Array.from({length:5},(_,j)=>'real'+deco[(j*3+i)%deco.length])
 if(group===9&&i===2)ids.splice(0,5,'real60','real62','real120','real121','real55')
 if(group===9&&i===1)ids.splice(0,5,'real0','real1','real32','real13','real60')
 frames.push([name,base,title,ids.join(','),'plain','',font])
 mvCatalog.push({group,i,ids,texture:group===0&&i===0?25:textures[i],plan:plans[i],ink:'#'+accent})
 })
})
const mvFor=s=>mvCatalog[s.frame-mvStart]
function mvCells(t,plan=t.plan){
 return mvPlans[plan].map(([x,y,w,angle],i)=>{
 const skins=mvSkins[t.group],skin=skins[i%skins.length]
 const f=skin===9&&plan!==9?.73:skin===3||skin===4?.88:skin===5?.89:1
 return {x,y,w:Math.round(w*f),angle,skin,cam:(t.i+i*5)%10,z:i*3,shadow:12}
 })
}
function mvSet(s,t,plan=t.plan){
 const cells=mvCells(t,plan)
 s.layout=[0,0,1,2,3,3,5][cells.length]
 s.mv={cells,head:{x:500,y:108,w:800,angle:t.group===0?0:-3,z:22},texture:t.texture,strength:74,plan}
 if(t.group===7)s.mv.pocket={x:500,y:1260,w:1020,angle:0,z:19}
}
function mvWidget(k=0,x=500,y=.87,w=510,angle=0){
 return {id:'player',model:k,x,y,w,angle,shadow:10,title:'Putar Ulang',artist:'Kedipita',verse:'satu detik jadi cerita'}
}
function mvPopup(){
 return {id:'popup',value:'Love.exe not found!',x:235,y:.665,w:380,angle:-4,shadow:10}
}
function mvChoose(s){
 s.items=s.items.filter(o=>!o.preset)
 delete s.mv
 const t=mvFor(s)
 if(!t)return
 mvSet(s,t)
 const corners=[[92,.084,156,-12],[899,.115,172,14],[92,.81,182,-16],[885,.873,210,10],[t.i%2?93:903,.48,137,12]]
 if(t.group===9&&t.i===2)corners[2]=[732,.787,455,6]
 if(t.group===0)corners[4]=[872,.454,216,12]
 const extras=t.ids.map((id,i)=>{
 const [x,y,w,angle]=corners[i]
 return {id,x,y,w,angle,preset:true,shadow:10}
 })
 if(t.group===0){
 extras[4].id=['pxKitty','pxFrog','pxBun','pxFish','pxKitty','pxBerry'][t.i]
 extras[4].w=140
 extras.push({...mvPopup(),preset:true})
 }
 if(t.group===0||t.group===2||[1,4].includes(t.i)||t.group===9&&t.i===0){
 const side=t.plan===3
 extras.push({...mvWidget(t.group===0?0:(t.group*3+t.i)%15,side?259:499,side?.717:.904,side?426:475,side?-5:1),preset:true})
 }
 s.items=[...extras.slice(0,32-s.items.length),...s.items]
}
function mvGeometry(l,s){
 const m=s.mv,st=s.mode&&l===0?[{...m.cells[0],x:485,y:710,w:m.cells[0].skin===9?520:641,angle:0}]:m.cells
 const cells=st.map(o=>{
 const w=clamp(o.w-((s.padding??48)-48)*.8-((s.gap??30)-30)*.5,1050,85)
 return {x:o.x-w/2,y:o.y-w/2,w,a:o.angle,layer:o}
 })
 return {width:1000,height:1440+(s.music?340:0),contentH:1440,p:s.padding??48,side:cells[0].w,foot:95,cells}
}
const mvImages=[]
async function mvLoad(){
 await Promise.all(Array.from({length:5},async(_,i)=>{
 const image=new Image();image.src='paper-'+i+'.webp'
 await image.decode();mvImages[i]=image
 }))
}
function mvSticker(c,id){
 const k=Number(id.slice(4)),im=mvImages[Math.floor(k/30)]
 if(!im)return
 const w=im.width/5,h=im.height/6
 c.drawImage(im,(k%5)*w,Math.floor((k%30)/5)*h,w,h,0,0,100,100)
}
const mvTiles=new Map()
function mvTile(index){
 if(mvTiles.has(index))return mvTiles.get(index)
 const cv=canvas(384),c=cv.getContext('2d')
 let seed=80+index
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function rule(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 if(index===25){
 const gr=c.createLinearGradient(0,0,0,384);gr.addColorStop(0,'#487be0');gr.addColorStop(.69,'#cceefe');gr.addColorStop(1,'#6ab94b')
 rule(0,0,384,384,gr)
 for(let j=0;j<14;j++){const x=rand()*384,y=rand()*210;for(let n=0;n<23;n++){c.beginPath();c.ellipse(x+rand()*61-30,y+rand()*16,12+rand()*39,rand()*16,.08,0,7);c.fillStyle='#ffffff28';c.fill()}}
 paperPath(c,'M0 273Q84 248 218 279T384 241V384H0Z','#669d3a')
 paperPath(c,'M0 281Q168 245 384 318V384H0Z','#84c938')
 }
 if(index>=26&&index<=28){
 for(let i=0;i<13500;i++){
 const x=rand()*384,y=rand()*384
 c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*10-5,y-rand()*(index===26?24:12))
 c.lineWidth=index===26?5:1.6;c.strokeStyle=['#173e275d','#aace5a64','#3c712c99','#f2ed8b44'][i%4];c.stroke()
 }
 if(index===28)for(let i=0;i<14;i++)sticker(c,'real60',18+rand()*348,19+rand()*346,20+rand()*17,rand()*150)
 }
 if(index>=3&&index<6||index===21){
 for(let y=0;y<384;y+=3)for(let x=0;x<384;x+=4)rule(x,y+(x/4%3),2,2,rand()>.4?'#fff9ee67':'#00011b66')
 for(let j=-384;j<384;j+=index===4?4:8)paperPath(c,'M'+j+' 0l384 384',null,'#fefae831',1)
 if(index===5)for(let y=0;y<384;y+=12)rule(0,y,384,1,'#ffefda77')
 }
 if([6,8,18].includes(index))for(let i=0;i<384;i+=24){
 rule(0,i,384,1,index===18?'#efb08f55':'#17438541')
 if(index===6)rule(i,0,1,384,'#17438541')
 }
 if(index===7)for(let i=0;i<3;i++)for(let j=0;j<90;j++)rule(i*128+8,j*4,60+rand()*55,2,'#34263055')
 if(index===10)for(let x=0;x<384;x+=8)for(let y=0;y<384;y+=8)zBox(c,x,y,4,4,'#cbd1f950','',2)
 if([12,13,19].includes(index))for(let x=0;x<384;x++){
 let r=Math.sin(x*Math.PI/64+Math.sin(x*Math.PI/32)*.8)
 c.strokeStyle=r>0?'rgba(255,240,227,'+r*.26+')':'rgba(40,14,37,'+(-r*.35)+')'
 c.beginPath();for(let y=0;y<=384;y+=4)c.lineTo(x+Math.sin(y*Math.PI/192+Math.sin(x*Math.PI/96))*(index===19?48:14),y);c.stroke()
 }
 if(index===14)for(let x=0;x<384;x+=48)for(let y=0;y<384;y+=48){
 for(let i=0;i<8;i++)pasteAt(c,x+24,y+24,i*45,()=>{c.beginPath();c.ellipse(12,0,11,4,0,0,7);c.lineWidth=2;c.strokeStyle='#fffdf1c7';c.stroke()})
 }
 if(index>=15&&index<=17){
 const col=['#a40020aa','#c6427790','#22519090'][index-15]
 for(let i=0;i<384;i+=index===17?32:48){rule(i,0,18,384,col);rule(0,i,384,18,col)}
 }
 if(index===20||index===22)for(let i=0;i<64;i++)zText(c,index===20?'♥':'✦',24+i%8*48,24+Math.floor(i/8)*48,24,10+rand()*14,'#ffebbe77')
 if(index===23)for(let x=0;x<384;x+=96)for(let y=0;y<384;y+=10)rule(x,y,2,6,'#4938209a')
 if(index===29)for(let i=2;i<270;i+=3){c.beginPath();c.arc(192,192,i,0,7);c.strokeStyle='#fffad749';c.stroke()}
 const grain=[0,1,2,9,11,24].includes(index)
 for(let i=0;i<(grain?24000:4500);i++){
 const x=rand()*384,y=rand()*384
 rule(x,y,index===24?4:1+(i%5===0?rand()*5:0),index===2?.55:index===24?3:1,i%2?'#ffffed51':'#21122b4c')
 if([0,1,2,11].includes(index)&&i%12===0)rule(x,y,rand()*(index===2?178:18),1,index===11?'#140d1557':'#54331224')
 }
 if(mvTiles.size>=7)mvTiles.delete(mvTiles.keys().next().value)
 mvTiles.set(index,cv);return cv
}
function mvCover(c,img,w,h){
 const k=Math.max(w/img.width,h/img.height)
 c.drawImage(img,(w-k*img.width)/2,(h-k*img.height)/2,k*img.width,k*img.height)
}
function mvBackdrop(c,s,g){
 const m=s.mv,t=mvFor(s),h=g.height
 backdrop(c,s,g)
 if(s.background&&!s.overlay)mvCover(c,s.background,1000,h)
 if(m.texture>=0&&m.strength){
 c.save();c.globalAlpha=m.strength/100
 const tile=mvTile(m.texture)
 if(m.texture===25)c.drawImage(tile,0,0,1000,h)
 else{const pat=c.createPattern(tile,'repeat');c.scale(1.4,1.4);c.fillStyle=pat;c.fillRect(0,0,715,h/1.4)}
 c.restore()
 }
 if(!s.decor||!t)return
 const k=t.group,a=t.ink
 if(k===0){
 for(let j=0;j<5;j++){
 const x=69,y=241+j*203
 zBox(c,x-35,y-28,42,20,'#fac348','#5f451b',2,3);zBox(c,x-35,y-16,74,47,'#ffe596','#614836',2,3)
 zText(c,['pics','diary','notes','music','misc'][j],x,y+58,90,30,'#fff','F7')
 }
 pasteAt(c,743,236,0,()=>{mvWindow(c,425,174,'Kedipita.exe','#24379c')
 zText(c,'Saving memories...',-177,-9,355,31,'#28233e','F7','left')
 for(let i=0;i<15;i++)zBox(c,-176+i*23,25,18,29,i<11?a:'#eee')})
 zBox(c,0,h-62,1000,62,'#cccbd1','#eee',0,6);zBox(c,12,h-53,154,44,'#ddd','#51455c',0,3)
 zText(c,'▶  Start',86,h-30,124,34,'#262234','F7');zText(c,'12:04 PM',900,h-30,156,31,'#262234','F7')
 }else if(k===7){
 zBox(c,50,0,27,h,'#120c265c')
 c.save();c.setLineDash([13,11])
 for(const x of [41,85,938])zBox(c,x,-10,1,h+20,'','#ebb77a',0,4)
 c.restore()
 }else if(k===3||k===9&&t.i%2===0&&t.i!==2){
 pasteAt(c,692,705,10,()=>{
 ripped(c,-259,-483,518,966,'#fff8e6',22,12)
 if(k===3){
 for(let j=0;j<21;j++)zBox(c,-211,-390+j*41,406,2,'#b3968f7a')
 zText(c,'to my favourite person,',-202,-405,412,37,a,'F33','left')
 }else mvBill(c,456,756,s)
 })
 }else if(k===1||k===5||k===6){
 pasteAt(c,219,449,-8,()=>{ripped(c,-233,-255,466,510,'#fff8e7',12,11)
 zText(c,k===1?'Archive':'Daily Post',0,-189,410,77,'#291e23','F16')
 for(let j=0;j<26;j++)for(let x of [-209,5])zBox(c,x,-124+j*13,198-j%3*12,5,'#32253477')})
 }else if(k===2||k===4){
 pasteAt(c,503,708,5,()=>{ripped(c,-361,-512,722,1024,'#fff8e6b5',24,12);for(let i=0;i<22;i++)zBox(c,-341,-460+i*44,675,2,'#59539945')})
 }
}
function mvWindow(c,w,h,title,color){
 zBox(c,-w/2,-h/2,w,h,'#c9c8c8','#222233',1,5)
 zBox(c,5-w/2,5-h/2,w-10,h-10,'#c9c8c8','#fff',0,4)
 zBox(c,10-w/2,10-h/2,w-20,43,color)
 zText(c,title,18-w/2,32-h/2,w-113,31,'#fff','F7','left')
 zText(c,'− □ ×',w/2-56,33-h/2,79,31,'#fff','F7')
}
function mvBill(c,w,h,s){
 const ink='#39333b'
 zText(c,'RECEIPT',0,-h*.44,w*.85,w*.155,ink,'F58')
 zText(c,s.stamp||'KEDIPITA  /  013',0,-h*.33,w*.87,27,ink,'monospace')
 for(let [j,label] of ['Prints','Flash','Moments','Track','Subtotal','Memories'].entries()){
 zText(c,label,-w*.43,(-.21+j*.075)*h,w*.44,26,ink,'monospace','left')
 zText(c,[s.mv.cells.length+'x','ON',s.text,s.items.find(p=>p.id==='player')?.title||s.songTitle||'Side A','1','∞'][j],w*.43,(-.21+j*.075)*h,w*.36,26,ink,'monospace','right')
 }
 for(let i=0;i<61;i++)zBox(c,w*(i/72-.42),.305*h,1+i%4,h*.104,ink)
 zText(c,'KEEP THIS COPY',0,.47*h,w*.88,21,ink,'monospace')
}
function mvShadow(c,n){
 if(!n)return
 const unit=c.canvas.width/1000
 c.shadowColor='#190e27a1';c.shadowOffsetX=n*unit*.53;c.shadowOffsetY=n*unit;c.shadowBlur=n*unit*1.35
}
function mvCamera(c,w,i){
 const paint=['#4487e3','#f392b1','#bdbfd1','#303237','#9ba','#a891db','#ff8d42','#f2ecdd','#a32237','#343660'][i]
 c.save();c.scale(w/400,w/400)
 const body=c.createLinearGradient(-70,-242,62,245)
 ;['#fff',paint,paint,'#00000099',paint].forEach((k,j)=>body.addColorStop([0,.08,.78,.95,1][j],k))
 const metal=c.createLinearGradient(220,-90,390,77)
 ;['#62626d','#eee','#6d6970','#fff','#9fa2a7'].forEach((k,j)=>metal.addColorStop(j/4,k))
 const ink='#161620'
 zBox(c,-189,-272,122,39,metal,ink,10,5)
 if(i%2)zBox(c,132,-267,128,38,ink,ink,13,5)
 zBox(c,-250,-248,611,498,paint,ink,29+i*2,8)
 zBox(c,-246,-243,602,485,body,'#ffffff8a',27+i*2,4)
 zBox(c,-220,-221,442,443,ink,'#9e9ba2',9,4)
 zText(c,'KDP  /  '+String(i+1).padStart(2,'0'),290,-188,90,24,i===3||i===9?'#fff':ink,'monospace')
 const dial=i%2?-43:76
 for(let [r,col] of [[55,ink],[49,metal],[27,ink],[22,metal]])zBox(c,289-r,dial-r,2*r,2*r,col,'',r)
 zText(c,'OK',289,dial+2,36,18,ink,'monospace')
 for(const y of [-131,162]){zBox(c,244,y,88,34,ink,'',16);zText(c,y<0?'W   T':'▶   ☰',288,y+17,64,20,'#fff','monospace')}
 for(let j=0;j<3;j++)zBox(c,258+j*26,dial>0?-48:67,14,14,j===0?'#ff635f':ink,'',7)
 c.restore()
}
const mvLabels=[
 'Stroberi|Ceri|Croissant|Es matcha|Pancake|Cupcake|Kue stroberi|Botol susu|Kopi|Selai stroberi|Persik|Irisan lemon|Roti mentega|Biskuit hati|Puding|Apel|Anggur|Tart bluberi|Jeruk|Kiwi|Wafel|Es krim|Boba|Macaron|Donat|Sandwich|Cokelat|Telur|Madu|Soda',
 'Pita satin biru|Pita satin pink|Pita beludru|Peniti|Klip kertas|Binder clip|Selotip|Washi tape|Sobekan kraft|Segel lilin|Koran sobek|Renda|Meteran|Gunting|Denim|Kain pink|Liontin emas|Gantungan bintang|Kain kotak|Mutiara hati|Sobekan buku|Bintang perak|Jepit rambut|Kancing|Hati denim|Paku payung|Kuas|Prangko bunga|Surat cinta|Gelang manik',
 'Bunga aster|Mawar kering|Bunga biru|Bunga matahari|Lili|Pakis|Semanggi|Daun oak|Lavender kering|Kapas|Tulip|Bunga kering|Sakura|Kupu biru|Kupu oranye|Jamur|Pinus|Maple|Kerang|Bintang laut|Batu biru|Kuarsa pink|Mutiara|Monstera|Daun pinus|Sukulen|Kaktus|Dandelion|Poppy|Pansy',
 'Kamera digital|CD hologram|Headphone|Komputer retro|Disket|Vinyl|Kaset|Mikrofon|Telepon|Mouse|Film analog|Pita film|HP lipat|Keyboard|Radio|Konsol|TV tabung|Bola disko|Jam saku|Jam dinding|Kamera instan|CD player|Jam beker|Monitor|Mesin tik|Polaroid|Papan film|Taksi|Pesawat kertas|Sepatu roda',
 'Kucing oren|Kucing putih|Kucing hitam|Anjing emas|Kelinci|Boneka beruang|Panda|Penguin|Bebek|Boneka babi|Katak rajut|Anak ayam|Hamster|Anjing putih|Paus|Balon hati|Bintang biru|Bulan emas|Kacamata hati|Mahkota|Sepatu balet|Tas pink|Kantong jeans|Sepatu bot|Keranjang|Payung|Buku|Kaus kaki|Penutup telinga|Topi merah'
]
const mvSections=['Jajan','Jurnal','Botani','Analog','Teman']
mvLabels.forEach((names,i)=>{
 stickerSets['Real · '+mvSections[i]]=names.split('|').map((name,j)=>{
 const id='real'+(30*i+j);stickers[id]=name+' · Real';return id
 })
})
function mvPlayer(c,p){
 const k=p.model,bg=['#cdced1','#212029','#ffc686','#732344','#fffce7','#872e22','#251c44dc','#0c464b','#151619','#bec8ff','#f9f4e5','#1b2740','#f8d827','#f9bddb','#fff'][k],fg=contrast(bg)
 c.save();c.scale(p.w/560,p.w/560)
 if(k===0)mvWindow(c,560,248,'CD Player   •   01','#202a99')
 else if(k===4||k===12)ripped(c,-280,-124,560,248,bg,73,9)
 else zBox(c,-280,-124,560,248,bg,k===6?'#fff':fg,k===2||k===11?3:k===13?83:27,5)
 const left=[0,1,2,5,6,8,9,13].includes(k)
 if(left)sticker(c,['real91','real95','real96','','','real104','real92','','real101','real111','','','','real135'][k],-172,k===0?21:0,167)
 if(k===8)for(let x=-253;x<=256;x+=39)for(const y of [-107,94])zBox(c,x,y,19,14,'#fff')
 if(k===10)for(let x=-263;x<261;x+=22){zBox(c,x,53,20,54,'white',fg,0,1);if((x+263)/22%3)zBox(c,x+15,53,11,31,fg)}
 if(k===12)for(let i=0;i<50;i++)zBox(c,-255+i*10,80,1+i%4,25,fg)
 if(k===7||k===11)for(let i=0;i<40;i++){const h=6+Math.abs(Math.sin(i*3.84))*34;zBox(c,-241+i*12,78-h/2,7,h,k===11?'#97ffca':fg)}
 const x=left?87:0,w=left?318:500,y=k===0?-38:k===8?-64:-78
 zText(c,p.title,x,y,w,45,fg,k===0||k===11?'F7':k===4?'F58':k===13?'F41':'DM')
 zText(c,p.artist,x,y+42,w,28,fg,k===4?'monospace':'DM')
 zText(c,p.verse,x,y+81,w,k===3?39:28,fg,k===3?'F59':'DM')
 if(![7,10,11,12].includes(k)){
 const yy=k===0?70:41
 zBox(c,x-w*.42,yy,w*.84,4,fg)
 zBox(c,x-w*.15,yy-6,17,17,fg,'',9)
 zText(c,k===4?'TRACK  01   /   03:42':'◀◀    Ⅱ    ▶▶',x,yy+29,w,23,fg,'monospace')
 }
 c.restore()
}
function mvPhoto(c,s,g,b,i,editing){
 const o=b.layer,{x,y,w,a}=b,p=s.photo[i],t=mvFor(s)
 if(s.overlay&&activeCut(p)&&p.style==='free')return
 if(!activeCut(p)||p.style!=='free')pasteAt(c,x+w/2,y+w/2,a,()=>{
 const r=w/2,skin=o.skin
 c.save();mvShadow(c,o.shadow)
 if(skin===9)mvCamera(c,w,o.cam)
 else if(skin===3||skin===4)mvWindow(c,w+48,w+168,skin===3?'Untitled - Paint':'img_0'+(i+1)+'.jpg',t?.ink||'#374594')
 else if(skin===5){ripped(c,-r-26,-r-32,w+52,w+162,'#fff9e8',32,9)}
 else if(skin!==1)zBox(c,-r-19,-r-19,w+38,w+(skin===0?84:38),skin===2?'#201921':'#fffaf2')
 else zBox(c,-r-3,-r-3,w+6,w+6,'#fff8ef')
 c.restore()
 if(skin===0)zText(c,'KDP  /  0'+(i+1),0,r+31,w-15,22,'#433346','F58')
 if(skin===2)for(let dx=-r+5;dx<r-10;dx+=26)for(const dy of [-r-15,r+4])zBox(c,dx,dy,13,10,'#ffffef')
 if(skin===3||skin===4){
 zText(c,skin===3?'File    Edit    View    Image':'View    Album    Help',0,-r-14,w-24,22,'#241932','F7')
 if(skin===3)for(let j=0;j<12;j++)zBox(c,-r+j*w/12,r+17,w/12-2,31,[...palette,'red','green','blue','orange'][j],'#353339',0,2)
 else zText(c,'<    01 / 0'+g.cells.length+'    >',0,r+39,w*.7,27,'#231b42','F7')
 }
 if(skin===5){zText(c,s.stamp||'PRINT  #' + (i+1),0,r+30,w*.94,23,'#31252b','F58')
 for(let j=0;j<46;j++)zBox(c,-w*.4+j*w*.017,r+58,1+j%5,44,'#342e30')}
 if(skin===6||skin===7){
 c.setLineDash(skin===6?[5,10]:[14,8]);c.lineWidth=skin===6?7:3;c.strokeStyle=t?.ink||'#383254';c.strokeRect(-r-10,-r-10,w+20,w+20);c.setLineDash([])
 }
 c.translate(-x-r,-y-r)
 if(s.overlay){c.save();cellPath(c,x,y,w,s.radius??3,s.shape);c.clearRect(-1600,-1600,4200,4800);c.restore()}
 else{
 let img=src(s,i)
 if(img)img=processPhoto(editing?previewImage(img):img,s.filter,s.light,s.beauty)
 if(activeCut(p)&&p.style==='paper')zBox(c,x,y,w,w,'#fff9f1')
 else if(activeCut(p))paintPop(c,img,p,b,s,g)
 else paintCell(c,img,p,b,s.radius??3,s.shape,!editing)
 }
 if(skin===8)sticker(c,'real35',x+w*.5,y-9,Math.min(145,w*.37),-7)
 })
 if(activeCut(p))showCuts(c,s,g,editing,i)
}
function mvLayers(s,g){
 const list=s.items.map((p,i)=>({k:'item',i,p,z:p.z??(30+i)})).filter(r=>s.decor||!r.p.preset)
 if(s.mv){
 list.push({k:'head',i:-1,p:s.mv.head,z:s.mv.head.z})
 g.cells.forEach((b,i)=>list.push({k:'photo',i,p:b.layer,z:b.layer.z}))
 if(mvFor(s)?.group===7&&s.decor)list.push({k:'pocket',p:s.mv.pocket||(s.mv.pocket={x:500,y:1260,w:1020,angle:0,z:19}),i:-1,z:s.mv.pocket.z})
 }
 return list.sort((a,b)=>a.z-b.z)
}
function mvDrawLayer(c,s,full,r,editing){
 const {k,p,i}=r,y=k==='item'?p.y*full.height:p.y
 if(k==='photo'){mvPhoto(c,s,{...full,height:full.contentH},full.cells[i],i,editing);return}
 c.save()
 if(k==='item'){
 mvShadow(c,p.shadow)
 if(p.id==='player')pasteAt(c,p.x,y,p.angle,()=>mvPlayer(c,p))
 else if(p.id==='popup')pasteAt(c,p.x,y,p.angle,()=>{
 c.scale(p.w/460,p.w/460);mvWindow(c,460,188,'Oops.exe','#25329e')
 zText(c,'!',-180,14,41,67,'#cf2345','F42')
 zText(c,p.value,22,4,341,32,'#231632','F7')
 zBox(c,-55,37,110,38,'#eee','#363245',1,3)
 zText(c,'OK',0,57,80,26,'#231632','F7')
 })
 else if(p.id==='photoSticker'){if(p.img)pasteAt(c,p.x,y,p.angle,()=>{const f=p.w/Math.max(p.img.width,p.img.height);c.scale(f,f);c.drawImage(p.img,-p.img.width/2,-p.img.height/2)})}
 else if(p.id==='label')paintLabel(c,p,y)
 else sticker(c,p.id,p.x,y,p.w,p.angle)
 }else if(k==='head'){
 if(s.text)pasteAt(c,p.x,y,p.angle,()=>{
 const t=mvFor(s)
 if(s.decor)ripped(c,-p.w/2,-65,p.w,130,'#fff9ea',17,9)
 letterLine(c,s,s.text,0,2,p.w*.91,s.size,s.ink||(s.decor?t?.ink||'#291f43':contrast(s.color)))
 })
 }else if(k==='pocket'){
 pasteAt(c,p.x,y,p.angle,()=>{
 c.scale(p.w/1000,p.w/1000)
 const dy=-134
 zBox(c,-500,dy,1000,545,s.color,'#1b182e',0,9)
 c.fillStyle=c.createPattern(mvTile(3),'repeat');c.fillRect(-500,dy,1000,545)
 for(let y of [dy+21,dy+63]){c.setLineDash([17,9]);c.beginPath();c.moveTo(-500,y);c.lineTo(500,y);c.strokeStyle='#fac27c';c.lineWidth=5;c.stroke()}
 zBox(c,-155,dy+86,310,90,'#de9963','#613322',10,6)
 zText(c,'KEDIPITA',0,dy+132,259,44,'#512f33','F26')
 })
 }
 c.restore()
 if(editing&&k==='item'&&chosen===i)pasteAt(c,p.x,y,p.angle,()=>{
 const h=labelHeight(p)
 c.setLineDash([12,7]);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(-p.w/2,-h/2,p.w,h)
 })
}
// Template data contains normalized placement and style only. Local media is stored separately.
function mvParse(s,d,n){
 const t=mvFor(s),m=d.mv
 if(!m||!Array.isArray(m.cells)||!m.cells.length||m.cells.length>6)return
 const layer=(p,y,limit)=>({x:n(p.x,0,1000,500),y:n(p.y,0,1440,y),w:n(p.w,80,limit,455),angle:n(p.angle,-180,180,0),z:n(p.z,-100,200,0),locked:!!p.locked,shadow:n(p.shadow,0,45,0)})
 s.mv={strength:n(m.strength,0,100,65),texture:n(m.texture,-1,29,-1),plan:n(m.plan,0,9,0),
 head:layer(m.head||{},108,1000),cells:m.cells.map(p=>({...layer(p,720,1000),cam:n(p.cam,0,9),skin:n(p.skin,0,9)}))}
 if(m.pocket)s.mv.pocket=layer(m.pocket,1260,1200)
 s.layout=[0,0,1,2,3,3,5][s.mv.cells.length]
}
function mvName(r){
 const p=r.p
 if(r.k==='head')return 'Judul'
 if(r.k==='pocket')return 'Kantong denim'
 if(r.k==='photo')return 'Foto '+(r.i+1)+' · '+mvStyles[p.skin]
 return p.id==='label'?p.value||'Teks':p.id==='popup'?'Pop-up · '+p.value:p.id==='player'?'Musik · '+p.title:p.id==='photoSticker'?'Stiker foto':stickers[p.id]
}
function mvLayerAt(x,y,g){
 return mvLayers(state,g).reverse().find(({k,i,p})=>{
 if(p.locked)return false
 if(k==='item')return hitObject(p,x-p.x,y-p.y*g.height)
 if(k==='photo'){
 const cut=activeCut(state.photo[i])
 return (cut&&hitCut(state,g,x,y,i)===i)||((!cut||state.photo[i].style!=='free')&&inPrint(g.cells[i],x,y))
 }
 const q=rotatePoint(x-p.x,y-p.y,-p.angle)
 return Math.abs(q.x)<p.w/2&&(k==='head'?!!state.text&&Math.abs(q.y)<71:q.y>-p.w*.134&&q.y<p.w*.4)
 })
}
function mvBump(r,delta){
 const all=mvLayers(state,geom()),i=all.findIndex(e=>e.p===r.p)
 const j=clamp(i+delta,all.length-1,0)
 if(i<0||i===j)return
 const change=()=>{all.splice(i,1);all.splice(j,0,r);all.forEach((e,i)=>e.p.z=i)}
 commit(change)
}
function mvPick(r){
 if(r.p.locked){notify('Buka kunci di Lapisan untuk mengedit.');return}
 chosen=slot=-1
 if(r.k==='photo'){
 if(!src(state,r.i)){pick(r.i);return}
 slot=r.i
 }else if(r.k==='head')tab='Teks'
 else if(r.k==='item'){chosen=r.i;tab='Stiker'}
 else tab='Lapisan'
 refresh();panel.scrollTop=0;reveal()
}
function mvSelect(label,names,value,change){
 const row=document.createElement('label');row.className='row';row.append(label)
 const select=document.createElement('select');select.ariaLabel=label
 names.forEach((name,i)=>select.add(new Option(name,i)))
 select.value=value;select.onchange=()=>commit(()=>change(+select.value))
 row.append(select);panel.append(row);return select
}
function mvTop(){
 const bar=document.createElement('div');bar.className='mvbar'
 const open=(id)=>{slot=chosen=-1;tab=id;refresh();panel.scrollTop=0;reveal()}
 const a=button('Kanvas bebas',()=>{
 if(!state.mv){
 commit(()=>{
 const g=geom()
 state.mv={strength:55,texture:-1,head:{x:500,y:109,w:777,angle:-2,z:22},cells:g.cells.map(({x,y,w,a},i)=>({x:Math.round(x+w/2),y:Math.round(234+946*(y+w/2)/g.contentH),w:Math.round(Math.min(636,w*1170/g.contentH)),angle:a||0,skin:0,cam:i,z:i,shadow:12}))}
 })
 }
 open('Kanvas')
 },'plus','mvbtn')
 const b=button('Lapisan',()=>open('Lapisan'),null,'mvbtn')
 a.setAttribute('aria-pressed',tab==='Kanvas');b.setAttribute('aria-pressed',tab==='Lapisan')
 bar.append(a,b);panel.prepend(bar)
}
function mvRow(...buttons){
 const row=document.createElement('div');row.className='row';row.append(...buttons);panel.append(row);return row
}
function mvAdd(p){
 if(!room())return
 commit(()=>{chosen=state.items.push(p)-1;slot=-1;tab='Stiker'})
 panel.scrollTop=0;reveal()
}
function mvAddWidget(){
 studioStats('feature','music')
 const p=mvWidget(1,500,.48,600)
 if(state.songEdited){p.title=state.songTitle;p.artist=state.songArtist;p.verse=state.lyrics}
 mvAdd(p)
}
function mvConvertPhoto(p){
 const img=activeCut(p)?makeCut(p,p.img,false).cut:p.img
 mvAdd({id:'photoSticker',img,x:500,y:.48,w:355,angle:-6,shadow:10})
}
function mvFile(bg){
 const el=document.createElement('input');el.type='file';el.accept='image/*'
 el.onchange=async()=>{
 if(!el.files.length)return
 const src=URL.createObjectURL(el.files[0])
 try{
 const im=new Image();im.src=src;await im.decode()
 const img=photoCanvas(im)
 if(bg)commit(()=>{state.background=img;state.mv.strength=18})
 else mvAdd({id:'photoSticker',img,x:500,y:.5,w:350,angle:-4,shadow:9})
 studioStats('feature','upload')
 }catch{notify('Gambar gagal dimuat. Coba PNG atau JPG.')}
 finally{URL.revokeObjectURL(src)}
 }
 el.click()
}
function mvSetLayout(index){
 if(!state.mv){state.layout=index;return}
 const m=state.mv,plan=[0,1,2,6,3,7][index]
 const t=mvFor(state)||{group:2,i:0}
 m.cells=mvCells(t,plan);m.plan=plan;state.layout=index;slot=-1
}
function mvShuffle(){
 commit(()=>{
 const m=state.mv
 const free=m.cells.filter(o=>!o.locked)
 const coords=free.map(o=>[o.x,o.y])
 if(free.length>1)coords.push(coords.shift())
 free.forEach((o,i)=>{
 o.x=clamp(coords[i][0]+Math.round(Math.random()*156-78),965-o.w*.35,35+o.w*.35)
 o.y=clamp(coords[i][1]+Math.round(Math.random()*174-87),1390-o.w*.35,169+o.w*.35)
 o.angle=Math.round(Math.random()*28-14)
 })
 for(let p of state.items)if(!p.locked){
 p.x=p.id==='player'?480+Math.floor(Math.random()*90):Math.round(87+Math.random()*826)
 p.y=.12+Math.random()*.77;p.angle=Math.round(Math.random()*38)-19
 }
 })
}
function mvPanel(){
 const m=state.mv
 panel.innerHTML='<div class="row"><h3>Kanvas bebas</h3><button class="link" id="mixNow">Acak komposisi</button></div><p class="sub">Geser foto, judul, atau stiker langsung di kanvas. Ketuk foto untuk mengatur ukuran dan jenis bingkai.</p>'
 $('mixNow').onclick=mvShuffle
 mvRow(button('Widget musik',mvAddWidget,'plus'),button('Stiker foto',()=>mvFile(false),'image'))
 mvRow(button(state.background?'Ganti latar':'Upload latar',()=>mvFile(true),'image'),...(state.background?[button('Hapus latar',()=>commit(()=>delete state.background),'trash')]:[]))
 mvSelect('Tekstur',['Tanpa tekstur',...mvTextures],m.texture+1,i=>{m.texture=i-1;if(m.strength===0)m.strength=65})
 slider('Intensitas tekstur',m.strength,0,100,'%',v=>m.strength=v)
 mvSelect('Komposisi',['Solo','Dua diagonal','Tiga cetak','Strip kanan','Dua acak','Photo dump','Empat','Dua strip','Strip kiri','Digicam ganda'],m.plan??0,i=>{
 m.cells=mvCells(mvFor(state)||{group:2,i:0},i)
 m.plan=i;state.layout=[0,0,1,2,3,3,5][m.cells.length]
 })
 mvSelect('Bingkai semua foto',mvStyles,m.cells[0].skin,v=>m.cells.forEach(p=>{if(!p.locked)p.skin=v}))
 if(m.cells.some(p=>p.skin===9))mvSelect('Kamera semua foto',mvCams,m.cells.find(p=>p.skin===9).cam,v=>m.cells.forEach(p=>{if(!p.locked)p.cam=v}))
 toggle('Dekorasi tema',state.decor,v=>state.decor=v)
 mvRow(button('Pop-up retro',()=>mvAdd(mvPopup()),'plus'),button('Padu padan',openMixer))
 panel.append(button('Bagikan',shareDesign,'share'))
 panel.insertAdjacentHTML('beforeend','<p class="sub">Simpan di Draf untuk menyertakan foto, stiker pribadi, dan latar upload di perangkat ini. Template publik tidak menyertakan media pribadi.</p>')
}
function mvStack(){
 panel.innerHTML='<h3>Lapisan</h3><p class="sub">Elemen teratas tampil paling depan. Ketuk nama untuk mengedit. Kunci menjaga posisi saat digeser atau diacak.</p>'
 const layers=mvLayers(state,geom()).reverse()
 if(!state.mv)panel.insertAdjacentHTML('beforeend','<p class="sub">Pilih Kanvas bebas untuk mengubah susunan foto dan judul bingkai lama.</p>')
 for(const [i,r] of layers.entries()){
 const key=mvName(r),lock=r.p.locked
 const row=document.createElement('div');row.className='mvLayer'
 const act=button(key,()=>mvPick(r),null,'mvlName')
 act.title=key;act.disabled=!!lock||r.k==='pocket'
 const up=button('↑',()=>mvBump(r,1),null,'choice'),down=button('↓',()=>mvBump(r,-1),null,'choice')
 up.ariaLabel='Majukan '+key;down.ariaLabel='Mundurkan '+key
 up.disabled=!!lock||!i;down.disabled=!!lock||i===layers.length-1
 const pin=button(lock?'Buka':'Kunci',()=>commit(()=>r.p.locked=!lock),null,'choice')
 pin.ariaLabel=(lock?'Buka kunci ':'Kunci ')+key;pin.setAttribute('aria-pressed',!!lock)
 row.append(act,up,down,pin);panel.append(row)
 }
 mvRow(button('Tambah musik',mvAddWidget),button('Stiker foto',()=>mvFile(false)))
}
function mvItemTools(p){
 if(p.id==='player'||p.id==='popup'){
 if(p.id==='player')mvSelect('Widget musik',mvTunes,p.model,i=>{p.model=i;delete p.preset})
 for(const [key,label,limit] of p.id==='popup'?[['value','Pesan pop-up',48]]:[['title','Judul lagu',55],['artist','Artis',46],['verse','Potongan lirik',105]]){
 const input=document.createElement('input');input.type='text';input.ariaLabel=input.placeholder=label;input.maxLength=limit;input.value=p[key]||''
 let typing=false
 input.oninput=()=>{if(!typing)record();typing=true;delete p.preset;p[key]=input.value;draw()}
 input.onblur=()=>typing=false;panel.append(input)
 }
 if(p.id==='player')panel.insertAdjacentHTML('beforeend','<small>Widget visual tanpa audio.</small>')
 }
 slider('Bayangan',p.shadow??0,0,45,'',v=>p.shadow=v)
}
function mvPhotoTools(o){
 mvSelect('Bingkai foto',mvStyles,o.skin,i=>o.skin=i)
 if(o.skin===9)mvSelect('Model kamera',mvCams,o.cam,i=>o.cam=i)
 slider('Lebar foto',Math.round(o.w/10),10,100,'%',v=>o.w=v*10)
 slider('Sudut bingkai',o.angle,-180,180,'°',v=>o.angle=v)
 slider('Bayangan bingkai',o.shadow,0,45,'',v=>o.shadow=v)
 toggle('Geser isi di dalam bingkai',!!o.crop,v=>o.crop=v)
}
