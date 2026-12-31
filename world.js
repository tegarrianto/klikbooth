// A little low-resolution world drawn from the edges inward to accommodate any booth size.
function landscape(c,w,h,theme=0){
 const palettes=[
 ['#48398b','#9164cd','#f395cb','#ffccaa','#fff6b9','#d38ac4','#fbb5d3','#ffe2de','#a16bc3','#764fa4','#533e86','#392c67','#251e49','#ba6cac','#fa9fba'],
 ['#4489ce','#6fbdef','#9ee3ef','#fff4c8','#fff5ae','#a2d3ee','#d8f5fd','#fffef6','#7badd0','#618cb5','#38658f','#254674','#192b53','#66c9b9','#e6f982'],
 ['#151840','#232867','#423b8b','#a76fc2','#fff1cb','#443a89','#654b9f','#946eca','#483881','#373275','#29265a','#1c1b42','#110f32','#8e83e1','#90e4ff']
 ][theme]
 const [sky,a,b,d,sun,shade,cloud,lit,far,mid,tree,near,ink,grass,petal]=palettes
 let seed=723
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(x,y,l,t,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.ceil(l),Math.ceil(t))}
 function blend(k,v,f){let rgb=[1,3,5].map(i=>Math.round(parseInt(k.slice(i,i+2),16)*(1-f)+parseInt(v.slice(i,i+2),16)*f));return 'rgb('+rgb+')'}
 const stops=[sky,a,b,d,d]
 for(let y=0;y<h;y+=3){
 let t=4*y/h,i=Math.floor(t);rect(0,y,w,3,blend(stops[i],stops[i+1],t-i))
 }
 function oval(x,y,l,t,color){
 for(let i=-t;i<=t;i++){const r=Math.round(Math.sqrt(1-i*i/(t*t))*l);rect(x-r,y+i,r*2+1,1,color)}
 }
 for(let i=0;i<w*h/320;i++){
 let x=rnd()*w,y=rnd()*h*.57
 rect(x,y,1,1,rnd()>.5?'#fff4e4':'#ffdcff82')
 }
 const sx=w*.903,sy=h*.261,r=Math.max(10,Math.round(Math.min(w,h)*.051))
 oval(sx,sy,r+6,r+6,'#ffe5ab18');oval(sx,sy,r+3,r+3,'#ffe4c92a')
 for(let y=-r;y<=r;y++){
 let dx=Math.round(Math.sqrt(r*r-y*y)),inner=Math.round(Math.sqrt(Math.max(0,r*r-(y+r*.33)**2)))
 let span=theme===1?2*dx+1:Math.min(2*dx+1,Math.max(0,r*.53-inner+dx))
 if(y>r*.67)span=2*dx+1
 rect(sx-dx,sy+y,span,1,sun)
 }
 function sparkle(x,y,z){
 rect(x-z,y,z*2+1,1,sun);rect(x,y-z,1,z*2+1,sun)
 if(z>2)rect(x-1,y-1,3,3,'#fff9ee')
 }
 ;[[.08,.27,3],[.17,.19,2],[.95,.36,3],[.89,.13,2],[.21,.43,2],[.05,.5,2],[.71,.115,2],[.79,.39,2]].forEach(([x,y,s])=>sparkle(w*x,h*y,s))
 function puff(x,y,z){
 const lumps=[[-33,0,12,4],[-21,-3,12,8],[-8,-6,13,12],[7,-11,16,16],[21,-4,12,9],[32,0,12,4]]
 for(let j=0;j<3;j++){
 for(let [px,py,l,t] of lumps){
 const u=Math.round(t*z)
 if(u>0)oval(x+px*z,y+(py+j*2)*z,Math.round(l*z),u,[lit,cloud,shade][j])
 }
 }
 rect(x-49*z,y+1,100*z,3*z,cloud);rect(x-34*z,y+4*z,73*z,2*z,shade)
 rect(x-53*z,y+6*z,27*z,1,lit);rect(x+13*z,y+10*z,21*z,1,cloud)
 }
 puff(w*.016,h*.399,.91);puff(w*.21,h*.33,.48);puff(w*.945,h*.49,1.14);puff(w*.10,h*.57,1.24);puff(w*.76,h*.57,.85)
 for(let i=0;i<30;i++)rect(rnd()*w,h*(.39+.30*rnd()),rnd()*18+4,1,rnd()<.5?lit:cloud)
 function pine(x,y,z,col,glint){
 rect(x-1,y-z,2,z,col)
 for(let i=0;i<z*.88;i++){
 let radius=Math.floor((i*.22+1)*(.65+.4*((i%Math.ceil(z*.21))/Math.ceil(z*.21))))
 rect(x-radius,y-z+i,2*radius+1,1,col)
 if(glint&&i>5&&rnd()>.51)rect(x-radius,y-z+i,1+rnd()*radius*.68,1,glint)
 }
 }
 for(let j=0;j<4;j++){
 let jitter=0
 for(let x=0;x<w;x++){
 jitter=.91*jitter+(rnd()-.5)*1.8
 const y=h*(.68+j*.071+.042*Math.sin(x/34+j*2)+.027*Math.sin(x/14+j)+.015*Math.cos(x/6))+jitter
 rect(x,y,1,h,[far,mid,tree,near][j])
 if(j&&x%3===0)pine(x,y+3,Math.floor(rnd()*j*7+6),[far,mid,tree,near][j])
 }
 }
 for(let i=0;i<13;i++){
 let x=(rnd()<.5?0:w)+(rnd()-.5)*w*.42
 pine(x,h*.96,Math.floor(h*(.17+rnd()*.24)),near,tree)
 }
 for(let x of [.024,.094,.934,.99])pine(w*x,h*.98,Math.floor(h*(.28+rnd()*.22)),ink,near)
 for(let x=0;x<w;x++){
 let y=h*(.91+.034*Math.sin(x/30)+.017*Math.cos(x/17))+rnd()*3
 rect(x,y,1,h,ink)
 if(rnd()<.36){rect(x,y-1,1,3,grass);rect(x+1,y-2,1,2,grass)}
 }
 for(let i=0;i<w*.36;i++){
 let x=rnd()*w,y=h*(.93+rnd()*.07)
 rect(x,y,2,1,near)
 if(rnd()<.28){rect(x,y-3,1,4,grass);rect(x-1,y-4,3,2,rnd()>.38?petal:sun);rect(x,y-5,1,2,lit)}
 }
 for(let i=0;i<w*.11;i++){
 let x=rnd()*w,y=h*(.69+.24*rnd());rect(x-1,y-1,3,3,'#ffdf8c30');rect(x,y,1,1,sun)
 }
}
