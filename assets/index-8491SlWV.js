(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const i of c.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=a(o);fetch(o.href,c)}})();class jr{listeners=new Set;on(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}emit(t){for(const a of[...this.listeners])a(t)}}const Gt=47110815,mn=Gt+1,ut=31,ie=20,Xe=16,ft=8;function It(){return{outVar:0,fn:0,instance:0,freq:0,freqVal:0,gain:0,gainVal:0,width:0,widthVal:0,val1:0,val1Value:0,val2:0,val2Value:0}}const Xr=12*1024;function Yt(e=""){return{name:e,sampleLength:0,loopOffset:0,loopLength:0,slots:[]}}function Wn(e=""){return{name:e,data:new Int8Array(0)}}function On(){const e=[];for(let a=0;a<ut;a++)e.push(Yt());const t=[];for(let a=0;a<ft;a++)t.push(Wn());return{instruments:e,importedSamples:t}}function jn(e){return e<=0?0:e>>>2<<1}function Xn(e){return e<=2?0:e-2}function Zt(e,t){if(e<=2)return 0;const a=jn(e),r=Xn(e);let o=Math.max(a,Math.min(r,t|0));return o&1&&(o-=1),o<a&&(o=a),o>r&&(o=r),o}function wn(e,t){return Math.max(0,e-t)}const Yr=[{value:0,label:"LP"},{value:1,label:"HP"},{value:2,label:"BP"},{value:3,label:"Notch"}],Zr=[{value:0,label:"LP"},{value:1,label:"HP"}],Jr=[{value:0,label:"fwd"},{value:1,label:"rev"}],bn=[{code:1,name:"vol",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!0}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:255,label:"gain"}}]},{code:2,name:"osc_saw",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:3,name:"osc_tri",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:4,name:"osc_sine",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:5,name:"osc_pulse",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}},{field:"widthVal",selector:"width",type:{kind:"var-or-const",min:0,max:127,label:"duty"}}]},{code:6,name:"osc_noise",category:"osc",params:[{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:7,name:"enva",category:"env",params:[{field:"val1Value",selector:"val1",type:{kind:"var-or-const",min:0,max:127,label:"attack"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:8,name:"envd",category:"env",params:[{field:"val1Value",selector:"val1",type:{kind:"var-or-const",min:0,max:127,label:"decay"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"sustain"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:9,name:"add",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2"}}]},{code:10,name:"mul",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!0}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2",display:"fractional"}}]},{code:11,name:"dly_cyc",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:12,name:"cmb_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:13,name:"reverb",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:14,name:"ctrl",category:"ctrl",description:"Scales an audio signal (-32768..32767) down to a 0..127 control range — useful for feeding an oscillator output into a filter cutoff or similar param input.",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}}]},{code:15,name:"sv_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"reso"}},{field:"gain",type:{kind:"enum",options:Yr,label:"mode"}}]},{code:16,name:"distortion",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"gain"}}]},{code:17,name:"clone",category:"cross",crossInstrument:!0,params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:-16384,max:32830,label:"transpose"}},{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"gainVal",type:{kind:"enum",options:Jr,label:"dir"}},{field:"val2Value",type:{kind:"const-int",min:0,max:32767,label:"offset"}}]},{code:18,name:"chordgen",category:"cross",crossInstrument:!0,params:[{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"freq",type:{kind:"const-int",min:0,max:12,label:"note1"}},{field:"width",type:{kind:"const-int",min:0,max:12,label:"note2"}},{field:"val1",type:{kind:"const-int",min:0,max:12,label:"note3"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"shift"}}]},{code:19,name:"sample_hold",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"step"}}]},{code:20,name:"imported",category:"cross",description:"Plays an externally imported sample. NOT YET IMPLEMENTED in funklang.",unsupported:!0,params:[{field:"gain",type:{kind:"sample-ref",label:"sample"}}]},{code:21,name:"onepole_flt",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"gain",type:{kind:"enum",options:Zr,label:"mode"}}]},{code:22,name:"loop_gen",category:"cross",postRender:!0,params:[]},{code:23,name:"adsr",category:"env",params:[{field:"val2Value",type:{kind:"const-int",min:0,max:255,label:"attack"}},{field:"val1Value",type:{kind:"const-int",min:0,max:255,label:"decay"}},{field:"widthVal",type:{kind:"const-int",min:0,max:127,label:"sustain"}},{field:"freqVal",type:{kind:"const-int",min:0,max:255,label:"release"}},{field:"gainVal",type:{kind:"const-int",min:0,max:128,label:"gain"}}]},{code:24,name:"vocoder",category:"cross",description:"Vocoder — modulator × carrier. NOT IMPLEMENTED in funklang (no codegen case in synthnodes.h either). Not planned.",unsupported:!0,params:[{field:"val1",type:{kind:"var-source",label:"mod",allowNone:!1}},{field:"val2",type:{kind:"var-source",label:"carrier",allowNone:!1}}]}],Jt=new Map;for(const e of bn)Jt.set(e.code,e);function Ze(e){return Jt.get(e)}function Yn(e){return Jt.get(e)?.crossInstrument===!0}function He(e){return Jt.get(e)?.postRender===!0}const Qr={1:{gainVal:128},2:{freqVal:50,gainVal:64},3:{freqVal:50,gainVal:64},4:{freqVal:50,gainVal:64},5:{freqVal:50,gainVal:64,widthVal:63},6:{gainVal:64},7:{val1Value:16,gainVal:64},8:{val1Value:16,val2Value:64,gainVal:64},9:{val1:1,val2Value:0},11:{gainVal:128},12:{gainVal:64},13:{val2Value:64,gainVal:64},15:{freqVal:16,val2Value:16},16:{gainVal:64},19:{gainVal:8}};function Zn(e,t){const a=Qr[t];return a?{...e,...a}:e}function ea(e,t){const a=Ze(t),r=["freq","freqVal","gain","gainVal","width","widthVal","val1","val1Value","val2","val2Value"],o=new Set;if(a)for(const i of a.params)o.add(i.field),i.selector&&o.add(i.selector);const c={...e,fn:t};for(const i of r)o.has(i)||(c[i]=0);return c}function ta(e,t,a){return t===a?e:e===t?a:t<e&&e<=a?e-1:a<=e&&e<t?e+1:e}class na{constructor(t){this.patch=t}events=new jr;setSlotParam(t,a,r,o){const i=this.instr(t).slots[a];if(!i)throw new RangeError(`slot index out of range: ${a}`);i[r]=o,r==="fn"||r==="outVar"?this.events.emit({instrIdx:t,kind:"structure"}):this.events.emit({instrIdx:t,kind:"param",coalesceKey:{instrIdx:t,slotIdx:a,field:String(r)}})}insertSlot(t,a,r){const o=this.instr(t);if(o.slots.length>=ie)throw new RangeError(`cannot insert: instrument already has ${ie} slots`);const c=Math.max(0,Math.min(a,o.slots.length));o.slots.splice(c,0,r),this.events.emit({instrIdx:t,kind:"structure"})}removeSlot(t,a){const r=this.instr(t);a<0||a>=r.slots.length||(r.slots.splice(a,1),this.events.emit({instrIdx:t,kind:"structure"}))}moveSlot(t,a,r){const o=this.instr(t);if(a<0||a>=o.slots.length)return;const[c]=o.slots.splice(a,1);if(!c)return;const i=Math.max(0,Math.min(r,o.slots.length));o.slots.splice(i,0,c),this.events.emit({instrIdx:t,kind:"structure"})}setInstrumentField(t,a,r){const o=this.instr(t);if(a==="sampleLength"&&typeof r=="number"){const i=r|0;r=Math.max(0,i-(i&1))}const c=o.sampleLength;if(o[a]=r,a==="sampleLength"){const i=o.sampleLength;c>0&&i>0&&o.loopOffset>0&&c!==i&&(o.loopOffset=Math.round(o.loopOffset*i/c));const d=Zt(o.sampleLength,o.loopOffset);d!==o.loopOffset&&(o.loopOffset=d);const f=Math.max(0,o.sampleLength-o.loopOffset);f!==o.loopLength&&(o.loopLength=f)}this.events.emit({instrIdx:t,kind:"meta",coalesceKey:{instrIdx:t,slotIdx:-1,field:String(a)}})}moveInstrument(t,a){const r=this.patch.instruments.length;if(t<0||t>=r||a<0||a>=r||t===a)return;const o=this.patch.instruments.slice(),[c]=this.patch.instruments.splice(t,1);if(!c)return;this.patch.instruments.splice(a,0,c);const i=new Map;for(let d=0;d<r;d++)i.set(d,this.patch.instruments.indexOf(o[d]));for(let d=0;d<r;d++){const f=this.patch.instruments[d];for(const m of f.slots){if(!Yn(m.fn))continue;const h=i.get(m.gain)??m.gain;m.gain=h<d?h:0}}this.events.emit({instrIdx:a,kind:"structure"})}instr(t){if(t<0||t>=ut)throw new RangeError(`instrument index out of range: ${t}`);const a=this.patch.instruments[t];if(!a)throw new RangeError(`instrument missing at index: ${t}`);return a}}const ra=600;function aa(e,t){return e.instrIdx===t.instrIdx&&e.slotIdx===t.slotIdx&&e.field===t.field}class oa{constructor(t,a={}){this.model=t,this.coalesceWindowMs=a.coalesceWindowMs??ra,this.now=a.now??(()=>Date.now()),this.baseline=structuredClone(t.patch),t.events.on(r=>this.onEvent(r))}past=[];future=[];baseline;lastKey=null;lastEventAt=0;restoring=!1;coalesceWindowMs;now;listeners=new Set;on(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notify(){for(const t of[...this.listeners])t()}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}onEvent(t){if(this.restoring)return;const a=t,r=this.now(),o=a.kind==="param"||a.kind==="meta",c=o?a.coalesceKey??null:null;let i=!0;o&&c&&this.lastKey&&aa(c,this.lastKey)&&r-this.lastEventAt<=this.coalesceWindowMs&&(i=!1),i?(this.past.push(this.baseline),this.baseline=structuredClone(this.model.patch),this.future=[],this.lastKey=c):this.baseline=structuredClone(this.model.patch),this.lastEventAt=r}sealCoalesce(){this.lastKey=null}undo(){if(!this.canUndo())return;const t=this.past.pop();this.future.push(structuredClone(this.model.patch)),this.restore(t),this.lastKey=null}redo(){if(!this.canRedo())return;const t=this.future.pop();this.past.push(structuredClone(this.model.patch)),this.restore(t),this.lastKey=null}restore(t){this.restoring=!0;try{this.model.patch=structuredClone(t),this.baseline=structuredClone(t),this.model.events.emit({instrIdx:-1,kind:"reset"})}finally{this.restoring=!1}this.notify()}}const sa=new TextEncoder,la=new TextDecoder("utf-8",{fatal:!0});class Jn{bytes;off;view;constructor(t){this.bytes=t,this.off=0,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength)}get length(){return this.bytes.length}get eof(){return this.off>=this.bytes.length}need(t){if(this.off+t>this.bytes.length)throw new RangeError(`unexpected EOF: needed ${t} bytes at offset ${this.off} (have ${this.bytes.length-this.off})`);const a=this.off;return this.off+=t,a}u8(){const t=this.need(1);return this.view.getUint8(t)}i8(){const t=this.need(1);return this.view.getInt8(t)}i16(){const t=this.need(2);return this.view.getInt16(t,!0)}u16(){const t=this.need(2);return this.view.getUint16(t,!0)}i32(){const t=this.need(4);return this.view.getInt32(t,!0)}u32(){const t=this.need(4);return this.view.getUint32(t,!0)}bytes_(t){const a=this.need(t);return this.bytes.slice(a,a+t)}cstr(){let t=0,a=0;for(;;){const o=this.u8();if(t|=(o&127)<<a,!(o&128))break;if(a+=7,a>35)throw new RangeError(`malformed 7-bit length prefix at offset ${this.off}`)}const r=this.need(t);return la.decode(this.bytes.subarray(r,r+t))}}class Qn{chunks=[];len=0;get length(){return this.len}push(t){this.chunks.push(t),this.len+=t.length}u8(t){const a=new Uint8Array(1);a[0]=t&255,this.push(a)}i8(t){const a=new Uint8Array(1);new DataView(a.buffer).setInt8(0,t),this.push(a)}i16(t){const a=new Uint8Array(2);new DataView(a.buffer).setInt16(0,t,!0),this.push(a)}u16(t){const a=new Uint8Array(2);new DataView(a.buffer).setUint16(0,t,!0),this.push(a)}i32(t){const a=new Uint8Array(4);new DataView(a.buffer).setInt32(0,t,!0),this.push(a)}u32(t){const a=new Uint8Array(4);new DataView(a.buffer).setUint32(0,t,!0),this.push(a)}bytes_(t){this.push(new Uint8Array(t))}cstr(t){const a=sa.encode(t);let r=a.length;const o=[];for(;r>=128;)o.push(r&127|128),r>>>=7;o.push(r&127),this.push(new Uint8Array(o)),this.push(new Uint8Array(a))}toUint8(){const t=new Uint8Array(this.len);let a=0;for(const r of this.chunks)t.set(r,a),a+=r.length;return t}}function ia(e,t){const a={outVar:e.i32(),fn:e.i32(),instance:e.u8(),freq:e.i16(),freqVal:e.i16(),gain:e.u8(),gainVal:e.u8(),width:e.u8(),widthVal:e.u8(),val1:e.i16(),val1Value:e.i16(),val2:e.i16(),val2Value:e.i16()};return t.loopOffset=e.i32(),t.loopLength=e.i32(),a}function ca(e,t,a){e.i32(t.outVar),e.i32(t.fn),e.u8(t.instance),e.i16(t.freq),e.i16(t.freqVal),e.u8(t.gain),e.u8(t.gainVal),e.u8(t.width),e.u8(t.widthVal),e.i16(t.val1),e.i16(t.val1Value),e.i16(t.val2),e.i16(t.val2Value),e.i32(a.loopOffset),e.i32(a.loopLength)}function da(e){return e.outVar===0&&e.fn===0&&e.instance===0&&e.freq===0&&e.freqVal===0&&e.gain===0&&e.gainVal===0&&e.width===0&&e.widthVal===0&&e.val1===0&&e.val1Value===0&&e.val2===0&&e.val2Value===0}function ua(e){const t=Yt(e.cstr());t.sampleLength=e.i32();const a=[];for(let o=0;o<ie;o++)a.push(ia(e,t));let r=a.length;for(;r>0&&da(a[r-1]);)r--;return t.slots=a.slice(0,r),t}function fa(e,t){e.cstr(t.name),e.i32(t.sampleLength);const a=[];for(let o=0;o<ie;o++)a.push(It());const r=t.slots.findIndex(o=>He(o.fn));for(let o=0;o<Math.min(ie,t.slots.length);o++)o!==r&&(r>=0&&o===15||(a[o]=t.slots[o]));r>=0&&(a[15]=t.slots[r]);for(const o of a)ca(e,o,t)}function er(e){const t=new Jn(e),a=t.i32();if(a!==Gt)throw new Error(`bad magic: got 0x${(a>>>0).toString(16)} expected 0x${Gt.toString(16)} (.akp)`);const r=[];for(let c=0;c<ut;c++)r.push(ua(t));const o=[];for(let c=0;c<ft;c++)o.push(Wn());if(!t.eof)for(let c=0;c<ft;c++){const i=t.cstr(),d=t.i32(),f=t.bytes_(d),m=new Int8Array(f.buffer,f.byteOffset,f.byteLength);o[c]={name:i,data:m}}return{instruments:r,importedSamples:o}}function zt(e){const t=new Qn;if(t.i32(Gt),e.instruments.length!==ut)throw new Error(`expected ${ut} instruments, got ${e.instruments.length}`);for(const a of e.instruments)fa(t,a);if(e.importedSamples.length!==ft)throw new Error(`expected ${ft} imported samples, got ${e.importedSamples.length}`);for(const a of e.importedSamples)t.cstr(a.name),t.i32(a.data.length),a.data.length>0&&t.bytes_(new Uint8Array(a.data.buffer,a.data.byteOffset,a.data.byteLength));return t.toUint8()}const Wt=8+ie*33;function pa(e,t){const a={outVar:e.i32(),fn:e.i32(),instance:e.u8(),freq:e.i16(),freqVal:e.i16(),gain:e.u8(),gainVal:e.u8(),width:e.u8(),widthVal:e.u8(),val1:e.i16(),val1Value:e.i16(),val2:e.i16(),val2Value:e.i16()};return t.loopOffset=e.i32(),t.loopLength=e.i32(),a}function ma(e,t,a){e.i32(t.outVar),e.i32(t.fn),e.u8(t.instance),e.i16(t.freq),e.i16(t.freqVal),e.u8(t.gain),e.u8(t.gainVal),e.u8(t.width),e.u8(t.widthVal),e.i16(t.val1),e.i16(t.val1Value),e.i16(t.val2),e.i16(t.val2Value),e.i32(a.loopOffset),e.i32(a.loopLength)}function ha(e){return e.outVar===0&&e.fn===0&&e.instance===0&&e.freq===0&&e.freqVal===0&&e.gain===0&&e.gainVal===0&&e.width===0&&e.widthVal===0&&e.val1===0&&e.val1Value===0&&e.val2===0&&e.val2Value===0}function va(e){if(e.length!==Wt)throw new Error(`bad .aki length: got ${e.length} expected ${Wt}`);const t=new Jn(e),a=t.i32();if(a!==mn)throw new Error(`bad magic: got 0x${(a>>>0).toString(16)} expected 0x${mn.toString(16)} (.aki)`);const r=Yt("");r.sampleLength=t.i32();const o=[];for(let i=0;i<ie;i++)o.push(pa(t,r));let c=o.length;for(;c>0&&ha(o[c-1]);)c--;return r.slots=o.slice(0,c),r}function ga(e){const t=new Qn;t.i32(mn),t.i32(e.sampleLength);const a=e.slots.slice(0,ie);for(;a.length<ie;)a.push(It());for(const o of a)ma(t,o,e);const r=t.toUint8();if(r.length!==Wt)throw new Error(`serializeAki produced ${r.length} bytes, expected ${Wt}`);return r}function _e(e){return e=e|0,e>32767?32767:e<-32768?-32768:e}function K(e){return e<<16>>16}function tr(e){return e<0?K(-e):e}function pe(e,t){return Math.imul(K(e),K(t&255))>>7}function Ae(e,t,a){return e>0&&e<=4?a[e]:K(t)}function ue(e,t,a){return e>0&&e<=4?a[e]&255:t&255}const wa=(e,t,a,r,o)=>{const c=Ae(r.val1,r.val1Value,a),i=ue(r.gain,r.gainVal,a);return pe(c,i)},ba=(e,t,a,r,o)=>{const c=Ae(r.freq,r.freqVal,a),i=ue(r.gain,r.gainVal,a),d=K(e.counter_saw[t]+c);return e.counter_saw[t]=d,pe(d,i)},ya=(e,t,a,r,o)=>{const c=Ae(r.freq,r.freqVal,a),i=ue(r.gain,r.gainVal,a),d=K(e.counter_tri[t]+c);e.counter_tri[t]=d;let f=d;return f<0&&(f=K(65535-f)),f=K(f-16384),f=K(f<<1),pe(f,i)},Sa=(e,t,a,r,o)=>{const c=Ae(r.freq,r.freqVal,a),i=ue(r.gain,r.gainVal,a),d=K(e.counter_sine[t]+c);e.counter_sine[t]=d;let f=K(d-16384),h=Math.imul(f,32767-tr(f))>>16;return h=K(h<<3),pe(h,i)},Ea=(e,t,a,r,o)=>{const c=Ae(r.freq,r.freqVal,a),i=ue(r.gain,r.gainVal,a),d=ue(r.width,r.widthVal,a),f=K(e.counter_pulse[t]+c);e.counter_pulse[t]=f;const m=d-63<<9,h=f<m?-32768:32767;return pe(h,i)},ka=(e,t,a,r,o)=>{const c=ue(r.gain,r.gainVal,a);e.noise_x1=e.noise_x1^e.noise_x2|0,e.noise_x3=e.noise_x3+e.noise_x2|0,e.noise_x2=e.noise_x2+e.noise_x1|0;const i=K(e.noise_x3);return pe(i,c)},nr=new Int16Array([32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16]),_a=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:r.val1Value,i=K(c)<<24>>24,d=i<0?0:i>127?127:i,f=nr[d],m=ue(r.gain,r.gainVal,a);let h=Math.imul(o,f)>>8;return h>32767&&(h=32767),pe(h,m)},Aa=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:r.val1Value,i=K(c)<<24>>24,d=i<0?0:i>127?127:i,f=nr[d],m=r.val2>0&&r.val2<=4?a[r.val2]:r.val2Value,h=K(m)<<24>>24,p=K(h<<8),y=ue(r.gain,r.gainVal,a);let E=32767-(Math.imul(o,f)>>8);return E<=p&&(E=p),pe(E,y)},La=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=Ae(r.val2,r.val2Value,a);return _e(c+i)},Ra=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=Ae(r.val2,r.val2Value,a);return Math.imul(K(c),K(i))>>15},xa=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0;let i=Ae(r.freq,r.freqVal,a);i>2047&&(i=2047);const d=r.val2>0&&r.val2<=4?a[r.val2]&255:r.val2Value&255,f=ue(r.gain,r.gainVal,a),m=t,h=m*2048,p=e.cmb_flt_n_i[m],y=h+p,E=e.buffern[y],w=K(pe(E,d)),S=_e(c+w);e.buffern[y]=S;const R=S;let x=K(p+1);return x>=i&&(x=0),e.cmb_flt_n_i[m]=x,pe(R,f)},Ia=(e,t,a,r,o)=>{const d=((r.val1>0&&r.val1<=4?a[r.val1]:0)>>9)+64<<24>>24;return K(d)},Oa=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=Ae(r.freq,r.freqVal,a),d=r.val2>0&&r.val2<=4?a[r.val2]&255:r.val2Value&255,f=r.gain<<24>>24,m=t<<2;let h=e.filterBuffer[m+0],p=e.filterBuffer[m+1],y=e.filterBuffer[m+2];switch(h=_e(h+Math.imul(K(y>>7),K(i))),p=_e(c-h-Math.imul(K(y>>7),K(d))),y=_e(y+Math.imul(K(p>>7),K(i))),e.filterBuffer[m+0]=h,e.filterBuffer[m+1]=p,e.filterBuffer[m+2]=y,f){case 0:return h;case 1:return p;case 2:return y;case 3:return _e(p+y);default:return 0}},Na=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=ue(r.gain,r.gainVal,a);let d=_e(Math.imul(c,i)>>5);d=d>>1;const f=K(d),m=tr(f);let p=Math.imul(f,32767-m)>>16;return p=K(p<<3),p},Ca=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=ue(r.gain,r.gainVal,a),d=K(Math.imul(i,i)>>2);let f=K(e.counter_sh[t]-1);return f<0&&(e.buffer_sh[t]=K(c),f=d),e.counter_sh[t]=f,e.buffer_sh[t]},Va=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=r.freq>0&&r.freq<=4?a[r.freq]:r.freqVal,d=K(i)<<24>>24,f=r.gain<<24>>24,m=t<<2;let h=e.filterBuffer[m+3];const p=Math.imul(K(h>>7),K(d)),y=Math.imul(K(c>>7),K(d));switch(h=_e(h-p+y),e.filterBuffer[m+3]=h,f){case 0:return h;case 1:return K(c-h);default:return 0}};function on(e,t){return Math.trunc(e/t)|0}const Ta=(e,t,a,r,o)=>{const c=(r.val2Value<<8)+1,i=(r.val1Value<<8)+1,d=(r.freqVal<<8)+1,f=e.sampleLength-c-i-d,m=r.gainVal&255,h=K(r.widthVal<<8),p=Math.imul(32767,m)<<1|0,y=Math.imul(h,m)<<1|0,E=c!==0?on(p,c):0,w=i!==0?on(p-y,i):0,S=d!==0?on(y,d):0;let R=e.ADSR_Value[t];switch(e.ADSR_Mode[t]){case 0:R=R+E|0,R>=p&&(R=p,e.ADSR_Mode[t]=1);break;case 1:R=R-w|0,R<=y&&(R=y,e.ADSR_Mode[t]=2);break;case 2:e.ADSR_SustainCounter[t]=e.ADSR_SustainCounter[t]+1|0,e.ADSR_SustainCounter[t]>f&&(e.ADSR_Mode[t]=3);break;case 3:R=R-S|0,R<0&&(R=0);break}return e.ADSR_Value[t]=R,R>>8},Pa=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0;let i=Ae(r.freq,r.freqVal,a);i>2047&&(i=2047);const d=ue(r.gain,r.gainVal,a),f=t,m=f*2048,h=e.dly_cyc_i[f];e.buffern[m+h]=K(pe(c,d));let p=K(h+1);return p>=i&&(p=0),e.dly_cyc_i[f]=p,e.buffern[m+p]},Ma=[557,593,641,677,709,743,787,809],Da=(e,t,a,r,o)=>{const c=r.val1>0&&r.val1<=4?a[r.val1]:0,i=r.val2>0&&r.val2<=4?a[r.val2]&255:r.val2Value&255,d=ue(r.gain,r.gainVal,a);let f=0;for(let m=0;m<8;m++){const h=16+m,p=Ma[m],y=h*2048,E=e.cmb_flt_n_i[h],w=y+E,S=e.buffern[w],R=K(pe(S,i)),x=_e(c+R);e.buffern[w]=x;let _=K(E+1);_>=p&&(_=0),e.cmb_flt_n_i[h]=_,f=f+pe(x,d)|0}return _e(f)},Fa=[[1,271,8],[2,287,8],[3,304,8],[4,322,8],[5,342,8],[6,362,8],[7,383,8],[8,203,7],[9,215,7],[10,228,7],[11,483,8],[12,-1,0]];function Nn(e,t){return!e||t<0||t>=e.length?0:e[t]}const qa=(e,t,a,r,o)=>{const c=r.gain,i=e.cloneBuffers.get(c);if(!i)return 0;const d=r.freq<<24>>24,f=r.width<<24>>24,m=r.val1<<24>>24,h=r.val2>0&&r.val2<=4?a[r.val2]&255:r.val2Value&255;let p=Nn(i,o)<<7|0;const y=K(o);for(const[E,w,S]of Fa){if(d!==E&&f!==E&&m!==E)continue;let R;w===-1?R=o<<1|0:R=Math.imul(y,w)>>S|0;const x=h+R|0;p=p+(Nn(i,x)<<7)|0}return _e(p)},Ba=(e,t,a,r,o)=>{const c=r.gain,i=e.cloneBuffers.get(c);if(!i)return 0;const f=Ae(r.freq,r.freqVal,a)+32768|0,m=Math.imul(o,f),h=r.val2Value&65535,p=(m>>15)+h|0,y=i.length-1;if(p>=y)return 0;if(r.gainVal===0)return p<0||p>=i.length?0:K(i[p]<<8);{const E=i.length,w=E-p;return w<0||w>=E?0:K(i[w]<<8)}},$a=(e,t,a,r,o)=>{const c=r.gain,i=e.importedSamples[c];if(!i)return 0;const d=i.data;return o<0||o>=d.length?0:K(d[o]<<8)},Ka={1:wa,2:ba,3:ya,4:Sa,5:Ea,6:ka,7:_a,8:Aa,9:La,10:Ra,11:Pa,12:xa,13:Da,14:Ia,15:Oa,16:Na,17:Ba,18:qa,19:Ca,20:$a,21:Va,23:Ta,24:()=>0};function Ha(){return{counter_saw:new Int16Array(ie),counter_tri:new Int16Array(ie),counter_sine:new Int16Array(ie),counter_pulse:new Int16Array(ie),counter_sh:new Int16Array(ie),buffer_sh:new Int16Array(ie),noise_x1:1732584193,noise_x2:-271733879,noise_x3:0,ADSR_Mode:new Int16Array(ie),ADSR_Value:new Int32Array(ie),ADSR_SustainCounter:new Int32Array(ie),filterBuffer:new Int16Array(ie*4),buffern:new Int16Array(24*2048),cmb_flt_n_i:new Int16Array(24),dly_cyc_i:new Int16Array(ie),sampleLength:0,cloneBuffers:new Map,importedSamples:[]}}function Ua(e,t,a){const r=a|0,o=t|0;if(r<=0)return;const c=8388352/r|0;let i=0,d=8388352;for(let f=0;f<r;f++){const m=i>>8&65535,h=d>>8&65535,p=m<<16>>16,y=h<<16>>16,E=o+f,w=o-r+f,S=E>=0&&E<e.length?e[E]:0,R=w>=0&&w<e.length?e[w]:0,x=Math.imul(S,y),_=Math.imul(R,p);let L=x+_>>15;L=L<<24>>24,E>=0&&E<e.length&&(e[E]=L),i+=c,d-=c}}function Ga(e){for(const t of e)if(t.fn===22)return!0;return!1}class hn extends Error{constructor(t){super(`cyclic clone through instruments ${t.join("→")}`),this.chain=t}}function za(){return{noise_x1:1732584193,noise_x2:-271733879,noise_x3:0,cmb_flt_n_i:new Int16Array(24),dly_cyc_i:new Int16Array(20),cloneCache:new Map}}function At(e,t,a=new Set,r=za()){if(a.has(t))throw new hn([...a,t]);const o=e.instruments[t];if(!o)throw new RangeError(`instrument ${t} does not exist`);a.add(t);const c=o.sampleLength<0?1:o.sampleLength+1,i=new Int16Array(c),d=o.slots.map(()=>new Int16Array(c)),f=Ha();f.sampleLength=o.sampleLength,f.importedSamples=e.importedSamples;for(const _ of o.slots){if(_.outVar===0||_.fn!==17&&_.fn!==18)continue;const L=_.gain;if(L<0||L>=e.instruments.length||L===t)continue;let B=r.cloneCache.get(L);B||(B=At(e,L,a,r).bytes,r.cloneCache.set(L,B)),f.cloneBuffers.set(L,B)}f.noise_x1=r.noise_x1,f.noise_x2=r.noise_x2,f.noise_x3=r.noise_x3,f.cmb_flt_n_i=r.cmb_flt_n_i,f.dly_cyc_i=r.dly_cyc_i;const m=new Int16Array(5),h=o.slots.length,p=[],y=[],E=[],w=[],S=[];for(let _=0;_<h;_++){const L=o.slots[_];if(L.outVar===0||L.fn===0||L.fn===22)continue;const B=Ka[L.fn];if(!B)continue;const F=L.outVar>0&&L.outVar<=4?L.outVar:0;p.push(B),y.push(L),E.push(_),w.push(F),S.push(d[_])}const R=p.length;for(let _=0;_<c;_++){for(let L=0;L<R;L++){const F=p[L](f,E[L],m,y[L],_)<<16>>16,W=w[L];W!==0&&(m[W]=F),S[L][_]=F}i[_]=m[1]}r.noise_x1=f.noise_x1,r.noise_x2=f.noise_x2,r.noise_x3=f.noise_x3;const x=new Int8Array(i.length);for(let _=0;_<i.length;_++)x[_]=i[_]>>8&255;return x.length>=1&&(x[0]=0),x.length>=2&&(x[1]=0),Ga(o.slots)&&Ua(x,o.loopOffset,o.loopLength),a.delete(t),{sample:i,slotTaps:d,bytes:x}}function Wa(){const e=window;return e.AudioContext??e.webkitAudioContext}class ja{ctx;gain;currentSrc=void 0;playing=!1;ensure(){if(!this.ctx){const t=Wa();if(!t)throw new Error("Web Audio API not available");this.ctx=new t,this.gain=this.ctx.createGain(),this.gain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMaster(t){this.gain&&(this.gain.gain.value=t)}isPlaying(){return this.playing}play(t,a){const r=this.ensure();this.stop();const o=r.createBuffer(1,t.length,a),c=new Float32Array(t.length);for(let d=0;d<t.length;d++)c[d]=t[d]/32768;o.copyToChannel(c,0);const i=r.createBufferSource();i.buffer=o,i.connect(this.gain),i.onended=()=>{this.currentSrc===i&&(this.playing=!1,this.currentSrc=void 0)},i.start(),this.currentSrc=i,this.playing=!0}stop(){if(this.currentSrc){try{this.currentSrc.stop()}catch{}this.currentSrc=void 0}this.playing=!1}}function Cn(e){const t=new Map,a=new Map;for(let r=0;r<e.instruments.length;r++){const o=e.instruments[r];for(const c of o.slots){if(!Yn(c.fn))continue;const i=c.gain;if(i<0||i>=e.instruments.length||i===r)continue;let d=t.get(r);d||(d=new Set,t.set(r,d)),d.add(i);let f=a.get(i);f||(f=new Set,a.set(i,f)),f.add(r)}}return{sources:t,dependents:a}}function rr(e,t){return t>=0&&t<e}function Xa(e,t){const a=new Set,r=[t];for(;r.length>0;){const o=r.pop(),c=e.dependents.get(o);if(c)for(const i of c)a.has(i)||(a.add(i),r.push(i))}return a}function sn(e){for(const t of e.instruments){if(t.sampleLength<0&&(t.sampleLength=0),t.sampleLength&1&&(t.sampleLength-=1),t.sampleLength<=0){t.loopOffset=0,t.loopLength=0;continue}t.loopOffset=Zt(t.sampleLength,t.loopOffset),t.loopLength=wn(t.sampleLength,t.loopOffset)}}function Ya(e,t){const a=e.instruments[t];if(!a)return!0;const r=new Set;for(const o of a.slots)if(o.fn!==0){if(!Za(o,t,r))return!1;o.outVar>0&&r.add(o.outVar)}return!0}function Za(e,t,a){const r=Ze(e.fn);if(!r)return!0;for(const o of r.params)switch(o.type.kind){case"var-source":{const c=e[o.field];if(c>0&&!a.has(c))return!1;break}case"var-or-const":{if(!o.selector)break;const c=e[o.selector];if(c>0&&!a.has(c))return!1;break}case"instr-ref":{const c=e[o.field];if(!rr(t,c))return!1;break}}return!0}function Ja(e,t,a,r){e.innerHTML="";let o=null;for(let c=0;c<t.instruments.length;c++){const i=t.instruments[c],d=i.slots.reduce((E,w)=>E+(w.fn!==0?1:0),0),f=d>0&&!Ya(t,c),m=document.createElement("li"),h=c===a;m.className="instr-row"+(d===0?" empty":"")+(f?" invalid":"")+(h?" active":""),f&&(m.title="This instrument has unwired or invalid inputs — see red dropdowns inside.");const p=d>0&&r.onDelete?'<button class="instr-del" data-instr-del title="Reset this instrument">✕</button>':"";m.innerHTML=`<span class="num">${String(c+1).padStart(2,"0")}</span><span class="name">${i.name||"—"}</span>`+p,m.addEventListener("click",E=>{E.target.closest("[data-instr-del]")||r.onPick(c)});const y=m.querySelector("[data-instr-del]");y&&y.addEventListener("click",E=>{E.stopPropagation(),r.onDelete?.(c)}),r.onMove&&(d>0&&(m.draggable=!0,m.addEventListener("dragstart",E=>{E.dataTransfer?.setData("text/plain",String(c)),E.dataTransfer&&(E.dataTransfer.effectAllowed="move"),m.classList.add("dragging")}),m.addEventListener("dragend",()=>{m.classList.remove("dragging"),document.querySelectorAll(".instr-row.drop-above, .instr-row.drop-below").forEach(E=>E.classList.remove("drop-above","drop-below"))})),m.addEventListener("dragover",E=>{E.preventDefault(),E.dataTransfer&&(E.dataTransfer.dropEffect="move");const w=m.getBoundingClientRect(),S=E.clientY-w.top<w.height/2;m.classList.toggle("drop-above",S),m.classList.toggle("drop-below",!S)}),m.addEventListener("dragleave",()=>{m.classList.remove("drop-above","drop-below")}),m.addEventListener("drop",E=>{E.preventDefault();const w=E.dataTransfer?.getData("text/plain");if(!w)return;const S=parseInt(w,10);if(!Number.isFinite(S))return;const R=m.getBoundingClientRect();let _=E.clientY-R.top<R.height/2?c:c+1;S===_||S===_-1||(_>S&&(_-=1),r.onMove?.(S,_))})),e.appendChild(m),h&&(o=m)}o&&o.scrollIntoView({block:"nearest",inline:"nearest"})}function Qa(){return`
      <div id="help-overlay" class="help-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="help-title">
        <div class="help-card">
          <div class="help-head">
            <span id="help-title">FUNKLANG.WEB</span>
            <button class="help-close" id="help-close" aria-label="Close">✕</button>
          </div>
          <div class="help-body">
            <h3>Playback &amp; transport</h3>
            <table class="help-kbd">
              <tbody>
                <tr><td><kbd>Space</kbd></td><td>Replay the selected output (always — even if the audio toggle is muted)</td></tr>
                <tr><td>Click 🔊 on a slot</td><td>Set that slot as the playback output and audition it once</td></tr>
                <tr><td>Click ▶ next to OUTPUT</td><td>Toggle auto-playback (green = plays on every change, red = no auto play)</td></tr>
                <tr><td><kbd>Shift</kbd>+click ▶</td><td>Play a 0.8 s sine test tone (audio-chain diagnostic — logs Player state)</td></tr>
              </tbody>
            </table>

            <h3>Instrument selection (sidebar)</h3>
            <table class="help-kbd">
              <tbody>
                <tr><td>Click instrument</td><td>Select + audition (if audio toggle is on)</td></tr>
                <tr><td>Mouse wheel over list</td><td>Step ± to previous / next non-empty instrument</td></tr>
                <tr><td><kbd>↑</kbd> / <kbd>↓</kbd></td><td>Same — wraps around past the ends</td></tr>
                <tr><td>Drag an instrument row</td><td>Reorder instruments in the sidebar. Clone/chordgen sources auto-rewire to follow the moved instrument; links that would violate Klang's "source must be a lower-numbered instrument" rule reset to instrument 01</td></tr>
                <tr><td>Narrow screen</td><td>The sidebar collapses to a rail of instrument numbers (names hidden), the selected one emphasised. Drag the rail up/down with a finger to roll the selection; tap a number to pick it</td></tr>
              </tbody>
            </table>

            <h3>Slider (when bar is focused — click it once, or <kbd>Tab</kbd> to it)</h3>
            <table class="help-kbd">
              <tbody>
                <tr><td><kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd></td><td>Move between fields. Only value sliders and the source-instrument picker are tab stops — the op-name, var/output selects and 🔊 / ✕ / + buttons are skipped (still clickable by mouse)</td></tr>
                <tr><td>Click anywhere on the bar</td><td>Set value to that position; bar gains focus</td></tr>
                <tr><td>Drag</td><td>Value follows the mouse X (release to commit)</td></tr>
                <tr><td>Touch the bar (touch screen)</td><td>Opens the touch value tuner: the active phase's params are listed (selected one emphasised), with a big slider + ±1/±10/±100 roller knobs (drag a roller to step) and a live waveform of the tuned phase. Tap a row to pick a param; swipe up/down to walk through params — crossing into another slot moves the editor's selected phase. Each drag is one undo. Mouse/pen still drag inline</td></tr>
                <tr><td>Wheel over the slider</td><td>Coarse step (range-aware: ~3 % of range or log on freq knobs)</td></tr>
                <tr><td><kbd>Shift</kbd>+wheel</td><td>16 × coarse step (big jumps)</td></tr>
                <tr><td><kbd>↑</kbd> / <kbd>↓</kbd></td><td>± step (1 normally; 2 for even-only knobs like loop offset / sample length)</td></tr>
                <tr><td><kbd>Shift</kbd>+<kbd>↑</kbd> / <kbd>↓</kbd></td><td>± 16 × step</td></tr>
                <tr><td><kbd>←</kbd> / <kbd>→</kbd></td><td>± coarse step (range-aware)</td></tr>
                <tr><td><kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd></td><td>± 16 × coarse step</td></tr>
                <tr><td><i>(small ranges)</i></td><td>Sliders with fewer than 64 values have no separate coarse mode — coarse collapses to ± step</td></tr>
                <tr><td>Double-click the value</td><td>Type exact value (<kbd>↑</kbd>/<kbd>↓</kbd> step in the editor too)</td></tr>
                <tr><td>Right-click</td><td>Reset to default</td></tr>
              </tbody>
            </table>

            <h3>Slots</h3>
            <table class="help-kbd">
              <tbody>
                <tr><td>Click slot row</td><td>Set as the edit selection (amber bar on the left)</td></tr>
                <tr><td>Click slot function name</td><td>Change op type (opens the op picker)</td></tr>
                <tr><td>Click ✕ next to slot #</td><td>Delete the slot</td></tr>
                <tr><td>Drag slot # column</td><td>Reorder slots within the instrument</td></tr>
                <tr><td>Slot reorder scroll</td><td>Moving a slot up/down preserves the slot-grid scroll position — you won't get yanked back to the top</td></tr>
                <tr><td>Narrow screen waveform</td><td>When the window is too narrow for a separate waveform column, each slot's waveform drops below its parameters at a fixed compact height (two parameter rows). Narrower still, the OUT-var + op-name selectors move to their own row above the parameters</td></tr>
                <tr><td>mul const value</td><td>Edit the integer knob OR type a float in the sidecar field — they share the same underlying value (val / 32767 ≈ float ∈ [-1.0, 1.0])</td></tr>
                <tr><td>Clone offset</td><td>Max = source instrument's sample length − 2. Changing source rescales the offset by the SL ratio so the same fractional sample position is preserved (even-snapped)</td></tr>
                <tr><td>New slot outVar default</td><td>Picks a variable that an earlier slot already reads (so the chain feeds something), falling back to the first unused variable</td></tr>
                <tr><td>Newly inserted slot defaults</td><td>Per-op factory values applied on insert — e.g. vol = gain 128, osc_saw/tri/sine = freq 50/gain 64, osc_pulse adds width 63, osc_noise = gain 64, enva = attack 16/gain 64, envd = decay 16/sustain 64/gain 64, add = val1 v1/val2 0, dly_cyc = gain 128, cmb_flt_n = gain 64 (delay 0, feedback 0), reverb = feedback 64/gain 64, sv_flt_n = cutoff 16/reso 16/LP, distortion = gain 64, sample_hold = step 8. See <code>src/schema/op-metadata.ts::INSERT_DEFAULTS</code></td></tr>
                <tr><td>add op input</td><td>val1 is variable-only (no constant); first insert defaults to v1</td></tr>
                <tr><td>cmb_flt_n / reverb feedback label</td><td>Re-labelled from <code>fbk</code> to <code>feedback</code> (no behaviour change)</td></tr>
                <tr><td>imported_sample, vocoder</td><td>Marked unsupported in the op picker (no engine codegen)</td></tr>
                <tr><td>Sample length</td><td>The instrument header's length is the same horizontal knob the slot rows use — click/drag the bar to set, dblclick to type, wheel for coarse (Shift × 16). Step 2 (even only)</td></tr>
                <tr><td>Even-only fields</td><td>For knobs with step=2 (loop_gen offset, sample length) every mutation (drag / wheel / arrow / numeric editor) snaps to the nearest even value; ArrowUp = ±2, Shift+ArrowUp = ±32</td></tr>
                <tr><td>Frequency knobs</td><td>Drag uses a SOFT power-curve taper (bar midpoint ≈ 25 % of the range) so the low end is reachable without becoming the whole bar. Wheel / arrows still step linearly</td></tr>
                <tr><td>BASE selector (header)</td><td>Flip every numeric display between decimal and hex. Inputs accept either format ("0x10" works in dec mode too)</td></tr>
                <tr><td><kbd>Enter</kbd> in a text/number field</td><td>Commits the value and removes focus</td></tr>
                <tr><td>Click empty instrument row</td><td>Selects it — first inserted slot auto-names the instrument and sets length to 12288 (12 KB)</td></tr>
                <tr><td>Hover an instrument row</td><td>✕ button appears — reset the instrument (confirms first)</td></tr>
                <tr><td>CLOSE</td><td>Discards the current patch and opens a fresh, blank project. Disabled when the patch is already empty</td></tr>
                <tr><td>IMPORT / EXPORT .AKI</td><td>In the instrument header's ⋯ menu (with REMOVE) — they only ever applied to the active instrument anyway. Collapsed into the menu so they don't crowd the name + length</td></tr>
                <tr><td>REMOVE (instrument header)</td><td>Wipes the active instrument back to empty. Asks for confirmation; greyed out when the instrument is already empty. Length field + slider also grey out for an untouched instrument and re-enable when you add the first slot</td></tr>
                <tr><td>Autosave</td><td>Every minute the patch is snapshotted to localStorage (up to 30 minutes of history). On page refresh, the latest snapshot loads automatically</td></tr>
                <tr><td>REVERT AUTOSAVE</td><td>Opens the autosave panel on the right. First row is your CURRENT state (saved at open time) so you can always click your way back. Click any row to restore it; arrow-up/down browses with audition playback. Escape closes</td></tr>
                <tr><td>Click <kbd>+</kbd> at a slot's bottom-left corner</td><td>Insert a new slot right after this one</td></tr>
                <tr><td>Click <kbd>+</kbd> at the FIRST row's top-left corner</td><td>Insert a new slot at the very beginning</td></tr>
                <tr><td>Empty instrument</td><td>Shows a single placeholder row with a <kbd>+</kbd> button — click it to add the first slot</td></tr>
                <tr><td>Grey-out <kbd>+</kbd> buttons</td><td>Instrument is at the editor cap (16 slots) — delete one to insert another</td></tr>
                <tr><td>Click ▶ on a clone slot</td><td>Expand the source instrument inline (collapsed by default)</td></tr>
                <tr><td>loop_gen is pinned to the bottom</td><td>Picking loop_gen from the op picker always lands at the last slot; inserting any other op when loop_gen exists lands BEFORE it. The bottom-left [+] on the loop_gen row is disabled — only ONE loop_gen per instrument</td></tr>
                <tr><td>Wheel over a dropdown</td><td>Step through its options</td></tr>
              </tbody>
            </table>

            <h3>Validation</h3>
            <table class="help-kbd">
              <tbody>
                <tr><td>Red instrument row in the sidebar</td><td>One or more of this instrument's slots has an unwired var-source, an unset var-or-const selector, or a clone/chordgen source that isn't a lower-indexed instrument. Fix the underlying red dropdown and the row returns to normal</td></tr>
                <tr><td>Red var-source dropdown</td><td>The selected v1..v4 isn't written by any earlier slot — input will be silence</td></tr>
                <tr><td>(unset) suffix in dropdown</td><td>Same: that variable hasn't been written yet</td></tr>
                <tr><td>Clone source dropdown is empty / red</td><td>Clone source must be a LOWER-numbered instrument; instrument 01 can never clone</td></tr>
                <tr><td>Loop offset</td><td>Always even, ≥ floor(sampleLength/4)×2, ≤ sampleLength−2. The loop_gen slot's offset knob and the wave-viewer's left edge both snap to the same valid set</td></tr>
                <tr><td>Drag loop edge in the top wave-viewer</td><td>Hover near the pink left edge — cursor turns into ↔. Drag to retune the offset (auto-snapped to the valid even position)</td></tr>
                <tr><td>Sample length</td><td>Always even (odd values round down on every keystroke). Patches loaded from .akp are normalised at load so the displayed length is always even</td></tr>
              </tbody>
            </table>

            <h3>File &amp; history</h3>
            <table class="help-kbd">
              <tbody>
                <tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd></td><td>Save patch (silent if the file was opened via OPEN PATCH)</td></tr>
                <tr><td><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd></td><td>Save patch as…</td></tr>
                <tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd></td><td>Undo (knob drags coalesce into one entry)</td></tr>
                <tr><td><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd></td><td>Redo</td></tr>
                <tr><td><kbd>?</kbd> or <kbd>Esc</kbd></td><td>Toggle / close this help</td></tr>
              </tbody>
            </table>

            <h3>Size &amp; memory readout</h3>
            <p>The footer shows the patch's <strong>exact</strong> exported
            <em>size</em> — the relocatable sample-generation <code>.bin</code> you embed
            in a demo — and resident chip-RAM. The size is the <em>real</em> byte count:
            the patch is assembled to its actual Amiga <code>.bin</code> in the browser
            (a byte-for-byte port of the author's <code>Aklang2Asm</code> generator,
            assembled with vasm-WebAssembly). No estimate, no calibration.</p>
            <p>Because real assembly takes a moment, the size is computed off the UI
            thread in a <strong>Web Worker</strong>; a small <span class="size-spin">⟳</span>
            spins in the footer while a freshly-edited patch is assembled, then the exact
            byte count appears. Results are cached, so revisiting a patch is instant. If a
            patch uses something the asm generator can't build (e.g. a variable
            <code>enva</code>, which the original tool also rejects) the footer reads
            <em>size&nbsp;unavailable</em> — chip-RAM is always exact regardless.</p>
            <p>Click the footer for a <strong>per-phase breakdown</strong>: the exact total
            plus, for each phase, how many bytes <strong>deleting it</strong> would free
            <em>right now</em> (computed by re-assembling the patch without that phase). This
            is contextual — an op's routine is shared by every phase using that op, so
            deleting a reused phase frees only its per-use connection, while deleting the
            <em>last</em> phase of an op frees its whole routine.</p>
            <p>The <strong>op picker</strong> shows the same the other way: hover an op and
            its <code>+N</code> exact add-cost is assembled on the spot (<code>·shared</code>
            when that op is already used, so only its connection is added).</p>
            <p><strong>CODE</strong> (top menu) downloads, entirely in the browser, the m68k
            <code>.asm</code>, the C generators (for reuse in your demo engine), and the exact
            <code>.bin</code> for the current patch — the same assembly that drives the size
            readout.</p>

            <p class="help-foot">Mac: use <kbd>⌘</kbd> wherever <kbd>Ctrl</kbd> is listed.</p>
          </div>
        </div>
      </div>`}function eo(e){const t=e.querySelector("#help-overlay"),a=e.querySelector("#help-close"),r=()=>!t.classList.contains("hidden"),o=()=>t.classList.add("hidden"),c=()=>t.classList.remove("hidden"),i=()=>r()?o():c();return e.querySelector("#btn-help").addEventListener("click",i),a.addEventListener("click",o),t.addEventListener("click",d=>{d.target===t&&o()}),{toggle:i,hide:o,isOpen:r}}let jt="dec";const vn=new Set;function to(){return jt}function no(e){if(e!==jt){jt=e;for(const t of vn)t()}}function ro(e){return vn.add(e),()=>{vn.delete(e)}}function dt(e){return jt==="hex"?e<0?`-0x${(-e).toString(16).toUpperCase()}`:`0x${e.toString(16).toUpperCase()}`:String(e)}function ao(e){const t=e.trim();if(t==="")return NaN;const a=/^([+-]?)0x([0-9a-fA-F]+)$/.exec(t);if(a)return(a[1]==="-"?-1:1)*parseInt(a[2],16);const r=parseInt(t,10);return Number.isFinite(r)?r:NaN}function Ft(e,t,a){return Math.max(t,Math.min(a,e))}function Rt(e){const t=e.min??0,a=e.max??255,r=e.defaultValue??0,o=a-t,c=Math.max(1,Math.round(e.step??1)),i=e.scale==="pow"&&t>=0&&a>t,d=Math.max(1e-4,e.scalePow??2),f=V=>{if(o<=0)return 0;if(i){const Z=(Math.max(t,Math.min(a,V))-t)/o;return Math.pow(Z,1/d)}return Ft((V-t)/o,0,1)},m=V=>{const Z=Ft(V,0,1);return i?t+o*Math.pow(Z,d):t+Z*o},h=V=>{const Z=V-t,fe=t+Math.round(Z/c)*c;return Ft(fe,t,a)};let p=h(e.value);const y=document.createElement("div");y.className="knob",y.innerHTML=`
    <span class="klabel"></span>
    <span class="kbar" tabindex="0" role="slider"></span>
    <span class="kval"></span>
  `;const E=y.querySelector(".klabel"),w=y.querySelector(".kbar"),S=y.querySelector(".kval");E.textContent=e.label;const R=()=>{const V=f(p);w.style.setProperty("--fill",`${V*100}%`),w.setAttribute("aria-valuenow",String(p)),w.setAttribute("aria-valuemin",String(t)),w.setAttribute("aria-valuemax",String(a)),S.textContent=dt(p);const Z=p<t||p>a;S.classList.toggle("out-of-range",Z)},x=V=>{const Z=h(V);Z!==p&&(p=Z,R(),e.onChange(p))},_=64,L=1e3,B=16,F=V=>Math.max(c,Math.round(V/c)*c),W=()=>F(o*.03),N=()=>F(Math.abs(p)*.03),M=()=>o<_?c:o>L?N():W(),q=()=>M(),$=()=>B*M(),Y=()=>c,D=()=>B*c,G=()=>M(),j=()=>B*M(),me=V=>{V.preventDefault();const Z=V.deltaY<0?1:-1,fe=V.shiftKey?$():q();x(p+fe*Z)};y.addEventListener("wheel",me,{passive:!1});const Le=V=>{V.key==="ArrowUp"?(V.preventDefault(),x(p+(V.shiftKey?D():Y()))):V.key==="ArrowDown"?(V.preventDefault(),x(p-(V.shiftKey?D():Y()))):V.key==="ArrowRight"?(V.preventDefault(),x(p+(V.shiftKey?j():G()))):V.key==="ArrowLeft"&&(V.preventDefault(),x(p-(V.shiftKey?j():G())))};w.addEventListener("keydown",Le);const Be=V=>{const Z=w.getBoundingClientRect();if(Z.width<=0)return p;const fe=Ft((V-Z.left)/Z.width,0,1);return m(fe)};let Te=!1,Pe=null;const $e=V=>{!Te||V.pointerId!==Pe||x(Be(V.clientX))},de=V=>{V.pointerId===Pe&&(Te=!1,Pe=null,w.removeEventListener("pointermove",$e),w.removeEventListener("pointerup",de),w.removeEventListener("pointercancel",de))};w.addEventListener("pointerdown",V=>{if(V.pointerType==="touch"&&e.onTouchTune){V.preventDefault(),e.onTouchTune();return}if(V.button===0){V.preventDefault(),w.focus(),Te=!0,Pe=V.pointerId;try{w.setPointerCapture(V.pointerId)}catch{}x(Be(V.clientX)),w.addEventListener("pointermove",$e),w.addEventListener("pointerup",de),w.addEventListener("pointercancel",de)}}),w.addEventListener("contextmenu",V=>{V.preventDefault(),x(r)});const Re=()=>{if(y.querySelector("input.kedit"))return;const V=document.createElement("input");V.className="kedit",V.type="text",V.value=dt(p),S.style.display="none",y.appendChild(V),V.focus(),V.select();let Z=!1;const fe=()=>{if(Z)return;Z=!0;const he=ao(V.value);Number.isFinite(he)&&x(he),V.remove(),S.style.display=""},Ue=()=>{Z||(Z=!0,V.remove(),S.style.display="")};V.addEventListener("blur",fe),V.addEventListener("keydown",he=>{he.key==="Enter"?(he.preventDefault(),fe()):he.key==="Escape"&&(he.preventDefault(),Ue())})};return S.addEventListener("dblclick",Re),w.addEventListener("dblclick",Re),R(),{el:y,setValue(V){const Z=h(V);Z!==p&&(p=Z,R())},getValue(){return p},destroy(){y.remove()}}}const oo=65534;function so(e,t,a,r={}){const o=t.patch.instruments[a];if(!o){e.innerHTML="";return}const c=String(a+1).padStart(2,"0"),i=o.slots.reduce((_,L)=>_+(L.fn!==0?1:0),0),d=i===0&&!o.name&&o.sampleLength===0;e.innerHTML=`
    <div class="instr-header">
      <div class="instr-title">
        <span class="label">INSTRUMENT</span>
        <span class="label" data-id="instr-num">${c}</span>
        <input data-id="instr-name" class="instr-name-input" value="${io(o.name)}" />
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
        <span class="pair length-pair${d?" disabled":""}" data-id="instr-len-host"></span>
        <span class="pair badge" data-id="slot-badge">${i}/${Xe}</span>
      </div>
    </div>
  `;const f=e.querySelector("[data-id=instr-name]"),m=e.querySelector("[data-id=instr-len-host]"),h=e.querySelector("[data-id=instr-menu]"),p=e.querySelector("[data-id=instr-menu-toggle]"),y=e.querySelector("[data-id=aki-import]"),E=e.querySelector("[data-id=aki-export]"),w=e.querySelector("[data-id=instr-remove]"),S=_=>{h.classList.toggle("open",_),p.setAttribute("aria-expanded",_?"true":"false"),_?document.addEventListener("pointerdown",R,!0):document.removeEventListener("pointerdown",R,!0)};function R(_){h.contains(_.target)||S(!1)}p.addEventListener("click",_=>{_.stopPropagation(),S(!h.classList.contains("open"))}),f.addEventListener("input",()=>{t.setInstrumentField(a,"name",f.value)}),lo(f);const x=Rt({label:"length",value:o.sampleLength,min:0,max:oo,step:2,onChange:_=>t.setInstrumentField(a,"sampleLength",_)});d&&(x.el.classList.add("knob-disabled"),x.el.querySelector(".kbar")?.setAttribute("tabindex","-1"),x.el.style.pointerEvents="none"),m.appendChild(x.el),r.onImportAki?y.addEventListener("click",()=>r.onImportAki?.()):y.disabled=!0,r.onExportAki?E.addEventListener("click",()=>r.onExportAki?.()):E.disabled=!0,r.onRemove?(w.addEventListener("click",()=>r.onRemove?.()),!o.slots.some(L=>L.fn!==0)&&!o.name&&o.sampleLength===0&&(w.disabled=!0)):w.disabled=!0}function lo(e){e.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),e.blur())})}function io(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function ke(e){const t=Math.round(e);return t<1024?`${t} B`:`${(t/1024).toFixed(1)} kB`}const co=(()=>{const e={};for(const t of bn)e[t.code]=t.name;return e})(),uo={osc:"Oscillators",mix:"Mix",env:"Envelopes",filter:"Filters",fx:"FX",ctrl:"Control",cross:"Cross-instrument"},fo=["osc","mix","env","filter","fx","ctrl","cross"];function po(){const e=new Map;for(const t of bn){const a=e.get(t.category)??[];a.push(t),e.set(t.category,a)}return fo.map(t=>({title:uo[t],defs:e.get(t)??[]})).filter(t=>t.defs.length>0)}function ar(e){return new Promise(t=>{const a=document.createElement("div");a.className="op-picker-overlay";let r=!1;const o=p=>{r||(r=!0,document.removeEventListener("keydown",c),a.remove(),t(p))},c=p=>{p.key==="Escape"&&o(null)},i=document.createElement("div");i.className="op-picker",i.innerHTML='<div class="op-picker-title">PICK OPERATOR</div>';const d=document.createElement("div");d.className="op-picker-detail";const f="Hover an operator for details.";d.textContent=f;const m=p=>{d.textContent=p.description?`${p.name} — ${p.description}`:p.name};for(const p of po()){const y=document.createElement("div");y.className="op-picker-group";const E=document.createElement("div");E.className="op-picker-group-title",E.textContent=p.title,y.appendChild(E);const w=document.createElement("div");w.className="op-picker-grid";for(const S of p.defs){const R=document.createElement("button");R.className="op-picker-btn",R.setAttribute("data-op-code",String(S.code));const x=document.createElement("span");x.className="op-picker-name",x.textContent=S.name,R.appendChild(x);let _=null;if(e&&!S.unsupported){const L=document.createElement("span");L.className="op-picker-cost",R.appendChild(L);let B=!1;_=()=>{B||(B=!0,L.classList.add("size-spin"),L.textContent="⟳",e(S.code).then(F=>{if(L.classList.remove("size-spin"),!F){L.textContent="";return}L.textContent=`+${ke(F.cost)}${F.alreadyPresent?" · shared":""}`,L.title=F.alreadyPresent?"This op is already used in the patch — only its per-use connection code is added.":"Adds this op’s code + one use."}))}}S.description&&(R.dataset.opDesc=S.description,R.title=S.description),S.unsupported&&(R.disabled=!0,R.classList.add("op-picker-card-unsupported")),R.addEventListener("mouseenter",()=>{m(S),_?.()}),R.addEventListener("focus",()=>{m(S),_?.()}),R.addEventListener("click",L=>{L.stopPropagation(),o(S.code)}),w.appendChild(R)}y.appendChild(w),i.appendChild(y)}i.appendChild(d);const h=document.createElement("button");h.className="op-picker-cancel",h.textContent="Cancel",h.addEventListener("click",p=>{p.stopPropagation(),o(null)}),i.appendChild(h),a.appendChild(i),i.addEventListener("click",p=>p.stopPropagation()),a.addEventListener("click",()=>o(null)),document.addEventListener("keydown",c),document.body.appendChild(a)})}const Qt=["","v1","v2","v3","v4"];function Vn(e){return Qt[e]??""}function mo(e,t,a){switch(a.kind){case"instance":return String(t);case"smp":return"smp";case"zero":return"0";case"var":return Vn(e[a.field]);case"varlit":{const r=e[a.sel];return r>0?Vn(r):String(e[a.lit])}case"raw":return String(e[a.field]);case"baseadr":return`BaseAdr[${e[a.field]}]`}}function ho(e,t,a){return a.map(r=>mo(e,t,r)).join(", ")}const qe={kind:"instance"},qt={kind:"smp"},vo={kind:"zero"},Ee={kind:"var",field:"val1"},te=(e,t)=>({kind:"varlit",sel:e,lit:t}),_t=e=>({kind:"raw",field:e}),go={1:{specs:[Ee,te("gain","gainVal")]},2:{specs:[qe,te("freq","freqVal"),te("gain","gainVal")]},3:{specs:[qe,te("freq","freqVal"),te("gain","gainVal")]},4:{specs:[qe,te("freq","freqVal"),te("gain","gainVal")]},5:{specs:[qe,te("freq","freqVal"),te("gain","gainVal"),te("width","widthVal")]},6:{specs:[qt,te("gain","gainVal")]},7:{specs:[qt,te("val1","val1Value"),vo,te("gain","gainVal")]},8:{specs:[qt,te("val1","val1Value"),te("val2","val2Value"),te("gain","gainVal")]},9:{specs:[Ee,te("val2","val2Value")]},10:{specs:[Ee,te("val2","val2Value")]},11:{specs:[qe,Ee,te("freq","freqVal"),te("gain","gainVal")],errIfVal1Zero:!0},12:{specs:[qe,Ee,te("freq","freqVal"),te("val2","val2Value"),te("gain","gainVal")]},13:{specs:[Ee,te("val2","val2Value"),te("gain","gainVal")],errIfVal1Zero:!0},14:{specs:[Ee]},15:{specs:[qe,Ee,te("freq","freqVal"),te("val2","val2Value"),_t("gain")],errIfVal1Zero:!0},16:{specs:[Ee,te("gain","gainVal")]},18:{specs:[qt,{kind:"baseadr",field:"gain"},_t("freq"),_t("width"),_t("val1"),te("val2","val2Value")]},19:{specs:[qe,Ee,te("gain","gainVal")],errIfVal1Zero:!0},21:{specs:[qe,Ee,te("freq","freqVal"),_t("gain")]}};function wo(e){return e.freq>0?Qt[e.freq]:String(e.freqVal)}function bo(e){const t=e.gain;return`smp < ImpLength[${t}] ? *(BYTE*)(BaseImpAdr[${t}]+smp)<<8 : 0`}function yo(e,t){const a=wo(e),r=e.val2Value,o=e.gain,c=`((smp*(${a}+32768))>>15)+${r}`,i=`(${c})< SmpLength[${o}] ? `;return e.gainVal===0?`${i}*(BYTE*)(BaseAdr[${o}]+${c})<<8 : 0`:`${i}*(BYTE*)(BaseAdr[${o+1}]-(${c}))<<8 : 0`}function So(e,t,a){const r=(e.val2Value<<8)+1,o=(e.val1Value<<8)+1,c=(e.freqVal<<8)+1,i=a-r-o-c,d=e.gainVal&255,f=e.widthVal<<8<<16>>16,m=32767*d<<1,h=f*d<<1,p=Math.trunc(m/r),y=Math.trunc((m-h)/o),E=Math.trunc(h/c);return`${t}, ${p}, ${y}, ${h}, ${i}, ${E}, ${m}`}function Eo(e){let t=0;for(let a=0;a<31;a++)(e.instruments[a]?.sampleLength??0)>2&&(t=a);return t+1}const yn=["","vol","osc_saw","osc_tri","osc_sine","osc_pulse","osc_noise","enva","envd","add","mul","dly_cyc","cmb_flt_n","reverb","ctrl","sv_flt_n","distortion","","chordgen","sh","","onepole_flt","","adsr","vocoder"];function or(e,t,a,r){const o=e.fn;if(o===17)return yo(e);if(o===20)return bo(e);if(o===23)return So(e,t,r);const c=go[o];if(!c)throw new Error(`unsupported op fn=${o} (instrument ${a+1}, slot ${t})`);if(c.errIfVal1Zero&&e.val1===0)throw new Error(`Error in instrument ${a+1}: ${yn[o]} requires a val1 variable`);return ho(e,t,c.specs)}function ko(e){let t="";for(let a=0;a<31;a++){const r=e.instruments[a];if(!(!r||r.sampleLength<=2)){t+=`// ${r.name}\r
`,t+=`if (instrument == ${a}) {\r
`;for(let o=0;o<16;o++){const c=r.slots[o];if(!c||c.outVar===0||c.fn===22)continue;const i=yn[c.fn]??"";t+=`${Qt[c.outVar]} = ${i}(${or(c,o,a,r.sampleLength)});\r
`}t+=`}\r
`}}return t}function _o(e){let a=Array.from({length:8},(o,c)=>e.importedSamples[c]?.data.length??0).join(", ")+`\r
`;const r=Eo(e);for(let o=0;o<r;o++){const c=e.instruments[o],i=c?.sampleLength??0,d=c?.slots[15]?.fn===22?"Y":"N";if(a+=`$ ${c?.name??""}, ${i}, ${c?.loopOffset??0}, ${c?.loopLength??0}, ${d}\r
#\r
`,!!c)for(let f=0;f<16;f++){const m=c.slots[f];!m||m.outVar===0||m.fn===22||(a+=`${Qt[m.outVar]} = ${yn[m.fn]??""}(${or(m,f,o,i)});\r
`)}}return a}function Ao(){return{mulRightShifts:{"#64":"#1","#32":"#2","#16":"#3","#8":"#4","#4":"#5","#2":"#6","#1":"#7"},mulLeftShifts:{"#256":"#8","#128":"#7","#64":"#6","#32":"#5","#16":"#4","#8":"#3","#4":"#2","#2":"#1"},localLabel:"",instrumentName:[],instrumentLength:[],instrumentLengthInt:[],instrumentRepeatOffset:[],instrumentRepeatLength:[],instrumentLoop:[],sampleTotalLength:0,fineProgressLength:0,externalSampleLength:[],externalSampleLengthInt:[],externalSampleTotalLength:0,currentLargeBufferInstance:0,maxLargeBufferInstance:0,currentWordInstance:0,maxWordInstance:0,currentEnvDInstance:0,maxEnvdInstance:0,usedNoise:!1,useProgress:!0,useFineProgress:!0}}function we(){return`;----------------------------------------------------------------------------
`}function C(e){switch(e){case"v1":return"d0";case"v2":return"d1";case"v3":return"d2";case"v4":return"d3";case"smp":return"d7";default:return"#"+e}}function Ot(e,t){const a=Number(e);return Number.isInteger(a)&&/^[+-]?\d+$/.test(e.trim())?String(a*t):"0"}const Lo=[32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16];function sr(e){return"#"+(Lo[e]<<8)}const Ro=[0,69376,73472,77824,82432,87552,92672,98048,103936,110080,116736,123648,131072];function ln(e){return"#"+Ro[e]}function xo(e,t,a){const r=C(t),o=C(a[0]),c=C(a[1]),i=Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?e.mulRightShifts[c]:"";let d="";return r!==o&&(d+=`				move.w	@VAL,@OR
`),c!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?d+=`				asr.w	@GS,@OR
`:(c.includes("#")||(d+=`				move.w	@GN,@TR1
`,d+=`				and.w	#255,@TR1
`),d+=`				muls	@TR1,@OR
`,d+=`				asr.l	#7,@OR
`)),d=c.includes("#")?d.replaceAll("@TR1",c):d.replaceAll("@TR1","d4"),d=d.replaceAll("@VAL",o),d=d.replaceAll("@GN",c),d=d.replaceAll("@GS",i),d.replaceAll("@OR",r)}function Io(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=C(a[1]),i=C(a[2]),d=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"";let f="";return f+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,i==="#128"?f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`:Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?(f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,f+=`				asr.w	@GS,@OR
`):(i.includes("#")||(f+=`				move.w	@GN,@TR1
`,f+=`				and.w	#255,@TR1
`),f+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,f+=`				muls	@TR1,@OR
`,f+=`				asr.l	#7,@OR
`),f=i.includes("#")?f.replaceAll("@TR1",i):f.replaceAll("@TR1","d4"),f=f.replaceAll("@IN",o),f=f.replaceAll("@FR",c),f=f.replaceAll("@GN",i),f=f.replaceAll("@GS",d),f=f.replaceAll("@OR",r),e.currentWordInstance++,f}function Oo(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=C(a[1]),i=C(a[2]),d=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"";let f="";return f+=`				add.w	@FR,AK_OpInstance+@IN(a5)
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
`)),f=i.includes("#")?f.replaceAll("@TR1",i):f.replaceAll("@TR1","d4"),f=f.replaceAll("@IN",o),f=f.replaceAll("@FR",c),f=f.replaceAll("@GN",i),f=f.replaceAll("@GS",d),f=f.replaceAll("@OR",r),e.currentWordInstance++,f}function No(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=C(a[1]),i=C(a[2]),d=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"";let f="";return f+=`				add.w	@FR,AK_OpInstance+@IN(a5)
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
`)),f=i.includes("#")?f.replaceAll("@TR1",i):f.replaceAll("@TR1","d4"),f=f.replaceAll("@IN",o),f=f.replaceAll("@FR",c),f=f.replaceAll("@GN",i),f=f.replaceAll("@GS",d),f=f.replaceAll("@OR",r),e.currentWordInstance++,f}function Co(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=C(a[1]),i=C(a[2]),d=Object.prototype.hasOwnProperty.call(e.mulRightShifts,i)?e.mulRightShifts[i]:"",f=C(a[3]);let m="";if(m+=`				add.w	@FR,AK_OpInstance+@IN(a5)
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
`)),m=m.replaceAll("@TR1","d4"),m=i.includes("#")?m.replaceAll("@TR2",i):m.replaceAll("@TR2","d5"),m=m.replaceAll("@IN",o),m=m.replaceAll("@FR",c),m=m.replaceAll("@DC",f),m=m.replaceAll("@GN",i),m=m.replaceAll("@GS",d),m=m.replaceAll("@OR",r),e.currentWordInstance++,m}function Vo(e,t,a){const r=C(t),o=C(a[0]),c=Object.prototype.hasOwnProperty.call(e.mulRightShifts,o)?e.mulRightShifts[o]:"";let i="";return i+=`				move.l	AK_NoiseSeeds+0(a5),d4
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
`)),i=o.includes("#")?i.replaceAll("@TR1",o):i.replaceAll("@TR1","d4"),i=i.replaceAll("@GN",o),i=i.replaceAll("@GS",c),i=i.replaceAll("@OR",r),e.usedNoise=!0,i}function To(e,t,a){const r=C(t),o=C(a[0]),c=C(a[1]);let i="";return r===o?i+=`				add.w	@V2,@OR
`:r===c?i+=`				add.w	@V1,@OR
`:(i+=`				move.w	@V1,@OR
`,i+=`				add.w	@V2,@OR
`),i=i+"				bvc.s	.AddNoClamp_"+e.localLabel+`
`,i+=`				spl		@OR
`,i+=`				ext.w	@OR
`,i+=`				eor.w	#$7fff,@OR
`,i=i+".AddNoClamp_"+e.localLabel+`
`,i=i.replaceAll("@OR",r),i=i.replaceAll("@V1",o),i.replaceAll("@V2",c)}function Po(e,t,a){const r=C(t),o=C(a[0]),c=C(a[1]);let i="";return r===o?i+=`				muls	@V2,@OR
`:r===c?i+=`				muls	@V1,@OR
`:(i+=`				move.w	@V1,@OR
`,i+=`				muls	@V2,@OR
`),i+=`				add.l	@OR,@OR
`,i+=`				swap	@OR
`,i=i.replaceAll("@OR",r),i=i.replaceAll("@V1",o),i.replaceAll("@V2",c)}function Mo(e,t,a){const r=C(t),o=C(a[0]);let c="";return r!==o&&(c+=`				move.w	@IR,@OR
`),c+=`				moveq	#9,d4
`,c+=`				asr.w	d4,@OR
`,c+=`				add.w	#64,@OR
`,c=c.replaceAll("@OR",r),c.replaceAll("@IR",o)}function Do(e,t,a){const r=C(t),o=String(e.currentEnvDInstance*4),c=sr(Number.parseInt(a[1],10)),i=Number.parseInt(a[2],10)<<24,d="#"+(Number.parseInt(a[2],10)<<24),f=C(a[3]),m=Object.prototype.hasOwnProperty.call(e.mulRightShifts,f)?e.mulRightShifts[f]:"";let h="";return f.includes("#")||(h+=`				move.w	@GN,@TR1
`,h+=`				and.w	#255,@TR1
`),h+=`				move.l	AK_EnvDValue+@IN(a5),d5
`,h+=`				move.l	d5,@OR
`,h+=`				swap	@OR
`,h+=`				sub.l	@DV,d5
`,d!=="#0"&&(h+=`				cmp.l	@SV,d5
`),h=h+"				bgt.s   .EnvDNoSustain_"+e.localLabel+`
`,h=i>127||i<-128?h+`				move.l	@SV,d5
`:h+`				moveq	@SV,d5
`,h=h+".EnvDNoSustain_"+e.localLabel+`
`,h+=`				move.l	d5,AK_EnvDValue+@IN(a5)
`,f!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,f)?h+=`				asr.w	@GS,@OR
`:(h+=`				muls	@TR1,@OR
`,h+=`				asr.l	#7,@OR
`)),h=f.includes("#")?h.replaceAll("@TR1",f):h.replaceAll("@TR1","d4"),h=h.replaceAll("@IN",o),h=h.replaceAll("@GN",f),h=h.replaceAll("@GS",m),h=h.replaceAll("@OR",r),h=h.replaceAll("@DV",c),h=h.replaceAll("@SV",d),e.currentEnvDInstance++,h}function Fo(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=sr(Number.parseInt(a[1],10)),i="#"+(Number.parseInt(a[2],10)<<24),d=C(a[3]),f=Object.prototype.hasOwnProperty.call(e.mulRightShifts,d)?e.mulRightShifts[d]:"";let m="";return d.includes("#")||(m+=`				move.w	@GN,@TR1
`,m+=`				and.w	#255,@TR1
`),m+=`				move.l	AK_OpInstance+@IN(a5),d5
`,m+=`				move.l	d5,@OR
`,m+=`				swap	@OR
`,m+=`				add.l	@AV,d5
`,m=m+"				bvc.s   .EnvANoMax_"+e.localLabel+`
`,m+=`				move.l	#32767<<16,d5
`,m=m+".EnvANoMax_"+e.localLabel+`
`,m+=`				move.l	d5,AK_OpInstance+@IN(a5)
`,d!=="#128"&&(Object.prototype.hasOwnProperty.call(e.mulRightShifts,d)?m+=`				asr.w	@GS,@OR
`:(m+=`				muls	@TR1,@OR
`,m+=`				asr.l	#7,@OR
`)),m=d.includes("#")?m.replaceAll("@TR1",d):m.replaceAll("@TR1","d4"),m=m.replaceAll("@IN",o),m=m.replaceAll("@GN",d),m=m.replaceAll("@GS",f),m=m.replaceAll("@OR",r),m=m.replaceAll("@AV",c),m=m.replaceAll("@SV",i),e.currentWordInstance+=2,m}function qo(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=C(a[1]),i=C(a[2]),d=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?e.mulLeftShifts[i]:"",f=C(a[3]),m=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,f)?e.mulLeftShifts[f]:"",h=a[4];let p="";switch(p+=`				move.w	AK_OpInstance+AK_BPF+@IN(a5),d5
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
`;break}return p=p.replaceAll("@IN",o),p=p.replaceAll("@VL",c),p=p.replaceAll("@CO",i),p=p.replaceAll("@CS",d),p=p.replaceAll("@RE",f),p=p.replaceAll("@RS",m),p=p.replaceAll("@OR",r),e.currentWordInstance+=3,p}function Bo(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=C(a[1]),i=C(a[2]),d=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,i)?e.mulLeftShifts[i]:"",f=a[3];let m="";return m+=`				move.w	AK_OpInstance+@IN(a5),d5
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
`:f==="1"&&(c!==r&&(m+=`				move.w	@VL,@OR
`),m+=`				sub.w	d5,@OR
`),m=m.replaceAll("@IN",o),m=m.replaceAll("@VL",c),m=m.replaceAll("@CO",i),m=m.replaceAll("@CS",d),m=m.replaceAll("@OR",r),e.currentWordInstance++,m}function $o(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=e.currentLargeBufferInstance*4096,i=String(c),d=C(a[1]),f=C(a[2]),m=f.includes("#"),h=C(a[3]),p=Object.prototype.hasOwnProperty.call(e.mulRightShifts,h)?e.mulRightShifts[h]:"";let y="";return y+=`				move.w	@VL,d4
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
`),y=y.replaceAll("@IN1",o),y=y.replaceAll("@IN2",i),y=y.replaceAll("@VL",d),y=y.replaceAll("@DL",f),y=y.replaceAll("@GN",h),y=y.replaceAll("@GS",p),y=y.replaceAll("@OR",r),e.currentLargeBufferInstance++,e.currentWordInstance++,y}function Ko(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=e.currentLargeBufferInstance*4096,i=String(c),d=C(a[1]),f=C(a[2]),m=f.includes("#"),h=C(a[3]),p=Object.prototype.hasOwnProperty.call(e.mulRightShifts,h)?e.mulRightShifts[h]:"",y=C(a[4]),E=Object.prototype.hasOwnProperty.call(e.mulRightShifts,y)?e.mulRightShifts[y]:"";let w="";return c===0?w+=`				move.l	a1,a4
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
`,w=w.replaceAll("@IN1",o),w=w.replaceAll("@IN2",i),w=w.replaceAll("@VL",d),w=w.replaceAll("@DL",f),w=w.replaceAll("@GN",y),w=w.replaceAll("@GS",E),w=w.replaceAll("@FB",h),w=w.replaceAll("@FS",p),w=w.replaceAll("@OR",r),e.currentLargeBufferInstance++,e.currentWordInstance++,w}function Ho(e,t,a){const r=C(t),o=C(a[0]),c=C(a[1]),i=Object.prototype.hasOwnProperty.call(e.mulRightShifts,c)?e.mulRightShifts[c]:"",d=C(a[2]),f=Object.prototype.hasOwnProperty.call(e.mulRightShifts,d)?e.mulRightShifts[d]:"",m=[557,593,641,677,709,743,787,809];let h="";h+=`				move.l	d7,-(sp)
`,h+=`				sub.l	a6,a6
`;for(let p=0;p<8;p++){const y=String(e.currentWordInstance*2),E=e.currentLargeBufferInstance*4096,w=String(E),S="#"+m[p];E===0?h+=`				move.l	a1,a4
`:E<32767?h+=`				lea		@IN2(a1),a4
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
`,d!=="#128"?(Object.prototype.hasOwnProperty.call(e.mulRightShifts,d)?(h+=`				move.w	d4,d7
`,h+=`				asr.w	@GS,d7
`):d.includes("#")?(h+=`				move.w	d4,d7
`,h+=`				muls	@GN,d7
`,h+=`				asr.l	#7,d7
`):(h+=`				move.w	@GN,d5
`,h+=`				and.w	#255,d5
`,h+=`				move.w	d4,d7
`,h+=`				muls	d5,d7
`,h+=`				asr.l	#7,d7
`),h+=`				add.w	d7,a6
`):h+=`				add.w	d4,a6
`,h=h.replaceAll("@IN1",y),h=h.replaceAll("@IN2",w),h=h.replaceAll("@VL",o),h=h.replaceAll("@DL",S),h=h.replaceAll("@GN",d),h=h.replaceAll("@GS",f),h=h.replaceAll("@FB",c),h=h.replaceAll("@FS",i),h=h.replaceAll("@OR",r),e.currentLargeBufferInstance++,e.currentWordInstance++}return h+=`				move.l	a6,d7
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
`,h.replaceAll("@OR",r)}function Uo(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=String(e.currentWordInstance*2+2),i=C(a[1]),d=C(a[2]);let f="";const m=d.includes("#");let h="";if(!m)h+=`				move.w	@STR,d4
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
`,h=h.replaceAll("@IN1",o),h=h.replaceAll("@IN2",c),h=h.replaceAll("@STR",d),h=h.replaceAll("@STI",f),h=h.replaceAll("@VL",i),h=h.replaceAll("@OR",r),e.currentWordInstance+=2,h}function Go(e,t,a){const r=C(t),o=C(a[0]),c=C(a[1]),i=Object.prototype.hasOwnProperty.call(e.mulLeftShifts,c)?e.mulLeftShifts[c]:"";let d="";return d+=`				move.w	@VL,d5
`,c.includes("#")?Object.prototype.hasOwnProperty.call(e.mulLeftShifts,c)?(d+=`				ext.l	d5
`,d+=`				asl.l	@GS,d5
`,d+=`				asr.l	#5,d5
`):(d+=`				muls	@GN,d5
`,d+=`				asr.l	#5,d5
`):(d+=`				move.w	@GN,d4
`,d+=`				and.w	#255,d4
`,d+=`				muls	d4,d5
`,d+=`				asr.l	#5,d5
`),d+=`				cmp.l	#32767,d5
`,d=d+"				ble.s	.NoClampMaxDist_"+e.localLabel+`
`,d+=`				move.w	#32767,d5
`,d=d+"				bra.s	.NoClampMinDist_"+e.localLabel+`
`,d=d+".NoClampMaxDist_"+e.localLabel+`
`,d+=`				cmp.l	#-32768,d5
`,d=d+"				bge.s	.NoClampMinDist_"+e.localLabel+`
`,d+=`				move.w	#-32768,d5
`,d=d+".NoClampMinDist_"+e.localLabel+`
`,d+=`				asr.w	#1,d5
`,d+=`				move.w	d5,@OR
`,d=d+"				bge.s	.DistNoAbs_"+e.localLabel+`
`,d+=`				neg.w	d5
`,d=d+".DistNoAbs_"+e.localLabel+`
`,d+=`				move.w	#32767,d6
`,d+=`				sub.w	d5,d6
`,d+=`				muls	d6,@OR
`,d+=`				swap	@OR
`,d+=`				asl.w	#3,@OR
`,d=d.replaceAll("@VL",o),d=d.replaceAll("@GN",c),d=d.replaceAll("@GS",i),d.replaceAll("@OR",r)}function zo(e,t,a){const r=e.currentWordInstance*2,o=String(r),c=String(r+4),i=String(r+6),d=C(t),f=C(a[1]),m=C(a[2]),h=C(a[3]),p=C(a[4]),y=C(a[5]),E=C(a[6]),w=e.localLabel;let S="";return S+=`				move.l	AK_OpInstance+@IN1(a5),@OR
`,S+=`				move.w	AK_OpInstance+@IN2(a5),d4
`,S+="				beq.s	.ADSR_A_"+w+`
`,S+=`				subq.w	#1,d4
`,S+="				beq.s	.ADSR_D_"+w+`
`,S+=`				subq.w	#1,d4
`,S+="				beq.s	.ADSR_S_"+w+`
`,S+=".ADSR_R_"+w+`
`,S+=`				sub.l	@RA,@OR
`,S+="				bge.s	.ADSR_End_"+w+`
`,S+=`				moveq	#0,@OR
`,S+="				bra.s	.ADSR_End_"+w+`
`,S+=".ADSR_A_"+w+`
`,S+=`				add.l	@AA,@OR
`,S+=`				cmp.l	@PV,@OR
`,S+="				blt.s	.ADSR_End_"+w+`
`,S+=`				move.l	@PV,@OR
`,S+=`				move.w	#1,AK_OpInstance+@IN2(a5)
`,S+="				bra.s	.ADSR_End_"+w+`
`,S+=".ADSR_D_"+w+`
`,S+=`				sub.l	@DA,@OR
`,S+=`				cmp.l	@SLEV,@OR
`,S+="				bgt.s	.ADSR_End_"+w+`
`,S+=`				move.l	@SLEV,@OR
`,S+=`				move.l	@SLEN,AK_OpInstance+@IN3(a5)
`,S+=`				move.w	#2,AK_OpInstance+@IN2(a5)
`,S+="				bra.s	.ADSR_End_"+w+`
`,S+=".ADSR_S_"+w+`
`,S+=`				subq.l	#1,AK_OpInstance+@IN3(a5)
`,S+="				bge.s	.ADSR_End_"+w+`
`,S+=`				move.w	#3,AK_OpInstance+@IN2(a5)
`,S+=".ADSR_End_"+w+`
`,S+=`				move.l	@OR,AK_OpInstance+@IN1(a5)
`,S+=`				asr.l	#8,@OR
`,S=S.replaceAll("@IN1",o),S=S.replaceAll("@IN2",c),S=S.replaceAll("@IN3",i),S=S.replaceAll("@AA",f),S=S.replaceAll("@DA",m),S=S.replaceAll("@SLEV",h),S=S.replaceAll("@SLEN",p),S=S.replaceAll("@RA",y),S=S.replaceAll("@PV",E),S=S.replaceAll("@OR",d),e.currentWordInstance+=5,S}function Wo(e,t,a){const r=C(t),o=String(e.currentWordInstance*2),c=Ot(a[1],4),i=ln(Number.parseInt(a[2],10)),d=ln(Number.parseInt(a[3],10)),f=ln(Number.parseInt(a[4],10)),m=C(a[5]),h=m.includes("#")?Number.parseInt(a[5],10):0;let p="";return p+=`				move.l	AK_SmpAddr+@BS(a5),a4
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
`),d!=="#0"&&d!==i&&(p+=`				move.w	AK_OpInstance+AK_CHORD2+@IN(a5),d4
`,p+=`				add.l	@N2,AK_OpInstance+AK_CHORD2+@IN(a5)
`,p+=`				move.b	(a4,d4.l),d5
`,p+=`				ext.w	d5
`,p+=`				add.w	d5,d6
`),f!=="#0"&&f!==i&&f!==d&&(p+=`				move.w	AK_OpInstance+AK_CHORD3+@IN(a5),d4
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
`,p=p.replaceAll("@OR",r),p=p.replaceAll("@IN",o),p=p.replaceAll("@BS",c),p=p.replaceAll("@SH",m),p=p.replaceAll("@N1",i),p=p.replaceAll("@N2",d),p=p.replaceAll("@N3",f),e.currentWordInstance+=6,p}function jo(e,t,a){const r=C(t),o=Ot(a[1],4),c=C(a[2]),i=c.includes("#")?Number.parseInt(a[2],10):0;let d="";return i>0&&(d+=`				move.l	d7,d6
`,d=i>8?d+`				add.l	@OS,d6
`:d+`				addq.l	@OS,d6
`),d+=`				moveq	#0,@OR
`,d=i<=0?d+`				cmp.l	AK_SmpLen+@BS(a5),d7
`:d+`				cmp.l	AK_SmpLen+@BS(a5),d6
`,d=d+"				bge.s	.NoClone_"+e.localLabel+`
`,d+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,d=i<=0?d+`				move.b	(a4,d7.l),@OR
`:d+`				move.b	(a4,d6.l),@OR
`,d+=`				asl.w	#8,@OR
`,d=d+".NoClone_"+e.localLabel+`
`,d=d.replaceAll("@OR",r),d=d.replaceAll("@BS",o),d.replaceAll("@OS",c)}function Xo(e,t,a){const r=C(t),o=Ot(a[1],4),c=C(a[2]),i=c.includes("#")?Number.parseInt(a[2],10):0;let d="";return d+=`				move.l	d7,d6
`,i>0&&(d=i>8?d+`				add.l	@OS,d6
`:d+`				addq.l	@OS,d6
`),d+=`				moveq	#0,@OR
`,d+=`				cmp.l	AK_SmpLen+@BS(a5),d6
`,d=d+"				bge.s	.NoClone_"+e.localLabel+`
`,d+=`				move.l	AK_SmpAddr+@BS+4(a5),a4
`,d+=`				neg.l	d6
`,d+=`				move.b	-1(a4,d6.l),@OR
`,d+=`				asl.w	#8,@OR
`,d=d+".NoClone_"+e.localLabel+`
`,d=d.replaceAll("@OR",r),d=d.replaceAll("@BS",o),d.replaceAll("@OS",c)}function Yo(e,t,a){const r=C(t),o=Ot(a[1],4);let c="";return c+=`				moveq	#0,@OR
`,c+=`				cmp.l	AK_ExtSmpLen+@BS(a5),d7
`,c=c+"				bge.s	.NoClone_"+e.localLabel+`
`,c+=`				move.l	AK_ExtSmpAddr+@BS(a5),a4
`,c+=`				move.b	(a4,d7.l),@OR
`,c+=`				asl.w	#8,@OR
`,c=c+".NoClone_"+e.localLabel+`
`,c=c.replaceAll("@OR",r),c.replaceAll("@BS",o)}function Zo(e,t,a,r){const o=Ot(r,4),c=Number.parseInt(a,10);e.fineProgressLength+=Number.parseInt(t,10);let i="";return i+=`				move.l	#@RL,d7
`,i+=`				move.l	AK_SmpAddr+@IN(a5),a0
`,i=c>=32768?i+`				add.l	#@RO,a0
`:i+`				lea		@RO(a0),a0
`,i+=`				move.l	a0,a1
`,i+=`				sub.l	d7,a1
`,i+=`				moveq	#0,d4
`,i+=`				move.l	#32767<<8,d5
`,i+=`				move.l	d5,d0
`,i+=`				divs	d7,d0
`,i=i+"				bvc.s	.LoopGenVC_"+r+`
`,i+=`				moveq	#0,d0
`,i=i+".LoopGenVC_"+r+`
`,i+=`				moveq	#0,d6
`,i+=`				move.w	d0,d6
`,i=i+".LoopGen_"+r+`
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
`,i=i+"				bne.s	.LoopGen_"+r+`
`,i=i.replaceAll("@IN",o),i=i.replaceAll("@RO",a),i.replaceAll("@RL",t)}const Jo=[{match:"vol(",gen:xo},{match:"osc_saw(",gen:Io},{match:"osc_tri(",gen:Oo},{match:"osc_sine(",gen:No},{match:"osc_pulse(",gen:Co},{match:"osc_noise(",gen:Vo},{match:"sh(",gen:Uo},{match:"envd(",gen:Do},{match:"enva(",gen:Fo},{match:"mul(",gen:Po},{match:"add(",gen:To},{match:"ctrl(",gen:Mo},{match:"dly_cyc(",gen:$o},{match:"cmb_flt_n(",gen:Ko},{match:"reverb(",gen:Ho},{match:"sv_flt_n(",gen:qo},{match:"onepole_flt(",gen:Bo},{match:"chordgen(",gen:Wo},{match:"clone(",gen:jo},{match:"clone_reverse(",gen:Xo},{match:"imported_sample(",gen:Yo},{match:"distortion(",gen:Go},{match:"adsr(",gen:zo}];function Qo(e,t,a,r){for(const{match:o,gen:c}of Jo)if(t.includes(o))return c(e,a,r);return""}function es(e){let t="";if(t+=`AK_ResetVars:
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
`}function ts(e){let t="";t+=`				rsreset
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
`}function Tn(e){return(e>>>0).toString(16).padStart(8,"0")}function ns(e,t,a){let r="";r+=we(),r+=`;
`,r+=`; Generated with Aklang2Asm V1.1, by Dan/Lemon. 2021-2022.
`,r+=`;
`,r+=`; Based on Alcatraz Amigaklang rendering core. (c) Jochen 'Virgill' Feldkötter 2020.
`,r+=`;
`,r+=`; What's new in V1.1?
`,r+=`; - Instance offsets fixed in ADSR operator
`,r+=`; - Incorrect shift direction fixed in OnePoleFilter operator
`,r+=`; - Loop Generator now correctly interleaved with instrument generation
`,r+=`; - Fine progress includes loop generation, and new AK_FINE_PROGRESS_LEN added
`,r+=`; - Reverb large buffer instance offsets were wrong, causing potential buffer overrun
`,r+=`;
`,r+=`; Call 'AK_Generate' with the following registers set:
`,r+=`; a0 = Sample Buffer Start Address
`,r+=`; a1 = %LARGEBUFFSIZE% Bytes Temporary Work Buffer Address (can be freed after sample rendering complete)
`,r+=`; a2 = External Samples Address (need not be in chip memory, and can be freed after sample rendering complete)
`,r+=`; a3 = Rendering Progress Address (2 modes available... see below)
`,r+=`;
`,r+=`; AK_FINE_PROGRESS equ 0 = rendering progress as a byte (current instrument number)
`,r+=`; AK_FINE_PROGRESS equ 1 = rendering progress as a long (current sample byte)
`,r+=`;
`,r+=we(),r+=`
`,r+="AK_USE_PROGRESS			equ "+(e.useProgress?"1":"0")+`
`,r+="AK_FINE_PROGRESS		equ "+(e.useFineProgress?"1":"0")+`
`,r+=`AK_FINE_PROGRESS_LEN	equ %FINEPROGRESSLEN%
`,r+=`AK_SMP_LEN				equ %SAMPLESIZE%
`,r+="AK_EXT_SMP_LEN			equ "+e.externalSampleTotalLength+`
`,r+=`
`,r+=`AK_Generate:
`,r+=`
`,r+=`				lea		AK_Vars(pc),a5
`,r+=`
`,r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						move.b	#-1,(a3)
`,r+=`					else
`,r+=`						move.l	#0,(a3)
`,r+=`					endif
`,r+=`				endif
`,r+=`
`,r+=`				; Create sample & external sample base addresses
`,r+=`				lea		AK_SmpLen(a5),a6
`,r+=`				lea		AK_SmpAddr(a5),a4
`,r+=`				move.l	a0,d0
`,r+=`				moveq	#31-1,d7
`,r+=`.SmpAdrLoop		move.l	d0,(a4)+
`,r+=`				add.l	(a6)+,d0
`,r+=`				dbra	d7,.SmpAdrLoop
`,r+=`				move.l	a2,d0
`,r+=`				moveq	#8-1,d7
`,r+=`.ExtSmpAdrLoop	move.l	d0,(a4)+
`,r+=`				add.l	(a6)+,d0
`,r+=`				dbra	d7,.ExtSmpAdrLoop
`,r+=`
`,e.externalSampleTotalLength>0&&(r+=`				; Convert external samples from stored deltas
`,r+=`				move.l	a2,a6
`,r+=`				move.w	#AK_EXT_SMP_LEN-1,d7
`,r+=`				moveq	#0,d0
`,r+=`.DeltaLoop		add.b	(a6),d0
`,r+=`				move.b	d0,(a6)+
`,r+=`				dbra	d7,.DeltaLoop
`,r+=`
`);for(let o=0;o<t.length;o++){const{header:c,statements:i}=t[o];if(e.instrumentName.push(c[0]),e.instrumentLength.push(c[1]),e.instrumentLengthInt.push(parseInt(c[1],10)),e.sampleTotalLength+=parseInt(c[1],10),e.fineProgressLength+=parseInt(c[1],10),e.instrumentRepeatOffset.push(c[2]),e.instrumentRepeatLength.push(c[3]),e.instrumentLoop.push(c[4]),i.length===0){r+=we(),r+=`; Empty Instrument
`,r+=we(),r+=`
`;const d=parseInt(e.instrumentLength[o],10);d!==0&&(d<=8?r+="				addq.w	#"+e.instrumentLength[o]+`,a0
`:d>32767?r+="				add.l	#"+e.instrumentLength[o]+`,a0
`:r+="				lea		"+e.instrumentLength[o]+`(a0),a0
`,d<=8?(r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						addq.b	#1,(a3)
`,r+=`					else
`,r+="						addq.l	#"+e.instrumentLength[o]+`,(a3)
`,r+=`					endif
`,r+=`				endif
`):(r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						addq.b	#1,(a3)
`,r+=`					else
`,r+="						add.l	#"+e.instrumentLength[o]+`,(a3)
`,r+=`					endif
`,r+=`				endif
`),r+=`
`);continue}r+=we(),r+="; Instrument "+(o+1)+" - "+e.instrumentName[o]+`
`,r+=we(),r+=`
`,r+=o!==0?"				moveq	#"+e.currentLargeBufferInstance+`,d0
`:`				moveq	#%MAXLARGEBUFFERINSTANCES%,d0
`,r+=`				bsr		AK_ResetVars
`,r+=`				moveq	#0,d7
`,r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						addq.b	#1,(a3)
`,r+=`					endif
`,r+=`				endif
`,r+=".Inst"+(o+1)+`Loop
`,e.currentLargeBufferInstance=0,e.currentWordInstance=0,e.currentEnvDInstance=0;for(let d=0;d<i.length;d++){const f=i[d];e.localLabel=o+1+"_"+(d+1),r+="				; "+f+`
`,r+=a(e,f),r+=`
`}r+=`				asr.w	#8,d0
`,r+=`				move.b	d0,(a0)+
`,r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifne	AK_FINE_PROGRESS
`,r+=`						addq.l	#1,(a3)
`,r+=`					endif
`,r+=`				endif
`,r+=`				addq.l	#1,d7
`,r+="				cmp.l	AK_SmpLen+"+(o<<2)+`(a5),d7
`,r+="				blt		.Inst"+(o+1)+`Loop
`,r+=`
`,e.instrumentLoop[o]==="Y"&&(r+=`				movem.l a0-a1,-(sp)	;Stash sample base address & large buffer address for loop generator
`),e.currentLargeBufferInstance>e.maxLargeBufferInstance&&(e.maxLargeBufferInstance=e.currentLargeBufferInstance),e.currentWordInstance>e.maxWordInstance&&(e.maxWordInstance=e.currentWordInstance),e.currentEnvDInstance>e.maxEnvdInstance&&(e.maxEnvdInstance=e.currentEnvDInstance),e.instrumentLoop[o]==="Y"&&(r+=`
`,r+=we(),r+="; Instrument "+(o+1)+" - Loop Generator (Offset: "+e.instrumentRepeatOffset[o]+" Length: "+e.instrumentRepeatLength[o]+`
`,r+=we(),r+=`
`,r+=Zo(e,e.instrumentRepeatLength[o],e.instrumentRepeatOffset[o],String(o)),r+=`
`,r+=`				movem.l (sp)+,a0-a1	;Restore sample base address & large buffer address after loop generator
`,r+=`
`)}return(e.maxWordInstance&1)===1&&e.maxWordInstance++,r+=`
`,r+=we(),r+=`
`,r+=`				; Clear first 2 bytes of each sample
`,r+=`				lea		AK_SmpAddr(a5),a6
`,r+=`				moveq	#0,d0
`,r+=`				moveq	#31-1,d7
`,r+=`.SmpClrLoop		move.l	(a6)+,a4
`,r+=`				move.b	d0,(a4)+
`,r+=`				move.b	d0,(a4)+
`,r+=`				dbra	d7,.SmpClrLoop
`,r+=`
`,r+=`				rts
`,r+=`
`,r+=we(),r+=`
`,r+=es(e),r+=`
`,r+=we(),r+=`
`,r+=ts(e),r+=`
`,r+=we(),r=r.replaceAll("%SAMPLESIZE%",String(e.sampleTotalLength)),r=r.replaceAll("%FINEPROGRESSLEN%",String(e.fineProgressLength)),r=r.replaceAll("%LARGEBUFFSIZE%",String(e.maxLargeBufferInstance*4096)),r=r.replaceAll("%MAXLARGEBUFFERINSTANCES%",String(e.maxLargeBufferInstance)),r=r.replaceAll("%MAXWORDINSTANCES%",String(e.maxWordInstance)),r=r.replaceAll("%MAXENVDINSTANCES%",String(e.maxEnvdInstance)),r}function en(e){const t=_o(e),a=Ao(),r=t.split("$"),c=r.shift().replace(/\r/g,"").replace(/\n/g,"").replace(/ /g,"");for(const d of c.split(",")){a.externalSampleLength.push(d);const f=parseInt(d,10);a.externalSampleLengthInt.push(f),a.externalSampleTotalLength+=f}const i=[];for(let d=0;d<r.length;d++){const m=r[d].replace(/\r/g,"").replace(/\n/g,"").split("#"),p=m[0].replace(/ /g,"").split(",");let y=m[1].split(";");y=y.filter(E=>E.length>0),i.push({header:p,statements:y})}return ns(a,i,(d,f)=>{const m=f.substring(0,2),h=f.indexOf("(")+1,p=f.indexOf(")"),y=f.substring(h,p).replace(/ /g,"").split(",");return Qo(d,f,m,y)})}const rs="modulepreload",as=function(e){return"/"+e},Pn={},os=function(t,a,r){let o=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),d=i?.nonce||i?.getAttribute("nonce");o=Promise.allSettled(a.map(f=>{if(f=as(f),f in Pn)return;Pn[f]=!0;const m=f.endsWith(".css"),h=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${h}`))return;const p=document.createElement("link");if(p.rel=m?"stylesheet":rs,m||(p.as="script"),p.crossOrigin="",p.href=f,d&&p.setAttribute("nonce",d),document.head.appendChild(p),m)return new Promise((y,E)=>{p.addEventListener("load",y),p.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${f}`)))})}))}function c(i){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=i,window.dispatchEvent(d),!d.defaultPrevented)throw i}return o.then(i=>{for(const d of i||[])d.status==="rejected"&&c(d.reason);return t().catch(c)})};async function ss(e={}){var t,a=e,r=typeof window=="object",o=typeof WorkerGlobalScope<"u",c=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(c){const{createRequire:n}=await os(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var i=n(import.meta.url)}var d=[],f="./this.program",m=(n,l)=>{throw l},h=import.meta.url,p="";function y(n){return a.locateFile?a.locateFile(n,p):p+n}var E,w;if(c){var S=i("fs");h.startsWith("file:")&&(p=i("path").dirname(i("url").fileURLToPath(h))+"/"),w=n=>{n=F(n)?new URL(n):n;var l=S.readFileSync(n);return l},E=async(n,l=!0)=>{n=F(n)?new URL(n):n;var u=S.readFileSync(n,l?void 0:"utf8");return u},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(n,l)=>{throw process.exitCode=n,l}}else if(r||o){try{p=new URL(".",h).href}catch{}o&&(w=n=>{var l=new XMLHttpRequest;return l.open("GET",n,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),E=async n=>{if(F(n))return new Promise((u,v)=>{var g=new XMLHttpRequest;g.open("GET",n,!0),g.responseType="arraybuffer",g.onload=()=>{if(g.status==200||g.status==0&&g.response){u(g.response);return}v(g.status)},g.onerror=v,g.send(null)});var l=await fetch(n,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}var R=console.log.bind(console),x=console.error.bind(console),_,L=!1,B,F=n=>n.startsWith("file://"),W,N,M,q,$,Y,D,G,j,me=!1;function Le(){var n=M.buffer;q=new Int8Array(n),Y=new Int16Array(n),$=new Uint8Array(n),D=new Int32Array(n),G=new Uint32Array(n),j=new BigInt64Array(n),new BigUint64Array(n)}function Be(){if(a.preRun)for(typeof a.preRun=="function"&&(a.preRun=[a.preRun]);a.preRun.length;)ve(a.preRun.shift());mt(tt)}function Te(){me=!0,!a.noFSInit&&!s.initialized&&s.init(),Et.__wasm_call_ctors(),s.ignorePermissions=!1}function Pe(){Ln(),s.quit()}function $e(){if(a.postRun)for(typeof a.postRun=="function"&&(a.postRun=[a.postRun]);a.postRun.length;)et(a.postRun.shift());mt(Tt)}var de=0,Re=null;function V(n){de++,a.monitorRunDependencies?.(de)}function Z(n){if(de--,a.monitorRunDependencies?.(de),de==0&&Re){var l=Re;Re=null,l()}}function fe(n){a.onAbort?.(n),n="Aborted("+n+")",x(n),L=!0,n+=". Build with -sASSERTIONS for more info.";var l=new WebAssembly.RuntimeError(n);throw N?.(l),l}var Ue;function he(){return a.locateFile?y("vasm-m68k.wasm"):new URL("/assets/vasm-m68k-C1oaWw60.wasm",import.meta.url).href}function Nt(n){if(n==Ue&&_)return new Uint8Array(_);if(w)return w(n);throw"both async and sync fetching of the wasm failed"}async function Je(n){if(!_)try{var l=await E(n);return new Uint8Array(l)}catch{}return Nt(n)}async function Ct(n,l){try{var u=await Je(n),v=await WebAssembly.instantiate(u,l);return v}catch(g){x(`failed to asynchronously prepare wasm: ${g}`),fe(g)}}async function Qe(n,l,u){if(!n&&!F(l)&&!c)try{var v=fetch(l,{credentials:"same-origin"}),g=await WebAssembly.instantiateStreaming(v,u);return g}catch(b){x(`wasm streaming compile failed: ${b}`),x("falling back to ArrayBuffer instantiation")}return Ct(l,u)}function nn(){return{env:In,wasi_snapshot_preview1:In}}async function Ge(){function n(b,k){return Et=b.exports,M=Et.memory,Le(),Gr(Et),Z(),Et}V();function l(b){return n(b.instance)}var u=nn();if(a.instantiateWasm)return new Promise((b,k)=>{a.instantiateWasm(u,(A,T)=>{b(n(A))})});Ue??=he();var v=await Qe(_,Ue,u),g=l(v);return g}class Vt{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var mt=n=>{for(;n.length>0;)n.shift()(a)},Tt=[],et=n=>Tt.push(n),tt=[],ve=n=>tt.push(n),Pt=!1,xe=()=>{var n=D[+I.varargs>>2];return I.varargs+=4,n},Ie=xe,ne={isAbs:n=>n.charAt(0)==="/",splitPath:n=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(n).slice(1)},normalizeArray:(n,l)=>{for(var u=0,v=n.length-1;v>=0;v--){var g=n[v];g==="."?n.splice(v,1):g===".."?(n.splice(v,1),u++):u&&(n.splice(v,1),u--)}if(l)for(;u;u--)n.unshift("..");return n},normalize:n=>{var l=ne.isAbs(n),u=n.slice(-1)==="/";return n=ne.normalizeArray(n.split("/").filter(v=>!!v),!l).join("/"),!n&&!l&&(n="."),n&&u&&(n+="/"),(l?"/":"")+n},dirname:n=>{var l=ne.splitPath(n),u=l[0],v=l[1];return!u&&!v?".":(v&&(v=v.slice(0,-1)),u+v)},basename:n=>n&&n.match(/([^\/]+|\/)\/*$/)[1],join:(...n)=>ne.normalize(n.join("/")),join2:(n,l)=>ne.normalize(n+"/"+l)},rn=()=>{if(c){var n=i("crypto");return l=>n.randomFillSync(l)}return l=>crypto.getRandomValues(l)},Oe=n=>{(Oe=rn())(n)},Me={resolve:(...n)=>{for(var l="",u=!1,v=n.length-1;v>=-1&&!u;v--){var g=v>=0?n[v]:s.cwd();if(typeof g!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!g)return"";l=g+"/"+l,u=ne.isAbs(g)}return l=ne.normalizeArray(l.split("/").filter(b=>!!b),!u).join("/"),(u?"/":"")+l||"."},relative:(n,l)=>{n=Me.resolve(n).slice(1),l=Me.resolve(l).slice(1);function u(X){for(var ae=0;ae<X.length&&X[ae]==="";ae++);for(var se=X.length-1;se>=0&&X[se]==="";se--);return ae>se?[]:X.slice(ae,se-ae+1)}for(var v=u(n.split("/")),g=u(l.split("/")),b=Math.min(v.length,g.length),k=b,A=0;A<b;A++)if(v[A]!==g[A]){k=A;break}for(var T=[],A=k;A<v.length;A++)T.push("..");return T=T.concat(g.slice(k)),T.join("/")}},nt=typeof TextDecoder<"u"?new TextDecoder:void 0,rt=(n,l,u,v)=>{for(var g=l+u;n[l]&&!(l>=g);)++l;return l},De=(n,l=0,u,v)=>{var g=rt(n,l,u);if(g-l>16&&n.buffer&&nt)return nt.decode(n.subarray(l,g));for(var b="";l<g;){var k=n[l++];if(!(k&128)){b+=String.fromCharCode(k);continue}var A=n[l++]&63;if((k&224)==192){b+=String.fromCharCode((k&31)<<6|A);continue}var T=n[l++]&63;if((k&240)==224?k=(k&15)<<12|A<<6|T:k=(k&7)<<18|A<<12|T<<6|n[l++]&63,k<65536)b+=String.fromCharCode(k);else{var X=k-65536;b+=String.fromCharCode(55296|X>>10,56320|X&1023)}}return b},Ne=[],at=n=>{for(var l=0,u=0;u<n.length;++u){var v=n.charCodeAt(u);v<=127?l++:v<=2047?l+=2:v>=55296&&v<=57343?(l+=4,++u):l+=3}return l},ht=(n,l,u,v)=>{if(!(v>0))return 0;for(var g=u,b=u+v-1,k=0;k<n.length;++k){var A=n.codePointAt(k);if(A<=127){if(u>=b)break;l[u++]=A}else if(A<=2047){if(u+1>=b)break;l[u++]=192|A>>6,l[u++]=128|A&63}else if(A<=65535){if(u+2>=b)break;l[u++]=224|A>>12,l[u++]=128|A>>6&63,l[u++]=128|A&63}else{if(u+3>=b)break;l[u++]=240|A>>18,l[u++]=128|A>>12&63,l[u++]=128|A>>6&63,l[u++]=128|A&63,k++}}return l[u]=0,u-g},ot=(n,l,u)=>{var v=at(n)+1,g=new Array(v),b=ht(n,g,0,g.length);return g.length=b,g},vt=()=>{if(!Ne.length){var n=null;if(c){var l=256,u=Buffer.alloc(l),v=0,g=process.stdin.fd;try{v=S.readSync(g,u,0,l)}catch(b){if(b.toString().includes("EOF"))v=0;else throw b}v>0&&(n=u.slice(0,v).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(n=window.prompt("Input: "),n!==null&&(n+=`
`));if(!n)return null;Ne=ot(n)}return Ne.shift()},Ce={ttys:[],init(){},shutdown(){},register(n,l){Ce.ttys[n]={input:[],output:[],ops:l},s.registerDevice(n,Ce.stream_ops)},stream_ops:{open(n){var l=Ce.ttys[n.node.rdev];if(!l)throw new s.ErrnoError(43);n.tty=l,n.seekable=!1},close(n){n.tty.ops.fsync(n.tty)},fsync(n){n.tty.ops.fsync(n.tty)},read(n,l,u,v,g){if(!n.tty||!n.tty.ops.get_char)throw new s.ErrnoError(60);for(var b=0,k=0;k<v;k++){var A;try{A=n.tty.ops.get_char(n.tty)}catch{throw new s.ErrnoError(29)}if(A===void 0&&b===0)throw new s.ErrnoError(6);if(A==null)break;b++,l[u+k]=A}return b&&(n.node.atime=Date.now()),b},write(n,l,u,v,g){if(!n.tty||!n.tty.ops.put_char)throw new s.ErrnoError(60);try{for(var b=0;b<v;b++)n.tty.ops.put_char(n.tty,l[u+b])}catch{throw new s.ErrnoError(29)}return v&&(n.node.mtime=n.node.ctime=Date.now()),b}},default_tty_ops:{get_char(n){return vt()},put_char(n,l){l===null||l===10?(R(De(n.output)),n.output=[]):l!=0&&n.output.push(l)},fsync(n){n.output?.length>0&&(R(De(n.output)),n.output=[])},ioctl_tcgets(n){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(n,l,u){return 0},ioctl_tiocgwinsz(n){return[24,80]}},default_tty1_ops:{put_char(n,l){l===null||l===10?(x(De(n.output)),n.output=[]):l!=0&&n.output.push(l)},fsync(n){n.output?.length>0&&(x(De(n.output)),n.output=[])}}},ze=n=>{fe()},H={ops_table:null,mount(n){return H.createNode(null,"/",16895,0)},createNode(n,l,u,v){if(s.isBlkdev(u)||s.isFIFO(u))throw new s.ErrnoError(63);H.ops_table||={dir:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr,lookup:H.node_ops.lookup,mknod:H.node_ops.mknod,rename:H.node_ops.rename,unlink:H.node_ops.unlink,rmdir:H.node_ops.rmdir,readdir:H.node_ops.readdir,symlink:H.node_ops.symlink},stream:{llseek:H.stream_ops.llseek}},file:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr},stream:{llseek:H.stream_ops.llseek,read:H.stream_ops.read,write:H.stream_ops.write,mmap:H.stream_ops.mmap,msync:H.stream_ops.msync}},link:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr,readlink:H.node_ops.readlink},stream:{}},chrdev:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr},stream:s.chrdev_stream_ops}};var g=s.createNode(n,l,u,v);return s.isDir(g.mode)?(g.node_ops=H.ops_table.dir.node,g.stream_ops=H.ops_table.dir.stream,g.contents={}):s.isFile(g.mode)?(g.node_ops=H.ops_table.file.node,g.stream_ops=H.ops_table.file.stream,g.usedBytes=0,g.contents=null):s.isLink(g.mode)?(g.node_ops=H.ops_table.link.node,g.stream_ops=H.ops_table.link.stream):s.isChrdev(g.mode)&&(g.node_ops=H.ops_table.chrdev.node,g.stream_ops=H.ops_table.chrdev.stream),g.atime=g.mtime=g.ctime=Date.now(),n&&(n.contents[l]=g,n.atime=n.mtime=n.ctime=g.atime),g},getFileDataAsTypedArray(n){return n.contents?n.contents.subarray?n.contents.subarray(0,n.usedBytes):new Uint8Array(n.contents):new Uint8Array(0)},expandFileStorage(n,l){var u=n.contents?n.contents.length:0;if(!(u>=l)){var v=1024*1024;l=Math.max(l,u*(u<v?2:1.125)>>>0),u!=0&&(l=Math.max(l,256));var g=n.contents;n.contents=new Uint8Array(l),n.usedBytes>0&&n.contents.set(g.subarray(0,n.usedBytes),0)}},resizeFileStorage(n,l){if(n.usedBytes!=l)if(l==0)n.contents=null,n.usedBytes=0;else{var u=n.contents;n.contents=new Uint8Array(l),u&&n.contents.set(u.subarray(0,Math.min(l,n.usedBytes))),n.usedBytes=l}},node_ops:{getattr(n){var l={};return l.dev=s.isChrdev(n.mode)?n.id:1,l.ino=n.id,l.mode=n.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=n.rdev,s.isDir(n.mode)?l.size=4096:s.isFile(n.mode)?l.size=n.usedBytes:s.isLink(n.mode)?l.size=n.link.length:l.size=0,l.atime=new Date(n.atime),l.mtime=new Date(n.mtime),l.ctime=new Date(n.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(n,l){for(const u of["mode","atime","mtime","ctime"])l[u]!=null&&(n[u]=l[u]);l.size!==void 0&&H.resizeFileStorage(n,l.size)},lookup(n,l){throw H.doesNotExistError||(H.doesNotExistError=new s.ErrnoError(44),H.doesNotExistError.stack="<generic error, no stack>"),H.doesNotExistError},mknod(n,l,u,v){return H.createNode(n,l,u,v)},rename(n,l,u){var v;try{v=s.lookupNode(l,u)}catch{}if(v){if(s.isDir(n.mode))for(var g in v.contents)throw new s.ErrnoError(55);s.hashRemoveNode(v)}delete n.parent.contents[n.name],l.contents[u]=n,n.name=u,l.ctime=l.mtime=n.parent.ctime=n.parent.mtime=Date.now()},unlink(n,l){delete n.contents[l],n.ctime=n.mtime=Date.now()},rmdir(n,l){var u=s.lookupNode(n,l);for(var v in u.contents)throw new s.ErrnoError(55);delete n.contents[l],n.ctime=n.mtime=Date.now()},readdir(n){return[".","..",...Object.keys(n.contents)]},symlink(n,l,u){var v=H.createNode(n,l,41471,0);return v.link=u,v},readlink(n){if(!s.isLink(n.mode))throw new s.ErrnoError(28);return n.link}},stream_ops:{read(n,l,u,v,g){var b=n.node.contents;if(g>=n.node.usedBytes)return 0;var k=Math.min(n.node.usedBytes-g,v);if(k>8&&b.subarray)l.set(b.subarray(g,g+k),u);else for(var A=0;A<k;A++)l[u+A]=b[g+A];return k},write(n,l,u,v,g,b){if(l.buffer===q.buffer&&(b=!1),!v)return 0;var k=n.node;if(k.mtime=k.ctime=Date.now(),l.subarray&&(!k.contents||k.contents.subarray)){if(b)return k.contents=l.subarray(u,u+v),k.usedBytes=v,v;if(k.usedBytes===0&&g===0)return k.contents=l.slice(u,u+v),k.usedBytes=v,v;if(g+v<=k.usedBytes)return k.contents.set(l.subarray(u,u+v),g),v}if(H.expandFileStorage(k,g+v),k.contents.subarray&&l.subarray)k.contents.set(l.subarray(u,u+v),g);else for(var A=0;A<v;A++)k.contents[g+A]=l[u+A];return k.usedBytes=Math.max(k.usedBytes,g+v),v},llseek(n,l,u){var v=l;if(u===1?v+=n.position:u===2&&s.isFile(n.node.mode)&&(v+=n.node.usedBytes),v<0)throw new s.ErrnoError(28);return v},mmap(n,l,u,v,g){if(!s.isFile(n.node.mode))throw new s.ErrnoError(43);var b,k,A=n.node.contents;if(!(g&2)&&A&&A.buffer===q.buffer)k=!1,b=A.byteOffset;else{if(k=!0,b=ze(),!b)throw new s.ErrnoError(48);A&&((u>0||u+l<A.length)&&(A.subarray?A=A.subarray(u,u+l):A=Array.prototype.slice.call(A,u,u+l)),q.set(A,b))}return{ptr:b,allocated:k}},msync(n,l,u,v,g){return H.stream_ops.write(n,l,0,v,u,!1),0}}},Ke=async n=>{var l=await E(n);return new Uint8Array(l)},gt=(...n)=>s.createDataFile(...n),wt=[],bt=(n,l,u,v)=>{typeof Browser<"u"&&Browser.init();var g=!1;return wt.forEach(b=>{g||b.canHandle(l)&&(b.handle(n,l,u,v),g=!0)}),g},yt=(n,l,u,v,g,b,k,A,T,X)=>{var ae=l?Me.resolve(ne.join2(n,l)):n;function se(ee){function U(J){X?.(),A||gt(n,l,J,v,g,T),b?.(),Z()}bt(ee,ae,U,()=>{k?.(),Z()})||U(ee)}V(),typeof u=="string"?Ke(u).then(se,k):se(u)},st=n=>{var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},u=l[n];if(typeof u>"u")throw new Error(`Unknown file open mode: ${n}`);return u},lt=(n,l)=>{var u=0;return n&&(u|=365),l&&(u|=146),u},s={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(n){this.errno=n}},FSStream:class{shared={};get object(){return this.node}set object(n){this.node=n}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(n){this.shared.flags=n}get position(){return this.shared.position}set position(n){this.shared.position=n}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(n,l,u,v){n||(n=this),this.parent=n,this.mount=n.mount,this.id=s.nextInode++,this.name=l,this.mode=u,this.rdev=v,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(n){n?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(n){n?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return s.isDir(this.mode)}get isDevice(){return s.isChrdev(this.mode)}},lookupPath(n,l={}){if(!n)throw new s.ErrnoError(44);l.follow_mount??=!0,ne.isAbs(n)||(n=s.cwd()+"/"+n);e:for(var u=0;u<40;u++){for(var v=n.split("/").filter(X=>!!X),g=s.root,b="/",k=0;k<v.length;k++){var A=k===v.length-1;if(A&&l.parent)break;if(v[k]!=="."){if(v[k]===".."){if(b=ne.dirname(b),s.isRoot(g)){n=b+"/"+v.slice(k+1).join("/"),u--;continue e}else g=g.parent;continue}b=ne.join2(b,v[k]);try{g=s.lookupNode(g,v[k])}catch(X){if(X?.errno===44&&A&&l.noent_okay)return{path:b};throw X}if(s.isMountpoint(g)&&(!A||l.follow_mount)&&(g=g.mounted.root),s.isLink(g.mode)&&(!A||l.follow)){if(!g.node_ops.readlink)throw new s.ErrnoError(52);var T=g.node_ops.readlink(g);ne.isAbs(T)||(T=ne.dirname(b)+"/"+T),n=T+"/"+v.slice(k+1).join("/");continue e}}}return{path:b,node:g}}throw new s.ErrnoError(32)},getPath(n){for(var l;;){if(s.isRoot(n)){var u=n.mount.mountpoint;return l?u[u.length-1]!=="/"?`${u}/${l}`:u+l:u}l=l?`${n.name}/${l}`:n.name,n=n.parent}},hashName(n,l){for(var u=0,v=0;v<l.length;v++)u=(u<<5)-u+l.charCodeAt(v)|0;return(n+u>>>0)%s.nameTable.length},hashAddNode(n){var l=s.hashName(n.parent.id,n.name);n.name_next=s.nameTable[l],s.nameTable[l]=n},hashRemoveNode(n){var l=s.hashName(n.parent.id,n.name);if(s.nameTable[l]===n)s.nameTable[l]=n.name_next;else for(var u=s.nameTable[l];u;){if(u.name_next===n){u.name_next=n.name_next;break}u=u.name_next}},lookupNode(n,l){var u=s.mayLookup(n);if(u)throw new s.ErrnoError(u);for(var v=s.hashName(n.id,l),g=s.nameTable[v];g;g=g.name_next){var b=g.name;if(g.parent.id===n.id&&b===l)return g}return s.lookup(n,l)},createNode(n,l,u,v){var g=new s.FSNode(n,l,u,v);return s.hashAddNode(g),g},destroyNode(n){s.hashRemoveNode(n)},isRoot(n){return n===n.parent},isMountpoint(n){return!!n.mounted},isFile(n){return(n&61440)===32768},isDir(n){return(n&61440)===16384},isLink(n){return(n&61440)===40960},isChrdev(n){return(n&61440)===8192},isBlkdev(n){return(n&61440)===24576},isFIFO(n){return(n&61440)===4096},isSocket(n){return(n&49152)===49152},flagsToPermissionString(n){var l=["r","w","rw"][n&3];return n&512&&(l+="w"),l},nodePermissions(n,l){return s.ignorePermissions?0:l.includes("r")&&!(n.mode&292)||l.includes("w")&&!(n.mode&146)||l.includes("x")&&!(n.mode&73)?2:0},mayLookup(n){if(!s.isDir(n.mode))return 54;var l=s.nodePermissions(n,"x");return l||(n.node_ops.lookup?0:2)},mayCreate(n,l){if(!s.isDir(n.mode))return 54;try{var u=s.lookupNode(n,l);return 20}catch{}return s.nodePermissions(n,"wx")},mayDelete(n,l,u){var v;try{v=s.lookupNode(n,l)}catch(b){return b.errno}var g=s.nodePermissions(n,"wx");if(g)return g;if(u){if(!s.isDir(v.mode))return 54;if(s.isRoot(v)||s.getPath(v)===s.cwd())return 10}else if(s.isDir(v.mode))return 31;return 0},mayOpen(n,l){return n?s.isLink(n.mode)?32:s.isDir(n.mode)&&(s.flagsToPermissionString(l)!=="r"||l&576)?31:s.nodePermissions(n,s.flagsToPermissionString(l)):44},checkOpExists(n,l){if(!n)throw new s.ErrnoError(l);return n},MAX_OPEN_FDS:4096,nextfd(){for(var n=0;n<=s.MAX_OPEN_FDS;n++)if(!s.streams[n])return n;throw new s.ErrnoError(33)},getStreamChecked(n){var l=s.getStream(n);if(!l)throw new s.ErrnoError(8);return l},getStream:n=>s.streams[n],createStream(n,l=-1){return n=Object.assign(new s.FSStream,n),l==-1&&(l=s.nextfd()),n.fd=l,s.streams[l]=n,n},closeStream(n){s.streams[n]=null},dupStream(n,l=-1){var u=s.createStream(n,l);return u.stream_ops?.dup?.(u),u},doSetAttr(n,l,u){var v=n?.stream_ops.setattr,g=v?n:l;v??=l.node_ops.setattr,s.checkOpExists(v,63),v(g,u)},chrdev_stream_ops:{open(n){var l=s.getDevice(n.node.rdev);n.stream_ops=l.stream_ops,n.stream_ops.open?.(n)},llseek(){throw new s.ErrnoError(70)}},major:n=>n>>8,minor:n=>n&255,makedev:(n,l)=>n<<8|l,registerDevice(n,l){s.devices[n]={stream_ops:l}},getDevice:n=>s.devices[n],getMounts(n){for(var l=[],u=[n];u.length;){var v=u.pop();l.push(v),u.push(...v.mounts)}return l},syncfs(n,l){typeof n=="function"&&(l=n,n=!1),s.syncFSRequests++,s.syncFSRequests>1&&x(`warning: ${s.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var u=s.getMounts(s.root.mount),v=0;function g(k){return s.syncFSRequests--,l(k)}function b(k){if(k)return b.errored?void 0:(b.errored=!0,g(k));++v>=u.length&&g(null)}u.forEach(k=>{if(!k.type.syncfs)return b(null);k.type.syncfs(k,n,b)})},mount(n,l,u){var v=u==="/",g=!u,b;if(v&&s.root)throw new s.ErrnoError(10);if(!v&&!g){var k=s.lookupPath(u,{follow_mount:!1});if(u=k.path,b=k.node,s.isMountpoint(b))throw new s.ErrnoError(10);if(!s.isDir(b.mode))throw new s.ErrnoError(54)}var A={type:n,opts:l,mountpoint:u,mounts:[]},T=n.mount(A);return T.mount=A,A.root=T,v?s.root=T:b&&(b.mounted=A,b.mount&&b.mount.mounts.push(A)),T},unmount(n){var l=s.lookupPath(n,{follow_mount:!1});if(!s.isMountpoint(l.node))throw new s.ErrnoError(28);var u=l.node,v=u.mounted,g=s.getMounts(v);Object.keys(s.nameTable).forEach(k=>{for(var A=s.nameTable[k];A;){var T=A.name_next;g.includes(A.mount)&&s.destroyNode(A),A=T}}),u.mounted=null;var b=u.mount.mounts.indexOf(v);u.mount.mounts.splice(b,1)},lookup(n,l){return n.node_ops.lookup(n,l)},mknod(n,l,u){var v=s.lookupPath(n,{parent:!0}),g=v.node,b=ne.basename(n);if(!b)throw new s.ErrnoError(28);if(b==="."||b==="..")throw new s.ErrnoError(20);var k=s.mayCreate(g,b);if(k)throw new s.ErrnoError(k);if(!g.node_ops.mknod)throw new s.ErrnoError(63);return g.node_ops.mknod(g,b,l,u)},statfs(n){return s.statfsNode(s.lookupPath(n,{follow:!0}).node)},statfsStream(n){return s.statfsNode(n.node)},statfsNode(n){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:s.nextInode,ffree:s.nextInode-1,fsid:42,flags:2,namelen:255};return n.node_ops.statfs&&Object.assign(l,n.node_ops.statfs(n.mount.opts.root)),l},create(n,l=438){return l&=4095,l|=32768,s.mknod(n,l,0)},mkdir(n,l=511){return l&=1023,l|=16384,s.mknod(n,l,0)},mkdirTree(n,l){var u=n.split("/"),v="";for(var g of u)if(g){(v||ne.isAbs(n))&&(v+="/"),v+=g;try{s.mkdir(v,l)}catch(b){if(b.errno!=20)throw b}}},mkdev(n,l,u){return typeof u>"u"&&(u=l,l=438),l|=8192,s.mknod(n,l,u)},symlink(n,l){if(!Me.resolve(n))throw new s.ErrnoError(44);var u=s.lookupPath(l,{parent:!0}),v=u.node;if(!v)throw new s.ErrnoError(44);var g=ne.basename(l),b=s.mayCreate(v,g);if(b)throw new s.ErrnoError(b);if(!v.node_ops.symlink)throw new s.ErrnoError(63);return v.node_ops.symlink(v,g,n)},rename(n,l){var u=ne.dirname(n),v=ne.dirname(l),g=ne.basename(n),b=ne.basename(l),k,A,T;if(k=s.lookupPath(n,{parent:!0}),A=k.node,k=s.lookupPath(l,{parent:!0}),T=k.node,!A||!T)throw new s.ErrnoError(44);if(A.mount!==T.mount)throw new s.ErrnoError(75);var X=s.lookupNode(A,g),ae=Me.relative(n,v);if(ae.charAt(0)!==".")throw new s.ErrnoError(28);if(ae=Me.relative(l,u),ae.charAt(0)!==".")throw new s.ErrnoError(55);var se;try{se=s.lookupNode(T,b)}catch{}if(X!==se){var ee=s.isDir(X.mode),U=s.mayDelete(A,g,ee);if(U)throw new s.ErrnoError(U);if(U=se?s.mayDelete(T,b,ee):s.mayCreate(T,b),U)throw new s.ErrnoError(U);if(!A.node_ops.rename)throw new s.ErrnoError(63);if(s.isMountpoint(X)||se&&s.isMountpoint(se))throw new s.ErrnoError(10);if(T!==A&&(U=s.nodePermissions(A,"w"),U))throw new s.ErrnoError(U);s.hashRemoveNode(X);try{A.node_ops.rename(X,T,b),X.parent=T}catch(J){throw J}finally{s.hashAddNode(X)}}},rmdir(n){var l=s.lookupPath(n,{parent:!0}),u=l.node,v=ne.basename(n),g=s.lookupNode(u,v),b=s.mayDelete(u,v,!0);if(b)throw new s.ErrnoError(b);if(!u.node_ops.rmdir)throw new s.ErrnoError(63);if(s.isMountpoint(g))throw new s.ErrnoError(10);u.node_ops.rmdir(u,v),s.destroyNode(g)},readdir(n){var l=s.lookupPath(n,{follow:!0}),u=l.node,v=s.checkOpExists(u.node_ops.readdir,54);return v(u)},unlink(n){var l=s.lookupPath(n,{parent:!0}),u=l.node;if(!u)throw new s.ErrnoError(44);var v=ne.basename(n),g=s.lookupNode(u,v),b=s.mayDelete(u,v,!1);if(b)throw new s.ErrnoError(b);if(!u.node_ops.unlink)throw new s.ErrnoError(63);if(s.isMountpoint(g))throw new s.ErrnoError(10);u.node_ops.unlink(u,v),s.destroyNode(g)},readlink(n){var l=s.lookupPath(n),u=l.node;if(!u)throw new s.ErrnoError(44);if(!u.node_ops.readlink)throw new s.ErrnoError(28);return u.node_ops.readlink(u)},stat(n,l){var u=s.lookupPath(n,{follow:!l}),v=u.node,g=s.checkOpExists(v.node_ops.getattr,63);return g(v)},fstat(n){var l=s.getStreamChecked(n),u=l.node,v=l.stream_ops.getattr,g=v?l:u;return v??=u.node_ops.getattr,s.checkOpExists(v,63),v(g)},lstat(n){return s.stat(n,!0)},doChmod(n,l,u,v){s.doSetAttr(n,l,{mode:u&4095|l.mode&-4096,ctime:Date.now(),dontFollow:v})},chmod(n,l,u){var v;if(typeof n=="string"){var g=s.lookupPath(n,{follow:!u});v=g.node}else v=n;s.doChmod(null,v,l,u)},lchmod(n,l){s.chmod(n,l,!0)},fchmod(n,l){var u=s.getStreamChecked(n);s.doChmod(u,u.node,l,!1)},doChown(n,l,u){s.doSetAttr(n,l,{timestamp:Date.now(),dontFollow:u})},chown(n,l,u,v){var g;if(typeof n=="string"){var b=s.lookupPath(n,{follow:!v});g=b.node}else g=n;s.doChown(null,g,v)},lchown(n,l,u){s.chown(n,l,u,!0)},fchown(n,l,u){var v=s.getStreamChecked(n);s.doChown(v,v.node,!1)},doTruncate(n,l,u){if(s.isDir(l.mode))throw new s.ErrnoError(31);if(!s.isFile(l.mode))throw new s.ErrnoError(28);var v=s.nodePermissions(l,"w");if(v)throw new s.ErrnoError(v);s.doSetAttr(n,l,{size:u,timestamp:Date.now()})},truncate(n,l){if(l<0)throw new s.ErrnoError(28);var u;if(typeof n=="string"){var v=s.lookupPath(n,{follow:!0});u=v.node}else u=n;s.doTruncate(null,u,l)},ftruncate(n,l){var u=s.getStreamChecked(n);if(l<0||!(u.flags&2097155))throw new s.ErrnoError(28);s.doTruncate(u,u.node,l)},utime(n,l,u){var v=s.lookupPath(n,{follow:!0}),g=v.node,b=s.checkOpExists(g.node_ops.setattr,63);b(g,{atime:l,mtime:u})},open(n,l,u=438){if(n==="")throw new s.ErrnoError(44);l=typeof l=="string"?st(l):l,l&64?u=u&4095|32768:u=0;var v,g;if(typeof n=="object")v=n;else{g=n.endsWith("/");var b=s.lookupPath(n,{follow:!(l&131072),noent_okay:!0});v=b.node,n=b.path}var k=!1;if(l&64)if(v){if(l&128)throw new s.ErrnoError(20)}else{if(g)throw new s.ErrnoError(31);v=s.mknod(n,u|511,0),k=!0}if(!v)throw new s.ErrnoError(44);if(s.isChrdev(v.mode)&&(l&=-513),l&65536&&!s.isDir(v.mode))throw new s.ErrnoError(54);if(!k){var A=s.mayOpen(v,l);if(A)throw new s.ErrnoError(A)}l&512&&!k&&s.truncate(v,0),l&=-131713;var T=s.createStream({node:v,path:s.getPath(v),flags:l,seekable:!0,position:0,stream_ops:v.stream_ops,ungotten:[],error:!1});return T.stream_ops.open&&T.stream_ops.open(T),k&&s.chmod(v,u&511),a.logReadFiles&&!(l&1)&&(n in s.readFiles||(s.readFiles[n]=1)),T},close(n){if(s.isClosed(n))throw new s.ErrnoError(8);n.getdents&&(n.getdents=null);try{n.stream_ops.close&&n.stream_ops.close(n)}catch(l){throw l}finally{s.closeStream(n.fd)}n.fd=null},isClosed(n){return n.fd===null},llseek(n,l,u){if(s.isClosed(n))throw new s.ErrnoError(8);if(!n.seekable||!n.stream_ops.llseek)throw new s.ErrnoError(70);if(u!=0&&u!=1&&u!=2)throw new s.ErrnoError(28);return n.position=n.stream_ops.llseek(n,l,u),n.ungotten=[],n.position},read(n,l,u,v,g){if(v<0||g<0)throw new s.ErrnoError(28);if(s.isClosed(n))throw new s.ErrnoError(8);if((n.flags&2097155)===1)throw new s.ErrnoError(8);if(s.isDir(n.node.mode))throw new s.ErrnoError(31);if(!n.stream_ops.read)throw new s.ErrnoError(28);var b=typeof g<"u";if(!b)g=n.position;else if(!n.seekable)throw new s.ErrnoError(70);var k=n.stream_ops.read(n,l,u,v,g);return b||(n.position+=k),k},write(n,l,u,v,g,b){if(v<0||g<0)throw new s.ErrnoError(28);if(s.isClosed(n))throw new s.ErrnoError(8);if(!(n.flags&2097155))throw new s.ErrnoError(8);if(s.isDir(n.node.mode))throw new s.ErrnoError(31);if(!n.stream_ops.write)throw new s.ErrnoError(28);n.seekable&&n.flags&1024&&s.llseek(n,0,2);var k=typeof g<"u";if(!k)g=n.position;else if(!n.seekable)throw new s.ErrnoError(70);var A=n.stream_ops.write(n,l,u,v,g,b);return k||(n.position+=A),A},mmap(n,l,u,v,g){if(v&2&&!(g&2)&&(n.flags&2097155)!==2)throw new s.ErrnoError(2);if((n.flags&2097155)===1)throw new s.ErrnoError(2);if(!n.stream_ops.mmap)throw new s.ErrnoError(43);if(!l)throw new s.ErrnoError(28);return n.stream_ops.mmap(n,l,u,v,g)},msync(n,l,u,v,g){return n.stream_ops.msync?n.stream_ops.msync(n,l,u,v,g):0},ioctl(n,l,u){if(!n.stream_ops.ioctl)throw new s.ErrnoError(59);return n.stream_ops.ioctl(n,l,u)},readFile(n,l={}){if(l.flags=l.flags||0,l.encoding=l.encoding||"binary",l.encoding!=="utf8"&&l.encoding!=="binary")throw new Error(`Invalid encoding type "${l.encoding}"`);var u=s.open(n,l.flags),v=s.stat(n),g=v.size,b=new Uint8Array(g);return s.read(u,b,0,g,0),l.encoding==="utf8"&&(b=De(b)),s.close(u),b},writeFile(n,l,u={}){u.flags=u.flags||577;var v=s.open(n,u.flags,u.mode);if(typeof l=="string"&&(l=new Uint8Array(ot(l))),ArrayBuffer.isView(l))s.write(v,l,0,l.byteLength,void 0,u.canOwn);else throw new Error("Unsupported data type");s.close(v)},cwd:()=>s.currentPath,chdir(n){var l=s.lookupPath(n,{follow:!0});if(l.node===null)throw new s.ErrnoError(44);if(!s.isDir(l.node.mode))throw new s.ErrnoError(54);var u=s.nodePermissions(l.node,"x");if(u)throw new s.ErrnoError(u);s.currentPath=l.path},createDefaultDirectories(){s.mkdir("/tmp"),s.mkdir("/home"),s.mkdir("/home/web_user")},createDefaultDevices(){s.mkdir("/dev"),s.registerDevice(s.makedev(1,3),{read:()=>0,write:(v,g,b,k,A)=>k,llseek:()=>0}),s.mkdev("/dev/null",s.makedev(1,3)),Ce.register(s.makedev(5,0),Ce.default_tty_ops),Ce.register(s.makedev(6,0),Ce.default_tty1_ops),s.mkdev("/dev/tty",s.makedev(5,0)),s.mkdev("/dev/tty1",s.makedev(6,0));var n=new Uint8Array(1024),l=0,u=()=>(l===0&&(Oe(n),l=n.byteLength),n[--l]);s.createDevice("/dev","random",u),s.createDevice("/dev","urandom",u),s.mkdir("/dev/shm"),s.mkdir("/dev/shm/tmp")},createSpecialDirectories(){s.mkdir("/proc");var n=s.mkdir("/proc/self");s.mkdir("/proc/self/fd"),s.mount({mount(){var l=s.createNode(n,"fd",16895,73);return l.stream_ops={llseek:H.stream_ops.llseek},l.node_ops={lookup(u,v){var g=+v,b=s.getStreamChecked(g),k={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>b.path},id:g+1};return k.parent=k,k},readdir(){return Array.from(s.streams.entries()).filter(([u,v])=>v).map(([u,v])=>u.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(n,l,u){n?s.createDevice("/dev","stdin",n):s.symlink("/dev/tty","/dev/stdin"),l?s.createDevice("/dev","stdout",null,l):s.symlink("/dev/tty","/dev/stdout"),u?s.createDevice("/dev","stderr",null,u):s.symlink("/dev/tty1","/dev/stderr"),s.open("/dev/stdin",0),s.open("/dev/stdout",1),s.open("/dev/stderr",1)},staticInit(){s.nameTable=new Array(4096),s.mount(H,{},"/"),s.createDefaultDirectories(),s.createDefaultDevices(),s.createSpecialDirectories(),s.filesystems={MEMFS:H}},init(n,l,u){s.initialized=!0,n??=a.stdin,l??=a.stdout,u??=a.stderr,s.createStandardStreams(n,l,u)},quit(){s.initialized=!1,Rn(0);for(var n of s.streams)n&&s.close(n)},findObject(n,l){var u=s.analyzePath(n,l);return u.exists?u.object:null},analyzePath(n,l){try{var u=s.lookupPath(n,{follow:!l});n=u.path}catch{}var v={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var u=s.lookupPath(n,{parent:!0});v.parentExists=!0,v.parentPath=u.path,v.parentObject=u.node,v.name=ne.basename(n),u=s.lookupPath(n,{follow:!l}),v.exists=!0,v.path=u.path,v.object=u.node,v.name=u.node.name,v.isRoot=u.path==="/"}catch(g){v.error=g.errno}return v},createPath(n,l,u,v){n=typeof n=="string"?n:s.getPath(n);for(var g=l.split("/").reverse();g.length;){var b=g.pop();if(b){var k=ne.join2(n,b);try{s.mkdir(k)}catch(A){if(A.errno!=20)throw A}n=k}}return k},createFile(n,l,u,v,g){var b=ne.join2(typeof n=="string"?n:s.getPath(n),l),k=lt(v,g);return s.create(b,k)},createDataFile(n,l,u,v,g,b){var k=l;n&&(n=typeof n=="string"?n:s.getPath(n),k=l?ne.join2(n,l):n);var A=lt(v,g),T=s.create(k,A);if(u){if(typeof u=="string"){for(var X=new Array(u.length),ae=0,se=u.length;ae<se;++ae)X[ae]=u.charCodeAt(ae);u=X}s.chmod(T,A|146);var ee=s.open(T,577);s.write(ee,u,0,u.length,0,b),s.close(ee),s.chmod(T,A)}},createDevice(n,l,u,v){var g=ne.join2(typeof n=="string"?n:s.getPath(n),l),b=lt(!!u,!!v);s.createDevice.major??=64;var k=s.makedev(s.createDevice.major++,0);return s.registerDevice(k,{open(A){A.seekable=!1},close(A){v?.buffer?.length&&v(10)},read(A,T,X,ae,se){for(var ee=0,U=0;U<ae;U++){var J;try{J=u()}catch{throw new s.ErrnoError(29)}if(J===void 0&&ee===0)throw new s.ErrnoError(6);if(J==null)break;ee++,T[X+U]=J}return ee&&(A.node.atime=Date.now()),ee},write(A,T,X,ae,se){for(var ee=0;ee<ae;ee++)try{v(T[X+ee])}catch{throw new s.ErrnoError(29)}return ae&&(A.node.mtime=A.node.ctime=Date.now()),ee}}),s.mkdev(g,b,k)},forceLoadFile(n){if(n.isDevice||n.isFolder||n.link||n.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{n.contents=w(n.url),n.usedBytes=n.contents.length}catch{throw new s.ErrnoError(29)}},createLazyFile(n,l,u,v,g){class b{lengthKnown=!1;chunks=[];get(U){if(!(U>this.length-1||U<0)){var J=U%this.chunkSize,ge=U/this.chunkSize|0;return this.getter(ge)[J]}}setDataGetter(U){this.getter=U}cacheLength(){var U=new XMLHttpRequest;if(U.open("HEAD",u,!1),U.send(null),!(U.status>=200&&U.status<300||U.status===304))throw new Error("Couldn't load "+u+". Status: "+U.status);var J=Number(U.getResponseHeader("Content-length")),ge,Fe=(ge=U.getResponseHeader("Accept-Ranges"))&&ge==="bytes",be=(ge=U.getResponseHeader("Content-Encoding"))&&ge==="gzip",ye=1024*1024;Fe||(ye=J);var Se=(Ve,it)=>{if(Ve>it)throw new Error("invalid range ("+Ve+", "+it+") or no bytes requested!");if(it>J-1)throw new Error("only "+J+" bytes available! programmer error!");var ce=new XMLHttpRequest;if(ce.open("GET",u,!1),J!==ye&&ce.setRequestHeader("Range","bytes="+Ve+"-"+it),ce.responseType="arraybuffer",ce.overrideMimeType&&ce.overrideMimeType("text/plain; charset=x-user-defined"),ce.send(null),!(ce.status>=200&&ce.status<300||ce.status===304))throw new Error("Couldn't load "+u+". Status: "+ce.status);return ce.response!==void 0?new Uint8Array(ce.response||[]):ot(ce.responseText||"")},kt=this;kt.setDataGetter(Ve=>{var it=Ve*ye,ce=(Ve+1)*ye-1;if(ce=Math.min(ce,J-1),typeof kt.chunks[Ve]>"u"&&(kt.chunks[Ve]=Se(it,ce)),typeof kt.chunks[Ve]>"u")throw new Error("doXHR failed!");return kt.chunks[Ve]}),(be||!J)&&(ye=J=1,J=this.getter(0).length,ye=J,R("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=J,this._chunkSize=ye,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!o)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var k=new b,A={isDevice:!1,contents:k}}else var A={isDevice:!1,url:u};var T=s.createFile(n,l,A,v,g);A.contents?T.contents=A.contents:A.url&&(T.contents=null,T.url=A.url),Object.defineProperties(T,{usedBytes:{get:function(){return this.contents.length}}});var X={},ae=Object.keys(T.stream_ops);ae.forEach(ee=>{var U=T.stream_ops[ee];X[ee]=(...J)=>(s.forceLoadFile(T),U(...J))});function se(ee,U,J,ge,Fe){var be=ee.node.contents;if(Fe>=be.length)return 0;var ye=Math.min(be.length-Fe,ge);if(be.slice)for(var Se=0;Se<ye;Se++)U[J+Se]=be[Fe+Se];else for(var Se=0;Se<ye;Se++)U[J+Se]=be.get(Fe+Se);return ye}return X.read=(ee,U,J,ge,Fe)=>(s.forceLoadFile(T),se(ee,U,J,ge,Fe)),X.mmap=(ee,U,J,ge,Fe)=>{s.forceLoadFile(T);var be=ze();if(!be)throw new s.ErrnoError(48);return se(ee,q,be,U,J),{ptr:be,allocated:!0}},T.stream_ops=X,T}},O=(n,l,u)=>n?De($,n,l):"",I={DEFAULT_POLLMASK:5,calculateAt(n,l,u){if(ne.isAbs(l))return l;var v;if(n===-100)v=s.cwd();else{var g=I.getStreamFromFD(n);v=g.path}if(l.length==0){if(!u)throw new s.ErrnoError(44);return v}return v+"/"+l},writeStat(n,l){D[n>>2]=l.dev,D[n+4>>2]=l.mode,G[n+8>>2]=l.nlink,D[n+12>>2]=l.uid,D[n+16>>2]=l.gid,D[n+20>>2]=l.rdev,j[n+24>>3]=BigInt(l.size),D[n+32>>2]=4096,D[n+36>>2]=l.blocks;var u=l.atime.getTime(),v=l.mtime.getTime(),g=l.ctime.getTime();return j[n+40>>3]=BigInt(Math.floor(u/1e3)),G[n+48>>2]=u%1e3*1e3*1e3,j[n+56>>3]=BigInt(Math.floor(v/1e3)),G[n+64>>2]=v%1e3*1e3*1e3,j[n+72>>3]=BigInt(Math.floor(g/1e3)),G[n+80>>2]=g%1e3*1e3*1e3,j[n+88>>3]=BigInt(l.ino),0},writeStatFs(n,l){D[n+4>>2]=l.bsize,D[n+60>>2]=l.bsize,j[n+8>>3]=BigInt(l.blocks),j[n+16>>3]=BigInt(l.bfree),j[n+24>>3]=BigInt(l.bavail),j[n+32>>3]=BigInt(l.files),j[n+40>>3]=BigInt(l.ffree),D[n+48>>2]=l.fsid,D[n+64>>2]=l.flags,D[n+56>>2]=l.namelen},doMsync(n,l,u,v,g){if(!s.isFile(l.node.mode))throw new s.ErrnoError(43);if(v&2)return 0;var b=$.slice(n,n+u);s.msync(l,b,g,u,v)},getStreamFromFD(n){var l=s.getStreamChecked(n);return l},varargs:void 0,getStr(n){var l=O(n);return l}};function P(n,l,u){I.varargs=u;try{var v=I.getStreamFromFD(n);switch(l){case 0:{var g=xe();if(g<0)return-28;for(;s.streams[g];)g++;var b;return b=s.dupStream(v,g),b.fd}case 1:case 2:return 0;case 3:return v.flags;case 4:{var g=xe();return v.flags|=g,0}case 12:{var g=Ie(),k=0;return Y[g+k>>1]=2,0}case 13:case 14:return 0}return-28}catch(A){if(typeof s>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}var z=(n,l,u)=>ht(n,$,l,u);function Q(n,l){try{if(l===0)return-28;var u=s.cwd(),v=at(u)+1;return l<v?-68:(z(u,n,l),v)}catch(g){if(typeof s>"u"||g.name!=="ErrnoError")throw g;return-g.errno}}function oe(n,l,u){I.varargs=u;try{var v=I.getStreamFromFD(n);switch(l){case 21509:return v.tty?0:-59;case 21505:{if(!v.tty)return-59;if(v.tty.ops.ioctl_tcgets){var g=v.tty.ops.ioctl_tcgets(v),b=Ie();D[b>>2]=g.c_iflag||0,D[b+4>>2]=g.c_oflag||0,D[b+8>>2]=g.c_cflag||0,D[b+12>>2]=g.c_lflag||0;for(var k=0;k<32;k++)q[b+k+17]=g.c_cc[k]||0;return 0}return 0}case 21510:case 21511:case 21512:return v.tty?0:-59;case 21506:case 21507:case 21508:{if(!v.tty)return-59;if(v.tty.ops.ioctl_tcsets){for(var b=Ie(),A=D[b>>2],T=D[b+4>>2],X=D[b+8>>2],ae=D[b+12>>2],se=[],k=0;k<32;k++)se.push(q[b+k+17]);return v.tty.ops.ioctl_tcsets(v.tty,l,{c_iflag:A,c_oflag:T,c_cflag:X,c_lflag:ae,c_cc:se})}return 0}case 21519:{if(!v.tty)return-59;var b=Ie();return D[b>>2]=0,0}case 21520:return v.tty?-28:-59;case 21537:case 21531:{var b=Ie();return s.ioctl(v,l,b)}case 21523:{if(!v.tty)return-59;if(v.tty.ops.ioctl_tiocgwinsz){var ee=v.tty.ops.ioctl_tiocgwinsz(v.tty),b=Ie();Y[b>>1]=ee[0],Y[b+2>>1]=ee[1]}return 0}case 21524:return v.tty?0:-59;case 21515:return v.tty?0:-59;default:return-28}}catch(U){if(typeof s>"u"||U.name!=="ErrnoError")throw U;return-U.errno}}function re(n,l,u,v){I.varargs=v;try{l=I.getStr(l),l=I.calculateAt(n,l);var g=v?xe():0;return s.open(l,u,g).fd}catch(b){if(typeof s>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}function le(n){try{return n=I.getStr(n),s.rmdir(n),0}catch(l){if(typeof s>"u"||l.name!=="ErrnoError")throw l;return-l.errno}}function Mt(n,l,u){try{if(l=I.getStr(l),l=I.calculateAt(n,l),!u)s.unlink(l);else if(u===512)s.rmdir(l);else return-28;return 0}catch(v){if(typeof s>"u"||v.name!=="ErrnoError")throw v;return-v.errno}}var We=()=>Date.now(),St=()=>2147483648,Dt=(n,l)=>Math.ceil(n/l)*l,Ar=n=>{var l=M.buffer.byteLength,u=(n-l+65535)/65536|0;try{return M.grow(u),Le(),1}catch{}},Lr=n=>{var l=$.length;n>>>=0;var u=St();if(n>u)return!1;for(var v=1;v<=4;v*=2){var g=l*(1+.2/v);g=Math.min(g,n+100663296);var b=Math.min(u,Dt(Math.max(n,g),65536)),k=Ar(b);if(k)return!0}return!1},Rr=0,En=()=>Pt||Rr>0,xr=n=>{B=n,En()||(a.onExit?.(n),L=!0),m(n,new Vt(n))},kn=(n,l)=>{B=n,En()||Pe(),xr(n)},Ir=kn;function Or(n){try{var l=I.getStreamFromFD(n);return s.close(l),0}catch(u){if(typeof s>"u"||u.name!=="ErrnoError")throw u;return u.errno}}var Nr=(n,l,u,v)=>{for(var g=0,b=0;b<u;b++){var k=G[l>>2],A=G[l+4>>2];l+=8;var T=s.read(n,q,k,A,v);if(T<0)return-1;if(g+=T,T<A)break}return g};function Cr(n,l,u,v){try{var g=I.getStreamFromFD(n),b=Nr(g,l,u);return G[v>>2]=b,0}catch(k){if(typeof s>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var Vr=9007199254740992,Tr=-9007199254740992,Pr=n=>n<Tr||n>Vr?NaN:Number(n);function Mr(n,l,u,v){l=Pr(l);try{if(isNaN(l))return 61;var g=I.getStreamFromFD(n);return s.llseek(g,l,u),j[v>>3]=BigInt(g.position),g.getdents&&l===0&&u===0&&(g.getdents=null),0}catch(b){if(typeof s>"u"||b.name!=="ErrnoError")throw b;return b.errno}}var Dr=(n,l,u,v)=>{for(var g=0,b=0;b<u;b++){var k=G[l>>2],A=G[l+4>>2];l+=8;var T=s.write(n,q,k,A,v);if(T<0)return-1;if(g+=T,T<A)break}return g};function Fr(n,l,u,v){try{var g=I.getStreamFromFD(n),b=Dr(g,l,u);return G[v>>2]=b,0}catch(k){if(typeof s>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var qr=n=>{if(n instanceof Vt||n=="unwind")return B;m(1,n)},_n=n=>xn(n),Br=n=>{var l=at(n)+1,u=_n(l);return z(n,u,l),u},$r=(...n)=>s.createPath(...n),Kr=(...n)=>s.unlink(...n),Hr=(...n)=>s.createLazyFile(...n),Ur=(...n)=>s.createDevice(...n);s.createPreloadedFile=yt,s.staticInit(),a.noExitRuntime&&(Pt=a.noExitRuntime),a.preloadPlugins&&(wt=a.preloadPlugins),a.print&&(R=a.print),a.printErr&&(x=a.printErr),a.wasmBinary&&(_=a.wasmBinary),a.arguments&&(d=a.arguments),a.thisProgram&&(f=a.thisProgram),a.addRunDependency=V,a.removeRunDependency=Z,a.callMain=zr,a.FS_createPreloadedFile=yt,a.FS_unlink=Kr,a.FS_createPath=$r,a.FS_createDevice=Ur,a.FS=s,a.FS_createDataFile=gt,a.FS_createLazyFile=Hr;var An,Ln,Rn,xn;function Gr(n){a._main=An=n.__main_argc_argv,Ln=n.__funcs_on_exit,Rn=n.fflush,n._emscripten_stack_restore,xn=n._emscripten_stack_alloc,n.emscripten_stack_get_current}var In={__syscall_fcntl64:P,__syscall_getcwd:Q,__syscall_ioctl:oe,__syscall_openat:re,__syscall_rmdir:le,__syscall_unlinkat:Mt,emscripten_date_now:We,emscripten_resize_heap:Lr,exit:Ir,fd_close:Or,fd_read:Cr,fd_seek:Mr,fd_write:Fr},Et=await Ge();function zr(n=[]){var l=An;n.unshift(f);var u=n.length,v=_n((u+1)*4),g=v;n.forEach(k=>{G[g>>2]=Br(k),g+=4}),G[g>>2]=0;try{var b=l(u,v);return kn(b,!0),b}catch(k){return qr(k)}}function an(n=d){if(de>0){Re=an;return}if(Be(),de>0){Re=an;return}function l(){a.calledRun=!0,!L&&(Te(),W?.(a),a.onRuntimeInitialized?.(),a.noInitialRun,$e())}a.setStatus?(a.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>a.setStatus(""),1),l()},1)):l()}function Wr(){if(a.preInit)for(typeof a.preInit=="function"&&(a.preInit=[a.preInit]);a.preInit.length>0;)a.preInit.shift()()}return Wr(),an(),me?t=a:t=new Promise((n,l)=>{W=n,N=l}),t}async function lr(e,t={}){const a=await ss(),r=t.format==="hunk"?"hunk":"bin";a.FS.writeFile("/in.s",e);let o=0;try{a.callMain([`-F${r}`,t.cpu??"-m68000","-quiet","-o","/out","/in.s"])}catch(c){o=c&&typeof c=="object"&&"status"in c?Number(c.status):1}if(o!==0)return{ok:!1,error:`vasm exited with status ${o} (assembly error)`};try{return{ok:!0,bytes:a.FS.readFile("/out")}}catch{return{ok:!1,error:"vasm produced no output"}}}let je=null,cn=!1,ls=0;const Lt=new Map,gn=new Map,Bt=new Map;async function ir(e){const t=await lr(e,{format:"bin"});return t.ok?{ok:!0,size:t.bytes.length}:{ok:!1,error:t.error??"assembly failed"}}function is(){if(cn||typeof Worker>"u")return null;if(je)return je;try{return je=new Worker(new URL("/assets/size-worker-CqEmXalD.js",import.meta.url),{type:"module"}),je.onmessage=e=>{const{id:t,ok:a,size:r,error:o}=e.data,c=Lt.get(t);c&&(Lt.delete(t),c.resolve(a?{ok:!0,size:r}:{ok:!1,error:o??"assembly failed"}))},je.onerror=()=>{cn=!0,je=null;const e=Array.from(Lt.values());Lt.clear();for(const t of e)ir(t.asm).then(t.resolve)},je}catch{return cn=!0,null}}function cs(e,t){return new Promise(a=>{const r=++ls;Lt.set(r,{resolve:a,asm:t}),e.postMessage({id:r,asm:t})})}async function pt(e){let t;try{t=en(e)}catch(i){return{ok:!1,error:i.message||"codegen failed"}}const a=gn.get(t);if(a)return a;const r=Bt.get(t);if(r)return r;const o=is(),c=(o?cs(o,t):ir(t)).then(i=>(gn.set(t,i),Bt.delete(t),i)).catch(i=>(Bt.delete(t),{ok:!1,error:String(i)}));return Bt.set(t,c),c}function ds(e){let t;try{t=en(e)}catch(a){return{ok:!1,error:a.message||"codegen failed"}}return gn.get(t)}function cr(e){return structuredClone(e)}function us(e,t,a){const r=cr(e),o=r.instruments[t];return o&&o.slots[a]&&(o.slots[a]=It()),r}function fs(e,t,a){const r=cr(e),o=r.instruments[t];if(!o)return null;const c=Zn({...It(),fn:a},a),i=o.slots.findIndex(d=>d.fn===0);return i>=0?(o.slots[i]=c,r):o.slots.length>=ie?null:(o.slots.push(c),r)}async function ps(e,t,a){const[r,o]=await Promise.all([pt(e),pt(us(e,t,a))]);return!r.ok||!o.ok?{ok:!1,error:r.error??o.error??"unavailable"}:{ok:!0,bytes:r.size-o.size}}async function ms(e,t,a){const r=fs(e,t,a);if(!r)return{ok:!1,error:"no free slot in instrument"};const[o,c]=await Promise.all([pt(e),pt(r)]);return!o.ok||!c.ok?{ok:!1,error:o.error??c.error??"unavailable"}:{ok:!0,bytes:c.size-o.size}}function hs(e,t){return e.instruments.some(a=>a.slots.some(r=>r.fn===t))}function xt(e){const t=new Int16Array(e.length);for(let a=0;a<e.length;a++)t[a]=e[a]<<8;return t}function vs(e,t,a,r){if(a<=0||r<=0||t<0||t>=e.length)return xt(e);const o=Math.min(e.length,t+a),c=Math.max(0,o-t);if(c===0)return xt(e);const i=e.length+c*r,d=new Int16Array(i);for(let m=0;m<e.length;m++)d[m]=e[m]<<8;let f=e.length;for(let m=0;m<r;m++){for(let h=0;h<c;h++)d[f+h]=e[t+h]<<8;f+=c}return d}const Kt=[256,4096,32768];function gs(e){for(const t of Kt)if(e<=t)return t;return Kt[Kt.length-1]}function ws(e,t=0,a){if(!e||e.length===0)return null;const r=Math.max(0,t),o=Math.min(e.length,a??e.length);if(o<=r)return null;let c=e[r],i=e[r];for(let f=r+1;f<o;f++){const m=e[f];m<c&&(c=m),m>i&&(i=m)}const d=Math.max(1,Math.abs(c),Math.abs(i));return{min:c,max:i,peak:d,scale:gs(d)}}function Xt(e,t,a={}){const r=a.width??e.width,o=a.height??e.height;e.width!==r&&(e.width=r),e.height!==o&&(e.height=o);const c=a.color??"#ffb14e",i=e.getContext("2d");if(!i||(i.fillStyle="#050507",i.fillRect(0,0,r,o),i.fillStyle="#2a2a3c",i.fillRect(0,o/2|0,r,1),!t||t.length===0))return null;const d=Math.max(0,a.start??0),f=Math.min(t.length,a.end??t.length),m=Math.max(1,f-d),h=o/2-1,p=ws(t,d,f),y=p?p.scale:Kt[0];if(a.loopRegion&&a.loopRegion.end>a.loopRegion.start){const w=(a.loopRegion.start-d)/m*r,S=(a.loopRegion.end-d)/m*r,R=Math.max(0,Math.min(r,w)),x=Math.max(0,Math.min(r,S));i.fillStyle="rgba(255,45,146,0.18)",i.fillRect(R,0,x-R,o),i.fillStyle="rgba(255,45,146,0.95)",i.fillRect(R,0,3,o),i.fillRect(x-3,0,3,o)}i.strokeStyle=c,i.lineWidth=1,i.beginPath();const E=m/r;for(let w=0;w<r;w++){const S=d+Math.floor(w*E),R=Math.min(f,d+Math.floor((w+1)*E));let x=32767,_=-32768;for(let F=S;F<R;F++){const W=t[F];W<x&&(x=W),W>_&&(_=W)}x>_&&(x=t[S]??0,_=x);const L=o/2-_/y*h,B=o/2-x/y*h;w===0?i.moveTo(w,L):i.lineTo(w,L),i.lineTo(w,B)}return i.stroke(),p}function Ye(e){e.addEventListener("wheel",t=>{if(e.disabled||e.options.length===0)return;t.preventDefault();const a=t.deltaY>0?1:-1,r=Math.max(0,Math.min(e.options.length-1,e.selectedIndex+a));r!==e.selectedIndex&&(e.selectedIndex=r,e.dispatchEvent(new Event("change",{bubbles:!0})))},{passive:!1})}function bs(e,t){const a=new Set,r=new Set;for(let o=0;o<t&&o<e.slots.length;o++){const c=e.slots[o];if(c.fn===0)continue;c.outVar>0&&a.add(c.outVar);const i=Ze(c.fn);if(i){for(const d of i.params)if(d.type.kind==="var-source"){const f=c[d.field];f>0&&r.add(f)}else if(d.type.kind==="var-or-const"&&d.selector){const f=c[d.selector];f>0&&r.add(f)}}}for(let o=1;o<=4;o++)if(r.has(o))return o;for(let o=1;o<=4;o++)if(!a.has(o))return o;return 1}const ys=["","","","","Acid","Atari","Amiga","Mega","Hyper","Cyber","Turbo","Neon","Plasma","Vector","Cracktro","Demo","Tracker","Future","Retro","Lo-Fi","Hi-NRG","Pixel","Glitch","Dr.","Mr.","Sgt.","Captain","DJ"],Ss=["Kick","Snare","Hat","Clap","Cymbal","Tom","Rim","Bass","Lead","Pad","Pluck","Arp","Stab","Bleep","Saw","Sine","Square","Pulse","Noise","Drone","Zap","Boom","Smash","Crunch","Buzz","Hum","Phaser","Chorus","Flanger","Reverb","Brass","String","Choir","Vox"],Es=["","","","","!","!!","++","2k"," II"," III"," XL"," MK2",".wav",".exe",".lzh",".dms","/SCN","/AMI","/PC"];function ks(){return Math.random()}function _s(e=ks){const t=a=>a[Math.floor(e()*a.length)];return`${t(ys)}${t(Ss)}${t(Es)}`.trim()}function dr(e,t){return a=>ms(e.patch,t,a).then(r=>r.ok?{cost:r.bytes,alreadyPresent:hs(e.patch,a)}:null)}const Mn=new WeakMap;function Dn(e,t){const a=e.querySelector(":scope > .slots");if(!a)return;const r=a.querySelectorAll(":scope > .slot-wrap");for(const o of Array.from(r)){const i=o.querySelector(":scope > .slot");if(!i)continue;const d=i.dataset.modelSlot;if(d===void 0)continue;const f=parseInt(d,10);if(!Number.isFinite(f))continue;const m=i.querySelector("canvas[data-wave]");if(!m)continue;const h=t[f]??null,p=Math.max(64,m.clientWidth|0),y=Math.max(24,m.clientHeight|0),E=Xt(m,h,{width:p,height:y}),w=i.querySelector("[data-wave-minmax]");w&&(w.textContent=E?`${E.max} / ${E.min}`:"")}}function As(e){const t=[],a=e.querySelectorAll(".slots[data-instr]");for(const r of Array.from(a)){const o=r;if(parseInt(o.dataset.depth??"0",10)===0)continue;const i=parseInt(o.dataset.instr??"-1",10);if(i<0)continue;const d=o.parentElement;d&&t.push({instrIdx:i,host:d})}return t}function ur(e,t,a,r={}){const o=t.patch.instruments[a];if(!o){e.innerHTML="";return}const c=r.depth??0,d=o.slots.reduce((p,y)=>p+(y.fn!==0?1:0),0)>=Xe;e.innerHTML="";const f=document.createElement("div");f.className="grid-head",f.innerHTML=`
    <div style="text-align:right">#</div>
    <div>OUT</div>
    <div>FUNCTION</div>
    <div>PARAMETERS</div>
    <div>WAVEFORM</div>
  `,e.appendChild(f);const m=document.createElement("div");m.className="slots",m.dataset.instr=String(a),m.dataset.depth=String(c),e.appendChild(m);const h=[];for(let p=0;p<o.slots.length;p++)o.slots[p].fn!==0&&h.push(p);if(h.length===0){m.appendChild(Ls(t,a,d)),Fn(e);return}for(let p=0;p<h.length;p++){const y=h[p],E=o.slots[y];m.appendChild(Os(t,a,y,p,E,r,{full:d,showInsertBefore:p===0}))}Fn(e)}function Fn(e){const t=e.querySelectorAll("button, select, input, textarea, a[href]");for(const a of t)a.matches(".param-ref-select")||a.setAttribute("tabindex","-1")}async function fr(e,t,a){const r=await ar(dr(e,t));if(r==null)return;const o=e.patch.instruments[t];if(!o)return;const c=o.slots.reduce((h,p)=>h+(p.fn!==0?1:0),0);if(c>=Xe||o.slots.length>=ie)return;const i=o.slots.findIndex(h=>He(h.fn));if(He(r)){if(i>=0)return;a=o.slots.length}else i>=0&&a>i&&(a=i);const d=bs(o,a),f={...It(),fn:r,outVar:d},m=Zn(f,r);c===0&&(o.sampleLength===0&&e.setInstrumentField(t,"sampleLength",Xr),o.name||e.setInstrumentField(t,"name",_s())),e.insertSlot(t,a,m)}function qn(e,t,a,r,o){const c=document.createElement("button");c.className=`slot-corner-insert slot-corner-insert--${r}`,c.dataset[r==="before"?"insertBefore":"insertAfter"]=String(a),c.textContent="+";const i=!!o,d=typeof o=="string"?o:`Instrument is full (max ${Xe} slots)`;return c.title=i?d:r==="before"?"Insert slot before this row":"Insert slot after this row",i&&(c.disabled=!0),c.addEventListener("click",f=>{f.stopPropagation(),!i&&fr(e,t,a)}),c.addEventListener("mousedown",f=>f.stopPropagation()),c}function Ls(e,t,a){const r=document.createElement("div");r.className="slot empty-placeholder";const o=document.createElement("button");o.className="slot-corner-insert slot-corner-insert--empty",o.dataset.emptyInsert="0",o.textContent="+",o.title=a?`Instrument is full (max ${Xe} slots)`:"Add the first slot to this instrument",a&&(o.disabled=!0),o.addEventListener("click",i=>{i.stopPropagation(),!a&&fr(e,t,0)}),r.appendChild(o);const c=document.createElement("span");return c.className="empty-placeholder-hint",c.dataset.emptyHint="1",c.textContent="Add the first slot to initialize this instrument — picks a name and a 12 KB sample length.",r.appendChild(c),r}function Rs(e){const t=document.createElement("select");t.className="param-var-select",e.title&&(t.title=e.title);const a=[{value:0,text:"—"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}],r=e.availableVars;for(const c of a){const i=document.createElement("option");i.value=String(c.value);const d=c.value>0&&!!r&&!r.has(c.value);i.textContent=d?`${c.text} (unset)`:c.text,c.value===e.value&&(i.selected=!0),t.appendChild(i)}const o=e.value>0&&!!r&&!r.has(e.value);return t.classList.toggle("var-unset",o),o&&(t.title=(t.title?t.title+" — ":"")+`v${e.value} is not written by any earlier slot`),t.addEventListener("change",()=>{const c=parseInt(t.value,10);Number.isFinite(c)&&e.onChange(c)}),t.addEventListener("click",c=>c.stopPropagation()),t.addEventListener("mousedown",c=>c.stopPropagation()),Ye(t),t}function xs(e){const t=document.createElement("select");t.className="param-enum-select",e.title&&(t.title=e.title);for(const a of e.options){const r=document.createElement("option");r.value=String(a.value),r.textContent=a.label,a.value===e.value&&(r.selected=!0),t.appendChild(r)}return t.addEventListener("change",()=>{const a=parseInt(t.value,10);Number.isFinite(a)&&e.onChange(a)}),t.addEventListener("click",a=>a.stopPropagation()),t.addEventListener("mousedown",a=>a.stopPropagation()),Ye(t),t}function Bn(e){const t=document.createElement("select");t.className="param-ref-select",e.title&&(t.title=e.title);let a=!1;for(let r=0;r<e.count;r++){const o=e.validFor?e.validFor(r):!0;if(!o&&r!==e.value)continue;const c=document.createElement("option");c.value=String(r),c.textContent=o?e.labelFor(r):`${e.labelFor(r)} (invalid)`,r===e.value&&(c.selected=!0,o||(a=!0)),t.appendChild(c)}return a&&(t.classList.add("var-unset"),t.title=(t.title?t.title+" — ":"")+"current source is not a valid choice"),t.addEventListener("change",()=>{const r=parseInt(t.value,10);Number.isFinite(r)&&e.onChange(r)}),t.addEventListener("click",r=>r.stopPropagation()),t.addEventListener("mousedown",r=>r.stopPropagation()),Ye(t),t}function $n(e,t,a){const r=e.patch.instruments[t];if(!r)return new Set;const o=new Set;for(let c=0;c<a;c++){const i=r.slots[c];i&&i.fn!==0&&i.outVar>0&&o.add(i.outVar)}return o}function Is(e,t,a,r,o,c){const i=document.createElement("div");i.className="param";const d=m=>{e.setSlotParam(t,a,o.field,m)},f=c?()=>c(t,a,o.field):void 0;switch(o.type.kind){case"const-int":{const m=r.fn===17&&o.field==="val2Value",h=m?Math.max(2,(e.patch.instruments[r.gain]?.sampleLength??o.type.max)-2):o.type.max,p=Rt({label:o.type.label,value:r[o.field],min:o.type.min,max:h,scale:o.type.scale,...m?{step:2}:{},defaultValue:0,onChange:d,onTouchTune:f});p.el.addEventListener("mousedown",y=>y.stopPropagation()),p.el.addEventListener("click",y=>y.stopPropagation()),p.el.addEventListener("dblclick",y=>y.stopPropagation()),i.appendChild(p.el);break}case"var-source":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=Rs({value:r[o.field],allowNone:o.type.allowNone??!0,availableVars:$n(e,t,a),title:o.type.label,onChange:p=>{d(p),e.events.emit({instrIdx:t,kind:"structure"})}});i.appendChild(h);break}case"var-or-const":{const m=o.selector;if(!m){i.textContent=`${o.type.label}: missing selector`;break}const h=document.createElement("span");h.className="pname",h.textContent=o.type.label,i.appendChild(h);const p=document.createElement("select");p.className="param-mode-select",p.title=`${o.type.label}: source`;const y=[{value:0,text:"const"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}],E=r[m],w=$n(e,t,a);for(const _ of y){const L=document.createElement("option");L.value=String(_.value);const B=_.value>0&&!w.has(_.value);L.textContent=B?`${_.text} (unset)`:_.text,_.value===E&&(L.selected=!0),p.appendChild(L)}E>0&&!w.has(E)&&(p.classList.add("var-unset"),p.title+=` — v${E} is not written by any earlier slot`),p.addEventListener("click",_=>_.stopPropagation()),p.addEventListener("mousedown",_=>_.stopPropagation()),Ye(p),i.appendChild(p);const S=Rt({label:"",value:r[o.field],min:o.type.min,max:o.type.max,scale:o.type.scale,defaultValue:0,onChange:d,onTouchTune:f});S.el.classList.add("param-const-knob"),S.el.addEventListener("mousedown",_=>_.stopPropagation()),S.el.addEventListener("click",_=>_.stopPropagation()),S.el.addEventListener("dblclick",_=>_.stopPropagation()),i.appendChild(S.el);let R=null;if(o.type.display==="fractional"){const _=document.createElement("input");_.type="text",_.className="param-mul-frac",R=_,_.title="val2Value / 32767 — same field, fractional view";let L=!1;const B=()=>{_.value=((r.val2Value|0)/32767).toFixed(4)};B();const F=()=>{if(L)return;const M=parseFloat(_.value);if(!Number.isFinite(M)){B();return}const q=Math.max(-1,Math.min(1,M)),$=Math.round(q*32767);d($),B()};_.addEventListener("keydown",M=>{M.key==="Enter"?(M.preventDefault(),F(),_.blur()):M.key==="Escape"&&(M.preventDefault(),L=!0,B(),_.blur(),L=!1)}),_.addEventListener("blur",F);const W=e.events.on(M=>{M.kind==="param"&&M.instrIdx===t&&M.coalesceKey?.field==="val2Value"&&M.coalesceKey?.slotIdx===a&&B()}),N=new MutationObserver(()=>{_.isConnected||(W(),N.disconnect())});N.observe(document.body,{childList:!0,subtree:!0}),i.appendChild(_)}const x=_=>{const L=_===0;S.el.classList.toggle("disabled",!L),R&&(R.disabled=!L,R.classList.toggle("disabled",!L))};x(E),p.addEventListener("change",()=>{const _=parseInt(p.value,10);Number.isFinite(_)&&(e.setSlotParam(t,a,m,_),x(_),e.events.emit({instrIdx:t,kind:"structure"}))});break}case"enum":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=xs({value:r[o.field],options:o.type.options,title:o.type.label,onChange:d});i.appendChild(h);break}case"instr-ref":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=Bn({value:r[o.field],count:ut,labelFor:p=>{const E=(e.patch.instruments[p]?.name??"").trim();return E?`${String(p+1).padStart(2,"0")} ${E}`:String(p+1).padStart(2,"0")},validFor:p=>rr(t,p),title:o.type.label,onChange:p=>{if(r.fn===17&&o.field==="gain"){const y=e.patch.instruments[r.gain],E=e.patch.instruments[p];if(y&&E&&y.sampleLength>0&&E.sampleLength>0){const w=r.val2Value|0,S=Math.round(w*E.sampleLength/y.sampleLength),R=S-(S&1),x=Math.max(0,Math.min(E.sampleLength-2,R));x!==w&&e.setSlotParam(t,a,"val2Value",x)}}d(p),e.events.emit({instrIdx:t,kind:"structure"})}});i.appendChild(h);break}case"sample-ref":{const m=document.createElement("span");m.className="pname",m.textContent=o.type.label,i.appendChild(m);const h=Bn({value:r[o.field],count:ft,labelFor:p=>{const E=(e.patch.importedSamples[p]?.name??"").trim();return E?`${String(p+1)} ${E}`:`${String(p+1)} (empty)`},title:o.type.label,onChange:d});i.appendChild(h);break}}return i}function Os(e,t,a,r,o,c,i){const d=document.createElement("div");d.className="slot-wrap";const f=document.createElement("div");f.className="slot",f.dataset.slot=String(a),f.dataset.modelSlot=String(a),f.dataset.rowIdx=String(r),f.draggable=!0,c.selectedSlot===a&&f.classList.add("selected","active");const m=c.outputSlot===a&&(c.outputInstr===void 0||c.outputInstr===t);m&&f.classList.add("output-target");const h=String(r+1).padStart(2,"0"),p=co[o.fn]??`op${o.fn}`,y=m?'<span class="out-glyph" title="Playback output target">►</span>':"",w=`<button class="slot-output-btn${m?" active":""}" data-output-btn title="${m?"Currently the playback output":"Set as playback output"}">🔊</button>`,S=o.fn===17,R=S?'<button class="clone-toggle" data-clone-toggle title="Expand source">▶</button>':"";f.innerHTML=`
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
    <div class="col col-op">${R}<button class="op-name-btn" data-op-name title="Click to change op">${p}</button></div>
    <div class="col col-params"><div class="params" data-knobs></div></div>
    <div class="col wave-cell">
      <canvas class="wave" width="320" height="40" data-wave></canvas>
      <span class="wave-minmax" data-wave-minmax></span>
      ${w}
    </div>
  `;const x=f.querySelector(".out-select");x.addEventListener("change",N=>{N.stopPropagation();const M=parseInt(x.value,10);Number.isFinite(M)&&e.setSlotParam(t,a,"outVar",M)}),x.addEventListener("click",N=>N.stopPropagation()),Ye(x),f.querySelector(".slot-del").addEventListener("click",N=>{N.stopPropagation(),e.removeSlot(t,a)}),f.querySelector("[data-op-name]").addEventListener("click",async N=>{N.stopPropagation();const M=await ar(dr(e,t));if(M==null||M===o.fn)return;const q=ea(o,M);for(const $ of Object.keys(q))q[$]!==o[$]&&e.setSlotParam(t,a,$,q[$])});const B=f.querySelector("[data-knobs]"),F=Ze(o.fn);if(F)for(const N of F.params)B.appendChild(Is(e,t,a,o,N,c.onTuneParam));if(He(o.fn)){const N=e.patch.instruments[t];if(N){const M=jn(N.sampleLength),q=Xn(N.sampleLength),$=document.createElement("div");$.className="param";const Y=Rt({label:"offset",value:N.loopOffset,min:M,max:q,defaultValue:M,step:2,onChange:D=>{const G=Zt(N.sampleLength,D);G!==D&&Y.setValue(G),G!==N.loopOffset&&e.setInstrumentField(t,"loopOffset",G);const j=wn(N.sampleLength,G);j!==N.loopLength&&e.setInstrumentField(t,"loopLength",j)}});Y.el.addEventListener("mousedown",D=>D.stopPropagation()),Y.el.addEventListener("click",D=>D.stopPropagation()),Y.el.addEventListener("dblclick",D=>D.stopPropagation()),$.appendChild(Y.el),B.appendChild($)}}if(c.onSelect){const N=c.onSelect;f.addEventListener("click",()=>N(a))}const W=f.querySelector("[data-output-btn]");if(W&&(W.addEventListener("click",N=>{N.stopPropagation(),c.onSetOutput&&c.onSetOutput(t,a)}),W.addEventListener("mousedown",N=>N.stopPropagation())),f.addEventListener("dragstart",N=>{N.dataTransfer?.setData("text/plain",String(a)),N.dataTransfer&&(N.dataTransfer.effectAllowed="move"),f.classList.add("dragging")}),f.addEventListener("dragend",()=>{f.classList.remove("dragging"),document.querySelectorAll(".slot.drop-above, .slot.drop-below").forEach(N=>N.classList.remove("drop-above","drop-below"))}),f.addEventListener("dragover",N=>{N.preventDefault(),N.dataTransfer&&(N.dataTransfer.dropEffect="move");const M=f.getBoundingClientRect(),q=N.clientY-M.top<M.height/2;f.classList.toggle("drop-above",q),f.classList.toggle("drop-below",!q)}),f.addEventListener("dragleave",()=>{f.classList.remove("drop-above","drop-below")}),f.addEventListener("drop",N=>{N.preventDefault();const M=N.dataTransfer?.getData("text/plain");if(!M)return;const q=parseInt(M,10);if(!Number.isFinite(q))return;const $=f.getBoundingClientRect();let D=N.clientY-$.top<$.height/2?a:a+1;q===D||q===D-1||(D>q&&(D-=1),e.moveSlot(t,q,D))}),i){i.showInsertBefore&&f.appendChild(qn(e,t,a,"before",i.full));const N=He(o.fn)?"loop_gen must stay in the last slot — insert above it":!!i.full;f.appendChild(qn(e,t,a+1,"after",N))}if(d.appendChild(f),S){const N=c.depth??0,M=o.gain,q=document.createElement("div");d.appendChild(q);const $=f.querySelector("[data-clone-toggle]");let Y=Mn.get(o)??!1;const D=()=>{if(Mn.set(o,Y),$.textContent=Y?"▼":"▶",!Y){q.innerHTML="";return}const G=e.patch.instruments[M];if(!G||M===t){q.innerHTML=`<div class="cycle-chip">invalid clone source ${M}</div>`;return}q.innerHTML="";const j=document.createElement("div");j.className="clone-block";const me=document.createElement("div");me.className="clone-block-title",me.textContent=`↪ from instrument ${String(M+1).padStart(2,"0")} "${G.name||"(unnamed)"}"`,j.appendChild(me);const Le=document.createElement("div");j.appendChild(Le),q.appendChild(j);try{ur(Le,e,M,{depth:N+1,selectedSlot:c.selectedSlot,outputSlot:c.outputSlot,outputInstr:c.outputInstr,onSelect:c.onSelect,onSetOutput:c.onSetOutput})}catch{j.innerHTML+='<div class="cycle-chip">would create cycle</div>'}};$.addEventListener("click",G=>{G.stopPropagation(),Y=!Y,D()}),D()}return d}const Ns=2108;function pr(e,t=Ns){let a=0;for(const c of e.instruments)a+=Math.max(0,c.sampleLength|0);let r=0;for(const c of e.importedSamples)r+=c.data.length;const o=t|0;return{sampleBytes:a,importBytes:r,modBytes:o,residentTotal:a+r+o}}function Cs(e){const t=document.createElement("div");t.id="size-breakdown-overlay",t.className="size-breakdown-overlay hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),e.appendChild(t);let a=0;const r=()=>{a++,t.classList.add("hidden")},o=()=>!t.classList.contains("hidden");return t.addEventListener("click",i=>{i.target===t&&r()}),{open:i=>{const d=++a,f=pr(i),m=new Map;i.instruments.forEach((E,w)=>{E.slots.forEach((S,R)=>{if(S.fn===0)return;const x=m.get(w)??[];x.push({instr:w,slot:R,fn:S.fn,name:Ze(S.fn)?.name??`op${S.fn}`}),m.set(w,x)})});const h='<span class="size-spin" aria-label="computing">⟳</span>',p=E=>`bd-${E.instr}-${E.slot}`;let y="";for(const[E,w]of m){const S=i.instruments[E],R=(S.name??"").trim()||"(unnamed)";y+=`<tr class="bd-instr-head"><td>${String(E+1).padStart(2,"0")} ${R}</td><td class="num">${ke(Math.max(0,S.sampleLength|0))} chip</td></tr>`;for(const x of w)y+=`<tr><td>· ${x.name}</td><td class="num" id="${p(x)}">${h}</td></tr>`}y||(y='<tr><td colspan="2">no phases</td></tr>'),t.innerHTML=`
      <div class="size-breakdown-inner" role="document">
        <header><h2>SIZE BREAKDOWN</h2><button id="size-breakdown-close" aria-label="Close">✕</button></header>
        <p class="size-breakdown-note">Exact .bin code size, assembled in-browser. Each phase shows how many bytes <strong>deleting it</strong> would free in this patch (a shared op's routine is only freed when its last use is removed).</p>
        <section>
          <table>
            <tr><td><strong>total .bin code</strong></td><td class="num" id="bd-total">${h}</td></tr>
            <tr><td>chip-RAM (resident)</td><td class="num">${ke(f.residentTotal)}</td></tr>
            <tr><td>· generated samples</td><td class="num">${ke(f.sampleBytes)}</td></tr>
            <tr><td>· imported samples</td><td class="num">${ke(f.importBytes)}</td></tr>
            <tr><td>· empty module</td><td class="num">${ke(f.modBytes)}</td></tr>
          </table>
        </section>
        <section>
          <h3>Per phase — bytes freed by deleting it</h3>
          <table><tr><th>instrument / phase</th><th class="num">freed</th></tr>${y}</table>
        </section>
      </div>`,t.querySelector("#size-breakdown-close").addEventListener("click",r),t.classList.remove("hidden"),pt(i).then(E=>{if(d!==a)return;const w=t.querySelector("#bd-total");w&&(w.textContent=E.ok?`${ke(E.size)} (${E.size} B)`:"unavailable")});for(const E of m.values())for(const w of E)ps(i,w.instr,w.slot).then(S=>{if(d!==a)return;const R=t.querySelector(`#${p(w)}`);R&&(R.textContent=S.ok?`−${ke(S.bytes)}`:"—")})},close:r,isOpen:o}}const Vs=250;function Ts(e,t){const a=e.querySelector("#size-status"),r=Cs(e);let o=0,c=null;const i=()=>`chip ${ke(pr(t.patch).residentTotal)}`,d=()=>{a.innerHTML=`size <span class="size-spin" aria-label="computing">⟳</span> · ${i()}`,a.title="Assembling the exact .bin size…"},f=h=>{h.ok?(a.innerHTML=`size ${ke(h.size)} <span class="size-dim">(${h.size} B)</span> · ${i()}`,a.title="Exact .bin code size (assembled in-browser). Click for a per-phase breakdown."):(a.innerHTML=`<span class="size-warn">size unavailable</span> · ${i()}`,a.title=`This patch can't be assembled by the asm generator (${h.error??"unsupported op"}). Chip-RAM is still exact.`)},m=()=>{const h=++o;c&&(clearTimeout(c),c=null);const p=ds(t.patch);if(p){f(p);return}d(),c=setTimeout(()=>{pt(t.patch).then(y=>{h===o&&f(y)})},Vs)};return a.addEventListener("click",()=>r.open(t.patch)),t.events.on(()=>m()),m(),{refresh:m}}async function Ps(e,t={}){const a=en(e),r=await lr(a,t);return r.ok?{ok:!0,asm:a,bytes:r.bytes,size:r.bytes.length}:{ok:!1,asm:a,error:r.error??"assembly failed"}}function dn(e,t,a){const r=new Blob([t],{type:a}),o=URL.createObjectURL(r),c=document.createElement("a");c.href=o,c.download=e,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(o),0)}function Ms(e){const t=document.createElement("div");t.id="code-export-overlay",t.className="size-breakdown-overlay hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),e.appendChild(t);const a=()=>t.classList.add("hidden"),r=()=>!t.classList.contains("hidden");return t.addEventListener("click",c=>{c.target===t&&a()}),{open:c=>{const i=en(c),d=ko(c);t.innerHTML=`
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
      </div>`,t.querySelector("#code-export-asm").textContent=i,t.querySelector("#code-export-close").addEventListener("click",a),t.querySelector("#dl-asm").addEventListener("click",()=>dn("exemusic.asm",i,"text/plain")),t.querySelector("#dl-c").addEventListener("click",()=>dn("Inst.h",d,"text/plain")),t.classList.remove("hidden");const f=t.querySelector("#code-export-size"),m=t.querySelector("#dl-bin");Ps(c,{format:"bin"}).then(h=>{r()&&(h.ok?(f.textContent=`${ke(h.size)} (${h.size} bytes)`,m.disabled=!1,m.addEventListener("click",()=>dn("exemusic.bin",h.bytes,"application/octet-stream"))):f.textContent=`assembly failed (${h.error??"?"})`)})},close:a,isOpen:r}}const un=800,$t=140,Kn=12;function Ds(e,t={}){const a=document.createElement("canvas");a.width=un,a.height=$t,a.style.width="100%",a.style.height=`${$t}px`;const r=document.createElement("div");r.className="wave-viewer-meta",r.textContent="(no sample)",e.innerHTML="",e.appendChild(a),e.appendChild(r);let o=null,c=0,i=0,d=!0,f=null,m=0,h=0;const p=()=>o?.length??0,y=()=>{if(!o||o.length===0){Xt(a,null,{width:un,height:$t}),r.textContent="(no sample)";return}const _=Xt(a,o,{width:un,height:$t,start:m,end:h,loopRegion:d&&i>0?{start:c,end:c+i}:void 0}),L=f??o.length;r.textContent=`len ${L} · view ${m}–${h}`+(_?` · min ${_.min} max ${_.max}`:"")+(d&&i>0?` · loop ${c}+${i}`:"")},E=_=>{const L=a.getBoundingClientRect(),B=(_-L.left)/L.width;return m+Math.round(B*(h-m))},w=_=>{const L=a.getBoundingClientRect();return(_-m)/Math.max(1,h-m)*L.width};a.addEventListener("wheel",_=>{if(!o)return;_.preventDefault();const L=E(_.clientX),B=_.deltaY<0?.85:1.18,F=h-m,W=Math.max(16,Math.min(p(),Math.round(F*B))),N=(L-m)/Math.max(1,F);let M=Math.round(L-N*W),q=M+W;M<0&&(q-=M,M=0),q>p()&&(M-=q-p(),q=p()),M<0&&(M=0),m=M,h=q,y()},{passive:!1});let S=null;a.addEventListener("mousemove",_=>{if(!S){if(!o){a.style.cursor="";return}if(d&&i>0){const L=w(c),B=a.getBoundingClientRect(),F=_.clientX-B.left;a.style.cursor=Math.abs(F-L)<=Kn?"ew-resize":""}else a.style.cursor=""}}),a.addEventListener("mousedown",_=>{if(o){if(_.preventDefault(),d&&i>0){const L=w(c),B=a.getBoundingClientRect(),F=_.clientX-B.left;if(Math.abs(F-L)<=Kn){S={kind:"loop-start",startX:_.clientX,startStart:m,startEnd:h,startLoopOfs:c,startLoopLen:i};return}}S={kind:"pan",startX:_.clientX,startStart:m,startEnd:h,startLoopOfs:c,startLoopLen:i}}});const R=_=>{if(!S||!o)return;const L=a.getBoundingClientRect(),B=S.startEnd-S.startStart,F=(_.clientX-S.startX)/L.width*B;if(S.kind==="pan"){let W=Math.round(S.startStart-F),N=W+B;W<0&&(N-=W,W=0),N>p()&&(W-=N-p(),N=p()),W<0&&(W=0),m=W,h=N,y()}else if(S.kind==="loop-start"){const W=Math.round(S.startLoopOfs+F),N=S.startLoopOfs+S.startLoopLen,M=Math.max(0,Math.min(N-2,W));c=M,i=N-M,y(),t.onLoopChange&&t.onLoopChange(c,i)}},x=()=>{S?.kind==="loop-start"&&t.onLoopCommit&&t.onLoopCommit(),S=null};return document.addEventListener("mousemove",R),document.addEventListener("mouseup",x),{setSample(_,L){const B=o==null;o=_,L?(c=L.loopOffset,i=L.loopLength,d=L.showLoop!==!1,f=L.instrumentLength??null):f=null,_&&(B||h<=m||h>_.length)&&(m=0,h=_.length),_||(m=0,h=0),y()},destroy(){document.removeEventListener("mousemove",R),document.removeEventListener("mouseup",x),e.innerHTML=""}}}async function Ht(e){return new Promise(t=>{const a=document.createElement("input");a.type="file",a.accept=e,a.onchange=async()=>{const r=a.files?.[0];if(!r)return t(null);t({name:r.name,bytes:new Uint8Array(await r.arrayBuffer())})},a.click()})}async function Fs(e,t){const a=window;if(a.showOpenFilePicker){let o;try{o=(await a.showOpenFilePicker({multiple:!1,types:[{description:t,accept:{"application/octet-stream":[e]}}]}))[0]}catch(c){if(c.name==="AbortError")return null;console.warn("showOpenFilePicker failed, falling back to <input>:",c);const d=await Ht(e);return d?{name:d.name,bytes:d.bytes}:null}if(!o)return null;try{const c=await o.getFile(),i=new Uint8Array(await c.arrayBuffer());return{name:c.name,bytes:i,handle:o}}catch(c){console.warn("FSA read failed after a successful pick — opening the <input> fallback so the file still loads. The original error was:",c);const i=await Ht(e);return i?{name:i.name,bytes:i.bytes}:null}}const r=await Ht(e);return r?{name:r.name,bytes:r.bytes}:null}async function qs(e,t){const a=new ArrayBuffer(t.byteLength);new Uint8Array(a).set(t);const r=await e.createWritable();await r.write(new Uint8Array(a)),await r.close()}async function fn(e,t,a){const r=window,o=new ArrayBuffer(e.byteLength);new Uint8Array(o).set(e);const c=new Uint8Array(o);if(r.showSaveFilePicker)try{const m=await r.showSaveFilePicker({suggestedName:t,types:[{description:a===".aki"?"Klang instrument":"Klang patch",accept:{"application/octet-stream":[a]}}]}),h=await m.createWritable();return await h.write(c),await h.close(),m}catch(m){if(m.name==="AbortError")return}const i=new Blob([c],{type:"application/octet-stream"}),d=URL.createObjectURL(i),f=document.createElement("a");f.href=d,f.download=t,document.body.appendChild(f),f.click(),document.body.removeChild(f),setTimeout(()=>URL.revokeObjectURL(d),1e3)}const mr="funklang.autosave.index",ct="funklang.autosave.",Bs=30,$s=6e4,tn=()=>{try{return typeof localStorage>"u"?null:localStorage}catch{return null}};function hr(e){const t=e.getItem(mr);if(!t)return[];try{const a=JSON.parse(t);return Array.isArray(a)?a.filter(r=>typeof r=="number"):[]}catch{return[]}}function Hn(e,t){e.setItem(mr,JSON.stringify(t))}function Un(e){let t="";for(let r=0;r<e.length;r+=32768)t+=String.fromCharCode(...e.subarray(r,r+32768));return typeof btoa=="function"?btoa(t):Buffer.from(t,"binary").toString("base64")}function vr(e){const t=typeof atob=="function"?atob(e):Buffer.from(e,"base64").toString("binary"),a=new Uint8Array(t.length);for(let r=0;r<t.length;r++)a[r]=t.charCodeAt(r);return a}function gr(e,t){if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function wr(e,t=tn(),a=Date.now){if(!t)return null;const r=zt(e),o=hr(t);if(o.length>0){const i=o[o.length-1],d=t.getItem(ct+i);if(d)try{const f=vr(d);if(gr(f,r))return i}catch{}}const c=a();try{t.setItem(ct+c,Un(r))}catch{if(o.length>0){const i=o.shift();t.removeItem(ct+i),Hn(t,o);try{t.setItem(ct+c,Un(r))}catch{return null}}else return null}for(o.push(c);o.length>Bs;){const i=o.shift();t.removeItem(ct+i)}return Hn(t,o),c}function br(e=tn()){if(!e)return[];const t=hr(e),a=[];for(const r of t){const o=e.getItem(ct+r);if(o)try{a.push({timestamp:r,bytes:vr(o)})}catch{}}return a.reverse(),a}function yr(e){return er(e.bytes)}function Ks(e,t=tn(),a=$s){if(!t)return()=>{};let r=null;const o=setInterval(()=>{try{const c=zt(e());if(r&&gr(r,c))return;wr(e(),t)!=null&&(r=c)}catch{}},a);return()=>clearInterval(o)}function Hs(e=tn()){return br(e)[0]??null}function Us(e,t){const a=e.querySelector("#revert-panel"),r=e.querySelector("#revert-list"),o=e.querySelector("#revert-close"),c=e.querySelector("#btn-revert");let i=[];const d=()=>!a.classList.contains("hidden"),f=()=>{a.classList.add("hidden"),a.setAttribute("aria-hidden","true")},m=E=>{const w=i[E];if(w)try{t.onRestore(yr(w))}catch(S){console.error("Failed to restore autosave",S)}},h=E=>{const w=Array.from(r.querySelectorAll(".revert-row"));if(!(E<0||E>=w.length)){for(const S of w)S.classList.remove("active");w[E].classList.add("active"),w[E].scrollIntoView({block:"nearest"}),m(E)}},p=E=>{const w=Array.from(r.querySelectorAll(".revert-row"));if(w.length===0)return;const S=Math.max(0,w.findIndex(x=>x.classList.contains("active"))),R=Math.max(0,Math.min(w.length-1,S+E));R!==S&&h(R)},y=()=>{wr(t.getPatch()),i=br(),r.innerHTML="",i.forEach((E,w)=>{const S=document.createElement("li");S.className="revert-row",w===0&&S.classList.add("active");const R=new Date(E.timestamp),x=w===0?"CURRENT":`${w} ${w===1?"save":"saves"} ago`;S.innerHTML=`<span class="revert-label">${x}</span><span class="revert-time">${R.toLocaleString()}</span>`,S.addEventListener("click",()=>h(w)),r.appendChild(S)}),a.classList.remove("hidden"),a.setAttribute("aria-hidden","false")};return c.addEventListener("click",y),o.addEventListener("click",f),document.addEventListener("keydown",E=>{if(d()){if(E.key==="Escape"){E.preventDefault(),f();return}E.key==="ArrowDown"?(E.preventDefault(),p(1)):E.key==="ArrowUp"&&(E.preventDefault(),p(-1))}}),a.addEventListener("wheel",E=>{d()&&(E.preventDefault(),p(E.deltaY>0?1:-1))},{passive:!1}),document.addEventListener("mousedown",E=>{if(!d())return;const w=E.target;a.contains(w)||c.contains(w)||f()}),{open:y,close:f,isOpen:d}}const Gs=1;function Sr(e){return e.slots.some(t=>He(t.fn))}function Gn(e,t){return Sr(e)&&e.loopLength>0?vs(t.bytes,e.loopOffset,e.loopLength,Gs):xt(t.bytes)}function Ut(e,t,a){const r=e.slots[a];return r&&He(r.fn)&&t.bytes.length>0?xt(t.bytes):t.slotTaps[a]??new Int16Array(0)}function zs(e,t,a){if(a==null)return Gn(e,t);const r=e.slots[a];return r&&He(r.fn)?Gn(e,t):Ut(e,t,a)}function Sn(e){return e.slots.some(t=>t.fn!==0)}function pn(e){const t=e.instruments.findIndex(Sn);return t<0?0:t}function Ws(e){return!e.instruments.some(Sn)}function js(e,t){const a=e.instruments[t];return!a||!Sn(a)}function Xs(e){return{activeIdx:0,selection:{instrIdx:0,slotIdx:null},outputTarget:{instrIdx:0,slotIdx:null},previewNote:e,audioEnabled:!0,patchFileName:"",patchFileHandle:void 0}}function Ys(e,t){return Number.isFinite(e)?Math.trunc(e/t):0}function Zs(e,t,a,r,o){const c=e+t*a;return Math.max(r,Math.min(o,c))}function Js(e,t){return Number.isFinite(e)?Math.trunc(e/t):0}const Qs=22,el=48,tl=8,nl=[1,10,100];function rl(e,t){const{params:a}=t;if(!a[t.activeIndex])return{close:()=>{},value:()=>0,index:()=>-1};let r=t.activeIndex,o=a[r],c=-1,i=null,d=null;const f=new Map,m=$=>f.has($)?f.get($):a[$].value,h=document.createElement("div");h.id="touch-tuner-overlay",h.className="touch-tuner-overlay",h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.innerHTML=`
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
    </div>`,e.appendChild(h);const p=$=>h.querySelector($),y=p("[data-tt-value]"),E=p("[data-tt-phase]"),w=p("[data-tt-slider]"),S=p("[data-tt-rollers]"),R=p("[data-tt-wave-cv]"),x=()=>{t.wave&&Xt(R,t.wave(o),{width:R.width,height:R.height})},_=($,Y)=>{const D=Math.max(o.min,Math.min(o.max,$));D!==m(r)&&(f.set(r,D),y.textContent=dt(D),d&&(d.textContent=dt(D)),t.apply(o,D),!Y&&i&&i.setValue(D),x())},L=$=>{const Y=a.length;r=($%Y+Y)%Y,o=a[r];const D=m(r);E.innerHTML="",d=null;for(let G=0;G<Y;G++){if(a[G].slotIdx!==o.slotIdx)continue;const j=document.createElement("div");j.className="tt-prow"+(G===r?" active":""),j.dataset.idx=String(G),j.innerHTML=`<span class="tt-prow-name">${a[G].label}</span>
        <span class="tt-prow-val">${dt(m(G))}</span>`,E.appendChild(j),G===r&&(d=j.querySelector(".tt-prow-val"))}y.textContent=dt(D),w.innerHTML="",i=Rt({label:"",value:D,min:o.min,max:o.max,step:o.step,scale:o.scale,onChange:G=>_(G,!0)}),i.el.classList.add("tt-knob"),i.el.addEventListener("pointerup",()=>t.sealUndo()),i.el.addEventListener("pointercancel",()=>t.sealUndo()),w.appendChild(i.el),S.innerHTML="";for(const G of nl)S.appendChild(al(G,()=>m(r),j=>_(j,!1),{min:o.min,max:o.max},t.sealUndo));x(),o.slotIdx!==c&&(c=o.slotIdx,t.onActiveChange?.(o.slotIdx))};let B=-1,F=0;E.addEventListener("pointerdown",$=>{B=$.pointerId,F=$.clientY;try{E.setPointerCapture($.pointerId)}catch{}});const W=$=>{if($.pointerId!==B)return;B=-1;const Y=F-$.clientY,D=Js(Y,el);if(D!==0){L(r+D);return}if(Math.abs(Y)<=tl){const j=$.target.closest(".tt-prow")?.dataset.idx;j!=null&&L(parseInt(j,10))}};E.addEventListener("pointerup",W),E.addEventListener("pointercancel",W);let N=!1;const M=()=>{N||(N=!0,document.removeEventListener("keydown",q,!0),h.remove(),t.onClose?.())},q=$=>{$.key==="Escape"&&($.preventDefault(),M())};return document.addEventListener("keydown",q,!0),h.addEventListener("pointerdown",$=>{$.target===h&&M()}),p("#touch-tuner-close").addEventListener("click",M),L(r),{close:M,value:()=>m(r),index:()=>r}}function al(e,t,a,r,o){const c=document.createElement("div");c.className="tt-roller",c.dataset.step=String(e),c.innerHTML=`<span class="tt-roller-up">▲</span>
    <span class="tt-roller-mag">±${e}</span>
    <span class="tt-roller-dn">▼</span>`;let i=!1,d=-1,f=0,m=0;c.addEventListener("pointerdown",p=>{i=!0,d=p.pointerId,f=p.clientY,m=t();try{c.setPointerCapture(p.pointerId)}catch{}p.preventDefault(),c.classList.add("active")}),c.addEventListener("pointermove",p=>{if(!i||p.pointerId!==d)return;const y=Ys(f-p.clientY,Qs);a(Zs(m,y,e,r.min,r.max))});const h=p=>{p.pointerId===d&&(i=!1,d=-1,c.classList.remove("active"),o())};return c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h),c}function ol(e,t){const a=e.instruments[t];if(!a)return[];const r=[];for(let o=0;o<a.slots.length;o++){const c=a.slots[o];if(c.fn===0)continue;const i=Ze(c.fn);if(i)for(const d of i.params){const f=d.type;if(f.kind==="const-int"){const m=c.fn===17&&d.field==="val2Value",h=m?Math.max(2,(e.instruments[c.gain]?.sampleLength??f.max)-2):f.max;r.push({slotIdx:o,field:d.field,label:f.label,min:f.min,max:h,step:m?2:1,scale:f.scale??"linear",value:c[d.field]})}else if(f.kind==="var-or-const"){if((d.selector?c[d.selector]:0)!==0)continue;r.push({slotIdx:o,field:d.field,label:f.label,min:f.min,max:f.max,step:1,scale:f.scale??"linear",value:c[d.field]})}}}return r}function sl(e,t,a){return e.findIndex(r=>r.slotIdx===t&&r.field===a)}const Er=[{name:"C-",period:856},{name:"C#",period:808},{name:"D-",period:762},{name:"D#",period:720},{name:"E-",period:678},{name:"F-",period:640},{name:"F#",period:604},{name:"G-",period:570},{name:"G#",period:538},{name:"A-",period:508},{name:"A#",period:480},{name:"B-",period:453}],ll=70937892e-1;function zn(e){return Math.round(ll/e*2)}function il(){const e=[];for(let t=1;t<=3;t++)for(const a of Er)e.push(`${a.name}${t}`);return e}const kr=il(),cl="C-3";function dl(e){const t=e.slice(0,2),a=e.slice(2),r=parseInt(a,10),o=Er.find(i=>i.name===t);if(!o||!Number.isFinite(r))return zn(856);const c=zn(o.period);return r===1?Math.round(c/4):r===2?Math.round(c/2):c}const ul=80,_r="funklang.previewNote";function fl(){try{const e=localStorage.getItem(_r);if(e&&kr.includes(e))return e}catch{}return cl}function pl(e){try{localStorage.setItem(_r,e)}catch{}}function ml(e){for(let t=0;t<e.patch.instruments.length;t++){const a=e.patch.instruments[t],r=a.slots.reduce((o,c)=>o+(c.fn!==0?1:0),0);r>Xe&&console.warn(`[funklang] instrument ${t+1} "${a.name}" has ${r} filled slots (editor cap is ${Xe}); existing slots remain editable but no new slots can be inserted until some are removed.`)}}function hl(e){const t=new na(On()),a=new oa(t),r=new ja,o=Xs(fl());let c=Cn(t.patch);const i=kr.map(s=>`<option value="${s}"${s===o.previewNote?" selected":""}>${s}</option>`).join("");e.innerHTML=`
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
      ${Qa()}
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
  `;const d=e.querySelector("#instr-list"),f=e.querySelector("#sidebar"),m=e.querySelector("#file-name"),h=e.querySelector("#main-area"),p=e.querySelector("#hidden-file-input"),y=e.querySelector("#selection-label"),E=e.querySelector("#output-label"),w=e.querySelector("#btn-output-master"),S=26;let R=-1,x=0,_=0,L=!1;f.addEventListener("pointerdown",s=>{if(s.pointerType==="touch"){R=s.pointerId,x=s.clientY,_=0,L=!1;try{f.setPointerCapture(s.pointerId)}catch{}}}),f.addEventListener("pointermove",s=>{if(s.pointerId!==R)return;Math.abs(s.clientY-x)>6&&(L=!0);const O=Math.round((s.clientY-x)/S),I=O-_;if(I===0)return;const P=I>0?1:-1;for(let z=0;z<Math.abs(I);z++)$e(P,{play:!0});_=O,f.querySelector(".instr-row.active")?.scrollIntoView({block:"nearest"})});const B=s=>{s.pointerId===R&&(R=-1)};f.addEventListener("pointerup",B),f.addEventListener("pointercancel",B),f.addEventListener("click",s=>{L&&(s.stopPropagation(),s.preventDefault(),L=!1)},!0);let F=null,W=null,N=null,M=null,q=null,$=null;const Y=()=>{c=Cn(t.patch)},D=()=>{const s=t.patch.instruments[o.outputTarget.instrIdx];if(!s){o.outputTarget={instrIdx:o.activeIdx,slotIdx:null};return}if(o.outputTarget.slotIdx!=null){const O=s.slots[o.outputTarget.slotIdx];(!O||O.fn===0)&&(o.outputTarget={instrIdx:o.outputTarget.instrIdx,slotIdx:null})}},G=(s,O,I)=>{const P=ol(t.patch,s),z=sl(P,O,I);if(z<0)return;const Q=t.patch.instruments[s]?.slots[O],oe=Q?Ze(Q.fn)?.name??"":"";rl(e,{title:`INSTR ${String(s+1).padStart(2,"0")} · ${oe}`,params:P,activeIndex:z,apply:(re,le)=>t.setSlotParam(s,re.slotIdx,re.field,le),sealUndo:()=>a.sealCoalesce(),wave:re=>{const le=t.patch.instruments[s];return le?Ut(le,At(t.patch,s),re.slotIdx):new Int16Array(0)},onActiveChange:re=>{o.selection={instrIdx:s,slotIdx:re},Le(),xe()}})},j=(s,O)=>{if(!O.contains(s))return null;const I=[];let P=s;for(;P&&P!==O;){let z=P.tagName.toLowerCase();for(const Q of Array.from(P.attributes))Q.name.startsWith("data-")&&(z+=`[${Q.name}="${CSS.escape(Q.value)}"]`);if(!z.includes("[")&&P.classList.length>0)for(const Q of Array.from(P.classList))z+=`.${CSS.escape(Q)}`;I.unshift(z),P=P.parentElement}return I.join(" > ")},me=()=>{const s=document.activeElement,O=s?j(s,h):null,P=M===o.activeIdx?F?.scrollTop??0:0;if(h.innerHTML="",!t.patch.instruments[o.activeIdx]){F=null,M=null,N=null;return}const Q=document.createElement("div");h.appendChild(Q),so(Q,t,o.activeIdx,{onImportAki:()=>{Re()},onExportAki:()=>{Z()},onRemove:()=>he(o.activeIdx)});const oe=document.createElement("div");oe.className="wave-viewer",h.appendChild(oe),N=Ds(oe,{onLoopChange:(le,Mt)=>{const We=t.patch.instruments[o.activeIdx];if(!We)return;const St=Zt(We.sampleLength,le),Dt=wn(We.sampleLength,St);St!==We.loopOffset&&t.setInstrumentField(o.activeIdx,"loopOffset",St),Dt!==We.loopLength&&t.setInstrumentField(o.activeIdx,"loopLength",Dt)},onLoopCommit:()=>{ve({kind:"structure",instrIdx:o.activeIdx})}});const re=document.createElement("div");if(re.className="slot-grid-host",h.appendChild(re),F=re,M=o.activeIdx,ur(re,t,o.activeIdx,{selectedSlot:o.selection.instrIdx===o.activeIdx?o.selection.slotIdx:null,outputSlot:o.outputTarget.slotIdx,outputInstr:o.outputTarget.instrIdx,onSelect:le=>{o.selection={instrIdx:o.activeIdx,slotIdx:le},Le(),xe()},onSetOutput:(le,Mt)=>{o.outputTarget={instrIdx:le,slotIdx:Mt},Be(),Te(),xe(),Ge(),et({force:!0})},onTuneParam:G}),Ge(),Te(),xe(),O){const le=h.querySelector(O);le&&le.focus()}P>0&&F&&(F.scrollTop=P)},Le=()=>{if(!F)return;const s=F.querySelectorAll(".slots > .slot-wrap > .slot");for(const O of Array.from(s)){const I=O,P=parseInt(I.dataset.slot??"-1",10),z=o.selection.instrIdx===o.activeIdx&&P===o.selection.slotIdx;I.classList.toggle("selected",z),I.classList.toggle("active",z)}},Be=()=>{if(!F)return;const s=F.querySelectorAll(".slots > .slot-wrap > .slot");for(const O of Array.from(s)){const I=O,P=parseInt(I.dataset.slot??"-1",10),z=o.outputTarget.instrIdx===o.activeIdx&&P===o.outputTarget.slotIdx;I.classList.toggle("output-target",z);const Q=I.querySelector(".col-num");if(Q){const re=Q.querySelector(".out-glyph");if(z&&!re){const le=document.createElement("span");le.className="out-glyph",le.title="Playback output target",le.textContent="►",Q.prepend(le)}else!z&&re&&re.remove()}const oe=I.querySelector("[data-output-btn]");oe&&(oe.classList.toggle("active",z),oe.title=z?"Currently the playback output":"Set as playback output")}},Te=()=>{const s=o.outputTarget.instrIdx===o.activeIdx&&o.outputTarget.slotIdx==null;w.classList.toggle("active",s),w.classList.toggle("dimmed",!s)},Pe=(s,O={})=>{const I=t.patch.instruments.length;let P=Math.max(0,Math.min(I-1,s));P!==o.activeIdx&&(o.activeIdx=P,o.selection={instrIdx:P,slotIdx:null},o.outputTarget={instrIdx:P,slotIdx:null},ve({kind:"select"},{audition:O.play}))},$e=(s,O={})=>{const I=t.patch.instruments,P=I.length;if(P===0)return;const z=s>0?1:-1;let Q=o.activeIdx;for(let oe=0;oe<P;oe++){Q=(Q+z+P)%P;const re=I[Q];if(re&&re.slots.some(le=>le.fn!==0)){Pe(Q,O);return}}};let de=!1;const Re=async()=>{if(!de){de=!0;try{const s=await Ht(".aki");if(!s)return;const O=va(s.bytes),I=s.name.replace(/\.aki$/i,"");O.name||(O.name=I),t.patch.instruments[o.activeIdx]=O,ve({kind:"structure",instrIdx:o.activeIdx})}finally{setTimeout(()=>{de=!1},300)}}};let V=!1;const Z=async()=>{if(!V){V=!0;try{const s=t.patch.instruments[o.activeIdx];if(!s)return;const O=ga(s),I=(s.name||`instr_${o.activeIdx+1}`).replace(/[^\w.-]+/g,"_");await fn(O,`${I}.aki`,".aki")}finally{setTimeout(()=>{V=!1},300)}}},fe=()=>{if(o.patchFileName)return!0;for(const s of t.patch.instruments)if(s.slots.some(O=>O.fn!==0))return!0;return!1},Ue=()=>{const s=e.querySelector("#btn-close");s&&(s.disabled=!fe())},he=s=>{const O=t.patch.instruments[s];if(!O)return;const I=O.name||`instrument ${String(s+1).padStart(2,"0")}`;confirm(`Remove "${I}" — clears the name, sample length and all slots. Cannot be undone with Ctrl+Z. Continue?`)&&(t.patch.instruments[s]=Yt(),ve({kind:"structure",instrIdx:s}))},Nt=(s,O)=>{const I=P=>ta(P,s,O);o.activeIdx=I(o.activeIdx),o.selection={instrIdx:I(o.selection.instrIdx),slotIdx:o.selection.slotIdx},o.outputTarget={instrIdx:I(o.outputTarget.instrIdx),slotIdx:o.outputTarget.slotIdx},t.moveInstrument(s,O)},Je=()=>{Ja(d,t.patch,o.activeIdx,{onPick:s=>Pe(s,{play:!0}),onDelete:he,onMove:Nt}),Ue()};d.addEventListener("wheel",s=>{s.preventDefault(),$e(s.deltaY>0?1:-1,{play:!0})},{passive:!1});function Ct(s,O){const I=new Array(O.slotTaps.length);for(let P=0;P<O.slotTaps.length;P++)I[P]=Ut(s,O,P);return I}let Qe=null;const nn=s=>{Qe&&clearTimeout(Qe),Qe=setTimeout(()=>{Qe=null,Ge(),tt()},ul)},Ge=()=>{const s=t.patch.instruments[o.activeIdx];if(s){try{q=At(t.patch,o.activeIdx),$=null}catch(O){if(O instanceof hn)$=O,q=null;else throw O}if(F&&q){Dn(F,Ct(s,q));const O=As(F),I=new Map;for(const{instrIdx:P,host:z}of O){let Q=I.get(P);if(!Q)try{const oe=At(t.patch,P),re=t.patch.instruments[P];Q=Ct(re,oe),I.set(P,Q)}catch(oe){if(!(oe instanceof hn))throw oe;continue}Dn(z,Q)}}if(N){const O=q?xt(q.bytes):null,I=o.outputTarget.instrIdx===o.activeIdx&&o.outputTarget.slotIdx!=null&&q?Ut(s,q,o.outputTarget.slotIdx):O,P=Sr(s);N.setSample(I,{loopOffset:s.loopOffset,loopLength:s.loopLength,showLoop:P,instrumentLength:s.sampleLength})}$&&Vt($)}},Vt=s=>{if(!F)return;const O=document.createElement("div");O.className="cycle-chip",O.textContent=`cyclic clone chain: ${s.chain.join(" → ")}`,F.prepend(O)},mt=e.querySelector(".brand"),Tt=()=>{mt&&mt.classList.toggle("audio-on",o.audioEnabled)},et=(s={})=>{if(!o.audioEnabled&&!s.force)return;let O=q,I=t.patch.instruments[o.activeIdx];if(o.outputTarget.instrIdx!==o.activeIdx)try{O=At(t.patch,o.outputTarget.instrIdx),I=t.patch.instruments[o.outputTarget.instrIdx]}catch{return}if(!O||!I)return;const P=zs(I,O,o.outputTarget.slotIdx);!P||P.length===0||r.play(P,dl(o.previewNote))},tt=()=>et(),ve=(s,O={})=>{switch(s.kind){case"reset":t.events.emit({instrIdx:-1,kind:"reset"});break;case"structure":t.events.emit({instrIdx:s.instrIdx,kind:"structure"});break;case"select":me(),Je();break}O.audition&&tt()},Pt=(s={})=>{!o.audioEnabled&&!s.force||(q||Ge(),et({force:!!s.force}))},xe=()=>{const s=String(o.selection.instrIdx+1).padStart(2,"0");if(o.selection.slotIdx==null)y.textContent=`instr ${s} / —`;else{const P=t.patch.instruments[o.selection.instrIdx]?.slots[o.selection.slotIdx],z=P&&P.outVar>0?` · v${P.outVar}`:"";y.textContent=`instr ${s} / slot ${String(o.selection.slotIdx+1).padStart(2,"0")}${z}`}const O=String(o.outputTarget.instrIdx+1).padStart(2,"0");if(o.outputTarget.slotIdx==null)E.textContent=`instr ${O} / final`;else{const P=t.patch.instruments[o.outputTarget.instrIdx]?.slots[o.outputTarget.slotIdx],z=P&&P.outVar>0?` · v${P.outVar}`:"";E.textContent=`instr ${O} / slot ${String(o.outputTarget.slotIdx+1).padStart(2,"0")}${z}`}W?.refresh()};w.addEventListener("click",()=>{o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},Be(),Te(),xe(),Ge(),et({force:!0})}),W=Ts(e,t),t.events.on(s=>{if(s.kind==="reset"){Y(),D(),me(),Je();return}s.kind==="structure"&&(Y(),D(),Je()),s.kind==="meta"&&Je(),(s.instrIdx===o.activeIdx||o.outputTarget.instrIdx===s.instrIdx||Xa(c,s.instrIdx).has(o.activeIdx))&&(s.kind==="structure"&&me(),nn())}),a.on(()=>{});const Ie=eo(e),ne=Ms(e);e.querySelector("#btn-export-code")?.addEventListener("click",()=>ne.open(t.patch));const rn=e.querySelector("header"),Oe=e.querySelector(".menu"),Me=e.querySelector("#menu-toggle"),nt=e.querySelector(".menu-items"),rt=s=>{Oe.classList.toggle("open",s),Me.setAttribute("aria-expanded",s?"true":"false")},De=()=>{Oe.classList.remove("collapsed");const s=nt.scrollWidth>nt.clientWidth+1;Oe.classList.toggle("collapsed",s),s||rt(!1)};Me.addEventListener("click",s=>{s.stopPropagation(),rt(!Oe.classList.contains("open"))}),nt.addEventListener("click",s=>{Oe.classList.contains("collapsed")&&s.target.closest("button")&&rt(!1)}),document.addEventListener("click",s=>{Oe.classList.contains("open")&&!Oe.contains(s.target)&&rt(!1)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>De()).observe(rn),De();const Ne=window;Ne.__funklangKeydown&&document.removeEventListener("keydown",Ne.__funklangKeydown),Ne.__funklangBeforeUnload&&window.removeEventListener("beforeunload",Ne.__funklangBeforeUnload);const at=s=>{if(s.defaultPrevented)return;const O=document.activeElement,I=s.target,P=re=>!!re&&(re.isContentEditable||re.tagName==="INPUT"||re.tagName==="TEXTAREA"||re.tagName==="SELECT"),z=P(O)||P(I);if(s.key==="Escape"&&Ie.isOpen()){s.preventDefault(),Ie.hide();return}if(s.key==="?"&&!z&&!s.ctrlKey&&!s.metaKey){s.preventDefault(),Ie.toggle();return}if((s.key===" "||s.code==="Space")&&!z){s.preventDefault(),Pt({force:!0});return}const Q=!e.querySelector("#revert-panel")?.classList.contains("hidden");if(!z&&!Q&&(s.key==="ArrowUp"||s.key==="ArrowDown")){s.preventDefault(),$e(s.key==="ArrowDown"?1:-1,{play:!0});return}if(s.ctrlKey||s.metaKey){if(s.key==="s"||s.key==="S"){s.preventDefault(),s.shiftKey?wt():gt();return}z||(s.key==="z"||s.key==="Z"?s.shiftKey?(s.preventDefault(),a.redo()):(s.preventDefault(),a.undo()):(s.key==="y"||s.key==="Y")&&(s.preventDefault(),a.redo()))}};Ne.__funklangKeydown=at,document.addEventListener("keydown",at);const ht=s=>{(o.patchFileName!==""||t.patch.instruments.some(I=>I.slots.length>0))&&(s.preventDefault(),s.returnValue="")};Ne.__funklangBeforeUnload=ht,window.addEventListener("beforeunload",ht);const ot=(s,O,I)=>{t.patch=er(O),sn(t.patch),o.patchFileName=s,o.patchFileHandle=I,m.textContent=o.patchFileName,o.activeIdx=pn(t.patch),o.selection={instrIdx:o.activeIdx,slotIdx:null},o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},ml(t),ve({kind:"reset"})};p.addEventListener("change",async()=>{const s=p.files?.[0];s&&ot(s.name,new Uint8Array(await s.arrayBuffer()),void 0)});let vt=!1;e.querySelector("#btn-open").addEventListener("click",async()=>{if(!vt){vt=!0;try{const s=await Fs(".akp","Klang patch");if(!s)return;ot(s.name,s.bytes,s.handle)}finally{setTimeout(()=>{vt=!1},300)}}});const Ce=e.querySelector("#btn-close");Ce.addEventListener("click",()=>{if(Ce.disabled)return;const s=o.patchFileName||"this patch";confirm(`Close ${s}? Unsaved changes will be lost. (Autosaves stay available under REVERT AUTOSAVE.)`)&&(t.patch=On(),o.patchFileName="",o.patchFileHandle=void 0,m.textContent="(no patch)",o.activeIdx=0,o.selection={instrIdx:0,slotIdx:null},o.outputTarget={instrIdx:0,slotIdx:null},ve({kind:"reset"}))});const ze=e.querySelector("#btn-audio-toggle"),H=()=>{ze.classList.toggle("on",o.audioEnabled),ze.classList.toggle("off",!o.audioEnabled),ze.title=o.audioEnabled?"Audio on — click to mute (changes still re-render). Spacebar replays.":"Audio muted — click to unmute.",Tt()};ze.addEventListener("click",s=>{if(s.shiftKey){const z=new Int16Array(17640),Q=440;for(let oe=0;oe<17640;oe++)z[oe]=Math.round(Math.sin(oe/22050*2*Math.PI*Q)*16e3);console.log("[funklang] test tone: 440 Hz sine, 0.8s, peak ±16000"),r.play(z,22050);return}o.audioEnabled=!o.audioEnabled,o.audioEnabled||r.stop(),H()}),H(),e.addEventListener("click",s=>{const O=s.target;if(!O)return;const I=O.closest("button");if(I&&I instanceof HTMLElement){queueMicrotask(()=>I.blur());return}O.tagName==="SELECT"&&queueMicrotask(()=>O.blur())});let Ke=!1;const gt=async()=>{if(!Ke){Ke=!0;try{const s=zt(t.patch);if(o.patchFileHandle)try{await qs(o.patchFileHandle,s);return}catch{}const O=o.patchFileName||"patch.akp",I=await fn(s,O,".akp");if(I){o.patchFileHandle=I;try{const P=await I.getFile();o.patchFileName=P.name,m.textContent=o.patchFileName}catch{}}}finally{setTimeout(()=>{Ke=!1},300)}}},wt=async()=>{if(!Ke){Ke=!0;try{const s=zt(t.patch),O=o.patchFileName||"patch.akp",I=await fn(s,O,".akp");if(I){o.patchFileHandle=I;try{const P=await I.getFile();o.patchFileName=P.name,m.textContent=o.patchFileName}catch{}}}finally{setTimeout(()=>{Ke=!1},300)}}};e.querySelector("#btn-save-as").addEventListener("click",()=>{wt()}),e.querySelector("#btn-save").addEventListener("click",()=>{gt()});const bt=e.querySelector("#note-select");bt.addEventListener("change",()=>{o.previewNote=bt.value,pl(o.previewNote),tt()}),Ye(bt);const yt=Hs();if(yt&&Ws(t.patch))try{t.patch=yr(yt),sn(t.patch),o.activeIdx=pn(t.patch),o.selection={instrIdx:o.activeIdx,slotIdx:null},o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},ve({kind:"reset"})}catch{}Ks(()=>t.patch),Us(e,{getPatch:()=>t.patch,onRestore:s=>{t.patch=s,sn(t.patch),js(t.patch,o.activeIdx)&&(o.activeIdx=pn(t.patch)),o.selection={instrIdx:o.activeIdx,slotIdx:null},o.outputTarget={instrIdx:o.activeIdx,slotIdx:null},ve({kind:"reset"},{audition:!0})}});const st=e.querySelector("#display-base");st.value=to(),st.addEventListener("change",()=>{no(st.value==="hex"?"hex":"dec")}),Ye(st),ro(()=>{ve({kind:"select"})}),ve({kind:"select"});const lt=Object.create(t);lt.moveInstrument=Nt,window.__funklangModel=lt}hl(document.getElementById("app"));
