import {GIFEncoder,quantize,applyPalette} from './gifenc.esm.js'
const gif=GIFEncoder()
self.onmessage=({data:{rgba,w,h,delay,last}})=>{
 const palette=quantize(rgba,256,{format:'rgb565'})
 gif.writeFrame(applyPalette(rgba,palette,'rgb565'),w,h,{palette,delay,repeat:0})
 if(last){gif.finish();const bytes=gif.bytes();self.postMessage({bytes},[bytes.buffer])}
 else self.postMessage({next:true})
}
