const sprites={
 pxKitty:['Kucing pixel','.##......##./#ww#....#ww#/#wpw####wpw#/#wpwwwwwwpw#/#wwwwwwwwww#/#ww#wwww#ww#/#ww#wwww#ww#/#ppw#ww#wpp#/#wwww##wwww#/.#wwwwwwww#./..########..'],
 pxBerry:['Stroberi pixel','.....##...../...##gg###../..#ggggggg#./..##g##g##../.#rr#rr#rr#./#rpprrrprrr#/#rwrryrrrrd#/#rryrrryrrd#/.#rrryrrrd#./.#ryrrrydd#./..#rrrddd#../...#rddd#.../....####....'],
 pxLife:['Hati pixel','..###...###../.#ppp#.#rrr#./#pwwpp#rrrrr#/#pwrprrrrrrr#/#prrrrrrrrrd#/#rrrrrrrrrdd#/.#rrrrrrrdd#./..#rrrrrdd#../...#rrrdd#.../....#rdd#..../.....#d#...../......#......'],
 pxStar:['Bintang pixel','......#....../.....#y#...../.....#y#...../....#ywy#..../####ywwyy####/#wyyyyyyyyyo#/.#yy#yyy#yo#./..#y#yyy#o#../..#yypypyo#../..#yyyoyyo#../.#yyo###yyo#./.#o##...##o#./.##.......##.'],
 pxBow:['Pita pixel','.###.....###./#ppp#...#ppp#/#pwwp###pwwp#/#prr#prr#rrp#/#rpp#rrr#ppr#/.###r###r###./...#rp#pr#.../..#prr#rrp#../.#ppr#.#rpp#./.#r##...##r#./.##.......##.'],
 pxBun:['Kelinci pixel','..##....##../.#ww#..#ww#./.#wp#..#pw#./.#wp#..#pw#./.#ww####ww#./.#wwwwwwww#./#wwwwwwwwww#/#ww#wwww#ww#/#ppww##wwpp#/.#wwwwwwww#./..########..'],
 pxShroom:['Jamur pixel','...######.../..#rrrrww#../.#wwrrrwww#./#wwwrrrrwwr#/#rwrrwwrrrr#/#rrrrwwrrrd#/#ddrrrrrddd#/.##########./..#wwwwww#../..#w#ww#w#../..#wwwwww#../...######...'],
 pxFlower:['Bunga pixel','....####..../...#wwww#.../.###wwww###./#www####www#/#ww#yyyy#ww#/#ww#y##y#ww#/.#w#yyyy#w#./..#w####w#../.#www##www#./.#www##www#./..###..###..'],
 pxFrog:['Katak pixel','..###..###../.#ggg##ggg#./.#g#gllg#g#./#gggggggggg#/#gggggggggg#/#ppg#gg#gpp#/#gggg##gggg#/.#gllllllg#./..########..'],
 pxCloud:['Awan pixel','.....####...../....#wwww#..../..##wwwwww##../.#wwwwwwwwww#./#www#wwww#www#/#wpwww##wwwpw#/#bbbbbbbbbbbb#/.############.'],
 pxMoon:['Bulan pixel','.....####.../...##yy#..../..#yyw#...../.#yyw#....../.#yyy#....../#yyyy#....../#yyyyy#....#/#yyyyyy####y#/.#yyyyyyyyy#./..#oyyyyyy#../...##oooo#.../.....####....'],
 pxPad:['Gamepad pixel','..########../.#bbbbbbbb#./#bb#bbbbbpb#/#b###bbbrbb#/#bb#bbbbbbb#/#bbb####bbb#/#bb#....#bb#/.##......##.']
}
Object.assign(sprites,{
 pxNote:['Not musik pixel','........####/...#####ppp#/...#ppppppp#./...#pppp####/...#####..#../...#......#../...#......#../.###....###./#pp#...#pp#./#pp#...#pp#./.##.....##..'],
 pxFish:['Ikan pixel','....####..../..##ooyo#..#/.#oyyyoyo##o#/#yy#yyyyooyo#/#yyyyyyoo##o#/.##ooooy#..#/...#####....'],
 pxMail:['Surat pixel','############/#w#wwwwww#w#/#ww#wwww#ww#/#www#rr#www#/#ww#rrrr#ww#/#w#w#rr#w#w#/#wwww##wwww#/############'],
 pxWing:['Sayap pixel','#..........#/#w#......#w#/#ww##..##ww#/#www####www#/.#wwwwwwww#./..#bbwwbb#../...##ww##.../.....##.....'],
 pxGem:['Kristal pixel','..########../.#bwwbbwwb#./#bbwbbbbwbb#/############/.#bbbbbbbb#./..#bbbbbb#../...#bbwb#.../....#bb#..../.....##.....'],
 pxUfo:['UFO pixel','....####..../...#wwbb#.../..#wbggbb#../.##########./#bybbppbbyb#/.##########./...#yyyy#.../..#yywwyy#..'],
 pxKey:['Kunci pixel','..###......./.#yyy#....../#yw#yy######/#yyyyyyyyyy#/.#yyy##y#yy#/..###.###.##'],
 pxSprout:['Tunas pixel','........####/####..##llg#/#llg##llgg#./.#llg#gg##../..###g##..../.....#g#..../.....#g#..../..########../.#oooooood#./############'],
 pxCam:['Kamera pixel','...#####..../.###ppp####./#pppppppwwp#/#pp####pppp#/#p#wwbb#ppp#/#p#wbbb#ppp#/#pp####pppp#/.##########.']
})
const spriteColors={'#':'#402647',w:'#fffaf2',p:'#ffadc9',r:'#ff547f',d:'#c83f73',y:'#ffdf62',o:'#ffa64e',l:'#d8ffac',g:'#85d58b',b:'#a3baff'}
function drawSprite(c,id){
 const rows=sprites[id][1].split('/'),width=Math.max(...rows.map(row=>row.length)),u=100/Math.max(width,rows.length)
 c.save();c.translate((100-width*u)/2,(100-rows.length*u)/2)
 rows.forEach((row,i)=>[...row].forEach((v,j)=>{if(v!=='.'){c.fillStyle=spriteColors[v];c.fillRect(j*u,i*u,u+.44,u+.44)}}))
 c.restore()
}
stickerSets.Pixel=Object.keys(sprites)
for(let k in sprites)stickers[k]=sprites[k][0]
function pixelDecor(c,s,g){
 const [a,b,d,e]=frames[s.frame][3].split(','),y=g.height-g.foot
 sticker(c,a,86,84,153);sticker(c,b,918,79,134);sticker(c,d,909,y+32,142);sticker(c,e,90,y+30,139)
 for(const [x,v] of [[33,y*.52],[965,y*.47],[511,29],[212,y+62],[792,y+62]]){
 c.fillStyle='#fffcee';c.fillRect(x-6,v-22,12,44);c.fillRect(x-19,v-6,38,12)
 }
}
function emptyCell(c,x,y,w,mini){
 c.save();c.translate(x,y);c.scale(w/100,w/100)
 c.fillStyle=mini?'#fcf4ff':'#fff6fa';c.fillRect(0,0,100,100)
 c.fillStyle='#7e4d882a';c.fillRect(0,0,100,2.3);c.fillRect(0,2,2,98)
 if(!mini){
 c.fillStyle='#bc9ec875'
 for(let i=6;i<93;i+=8)for(let k of [5,94]){
 c.fillRect(i,k,4,.72);c.fillRect(k,i,.72,4)
 }
 c.fillStyle='#b08ebd'
 for(let [x0,y0] of [[32,36],[68,64]]){c.fillRect(x0-2,y0,5,1);c.fillRect(x0,y0-2,1,5)}
 c.fillStyle='#d1b5d8';c.fillRect(48,42,5,19);c.fillRect(41,49,19,5)
 c.fillStyle='#7b598e';c.fillRect(47,40,5,19);c.fillRect(40,47,19,5)
 }
 c.restore()
}
const familyNames=['Caveat','DM Sans','Georgia','Mono','Pixelify','Silkscreen','Press Start','VT323','Jersey 10','Tiny5','Bangers','Pacifico','Cherry Bomb','Lobster','Satisfy','Marker','Playfair','Oswald','Elite','Fredoka']
function fontGrid(parent,selected,apply){
 let box=document.createElement('div');box.className='fontGrid'
 for(let i of [4,5,6,7,8,9,12,10,19,11,13,14,15,16,17,18,0,1,2,3]){
 let b=button(familyNames[i],()=>{let y=box.scrollTop;apply(i);let next=panel.querySelector('.fontGrid');if(next)next.scrollTop=y},null,'fontOption')
 b.style.fontFamily=fonts[i];b.style.fontSize=([5,6].includes(i)?11:[7,8].includes(i)?26:19)+'px'
 b.setAttribute('aria-pressed',selected===i);box.append(b)
 }
 parent.append(box)
 requestAnimationFrame(()=>{const b=box.querySelector('[aria-pressed=true]');if(b&&box.isConnected&&box.scrollTop===0&&b.offsetTop+b.offsetHeight>box.clientHeight)box.scrollTop=b.offsetTop})
}
const skyCanvas=$('sky'),worldNames=['Senja','Siang','Malam']
let world=0
try{world=Number(localStorage.getItem('kedipita.world'))||0;if(!worldNames[world])world=0}catch{}
function skyPaint(){
 let z=Math.max(2,Math.min(3,skyCanvas.clientWidth/300))
 skyCanvas.width=Math.max(140,Math.round(skyCanvas.clientWidth/z));skyCanvas.height=Math.max(120,Math.round(skyCanvas.clientHeight/z))
 landscape(skyCanvas.getContext('2d'),skyCanvas.width,skyCanvas.height,world)
 $('world').title='Ganti suasana studio · '+worldNames[world]
 $('world').ariaLabel=$('world').title
 $('world').querySelector('span').textContent=worldNames[world]
}
new ResizeObserver(skyPaint).observe(skyCanvas)
$('world').onclick=()=>{world=(world+1)%3;skyPaint();try{localStorage.setItem('kedipita.world',world)}catch{};if(tab==='Filter')controls()}

