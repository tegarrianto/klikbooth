const layouts=[[1,1,'Satu foto'],[1,2,'Dua foto'],[1,3,'Tiga foto'],[2,2,'Empat kotak'],[1,4,'Empat berderet'],[2,3,'Enam foto']]
const frames=[
 ['Daydream','#c5acff','Besties forever','star,hearts,flower,loop'],
 ['Sweetheart','#ffb6cc','love you!','hearts,bow,heart,heart','heart'],
 ['Film Roll','#242321','ANALOG  400','','film'],
 ['Sky Blue','#a9d8ff','up in the sky','cloud,star,cloud,cloud','cloud'],
 ['Matcha','#cee396','happy days','flower,flower,flower,leaf','check'],
 ['Cherry Pop','#fff1e2','cherry on top','cherry,heart,cherry,heart','cherry'],
 ['Midnight','#252345','to the moon','moon,star,star,star','star'],
 ['Sunshine','#ffe073','sunny side','sun,cloud,flower,smile','dots'],
 ['Classic','#fffefa','memories','','plain'],
 ['Ribbon','#eab8e8','just us','bow,bow,bow,bow','check'],
 ['Disco','#ef875e','GOOD TIMES','smile,bolt,star,bolt','check'],
 ['Newsprint','#c6c7cc','THE DAILY','','lines'],
 ['Panda','#e8e8e8','panda pals','panda,heart,panda,leaf','dots'],
 ['Seaside','#82d8d3','on holiday','sun,cloud,sun,flower','waves'],
 ['Latte','#c59f87','coffee break','bear,heart,bear,heart','check'],
 ['Berry','#ff96a3','sweet moments','cherry,bow,heart,cherry','dots'],
 ['Lavender','#987ce3','good vibes','loop,star,smile,bolt','waves'],
 ['Noir','#19191b','KEDIPITA','','plain'],
 ['Sunset','#ff9c63','golden hour','sun,cloud,heart,cloud','plain','#e385d5'],
 ['Aurora','#5944bc','after hours','moon,star,star,moon','star','#76f1cb'],
 ['Birthday','#ffafd6','Happy birthday!','crown,star,bow,heart','confetti','#ffe987'],
 ['Denim','#48669b','Weekend','star,smile,bolt,star','stitch'],
 ['Jelly','#fcb0cc','Bubble pop','hearts,bow,heart,smile','bubble','#b4e1ff'],
 ['Retro','#efca88','GOOD VIBES','smile,flower,smile,flower','retro']
]
const stickers={star:'Bintang',hearts:'Dua hati',flower:'Bunga',bow:'Pita',shades:'Kacamata hitam',glasses:'Kacamata hati',crown:'Mahkota',cat:'Telinga kucing',heart:'Hati',smile:'Senyum',cherry:'Ceri',bolt:'Petir',moon:'Bulan',cloud:'Awan',sun:'Matahari',leaf:'Daun',panda:'Panda',bear:'Beruang',loop:'Coretan hati',blush:'Pipi merah',mustache:'Kumis',headphone:'Headphone',bunny:'Kelinci',cap:'Topi'}
const dark='#292333',yellow='#ffdf46',pink='#ff729f',cream='#fffdf6'
function sticker(c,id,x,y,w,angle=0){
 c.save();c.translate(x,y);c.rotate(angle*Math.PI/180);c.scale(w/100,w/100);c.translate(-50,-50)
 c.lineWidth=3;c.lineCap=c.lineJoin='round';c.strokeStyle=dark
 function path(d,f,s=dark,l=3){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke(p)}}
 function oval(x,y,r,h,f,s=dark,l=3,a=0){c.beginPath();c.ellipse(x,y,r,h,a,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}}
 function face(y=48){oval(42,y,2.5,5,dark,null);oval(58,y,2.5,5,dark,null);path('M41 '+(y+8)+'q9 12 18 0',null,dark,3)}
 function heart(x,y,size,col=pink){c.save();c.translate(x,y);c.scale(size/100,size/100);path('M50 91C37 80 4 59 4 34C4 9 33 4 50 26C69 2 96 12 96 34C96 59 63 80 50 91Z',col,dark,4);path('M16 36Q17 26 27 25',null,'white',5);c.restore()}
 if(/^real[0-9]+$/.test(id))mvSticker(c,id)
 else if(Object.hasOwn(pocketIcons,id))pocketArt(c,id)
 else if(Object.hasOwn(scraps,id))scrapObject(c,id)
 else if(Object.hasOwn(sprites,id))drawSprite(c,id)
 else if(pictureIcons[id])c.drawImage(pictureIcons[id],0,0,100,100)
 else if(Object.hasOwn(ornaments,id)||Object.hasOwn(words,id))customArt(c,id)
 else switch(id){
 case 'star':path('M42 10 Q50 -4 57 10L67 31 90 34Q104 36 93 47L77 62 81 85Q83 98 70 92L50 81 27 93Q16 98 18 84L22 62 6 46Q-4 35 10 34L33 31Z',yellow,dark,3.3);face(46);oval(33,55,4.4,2.8,'#ff9669',null);oval(67,55,4.4,2.8,'#ff9669',null);break
 case 'flower':for(let i=0;i<8;i++){let a=i*Math.PI/4;oval(50+27*Math.cos(a),50+27*Math.sin(a),21,13,cream,dark,3,a)}oval(50,50,21,21,yellow);face(46);break
 case 'loop':path('M3 68Q19 91 57 61C93 33 71 4 50 38C34 17 22 29 33 48Q56 91 97 70',null,'white',5);break
 case 'heart':heart(1,1,98);break
 case 'hearts':heart(2,7,68);heart(57,48,42,'#ffabca');break
 case 'cherry':path('M26 65Q54 44 54 11Q62 56 73 63',null,'#455937',4);path('M56 15Q88 6 91 35Q66 36 56 15Z','#89bd5a');oval(26,71,20,20,'#fa494e');oval(73,71,20,20,'#f54b59');path('M15 68l5 -6M63 68l5 -6',null,cream,5);break
 case 'moon':path('M75 7C-9 0 -3 106 68 91Q89 85 95 66C42 85 37 19 75 7Z',yellow);break
 case 'cloud':path('M21 78C-2 77 0 46 20 45C21 11 62 11 68 36C96 24 108 76 79 78Z',cream);face(51);break
 case 'sun':for(let i=0;i<12;i++){c.save();c.translate(50,50);c.rotate(i*Math.PI/6);path('M0 -36V-45',null,'#f7902f',6);c.restore()}oval(50,50,30,30,yellow);face();break
 case 'smile':oval(50,50,45,45,yellow);oval(36,38,4,10,dark,null);oval(64,38,4,10,dark,null);path('M23 55Q48 98 77 55',null,dark,5);break
 case 'bolt':path('M64 3L12 57H42L34 97 89 39H59Z',yellow);break
 case 'leaf':path('M18 83Q-3 25 90 10Q91 85 18 83Z','#95cf6a');path('M9 92L72 30M37 64V43M49 53H66',null);break
 case 'bow':path('M42 46L16 86 32 83 38 95 51 53 65 94 71 80 85 83 57 43Z','#ff8fb4');path('M50 41Q9 -11 5 33T50 50Q96 79 95 33T50 41Z','#ff92b9');path('M25 37L44 44M76 37L56 44',null);oval(50,44,11,11,pink);break
 case 'bear':case 'panda':{let p=id==='panda',f=p?'white':'#c6895d';for(let x of [21,79])oval(x,25,16,16,p?dark:f);oval(50,55,44,36,f);for(let x of [32,68]){oval(x,53,p?10:4,p?12:6,dark,null);oval(x,51,2,2,cream,null)}oval(50,62,5,3,dark,null);path('M42 69Q46 74 50 68Q54 74 58 69',null);break}
 case 'blush':for(let x of [15,85]){oval(x,50,14,7,'#ff7998ab',null);for(let a=-6;a<=6;a+=6)path('M'+(x+a-2)+' 53l4 -6',null,'#ff547c',2)}break
 case 'glasses':heart(2,27,45);heart(53,27,45);path('M46 47Q50 43 54 47',null);break
 case 'shades':path('M3 39Q16 32 45 39Q51 41 55 39Q82 32 97 39L94 50Q88 79 60 60L53 46H47L41 60Q10 77 5 50Z','#101015','#08080a');path('M12 43L26 40M65 43L79 40',null,'#6e6c79',2);break
 case 'crown':path('M14 79L5 22 32 46 50 12 68 46 95 22 86 79Z',yellow);oval(50,59,6,8,pink);break
 case 'cat':path('M5 68Q2 21 12 18L38 48Q50 42 62 48L88 18Q98 21 95 68Q50 38 5 68Z',dark);path('M12 54L13 30 28 48M88 54L87 30 72 48',pink,null);break
 case 'bunny':for(let x of [29,71]){let a=x===29?-.33:.33;oval(x,49,16,45,cream,dark,3,a);oval(x,49,8,34,'#ffb7ca',null,1,a)}break
 case 'mustache':path('M50 46Q35 23 22 48Q14 60 3 45Q11 82 50 60Q89 82 97 45Q86 60 78 48Q65 23 50 46Z',dark);break
 case 'cap':path('M6 62Q4 16 45 18Q83 18 85 64Z','#5876db');path('M7 62Q60 49 97 71L63 76Z','#708ef0');break
 case 'headphone':path('M8 60C4 -4 96 -4 92 60',null,dark,11);path('M8 60C4 -4 96 -4 92 60',null,'#cdcad9',6);for(let x of [13,87])oval(x,64,11,22,'#dfdce8');break
 }
 c.restore()
}
function baseGeometry(l,s={}){
 let [cols,rows]=layouts[l],width=1000,p=s.padding??(cols>1?46:58),gap=s.gap??(cols>1?26:40),side=(width-p*2-gap*(cols-1))/cols,foot=(cols>1?132:166)+(s.stamp?46:0)
 const paper=paperOf(s)
 if(paper){p=s.padding??103;side=(width-p*2-gap*(cols-1))/cols;foot=197+(s.stamp?46:0)}
 const top=paper?201:p
 let height=top+rows*side+(rows-1)*gap+foot
 return{width,height,p,side,foot,cells:Array.from({length:rows*cols},(_,i)=>({x:p+(i%cols)*(side+gap),y:top+Math.floor(i/cols)*(side+gap),w:side}))}
}
function contrast(hex){let n=parseInt(hex.slice(1),16);return ((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)>143?'#241e33':'#fffaf1'}
function backdrop(c,s,g){
 let {width:w,height:h}=g,pat=s.pattern||frames[s.frame][4]
 c.fillStyle=s.color
 if(s.end){let grad=c.createLinearGradient(0,0,w*.6,h);grad.addColorStop(0,s.color);grad.addColorStop(1,s.end);c.fillStyle=grad}
 c.fillRect(0,0,w,h)
 patternArt(c,pat,w,h,s);c.fillStyle=contrast(s.color);c.save()
 if(pat==='stitch'){c.strokeStyle='#fff5ca';c.setLineDash([18,10]);c.lineWidth=4;c.strokeRect(20,20,w-40,h-40)}
 if(pat==='confetti'){for(let i=0;i<h*.37;i++){c.save();c.translate((i*317)%w,(i*191)%h);c.rotate(i*1.7);c.fillStyle=['#7151c3','#fc4b62','#059d98','#fcfaeb'][i%4];c.fillRect(-4,-10,8,20);c.restore()}}
 if(pat==='bubble'){for(let y=0;y<h+100;y+=117)for(let x=0;x<w+100;x+=140){c.beginPath();c.arc(x+28,y+20,42,0,Math.PI*2);c.fillStyle='#ffffff44';c.fill();c.lineWidth=5;c.strokeStyle='#ffffffb0';c.stroke()}}
 if(pat==='retro'){for(let x=0;x<w;x+=80)for(let y=0;y<h;y+=80){c.save();c.translate(x+40,y+40);c.rotate((x+y)%160?0:Math.PI/2);c.fillStyle=['#ef732e','#be4939','#ffe4ad','#4c896d'][((x+2*y)/80)%4];c.beginPath();c.arc(-40,0,40,-Math.PI/2,Math.PI/2);c.arc(40,0,40,Math.PI/2,1.5*Math.PI);c.fill();c.restore()}}
 if(pat==='film'){c.fillStyle='#ffe4b0';for(let i=24;i<h-30;i+=49)for(let x of [10,w-30]){c.beginPath();c.roundRect(x,i,20,30,4);c.fill()}}
 if(pat==='check'){c.globalAlpha=.1;for(let i=0;i<h;i+=80)c.fillRect(0,i,w,40);for(let i=0;i<w;i+=80)c.fillRect(i,0,40,h)}
 if(pat==='lines'){c.globalAlpha=.25;for(let i=0;i<h;i+=16)c.fillRect(0,i,w,2)}
 if(pat==='waves'){c.globalAlpha=.4;c.strokeStyle='white';c.lineWidth=6;for(let i=12;i<h;i+=32){c.beginPath();c.moveTo(0,i);for(let j=0;j<w;j+=80)c.bezierCurveTo(j+40,i-29,j+40,i+29,j+80,i);c.stroke()}}
 if(['dots','heart','cloud','cherry','star'].includes(pat)){c.globalAlpha=pat==='dots'?.32:.54;for(let y=21,r=0;y<h;y+=68,r++)for(let x=r%2?65:20;x<w;x+=95){if(pat==='dots'){c.beginPath();c.arc(x,y,10,0,7);c.fill()}else sticker(c,pat,x,y,32,r%2?15:-15)}}
 c.restore()
}
function decorations(c,s,g){
 let {height:h,foot}=g,icons=frames[s.frame][3].split(','),b=h-foot
 if(!s.decor)return
 if(s.frame>=78){pixelDecor(c,s,g);return}
 if(s.frame===72){signatureArt(c,g);return}
 if(!icons[0])return
 let points=[[83,82,148,-15],[924,86,146,12],[907,b-7,169,13],[104,b+22,178,-18]]
 icons.forEach((a,i)=>sticker(c,a,...points[i]))
 if(s.frame===24){
 for(let [x,y,w,a] of [[957,b*.45,73,8],[33,b*.51,59,-12],[705,27,42,3]])sticker(c,'silverStar',x,y,w,a)
 c.save();c.lineWidth=8;c.lineJoin=c.lineCap='round';c.strokeStyle='white'
 c.stroke(new Path2D('M179 60 Q201 18 224 48 T283 19 M740 '+(h-80)+'q28 -49 42 0q32 -49 46 -14q5 22 -48 57q-41 -25 -40 -43'))
 c.restore()
 }
 if(s.frame===0){
 c.save();c.lineWidth=8;c.lineJoin=c.lineCap='round';c.strokeStyle='white'
 c.stroke(new Path2D('M163 85 C191 24 228 91 281 20'))
 c.stroke(new Path2D('M852 '+(h-87)+'q-36 -28 -52 6q-16 -31 -37 -9q-17 23 39 57q38 -25 50 -54Z'))
 c.stroke(new Path2D('M230 '+(h-76)+'q-24 -47 -46 -29q-22 21 48 66q27 -46 12 -54q-13 -6 -14 17Z'))
 for(let [x,y,w,a] of [[966,Math.floor(b*.45),57,9],[36,b*.57,58,-16],[698,29,43,15]]){c.save();c.translate(x,y);c.rotate(a/57);c.scale(w/100,w/100);c.strokeStyle=dark;c.fillStyle=yellow;c.lineWidth=5;let d=new Path2D('M0 -48L12 -15 49 -15 20 7 30 43 0 21 -31 43 -20 7 -49 -15 -12 -15Z');c.fill(d);c.stroke(d);c.restore()}
 c.restore()}
}
