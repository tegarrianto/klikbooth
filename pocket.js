// All IDs and frame numbers are appended to preserve existing links and drafts.
const pocketIcons={
 ptBus:'Bus liburan',ptLuggage:'Koper mini',ptStamp:'Prangko gunung',ptCompass:'Kompas',ptRoad:'Rambu jalan',ptTent:'Tenda',ptMap:'Peta kota',ptShell:'Kerang mutiara',ptPass:'Tiket kereta',
 ptToast:'Roti senyum',ptPear:'Pir madu',ptJam:'Selai stroberi',ptCake:'Kue ceri',ptMilk:'Susu',ptSoda:'Soda melon',ptLemon:'Lemon',ptRoll:'Roti gulung',ptApple:'Apel merah',
 ptBun:'Kelinci susu',ptCub:'Beruang madu',ptKit:'Kucing oren',ptFrog:'Kodok matcha',ptPup:'Anjing kuping panjang',ptChick:'Anak ayam',ptPanda:'Panda mini',ptSeal:'Anjing laut',ptHam:'Hamster',
 ptSleep:'Awan tidur',ptRocket:'Roket kecil',ptStar:'Bintang jatuh',ptMoon:'Bulan tidur',ptUfo:'UFO',ptComet:'Komet',ptFlask:'Ramuan ajaib',ptWand:'Tongkat bintang',ptCharm:'Gantungan hati'
}
;['Jalan-jalan','Kedai mini','Teman imut','Mimpi'].forEach((k,i)=>stickerSets[k]=Object.keys(pocketIcons).slice(i*9,i*9+9))
Object.assign(stickers,pocketIcons)
groups.push('Scrapbook · Kartu Pos','Scrapbook · Piknik','Scrapbook · Teman Mini','Scrapbook · Mimpi')
const pocketPacks=[
 ['Kirim Rindu','surat dari jauh','d7e6fa','274684','paper',2,14,'Stamp Pass Bus Luggage','sampai jumpa'],
 ['Jalan Terus','detour club','ffdfa0','9b392b','grid',6,17,'Road Map Compass Bus','km 012'],
 ['Campfire','camp with me','bbd69f','335241','ruled',1,11,'Compass Tent Map Star','di bawah langit'],
 ['Pasir Putih','sea you soon','96dbdf','185a80','waves',10,0,'Shell Stamp Lemon Seal','surat dari laut'],
 ['Rail Diary','peron tujuh','ffd1be','653f5e','ruler',9,16,'Luggage Road Bus Pass','tiket pulang'],
 ['City Walk','nyasar bareng','d9d1fe','40367d','post',3,12,'Map Compass Soda Road','weekend log'],
 ['Berry Basket','jam session','ffc4c6','922c42','gingham',5,19,'Jam Apple Bun Cake','sweet pick'],
 ['Roti Pagi','selamat pagi','ffe6af','954629','ruled',4,11,'Milk Toast Pear Roll','baru matang'],
 ['Melon Pop','float club','bbedd2','225958','dots',11,12,'Soda Lemon Frog Cake','soda for two'],
 ['Pomme','apple of my eye','ffbdac','892530','checker',1,14,'Apple Toast Jam Cub','pasar minggu'],
 ['Cake Date','one more slice','edcafa','73325d','lace',12,15,'Cake Milk Bun Roll','lil treat'],
 ['Sunny Pear','freshly picked','ebf6b1','53611b','gingham',3,0,'Pear Lemon Chick Soda','hari cerah'],
 ['Mochi Hop','hop with me','ffdeed','af446a','lace',6,19,'Bun Charm Cake Bun','peluk dulu'],
 ['Oyen Club','pspsps!','ffcd90','823c25','dots',0,12,'Kit Milk Toast Kit','meow mode'],
 ['Froggie','hujan kecil','ccedb5','295b52','grid',5,19,'Frog Sleep Soda Frog','ribbit!'],
 ['Tiny Paws','pulang yuk','cec6ff','483878','checker',10,11,'Pup Cub Ham Kit','our little pack'],
 ['Baby Bao','bao buddies','ede8dc','323656','grid',8,12,'Panda Seal Roll Panda','nap time'],
 ['Piyo Piyo','peep squad','fff4ad','934318','gingham',7,19,'Chick Ham Toast Chick','satu dua tiga'],
 ['Lunar Mail','surat bulan','242549','574196','star',1,14,'Moon Stamp Sleep Star','malam ini'],
 ['Galaksi Mini','orbit kita','284175','255b87','grid',3,17,'Ufo Comet Rocket Moon','zero gravity'],
 ['Cloud Puff','bantal awan','afdaff','45509b','dots',4,19,'Sleep Moon Star Sleep','zzz club'],
 ['Potion Lab','little magic','e4ceff','6c378c','glint',9,15,'Flask Wand Charm Star','made of wishes'],
 ['Stardust','meteor shower','392445','973a6e','orbit',2,0,'Star Rocket Comet Ufo','jam 00.01'],
 ['Lucky Locket','wish me luck','fcbedb','952957','lace',6,14,'Wand Charm Moon Flask','keep me close']
]
pocketPacks.forEach(([name,title,color,accent,pattern,plan,font,ids,tag],i)=>{
 const icons=ids.split(' ').map(x=>'pt'+x)
 frames.push([name,'#'+color,title,icons.join(','),pattern,'',font])
 zines.push({plan,kind:'pocket',accent:'#'+accent,icons,tag,style:-1,sky:-1,pocket:1+Math.floor(i/6),variant:i%6})
})
function pocketArt(c,key){
 const id=key.slice(2),ink='#472c42',milk='#fff9e8',red='#ff675e',mint='#89dfb0',sky='#8dcaff',sun='#ffce58',pink='#ff9cbc',violet='#b7a0ed'
 const path=(d,f='',edge=ink,l=3.2)=>paperPath(c,d,f,edge,l)
 const line=(d,col=ink,l=3)=>path(d,'',col,l)
 const oval=(x,y,w,h,f,stroke=ink,l=3.2)=>{
 c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()
 if(stroke){c.lineWidth=l;c.strokeStyle=stroke;c.stroke()}
 }
 const dot=(x,y,w,f=ink)=>oval(x,y,w,w,f,'')
 const box=(x,y,w,h,f,r=4,b=ink)=>zBox(c,x,y,w,h,f,b,r,3.2)
 function face(y=54,x=50,d=12){
 for(const s of [-1,1]){oval(x+s*d,y,2.4,3.8,ink,'');oval(x+s*(d+5),y+6,4,2.7,pink,'')}
 line('M'+(x-4)+' '+(y+5)+'q4 5 8 0',ink,2.4)
 }
 function star(x,y,r,f=sun){
 pasteAt(c,x,y,-8,()=>{c.scale(r/40,r/40);path('M0 -39L13 -16 39 -11 21 9 25 35 0 24 -25 35 -21 9 -39 -11 -13 -16Z',f,ink,4)})
 }
 function leaf(){path('M50 27Q55 4 79 11Q74 33 50 27Z',mint);line('M50 28L44 9',ink,4)}
 c.lineCap=c.lineJoin='round'
 const fur={Bun:milk,Cub:'#ce865e',Kit:'#ffae64',Pup:milk,Chick:sun,Ham:'#e2a168',Frog:'#9adf85',Panda:milk,Seal:'#d9eaff'}[id]
 if(fur){
 const dark=id==='Panda'?ink:id==='Pup'?'#b06c50':fur
 for(const s of [-1,1]){
 if(id==='Bun')oval(50+16*s,32,11,28,fur)
 if(id==='Bun')oval(50+16*s,27,5,16,pink,'')
 if(['Cub','Ham','Panda'].includes(id))oval(50+25*s,32,13,13,dark)
 if(['Cub','Ham'].includes(id))dot(50+25*s,32,7,pink)
 if(id==='Pup')oval(50+s*36,53,11,26,dark)
 if(id==='Frog')oval(50+s*19,35,15,15,fur)
 }
 if(id==='Chick')line('M50 32L45 13M50 30L59 17',ink,4)
 if(id==='Kit')path('M15 51L17 12 43 30H57L83 12 85 51Z',fur)
 oval(50,57,id==='Pup'?32:38,30,fur)
 if(id==='Kit'){for(const x of [41,50,59])box(x-2,29,4,11,'#d16647',2,'');line('M24 60L5 56M25 65L6 70M76 60L95 56M75 65L94 70')}
 if(id==='Seal')line('M24 60L5 56M25 65L6 70M76 60L95 56M75 65L94 70')
 if(id==='Frog'){for(const x of [31,69]){dot(x,35,11,milk);dot(x,35,5);dot(x,61,5,pink)}line('M35 56Q50 72 65 56');return}
 if(id==='Panda')for(const x of [36,64]){dot(x,54,10);dot(x,54,5,milk)}
 if(id==='Ham'||id==='Cub'||id==='Pup')oval(50,66,id==='Ham'?25:14,id==='Ham'?18:11,milk,'')
 face(55,50,14)
 if(id==='Chick')path('M41 62L50 57 59 62 50 69Z','#ff8956')
 else dot(50,60,2.5)
 return
 }
 switch(id){
 case 'Bus':
 box(6,24,88,50,sun,11);for(const x of [13,34,55,76])box(x,31,14,18,sky,2)
 line('M9 59H91');for(const x of [26,74]){dot(x,75,11);dot(x,75,5,milk)}break
 case 'Luggage':
 box(38,7,24,22,milk);box(15,23,70,62,red,9)
 for(const x of [27,66]){box(x,23,7,62,sun);dot(x+4,89,5)}
 star(49,54,15);break
 case 'Stamp':
 box(14,7,72,86,milk,1);box(22,16,56,66,sky,0);dot(60,32,9,sun)
 path('M22 68L39 35 55 57 66 44 78 69V82H22Z',mint);for(let j=20;j<83;j+=10){dot(14,j,3);dot(86,j,3)}break
 case 'Compass':
 oval(50,15,10,10,sun);oval(50,56,39,39,sun);oval(50,56,32,32,milk)
 path('M32 78L42 49 68 34 59 63Z',sky);path('M42 49L68 34 59 63Z',red);dot(50,56,4);break
 case 'Road':
 box(44,12,12,80,milk);path('M11 16H75L92 30 75 44H11Z',mint);path('M89 50H25L8 63 25 76H89Z',sun);line('M27 30H69M58 23L69 30 58 37M69 63H30M40 56L30 63 40 70');break
 case 'Tent':
 path('M5 82L36 19 69 27 95 82Z',sun);path('M5 82L36 19 66 82Z',red);path('M21 82L36 45 51 82Z',ink);line('M30 7L42 31M42 7L30 31');break
 case 'Map':
 path('M7 21L36 11 65 22 93 14V77L65 87 36 77 7 86Z',milk);path('M36 11L65 22V87L36 77Z',mint)
 line('M16 61Q24 31 46 55T76 40',sky,6);oval(73,35,12,12,red);dot(73,35,4,milk);break
 case 'Shell':
 path('M29 84Q-9 53 10 38Q13 21 30 25Q49 0 68 24Q86 19 89 39Q108 52 71 84Z',pink)
 line('M15 41L39 73 31 26M85 41L61 73 68 26M50 21V63');oval(50,76,14,14,milk);break
 case 'Pass':
 path('M6 24H94V42A8 8 0 0 0 94 58V76H6V58A8 8 0 0 0 6 42Z',sun);star(34,50,19,pink)
 for(let j=30;j<74;j+=10)line('M63 '+j+'v4');line('M72 36V64M80 36V64M86 36V64');break
 case 'Apple':case 'Pear':
 path(id==='Apple'?'M50 28C95 5 102 71 68 86Q59 90 50 85C13 104 -13 9 50 28Z':'M50 21Q65 20 69 42C116 100 -16 109 31 42Q35 21 50 21Z',id==='Pear'?'#cce87d':red)
 leaf();face(57);line('M28 46L32 40',milk,5);break
 case 'Toast':
 path('M19 44C-9 15 33 6 50 14C75 4 108 19 81 44V82Q81 89 71 89H29Q19 89 19 82Z','#d88343')
 box(26,26,48,55,milk,9,'');oval(50,32,29,13,milk,'');face();break
 case 'Jam':
 box(21,28,58,61,red,13);box(17,16,66,19,pink,4)
 for(let i=25;i<83;i+=12)box(i,17,5,16,milk,0,'');box(23,45,54,32,milk);face(58);break
 case 'Milk':
 path('M20 32L33 12H69L81 32V89H20Z',milk);path('M20 32H81V44H20ZM20 73H81V89H20Z',sky)
 line('M34 22H68');face(56);break
 case 'Cake':
 box(9,42,82,41,pink);path('M9 45L69 23 91 43V58Q82 65 73 57Q58 67 50 56Q34 66 26 57Q17 63 9 58Z',milk)
 oval(54,27,11,11,red);line('M55 17Q59 6 71 6');line('M11 70H89',milk,6);break
 case 'Soda':
 path('M21 33H79L70 90H30Z',mint);line('M56 41L66 9H81',ink,6);oval(40,31,17,16,milk);dot(45,14,7,red);line('M19 39H81');face(59);break
 case 'Lemon':
 oval(50,50,42,42,sun);oval(50,50,35,35,'#ffee88',milk,4)
 for(let i=0;i<8;i++)pasteAt(c,50,50,i*45,()=>line('M0 0V34',milk,4));dot(50,50,6,milk);break
 case 'Roll':
 oval(50,51,41,37,'#efad63');line('M50 53C68 30 77 73 42 69C5 64 25 8 67 32Q91 48 70 76','#964a38',7);line('M24 38Q34 24 45 23',milk,5);break
 case 'Sleep':
 path('M25 73C-6 73 0 38 19 39Q25 11 52 29Q81 8 83 43C104 44 98 73 77 73Z',milk);line('M27 50q7 7 14 0M59 50q7 7 14 0M46 58Q50 63 54 58');break
 case 'Rocket':
 path('M51 43Q14 40 17 87L50 67 83 87Q84 41 51 43Z',red);path('M49 5Q19 25 34 72H66Q80 25 49 5Z',milk);oval(50,39,12,12,sky);path('M39 72Q43 86 50 95Q60 85 61 72Z',sun);break
 case 'Star':case 'Comet':
 for(let i=0;i<3;i++)line('M9 '+(68+i*10)+'Q42 '+(61+i*10)+' 65 34',[pink,sun,sky][i],9)
 if(id==='Star')star(63,38,33);else{oval(62,37,28,28,violet);dot(50,30,6,milk);dot(70,49,5,pink)}break
 case 'Moon':
 path('M63 8A42 42 0 1 0 89 70Q23 75 63 8Z',sun);line('M23 54Q30 61 37 54');star(77,30,14,pink);break
 case 'Ufo':
 oval(50,45,27,27,mint);face(36);oval(50,59,45,17,violet);for(let x=23;x<=79;x+=18)dot(x,59,5,sun);break
 case 'Flask':
 path('M37 19H63V40C112 91 32 104 17 73Q10 60 37 40Z',sky);box(31,9,38,16,sun)
 path('M22 57Q41 51 54 58T78 57C100 97 1 98 22 57Z',pink);star(48,62,15);break
 case 'Wand':
 line('M15 87L67 35',ink,14);line('M15 87L67 35',pink,8);star(64,33,30);star(20,26,12,mint);star(81,77,11,sky);break
 case 'Charm':
 oval(50,22,16,16,milk);line('M50 32V47',ink,6);path('M50 92C-35 33 38 25 50 50C71 16 128 46 50 92Z',pink);star(50,62,14,milk);break
 }
}
function pocketPaper(c,t,g,s){
 const h=g.height,a=t.accent,v=t.variant,p=t.pocket,light='#fffbee'
 c.save()
 if(p===1){
 // Airmail stripe, clipped map route, ticket counterfoil.
 for(let y=0,n=0;y<h+50;y+=56,n++)for(const x of [20,980])pasteAt(c,x,y,34,()=>zBox(c,-11,-20,22,38,n%2?'#e45057':'#447aaf'))
 pasteAt(c,v%2?115:881,h*.48,v%2?-11:9,()=>{
 ripped(c,-116,-350,241,704,light,12,11)
 c.setLineDash([10,9]);c.strokeStyle=a;c.lineWidth=4;c.strokeRect(-95,-330,193,656);c.setLineDash([])
 for(let i=0;i<52;i++)zBox(c,-73,-314+i*5,150-(i%3)*7,i%4+1,a)
 pasteAt(c,0,143,-90,()=>zText(c,'BOARDING   /   0'+(v+1),0,0,322,41,a,'F17'))
 })
 c.setLineDash([17,19]);paperPath(c,'M -5 280Q840 124 881 500C973 1044 19 539 99 940Q155 1307 1060 1131',null,a,6)
 }else if(p===2){
 pasteAt(c,500,h/2,v%2?-6:5,()=>{
 const top=110-h/2
 ripped(c,-391,top,782,h-220,light+'dd',37,13)
 for(let j=top+70;j<-top-5;j+=49)zBox(c,-368,j,730,2,a+'42')
 zBox(c,-277,top+35,3,h-282,a+'65')
 })
 for(let i=0;i<10;i++)sticker(c,t.icons[i%4],i%2?949:53,276+i*(h-504)/10,80,(i%3-1)*23)
 }else if(p===3){
 for(let j=0;j<2;j++){
 const x=j?975:25
 for(let y=11;y<h;y+=53){
 zBox(c,x-27,y-28,54,64,light,'',25)
 zBox(c,x-7,y,14,14,a,'',7)
 }
 }
 for(let j=0;j<14;j++){
 const y=226+(j*233)%(h-358),x=j%2?897:102
 sticker(c,j%3===1?t.icons[0]:'heart',x,y,j%3===1?92:48,j%2?20:-20)
 }
 }else{
 for(let i=0;i<3;i++)pasteAt(c,500,h*.54,28+i*6,()=>{
 c.beginPath();c.ellipse(0,0,356+i*40,h*.49,0,0,Math.PI*2);c.lineWidth=5;c.strokeStyle='#fff9e7bb';c.stroke()
 })
 for(let i=0;i<36;i++)zText(c,'✦',26+(i*311)%944,230+i*127%(h-418),61,19+(i%6)*7,i%2?light:'#ffce6b')
 for(let j=0;j<4;j++){
 let x=[68,922,161,842][j],y=268+(j+v)%4*59
 zBox(c,x,0,4,y,light);sticker(c,j%2?'ptStar':'ptCharm',x,y,96)
 }
 }
 c.restore()
}
function pocketBorder(c,t,x,y,w,i){
 c.save()
 const a=t.accent
 if(t.pocket===1||t.pocket===2){
 c.setLineDash(t.pocket===1?[8,13]:[25,10]);c.lineWidth=t.pocket===1?7:4;c.strokeStyle=a
 c.strokeRect(x-9,y-9,w+18,w+18)
 }else if(t.pocket===3){
 for(let j=12;j<w;j+=28)for(const dx of [x-9,x+w+9])zBox(c,dx-5,y+j-5,10,10,a,'',5)
 }else{
 c.strokeStyle=a;c.lineWidth=4;c.strokeRect(x-10,y-10,w+20,w+20)
 for(const dx of [x-9,x+w-10])zText(c,'✦',dx,y+w+23,39,34,a)
 }
 c.restore()
}
