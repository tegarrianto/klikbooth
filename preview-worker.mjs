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
 if(!Number.isInteger(data.frame)||data.frame<0||data.frame>=150||!Array.isArray(data.items)||data.items.length>32||
 typeof data.text!=='string'||data.text.length>50||'photo' in data||'clip' in data||'user' in data||data.items.some(x=>typeof x.id!=='string'||'img' in x||'mask' in x))throw Error()
 return data
}
function page(id,data){
 const canonical=id?base+'/d/'+id:base+'/'
 const cover=id?base+'/i/'+id+'.jpg':editor+'kedipita-majalah.png'
 const title=escape((data?.title||'Kedipita')+(id?' · Kedipita':' · Pixel Photobooth'))
 const desc=id?'Pakai desain ini dengan fotomu sendiri. Buka di Kedipita dan sesuaikan sesukamu.':'Buat bingkai, stiker, dan judul majalah di Kedipita.'
 const target=editor+(id?'?v=11#d='+data.code:'?v=11')
 return new Response(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="id_ID"><meta property="og:site_name" content="Kedipita">
<meta property="og:url" content="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:image" content="${cover}"><meta property="og:image:secure_url" content="${cover}"><meta property="og:image:type" content="image/${id?'jpeg':'png'}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Pratinjau ${title}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${cover}">
<style>*{box-sizing:border-box}body{background-color:#18142d;background-image:linear-gradient(#7061ac12 1px,transparent 1px),linear-gradient(90deg,#7061ac12 1px,transparent 1px);background-size:28px 28px;color:#fff7ee;font:16px/1.5 system-ui,sans-serif;min-height:100svh;display:grid;place-items:center;margin:0;padding:24px 15px}main{width:min(100%,680px);min-width:0;text-align:center}header{font:bold 23px monospace;color:#ffb0d3;margin-bottom:22px}img{width:100%;display:block;box-shadow:0 5px #100c20;border-radius:12px;border:2px solid #816993}h1{font-size:clamp(22px,4vw,32px);overflow-wrap:anywhere;margin:24px 0 6px}p{color:#d1c7e5;margin:0 auto 22px;max-width:420px}a{background:#ffa1c9;color:#2e1b3b;text-decoration:none;font-weight:bold;display:inline-block;padding:14px 24px 17px;border-radius:8px;box-shadow:inset 0 -5px #c66394,0 0 0 2px #120d20}a:focus-visible{outline:3px solid white}</style>
</head><body><main><header>Kedipita</header><img src="${cover}" alt="Pratinjau ${title}"><h1>${escape(data?.title||'Studio foto Kedipita')}</h1><p>${desc}</p><a href="${target}">${id?'Pakai desain ini':'Buka studio'}</a></main></body></html>`,{headers:{...headers,'Content-Type':'text/html;charset=UTF-8','Content-Security-Policy':"default-src 'none'; img-src 'self' https://tegarrianto.github.io; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"}})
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
 return result(201,{id,token})
}
export default {
 async fetch(req,env){
 const path=new URL(req.url).pathname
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
