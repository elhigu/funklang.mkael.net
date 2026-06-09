(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const i of c.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function n(o){if(o.ep)return;o.ep=!0;const c=a(o);fetch(o.href,c)}})();class Xr{listeners=new Set;on(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}emit(t){for(const a of[...this.listeners])a(t)}}const zt=47110815,hn=zt+1,ft=31,ie=20,Xe=16,pt=8;function Ot(){return{outVar:0,fn:0,instance:0,freq:0,freqVal:0,gain:0,gainVal:0,width:0,widthVal:0,val1:0,val1Value:0,val2:0,val2Value:0}}const Yr=12*1024;function Zt(e=""){return{name:e,sampleLength:0,loopOffset:0,loopLength:0,slots:[]}}function Wn(e=""){return{name:e,data:new Int8Array(0)}}function On(){const e=[];for(let a=0;a<ft;a++)e.push(Zt());const t=[];for(let a=0;a<pt;a++)t.push(Wn());return{instruments:e,importedSamples:t}}function jn(e){return e<=0?0:e>>>2<<1}function Xn(e){return e<=2?0:e-2}function Jt(e,t){if(e<=2)return 0;const a=jn(e),n=Xn(e);let o=Math.max(a,Math.min(n,t|0));return o&1&&(o-=1),o<a&&(o=a),o>n&&(o=n),o}function wn(e,t){return Math.max(0,e-t)}const Zr=[{value:0,label:"LP"},{value:1,label:"HP"},{value:2,label:"BP"},{value:3,label:"Notch"}],Jr=[{value:0,label:"LP"},{value:1,label:"HP"}],Qr=[{value:0,label:"fwd"},{value:1,label:"rev"}],bn=[{code:1,name:"vol",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!0}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:255,label:"gain"}}]},{code:2,name:"osc_saw",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:3,name:"osc_tri",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:4,name:"osc_sine",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:5,name:"osc_pulse",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}},{field:"widthVal",selector:"width",type:{kind:"var-or-const",min:0,max:127,label:"duty"}}]},{code:6,name:"osc_noise",category:"osc",params:[{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:7,name:"enva",category:"env",params:[{field:"val1Value",selector:"val1",type:{kind:"var-or-const",min:0,max:127,label:"attack"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:8,name:"envd",category:"env",params:[{field:"val1Value",selector:"val1",type:{kind:"var-or-const",min:0,max:127,label:"decay"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"sustain"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:9,name:"add",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2"}}]},{code:10,name:"mul",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!0}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2",display:"fractional"}}]},{code:11,name:"dly_cyc",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:12,name:"cmb_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:13,name:"reverb",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:14,name:"ctrl",category:"ctrl",description:"Scales an audio signal (-32768..32767) down to a 0..127 control range — useful for feeding an oscillator output into a filter cutoff or similar param input.",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}}]},{code:15,name:"sv_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"reso"}},{field:"gain",type:{kind:"enum",options:Zr,label:"mode"}}]},{code:16,name:"distortion",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"gain"}}]},{code:17,name:"clone",category:"cross",crossInstrument:!0,params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:-16384,max:32830,label:"transpose"}},{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"gainVal",type:{kind:"enum",options:Qr,label:"dir"}},{field:"val2Value",type:{kind:"const-int",min:0,max:32767,label:"offset"}}]},{code:18,name:"chordgen",category:"cross",crossInstrument:!0,params:[{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"freq",type:{kind:"const-int",min:0,max:12,label:"note1"}},{field:"width",type:{kind:"const-int",min:0,max:12,label:"note2"}},{field:"val1",type:{kind:"const-int",min:0,max:12,label:"note3"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"shift"}}]},{code:19,name:"sample_hold",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"step"}}]},{code:20,name:"imported",category:"cross",description:"Plays an externally imported sample. NOT YET IMPLEMENTED in funklang.",unsupported:!0,params:[{field:"gain",type:{kind:"sample-ref",label:"sample"}}]},{code:21,name:"onepole_flt",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"gain",type:{kind:"enum",options:Jr,label:"mode"}}]},{code:22,name:"loop_gen",category:"cross",postRender:!0,params:[]},{code:23,name:"adsr",category:"env",params:[{field:"val2Value",type:{kind:"const-int",min:0,max:255,label:"attack"}},{field:"val1Value",type:{kind:"const-int",min:0,max:255,label:"decay"}},{field:"widthVal",type:{kind:"const-int",min:0,max:127,label:"sustain"}},{field:"freqVal",type:{kind:"const-int",min:0,max:255,label:"release"}},{field:"gainVal",type:{kind:"const-int",min:0,max:128,label:"gain"}}]},{code:24,name:"vocoder",category:"cross",description:"Vocoder — modulator × carrier. NOT IMPLEMENTED in funklang (no codegen case in synthnodes.h either). Not planned.",unsupported:!0,params:[{field:"val1",type:{kind:"var-source",label:"mod",allowNone:!1}},{field:"val2",type:{kind:"var-source",label:"carrier",allowNone:!1}}]}],Qt=new Map;for(const e of bn)Qt.set(e.code,e);function Ze(e){return Qt.get(e)}function Yn(e){return Qt.get(e)?.crossInstrument===!0}function He(e){return Qt.get(e)?.postRender===!0}const ea={1:{gainVal:128},2:{freqVal:50,gainVal:64},3:{freqVal:50,gainVal:64},4:{freqVal:50,gainVal:64},5:{freqVal:50,gainVal:64,widthVal:63},6:{gainVal:64},7:{val1Value:16,gainVal:64},8:{val1Value:16,val2Value:64,gainVal:64},9:{val1:1,val2Value:0},11:{gainVal:128},12:{gainVal:64},13:{val2Value:64,gainVal:64},15:{freqVal:16,val2Value:16},16:{gainVal:64},19:{gainVal:8}};function Zn(e,t){const a=ea[t];return a?{...e,...a}:e}function ta(e,t){const a=Ze(t),n=["freq","freqVal","gain","gainVal","width","widthVal","val1","val1Value","val2","val2Value"],o=new Set;if(a)for(const i of a.params)o.add(i.field),i.selector&&o.add(i.selector);const c={...e,fn:t};for(const i of n)o.has(i)||(c[i]=0);return c}function na(e,t,a){return t===a?e:e===t?a:t<e&&e<=a?e-1:a<=e&&e<t?e+1:e}class ra{constructor(t){this.patch=t}events=new Xr;setSlotParam(t,a,n,o){const i=this.instr(t).slots[a];if(!i)throw new RangeError(`slot index out of range: ${a}`);i[n]=o,n==="fn"||n==="outVar"?this.events.emit({instrIdx:t,kind:"structure"}):this.events.emit({instrIdx:t,kind:"param",coalesceKey:{instrIdx:t,slotIdx:a,field:String(n)}})}insertSlot(t,a,n){const o=this.instr(t);if(o.slots.length>=ie)throw new RangeError(`cannot insert: instrument already has ${ie} slots`);const c=Math.max(0,Math.min(a,o.slots.length));o.slots.splice(c,0,n),this.events.emit({instrIdx:t,kind:"structure"})}removeSlot(t,a){const n=this.instr(t);a<0||a>=n.slots.length||(n.slots.splice(a,1),this.events.emit({instrIdx:t,kind:"structure"}))}moveSlot(t,a,n){const o=this.instr(t);if(a<0||a>=o.slots.length)return;const[c]=o.slots.splice(a,1);if(!c)return;const i=Math.max(0,Math.min(n,o.slots.length));o.slots.splice(i,0,c),this.events.emit({instrIdx:t,kind:"structure"})}setInstrumentField(t,a,n){const o=this.instr(t);if(a==="sampleLength"&&typeof n=="number"){const i=n|0;n=Math.max(0,i-(i&1))}const c=o.sampleLength;if(o[a]=n,a==="sampleLength"){const i=o.sampleLength;c>0&&i>0&&o.loopOffset>0&&c!==i&&(o.loopOffset=Math.round(o.loopOffset*i/c));const u=Jt(o.sampleLength,o.loopOffset);u!==o.loopOffset&&(o.loopOffset=u);const f=Math.max(0,o.sampleLength-o.loopOffset);f!==o.loopLength&&(o.loopLength=f)}this.events.emit({instrIdx:t,kind:"meta",coalesceKey:{instrIdx:t,slotIdx:-1,field:String(a)}})}moveInstrument(t,a){const n=this.patch.instruments.length;if(t<0||t>=n||a<0||a>=n||t===a)return;const o=this.patch.instruments.slice(),[c]=this.patch.instruments.splice(t,1);if(!c)return;this.patch.instruments.splice(a,0,c);const i=new Map;for(let u=0;u<n;u++)i.set(u,this.patch.instruments.indexOf(o[u]));for(let u=0;u<n;u++){const f=this.patch.instruments[u];for(const m of f.slots){if(!Yn(m.fn))continue;const h=i.get(m.gain)??m.gain;m.gain=h<u?h:0}}this.events.emit({instrIdx:a,kind:"structure"})}instr(t){if(t<0||t>=ft)throw new RangeError(`instrument index out of range: ${t}`);const a=this.patch.instruments[t];if(!a)throw new RangeError(`instrument missing at index: ${t}`);return a}}const aa=600;function oa(e,t){return e.instrIdx===t.instrIdx&&e.slotIdx===t.slotIdx&&e.field===t.field}class sa{constructor(t,a={}){this.model=t,this.coalesceWindowMs=a.coalesceWindowMs??aa,this.now=a.now??(()=>Date.now()),this.baseline=structuredClone(t.patch),t.events.on(n=>this.onEvent(n))}past=[];future=[];baseline;lastKey=null;lastEventAt=0;restoring=!1;coalesceWindowMs;now;listeners=new Set;on(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notify(){for(const t of[...this.listeners])t()}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}onEvent(t){if(this.restoring)return;const a=t,n=this.now(),o=a.kind==="param"||a.kind==="meta",c=o?a.coalesceKey??null:null;let i=!0;o&&c&&this.lastKey&&oa(c,this.lastKey)&&n-this.lastEventAt<=this.coalesceWindowMs&&(i=!1),i?(this.past.push(this.baseline),this.baseline=structuredClone(this.model.patch),this.future=[],this.lastKey=c):this.baseline=structuredClone(this.model.patch),this.lastEventAt=n}sealCoalesce(){this.lastKey=null}undo(){if(!this.canUndo())return;const t=this.past.pop();this.future.push(structuredClone(this.model.patch)),this.restore(t),this.lastKey=null}redo(){if(!this.canRedo())return;const t=this.future.pop();this.past.push(structuredClone(this.model.patch)),this.restore(t),this.lastKey=null}restore(t){this.restoring=!0;try{this.model.patch=structuredClone(t),this.baseline=structuredClone(t),this.model.events.emit({instrIdx:-1,kind:"reset"})}finally{this.restoring=!1}this.notify()}}const la=new TextEncoder,ia=new TextDecoder("utf-8",{fatal:!0});class Jn{bytes;off;view;constructor(t){this.bytes=t,this.off=0,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength)}get length(){return this.bytes.length}get eof(){return this.off>=this.bytes.length}need(t){if(this.off+t>this.bytes.length)throw new RangeError(`unexpected EOF: needed ${t} bytes at offset ${this.off} (have ${this.bytes.length-this.off})`);const a=this.off;return this.off+=t,a}u8(){const t=this.need(1);return this.view.getUint8(t)}i8(){const t=this.need(1);return this.view.getInt8(t)}i16(){const t=this.need(2);return this.view.getInt16(t,!0)}u16(){const t=this.need(2);return this.view.getUint16(t,!0)}i32(){const t=this.need(4);return this.view.getInt32(t,!0)}u32(){const t=this.need(4);return this.view.getUint32(t,!0)}bytes_(t){const a=this.need(t);return this.bytes.slice(a,a+t)}cstr(){let t=0,a=0;for(;;){const o=this.u8();if(t|=(o&127)<<a,!(o&128))break;if(a+=7,a>35)throw new RangeError(`malformed 7-bit length prefix at offset ${this.off}`)}const n=this.need(t);return ia.decode(this.bytes.subarray(n,n+t))}}class Qn{chunks=[];len=0;get length(){return this.len}push(t){this.chunks.push(t),this.len+=t.length}u8(t){const a=new Uint8Array(1);a[0]=t&255,this.push(a)}i8(t){const a=new Uint8Array(1);new DataView(a.buffer).setInt8(0,t),this.push(a)}i16(t){const a=new Uint8Array(2);new DataView(a.buffer).setInt16(0,t,!0),this.push(a)}u16(t){const a=new Uint8Array(2);new DataView(a.buffer).setUint16(0,t,!0),this.push(a)}i32(t){const a=new Uint8Array(4);new DataView(a.buffer).setInt32(0,t,!0),this.push(a)}u32(t){const a=new Uint8Array(4);new DataView(a.buffer).setUint32(0,t,!0),this.push(a)}bytes_(t){this.push(new Uint8Array(t))}cstr(t){const a=la.encode(t);let n=a.length;const o=[];for(;n>=128;)o.push(n&127|128),n>>>=7;o.push(n&127),this.push(new Uint8Array(o)),this.push(new Uint8Array(a))}toUint8(){const t=new Uint8Array(this.len);let a=0;for(const n of this.chunks)t.set(n,a),a+=n.length;return t}}function ca(e,t){const a={outVar:e.i32(),fn:e.i32(),instance:e.u8(),freq:e.i16(),freqVal:e.i16(),gain:e.u8(),gainVal:e.u8(),width:e.u8(),widthVal:e.u8(),val1:e.i16(),val1Value:e.i16(),val2:e.i16(),val2Value:e.i16()};return t.loopOffset=e.i32(),t.loopLength=e.i32(),a}function da(e,t,a){e.i32(t.outVar),e.i32(t.fn),e.u8(t.instance),e.i16(t.freq),e.i16(t.freqVal),e.u8(t.gain),e.u8(t.gainVal),e.u8(t.width),e.u8(t.widthVal),e.i16(t.val1),e.i16(t.val1Value),e.i16(t.val2),e.i16(t.val2Value),e.i32(a.loopOffset),e.i32(a.loopLength)}function ua(e){return e.outVar===0&&e.fn===0&&e.instance===0&&e.freq===0&&e.freqVal===0&&e.gain===0&&e.gainVal===0&&e.width===0&&e.widthVal===0&&e.val1===0&&e.val1Value===0&&e.val2===0&&e.val2Value===0}function fa(e){const t=Zt(e.cstr());t.sampleLength=e.i32();const a=[];for(let o=0;o<ie;o++)a.push(ca(e,t));let n=a.length;for(;n>0&&ua(a[n-1]);)n--;return t.slots=a.slice(0,n),t}function pa(e,t){e.cstr(t.name),e.i32(t.sampleLength);const a=[];for(let o=0;o<ie;o++)a.push(Ot());const n=t.slots.findIndex(o=>He(o.fn));for(let o=0;o<Math.min(ie,t.slots.length);o++)o!==n&&(n>=0&&o===15||(a[o]=t.slots[o]));n>=0&&(a[15]=t.slots[n]);for(const o of a)da(e,o,t)}function er(e){const t=new Jn(e),a=t.i32();if(a!==zt)throw new Error(`bad magic: got 0x${(a>>>0).toString(16)} expected 0x${zt.toString(16)} (.akp)`);const n=[];for(let c=0;c<ft;c++)n.push(fa(t));const o=[];for(let c=0;c<pt;c++)o.push(Wn());if(!t.eof)for(let c=0;c<pt;c++){const i=t.cstr(),u=t.i32(),f=t.bytes_(u),m=new Int8Array(f.buffer,f.byteOffset,f.byteLength);o[c]={name:i,data:m}}return{instruments:n,importedSamples:o}}function Wt(e){const t=new Qn;if(t.i32(zt),e.instruments.length!==ft)throw new Error(`expected ${ft} instruments, got ${e.instruments.length}`);for(const a of e.instruments)pa(t,a);if(e.importedSamples.length!==pt)throw new Error(`expected ${pt} imported samples, got ${e.importedSamples.length}`);for(const a of e.importedSamples)t.cstr(a.name),t.i32(a.data.length),a.data.length>0&&t.bytes_(new Uint8Array(a.data.buffer,a.data.byteOffset,a.data.byteLength));return t.toUint8()}const jt=8+ie*33;function ma(e,t){const a={outVar:e.i32(),fn:e.i32(),instance:e.u8(),freq:e.i16(),freqVal:e.i16(),gain:e.u8(),gainVal:e.u8(),width:e.u8(),widthVal:e.u8(),val1:e.i16(),val1Value:e.i16(),val2:e.i16(),val2Value:e.i16()};return t.loopOffset=e.i32(),t.loopLength=e.i32(),a}function ha(e,t,a){e.i32(t.outVar),e.i32(t.fn),e.u8(t.instance),e.i16(t.freq),e.i16(t.freqVal),e.u8(t.gain),e.u8(t.gainVal),e.u8(t.width),e.u8(t.widthVal),e.i16(t.val1),e.i16(t.val1Value),e.i16(t.val2),e.i16(t.val2Value),e.i32(a.loopOffset),e.i32(a.loopLength)}function va(e){return e.outVar===0&&e.fn===0&&e.instance===0&&e.freq===0&&e.freqVal===0&&e.gain===0&&e.gainVal===0&&e.width===0&&e.widthVal===0&&e.val1===0&&e.val1Value===0&&e.val2===0&&e.val2Value===0}function ga(e){if(e.length!==jt)throw new Error(`bad .aki length: got ${e.length} expected ${jt}`);const t=new Jn(e),a=t.i32();if(a!==hn)throw new Error(`bad magic: got 0x${(a>>>0).toString(16)} expected 0x${hn.toString(16)} (.aki)`);const n=Zt("");n.sampleLength=t.i32();const o=[];for(let i=0;i<ie;i++)o.push(ma(t,n));let c=o.length;for(;c>0&&va(o[c-1]);)c--;return n.slots=o.slice(0,c),n}function wa(e){const t=new Qn;t.i32(hn),t.i32(e.sampleLength);const a=e.slots.slice(0,ie);for(;a.length<ie;)a.push(Ot());for(const o of a)ha(t,o,e);const n=t.toUint8();if(n.length!==jt)throw new Error(`serializeAki produced ${n.length} bytes, expected ${jt}`);return n}function ke(e){return e=e|0,e>32767?32767:e<-32768?-32768:e}function K(e){return e<<16>>16}function tr(e){return e<0?K(-e):e}function pe(e,t){return Math.imul(K(e),K(t&255))>>7}function Ae(e,t,a){return e>0&&e<=4?a[e]:K(t)}function ue(e,t,a){return e>0&&e<=4?a[e]&255:t&255}const ba=(e,t,a,n,o)=>{const c=Ae(n.val1,n.val1Value,a),i=ue(n.gain,n.gainVal,a);return pe(c,i)},ya=(e,t,a,n,o)=>{const c=Ae(n.freq,n.freqVal,a),i=ue(n.gain,n.gainVal,a),u=K(e.counter_saw[t]+c);return e.counter_saw[t]=u,pe(u,i)},Ea=(e,t,a,n,o)=>{const c=Ae(n.freq,n.freqVal,a),i=ue(n.gain,n.gainVal,a),u=K(e.counter_tri[t]+c);e.counter_tri[t]=u;let f=u;return f<0&&(f=K(65535-f)),f=K(f-16384),f=K(f<<1),pe(f,i)},Sa=(e,t,a,n,o)=>{const c=Ae(n.freq,n.freqVal,a),i=ue(n.gain,n.gainVal,a),u=K(e.counter_sine[t]+c);e.counter_sine[t]=u;let f=K(u-16384),h=Math.imul(f,32767-tr(f))>>16;return h=K(h<<3),pe(h,i)},_a=(e,t,a,n,o)=>{const c=Ae(n.freq,n.freqVal,a),i=ue(n.gain,n.gainVal,a),u=ue(n.width,n.widthVal,a),f=K(e.counter_pulse[t]+c);e.counter_pulse[t]=f;const m=u-63<<9,h=f<m?-32768:32767;return pe(h,i)},ka=(e,t,a,n,o)=>{const c=ue(n.gain,n.gainVal,a);e.noise_x1=e.noise_x1^e.noise_x2|0,e.noise_x3=e.noise_x3+e.noise_x2|0,e.noise_x2=e.noise_x2+e.noise_x1|0;const i=K(e.noise_x3);return pe(i,c)},nr=new Int16Array([32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16]),Aa=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:n.val1Value,i=K(c)<<24>>24,u=i<0?0:i>127?127:i,f=nr[u],m=ue(n.gain,n.gainVal,a);let h=Math.imul(o,f)>>8;return h>32767&&(h=32767),pe(h,m)},La=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:n.val1Value,i=K(c)<<24>>24,u=i<0?0:i>127?127:i,f=nr[u],m=n.val2>0&&n.val2<=4?a[n.val2]:n.val2Value,h=K(m)<<24>>24,p=K(h<<8),y=ue(n.gain,n.gainVal,a);let S=32767-(Math.imul(o,f)>>8);return S<=p&&(S=p),pe(S,y)},Ra=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=Ae(n.val2,n.val2Value,a);return ke(c+i)},xa=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=Ae(n.val2,n.val2Value,a);return Math.imul(K(c),K(i))>>15},Ia=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0;let i=Ae(n.freq,n.freqVal,a);i>2047&&(i=2047);const u=n.val2>0&&n.val2<=4?a[n.val2]&255:n.val2Value&255,f=ue(n.gain,n.gainVal,a),m=t,h=m*2048,p=e.cmb_flt_n_i[m],y=h+p,S=e.buffern[y],w=K(pe(S,u)),E=ke(c+w);e.buffern[y]=E;const L=E;let R=K(p+1);return R>=i&&(R=0),e.cmb_flt_n_i[m]=R,pe(L,f)},Oa=(e,t,a,n,o)=>{const u=((n.val1>0&&n.val1<=4?a[n.val1]:0)>>9)+64<<24>>24;return K(u)},Na=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=Ae(n.freq,n.freqVal,a),u=n.val2>0&&n.val2<=4?a[n.val2]&255:n.val2Value&255,f=n.gain<<24>>24,m=t<<2;let h=e.filterBuffer[m+0],p=e.filterBuffer[m+1],y=e.filterBuffer[m+2];switch(h=ke(h+Math.imul(K(y>>7),K(i))),p=ke(c-h-Math.imul(K(y>>7),K(u))),y=ke(y+Math.imul(K(p>>7),K(i))),e.filterBuffer[m+0]=h,e.filterBuffer[m+1]=p,e.filterBuffer[m+2]=y,f){case 0:return h;case 1:return p;case 2:return y;case 3:return ke(p+y);default:return 0}},Ca=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=ue(n.gain,n.gainVal,a);let u=ke(Math.imul(c,i)>>5);u=u>>1;const f=K(u),m=tr(f);let p=Math.imul(f,32767-m)>>16;return p=K(p<<3),p},Va=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=ue(n.gain,n.gainVal,a),u=K(Math.imul(i,i)>>2);let f=K(e.counter_sh[t]-1);return f<0&&(e.buffer_sh[t]=K(c),f=u),e.counter_sh[t]=f,e.buffer_sh[t]},Ta=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=n.freq>0&&n.freq<=4?a[n.freq]:n.freqVal,u=K(i)<<24>>24,f=n.gain<<24>>24,m=t<<2;let h=e.filterBuffer[m+3];const p=Math.imul(K(h>>7),K(u)),y=Math.imul(K(c>>7),K(u));switch(h=ke(h-p+y),e.filterBuffer[m+3]=h,f){case 0:return h;case 1:return K(c-h);default:return 0}};function sn(e,t){return Math.trunc(e/t)|0}const Pa=(e,t,a,n,o)=>{const c=(n.val2Value<<8)+1,i=(n.val1Value<<8)+1,u=(n.freqVal<<8)+1,f=e.sampleLength-c-i-u,m=n.gainVal&255,h=K(n.widthVal<<8),p=Math.imul(32767,m)<<1|0,y=Math.imul(h,m)<<1|0,S=c!==0?sn(p,c):0,w=i!==0?sn(p-y,i):0,E=u!==0?sn(y,u):0;let L=e.ADSR_Value[t];switch(e.ADSR_Mode[t]){case 0:L=L+S|0,L>=p&&(L=p,e.ADSR_Mode[t]=1);break;case 1:L=L-w|0,L<=y&&(L=y,e.ADSR_Mode[t]=2);break;case 2:e.ADSR_SustainCounter[t]=e.ADSR_SustainCounter[t]+1|0,e.ADSR_SustainCounter[t]>f&&(e.ADSR_Mode[t]=3);break;case 3:L=L-E|0,L<0&&(L=0);break}return e.ADSR_Value[t]=L,L>>8},Ma=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0;let i=Ae(n.freq,n.freqVal,a);i>2047&&(i=2047);const u=ue(n.gain,n.gainVal,a),f=t,m=f*2048,h=e.dly_cyc_i[f];e.buffern[m+h]=K(pe(c,u));let p=K(h+1);return p>=i&&(p=0),e.dly_cyc_i[f]=p,e.buffern[m+p]},Da=[557,593,641,677,709,743,787,809],Fa=(e,t,a,n,o)=>{const c=n.val1>0&&n.val1<=4?a[n.val1]:0,i=n.val2>0&&n.val2<=4?a[n.val2]&255:n.val2Value&255,u=ue(n.gain,n.gainVal,a);let f=0;for(let m=0;m<8;m++){const h=16+m,p=Da[m],y=h*2048,S=e.cmb_flt_n_i[h],w=y+S,E=e.buffern[w],L=K(pe(E,i)),R=ke(c+L);e.buffern[w]=R;let A=K(S+1);A>=p&&(A=0),e.cmb_flt_n_i[h]=A,f=f+pe(R,u)|0}return ke(f)},qa=[[1,271,8],[2,287,8],[3,304,8],[4,322,8],[5,342,8],[6,362,8],[7,383,8],[8,203,7],[9,215,7],[10,228,7],[11,483,8],[12,-1,0]];function Nn(e,t){return!e||t<0||t>=e.length?0:e[t]}const Ba=(e,t,a,n,o)=>{const c=n.gain,i=e.cloneBuffers.get(c);if(!i)return 0;const u=n.freq<<24>>24,f=n.width<<24>>24,m=n.val1<<24>>24,h=n.val2>0&&n.val2<=4?a[n.val2]&255:n.val2Value&255;let p=Nn(i,o)<<7|0;const y=K(o);for(const[S,w,E]of qa){if(u!==S&&f!==S&&m!==S)continue;let L;w===-1?L=o<<1|0:L=Math.imul(y,w)>>E|0;const R=h+L|0;p=p+(Nn(i,R)<<7)|0}return ke(p)},$a=(e,t,a,n,o)=>{const c=n.gain,i=e.cloneBuffers.get(c);if(!i)return 0;const f=Ae(n.freq,n.freqVal,a)+32768|0,m=Math.imul(o,f),h=n.val2Value&65535,p=(m>>15)+h|0,y=i.length-1;if(p>=y)return 0;if(n.gainVal===0)return p<0||p>=i.length?0:K(i[p]<<8);{const S=i.length,w=S-p;return w<0||w>=S?0:K(i[w]<<8)}},Ka=(e,t,a,n,o)=>{const c=n.gain,i=e.importedSamples[c];if(!i)return 0;const u=i.data;return o<0||o>=u.length?0:K(u[o]<<8)},Ha={1:ba,2:ya,3:Ea,4:Sa,5:_a,6:ka,7:Aa,8:La,9:Ra,10:xa,11:Ma,12:Ia,13:Fa,14:Oa,15:Na,16:Ca,17:$a,18:Ba,19:Va,20:Ka,21:Ta,23:Pa,24:()=>0};function Ua(){return{counter_saw:new Int16Array(ie),counter_tri:new Int16Array(ie),counter_sine:new Int16Array(ie),counter_pulse:new Int16Array(ie),counter_sh:new Int16Array(ie),buffer_sh:new Int16Array(ie),noise_x1:1732584193,noise_x2:-271733879,noise_x3:0,ADSR_Mode:new Int16Array(ie),ADSR_Value:new Int32Array(ie),ADSR_SustainCounter:new Int32Array(ie),filterBuffer:new Int16Array(ie*4),buffern:new Int16Array(24*2048),cmb_flt_n_i:new Int16Array(24),dly_cyc_i:new Int16Array(ie),sampleLength:0,cloneBuffers:new Map,importedSamples:[]}}function Ga(e,t,a){const n=a|0,o=t|0;if(n<=0)return;const c=8388352/n|0;let i=0,u=8388352;for(let f=0;f<n;f++){const m=i>>8&65535,h=u>>8&65535,p=m<<16>>16,y=h<<16>>16,S=o+f,w=o-n+f,E=S>=0&&S<e.length?e[S]:0,L=w>=0&&w<e.length?e[w]:0,R=Math.imul(E,y),A=Math.imul(L,p);let x=R+A>>15;x=x<<24>>24,S>=0&&S<e.length&&(e[S]=x),i+=c,u-=c}}function za(e){for(const t of e)if(t.fn===22)return!0;return!1}class vn extends Error{constructor(t){super(`cyclic clone through instruments ${t.join("→")}`),this.chain=t}}function Wa(){return{noise_x1:1732584193,noise_x2:-271733879,noise_x3:0,cmb_flt_n_i:new Int16Array(24),dly_cyc_i:new Int16Array(20),cloneCache:new Map}}function Lt(e,t,a=new Set,n=Wa()){if(a.has(t))throw new vn([...a,t]);const o=e.instruments[t];if(!o)throw new RangeError(`instrument ${t} does not exist`);a.add(t);const c=o.sampleLength<0?1:o.sampleLength+1,i=new Int16Array(c),u=o.slots.map(()=>new Int16Array(c)),f=Ua();f.sampleLength=o.sampleLength,f.importedSamples=e.importedSamples;for(const A of o.slots){if(A.outVar===0||A.fn!==17&&A.fn!==18)continue;const x=A.gain;if(x<0||x>=e.instruments.length||x===t)continue;let O=n.cloneCache.get(x);O||(O=Lt(e,x,a,n).bytes,n.cloneCache.set(x,O)),f.cloneBuffers.set(x,O)}f.noise_x1=n.noise_x1,f.noise_x2=n.noise_x2,f.noise_x3=n.noise_x3,f.cmb_flt_n_i=n.cmb_flt_n_i,f.dly_cyc_i=n.dly_cyc_i;const m=new Int16Array(5),h=o.slots.length,p=[],y=[],S=[],w=[],E=[];for(let A=0;A<h;A++){const x=o.slots[A];if(x.outVar===0||x.fn===0||x.fn===22)continue;const O=Ha[x.fn];if(!O)continue;const M=x.outVar>0&&x.outVar<=4?x.outVar:0;p.push(O),y.push(x),S.push(A),w.push(M),E.push(u[A])}const L=p.length;for(let A=0;A<c;A++){for(let x=0;x<L;x++){const M=p[x](f,S[x],m,y[x],A)<<16>>16,z=w[x];z!==0&&(m[z]=M),E[x][A]=M}i[A]=m[1]}n.noise_x1=f.noise_x1,n.noise_x2=f.noise_x2,n.noise_x3=f.noise_x3;const R=new Int8Array(i.length);for(let A=0;A<i.length;A++)R[A]=i[A]>>8&255;return R.length>=1&&(R[0]=0),R.length>=2&&(R[1]=0),za(o.slots)&&Ga(R,o.loopOffset,o.loopLength),a.delete(t),{sample:i,slotTaps:u,bytes:R}}function ja(){const e=window;return e.AudioContext??e.webkitAudioContext}class Xa{ctx;gain;currentSrc=void 0;playing=!1;ensure(){if(!this.ctx){const t=ja();if(!t)throw new Error("Web Audio API not available");this.ctx=new t,this.gain=this.ctx.createGain(),this.gain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMaster(t){this.gain&&(this.gain.gain.value=t)}isPlaying(){return this.playing}play(t,a){const n=this.ensure();this.stop();const o=n.createBuffer(1,t.length,a),c=new Float32Array(t.length);for(let u=0;u<t.length;u++)c[u]=t[u]/32768;o.copyToChannel(c,0);const i=n.createBufferSource();i.buffer=o,i.connect(this.gain),i.onended=()=>{this.currentSrc===i&&(this.playing=!1,this.currentSrc=void 0)},i.start(),this.currentSrc=i,this.playing=!0}stop(){if(this.currentSrc){try{this.currentSrc.stop()}catch{}this.currentSrc=void 0}this.playing=!1}}function Cn(e){const t=new Map,a=new Map;for(let n=0;n<e.instruments.length;n++){const o=e.instruments[n];for(const c of o.slots){if(!Yn(c.fn))continue;const i=c.gain;if(i<0||i>=e.instruments.length||i===n)continue;let u=t.get(n);u||(u=new Set,t.set(n,u)),u.add(i);let f=a.get(i);f||(f=new Set,a.set(i,f)),f.add(n)}}return{sources:t,dependents:a}}function rr(e,t){return t>=0&&t<e}function Ya(e,t){const a=new Set,n=[t];for(;n.length>0;){const o=n.pop(),c=e.dependents.get(o);if(c)for(const i of c)a.has(i)||(a.add(i),n.push(i))}return a}function ln(e){for(const t of e.instruments){if(t.sampleLength<0&&(t.sampleLength=0),t.sampleLength&1&&(t.sampleLength-=1),t.sampleLength<=0){t.loopOffset=0,t.loopLength=0;continue}t.loopOffset=Jt(t.sampleLength,t.loopOffset),t.loopLength=wn(t.sampleLength,t.loopOffset)}}function Za(e,t){const a=e.instruments[t];if(!a)return!0;const n=new Set;for(const o of a.slots)if(o.fn!==0){if(!Ja(o,t,n))return!1;o.outVar>0&&n.add(o.outVar)}return!0}function Ja(e,t,a){const n=Ze(e.fn);if(!n)return!0;for(const o of n.params)switch(o.type.kind){case"var-source":{const c=e[o.field];if(c>0&&!a.has(c))return!1;break}case"var-or-const":{if(!o.selector)break;const c=e[o.selector];if(c>0&&!a.has(c))return!1;break}case"instr-ref":{const c=e[o.field];if(!rr(t,c))return!1;break}}return!0}function Qa(e,t,a,n){e.innerHTML="";let o=null;for(let c=0;c<t.instruments.length;c++){const i=t.instruments[c],u=i.slots.reduce((S,w)=>S+(w.fn!==0?1:0),0),f=u>0&&!Za(t,c),m=document.createElement("li"),h=c===a;m.className="instr-row"+(u===0?" empty":"")+(f?" invalid":"")+(h?" active":""),f&&(m.title="This instrument has unwired or invalid inputs — see red dropdowns inside.");const p=u>0&&n.onDelete?'<button class="instr-del" data-instr-del title="Reset this instrument">✕</button>':"";m.innerHTML=`<span class="num">${String(c+1).padStart(2,"0")}</span><span class="name">${i.name||"—"}</span>`+p,m.addEventListener("click",S=>{S.target.closest("[data-instr-del]")||n.onPick(c)});const y=m.querySelector("[data-instr-del]");y&&y.addEventListener("click",S=>{S.stopPropagation(),n.onDelete?.(c)}),n.onMove&&(u>0&&(m.draggable=!0,m.addEventListener("dragstart",S=>{S.dataTransfer?.setData("text/plain",String(c)),S.dataTransfer&&(S.dataTransfer.effectAllowed="move"),m.classList.add("dragging")}),m.addEventListener("dragend",()=>{m.classList.remove("dragging"),document.querySelectorAll(".instr-row.drop-above, .instr-row.drop-below").forEach(S=>S.classList.remove("drop-above","drop-below"))})),m.addEventListener("dragover",S=>{S.preventDefault(),S.dataTransfer&&(S.dataTransfer.dropEffect="move");const w=m.getBoundingClientRect(),E=S.clientY-w.top<w.height/2;m.classList.toggle("drop-above",E),m.classList.toggle("drop-below",!E)}),m.addEventListener("dragleave",()=>{m.classList.remove("drop-above","drop-below")}),m.addEventListener("drop",S=>{S.preventDefault();const w=S.dataTransfer?.getData("text/plain");if(!w)return;const E=parseInt(w,10);if(!Number.isFinite(E))return;const L=m.getBoundingClientRect();let A=S.clientY-L.top<L.height/2?c:c+1;E===A||E===A-1||(A>E&&(A-=1),n.onMove?.(E,A))})),e.appendChild(m),h&&(o=m)}o&&o.scrollIntoView({block:"nearest",inline:"nearest"})}function eo(){return`
      <div id="help-overlay" class="help-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="help-title">
        <div class="help-card">
          <div class="help-head">
            <span id="help-title">FUNKLANG.WEB</span>
            <button class="help-close" id="help-close" aria-label="Close">✕</button>
          </div>
          <div class="help-body">
            <p class="help-intro">New here? Grab example patches from
            <a href="https://github.com/kieranhj/archieklang/tree/main/patches" target="_blank" rel="noopener">the archieklang patches folder</a>
            (download a <code>.akp</code>, then <strong>OPEN&nbsp;PATCH</strong>). Build sound
            from synthetic operators — funklang has no sample import.</p>

            <h3>Playback</h3>
            <table class="help-kbd"><tbody>
              <tr><td><kbd>Space</kbd></td><td>Replay the selected output (even if muted)</td></tr>
              <tr><td>🔊 on a slot</td><td>Make that slot the playback output + audition it</td></tr>
              <tr><td>▶ next to OUTPUT</td><td>Toggle auto-play on every edit (green) / off (red)</td></tr>
            </tbody></table>

            <h3>Instruments (sidebar)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Click / <kbd>↑</kbd><kbd>↓</kbd> / wheel</td><td>Select an instrument (auditions if auto-play is on)</td></tr>
              <tr><td>Drag a row</td><td>Reorder; clone/chordgen sources auto-rewire (links that break Klang's lower-index rule reset to 01)</td></tr>
              <tr><td>Hover a row → ✕</td><td>Reset that instrument (confirms first)</td></tr>
            </tbody></table>

            <h3>Knobs / sliders</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Click / drag</td><td>Set value (freq knobs use a soft taper so the low end is reachable)</td></tr>
              <tr><td>Wheel / <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd></td><td>Step (hold <kbd>Shift</kbd> for ×16; even-only fields step by 2)</td></tr>
              <tr><td>Double-click</td><td>Type an exact value · <kbd>Right-click</kbd> resets to default</td></tr>
              <tr><td>Touch (phone/tablet)</td><td>Opens the value tuner: big slider + ±1/±10/±100 rollers, live waveform; swipe up/down to walk params</td></tr>
              <tr><td><kbd>Tab</kbd></td><td>Moves between value sliders + the source picker (other controls are mouse-only)</td></tr>
              <tr><td>BASE (header)</td><td>Switch all numbers dec/hex (inputs accept either, e.g. <code>0x10</code>)</td></tr>
            </tbody></table>

            <h3>Slots (phases)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Click row / op name</td><td>Select the phase / change its op (op picker)</td></tr>
              <tr><td>✕ · drag # · <kbd>+</kbd> corners</td><td>Delete · reorder · insert a slot before/after</td></tr>
              <tr><td>Empty instrument</td><td>Click the <kbd>+</kbd> placeholder — the first slot auto-names it and sets a 12 KB length</td></tr>
              <tr><td>▶ on a clone slot</td><td>Expand the source instrument inline</td></tr>
              <tr><td>loop_gen</td><td>Always pinned to the last slot; only one per instrument</td></tr>
              <tr><td>mul const</td><td>Integer knob and the float sidecar share one value (val / 32767 ≈ −1..1)</td></tr>
              <tr><td>⋯ menu (header)</td><td>IMPORT / EXPORT <code>.aki</code> + REMOVE for the active instrument</td></tr>
            </tbody></table>

            <h3>Validation (red = needs fixing)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Red instrument row</td><td>A slot has an unwired var-source (a v1–v4 no slot writes) / bad clone source — fix the red dropdown</td></tr>
              <tr><td>Red dropdown / (unset)</td><td>That v1–v4 is written by NO slot — it's silence. (clone source must be a lower-numbered instrument)</td></tr>
              <tr><td>Cyan dropdown / (feedback #N)</td><td>That v1–v4 is written only by a LATER slot (phase N). The variable bank persists across samples, so the read picks up phase N's value from the PREVIOUS sample — a deliberate one-sample feedback loop, not an error</td></tr>
              <tr><td>Loop edge (top wave-view)</td><td>Drag the pink left edge to retune the loop offset (snaps to the valid even position)</td></tr>
            </tbody></table>

            <h3>File &amp; history</h3>
            <table class="help-kbd"><tbody>
              <tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd></td><td>Save / Save as…</td></tr>
              <tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd></td><td>Undo / Redo (drags coalesce into one undo)</td></tr>
              <tr><td>Autosave / REVERT AUTOSAVE</td><td>Snapshot to localStorage every minute (30 min kept); restore from the panel</td></tr>
              <tr><td><kbd>?</kbd> or <kbd>Esc</kbd></td><td>Toggle / close this help</td></tr>
            </tbody></table>

            <h3>Size &amp; CODE export</h3>
            <p>The footer shows the patch's <strong>exact</strong> exported <code>.bin</code>
            size + resident chip-RAM — the real byte count, assembled in-browser (a
            byte-for-byte port of <code>Aklang2Asm</code> + vasm-WebAssembly). A
            <span class="size-spin">⟳</span> spins while a new patch assembles; results cache.
            Click the footer for a per-phase breakdown (bytes each phase frees if deleted);
            the op picker shows each op's exact add-cost on hover. <strong>CODE</strong> (top
            menu) downloads the <code>.asm</code>, the C generators, and the exact
            <code>.bin</code>. Patches the generator can't build (e.g. variable
            <code>enva</code>) read <em>size unavailable</em>.</p>

            <p class="help-foot">Mac: use <kbd>⌘</kbd> wherever <kbd>Ctrl</kbd> is listed.</p>
          </div>
        </div>
      </div>`}function to(e){const t=e.querySelector("#help-overlay"),a=e.querySelector("#help-close"),n=()=>!t.classList.contains("hidden"),o=()=>t.classList.add("hidden"),c=()=>t.classList.remove("hidden"),i=()=>n()?o():c();return e.querySelector("#btn-help").addEventListener("click",i),a.addEventListener("click",o),t.addEventListener("click",u=>{u.target===t&&o()}),{toggle:i,hide:o,isOpen:n}}let Xt="dec";const gn=new Set;function no(){return Xt}function ro(e){if(e!==Xt){Xt=e;for(const t of gn)t()}}function ao(e){return gn.add(e),()=>{gn.delete(e)}}function dt(e){return Xt==="hex"?e<0?`-0x${(-e).toString(16).toUpperCase()}`:`0x${e.toString(16).toUpperCase()}`:String(e)}function oo(e){const t=e.trim();if(t==="")return NaN;const a=/^([+-]?)0x([0-9a-fA-F]+)$/.exec(t);if(a)return(a[1]==="-"?-1:1)*parseInt(a[2],16);const n=parseInt(t,10);return Number.isFinite(n)?n:NaN}function qt(e,t,a){return Math.max(t,Math.min(a,e))}function xt(e){const t=e.min??0,a=e.max??255,n=e.defaultValue??0,o=a-t,c=Math.max(1,Math.round(e.step??1)),i=e.scale==="pow"&&t>=0&&a>t,u=Math.max(1e-4,e.scalePow??2),f=T=>{if(o<=0)return 0;if(i){const Z=(Math.max(t,Math.min(a,T))-t)/o;return Math.pow(Z,1/u)}return qt((T-t)/o,0,1)},m=T=>{const Z=qt(T,0,1);return i?t+o*Math.pow(Z,u):t+Z*o},h=T=>{const Z=T-t,fe=t+Math.round(Z/c)*c;return qt(fe,t,a)};let p=h(e.value);const y=document.createElement("div");y.className="knob",y.innerHTML=`
    <span class="klabel"></span>
    <span class="kbar" tabindex="0" role="slider"></span>
    <span class="kval"></span>
  `;const S=y.querySelector(".klabel"),w=y.querySelector(".kbar"),E=y.querySelector(".kval");S.textContent=e.label;const L=()=>{const T=f(p);w.style.setProperty("--fill",`${T*100}%`),w.setAttribute("aria-valuenow",String(p)),w.setAttribute("aria-valuemin",String(t)),w.setAttribute("aria-valuemax",String(a)),E.textContent=dt(p);const Z=p<t||p>a;E.classList.toggle("out-of-range",Z)},R=T=>{const Z=h(T);Z!==p&&(p=Z,L(),e.onChange(p))},A=64,x=1e3,O=16,M=T=>Math.max(c,Math.round(T/c)*c),z=()=>M(o*.03),C=()=>M(Math.abs(p)*.03),$=()=>o<A?c:o>x?C():z(),B=()=>$(),F=()=>O*$(),Y=()=>c,q=()=>O*c,G=()=>$(),j=()=>O*$(),me=T=>{T.preventDefault();const Z=T.deltaY<0?1:-1,fe=T.shiftKey?F():B();R(p+fe*Z)};y.addEventListener("wheel",me,{passive:!1});const Le=T=>{T.key==="ArrowUp"?(T.preventDefault(),R(p+(T.shiftKey?q():Y()))):T.key==="ArrowDown"?(T.preventDefault(),R(p-(T.shiftKey?q():Y()))):T.key==="ArrowRight"?(T.preventDefault(),R(p+(T.shiftKey?j():G()))):T.key==="ArrowLeft"&&(T.preventDefault(),R(p-(T.shiftKey?j():G())))};w.addEventListener("keydown",Le);const Be=T=>{const Z=w.getBoundingClientRect();if(Z.width<=0)return p;const fe=qt((T-Z.left)/Z.width,0,1);return m(fe)};let Te=!1,Pe=null;const $e=T=>{!Te||T.pointerId!==Pe||R(Be(T.clientX))},de=T=>{T.pointerId===Pe&&(Te=!1,Pe=null,w.removeEventListener("pointermove",$e),w.removeEventListener("pointerup",de),w.removeEventListener("pointercancel",de))};w.addEventListener("pointerdown",T=>{if(T.pointerType==="touch"&&e.onTouchTune){T.preventDefault(),e.onTouchTune();return}if(T.button===0){T.preventDefault(),w.focus(),Te=!0,Pe=T.pointerId;try{w.setPointerCapture(T.pointerId)}catch{}R(Be(T.clientX)),w.addEventListener("pointermove",$e),w.addEventListener("pointerup",de),w.addEventListener("pointercancel",de)}}),w.addEventListener("contextmenu",T=>{T.preventDefault(),R(n)});const Re=()=>{if(y.querySelector("input.kedit"))return;const T=document.createElement("input");T.className="kedit",T.type="text",T.value=dt(p),E.style.display="none",y.appendChild(T),T.focus(),T.select();let Z=!1;const fe=()=>{if(Z)return;Z=!0;const he=oo(T.value);Number.isFinite(he)&&R(he),T.remove(),E.style.display=""},Ue=()=>{Z||(Z=!0,T.remove(),E.style.display="")};T.addEventListener("blur",fe),T.addEventListener("keydown",he=>{he.key==="Enter"?(he.preventDefault(),fe()):he.key==="Escape"&&(he.preventDefault(),Ue())})};return E.addEventListener("dblclick",Re),w.addEventListener("dblclick",Re),L(),{el:y,setValue(T){const Z=h(T);Z!==p&&(p=Z,L())},getValue(){return p},destroy(){y.remove()}}}const so=65534;function lo(e,t,a,n={}){const o=t.patch.instruments[a];if(!o){e.innerHTML="";return}const c=String(a+1).padStart(2,"0"),i=o.slots.reduce((A,x)=>A+(x.fn!==0?1:0),0),u=i===0&&!o.name&&o.sampleLength===0;e.innerHTML=`
    <div class="instr-header">
      <div class="instr-title">
        <span class="label">INSTRUMENT</span>
        <span class="label" data-id="instr-num">${c}</span>
        <input data-id="instr-name" class="instr-name-input" value="${co(o.name)}" />
        <div class="instr-menu" data-id="instr-menu">
          <button class="instr-menu-btn" data-id="instr-menu-toggle" title="Instrument actions: import / export / remove" aria-haspopup="true" aria-expanded="false">⋯</button>
          <div class="instr-menu-items">
            <button class="instr-aki-btn" data-id="aki-import" title="Replace this instrument with one loaded from a .aki file">IMPORT&nbsp;.AKI</button>
            <button class="instr-aki-btn" data-id="aki-export" title="Save this instrument as a standalone .aki file">EXPORT&nbsp;.AKI</button>
            <button class="instr-aki-btn instr-remove-btn" data-id="instr-remove" title="Wipe this instrument back to empty (asks for confirmation)">REMOVE</button>
          </div>
        </div>
      </div>
      <div class="instr-meta">
        <span class="pair length-pair${u?" disabled":""}" data-id="instr-len-host"></span>
        <span class="pair badge" data-id="slot-badge">${i}/${Xe}</span>
      </div>
    </div>
  `;const f=e.querySelector("[data-id=instr-name]"),m=e.querySelector("[data-id=instr-len-host]"),h=e.querySelector("[data-id=instr-menu]"),p=e.querySelector("[data-id=instr-menu-toggle]"),y=e.querySelector("[data-id=aki-import]"),S=e.querySelector("[data-id=aki-export]"),w=e.querySelector("[data-id=instr-remove]"),E=A=>{h.classList.toggle("open",A),p.setAttribute("aria-expanded",A?"true":"false"),A?document.addEventListener("pointerdown",L,!0):document.removeEventListener("pointerdown",L,!0)};function L(A){h.contains(A.target)||E(!1)}p.addEventListener("click",A=>{A.stopPropagation(),E(!h.classList.contains("open"))}),f.addEventListener("input",()=>{t.setInstrumentField(a,"name",f.value)}),io(f);const R=xt({label:"length",value:o.sampleLength,min:0,max:so,step:2,onChange:A=>t.setInstrumentField(a,"sampleLength",A)});u&&(R.el.classList.add("knob-disabled"),R.el.querySelector(".kbar")?.setAttribute("tabindex","-1"),R.el.style.pointerEvents="none"),m.appendChild(R.el),n.onImportAki?y.addEventListener("click",()=>n.onImportAki?.()):y.disabled=!0,n.onExportAki?S.addEventListener("click",()=>n.onExportAki?.()):S.disabled=!0,n.onRemove?(w.addEventListener("click",()=>n.onRemove?.()),!o.slots.some(x=>x.fn!==0)&&!o.name&&o.sampleLength===0&&(w.disabled=!0)):w.disabled=!0}function io(e){e.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),e.blur())})}function co(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function _e(e){const t=Math.round(e);return t<1024?`${t} B`:`${(t/1024).toFixed(1)} kB`}const uo=(()=>{const e={};for(const t of bn)e[t.code]=t.name;return e})(),fo={osc:"Oscillators",mix:"Mix",env:"Envelopes",filter:"Filters",fx:"FX",ctrl:"Control",cross:"Cross-instrument"},po=["osc","mix","env","filter","fx","ctrl","cross"];function mo(){const e=new Map;for(const t of bn){const a=e.get(t.category)??[];a.push(t),e.set(t.category,a)}return po.map(t=>({title:fo[t],defs:e.get(t)??[]})).filter(t=>t.defs.length>0)}function ar(e){return new Promise(t=>{const a=document.createElement("div");a.className="op-picker-overlay";let n=!1;const o=p=>{n||(n=!0,document.removeEventListener("keydown",c),a.remove(),t(p))},c=p=>{p.key==="Escape"&&o(null)},i=document.createElement("div");i.className="op-picker",i.innerHTML='<div class="op-picker-title">PICK OPERATOR</div>';const u=document.createElement("div");u.className="op-picker-detail";const f="Hover an operator for details.";u.textContent=f;const m=p=>{u.textContent=p.description?`${p.name} — ${p.description}`:p.name};for(const p of mo()){const y=document.createElement("div");y.className="op-picker-group";const S=document.createElement("div");S.className="op-picker-group-title",S.textContent=p.title,y.appendChild(S);const w=document.createElement("div");w.className="op-picker-grid";for(const E of p.defs){const L=document.createElement("button");L.className="op-picker-btn",L.setAttribute("data-op-code",String(E.code));const R=document.createElement("span");R.className="op-picker-name",R.textContent=E.name,L.appendChild(R);let A=null;if(e&&!E.unsupported){const x=document.createElement("span");x.className="op-picker-cost",L.appendChild(x);let O=!1;A=()=>{O||(O=!0,x.classList.add("size-spin"),x.textContent="⟳",e(E.code).then(M=>{if(x.classList.remove("size-spin"),!M){x.textContent="";return}x.textContent=`+${_e(M.cost)}${M.alreadyPresent?" · shared":""}`,x.title=M.alreadyPresent?"This op is already used in the patch — only its per-use connection code is added.":"Adds this op’s code + one use."}).catch(()=>{x.classList.remove("size-spin"),x.textContent=""}))}}E.description&&(L.dataset.opDesc=E.description,L.title=E.description),E.unsupported&&(L.disabled=!0,L.classList.add("op-picker-card-unsupported")),L.addEventListener("mouseenter",()=>{m(E),A?.()}),L.addEventListener("focus",()=>{m(E),A?.()}),L.addEventListener("click",x=>{x.stopPropagation(),o(E.code)}),w.appendChild(L)}y.appendChild(w),i.appendChild(y)}i.appendChild(u);const h=document.createElement("button");h.className="op-picker-cancel",h.textContent="Cancel",h.addEventListener("click",p=>{p.stopPropagation(),o(null)}),i.appendChild(h),a.appendChild(i),i.addEventListener("click",p=>p.stopPropagation()),a.addEventListener("click",()=>o(null)),document.addEventListener("keydown",c),document.body.appendChild(a)})}const en=["","v1","v2","v3","v4"];function Vn(e){return en[e]??""}function ho(e,t,a){switch(a.kind){case"instance":return String(t);case"smp":return"smp";case"zero":return"0";case"var":return Vn(e[a.field]);case"varlit":{const n=e[a.sel];return n>0?Vn(n):String(e[a.lit])}case"raw":return String(e[a.field]);case"baseadr":return`BaseAdr[${e[a.field]}]`}}function vo(e,t,a){return a.map(n=>ho(e,t,n)).join(", ")}const qe={kind:"instance"},Bt={kind:"smp"},go={kind:"zero"},Se={kind:"var",field:"val1"},te=(e,t)=>({kind:"varlit",sel:e,lit:t}),At=e=>({kind:"raw",field:e}),wo={1:{specs:[Se,te("gain","gainVal")]},2:{specs:[qe,te("freq","freqVal"),te("gain","gainVal")]},3:{specs:[qe,te("freq","freqVal"),te("gain","gainVal")]},4:{specs:[qe,te("freq","freqVal"),te("gain","gainVal")]},5:{specs:[qe,te("freq","freqVal"),te("gain","gainVal"),te("width","widthVal")]},6:{specs:[Bt,te("gain","gainVal")]},7:{specs:[Bt,te("val1","val1Value"),go,te("gain","gainVal")]},8:{specs:[Bt,te("val1","val1Value"),te("val2","val2Value"),te("gain","gainVal")]},9:{specs:[Se,te("val2","val2Value")]},10:{specs:[Se,te("val2","val2Value")]},11:{specs:[qe,Se,te("freq","freqVal"),te("gain","gainVal")],errIfVal1Zero:!0},12:{specs:[qe,Se,te("freq","freqVal"),te("val2","val2Value"),te("gain","gainVal")]},13:{specs:[Se,te("val2","val2Value"),te("gain","gainVal")],errIfVal1Zero:!0},14:{specs:[Se]},15:{specs:[qe,Se,te("freq","freqVal"),te("val2","val2Value"),At("gain")],errIfVal1Zero:!0},16:{specs:[Se,te("gain","gainVal")]},18:{specs:[Bt,{kind:"baseadr",field:"gain"},At("freq"),At("width"),At("val1"),te("val2","val2Value")]},19:{specs:[qe,Se,te("gain","gainVal")],errIfVal1Zero:!0},21:{specs:[qe,Se,te("freq","freqVal"),At("gain")]}};function bo(e){return e.freq>0?en[e.freq]:String(e.freqVal)}function yo(e){const t=e.gain;return`smp < ImpLength[${t}] ? *(BYTE*)(BaseImpAdr[${t}]+smp)<<8 : 0`}function Eo(e,t){const a=bo(e),n=e.val2Value,o=e.gain,c=`((smp*(${a}+32768))>>15)+${n}`,i=`(${c})< SmpLength[${o}] ? `;return e.gainVal===0?`${i}*(BYTE*)(BaseAdr[${o}]+${c})<<8 : 0`:`${i}*(BYTE*)(BaseAdr[${o+1}]-(${c}))<<8 : 0`}function So(e,t,a){const n=(e.val2Value<<8)+1,o=(e.val1Value<<8)+1,c=(e.freqVal<<8)+1,i=a-n-o-c,u=e.gainVal&255,f=e.widthVal<<8<<16>>16,m=32767*u<<1,h=f*u<<1,p=Math.trunc(m/n),y=Math.trunc((m-h)/o),S=Math.trunc(h/c);return`${t}, ${p}, ${y}, ${h}, ${i}, ${S}, ${m}`}function _o(e){let t=0;for(let a=0;a<31;a++)(e.instruments[a]?.sampleLength??0)>2&&(t=a);return t+1}const yn=["","vol","osc_saw","osc_tri","osc_sine","osc_pulse","osc_noise","enva","envd","add","mul","dly_cyc","cmb_flt_n","reverb","ctrl","sv_flt_n","distortion","","chordgen","sh","","onepole_flt","","adsr","vocoder"];function or(e,t,a,n){const o=e.fn;if(o===17)return Eo(e);if(o===20)return yo(e);if(o===23)return So(e,t,n);const c=wo[o];if(!c)throw new Error(`unsupported op fn=${o} (instrument ${a+1}, slot ${t})`);if(c.errIfVal1Zero&&e.val1===0)throw new Error(`Error in instrument ${a+1}: ${yn[o]} requires a val1 variable`);return vo(e,t,c.specs)}function ko(e){let t="";for(let a=0;a<31;a++){const n=e.instruments[a];if(!(!n||n.sampleLength<=2)){t+=`// ${n.name}\r
`,t+=`if (instrument == ${a}) {\r
`;for(let o=0;o<16;o++){const c=n.slots[o];if(!c||c.outVar===0||c.fn===22)continue;const i=yn[c.fn]??"";t+=`${en[c.outVar]} = ${i}(${or(c,o,a,n.sampleLength)});\r
`}t+=`}\r
`}}return t}function Ao(e){let a=Array.from({length:8},(o,c)=>e.importedSamples[c]?.data.length??0).join(", ")+`\r
`;const n=_o(e);for(let o=0;o<n;o++){const c=e.instruments[o],i=c?.sampleLength??0,u=c?.slots[15]?.fn===22?"Y":"N";if(a+=`$ ${c?.name??""}, ${i}, ${c?.loopOffset??0}, ${c?.loopLength??0}, ${u}\r
#\r
`,!!c)for(let f=0;f<16;f++){const m=c.slots[f];!m||m.outVar===0||m.fn===22||(a+=`${en[m.outVar]} = ${yn[m.fn]??""}(${or(m,f,o,i)});\r
`)}}return a}function Lo(){return{mulRightShifts:{"#64":"#1","#32":"#2","#16":"#3","#8":"#4","#4":"#5","#2":"#6","#1":"#7"},mulLeftShifts:{"#256":"#8","#128":"#7","#64":"#6","#32":"#5","#16":"#4","#8":"#3","#4":"#2","#2":"#1"},localLabel:"",instrumentName:[],instrumentLength:[],instrumentLengthInt:[],instrumentRepeatOffset:[],instrumentRepeatLength:[],instrumentLoop:[],sampleTotalLength:0,fineProgressLength:0,externalSampleLength:[],externalSampleLengthInt:[],externalSampleTotalLength:0,currentLargeBufferInstance:0,maxLargeBufferInstance:0,currentWordInstance:0,maxWordInstance:0,currentEnvDInstance:0,maxEnvdInstance:0,usedNoise:!1,useProgress:!0,useFineProgress:!0}}function we(){return`;----------------------------------------------------------------------------
`}function V(e){switch(e){case"v1":return"d0";case"v2":return"d1";case"v3":return"d2";case"v4":return"d3";case"smp":return"d7";default:return"#"+e}}function Nt(e,t){const a=Number(e);return Number.isInteger(a)&&/^[+-]?\d+$/.test(e.trim())?String(a*t):"0"}const Ro=[32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16];function sr(e){return"#"+(Ro[e]<<8)}const xo=[0,69376,73472,77824,82432,87552,92672,98048,103936,110080,116736,123648,131072];function cn(e){return"#"+xo[e]}function Io(e,t,a){const n=V(t),o=V(a[0]),c=V(a[1]),i=Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?e.mulRightShifts[c]:"";let u="";return n!==o&&(u+=`				move.w	@VAL,@OR
`),c!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?u+=`				asr.w	@GS,@OR
`:(c.includes("#")||(u+=`				move.w	@GN,@TR1
`,u+=`				and.w	#255,@TR1
`),u+=`				muls	@TR1,@OR
`,u+=`				asr.l	#7,@OR
`)),u=c.includes("#")?u.replaceAll("@TR1",c):u.replaceAll("@TR1","d4"),u=u.replaceAll("@VAL",o),u=u.replaceAll("@GN",c),u=u.replaceAll("@GS",i),u.replaceAll("@OR",n)}function Oo(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=V(a[1]),i=V(a[2]),u=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"";let f="";return f+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,i==="#128"?f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`:Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?(f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,f+=`				asr.w	@GS,@OR
`):(i.includes("#")||(f+=`				move.w	@GN,@TR1
`,f+=`				and.w	#255,@TR1
`),f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,f+=`				muls	@TR1,@OR
`,f+=`				asr.l	#7,@OR
`),f=i.includes("#")?f.replaceAll("@TR1",i):f.replaceAll("@TR1","d4"),f=f.replaceAll("@IN",o),f=f.replaceAll("@FR",c),f=f.replaceAll("@GN",i),f=f.replaceAll("@GS",u),f=f.replaceAll("@OR",n),e.currentWordInstance++,f}function No(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=V(a[1]),i=V(a[2]),u=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"";let f="";return f+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,i.includes("#")||(f+=`				move.w	@GN,@TR1
`,f+=`				and.w	#255,@TR1
`),f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,f+="				bge.s	.TriNoInvert_"+e.localLabel+`
`,f+=`				not.w	@OR
`,f+=".TriNoInvert_"+e.localLabel+`
`,f+=`				sub.w	#16384,@OR
`,f+=`				add.w	@OR,@OR
`,i!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?f+=`				asr.w	@GS,@OR
`:(f+=`				muls	@TR1,@OR
`,f+=`				asr.l	#7,@OR
`)),f=i.includes("#")?f.replaceAll("@TR1",i):f.replaceAll("@TR1","d4"),f=f.replaceAll("@IN",o),f=f.replaceAll("@FR",c),f=f.replaceAll("@GN",i),f=f.replaceAll("@GS",u),f=f.replaceAll("@OR",n),e.currentWordInstance++,f}function Co(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=V(a[1]),i=V(a[2]),u=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"";let f="";return f+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,i.includes("#")||(f+=`				move.w	@GN,@TR1
`,f+=`				and.w	#255,@TR1
`),f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,f+=`				sub.w	#16384,@OR
`,f+=`				move.w	@OR,d5
`,f+="				bge.s	.SineNoAbs_"+e.localLabel+`
`,f+=`				neg.w	d5
`,f+=".SineNoAbs_"+e.localLabel+`
`,f+=`				move.w	#32767,d6
`,f+=`				sub.w	d5,d6
`,f+=`				muls	d6,@OR
`,f+=`				swap	@OR
`,f+=`				asl.w	#3,@OR
`,i!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?f+=`				asr.w	@GS,@OR
`:(f+=`				muls	@TR1,@OR
`,f+=`				asr.l	#7,@OR
`)),f=i.includes("#")?f.replaceAll("@TR1",i):f.replaceAll("@TR1","d4"),f=f.replaceAll("@IN",o),f=f.replaceAll("@FR",c),f=f.replaceAll("@GN",i),f=f.replaceAll("@GS",u),f=f.replaceAll("@OR",n),e.currentWordInstance++,f}function Vo(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=V(a[1]),i=V(a[2]),u=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"",f=V(a[3]);let m="";if(m+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,i.includes("#")||(m+=`				move.w	@GN,@TR2
`,m+=`				and.w	#255,@TR2
`),f.includes("#")){if(Number.parseInt(f.replace("#",""),10)!==63){const h=f.indexOf("#");m+="				cmp.w	#(("+(f.slice(0,h)+f.slice(h+1))+`-63)<<9),AK_OpInstance+@IN(a5)
`}}else f===i?m+=`				move.w	@TR2,@TR1
`:(m+=`				move.w	@DC,@TR1
`,m+=`				and.w	#255,@TR1
`),m+=`				sub.w	#63,@TR1
`,m+=`				asl.w	#8,@TR1
`,m+=`				add.w	@TR1,@TR1
`,m+=`				cmp.w	AK_OpInstance+@IN(a5),@TR1
`;return m+=`				slt		@OR
`,m+=`				ext.w	@OR
`,m+=`				eor.w	#$7fff,@OR
`,i!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?m+=`				asr.w	@GS,@OR
`:(m+=`				muls	@TR2,@OR
`,m+=`				asr.l	#7,@OR
`)),m=m.replaceAll("@TR1","d4"),m=i.includes("#")?m.replaceAll("@TR2",i):m.replaceAll("@TR2","d5"),m=m.replaceAll("@IN",o),m=m.replaceAll("@FR",c),m=m.replaceAll("@DC",f),m=m.replaceAll("@GN",i),m=m.replaceAll("@GS",u),m=m.replaceAll("@OR",n),e.currentWordInstance++,m}function To(e,t,a){const n=V(t),o=V(a[0]),c=Object.prototype.hasOwnProperty.call(e.mulRightShifts,o)?e.mulRightShifts[o]:"";let i="";return i+=`				move.l	AK_NoiseSeeds+0(a5),d4
`,i+=`				move.l	AK_NoiseSeeds+4(a5),d5
`,i+=`				eor.l	d5,d4
`,i+=`				move.l	d4,AK_NoiseSeeds+0(a5)
`,i+=`				add.l	d5,AK_NoiseSeeds+8(a5)
`,i+=`				add.l	d4,AK_NoiseSeeds+4(a5)
`,o.includes("#")||(i+=`				move.w	@GN,@TR1
`,i+=`				and.w	#255,@TR1
`),i+=`				move.w	AK_NoiseSeeds+10(a5),@OR
`,o!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,o)?i+=`				asr.w	@GS,@OR
`:(i+=`				muls	@TR1,@OR
`,i+=`				asr.l	#7,@OR
`)),i=o.includes("#")?i.replaceAll("@TR1",o):i.replaceAll("@TR1","d4"),i=i.replaceAll("@GN",o),i=i.replaceAll("@GS",c),i=i.replaceAll("@OR",n),e.usedNoise=!0,i}function Po(e,t,a){const n=V(t),o=V(a[0]),c=V(a[1]);let i="";return n===o?i+=`				add.w	@V2,@OR
`:n===c?i+=`				add.w	@V1,@OR
`:(i+=`				move.w	@V1,@OR
`,i+=`				add.w	@V2,@OR
`),i=i+"				bvc.s	.AddNoClamp_"+e.localLabel+`
`,i+=`				spl		@OR
`,i+=`				ext.w	@OR
`,i+=`				eor.w	#$7fff,@OR
`,i=i+".AddNoClamp_"+e.localLabel+`
`,i=i.replaceAll("@OR",n),i=i.replaceAll("@V1",o),i.replaceAll("@V2",c)}function Mo(e,t,a){const n=V(t),o=V(a[0]),c=V(a[1]);let i="";return n===o?i+=`				muls	@V2,@OR
`:n===c?i+=`				muls	@V1,@OR
`:(i+=`				move.w	@V1,@OR
`,i+=`				muls	@V2,@OR
`),i+=`				add.l	@OR,@OR
`,i+=`				swap	@OR
`,i=i.replaceAll("@OR",n),i=i.replaceAll("@V1",o),i.replaceAll("@V2",c)}function Do(e,t,a){const n=V(t),o=V(a[0]);let c="";return n!==o&&(c+=`				move.w	@IR,@OR
`),c+=`				moveq	#9,d4
`,c+=`				asr.w	d4,@OR
`,c+=`				add.w	#64,@OR
`,c=c.replaceAll("@OR",n),c.replaceAll("@IR",o)}function Fo(e,t,a){const n=V(t),o=String(e.currentEnvDInstance*4),c=sr(Number.parseInt(a[1],10)),i=Number.parseInt(a[2],10)<<24,u="#"+(Number.parseInt(a[2],10)<<24),f=V(a[3]),m=Object.prototype.hasOwnProperty.call(e.mulRightShifts,f)?e.mulRightShifts[f]:"";let h="";return f.includes("#")||(h+=`				move.w	@GN,@TR1
`,h+=`				and.w	#255,@TR1
`),h+=`				move.l	AK_EnvDValue+@IN(a5),d5
`,h+=`				move.l	d5,@OR
`,h+=`				swap	@OR
`,h+=`				sub.l	@DV,d5
`,u!=="#0"&&(h+=`				cmp.l	@SV,d5
`),h=h+"				bgt.s   .EnvDNoSustain_"+e.localLabel+`
`,h=i>127||i<-128?h+`				move.l	@SV,d5
`:h+`				moveq	@SV,d5
`,h=h+".EnvDNoSustain_"+e.localLabel+`
`,h+=`				move.l	d5,AK_EnvDValue+@IN(a5)
`,f!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,f)?h+=`				asr.w	@GS,@OR
`:(h+=`				muls	@TR1,@OR
`,h+=`				asr.l	#7,@OR
`)),h=f.includes("#")?h.replaceAll("@TR1",f):h.replaceAll("@TR1","d4"),h=h.replaceAll("@IN",o),h=h.replaceAll("@GN",f),h=h.replaceAll("@GS",m),h=h.replaceAll("@OR",n),h=h.replaceAll("@DV",c),h=h.replaceAll("@SV",u),e.currentEnvDInstance++,h}function qo(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=sr(Number.parseInt(a[1],10)),i="#"+(Number.parseInt(a[2],10)<<24),u=V(a[3]),f=Object.prototype.hasOwnProperty.call(e.mulRightShifts,u)?e.mulRightShifts[u]:"";let m="";return u.includes("#")||(m+=`				move.w	@GN,@TR1
`,m+=`				and.w	#255,@TR1
`),m+=`				move.l	AK_OpInstance+@IN(a5),d5
`,m+=`				move.l	d5,@OR
`,m+=`				swap	@OR
`,m+=`				add.l	@AV,d5
`,m=m+"				bvc.s   .EnvANoMax_"+e.localLabel+`
`,m+=`				move.l	#32767<<16,d5
`,m=m+".EnvANoMax_"+e.localLabel+`
`,m+=`				move.l	d5,AK_OpInstance+@IN(a5)
`,u!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,u)?m+=`				asr.w	@GS,@OR
`:(m+=`				muls	@TR1,@OR
`,m+=`				asr.l	#7,@OR
`)),m=u.includes("#")?m.replaceAll("@TR1",u):m.replaceAll("@TR1","d4"),m=m.replaceAll("@IN",o),m=m.replaceAll("@GN",u),m=m.replaceAll("@GS",f),m=m.replaceAll("@OR",n),m=m.replaceAll("@AV",c),m=m.replaceAll("@SV",i),e.currentWordInstance+=2,m}function Bo(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=V(a[1]),i=V(a[2]),u=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?e.mulLeftShifts[i]:"",f=V(a[3]),m=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,f)?e.mulLeftShifts[f]:"",h=a[4];let p="";switch(p+=`				move.w	AK_OpInstance+AK_BPF+@IN(a5),d5
`,p+=`				asr.w	#7,d5
`,p+=`				move.w	d5,d6
`,p=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?p+`				asl.w	@CS,d5
`:(i.includes("#"),p+`				muls	@CO,d5
`),p+=`				move.w	AK_OpInstance+AK_LPF+@IN(a5),d4
`,p+=`				add.w	d5,d4
`,p=p+"				bvc.s	.NoClampLPF_"+e.localLabel+`
`,p+=`				spl		d4
`,p+=`				ext.w	d4
`,p+=`				eor.w	#$7fff,d4
`,p=p+".NoClampLPF_"+e.localLabel+`
`,p+=`				move.w	d4,AK_OpInstance+AK_LPF+@IN(a5)
`,Object.prototype.hasOwnProperty.call(e.mulLeftShifts,f)?(p+=`				asl.w	@RS,d6
`,p+=`				ext.l	d6
`):f.includes("#")?p+=`				muls	@RE,d6
`:(p+=`				move.w	@RE,d5
`,p+=`				and.w	#255,d5
`,p+=`				muls	d5,d6
`),p+=`				move.w	@VL,d5
`,p+=`				ext.l	d5
`,p+=`				ext.l	d4
`,p+=`				sub.l	d4,d5
`,p+=`				sub.l	d6,d5
`,p+=`				cmp.l	#32767,d5
`,p=p+"				ble.s	.NoClampMaxHPF_"+e.localLabel+`
`,p+=`				move.w	#32767,d5
`,p=p+"				bra.s	.NoClampMinHPF_"+e.localLabel+`
`,p=p+".NoClampMaxHPF_"+e.localLabel+`
`,p+=`				cmp.l	#-32768,d5
`,p=p+"				bge.s	.NoClampMinHPF_"+e.localLabel+`
`,p+=`				move.w	#-32768,d5
`,p=p+".NoClampMinHPF_"+e.localLabel+`
`,p+=`				move.w	d5,AK_OpInstance+AK_HPF+@IN(a5)
`,p+=`				asr.w	#7,d5
`,p=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?p+`				asl.w	@CS,d5
`:(i.includes("#"),p+`				muls	@CO,d5
`),p+=`				add.w	AK_OpInstance+AK_BPF+@IN(a5),d5
`,p=p+"				bvc.s	.NoClampBPF_"+e.localLabel+`
`,p+=`				spl		d5
`,p+=`				ext.w	d5
`,p+=`				eor.w	#$7fff,d5
`,p=p+".NoClampBPF_"+e.localLabel+`
`,p+=`				move.w	d5,AK_OpInstance+AK_BPF+@IN(a5)
`,h){case"0":p+=`				move.w	AK_OpInstance+AK_LPF+@IN(a5),@OR
`;break;case"1":p+=`				move.w	AK_OpInstance+AK_HPF+@IN(a5),@OR
`;break;case"2":p+=`				move.w	d5,@OR
`;break;case"3":p+=`				move.w	AK_OpInstance+AK_HPF+@IN(a5),@OR
`,p+=`				add.w	@OR,@OR
`,p=p+"				bvc.s	.NoClampMode3_"+e.localLabel+`
`,p+=`				spl		@OR
`,p+=`				ext.w	@OR
`,p+=`				eor.w	#$7fff,@OR
`,p=p+".NoClampMode3_"+e.localLabel+`
`;break}return p=p.replaceAll("@IN",o),p=p.replaceAll("@VL",c),p=p.replaceAll("@CO",i),p=p.replaceAll("@CS",u),p=p.replaceAll("@RE",f),p=p.replaceAll("@RS",m),p=p.replaceAll("@OR",n),e.currentWordInstance+=3,p}function $o(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=V(a[1]),i=V(a[2]),u=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?e.mulLeftShifts[i]:"",f=a[3];let m="";return m+=`				move.w	AK_OpInstance+@IN(a5),d5
`,m+=`				move.w	d5,d6
`,m+=`				ext.l	d6
`,m+=`				asr.w	#7,d5
`,Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?(m+=`				asl.w	@CS,d5
`,m+=`				ext.l	d5
`):i.includes("#")?m+=`				muls	@CO,d5
`:(m+=`				move.w	@CO,d4
`,m+=`				and.w	#255,d4
`,m+=`				muls	d4,d5
`),m+=`				sub.l	d5,d6
`,m+=`				move.w	@VL,d5
`,m+=`				asr.w	#7,d5
`,Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?(m+=`				asl.w	@CS,d5
`,m+=`				ext.l	d5
`):i.includes("#")?m+=`				muls	@CO,d5
`:(m+=`				move.w	@CO,d4
`,m+=`				and.w	#255,d4
`,m+=`				muls	d4,d5
`),m+=`				add.l	d6,d5
`,m+=`				cmp.l	#32767,d5
`,m=m+"				ble.s	.NoClampMaxOPF_"+e.localLabel+`
`,m+=`				move.w	#32767,d5
`,m=m+"				bra.s	.NoClampMinOPF_"+e.localLabel+`
`,m=m+".NoClampMaxOPF_"+e.localLabel+`
`,m+=`				cmp.l	#-32768,d5
`,m=m+"				bge.s	.NoClampMinOPF_"+e.localLabel+`
`,m+=`				move.w	#-32768,d5
`,m=m+".NoClampMinOPF_"+e.localLabel+`
`,m+=`				move.w	d5,AK_OpInstance+@IN(a5)
`,f==="0"?m+=`				move.w	d5,@OR
`:f==="1"&&(c!==n&&(m+=`				move.w	@VL,@OR
`),m+=`				sub.w	d5,@OR
`),m=m.replaceAll("@IN",o),m=m.replaceAll("@VL",c),m=m.replaceAll("@CO",i),m=m.replaceAll("@CS",u),m=m.replaceAll("@OR",n),e.currentWordInstance++,m}function Ko(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=e.currentLargeBufferInstance*4096,i=String(c),u=V(a[1]),f=V(a[2]),m=f.includes("#"),h=V(a[3]),p=Object.prototype.hasOwnProperty.call(e.mulRightShifts,h)?e.mulRightShifts[h]:"";let y="";return y+=`				move.w	@VL,d4
`,h!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,h)?y+=`				asr.w	@GS,@d4
`:h.includes("#")?(y+=`				muls	@GN,d4
`,y+=`				asr.l	#7,d4
`):(y+=`				move.w	@GN,d5
`,y+=`				and.w	#255,d5
`,y+=`				muls	d5,d4
`,y+=`				asr.l	#7,d4
`)),c===0?y+=`				move.l	a1,a4
`:c<32767?y+=`				lea		@IN2(a1),a4
`:(y+=`				move.l	a1,a4
`,y+=`				add.l	#@IN2,a4
`),y+=`				move.w	AK_OpInstance+@IN1(a5),d5
`,y+=`				move.w	d4,(a4,d5.w)
`,m?(y+=`				addq.w	#2,d5
`,y+=`				cmp.w	@DL<<1,d5
`,y=y+"				blt.s	.NoDelayReset_"+e.localLabel+`
`,y+=`				moveq	#0,d5
`,y=y+".NoDelayReset_"+e.localLabel+`
`,y+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`,y+=`				move.w	(a4,d5.w),@OR
`):(y+=`				move.w	@DL,d6
`,y+=`               cmp.w	#2047,d6
`,y=y+"				ble.s	.NoClampDelay_"+e.localLabel+`
`,y+=`				move.w  #2047,d6
`,y=y+".NoClampDelay_"+e.localLabel+`
`,y+=`				add.w	d6,d6
`,y+=`				addq.w	#2,d5
`,y+=`				cmp.w	d6,d5
`,y=y+"				blt.s	.NoDelayReset_"+e.localLabel+`
`,y+=`				moveq	#0,d5
`,y=y+".NoDelayReset_"+e.localLabel+`
`,y+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`,y+=`				move.w	(a4,d5.w),@OR
`),y=y.replaceAll("@IN1",o),y=y.replaceAll("@IN2",i),y=y.replaceAll("@VL",u),y=y.replaceAll("@DL",f),y=y.replaceAll("@GN",h),y=y.replaceAll("@GS",p),y=y.replaceAll("@OR",n),e.currentLargeBufferInstance++,e.currentWordInstance++,y}function Ho(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=e.currentLargeBufferInstance*4096,i=String(c),u=V(a[1]),f=V(a[2]),m=f.includes("#"),h=V(a[3]),p=Object.prototype.hasOwnProperty.call(e.mulRightShifts,h)?e.mulRightShifts[h]:"",y=V(a[4]),S=Object.prototype.hasOwnProperty.call(e.mulRightShifts,y)?e.mulRightShifts[y]:"";let w="";return c===0?w+=`				move.l	a1,a4
`:c<32767?w+=`				lea		@IN2(a1),a4
`:(w+=`				move.l	a1,a4
`,w+=`				add.l	#@IN2,a4
`),w+=`				move.w	AK_OpInstance+@IN1(a5),d5
`,w+=`				move.w	(a4,d5.w),d4
`,h!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,h)?w+=`				asr.w	@FS,d4
`:h.includes("#")?(w+=`				muls	@FB,d4
`,w+=`				asr.l	#7,d4
`):(w+=`				move.w	@FB,d6
`,w+=`				and.w	#255,d6
`,w+=`				muls	d6,d4
`,w+=`				asr.l	#7,d4
`)),w+=`				add.w	@VL,d4
`,w=w+"				bvc.s	.CombAddNoClamp_"+e.localLabel+`
`,w+=`				spl		d4
`,w+=`				ext.w	d4
`,w+=`				eor.w	#$7fff,d4
`,w=w+".CombAddNoClamp_"+e.localLabel+`
`,w+=`				move.w	d4,(a4,d5.w)
`,m?(w+=`				addq.w	#2,d5
`,w+=`				cmp.w	@DL<<1,d5
`,w=w+"				blt.s	.NoCombReset_"+e.localLabel+`
`,w+=`				moveq	#0,d5
`,w=w+".NoCombReset_"+e.localLabel+`
`,w+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`):(w+=`				move.w	@DL,d6
`,w+=`               cmp.w	#2047,d6
`,w=w+"				ble.s	.NoClampComb_"+e.localLabel+`
`,w+=`				move.w  #2047,d6
`,w=w+".NoClampComb_"+e.localLabel+`
`,w+=`				add.w	d6,d6
`,w+=`				addq.w	#2,d5
`,w+=`				cmp.w	d6,d5
`,w=w+"				blt.s	.NoCombReset_"+e.localLabel+`
`,w+=`				moveq	#0,d5
`,w=w+".NoCombReset_"+e.localLabel+`
`,w+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`),y!=="#128"?Object.prototype.hasOwnProperty.call(e.mulRightShifts,y)?(w+=`				move.w	d4,@OR
`,w+=`				asr.w	@GS,@OR
`):y.includes("#")?(w+=`				move.w	d4,@OR
`,w+=`				muls	@GN,@OR
`,w+=`				asr.l	#7,@OR
`):(w+=`				move.w	@GN,d5
`,w+=`				and.w	#255,d5
`,w+=`				move.w	d4,@OR
`,w+=`				muls	d5,@OR
`,w+=`				asr.l	#7,@OR
`):w+=`				move.w	d4,@OR
`,w=w.replaceAll("@IN1",o),w=w.replaceAll("@IN2",i),w=w.replaceAll("@VL",u),w=w.replaceAll("@DL",f),w=w.replaceAll("@GN",y),w=w.replaceAll("@GS",S),w=w.replaceAll("@FB",h),w=w.replaceAll("@FS",p),w=w.replaceAll("@OR",n),e.currentLargeBufferInstance++,e.currentWordInstance++,w}function Uo(e,t,a){const n=V(t),o=V(a[0]),c=V(a[1]),i=Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?e.mulRightShifts[c]:"",u=V(a[2]),f=Object.prototype.hasOwnProperty.call(e.mulRightShifts,u)?e.mulRightShifts[u]:"",m=[557,593,641,677,709,743,787,809];let h="";h+=`				move.l	d7,-(sp)
`,h+=`				sub.l	a6,a6
`;for(let p=0;p<8;p++){const y=String(e.currentWordInstance*2),S=e.currentLargeBufferInstance*4096,w=String(S),E="#"+m[p];S===0?h+=`				move.l	a1,a4
`:S<32767?h+=`				lea		@IN2(a1),a4
`:(h+=`				move.l	a1,a4
`,h+=`				add.l	#@IN2,a4
`),h+=`				move.w	AK_OpInstance+@IN1(a5),d5
`,h+=`				move.w	(a4,d5.w),d4
`,c!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?h+=`				asr.w	@FS,d4
`:c.includes("#")?(h+=`				muls	@FB,d4
`,h+=`				asr.l	#7,d4
`):(h+=`				move.w	@FB,d6
`,h+=`				and.w	#255,d6
`,h+=`				muls	d6,d4
`,h+=`				asr.l	#7,d4
`)),h+=`				add.w	@VL,d4
`,h=h+"				bvc.s	.ReverbAddNoClamp_"+e.localLabel+"_"+p+`
`,h+=`				spl		d4
`,h+=`				ext.w	d4
`,h+=`				eor.w	#$7fff,d4
`,h=h+".ReverbAddNoClamp_"+e.localLabel+"_"+p+`
`,h+=`				move.w	d4,(a4,d5.w)
`,h+=`				addq.w	#2,d5
`,h+=`				cmp.w	@DL<<1,d5
`,h=h+"				ble.s	.NoReverbReset_"+e.localLabel+"_"+p+`
`,h+=`				moveq	#0,d5
`,h=h+".NoReverbReset_"+e.localLabel+"_"+p+`
`,h+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`,u!=="#128"?(Object.prototype.hasOwnProperty.call(e.mulRightShifts,u)?(h+=`				move.w	d4,d7
`,h+=`				asr.w	@GS,d7
`):u.includes("#")?(h+=`				move.w	d4,d7
`,h+=`				muls	@GN,d7
`,h+=`				asr.l	#7,d7
`):(h+=`				move.w	@GN,d5
`,h+=`				and.w	#255,d5
`,h+=`				move.w	d4,d7
`,h+=`				muls	d5,d7
`,h+=`				asr.l	#7,d7
`),h+=`				add.w	d7,a6
`):h+=`				add.w	d4,a6
`,h=h.replaceAll("@IN1",y),h=h.replaceAll("@IN2",w),h=h.replaceAll("@VL",o),h=h.replaceAll("@DL",E),h=h.replaceAll("@GN",u),h=h.replaceAll("@GS",f),h=h.replaceAll("@FB",c),h=h.replaceAll("@FS",i),h=h.replaceAll("@OR",n),e.currentLargeBufferInstance++,e.currentWordInstance++}return h+=`				move.l	a6,d7
`,h+=`				cmp.l	#32767,d7
`,h=h+"				ble.s	.NoReverbMax_"+e.localLabel+`
`,h+=`				move.w	#32767,d7
`,h=h+"				bra.s	.NoReverbMin_"+e.localLabel+`
`,h=h+".NoReverbMax_"+e.localLabel+`
`,h+=`				cmp.l	#-32768,d7
`,h=h+"				bge.s	.NoReverbMin_"+e.localLabel+`
`,h+=`				move.w	#-32768,d7
`,h=h+".NoReverbMin_"+e.localLabel+`
`,h+=`				move.w	d7,@OR
`,h+=`				move.l	(sp)+,d7
`,h.replaceAll("@OR",n)}function Go(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=String(e.currentWordInstance*2+2),i=V(a[1]),u=V(a[2]);let f="";const m=u.includes("#");let h="";if(!m)h+=`				move.w	@STR,d4
`,h+=`				and.w	#255,d4
`,h+=`				muls	d4,d4
`,h+=`				asr.l	#2,d4
`;else{const p=Number.parseInt(a[2],10);f="#"+(p*p>>2)}return h+=`				sub.w	#1,AK_OpInstance+@IN1(a5)
`,h=h+"				bge.s	.SHNoStore_"+e.localLabel+`
`,h+=`				move.w	@VL,AK_OpInstance+@IN2(a5)
`,h=m?h+`				move.w	@STI,AK_OpInstance+@IN1(a5)
`:h+`				move.w	d4,AK_OpInstance+@IN1(a5)
`,h=h+".SHNoStore_"+e.localLabel+`
`,h+=`				move.w	AK_OpInstance+@IN2(a5),@OR
`,h=h.replaceAll("@IN1",o),h=h.replaceAll("@IN2",c),h=h.replaceAll("@STR",u),h=h.replaceAll("@STI",f),h=h.replaceAll("@VL",i),h=h.replaceAll("@OR",n),e.currentWordInstance+=2,h}function zo(e,t,a){const n=V(t),o=V(a[0]),c=V(a[1]),i=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,c)?e.mulLeftShifts[c]:"";let u="";return u+=`				move.w	@VL,d5
`,c.includes("#")?Object.prototype.hasOwnProperty.call(e.mulLeftShifts,c)?(u+=`				ext.l	d5
`,u+=`				asl.l	@GS,d5
`,u+=`				asr.l	#5,d5
`):(u+=`				muls	@GN,d5
`,u+=`				asr.l	#5,d5
`):(u+=`				move.w	@GN,d4
`,u+=`				and.w	#255,d4
`,u+=`				muls	d4,d5
`,u+=`				asr.l	#5,d5
`),u+=`				cmp.l	#32767,d5
`,u=u+"				ble.s	.NoClampMaxDist_"+e.localLabel+`
`,u+=`				move.w	#32767,d5
`,u=u+"				bra.s	.NoClampMinDist_"+e.localLabel+`
`,u=u+".NoClampMaxDist_"+e.localLabel+`
`,u+=`				cmp.l	#-32768,d5
`,u=u+"				bge.s	.NoClampMinDist_"+e.localLabel+`
`,u+=`				move.w	#-32768,d5
`,u=u+".NoClampMinDist_"+e.localLabel+`
`,u+=`				asr.w	#1,d5
`,u+=`				move.w	d5,@OR
`,u=u+"				bge.s	.DistNoAbs_"+e.localLabel+`
`,u+=`				neg.w	d5
`,u=u+".DistNoAbs_"+e.localLabel+`
`,u+=`				move.w	#32767,d6
`,u+=`				sub.w	d5,d6
`,u+=`				muls	d6,@OR
`,u+=`				swap	@OR
`,u+=`				asl.w	#3,@OR
`,u=u.replaceAll("@VL",o),u=u.replaceAll("@GN",c),u=u.replaceAll("@GS",i),u.replaceAll("@OR",n)}function Wo(e,t,a){const n=e.currentWordInstance*2,o=String(n),c=String(n+4),i=String(n+6),u=V(t),f=V(a[1]),m=V(a[2]),h=V(a[3]),p=V(a[4]),y=V(a[5]),S=V(a[6]),w=e.localLabel;let E="";return E+=`				move.l	AK_OpInstance+@IN1(a5),@OR
`,E+=`				move.w	AK_OpInstance+@IN2(a5),d4
`,E+="				beq.s	.ADSR_A_"+w+`
`,E+=`				subq.w	#1,d4
`,E+="				beq.s	.ADSR_D_"+w+`
`,E+=`				subq.w	#1,d4
`,E+="				beq.s	.ADSR_S_"+w+`
`,E+=".ADSR_R_"+w+`
`,E+=`				sub.l	@RA,@OR
`,E+="				bge.s	.ADSR_End_"+w+`
`,E+=`				moveq	#0,@OR
`,E+="				bra.s	.ADSR_End_"+w+`
`,E+=".ADSR_A_"+w+`
`,E+=`				add.l	@AA,@OR
`,E+=`				cmp.l	@PV,@OR
`,E+="				blt.s	.ADSR_End_"+w+`
`,E+=`				move.l	@PV,@OR
`,E+=`				move.w	#1,AK_OpInstance+@IN2(a5)
`,E+="				bra.s	.ADSR_End_"+w+`
`,E+=".ADSR_D_"+w+`
`,E+=`				sub.l	@DA,@OR
`,E+=`				cmp.l	@SLEV,@OR
`,E+="				bgt.s	.ADSR_End_"+w+`
`,E+=`				move.l	@SLEV,@OR
`,E+=`				move.l	@SLEN,AK_OpInstance+@IN3(a5)
`,E+=`				move.w	#2,AK_OpInstance+@IN2(a5)
`,E+="				bra.s	.ADSR_End_"+w+`
`,E+=".ADSR_S_"+w+`
`,E+=`				subq.l	#1,AK_OpInstance+@IN3(a5)
`,E+="				bge.s	.ADSR_End_"+w+`
`,E+=`				move.w	#3,AK_OpInstance+@IN2(a5)
`,E+=".ADSR_End_"+w+`
`,E+=`				move.l	@OR,AK_OpInstance+@IN1(a5)
`,E+=`				asr.l	#8,@OR
`,E=E.replaceAll("@IN1",o),E=E.replaceAll("@IN2",c),E=E.replaceAll("@IN3",i),E=E.replaceAll("@AA",f),E=E.replaceAll("@DA",m),E=E.replaceAll("@SLEV",h),E=E.replaceAll("@SLEN",p),E=E.replaceAll("@RA",y),E=E.replaceAll("@PV",S),E=E.replaceAll("@OR",u),e.currentWordInstance+=5,E}function jo(e,t,a){const n=V(t),o=String(e.currentWordInstance*2),c=Nt(a[1],4),i=cn(Number.parseInt(a[2],10)),u=cn(Number.parseInt(a[3],10)),f=cn(Number.parseInt(a[4],10)),m=V(a[5]),h=m.includes("#")?Number.parseInt(a[5],10):0;let p="";return p+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,p+=`				move.b	(a4,d7.l),d6
`,p+=`				ext.w	d6
`,m.includes("#")?h!==0&&(p=h>8?p+`				add.w	@SH,a4
`:p+`				addq.w	@SH,a4
`):(p+=`				move.w	@SH,d4
`,p+=`				and.w	#255,d4
`,p+=`				add.w	d4,a4
`),p+=`				moveq	#0,d4
`,i!=="#0"&&(p+=`				move.w	AK_OpInstance+AK_CHORD1+@IN(a5),d4
`,p+=`				add.l	@N1,AK_OpInstance+AK_CHORD1+@IN(a5)
`,p+=`				move.b	(a4,d4.l),d5
`,p+=`				ext.w	d5
`,p+=`				add.w	d5,d6
`),u!=="#0"&&u!==i&&(p+=`				move.w	AK_OpInstance+AK_CHORD2+@IN(a5),d4
`,p+=`				add.l	@N2,AK_OpInstance+AK_CHORD2+@IN(a5)
`,p+=`				move.b	(a4,d4.l),d5
`,p+=`				ext.w	d5
`,p+=`				add.w	d5,d6
`),f!=="#0"&&f!==i&&f!==u&&(p+=`				move.w	AK_OpInstance+AK_CHORD3+@IN(a5),d4
`,p+=`				add.l	@N3,AK_OpInstance+AK_CHORD3+@IN(a5)
`,p+=`				move.b	(a4,d4.l),d5
`,p+=`				ext.w	d5
`,p+=`				add.w	d5,d6
`),p+=`				move.w	#255,d5
`,p+=`				cmp.w	d5,d6
`,p=p+"				blt.s	.NoClampMaxChord_"+e.localLabel+`
`,p+=`				move.w	d5,d6
`,p=p+"				bra.s	.NoClampMinChord_"+e.localLabel+`
`,p=p+".NoClampMaxChord_"+e.localLabel+`
`,p+=`				not.w	d5
`,p+=`				cmp.w	d5,d6
`,p=p+"				bge.s	.NoClampMinChord_"+e.localLabel+`
`,p+=`				move.w	d5,d6
`,p=p+".NoClampMinChord_"+e.localLabel+`
`,p+=`				asl.w	#7,d6
`,p+=`				move.w	d6,@OR
`,p=p.replaceAll("@OR",n),p=p.replaceAll("@IN",o),p=p.replaceAll("@BS",c),p=p.replaceAll("@SH",m),p=p.replaceAll("@N1",i),p=p.replaceAll("@N2",u),p=p.replaceAll("@N3",f),e.currentWordInstance+=6,p}function Xo(e,t,a){const n=V(t),o=Nt(a[1],4),c=V(a[2]),i=c.includes("#")?Number.parseInt(a[2],10):0;let u="";return i>0&&(u+=`				move.l	d7,d6
`,u=i>8?u+`				add.l	@OS,d6
`:u+`				addq.l	@OS,d6
`),u+=`				moveq	#0,@OR
`,u=i<=0?u+`				cmp.l	AK_SmpLen+@BS(a5),d7
`:u+`				cmp.l	AK_SmpLen+@BS(a5),d6
`,u=u+"				bge.s	.NoClone_"+e.localLabel+`
`,u+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,u=i<=0?u+`				move.b	(a4,d7.l),@OR
`:u+`				move.b	(a4,d6.l),@OR
`,u+=`				asl.w	#8,@OR
`,u=u+".NoClone_"+e.localLabel+`
`,u=u.replaceAll("@OR",n),u=u.replaceAll("@BS",o),u.replaceAll("@OS",c)}function Yo(e,t,a){const n=V(t),o=Nt(a[1],4),c=V(a[2]),i=c.includes("#")?Number.parseInt(a[2],10):0;let u="";return u+=`				move.l	d7,d6
`,i>0&&(u=i>8?u+`				add.l	@OS,d6
`:u+`				addq.l	@OS,d6
`),u+=`				moveq	#0,@OR
`,u+=`				cmp.l	AK_SmpLen+@BS(a5),d6
`,u=u+"				bge.s	.NoClone_"+e.localLabel+`
`,u+=`				move.l	AK_SmpAddr+@BS+4(a5),a4
`,u+=`				neg.l	d6
`,u+=`				move.b	-1(a4,d6.l),@OR
`,u+=`				asl.w	#8,@OR
`,u=u+".NoClone_"+e.localLabel+`
`,u=u.replaceAll("@OR",n),u=u.replaceAll("@BS",o),u.replaceAll("@OS",c)}function Zo(e,t,a){const n=V(t),o=Nt(a[1],4);let c="";return c+=`				moveq	#0,@OR
`,c+=`				cmp.l	AK_ExtSmpLen+@BS(a5),d7
`,c=c+"				bge.s	.NoClone_"+e.localLabel+`
`,c+=`				move.l	AK_ExtSmpAddr+@BS(a5),a4
`,c+=`				move.b	(a4,d7.l),@OR
`,c+=`				asl.w	#8,@OR
`,c=c+".NoClone_"+e.localLabel+`
`,c=c.replaceAll("@OR",n),c.replaceAll("@BS",o)}function Jo(e,t,a,n){const o=Nt(n,4),c=Number.parseInt(a,10);e.fineProgressLength+=Number.parseInt(t,10);let i="";return i+=`				move.l	#@RL,d7
`,i+=`				move.l	AK_SmpAddr+@IN(a5),a0
`,i=c>=32768?i+`				add.l	#@RO,a0
`:i+`				lea		@RO(a0),a0
`,i+=`				move.l	a0,a1
`,i+=`				sub.l	d7,a1
`,i+=`				moveq	#0,d4
`,i+=`				move.l	#32767<<8,d5
`,i+=`				move.l	d5,d0
`,i+=`				divs	d7,d0
`,i=i+"				bvc.s	.LoopGenVC_"+n+`
`,i+=`				moveq	#0,d0
`,i=i+".LoopGenVC_"+n+`
`,i+=`				moveq	#0,d6
`,i+=`				move.w	d0,d6
`,i=i+".LoopGen_"+n+`
`,i+=`				move.l	d4,d2
`,i+=`				asr.l	#8,d2
`,i+=`				move.l	d5,d3
`,i+=`				asr.l	#8,d3
`,i+=`				move.b	(a0),d0
`,i+=`				move.b	(a1)+,d1
`,i+=`				ext.w	d0
`,i+=`				ext.w	d1
`,i+=`				muls	d3,d0
`,i+=`				muls	d2,d1
`,i+=`				add.l	d1,d0
`,i+=`				add.l	d0,d0
`,i+=`				swap	d0
`,i+=`				move.b	d0,(a0)+
`,i+=`				add.l	d6,d4
`,i+=`				sub.l	d6,d5
`,i+=`
`,i+=`				ifne	AK_USE_PROGRESS
`,i+=`					ifne	AK_FINE_PROGRESS
`,i+=`						addq.l	#1,(a3)
`,i+=`					endif
`,i+=`				endif
`,i+=`
`,i+=`				subq.l	#1,d7
`,i=i+"				bne.s	.LoopGen_"+n+`
`,i=i.replaceAll("@IN",o),i=i.replaceAll("@RO",a),i.replaceAll("@RL",t)}const Qo=[{match:"vol(",gen:Io},{match:"osc_saw(",gen:Oo},{match:"osc_tri(",gen:No},{match:"osc_sine(",gen:Co},{match:"osc_pulse(",gen:Vo},{match:"osc_noise(",gen:To},{match:"sh(",gen:Go},{match:"envd(",gen:Fo},{match:"enva(",gen:qo},{match:"mul(",gen:Mo},{match:"add(",gen:Po},{match:"ctrl(",gen:Do},{match:"dly_cyc(",gen:Ko},{match:"cmb_flt_n(",gen:Ho},{match:"reverb(",gen:Uo},{match:"sv_flt_n(",gen:Bo},{match:"onepole_flt(",gen:$o},{match:"chordgen(",gen:jo},{match:"clone(",gen:Xo},{match:"clone_reverse(",gen:Yo},{match:"imported_sample(",gen:Zo},{match:"distortion(",gen:zo},{match:"adsr(",gen:Wo}];function es(e,t,a,n){for(const{match:o,gen:c}of Qo)if(t.includes(o))return c(e,a,n);return""}function ts(e){let t="";if(t+=`AK_ResetVars:
`,t+=`				moveq   #0,d1
`,t+=`				moveq   #0,d2
`,t+=`				moveq   #0,d3
`,e.maxLargeBufferInstance>0&&(t+=`				move.w  d0,d7
`,t+=`				beq.s	.NoClearDelay
`,t+=`				lsl.w	#8,d7
`,t+=`				subq.w	#1,d7
`,t+=`				move.l  a1,a6
`,t+=`.ClearDelayLoop
`,t+=`				move.l  d1,(a6)+
`,t+=`				move.l  d1,(a6)+
`,t+=`				move.l  d1,(a6)+
`,t+=`				move.l  d1,(a6)+
`,t+=`				dbra	d7,.ClearDelayLoop
`,t+=`.NoClearDelay
`),t+=`				moveq   #0,d0
`,(e.maxWordInstance>0||e.maxEnvdInstance>0)&&(t+=`				lea		AK_OpInstance(a5),a6
`),e.maxWordInstance>0)for(let a=0;a<Math.floor(e.maxWordInstance/2);a++)t+=`				move.l	d0,(a6)+
`;if(e.maxEnvdInstance>0)if(e.maxEnvdInstance===1)t+=`				move.l  #32767<<16,(a6)+
`;else{t+=`				move.l  #32767<<16,d6
`;for(let a=0;a<e.maxEnvdInstance;a++)t+=`				move.l	d6,(a6)+
`}return t+`				rts
`}function ns(e){let t="";t+=`				rsreset
`,t+=`AK_LPF			rs.w	1
`,t+=`AK_HPF			rs.w	1
`,t+=`AK_BPF			rs.w	1
`,t+=`				rsreset
`,t+=`AK_CHORD1		rs.l	1
`,t+=`AK_CHORD2		rs.l	1
`,t+=`AK_CHORD3		rs.l	1
`,t+=`				rsreset
`,t+=`AK_SmpLen		rs.l	31
`,t+=`AK_ExtSmpLen	rs.l	8
`,e.usedNoise&&(t+=`AK_NoiseSeeds	rs.l	3
`),t+=`AK_SmpAddr		rs.l	31
`,t+=`AK_ExtSmpAddr	rs.l	8
`,t+=`AK_OpInstance	rs.w    %MAXWORDINSTANCES%
`,t+=`AK_EnvDValue	rs.l	%MAXENVDINSTANCES%
`,t+=`AK_VarSize		rs.w	0
`,t+=`
`,t+=`AK_Vars:
`;for(let a=0;a<31;a++)a>=e.instrumentLength.length?t+="				dc.l	$00000000		; Instrument "+(a+1)+` Length 
`:t+="				dc.l	$"+Tn(e.instrumentLengthInt[a])+"		; Instrument "+(a+1)+` Length 
`;for(let a=0;a<8;a++)a>=e.externalSampleLength.length?t+="				dc.l	$00000000		; External Sample "+(a+1)+` Length 
`:t+="				dc.l	$"+Tn(e.externalSampleLengthInt[a])+"		; External Sample "+(a+1)+` Length 
`;return e.usedNoise&&(t+=`				dc.l	$67452301		; AK_NoiseSeed1
`,t+=`				dc.l	$efcdab89		; AK_NoiseSeed2
`,t+=`				dc.l	$00000000		; AK_NoiseSeed3
`),t+`				ds.b	AK_VarSize-AK_SmpAddr
`}function Tn(e){return(e>>>0).toString(16).padStart(8,"0")}function rs(e,t,a){let n="";n+=we(),n+=`;
`,n+=`; Generated with Aklang2Asm V1.1, by Dan/Lemon. 2021-2022.
`,n+=`;
`,n+=`; Based on Alcatraz Amigaklang rendering core. (c) Jochen 'Virgill' Feldkötter 2020.
`,n+=`;
`,n+=`; What's new in V1.1?
`,n+=`; - Instance offsets fixed in ADSR operator
`,n+=`; - Incorrect shift direction fixed in OnePoleFilter operator
`,n+=`; - Loop Generator now correctly interleaved with instrument generation
`,n+=`; - Fine progress includes loop generation, and new AK_FINE_PROGRESS_LEN added
`,n+=`; - Reverb large buffer instance offsets were wrong, causing potential buffer overrun
`,n+=`;
`,n+=`; Call 'AK_Generate' with the following registers set:
`,n+=`; a0 = Sample Buffer Start Address
`,n+=`; a1 = %LARGEBUFFSIZE% Bytes Temporary Work Buffer Address (can be freed after sample rendering complete)
`,n+=`; a2 = External Samples Address (need not be in chip memory, and can be freed after sample rendering complete)
`,n+=`; a3 = Rendering Progress Address (2 modes available... see below)
`,n+=`;
`,n+=`; AK_FINE_PROGRESS equ 0 = rendering progress as a byte (current instrument number)
`,n+=`; AK_FINE_PROGRESS equ 1 = rendering progress as a long (current sample byte)
`,n+=`;
`,n+=we(),n+=`
`,n+="AK_USE_PROGRESS			equ "+(e.useProgress?"1":"0")+`
`,n+="AK_FINE_PROGRESS		equ "+(e.useFineProgress?"1":"0")+`
`,n+=`AK_FINE_PROGRESS_LEN	equ %FINEPROGRESSLEN%
`,n+=`AK_SMP_LEN				equ %SAMPLESIZE%
`,n+="AK_EXT_SMP_LEN			equ "+e.externalSampleTotalLength+`
`,n+=`
`,n+=`AK_Generate:
`,n+=`
`,n+=`				lea		AK_Vars(pc),a5
`,n+=`
`,n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						move.b	#-1,(a3)
`,n+=`					else
`,n+=`						move.l	#0,(a3)
`,n+=`					endif
`,n+=`				endif
`,n+=`
`,n+=`				; Create sample & external sample base addresses
`,n+=`				lea		AK_SmpLen(a5),a6
`,n+=`				lea		AK_SmpAddr(a5),a4
`,n+=`				move.l	a0,d0
`,n+=`				moveq	#31-1,d7
`,n+=`.SmpAdrLoop		move.l	d0,(a4)+
`,n+=`				add.l	(a6)+,d0
`,n+=`				dbra	d7,.SmpAdrLoop
`,n+=`				move.l	a2,d0
`,n+=`				moveq	#8-1,d7
`,n+=`.ExtSmpAdrLoop	move.l	d0,(a4)+
`,n+=`				add.l	(a6)+,d0
`,n+=`				dbra	d7,.ExtSmpAdrLoop
`,n+=`
`,e.externalSampleTotalLength>0&&(n+=`				; Convert external samples from stored deltas
`,n+=`				move.l	a2,a6
`,n+=`				move.w	#AK_EXT_SMP_LEN-1,d7
`,n+=`				moveq	#0,d0
`,n+=`.DeltaLoop		add.b	(a6),d0
`,n+=`				move.b	d0,(a6)+
`,n+=`				dbra	d7,.DeltaLoop
`,n+=`
`);for(let o=0;o<t.length;o++){const{header:c,statements:i}=t[o];if(e.instrumentName.push(c[0]),e.instrumentLength.push(c[1]),e.instrumentLengthInt.push(parseInt(c[1],10)),e.sampleTotalLength+=parseInt(c[1],10),e.fineProgressLength+=parseInt(c[1],10),e.instrumentRepeatOffset.push(c[2]),e.instrumentRepeatLength.push(c[3]),e.instrumentLoop.push(c[4]),i.length===0){n+=we(),n+=`; Empty Instrument
`,n+=we(),n+=`
`;const u=parseInt(e.instrumentLength[o],10);u!==0&&(u<=8?n+="				addq.w	#"+e.instrumentLength[o]+`,a0
`:u>32767?n+="				add.l	#"+e.instrumentLength[o]+`,a0
`:n+="				lea		"+e.instrumentLength[o]+`(a0),a0
`,u<=8?(n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						addq.b	#1,(a3)
`,n+=`					else
`,n+="						addq.l	#"+e.instrumentLength[o]+`,(a3)
`,n+=`					endif
`,n+=`				endif
`):(n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						addq.b	#1,(a3)
`,n+=`					else
`,n+="						add.l	#"+e.instrumentLength[o]+`,(a3)
`,n+=`					endif
`,n+=`				endif
`),n+=`
`);continue}n+=we(),n+="; Instrument "+(o+1)+" - "+e.instrumentName[o]+`
`,n+=we(),n+=`
`,n+=o!==0?"				moveq	#"+e.currentLargeBufferInstance+`,d0
`:`				moveq	#%MAXLARGEBUFFERINSTANCES%,d0
`,n+=`				bsr		AK_ResetVars
`,n+=`				moveq	#0,d7
`,n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						addq.b	#1,(a3)
`,n+=`					endif
`,n+=`				endif
`,n+=".Inst"+(o+1)+`Loop
`,e.currentLargeBufferInstance=0,e.currentWordInstance=0,e.currentEnvDInstance=0;for(let u=0;u<i.length;u++){const f=i[u];e.localLabel=o+1+"_"+(u+1),n+="				; "+f+`
`,n+=a(e,f),n+=`
`}n+=`				asr.w	#8,d0
`,n+=`				move.b	d0,(a0)+
`,n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifne	AK_FINE_PROGRESS
`,n+=`						addq.l	#1,(a3)
`,n+=`					endif
`,n+=`				endif
`,n+=`				addq.l	#1,d7
`,n+="				cmp.l	AK_SmpLen+"+(o<<2)+`(a5),d7
`,n+="				blt		.Inst"+(o+1)+`Loop
`,n+=`
`,e.instrumentLoop[o]==="Y"&&(n+=`				movem.l a0-a1,-(sp)	;Stash sample base address & large buffer address for loop generator
`),e.currentLargeBufferInstance>e.maxLargeBufferInstance&&(e.maxLargeBufferInstance=e.currentLargeBufferInstance),e.currentWordInstance>e.maxWordInstance&&(e.maxWordInstance=e.currentWordInstance),e.currentEnvDInstance>e.maxEnvdInstance&&(e.maxEnvdInstance=e.currentEnvDInstance),e.instrumentLoop[o]==="Y"&&(n+=`
`,n+=we(),n+="; Instrument "+(o+1)+" - Loop Generator (Offset: "+e.instrumentRepeatOffset[o]+" Length: "+e.instrumentRepeatLength[o]+`
`,n+=we(),n+=`
`,n+=Jo(e,e.instrumentRepeatLength[o],e.instrumentRepeatOffset[o],String(o)),n+=`
`,n+=`				movem.l (sp)+,a0-a1	;Restore sample base address & large buffer address after loop generator
`,n+=`
`)}return(e.maxWordInstance&1)===1&&e.maxWordInstance++,n+=`
`,n+=we(),n+=`
`,n+=`				; Clear first 2 bytes of each sample
`,n+=`				lea		AK_SmpAddr(a5),a6
`,n+=`				moveq	#0,d0
`,n+=`				moveq	#31-1,d7
`,n+=`.SmpClrLoop		move.l	(a6)+,a4
`,n+=`				move.b	d0,(a4)+
`,n+=`				move.b	d0,(a4)+
`,n+=`				dbra	d7,.SmpClrLoop
`,n+=`
`,n+=`				rts
`,n+=`
`,n+=we(),n+=`
`,n+=ts(e),n+=`
`,n+=we(),n+=`
`,n+=ns(e),n+=`
`,n+=we(),n=n.replaceAll("%SAMPLESIZE%",String(e.sampleTotalLength)),n=n.replaceAll("%FINEPROGRESSLEN%",String(e.fineProgressLength)),n=n.replaceAll("%LARGEBUFFSIZE%",String(e.maxLargeBufferInstance*4096)),n=n.replaceAll("%MAXLARGEBUFFERINSTANCES%",String(e.maxLargeBufferInstance)),n=n.replaceAll("%MAXWORDINSTANCES%",String(e.maxWordInstance)),n=n.replaceAll("%MAXENVDINSTANCES%",String(e.maxEnvdInstance)),n}function tn(e){const t=Ao(e),a=Lo(),n=t.split("$"),c=n.shift().replace(/\r/g,"").replace(/\n/g,"").replace(/ /g,"");for(const u of c.split(",")){a.externalSampleLength.push(u);const f=parseInt(u,10);a.externalSampleLengthInt.push(f),a.externalSampleTotalLength+=f}const i=[];for(let u=0;u<n.length;u++){const m=n[u].replace(/\r/g,"").replace(/\n/g,"").split("#"),p=m[0].replace(/ /g,"").split(",");let y=m[1].split(";");y=y.filter(S=>S.length>0),i.push({header:p,statements:y})}return rs(a,i,(u,f)=>{const m=f.substring(0,2),h=f.indexOf("(")+1,p=f.indexOf(")"),y=f.substring(h,p).replace(/ /g,"").split(",");return es(u,f,m,y)})}const as="modulepreload",os=function(e){return"/"+e},Pn={},ss=function(t,a,n){let o=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),u=i?.nonce||i?.getAttribute("nonce");o=Promise.allSettled(a.map(f=>{if(f=os(f),f in Pn)return;Pn[f]=!0;const m=f.endsWith(".css"),h=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${h}`))return;const p=document.createElement("link");if(p.rel=m?"stylesheet":as,m||(p.as="script"),p.crossOrigin="",p.href=f,u&&p.setAttribute("nonce",u),document.head.appendChild(p),m)return new Promise((y,S)=>{p.addEventListener("load",y),p.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${f}`)))})}))}function c(i){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=i,window.dispatchEvent(u),!u.defaultPrevented)throw i}return o.then(i=>{for(const u of i||[])u.status==="rejected"&&c(u.reason);return t().catch(c)})};async function ls(e={}){var t,a=e,n=typeof window=="object",o=typeof WorkerGlobalScope<"u",c=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(c){const{createRequire:r}=await ss(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var i=r(import.meta.url)}var u=[],f="./this.program",m=(r,l)=>{throw l},h=import.meta.url,p="";function y(r){return a.locateFile?a.locateFile(r,p):p+r}var S,w;if(c){var E=i("fs");h.startsWith("file:")&&(p=i("path").dirname(i("url").fileURLToPath(h))+"/"),w=r=>{r=M(r)?new URL(r):r;var l=E.readFileSync(r);return l},S=async(r,l=!0)=>{r=M(r)?new URL(r):r;var d=E.readFileSync(r,l?void 0:"utf8");return d},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),m=(r,l)=>{throw process.exitCode=r,l}}else if(n||o){try{p=new URL(".",h).href}catch{}o&&(w=r=>{var l=new XMLHttpRequest;return l.open("GET",r,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),S=async r=>{if(M(r))return new Promise((d,v)=>{var g=new XMLHttpRequest;g.open("GET",r,!0),g.responseType="arraybuffer",g.onload=()=>{if(g.status==200||g.status==0&&g.response){d(g.response);return}v(g.status)},g.onerror=v,g.send(null)});var l=await fetch(r,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}var L=console.log.bind(console),R=console.error.bind(console),A,x=!1,O,M=r=>r.startsWith("file://"),z,C,$,B,F,Y,q,G,j,me=!1;function Le(){var r=$.buffer;B=new Int8Array(r),Y=new Int16Array(r),F=new Uint8Array(r),q=new Int32Array(r),G=new Uint32Array(r),j=new BigInt64Array(r),new BigUint64Array(r)}function Be(){if(a.preRun)for(typeof a.preRun=="function"&&(a.preRun=[a.preRun]);a.preRun.length;)ve(a.preRun.shift());ht(tt)}function Te(){me=!0,!a.noFSInit&&!s.initialized&&s.init(),_t.__wasm_call_ctors(),s.ignorePermissions=!1}function Pe(){Ln(),s.quit()}function $e(){if(a.postRun)for(typeof a.postRun=="function"&&(a.postRun=[a.postRun]);a.postRun.length;)et(a.postRun.shift());ht(Pt)}var de=0,Re=null;function T(r){de++,a.monitorRunDependencies?.(de)}function Z(r){if(de--,a.monitorRunDependencies?.(de),de==0&&Re){var l=Re;Re=null,l()}}function fe(r){a.onAbort?.(r),r="Aborted("+r+")",R(r),x=!0,r+=". Build with -sASSERTIONS for more info.";var l=new WebAssembly.RuntimeError(r);throw C?.(l),l}var Ue;function he(){return a.locateFile?y("vasm-m68k.wasm"):new URL("/assets/vasm-m68k-C1oaWw60.wasm",import.meta.url).href}function Ct(r){if(r==Ue&&A)return new Uint8Array(A);if(w)return w(r);throw"both async and sync fetching of the wasm failed"}async function Je(r){if(!A)try{var l=await S(r);return new Uint8Array(l)}catch{}return Ct(r)}async function Vt(r,l){try{var d=await Je(r),v=await WebAssembly.instantiate(d,l);return v}catch(g){R(`failed to asynchronously prepare wasm: ${g}`),fe(g)}}async function Qe(r,l,d){if(!r&&!M(l)&&!c)try{var v=fetch(l,{credentials:"same-origin"}),g=await WebAssembly.instantiateStreaming(v,d);return g}catch(b){R(`wasm streaming compile failed: ${b}`),R("falling back to ArrayBuffer instantiation")}return Vt(l,d)}function rn(){return{env:In,wasi_snapshot_preview1:In}}async function Ge(){function r(b,_){return _t=b.exports,$=_t.memory,Le(),zr(_t),Z(),_t}T();function l(b){return r(b.instance)}var d=rn();if(a.instantiateWasm)return new Promise((b,_)=>{a.instantiateWasm(d,(k,P)=>{b(r(k))})});Ue??=he();var v=await Qe(A,Ue,d),g=l(v);return g}class Tt{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var ht=r=>{for(;r.length>0;)r.shift()(a)},Pt=[],et=r=>Pt.push(r),tt=[],ve=r=>tt.push(r),Mt=!1,xe=()=>{var r=q[+I.varargs>>2];return I.varargs+=4,r},Ie=xe,ne={isAbs:r=>r.charAt(0)==="/",splitPath:r=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(r).slice(1)},normalizeArray:(r,l)=>{for(var d=0,v=r.length-1;v>=0;v--){var g=r[v];g==="."?r.splice(v,1):g===".."?(r.splice(v,1),d++):d&&(r.splice(v,1),d--)}if(l)for(;d;d--)r.unshift("..");return r},normalize:r=>{var l=ne.isAbs(r),d=r.slice(-1)==="/";return r=ne.normalizeArray(r.split("/").filter(v=>!!v),!l).join("/"),!r&&!l&&(r="."),r&&d&&(r+="/"),(l?"/":"")+r},dirname:r=>{var l=ne.splitPath(r),d=l[0],v=l[1];return!d&&!v?".":(v&&(v=v.slice(0,-1)),d+v)},basename:r=>r&&r.match(/([^\/]+|\/)\/*$/)[1],join:(...r)=>ne.normalize(r.join("/")),join2:(r,l)=>ne.normalize(r+"/"+l)},an=()=>{if(c){var r=i("crypto");return l=>r.randomFillSync(l)}return l=>crypto.getRandomValues(l)},Oe=r=>{(Oe=an())(r)},Me={resolve:(...r)=>{for(var l="",d=!1,v=r.length-1;v>=-1&&!d;v--){var g=v>=0?r[v]:s.cwd();if(typeof g!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!g)return"";l=g+"/"+l,d=ne.isAbs(g)}return l=ne.normalizeArray(l.split("/").filter(b=>!!b),!d).join("/"),(d?"/":"")+l||"."},relative:(r,l)=>{r=Me.resolve(r).slice(1),l=Me.resolve(l).slice(1);function d(X){for(var ae=0;ae<X.length&&X[ae]==="";ae++);for(var se=X.length-1;se>=0&&X[se]==="";se--);return ae>se?[]:X.slice(ae,se-ae+1)}for(var v=d(r.split("/")),g=d(l.split("/")),b=Math.min(v.length,g.length),_=b,k=0;k<b;k++)if(v[k]!==g[k]){_=k;break}for(var P=[],k=_;k<v.length;k++)P.push("..");return P=P.concat(g.slice(_)),P.join("/")}},nt=typeof TextDecoder<"u"?new TextDecoder:void 0,rt=(r,l,d,v)=>{for(var g=l+d;r[l]&&!(l>=g);)++l;return l},De=(r,l=0,d,v)=>{var g=rt(r,l,d);if(g-l>16&&r.buffer&&nt)return nt.decode(r.subarray(l,g));for(var b="";l<g;){var _=r[l++];if(!(_&128)){b+=String.fromCharCode(_);continue}var k=r[l++]&63;if((_&224)==192){b+=String.fromCharCode((_&31)<<6|k);continue}var P=r[l++]&63;if((_&240)==224?_=(_&15)<<12|k<<6|P:_=(_&7)<<18|k<<12|P<<6|r[l++]&63,_<65536)b+=String.fromCharCode(_);else{var X=_-65536;b+=String.fromCharCode(55296|X>>10,56320|X&1023)}}return b},Ne=[],at=r=>{for(var l=0,d=0;d<r.length;++d){var v=r.charCodeAt(d);v<=127?l++:v<=2047?l+=2:v>=55296&&v<=57343?(l+=4,++d):l+=3}return l},vt=(r,l,d,v)=>{if(!(v>0))return 0;for(var g=d,b=d+v-1,_=0;_<r.length;++_){var k=r.codePointAt(_);if(k<=127){if(d>=b)break;l[d++]=k}else if(k<=2047){if(d+1>=b)break;l[d++]=192|k>>6,l[d++]=128|k&63}else if(k<=65535){if(d+2>=b)break;l[d++]=224|k>>12,l[d++]=128|k>>6&63,l[d++]=128|k&63}else{if(d+3>=b)break;l[d++]=240|k>>18,l[d++]=128|k>>12&63,l[d++]=128|k>>6&63,l[d++]=128|k&63,_++}}return l[d]=0,d-g},ot=(r,l,d)=>{var v=at(r)+1,g=new Array(v),b=vt(r,g,0,g.length);return g.length=b,g},gt=()=>{if(!Ne.length){var r=null;if(c){var l=256,d=Buffer.alloc(l),v=0,g=process.stdin.fd;try{v=E.readSync(g,d,0,l)}catch(b){if(b.toString().includes("EOF"))v=0;else throw b}v>0&&(r=d.slice(0,v).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(r=window.prompt("Input: "),r!==null&&(r+=`
`));if(!r)return null;Ne=ot(r)}return Ne.shift()},Ce={ttys:[],init(){},shutdown(){},register(r,l){Ce.ttys[r]={input:[],output:[],ops:l},s.registerDevice(r,Ce.stream_ops)},stream_ops:{open(r){var l=Ce.ttys[r.node.rdev];if(!l)throw new s.ErrnoError(43);r.tty=l,r.seekable=!1},close(r){r.tty.ops.fsync(r.tty)},fsync(r){r.tty.ops.fsync(r.tty)},read(r,l,d,v,g){if(!r.tty||!r.tty.ops.get_char)throw new s.ErrnoError(60);for(var b=0,_=0;_<v;_++){var k;try{k=r.tty.ops.get_char(r.tty)}catch{throw new s.ErrnoError(29)}if(k===void 0&&b===0)throw new s.ErrnoError(6);if(k==null)break;b++,l[d+_]=k}return b&&(r.node.atime=Date.now()),b},write(r,l,d,v,g){if(!r.tty||!r.tty.ops.put_char)throw new s.ErrnoError(60);try{for(var b=0;b<v;b++)r.tty.ops.put_char(r.tty,l[d+b])}catch{throw new s.ErrnoError(29)}return v&&(r.node.mtime=r.node.ctime=Date.now()),b}},default_tty_ops:{get_char(r){return gt()},put_char(r,l){l===null||l===10?(L(De(r.output)),r.output=[]):l!=0&&r.output.push(l)},fsync(r){r.output?.length>0&&(L(De(r.output)),r.output=[])},ioctl_tcgets(r){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(r,l,d){return 0},ioctl_tiocgwinsz(r){return[24,80]}},default_tty1_ops:{put_char(r,l){l===null||l===10?(R(De(r.output)),r.output=[]):l!=0&&r.output.push(l)},fsync(r){r.output?.length>0&&(R(De(r.output)),r.output=[])}}},ze=r=>{fe()},H={ops_table:null,mount(r){return H.createNode(null,"/",16895,0)},createNode(r,l,d,v){if(s.isBlkdev(d)||s.isFIFO(d))throw new s.ErrnoError(63);H.ops_table||={dir:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr,lookup:H.node_ops.lookup,mknod:H.node_ops.mknod,rename:H.node_ops.rename,unlink:H.node_ops.unlink,rmdir:H.node_ops.rmdir,readdir:H.node_ops.readdir,symlink:H.node_ops.symlink},stream:{llseek:H.stream_ops.llseek}},file:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr},stream:{llseek:H.stream_ops.llseek,read:H.stream_ops.read,write:H.stream_ops.write,mmap:H.stream_ops.mmap,msync:H.stream_ops.msync}},link:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr,readlink:H.node_ops.readlink},stream:{}},chrdev:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr},stream:s.chrdev_stream_ops}};var g=s.createNode(r,l,d,v);return s.isDir(g.mode)?(g.node_ops=H.ops_table.dir.node,g.stream_ops=H.ops_table.dir.stream,g.contents={}):s.isFile(g.mode)?(g.node_ops=H.ops_table.file.node,g.stream_ops=H.ops_table.file.stream,g.usedBytes=0,g.contents=null):s.isLink(g.mode)?(g.node_ops=H.ops_table.link.node,g.stream_ops=H.ops_table.link.stream):s.isChrdev(g.mode)&&(g.node_ops=H.ops_table.chrdev.node,g.stream_ops=H.ops_table.chrdev.stream),g.atime=g.mtime=g.ctime=Date.now(),r&&(r.contents[l]=g,r.atime=r.mtime=r.ctime=g.atime),g},getFileDataAsTypedArray(r){return r.contents?r.contents.subarray?r.contents.subarray(0,r.usedBytes):new Uint8Array(r.contents):new Uint8Array(0)},expandFileStorage(r,l){var d=r.contents?r.contents.length:0;if(!(d>=l)){var v=1024*1024;l=Math.max(l,d*(d<v?2:1.125)>>>0),d!=0&&(l=Math.max(l,256));var g=r.contents;r.contents=new Uint8Array(l),r.usedBytes>0&&r.contents.set(g.subarray(0,r.usedBytes),0)}},resizeFileStorage(r,l){if(r.usedBytes!=l)if(l==0)r.contents=null,r.usedBytes=0;else{var d=r.contents;r.contents=new Uint8Array(l),d&&r.contents.set(d.subarray(0,Math.min(l,r.usedBytes))),r.usedBytes=l}},node_ops:{getattr(r){var l={};return l.dev=s.isChrdev(r.mode)?r.id:1,l.ino=r.id,l.mode=r.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=r.rdev,s.isDir(r.mode)?l.size=4096:s.isFile(r.mode)?l.size=r.usedBytes:s.isLink(r.mode)?l.size=r.link.length:l.size=0,l.atime=new Date(r.atime),l.mtime=new Date(r.mtime),l.ctime=new Date(r.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(r,l){for(const d of["mode","atime","mtime","ctime"])l[d]!=null&&(r[d]=l[d]);l.size!==void 0&&H.resizeFileStorage(r,l.size)},lookup(r,l){throw H.doesNotExistError||(H.doesNotExistError=new s.ErrnoError(44),H.doesNotExistError.stack="<generic error, no stack>"),H.doesNotExistError},mknod(r,l,d,v){return H.createNode(r,l,d,v)},rename(r,l,d){var v;try{v=s.lookupNode(l,d)}catch{}if(v){if(s.isDir(r.mode))for(var g in v.contents)throw new s.ErrnoError(55);s.hashRemoveNode(v)}delete r.parent.contents[r.name],l.contents[d]=r,r.name=d,l.ctime=l.mtime=r.parent.ctime=r.parent.mtime=Date.now()},unlink(r,l){delete r.contents[l],r.ctime=r.mtime=Date.now()},rmdir(r,l){var d=s.lookupNode(r,l);for(var v in d.contents)throw new s.ErrnoError(55);delete r.contents[l],r.ctime=r.mtime=Date.now()},readdir(r){return[".","..",...Object.keys(r.contents)]},symlink(r,l,d){var v=H.createNode(r,l,41471,0);return v.link=d,v},readlink(r){if(!s.isLink(r.mode))throw new s.ErrnoError(28);return r.link}},stream_ops:{read(r,l,d,v,g){var b=r.node.contents;if(g>=r.node.usedBytes)return 0;var _=Math.min(r.node.usedBytes-g,v);if(_>8&&b.subarray)l.set(b.subarray(g,g+_),d);else for(var k=0;k<_;k++)l[d+k]=b[g+k];return _},write(r,l,d,v,g,b){if(l.buffer===B.buffer&&(b=!1),!v)return 0;var _=r.node;if(_.mtime=_.ctime=Date.now(),l.subarray&&(!_.contents||_.contents.subarray)){if(b)return _.contents=l.subarray(d,d+v),_.usedBytes=v,v;if(_.usedBytes===0&&g===0)return _.contents=l.slice(d,d+v),_.usedBytes=v,v;if(g+v<=_.usedBytes)return _.contents.set(l.subarray(d,d+v),g),v}if(H.expandFileStorage(_,g+v),_.contents.subarray&&l.subarray)_.contents.set(l.subarray(d,d+v),g);else for(var k=0;k<v;k++)_.contents[g+k]=l[d+k];return _.usedBytes=Math.max(_.usedBytes,g+v),v},llseek(r,l,d){var v=l;if(d===1?v+=r.position:d===2&&s.isFile(r.node.mode)&&(v+=r.node.usedBytes),v<0)throw new s.ErrnoError(28);return v},mmap(r,l,d,v,g){if(!s.isFile(r.node.mode))throw new s.ErrnoError(43);var b,_,k=r.node.contents;if(!(g&2)&&k&&k.buffer===B.buffer)_=!1,b=k.byteOffset;else{if(_=!0,b=ze(),!b)throw new s.ErrnoError(48);k&&((d>0||d+l<k.length)&&(k.subarray?k=k.subarray(d,d+l):k=Array.prototype.slice.call(k,d,d+l)),B.set(k,b))}return{ptr:b,allocated:_}},msync(r,l,d,v,g){return H.stream_ops.write(r,l,0,v,d,!1),0}}},Ke=async r=>{var l=await S(r);return new Uint8Array(l)},wt=(...r)=>s.createDataFile(...r),bt=[],yt=(r,l,d,v)=>{typeof Browser<"u"&&Browser.init();var g=!1;return bt.forEach(b=>{g||b.canHandle(l)&&(b.handle(r,l,d,v),g=!0)}),g},Et=(r,l,d,v,g,b,_,k,P,X)=>{var ae=l?Me.resolve(ne.join2(r,l)):r;function se(ee){function U(J){X?.(),k||wt(r,l,J,v,g,P),b?.(),Z()}yt(ee,ae,U,()=>{_?.(),Z()})||U(ee)}T(),typeof d=="string"?Ke(d).then(se,_):se(d)},st=r=>{var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},d=l[r];if(typeof d>"u")throw new Error(`Unknown file open mode: ${r}`);return d},lt=(r,l)=>{var d=0;return r&&(d|=365),l&&(d|=146),d},s={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(r){this.errno=r}},FSStream:class{shared={};get object(){return this.node}set object(r){this.node=r}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(r){this.shared.flags=r}get position(){return this.shared.position}set position(r){this.shared.position=r}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(r,l,d,v){r||(r=this),this.parent=r,this.mount=r.mount,this.id=s.nextInode++,this.name=l,this.mode=d,this.rdev=v,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(r){r?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(r){r?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return s.isDir(this.mode)}get isDevice(){return s.isChrdev(this.mode)}},lookupPath(r,l={}){if(!r)throw new s.ErrnoError(44);l.follow_mount??=!0,ne.isAbs(r)||(r=s.cwd()+"/"+r);e:for(var d=0;d<40;d++){for(var v=r.split("/").filter(X=>!!X),g=s.root,b="/",_=0;_<v.length;_++){var k=_===v.length-1;if(k&&l.parent)break;if(v[_]!=="."){if(v[_]===".."){if(b=ne.dirname(b),s.isRoot(g)){r=b+"/"+v.slice(_+1).join("/"),d--;continue e}else g=g.parent;continue}b=ne.join2(b,v[_]);try{g=s.lookupNode(g,v[_])}catch(X){if(X?.errno===44&&k&&l.noent_okay)return{path:b};throw X}if(s.isMountpoint(g)&&(!k||l.follow_mount)&&(g=g.mounted.root),s.isLink(g.mode)&&(!k||l.follow)){if(!g.node_ops.readlink)throw new s.ErrnoError(52);var P=g.node_ops.readlink(g);ne.isAbs(P)||(P=ne.dirname(b)+"/"+P),r=P+"/"+v.slice(_+1).join("/");continue e}}}return{path:b,node:g}}throw new s.ErrnoError(32)},getPath(r){for(var l;;){if(s.isRoot(r)){var d=r.mount.mountpoint;return l?d[d.length-1]!=="/"?`${d}/${l}`:d+l:d}l=l?`${r.name}/${l}`:r.name,r=r.parent}},hashName(r,l){for(var d=0,v=0;v<l.length;v++)d=(d<<5)-d+l.charCodeAt(v)|0;return(r+d>>>0)%s.nameTable.length},hashAddNode(r){var l=s.hashName(r.parent.id,r.name);r.name_next=s.nameTable[l],s.nameTable[l]=r},hashRemoveNode(r){var l=s.hashName(r.parent.id,r.name);if(s.nameTable[l]===r)s.nameTable[l]=r.name_next;else for(var d=s.nameTable[l];d;){if(d.name_next===r){d.name_next=r.name_next;break}d=d.name_next}},lookupNode(r,l){var d=s.mayLookup(r);if(d)throw new s.ErrnoError(d);for(var v=s.hashName(r.id,l),g=s.nameTable[v];g;g=g.name_next){var b=g.name;if(g.parent.id===r.id&&b===l)return g}return s.lookup(r,l)},createNode(r,l,d,v){var g=new s.FSNode(r,l,d,v);return s.hashAddNode(g),g},destroyNode(r){s.hashRemoveNode(r)},isRoot(r){return r===r.parent},isMountpoint(r){return!!r.mounted},isFile(r){return(r&61440)===32768},isDir(r){return(r&61440)===16384},isLink(r){return(r&61440)===40960},isChrdev(r){return(r&61440)===8192},isBlkdev(r){return(r&61440)===24576},isFIFO(r){return(r&61440)===4096},isSocket(r){return(r&49152)===49152},flagsToPermissionString(r){var l=["r","w","rw"][r&3];return r&512&&(l+="w"),l},nodePermissions(r,l){return s.ignorePermissions?0:l.includes("r")&&!(r.mode&292)||l.includes("w")&&!(r.mode&146)||l.includes("x")&&!(r.mode&73)?2:0},mayLookup(r){if(!s.isDir(r.mode))return 54;var l=s.nodePermissions(r,"x");return l||(r.node_ops.lookup?0:2)},mayCreate(r,l){if(!s.isDir(r.mode))return 54;try{var d=s.lookupNode(r,l);return 20}catch{}return s.nodePermissions(r,"wx")},mayDelete(r,l,d){var v;try{v=s.lookupNode(r,l)}catch(b){return b.errno}var g=s.nodePermissions(r,"wx");if(g)return g;if(d){if(!s.isDir(v.mode))return 54;if(s.isRoot(v)||s.getPath(v)===s.cwd())return 10}else if(s.isDir(v.mode))return 31;return 0},mayOpen(r,l){return r?s.isLink(r.mode)?32:s.isDir(r.mode)&&(s.flagsToPermissionString(l)!=="r"||l&576)?31:s.nodePermissions(r,s.flagsToPermissionString(l)):44},checkOpExists(r,l){if(!r)throw new s.ErrnoError(l);return r},MAX_OPEN_FDS:4096,nextfd(){for(var r=0;r<=s.MAX_OPEN_FDS;r++)if(!s.streams[r])return r;throw new s.ErrnoError(33)},getStreamChecked(r){var l=s.getStream(r);if(!l)throw new s.ErrnoError(8);return l},getStream:r=>s.streams[r],createStream(r,l=-1){return r=Object.assign(new s.FSStream,r),l==-1&&(l=s.nextfd()),r.fd=l,s.streams[l]=r,r},closeStream(r){s.streams[r]=null},dupStream(r,l=-1){var d=s.createStream(r,l);return d.stream_ops?.dup?.(d),d},doSetAttr(r,l,d){var v=r?.stream_ops.setattr,g=v?r:l;v??=l.node_ops.setattr,s.checkOpExists(v,63),v(g,d)},chrdev_stream_ops:{open(r){var l=s.getDevice(r.node.rdev);r.stream_ops=l.stream_ops,r.stream_ops.open?.(r)},llseek(){throw new s.ErrnoError(70)}},major:r=>r>>8,minor:r=>r&255,makedev:(r,l)=>r<<8|l,registerDevice(r,l){s.devices[r]={stream_ops:l}},getDevice:r=>s.devices[r],getMounts(r){for(var l=[],d=[r];d.length;){var v=d.pop();l.push(v),d.push(...v.mounts)}return l},syncfs(r,l){typeof r=="function"&&(l=r,r=!1),s.syncFSRequests++,s.syncFSRequests>1&&R(`warning: ${s.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var d=s.getMounts(s.root.mount),v=0;function g(_){return s.syncFSRequests--,l(_)}function b(_){if(_)return b.errored?void 0:(b.errored=!0,g(_));++v>=d.length&&g(null)}d.forEach(_=>{if(!_.type.syncfs)return b(null);_.type.syncfs(_,r,b)})},mount(r,l,d){var v=d==="/",g=!d,b;if(v&&s.root)throw new s.ErrnoError(10);if(!v&&!g){var _=s.lookupPath(d,{follow_mount:!1});if(d=_.path,b=_.node,s.isMountpoint(b))throw new s.ErrnoError(10);if(!s.isDir(b.mode))throw new s.ErrnoError(54)}var k={type:r,opts:l,mountpoint:d,mounts:[]},P=r.mount(k);return P.mount=k,k.root=P,v?s.root=P:b&&(b.mounted=k,b.mount&&b.mount.mounts.push(k)),P},unmount(r){var l=s.lookupPath(r,{follow_mount:!1});if(!s.isMountpoint(l.node))throw new s.ErrnoError(28);var d=l.node,v=d.mounted,g=s.getMounts(v);Object.keys(s.nameTable).forEach(_=>{for(var k=s.nameTable[_];k;){var P=k.name_next;g.includes(k.mount)&&s.destroyNode(k),k=P}}),d.mounted=null;var b=d.mount.mounts.indexOf(v);d.mount.mounts.splice(b,1)},lookup(r,l){return r.node_ops.lookup(r,l)},mknod(r,l,d){var v=s.lookupPath(r,{parent:!0}),g=v.node,b=ne.basename(r);if(!b)throw new s.ErrnoError(28);if(b==="."||b==="..")throw new s.ErrnoError(20);var _=s.mayCreate(g,b);if(_)throw new s.ErrnoError(_);if(!g.node_ops.mknod)throw new s.ErrnoError(63);return g.node_ops.mknod(g,b,l,d)},statfs(r){return s.statfsNode(s.lookupPath(r,{follow:!0}).node)},statfsStream(r){return s.statfsNode(r.node)},statfsNode(r){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:s.nextInode,ffree:s.nextInode-1,fsid:42,flags:2,namelen:255};return r.node_ops.statfs&&Object.assign(l,r.node_ops.statfs(r.mount.opts.root)),l},create(r,l=438){return l&=4095,l|=32768,s.mknod(r,l,0)},mkdir(r,l=511){return l&=1023,l|=16384,s.mknod(r,l,0)},mkdirTree(r,l){var d=r.split("/"),v="";for(var g of d)if(g){(v||ne.isAbs(r))&&(v+="/"),v+=g;try{s.mkdir(v,l)}catch(b){if(b.errno!=20)throw b}}},mkdev(r,l,d){return typeof d>"u"&&(d=l,l=438),l|=8192,s.mknod(r,l,d)},symlink(r,l){if(!Me.resolve(r))throw new s.ErrnoError(44);var d=s.lookupPath(l,{parent:!0}),v=d.node;if(!v)throw new s.ErrnoError(44);var g=ne.basename(l),b=s.mayCreate(v,g);if(b)throw new s.ErrnoError(b);if(!v.node_ops.symlink)throw new s.ErrnoError(63);return v.node_ops.symlink(v,g,r)},rename(r,l){var d=ne.dirname(r),v=ne.dirname(l),g=ne.basename(r),b=ne.basename(l),_,k,P;if(_=s.lookupPath(r,{parent:!0}),k=_.node,_=s.lookupPath(l,{parent:!0}),P=_.node,!k||!P)throw new s.ErrnoError(44);if(k.mount!==P.mount)throw new s.ErrnoError(75);var X=s.lookupNode(k,g),ae=Me.relative(r,v);if(ae.charAt(0)!==".")throw new s.ErrnoError(28);if(ae=Me.relative(l,d),ae.charAt(0)!==".")throw new s.ErrnoError(55);var se;try{se=s.lookupNode(P,b)}catch{}if(X!==se){var ee=s.isDir(X.mode),U=s.mayDelete(k,g,ee);if(U)throw new s.ErrnoError(U);if(U=se?s.mayDelete(P,b,ee):s.mayCreate(P,b),U)throw new s.ErrnoError(U);if(!k.node_ops.rename)throw new s.ErrnoError(63);if(s.isMountpoint(X)||se&&s.isMountpoint(se))throw new s.ErrnoError(10);if(P!==k&&(U=s.nodePermissions(k,"w"),U))throw new s.ErrnoError(U);s.hashRemoveNode(X);try{k.node_ops.rename(X,P,b),X.parent=P}catch(J){throw J}finally{s.hashAddNode(X)}}},rmdir(r){var l=s.lookupPath(r,{parent:!0}),d=l.node,v=ne.basename(r),g=s.lookupNode(d,v),b=s.mayDelete(d,v,!0);if(b)throw new s.ErrnoError(b);if(!d.node_ops.rmdir)throw new s.ErrnoError(63);if(s.isMountpoint(g))throw new s.ErrnoError(10);d.node_ops.rmdir(d,v),s.destroyNode(g)},readdir(r){var l=s.lookupPath(r,{follow:!0}),d=l.node,v=s.checkOpExists(d.node_ops.readdir,54);return v(d)},unlink(r){var l=s.lookupPath(r,{parent:!0}),d=l.node;if(!d)throw new s.ErrnoError(44);var v=ne.basename(r),g=s.lookupNode(d,v),b=s.mayDelete(d,v,!1);if(b)throw new s.ErrnoError(b);if(!d.node_ops.unlink)throw new s.ErrnoError(63);if(s.isMountpoint(g))throw new s.ErrnoError(10);d.node_ops.unlink(d,v),s.destroyNode(g)},readlink(r){var l=s.lookupPath(r),d=l.node;if(!d)throw new s.ErrnoError(44);if(!d.node_ops.readlink)throw new s.ErrnoError(28);return d.node_ops.readlink(d)},stat(r,l){var d=s.lookupPath(r,{follow:!l}),v=d.node,g=s.checkOpExists(v.node_ops.getattr,63);return g(v)},fstat(r){var l=s.getStreamChecked(r),d=l.node,v=l.stream_ops.getattr,g=v?l:d;return v??=d.node_ops.getattr,s.checkOpExists(v,63),v(g)},lstat(r){return s.stat(r,!0)},doChmod(r,l,d,v){s.doSetAttr(r,l,{mode:d&4095|l.mode&-4096,ctime:Date.now(),dontFollow:v})},chmod(r,l,d){var v;if(typeof r=="string"){var g=s.lookupPath(r,{follow:!d});v=g.node}else v=r;s.doChmod(null,v,l,d)},lchmod(r,l){s.chmod(r,l,!0)},fchmod(r,l){var d=s.getStreamChecked(r);s.doChmod(d,d.node,l,!1)},doChown(r,l,d){s.doSetAttr(r,l,{timestamp:Date.now(),dontFollow:d})},chown(r,l,d,v){var g;if(typeof r=="string"){var b=s.lookupPath(r,{follow:!v});g=b.node}else g=r;s.doChown(null,g,v)},lchown(r,l,d){s.chown(r,l,d,!0)},fchown(r,l,d){var v=s.getStreamChecked(r);s.doChown(v,v.node,!1)},doTruncate(r,l,d){if(s.isDir(l.mode))throw new s.ErrnoError(31);if(!s.isFile(l.mode))throw new s.ErrnoError(28);var v=s.nodePermissions(l,"w");if(v)throw new s.ErrnoError(v);s.doSetAttr(r,l,{size:d,timestamp:Date.now()})},truncate(r,l){if(l<0)throw new s.ErrnoError(28);var d;if(typeof r=="string"){var v=s.lookupPath(r,{follow:!0});d=v.node}else d=r;s.doTruncate(null,d,l)},ftruncate(r,l){var d=s.getStreamChecked(r);if(l<0||!(d.flags&2097155))throw new s.ErrnoError(28);s.doTruncate(d,d.node,l)},utime(r,l,d){var v=s.lookupPath(r,{follow:!0}),g=v.node,b=s.checkOpExists(g.node_ops.setattr,63);b(g,{atime:l,mtime:d})},open(r,l,d=438){if(r==="")throw new s.ErrnoError(44);l=typeof l=="string"?st(l):l,l&64?d=d&4095|32768:d=0;var v,g;if(typeof r=="object")v=r;else{g=r.endsWith("/");var b=s.lookupPath(r,{follow:!(l&131072),noent_okay:!0});v=b.node,r=b.path}var _=!1;if(l&64)if(v){if(l&128)throw new s.ErrnoError(20)}else{if(g)throw new s.ErrnoError(31);v=s.mknod(r,d|511,0),_=!0}if(!v)throw new s.ErrnoError(44);if(s.isChrdev(v.mode)&&(l&=-513),l&65536&&!s.isDir(v.mode))throw new s.ErrnoError(54);if(!_){var k=s.mayOpen(v,l);if(k)throw new s.ErrnoError(k)}l&512&&!_&&s.truncate(v,0),l&=-131713;var P=s.createStream({node:v,path:s.getPath(v),flags:l,seekable:!0,position:0,stream_ops:v.stream_ops,ungotten:[],error:!1});return P.stream_ops.open&&P.stream_ops.open(P),_&&s.chmod(v,d&511),a.logReadFiles&&!(l&1)&&(r in s.readFiles||(s.readFiles[r]=1)),P},close(r){if(s.isClosed(r))throw new s.ErrnoError(8);r.getdents&&(r.getdents=null);try{r.stream_ops.close&&r.stream_ops.close(r)}catch(l){throw l}finally{s.closeStream(r.fd)}r.fd=null},isClosed(r){return r.fd===null},llseek(r,l,d){if(s.isClosed(r))throw new s.ErrnoError(8);if(!r.seekable||!r.stream_ops.llseek)throw new s.ErrnoError(70);if(d!=0&&d!=1&&d!=2)throw new s.ErrnoError(28);return r.position=r.stream_ops.llseek(r,l,d),r.ungotten=[],r.position},read(r,l,d,v,g){if(v<0||g<0)throw new s.ErrnoError(28);if(s.isClosed(r))throw new s.ErrnoError(8);if((r.flags&2097155)===1)throw new s.ErrnoError(8);if(s.isDir(r.node.mode))throw new s.ErrnoError(31);if(!r.stream_ops.read)throw new s.ErrnoError(28);var b=typeof g<"u";if(!b)g=r.position;else if(!r.seekable)throw new s.ErrnoError(70);var _=r.stream_ops.read(r,l,d,v,g);return b||(r.position+=_),_},write(r,l,d,v,g,b){if(v<0||g<0)throw new s.ErrnoError(28);if(s.isClosed(r))throw new s.ErrnoError(8);if(!(r.flags&2097155))throw new s.ErrnoError(8);if(s.isDir(r.node.mode))throw new s.ErrnoError(31);if(!r.stream_ops.write)throw new s.ErrnoError(28);r.seekable&&r.flags&1024&&s.llseek(r,0,2);var _=typeof g<"u";if(!_)g=r.position;else if(!r.seekable)throw new s.ErrnoError(70);var k=r.stream_ops.write(r,l,d,v,g,b);return _||(r.position+=k),k},mmap(r,l,d,v,g){if(v&2&&!(g&2)&&(r.flags&2097155)!==2)throw new s.ErrnoError(2);if((r.flags&2097155)===1)throw new s.ErrnoError(2);if(!r.stream_ops.mmap)throw new s.ErrnoError(43);if(!l)throw new s.ErrnoError(28);return r.stream_ops.mmap(r,l,d,v,g)},msync(r,l,d,v,g){return r.stream_ops.msync?r.stream_ops.msync(r,l,d,v,g):0},ioctl(r,l,d){if(!r.stream_ops.ioctl)throw new s.ErrnoError(59);return r.stream_ops.ioctl(r,l,d)},readFile(r,l={}){if(l.flags=l.flags||0,l.encoding=l.encoding||"binary",l.encoding!=="utf8"&&l.encoding!=="binary")throw new Error(`Invalid encoding type "${l.encoding}"`);var d=s.open(r,l.flags),v=s.stat(r),g=v.size,b=new Uint8Array(g);return s.read(d,b,0,g,0),l.encoding==="utf8"&&(b=De(b)),s.close(d),b},writeFile(r,l,d={}){d.flags=d.flags||577;var v=s.open(r,d.flags,d.mode);if(typeof l=="string"&&(l=new Uint8Array(ot(l))),ArrayBuffer.isView(l))s.write(v,l,0,l.byteLength,void 0,d.canOwn);else throw new Error("Unsupported data type");s.close(v)},cwd:()=>s.currentPath,chdir(r){var l=s.lookupPath(r,{follow:!0});if(l.node===null)throw new s.ErrnoError(44);if(!s.isDir(l.node.mode))throw new s.ErrnoError(54);var d=s.nodePermissions(l.node,"x");if(d)throw new s.ErrnoError(d);s.currentPath=l.path},createDefaultDirectories(){s.mkdir("/tmp"),s.mkdir("/home"),s.mkdir("/home/web_user")},createDefaultDevices(){s.mkdir("/dev"),s.registerDevice(s.makedev(1,3),{read:()=>0,write:(v,g,b,_,k)=>_,llseek:()=>0}),s.mkdev("/dev/null",s.makedev(1,3)),Ce.register(s.makedev(5,0),Ce.default_tty_ops),Ce.register(s.makedev(6,0),Ce.default_tty1_ops),s.mkdev("/dev/tty",s.makedev(5,0)),s.mkdev("/dev/tty1",s.makedev(6,0));var r=new Uint8Array(1024),l=0,d=()=>(l===0&&(Oe(r),l=r.byteLength),r[--l]);s.createDevice("/dev","random",d),s.createDevice("/dev","urandom",d),s.mkdir("/dev/shm"),s.mkdir("/dev/shm/tmp")},createSpecialDirectories(){s.mkdir("/proc");var r=s.mkdir("/proc/self");s.mkdir("/proc/self/fd"),s.mount({mount(){var l=s.createNode(r,"fd",16895,73);return l.stream_ops={llseek:H.stream_ops.llseek},l.node_ops={lookup(d,v){var g=+v,b=s.getStreamChecked(g),_={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>b.path},id:g+1};return _.parent=_,_},readdir(){return Array.from(s.streams.entries()).filter(([d,v])=>v).map(([d,v])=>d.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(r,l,d){r?s.createDevice("/dev","stdin",r):s.symlink("/dev/tty","/dev/stdin"),l?s.createDevice("/dev","stdout",null,l):s.symlink("/dev/tty","/dev/stdout"),d?s.createDevice("/dev","stderr",null,d):s.symlink("/dev/tty1","/dev/stderr"),s.open("/dev/stdin",0),s.open("/dev/stdout",1),s.open("/dev/stderr",1)},staticInit(){s.nameTable=new Array(4096),s.mount(H,{},"/"),s.createDefaultDirectories(),s.createDefaultDevices(),s.createSpecialDirectories(),s.filesystems={MEMFS:H}},init(r,l,d){s.initialized=!0,r??=a.stdin,l??=a.stdout,d??=a.stderr,s.createStandardStreams(r,l,d)},quit(){s.initialized=!1,Rn(0);for(var r of s.streams)r&&s.close(r)},findObject(r,l){var d=s.analyzePath(r,l);return d.exists?d.object:null},analyzePath(r,l){try{var d=s.lookupPath(r,{follow:!l});r=d.path}catch{}var v={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var d=s.lookupPath(r,{parent:!0});v.parentExists=!0,v.parentPath=d.path,v.parentObject=d.node,v.name=ne.basename(r),d=s.lookupPath(r,{follow:!l}),v.exists=!0,v.path=d.path,v.object=d.node,v.name=d.node.name,v.isRoot=d.path==="/"}catch(g){v.error=g.errno}return v},createPath(r,l,d,v){r=typeof r=="string"?r:s.getPath(r);for(var g=l.split("/").reverse();g.length;){var b=g.pop();if(b){var _=ne.join2(r,b);try{s.mkdir(_)}catch(k){if(k.errno!=20)throw k}r=_}}return _},createFile(r,l,d,v,g){var b=ne.join2(typeof r=="string"?r:s.getPath(r),l),_=lt(v,g);return s.create(b,_)},createDataFile(r,l,d,v,g,b){var _=l;r&&(r=typeof r=="string"?r:s.getPath(r),_=l?ne.join2(r,l):r);var k=lt(v,g),P=s.create(_,k);if(d){if(typeof d=="string"){for(var X=new Array(d.length),ae=0,se=d.length;ae<se;++ae)X[ae]=d.charCodeAt(ae);d=X}s.chmod(P,k|146);var ee=s.open(P,577);s.write(ee,d,0,d.length,0,b),s.close(ee),s.chmod(P,k)}},createDevice(r,l,d,v){var g=ne.join2(typeof r=="string"?r:s.getPath(r),l),b=lt(!!d,!!v);s.createDevice.major??=64;var _=s.makedev(s.createDevice.major++,0);return s.registerDevice(_,{open(k){k.seekable=!1},close(k){v?.buffer?.length&&v(10)},read(k,P,X,ae,se){for(var ee=0,U=0;U<ae;U++){var J;try{J=d()}catch{throw new s.ErrnoError(29)}if(J===void 0&&ee===0)throw new s.ErrnoError(6);if(J==null)break;ee++,P[X+U]=J}return ee&&(k.node.atime=Date.now()),ee},write(k,P,X,ae,se){for(var ee=0;ee<ae;ee++)try{v(P[X+ee])}catch{throw new s.ErrnoError(29)}return ae&&(k.node.mtime=k.node.ctime=Date.now()),ee}}),s.mkdev(g,b,_)},forceLoadFile(r){if(r.isDevice||r.isFolder||r.link||r.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{r.contents=w(r.url),r.usedBytes=r.contents.length}catch{throw new s.ErrnoError(29)}},createLazyFile(r,l,d,v,g){class b{lengthKnown=!1;chunks=[];get(U){if(!(U>this.length-1||U<0)){var J=U%this.chunkSize,ge=U/this.chunkSize|0;return this.getter(ge)[J]}}setDataGetter(U){this.getter=U}cacheLength(){var U=new XMLHttpRequest;if(U.open("HEAD",d,!1),U.send(null),!(U.status>=200&&U.status<300||U.status===304))throw new Error("Couldn't load "+d+". Status: "+U.status);var J=Number(U.getResponseHeader("Content-length")),ge,Fe=(ge=U.getResponseHeader("Accept-Ranges"))&&ge==="bytes",be=(ge=U.getResponseHeader("Content-Encoding"))&&ge==="gzip",ye=1024*1024;Fe||(ye=J);var Ee=(Ve,it)=>{if(Ve>it)throw new Error("invalid range ("+Ve+", "+it+") or no bytes requested!");if(it>J-1)throw new Error("only "+J+" bytes available! programmer error!");var ce=new XMLHttpRequest;if(ce.open("GET",d,!1),J!==ye&&ce.setRequestHeader("Range","bytes="+Ve+"-"+it),ce.responseType="arraybuffer",ce.overrideMimeType&&ce.overrideMimeType("text/plain; charset=x-user-defined"),ce.send(null),!(ce.status>=200&&ce.status<300||ce.status===304))throw new Error("Couldn't load "+d+". Status: "+ce.status);return ce.response!==void 0?new Uint8Array(ce.response||[]):ot(ce.responseText||"")},kt=this;kt.setDataGetter(Ve=>{var it=Ve*ye,ce=(Ve+1)*ye-1;if(ce=Math.min(ce,J-1),typeof kt.chunks[Ve]>"u"&&(kt.chunks[Ve]=Ee(it,ce)),typeof kt.chunks[Ve]>"u")throw new Error("doXHR failed!");return kt.chunks[Ve]}),(be||!J)&&(ye=J=1,J=this.getter(0).length,ye=J,L("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=J,this._chunkSize=ye,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!o)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var _=new b,k={isDevice:!1,contents:_}}else var k={isDevice:!1,url:d};var P=s.createFile(r,l,k,v,g);k.contents?P.contents=k.contents:k.url&&(P.contents=null,P.url=k.url),Object.defineProperties(P,{usedBytes:{get:function(){return this.contents.length}}});var X={},ae=Object.keys(P.stream_ops);ae.forEach(ee=>{var U=P.stream_ops[ee];X[ee]=(...J)=>(s.forceLoadFile(P),U(...J))});function se(ee,U,J,ge,Fe){var be=ee.node.contents;if(Fe>=be.length)return 0;var ye=Math.min(be.length-Fe,ge);if(be.slice)for(var Ee=0;Ee<ye;Ee++)U[J+Ee]=be[Fe+Ee];else for(var Ee=0;Ee<ye;Ee++)U[J+Ee]=be.get(Fe+Ee);return ye}return X.read=(ee,U,J,ge,Fe)=>(s.forceLoadFile(P),se(ee,U,J,ge,Fe)),X.mmap=(ee,U,J,ge,Fe)=>{s.forceLoadFile(P);var be=ze();if(!be)throw new s.ErrnoError(48);return se(ee,B,be,U,J),{ptr:be,allocated:!0}},P.stream_ops=X,P}},N=(r,l,d)=>r?De(F,r,l):"",I={DEFAULT_POLLMASK:5,calculateAt(r,l,d){if(ne.isAbs(l))return l;var v;if(r===-100)v=s.cwd();else{var g=I.getStreamFromFD(r);v=g.path}if(l.length==0){if(!d)throw new s.ErrnoError(44);return v}return v+"/"+l},writeStat(r,l){q[r>>2]=l.dev,q[r+4>>2]=l.mode,G[r+8>>2]=l.nlink,q[r+12>>2]=l.uid,q[r+16>>2]=l.gid,q[r+20>>2]=l.rdev,j[r+24>>3]=BigInt(l.size),q[r+32>>2]=4096,q[r+36>>2]=l.blocks;var d=l.atime.getTime(),v=l.mtime.getTime(),g=l.ctime.getTime();return j[r+40>>3]=BigInt(Math.floor(d/1e3)),G[r+48>>2]=d%1e3*1e3*1e3,j[r+56>>3]=BigInt(Math.floor(v/1e3)),G[r+64>>2]=v%1e3*1e3*1e3,j[r+72>>3]=BigInt(Math.floor(g/1e3)),G[r+80>>2]=g%1e3*1e3*1e3,j[r+88>>3]=BigInt(l.ino),0},writeStatFs(r,l){q[r+4>>2]=l.bsize,q[r+60>>2]=l.bsize,j[r+8>>3]=BigInt(l.blocks),j[r+16>>3]=BigInt(l.bfree),j[r+24>>3]=BigInt(l.bavail),j[r+32>>3]=BigInt(l.files),j[r+40>>3]=BigInt(l.ffree),q[r+48>>2]=l.fsid,q[r+64>>2]=l.flags,q[r+56>>2]=l.namelen},doMsync(r,l,d,v,g){if(!s.isFile(l.node.mode))throw new s.ErrnoError(43);if(v&2)return 0;var b=F.slice(r,r+d);s.msync(l,b,g,d,v)},getStreamFromFD(r){var l=s.getStreamChecked(r);return l},varargs:void 0,getStr(r){var l=N(r);return l}};function D(r,l,d){I.varargs=d;try{var v=I.getStreamFromFD(r);switch(l){case 0:{var g=xe();if(g<0)return-28;for(;s.streams[g];)g++;var b;return b=s.dupStream(v,g),b.fd}case 1:case 2:return 0;case 3:return v.flags;case 4:{var g=xe();return v.flags|=g,0}case 12:{var g=Ie(),_=0;return Y[g+_>>1]=2,0}case 13:case 14:return 0}return-28}catch(k){if(typeof s>"u"||k.name!=="ErrnoError")throw k;return-k.errno}}var W=(r,l,d)=>vt(r,F,l,d);function Q(r,l){try{if(l===0)return-28;var d=s.cwd(),v=at(d)+1;return l<v?-68:(W(d,r,l),v)}catch(g){if(typeof s>"u"||g.name!=="ErrnoError")throw g;return-g.errno}}function oe(r,l,d){I.varargs=d;try{var v=I.getStreamFromFD(r);switch(l){case 21509:return v.tty?0:-59;case 21505:{if(!v.tty)return-59;if(v.tty.ops.ioctl_tcgets){var g=v.tty.ops.ioctl_tcgets(v),b=Ie();q[b>>2]=g.c_iflag||0,q[b+4>>2]=g.c_oflag||0,q[b+8>>2]=g.c_cflag||0,q[b+12>>2]=g.c_lflag||0;for(var _=0;_<32;_++)B[b+_+17]=g.c_cc[_]||0;return 0}return 0}case 21510:case 21511:case 21512:return v.tty?0:-59;case 21506:case 21507:case 21508:{if(!v.tty)return-59;if(v.tty.ops.ioctl_tcsets){for(var b=Ie(),k=q[b>>2],P=q[b+4>>2],X=q[b+8>>2],ae=q[b+12>>2],se=[],_=0;_<32;_++)se.push(B[b+_+17]);return v.tty.ops.ioctl_tcsets(v.tty,l,{c_iflag:k,c_oflag:P,c_cflag:X,c_lflag:ae,c_cc:se})}return 0}case 21519:{if(!v.tty)return-59;var b=Ie();return q[b>>2]=0,0}case 21520:return v.tty?-28:-59;case 21537:case 21531:{var b=Ie();return s.ioctl(v,l,b)}case 21523:{if(!v.tty)return-59;if(v.tty.ops.ioctl_tiocgwinsz){var ee=v.tty.ops.ioctl_tiocgwinsz(v.tty),b=Ie();Y[b>>1]=ee[0],Y[b+2>>1]=ee[1]}return 0}case 21524:return v.tty?0:-59;case 21515:return v.tty?0:-59;default:return-28}}catch(U){if(typeof s>"u"||U.name!=="ErrnoError")throw U;return-U.errno}}function re(r,l,d,v){I.varargs=v;try{l=I.getStr(l),l=I.calculateAt(r,l);var g=v?xe():0;return s.open(l,d,g).fd}catch(b){if(typeof s>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}function le(r){try{return r=I.getStr(r),s.rmdir(r),0}catch(l){if(typeof s>"u"||l.name!=="ErrnoError")throw l;return-l.errno}}function Dt(r,l,d){try{if(l=I.getStr(l),l=I.calculateAt(r,l),!d)s.unlink(l);else if(d===512)s.rmdir(l);else return-28;return 0}catch(v){if(typeof s>"u"||v.name!=="ErrnoError")throw v;return-v.errno}}var We=()=>Date.now(),St=()=>2147483648,Ft=(r,l)=>Math.ceil(r/l)*l,Lr=r=>{var l=$.buffer.byteLength,d=(r-l+65535)/65536|0;try{return $.grow(d),Le(),1}catch{}},Rr=r=>{var l=F.length;r>>>=0;var d=St();if(r>d)return!1;for(var v=1;v<=4;v*=2){var g=l*(1+.2/v);g=Math.min(g,r+100663296);var b=Math.min(d,Ft(Math.max(r,g),65536)),_=Lr(b);if(_)return!0}return!1},xr=0,Sn=()=>Mt||xr>0,Ir=r=>{O=r,Sn()||(a.onExit?.(r),x=!0),m(r,new Tt(r))},_n=(r,l)=>{O=r,Sn()||Pe(),Ir(r)},Or=_n;function Nr(r){try{var l=I.getStreamFromFD(r);return s.close(l),0}catch(d){if(typeof s>"u"||d.name!=="ErrnoError")throw d;return d.errno}}var Cr=(r,l,d,v)=>{for(var g=0,b=0;b<d;b++){var _=G[l>>2],k=G[l+4>>2];l+=8;var P=s.read(r,B,_,k,v);if(P<0)return-1;if(g+=P,P<k)break}return g};function Vr(r,l,d,v){try{var g=I.getStreamFromFD(r),b=Cr(g,l,d);return G[v>>2]=b,0}catch(_){if(typeof s>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var Tr=9007199254740992,Pr=-9007199254740992,Mr=r=>r<Pr||r>Tr?NaN:Number(r);function Dr(r,l,d,v){l=Mr(l);try{if(isNaN(l))return 61;var g=I.getStreamFromFD(r);return s.llseek(g,l,d),j[v>>3]=BigInt(g.position),g.getdents&&l===0&&d===0&&(g.getdents=null),0}catch(b){if(typeof s>"u"||b.name!=="ErrnoError")throw b;return b.errno}}var Fr=(r,l,d,v)=>{for(var g=0,b=0;b<d;b++){var _=G[l>>2],k=G[l+4>>2];l+=8;var P=s.write(r,B,_,k,v);if(P<0)return-1;if(g+=P,P<k)break}return g};function qr(r,l,d,v){try{var g=I.getStreamFromFD(r),b=Fr(g,l,d);return G[v>>2]=b,0}catch(_){if(typeof s>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var Br=r=>{if(r instanceof Tt||r=="unwind")return O;m(1,r)},kn=r=>xn(r),$r=r=>{var l=at(r)+1,d=kn(l);return W(r,d,l),d},Kr=(...r)=>s.createPath(...r),Hr=(...r)=>s.unlink(...r),Ur=(...r)=>s.createLazyFile(...r),Gr=(...r)=>s.createDevice(...r);s.createPreloadedFile=Et,s.staticInit(),a.noExitRuntime&&(Mt=a.noExitRuntime),a.preloadPlugins&&(bt=a.preloadPlugins),a.print&&(L=a.print),a.printErr&&(R=a.printErr),a.wasmBinary&&(A=a.wasmBinary),a.arguments&&(u=a.arguments),a.thisProgram&&(f=a.thisProgram),a.addRunDependency=T,a.removeRunDependency=Z,a.callMain=Wr,a.FS_createPreloadedFile=Et,a.FS_unlink=Hr,a.FS_createPath=Kr,a.FS_createDevice=Gr,a.FS=s,a.FS_createDataFile=wt,a.FS_createLazyFile=Ur;var An,Ln,Rn,xn;function zr(r){a._main=An=r.__main_argc_argv,Ln=r.__funcs_on_exit,Rn=r.fflush,r._emscripten_stack_restore,xn=r._emscripten_stack_alloc,r.emscripten_stack_get_current}var In={__syscall_fcntl64:D,__syscall_getcwd:Q,__syscall_ioctl:oe,__syscall_openat:re,__syscall_rmdir:le,__syscall_unlinkat:Dt,emscripten_date_now:We,emscripten_resize_heap:Rr,exit:Or,fd_close:Nr,fd_read:Vr,fd_seek:Dr,fd_write:qr},_t=await Ge();function Wr(r=[]){var l=An;r.unshift(f);var d=r.length,v=kn((d+1)*4),g=v;r.forEach(_=>{G[g>>2]=$r(_),g+=4}),G[g>>2]=0;try{var b=l(d,v);return _n(b,!0),b}catch(_){return Br(_)}}function on(r=u){if(de>0){Re=on;return}if(Be(),de>0){Re=on;return}function l(){a.calledRun=!0,!x&&(Te(),z?.(a),a.onRuntimeInitialized?.(),a.noInitialRun,$e())}a.setStatus?(a.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>a.setStatus(""),1),l()},1)):l()}function jr(){if(a.preInit)for(typeof a.preInit=="function"&&(a.preInit=[a.preInit]);a.preInit.length>0;)a.preInit.shift()()}return jr(),on(),me?t=a:t=new Promise((r,l)=>{z=r,C=l}),t}async function lr(e,t={}){const a=await ls(),n=t.format==="hunk"?"hunk":"bin";a.FS.writeFile("/in.s",e);let o=0;try{a.callMain([`-F${n}`,t.cpu??"-m68000","-quiet","-o","/out","/in.s"])}catch(c){o=c&&typeof c=="object"&&"status"in c?Number(c.status):1}if(o!==0)return{ok:!1,error:`vasm exited with status ${o} (assembly error)`};try{return{ok:!0,bytes:a.FS.readFile("/out")}}catch{return{ok:!1,error:"vasm produced no output"}}}let je=null,dn=!1,is=0;const Rt=new Map,ut=new Map,$t=new Map,cs=512;function ds(e,t){if(ut.set(e,t),ut.size>cs){const a=ut.keys().next().value;a!==void 0&&ut.delete(a)}}async function ir(e){const t=await lr(e,{format:"bin"});return t.ok?{ok:!0,size:t.bytes.length}:{ok:!1,error:t.error??"assembly failed"}}function us(){if(dn||typeof Worker>"u")return null;if(je)return je;try{return je=new Worker(new URL("/assets/size-worker-CqEmXalD.js",import.meta.url),{type:"module"}),je.onmessage=e=>{const{id:t,ok:a,size:n,error:o}=e.data,c=Rt.get(t);c&&(Rt.delete(t),c.resolve(a?{ok:!0,size:n}:{ok:!1,error:o??"assembly failed"}))},je.onerror=()=>{dn=!0,je=null;const e=Array.from(Rt.values());Rt.clear();for(const t of e)ir(t.asm).then(t.resolve)},je}catch{return dn=!0,null}}function fs(e,t){return new Promise(a=>{const n=++is;Rt.set(n,{resolve:a,asm:t}),e.postMessage({id:n,asm:t})})}async function mt(e){let t;try{t=tn(e)}catch(i){return{ok:!1,error:i.message||"codegen failed"}}const a=ut.get(t);if(a)return a;const n=$t.get(t);if(n)return n;const o=us(),c=(o?fs(o,t):ir(t)).then(i=>(ds(t,i),$t.delete(t),i)).catch(i=>($t.delete(t),{ok:!1,error:String(i)}));return $t.set(t,c),c}function ps(e){let t;try{t=tn(e)}catch(a){return{ok:!1,error:a.message||"codegen failed"}}return ut.get(t)}function cr(e){return structuredClone(e)}function ms(e,t,a){const n=cr(e),o=n.instruments[t];return o&&o.slots[a]&&(o.slots[a]=Ot()),n}function hs(e,t,a){const n=cr(e),o=n.instruments[t];if(!o)return null;const c=Zn({...Ot(),fn:a},a),i=o.slots.findIndex(u=>u.fn===0);return i>=0?(o.slots[i]=c,n):o.slots.length>=ie?null:(o.slots.push(c),n)}async function vs(e,t,a){const[n,o]=await Promise.all([mt(e),mt(ms(e,t,a))]);return!n.ok||!o.ok?{ok:!1,error:n.error??o.error??"unavailable"}:{ok:!0,bytes:n.size-o.size}}async function gs(e,t,a){const n=hs(e,t,a);if(!n)return{ok:!1,error:"no free slot in instrument"};const[o,c]=await Promise.all([mt(e),mt(n)]);return!o.ok||!c.ok?{ok:!1,error:o.error??c.error??"unavailable"}:{ok:!0,bytes:c.size-o.size}}function ws(e,t){return e.instruments.some(a=>a.slots.some(n=>n.fn===t))}function It(e){const t=new Int16Array(e.length);for(let a=0;a<e.length;a++)t[a]=e[a]<<8;return t}function bs(e,t,a,n){if(a<=0||n<=0||t<0||t>=e.length)return It(e);const o=Math.min(e.length,t+a),c=Math.max(0,o-t);if(c===0)return It(e);const i=e.length+c*n,u=new Int16Array(i);for(let m=0;m<e.length;m++)u[m]=e[m]<<8;let f=e.length;for(let m=0;m<n;m++){for(let h=0;h<c;h++)u[f+h]=e[t+h]<<8;f+=c}return u}const Ht=[256,4096,32768];function ys(e){for(const t of Ht)if(e<=t)return t;return Ht[Ht.length-1]}function Es(e,t=0,a){if(!e||e.length===0)return null;const n=Math.max(0,t),o=Math.min(e.length,a??e.length);if(o<=n)return null;let c=e[n],i=e[n];for(let f=n+1;f<o;f++){const m=e[f];m<c&&(c=m),m>i&&(i=m)}const u=Math.max(1,Math.abs(c),Math.abs(i));return{min:c,max:i,peak:u,scale:ys(u)}}function Yt(e,t,a={}){const n=a.width??e.width,o=a.height??e.height;e.width!==n&&(e.width=n),e.height!==o&&(e.height=o);const c=a.color??"#ffb14e",i=e.getContext("2d");if(!i||(i.fillStyle="#050507",i.fillRect(0,0,n,o),i.fillStyle="#2a2a3c",i.fillRect(0,o/2|0,n,1),!t||t.length===0))return null;const u=Math.max(0,a.start??0),f=Math.min(t.length,a.end??t.length),m=Math.max(1,f-u),h=o/2-1,p=Es(t,u,f),y=p?p.scale:Ht[0];if(a.loopRegion&&a.loopRegion.end>a.loopRegion.start){const w=(a.loopRegion.start-u)/m*n,E=(a.loopRegion.end-u)/m*n,L=Math.max(0,Math.min(n,w)),R=Math.max(0,Math.min(n,E));i.fillStyle="rgba(255,45,146,0.18)",i.fillRect(L,0,R-L,o),i.fillStyle="rgba(255,45,146,0.95)",i.fillRect(L,0,3,o),i.fillRect(R-3,0,3,o)}i.strokeStyle=c,i.lineWidth=1,i.beginPath();const S=m/n;for(let w=0;w<n;w++){const E=u+Math.floor(w*S),L=Math.min(f,u+Math.floor((w+1)*S));let R=32767,A=-32768;for(let M=E;M<L;M++){const z=t[M];z<R&&(R=z),z>A&&(A=z)}R>A&&(R=t[E]??0,A=R);const x=o/2-A/y*h,O=o/2-R/y*h;w===0?i.moveTo(w,x):i.lineTo(w,x),i.lineTo(w,O)}return i.stroke(),p}function Ye(e){e.addEventListener("wheel",t=>{if(e.disabled||e.options.length===0)return;t.preventDefault();const a=t.deltaY>0?1:-1,n=Math.max(0,Math.min(e.options.length-1,e.selectedIndex+a));n!==e.selectedIndex&&(e.selectedIndex=n,e.dispatchEvent(new Event("change",{bubbles:!0})))},{passive:!1})}function Ss(e,t){const a=new Set,n=new Set;for(let o=0;o<t&&o<e.slots.length;o++){const c=e.slots[o];if(c.fn===0)continue;c.outVar>0&&a.add(c.outVar);const i=Ze(c.fn);if(i){for(const u of i.params)if(u.type.kind==="var-source"){const f=c[u.field];f>0&&n.add(f)}else if(u.type.kind==="var-or-const"&&u.selector){const f=c[u.selector];f>0&&n.add(f)}}}for(let o=1;o<=4;o++)if(n.has(o))return o;for(let o=1;o<=4;o++)if(!a.has(o))return o;return 1}const _s=["","","","","Acid","Atari","Amiga","Mega","Hyper","Cyber","Turbo","Neon","Plasma","Vector","Cracktro","Demo","Tracker","Future","Retro","Lo-Fi","Hi-NRG","Pixel","Glitch","Dr.","Mr.","Sgt.","Captain","DJ"],ks=["Kick","Snare","Hat","Clap","Cymbal","Tom","Rim","Bass","Lead","Pad","Pluck","Arp","Stab","Bleep","Saw","Sine","Square","Pulse","Noise","Drone","Zap","Boom","Smash","Crunch","Buzz","Hum","Phaser","Chorus","Flanger","Reverb","Brass","String","Choir","Vox"],As=["","","","","!","!!","++","2k"," II"," III"," XL"," MK2",".wav",".exe",".lzh",".dms","/SCN","/AMI","/PC"];function Ls(){return Math.random()}function Rs(e=Ls){const t=a=>a[Math.floor(e()*a.length)];return`${t(_s)}${t(ks)}${t(As)}`.trim()}function Mn(e,t,a){if(a<=0)return{kind:"normal"};let n=!1,o=-1;for(let c=0;c<e.slots.length;c++){const i=e.slots[c];i.fn!==0&&i.outVar===a&&(c<t&&(n=!0),o=c)}return o<0?{kind:"unset"}:n?{kind:"normal"}:{kind:"feedback",feedbackRow:xs(e,o)}}function xs(e,t){let a=0;for(let n=0;n<=t&&n<e.slots.length;n++)e.slots[n].fn!==0&&a++;return a}function dr(e,t){return t.kind==="unset"?`${e} (unset)`:t.kind==="feedback"?`${e} (feedback #${t.feedbackRow})`:e}function ur(e,t){return a=>gs(e.patch,t,a).then(n=>n.ok?{cost:n.bytes,alreadyPresent:ws(e.patch,a)}:null)}const Dn=new WeakMap;function Fn(e,t){const a=e.querySelector(":scope > .slots");if(!a)return;const n=a.querySelectorAll(":scope > .slot-wrap");for(const o of Array.from(n)){const i=o.querySelector(":scope > .slot");if(!i)continue;const u=i.dataset.modelSlot;if(u===void 0)continue;const f=parseInt(u,10);if(!Number.isFinite(f))continue;const m=i.querySelector("canvas[data-wave]");if(!m)continue;const h=t[f]??null,p=Math.max(64,m.clientWidth|0),y=Math.max(24,m.clientHeight|0),S=Yt(m,h,{width:p,height:y}),w=i.querySelector("[data-wave-minmax]");w&&(w.textContent=S?`${S.max} / ${S.min}`:"")}}function Is(e){const t=[],a=e.querySelectorAll(".slots[data-instr]");for(const n of Array.from(a)){const o=n;if(parseInt(o.dataset.depth??"0",10)===0)continue;const i=parseInt(o.dataset.instr??"-1",10);if(i<0)continue;const u=o.parentElement;u&&t.push({instrIdx:i,host:u})}return t}function fr(e,t,a,n={}){const o=t.patch.instruments[a];if(!o){e.innerHTML="";return}const c=n.depth??0,u=o.slots.reduce((p,y)=>p+(y.fn!==0?1:0),0)>=Xe;e.innerHTML="";const f=document.createElement("div");f.className="grid-head",f.innerHTML=`
    <div style="text-align:right">#</div>
    <div>OUT</div>
    <div>FUNCTION</div>
    <div>PARAMETERS</div>
    <div>WAVEFORM</div>
  `,e.appendChild(f);const m=document.createElement("div");m.className="slots",m.dataset.instr=String(a),m.dataset.depth=String(c),e.appendChild(m);const h=[];for(let p=0;p<o.slots.length;p++)o.slots[p].fn!==0&&h.push(p);if(h.length===0){m.appendChild(Os(t,a,u)),qn(e);return}for(let p=0;p<h.length;p++){const y=h[p],S=o.slots[y];m.appendChild(Ts(t,a,y,p,S,n,{full:u,showInsertBefore:p===0}))}qn(e)}function qn(e){const t=e.querySelectorAll("button, select, input, textarea, a[href]");for(const a of t)a.matches(".param-ref-select")||a.setAttribute("tabindex","-1")}async function pr(e,t,a){const n=await ar(ur(e,t));if(n==null)return;const o=e.patch.instruments[t];if(!o)return;const c=o.slots.reduce((h,p)=>h+(p.fn!==0?1:0),0);if(c>=Xe||o.slots.length>=ie)return;const i=o.slots.findIndex(h=>He(h.fn));if(He(n)){if(i>=0)return;a=o.slots.length}else i>=0&&a>i&&(a=i);const u=Ss(o,a),f={...Ot(),fn:n,outVar:u},m=Zn(f,n);c===0&&(o.sampleLength===0&&e.setInstrumentField(t,"sampleLength",Yr),o.name||e.setInstrumentField(t,"name",Rs())),e.insertSlot(t,a,m)}function Bn(e,t,a,n,o){const c=document.createElement("button");c.className=`slot-corner-insert slot-corner-insert--${n}`,c.dataset[n==="before"?"insertBefore":"insertAfter"]=String(a),c.textContent="+";const i=!!o,u=typeof o=="string"?o:`Instrument is full (max ${Xe} slots)`;return c.title=i?u:n==="before"?"Insert slot before this row":"Insert slot after this row",i&&(c.disabled=!0),c.addEventListener("click",f=>{f.stopPropagation(),!i&&pr(e,t,a)}),c.addEventListener("mousedown",f=>f.stopPropagation()),c}function Os(e,t,a){const n=document.createElement("div");n.className="slot empty-placeholder";const o=document.createElement("button");o.className="slot-corner-insert slot-corner-insert--empty",o.dataset.emptyInsert="0",o.textContent="+",o.title=a?`Instrument is full (max ${Xe} slots)`:"Add the first slot to this instrument",a&&(o.disabled=!0),o.addEventListener("click",i=>{i.stopPropagation(),!a&&pr(e,t,0)}),n.appendChild(o);const c=document.createElement("span");return c.className="empty-placeholder-hint",c.dataset.emptyHint="1",c.textContent="Add the first slot to initialize this instrument — picks a name and a 12 KB sample length.",n.appendChild(c),n}function Ns(e){const t=document.createElement("select");t.className="param-var-select",e.title&&(t.title=e.title),e.allowNone;const a=[{value:0,text:"—"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}];for(const o of a){const c=document.createElement("option");c.value=String(o.value),c.textContent=dr(o.text,e.classify(o.value)),o.value===e.value&&(c.selected=!0),t.appendChild(c)}const n=e.value>0?e.classify(e.value):{kind:"normal"};return t.classList.toggle("var-unset",n.kind==="unset"),t.classList.toggle("var-feedback",n.kind==="feedback"),n.kind==="unset"?t.title=(t.title?t.title+" — ":"")+`v${e.value} is not written by any slot (silence)`:n.kind==="feedback"&&(t.title=(t.title?t.title+" — ":"")+`v${e.value} is feedback from phase ${n.feedbackRow} (previous-sample value)`),t.addEventListener("change",()=>{const o=parseInt(t.value,10);Number.isFinite(o)&&e.onChange(o)}),t.addEventListener("click",o=>o.stopPropagation()),t.addEventListener("mousedown",o=>o.stopPropagation()),Ye(t),t}function Cs(e){const t=document.createElement("select");t.className="param-enum-select",e.title&&(t.title=e.title);for(const a of e.options){const n=document.createElement("option");n.value=String(a.value),n.textContent=a.label,a.value===e.value&&(n.selected=!0),t.appendChild(n)}return t.addEventListener("change",()=>{const a=parseInt(t.value,10);Number.isFinite(a)&&e.onChange(a)}),t.addEventListener("click",a=>a.stopPropagation()),t.addEventListener("mousedown",a=>a.stopPropagation()),Ye(t),t}function $n(e){const t=document.createElement("select");t.className="param-ref-select",e.title&&(t.title=e.title);let a=!1;for(let n=0;n<e.count;n++){const o=e.validFor?e.validFor(n):!0;if(!o&&n!==e.value)continue;const c=document.createElement("option");c.value=String(n),c.textContent=o?e.labelFor(n):`${e.labelFor(n)} (invalid)`,n===e.value&&(c.selected=!0,o||(a=!0)),t.appendChild(c)}return a&&(t.classList.add("var-unset"),t.title=(t.title?t.title+" — ":"")+"current source is not a valid choice"),t.addEventListener("change",()=>{const n=parseInt(t.value,10);Number.isFinite(n)&&e.onChange(n)}),t.addEventListener("click",n=>n.stopPropagation()),t.addEventListener("mousedown",n=>n.stopPropagation()),Ye(t),t}function Vs(e,t,a,n,o,c){const i=document.createElement("div");i.className="param";const u=m=>{e.setSlotParam(t,a,o.field,m)},f=c?()=>c(t,a,o.field):void 0;switch(o.type.kind){case"const-int":{const m=n.fn===17&&o.field==="val2Value",h=m?Math.max(2,(e.patch.instruments[n.gain]?.sampleLength??o.type.max)-2):o.type.max,p=xt({label:o.type.label,value:n[o.field],min:o.type.min,max:h,scale:o.type.scale,...m?{step:2}:{},defaultValue:0,onChange:u,onTouchTune:f});p.el.addEventListener("mousedown",y=>y.stopPropagation()),p.el.addEventListener("click",y=>y.stopPropagation()),p.el.addEventListener("dblclick",y=>y.stopPropagation()),i.appendChild(p.el);break}case"var-source":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=e.patch.instruments[t],p=Ns({value:n[o.field],allowNone:o.type.allowNone??!0,classify:y=>Mn(h,a,y),title:o.type.label,onChange:y=>{u(y),e.events.emit({instrIdx:t,kind:"structure"})}});i.appendChild(p);break}case"var-or-const":{const m=o.selector;if(!m){i.textContent=`${o.type.label}: missing selector`;break}const h=document.createElement("span");h.className="pname",h.textContent=o.type.label,i.appendChild(h);const p=document.createElement("select");p.className="param-mode-select",p.title=`${o.type.label}: source`;const y=[{value:0,text:"const"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}],S=n[m],w=e.patch.instruments[t],E=O=>Mn(w,a,O);for(const O of y){const M=document.createElement("option");M.value=String(O.value),M.textContent=O.value===0?O.text:dr(O.text,E(O.value)),O.value===S&&(M.selected=!0),p.appendChild(M)}const L=S>0?E(S):{kind:"normal"};p.classList.toggle("var-unset",L.kind==="unset"),p.classList.toggle("var-feedback",L.kind==="feedback"),L.kind==="unset"?p.title+=` — v${S} is not written by any slot (silence)`:L.kind==="feedback"&&(p.title+=` — v${S} is feedback from phase ${L.feedbackRow}`),p.addEventListener("click",O=>O.stopPropagation()),p.addEventListener("mousedown",O=>O.stopPropagation()),Ye(p),i.appendChild(p);const R=xt({label:"",value:n[o.field],min:o.type.min,max:o.type.max,scale:o.type.scale,defaultValue:0,onChange:u,onTouchTune:f});R.el.classList.add("param-const-knob"),R.el.addEventListener("mousedown",O=>O.stopPropagation()),R.el.addEventListener("click",O=>O.stopPropagation()),R.el.addEventListener("dblclick",O=>O.stopPropagation()),i.appendChild(R.el);let A=null;if(o.type.display==="fractional"){const O=document.createElement("input");O.type="text",O.className="param-mul-frac",A=O,O.title="val2Value / 32767 — same field, fractional view";let M=!1;const z=()=>{O.value=((n.val2Value|0)/32767).toFixed(4)};z();const C=()=>{if(M)return;const F=parseFloat(O.value);if(!Number.isFinite(F)){z();return}const Y=Math.max(-1,Math.min(1,F)),q=Math.round(Y*32767);u(q),z()};O.addEventListener("keydown",F=>{F.key==="Enter"?(F.preventDefault(),C(),O.blur()):F.key==="Escape"&&(F.preventDefault(),M=!0,z(),O.blur(),M=!1)}),O.addEventListener("blur",C);const $=e.events.on(F=>{F.kind==="param"&&F.instrIdx===t&&F.coalesceKey?.field==="val2Value"&&F.coalesceKey?.slotIdx===a&&z()}),B=new MutationObserver(()=>{O.isConnected||($(),B.disconnect())});B.observe(document.body,{childList:!0,subtree:!0}),i.appendChild(O)}const x=O=>{const M=O===0;R.el.classList.toggle("disabled",!M),A&&(A.disabled=!M,A.classList.toggle("disabled",!M))};x(S),p.addEventListener("change",()=>{const O=parseInt(p.value,10);Number.isFinite(O)&&(e.setSlotParam(t,a,m,O),x(O),e.events.emit({instrIdx:t,kind:"structure"}))});break}case"enum":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=Cs({value:n[o.field],options:o.type.options,title:o.type.label,onChange:u});i.appendChild(h);break}case"instr-ref":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=$n({value:n[o.field],count:ft,labelFor:p=>{const S=(e.patch.instruments[p]?.name??"").trim();return S?`${String(p+1).padStart(2,"0")} ${S}`:String(p+1).padStart(2,"0")},validFor:p=>rr(t,p),title:o.type.label,onChange:p=>{if(n.fn===17&&o.field==="gain"){const y=e.patch.instruments[n.gain],S=e.patch.instruments[p];if(y&&S&&y.sampleLength>0&&S.sampleLength>0){const w=n.val2Value|0,E=Math.round(w*S.sampleLength/y.sampleLength),L=E-(E&1),R=Math.max(0,Math.min(S.sampleLength-2,L));R!==w&&e.setSlotParam(t,a,"val2Value",R)}}u(p),e.events.emit({instrIdx:t,kind:"structure"})}});i.appendChild(h);break}case"sample-ref":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=$n({value:n[o.field],count:pt,labelFor:p=>{const S=(e.patch.importedSamples[p]?.name??"").trim();return S?`${String(p+1)} ${S}`:`${String(p+1)} (empty)`},title:o.type.label,onChange:u});i.appendChild(h);break}}return i}function Ts(e,t,a,n,o,c,i){const u=document.createElement("div");u.className="slot-wrap";const f=document.createElement("div");f.className="slot",f.dataset.slot=String(a),f.dataset.modelSlot=String(a),f.dataset.rowIdx=String(n),f.draggable=!0,c.selectedSlot===a&&f.classList.add("selected","active");const m=c.outputSlot===a&&(c.outputInstr===void 0||c.outputInstr===t);m&&f.classList.add("output-target");const h=String(n+1).padStart(2,"0"),p=uo[o.fn]??`op${o.fn}`,y=m?'<span class="out-glyph" title="Playback output target">►</span>':"",w=`<button class="slot-output-btn${m?" active":""}" data-output-btn title="${m?"Currently the playback output":"Set as playback output"}">🔊</button>`,E=o.fn===17,L=E?'<button class="clone-toggle" data-clone-toggle title="Expand source">▶</button>':"";f.innerHTML=`
    <div class="col col-num">
      ${y}${h}
      <button class="slot-del" title="Delete this slot">✕</button>
    </div>
    <div class="col col-out">
      <select class="out-select" title="Output variable">
        <option value="0"${o.outVar===0?" selected":""}>·</option>
        <option value="1"${o.outVar===1?" selected":""}>v1</option>
        <option value="2"${o.outVar===2?" selected":""}>v2</option>
        <option value="3"${o.outVar===3?" selected":""}>v3</option>
        <option value="4"${o.outVar===4?" selected":""}>v4</option>
      </select>
    </div>
    <div class="col col-op">${L}<button class="op-name-btn" data-op-name title="Click to change op">${p}</button></div>
    <div class="col col-params"><div class="params" data-knobs></div></div>
    <div class="col wave-cell">
      <canvas class="wave" width="320" height="40" data-wave></canvas>
      <span class="wave-minmax" data-wave-minmax></span>
      ${w}
    </div>
  `;const R=f.querySelector(".out-select");R.addEventListener("change",C=>{C.stopPropagation();const $=parseInt(R.value,10);Number.isFinite($)&&(e.setSlotParam(t,a,"outVar",$),e.events.emit({instrIdx:t,kind:"structure"}))}),R.addEventListener("click",C=>C.stopPropagation()),Ye(R),f.querySelector(".slot-del").addEventListener("click",C=>{C.stopPropagation(),e.removeSlot(t,a)}),f.querySelector("[data-op-name]").addEventListener("click",async C=>{C.stopPropagation();const $=await ar(ur(e,t));if($==null||$===o.fn)return;const B=ta(o,$);for(const F of Object.keys(B))B[F]!==o[F]&&e.setSlotParam(t,a,F,B[F])});const O=f.querySelector("[data-knobs]"),M=Ze(o.fn);if(M)for(const C of M.params)O.appendChild(Vs(e,t,a,o,C,c.onTuneParam));if(He(o.fn)){const C=e.patch.instruments[t];if(C){const $=jn(C.sampleLength),B=Xn(C.sampleLength),F=document.createElement("div");F.className="param";const Y=xt({label:"offset",value:C.loopOffset,min:$,max:B,defaultValue:$,step:2,onChange:q=>{const G=Jt(C.sampleLength,q);G!==q&&Y.setValue(G),G!==C.loopOffset&&e.setInstrumentField(t,"loopOffset",G);const j=wn(C.sampleLength,G);j!==C.loopLength&&e.setInstrumentField(t,"loopLength",j)}});Y.el.addEventListener("mousedown",q=>q.stopPropagation()),Y.el.addEventListener("click",q=>q.stopPropagation()),Y.el.addEventListener("dblclick",q=>q.stopPropagation()),F.appendChild(Y.el),O.appendChild(F)}}if(c.onSelect){const C=c.onSelect;f.addEventListener("click",()=>C(a))}const z=f.querySelector("[data-output-btn]");if(z&&(z.addEventListener("click",C=>{C.stopPropagation(),c.onSetOutput&&c.onSetOutput(t,a)}),z.addEventListener("mousedown",C=>C.stopPropagation())),f.addEventListener("dragstart",C=>{C.dataTransfer?.setData("text/plain",String(a)),C.dataTransfer&&(C.dataTransfer.effectAllowed="move"),f.classList.add("dragging")}),f.addEventListener("dragend",()=>{f.classList.remove("dragging"),document.querySelectorAll(".slot.drop-above, .slot.drop-below").forEach(C=>C.classList.remove("drop-above","drop-below"))}),f.addEventListener("dragover",C=>{C.preventDefault(),C.dataTransfer&&(C.dataTransfer.dropEffect="move");const $=f.getBoundingClientRect(),B=C.clientY-$.top<$.height/2;f.classList.toggle("drop-above",B),f.classList.toggle("drop-below",!B)}),f.addEventListener("dragleave",()=>{f.classList.remove("drop-above","drop-below")}),f.addEventListener("drop",C=>{C.preventDefault();const $=C.dataTransfer?.getData("text/plain");if(!$)return;const B=parseInt($,10);if(!Number.isFinite(B))return;const F=f.getBoundingClientRect();let q=C.clientY-F.top<F.height/2?a:a+1;B===q||B===q-1||(q>B&&(q-=1),e.moveSlot(t,B,q))}),i){i.showInsertBefore&&f.appendChild(Bn(e,t,a,"before",i.full));const C=He(o.fn)?"loop_gen must stay in the last slot — insert above it":!!i.full;f.appendChild(Bn(e,t,a+1,"after",C))}if(u.appendChild(f),E){const C=c.depth??0,$=o.gain,B=document.createElement("div");u.appendChild(B);const F=f.querySelector("[data-clone-toggle]");let Y=Dn.get(o)??!1;const q=()=>{if(Dn.set(o,Y),F.textContent=Y?"▼":"▶",!Y){B.innerHTML="";return}const G=e.patch.instruments[$];if(!G||$===t){B.innerHTML=`<div class="cycle-chip">invalid clone source ${$}</div>`;return}B.innerHTML="";const j=document.createElement("div");j.className="clone-block";const me=document.createElement("div");me.className="clone-block-title",me.textContent=`↪ from instrument ${String($+1).padStart(2,"0")} "${G.name||"(unnamed)"}"`,j.appendChild(me);const Le=document.createElement("div");j.appendChild(Le),B.appendChild(j);try{fr(Le,e,$,{depth:C+1,selectedSlot:c.selectedSlot,outputSlot:c.outputSlot,outputInstr:c.outputInstr,onSelect:c.onSelect,onSetOutput:c.onSetOutput})}catch{j.innerHTML+='<div class="cycle-chip">would create cycle</div>'}};F.addEventListener("click",G=>{G.stopPropagation(),Y=!Y,q()}),q()}return u}const Ps=2108;function mr(e,t=Ps){let a=0;for(const c of e.instruments)a+=Math.max(0,c.sampleLength|0);let n=0;for(const c of e.importedSamples)n+=c.data.length;const o=t|0;return{sampleBytes:a,importBytes:n,modBytes:o,residentTotal:a+n+o}}function Ms(e){const t=document.createElement("div");t.id="size-breakdown-overlay",t.className="size-breakdown-overlay hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),e.appendChild(t);let a=0;const n=()=>{a++,t.classList.add("hidden")},o=()=>!t.classList.contains("hidden");return t.addEventListener("click",i=>{i.target===t&&n()}),{open:i=>{const u=++a,f=mr(i),m=new Map;i.instruments.forEach((S,w)=>{S.slots.forEach((E,L)=>{if(E.fn===0)return;const R=m.get(w)??[];R.push({instr:w,slot:L,fn:E.fn,name:Ze(E.fn)?.name??`op${E.fn}`}),m.set(w,R)})});const h='<span class="size-spin" aria-label="computing">⟳</span>',p=S=>`bd-${S.instr}-${S.slot}`;let y="";for(const[S,w]of m){const E=i.instruments[S],L=(E.name??"").trim()||"(unnamed)";y+=`<tr class="bd-instr-head"><td>${String(S+1).padStart(2,"0")} ${L}</td><td class="num">${_e(Math.max(0,E.sampleLength|0))} chip</td></tr>`;for(const R of w)y+=`<tr><td>· ${R.name}</td><td class="num" id="${p(R)}">${h}</td></tr>`}y||(y='<tr><td colspan="2">no phases</td></tr>'),t.innerHTML=`
      <div class="size-breakdown-inner" role="document">
        <header><h2>SIZE BREAKDOWN</h2><button id="size-breakdown-close" aria-label="Close">✕</button></header>
        <p class="size-breakdown-note">Exact .bin code size, assembled in-browser. Each phase shows how many bytes <strong>deleting it</strong> would free in this patch (a shared op's routine is only freed when its last use is removed).</p>
        <section>
          <table>
            <tr><td><strong>total .bin code</strong></td><td class="num" id="bd-total">${h}</td></tr>
            <tr><td>chip-RAM (resident)</td><td class="num">${_e(f.residentTotal)}</td></tr>
            <tr><td>· generated samples</td><td class="num">${_e(f.sampleBytes)}</td></tr>
            <tr><td>· imported samples</td><td class="num">${_e(f.importBytes)}</td></tr>
            <tr><td>· empty module</td><td class="num">${_e(f.modBytes)}</td></tr>
          </table>
        </section>
        <section>
          <h3>Per phase — bytes freed by deleting it</h3>
          <table><tr><th>instrument / phase</th><th class="num">freed</th></tr>${y}</table>
        </section>
      </div>`,t.querySelector("#size-breakdown-close").addEventListener("click",n),t.classList.remove("hidden"),mt(i).then(S=>{if(u!==a)return;const w=t.querySelector("#bd-total");w&&(w.textContent=S.ok?`${_e(S.size)} (${S.size} B)`:"unavailable")});for(const S of m.values())for(const w of S)vs(i,w.instr,w.slot).then(E=>{if(u!==a)return;const L=t.querySelector(`#${p(w)}`);L&&(L.textContent=E.ok?`−${_e(E.bytes)}`:"—")})},close:n,isOpen:o}}const Ds=250;function Fs(e,t){const a=e.querySelector("#size-status"),n=Ms(e);let o=0,c=null;const i=()=>`chip ${_e(mr(t.patch).residentTotal)}`,u=()=>{a.innerHTML=`size <span class="size-spin" aria-label="computing">⟳</span> · ${i()}`,a.title="Assembling the exact .bin size…"},f=h=>{h.ok?(a.innerHTML=`size ${_e(h.size)} <span class="size-dim">(${h.size} B)</span> · ${i()}`,a.title="Exact .bin code size (assembled in-browser). Click for a per-phase breakdown."):(a.innerHTML=`<span class="size-warn">size unavailable</span> · ${i()}`,a.title=`This patch can't be assembled by the asm generator (${h.error??"unsupported op"}). Chip-RAM is still exact.`)},m=()=>{const h=++o;c&&(clearTimeout(c),c=null);const p=ps(t.patch);if(p){f(p);return}u(),c=setTimeout(()=>{mt(t.patch).then(y=>{h===o&&f(y)})},Ds)};return a.addEventListener("click",()=>n.open(t.patch)),t.events.on(()=>m()),m(),{refresh:m}}async function qs(e,t={}){const a=tn(e),n=await lr(a,t);return n.ok?{ok:!0,asm:a,bytes:n.bytes,size:n.bytes.length}:{ok:!1,asm:a,error:n.error??"assembly failed"}}function un(e,t,a){const n=new Blob([t],{type:a}),o=URL.createObjectURL(n),c=document.createElement("a");c.href=o,c.download=e,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(o),0)}function Bs(e){const t=document.createElement("div");t.id="code-export-overlay",t.className="size-breakdown-overlay hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),e.appendChild(t);const a=()=>t.classList.add("hidden"),n=()=>!t.classList.contains("hidden");return t.addEventListener("click",c=>{c.target===t&&a()}),{open:c=>{const i=tn(c),u=ko(c);t.innerHTML=`
      <div class="size-breakdown-inner code-export-inner" role="document">
        <header><h2>EXPORT CODE</h2><button id="code-export-close" aria-label="Close">✕</button></header>
        <p class="size-breakdown-note">Generated entirely in the browser. The <strong>.bin</strong> is the byte-exact Amiga generation code (assembled by vasm); its size is exact. The C is the same generators for reuse in your demo engine.</p>
        <section>
          <div class="code-export-row">
            <span>exact .bin size: <strong id="code-export-size">computing…</strong></span>
            <span class="code-export-actions">
              <button id="dl-asm">⬇ .asm</button>
              <button id="dl-c">⬇ .c</button>
              <button id="dl-bin" disabled>⬇ .bin</button>
            </span>
          </div>
        </section>
        <section>
          <h3>m68k assembly (AK_Generate)</h3>
          <pre class="code-export-pre" id="code-export-asm"></pre>
        </section>
      </div>`,t.querySelector("#code-export-asm").textContent=i,t.querySelector("#code-export-close").addEventListener("click",a),t.querySelector("#dl-asm").addEventListener("click",()=>un("exemusic.asm",i,"text/plain")),t.querySelector("#dl-c").addEventListener("click",()=>un("Inst.h",u,"text/plain")),t.classList.remove("hidden");const f=t.querySelector("#code-export-size"),m=t.querySelector("#dl-bin");qs(c,{format:"bin"}).then(h=>{n()&&(h.ok?(f.textContent=`${_e(h.size)} (${h.size} bytes)`,m.disabled=!1,m.addEventListener("click",()=>un("exemusic.bin",h.bytes,"application/octet-stream"))):f.textContent=`assembly failed (${h.error??"?"})`)})},close:a,isOpen:n}}const fn=800,Kt=140,Kn=12;function $s(e,t={}){const a=document.createElement("canvas");a.width=fn,a.height=Kt,a.style.width="100%",a.style.height=`${Kt}px`;const n=document.createElement("div");n.className="wave-viewer-meta",n.textContent="(no sample)",e.innerHTML="",e.appendChild(a),e.appendChild(n);let o=null,c=0,i=0,u=!0,f=null,m=0,h=0;const p=()=>o?.length??0,y=()=>{if(!o||o.length===0){Yt(a,null,{width:fn,height:Kt}),n.textContent="(no sample)";return}const A=Yt(a,o,{width:fn,height:Kt,start:m,end:h,loopRegion:u&&i>0?{start:c,end:c+i}:void 0}),x=f??o.length;n.textContent=`len ${x} · view ${m}–${h}`+(A?` · min ${A.min} max ${A.max}`:"")+(u&&i>0?` · loop ${c}+${i}`:"")},S=A=>{const x=a.getBoundingClientRect(),O=(A-x.left)/x.width;return m+Math.round(O*(h-m))},w=A=>{const x=a.getBoundingClientRect();return(A-m)/Math.max(1,h-m)*x.width};a.addEventListener("wheel",A=>{if(!o)return;A.preventDefault();const x=S(A.clientX),O=A.deltaY<0?.85:1.18,M=h-m,z=Math.max(16,Math.min(p(),Math.round(M*O))),C=(x-m)/Math.max(1,M);let $=Math.round(x-C*z),B=$+z;$<0&&(B-=$,$=0),B>p()&&($-=B-p(),B=p()),$<0&&($=0),m=$,h=B,y()},{passive:!1});let E=null;a.addEventListener("mousemove",A=>{if(!E){if(!o){a.style.cursor="";return}if(u&&i>0){const x=w(c),O=a.getBoundingClientRect(),M=A.clientX-O.left;a.style.cursor=Math.abs(M-x)<=Kn?"ew-resize":""}else a.style.cursor=""}}),a.addEventListener("mousedown",A=>{if(o){if(A.preventDefault(),u&&i>0){const x=w(c),O=a.getBoundingClientRect(),M=A.clientX-O.left;if(Math.abs(M-x)<=Kn){E={kind:"loop-start",startX:A.clientX,startStart:m,startEnd:h,startLoopOfs:c,startLoopLen:i};return}}E={kind:"pan",startX:A.clientX,startStart:m,startEnd:h,startLoopOfs:c,startLoopLen:i}}});const L=A=>{if(!E||!o)return;const x=a.getBoundingClientRect(),O=E.startEnd-E.startStart,M=(A.clientX-E.startX)/x.width*O;if(E.kind==="pan"){let z=Math.round(E.startStart-M),C=z+O;z<0&&(C-=z,z=0),C>p()&&(z-=C-p(),C=p()),z<0&&(z=0),m=z,h=C,y()}else if(E.kind==="loop-start"){const z=Math.round(E.startLoopOfs+M),C=E.startLoopOfs+E.startLoopLen,$=Math.max(0,Math.min(C-2,z));c=$,i=C-$,y(),t.onLoopChange&&t.onLoopChange(c,i)}},R=()=>{E?.kind==="loop-start"&&t.onLoopCommit&&t.onLoopCommit(),E=null};return document.addEventListener("mousemove",L),document.addEventListener("mouseup",R),{setSample(A,x){const O=o==null;o=A,x?(c=x.loopOffset,i=x.loopLength,u=x.showLoop!==!1,f=x.instrumentLength??null):f=null,A&&(O||h<=m||h>A.length)&&(m=0,h=A.length),A||(m=0,h=0),y()},destroy(){document.removeEventListener("mousemove",L),document.removeEventListener("mouseup",R),e.innerHTML=""}}}async function Ut(e){return new Promise(t=>{const a=document.createElement("input");a.type="file",a.accept=e,a.onchange=async()=>{const n=a.files?.[0];if(!n)return t(null);t({name:n.name,bytes:new Uint8Array(await n.arrayBuffer())})},a.click()})}async function Ks(e,t){const a=window;if(a.showOpenFilePicker){let o;try{o=(await a.showOpenFilePicker({multiple:!1,types:[{description:t,accept:{"application/octet-stream":[e]}}]}))[0]}catch(c){if(c.name==="AbortError")return null;console.warn("showOpenFilePicker failed, falling back to <input>:",c);const u=await Ut(e);return u?{name:u.name,bytes:u.bytes}:null}if(!o)return null;try{const c=await o.getFile(),i=new Uint8Array(await c.arrayBuffer());return{name:c.name,bytes:i,handle:o}}catch(c){console.warn("FSA read failed after a successful pick — opening the <input> fallback so the file still loads. The original error was:",c);const i=await Ut(e);return i?{name:i.name,bytes:i.bytes}:null}}const n=await Ut(e);return n?{name:n.name,bytes:n.bytes}:null}async function Hs(e,t){const a=new ArrayBuffer(t.byteLength);new Uint8Array(a).set(t);const n=await e.createWritable();await n.write(new Uint8Array(a)),await n.close()}async function pn(e,t,a){const n=window,o=new ArrayBuffer(e.byteLength);new Uint8Array(o).set(e);const c=new Uint8Array(o);if(n.showSaveFilePicker)try{const m=await n.showSaveFilePicker({suggestedName:t,types:[{description:a===".aki"?"Klang instrument":"Klang patch",accept:{"application/octet-stream":[a]}}]}),h=await m.createWritable();return await h.write(c),await h.close(),m}catch(m){if(m.name==="AbortError")return}const i=new Blob([c],{type:"application/octet-stream"}),u=URL.createObjectURL(i),f=document.createElement("a");f.href=u,f.download=t,document.body.appendChild(f),f.click(),document.body.removeChild(f),setTimeout(()=>URL.revokeObjectURL(u),1e3)}const hr="funklang.autosave.index",ct="funklang.autosave.",Us=30,Gs=6e4,nn=()=>{try{return typeof localStorage>"u"?null:localStorage}catch{return null}};function vr(e){const t=e.getItem(hr);if(!t)return[];try{const a=JSON.parse(t);return Array.isArray(a)?a.filter(n=>typeof n=="number"):[]}catch{return[]}}function Hn(e,t){e.setItem(hr,JSON.stringify(t))}function Un(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return typeof btoa=="function"?btoa(t):Buffer.from(t,"binary").toString("base64")}function gr(e){const t=typeof atob=="function"?atob(e):Buffer.from(e,"base64").toString("binary"),a=new Uint8Array(t.length);for(let n=0;n<t.length;n++)a[n]=t.charCodeAt(n);return a}function wr(e,t){if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function br(e,t=nn(),a=Date.now){if(!t)return null;const n=Wt(e),o=vr(t);if(o.length>0){const i=o[o.length-1],u=t.getItem(ct+i);if(u)try{const f=gr(u);if(wr(f,n))return i}catch{}}const c=a();try{t.setItem(ct+c,Un(n))}catch{if(o.length>0){const i=o.shift();t.removeItem(ct+i),Hn(t,o);try{t.setItem(ct+c,Un(n))}catch{return null}}else return null}for(o.push(c);o.length>Us;){const i=o.shift();t.removeItem(ct+i)}return Hn(t,o),c}function yr(e=nn()){if(!e)return[];const t=vr(e),a=[];for(const n of t){const o=e.getItem(ct+n);if(o)try{a.push({timestamp:n,bytes:gr(o)})}catch{}}return a.reverse(),a}function Er(e){return er(e.bytes)}function zs(e,t=nn(),a=Gs){if(!t)return()=>{};let n=null;const o=setInterval(()=>{try{const c=Wt(e());if(n&&wr(n,c))return;br(e(),t)!=null&&(n=c)}catch{}},a);return()=>clearInterval(o)}function Ws(e=nn()){return yr(e)[0]??null}function js(e,t){const a=e.querySelector("#revert-panel"),n=e.querySelector("#revert-list"),o=e.querySelector("#revert-close"),c=e.querySelector("#btn-revert");let i=[];const u=()=>!a.classList.contains("hidden"),f=()=>{a.classList.add("hidden"),a.setAttribute("aria-hidden","true")},m=S=>{const w=i[S];if(w)try{t.onRestore(Er(w))}catch(E){console.error("Failed to restore autosave",E)}},h=S=>{const w=Array.from(n.querySelectorAll(".revert-row"));if(!(S<0||S>=w.length)){for(const E of w)E.classList.remove("active");w[S].classList.add("active"),w[S].scrollIntoView({block:"nearest"}),m(S)}},p=S=>{const w=Array.from(n.querySelectorAll(".revert-row"));if(w.length===0)return;const E=Math.max(0,w.findIndex(R=>R.classList.contains("active"))),L=Math.max(0,Math.min(w.length-1,E+S));L!==E&&h(L)},y=()=>{br(t.getPatch()),i=yr(),n.innerHTML="",i.forEach((S,w)=>{const E=document.createElement("li");E.className="revert-row",w===0&&E.classList.add("active");const L=new Date(S.timestamp),R=w===0?"CURRENT":`${w} ${w===1?"save":"saves"} ago`;E.innerHTML=`<span class="revert-label">${R}</span><span class="revert-time">${L.toLocaleString()}</span>`,E.addEventListener("click",()=>h(w)),n.appendChild(E)}),a.classList.remove("hidden"),a.setAttribute("aria-hidden","false")};return c.addEventListener("click",y),o.addEventListener("click",f),document.addEventListener("keydown",S=>{if(u()){if(S.key==="Escape"){S.preventDefault(),f();return}S.key==="ArrowDown"?(S.preventDefault(),p(1)):S.key==="ArrowUp"&&(S.preventDefault(),p(-1))}}),a.addEventListener("wheel",S=>{u()&&(S.preventDefault(),p(S.deltaY>0?1:-1))},{passive:!1}),document.addEventListener("mousedown",S=>{if(!u())return;const w=S.target;a.contains(w)||c.contains(w)||f()}),{open:y,close:f,isOpen:u}}const Xs=1;function Sr(e){return e.slots.some(t=>He(t.fn))}function Gn(e,t){return Sr(e)&&e.loopLength>0?bs(t.bytes,e.loopOffset,e.loopLength,Xs):It(t.bytes)}function Gt(e,t,a){const n=e.slots[a];return n&&He(n.fn)&&t.bytes.length>0?It(t.bytes):t.slotTaps[a]??new Int16Array(0)}function Ys(e,t,a){if(a==null)return Gn(e,t);const n=e.slots[a];return n&&He(n.fn)?Gn(e,t):Gt(e,t,a)}function En(e){return e.slots.some(t=>t.fn!==0)}function mn(e){const t=e.instruments.findIndex(En);return t<0?0:t}function Zs(e){return!e.instruments.some(En)}function Js(e,t){const a=e.instruments[t];return!a||!En(a)}function Qs(e){return{activeIdx:0,selection:{instrIdx:0,slotIdx:null},outputTarget:{instrIdx:0,slotIdx:null},previewNote:e,audioEnabled:!0,patchFileName:"",patchFileHandle:void 0}}function el(e,t){return Number.isFinite(e)?Math.trunc(e/t):0}function tl(e,t,a,n,o){const c=e+t*a;return Math.max(n,Math.min(o,c))}function nl(e,t){return Number.isFinite(e)?Math.trunc(e/t):0}const rl=22,al=48,ol=8,sl=[1,10,100];function ll(e,t){const{params:a}=t;if(!a[t.activeIndex])return{close:()=>{},value:()=>0,index:()=>-1};let n=t.activeIndex,o=a[n],c=-1,i=null,u=null;const f=new Map,m=F=>f.has(F)?f.get(F):a[F].value,h=document.createElement("div");h.id="touch-tuner-overlay",h.className="touch-tuner-overlay",h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.innerHTML=`
    <div class="tt-panel">
      <div class="tt-head">
        <span class="tt-title">${t.title}</span>
        <button class="tt-close" id="touch-tuner-close" aria-label="Done">Done</button>
      </div>
      <div class="tt-wave" data-tt-wave><canvas data-tt-wave-cv width="420" height="84"></canvas></div>
      <div class="tt-phase" data-tt-phase></div>
      <div class="tt-active-value" data-tt-value></div>
      <div class="tt-slider" data-tt-slider></div>
      <div class="tt-rollers" data-tt-rollers></div>
    </div>`,e.appendChild(h);const p=F=>h.querySelector(F),y=p("[data-tt-value]"),S=p("[data-tt-phase]"),w=p("[data-tt-slider]"),E=p("[data-tt-rollers]"),L=p("[data-tt-wave-cv]"),R=()=>{t.wave&&Yt(L,t.wave(o),{width:L.width,height:L.height})},A=(F,Y)=>{const q=Math.max(o.min,Math.min(o.max,F));q!==m(n)&&(f.set(n,q),y.textContent=dt(q),u&&(u.textContent=dt(q)),t.apply(o,q),!Y&&i&&i.setValue(q),R())},x=F=>{const Y=a.length;n=(F%Y+Y)%Y,o=a[n];const q=m(n);S.innerHTML="",u=null;for(let G=0;G<Y;G++){if(a[G].slotIdx!==o.slotIdx)continue;const j=document.createElement("div");j.className="tt-prow"+(G===n?" active":""),j.dataset.idx=String(G),j.innerHTML=`<span class="tt-prow-name">${a[G].label}</span>
        <span class="tt-prow-val">${dt(m(G))}</span>`,S.appendChild(j),G===n&&(u=j.querySelector(".tt-prow-val"))}y.textContent=dt(q),w.innerHTML="",i=xt({label:"",value:q,min:o.min,max:o.max,step:o.step,scale:o.scale,onChange:G=>A(G,!0)}),i.el.classList.add("tt-knob"),i.el.addEventListener("pointerup",()=>t.sealUndo()),i.el.addEventListener("pointercancel",()=>t.sealUndo()),w.appendChild(i.el),E.innerHTML="";for(const G of sl)E.appendChild(il(G,()=>m(n),j=>A(j,!1),{min:o.min,max:o.max},t.sealUndo));R(),o.slotIdx!==c&&(c=o.slotIdx,t.onActiveChange?.(o.slotIdx))};let O=-1,M=0;S.addEventListener("pointerdown",F=>{O=F.pointerId,M=F.clientY;try{S.setPointerCapture(F.pointerId)}catch{}});const z=F=>{if(F.pointerId!==O)return;O=-1;const Y=M-F.clientY,q=nl(Y,al);if(q!==0){x(n+q);return}if(Math.abs(Y)<=ol){const j=F.target.closest(".tt-prow")?.dataset.idx;j!=null&&x(parseInt(j,10))}};S.addEventListener("pointerup",z),S.addEventListener("pointercancel",z);let C=!1;const $=()=>{C||(C=!0,document.removeEventListener("keydown",B,!0),h.remove(),t.onClose?.())},B=F=>{F.key==="Escape"&&(F.preventDefault(),$())};return document.addEventListener("keydown",B,!0),h.addEventListener("pointerdown",F=>{F.target===h&&$()}),p("#touch-tuner-close").addEventListener("click",$),x(n),{close:$,value:()=>m(n),index:()=>n}}function il(e,t,a,n,o){const c=document.createElement("div");c.className="tt-roller",c.dataset.step=String(e),c.innerHTML=`<span class="tt-roller-up">▲</span>
    <span class="tt-roller-mag">±${e}</span>
    <span class="tt-roller-dn">▼</span>`;let i=!1,u=-1,f=0,m=0;c.addEventListener("pointerdown",p=>{i=!0,u=p.pointerId,f=p.clientY,m=t();try{c.setPointerCapture(p.pointerId)}catch{}p.preventDefault(),c.classList.add("active")}),c.addEventListener("pointermove",p=>{if(!i||p.pointerId!==u)return;const y=el(f-p.clientY,rl);a(tl(m,y,e,n.min,n.max))});const h=p=>{p.pointerId===u&&(i=!1,u=-1,c.classList.remove("active"),o())};return c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h),c}function cl(e,t){const a=e.instruments[t];if(!a)return[];const n=[];for(let o=0;o<a.slots.length;o++){const c=a.slots[o];if(c.fn===0)continue;const i=Ze(c.fn);if(i)for(const u of i.params){const f=u.type;if(f.kind==="const-int"){const m=c.fn===17&&u.field==="val2Value",h=m?Math.max(2,(e.instruments[c.gain]?.sampleLength??f.max)-2):f.max;n.push({slotIdx:o,field:u.field,label:f.label,min:f.min,max:h,step:m?2:1,scale:f.scale??"linear",value:c[u.field]})}else if(f.kind==="var-or-const"){if((u.selector?c[u.selector]:0)!==0)continue;n.push({slotIdx:o,field:u.field,label:f.label,min:f.min,max:f.max,step:1,scale:f.scale??"linear",value:c[u.field]})}}}return n}function dl(e,t,a){return e.findIndex(n=>n.slotIdx===t&&n.field===a)}const _r=[{name:"C-",period:856},{name:"C#",period:808},{name:"D-",period:762},{name:"D#",period:720},{name:"E-",period:678},{name:"F-",period:640},{name:"F#",period:604},{name:"G-",period:570},{name:"G#",period:538},{name:"A-",period:508},{name:"A#",period:480},{name:"B-",period:453}],ul=70937892e-1;function zn(e){return Math.round(ul/e*2)}function fl(){const e=[];for(let t=1;t<=3;t++)for(const a of _r)e.push(`${a.name}${t}`);return e}const kr=fl(),pl="C-3";function ml(e){const t=e.slice(0,2),a=e.slice(2),n=parseInt(a,10),o=_r.find(i=>i.name===t);if(!o||!Number.isFinite(n))return zn(856);const c=zn(o.period);return n===1?Math.round(c/4):n===2?Math.round(c/2):c}const hl=80,Ar="funklang.previewNote";function vl(){try{const e=localStorage.getItem(Ar);if(e&&kr.includes(e))return e}catch{}return pl}function gl(e){try{localStorage.setItem(Ar,e)}catch{}}function wl(e){for(let t=0;t<e.patch.instruments.length;t++){const a=e.patch.instruments[t],n=a.slots.reduce((o,c)=>o+(c.fn!==0?1:0),0);n>Xe&&console.warn(`[funklang] instrument ${t+1} "${a.name}" has ${n} filled slots (editor cap is ${Xe}); existing slots remain editable but no new slots can be inserted until some are removed.`)}}function bl(e){const t=new ra(On()),a=new sa(t),n=new Xa,o=Qs(vl());let c=Cn(t.patch);const i=kr.map(s=>`<option value="${s}"${s===o.previewNote?" selected":""}>${s}</option>`).join("");e.innerHTML=`
    <div class="app">
      <header>
        <div class="brand"><div class="dot"></div><span>FUNKLANG.WEB</span></div>
        <div class="menu">
          <button id="menu-toggle" class="menu-toggle" aria-label="Menu" aria-expanded="false" title="Menu">☰</button>
          <div class="menu-items">
          <button id="btn-close" title="Close the current patch — gives you a blank project ready to edit. Disabled when nothing has been done.">CLOSE</button>
          <button id="btn-open">OPEN&nbsp;PATCH</button>
          <button id="btn-save">SAVE</button>
          <button id="btn-save-as">SAVE&nbsp;AS</button>
          <button id="btn-revert" title="Browse autosaves (snapshot every minute to localStorage)">REVERT&nbsp;AUTOSAVE</button>
          <button id="btn-export-code" title="Generate m68k asm + C + the exact Amiga .bin for this patch — entirely in the browser">CODE</button>
          <label class="base-toggle-wrap" title="Display numbers as decimal or hexadecimal everywhere">
            <span class="base-toggle-label">BASE</span>
            <select id="display-base">
              <option value="dec">DEC</option>
              <option value="hex">HEX</option>
            </select>
          </label>
          <label class="note-select-wrap" title="Audition note (playback rate)">
            <span class="note-select-label">NOTE</span>
            <select id="note-select">${i}</select>
          </label>
          <div class="output-select-wrap" title="Which signal is sent to the audio output">
            <span class="output-select-label">OUTPUT</span>
            <button id="btn-output-master" class="output-master active" title="Route the active instrument's final v1 output to playback. Grayed out when a per-slot 🔊 is the current output.">MASTER&nbsp;V1</button>
            <button id="btn-audio-toggle" class="audio-toggle on" title="Audio on — click to mute (changes still re-render). Spacebar replays.">▶</button>
          </div>
          <button id="btn-help" class="help-btn" title="Keyboard shortcuts (?)">?</button>
          </div>
        </div>
        <div class="file-info">
          <span class="file-name" id="file-name">(no patch)</span>
        </div>
      </header>
      ${eo()}
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-title" title="Instruments. On a narrow screen this collapses to a rail of numbers — drag to roll the selection, tap a number to pick it.">
          <span class="sb-title-full">PATCH · INSTRUMENTS</span>
        </div>
        <ul class="instr-list" id="instr-list"></ul>
      </aside>
      <main id="main-area"></main>
      <footer>
        <button id="size-status" class="size-status" title="Click for size breakdown">—</button>
        <div class="footer-status">
          <span class="k">selected →</span>
          <span class="selection" id="selection-label">—</span>
          <span class="k">output →</span>
          <span class="output" id="output-label">—</span>
        </div>
        <div class="footer-right"><span class="blink">●</span><span>READY</span></div>
      </footer>
      <aside id="revert-panel" class="revert-panel hidden" aria-hidden="true">
        <div class="revert-head">
          <span>AUTOSAVES</span>
          <button class="revert-close" id="revert-close" aria-label="Close">✕</button>
        </div>
        <div class="revert-hint">Click an entry to load it. The first row is your CURRENT state, captured when you opened this panel — click it to bail out without changing anything.</div>
        <ul class="revert-list" id="revert-list"></ul>
      </aside>
      <input id="hidden-file-input" type="file" accept=".akp" style="display:none" />
    </div>
  `;const u=e.querySelector("#instr-list"),f=e.querySelector("#sidebar"),m=e.querySelector("#file-name"),h=e.querySelector("#main-area"),p=e.querySelector("#hidden-file-input"),y=e.querySelector("#selection-label"),S=e.querySelector("#output-label"),w=e.querySelector("#btn-output-master"),E=26;let L=-1,R=0,A=0,x=!1;f.addEventListener("pointerdown",s=>{if(s.pointerType==="touch"){L=s.pointerId,R=s.clientY,A=0,x=!1;try{f.setPointerCapture(s.pointerId)}catch{}}}),f.addEventListener("pointermove",s=>{if(s.pointerId!==L)return;Math.abs(s.clientY-R)>6&&(x=!0);const N=Math.round((s.clientY-R)/E),I=N-A;if(I===0)return;const D=I>0?1:-1;for(let W=0;W<Math.abs(I);W++)$e(D,{play:!0});A=N,f.querySelector(".instr-row.active")?.scrollIntoView({block:"nearest"})});const O=s=>{s.pointerId===L&&(L=-1)};f.addEventListener("pointerup",O),f.addEventListener("pointercancel",O),f.addEventListener("click",s=>{x&&(s.stopPropagation(),s.preventDefault(),x=!1)},!0);let M=null,z=null,C=null,$=null,B=null,F=null;const Y=()=>{c=Cn(t.patch)},q=()=>{const s=t.patch.instruments[o.outputTarget.instrIdx];if(!s){o.outputTarget={instrIdx:o.activeIdx,slotIdx:null};return}if(o.outputTarget.slotIdx!=null){const N=s.slots[o.outputTarget.slotIdx];(!N||N.fn===0)&&(o.outputTarget={instrIdx:o.outputTarget.instrIdx,slotIdx:null})}},G=(s,N,I)=>{const D=cl(t.patch,s),W=dl(D,N,I);if(W<0)return;const Q=t.patch.instruments[s]?.slots[N],oe=Q?Ze(Q.fn)?.name??"":"";ll(e,{title:`INSTR ${String(s+1).padStart(2,"0")} · ${oe}`,params:D,activeIndex:W,apply:(re,le)=>t.setSlotParam(s,re.slotIdx,re.field,le),sealUndo:()=>a.sealCoalesce(),wave:re=>{const le=t.patch.instruments[s];return le?Gt(le,Lt(t.patch,s),re.slotIdx):new Int16Array(0)},onActiveChange:re=>{o.selection={instrIdx:s,slotIdx:re},Le(),xe()}})},j=(s,N)=>{if(!N.contains(s))return null;const I=[];let D=s;for(;D&&D!==N;){let W=D.tagName.toLowerCase();for(const Q of Array.from(D.attributes))Q.name.startsWith("data-")&&(W+=`[${Q.name}="${CSS.escape(Q.value)}"]`);if(!W.includes("[")&&D.classList.length>0)for(const Q of Array.from(D.classList))W+=`.${CSS.escape(Q)}`;I.unshift(W),D=D.parentElement}return I.join(" > ")},me=()=>{const s=document.activeElement,N=s?j(s,h):null,D=$===o.activeIdx?M?.scrollTop??0:0;if(h.innerHTML="",!t.patch.instruments[o.activeIdx]){M=null,$=null,C=null;return}const Q=document.createElement("div");h.appendChild(Q),lo(Q,t,o.activeIdx,{onImportAki:()=>{Re()},onExportAki:()=>{Z()},onRemove:()=>he(o.activeIdx)});const oe=document.createElement("div");oe.className="wave-viewer",h.appendChild(oe),C=$s(oe,{onLoopChange:(le,Dt)=>{const We=t.patch.instruments[o.activeIdx];if(!We)return;const St=Jt(We.sampleLength,le),Ft=wn(We.sampleLength,St);St!==We.loopOffset&&t.setInstrumentField(o.activeIdx,"loopOffset",St),Ft!==We.loopLength&&t.setInstrumentField(o.activeIdx,"loopLength",Ft)},onLoopCommit:()=>{ve({kind:"structure",instrIdx:o.activeIdx})}});const re=document.createElement("div");if(re.className="slot-grid-host",h.appendChild(re),M=re,$=o.activeIdx,fr(re,t,o.activeIdx,{selectedSlot:o.selection.instrIdx===o.activeIdx?o.selection.slotIdx:null,outputSlot:o.outputTarget.slotIdx,outputInstr:o.outputTarget.instrIdx,onSelect:le=>{o.selection={instrIdx:o.activeIdx,slotIdx:le},Le(),xe()},onSetOutput:(le,Dt)=>{o.outputTarget={instrIdx:le,slotIdx:Dt},Be(),Te(),xe(),Ge(),et({force:!0})},onTuneParam:G}),Ge(),Te(),xe(),N){const le=h.querySelector(N);le&&le.focus()}D>0&&M&&(M.scrollTop=D)},Le=()=>{if(!M)return;const s=M.querySelectorAll(".slots > .slot-wrap > .slot");for(const N of Array.from(s)){const I=N,D=parseInt(I.dataset.slot??"-1",10),W=o.selection.instrIdx===o.activeIdx&&D===o.selection.slotIdx;I.classList.toggle("selected",W),I.classList.toggle("active",W)}},Be=()=>{if(!M)return;const s=M.querySelectorAll(".slots > .slot-wrap > .slot");for(const N of Array.from(s)){const I=N,D=parseInt(I.dataset.slot??"-1",10),W=o.outputTarget.instrIdx===o.activeIdx&&D===o.outputTarget.slotIdx;I.classList.toggle("output-target",W);const Q=I.querySelector(".col-num");if(Q){const re=Q.querySelector(".out-glyph");if(W&&!re){const le=document.createElement("span");le.className="out-glyph",le.title="Playback output target",le.textContent="►",Q.prepend(le)}else!W&&re&&re.remove()}const oe=I.querySelector("[data-output-btn]");oe&&(oe.classList.toggle("active",W),oe.title=W?"Currently the playback output":"Set as playback output")}},Te=()=>{const s=o.outputTarget.instrIdx===o.activeIdx&&o.outputTarget.slotIdx==null;w.classList.toggle("active",s),w.classList.toggle("dimmed",!s)},Pe=(s,N={})=>{const I=t.patch.instruments.length;let D=Math.max(0,Math.min(I-1,s));D!==o.activeIdx&&(o.activeIdx=D,o.selection={instrIdx:D,slotIdx:null},o.outputTarget={instrIdx:D,slotIdx:null},ve({kind:"select"},{audition:N.play}))},$e=(s,N={})=>{const I=t.patch.instruments,D=I.length;if(D===0)return;const W=s>0?1:-1;let Q=o.activeIdx;for(let oe=0;oe<D;oe++){Q=(Q+W+D)%D;const re=I[Q];if(re&&re.slots.some(le=>le.fn!==0)){Pe(Q,N);return}}};let de=!1;const Re=async()=>{if(!de){de=!0;try{const s=await Ut(".aki");if(!s)return;const N=ga(s.bytes),I=s.name.replace(/\.aki$/i,"");N.name||(N.name=I),t.patch.instruments[o.activeIdx]=N,ve({kind:"structure",instrIdx:o.activeIdx})}finally{setTimeout(()=>{de=!1},300)}}};let T=!1;const Z=async()=>{if(!T){T=!0;try{const s=t.patch.instruments[o.activeIdx];if(!s)return;const N=wa(s),I=(s.name||`instr_${o.activeIdx+1}`).replace(/[^\w.-]+/g,"_");await pn(N,`${I}.aki`,".aki")}finally{setTimeout(()=>{T=!1},300)}}},fe=()=>{if(o.patchFileName)return!0;for(const s of t.patch.instruments)if(s.slots.some(N=>N.fn!==0))return!0;return!1},Ue=()=>{const s=e.querySelector("#btn-close");s&&(s.disabled=!fe())},he=s=>{const N=t.patch.instruments[s];if(!N)return;const I=N.name||`instrument ${String(s+1).padStart(2,"0")}`;confirm(`Remove "${I}" — clears the name, sample length and all slots. Cannot be undone with Ctrl+Z. Continue?`)&&(t.patch.instruments[s]=Zt(),ve({kind:"structure",instrIdx:s}))},Ct=(s,N)=>{const I=D=>na(D,s,N);o.activeIdx=I(o.activeIdx),o.selection={instrIdx:I(o.selection.instrIdx),slotIdx:o.selection.slotIdx},o.outputTarget={instrIdx:I(o.outputTarget.instrIdx),slotIdx:o.outputTarget.slotIdx},t.moveInstrument(s,N)},Je=()=>{Qa(u,t.patch,o.activeIdx,{onPick:s=>Pe(s,{play:!0}),onDelete:he,onMove:Ct}),Ue()};u.addEventListener("wheel",s=>{s.preventDefault(),$e(s.deltaY>0?1:-1,{play:!0})},{passive:!1});function Vt(s,N){const I=new Array(N.slotTaps.length);for(let D=0;D<N.slotTaps.length;D++)I[D]=Gt(s,N,D);return I}let Qe=null;const rn=s=>{Qe&&clearTimeout(Qe),Qe=setTimeout(()=>{Qe=null,Ge(),tt()},hl)},Ge=()=>{const s=t.patch.instruments[o.activeIdx];if(s){try{B=Lt(t.patch,o.activeIdx),F=null}catch(N){if(N instanceof vn)F=N,B=null;else throw N}if(M&&B){Fn(M,Vt(s,B));const N=Is(M),I=new Map;for(const{instrIdx:D,host:W}of N){let Q=I.get(D);if(!Q)try{const oe=Lt(t.patch,D),re=t.patch.instruments[D];Q=Vt(re,oe),I.set(D,Q)}catch(oe){if(!(oe instanceof vn))throw oe;continue}Fn(W,Q)}}if(C){const N=B?It(B.bytes):null,I=o.outputTarget.instrIdx===o.activeIdx&&o.outputTarget.slotIdx!=null&&B?Gt(s,B,o.outputTarget.slotIdx):N,D=Sr(s);C.setSample(I,{loopOffset:s.loopOffset,loopLength:s.loopLength,showLoop:D,instrumentLength:s.sampleLength})}F&&Tt(F)}},Tt=s=>{if(!M)return;const N=document.createElement("div");N.className="cycle-chip",N.textContent=`cyclic clone chain: ${s.chain.join(" → ")}`,M.prepend(N)},ht=e.querySelector(".brand"),Pt=()=>{ht&&ht.classList.toggle("audio-on",o.audioEnabled)},et=(s={})=>{if(!o.audioEnabled&&!s.force)return;let N=B,I=t.patch.instruments[o.activeIdx];if(o.outputTarget.instrIdx!==o.activeIdx)try{N=Lt(t.patch,o.outputTarget.instrIdx),I=t.patch.instruments[o.outputTarget.instrIdx]}catch{return}if(!N||!I)return;const D=Ys(I,N,o.outputTarget.slotIdx);!D||D.length===0||n.play(D,ml(o.previewNote))},tt=()=>et(),ve=(s,N={})=>{switch(s.kind){case"reset":t.events.emit({instrIdx:-1,kind:"reset"});break;case"structure":t.events.emit({instrIdx:s.instrIdx,kind:"structure"});break;case"select":me(),Je();break}N.audition&&tt()},Mt=(s={})=>{!o.audioEnabled&&!s.force||(B||Ge(),et({force:!!s.force}))},xe=()=>{const s=String(o.selection.instrIdx+1).padStart(2,"0");if(o.selection.slotIdx==null)y.textContent=`instr ${s} / —`;else{const D=t.patch.instruments[o.selection.instrIdx]?.slots[o.selection.slotIdx],W=D&&D.outVar>0?` · v${D.outVar}`:"";y.textContent=`instr ${s} / slot ${String(o.selection.slotIdx+1).padStart(2,"0")}${W}`}const N=String(o.outputTarget.instrIdx+1).padStart(2,"0");if(o.outputTarget.slotIdx==null)S.textContent=`instr ${N} / final`;else{const D=t.patch.instruments[o.outputTarget.instrIdx]?.slots[o.outputTarget.slotIdx],W=D&&D.outVar>0?` · v${D.outVar}`:"";S.textContent=`instr ${N} / slot ${String(o.outputTarget.slotIdx+1).padStart(2,"0")}${W}`}z?.refresh()};w.addEventListener("click",()=>{o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},Be(),Te(),xe(),Ge(),et({force:!0})}),z=Fs(e,t),t.events.on(s=>{if(s.kind==="reset"){Y(),q(),me(),Je();return}s.kind==="structure"&&(Y(),q(),Je()),s.kind==="meta"&&Je(),(s.instrIdx===o.activeIdx||o.outputTarget.instrIdx===s.instrIdx||Ya(c,s.instrIdx).has(o.activeIdx))&&(s.kind==="structure"&&me(),rn())}),a.on(()=>{});const Ie=to(e),ne=Bs(e);e.querySelector("#btn-export-code")?.addEventListener("click",()=>ne.open(t.patch));const an=e.querySelector("header"),Oe=e.querySelector(".menu"),Me=e.querySelector("#menu-toggle"),nt=e.querySelector(".menu-items"),rt=s=>{Oe.classList.toggle("open",s),Me.setAttribute("aria-expanded",s?"true":"false")},De=()=>{Oe.classList.remove("collapsed");const s=nt.scrollWidth>nt.clientWidth+1;Oe.classList.toggle("collapsed",s),s||rt(!1)};Me.addEventListener("click",s=>{s.stopPropagation(),rt(!Oe.classList.contains("open"))}),nt.addEventListener("click",s=>{Oe.classList.contains("collapsed")&&s.target.closest("button")&&rt(!1)}),document.addEventListener("click",s=>{Oe.classList.contains("open")&&!Oe.contains(s.target)&&rt(!1)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>De()).observe(an),De();const Ne=window;Ne.__funklangKeydown&&document.removeEventListener("keydown",Ne.__funklangKeydown),Ne.__funklangBeforeUnload&&window.removeEventListener("beforeunload",Ne.__funklangBeforeUnload);const at=s=>{if(s.defaultPrevented)return;const N=document.activeElement,I=s.target,D=re=>!!re&&(re.isContentEditable||re.tagName==="INPUT"||re.tagName==="TEXTAREA"||re.tagName==="SELECT"),W=D(N)||D(I);if(s.key==="Escape"&&Ie.isOpen()){s.preventDefault(),Ie.hide();return}if(s.key==="?"&&!W&&!s.ctrlKey&&!s.metaKey){s.preventDefault(),Ie.toggle();return}if((s.key===" "||s.code==="Space")&&!W){s.preventDefault(),Mt({force:!0});return}const Q=!e.querySelector("#revert-panel")?.classList.contains("hidden");if(!W&&!Q&&(s.key==="ArrowUp"||s.key==="ArrowDown")){s.preventDefault(),$e(s.key==="ArrowDown"?1:-1,{play:!0});return}if(s.ctrlKey||s.metaKey){if(s.key==="s"||s.key==="S"){s.preventDefault(),s.shiftKey?bt():wt();return}W||(s.key==="z"||s.key==="Z"?s.shiftKey?(s.preventDefault(),a.redo()):(s.preventDefault(),a.undo()):(s.key==="y"||s.key==="Y")&&(s.preventDefault(),a.redo()))}};Ne.__funklangKeydown=at,document.addEventListener("keydown",at);const vt=s=>{(o.patchFileName!==""||t.patch.instruments.some(I=>I.slots.length>0))&&(s.preventDefault(),s.returnValue="")};Ne.__funklangBeforeUnload=vt,window.addEventListener("beforeunload",vt);const ot=(s,N,I)=>{t.patch=er(N),ln(t.patch),o.patchFileName=s,o.patchFileHandle=I,m.textContent=o.patchFileName,o.activeIdx=mn(t.patch),o.selection={instrIdx:o.activeIdx,slotIdx:null},o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},wl(t),ve({kind:"reset"})};p.addEventListener("change",async()=>{const s=p.files?.[0];s&&ot(s.name,new Uint8Array(await s.arrayBuffer()),void 0)});let gt=!1;e.querySelector("#btn-open").addEventListener("click",async()=>{if(!gt){gt=!0;try{const s=await Ks(".akp","Klang patch");if(!s)return;ot(s.name,s.bytes,s.handle)}finally{setTimeout(()=>{gt=!1},300)}}});const Ce=e.querySelector("#btn-close");Ce.addEventListener("click",()=>{if(Ce.disabled)return;const s=o.patchFileName||"this patch";confirm(`Close ${s}? Unsaved changes will be lost. (Autosaves stay available under REVERT AUTOSAVE.)`)&&(t.patch=On(),o.patchFileName="",o.patchFileHandle=void 0,m.textContent="(no patch)",o.activeIdx=0,o.selection={instrIdx:0,slotIdx:null},o.outputTarget={instrIdx:0,slotIdx:null},ve({kind:"reset"}))});const ze=e.querySelector("#btn-audio-toggle"),H=()=>{ze.classList.toggle("on",o.audioEnabled),ze.classList.toggle("off",!o.audioEnabled),ze.title=o.audioEnabled?"Audio on — click to mute (changes still re-render). Spacebar replays.":"Audio muted — click to unmute.",Pt()};ze.addEventListener("click",s=>{if(s.shiftKey){const W=new Int16Array(17640),Q=440;for(let oe=0;oe<17640;oe++)W[oe]=Math.round(Math.sin(oe/22050*2*Math.PI*Q)*16e3);console.log("[funklang] test tone: 440 Hz sine, 0.8s, peak ±16000"),n.play(W,22050);return}o.audioEnabled=!o.audioEnabled,o.audioEnabled||n.stop(),H()}),H(),e.addEventListener("click",s=>{const N=s.target;if(!N)return;const I=N.closest("button");if(I&&I instanceof HTMLElement){queueMicrotask(()=>I.blur());return}N.tagName==="SELECT"&&queueMicrotask(()=>N.blur())});let Ke=!1;const wt=async()=>{if(!Ke){Ke=!0;try{const s=Wt(t.patch);if(o.patchFileHandle)try{await Hs(o.patchFileHandle,s);return}catch{}const N=o.patchFileName||"patch.akp",I=await pn(s,N,".akp");if(I){o.patchFileHandle=I;try{const D=await I.getFile();o.patchFileName=D.name,m.textContent=o.patchFileName}catch{}}}finally{setTimeout(()=>{Ke=!1},300)}}},bt=async()=>{if(!Ke){Ke=!0;try{const s=Wt(t.patch),N=o.patchFileName||"patch.akp",I=await pn(s,N,".akp");if(I){o.patchFileHandle=I;try{const D=await I.getFile();o.patchFileName=D.name,m.textContent=o.patchFileName}catch{}}}finally{setTimeout(()=>{Ke=!1},300)}}};e.querySelector("#btn-save-as").addEventListener("click",()=>{bt()}),e.querySelector("#btn-save").addEventListener("click",()=>{wt()});const yt=e.querySelector("#note-select");yt.addEventListener("change",()=>{o.previewNote=yt.value,gl(o.previewNote),tt()}),Ye(yt);const Et=Ws();if(Et&&Zs(t.patch))try{t.patch=Er(Et),ln(t.patch),o.activeIdx=mn(t.patch),o.selection={instrIdx:o.activeIdx,slotIdx:null},o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},ve({kind:"reset"})}catch{}zs(()=>t.patch),js(e,{getPatch:()=>t.patch,onRestore:s=>{t.patch=s,ln(t.patch),Js(t.patch,o.activeIdx)&&(o.activeIdx=mn(t.patch)),o.selection={instrIdx:o.activeIdx,slotIdx:null},o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},ve({kind:"reset"},{audition:!0})}});const st=e.querySelector("#display-base");st.value=no(),st.addEventListener("change",()=>{ro(st.value==="hex"?"hex":"dec")}),Ye(st),ao(()=>{ve({kind:"select"})}),ve({kind:"select"});const lt=Object.create(t);lt.moveInstrument=Ct,window.__funklangModel=lt}bl(document.getElementById("app"));