// 16 by 16 toolbar illustrations. Use the active tab's own color.
const tabPictures=[
 'M1 1h14v14H1zM3 3v10h10V3zM4 4h8v8H4zM5 5v6h6V5z',
 'M11 1h3v1h1v3h-1v2h-2v2h-2v2H7v3H5v1H1v-4h1V9h3V6h2V4h2V2h2zM11 3V4H9v2H7v1h2v2h1V7h2V5h1V3zM3 11v2h2v-2z',
 'M4 1h8v1h2v2h1v7h-2v2h-2v2H4v-1H2v-2H1V4h1V2h2zM4 3v1H3v8h1v1h5V9h4V4h-1V3zM5 5h2v2H5zM9 5h2v2H9zM5 8h1v1h2v1H5z',
 'M1 2h14v4h-2V4H9v8h2v2H5v-2h2V4H3v2H1z',
 'M5 1h2v3h2v2h2v2H9v2H7v3H5v-3H3V8H1V6h2V4h2zM5 6v2h2V6zM12 1h1v1h2v1h-2v2h-1V3h-2V2h2zM12 10h1v2h2v1h-2v2h-1v-2h-2v-1h2z'
]
tabs.forEach((name,i)=>{$('tab'+name).querySelector('svg').outerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+tabPictures[i]+'"/></svg>'})
