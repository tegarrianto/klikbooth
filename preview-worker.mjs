// Kedipita public share service. The editor sends a photo-free template and
// one 1200 x 630 card after the user presses the explicit create button.
const editor='https://tegarrianto.github.io/klikbooth/'
const allowed=new Set(['https://tegarrianto.github.io','https://klikbooth-studio.workspace-te-8871.chatgpt.site'])
const base='https://kedipita-preview.workspace-te-8871.chatgpt.site'
const limits=new Map()
const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key=id=>'cards/'+id+'.json'
const uuid=()=>crypto.randomUUID().replaceAll('-','')
function validCard(str){
 if(typeof str!=='string'||str.length>460000||!str.startsWith('/9j/'))return false
 const s=atob(str),u=i=>s.charCodeAt(i),n=i=>u(i)*256+u(i+1)
 if(n(s.length-2)!==0xffd9)return false
 let dimensions=false
 for(let p=2;p+4<s.length;){
 if(u(p)!==255)return false
 const type=u(p+1),size=n(p+2)
 if(size<2||p+2+size>=s.length)return false
 if(type===192||type===194)dimensions=n(p+5)===630&&n(p+7)===1200
 if(type===218)return dimensions
 if(type===225||type===254)return false
 p+=2+size
 }
 return false
}
function unpack(code){
 if(typeof code!=='string'||code.length>65536||!/^[\w-]+={0,2}$/.test(code))throw Error()
 const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0))))
 if(!Number.isInteger(data.frame)||data.frame<0||data.frame>=frameLabels.frames.length||!Array.isArray(data.items)||data.items.length>32||
 typeof data.text!=='string'||data.text.length>50||'photo' in data||'clip' in data||'user' in data||data.items.some(x=>typeof x.id!=='string'||'img' in x||'mask' in x))throw Error()
 return data
}
function page(id,data){
 const canonical=id?base+'/d/'+id:base+'/'
 const cover=id?base+'/i/'+id+'.jpg':editor+'kedipita-majalah.png'
 const title=escape((data?.title||'Kedipita')+(id?' · Kedipita':' · Pixel Photobooth'))
 const desc=id?'Pakai desain ini dengan fotomu sendiri. Buka di Kedipita dan sesuaikan sesukamu.':'Buat bingkai, stiker, dan judul majalah di Kedipita.'
 const target=editor+(id?'?v=13&design='+id+'#d='+data.code:'?v=13')
 return new Response(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="id_ID"><meta property="og:site_name" content="Kedipita">
<meta property="og:url" content="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:image" content="${cover}"><meta property="og:image:secure_url" content="${cover}"><meta property="og:image:type" content="image/${id?'jpeg':'png'}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Pratinjau ${title}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${cover}">
<style>*{box-sizing:border-box}body{background-color:#18142d;background-image:linear-gradient(#7061ac12 1px,transparent 1px),linear-gradient(90deg,#7061ac12 1px,transparent 1px);background-size:28px 28px;color:#fff7ee;font:16px/1.5 system-ui,sans-serif;min-height:100svh;display:grid;place-items:center;margin:0;padding:24px 15px}main{width:min(100%,680px);min-width:0;text-align:center}header{font:bold 23px monospace;color:#ffb0d3;margin-bottom:22px}img{width:100%;display:block;box-shadow:0 5px #100c20;border-radius:12px;border:2px solid #816993}h1{font-size:clamp(22px,4vw,32px);overflow-wrap:anywhere;margin:24px 0 6px}p{color:#d1c7e5;margin:0 auto 22px;max-width:420px}a{background:#ffa1c9;color:#2e1b3b;text-decoration:none;font-weight:bold;display:inline-block;padding:14px 24px 17px;border-radius:8px;box-shadow:inset 0 -5px #c66394,0 0 0 2px #120d20}a:focus-visible{outline:3px solid white}</style>
</head><body><main><header>Kedipita</header><img src="${cover}" alt="Pratinjau ${title}"><h1>${escape(data?.title||'Studio foto Kedipita')}</h1><p>${desc}</p><a href="${target}">${id?'Pakai desain ini':'Buka studio'}</a></main>${id?'<script src="/view.js" defer></script>':''}</body></html>`,{headers:{...headers,'Content-Type':'text/html;charset=UTF-8','Content-Security-Policy':"default-src 'none'; img-src 'self' https://tegarrianto.github.io; style-src 'unsafe-inline'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'"}})
}
async function publish(req,env,path){
 const origin=req.headers.get('Origin')
 if(!allowed.has(origin))return new Response('Origin tidak dikenal',{status:403,headers})
 const cors={...headers,'Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}
 const result=(status,obj={})=>Response.json(obj,{status,headers:cors})
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors})
 if(req.method!=='POST')return result(405)
 if(!req.headers.get('Content-Type')?.startsWith('text/plain'))return result(415)
 const length=Number(req.headers.get('Content-Length'))
 if(!length||length>530000)return result(413)
 let body
 try{body=await req.json()}catch{return result(400)}
 if(path==='/remove'){
 if(!/^[a-f0-9]{32}$/.test(body?.id)||!/^[a-f0-9]{32}$/.test(body?.token))return result(400)
 const obj=await env.BUCKET.head(key(body.id))
 if(!obj||obj.customMetadata?.token!==body.token)return result(404)
 await env.BUCKET.delete(key(body.id))
 return result(200,{removed:true})
 }
 const ip=req.headers.get('CF-Connecting-IP')||'unknown',minute=Math.floor(Date.now()/60000)
 if(limits.size>4096)limits.clear()
 const rate=limits.get(ip)
 if(rate?.minute===minute&&rate.total>=20)return result(429)
 limits.set(ip,{minute,total:rate?.minute===minute?rate.total+1:1})
 let design
 try{design=unpack(body.code);if(!validCard(body.image))return result(400)}catch{return result(400)}
 const id=uuid(),token=uuid(),title=design.text.trim().replace(/\s+/g,' ')||'Desain '+(design.frame+1)
 await env.BUCKET.put(key(id),JSON.stringify({title,code:body.code,image:body.image}),{customMetadata:{token}})
 if(env.DB)await storeEvent(env,id,'share',id).run().catch(()=>console.warn('Share metric unavailable'))
 return result(201,{id,token})
}
// Reports contain aggregates only. The server-to-server credential is bound at deploy.
const frameLabels={"frames":["Daydream","Sweetheart","Film Roll","Sky Blue","Matcha","Cherry Pop","Midnight","Sunshine","Classic","Ribbon","Disco","Newsprint","Panda","Seaside","Latte","Berry","Lavender","Noir","Sunset","Aurora","Birthday","Denim","Jelly","Retro","Star Jelly","Chrome","Bubblegum","Flip Phone","Supernova","Girlhood","Ribbon Cake","Blush","Cupid","Date Night","Swan Lake","Red Velvet","Game Over","Level Up","Offline","8 Bit Love","Space Bar","Loading","Scrapbook","Sticky Notes","Study Club","Photo Dump","Pen Pals","Page 01","Cine Club","Burnt 35","Viewfinder","Velvet","Gel Silver","Contact","Debut","Backstage","Bias","Encore","Soundcheck","Playlist","Night Out","Neon","Rave","Golden Hour","Mirror Ball","Club 00","Picnic","Matcha Bar","Sea Salt","Paws","Weekend","Bloom","Kedip Biru","Sorbet","Rona","Pukul Lima","Karcis","Minggu Pagi","Berry Cat","Star Quest","Froggy","Cloud Nine","1UP","Moon Bunny","Mixtape","Matinee","Headliner","Orbit","Level Up","Disco Club","Air Mail","Tide Club","Campfire","Flower Shop","Dog Park","Book Club","Kopi Susu","Matcha","Berry Jam","Slice Club","Ramen Bar","Sundae","Sore Sore","Dear Me","Blue Notes","Matcha Trip","Cat Nap","Kabar Baik","Overtime","Loud Cut","Kota Kita","Pop Soda","Roll 08","Hotline","Sunset Run","Cloud Hop","Star Catch","Kebun Mini","Deep Save","Magic Loot","Pink OS","Dial Up","Cat Chat","Co-op","Mint Cam","Save Slot","Biru AM","Kaset Sore","B-Side","Petal FM","Sea Glass","Last Train","Bit Beat","Dream FM","Heart Sync","Boss Radio","Lagoon","Orbit 99","Memo Pop","Orbit Club","Airmail","Latte Log","Seafoam","Dream Vault","City Rush","Green Room","Moodboard","Night Pass","Doodle Lab","Toko Pita","Kirim Rindu","Jalan Terus","Campfire","Pasir Putih","Rail Diary","City Walk","Berry Basket","Roti Pagi","Melon Pop","Pomme","Cake Date","Sunny Pear","Mochi Hop","Oyen Club","Froggie","Tiny Paws","Baby Bao","Piyo Piyo","Lunar Mail","Galaksi Mini","Cloud Puff","Potion Lab","Stardust","Lucky Locket","Sky Paint","Dream OS","Pixel Mail","Cloud.exe","Dial Up","Reboot","Monochrome","Flashback","Two of Us","Proof Sheet","Replay Noir","Stay Still","Kopi Susu","Slow Bar","First Sip","Brunch Club","Café Window","Sunset Latte","Sealed Kiss","Velvet Note","From Paris","Rose Ink","Paper Hearts","Dear Diary","Us Again","Sunday Club","Pink Promise","Just Peachy","Picnic Stories","Puppy Love","Last Train","Street Light","Blue Hour","Day Ticket","Sunday Market","Postcode","Messy Roll","Extra Takes","After Class","Just Because","Camera Roll","Weekend File","Pocket Notes","Midnight Denim","Jeans Diary","Patchwork","Blue Pocket","Red Stitch","Blue Compact","Pink Flash","Silver Shot","Night Cam","Lucky Lens","Candy Zoom","Receipt Memories","Cherry Picnic","Lazy Cat Garden","Garden Bill","Fruit Stand","Meadow Nap"],"stickers":{"star":"Bintang","hearts":"Dua hati","flower":"Bunga","bow":"Pita","shades":"Kacamata hitam","glasses":"Kacamata hati","crown":"Mahkota","cat":"Telinga kucing","heart":"Hati","smile":"Senyum","cherry":"Ceri","bolt":"Petir","moon":"Bulan","cloud":"Awan","sun":"Matahari","leaf":"Daun","panda":"Panda","bear":"Beruang","loop":"Coretan hati","blush":"Pipi merah","mustache":"Kumis","headphone":"Headphone","bunny":"Kelinci","cap":"Topi","silverStar":"Bintang chrome","chrome":"Chrome heart","candy":"Jelly heart","pinkBow":"Pita satin","planet":"Saturnus","pixel":"Pixel love","cd":"CD hologram","tape":"Washi tape","rec":"Rekam","labelStar":"Stiker bintang","spark":"Bintang kecil","gummy":"Gummy bear","word0":"SLAY","word1":"no filter","word2":"OMG!","word3":"bestie","word4":"spill!","word5":"delulu","word6":"lowkey","word7":"cute!","word8":"GASSS","word9":"BRB","word10":"luv u","word11":"VIBES","word12":"rawr!","word13":"sunkissed","word14":"LOL","word15":"POV","word16":"mood","word17":"chill","word18":"iyain aja","word19":"iconic","word20":"on repeat","word21":"hbd!","word22":"XOXO","word23":"healing","word24":"soft era","word25":"main character","word26":"gemes","word27":"anti galau","word28":"fit check","word29":"ily <3","word30":"no skip","word31":"santai","catface":"Kucing","dog":"Anjing","fox":"Rubah","hamster":"Hamster","tiger":"Harimau","rabbit":"Kelinci","pig":"Babi","cow":"Sapi","bearKoala":"Koala","paw":"Jejak","swan":"Angsa","chick":"Piyik","frog":"Katak","dino":"Dino","unicorn":"Unicorn","bee":"Lebah","duck":"Bebek","otter":"Berang-berang","fish":"Ikan","dolphin":"Lumba-lumba","lips":"Kiss","lipstick":"Lipstik","perfume":"Lotion","cupid":"Cupid","message":"Surat","rose":"Mawar","butterfly":"Kupu-kupu","pearls":"Manik-manik","daisies":"Daisy","sparkleHeart":"Cinta","ring":"Cincin","charm":"Jimat","peony":"Sakura","tulip":"Tulip","ribbonHeart":"Kado","love":"Love","rosebuds":"Buket","teddy":"Teddy","cake":"Kue","cherries":"Ceri","wine":"Anggur","basket":"Piknik","berry":"Stroberi","tea":"Matcha","coffee":"Kopi","orange":"Jeruk","boba":"Boba","fries":"Kentang","pizza":"Pizza","doughnut":"Donat","sushi":"Sushi","gelato":"Es-krim","ramen":"Ramen","peach":"Persik","melon":"Semangka","toast":"Croissant","popcorn":"Popcorn","shell":"Kerang","wave":"Ombak","sunshade":"Pantai","plane":"Pesawat","sunsetIcon":"Sunset","mic":"Mic","clapper":"Film","cameraTag":"Kamera","headphones":"Musik","disco":"Disko","ticket":"Tiket","film":"Negatif","guitar":"Gitar","confettiTag":"Pesta","music":"Nada","piano":"Piano","flame":"Api","balloon":"Balon","present":"Hadiah","trophy":"Piala","shoes":"Sepatu","alien":"Monster","console":"Game","ufo":"UFO","floppy":"Disket","phone":"Telepon","rocket":"Roket","hourglass":"Waktu","pin":"Pin","pencil":"Pensil","stamp":"Label","post":"Pos","notebook":"Jurnal","books":"Buku","robot":"Robot","ghost":"Hantu","boom":"Ledakan","game":"Joystick","disc":"DVD","vinyl":"Piringan hitam","cassette":"Kaset pita","passport":"Paspor","pine":"Pohon pinus","foilStar":"Bintang emas","ball":"Bola tenis","boneTag":"Tulang","letter":"Surat cinta","quill":"Bulu pena","moka":"Moka pot","bean":"Biji kopi","soda":"Minuman soda","lantern":"Lampion","ptBus":"Bus liburan","ptLuggage":"Koper mini","ptStamp":"Prangko gunung","ptCompass":"Kompas","ptRoad":"Rambu jalan","ptTent":"Tenda","ptMap":"Peta kota","ptShell":"Kerang mutiara","ptPass":"Tiket kereta","ptToast":"Roti senyum","ptPear":"Pir madu","ptJam":"Selai stroberi","ptCake":"Kue ceri","ptMilk":"Susu","ptSoda":"Soda melon","ptLemon":"Lemon","ptRoll":"Roti gulung","ptApple":"Apel merah","ptBun":"Kelinci susu","ptCub":"Beruang madu","ptKit":"Kucing oren","ptFrog":"Kodok matcha","ptPup":"Anjing kuping panjang","ptChick":"Anak ayam","ptPanda":"Panda mini","ptSeal":"Anjing laut","ptHam":"Hamster","ptSleep":"Awan tidur","ptRocket":"Roket kecil","ptStar":"Bintang jatuh","ptMoon":"Bulan tidur","ptUfo":"UFO","ptComet":"Komet","ptFlask":"Ramuan ajaib","ptWand":"Tongkat bintang","ptCharm":"Gantungan hati","real0":"Stroberi · Real","real1":"Ceri · Real","real2":"Croissant · Real","real3":"Es matcha · Real","real4":"Pancake · Real","real5":"Cupcake · Real","real6":"Kue stroberi · Real","real7":"Botol susu · Real","real8":"Kopi · Real","real9":"Selai stroberi · Real","real10":"Persik · Real","real11":"Irisan lemon · Real","real12":"Roti mentega · Real","real13":"Biskuit hati · Real","real14":"Puding · Real","real15":"Apel · Real","real16":"Anggur · Real","real17":"Tart bluberi · Real","real18":"Jeruk · Real","real19":"Kiwi · Real","real20":"Wafel · Real","real21":"Es krim · Real","real22":"Boba · Real","real23":"Macaron · Real","real24":"Donat · Real","real25":"Sandwich · Real","real26":"Cokelat · Real","real27":"Telur · Real","real28":"Madu · Real","real29":"Soda · Real","real30":"Pita satin biru · Real","real31":"Pita satin pink · Real","real32":"Pita beludru · Real","real33":"Peniti · Real","real34":"Klip kertas · Real","real35":"Binder clip · Real","real36":"Selotip · Real","real37":"Washi tape · Real","real38":"Sobekan kraft · Real","real39":"Segel lilin · Real","real40":"Koran sobek · Real","real41":"Renda · Real","real42":"Meteran · Real","real43":"Gunting · Real","real44":"Denim · Real","real45":"Kain pink · Real","real46":"Liontin emas · Real","real47":"Gantungan bintang · Real","real48":"Kain kotak · Real","real49":"Mutiara hati · Real","real50":"Sobekan buku · Real","real51":"Bintang perak · Real","real52":"Jepit rambut · Real","real53":"Kancing · Real","real54":"Hati denim · Real","real55":"Paku payung · Real","real56":"Kuas · Real","real57":"Prangko bunga · Real","real58":"Surat cinta · Real","real59":"Gelang manik · Real","real60":"Bunga aster · Real","real61":"Mawar kering · Real","real62":"Bunga biru · Real","real63":"Bunga matahari · Real","real64":"Lili · Real","real65":"Pakis · Real","real66":"Semanggi · Real","real67":"Daun oak · Real","real68":"Lavender kering · Real","real69":"Kapas · Real","real70":"Tulip · Real","real71":"Bunga kering · Real","real72":"Sakura · Real","real73":"Kupu biru · Real","real74":"Kupu oranye · Real","real75":"Jamur · Real","real76":"Pinus · Real","real77":"Maple · Real","real78":"Kerang · Real","real79":"Bintang laut · Real","real80":"Batu biru · Real","real81":"Kuarsa pink · Real","real82":"Mutiara · Real","real83":"Monstera · Real","real84":"Daun pinus · Real","real85":"Sukulen · Real","real86":"Kaktus · Real","real87":"Dandelion · Real","real88":"Poppy · Real","real89":"Pansy · Real","real90":"Kamera digital · Real","real91":"CD hologram · Real","real92":"Headphone · Real","real93":"Komputer retro · Real","real94":"Disket · Real","real95":"Vinyl · Real","real96":"Kaset · Real","real97":"Mikrofon · Real","real98":"Telepon · Real","real99":"Mouse · Real","real100":"Film analog · Real","real101":"Pita film · Real","real102":"HP lipat · Real","real103":"Keyboard · Real","real104":"Radio · Real","real105":"Konsol · Real","real106":"TV tabung · Real","real107":"Bola disko · Real","real108":"Jam saku · Real","real109":"Jam dinding · Real","real110":"Kamera instan · Real","real111":"CD player · Real","real112":"Jam beker · Real","real113":"Monitor · Real","real114":"Mesin tik · Real","real115":"Polaroid · Real","real116":"Papan film · Real","real117":"Taksi · Real","real118":"Pesawat kertas · Real","real119":"Sepatu roda · Real","real120":"Kucing oren · Real","real121":"Kucing putih · Real","real122":"Kucing hitam · Real","real123":"Anjing emas · Real","real124":"Kelinci · Real","real125":"Boneka beruang · Real","real126":"Panda · Real","real127":"Penguin · Real","real128":"Bebek · Real","real129":"Boneka babi · Real","real130":"Katak rajut · Real","real131":"Anak ayam · Real","real132":"Hamster · Real","real133":"Anjing putih · Real","real134":"Paus · Real","real135":"Balon hati · Real","real136":"Bintang biru · Real","real137":"Bulan emas · Real","real138":"Kacamata hati · Real","real139":"Mahkota · Real","real140":"Sepatu balet · Real","real141":"Tas pink · Real","real142":"Kantong jeans · Real","real143":"Sepatu bot · Real","real144":"Keranjang · Real","real145":"Payung · Real","real146":"Buku · Real","real147":"Kaus kaki · Real","real148":"Penutup telinga · Real","real149":"Topi merah · Real","pxKitty":"Kucing pixel","pxBerry":"Stroberi pixel","pxLife":"Hati pixel","pxStar":"Bintang pixel","pxBow":"Pita pixel","pxBun":"Kelinci pixel","pxShroom":"Jamur pixel","pxFlower":"Bunga pixel","pxFrog":"Katak pixel","pxCloud":"Awan pixel","pxMoon":"Bulan pixel","pxPad":"Gamepad pixel","pxNote":"Not musik pixel","pxFish":"Ikan pixel","pxMail":"Surat pixel","pxWing":"Sayap pixel","pxGem":"Kristal pixel","pxUfo":"UFO pixel","pxKey":"Kunci pixel","pxSprout":"Tunas pixel","pxCam":"Kamera pixel"}}
const featureLabels={upload:'Unggah foto',camera:'Kamera',sticker:'Stiker',frame:'Pilih bingkai',removeBG:'Hapus latar',mix:'Padu padan',music:'Kartu musik',magazine:'Huruf majalah',label:'Teks bebas',filter:'Filter',gif:'Live GIF',boom:'Boomerang',draft:'Simpan draf',template:'Simpan desain',print:'Cetak',send:'Bagikan lewat aplikasi',copy:'Salin link desain',share:'Buat link publik',download:'Unduh',use:'Pakai desain'}
const visits=new Map()
const validId=x=>typeof x==='string'&&/^[0-9a-f]{32}$/.test(x)
const wib=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
const known=(v,items,otherwise)=>items.includes(v)?v:otherwise
function storeEvent(env,id,kind,detail='',browser='',country='',device='',source=''){
 return env.DB.prepare('INSERT OR IGNORE INTO metrics(id,day,kind,detail,browser,country,device,source) VALUES (?,?,?,?,?,?,?,?)')
 .bind(id,wib(),kind,detail,browser,country,device,source)
}
async function track(req,env,path){
 const origin=req.headers.get('Origin'),isLink=path==='/opened'
 if(isLink?origin!==base:origin!==new URL(editor).origin)return new Response(null,{status:403,headers})
 const cors={...headers,'Access-Control-Allow-Origin':origin,'Vary':'Origin'}
 const done=(status=204)=>new Response(null,{status,headers:cors})
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('text/plain')||!(Number(req.headers.get('content-length'))<=8192))return done(400)
 if(/bot\b|spider|crawler|facebookexternalhit|WhatsApp\/|preview/i.test(req.headers.get('User-Agent')||''))return done()
 const minute=Math.floor(Date.now()/60000),ip=req.headers.get('CF-Connecting-IP')||'unknown'
 if(visits.size>4096)visits.clear()
 const old=visits.get(ip),n=old?.minute===minute?old.n+1:1
 visits.set(ip,{minute,n})
 if(n>300)return done(429)
 const data=await req.json().catch(()=>null)
 if(!validId(data?.browser)||!validId(data?.id))return done(400)
 const {id,browser}=data
 if(isLink){
 if(!validId(data.link)||!await env.BUCKET.head(key(data.link)))return done(404)
 await storeEvent(env,id,'open',data.link,browser).run()
 return done()
 }
 const batch=[]
 const location=req.cf?.country||req.headers.get('CF-IPCountry')||'XX'
 if(data.visit===true){
 const country=/^[A-Z]{2}$/.test(location)?location:'XX'
 const device=known(data.device,['HP','Tablet','Desktop'],'Lainnya')
 const source=known(data.source,['Instagram','TikTok','Facebook','WhatsApp','X','YouTube','Google','Telegram','Kedipita','Langsung','Lainnya'],'Lainnya')
 batch.push(storeEvent(env,id,'visit','',browser,country,device,source))
 }
 if(Array.isArray(data.events)){
 for(const [idx,e] of data.events.slice(0,24).entries()){
 if(!Array.isArray(e))continue
 let [k,v]=e
 if(k==='frame'&&Number.isInteger(v)&&frameLabels.frames[v])v=String(v)
 else if(k==='sticker'&&typeof v==='string'&&Object.hasOwn(frameLabels.stickers,v)){}
 else if(k==='feature'&&typeof v==='string'&&Object.hasOwn(featureLabels,v)){}
 else if(k==='download'&&['PNG','JPG','GIF','Bingkai PNG'].includes(v)){}
 else if(k==='capture')v=''
 else if(k==='use'&&validId(v)){}
 else continue
 batch.push(storeEvent(env,id+'-'+idx,k,v))
 }
 }
 batch.push(env.DB.prepare('INSERT INTO presence(browser,seen) VALUES (?,?) ON CONFLICT(browser) DO UPDATE SET seen=excluded.seen').bind(browser,Date.now()))
 if(data.visit)batch.push(env.DB.prepare('DELETE FROM presence WHERE seen < ?').bind(Date.now()-180000))
 await env.DB.batch(batch)
 return done()
}
async function report(req,env){
 if(req.method!=='GET'||!env.KEDIPITA_STATS_KEY||req.headers.get('Authorization')!=='Bearer '+env.KEDIPITA_STATS_KEY)return new Response(null,{status:403,headers})
 const url=new URL(req.url),from=url.searchParams.get('from'),to=url.searchParams.get('to')
 const valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d
 if(!valid(from)||!valid(to)||from>to||Date.parse(to)-Date.parse(from)>365*86400000)return new Response(null,{status:400,headers})
 const query=(sql,...params)=>env.DB.prepare(sql).bind(...params)
 const period=sql=>query(sql,from,to)
 const count="count(*) AS n,count(DISTINCT NULLIF(browser,'')) AS people"
 const clause=' FROM metrics WHERE day BETWEEN ? AND ? '
 const groups=['country','device','source']
 const [live,summary,timeline,weekly,monthly,detail,...breakdowns]=await env.DB.batch([
 query('SELECT count(*) AS n FROM presence WHERE seen>=?',Date.now()-120000),
 period('SELECT kind,'+count+clause+'GROUP BY kind'),
 ...['day',"date(day, '-' || ((cast(strftime('%w',day) AS integer)+6)%7) || ' days')","substr(day,1,7)||'-01'"].map(exp=>period('SELECT '+exp+' AS bucket,kind,'+count+clause+'GROUP BY bucket,kind ORDER BY bucket')),
 period("SELECT kind,detail,"+count+clause+"AND kind NOT IN ('visit','capture') GROUP BY kind,detail ORDER BY n DESC"),
 ...groups.map(field=>period("SELECT "+field+" AS label,count(*) AS n"+clause+"AND kind='visit' GROUP BY "+field+" ORDER BY n DESC"))
 ])
 const byWeek=weekly.results,byMonth=monthly.results,totals=detail.results
 const frames=[],stickers=[],features={},downloads=[],links=new Map()
 for(const {kind,detail:v,n,people} of totals){
 if(kind==='frame')frames.push({label:frameLabels.frames[v],n})
 if(kind==='sticker')stickers.push({label:frameLabels.stickers[v],n})
 if(kind==='download')downloads.push({label:v,n})
 if(['share','open','use'].includes(kind)){
 const link=links.get(v)||{id:v,share:0,open:0,people:0,use:0}
 link[kind]=n;if(kind==='open')link.people=people
 links.set(v,link)
 }
 const label=featureLabels[kind==='feature'?v:kind]
 if(label)features[label]=(features[label]||0)+n
 }
 const rows=Object.entries(features).map(([label,n])=>({label,n})).sort((a,b)=>b.n-a.n)
 return Response.json({from,to,at:Date.now(),online:live.results[0].n,summary:summary.results,
 series:[timeline.results,byWeek,byMonth],frames,stickers,features:rows,downloads,
 links:[...links.values()].sort((a,b)=>b.open-a.open),
 ...Object.fromEntries(groups.map((name,i)=>[name,breakdowns[i].results]))},{headers})
}
// Count a visible page opening, never a crawler fetching a JPEG or OG metadata.
function beacon(){
 let sent=false
 function open(){
 if(sent||document.visibilityState!=='visible'||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 sent=true
 const random=()=>crypto.randomUUID().replaceAll('-','')
 let browser=random()
 try{const key='kedipita.preview.browser';browser=localStorage.getItem(key)||browser;localStorage.setItem(key,browser)}catch{}
 fetch('/opened',{method:'POST',credentials:'omit',keepalive:true,body:JSON.stringify({id:random(),browser,link:location.pathname.split('/')[2]})}).catch(()=>{})
 }
 document.addEventListener('visibilitychange',open);open()
}

export default {
 async fetch(req,env){
 const path=new URL(req.url).pathname
 if(path==='/stats')return report(req,env)
 if(path==='/collect'||path==='/opened')return track(req,env,path)
 if(path==='/view.js')return new Response('('+beacon.toString()+')()',{headers:{...headers,'Content-Type':'application/javascript'}})
 if(path==='/create'||path==='/remove')return publish(req,env,path)
 if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405,headers})
 if(path==='/')return page()
 const route=path.match(/^\/(?:d\/([a-f0-9]{32})\/?|i\/([a-f0-9]{32})\.jpg)$/)
 if(route){
 const id=route[1]||route[2],obj=await env.BUCKET.get(key(id))
 if(obj){
 const data=await obj.json()
 if(route[1])return page(id,data)
 const bytes=Uint8Array.from(atob(data.image),ch=>ch.charCodeAt(0))
 return new Response(req.method==='HEAD'?null:bytes,{headers:{...headers,'Content-Type':'image/jpeg','Content-Length':String(bytes.length),'Cross-Origin-Resource-Policy':'cross-origin'}})
 }
 }
 return new Response('Desain tidak ditemukan atau link sudah dinonaktifkan.',{status:404,headers:{...headers,'Content-Type':'text/plain;charset=UTF-8'}})
 }
}
