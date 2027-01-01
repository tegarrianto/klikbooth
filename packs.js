// Each group contains six editable presets. The first four groups keep v2 indices intact.
const groups=['Favorit klasik','Weekend','Coffee date','Perayaan','Y2K pop','Soft crush','Pixel club','Jurnal','Film lab','Fan cam','After hours','Slow days']
const newThemes=[
 ['Star Jelly','c1a8ff','Besties forever','silverStar candy pinkBow planet','glint','f1beee'],
 ['Chrome','222333','Y2K CLUB','planet bolt chrome spark','grid','7d72db',1],
 ['Bubblegum','ff96cf','Bubblegum!','gummy candy cd pinkBow','bubble','ffc4f8',0,'oval'],
 ['Flip Phone','e8e6fa','call me <3','phone spark butterfly message','grid','ceaef2',3],
 ['Supernova','7485e8','Supernova','chrome butterfly planet silverStar','orbit','a9e5fb',2],
 ['Girlhood','ffcedd','girls only','pinkBow perfume lips candy','lace','f1e9ff',0,'flower'],
 ['Ribbon Cake','ffe1ec','love letters','pinkBow heart cake pinkBow','lace','fff9f1',2],
 ['Blush','e889a6','xoxo','lips heart flower lipstick','heart','ffdbcb',0,'heart'],
 ['Cupid','fff1dc','be mine','cupid pinkBow message cherries','stitch','ffa1bc',2],
 ['Date Night','3d192e','date night','rose lips candy wine','glint','9f3556',0],
 ['Swan Lake','bec9ed','forever us','swan pinkBow pearls swan','lace','f9f4fb',2,'oval'],
 ['Red Velvet','aa182e','my valentine','cherries rose lipstick heart','gingham','721329',2],
 ['Game Over','1a132c','CONTINUE?','console pixel ufo pixel','grid','5e35be',3],
 ['Level Up','bcf465','LEVEL UP','alien pixel console floppy','checker','42d4ad',3],
 ['Offline','97c7fc','OFFLINE','floppy cloud pixel console','window','c4d9ff',3],
 ['8 Bit Love','ffc2dc','PLAYER 01','pixel pixel console pixel','checker','ffc2dc',3,'heart'],
 ['Space Bar','25263e','SPACE BAR','rocket ufo alien planet','orbit','4b509b',3,'oval'],
 ['Loading','e9e6db','LOADING...','hourglass message floppy cd','window','a8b4db',3],
 ['Scrapbook','f2dfbf','dear diary','tape labelStar daisies tape','paper','ffefd2'],
 ['Sticky Notes','ffed92','note to self','pin smile pencil tape','ruled','fffbe5'],
 ['Study Club','c6ddfe','study break','books coffee notebook headphones','paper','faf1d6',2],
 ['Photo Dump','f8f1db','photo dump','cameraTag tape pin lips','ruler','e7dac9',0],
 ['Pen Pals','ebedf2','miss you!','message stamp pencil post','post','fff9eb',0],
 ['Page 01','e8dcff','CHAPTER 01','tape butterfly cameraTag labelStar','ruled','efceef',3,'flower'],
 ['Cine Club','111213','CINEMA CLUB','clapper popcorn ticket film','film','242935',1],
 ['Burnt 35','402018','35MM  •  ISO 200','','film','e27c28',3],
 ['Viewfinder','101718','REC  •  00:00','rec cameraTag tape rec','finder','293133',3],
 ['Velvet','520d21','THE PREMIERE','star clapper ticket star','curtain','b23041',2],
 ['Gel Silver','eeeae4','MONOCHROME','','ruler','aaa6a2',2,'oval'],
 ['Contact','251e1d','CONTACT SHEET','tape pin film tape','finder','171719',3],
 ['Debut','f7bcee','DEBUT DAY','mic hearts headphone cd','glint','dec9fa',1],
 ['Backstage','181922','VIP PASS','ticket silverStar mic labelStar','ruler','595475',3],
 ['Bias','addcff','my bias','candy pinkBow spark chrome','cloud','cee4ff',0,'heart'],
 ['Encore','ffa6cf','ENCORE!','confettiTag star mic disco','confetti','fff5a5',1],
 ['Soundcheck','acff70','ON TOUR','guitar bolt cd shades','checker','fff952',1],
 ['Playlist','d3d1f4','on repeat','headphone music cd music','equal','faecff',0],
 ['Night Out','271649','night out','disco lips silverStar wine','orbit','714b9f'],
 ['Neon','fe64a3','NO SLEEP','flame bolt shades lips','grid','fc844d',1],
 ['Rave','101012','ALL NIGHT','disco bolt alien planet','equal','292936',3],
 ['Golden Hour','ffe17c','sun kissed','sun sunshade daisies orange','sunburst','ff966b',0,'flower'],
 ['Mirror Ball','d1dbfd','mirrorball','disco silverStar spark disco','glint','bcb2dd',2,'oval'],
 ['Club 00','050820','00:00','moon chrome wine moon','finder','473374',3],
 ['Picnic','fa7c7c','picnic date','basket cherries daisies berry','gingham','fff2cd'],
 ['Matcha Bar','dde9b4','extra matcha','tea leaf cake tea','stitch','90b37b',2],
 ['Sea Salt','7dcbe3','salty hair','shell wave sunshade shell','waves','fff6ce',0,'oval'],
 ['Paws','f9e2bf','my fur baby','paw bear paw catface','dots','ede1ff',0],
 ['Weekend','fff6d6','out of office','cameraTag plane sunshade post','post','eafffa',3],
 ['Bloom','f0b6e4','in bloom','daisies butterfly rose flower','lace','f9ebae',0,'flower']
]
newThemes.forEach(([n,c,t,icons,m,end,font=0,shape='square'])=>frames.push([n,'#'+c,t,icons.replaceAll(' ',','),m,'#'+end,font,shape]))
const ornaments={silverStar:'Bintang chrome',chrome:'Chrome heart',candy:'Jelly heart',pinkBow:'Pita satin',planet:'Saturnus',pixel:'Pixel love',cd:'CD hologram',tape:'Washi tape',rec:'Rekam',labelStar:'Stiker bintang',spark:'Bintang kecil',gummy:'Gummy bear'}
const slogans=['SLAY','no filter','OMG!','bestie','spill!','delulu','lowkey','cute!','GASSS','BRB','luv u','VIBES','rawr!','sunkissed','LOL','POV','mood','chill','iyain aja','iconic','on repeat','hbd!','XOXO','healing','soft era','main character','gemes','anti galau','fit check','ily <3','no skip','santai']
const words=Object.fromEntries(slogans.map((text,i)=>['word'+i,text]))
const stickerSets={'Aksesori':['shades','glasses','crown','cat','bunny','headphone','mustache','blush','cap','pinkBow','bow','heart'],'Y2K':Object.keys(ornaments),'Doodle':Object.keys(stickers).slice(0,19),'Kata-kata':Object.keys(words)}
Object.assign(stickers,ornaments,words)
function customArt(c,id){
 const shape=(d,f,b='#312447',l=2)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(b){c.lineWidth=l;c.strokeStyle=b;c.stroke(p)}}
 const grad=(colors,rot=0)=>{let g=c.createLinearGradient(0,0,rot,100);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 const metal=grad(['#5d6688','white','#8f9ac2','#f8fbff','#363853','#b6cbe4','#fff','#676a92'],18)
 const rose=grad(['#ffbefa','#fff1fa','#ff90ce','#ef379e','#ff91c6','#b22569'],12)
 const heartD='M50 91C-18 53 0 0 34 13Q44 16 50 26C76 -12 123 37 71 76Z'
 const starD='M45 10Q50 0 56 11L67 32 91 35Q99 37 93 45L76 62 80 85Q82 96 73 91L50 80 27 92Q18 97 20 84L24 62 7 44Q0 36 10 35L34 32Z'
 c.lineJoin='round';c.lineCap='round'
 if(id==='silverStar'||id==='labelStar'){
 shape(starD,id==='labelStar'?'#ffda33':metal,'white',7);shape(starD,null,'#443158',2)
 if(id==='silverStar'){shape('M50 10L55 45 90 39 57 53 76 86 50 57 24 87 43 52 9 38 46 45Z',metal,null);shape('M35 36L49 13M24 75L38 56',null,'white',3)}
 else{c.fillStyle=dark;c.font='700 20px DM';c.textAlign='center';c.fillText('100%',50,58)}
 }else if(id==='chrome'||id==='candy'){
 shape(heartD,id==='chrome'?metal:rose,'white',7);shape(heartD,null,'#551644',2)
 shape('M14 42Q13 24 28 22M58 29Q69 16 80 25M28 65Q41 79 50 81',null,'#ffffffd6',4)
 }else if(id==='planet'){
 c.save();c.translate(50,50);c.rotate(-.42)
 const sphere=c.createRadialGradient(-12,-17,1,0,0,33);sphere.addColorStop(0,'#fff');sphere.addColorStop(.34,'#bfb4ff');sphere.addColorStop(.8,'#7965df');sphere.addColorStop(1,'#403aa3')
 c.beginPath();c.arc(0,0,31,0,7);c.lineWidth=6;c.strokeStyle='#fff';c.stroke();c.fillStyle=sphere;c.fill();c.strokeStyle='#332650';c.lineWidth=2;c.stroke()
 shape('M-29 -10C-99 11 98 6 29 -11C125 18 -127 24 -29 -10Z','#ffed65','#39235d',2)
 shape('M-19 -9Q-17 -17 -12 -19',null,'white',5);c.restore()
 }else if(id==='pinkBow'){
 const bow='M48 44Q20 9 9 22Q-1 57 12 62Q20 65 46 51L21 84L33 82L39 91L51 53L65 90L71 80L83 84L54 51Q91 73 94 54Q99 7 77 20Q65 24 48 44Z'
 shape(bow,rose,'#fff',7);shape(bow,null,'#772450',2);shape('M18 36L43 45L24 50M82 36L56 45 78 50',null,'#d63e8b',3);shape('M43 39Q51 36 57 40L57 54Q50 57 43 54Z',rose,'#942850')
 }else if(id==='cd'){
 const g=c.createConicGradient?c.createConicGradient(0,50,50):c.createLinearGradient(0,0,100,100)
 ;['#828cdb','#fce4fb','#8ef5fb','#f5feb5','#fd9ddd','#9d9efd','#ffdcf4','#828cdb'].forEach((f,i)=>g.addColorStop(i/7,f))
 for(let [r,f] of [[46,g],[15,'#e5e8ff'],[7,'#363153']]){c.beginPath();c.arc(50,50,r,0,7);c.fillStyle=f;c.fill();c.strokeStyle='#383259';c.stroke()}
 }else if(id==='pixel'){
 let bitmap=['01100110','11111111','11111111','01111110','00111100','00011000']
 for(let l of [5,0])bitmap.forEach((row,j)=>[...row].forEach((bit,i)=>{if(+bit){c.fillStyle=l?'#311531':j===1&&i===2?'white':j<3?'#ff688d':'#fb2255';c.fillRect(10+10*i-l,20+j*10-l,10+2*l,10+2*l)}}))
 }else if(id==='tape'){
 shape('M4 31L97 31 93 38 98 43 93 49 97 57 94 61 97 68 4 68 7 60 3 55 8 48 4 43 8 37Z','#ffdf90dc',null);for(let i=13;i<95;i+=15)shape('M'+i+' 34l-8 31',null,'#fff8dd99',6)
 }else if(id==='spark'){
 for(let [x,y,r] of [[36,51,32],[76,24,15],[74,77,12]]){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#fff79f';c.fill();c.lineWidth=3;c.strokeStyle='#39244c';c.stroke();c.fillStyle='#362847';c.beginPath();c.arc(x-5,y-3,3,0,7);c.arc(x+5,y-3,3,0,7);c.fill()}
 }else if(id==='rec'){
 c.fillStyle='#151216';c.beginPath();c.roundRect(4,32,92,36,7);c.fill();c.fillStyle='#ff334d';c.beginPath();c.arc(21,50,9,0,7);c.fill();// Draw the letters in badge coordinates. A preceding caption can set any text alignment.
 c.strokeStyle='#fff';c.lineWidth=3.7;c.lineJoin='round';c.lineCap='round'
 c.stroke(new Path2D('M39 59V41H45Q52 41 52 46Q52 51 45 51H39M46 51L53 59M69 41H59V59H69M59 50H68M87 43C72 34 71 66 87 57'))
 }else if(id==='gummy'){
 for(let [x,y,w,h] of [[25,20,13,13],[75,20,13,13],[50,63,26,28],[19,64,12,16],[81,64,12,16],[30,84,15,11],[70,84,15,11],[50,35,31,25]]){
 c.fillStyle=rose;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();c.strokeStyle='#a23470';c.lineWidth=2;c.stroke()}
 for(let x of [40,60,50]){c.beginPath();c.arc(x,x===50?44:33,3,0,7);c.fillStyle=dark;c.fill()}
 }else if(id in words){
 let k=+id.slice(4),val=words[id]
 c.textAlign='center';c.textBaseline='middle';c.font='700 '+(k%2?39:32)+'px '+(k%2?'Caveat':'DM')
 c.lineWidth=12;c.strokeStyle='#fff';c.strokeText(val,50,50,88);c.strokeStyle='#292039';c.lineWidth=5;c.strokeText(val,50,50,88)
 c.fillStyle=['#fd8bbe','#b1fa77','#fce24b','#99ddff','#e5c5ff'][k%5];c.fillText(val,50,50,88)
 }
}
const pictureIcons={}
async function preloadIcons(){
 await Promise.all(Object.entries(iconSVG).map(async([id,svg])=>{
 let img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 try{await img.decode()}catch{return}
 const cv=canvas(250),ctx=cv.getContext('2d')
 for(let i=0;i<16;i++)ctx.drawImage(img,15+10*Math.cos(i*.393),15+10*Math.sin(i*.393),220,220)
 ctx.globalCompositeOperation='source-in';ctx.fillStyle='#fff';ctx.fillRect(0,0,250,250);ctx.globalCompositeOperation='source-over'
 ctx.drawImage(img,15,15,220,220);pictureIcons[id]=cv
 }))
}
const extraPatterns={glint:'Bintang kecil',grid:'Kisi',orbit:'Orbit',lace:'Renda',gingham:'Gingham',checker:'Catur',window:'Jendela',paper:'Kertas kotak',ruled:'Buku tulis',ruler:'Penggaris',post:'Kartu pos',finder:'Kamera',curtain:'Tirai',equal:'Audio',sunburst:'Mentari'}
const shapes={square:'Kotak',oval:'Oval',heart:'Hati',flower:'Bunga',arch:'Lengkung',ticket:'Tiket'}
function cellPath(c,x,y,w,r,style){
 c.save();c.translate(x,y);c.scale(w/100,w/100);c.beginPath()
 switch(style){
 case 'heart':c.moveTo(50,18);c.bezierCurveTo(32,-15,-5,3,1,36);c.bezierCurveTo(4,60,29,78,50,99);c.bezierCurveTo(73,78,97,60,99,36);c.bezierCurveTo(105,3,67,-15,50,18);break
 case 'oval':c.ellipse(50,50,47,50,0,0,Math.PI*2);break
 case 'arch':c.roundRect(0,0,100,100,[50,50,3,3]);break
 case 'flower':for(let i=0;i<=200;i++){let a=i*Math.PI/100,rad=46-4*Math.cos(10*a);c.lineTo(50+rad*Math.cos(a),50+rad*Math.sin(a))}break
 case 'ticket':c.moveTo(0,0);c.lineTo(100,0);c.arc(100,50,7,-Math.PI/2,-Math.PI*1.5,true);c.lineTo(100,100);c.lineTo(0,100);c.arc(0,50,7,Math.PI/2,-Math.PI/2,true);break
 default:c.roundRect(0,0,100,100,r*100/w)
 }
 c.closePath();c.restore();c.clip()
}
function patternArt(c,pat,w,h,s){
 if(!extraPatterns[pat])return
 c.save();c.fillStyle=c.strokeStyle=contrast(s.color);c.globalAlpha=.38;c.lineWidth=3
 if(['grid','ruled','paper','window'].includes(pat)){
 c.globalAlpha=.26
 for(let j=20;j<h;j+=48)c.fillRect(0,j,w,2)
 if(pat!=='ruled')for(let i=20;i<w;i+=48)c.fillRect(i,0,2,h)
 else{c.fillStyle='red';c.fillRect(34,0,3,h)}
 if(pat==='window'){c.globalAlpha=.95;c.font='bold 26px monospace';c.fillText('file.exe',74,33);c.fillText('–   □   ×',743,33)}
 }
 if(pat==='glint'){for(let i=0;i<h*.18;i++){let x=i*331%w,y=i*183%h;c.globalAlpha=.65;c.fillStyle=i%4?'#fff':'#efc5ff';c.beginPath();c.arc(x,y,i%7+3,0,7);c.fill()}}
 if(pat==='orbit'){c.strokeStyle='white';for(let j=-80;j<h+250;j+=116){c.beginPath();c.ellipse(500,j,675,186,-.3,0,7);c.stroke()}}
 if(pat==='checker'||pat==='gingham'){
 let b=pat==='checker'?42:28;c.globalAlpha=pat==='checker'?.37:.52
 if(pat==='checker'){for(let y=0;y<h;y+=b)for(let x=y/b%2*b;x<w;x+=b*2)c.fillRect(x,y,b,b)}
 else{c.fillStyle='white';for(let y=0;y<h;y+=b*2)c.fillRect(0,y,w,b);for(let x=0;x<w;x+=b*2)c.fillRect(x,0,b,h)}
 }
 if(pat==='lace'){c.globalAlpha=.87;c.strokeStyle='white';c.lineWidth=9;for(let j=0;j<h;j+=34)for(let x of [0,w]){c.beginPath();c.arc(x,j,22,0,7);c.stroke()}for(let x=0;x<w;x+=34)for(let j of [0,h]){c.beginPath();c.arc(x,j,22,0,7);c.stroke()}}
 if(pat==='ruler'||pat==='equal'){for(let j=0;j<h;j+=13){let a=pat==='ruler'?(j%65===0?31:14):10+26*Math.abs(Math.cos(j*.26));c.fillRect(0,j,a,5);c.fillRect(w-a,j,a,5)}}
 if(pat==='post'){for(let j=-20;j<h;j+=35)for(let x of [0,w-23]){c.fillStyle=j%2?'red':'blue';c.fillRect(x,j,23,25)}}
 if(pat==='finder'){c.globalAlpha=.85;c.lineWidth=6;for(let i of [1,-1])for(let j of [1,-1]){let x=i===1?20:w-20,y=j===1?20:h-20;c.beginPath();c.moveTo(x+80*i,y);c.lineTo(x,y);c.lineTo(x,y+80*j);c.stroke()}}
 if(pat==='curtain'){c.fillStyle='#000';for(let i=0;i<w;i+=55){let g=c.createLinearGradient(i,0,i+55,0);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(i,0,55,h)}}
 if(pat==='sunburst'){c.translate(w/2,h*.48);c.fillStyle='#fff';for(let i=0;i<25;i++){c.rotate(2*Math.PI/25);c.beginPath();c.moveTo(0,0);c.lineTo(h,0);c.lineTo(h,.13*h);c.fill()}}
 c.restore()
}

// Append without changing the indices saved by earlier releases.
groups.push('Khas Kedipita')
frames.push(
 ['Kedip Biru','#a9d5ff','Kita lagi!','star,hearts,flower,planet','gingham','#bad9ff',0],
 ['Sorbet','#ffb18b','manis banget','cherries,sun,orange,heart','sunburst','#ffd7b4',0,'arch'],
 ['Rona','#fac9d7','dekat kamu','rose,candy,pinkBow,message','lace','#ffdfdf',2,'heart'],
 ['Pukul Lima','#344985','17.00  •  JKT','moon,silverStar,cameraTag,cd','finder','#cb97b4',3],
 ['Karcis','#ffdc75','SIMPAN TIKET INI','ticket,rec,labelStar,pixel','ruler','#fff1c1',3,'ticket'],
 ['Minggu Pagi','#c9ebb6','jalan dulu','daisies,basket,berry,tea','gingham','#eaf9b4',0,'flower']
)

groups.push('Pixel Arcade')
frames.push(
 ['Berry Cat','#ff96bb','KEDIPITA','pxKitty,pxLife,pxBerry,pxBow','gingham','#ffc2d3',4],
 ['Star Quest','#7971e0','STAR QUEST','pxStar,pxMoon,pxPad,pxLife','grid','#514594',8],
 ['Froggy','#93dca6','lucky day!','pxFrog,pxFlower,pxShroom,pxFlower','gingham','#ccf3a0',9],
 ['Cloud Nine','#83ceff','on cloud 9','pxCloud,pxStar,pxCloud,pxBun','dots','#cdeaff',4,'arch'],
 ['1UP','#ffbb5e','PLAYER 01','pxPad,pxLife,pxStar,pxShroom','checker','#ffee95',7],
 ['Moon Bunny','#c7adff','sweet dreams','pxBun,pxBow,pxMoon,pxCloud','grid','#ffcbed',4,'heart']
)
