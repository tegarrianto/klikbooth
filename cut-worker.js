// Run only on demand. CPU works without camera, WebGL, or cross-origin isolation.
importScripts('tf.min.js')
let ready
self.onmessage=async({data})=>{
 try{
 if(!ready)ready=(async()=>{
 await tf.setBackend('cpu')
 await tf.ready()
 return tf.loadGraphModel(new URL('selfie.json',self.location.href).href)
 })()
 const model=await ready
 const alpha=tf.tidy(()=>{
 const x=tf.tensor3d(new Uint8Array(data),[256,256,4],'int32').slice([0,0,0],[256,256,3]).toFloat().div(255).expandDims()
 const y=model.predict(x).slice([0,0,0,1],[1,256,256,1])
 return Uint8ClampedArray.from(y.dataSync(),v=>v*255)
 })
 postMessage(alpha,[alpha.buffer])
 }catch(e){postMessage({error:true})}
}
