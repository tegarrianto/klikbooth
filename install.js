let installation=null
const launchedAsApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
const publicStudio='https://tegarrianto.github.io/klikbooth/?v=13'
const publicTitle='Kedipita · Memoryverse Photobooth & Scrapbook'
function showApp(){
 dialog('Aplikasi Kedipita','<img class="appCover" src="kedipita-majalah.png" alt="Kedipita, pixel photobooth dan scrapbook"><div id="installArea"></div><div class="row" id="sendApp"></div><button id="showHelp" class="choice wide">Panduan studio</button>')
 const send=$('sendApp')
 send.append(button('Salin link aplikasi',async e=>{
 const b=e.currentTarget
 try{await navigator.clipboard.writeText(publicStudio);b.textContent='Link disalin'}
 catch{const inp=document.createElement('input');inp.type='text';inp.readOnly=true;inp.value=publicStudio;send.after(inp);inp.select()}
 },'copy'))
 if(navigator.share)send.append(button('Bagikan',async()=>{
 try{await navigator.share({title:publicTitle,url:publicStudio})}catch(e){if(e.name!=='AbortError')notify('Coba salin link aplikasi.')}
 },'share'))
 $('showHelp').onclick=showGuide
 updateInstall()
}
function updateInstall(){
 const target=$('installArea')
 if(!target)return
 target.replaceChildren()
 const info=document.createElement('p')
 if(launchedAsApp())info.textContent='Kedipita sedang dibuka sebagai aplikasi.'
 else if(installation){
 const install=button('Pasang Kedipita',async()=>{
 const prompt=installation
 if(!prompt)return
 installation=null;install.disabled=true
 try{await prompt.prompt();const choice=await prompt.userChoice
 if(choice.outcome==='accepted'){target.textContent='Pemasangan disetujui.';return}
 }catch{}
 updateInstall()
 },'download','primary wide')
 target.append(install)
 info.textContent='Buka langsung dari layar utama. Simpan sesi ke Draf sebelum keluar.'
 }else if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
 info.textContent='Untuk memasang, buka di Safari, ketuk Bagikan, lalu Tambah ke Layar Utama. Aktifkan Buka sebagai App jika tersedia.'
 }else if(/Android/i.test(navigator.userAgent)){
 info.textContent='Untuk memasang, buka di Chrome. Ketuk menu ⋮, pilih Tambahkan ke layar utama, lalu Instal jika tersedia.'
 }else{
 info.textContent='Untuk memasang, pilih ikon instal di bilah alamat Chrome atau Edge jika tersedia. Di Safari Mac pilih File lalu Tambahkan ke Dock.'
 }
 target.append(info)
 const status=document.createElement('small')
 status.id='offlineStatus';target.append(status);showCacheStatus()
}
function showCacheStatus(){
 const el=$('offlineStatus')
 if(el)el.textContent=navigator.serviceWorker?.controller?'Studio siap digunakan offline.':'Buka dengan internet sampai studio siap offline.'
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installation=e;updateInstall()})
window.addEventListener('appinstalled',()=>{installation=null;updateInstall();if($('installArea'))$('installArea').textContent='Kedipita berhasil dipasang.'})
$('appMenu').onclick=showApp
$('appFooter').onclick=showApp
$('guideFooter').onclick=showGuide
if('serviceWorker' in navigator){
 navigator.serviceWorker.addEventListener('controllerchange',showCacheStatus)
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{
 if($('offlineStatus'))$('offlineStatus').textContent='Mode offline belum tersedia. Buka kembali dengan internet.'
 }))
}
