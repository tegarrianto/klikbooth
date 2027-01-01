// Mix-and-match layer settings are separate from the frame, photos and movable stickers.
function extraPaper(c,t,g,s){
 const {kind,accent:a}=t,h=g.height
 if(kind==='pin'){
 pasteAt(c,511,725,-5,()=>{
 ripped(c,-420,-566,840,1140,'#fffbeb',76,16)
 for(let j=-505;j<552;j+=48)zBox(c,-385,j,760,2,a+'3c')
 zBox(c,-303,-544,3,1090,a+'70')
 })
 for(let x of [190,790]){zBox(c,x-35,200,70,34,'#bf8f88','#73434e',11);zBox(c,x-17,160,34,58,'#f9aaad','#793742',16);zBox(c,x-11,168,11,29,'#fff2de','',7)}
 }else if(kind==='skybook'){
 c.save();c.strokeStyle=a+'80';c.lineWidth=8
 for(let j=0;j<3;j++){c.beginPath();c.ellipse(500,760,370+j*60,702,-.62,0,Math.PI*2);c.stroke()}
 c.restore()
 for(let n=0;n<31;n++)zText(c,'✦',38+(n*523)%919,244+(n*107)%1044,52,17+(n%4)*12,a)
 }else if(kind==='mail'){
 for(let i=0;i<h;i+=75)for(let x of [25,975])pasteAt(c,x,i,31,()=>zBox(c,-15,-26,31,50,i%2?a:'#e05f5b'))
 pasteAt(c,798,306,12,()=>{
 c.save();c.strokeStyle=a;c.lineWidth=5
 for(let r of [83,99]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
 zText(c,'BY AIR',0,0,154,35,a,'F18');c.restore()
 })
 }else if(kind==='news'||kind==='pass'){
 for(let y of [73,211,h-150,h-59])zBox(c,37,y,926,6,a)
 zText(c,kind==='pass'?'A D M I T    O N E    /    K E D I P I T A':'KEDIPITA WEEKLY     •     THE CULTURE EDIT',500,39,804,31,a,'F17')
 for(let i=0;i<61;i++)zBox(c,57+6*i,h-133,1+(i*7)%5,56,a)
 if(kind==='news'){
 for(let j=0;j<84;j++)for(let x of [29,346,662])zBox(c,x,235+j*12,280-j%7*14,5,a+'42')
 }else{
 for(let y=260;y<h-170;y+=49)for(let x of [0,970])zBox(c,x,y,30,24,a,'',6)
 pasteAt(c,883,747,90,()=>zText(c,'ACCESS    •    008    /    KDP',0,0,868,112,a,'F17'))
 }
 }else if(kind==='ink'){
 for(const [x,y,r] of [[80,325,16],[749,955,-37],[116,1080,11],[904,615,151]])pasteAt(c,x,y,r,()=>{
 paperPath(c,'M-52 34 Q95 -60 116 44 Q127 126 16 130 Q-34 122 -16 61 Q17 -6 172 107 M161 61 L176 113 L128 124',null,'#fffdf7',28)
 paperPath(c,'M-52 34 Q95 -60 116 44 Q127 126 16 130 Q-34 122 -16 61 Q17 -6 172 107 M161 61 L176 113 L128 124',null,a,11)
 })
 }
}
function mixDecor(c,s,g){
 const bits=s.mixBits||0,h=g.height
 if(!bits)return
 c.save()
 if(bits&1)for(const [x,y,r] of [[115,225,-24],[890,h-220,-31],[837,73,12]])pasteAt(c,x,y,r,()=>{
 ripped(c,-107,-28,214,56,'#ffdf9de0',r,11)
 for(let i=-96;i<109;i+=26)zBox(c,i,-26,9,53,'#ff9b84a3')
 })
 if(bits&2)for(let i=0;i<9;i++)sticker(c,['pxLife','pxStar','pxNote','pxGem','pxFlower'][i%5],i%2?936:62,126+((i*259)%(h-217)),i%3?68:94)
 if(bits&4)for(const [x,y,r] of [[119,h*.7,15],[882,h*.27,31],[91,h*.39,-23],[895,h*.79,-10]])pasteAt(c,x,y,r,()=>{
 let star='M -25 -14 L -15 -71 L 12 -23 L 70 -30 L 28 10 L 52 61 L 0 35 L -51 67 L -38 12 L -76 -12 Z'
 paperPath(c,star,'#ffdf55','#fffaf1',20);paperPath(c,star,null,'#e54644',7)
 })
 if(bits&8)for(const [x,y,r] of [[798,h*.67,7],[208,h*.27,-7]])pasteAt(c,x,y,r,()=>{
 zBox(c,-141,-50,282,100,'#fffdf8','#291734',34,6)
 if(x>500)zText(c,'<3',0,1,196,65,'#ed467f','F6')
 else for(let j=-1;j<=1;j++)zBox(c,-15+j*58,-15,30,30,'#94829e','',15)
 })
 c.restore()
}
function mixButton(){return button('Padu padan',openMixer,null,'link openMix')}
function openMixer(){
 const temp=clone(state)
 if(state.mode)Object.assign(temp,motionState(track()[phase]||track()[0]))
 dialog('Padu padan','<div class="mixSheet"><div class="mixView"><canvas id="mixPreview"></canvas></div><div class="mixBody"><label class="row">Kartu musik<input type="checkbox" id="mixMusic"></label><div id="mixSong"><select id="mixStyle" aria-label="Tampilan musik"><option>Player</option><option>Sorot lirik</option><option>Gelombang 8-bit</option></select><input type="text" id="mixTitle" aria-label="Judul lagu" placeholder="Judul lagu" maxlength="55"><input type="text" id="mixArtist" aria-label="Artis" placeholder="Artis" maxlength="46"><textarea id="mixLyric" aria-label="Potongan lirik" placeholder="Potongan lirik" rows="2" maxlength="105"></textarea></div><label id="mixLayout">Susunan foto<select id="mixPlan" aria-label="Susunan foto"></select></label><div id="mixDecals"></div></div><button class="primary" id="mixApply">Terapkan</button></div>')
 const drawMix=()=>{render($('mixPreview'),temp,390);$('mixSong').hidden=!temp.music}
 $('mixMusic').checked=!!temp.music
 $('mixMusic').onchange=e=>{temp.music=e.target.checked;temp.songEdited=true;drawMix()}
 $('mixStyle').selectedIndex=temp.songStyle||0
 $('mixStyle').onchange=e=>{temp.songStyle=e.target.selectedIndex;temp.songEdited=true;drawMix()}
 for(const [id,k] of [['mixTitle','songTitle'],['mixArtist','songArtist'],['mixLyric','lyrics']]){
 $(id).value=temp[k]||'';$(id).oninput=e=>{temp[k]=e.target.value;temp.songEdited=true;drawMix()}
 }
 const t=zineOf(temp)
 $('mixLayout').hidden=!t||!!state.mode
 if(t&&!state.mode){
 const menu=$('mixPlan')
 menu.add(new Option('Ikuti tata letak',''))
 for(const [i,name] of [[0,'Solo'],[1,'Dua diagonal'],[4,'Dua vertikal'],[2,'Tiga bertumpuk'],[5,'Satu + dua'],[3,'Empat acak'],[6,'Lajur kanan'],[9,'Lajur kiri'],[10,'Tiga asimetris'],[11,'Poster + dua'],[12,'Dua bertumpuk']])menu.add(new Option(name,String(i)))
 menu.value=temp.remixPlan!=null&&zPlan[temp.remixPlan]===temp.layout?temp.remixPlan:''
 menu.onchange=()=>{temp.remixPlan=menu.value===''?undefined:Number(menu.value);temp.layout=temp.remixPlan==null?state.layout:zPlan[temp.remixPlan];drawMix()}
 }
 for(const [i,label] of ['Selotip','Pixel','Doodle','Chat'].entries()){
 const b=button(label,()=>{temp.mixBits=(temp.mixBits||0)^(1<<i);b.setAttribute('aria-pressed',!!(temp.mixBits&(1<<i)));drawMix()},null,'choice')
 b.setAttribute('aria-pressed',!!(temp.mixBits&(1<<i)));$('mixDecals').append(b)
 }
 drawMix()
 $('mixApply').onclick=()=>{
 studioStats('feature','mix');if(temp.music)studioStats('feature','music')
 modal.close()
 commit(()=>{
 for(const k of ['music','songEdited','songTitle','songArtist','lyrics','songStyle','mixBits','remixPlan'])state[k]=temp[k]
 if(!state.mode)state.layout=temp.layout
 zoomTo(1)
 })
 reveal()
 }
}
