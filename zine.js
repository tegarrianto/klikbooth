// Each entry pairs a print treatment with a photo arrangement and an optional song card.
const zineStart=frames.length
groups.push('Scrapbook · Diary','Scrapbook · Poster','Pixel · Worlds','Pixel · Desktop','Musik · Mixtape','Musik · 8-bit','Scrapbook · Studio','Scrapbook · Zine')
const zines=[
 ['Sore Sore','sore di halaman','fff4d9','317348','ruled','book',11,2,'leaf daisies cameraTag butterfly','jurnal kecil'],
 ['Dear Me','dear future me','f5cede','b13458','gingham','post',14,3,'letter tulip pinkBow lipstick','open someday'],
 ['Blue Notes','just us!','b9dcf7','1a4291','grid','pen',12,6,'dolphin star headphones spark','best take'],
 ['Matcha Trip','jalan sebentar','b1cb98','284a36','paper','post',13,1,'moka plane passport leaf','pergi dulu'],
 ['Cat Nap','lima menit lagi','ffdbac','9f4029','dots','book',0,5,'catface paw teddy coffee','jangan dibangunin'],
 ['Kabar Baik','kabar baik','ffd8ee','80185d','heart','chat',19,4,'message hearts smile rose','hari ini seru?'],
 ['Overtime','EXTRA TIME','fff4d5','172e5b','paper','press',17,6,'ball trophy shoes bolt','WEEKEND LEAGUE'],
 ['Loud Cut','NO REHEARSAL','ff592c','241933','checker','pen',10,0,'flame guitar clapper boom','LIVE ON FILM'],
 ['Kota Kita','JALUR PULANG','202f59','ffc754','grid','press',17,3,'cameraTag ticket moon plane','EDISI KOTA'],
 ['Pop Soda','SUGAR RUSH','ffabc6','802967','bubble','pen',12,1,'soda cherry lips shades','extra fizzy'],
 ['Roll 08','CANDID CLUB','232025','d5fa4d','film','press',10,5,'film disco cameraTag foilStar','CONTACT SHEET'],
 ['Hotline','masih bangun?','ccbffd','482a88','star','chat',15,2,'phone message planet heart','00.47  •  dikirim'],
 ['Sunset Run','SUNSET RUN','7750a2','ffd876','plain','world',6,1,'pxCloud pxBerry pxFrog pxLife','STAGE 01',0],
 ['Cloud Hop','CLOUD HOP','8dddf5','1c356a','plain','world',5,5,'pxStar pxBun pxCloud pxWing','STAGE 02',1],
 ['Star Catch','STAR CATCH','191746','ffdc77','star','world',6,3,'pxMoon pxUfo pxStar pxKitty','STAGE 03',2],
 ['Kebun Mini','KEBUN MINI','bbf3b9','234735','gingham','quest',8,2,'pxFlower pxShroom pxFrog pxSprout','+12 XP'],
 ['Deep Save','DEEP SAVE','174e87','a2fff4','waves','quest',6,4,'pxFish pxStar pxLife pxGem','DEPTH 42 M'],
 ['Magic Loot','MAGIC LOOT','633b96','ffe98f','orbit','quest',9,6,'pxGem pxKey pxMoon pxShroom','CHEST 09'],
 ['Pink OS','love.exe','f7bbdf','793765','grid','os',5,2,'pxBow pxMail pxLife pxBun','2 messages'],
 ['Dial Up','online lagi','88b9fa','182479','window','os',8,3,'pxPad pxCloud pxUfo pxStar','connected'],
 ['Cat Chat','MEOW CHAT','ffe4a0','994033','dots','im',7,1,'pxKitty pxFish pxLife pxMail','meow meow?'],
 ['Co-op','PLAYER 02','352f63','b9ff8d','grid','im',6,4,'pxPad pxStar pxLife pxFrog','ready to play?'],
 ['Mint Cam','mintcam.bmp','9bebda','184956','checker','os',7,6,'pxCam pxSprout pxCloud pxStar','camera roll'],
 ['Save Slot','SAVE SLOT','1c284a','ebaff5','star','quest',5,0,'pxKey pxPad pxGem pxLife','SAVED!'],
 ['Biru AM','pukul dua','18264e','a4caef','star','night',14,1,'moon star vinyl planet','SIDE A',-1,0,'Lampu Seberang','Radio Purnama','Kota sudah tidur, kita masih bertukar cerita.'],
 ['Kaset Sore','satu putaran','ffb888','702233','lines','post',11,3,'cassette soda headphones cherry','REWIND',-1,1,'Sisa Jingga','Duo Teras','Simpan sisa jingga di saku jaketmu.'],
 ['B-Side','B-SIDE','251b2a','f6b0dc','film','press',17,5,'mic guitar vinyl disco','GARAGE SESSION',-1,0,'Nada Kedua','Kamar Belakang','Yang fals cuma gitar, rasanya pas.'],
 ['Petal FM','kelopak kecil','ffe4f2','96356e','ruled','book',0,2,'rose pinkBow music letter','for you',-1,1,'Tumbuh Pelan','Radio Taman','Kita mekar di sela hujan hari Senin.'],
 ['Sea Glass','di bibir ombak','b2e6ea','164c6a','waves','pen',13,6,'shell dolphin wave cd','LOW TIDE',-1,0,'Buih di Kaki','Selat Utara','Laut menulis namamu di ujung sepatuku.'],
 ['Last Train','satu halte lagi','363b48','ffcf56','paper','night',18,0,'ticket moon headphones film','LAST CALL',-1,1,'Lewat Tengah Malam','Peron Tujuh','Tambah satu halte, biar ceritamu selesai.'],
 ['Bit Beat','BIT BEAT','412c68','fbceff','grid','os',6,3,'pxPad pxNote pxStar pxLife','track_01.wav',-1,2,'Lompat Beat','Pita Kecil','Dua detak beda tempo, ketemu di reff yang sama.'],
 ['Dream FM','DREAM FM','654286','ffd0d9','plain','world',5,1,'pxMoon pxCloud pxBun pxNote','ON AIR',0,0,'Bantal Awan','Sleep Mode','Tutup hari ini dengan satu nada panjang.'],
 ['Heart Sync','HEART SYNC','ffbed9','7b284a','heart','im',8,2,'pxMail pxLife pxNote pxBow','typing...',-1,1,'Pesan Suara','Sinyal Manis','Tawamu nyangkut di ujung rekaman.'],
 ['Boss Radio','BOSS RADIO','1d3653','b7ff74','checker','quest',6,0,'pxPad pxUfo pxNote pxGem','FINAL ROUND',-1,2,'Satu Nyawa','Tim Cadangan','Gagal seratus kali, coba lagi sama kamu.'],
 ['Lagoon','LAGOON','207ea5','f6fd9f','waves','os',9,4,'pxFish pxGem pxStar pxNote','mix_05.mp3',-1,2,'Kaca Biru','Karang Kecil','Dari dasar biru, suaramu sampai juga.'],
 ['Orbit 99','ORBIT 99','231c52','ffc473','plain','world',6,6,'pxUfo pxMoon pxStar pxLife','FM 99',2,2,'Rotasi','Satelit Saku','Berputar jauh buat singgah di matamu.'],
 ['Memo Pop','little things','ffd5db','932847','gingham','pin',14,9,'pinkBow tulip letter cherry','noted with love'],
 ['Orbit Club','SPACE LOG','1a2350','9fcfff','orbit','skybook',10,10,'rocket foilStar planet moon','vol. 08'],
 ['Airmail','kirim rindu','f7efcf','286a9a','post','mail',11,11,'stamp plane passport letter','buka pelan-pelan'],
 ['Latte Log','dua gelas','e2c49d','562e31','ruled','pin',13,12,'coffee bean moka toast','kopi dan cerita'],
 ['Seafoam','pulang ke laut','a0e1db','194778','waves','mail',14,10,'wave shell dolphin plane','postcard no. 5'],
 ['Dream Vault','midnight file','422747','ffb7db','star','skybook',11,9,'moon spark butterfly planet','secret archive'],
 ['City Rush','STREET REPORT','ff7146','262031','grid','news',17,11,'shoes bolt cameraTag shades','OFF DUTY'],
 ['Green Room','BACKSTAGE','c0db7f','152f28','paper','pass',10,9,'guitar ticket mic vinyl','ALL ACCESS'],
 ['Moodboard','ALL THE FEELS','ffe897','b21f4a','dots','news',12,10,'smile hearts lipstick spark','ISSUE 07'],
 ['Night Pass','AFTER DARK','27203a','f6b5d5','film','pass',17,12,'headphones ticket disco cd','VIP ENTRY'],
 ['Doodle Lab','write it down','cbd5ff','342489','ruled','ink',15,11,'pencil notebook star tape','one more page'],
 ['Toko Pita','putar ulang','ffe6d7','9d2329','checker','ink',0,9,'cassette rose mic music','track of the day']
].map(([name,title,color,accent,pattern,kind,font,plan,ids,tag,sky=-1,style=-1,track,artist,line])=>{
 const icons=ids.split(' '),pixel=['im','os','world','quest'].includes(kind)
 frames.push([name,'#'+color,title,icons.join(','),pattern,'',font])
 return {kind,plan,icons,tag,sky,style,track,artist,line,pixel,accent:'#'+accent}
})
const zineOf=s=>zines[s.frame-zineStart]
const zPlan=[0,1,2,3,1,2,3,4,5,3,2,2,1]
const spreads=[
 [[500,718,780,-4]],
 [[367,518,530,-9],[625,969,545,8]],
 [[590,557,590,5],[303,839,408,-8],[640,1094,354,5]],
 [[340,493,420,-7],[693,585,375,7],[370,1013,505,-4],[759,1064,290,9]],
 [[500,487,475,-4],[500,1000,475,4]],
 [[500,505,476,-4],[290,1030,388,-7],[715,976,413,6]],
 [[390,723,605,-4],[786,389,260,5],[761,716,260,5],[737,1043,260,5]],null,null,
 [[600,632,614,6],[227,403,259,-10],[221,704,259,-10],[314,1043,334,-8]],
 [[366,819,540,-7],[660,459,414,10],[712,1040,352,7]],
 [[500,619,689,0],[278,1068,362,-9],[698,1067,365,8]],
 [[370,607,567,-7],[672,957,473,12]]
]
function pickZine(s){
 const t=zineOf(s)
 if(t){s.layout=zPlan[s.remixPlan??t.plan];s.zTag=t.tag}
 if(s.music&&(!t||t.style<0))return
 if(!s.songEdited){
 s.music=!!t&&t.style>=0
 const sample=s.music?t:zines[24]
 Object.assign(s,{songTitle:sample.track,songArtist:sample.artist,lyrics:sample.line,songStyle:sample.style})
 }else if(t&&t.style>=0){s.music=true;s.songStyle=t.style}
}
function geometry(l,s={}){
 if(s.mv)return mvGeometry(l,s)
 const t=zineOf(s)
 let g
 if(!t)g=baseGeometry(l,s)
 else{
 const chosenPlan=s.remixPlan??t.plan
 const plan=(zPlan[chosenPlan]===l?chosenPlan:[0,1,2,3,7,8][l])
 const spec=spreads[plan]||Array.from({length:plan===7?4:6},(_,i)=>plan===7?[500+(i%2?58:-58),373+349*i,295,i%2?4:-4]:[283+i%2*433,398+411*Math.floor(i/2),350,i%2?3:-3])
 const height=plan===7?1720:plan===8?1580:1440
 const cells=spec.map(([cx,cy,size,a])=>{
 const w=Math.min(size+45,size*(1-(s.padding??48)*.0015+.072)-(spec.length>1?((s.gap??30)-30)*.72:0))
 return {x:cx-w/2,y:cy-w/2,w,a:t.pixel?0:a}
 })
 g={width:1000,height,p:48,side:cells[0].w,foot:135,cells}
 }
 g.contentH=g.height
 if(s.music)g.height+=340
 return g
}
function rotatePoint(x,y,a=0){
 const r=a*Math.PI/180
 return {x:x*Math.cos(r)-y*Math.sin(r),y:x*Math.sin(r)+y*Math.cos(r)}
}
function inPrint(b,x,y){
 const p=rotatePoint(x-b.x-b.w/2,y-b.y-b.w/2,-b.a||0)
 return Math.max(Math.abs(p.x),Math.abs(p.y))<=b.w/2
}
function zText(c,value,x,y,w,size,color,font='DM',align='center'){
 c.fillStyle=color;c.font='700 '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(value,x,y,w)
}
function zBox(c,x,y,w,h,bg,stroke='',r=0,lw=5){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=bg;c.fill()
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
}
const zSky=[]
function zBackground(c,s,g,t){
 const h=g.height,ink=t.accent
 backdrop(c,s,g)
 if(!s.decor)return
 if(t.sky>=0&&!s.pattern&&s.color===frames[s.frame][1]&&!s.end){
 if(!zSky[t.sky]){const bg=canvas(300,432);landscape(bg.getContext('2d'),300,432,t.sky);zSky[t.sky]=bg}
 c.save();c.imageSmoothingEnabled=false;c.drawImage(zSky[t.sky],0,0,1000,h);c.restore()
 }
 extraPaper(c,t,g,s)
 if(t.pocket)pocketPaper(c,t,g,s)
 if(t.kind==='book'){
 zBox(c,93,0,3,h,ink+'60')
 for(let y=45;y<h;y+=80){zBox(c,34,y,27,27,'#403345','',14);zBox(c,-16,y+5,68,15,'#b4afbb','#4a3e4c',8,3)}
 }else if(t.kind==='post'||t.kind==='night'){
 for(let i=0;i<3;i++)pasteAt(c,i===1?941:43,i===1?476:247+i*466,i===1?-25:24,()=>ripped(c,-143,-214,260,444,ink+'44',i+11,18))
 for(let j=0;j<40;j++)zText(c,j%3?'✦':'✧',j*283%994,244+j*193%(h-398),42,16+j%5*6,ink)
 }else if(t.kind==='press'){
 for(let y of [72,217,h-148,h-67])zBox(c,48,y,904,6,ink)
 for(let j=0;j<46;j++)zBox(c,64+j*6,h-127,1+j%4,43,ink)
 zText(c,'ED. '+(s.frame-101)+'    /    KEDIPITA     +     PHOTO JOURNAL',500,43,796,28,ink,'monospace')
 }else if(t.kind==='pen'){
 for(let i=0;i<4;i++)pasteAt(c,i%2?930:90,i<2?278:h-265,i%2?-41:30,()=>{
 for(let n=0;n<12;n++)zBox(c,-220+n%4*17,-74+n*13,395+n%3*25,10+n%5,ink+'ad')
 })
 }else if(t.pixel){
 for(let j=0;j<42;j++){
 const x=j*647%995,y=40+j*233%(h-100),u=3+j%4
 zBox(c,x-u,y-3*u,2*u,6*u,ink);zBox(c,x-3*u,y-u,6*u,2*u,ink)
 }
 }
}
function renderZine(c,s,g,editing){
 const t=zineOf(s),h=g.height,accent=t.accent,px=t.pixel,kind=t.kind
 const frame=px?'#2b1b43':'#fffaf0',light=contrast(accent)
 c.save();zBackground(c,s,g,t)
 g.cells.forEach((b,i)=>{
 if(activeCut(s.photo[i])&&s.photo[i].style==='free')return
 const {x,y,w,a}=b,cx=x+w/2,cy=y+w/2
 pasteAt(c,cx,cy,a,()=>{
 c.translate(-cx,-cy)
 const bar=px&&s.decor&&['os','im'].includes(kind)?49:0
 const base=px?16:kind==='press'?18:46
 c.save();c.shadowColor='#19072e52';const unit=c.canvas.width/1000;c.shadowOffsetY=8*unit;c.shadowBlur=px?0:12*unit;c.shadowOffsetX=(px?9:1)*unit
 zBox(c,x-17,y-17-bar,w+34,w+17+bar+base,px?'#fff9ee':frame,px?frame:kind==='press'?accent:'',0,px?9:4)
 c.restore()
 if(t.pocket&&s.decor)pocketBorder(c,t,x,y,w,i)
 if(bar){
 zBox(c,x-13,y-14-bar,w+26,bar,accent)
 zText(c,kind==='os'?'IMG_0'+(i+1):'CHAT_0'+(i+1),x+6,y-36,w-93,32,light,'F7','left')
 zText(c,'–  ×',x+w-36,y-38,68,36,light,'F7')
 }
 if(s.overlay){c.save();cellPath(c,x,y,w,s.radius??4,s.shape);c.clearRect(-500,-500,2000,3000);c.restore()}
 else{
 if(activeCut(s.photo[i])&&s.photo[i].style==='paper'){zBox(c,x,y,w,w,'#fff9f2');return}
 let img=src(s,i)
 if(editing&&(s.filter||s.beauty||s.light))img=previewImage(img)
 if(activeCut(s.photo[i]))paintPop(c,processPhoto(img,s.filter,s.light,s.beauty),s.photo[i],b,s,g)
 else paintCell(c,img&&processPhoto(img,s.filter,s.light,s.beauty),s.photo[i],b,s.radius??4,s.shape,!editing)
 }
 if(!s.decor)return
 if(px){
 if(!bar)for(let j=0;j<4;j++)zBox(c,x+(j%2?w-8:-17),y+(j>1?w-8:-17),25,25,accent,frame,0,5)
 }else if(kind!=='press'){
 zText(c,'0'+(i+1)+'   /   '+String(g.cells.length).padStart(2,'0'),x+14,y+w+24,102,23,'#3c3043','monospace','left')
 pasteAt(c,x+w*(i%2?.68:.33),y-13,i%2?7:-5,()=>{
 const tw=Math.min(w*.53,210)
 ripped(c,-tw/2,-23,tw,46,i%2?'#ffd57ccc':accent+'ba',i+5,8)
 for(let j=0;j<tw-18;j+=22)zBox(c,-tw/2+7+j,-20,5,41,'#fffaf050')
 })
 }
 })
 })
 const press=['press','news','pass'].includes(kind),headY=press?143:115,ink=s.ink||(!s.decor?contrast(s.color):kind==='night'||kind==='skybook'?frames[s.frame][1]:accent)
 if(s.decor){
 if(px){
 zBox(c,103,61,794,130,frame,accent,0,7)
 zBox(c,122,186,756,11,frame)
 for(let i=0;i<3;i++)sticker(c,'pxLife',428+i*72,36,47)
 }else if(!press){
 pasteAt(c,500,114,kind==='book'?-3:2,()=>ripped(c,-361,-70,722,138,'#fffdf1',41,12))
 c.beginPath();c.moveTo(241,187);c.quadraticCurveTo(460,167,769,189);c.strokeStyle=accent;c.lineWidth=6;c.stroke()
 }
 }
 letterLine(c,s,s.text,500,px&&s.decor?128:headY,press?895:686,s.size*(press?1.49:kind==='night'||kind==='book'?1.24:1),px&&s.decor&&!s.ink&&light==='#fffaf1'?'#fff0c8':ink)
 if(s.decor){
 let positions=press?[[87,310,142],[900,h-252,152],[169,h-330,132],[873,350,135]]:
 [[102,138,144],[884,176,152],[126,h-176,178],[864,h-145,191]]
 if(t.pocket)positions=[[104,124,163],[898,134,161],[124,h-152,192],[883,h-157,194]]
 if(kind==='night'||kind==='post')positions=[[114,132,171],[832,380,225],[165,h-333,203],[882,h-166,175]]
 if(kind==='book')positions[0]=[138,158,132]
 if(kind==='night')positions[2]=[182,h-364,242]
 if(g.cells.length===6)positions=[[85,137,139],[906,155,129],[95,h-120,151],[895,h-115,164]]
 if(kind==='chat'||kind==='im'){
 const side=kind==='im'?171:819
 pasteAt(c,side,g.cells.length===6?220:355,px?0:-6,()=>{
 zBox(c,-114,-54,228,108,frame,accent,px?0:48,8)
 for(const dx of [-52,0,52])zBox(c,dx-12,-12,24,24,px?'#fff3cb':accent,'',px?0:12)
 })
 }
 positions.forEach(([x,y,w],i)=>sticker(c,t.icons[i],x,y,w,px?0:[-17,14,-11,14][i]))
 if(kind==='pen'||kind==='night'||kind==='chat'||kind==='ink'){
 for(const [x,y,r] of [[81,477,51],[911,677,43],g.cells.length===6?[67,1114,41]:[kind==='night'?329:156,kind==='night'?1183:1138,65]]){
 pasteAt(c,x,y,13,()=>{
 c.scale(r/50,r/50)
 const path=new Path2D('M 0 -48 L 9 -8 47 0 13 11 -3 51 -13 14 -50 -4 -12 -12 Z')
 c.strokeStyle='#fffbef';c.lineWidth=17;c.stroke(path);c.strokeStyle=accent;c.lineWidth=7;c.stroke(path)
 })
 }
 }
 const chat=['chat','im'].includes(kind),y=h-(s.stamp?108:85)
 pasteAt(c,press?672:500,press?h-105:y,px||press?0:-4,()=>{
 if(!s.zTag)return
 if(press)zText(c,s.zTag,0,0,504,48,accent,'F17')
 else{
 const ww=px?404:444
 if(px||chat)zBox(c,-ww/2,-40,ww,81,accent,px?frame:'#fff9fa',px?0:36,7)
 else ripped(c,-ww/2,-38,ww,76,accent,76,10)
 zText(c,s.zTag,0,3,ww-41,px?41:39,light,px?'F7':chat?'Fredoka':'F18')
 }
 })
 }
 if(s.stamp)zText(c,s.stamp,500,h-34,514,32,contrast(s.end||s.color))
 c.restore()
}
function drawSong(c,s,g){
 const t=zineOf(s),style=s.songStyle,px=style===2,hl=style===1
 const accent=t?.accent||s.color,ink=contrast(accent),bg=px?'#211936':hl?'#fff7ed':accent
 const fg=px?'#fff8f4':hl?'#291f39':ink
 c.save();c.translate(0,g.height);zBox(c,0,0,1000,340,bg)
 if(hl){
 for(let x=0;x<1000;x+=35)zBox(c,x,0,21,4,'#281633')
 zBox(c,44,40,16,87,accent)
 }else if(px){
 for(let j=0;j<39;j++){
 const bh=12+Math.round(4+4*Math.sin(j*.5)+2*Math.cos(j*1.4))*6
 zBox(c,42+24*j,271-bh/2,16,bh,j<23?'#ffca79':'#a797d7')
 }
 }else{
 zBox(c,50,246,900,6,ink+'57');zBox(c,50,246,370,6,ink);zBox(c,409,238,22,22,ink,'',12)
 zText(c,'01:21',50,293,138,25,ink,'monospace','left');zText(c,'03:16',950,293,138,25,ink,'monospace','right')
 for(const x of [383,590]){
 pasteAt(c,x,292,x===383?180:0,()=>paperPath(c,'M-16 -16 L8 0 L-16 16Z M8 -16 L32 0 L8 16Z',ink))
 }
 zBox(c,476,273,14,39,ink);zBox(c,509,273,14,39,ink)
 }
 const x=hl?87:51
 zText(c,s.songTitle||'',x,60,747,px?55:53,fg,px?'F5':'DM','left')
 zText(c,s.songArtist||'',x,115,716,px?44:33,fg,px?'F7':'DM','left')
 sticker(c,px?'pxNote':hl?'cassette':'vinyl',885,82,119,px?0:12)
 let value=(s.lyrics||'').trim(),limit=hl?36:53,words=value.split(/\s+/),rows=['']
 for(const w of words){
 let j=rows.length-1
 if(rows[j]&&rows[j].length+w.length>limit&&j<(hl?2:1))rows.push(w)
 else rows[j]+=(rows[j]?' ':'')+w
 }
 rows.forEach((row,j)=>{
 const yy=hl?174+56*j:rows.length===1?182:164+39*j
 if(hl&&row){
 c.font='700 42px DM'
 zBox(c,45,yy-24,Math.min(907,c.measureText(row).width+35),50,j===0?accent:accent+'44')
 }
 zText(c,row,hl?58:50,yy,880,hl?42:px?37:32,hl&&j===0?ink:fg,px?'F7':'DM','left')
 })
 c.restore()
}
function songControls(){
 const el=document.createElement('div')
 el.className='block songBox'
 el.innerHTML='<label class="row">Kartu musik<input type="checkbox" id="songOn"></label><div class="songForm"><select id="songStyle" aria-label="Gaya kartu musik"><option>Player</option><option>Sorot lirik</option><option>Gelombang 8-bit</option></select><label>Judul lagu<input type="text" id="songTitle" maxlength="55"></label><label>Artis<input type="text" id="songArtist" maxlength="46"></label><label>Potongan lirik<textarea rows="3" id="lyrics" maxlength="105"></textarea></label><small>Hiasan visual tanpa audio. Kosongkan lirik kalau cuma mau judulnya.</small></div>'
 if(zineOf(state)){
 const tag=document.createElement('label')
 tag.className='zTag';tag.innerHTML='Label kecil<input id="zTag" type="text" maxlength="25">'
 $('caption').parentNode.append(tag)
 let typing=false
 $('zTag').value=state.zTag
 $('zTag').oninput=e=>{if(!typing)record();typing=true;state.zTag=e.target.value;draw()}
 $('zTag').onblur=()=>typing=false
 }
 panel.prepend(el)
 $('songOn').checked=!!state.music
 $('songOn').onchange=e=>commit(()=>{state.music=e.target.checked;if(state.music)studioStats("feature","music");state.songEdited=true})
 $('songStyle').selectedIndex=state.songStyle||0
 $('songStyle').onchange=e=>commit(()=>{state.songStyle=e.target.selectedIndex;state.songEdited=true})
 for(const k of ['songTitle','songArtist','lyrics']){
 let input=$(k),editing=false
 input.value=state[k]||''
 input.oninput=()=>{if(!editing)record();editing=true;state[k]=input.value;state.songEdited=true;draw()}
 input.onblur=()=>editing=false
 }
}
