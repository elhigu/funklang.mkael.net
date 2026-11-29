(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function r(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=r(a);fetch(a.href,o)}})();class ci{listeners=new Set;on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(e){for(const r of[...this.listeners])r(e)}}const nr=47110815,us=nr+1,Ft=31,Ee=20,Zt=16,Oe=12,Nn=8,xn=t=>`Sample_${t+1}`,di=16,$n=16,wr=4,ha=6,ui=31,ga=`AmigaKlang - (c) Virgill
Left mouse button quits.`;function Cn(){return{outVar:0,fn:0,instance:0,freq:0,freqVal:0,gain:0,gainVal:0,width:0,widthVal:0,val1:0,val1Value:0,val2:0,val2Value:0}}const fi=8*1024;function br(t=""){return{name:t,sampleLength:0,loopOffset:0,loopLength:0,slots:[]}}function va(t){return{name:xn(t),data:new Int8Array(0),adpcm:!1}}function mi(){return{note:0,instrument:0,volume:0}}function pi(){return{speed:ha,rows:Array.from({length:$n},()=>Array.from({length:wr},mi))}}function fs(){const t=[];for(let n=0;n<Ft;n++)t.push(br());const e=[];for(let n=0;n<Oe;n++)e.push(va(n));const r=[];for(let n=0;n<di;n++)r.push(pi());return{instruments:t,importedSamples:e,patterns:r,exeText:ga}}function dn(t,e){const r=t|0,n=Math.max(0,r-2)&-2,a=Math.max(0,e|0)+1&-2,o=Math.min(Math.max(a,0),n);return{off:o,len:r-o}}function hi(t){return 0}function gi(t){return t<=2?0:t-2&-2}function yr(t,e){return t<=2?0:dn(t,e).off}function As(t,e){return Math.max(0,t-e)}const rr=120,Ln=["t*(t>>5|t>>8)","t*(42&t>>10)","t*((t>>12|t>>8)&63&t>>4)","(t*5&t>>7)|(t*3&t>>10)","t*(t>>11&t>>8&123&t>>3)","(t>>7|t|t>>6)*10+4*(t&t>>13|t>>6)"],vi=new RegExp("[\\t\\n\\v\\f\\r \\u0085\\u00a0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000]"),Es=t=>vi.test(t),Ps=t=>/[\p{L}\p{Nd}]/u.test(t),wi=t=>/\p{L}/u.test(t),bi=t=>/\p{Nd}/u.test(t),yi=new Set(["<<",">>","<=",">=","==","!=","&&","||"]),Ds=[["||"],["&&"],["|"],["^"],["&"],["==","!="],["<","<=",">",">="],["<<",">>"],["+","-"],["*","/","%"]],_i={"||":"LogOr","&&":"LogAnd","|":"Or","^":"Xor","&":"And","==":"Eq","!=":"Ne","<":"Lt","<=":"Le",">":"Gt",">=":"Ge","<<":"Shl",">>":"Shr","+":"Add","-":"Sub","*":"Mul","/":"Div","%":"Mod"};class wa extends Error{}function Ai(t){if(!/^[0-9]+$/.test(t))return null;const e=Number(t.replace(/^0+(?=.)/,""));return e<=2147483647?e:null}function Ei(t){if(!/^[0-9a-fA-F]+$/.test(t))return null;const e=t.replace(/^0+/,"");return e.length>8?null:e.length===0?0:parseInt(e,16)|0}class ki{constructor(e){this.s=e}pos=0;fail(e){return new wa(`${e} at ${this.start()+1}`)}start(){let e=this.pos;for(;e<this.s.length&&Es(this.s[e]);)e++;return e}peek(){const e=this.start();if(e>=this.s.length)return"";const r=this.s[e];if(Ps(r)){let n=e;for(;n<this.s.length&&Ps(this.s[n]);)n++;return this.s.substring(e,n)}if(e+1<this.s.length){const n=this.s.substring(e,e+2);if(yi.has(n))return n}return r}accept(e){return this.peek()!==e?!1:(this.pos=this.start()+e.length,!0)}expect(e){if(!this.accept(e))throw this.fail(this.peek()===""?`'${e}' missing`:`'${e}' expected`)}conditional(){const e=this.binary(0);if(!this.accept("?"))return e;const r=this.conditional();return this.expect(":"),yn("Cond",e,r,this.conditional())}binary(e){if(e===Ds.length)return this.unary();let r=this.binary(e+1);for(;;){const n=this.peek();if(!Ds[e].includes(n))break;this.accept(n),r=yn(_i[n],r,this.binary(e+1))}return r}unary(){return this.accept("-")?yn("Neg",this.unary()):this.accept("~")?yn("Not",this.unary()):this.accept("!")?yn("LogNot",this.unary()):this.accept("+")?this.unary():this.primary()}primary(){const e=this.peek();if(e==="")throw this.fail("formula incomplete");if(this.accept("(")){const r=this.conditional();return this.expect(")"),r}if(e==="t")return this.accept(e),{op:"T",value:0};if(bi(e[0])){let r;if(e.substring(0,2).toLowerCase()!=="0x"?r=Ai(e):r=e.length>2?Ei(e.substring(2)):null,r===null)throw this.fail(`bad number '${e}'`);if(r>65535)throw this.fail(`number '${e}' too big (max. 65535)`);return this.accept(e),{op:"Const",value:r&65535}}throw this.fail(wi(e[0])?`unknown name '${e}' (only t)`:`unexpected '${e}'`)}}function yn(t,e,r,n){const a={op:t,value:0,a:e,...r?{b:r}:{},...n?{c:n}:{}};return e.op==="Const"&&(!r||r.op==="Const")&&(!n||n.op==="Const")?{op:"Const",value:Xt(a,0)}:a}function Tn(t){const e=t??"";if([...e].every(n=>n.length===1&&Es(n)))return{ok:!1,error:"empty formula"};if(e.length>rr)return{ok:!1,error:`longer than ${rr} characters`};const r=new ki(e);try{const n=r.conditional();if(r.peek()!=="")throw r.fail(`unexpected '${r.peek()}'`);return{ok:!0,node:n}}catch(n){if(n instanceof wa)return{ok:!1,error:n.message};throw n}}function ba(t){const e=Tn(t);return e.ok?null:e.error}function ya(t,e){switch(t){case"Neg":return-e&65535;case"Not":return~e&65535;default:return e===0?1:0}}function _a(t,e,r){switch(t){case"Mul":return e*r&65535;case"Div":return r!==0?Math.floor(e/r):0;case"Mod":return r!==0?e%r:0;case"Add":return e+r&65535;case"Sub":return e-r&65535;case"Shl":return(r&63)<16?e<<(r&63)&65535:0;case"Shr":return(r&63)<16?e>>(r&63):0;case"Lt":return e<r?1:0;case"Le":return e<=r?1:0;case"Gt":return e>r?1:0;case"Ge":return e>=r?1:0;case"Eq":return e===r?1:0;case"Ne":return e!==r?1:0;case"And":return e&r;case"Xor":return e^r;case"Or":return e|r;case"LogAnd":return e!==0&&r!==0?1:0;default:return e!==0||r!==0?1:0}}function Xt(t,e){switch(t.op){case"Const":return t.value;case"T":return e&65535;case"Neg":case"Not":case"LogNot":return ya(t.op,Xt(t.a,e));case"Cond":return Xt(t.a,e)===0?Xt(t.c,e):Xt(t.b,e);default:return _a(t.op,Xt(t.a,e),Xt(t.b,e))}}function jt(t){switch(t.op){case"Const":{const e=t.value;return()=>e}case"T":return e=>e&65535;case"Neg":case"Not":case"LogNot":{const e=t.op,r=jt(t.a);return n=>ya(e,r(n))}case"Cond":{const e=jt(t.a),r=jt(t.b),n=jt(t.c);return a=>e(a)===0?n(a):r(a)}default:{const e=t.op,r=jt(t.a),n=jt(t.b);return a=>_a(e,r(a),n(a))}}}function Si(t,e){return((t&255)-128<<8<<16>>16)*(e&255)>>7<<16>>16}function Aa(t){let e="";for(const r of t??"")r.length===1&&Es(r)||(e+=r);return e}const xi=[{value:0,label:"LP"},{value:1,label:"HP"},{value:2,label:"BP"},{value:3,label:"Notch"}],Li=[{value:0,label:"LP"},{value:1,label:"HP"}],Ri=[{value:0,label:"fwd"},{value:1,label:"rev"}],ks=[{code:1,name:"vol",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!0}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:255,label:"gain"}}]},{code:2,name:"osc_saw",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:3,name:"osc_tri",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:4,name:"osc_sine",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:5,name:"osc_pulse",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}},{field:"widthVal",selector:"width",type:{kind:"var-or-const",min:0,max:127,label:"duty"}}]},{code:6,name:"osc_noise",category:"osc",params:[{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:7,name:"enva",category:"env",params:[{field:"val1Value",type:{kind:"const-int",min:0,max:127,label:"attack"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:8,name:"envd",category:"env",params:[{field:"val1Value",type:{kind:"const-int",min:0,max:127,label:"decay"}},{field:"val2Value",type:{kind:"const-int",min:0,max:127,label:"sustain"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:9,name:"add",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2"}}]},{code:10,name:"mul",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!0}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2",display:"fractional"}}]},{code:11,name:"dly_cyc",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:12,name:"cmb_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:13,name:"reverb",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:14,name:"ctrl",category:"ctrl",description:"Scales an audio signal (-32768..32767) down to a 0..127 control range — useful for feeding an oscillator output into a filter cutoff or similar param input.",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}}]},{code:15,name:"sv_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"reso"}},{field:"gain",type:{kind:"enum",options:xi,label:"mode"}}]},{code:16,name:"distortion",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"gain"}}]},{code:17,name:"clone",category:"cross",crossInstrument:!0,params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:-32768,max:32767,label:"transpose"}},{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"gainVal",type:{kind:"enum",options:Ri,label:"dir"}},{field:"val2Value",type:{kind:"const-int",min:0,max:32767,label:"offset"}}]},{code:18,name:"chordgen",category:"cross",crossInstrument:!0,params:[{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"freq",type:{kind:"const-int",min:0,max:12,label:"note1"}},{field:"width",type:{kind:"const-int",min:0,max:12,label:"note2"}},{field:"val1",type:{kind:"const-int",min:0,max:12,label:"note3"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"shift"}}]},{code:19,name:"sample_hold",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"step"}}]},{code:20,name:"imported",category:"cross",description:"Plays one of the patch's 12 imported samples (fill them from SAMPLES in the top menu).",params:[{field:"gain",type:{kind:"sample-ref",label:"sample"}}]},{code:21,name:"onepole_flt",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"gain",type:{kind:"enum",options:Li,label:"mode"}}]},{code:22,name:"loop_gen",category:"cross",postRender:!0,params:[]},{code:23,name:"adsr",category:"env",params:[{field:"val2Value",type:{kind:"const-int",min:0,max:255,label:"attack"}},{field:"val1Value",type:{kind:"const-int",min:0,max:255,label:"decay"}},{field:"widthVal",type:{kind:"const-int",min:0,max:127,label:"sustain"}},{field:"freqVal",type:{kind:"const-int",min:0,max:255,label:"release"}},{field:"gainVal",type:{kind:"const-int",min:0,max:128,label:"gain"}}]},{code:24,name:"vocoder",category:"cross",description:"Vocoder — modulator × carrier. NOT IMPLEMENTED in funklang (no codegen case in synthnodes.h either). Not planned.",unsupported:!0,params:[{field:"val1",type:{kind:"var-source",label:"mod",allowNone:!1}},{field:"val2",type:{kind:"var-source",label:"carrier",allowNone:!1}}]},{code:25,name:"samplemixer",category:"cross",notInPicker:!0,description:"Sample Mixer (AmigaKlang V1.5) — mixes a pattern of the sequencer into this sample: 4 tracks, each note plays an instrument once (pitch relative to C-3, volume 00-40). Only instruments before this one can be used. funklang plays the patterns of a loaded patch but has no pattern editor.",params:[{field:"gainVal",type:{kind:"pattern-info",label:"pattern"}}]},{code:26,name:"bytebeat",category:"osc",description:"Bytebeat (AmigaKlang V1.5) — experimental: a formula over the sample number t makes the sound, e.g. t*(t>>5|t>>8). The low byte of the result is the sample. Integers of 16 bit without sign (0-65535, overflow wraps).",params:[{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]}],_r=new Map;for(const t of ks)_r.set(t.code,t);function Bt(t){return _r.get(t)}function Ea(t){return _r.get(t)?.crossInstrument===!0}function et(t){return _r.get(t)?.postRender===!0}const Ii={1:{gainVal:128},2:{freqVal:50,gainVal:64},3:{freqVal:50,gainVal:64},4:{freqVal:50,gainVal:64},5:{freqVal:50,gainVal:64,widthVal:63},6:{gainVal:64},7:{val1Value:16,gainVal:64},8:{val1Value:16,val2Value:64,gainVal:64},9:{val1:1,val2Value:0},11:{gainVal:128},12:{gainVal:64},13:{val2Value:64,gainVal:64},15:{freqVal:16,val2Value:16},16:{gainVal:64},19:{gainVal:8},26:{gainVal:128,formula:Ln[0]}};function ka(t,e){const r=Ii[e];return r?{...t,...r}:t}function Sa(t,e){const r=Bt(e),n=["freq","freqVal","gain","gainVal","width","widthVal","val1","val1Value","val2","val2Value"],a=new Set;if(r)for(const l of r.params)a.add(l.field),l.selector&&a.add(l.selector);const o={...t,fn:e};for(const l of n)a.has(l)||(o[l]=0);return e===26?t.fn!==26&&(o.gain=0,o.gainVal=128,o.formula=Ln[0]):delete o.formula,o}function Ni(t,e,r){return e===r?t:t===e?r:e<t&&t<=r?t-1:r<=t&&t<e?t+1:t}class $i{constructor(e){this.patch=e}events=new ci;setSlotParam(e,r,n,a){const o=this.instr(e),l=o.slots[r];if(!l)throw new RangeError(`slot index out of range: ${r}`);a===void 0?delete l[n]:l[n]=a,n==="fn"&&a===22&&this.defaultLoop(o),n==="fn"||n==="outVar"?this.events.emit({instrIdx:e,kind:"structure"}):this.events.emit({instrIdx:e,kind:"param",coalesceKey:{instrIdx:e,slotIdx:r,field:String(n)}})}insertSlot(e,r,n){const a=this.instr(e);if(a.slots.length>=Ee)throw new RangeError(`cannot insert: instrument already has ${Ee} slots`);const o=Math.max(0,Math.min(r,a.slots.length));a.slots.splice(o,0,n),n.fn===22&&this.defaultLoop(a),this.events.emit({instrIdx:e,kind:"structure"})}defaultLoop(e){const r=Math.max(0,e.sampleLength>>1)&-2;e.loopOffset=r,e.loopLength=Math.max(0,e.sampleLength-r)}removeSlot(e,r){const n=this.instr(e);r<0||r>=n.slots.length||(n.slots.splice(r,1),this.events.emit({instrIdx:e,kind:"structure"}))}moveSlot(e,r,n){const a=this.instr(e);if(r<0||r>=a.slots.length)return;const[o]=a.slots.splice(r,1);if(!o)return;const l=Math.max(0,Math.min(n,a.slots.length));a.slots.splice(l,0,o),this.events.emit({instrIdx:e,kind:"structure"})}setInstrumentField(e,r,n){const a=this.instr(e);if(r==="sampleLength"&&typeof n=="number"){const l=n|0;n=Math.max(0,l-(l&1))}const o=a.sampleLength;if(a[r]=n,r==="sampleLength"){const l=a.sampleLength;o>0&&l>0&&a.loopOffset>0&&o!==l&&(a.loopOffset=Math.round(a.loopOffset*l/o));const d=yr(a.sampleLength,a.loopOffset);d!==a.loopOffset&&(a.loopOffset=d);const h=Math.max(0,a.sampleLength-a.loopOffset);h!==a.loopLength&&(a.loopLength=h)}this.events.emit({instrIdx:e,kind:"meta",coalesceKey:{instrIdx:e,slotIdx:-1,field:String(r)}})}moveInstrument(e,r){const n=this.patch.instruments.length;if(e<0||e>=n||r<0||r>=n||e===r)return;const a=this.patch.instruments.slice(),[o]=this.patch.instruments.splice(e,1);if(!o)return;this.patch.instruments.splice(r,0,o);const l=new Map;for(let d=0;d<n;d++)l.set(d,this.patch.instruments.indexOf(a[d]));for(let d=0;d<n;d++){const h=this.patch.instruments[d];for(const m of h.slots){if(!Ea(m.fn))continue;const u=l.get(m.gain)??m.gain;m.gain=u<d?u:0}}for(const d of this.patch.patterns??[])for(const h of d.rows)for(const m of h)m.instrument>0&&m.instrument<=n&&(m.instrument=(l.get(m.instrument-1)??m.instrument-1)+1);this.events.emit({instrIdx:r,kind:"structure"})}setImport(e,r){const n=this.importSlot(e);n.name=this.uniqueImportName(e,r.name),n.data=r.data,n.adpcm=r.adpcm,this.events.emit({instrIdx:-1,kind:"structure"})}editImport(e,r,n){const a=this.importSlot(e);r.data&&(a.data=r.data),r.name!==void 0&&(a.name=this.uniqueImportName(e,r.name)),this.events.emit({instrIdx:-1,kind:"meta",coalesceKey:{instrIdx:-1,slotIdx:e,field:`import.${n}`}})}swapImports(e,r){if(e===r)return;const n=this.importSlot(e),a=this.importSlot(r),o=(d,h,m)=>d.name===xn(h)?{...d,name:xn(m)}:d,l=this.patch.importedSamples;l[e]=o(a,r,e),l[r]=o(n,e,r);for(const d of[e,r])l[d].name=this.uniqueImportName(d,l[d].name);for(const d of this.patch.instruments)for(const h of d.slots)h.fn===20&&(h.gain===e?h.gain=r:h.gain===r&&(h.gain=e));this.events.emit({instrIdx:-1,kind:"structure"})}uniqueImportName(e,r){const n=r.trim()||xn(e),a=l=>this.patch.importedSamples.some((d,h)=>h!==e&&d.name===l);let o=n;for(let l=2;a(o);l++)o=`${n} ${l}`;return o}setImportAdpcm(e,r){this.importSlot(e).adpcm=r,this.events.emit({instrIdx:-1,kind:"structure"})}clearImport(e){this.importSlot(e),this.patch.importedSamples[e]=va(e),this.events.emit({instrIdx:-1,kind:"structure"})}importSlot(e){const r=this.patch.importedSamples[e];if(!r)throw new RangeError(`import slot out of range: ${e}`);return r}instr(e){if(e<0||e>=Ft)throw new RangeError(`instrument index out of range: ${e}`);const r=this.patch.instruments[e];if(!r)throw new RangeError(`instrument missing at index: ${e}`);return r}}const Ci=600;function Ti(t,e){return t.instrIdx===e.instrIdx&&t.slotIdx===e.slotIdx&&t.field===e.field}class Oi{constructor(e,r={}){this.model=e,this.coalesceWindowMs=r.coalesceWindowMs??Ci,this.now=r.now??(()=>Date.now()),this.baseline=structuredClone(e.patch),e.events.on(n=>this.onEvent(n))}past=[];future=[];baseline;lastKey=null;lastEventAt=0;restoring=!1;coalesceWindowMs;now;listeners=new Set;on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}notify(){for(const e of[...this.listeners])e()}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}onEvent(e){if(this.restoring)return;const r=e,n=this.now(),a=r.kind==="param"||r.kind==="meta",o=a?r.coalesceKey??null:null;let l=!0;a&&o&&this.lastKey&&Ti(o,this.lastKey)&&n-this.lastEventAt<=this.coalesceWindowMs&&(l=!1),l?(this.past.push(this.baseline),this.baseline=structuredClone(this.model.patch),this.future=[],this.lastKey=o):this.baseline=structuredClone(this.model.patch),this.lastEventAt=n}sealCoalesce(){this.lastKey=null}undo(){if(!this.canUndo())return;const e=this.past.pop();this.future.push(structuredClone(this.model.patch)),this.restore(e),this.lastKey=null}redo(){if(!this.canRedo())return;const e=this.future.pop();this.past.push(structuredClone(this.model.patch)),this.restore(e),this.lastKey=null}restore(e){this.restoring=!0;try{this.model.patch=structuredClone(e),this.baseline=structuredClone(e),this.model.events.emit({instrIdx:-1,kind:"reset"})}finally{this.restoring=!1}this.notify()}}const Mi=new TextEncoder,Pi=new TextDecoder("utf-8",{fatal:!0});class xa{bytes;off;view;constructor(e){this.bytes=e,this.off=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength)}get length(){return this.bytes.length}get eof(){return this.off>=this.bytes.length}need(e){if(this.off+e>this.bytes.length)throw new RangeError(`unexpected EOF: needed ${e} bytes at offset ${this.off} (have ${this.bytes.length-this.off})`);const r=this.off;return this.off+=e,r}u8(){const e=this.need(1);return this.view.getUint8(e)}i8(){const e=this.need(1);return this.view.getInt8(e)}i16(){const e=this.need(2);return this.view.getInt16(e,!0)}u16(){const e=this.need(2);return this.view.getUint16(e,!0)}i32(){const e=this.need(4);return this.view.getInt32(e,!0)}u32(){const e=this.need(4);return this.view.getUint32(e,!0)}bytes_(e){const r=this.need(e);return this.bytes.slice(r,r+e)}cstr(){let e=0,r=0;for(;;){const a=this.u8();if(e|=(a&127)<<r,!(a&128))break;if(r+=7,r>35)throw new RangeError(`malformed 7-bit length prefix at offset ${this.off}`)}const n=this.need(e);return Pi.decode(this.bytes.subarray(n,n+e))}}class La{chunks=[];len=0;get length(){return this.len}push(e){this.chunks.push(e),this.len+=e.length}u8(e){const r=new Uint8Array(1);r[0]=e&255,this.push(r)}i8(e){const r=new Uint8Array(1);new DataView(r.buffer).setInt8(0,e),this.push(r)}i16(e){const r=new Uint8Array(2);new DataView(r.buffer).setInt16(0,e,!0),this.push(r)}u16(e){const r=new Uint8Array(2);new DataView(r.buffer).setUint16(0,e,!0),this.push(r)}i32(e){const r=new Uint8Array(4);new DataView(r.buffer).setInt32(0,e,!0),this.push(r)}u32(e){const r=new Uint8Array(4);new DataView(r.buffer).setUint32(0,e,!0),this.push(r)}bytes_(e){this.push(new Uint8Array(e))}cstr(e){const r=Mi.encode(e);let n=r.length;const a=[];for(;n>=128;)a.push(n&127|128),n>>>=7;a.push(n&127),this.push(new Uint8Array(a)),this.push(new Uint8Array(r))}toUint8(){const e=new Uint8Array(this.len);let r=0;for(const n of this.chunks)e.set(n,r),r+=n.length;return e}}function un(t){const e=[];for(let n=0;n<Ee;n++)e.push(Cn());const r=t.slots.findIndex(n=>et(n.fn));for(let n=0;n<Math.min(Ee,t.slots.length);n++)n!==r&&(r>=0&&n===15||(e[n]=t.slots[n]));return r>=0&&(e[15]=t.slots[r]),e}function Ra(t,e){for(let n=0;n<e.length;n++)n!==15&&et(e[n].fn)&&(e[n]=Cn());const r=dn(t.sampleLength,t.loopOffset);t.loopOffset=r.off,t.loopLength=r.len}function Ss(t){return t.slots.some(e=>e.fn!==0)}function Ur(t){const e=t.instruments.findIndex(Ss);return e<0?0:e}function Di(t){return!t.instruments.some(Ss)}function Vi(t,e){const r=t.instruments[e];return!r||!Ss(r)}function Wi(t){return t.speed===ha&&t.rows.every(e=>e.every(r=>r.note===0&&r.instrument===0&&r.volume===0))}function Fi(t){return t.patterns.some(e=>!Wi(e))}function on(t,e){const r=t.importedSamples[e];return!!r&&r.adpcm&&r.data.length>0}function Ia(t){for(let e=0;e<Oe;e++){if(on(t,e))return!0;const r=t.importedSamples[e];if(e>=Nn&&r&&(r.data.length>0||r.name!==xn(e)))return!0}return!1}function Na(t){return un(t).slice(0,16).some(e=>e.fn===26)}const Pt=32767,sr=65535;function $a(t,e){const r=t.importedSamples[e]?.data.length??0;return on(t,e)?Math.trunc((r+1)/2):r}function Jt(t){let e=0;for(let r=0;r<Oe;r++)e+=$a(t,r);return e}function Ar(t){return un(t)[15]?.fn===22}const Er=t=>!!t&&t.sampleLength>2;function Ki(t){let e=0;for(let r=0;r<31;r++)Er(t.instruments[r])&&(e=r);return e+1}const Ca=1364413249,Ta=1296649025,xs=1111640897,Oa=1481919297,On=1,Ma=16;function kr(t,e){const r=t.i32();if(r>On)throw new Error(`This patch needs a newer AmigaKlang (${e} format ${r})`)}function Pa(t,e){t.cstr(e.name),t.i32(e.data.length),e.data.length>0&&t.bytes_(new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength))}function Da(t,e){e.name=t.cstr();const r=t.bytes_(t.i32());e.data=new Int8Array(r.buffer,r.byteOffset,r.byteLength)}function Bi(t,e){t.i32(Ca),t.i32(On);for(const r of e.patterns){t.u8(r.speed);for(let n=0;n<$n;n++)for(let a=0;a<wr;a++){const o=r.rows[n][a];t.u8(o.note),t.u8(o.instrument),t.u8(o.volume)}}}function qi(t,e){kr(t,"pattern");for(const r of e.patterns){r.speed=Math.min(Math.max(t.u8(),1),ui);for(let n=0;n<$n;n++)for(let a=0;a<wr;a++){const o=t.u8(),l=t.u8(),d=t.u8();r.rows[n][a]={note:o<=36?o:0,instrument:l<=31?l:0,volume:Math.min(d,64)}}}}function zi(t,e){t.i32(Ta),t.i32(On);for(let r=0;r<Oe;r++)t.u8(e.importedSamples[r].adpcm?1:0);for(let r=Nn;r<Oe;r++)Pa(t,e.importedSamples[r])}function Ui(t,e){kr(t,"import");for(let r=0;r<Oe;r++)e.importedSamples[r].adpcm=t.u8()!==0;for(let r=Nn;r<Oe;r++)Da(t,e.importedSamples[r])}function Va(t,e){t.i32(xs),t.i32(On);const r=[];for(const[n,a]of e){const o=un(a);for(let l=0;l<Ma;l++){const d=o[l];d.fn===26&&r.push([n,l,d.formula??""])}}t.i32(r.length);for(const[n,a,o]of r)t.u8(n),t.u8(a),t.cstr(o)}function Wa(t,e,r=-1){kr(t,"formula");const n=t.i32();for(let a=0;a<n;a++){let o=t.u8();const l=t.u8(),d=t.cstr();r>=0&&(o=r),o<Ft&&l<Ma&&e(o,l,d)}}function Fa(t,e,r){const n=t[e];n&&(t[e]={...n,formula:r})}function Hi(t,e){t.i32(Oa),t.i32(On),t.cstr(e.exeText)}function Gi(t,e){kr(t,"text"),e.exeText=t.cstr()}function Xi(t,e){Fi(e)&&Bi(t,e),Ia(e)&&zi(t,e),e.instruments.some(Na)&&Va(t,e.instruments.map((r,n)=>[n,r])),e.exeText!==ga&&Hi(t,e)}function ji(t,e,r){for(;!t.eof;)switch(t.i32()){case Ca:qi(t,e);break;case Ta:Ui(t,e);break;case xs:Wa(t,(a,o,l)=>Fa(r[a],o,l));break;case Oa:Gi(t,e);break;default:throw new Error("Error, unknown data after the imported samples")}}function Yi(t,e){const r={outVar:t.i32(),fn:t.i32(),instance:t.u8(),freq:t.i16(),freqVal:t.i16(),gain:t.u8(),gainVal:t.u8(),width:t.u8(),widthVal:t.u8(),val1:t.i16(),val1Value:t.i16(),val2:t.i16(),val2Value:t.i16()};return e.loopOffset=t.i32(),e.loopLength=t.i32(),r}function Zi(t,e,r){t.i32(e.outVar),t.i32(e.fn),t.u8(e.instance),t.i16(e.freq),t.i16(e.freqVal),t.u8(e.gain),t.u8(e.gainVal),t.u8(e.width),t.u8(e.widthVal),t.i16(e.val1),t.i16(e.val1Value),t.i16(e.val2),t.i16(e.val2Value),t.i32(r.loopOffset),t.i32(r.loopLength)}function Ji(t){return t.outVar===0&&t.fn===0&&t.instance===0&&t.freq===0&&t.freqVal===0&&t.gain===0&&t.gainVal===0&&t.width===0&&t.widthVal===0&&t.val1===0&&t.val1Value===0&&t.val2===0&&t.val2Value===0}function Qi(t){const e=br(t.cstr());e.sampleLength=t.i32();const r=[];for(let n=0;n<Ee;n++)r.push(Yi(t,e));return Ra(e,r),{ins:e,raw:r}}function Ka(t){let e=t.length;for(;e>0&&Ji(t[e-1]);)e--;return t.slice(0,e)}function el(t,e){t.cstr(e.name),t.i32(e.sampleLength);const r=un(e);for(const n of r)Zi(t,n,e)}function Ba(t){const e=new xa(t),r=e.i32();if(r!==nr)throw new Error(`bad magic: got 0x${(r>>>0).toString(16)} expected 0x${nr.toString(16)} (.akp)`);const n=fs(),a=[];for(let o=0;o<Ft;o++){const l=Qi(e);n.instruments[o]=l.ins,a.push(l.raw)}if(!e.eof)for(let o=0;o<Nn;o++)Da(e,n.importedSamples[o]);ji(e,n,a);for(let o=0;o<Ft;o++)n.instruments[o].slots=Ka(a[o]);return n}function ar(t){const e=new La;if(e.i32(nr),t.instruments.length!==Ft)throw new Error(`expected ${Ft} instruments, got ${t.instruments.length}`);for(const r of t.instruments)el(e,r);if(t.importedSamples.length!==Oe)throw new Error(`expected ${Oe} imported samples, got ${t.importedSamples.length}`);for(let r=0;r<Nn;r++)Pa(e,t.importedSamples[r]);return Xi(e,t),e.toUint8()}const or=8+Ee*33;function tl(t,e){const r={outVar:t.i32(),fn:t.i32(),instance:t.u8(),freq:t.i16(),freqVal:t.i16(),gain:t.u8(),gainVal:t.u8(),width:t.u8(),widthVal:t.u8(),val1:t.i16(),val1Value:t.i16(),val2:t.i16(),val2Value:t.i16()};return e.loopOffset=t.i32(),e.loopLength=t.i32(),r}function nl(t,e,r){t.i32(e.outVar),t.i32(e.fn),t.u8(e.instance),t.i16(e.freq),t.i16(e.freqVal),t.u8(e.gain),t.u8(e.gainVal),t.u8(e.width),t.u8(e.widthVal),t.i16(e.val1),t.i16(e.val1Value),t.i16(e.val2),t.i16(e.val2Value),t.i32(r.loopOffset),t.i32(r.loopLength)}function rl(t){if(t.length<or)throw new Error(`Error, wrong file or corrupted (.aki is ${t.length} bytes, needs at least ${or})`);const e=new xa(t),r=e.i32();if(r!==us)throw new Error(`bad magic: got 0x${(r>>>0).toString(16)} expected 0x${us.toString(16)} (.aki)`);const n=br("");n.sampleLength=e.i32();const a=[];for(let o=0;o<Ee;o++)a.push(tl(e,n));if(!e.eof){if(e.i32()!==xs)throw new Error("Error, wrong file or corrupted (unknown data after the .aki body)");Wa(e,(o,l,d)=>Fa(a,l,d),0)}return Ra(n,a),n.slots=Ka(a),n}function sl(t,e=0){const r=new La;r.i32(us),r.i32(t.sampleLength);for(const n of un(t))nl(r,n,t);if(r.length!==or)throw new Error(`serializeAki produced ${r.length} bytes, expected ${or}`);return Na(t)&&Va(r,[[e,t]]),r.toUint8()}function ht(t){return t=t|0,t>32767?32767:t<-32768?-32768:t}function oe(t){return t<<16>>16}function qa(t){return t<0?oe(-t):t}function dt(t,e){return Math.imul(oe(t),oe(e&255))>>7}function Et(t,e,r){return t>0&&t<=4?r[t]:oe(e)}function ot(t,e,r){return t>0&&t<=4?r[t]&255:e&255}function kt(t,e){return e>=0&&e<=4?t[e]:0}const al=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=ot(n.gain,n.gainVal,r);return dt(o,l)},ol=(t,e,r,n,a)=>{const o=Et(n.freq,n.freqVal,r),l=ot(n.gain,n.gainVal,r),d=oe(t.counter_saw[e]+o);return t.counter_saw[e]=d,dt(d,l)},il=(t,e,r,n,a)=>{const o=Et(n.freq,n.freqVal,r),l=ot(n.gain,n.gainVal,r),d=oe(t.counter_tri[e]+o);t.counter_tri[e]=d;let h=d;return h<0&&(h=oe(65535-h)),h=oe(h-16384),h=oe(h<<1),dt(h,l)},ll=(t,e,r,n,a)=>{const o=Et(n.freq,n.freqVal,r),l=ot(n.gain,n.gainVal,r),d=oe(t.counter_sine[e]+o);t.counter_sine[e]=d;let h=oe(d-16384),u=Math.imul(h,32767-qa(h))>>16;return u=oe(u<<3),dt(u,l)},cl=(t,e,r,n,a)=>{const o=Et(n.freq,n.freqVal,r),l=ot(n.gain,n.gainVal,r),d=ot(n.width,n.widthVal,r),h=oe(t.counter_pulse[e]+o);t.counter_pulse[e]=h;const m=d-63<<9,u=h<m?-32768:32767;return dt(u,l)},dl=(t,e,r,n,a)=>{const o=ot(n.gain,n.gainVal,r);t.noise_x1=t.noise_x1^t.noise_x2|0,t.noise_x3=t.noise_x3+t.noise_x2|0,t.noise_x2=t.noise_x2+t.noise_x1|0;const l=oe(t.noise_x3);return dt(l,o)},za=new Int16Array([32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16,16]),ul=(t,e,r,n,a)=>{const o=n.val1Value,l=oe(o)<<24>>24,d=l<0?0:l>127?127:l,h=za[d],m=ot(n.gain,n.gainVal,r);let u=Math.imul(a,h)>>8;return u>32767&&(u=32767),dt(u,m)},fl=(t,e,r,n,a)=>{const o=n.val1Value,l=oe(o)<<24>>24,d=l<0?0:l>127?127:l,h=za[d],m=n.val2Value,u=oe(m)<<24>>24,v=oe(u<<8),y=ot(n.gain,n.gainVal,r);let A=32767-(Math.imul(a,h)>>8);return A<=v&&(A=v),dt(A,y)},ml=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=Et(n.val2,n.val2Value,r);return ht(o+l)},pl=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=Et(n.val2,n.val2Value,r);return Math.imul(oe(o),oe(l))>>15},hl=(t,e,r,n,a)=>{const o=kt(r,n.val1);let l=Et(n.freq,n.freqVal,r);l>2047&&(l=2047);const d=n.val2>0&&n.val2<=4?r[n.val2]&255:n.val2Value&255,h=ot(n.gain,n.gainVal,r),m=e,u=m*2048,v=t.cmb_flt_n_i[m],y=u+v,A=t.buffern[y],E=oe(dt(A,d)),S=ht(o+E);t.buffern[y]=S;const I=S;let $=oe(v+1);return $>=l&&($=0),t.cmb_flt_n_i[m]=$,dt(I,h)},gl=(t,e,r,n,a)=>{const d=(kt(r,n.val1)>>9)+64<<24>>24;return oe(d)},vl=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=Et(n.freq,n.freqVal,r),d=n.val2>0&&n.val2<=4?r[n.val2]&255:n.val2Value&255,h=n.gain<<24>>24,m=e<<2;let u=t.filterBuffer[m+0],v=t.filterBuffer[m+1],y=t.filterBuffer[m+2];switch(u=ht(u+Math.imul(oe(y>>7),oe(l))),v=ht(o-u-Math.imul(oe(y>>7),oe(d))),y=ht(y+Math.imul(oe(v>>7),oe(l))),t.filterBuffer[m+0]=u,t.filterBuffer[m+1]=v,t.filterBuffer[m+2]=y,h){case 0:return u;case 1:return v;case 2:return y;case 3:return ht(v+y);default:return 0}},wl=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=ot(n.gain,n.gainVal,r);let d=ht(Math.imul(o,l)>>5);d=d>>1;const h=oe(d),m=qa(h);let v=Math.imul(h,32767-m)>>16;return v=oe(v<<3),v},bl=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=ot(n.gain,n.gainVal,r),d=oe(Math.imul(l,l)>>2);let h=t.counter_sh[e];return h===0&&(t.buffer_sh[e]=oe(o)),h===d&&(h=-1),t.counter_sh[e]=oe(h+1),t.buffer_sh[e]},yl=(t,e,r,n,a)=>{const o=kt(r,n.val1),d=(n.freq>0&&n.freq<=4?r[n.freq]:n.freqVal)&255,h=n.gain<<24>>24,m=e<<2;let u=t.filterBuffer[m+3];const v=Math.imul(u>>7,d),y=Math.imul(o>>7,d);switch(u=ht(u-v+y),t.filterBuffer[m+3]=u,h){case 0:return u;case 1:return ht(o-u);default:return 0}};function Hr(t,e){return Math.trunc(t/e)|0}const _l=(t,e,r,n,a)=>{const o=(n.val2Value<<8)+1,l=(n.val1Value<<8)+1,d=(n.freqVal<<8)+1,h=t.sampleLength-o-l-d,m=n.gainVal&255,u=oe(n.widthVal<<8),v=Math.imul(32767,m)<<1|0,y=Math.imul(u,m)<<1|0,A=o!==0?Hr(v,o):0,E=l!==0?Hr(v-y,l):0,S=d!==0?Hr(y,d):0;let I=t.ADSR_Value[e];switch(t.ADSR_Mode[e]){case 0:I=I+A|0,I>=v&&(I=v,t.ADSR_Mode[e]=1);break;case 1:I=I-E|0,I<=y&&(I=y,t.ADSR_Mode[e]=2);break;case 2:t.ADSR_SustainCounter[e]=t.ADSR_SustainCounter[e]+1|0,t.ADSR_SustainCounter[e]>h&&(t.ADSR_Mode[e]=3);break;case 3:I=I-S|0,I<0&&(I=0);break}return t.ADSR_Value[e]=I,I>>8},Al=(t,e,r,n,a)=>{const o=kt(r,n.val1);let l=Et(n.freq,n.freqVal,r);l>2047&&(l=2047);const d=ot(n.gain,n.gainVal,r),h=e,m=h*2048,u=t.dly_cyc_i[h];t.buffercyc[m+u]=oe(dt(o,d));let v=oe(u+1);return v>=l&&(v=0),t.dly_cyc_i[h]=v,t.buffercyc[m+v]},ms=144,ps=16,El=[557,593,641,677,709,743,787,809],Ua=t=>16+t*8;function kl(t,e){if(t===12)return[e];if(t===13){const r=Ua(e);return[r,r+1,r+2,r+3,r+4,r+5,r+6,r+7]}return[]}function Sl(){return{counter_saw:new Int16Array(Ee),counter_tri:new Int16Array(Ee),counter_sine:new Int16Array(Ee),counter_pulse:new Int16Array(Ee),counter_sh:new Int16Array(Ee),buffer_sh:new Int16Array(Ee),noise_x1:1732584193,noise_x2:-271733879,noise_x3:0,ADSR_Mode:new Int16Array(Ee),ADSR_Value:new Int32Array(Ee),ADSR_SustainCounter:new Int32Array(Ee),filterBuffer:new Int16Array(Ee*4),buffern:new Int16Array(ms*2048),buffercyc:new Int16Array(ps*2048),cmb_flt_n_i:new Int16Array(ms),dly_cyc_i:new Int16Array(ps),sampleLength:0,cloneBuffers:new Map,clonepos:new Float64Array(Ee),patterns:[],instrIdx:0,mixSources:[],mixer:{src:new Int32Array(Ee*4).fill(-1),pos:new Float64Array(Ee*4),step:new Int32Array(Ee*4),vol:new Int32Array(Ee*4),last:new Int32Array(Ee*4)},bytebeat:[],importedSamples:[],cloneWide:new Map,mixSourcesWide:[]}}const xl=(t,e,r,n,a)=>{const o=kt(r,n.val1),l=n.val2>0&&n.val2<=4?r[n.val2]&255:n.val2Value&255,d=ot(n.gain,n.gainVal,r);let h=0;for(let m=0;m<8;m++){const u=Ua(e)+m,v=El[m],y=u*2048,A=t.cmb_flt_n_i[u],E=y+A,S=t.buffern[E],I=oe(dt(S,l)),$=ht(o+I);t.buffern[E]=$;let C=oe(A+1);C>=v&&(C=0),t.cmb_flt_n_i[u]=C,h=h+oe(dt($,d))|0}return ht(h)},Ll=[[1,271,8],[2,287,8],[3,304,8],[4,322,8],[5,342,8],[6,362,8],[7,383,8],[8,203,7],[9,215,7],[10,228,7],[11,483,8],[12,-1,0]];function Ha(t,e,r,n){const a=t.freq&255,o=t.width&255,l=t.val1&255,d=t.val2>0&&t.val2<=4?e[t.val2]&255:t.val2Value&255;let h=n(r);for(const[m,u,v]of Ll){if(a!==m&&o!==m&&l!==m)continue;const y=u===-1?r<<1:Math.imul(r,u)>>v;h=h+n(y+d)|0}return ht(h)}const Rl=(t,e,r,n,a)=>{const o=t.cloneBuffers.get(n.gain);if(!o)return 0;const l=o.length;return Ha(n,r,a,d=>d>=l||d<0?0:o[d]<<7)},Il=(t,e,r,n,a)=>{const o=t.cloneWide.get(n.gain);if(!o)return 0;const l=o.length;return Ha(n,r,a,d=>d>=l||d<0?0:o[d]>>1)},Ga=t=>65536+(t<0?t:2*t),Nl=(t,e,r,n,a)=>{const o=t.cloneBuffers.get(n.gain),l=o?o.length:0,d=Et(n.freq,n.freqVal,r),h=Math.floor(t.clonepos[e]/65536),m=n.val2Value&65535;if(!o||h+m>=l)return 0;let u;if(n.gainVal===0)u=o[h+m]<<8;else if(n.gainVal===1){const v=l-h-m;u=v<l?o[v]<<8:0}else u=n.outVar>=0&&n.outVar<=4?r[n.outVar]:0;return t.clonepos[e]=t.clonepos[e]+Ga(d),u},$l=(t,e,r,n,a)=>{const o=t.cloneWide.get(n.gain),l=o?o.length:0,d=Et(n.freq,n.freqVal,r),h=Math.floor(t.clonepos[e]/65536),m=n.val2Value&65535;if(!o||h+m>=l)return 0;let u;return n.gainVal===0?u=o[h+m]:n.gainVal===1?u=o[l-h-m-1]:u=n.outVar>=0&&n.outVar<=4?r[n.outVar]:0,t.clonepos[e]=t.clonepos[e]+Ga(d),u},Xa=(t,e,r,n,a)=>{const o=n.gain,l=t.importedSamples[o];if(!l)return 0;const d=l.data;return a<0||a>=d.length?0:oe(d[a]<<8)},Cl=(t,e,r,n,a)=>{const l=t.importedSamples[n.gain]?.wide;return l?a<0||a>=l.length?0:l[a]:Xa(t,e,r,n,a)},Tl=(t,e,r,n,a)=>{const o=t.bytebeat[e];if(!o)return 0;const l=n.gain>0?(r[n.gain]??0)&255:n.gainVal&255;return Si(o(a&65535),l)},Ol=[856,808,762,720,678,640,604,570,538,508,480,453];function ja(t){const e=t%12,r=Math.floor(t/12)+1;let n=Math.trunc(70937892e-1/Ol[e]*2);return r===1&&(n=Math.trunc(n/4)),r===2&&(n=Math.trunc(n/2)),n}const Ml=24,Ls=ja(Ml),Sr=t=>Math.trunc(Math.max(1,t)*Ls/50),Pl=t=>$n*Sr(t),Ya=t=>Math.trunc(65536*ja(t-1)/Ls);function Za(t,e){const r=[],n=[0,0,0,0];for(let a=0;a<$n;a++)for(let o=0;o<wr;o++){const l=t.rows[a][o];if(l.instrument!==0&&(n[o]=l.instrument),l.note!==0){const d=n[o]-1;r.push({row:a,track:o,source:d>=0&&d<e?d:-1,step:Ya(l.note),volume:l.volume})}}return r}function Dl(t){let e=0;for(const r of t.rows)for(const n of r)n.instrument>e&&(e=n.instrument);return e}const Qt=t=>t%16,Ja=t=>t>32767?32767:t<-32768?-32768:t;function Qa(t,e,r,n){const a=t.mixer,o=t.patterns[Qt(r)],l=e*4;if(!o)return;const d=Sr(o.speed),h=Math.floor(n/d);if(h<16&&n%d===0)for(let m=0;m<4;m++){const u=o.rows[h][m];if(u.instrument!==0&&(a.last[l+m]=u.instrument),u.note!==0){const v=a.last[l+m]-1;a.src[l+m]=v>=0&&v<t.instrIdx?v:-1,a.pos[l+m]=0,a.step[l+m]=Ya(u.note),a.vol[l+m]=u.volume}}}function eo(t,e,r,n){const a=t.mixer,o=e*4;let l=0;for(let d=0;d<4;d++){const h=a.src[o+d];if(h<0)continue;const m=Math.floor(a.pos[o+d]/65536),u=r[h];if(!u||m>=u.length){a.src[o+d]=-1;continue}l+=u[m]*a.vol[o+d]*n,a.pos[o+d]=a.pos[o+d]+a.step[o+d]}return l}const Vl=(t,e,r,n,a)=>(Qa(t,e,n.gainVal,a),Ja(eo(t,e,t.mixSources,4))),Wl=(t,e,r,n,a)=>(Qa(t,e,n.gainVal,a),Ja(eo(t,e,t.mixSourcesWide,1)>>6)),to={1:al,2:ol,3:il,4:ll,5:cl,6:dl,7:ul,8:fl,9:ml,10:pl,11:Al,12:hl,13:xl,14:gl,15:vl,16:wl,17:Nl,18:Rl,19:bl,20:Xa,21:yl,23:_l,24:()=>0,25:Vl,26:Tl},Fl={...to,17:$l,18:Il,20:Cl,25:Wl};function Kl(t,e,r){const n=r|0,a=Math.max(0,Math.min(n,e|0));if(a<=0)return;const o=(e|0)+n-a,l=8388352/a|0;let d=0,h=8388352;for(let m=0;m<a;m++){const u=o+m,v=u-n;if(u>=0&&u<t.length&&v>=0){const y=(Math.imul(t[u],h>>8<<16>>16)+Math.imul(t[v],d>>8<<16>>16))*2;t[u]=y>>16}d+=l,h-=l}}function Bl(t,e,r){const n=r|0,a=Math.max(0,Math.min(n,e|0));if(a<=0)return;const o=(e|0)+n-a,l=8388352/a|0;let d=0,h=8388352;for(let m=0;m<a;m++){const u=o+m,v=u-n;u>=0&&u<t.length&&v>=0&&(t[u]=Math.imul(t[u],h>>8<<16>>16)+Math.imul(t[v],d>>8<<16>>16)>>15),d+=l,h-=l}}function ql(t){for(const e of t)if(e.fn===22)return!0;return!1}const zl=[57,57,57,57,77,102,128,153],ir=127,Vs=24576,no=t=>Math.trunc((t+1)/2),Ul=Int32Array.from(zl),Yn=(t,e,r)=>{const n=(2*(r&7)+1)*e>>3,a=r&8?t-n:t+n;return a<-32768?-32768:a>32767?32767:a},hs=(t,e)=>{const r=t*Ul[e&7]>>6;return r<ir?ir:r>Vs?Vs:r};function Rs(t,e=t.length){const r=new Uint8Array(no(e)),n=new Int32Array(e);for(let h=0;h<e;h++)n[h]=(t[h]<<8)+128;const a=(h,m,u)=>{if(h>=e)return 0;const v=n[h];let y=1/0;for(let A=0;A<16;A++){const E=v-Yn(m,u,A),S=E*E;S<y&&(y=S)}return y},o=(h,m,u)=>{if(h>=e)return 0;const v=n[h];let y=1/0;for(let A=0;A<16;A++){const E=Yn(m,u,A),S=v-E;let I=S*S;I<y&&(I+=a(h+1,E,hs(u,A)),I<y&&(y=I))}return y};let l=0,d=ir;for(let h=0;h<e;h++){const m=n[h];let u=0,v=1/0,y=l,A=d;for(let E=0;E<16;E++){const S=Yn(l,d,E),I=hs(d,E),$=m-S;let C=$*$;C<v&&(C+=o(h+1,S,I),C<v&&(v=C,u=E,y=S,A=I))}l=y,d=A,r[h>>1]|=h&1?u:u<<4}return r}function ro(t,e,r){let n=0,a=ir;for(let o=0;o<e;o++){const l=t[o>>1]??0,d=o&1?l&15:l>>4;n=Yn(n,a,d),a=hs(a,d),r(o,n)}}function Hl(t,e){const r=new Int16Array(e);return ro(t,e,(n,a)=>{r[n]=a}),r}function Gl(t,e){const r=new Int8Array(e);return ro(t,e,(n,a)=>{r[n]=a>>8}),r}function Xl(t){return Gl(Rs(t),t.length)}const Ws=new WeakMap;function so(t){if(!t)return;if(!t.adpcm||t.data.length===0)return t.data;let e=Ws.get(t.data);return e||(e=Xl(t.data),Ws.set(t.data,e)),e}const Fs=new WeakMap;function jl(t){if(!t||!t.adpcm||t.data.length===0)return;let e=Fs.get(t.data);return e||(e=Hl(Rs(t.data),t.data.length),Fs.set(t.data,e)),e}const Gr=[1732584193,-271733879,0],ao=()=>({noise:[Gr[0],Gr[1],Gr[2]],dci:new Int16Array(ps),cfi:new Int16Array(ms)});function Yl(t){const e={noise:!1,dci:[],cfi:[]};return t.slots.forEach((r,n)=>{n>=16||(r.fn===6?e.noise=!0:r.fn===11?e.dci.push(n):(r.fn===12||r.fn===13)&&e.cfi.push(...kl(r.fn,n)))}),e}function oo(){return{entries:new Map}}let Zl=1;const Ks=new WeakMap,Xr=t=>{let e=Ks.get(t);return e===void 0&&(e=Zl++,Ks.set(t,e)),e};function Jl(t,e,r,n,a,o){const l=[],d=[],h=[];for(const u of r.slots){if(u.fn===25){const v=t.patterns[Qt(u.gainVal)];h.push(v??null);const y=new Set;for(const A of v?.rows??[])for(const E of A)E.instrument>0&&y.add(E.instrument-1);for(const A of[...y].sort((E,S)=>E-S)){if(A>=e)continue;const E=o[A];h.push(A,E?Xr(E):0,t.instruments[A]?.sampleLength??0)}}if(u.fn===17||u.fn===18){const v=u.gain,y=v<e?o[v]:null;l.push(v,y?Xr(y):0,t.instruments[v]?.sampleLength??0)}else if(u.fn===20){const v=t.importedSamples[u.gain],y=v?.data;d.push(u.gain,y?Xr(y):0,y?.length??0,v?.adpcm?1:0)}}const m=[n.noise?a.noise.join(","):"",n.dci.map(u=>a.dci[u]).join(","),n.cfi.map(u=>a.cfi[u]).join(",")].join("|");return JSON.stringify([r.sampleLength,r.loopOffset,r.loopLength,r.slots,l,d,h,m])}function io(t,e,r,n,a,o=!1){const l=Math.max(0,r.sampleLength),d=new Int16Array(l),h=r.slots.map(()=>new Int16Array(l)),m=Sl();m.sampleLength=r.sampleLength,m.importedSamples=t.importedSamples.map(C=>{const M=so(C);if(!M)return;const P=o?jl(C):void 0;return P?{data:M,wide:P}:{data:M}}),m.noise_x1=n.noise[0],m.noise_x2=n.noise[1],m.noise_x3=n.noise[2],m.dly_cyc_i=n.dci,m.cmb_flt_n_i=n.cfi;const u=new Int8Array(l);for(const C of r.slots){if(C.fn!==17&&C.fn!==18)continue;const M=C.gain;if(m.cloneBuffers.has(M))continue;if(M===e){m.cloneBuffers.set(M,u);continue}const P=M>=0&&M<e?a[M]:null;m.cloneBuffers.set(M,P?P.bytes:new Int8Array(Math.max(0,t.instruments[M]?.sampleLength??0)))}if(o)for(const C of r.slots){if(C.fn!==17&&C.fn!==18)continue;const M=C.gain;if(m.cloneWide.has(M))continue;if(M===e){m.cloneWide.set(M,d);continue}const P=M>=0&&M<e?a[M]:null;m.cloneWide.set(M,P?P.sample:new Int16Array(Math.max(0,t.instruments[M]?.sampleLength??0)))}r.slots.some(C=>C.fn===25)&&(m.patterns=t.patterns,m.instrIdx=e,m.mixSources=Array.from({length:e},(C,M)=>a[M]?.bytes??null),o&&(m.mixSourcesWide=Array.from({length:e},(C,M)=>a[M]?.sample??null))),m.bytebeat=r.slots.map(C=>{if(C.fn!==26)return null;const M=Tn(C.formula);return M.ok?jt(M.node):null});const v=new Int16Array(5),y=[],A=[],E=[],S=[],I=[];for(let C=0;C<r.slots.length&&C<16;C++){const M=r.slots[C];if(M.fn===0||M.fn===22)continue;const P=(o?Fl:to)[M.fn];P&&(y.push(P),A.push(M),E.push(C),S.push(M.outVar>=0&&M.outVar<=4?M.outVar:0),I.push(h[C]))}const $=y.length;for(let C=0;C<l;C++){for(let P=0;P<$;P++){const W=y[P](m,E[P],v,A[P],C)<<16>>16;v[S[P]]=W,I[P][C]=W}const M=v[1];d[C]=M,u[C]=M>>8}return n.noise[0]=m.noise_x1,n.noise[1]=m.noise_x2,n.noise[2]=m.noise_x3,ql(r.slots)&&(Kl(u,r.loopOffset,r.loopLength),o&&Bl(d,r.loopOffset,r.loopLength)),{sample:d,slotTaps:h,bytes:u}}function lo(t,e=30,r=oo()){const n=ao(),a=[],o=Math.min(e,t.instruments.length-1,30);for(let l=0;l<=o;l++){const d=t.instruments[l];if(!d||d.sampleLength<=0){a.push(null),r.entries.delete(l);continue}const h=Yl(d),m=Jl(t,l,d,h,n,a),u=r.entries.get(l);if(u&&u.key===m){u.outNoise&&(n.noise=[...u.outNoise]),h.dci.forEach((y,A)=>{n.dci[y]=u.outDci[A]}),h.cfi.forEach((y,A)=>{n.cfi[y]=u.outCfi[A]}),a.push(u.result);continue}const v=io(t,l,d,n,a);r.entries.set(l,{key:m,result:v,outNoise:h.noise?[...n.noise]:null,outDci:h.dci.map(y=>n.dci[y]),outCfi:h.cfi.map(y=>n.cfi[y])}),a.push(v)}return a}function co(t){const e=ao(),r=[];for(let n=0;n<31;n++){const a=t.instruments[n];r.push(!a||a.sampleLength<=0?null:io(t,n,a,e,r,!0))}return r.map(n=>n?.sample??new Int16Array(0))}const Ql={sample:new Int16Array(0),slotTaps:[],bytes:new Int8Array(0)};function ec(t,e,r){if(!t.instruments[e])throw new RangeError(`instrument ${e} does not exist`);return lo(t,e,r)[e]??Ql}function tc(){const t=window;return t.AudioContext??t.webkitAudioContext}function nc(){const t=navigator;try{t.audioSession&&(t.audioSession.type="playback")}catch{}}class rc{ctx;gain;currentSrc=void 0;playing=!1;onStateChange;setPlaying(e){this.playing!==e&&(this.playing=e,this.onStateChange?.(e))}ensure(){if(!this.ctx){const e=tc();if(!e)throw new Error("Web Audio API not available");nc(),this.ctx=new e,this.gain=this.ctx.createGain(),this.gain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMaster(e){this.gain&&(this.gain.gain.value=e)}isPlaying(){return this.playing}play(e,r){const n=this.ensure();this.stop();const a=n.createBuffer(1,e.length,r),o=new Float32Array(e.length);for(let d=0;d<e.length;d++)o[d]=e[d]/32768;a.copyToChannel(o,0);const l=n.createBufferSource();l.buffer=a,l.connect(this.gain),l.onended=()=>{this.currentSrc===l&&(this.currentSrc=void 0,this.setPlaying(!1))},l.start(),this.currentSrc=l,this.setPlaying(!0)}stop(){if(this.currentSrc){try{this.currentSrc.stop()}catch{}this.currentSrc=void 0}this.setPlaying(!1)}}function sc(t,e){if(Ea(e.fn))return[e.gain];if(e.fn===25){const r=new Set;for(const n of t.patterns?.[Qt(e.gainVal)]?.rows??[])for(const a of n)a.instrument>0&&r.add(a.instrument-1);return[...r]}return[]}function Bs(t){const e=new Map,r=new Map;for(let n=0;n<t.instruments.length;n++){const a=t.instruments[n];for(const o of a.slots)for(const l of sc(t,o)){if(l<0||l>=t.instruments.length||l===n)continue;let d=e.get(n);d||(d=new Set,e.set(n,d)),d.add(l);let h=r.get(l);h||(h=new Set,r.set(l,h)),h.add(n)}}return{sources:e,dependents:r}}function uo(t,e){return e>=0&&e<t}function ac(t,e){const r=new Set,n=[e];for(;n.length>0;){const a=n.pop(),o=t.dependents.get(a);if(o)for(const l of o)r.has(l)||(r.add(l),n.push(l))}return r}function jr(t){for(const e of t.instruments){if(e.sampleLength<0&&(e.sampleLength=0),e.sampleLength&1&&(e.sampleLength-=1),e.sampleLength<=0){e.loopOffset=0,e.loopLength=0;continue}e.loopOffset=yr(e.sampleLength,e.loopOffset),e.loopLength=As(e.sampleLength,e.loopOffset)}}const Yr=t=>t.toString(16).toUpperCase().padStart(2,"0");function Is(t,e,r){if(r.fn===25){const n=Qt(r.gainVal),a=t.patterns?.[n],o=a?Dl(a):0;if(o>e)return e!==0?`Pattern ${Yr(n)} uses instrument ${Yr(o)}, which is rendered after this one. Use instruments 01-${Yr(e)}.`:"The Sample Mixer can only mix instruments rendered before it: not available in instrument 1."}if(r.fn===26){const n=ba(r.formula);if(n!==null)return`Formula: ${n}.`}return null}function oc(t){const e=[];return t.instruments.forEach((r,n)=>{r.slots.forEach((a,o)=>{const l=Is(t,n,a);l!==null&&e.push(`Instrument ${String(n+1).padStart(2,"0")}, slot ${o+1}: ${l}`)})}),e}function ic(t,e){const r=t.instruments[e];if(!r)return!0;const n=new Set;for(const a of r.slots)a.fn!==0&&a.outVar>0&&n.add(a.outVar);for(const a of r.slots)if(a.fn!==0&&(!lc(a,e,n)||Is(t,e,a)!==null))return!1;return!0}function lc(t,e,r){const n=Bt(t.fn);if(!n)return!0;for(const a of n.params)switch(a.type.kind){case"var-source":{const o=t[a.field];if(o===0){if(a.type.allowNone===!1)return!1;break}if(!r.has(o))return!1;break}case"var-or-const":{if(!a.selector)break;const o=t[a.selector];if(o>0&&!r.has(o))return!1;break}case"instr-ref":{const o=t[a.field];if(!uo(e,o))return!1;break}}return!0}function cc(t,e,r,n){t.innerHTML="";let a=null;for(let o=0;o<e.instruments.length;o++){const l=e.instruments[o],d=l.slots.reduce((A,E)=>A+(E.fn!==0?1:0),0),h=d>0&&!ic(e,o),m=document.createElement("li"),u=o===r;m.className="instr-row"+(d===0?" empty":"")+(h?" invalid":"")+(u?" active":""),h&&(m.title="This instrument has unwired or invalid inputs — see red dropdowns inside.");const v=d>0&&n.onDelete?'<button class="instr-del" data-instr-del title="Reset this instrument">✕</button>':"";m.innerHTML=`<span class="num">${String(o+1).padStart(2,"0")}</span><span class="name">${l.name||"—"}</span>`+v,m.addEventListener("click",A=>{A.target.closest("[data-instr-del]")||n.onPick(o)});const y=m.querySelector("[data-instr-del]");y&&y.addEventListener("click",A=>{A.stopPropagation(),n.onDelete?.(o)}),n.onMove&&(d>0&&(m.draggable=!0,m.addEventListener("dragstart",A=>{A.dataTransfer?.setData("text/plain",String(o)),A.dataTransfer&&(A.dataTransfer.effectAllowed="move"),m.classList.add("dragging")}),m.addEventListener("dragend",()=>{m.classList.remove("dragging"),document.querySelectorAll(".instr-row.drop-above, .instr-row.drop-below").forEach(A=>A.classList.remove("drop-above","drop-below"))})),m.addEventListener("dragover",A=>{A.preventDefault(),A.dataTransfer&&(A.dataTransfer.dropEffect="move");const E=m.getBoundingClientRect(),S=A.clientY-E.top<E.height/2;m.classList.toggle("drop-above",S),m.classList.toggle("drop-below",!S)}),m.addEventListener("dragleave",()=>{m.classList.remove("drop-above","drop-below")}),m.addEventListener("drop",A=>{A.preventDefault();const E=A.dataTransfer?.getData("text/plain");if(!E)return;const S=parseInt(E,10);if(!Number.isFinite(S))return;const I=m.getBoundingClientRect();let C=A.clientY-I.top<I.height/2?o:o+1;S===C||S===C-1||(C>S&&(C-=1),n.onMove?.(S,C))})),t.appendChild(m),u&&(a=m)}a&&a.scrollIntoView({block:"nearest",inline:"nearest"})}function dc(){return`
      <div id="help-overlay" class="help-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="help-title">
        <div class="help-card">
          <div class="help-head">
            <span id="help-title">FUNKLANG.WEB</span>
            <button class="help-close" id="help-close" aria-label="Close">✕</button>
          </div>
          <div class="help-body">
            <div class="help-intro">
              <p>New here? <strong>LOAD&nbsp;EXAMPLE</strong> pulls one of AmigaKlang's example
              patches straight into the editor (they ship with funklang, by kind permission of
              their authors — see ABOUT), or use <strong>OPEN&nbsp;PATCH</strong> for your own
              <code>.akp</code>. Build
              sound from synthetic operators; samples already in a loaded <code>.akp</code>
              play and export too — importing <em>new</em> ones (wav/raw/mic) just isn't in
              the editor yet.</p>
              <div class="example-loader">
                <button id="load-example-btn" class="load-example-btn" type="button" title="Browse and load an example patch from AmigaKlang's GitHub">LOAD&nbsp;EXAMPLE ▾</button>
                <div id="example-list" class="example-list hidden"></div>
              </div>
            </div>

            <h3>Playback</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Every edit</td><td>Auto-plays the selected output (always on)</td></tr>
              <tr><td><kbd>Space</kbd> / top-bar ▶</td><td>Replay the selected output on demand</td></tr>
              <tr><td>🔊 on a slot</td><td>Make that slot the playback output + audition it</td></tr>
            </tbody></table>

            <h3>Instruments (sidebar)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Click / <kbd>↑</kbd><kbd>↓</kbd> / wheel</td><td>Select an instrument (auditions if auto-play is on)</td></tr>
              <tr><td>Drag a row</td><td>Reorder; clone/chordgen sources auto-rewire (links that break Klang's lower-index rule reset to 01), and Sample Mixer patterns follow the moved instruments</td></tr>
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

            <h3>Waveform (top view)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Wheel / drag</td><td>Zoom (around the cursor) / pan the view window</td></tr>
              <tr><td>Two-finger drag (touch)</td><td>Up/down zooms, side-to-side pans the waveform</td></tr>
              <tr><td>Drag the pink edge</td><td>Retune the loop offset (snaps to the valid even position)</td></tr>
            </tbody></table>

            <h3>Slots (phases)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Click row / op name</td><td>Select the phase / change its op (op picker)</td></tr>
              <tr><td>✕ · drag # · <kbd>+</kbd> corners</td><td>Delete · reorder · insert a slot before/after</td></tr>
              <tr><td>Empty instrument</td><td>Click the <kbd>+</kbd> placeholder — the first slot auto-names it and sets an 8 KB length</td></tr>
              <tr><td>▶ on a clone slot</td><td>Expand the source instrument inline</td></tr>
              <tr><td>clone transpose</td><td>Playback speed of the cloned sample: −32768 = one octave down, 0 = original, 32767 = one octave up. Wire it to v1–v4 for pitch bends or vibrato</td></tr>
              <tr><td>loop_gen</td><td>Always pinned to the last slot; only one per instrument. The loop runs from its offset to the end; the offset can be anywhere (even, from 0) and starts at half the sample when the op is added. The end of the loop is crossfaded with the part before the offset (0 = no crossfade)</td></tr>
              <tr><td>mul const</td><td>Integer knob and the float sidecar share one value (val / 32767 ≈ −1..1)</td></tr>
              <tr><td>imported (sample)</td><td>Plays one of the patch's 12 import slots (AmigaKlang V1.5; an empty slot reads <em>(empty)</em>) — fill them from <strong>SAMPLES</strong> in the top menu. An import flagged ADPCM plays its 4-bit ADPCM-decoded sound, like V1.5 on the Amiga</td></tr>
              <tr><td>bytebeat</td><td>AmigaKlang V1.5's Bytebeat: a formula over the sample number t makes the sound (the low byte is the sample). Type it in the formula box and press <kbd>Enter</kbd> (or click away) to apply, <kbd>Esc</kbd> reverts; or pick one of V1.5's examples. Numbers 0–65535 or <code>0x..</code>, C operators <code>* / % + - &lt;&lt; &gt;&gt; &lt; &lt;= &gt; &gt;= == != &amp; ^ | &amp;&amp; || ?:</code> and unary <code>- ~ !</code>; unsigned 16 bit (overflow wraps, x/0 = 0, shifts by 16 or more give 0), at most 120 characters. A formula that doesn't parse shows its error under the box, the slot is silent and the instrument turns red. A new bytebeat starts with <code>t*(t&gt;&gt;5|t&gt;&gt;8)</code> at gain 128; changing the op away from bytebeat drops the formula</td></tr>
              <tr><td>samplemixer</td><td>AmigaKlang V1.5's Sample Mixer plays the patterns of a loaded V1.5 patch (4 tracks of earlier instruments, each note one-shot, pitch relative to C-3). funklang has no pattern editor, so the op is not in the picker; the slot shows its pattern number read-only, with its speed, length in samples and the instruments it plays</td></tr>
              <tr><td>⋯ menu (header)</td><td>IMPORT / EXPORT <code>.aki</code> + REMOVE for the active instrument</td></tr>
            </tbody></table>

            <h3>Validation (red = needs fixing)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>Red instrument row</td><td>A slot has an unwired var-source (a v1–v4 no slot writes), a REQUIRED input left "—" (e.g. reverb/filters/add — the patch won't even assemble), a bad clone source, a bytebeat formula that doesn't parse, or a Sample Mixer whose pattern names an instrument that is not rendered before it (AmigaKlang V1.5's rules) — fix the red control</td></tr>
              <tr><td>Red dropdown / (unset)</td><td>That v1–v4 is written by NO slot — it's silence; or a required input is "—". (clone source must be a lower-numbered instrument)</td></tr>
              <tr><td>Cyan dropdown / (feedback #N)</td><td>That v1–v4 is written only by a LATER slot (phase N). The variable bank persists across samples, so the read picks up phase N's value from the PREVIOUS sample — a deliberate one-sample feedback loop, not an error</td></tr>
              <tr><td>Loop edge (top wave-view)</td><td>Drag the pink left edge to retune the loop offset (snaps to the valid even position)</td></tr>
            </tbody></table>

            <h3>File &amp; history</h3>
            <table class="help-kbd"><tbody>
              <tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd></td><td>Save / Save as…</td></tr>
              <tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd></td><td>Undo / Redo (drags coalesce into one undo)</td></tr>
              <tr><td>Open / save <code>.akp</code> · <code>.aki</code></td><td>AmigaKlang V1.5 files round-trip intact: Sample Mixer patterns, imports 9–12 and their ADPCM flags, bytebeat formulas and the exe text are kept on save, even where funklang has no editor for them yet</td></tr>
              <tr><td>Autosave / REVERT AUTOSAVE</td><td>Snapshot to localStorage every minute (30 min kept); restore from the panel</td></tr>
              <tr><td><kbd>?</kbd> or <kbd>Esc</kbd></td><td>Toggle / close this help</td></tr>
            </tbody></table>

            <h3>SAMPLES (sample library)</h3>
            <table class="help-kbd"><tbody>
              <tr><td>The list</td><td>The patch's 12 import slots: name, length, ADPCM and the bytes each takes. All of them share AmigaKlang V1.5's <strong>32767-byte</strong> budget (shown red when over, with a <em>Sample block too big</em> message — nothing is trimmed for you, but EXPORT refuses the <code>.asm</code> / <code>.bin</code> / <code>Isamp.raw</code> until it fits); an <strong>ADPCM</strong> slot is stored 4-bit and counts half — the patch keeps the 8-bit sample, the Amiga decodes it (a little noisier). ▶ plays a slot, ✕ clears it, the box toggles ADPCM. Clicking a slot, or the mouse wheel over the list (previous / next, wrapping, like the instrument list), selects it and plays it; the list scrolls to keep it in view, and a finger scrolls it. The editor below it shows the selected slot</td></tr>
              <tr><td>Select a slot</td><td>Loads it into the editor: wave view, trim, channel, rate, name (ADPCM is the box in its list row). While this session still has the slot's original audio, everything comes back as you left it. A slot without it (filled from a patch file, or after a reload) shows its stored data, and channel and rate are hidden — load the original audio again to change them. Its trim is a selection: <em>✂ TRIM</em> cuts the slot to it (one undo step) and the wave view then shows the shorter sample; ▶ plays the selection. The original audio is never saved in the <code>.akp</code></td></tr>
              <tr><td>LOAD…</td><td>Any audio your browser can decode (WAV, MP3, OGG, FLAC, M4A …) or a RAW file (8-bit signed, as V1.5); a WAV is read like V1.5 at its own rate. It is written into the selected slot at once (the first empty slot when none is selected): mixed channels, 16574 Hz, all of it (up to 65534 samples), named after the file (a name another slot uses gets a number)</td></tr>
              <tr><td>Live edits</td><td>Every change — channel, rate, trim, ADPCM, name — goes into the slot as you make it; there is no Save. <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes one gesture at a time (a whole drag, a knob move, the load itself)</td></tr>
              <tr><td>channel</td><td>left, right or mixed (the average of all channels, like V1.5). A mono file has nothing to choose: the radios are disabled and say <em>mono</em></td></tr>
              <tr><td>rate</td><td>A slider like the op knobs: the rate the sample is stored at, from 2000 Hz up to the file's own rate (or 16574). <strong>16574 Hz</strong> plays it at its original pitch at C-3; a lower rate takes fewer bytes, loses highs and plays faster / higher</td></tr>
              <tr><td>Trim</td><td>Drag the start and end handles of the band in the wave view, or drag inside the band to move the whole selection (same length; one finger on a phone; two fingers zoom / pan; the wheel zooms; drag outside the band pans), or use the start / end sliders. The selection is at least 2 samples, always even, and at most 65534 samples (the per-sample limit). Going over the 32767-byte block is allowed while you edit; the budget turns red</td></tr>
              <tr><td><kbd>Space</kbd> / ▶</td><td>Play the slot as the Amiga will (8-bit at the chosen rate, ADPCM-decoded when on) at the popup's <strong>note</strong> (default C-3; the top bar's NOTE doesn't apply here)</td></tr>
              <tr><td>Drag a slot</td><td>Drag a slot onto another slot to move it there: with a mouse grab the row anywhere, with a finger use its ⠿ handle (a finger on the row scrolls the list); a full slot swaps places. Imported ops follow, so the patch sounds the same; one undo step. <kbd>Esc</kbd> closes the popup</td></tr>
            </tbody></table>

            <h3>Size &amp; EXPORT</h3>
            <p>The footer shows the patch's <strong>exact</strong> exported <code>.bin</code>
            size in bytes (<span class="size-raw">amber</span>), and after <code>→</code> the
            <strong>shrinkled</strong> size (<span class="size-packed">green</span>, the
            Shrinkler-packed bytes that actually ship), plus resident chip-RAM — all computed
            in-browser (a byte-for-byte port of <code>Aklang2Asm</code> 1.23 + vasm-WebAssembly,
            then Shrinkler-WASM). A <span class="size-spin">⟳</span> spins while a new patch
            assembles; results cache. Click the footer for a per-phase breakdown; the op
            picker shows each op's exact size delta. <strong>EXPORT</strong> (top menu)
            downloads the <code>.asm</code>, the exact <code>.bin</code>, and
            a <code>.mod</code> (every instrument's rendered sample baked into an empty
            ProTracker module, ready to load in a tracker) and, when the patch has imported
            samples, <code>Isamp.raw</code> — the sample data the <code>.bin</code> reads
            through <code>a2</code> (AmigaKlang V1.5's file). Like V1.5's <em>Export ASM Source
            (16 bit)</em> and <em>(Archimedes)</em>, it also offers <code>exemusic16.asm</code>
            (16-bit samples, one routine per instrument, for Platon42's UNZ player) and
            <code>arcmusic.asm</code> (ARM code for the Acorn Archimedes, 8-bit samples) —
            identical to <code>Aklang2Asm</code> 1.23 <code>-unz</code> / <code>-arm</code>, as
            text only (funklang assembles neither); a button greys out, its tooltip saying why,
            where <code>Aklang2Asm</code> itself refuses the patch for that target. Patches the generator can't build
            (e.g. a required input left unwired) read <em>size unavailable</em>. Like
            AmigaKlang V1.5, EXPORT lists the errors instead of the <code>.asm</code> /
            <code>.bin</code> (and the two other asm files) while a bytebeat formula doesn't parse or a Sample Mixer names an
            instrument that isn't rendered before it (<em>Error in instruments</em>).</p>
            <h3>EXPORT · C</h3>
            <p><strong>⬇ C (.zip)</strong> is the patch as portable C (funklang extra; AmigaKlang V1.5
            itself has no C export): compiled with any C compiler it renders every instrument
            sample for sample like AmigaKlang V1.5 — handy for using the instruments on other
            platforms. The zip holds <code>Inst.h</code> (per instrument, <code>vN = op(args);</code>),
            <code>Ilen.h</code>, <code>Iset.h</code>, <code>synthnodes.h</code> (the synth functions,
            updated to V1.5), <code>synth.c</code> (<code>synth()</code> renders all instruments),
            a host <code>main.c</code> + <code>Makefile</code> that write each instrument as
            <code>.raw</code> and V1.5's <code>.wav</code>, and <code>Isamp.raw</code> when there are
            imports — the layout of the original AmigaKlang's C framework. <strong>⬇ Inst.h</strong>
            downloads that file alone. A bytebeat formula that doesn't parse or a mixer naming later instruments still
            exports (silent there, as in V1.5); only the unsupported vocoder is refused (the
            buttons' tooltip says where).</p>
            <h3>EXPORT · sample files</h3>
            <table class="help-kbd"><tbody>
              <tr><td>⬇ .wav / ⬇ all .wav</td><td>The current instrument, or every instrument longer than 2 samples (one <code>.zip</code>), as AmigaKlang V1.5 writes them: 8 bit mono at 16574 Hz (C-3); a loop-generator instrument carries its loop in the <code>smpl</code> chunk</td></tr>
              <tr><td>⬇ .mod · .mod into existing…</td><td>A new ProTracker module, or pick one of yours: its song stays and all its sample data is replaced by the 31 instruments (V1.5's <em>Export samples to amiga mod</em>; the download keeps your file's name)</td></tr>
              <tr><td>⬇ .xm · .xm into existing…</td><td>16-bit samples from AmigaKlang V1.5's 16-bit render: a new 12-channel XM, or pick an XM (1.04): its song and instrument settings stay, the samples are replaced. C-3 of the Amiga is C-5 in the XM</td></tr>
              <tr><td>⬇ test .mod</td><td>funklang extra: the .mod with a song that plays every instrument at C-3, one after the other (speed 1, 20 ms rows) — once, a looped one then its loop twice before a C00 cut — with 0.5 s of silence between. Play it in any tracker, or give it to the original AmigaKlang's <em>Export Amiga Exe</em> to hear the Amiga render the same sounds. Instruments that don't fit in 64 patterns are listed and left out of the song</td></tr>
              <tr><td>A file that isn't a module</td><td>Refused with V1.5's message under the buttons; nothing is downloaded</td></tr>
            </tbody></table>
            <p>The bottom-right badge is an activity light: it blinks
            <strong>ASSEMBLING</strong> / <strong>SHRINKLING</strong> while the .bin is being
            built or packed, <strong>PLAYING</strong> while audio sounds, and rests at a
            steady <strong>READY</strong> when idle.</p>

            <p class="help-foot">Mac: use <kbd>⌘</kbd> wherever <kbd>Ctrl</kbd> is listed.
            Version, credits &amp; changelog are under <strong>ABOUT</strong> (top menu).</p>
          </div>
        </div>
      </div>`}function uc(t){const e=t.querySelector("#help-overlay"),r=t.querySelector("#help-close"),n=()=>!e.classList.contains("hidden"),a=()=>e.classList.add("hidden"),o=()=>e.classList.remove("hidden"),l=()=>n()?a():o();return t.querySelector("#btn-help").addEventListener("click",l),r.addEventListener("click",a),e.addEventListener("click",d=>{d.target===e&&a()}),{toggle:l,hide:a,isOpen:n}}let lr="dec";const gs=new Set;function fc(){return lr}function mc(t){if(t!==lr){lr=t;for(const e of gs)e()}}function pc(t){return gs.add(t),()=>{gs.delete(t)}}function sn(t){return lr==="hex"?t<0?`-0x${(-t).toString(16).toUpperCase()}`:`0x${t.toString(16).toUpperCase()}`:String(t)}function hc(t){const e=t.trim();if(e==="")return NaN;const r=/^([+-]?)0x([0-9a-fA-F]+)$/.exec(e);if(r)return(r[1]==="-"?-1:1)*parseInt(r[2],16);const n=parseInt(e,10);return Number.isFinite(n)?n:NaN}function Bn(t,e,r){return Math.max(e,Math.min(r,t))}function ln(t){let e=t.min??0,r=t.max??255;const n=t.defaultValue??0;let a=r-e;const o=Math.max(1,Math.round(t.step??1));let l=t.scale==="pow"&&e>=0&&r>e;const d=Math.max(1e-4,t.scalePow??2),h=U=>{if(a<=0)return 0;if(l){const se=(Math.max(e,Math.min(r,U))-e)/a;return Math.pow(se,1/d)}return Bn((U-e)/a,0,1)},m=U=>{const se=Bn(U,0,1);return l?e+a*Math.pow(se,d):e+se*a},u=U=>{const se=U-e,$e=e+Math.round(se/o)*o;return Bn($e,e,r)};let v=u(t.value);const y=document.createElement("div");y.className="knob",y.innerHTML=`
    <span class="klabel"></span>
    <span class="kbar" tabindex="0" role="slider"></span>
    <span class="kval"></span>
  `;const A=y.querySelector(".klabel"),E=y.querySelector(".kbar"),S=y.querySelector(".kval");A.textContent=t.label;const I=()=>{const U=h(v);E.style.setProperty("--fill",`${U*100}%`),E.setAttribute("aria-valuenow",String(v)),E.setAttribute("aria-valuemin",String(e)),E.setAttribute("aria-valuemax",String(r)),S.textContent=sn(v);const se=v<e||v>r;S.classList.toggle("out-of-range",se)},$=U=>{const se=u(U);se!==v&&(v=se,I(),t.onChange(v))},C=64,M=1e3,P=16,W=U=>Math.max(o,Math.round(U/o)*o),ae=()=>W(a*.03),fe=()=>W(Math.abs(v)*.03),B=()=>a<C?o:a>M?fe():ae(),X=()=>B(),F=()=>P*B(),K=()=>o,x=()=>P*o,T=()=>B(),D=()=>P*B(),J=U=>{U.preventDefault();const se=U.deltaY<0?1:-1,$e=U.shiftKey?F():X();$(v+$e*se)};y.addEventListener("wheel",J,{passive:!1});const ne=U=>{U.key==="ArrowUp"?(U.preventDefault(),$(v+(U.shiftKey?x():K()))):U.key==="ArrowDown"?(U.preventDefault(),$(v-(U.shiftKey?x():K()))):U.key==="ArrowRight"?(U.preventDefault(),$(v+(U.shiftKey?D():T()))):U.key==="ArrowLeft"&&(U.preventDefault(),$(v-(U.shiftKey?D():T())))};E.addEventListener("keydown",ne);const de=U=>{const se=E.getBoundingClientRect();if(se.width<=0)return v;const $e=Bn((U-se.left)/se.width,0,1);return m($e)};let Le=!1,Ae=null;const Me=U=>{!Le||U.pointerId!==Ae||$(de(U.clientX))},ue=U=>{U.pointerId===Ae&&(Le=!1,Ae=null,E.removeEventListener("pointermove",Me),E.removeEventListener("pointerup",ue),E.removeEventListener("pointercancel",ue))};E.addEventListener("pointerdown",U=>{if(U.pointerType==="touch"&&t.onTouchTune){U.preventDefault(),t.onTouchTune();return}if(U.button===0){U.preventDefault(),E.focus(),Le=!0,Ae=U.pointerId;try{E.setPointerCapture(U.pointerId)}catch{}$(de(U.clientX)),E.addEventListener("pointermove",Me),E.addEventListener("pointerup",ue),E.addEventListener("pointercancel",ue)}}),E.addEventListener("contextmenu",U=>{U.preventDefault(),$(n)});const ke=()=>{if(y.querySelector("input.kedit"))return;const U=document.createElement("input");U.className="kedit",U.type="text",U.value=sn(v),S.style.display="none",y.appendChild(U),U.focus(),U.select();let se=!1;const $e=()=>{if(se)return;se=!0;const Fe=hc(U.value);Number.isFinite(Fe)&&$(Fe),U.remove(),S.style.display=""},tt=()=>{se||(se=!0,U.remove(),S.style.display="")};U.addEventListener("blur",$e),U.addEventListener("keydown",Fe=>{Fe.key==="Enter"?(Fe.preventDefault(),$e()):Fe.key==="Escape"&&(Fe.preventDefault(),tt())})};return S.addEventListener("dblclick",ke),E.addEventListener("dblclick",ke),I(),{el:y,setValue(U){const se=u(U);se!==v&&(v=se,I())},getValue(){return v},setRange(U,se){e=U,r=Math.max(U,se),a=r-e,l=t.scale==="pow"&&e>=0&&r>e,v=u(v),I()},destroy(){y.remove()}}}const gc=65534;function vc(t,e,r,n={}){const a=e.patch.instruments[r];if(!a){t.innerHTML="";return}const o=String(r+1).padStart(2,"0"),l=a.slots.reduce((C,M)=>C+(M.fn!==0?1:0),0),d=l===0&&!a.name&&a.sampleLength===0;t.innerHTML=`
    <div class="instr-header">
      <div class="instr-title">
        <span class="label">INSTRUMENT</span>
        <span class="label" data-id="instr-num">${o}</span>
        <input data-id="instr-name" class="instr-name-input" value="${bc(a.name)}" />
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
        <span class="pair badge" data-id="slot-badge">${l}/${Zt}</span>
      </div>
    </div>
  `;const h=t.querySelector("[data-id=instr-name]"),m=t.querySelector("[data-id=instr-len-host]"),u=t.querySelector("[data-id=instr-menu]"),v=t.querySelector("[data-id=instr-menu-toggle]"),y=t.querySelector("[data-id=aki-import]"),A=t.querySelector("[data-id=aki-export]"),E=t.querySelector("[data-id=instr-remove]"),S=C=>{u.classList.toggle("open",C),v.setAttribute("aria-expanded",C?"true":"false"),C?document.addEventListener("pointerdown",I,!0):document.removeEventListener("pointerdown",I,!0)};function I(C){u.contains(C.target)||S(!1)}v.addEventListener("click",C=>{C.stopPropagation(),S(!u.classList.contains("open"))}),h.addEventListener("input",()=>{e.setInstrumentField(r,"name",h.value)}),wc(h);const $=ln({label:"length",value:a.sampleLength,min:0,max:gc,step:2,onChange:C=>e.setInstrumentField(r,"sampleLength",C)});d&&($.el.classList.add("knob-disabled"),$.el.querySelector(".kbar")?.setAttribute("tabindex","-1"),$.el.style.pointerEvents="none"),m.appendChild($.el),n.onImportAki?y.addEventListener("click",()=>n.onImportAki?.()):y.disabled=!0,n.onExportAki?A.addEventListener("click",()=>n.onExportAki?.()):A.disabled=!0,n.onRemove?(E.addEventListener("click",()=>n.onRemove?.()),!a.slots.some(M=>M.fn!==0)&&!a.name&&a.sampleLength===0&&(E.disabled=!0)):E.disabled=!0}function wc(t){t.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),t.blur())})}function bc(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function Rt(t){const e=Math.round(t);return e<1024?`${e} B`:`${(e/1024).toFixed(1)} kB`}const yc=(()=>{const t={};for(const e of ks)t[e.code]=e.name;return t})(),_c={osc:"Oscillators",mix:"Mix",env:"Envelopes",filter:"Filters",fx:"FX",ctrl:"Control",cross:"Cross-instrument"},Ac=["osc","mix","env","filter","fx","ctrl","cross"];function Ec(){const t=new Map;for(const e of ks){if(e.notInPicker)continue;const r=t.get(e.category)??[];r.push(e),t.set(e.category,r)}return Ac.map(e=>({title:_c[e],defs:t.get(e)??[]})).filter(e=>e.defs.length>0)}function fo(t,e){return new Promise(r=>{const n=document.createElement("div");n.className="op-picker-overlay";let a=!1;const o=y=>{a||(a=!0,document.removeEventListener("keydown",l),n.remove(),r(y))},l=y=>{y.key==="Escape"&&o(null)},d=document.createElement("div");d.className="op-picker",d.innerHTML='<div class="op-picker-title">PICK OPERATOR</div>';const h=document.createElement("div");h.className="op-picker-detail";const m="Hover an operator for details.";h.textContent=m;const u=(y,A)=>{if(h.classList.toggle("op-picker-detail-blocked",A!=null),A){h.textContent=`${y.name} — ✕ ${A}`;return}h.textContent=y.description?`${y.name} — ${y.description}`:y.name};for(const y of Ec()){const A=document.createElement("div");A.className="op-picker-group";const E=document.createElement("div");E.className="op-picker-group-title",E.textContent=y.title,A.appendChild(E);const S=document.createElement("div");S.className="op-picker-grid";for(const I of y.defs){const $=document.createElement("button");$.className="op-picker-btn",$.setAttribute("data-op-code",String(I.code));const C=document.createElement("span");C.className="op-picker-name",C.textContent=I.name,$.appendChild(C);const M=I.unsupported?null:e?.(I.code)??null,P=I.unsupported||M!=null;if(t&&!P){const W=document.createElement("span");W.className="op-picker-cost size-spin",W.textContent="⟳",$.appendChild(W),t(I.code).then(ae=>{if(W.classList.remove("size-spin"),!ae){W.textContent="";return}const fe=B=>`${B<0?"−":"+"}${Rt(Math.abs(B))}`;W.innerHTML=`${fe(ae.cost)} <span class="size-dim">→ ${fe(ae.packed)}</span>`,W.title=`code ${fe(ae.cost)}, shrinkled ${fe(ae.packed)} — net change if you choose this op (each op is inlined per use).`}).catch(()=>{W.classList.remove("size-spin"),W.textContent=""})}I.description&&($.dataset.opDesc=I.description,$.title=I.description),P&&($.disabled=!0,$.classList.add("op-picker-card-unsupported"),M&&($.title=M)),$.addEventListener("mouseenter",()=>u(I,M)),$.addEventListener("focus",()=>u(I,M)),$.addEventListener("click",W=>{W.stopPropagation(),!P&&o(I.code)}),S.appendChild($)}A.appendChild(S),d.appendChild(A)}d.appendChild(h);const v=document.createElement("button");v.className="op-picker-cancel",v.textContent="Cancel",v.addEventListener("click",y=>{y.stopPropagation(),o(null)}),d.appendChild(v),n.appendChild(d),d.addEventListener("click",y=>y.stopPropagation()),n.addEventListener("click",()=>o(null)),document.addEventListener("keydown",l),document.body.appendChild(n)})}function mo(t,e){const r=new Set,n=new Set;for(let a=0;a<e&&a<t.slots.length;a++){const o=t.slots[a];if(o.fn===0)continue;o.outVar>0&&r.add(o.outVar);const l=Bt(o.fn);if(l){for(const d of l.params)if(d.type.kind==="var-source"){const h=o[d.field];h>0&&n.add(h)}else if(d.type.kind==="var-or-const"&&d.selector){const h=o[d.selector];h>0&&n.add(h)}}}for(let a=1;a<=4;a++)if(n.has(a))return a;for(let a=1;a<=4;a++)if(!r.has(a))return a;return 1}const kc=["","vol","osc_saw","osc_tri","osc_sine","osc_pulse","osc_noise","enva","envd","add","mul","dly_cyc","cmb_flt_n","reverb","ctrl","sv_flt_n","distortion","","chordgen","sh","","onepole_flt","","adsr","vocoder","samplemixer","bytebeat"],Sc=["","v1","v2","v3","v4"],At=t=>Sc[t]??"",En=(t,e)=>t<=0?String(e):At(t);function xc(t){let e=0;for(let r=0;r<31;r++)(t.instruments[r]?.sampleLength??0)>2&&(e=r);return e+1}function po(t,e,r){const n=(t.val2Value<<8)+1,a=(t.val1Value<<8)+1,o=(t.freqVal<<8)+1,l=r-n-a-o,d=t.gainVal&255,h=t.widthVal<<8<<16>>16,m=32767*d<<1,u=h*d<<1,v=Math.trunc(m/n),y=Math.trunc((m-u)/a),A=Math.trunc(u/o);return`${e}, ${v}, ${y}, ${u}, ${l}, ${A}, ${m}`}function Lc(t,e,r,n){const a=t.patterns[Qt(r.gainVal)],o=Za(a,e);let l=`${n}, ${Sr(a.speed)}, ${o.length}`;for(const d of o)l+=`, ${d.row}, ${d.track}, ${d.source}, ${d.step}, ${d.volume}`;return l}function Rc(t,e,r){const n=En(t.gain,t.gainVal),a=En(t.freq,t.freqVal),o=En(t.val2,t.val2Value);switch(t.fn){case 1:case 16:return`${At(t.val1)}, ${n}`;case 2:case 3:case 4:return`${e}, ${a}, ${n}`;case 5:return`${e}, ${a}, ${n}, ${En(t.width,t.widthVal)}`;case 6:return n;case 7:return`${e}, ${t.val1Value}, 0, ${n}`;case 8:return`${e}, ${t.val1Value}, ${t.val2Value}, ${n}`;case 9:case 10:return`${At(t.val1)}, ${o}`;case 11:return`${e}, ${At(t.val1)}, ${a}, ${n}`;case 12:return`${e}, ${At(t.val1)}, ${a}, ${o}, ${n}`;case 13:return`${At(t.val1)}, ${o}, ${n}`;case 14:return At(t.val1);case 15:return`${e}, ${At(t.val1)}, ${a}, ${o}, ${t.gain}`;case 18:return`${e}, ${t.gain}, ${t.freq}, ${t.width}, ${t.val1}, ${o}`;case 19:return`${e}, ${At(t.val1)}, ${n}`;case 21:return`${e}, ${At(t.val1)}, ${a}, ${t.gain}`;case 23:return po(t,e,r);case 26:return`${n}, ${Aa(t.formula)}`;default:return null}}const Ic=t=>t.freq<=0?t.freqVal!==0:!0;function ho(t){const e=Ia(t)?12:8;let n=Array.from({length:e},(o,l)=>`${t.importedSamples[l]?.data.length??0}${on(t,l)?"a":""}`).join(", ")+`\r
`;const a=xc(t);for(let o=0;o<a;o++){const l=t.instruments[o],d=un(l),h=d[15]?.fn===22?"Y":"N";n+=`$ ${l.name}, ${l.sampleLength}, ${l.loopOffset}, ${l.loopLength}, ${h}\r
#\r
`;for(let m=0;m<16;m++){const u=d[m];if(!u||u.outVar===0||u.fn===22)continue;const v=`${At(u.outVar)} = ${kc[u.fn]??""}`;if(u.fn===17){const A=u.gainVal===0?"clone":"clone_reverse";n+=`${v}${A}(smp,${u.gain}, ${u.val2Value}`,Ic(u)&&(n+=`, ${En(u.freq,u.freqVal)}`),n+=`);\r
`;continue}if(u.fn===20){n+=`${v}imported_sample(smp,${u.gain});\r
`;continue}const y=u.fn===25?Lc(t,o,u,m):Rc(u,m,l.sampleLength);if(y===null)throw new Error(`unsupported op fn=${u.fn} (instrument ${o+1}, slot ${m+1})`);n+=`${v}(${y});\r
`}n+=`\r
`}return n}function go(){return{mulRightShifts:{"#64":"#1","#32":"#2","#16":"#3","#8":"#4","#4":"#5","#2":"#6","#1":"#7"},mulLeftShifts:{"#256":"#8","#128":"#7","#64":"#6","#32":"#5","#16":"#4","#8":"#3","#4":"#2","#2":"#1"},localLabel:"",instrumentName:[],instrumentLength:[],instrumentLengthInt:[],instrumentRepeatOffset:[],instrumentRepeatLength:[],instrumentLoop:[],sampleTotalLength:0,fineProgressLength:0,externalSampleLength:[],externalSampleLengthInt:[],externalSampleTotalLength:0,externalSampleAdpcm:[],externalDeltaLength:0,externalAdpcm:!1,usedAdpcm:!1,externalSlots:8,currentLargeBufferInstance:0,maxLargeBufferInstance:0,currentWordInstance:0,maxWordInstance:0,currentEnvDInstance:0,maxEnvdInstance:0,usedNoise:!1,useProgress:!0,useFineProgress:!0,wide:!1,unz:!1,unzInstruments:[],unzDepends:new Map}}function at(){return`;----------------------------------------------------------------------------
`}function H(t){switch(t){case"v1":return"d0";case"v2":return"d1";case"v3":return"d2";case"v4":return"d3";case"smp":return"d7";default:return"#"+t}}function fn(t,e){const r=Number(t);return Number.isInteger(r)&&/^[+-]?\d+$/.test(t.trim())?String(r*e):"0"}const Nc=[32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16];function vo(t){return"#"+(Nc[t]<<8)}const $c=[0,69376,73472,77824,82432,87552,92672,98048,103936,110080,116736,123648,131072];function Zr(t){return"#"+$c[t]}function cr(t){return(t>>>0).toString(16).padStart(8,"0")}function Cc(t,e,r){const n=H(e),a=H(r[0]),o=H(r[1]),l=Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?t.mulRightShifts[o]:"";let d="";return n!==a&&(d+=`				move.w	@VAL,@OR
`),o!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?d+=`				asr.w	@GS,@OR
`:(o.includes("#")||(d+=`				move.w	@GN,@TR1
`,d+=`				and.w	#255,@TR1
`),d+=`				muls	@TR1,@OR
`,d+=`				asr.l	#7,@OR
`)),d=o.includes("#")?d.replaceAll("@TR1",o):d.replaceAll("@TR1","d4"),d=d.replaceAll("@VAL",a),d=d.replaceAll("@GN",o),d=d.replaceAll("@GS",l),d.replaceAll("@OR",n)}function Tc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=H(r[1]),l=H(r[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"";let h="";return h+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l==="#128"?h+=`				move.w	AK_OpInstance+@IN(a5),@OR
`:Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?(h+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,h+=`				asr.w	@GS,@OR
`):(l.includes("#")||(h+=`				move.w	@GN,@TR1
`,h+=`				and.w	#255,@TR1
`),h+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,h+=`				muls	@TR1,@OR
`,h+=`				asr.l	#7,@OR
`),h=l.includes("#")?h.replaceAll("@TR1",l):h.replaceAll("@TR1","d4"),h=h.replaceAll("@IN",a),h=h.replaceAll("@FR",o),h=h.replaceAll("@GN",l),h=h.replaceAll("@GS",d),h=h.replaceAll("@OR",n),t.currentWordInstance++,h}function Oc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=H(r[1]),l=H(r[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"";let h="";return h+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l.includes("#")||(h+=`				move.w	@GN,@TR1
`,h+=`				and.w	#255,@TR1
`),h+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,h+="				bge.s	.TriNoInvert_"+t.localLabel+`
`,h+=`				not.w	@OR
`,h+=".TriNoInvert_"+t.localLabel+`
`,h+=`				sub.w	#16384,@OR
`,h+=`				add.w	@OR,@OR
`,l!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?h+=`				asr.w	@GS,@OR
`:(h+=`				muls	@TR1,@OR
`,h+=`				asr.l	#7,@OR
`)),h=l.includes("#")?h.replaceAll("@TR1",l):h.replaceAll("@TR1","d4"),h=h.replaceAll("@IN",a),h=h.replaceAll("@FR",o),h=h.replaceAll("@GN",l),h=h.replaceAll("@GS",d),h=h.replaceAll("@OR",n),t.currentWordInstance++,h}function Mc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=H(r[1]),l=H(r[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"";let h="";return h+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l.includes("#")||(h+=`				move.w	@GN,@TR1
`,h+=`				and.w	#255,@TR1
`),h+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,h+=`				sub.w	#16384,@OR
`,h+=`				move.w	@OR,d5
`,h+="				bge.s	.SineNoAbs_"+t.localLabel+`
`,h+=`				neg.w	d5
`,h+=".SineNoAbs_"+t.localLabel+`
`,h+=`				move.w	#32767,d6
`,h+=`				sub.w	d5,d6
`,h+=`				muls	d6,@OR
`,h+=`				swap	@OR
`,h+=`				asl.w	#3,@OR
`,l!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?h+=`				asr.w	@GS,@OR
`:(h+=`				muls	@TR1,@OR
`,h+=`				asr.l	#7,@OR
`)),h=l.includes("#")?h.replaceAll("@TR1",l):h.replaceAll("@TR1","d4"),h=h.replaceAll("@IN",a),h=h.replaceAll("@FR",o),h=h.replaceAll("@GN",l),h=h.replaceAll("@GS",d),h=h.replaceAll("@OR",n),t.currentWordInstance++,h}function Pc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=H(r[1]),l=H(r[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"",h=H(r[3]);let m="";if(m+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l.includes("#")||(m+=`				move.w	@GN,@TR2
`,m+=`				and.w	#255,@TR2
`),h.includes("#")){if(Number.parseInt(h.replace("#",""),10)!==63){const u=h.indexOf("#");m+="				cmp.w	#(("+(h.slice(0,u)+h.slice(u+1))+`-63)<<9),AK_OpInstance+@IN(a5)
`}}else h===l?m+=`				move.w	@TR2,@TR1
`:(m+=`				move.w	@DC,@TR1
`,m+=`				and.w	#255,@TR1
`),m+=`				sub.w	#63,@TR1
`,m+=`				asl.w	#8,@TR1
`,m+=`				add.w	@TR1,@TR1
`,m+=`				cmp.w	AK_OpInstance+@IN(a5),@TR1
`;return m+=`				slt		@OR
`,m+=`				ext.w	@OR
`,m+=`				eor.w	#$7fff,@OR
`,l!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?m+=`				asr.w	@GS,@OR
`:(m+=`				muls	@TR2,@OR
`,m+=`				asr.l	#7,@OR
`)),m=m.replaceAll("@TR1","d4"),m=l.includes("#")?m.replaceAll("@TR2",l):m.replaceAll("@TR2","d5"),m=m.replaceAll("@IN",a),m=m.replaceAll("@FR",o),m=m.replaceAll("@DC",h),m=m.replaceAll("@GN",l),m=m.replaceAll("@GS",d),m=m.replaceAll("@OR",n),t.currentWordInstance++,m}function Dc(t,e,r){const n=H(e),a=H(r[0]),o=Object.prototype.hasOwnProperty.call(t.mulRightShifts,a)?t.mulRightShifts[a]:"";let l="";return l+=`				move.l	AK_NoiseSeeds+0(a5),d4
`,l+=`				move.l	AK_NoiseSeeds+4(a5),d5
`,l+=`				eor.l	d5,d4
`,l+=`				move.l	d4,AK_NoiseSeeds+0(a5)
`,l+=`				add.l	d5,AK_NoiseSeeds+8(a5)
`,l+=`				add.l	d4,AK_NoiseSeeds+4(a5)
`,a.includes("#")||(l+=`				move.w	@GN,@TR1
`,l+=`				and.w	#255,@TR1
`),l+=`				move.w	AK_NoiseSeeds+10(a5),@OR
`,a!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,a)?l+=`				asr.w	@GS,@OR
`:(l+=`				muls	@TR1,@OR
`,l+=`				asr.l	#7,@OR
`)),l=a.includes("#")?l.replaceAll("@TR1",a):l.replaceAll("@TR1","d4"),l=l.replaceAll("@GN",a),l=l.replaceAll("@GS",o),l=l.replaceAll("@OR",n),t.usedNoise=!0,l}function Vc(t,e,r){const n=H(e),a=H(r[0]),o=H(r[1]);let l="";return n===a?l+=`				add.w	@V2,@OR
`:n===o?l+=`				add.w	@V1,@OR
`:(l+=`				move.w	@V1,@OR
`,l+=`				add.w	@V2,@OR
`),l=l+"				bvc.s	.AddNoClamp_"+t.localLabel+`
`,l+=`				spl		@OR
`,l+=`				ext.w	@OR
`,l+=`				eor.w	#$7fff,@OR
`,l=l+".AddNoClamp_"+t.localLabel+`
`,l=l.replaceAll("@OR",n),l=l.replaceAll("@V1",a),l.replaceAll("@V2",o)}function Wc(t,e,r){const n=H(e),a=H(r[0]),o=H(r[1]);let l="";return n===a?l+=`				muls	@V2,@OR
`:n===o?l+=`				muls	@V1,@OR
`:(l+=`				move.w	@V1,@OR
`,l+=`				muls	@V2,@OR
`),l+=`				add.l	@OR,@OR
`,l+=`				swap	@OR
`,l=l.replaceAll("@OR",n),l=l.replaceAll("@V1",a),l.replaceAll("@V2",o)}function Fc(t,e,r){const n=H(e),a=H(r[0]);let o="";return n!==a&&(o+=`				move.w	@IR,@OR
`),o+=`				moveq	#9,d4
`,o+=`				asr.w	d4,@OR
`,o+=`				add.w	#64,@OR
`,o=o.replaceAll("@OR",n),o.replaceAll("@IR",a)}function Kc(t,e,r){const n=H(e),a=String(t.currentEnvDInstance*4),o=vo(Number.parseInt(r[1],10)),l=Number.parseInt(r[2],10)<<24,d="#"+(Number.parseInt(r[2],10)<<24),h=H(r[3]),m=Object.prototype.hasOwnProperty.call(t.mulRightShifts,h)?t.mulRightShifts[h]:"";let u="";return h.includes("#")||(u+=`				move.w	@GN,@TR1
`,u+=`				and.w	#255,@TR1
`),u+=`				move.l	AK_EnvDValue+@IN(a5),d5
`,u+=`				move.l	d5,@OR
`,u+=`				swap	@OR
`,u+=`				sub.l	@DV,d5
`,d!=="#0"&&(u+=`				cmp.l	@SV,d5
`),u=u+"				bgt.s   .EnvDNoSustain_"+t.localLabel+`
`,u=l>127||l<-128?u+`				move.l	@SV,d5
`:u+`				moveq	@SV,d5
`,u=u+".EnvDNoSustain_"+t.localLabel+`
`,u+=`				move.l	d5,AK_EnvDValue+@IN(a5)
`,h!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,h)?u+=`				asr.w	@GS,@OR
`:(u+=`				muls	@TR1,@OR
`,u+=`				asr.l	#7,@OR
`)),u=h.includes("#")?u.replaceAll("@TR1",h):u.replaceAll("@TR1","d4"),u=u.replaceAll("@IN",a),u=u.replaceAll("@GN",h),u=u.replaceAll("@GS",m),u=u.replaceAll("@OR",n),u=u.replaceAll("@DV",o),u=u.replaceAll("@SV",d),t.currentEnvDInstance++,u}function Bc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=vo(Number.parseInt(r[1],10)),l="#"+(Number.parseInt(r[2],10)<<24),d=H(r[3]),h=Object.prototype.hasOwnProperty.call(t.mulRightShifts,d)?t.mulRightShifts[d]:"";let m="";return d.includes("#")||(m+=`				move.w	@GN,@TR1
`,m+=`				and.w	#255,@TR1
`),m+=`				move.l	AK_OpInstance+@IN(a5),d5
`,m+=`				move.l	d5,@OR
`,m+=`				swap	@OR
`,m+=`				add.l	@AV,d5
`,m=m+"				bvc.s   .EnvANoMax_"+t.localLabel+`
`,m+=`				move.l	#32767<<16,d5
`,m=m+".EnvANoMax_"+t.localLabel+`
`,m+=`				move.l	d5,AK_OpInstance+@IN(a5)
`,d!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,d)?m+=`				asr.w	@GS,@OR
`:(m+=`				muls	@TR1,@OR
`,m+=`				asr.l	#7,@OR
`)),m=d.includes("#")?m.replaceAll("@TR1",d):m.replaceAll("@TR1","d4"),m=m.replaceAll("@IN",a),m=m.replaceAll("@GN",d),m=m.replaceAll("@GS",h),m=m.replaceAll("@OR",n),m=m.replaceAll("@AV",o),m=m.replaceAll("@SV",l),t.currentWordInstance+=2,m}function qc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=H(r[1]),l=H(r[2]),d=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?t.mulLeftShifts[l]:"",h=H(r[3]),m=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,h)?t.mulLeftShifts[h]:"",u=r[4];let v="";switch(v+=`				move.w	AK_OpInstance+AK_BPF+@IN(a5),d5
`,v+=`				asr.w	#7,d5
`,v+=`				move.w	d5,d6
`,v=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?v+`				asl.w	@CS,d5
`:(l.includes("#"),v+`				muls	@CO,d5
`),v+=`				move.w	AK_OpInstance+AK_LPF+@IN(a5),d4
`,v+=`				add.w	d5,d4
`,v=v+"				bvc.s	.NoClampLPF_"+t.localLabel+`
`,v+=`				spl		d4
`,v+=`				ext.w	d4
`,v+=`				eor.w	#$7fff,d4
`,v=v+".NoClampLPF_"+t.localLabel+`
`,v+=`				move.w	d4,AK_OpInstance+AK_LPF+@IN(a5)
`,Object.prototype.hasOwnProperty.call(t.mulLeftShifts,h)?(v+=`				asl.w	@RS,d6
`,v+=`				ext.l	d6
`):h.includes("#")?v+=`				muls	@RE,d6
`:(v+=`				move.w	@RE,d5
`,v+=`				and.w	#255,d5
`,v+=`				muls	d5,d6
`),v+=`				move.w	@VL,d5
`,v+=`				ext.l	d5
`,v+=`				ext.l	d4
`,v+=`				sub.l	d4,d5
`,v+=`				sub.l	d6,d5
`,v+=`				cmp.l	#32767,d5
`,v=v+"				ble.s	.NoClampMaxHPF_"+t.localLabel+`
`,v+=`				move.w	#32767,d5
`,v=v+"				bra.s	.NoClampMinHPF_"+t.localLabel+`
`,v=v+".NoClampMaxHPF_"+t.localLabel+`
`,v+=`				cmp.l	#-32768,d5
`,v=v+"				bge.s	.NoClampMinHPF_"+t.localLabel+`
`,v+=`				move.w	#-32768,d5
`,v=v+".NoClampMinHPF_"+t.localLabel+`
`,v+=`				move.w	d5,AK_OpInstance+AK_HPF+@IN(a5)
`,v+=`				asr.w	#7,d5
`,v=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?v+`				asl.w	@CS,d5
`:(l.includes("#"),v+`				muls	@CO,d5
`),v+=`				add.w	AK_OpInstance+AK_BPF+@IN(a5),d5
`,v=v+"				bvc.s	.NoClampBPF_"+t.localLabel+`
`,v+=`				spl		d5
`,v+=`				ext.w	d5
`,v+=`				eor.w	#$7fff,d5
`,v=v+".NoClampBPF_"+t.localLabel+`
`,v+=`				move.w	d5,AK_OpInstance+AK_BPF+@IN(a5)
`,u){case"0":v+=`				move.w	AK_OpInstance+AK_LPF+@IN(a5),@OR
`;break;case"1":v+=`				move.w	AK_OpInstance+AK_HPF+@IN(a5),@OR
`;break;case"2":v+=`				move.w	d5,@OR
`;break;case"3":v+=`				move.w	AK_OpInstance+AK_HPF+@IN(a5),@OR
`,v+=`				add.w	@OR,@OR
`,v=v+"				bvc.s	.NoClampMode3_"+t.localLabel+`
`,v+=`				spl		@OR
`,v+=`				ext.w	@OR
`,v+=`				eor.w	#$7fff,@OR
`,v=v+".NoClampMode3_"+t.localLabel+`
`;break}return v=v.replaceAll("@IN",a),v=v.replaceAll("@VL",o),v=v.replaceAll("@CO",l),v=v.replaceAll("@CS",d),v=v.replaceAll("@RE",h),v=v.replaceAll("@RS",m),v=v.replaceAll("@OR",n),t.currentWordInstance+=3,v}function zc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=H(r[1]),l=H(r[2]),d=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?t.mulLeftShifts[l]:"",h=r[3];let m="";return m+=`				move.w	AK_OpInstance+@IN(a5),d5
`,m+=`				move.w	d5,d6
`,m+=`				ext.l	d6
`,m+=`				asr.w	#7,d5
`,Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?(m+=`				asl.w	@CS,d5
`,m+=`				ext.l	d5
`):l.includes("#")?m+=`				muls	@CO,d5
`:(m+=`				move.w	@CO,d4
`,m+=`				and.w	#255,d4
`,m+=`				muls	d4,d5
`),m+=`				sub.l	d5,d6
`,m+=`				move.w	@VL,d5
`,m+=`				asr.w	#7,d5
`,Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?(m+=`				asl.w	@CS,d5
`,m+=`				ext.l	d5
`):l.includes("#")?m+=`				muls	@CO,d5
`:(m+=`				move.w	@CO,d4
`,m+=`				and.w	#255,d4
`,m+=`				muls	d4,d5
`),m+=`				add.l	d6,d5
`,m+=`				cmp.l	#32767,d5
`,m=m+"				ble.s	.NoClampMaxOPF_"+t.localLabel+`
`,m+=`				move.w	#32767,d5
`,m=m+"				bra.s	.NoClampMinOPF_"+t.localLabel+`
`,m=m+".NoClampMaxOPF_"+t.localLabel+`
`,m+=`				cmp.l	#-32768,d5
`,m=m+"				bge.s	.NoClampMinOPF_"+t.localLabel+`
`,m+=`				move.w	#-32768,d5
`,m=m+".NoClampMinOPF_"+t.localLabel+`
`,m+=`				move.w	d5,AK_OpInstance+@IN(a5)
`,h==="0"?m+=`				move.w	d5,@OR
`:h==="1"&&(o!==n&&(m+=`				move.w	@VL,@OR
`),m+=`				sub.w	d5,@OR
`,m=m+"				bvc.s	.NoClampOPFMode1_"+t.localLabel+`
`,m+=`				spl		@OR
`,m+=`				ext.w	@OR
`,m+=`				eor.w	#$7fff,@OR
`,m=m+".NoClampOPFMode1_"+t.localLabel+`
`),m=m.replaceAll("@IN",a),m=m.replaceAll("@VL",o),m=m.replaceAll("@CO",l),m=m.replaceAll("@CS",d),m=m.replaceAll("@OR",n),t.currentWordInstance++,m}function Uc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=t.currentLargeBufferInstance*4096,l=String(o),d=H(r[1]),h=H(r[2]),m=h.includes("#"),u=H(r[3]),v=Object.prototype.hasOwnProperty.call(t.mulRightShifts,u)?t.mulRightShifts[u]:"";let y="";return y+=`				move.w	@VL,d4
`,u!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,u)?y+=`				asr.w	@GS,d4
`:u.includes("#")?(y+=`				muls	@GN,d4
`,y+=`				asr.l	#7,d4
`):(y+=`				move.w	@GN,d5
`,y+=`				and.w	#255,d5
`,y+=`				muls	d5,d4
`,y+=`				asr.l	#7,d4
`)),o===0?y+=`				move.l	a1,a4
`:o<32767?y+=`				lea		@IN2(a1),a4
`:(y+=`				move.l	a1,a4
`,y+=`				add.l	#@IN2,a4
`),y+=`				move.w	AK_OpInstance+@IN1(a5),d5
`,y+=`				move.w	d4,(a4,d5.w)
`,m?(y+=`				addq.w	#2,d5
`,y+=`				cmp.w	@DL<<1,d5
`,y=y+"				blt.s	.NoDelayReset_"+t.localLabel+`
`,y+=`				moveq	#0,d5
`,y=y+".NoDelayReset_"+t.localLabel+`
`,y+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`,y+=`				move.w	(a4,d5.w),@OR
`):(y+=`				move.w	@DL,d6
`,y+=`               cmp.w	#2047,d6
`,y=y+"				ble.s	.NoClampDelay_"+t.localLabel+`
`,y+=`				move.w  #2047,d6
`,y=y+".NoClampDelay_"+t.localLabel+`
`,y+=`				add.w	d6,d6
`,y+=`				addq.w	#2,d5
`,y+=`				cmp.w	d6,d5
`,y=y+"				blt.s	.NoDelayReset_"+t.localLabel+`
`,y+=`				moveq	#0,d5
`,y=y+".NoDelayReset_"+t.localLabel+`
`,y+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`,y+=`				move.w	(a4,d5.w),@OR
`),y=y.replaceAll("@IN1",a),y=y.replaceAll("@IN2",l),y=y.replaceAll("@VL",d),y=y.replaceAll("@DL",h),y=y.replaceAll("@GN",u),y=y.replaceAll("@GS",v),y=y.replaceAll("@OR",n),t.currentLargeBufferInstance++,t.currentWordInstance++,y}function Hc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=t.currentLargeBufferInstance*4096,l=String(o),d=H(r[1]),h=H(r[2]),m=h.includes("#"),u=H(r[3]),v=Object.prototype.hasOwnProperty.call(t.mulRightShifts,u)?t.mulRightShifts[u]:"",y=H(r[4]),A=Object.prototype.hasOwnProperty.call(t.mulRightShifts,y)?t.mulRightShifts[y]:"";let E="";return o===0?E+=`				move.l	a1,a4
`:o<32767?E+=`				lea		@IN2(a1),a4
`:(E+=`				move.l	a1,a4
`,E+=`				add.l	#@IN2,a4
`),E+=`				move.w	AK_OpInstance+@IN1(a5),d5
`,E+=`				move.w	(a4,d5.w),d4
`,u!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,u)?E+=`				asr.w	@FS,d4
`:u.includes("#")?(E+=`				muls	@FB,d4
`,E+=`				asr.l	#7,d4
`):(E+=`				move.w	@FB,d6
`,E+=`				and.w	#255,d6
`,E+=`				muls	d6,d4
`,E+=`				asr.l	#7,d4
`)),E+=`				add.w	@VL,d4
`,E=E+"				bvc.s	.CombAddNoClamp_"+t.localLabel+`
`,E+=`				spl		d4
`,E+=`				ext.w	d4
`,E+=`				eor.w	#$7fff,d4
`,E=E+".CombAddNoClamp_"+t.localLabel+`
`,E+=`				move.w	d4,(a4,d5.w)
`,m?(E+=`				addq.w	#2,d5
`,E+=`				cmp.w	@DL<<1,d5
`,E=E+"				blt.s	.NoCombReset_"+t.localLabel+`
`,E+=`				moveq	#0,d5
`,E=E+".NoCombReset_"+t.localLabel+`
`,E+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`):(E+=`				move.w	@DL,d6
`,E+=`               cmp.w	#2047,d6
`,E=E+"				ble.s	.NoClampComb_"+t.localLabel+`
`,E+=`				move.w  #2047,d6
`,E=E+".NoClampComb_"+t.localLabel+`
`,E+=`				add.w	d6,d6
`,E+=`				addq.w	#2,d5
`,E+=`				cmp.w	d6,d5
`,E=E+"				blt.s	.NoCombReset_"+t.localLabel+`
`,E+=`				moveq	#0,d5
`,E=E+".NoCombReset_"+t.localLabel+`
`,E+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`),y!=="#128"?Object.prototype.hasOwnProperty.call(t.mulRightShifts,y)?(E+=`				move.w	d4,@OR
`,E+=`				asr.w	@GS,@OR
`):y.includes("#")?(E+=`				move.w	d4,@OR
`,E+=`				muls	@GN,@OR
`,E+=`				asr.l	#7,@OR
`):(E+=`				move.w	@GN,d5
`,E+=`				and.w	#255,d5
`,E+=`				move.w	d4,@OR
`,E+=`				muls	d5,@OR
`,E+=`				asr.l	#7,@OR
`):E+=`				move.w	d4,@OR
`,E=E.replaceAll("@IN1",a),E=E.replaceAll("@IN2",l),E=E.replaceAll("@VL",d),E=E.replaceAll("@DL",h),E=E.replaceAll("@GN",y),E=E.replaceAll("@GS",A),E=E.replaceAll("@FB",u),E=E.replaceAll("@FS",v),E=E.replaceAll("@OR",n),t.currentLargeBufferInstance++,t.currentWordInstance++,E}function Gc(t,e,r){const n=H(e),a=H(r[0]),o=H(r[1]),l=Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?t.mulRightShifts[o]:"",d=H(r[2]),h=Object.prototype.hasOwnProperty.call(t.mulRightShifts,d)?t.mulRightShifts[d]:"",m=[557,593,641,677,709,743,787,809];let u="";u+=`				move.l	d7,-(sp)
`,u+=`				sub.l	a6,a6
`;for(let v=0;v<8;v++){const y=String(t.currentWordInstance*2),A=t.currentLargeBufferInstance*4096,E=String(A),S="#"+m[v];A===0?u+=`				move.l	a1,a4
`:A<32767?u+=`				lea		@IN2(a1),a4
`:(u+=`				move.l	a1,a4
`,u+=`				add.l	#@IN2,a4
`),u+=`				move.w	AK_OpInstance+@IN1(a5),d5
`,u+=`				move.w	(a4,d5.w),d4
`,o!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?u+=`				asr.w	@FS,d4
`:o.includes("#")?(u+=`				muls	@FB,d4
`,u+=`				asr.l	#7,d4
`):(u+=`				move.w	@FB,d6
`,u+=`				and.w	#255,d6
`,u+=`				muls	d6,d4
`,u+=`				asr.l	#7,d4
`)),u+=`				add.w	@VL,d4
`,u=u+"				bvc.s	.ReverbAddNoClamp_"+t.localLabel+"_"+v+`
`,u+=`				spl		d4
`,u+=`				ext.w	d4
`,u+=`				eor.w	#$7fff,d4
`,u=u+".ReverbAddNoClamp_"+t.localLabel+"_"+v+`
`,u+=`				move.w	d4,(a4,d5.w)
`,u+=`				addq.w	#2,d5
`,u+=`				cmp.w	@DL<<1,d5
`,u=u+"				ble.s	.NoReverbReset_"+t.localLabel+"_"+v+`
`,u+=`				moveq	#0,d5
`,u=u+".NoReverbReset_"+t.localLabel+"_"+v+`
`,u+=`				move.w  d5,AK_OpInstance+@IN1(a5)
`,d!=="#128"?(Object.prototype.hasOwnProperty.call(t.mulRightShifts,d)?(u+=`				move.w	d4,d7
`,u+=`				asr.w	@GS,d7
`):d.includes("#")?(u+=`				move.w	d4,d7
`,u+=`				muls	@GN,d7
`,u+=`				asr.l	#7,d7
`):(u+=`				move.w	@GN,d5
`,u+=`				and.w	#255,d5
`,u+=`				move.w	d4,d7
`,u+=`				muls	d5,d7
`,u+=`				asr.l	#7,d7
`),u+=`				add.w	d7,a6
`):u+=`				add.w	d4,a6
`,u=u.replaceAll("@IN1",y),u=u.replaceAll("@IN2",E),u=u.replaceAll("@VL",a),u=u.replaceAll("@DL",S),u=u.replaceAll("@GN",d),u=u.replaceAll("@GS",h),u=u.replaceAll("@FB",o),u=u.replaceAll("@FS",l),u=u.replaceAll("@OR",n),t.currentLargeBufferInstance++,t.currentWordInstance++}return u+=`				move.l	a6,d7
`,u+=`				cmp.l	#32767,d7
`,u=u+"				ble.s	.NoReverbMax_"+t.localLabel+`
`,u+=`				move.w	#32767,d7
`,u=u+"				bra.s	.NoReverbMin_"+t.localLabel+`
`,u=u+".NoReverbMax_"+t.localLabel+`
`,u+=`				cmp.l	#-32768,d7
`,u=u+"				bge.s	.NoReverbMin_"+t.localLabel+`
`,u+=`				move.w	#-32768,d7
`,u=u+".NoReverbMin_"+t.localLabel+`
`,u+=`				move.w	d7,@OR
`,u+=`				move.l	(sp)+,d7
`,u.replaceAll("@OR",n)}function Xc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=String(t.currentWordInstance*2+2),l=H(r[1]),d=H(r[2]);let h="";const m=d.includes("#");let u="";if(!m)u+=`				move.w	@STR,d4
`,u+=`				and.w	#255,d4
`,u+=`				muls	d4,d4
`,u+=`				asr.l	#2,d4
`;else{const v=Number.parseInt(r[2],10);h="#"+(v*v>>2)}return u+=`				sub.w	#1,AK_OpInstance+@IN1(a5)
`,u=u+"				bge.s	.SHNoStore_"+t.localLabel+`
`,u+=`				move.w	@VL,AK_OpInstance+@IN2(a5)
`,u=m?u+`				move.w	@STI,AK_OpInstance+@IN1(a5)
`:u+`				move.w	d4,AK_OpInstance+@IN1(a5)
`,u=u+".SHNoStore_"+t.localLabel+`
`,u+=`				move.w	AK_OpInstance+@IN2(a5),@OR
`,u=u.replaceAll("@IN1",a),u=u.replaceAll("@IN2",o),u=u.replaceAll("@STR",d),u=u.replaceAll("@STI",h),u=u.replaceAll("@VL",l),u=u.replaceAll("@OR",n),t.currentWordInstance+=2,u}function jc(t,e,r){const n=H(e),a=H(r[0]),o=H(r[1]),l=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,o)?t.mulLeftShifts[o]:"";let d="";return d+=`				move.w	@VL,d5
`,o.includes("#")?Object.prototype.hasOwnProperty.call(t.mulLeftShifts,o)?(d+=`				ext.l	d5
`,d+=`				asl.l	@GS,d5
`,d+=`				asr.l	#5,d5
`):(d+=`				muls	@GN,d5
`,d+=`				asr.l	#5,d5
`):(d+=`				move.w	@GN,d4
`,d+=`				and.w	#255,d4
`,d+=`				muls	d4,d5
`,d+=`				asr.l	#5,d5
`),d+=`				cmp.l	#32767,d5
`,d=d+"				ble.s	.NoClampMaxDist_"+t.localLabel+`
`,d+=`				move.w	#32767,d5
`,d=d+"				bra.s	.NoClampMinDist_"+t.localLabel+`
`,d=d+".NoClampMaxDist_"+t.localLabel+`
`,d+=`				cmp.l	#-32768,d5
`,d=d+"				bge.s	.NoClampMinDist_"+t.localLabel+`
`,d+=`				move.w	#-32768,d5
`,d=d+".NoClampMinDist_"+t.localLabel+`
`,d+=`				asr.w	#1,d5
`,d+=`				move.w	d5,@OR
`,d=d+"				bge.s	.DistNoAbs_"+t.localLabel+`
`,d+=`				neg.w	d5
`,d=d+".DistNoAbs_"+t.localLabel+`
`,d+=`				move.w	#32767,d6
`,d+=`				sub.w	d5,d6
`,d+=`				muls	d6,@OR
`,d+=`				swap	@OR
`,d+=`				asl.w	#3,@OR
`,d=d.replaceAll("@VL",a),d=d.replaceAll("@GN",o),d=d.replaceAll("@GS",l),d.replaceAll("@OR",n)}function Yc(t,e,r){const n=t.currentWordInstance*2,a=String(n),o=String(n+4),l=String(n+6),d=H(e),h=H(r[1]),m=H(r[2]),u=H(r[3]),v=H(r[4]),y=H(r[5]),A=H(r[6]),E=t.localLabel;let S="";return S+=`				move.l	AK_OpInstance+@IN1(a5),@OR
`,S+=`				move.w	AK_OpInstance+@IN2(a5),d4
`,S+="				beq.s	.ADSR_A_"+E+`
`,S+=`				subq.w	#1,d4
`,S+="				beq.s	.ADSR_D_"+E+`
`,S+=`				subq.w	#1,d4
`,S+="				beq.s	.ADSR_S_"+E+`
`,S+=".ADSR_R_"+E+`
`,S+=`				sub.l	@RA,@OR
`,S+="				bge.s	.ADSR_End_"+E+`
`,S+=`				moveq	#0,@OR
`,S+="				bra.s	.ADSR_End_"+E+`
`,S+=".ADSR_A_"+E+`
`,S+=`				add.l	@AA,@OR
`,S+=`				cmp.l	@PV,@OR
`,S+="				blt.s	.ADSR_End_"+E+`
`,S+=`				move.l	@PV,@OR
`,S+=`				move.w	#1,AK_OpInstance+@IN2(a5)
`,S+="				bra.s	.ADSR_End_"+E+`
`,S+=".ADSR_D_"+E+`
`,S+=`				sub.l	@DA,@OR
`,S+=`				cmp.l	@SLEV,@OR
`,S+="				bgt.s	.ADSR_End_"+E+`
`,S+=`				move.l	@SLEV,@OR
`,S+=`				move.l	@SLEN,AK_OpInstance+@IN3(a5)
`,S+=`				move.w	#2,AK_OpInstance+@IN2(a5)
`,S+="				bra.s	.ADSR_End_"+E+`
`,S+=".ADSR_S_"+E+`
`,S+=`				subq.l	#1,AK_OpInstance+@IN3(a5)
`,S+="				bge.s	.ADSR_End_"+E+`
`,S+=`				move.w	#3,AK_OpInstance+@IN2(a5)
`,S+=".ADSR_End_"+E+`
`,S+=`				move.l	@OR,AK_OpInstance+@IN1(a5)
`,S+=`				asr.l	#8,@OR
`,S=S.replaceAll("@IN1",a),S=S.replaceAll("@IN2",o),S=S.replaceAll("@IN3",l),S=S.replaceAll("@AA",h),S=S.replaceAll("@DA",m),S=S.replaceAll("@SLEV",u),S=S.replaceAll("@SLEN",v),S=S.replaceAll("@RA",y),S=S.replaceAll("@PV",A),S=S.replaceAll("@OR",d),t.currentWordInstance+=5,S}function Zc(t,e,r){const n=H(e),a=String(t.currentWordInstance*2),o=fn(r[1],4),l=Zr(Number.parseInt(r[2],10)),d=Zr(Number.parseInt(r[3],10)),h=Zr(Number.parseInt(r[4],10)),m=H(r[5]),u=m.includes("#")?Number.parseInt(r[5],10):0,v=Qc(t,r[1],[Number.parseInt(r[2],10),Number.parseInt(r[3],10),Number.parseInt(r[4],10)],m),y=v[1]||v[2]||v[3];if(t.wide)return Jc(t,n,a,o,[l,d,h],m,u,v);let A="";A+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,(v[0]||y)&&(A+=`				move.l	AK_SmpLen+@BS(a5),a6
`),v[0]&&(A+=`				moveq	#0,d6
`,A+=`				cmp.l	a6,d7
`,A=A+"				bge.s	.ChordEnd0_"+t.localLabel+`
`),A+=`				move.b	(a4,d7.l),d6
`,A+=`				ext.w	d6
`,v[0]&&(A=A+".ChordEnd0_"+t.localLabel+`
`),m.includes("#")?u!==0&&(u<=8?(A+=`				addq.w	@SH,a4
`,y&&(A+=`				subq.w	@SH,a6
`)):(A+=`				add.w	@SH,a4
`,y&&(A+=`				sub.w	@SH,a6
`))):(A+=`				move.w	@SH,d4
`,A+=`				and.w	#255,d4
`,A+=`				add.w	d4,a4
`,y&&(A+=`				sub.w	d4,a6
`)),A+=`				moveq	#0,d4
`;const E=(S,I)=>{A+=`				move.w	AK_OpInstance+AK_CHORD${S}+@IN(a5),d4
`,A+=`				add.l	@N${S},AK_OpInstance+AK_CHORD${S}+@IN(a5)
`,I&&(A+=`				cmp.l	a6,d4
`,A=A+`				bge.s	.ChordEnd${S}_`+t.localLabel+`
`),A+=`				move.b	(a4,d4.l),d5
`,A+=`				ext.w	d5
`,A+=`				add.w	d5,d6
`,I&&(A=A+`.ChordEnd${S}_`+t.localLabel+`
`)};return l!=="#0"&&E(1,v[1]),d!=="#0"&&d!==l&&E(2,v[2]),h!=="#0"&&h!==l&&h!==d&&E(3,v[3]),A+=`				move.w	#255,d5
`,A+=`				cmp.w	d5,d6
`,A=A+"				blt.s	.NoClampMaxChord_"+t.localLabel+`
`,A+=`				move.w	d5,d6
`,A=A+"				bra.s	.NoClampMinChord_"+t.localLabel+`
`,A=A+".NoClampMaxChord_"+t.localLabel+`
`,A+=`				not.w	d5
`,A+=`				cmp.w	d5,d6
`,A=A+"				bge.s	.NoClampMinChord_"+t.localLabel+`
`,A+=`				move.w	d5,d6
`,A=A+".NoClampMinChord_"+t.localLabel+`
`,A+=`				asl.w	#7,d6
`,A+=`				move.w	d6,@OR
`,A=A.replaceAll("@OR",n),A=A.replaceAll("@IN",a),A=A.replaceAll("@BS",o),A=A.replaceAll("@SH",m),A=A.replaceAll("@N1",l),A=A.replaceAll("@N2",d),A=A.replaceAll("@N3",h),t.currentWordInstance+=6,A}function Jc(t,e,r,n,a,o,l,d){const h=d[1]||d[2]||d[3];let m="";m+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,(d[0]||h)&&(m+=`				move.l	AK_SmpLen+@BS(a5),a6
`),d[0]&&(m+=`				moveq	#0,d6
`,m+=`				cmp.l	a6,d7
`,m+="				bge.s	.ChordEnd0_"+t.localLabel+`
`),m+=`				move.l	d7,d4
`,m+=`				add.l	d4,d4
`,m+=`				move.w	(a4,d4.l),d6
`,m+=`				asr.w	#1,d6
`,m+=`				ext.l	d6
`,d[0]&&(m+=".ChordEnd0_"+t.localLabel+`
`),o.includes("#")?l!==0&&(m+=l*2>8?"				add.w	#"+l*2+`,a4
`:"				addq.w	#"+l*2+`,a4
`,h&&(m+="				sub.w	#"+l+`,a6
`)):(m+=`				move.w	@SH,d4
`,m+=`				and.w	#255,d4
`,m+=`				add.w	d4,a4
`,m+=`				add.w	d4,a4
`,h&&(m+=`				sub.w	d4,a6
`));for(let u=0;u<3;u++){if(a[u]==="#0"||u>=1&&a[u]===a[0]||u===2&&a[u]===a[1])continue;const v="AK_OpInstance+AK_CHORD"+(u+1)+"+@IN(a5)";m+=`				moveq	#0,d4
`,m+="				move.w	"+v+`,d4
`,m+="				add.l	"+a[u]+","+v+`
`,d[u+1]&&(m+=`				cmp.l	a6,d4
`,m+="				bge.s	.ChordEnd"+(u+1)+"_"+t.localLabel+`
`),m+=`				add.l	d4,d4
`,m+=`				move.w	(a4,d4.l),d5
`,m+=`				asr.w	#1,d5
`,m+=`				ext.l	d5
`,m+=`				add.l	d5,d6
`,d[u+1]&&(m+=".ChordEnd"+(u+1)+"_"+t.localLabel+`
`)}return m+=`				move.w	d6,d5
`,m+=`				ext.l	d5
`,m+=`				cmp.l	d6,d5
`,m+="				beq.s	.NoClampChord_"+t.localLabel+`
`,m+=`				swap	d6
`,m+=`				eor.w	#$7fff,d6
`,m+=".NoClampChord_"+t.localLabel+`
`,m+=`				move.w	d6,@OR
`,m=m.replaceAll("@OR",e),m=m.replaceAll("@IN",r),m=m.replaceAll("@BS",n),m=m.replaceAll("@SH",o),t.currentWordInstance+=6,m}function Qc(t,e,r,n){const a=[0,271,287,304,322,342,362,383,406,430,456,483,512],o=[!0,!0,!0,!0],l=t.instrumentLengthInt.length-1,d=/^-?\d+$/.test(e)?Number.parseInt(e,10):-1;if(d<0||d>=l)return o;const h=t.instrumentLengthInt[l],m=t.instrumentLengthInt[d],u=n.includes("#")?Number.parseInt(n.substring(1),10):255;o[0]=h>m;for(let v=0;v<3;v++)o[v+1]=Math.trunc((h-1)*a[r[v]]/256)>=m-u;return o}function dr(t,e,r,n){return t.wide?"				add.l	"+e+`,a4
				move.w	`+(r===""?"":String(Number.parseInt(r,10)*2))+"(a4,"+e+".l),"+n+`
`:"				move.b	"+r+"(a4,"+e+".l),"+n+`
				asl.w	#8,`+n+`
`}function ed(t,e,r){if(r.length>3&&r[3]!=="0")return wo(t,e,r,!1);const n=H(e),a=fn(r[1],4),o=H(r[2]),l=o.includes("#")?Number.parseInt(r[2],10):0;let d="";return l>0&&(d+=`				move.l	d7,d6
`,d=l>8?d+`				add.l	@OS,d6
`:d+`				addq.l	@OS,d6
`),d+=`				moveq	#0,@OR
`,d=l<=0?d+`				cmp.l	AK_SmpLen+@BS(a5),d7
`:d+`				cmp.l	AK_SmpLen+@BS(a5),d6
`,d=d+"				bge.s	.NoClone_"+t.localLabel+`
`,d+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,d+=dr(t,l>0?"d6":"d7","","@OR"),d=d+".NoClone_"+t.localLabel+`
`,d=d.replaceAll("@OR",n),d=d.replaceAll("@BS",a),d.replaceAll("@OS",o)}function td(t,e,r){if(r.length>3&&r[3]!=="0")return wo(t,e,r,!0);const n=H(e),a=fn(r[1],4),o=H(r[2]),l=o.includes("#")?Number.parseInt(r[2],10):0;let d="";return d+=`				move.l	d7,d6
`,l>0&&(d=l>8?d+`				add.l	@OS,d6
`:d+`				addq.l	@OS,d6
`),d+=`				moveq	#0,@OR
`,d+=`				cmp.l	AK_SmpLen+@BS(a5),d6
`,d=d+"				bge.s	.NoCloneR_"+t.localLabel+`
`,d+=`				move.l	AK_SmpAddr+@BS+4(a5),a4
`,d+=`				neg.l	d6
`,d+=dr(t,"d6","-1","@OR"),d=d+".NoCloneR_"+t.localLabel+`
`,d=d.replaceAll("@OR",n),d=d.replaceAll("@BS",a),d.replaceAll("@OS",o)}function wo(t,e,r,n){const a=H(e),o=fn(r[1],4),l=H(r[2]),d=l.includes("#")?Number.parseInt(r[2],10):0,h=H(r[3]),m=String(t.currentWordInstance*2);let u="";if(h.includes("#")||(u+=`				move.w	@TR,d5
`,u+=`				ext.l	d5
`,u=u+"				bmi.s	.CloneTrNeg_"+t.localLabel+`
`,u+=`				add.l	d5,d5
`,u=u+".CloneTrNeg_"+t.localLabel+`
`,u+=`				add.l	#65536,d5
`),u+=`				move.l	AK_OpInstance+@IN(a5),d6
`,u+=`				clr.w	d6
`,u+=`				swap	d6
`,d>0&&(u=d>8?u+`				add.l	@OS,d6
`:u+`				addq.l	@OS,d6
`),u+=`				moveq	#0,@OR
`,u+=`				cmp.l	AK_SmpLen+@BS(a5),d6
`,u=u+"				bge.s	.NoCloneT_"+t.localLabel+`
`,!h.includes("#"))u+=`				add.l	d5,AK_OpInstance+@IN(a5)
`;else{const v=Number.parseInt(r[3],10);u=u+"				add.l	#"+(65536+(v<0?v:2*v))+`,AK_OpInstance+@IN(a5)
`}return n?(u+=`				move.l	AK_SmpAddr+@BS+4(a5),a4
`,u+=`				neg.l	d6
`,u+=dr(t,"d6","-1","@OR")):(u+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,u+=dr(t,"d6","","@OR")),u=u+".NoCloneT_"+t.localLabel+`
`,u=u.replaceAll("@OR",a),u=u.replaceAll("@BS",o),u=u.replaceAll("@OS",l),u=u.replaceAll("@TR",h),u=u.replaceAll("@IN",m),t.currentWordInstance+=2,u}function nd(t,e,r){const n=H(e),a=fn(r[1],4),o=parseInt(r[1],10);if(o<t.externalSampleAdpcm.length&&t.externalSampleAdpcm[o])return rd(t,n,a);let l="";return l+=`				moveq	#0,@OR
`,l+=`				cmp.l	AK_ExtSmpLen+@BS(a5),d7
`,l=l+"				bge.s	.NoCloneIS_"+t.localLabel+`
`,l+=`				move.l	AK_ExtSmpAddr+@BS(a5),a4
`,l+=`				move.b	(a4,d7.l),@OR
`,l+=`				asl.w	#8,@OR
`,l=l+".NoCloneIS_"+t.localLabel+`
`,l=l.replaceAll("@OR",n),l.replaceAll("@BS",a)}function rd(t,e,r){const n=t.currentWordInstance*2;t.usedAdpcm=!0;let a="";return a+=`				moveq	#0,@OR
`,a+=`				cmp.l	AK_ExtSmpLen+@BS(a5),d7
`,a=a+"				bge.s	.NoAdpcmIS_"+t.localLabel+`
`,a+=`				move.l	AK_ExtSmpAddr+@BS(a5),a4
`,a+=`				lea		AK_OpInstance+@IN(a5),a6
`,a+=`				bsr		AK_AdpcmNext
`,a+=`				move.w	d6,@OR
`,t.wide||(a+=`				clr.b	@OR
`),a=a+".NoAdpcmIS_"+t.localLabel+`
`,a=a.replaceAll("@OR",e),a=a.replaceAll("@BS",r),a=a.replaceAll("@IN",String(n)),t.currentWordInstance+=2,a}function sd(t,e,r,n){const a=fn(n,4),o=Number.parseInt(e,10),l=Number.parseInt(r,10),d=Math.min(o,l);if(d<=0)return`				; no crossfade: the loop starts at the beginning of the sample
`;const h=l+o-d,m=Math.trunc(8388352/d);t.fineProgressLength+=d;let u="";u+=d<=127?`				moveq	#@FD,d7
`:`				move.l	#@FD,d7
`,u+=`				move.l	AK_SmpAddr+@IN(a5),a0
`;const v=t.wide?h*2:h,y=t.wide?o*2:o;return u=v>=32768?u+`				add.l	#@ST,a0
`:u+`				lea		@ST(a0),a0
`,y<=32768?u+=`				lea		-@RL(a0),a1
`:(u+=`				move.l	a0,a1
`,u+=`				sub.l	#@RL,a1
`),u+=`				moveq	#0,d4
`,u+=`				move.l	#32767<<8,d5
`,u+=`				move.l	#@DT,d6
`,u=u+".LoopGen_"+n+`
`,u+=`				move.l	d4,d2
`,u+=`				asr.l	#8,d2
`,u+=`				move.l	d5,d3
`,u+=`				asr.l	#8,d3
`,t.wide?(u+=`				move.w	(a0),d0
`,u+=`				move.w	(a1)+,d1
`):(u+=`				move.b	(a0),d0
`,u+=`				move.b	(a1)+,d1
`,u+=`				ext.w	d0
`,u+=`				ext.w	d1
`),u+=`				muls	d3,d0
`,u+=`				muls	d2,d1
`,u+=`				add.l	d1,d0
`,u+=`				add.l	d0,d0
`,u+=`				swap	d0
`,u+=t.wide?`				move.w	d0,(a0)+
`:`				move.b	d0,(a0)+
`,u+=`				add.l	d6,d4
`,u+=`				sub.l	d6,d5
`,u+=`
`,u+=`				ifne	AK_USE_PROGRESS
`,u+=`					ifne	AK_FINE_PROGRESS
`,u+=`						addq.l	#1,(a3)
`,u+=`					endif
`,u+=`				endif
`,u+=`
`,u+=`				subq.l	#1,d7
`,u=u+"				bne.s	.LoopGen_"+n+`
`,u=u.replaceAll("@IN",a),u=u.replaceAll("@FD",String(d)),u=u.replaceAll("@ST",String(v)),u=u.replaceAll("@RL",String(y)),u.replaceAll("@DT",String(m))}function ad(t,e,r){const n=H(e),a=parseInt(r[1],10),o=parseInt(r[2],10),l=t.currentWordInstance*2,d=y=>"AK_OpInstance+"+(l+y)+"(a5)",h=y=>4+y*20,m=new Map,u=[!1,!1,!1,!1];for(let y=0;y<o;y++){const A=3+y*5,E=[0,1,2,3,4].map(S=>parseInt(r[A+S],10));m.has(E[0])||m.set(E[0],[]),m.get(E[0]).push(E),u[E[1]]=!0}let v="";v+="				tst.w	"+d(0)+`
`,v+="				bne.w	.MixNoRow_"+t.localLabel+`
`,v+="				move.w	"+d(2)+`,d4
`,v+=`				cmp.w	#16,d4
`,v+="				bhs.w	.MixNoRow_"+t.localLabel+`
`,v+="				addq.w	#1,"+d(2)+`
`,v+="				move.w	#"+a+","+d(0)+`
`;for(const y of[...m.keys()].sort((A,E)=>A-E)){v+="				cmp.w	#"+y+`,d4
`,v+="				bne.w	.MixRow"+y+"_"+t.localLabel+`
`;for(const A of m.get(y)){const E=h(A[1]);if(A[2]<0){v+="				clr.l	"+d(E+4)+`
`;continue}v+="				move.l	AK_SmpAddr+"+A[2]*4+"(a5),"+d(E)+`
`,v+="				move.l	AK_SmpLen+"+A[2]*4+"(a5),"+d(E+4)+`
`,v+="				clr.l	"+d(E+8)+`
`,v+="				move.l	#"+A[3]+","+d(E+12)+`
`,v+="				move.w	#"+A[4]+","+d(E+16)+`
`}v+=".MixRow"+y+"_"+t.localLabel+`
`}v+=".MixNoRow_"+t.localLabel+`
`,v+="				subq.w	#1,"+d(0)+`
`,v+=`				moveq	#0,d5
`;for(let y=0;y<4;y++){if(!u[y])continue;const A=h(y);v+="				move.l	"+d(A+8)+`,d6
`,v+=`				clr.w	d6
`,v+=`				swap	d6
`,v+="				cmp.l	"+d(A+4)+`,d6
`,v+="				bge.s	.MixVoice"+y+"_"+t.localLabel+`
`,v+="				move.l	"+d(A)+`,a4
`,t.wide?(v+=`				add.l	d6,a4
`,v+=`				move.w	(a4,d6.l),d4
`):(v+=`				move.b	(a4,d6.l),d4
`,v+=`				ext.w	d4
`),v+="				muls	"+d(A+16)+`,d4
`,v+=`				add.l	d4,d5
`,v+="				move.l	"+d(A+12)+`,d6
`,v+="				add.l	d6,"+d(A+8)+`
`,v+=".MixVoice"+y+"_"+t.localLabel+`
`}return v+=t.wide?`				asr.l	#6,d5
`:`				asl.l	#2,d5
`,v+=`				cmp.l	#32767,d5
`,v+="				ble.s	.MixNoMax_"+t.localLabel+`
`,v+=`				move.w	#32767,d5
`,v+="				bra.s	.MixDone_"+t.localLabel+`
`,v+=".MixNoMax_"+t.localLabel+`
`,v+=`				cmp.l	#-32768,d5
`,v+="				bge.s	.MixDone_"+t.localLabel+`
`,v+=`				move.w	#-32768,d5
`,v+=".MixDone_"+t.localLabel+`
`,v+=`				move.w	d5,@OR
`,v=v.replaceAll("@OR",n),t.currentWordInstance+=42,v}const Y=t=>"				"+t+`
`;function od(t,e,r,n){const a=n.indexOf("("),o=n.lastIndexOf(")"),l=n.substring(a+1,o),d=l.indexOf(","),h=H(l.substring(0,d).trim()),m=l.substring(d+1),u=Tn(m);if(!u.ok)throw new Error(`Error in bytebeat formula '${m}': ${u.error}`);const v=H(e),y={n:0},A=S=>".BB"+S+"_"+t.localLabel+"_"+y.n++;let E=Tt(u.node,A);return E+=Y("lsl.w	#8,d4"),E+=Y("eor.w	#$8000,d4"),h==="#128"?E+Y("move.w	d4,"+v):Object.prototype.hasOwnProperty.call(t.mulRightShifts,h)?(E+=Y("asr.w	"+t.mulRightShifts[h]+",d4"),E+Y("move.w	d4,"+v)):(h.includes("#")?E+=Y("muls	"+h+",d4"):(E+=Y("move.w	"+h+",d5"),E+=Y("and.w	#255,d5"),E+=Y("muls	d5,d4")),E+=Y("asr.l	#7,d4"),E+Y("move.w	d4,"+v))}function id(t){return t.op==="Const"?"#"+t.value:t.op==="T"?"d7":null}function Tt(t,e){switch(t.op){case"Const":return Y(t.value<128?"moveq	#"+t.value+",d4":"move.w	#"+t.value+",d4");case"T":return Y("move.w	d7,d4");case"Neg":return Tt(t.a,e)+Y("neg.w	d4");case"Not":return Tt(t.a,e)+Y("not.w	d4");case"LogNot":return Tt(t.a,e)+Y("tst.w	d4")+Y("seq	d4")+Y("and.w	#1,d4");case"Cond":{const r=e("Else"),n=e("End");let a=Tt(t.a,e)+Y("tst.w	d4")+Y("beq	"+r);return a=a+Tt(t.b,e)+Y("bra	"+n),a+r+`
`+Tt(t.c,e)+n+`
`}default:{let r=id(t.b),n=Tt(t.a,e);r===null&&(n+=Y("move.w	d4,-(sp)"),n+=Tt(t.b,e),n+=Y("move.w	d4,d5"),n+=Y("move.w	(sp)+,d4"),r="d5");const a=r.startsWith("#"),o=a?t.b.value:0;switch(t.op){case"Add":return n+Y("add.w	"+r+",d4");case"Sub":return n+Y("sub.w	"+r+",d4");case"Mul":return n+Y("mulu.w	"+r+",d4");case"And":return n+Y("and.w	"+r+",d4");case"Or":return n+Y("or.w	"+r+",d4");case"Xor":return n+Y("eor.w	"+r+",d4");case"Shl":case"Shr":{const l=t.op==="Shl"?"lsl.w	":"lsr.w	";if(!a)return n+Y(l+r+",d4");let d=o&63;if(d===0)return n;if(d>=16)return n+Y("moveq	#0,d4");for(;d>8;)n+=Y(l+"#8,d4"),d-=8;return n+Y(l+"#"+d+",d4")}case"Div":case"Mod":{const l=(t.op==="Mod"?Y("swap	d6"):"")+Y("move.w	d6,d4"),d=Y("moveq	#0,d6")+Y("move.w	d4,d6")+Y("divu.w	"+r+",d6")+l;if(a)return n+(o===0?Y("moveq	#0,d4"):d);const h=e("Div0"),m=e("DivEnd");return n=n+Y("tst.w	"+r)+Y("beq.s	"+h)+d+Y("bra.s	"+m),n+h+`
`+Y("moveq	#0,d4")+m+`
`}case"LogAnd":case"LogOr":{const l=t.op==="LogAnd";return a?l&&o===0?n+Y("moveq	#0,d4"):!l&&o!==0?n+Y("moveq	#1,d4"):n+Y("tst.w	d4")+Y("sne	d4")+Y("and.w	#1,d4"):(n=n+Y("tst.w	d4")+Y("sne	d6")+Y("tst.w	"+r)+Y("sne	d4"),n+Y((l?"and.b	":"or.b	")+"d6,d4")+Y("and.w	#1,d4"))}default:{const l=t.op==="Lt"?"scs":t.op==="Le"?"sls":t.op==="Gt"?"shi":t.op==="Ge"?"scc":t.op==="Eq"?"seq":"sne";return n+Y("cmp.w	"+r+",d4")+Y(l+"	d4")+Y("and.w	#1,d4")}}}}}const ld=[{match:"bytebeat(",gen:od},{match:"vol(",gen:Cc},{match:"osc_saw(",gen:Tc},{match:"osc_tri(",gen:Oc},{match:"osc_sine(",gen:Mc},{match:"osc_pulse(",gen:Pc},{match:"osc_noise(",gen:Dc},{match:"sh(",gen:Xc},{match:"envd(",gen:Kc},{match:"enva(",gen:Bc},{match:"mul(",gen:Wc},{match:"add(",gen:Vc},{match:"ctrl(",gen:Fc},{match:"dly_cyc(",gen:Uc},{match:"cmb_flt_n(",gen:Hc},{match:"reverb(",gen:Gc},{match:"sv_flt_n(",gen:qc},{match:"onepole_flt(",gen:zc},{match:"chordgen(",gen:Zc},{match:"clone(",gen:ed},{match:"clone_reverse(",gen:td},{match:"samplemixer(",gen:ad},{match:"imported_sample(",gen:nd},{match:"distortion(",gen:jc},{match:"adsr(",gen:Yc}];function cd(t,e,r,n){for(const{match:a,gen:o}of ld)if(e.includes(a))return o(t,r,n,e);return""}function dd(t){let e="";if(e+=`; Option -unz: 16 bit samples (signed words), one routine per instrument.
`,e+=`; Call 'ak_generate_instrument_N' with the following registers set:
`,e+=`; a0 = Address of the sample of this instrument (2 bytes per sample, see AK_SamLengths)
`,e+=`; a1 = %LARGEBUFFSIZE% Bytes Temporary Work Buffer Address (need not be cleared)
`,e+=`; a6 = Player data: pd_VirtInstTable (addresses of the 31 samples), pd_ExtSampleTable
`,e+=";      (addresses of the "+t.externalSlots+` external samples) and the variables at the end of this file
`,e+=`; d0-d7/a0/a1/a3/a4 are changed, a2/a5/a6 are not used. A routine reads the samples
`,e+=`; it depends on (see AK_SampleGenerators): they have to be rendered before it.
`,e+=`; Call 'ak_delta_decode_extsamples' once with a0 = External Samples Address.
`,e+=`;
`,t.externalSampleTotalLength>0){e+=`; External samples (offset in the block of AK_EXT_SMP_LEN bytes):
`;let r=0,n=t.externalDeltaLength;for(let a=0;a<t.externalSampleLengthInt.length;a++){const o=t.externalSampleLengthInt[a];if(o===0)continue;const l=t.externalSampleAdpcm[a],d=l?Math.trunc((o+1)/2):o;e+="; "+(a+1)+": offset "+(l?n:r)+", "+d+" bytes"+(l?" (4 bit ADPCM, "+o+" samples)":"")+`
`,l?n+=d:r+=d}e+=`;
`}return e+=at(),e+=`
`,e+=`AK_TMP_MEMORY_SIZE		equ %LARGEBUFFSIZE%
`,e+=`
`,e+="AK_EXT_SMP_LEN			equ "+t.externalSampleTotalLength+`
`,e+=`AK_VERSION				equ 123
`,e+=`AK_16BIT				equ 1		; 16 bit samples (signed words)
`,e+=`
`,e+=`ak_delta_decode_extsamples:
`,t.externalDeltaLength>0&&(e+=`				; Convert external samples from stored deltas
`,e+=t.externalAdpcm?"				move.w	#"+t.externalDeltaLength+`-1,d7
`:`				move.w	#AK_EXT_SMP_LEN-1,d7
`,e+=`				moveq	#0,d0
`,e+=`.DeltaLoop		add.b	(a0),d0
`,e+=`				move.b	d0,(a0)+
`,e+=`				dbra	d7,.DeltaLoop
`),e+=`				rts
`,e+`
`}function Jr(t,e){const r=Math.trunc(Number.parseInt(e,10)/4);return r>=t.length?0:t[r]}const cn="[\\p{L}\\p{Mn}\\p{Nd}\\p{Pc}]",ud=new RegExp(`(?<![${cn.slice(1,-1)}$.])a[23](?!${cn})`,"u"),fd=new RegExp(`(?<![${cn.slice(1,-1)}$.])a6(?!${cn})`,"gu"),md=new RegExp(`(?<![${cn.slice(1,-1)}$.])a5(?!${cn})`,"gu");function pd(t,e){const r=[];let n=0;for(const a of e.split(`
`)){let o=a;const l=o.trim();if(n>0){l.startsWith("ifne")||l.startsWith("ifeq")?n++:l==="endif"&&n--;continue}if(l.startsWith("ifne")&&l.endsWith("AK_USE_PROGRESS")){n=1;continue}if(!l.startsWith(";")){if(ud.test(o))throw new Error("-unz: a2/a3 is used by the generated code: "+l);if(o=o.replace(fd,"a3"),o=o.replace(md,"a6"),o=o.replace(/^(\s*)move\.l\tAK_SmpAddr\+(\d+)\+4\(a6\),(a\d)$/u,(d,h,m,u)=>h+"move.l	AK_SmpAddr+"+m+"(a6),"+u+`
`+h+"add.l	#"+Jr(t.instrumentLengthInt,m)*2+","+u),o=o.replace(/AK_SmpAddr\+(\d+)\(a6\)/gu,(d,h)=>"pd_VirtInstTable+"+Math.trunc(Number.parseInt(h,10)/4)+"*4(a6)"),o=o.replace(/AK_ExtSmpAddr\+(\d+)\(a6\)/gu,(d,h)=>"pd_ExtSampleTable+"+Math.trunc(Number.parseInt(h,10)/4)+"*4(a6)"),o=o.replace(/AK_SmpLen\+(\d+)\(a6\)/gu,(d,h)=>"#"+Jr(t.instrumentLengthInt,h)),o=o.replace(/AK_ExtSmpLen\+(\d+)\(a6\)/gu,(d,h)=>"#"+Jr(t.externalSampleLengthInt,h)),o.includes("AK_SmpAddr")||o.includes("AK_SmpLen")||o.includes("AK_ExtSmp"))throw new Error("-unz: not mapped: "+l)}r.push(o)}return r.join(`
`)}function hd(t){let e="";e+=`				rsreset
`,e+=`AK_LPF			rs.w	1
`,e+=`AK_HPF			rs.w	1
`,e+=`AK_BPF			rs.w	1
`,e+=`				rsreset
`,e+=`AK_CHORD1		rs.l	1
`,e+=`AK_CHORD2		rs.l	1
`,e+=`AK_CHORD3		rs.l	1
`,e+=`
`,e+="; The player data (a6) holds pd_VirtInstTable (rs.l 31), pd_ExtSampleTable (rs.l "+t.externalSlots+`) and
`,e+="; these variables."+(t.usedNoise?" AK_NoiseSeeds start with $67452301, $efcdab89, $00000000.":"")+`
`,e+=`				IF	0	; move to pd structure!
`,t.usedNoise&&(e+=`AK_NoiseSeeds	rs.l	3
`),e+=`AK_OpInstance	rs.w    %MAXWORDINSTANCES%
`,e+=`AK_EnvDValue	rs.l	%MAXENVDINSTANCES%
`,e+=`				ENDC
`,e+=`
`,e+=`AK_SamLengths:
`;for(let r=0;r<31;r++){const n=r<t.instrumentLengthInt.length?t.instrumentLengthInt[r]:0;e+="				dc.l	$"+cr(n)+"*2		; Instrument "+(r+1)+` Length 
`}for(let r=0;r<t.externalSlots;r++){const n=r<t.externalSampleLengthInt.length?t.externalSampleLengthInt[r]:0;e+="				dc.l	$"+cr(n)+"*2		; External Sample "+(r+1)+` Length 
`}return e}function gd(t){let e="";e+=`				IF	0	; copy to where you want to have it!
`,e+=`AK_SampleGenerators:
`;for(const r of t.unzInstruments){e+="				dc.w	"+r+",ak_generate_instrument_"+r+"-AK_SampleGenerators";const n=t.unzDepends.get(r);n.length>0&&(e+="	; Depending on "+n.join(", ")),e+=`
`}for(let r=0;r<t.unzInstruments.length;r+=8)e+="				dc.w	"+t.unzInstruments.slice(r,r+8).map(n=>String(-n)).join(",")+`
`;return e+=`				dc.w	0
`,e+`				ENDC
`}function vd(){return`AK_AdpcmNext:
				move.l	d7,d4
				lsr.l	#1,d4
				move.b	(a4,d4.l),d4
				btst	#0,d7
				bne.s	.AdpcmLo
				lsr.b	#4,d4
.AdpcmLo		moveq	#7,d6
				and.w	d4,d6
				move.w	2(a6),d5
				add.w	#127,d5
				add.w	d6,d6
				addq.w	#1,d6
				mulu	d5,d6
				lsr.l	#3,d6
				btst	#3,d4
				beq.s	.AdpcmPos
				neg.l	d6
.AdpcmPos		move.w	(a6),a4
				add.l	a4,d6
				cmp.l	#32767,d6
				ble.s	.AdpcmNoMax
				move.w	#32767,d6
				bra.s	.AdpcmValue
.AdpcmNoMax		cmp.l	#-32768,d6
				bge.s	.AdpcmValue
				move.w	#-32768,d6
.AdpcmValue		move.w	d6,(a6)
				and.w	#7,d4
				move.b	.AdpcmSteps(pc,d4.w),d4
				mulu	d4,d5
				lsr.l	#6,d5
				cmp.l	#24576,d5
				bls.s	.AdpcmNoStepMax
				move.w	#24576,d5
.AdpcmNoStepMax	cmp.w	#127,d5
				bhs.s	.AdpcmStepOk
				moveq	#127,d5
.AdpcmStepOk	sub.w	#127,d5
				move.w	d5,2(a6)
				rts
.AdpcmSteps		dc.b	57,57,57,57,77,102,128,153

`}function wd(t){let e="";if(e+=`AK_ResetVars:
`,e+=`				moveq   #0,d1
`,e+=`				moveq   #0,d2
`,e+=`				moveq   #0,d3
`,t.maxLargeBufferInstance>0&&(e+=`				move.w  d0,d7
`,e+=`				beq.s	.NoClearDelay
`,e+=`				lsl.w	#8,d7
`,e+=`				subq.w	#1,d7
`,e+=`				move.l  a1,a6
`,e+=`.ClearDelayLoop
`,e+=`				move.l  d1,(a6)+
`,e+=`				move.l  d1,(a6)+
`,e+=`				move.l  d1,(a6)+
`,e+=`				move.l  d1,(a6)+
`,e+=`				dbra	d7,.ClearDelayLoop
`,e+=`.NoClearDelay
`),e+=`				moveq   #0,d0
`,(t.maxWordInstance>0||t.maxEnvdInstance>0)&&(e+=`				lea		AK_OpInstance(a5),a6
`),t.maxWordInstance>0)for(let r=0;r<Math.floor(t.maxWordInstance/2);r++)e+=`				move.l	d0,(a6)+
`;if(t.maxEnvdInstance>0)if(t.maxEnvdInstance===1)e+=`				move.l  #32767<<16,(a6)+
`;else{e+=`				move.l  #32767<<16,d6
`;for(let r=0;r<t.maxEnvdInstance;r++)e+=`				move.l	d6,(a6)+
`}return e+`				rts
`}function bd(t){let e="";e+=`				rsreset
`,e+=`AK_LPF			rs.w	1
`,e+=`AK_HPF			rs.w	1
`,e+=`AK_BPF			rs.w	1
`,e+=`				rsreset
`,e+=`AK_CHORD1		rs.l	1
`,e+=`AK_CHORD2		rs.l	1
`,e+=`AK_CHORD3		rs.l	1
`,e+=`				rsreset
`,e+=`AK_SmpLen		rs.l	31
`,e+="AK_ExtSmpLen	rs.l	"+t.externalSlots+`
`,t.usedNoise&&(e+=`AK_NoiseSeeds	rs.l	3
`),e+=`AK_SmpAddr		rs.l	31
`,e+="AK_ExtSmpAddr	rs.l	"+t.externalSlots+`
`,e+=`AK_OpInstance	rs.w    %MAXWORDINSTANCES%
`,e+=`AK_EnvDValue	rs.l	%MAXENVDINSTANCES%
`,e+=`AK_VarSize		rs.w	0
`,e+=`
`,e+=`AK_Vars:
`;for(let r=0;r<31;r++)r>=t.instrumentLength.length?e+="				dc.l	$00000000		; Instrument "+(r+1)+` Length 
`:e+="				dc.l	$"+cr(t.instrumentLengthInt[r])+"		; Instrument "+(r+1)+` Length 
`;for(let r=0;r<t.externalSlots;r++)r>=t.externalSampleLength.length?e+="				dc.l	$00000000		; External Sample "+(r+1)+` Length 
`:e+="				dc.l	$"+cr(t.externalSampleLengthInt[r])+"		; External Sample "+(r+1)+` Length 
`;return t.usedNoise&&(e+=`				dc.l	$67452301		; AK_NoiseSeed1
`,e+=`				dc.l	$efcdab89		; AK_NoiseSeed2
`,e+=`				dc.l	$00000000		; AK_NoiseSeed3
`),e+`				ds.b	AK_VarSize-AK_SmpAddr
`}function yd(t,e,r){let n="";if(n+=at(),n+=`;
`,n+=`; Generated with Aklang2Asm V1.23, by Dan/Lemon. 2021-2024.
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
`,n+=`; What's new in V1.11?
`,n+=`; - Added value clamping to mode 1 of one-pole filter
`,n+=`;
`,n+=`; What's new in V1.12?
`,n+=`; - Clone sample: optional transpose (-32768..32767 = -1..+1 octave, immediate or V1-V4)
`,n+=`;
`,n+=`; What's new in V1.13?
`,n+=`; - Sample mixer: plays a 4 track pattern of other instruments into a sample
`,n+=`;
`,n+=`; What's new in V1.14?
`,n+=`; - Loop generator: the loop may be longer than the part in front of it (crossfade =
`,n+=`;   min(repeat length, repeat offset)), constant step instead of divs (no overflow below 257)
`,n+=`;
`,n+=`; What's new in V1.15?
`,n+=`; - Up to 12 external samples; "<length>a" in the script = 4 bit ADPCM (Yamaha style),
`,n+=`;   stored after the delta samples and decoded while imported_sample plays it
`,n+=`;
`,n+=`; What's new in V1.16?
`,n+=`; - AK_TMP_LEN: size of the temporary work buffer (a1)
`,n+=`; - Option -e (early play): the first word of each sample is cleared right after it is
`,n+=`;   rendered, so a player can start before all samples are rendered
`,n+=`;
`,n+=`; What's new in V1.17?
`,n+=`; - bytebeat(gain, formula): an unsigned 16 bit formula over t (the sample number) makes
`,n+=`;   the sample, the low byte of the result is played (experimental)
`,n+=`; - AK_VERSION (117) for players that need a minimum version; unknown operators give a warning
`,n+=`;
`,n+=`; What's new in V1.18?
`,n+=`; - Option -16: AK_Generate renders 16 bit samples (signed words, AK_16BIT equ 1). The
`,n+=`;   sample buffer is twice as large (AK_SMP_LEN), clone, chord generator, sample mixer and
`,n+=`;   loop generator work on the 16 bit samples, the first word of a sample is not cleared.
`,n+=`;   External samples stay 8 bit. Lengths (AK_SmpLen, progress) count samples in both modes.
`,n+=`;
`,n+=`; What's new in V1.19?
`,n+=`; - Option -unz: 16 bit samples for the UNZ player of Platon42: one routine per instrument
`,n+=`;   (ak_generate_instrument_N), variables and sample addresses in the structure of the player
`,n+=`;
`,n+=`; What's new in V1.20?
`,n+=`; - 16 bit samples (-16, -unz): an ADPCM imported sample is the 16 bit value of the decoder
`,n+=`;   (the 8 bit code takes its high byte as before)
`,n+=`;
`,n+=`; What's new in V1.22?
`,n+=`; - Option -arm: ARM code for the Acorn Archimedes (a port of akp2arc.py by kieran/Bitshifters)
`,n+=`;
`,n+=`; What's new in V1.21?
`,n+=`; - Chord generator: a voice that has passed the end of the source sample is silent (it read
`,n+=`;   the memory behind the sample, i.e. the next instrument). -unz did that already.
`,n+=`;
`,n+=`; What's new in V1.23?
`,n+=`; - Delay with a gain of 1, 2, 4 ... 64: the shift wrote 'asr.w #n,@d4' (thanks Platon42)
`,n+=`; - Chord generator: the end check of V1.21 only for the voices that can reach the end of
`,n+=`;   their source (known from the lengths); 16 bit: shorter limit to a word
`,n+=`;
`,t.unz)n+=dd(t);else{if(n+=`; Call 'AK_Generate' with the following registers set:
`,n+=`; a0 = Sample Buffer Start Address (AK_SMP_LEN bytes)
`,n+=`; a1 = %LARGEBUFFSIZE% Bytes Temporary Work Buffer Address (can be freed after sample rendering complete)
`,n+=`; a2 = External Samples Address (need not be in chip memory, and can be freed after sample rendering complete)
`,n+=`; a3 = Rendering Progress Address (2 modes available... see below)
`,n+=`;
`,n+=`; AK_FINE_PROGRESS equ 0 = rendering progress as a byte (current instrument number)
`,n+=`; AK_FINE_PROGRESS equ 1 = rendering progress as a long (current sample byte)
`,n+=`;
`,n+=at(),n+=`
`,n+="AK_USE_PROGRESS			equ "+(t.useProgress?"1":"0")+`
`,n+="AK_FINE_PROGRESS		equ "+(t.useFineProgress?"1":"0")+`
`,n+=`AK_FINE_PROGRESS_LEN	equ %FINEPROGRESSLEN%
`,n+=`AK_SMP_LEN				equ %SAMPLESIZE%
`,n+="AK_EXT_SMP_LEN			equ "+t.externalSampleTotalLength+`
`,n+=`AK_TMP_LEN				equ %LARGEBUFFSIZE%
`,n+=`AK_VERSION				equ 123
`,n+="AK_16BIT				equ "+(t.wide?"1":"0")+`		; 1 = 16 bit samples (signed words)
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
`,t.wide&&(n+=`				add.l	(a6),d0			; 16 bit: two bytes per sample
`),n+=`				add.l	(a6)+,d0
`,n+=`				dbra	d7,.SmpAdrLoop
`,!t.externalAdpcm)n+=`				move.l	a2,d0
`,n+="				moveq	#"+t.externalSlots+`-1,d7
`,n+=`.ExtSmpAdrLoop	move.l	d0,(a4)+
`,n+=`				add.l	(a6)+,d0
`,n+=`				dbra	d7,.ExtSmpAdrLoop
`;else{let a=0,o=t.externalDeltaLength;for(let l=0;l<t.externalSampleLengthInt.length;l++){const d=t.externalSampleLengthInt[l];if(d===0)continue;const h=t.externalSampleAdpcm[l]?o:a;t.externalSampleAdpcm[l]?o+=Math.trunc((d+1)/2):a+=d,h<32768?n+="				lea		"+h+`(a2),a6
`:(n+=`				move.l	a2,a6
`,n+="				add.l	#"+h+`,a6
`),n+="				move.l	a6,AK_ExtSmpAddr+"+l*4+`(a5)
`}}n+=`
`,t.externalDeltaLength>0&&(n+=`				; Convert external samples from stored deltas
`,n+=`				move.l	a2,a6
`,n+=t.externalAdpcm?"				move.w	#"+t.externalDeltaLength+`-1,d7
`:`				move.w	#AK_EXT_SMP_LEN-1,d7
`,n+=`				moveq	#0,d0
`,n+=`.DeltaLoop		add.b	(a6),d0
`,n+=`				move.b	d0,(a6)+
`,n+=`				dbra	d7,.DeltaLoop
`,n+=`
`)}for(let a=0;a<e.length;a++){const{header:o,statements:l}=e[a];if(t.instrumentName.push(o[0]),t.instrumentLength.push(o[1]),t.instrumentLengthInt.push(parseInt(o[1],10)),t.sampleTotalLength+=parseInt(o[1],10),t.fineProgressLength+=parseInt(o[1],10),t.instrumentRepeatOffset.push(o[2]),t.instrumentRepeatLength.push(o[3]),t.instrumentLoop.push(o[4]),l.length===0&&t.unz){t.instrumentLengthInt[a]=0;continue}if(l.length===0){n+=at(),n+=`; Empty Instrument
`,n+=at(),n+=`
`;const m=parseInt(t.instrumentLength[a],10);if(m!==0){const u=t.wide?m*2:m;u<=8?n+="				addq.w	#"+u+`,a0
`:u>32767?n+="				add.l	#"+u+`,a0
`:n+="				lea		"+u+`(a0),a0
`,m<=8?(n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						addq.b	#1,(a3)
`,n+=`					else
`,n+="						addq.l	#"+t.instrumentLength[a]+`,(a3)
`,n+=`					endif
`,n+=`				endif
`):(n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						addq.b	#1,(a3)
`,n+=`					else
`,n+="						add.l	#"+t.instrumentLength[a]+`,(a3)
`,n+=`					endif
`,n+=`				endif
`),n+=`
`}continue}const d=n.length;t.unz&&(n+="ak_generate_instrument_"+(a+1)+`:
`),n+=at(),n+="; Instrument "+(a+1)+" - "+t.instrumentName[a]+`
`,n+=at(),n+=`
`,n+=t.unz?`				moveq	#%UNZBUFFERS%,d0
`:a!==0?"				moveq	#"+t.currentLargeBufferInstance+`,d0
`:`				moveq	#%MAXLARGEBUFFERINSTANCES%,d0
`,n+=`				bsr		AK_ResetVars
`,n+=`				moveq	#0,d7
`,n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifeq	AK_FINE_PROGRESS
`,n+=`						addq.b	#1,(a3)
`,n+=`					endif
`,n+=`				endif
`,n+=".Inst"+(a+1)+`Loop
`,t.currentLargeBufferInstance=0,t.currentWordInstance=0,t.currentEnvDInstance=0;for(let m=0;m<l.length;m++){const u=l[m];t.localLabel=a+1+"_"+(m+1),n+="				; "+u+`
`,n+=r(t,u),n+=`
`}if(t.wide?n+=`				move.w	d0,(a0)+
`:(n+=`				asr.w	#8,d0
`,n+=`				move.b	d0,(a0)+
`),n+=`				ifne	AK_USE_PROGRESS
`,n+=`					ifne	AK_FINE_PROGRESS
`,n+=`						addq.l	#1,(a3)
`,n+=`					endif
`,n+=`				endif
`,n+=`				addq.l	#1,d7
`,n+="				cmp.l	AK_SmpLen+"+(a<<2)+`(a5),d7
`,n+="				blt		.Inst"+(a+1)+`Loop
`,n+=`
`,t.unz&&(n=n.substring(0,d)+n.substring(d).replaceAll("%UNZBUFFERS%",String(t.currentLargeBufferInstance))),t.instrumentLoop[a]==="Y"&&!t.unz&&(n+=`				movem.l a0-a1,-(sp)	;Stash sample base address & large buffer address for loop generator
`),t.currentLargeBufferInstance>t.maxLargeBufferInstance&&(t.maxLargeBufferInstance=t.currentLargeBufferInstance),t.currentWordInstance>t.maxWordInstance&&(t.maxWordInstance=t.currentWordInstance),t.currentEnvDInstance>t.maxEnvdInstance&&(t.maxEnvdInstance=t.currentEnvDInstance),t.instrumentLoop[a]==="Y"&&(n+=`
`,n+=at(),n+="; Instrument "+(a+1)+" - Loop Generator (Offset: "+t.instrumentRepeatOffset[a]+" Length: "+t.instrumentRepeatLength[a]+`
`,n+=at(),n+=`
`,n+=sd(t,t.instrumentRepeatLength[a],t.instrumentRepeatOffset[a],String(a)),n+=`
`,t.unz||(n+=`				movem.l (sp)+,a0-a1	;Restore sample base address & large buffer address after loop generator
`,n+=`
`)),!t.unz)continue;t.instrumentLoop[a]!=="Y"&&n.endsWith(`

`)&&(n=n.substring(0,n.length-1));const h=new Set;for(const m of n.substring(d).matchAll(/AK_SmpAddr\+(\d+)/g)){const u=Math.trunc(Number.parseInt(m[1],10)/4)+1;u!==a+1&&h.add(u)}t.unzInstruments.push(a+1),t.unzDepends.set(a+1,[...h].sort((m,u)=>m-u)),n+=`				rts
`,n+=`
`}return(t.maxWordInstance&1)===1&&t.maxWordInstance++,n+=`
`,n+=at(),n+=`
`,!t.wide&&!t.unz&&(n+=`				; Clear first 2 bytes of each sample
`,n+=`				lea		AK_SmpAddr(a5),a6
`,n+=`				moveq	#0,d0
`,n+=`				moveq	#31-1,d7
`,n+=`.SmpClrLoop		move.l	(a6)+,a4
`,n+=`				move.b	d0,(a4)+
`,n+=`				move.b	d0,(a4)+
`,n+=`				dbra	d7,.SmpClrLoop
`),t.unz||(n+=`
`,n+=`				rts
`,n+=`
`,n+=at(),n+=`
`),n+=wd(t),t.usedAdpcm&&(n+=`
`,n+=vd()),n+=`
`,n+=at(),n+=`
`,t.unz?(n=pd(t,n),n+=hd(t),n+=`
`,n+=at(),n+=gd(t)):(n+=bd(t),n+=`
`,n+=at()),n=n.replaceAll("%SAMPLESIZE%",String(t.wide?t.sampleTotalLength*2:t.sampleTotalLength)),n=n.replaceAll("%FINEPROGRESSLEN%",String(t.fineProgressLength)),n=n.replaceAll("%LARGEBUFFSIZE%",String(t.maxLargeBufferInstance*4096)),n=n.replaceAll("%MAXLARGEBUFFERINSTANCES%",String(t.maxLargeBufferInstance)),n=n.replaceAll("%MAXWORDINSTANCES%",String(t.maxWordInstance)),n=n.replaceAll("%MAXENVDINSTANCES%",String(t.maxEnvdInstance)),n}const qs=[32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16],Ue=t=>t===null?"":String(t),Vt=t=>(t>>>0).toString(16),ce=(t,e)=>new Error(`-arm: ${t}: '${e}'`);function ge(t){const e=t.trim().replace(/^\++/,"");if(!/^\s*[-+]?\d+\s*$/.test(e))throw new Error(`-arm: Input string was not in a correct format: '${t}'`);const r=Number.parseInt(e,10);if(r>2147483647||r<-2147483648)throw new Error(`-arm: Value was either too large or too small for an Int32: '${t}'`);return r}const _d=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function _e(t,e){let r="^";for(const a of t.split(/(\{[^}]*\})/))if(a.length!==0)if(a[0]==="{"){const o=a.includes(":")?a.substring(a.indexOf(":")+1).replace(/\}+$/,""):"";r+=o==="d"?"([-+ ]?\\d+)":o==="S"?"(\\S+)":"(.+?)"}else r+=_d(a);r+="$";const n=new RegExp(r,"is").exec(e);return n?n.slice(1).map(a=>a??""):null}const he=t=>{const e=_e("v{:d}",t);return e?ge(e[0]):null},be=t=>{const e=_e("{:d}",t);return e?ge(e[0]):null};function zs(t){t>>>=0;for(let e=0;e<32;e+=2)if((t<<e|t>>>32-e)>>>0<=255)return!0;return!1}function Us(t){if(t<0)throw new Error("-arm: negative power of two");let e=-1;for(;t!==0;)t>>=1,e++;return e}const Hs=t=>{const e=ge(t);if(e<0||e>=qs.length)throw new Error("-arm: Index was outside the bounds of the array.");return qs[e]};class Ad{constructor(e){this.source=e}out="";instruments=[];extSampleLens=[];extAdpcm=[];extDeltaLen=0;totalSmpLen=0;totalExtSmpLen=0;usedAdpcm=!1;usedDivide=!1;labelNr=0;instNr=0;instance=0;dvalue=0;buffers=0;maxInstances=0;maxDvalues=0;maxBuffers=0;adsrValues=[];get usedAdpcmSlots(){return this.extAdpcm.some(e=>e)}generate(e){return this.parseScript(e),this.writeHeader(),this.writeInstruments(),this.writeVars(),this.out}W(e){this.out+=e+`
`}parseScript(e){const r=e.split("$"),n=r.shift().replace(/\r/g,"").replace(/\n/g,""),a=n.split(",").map(o=>o.trim());if(a.length<8||a.length>12)throw ce("8 to 12 external sample lengths expected",n);this.extSampleLens=new Array(a.length).fill(0),this.extAdpcm=new Array(a.length).fill(!1);for(let o=0;o<a.length;o++){const l=a[o].endsWith("a"),d=l?a[o].substring(0,a[o].length-1):a[o];if(be(d)===null)throw ce("external sample length",a[o]);if(this.extSampleLens[o]=ge(d),this.extAdpcm[o]=l&&this.extSampleLens[o]>0,this.extAdpcm[o]){this.totalExtSmpLen+=Math.trunc((this.extSampleLens[o]+1)/2);continue}this.extDeltaLen+=this.extSampleLens[o],this.totalExtSmpLen+=this.extSampleLens[o]}for(const o of r){if(this.instruments.length>=32)break;const l=o.replace(/\r/g,"").replace(/\n/g,""),d=l.indexOf("#"),h=d<0?l:l.substring(0,d),m=h.indexOf(",");if(m<0)break;const u=_e("{:d}, {:d}, {:d}, {:S}",h.substring(m+1).trim());if(u===null)break;const v=Math.min(1,m),y={name:h.substring(v,m),length:ge(u[0]),repeatOffset:ge(u[1]),repeatLength:ge(u[2]),loop:u[3]==="Y",commands:[]};if(d>=0)for(const A of l.substring(d+1).split(";"))A.trim().length>0&&y.commands.push(A.trim());this.instruments.push(y),this.totalSmpLen+=y.length}}signExtend(e){this.W(`	mov r${e}, r${e}, asl #16`),this.W(`	mov r${e}, r${e}, asr #16	; Sign extend word to long.`)}clamp(e){e>4?this.W(`	; r${e-1} = clamp(r${e-1})`):this.W(`	; v${e} = clamp(v${e})`),this.W(`	cmp r${e-1}, r11		; #32767`),this.W(`	movgt r${e-1}, r11	; #32767`),this.W(`	cmn r${e-1}, r11		; #-32768`),this.W(`	mvnlt r${e-1}, r11	; #-32768`)}const(e,r,n){const a="	; "+n;if(zs(r)){this.W(`	mov r${e}, #0x${Vt(r)}${a}`);return}if(zs(~r)){this.W(`	mvn r${e}, #0x${Vt(~r)}${a}`);return}let o=!0;for(let l=0;l<32;l+=8){const d=(r&255<<l)>>>0;d!==0&&(this.W(o?`	mov r${e}, #0x${Vt(d)}${a}`:`	orr r${e}, r${e}, #0x${Vt(d)}`),o=!1)}}volVar(e,r,n,a){if(n!==null){e>4?this.W(`	; r${e-1} = vol(r${r-1}, v${n})`):this.W(`	; v${e} = vol(v${r}, v${n})`),this.W(`	and r14, r${n-1}, #0xff`),this.W(`	mul r${e-1}, r14, r${r-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #7`),this.signExtend(e-1);return}if(e>4?this.W(`	; r${e-1} = vol(r${r-1}, ${Ue(a)})`):this.W(`	; v${e} = vol(v${r}, ${Ue(a)})`),a===null)throw new Error("-arm: Nullable object must have a value.");const o=a;if(o&o-1)this.W(`	mov r14, #${a}`),this.W(`	mul r${e-1}, r14, r${r-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #7`),this.signExtend(e-1);else{const l=Us(o)-7;l===0?r===e?this.W(`	; NOOP -- val<<${l+7}>>7`):this.W(`	mov r${e-1}, r${r-1}	; NOOP -- val<<${l+7}>>7`):l<0?this.W(`	mov r${e-1}, r${r-1}, asr #${-l}	; val<<${l+7}>>7`):this.W(`	mov r${e-1}, r${r-1}, asl #${l}	; val<<${l+7}>>7`)}}vol(e,r,n){this.volVar(e,e,r,n)}funcAdd(e,r){const n=_e("v{:d}, v{:d}",r),a=_e("v{:d}, {:d}",r);if(n!==null)this.signExtend(ge(n[0])-1),this.signExtend(ge(n[1])-1),this.W(`	add r${e-1}, r${ge(n[0])-1}, r${ge(n[1])-1}`);else{if(a===null)throw ce("add",r);this.signExtend(ge(a[0])-1),ge(a[1])<0?this.W(`	mvn r14, #${-ge(a[1])-1}`):this.W(`	mov r14, #${ge(a[1])}`),this.W(`	add r${e-1}, r${ge(a[0])-1}, r14`)}this.clamp(e)}funcVol(e,r){const n=_e("v{:d}, {:S}",r);if(n===null)throw ce("vol",r);this.volVar(e,ge(n[0]),he(n[1]),be(n[1]))}funcMul(e,r){const n=_e("v{:d}, v{:d}",r),a=_e("v{:d}, {:d}",r);if(n!==null){const d=ge(n[0]),h=ge(n[1]);d===h?(this.W(`	mov r14, r${h-1}`),this.W(`	mul r${e-1}, r14, r${d-1}`)):e===d?this.W(`	mul r${e-1}, r${h-1}, r${d-1}`):this.W(`	mul r${e-1}, r${d-1}, r${h-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #15`),this.signExtend(e-1);return}if(a===null)throw ce("mul",r);const o=ge(a[0]),l=ge(a[1]);if(l&l-1)l<0?this.W(`	mvn r14, #${-l-1}`):this.W(`	mov r14, #${l}`),this.W(`	mul r${e-1}, r14, r${o-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #15`),this.signExtend(e-1);else{const d=Us(l)-15;d===0?this.W(`	; NOOP -- val<<${d+15}>>15`):d<0?this.W(`	mov r${e-1}, r${o-1}, asr #${-d}	; val<<${d+15}>>15`):this.W(`	mov r${e-1}, r${o-1}, asl #${d}	; val<<${d+15}>>15`)}}funcOscSaw(e,r){const n=_e("{:d}, {}, {}",r);if(n===null)throw ce("osc_saw",r);const a=he(n[1]),o=be(n[1]),l=he(n[2]),d=be(n[2]);this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	add r4, r4, r${a-1}`):this.W(`	add r4, r4, #${Ue(o)}`),this.signExtend(4),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${this.instance}]	`),this.volVar(e,5,l,d),this.instance++}funcSh(e,r){const n=_e("{:d}, {}, {}",r);if(n===null)throw ce("sh",r);const a=he(n[1]),o=be(n[1]),l=he(n[2]),d=be(n[2]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	subs r6, r6, #1"),a!==null?this.W(`	strlt r${a-1}, [r10, #AK_OPINSTANCE+4*${this.instance+1}]`):(this.W(`	movlt r14, #${Ue(o)}`),this.W(`	strlt r14, [r10, #AK_OPINSTANCE+4*${this.instance+1}]`)),l!==null?(this.W(`	movlt r14, r${l-1}, asl #24`),this.W("	movlt r14, r14, asr #24"),this.W("	movlt r4, r14"),this.W("	mullt r14, r4, r14"),this.W("	movlt r6, r14, asr #2")):this.W(`	movlt r6, #${Ue(d===null?null:Math.imul(d,d)>>2)}`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W(`	ldr r${e-1}, [r10, #AK_OPINSTANCE+4*${this.instance+1}]`),this.instance+=2}funcOscSine(e,r){const n=_e("{:d}, {}, {}",r);if(n===null)throw ce("osc_sine",r);const a=he(n[1]),o=be(n[1]),l=he(n[2]),d=be(n[2]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	add r6, r6, r${a-1}`):this.W(`	add r6, r6, #${Ue(o)}`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	sub r6, r6, #16384"),this.signExtend(6),this.W("	movs r4, r6"),this.W("	rsblt r4, r4, #0"),this.W("	sub r4, r11, r4	; #32767"),this.W("	mul r4, r6, r4"),this.W("	mov r4, r4, asr #16"),this.W("	mov r4, r4, asl #3"),this.volVar(e,5,l,d),this.instance++}funcOscTri(e,r){const n=_e("{:d}, {}, {}",r);if(n===null)throw ce("osc_tri",r);const a=he(n[1]),o=be(n[1]),l=he(n[2]),d=be(n[2]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	add r6, r6, r${a-1}`):this.W(`	add r6, r6, #${Ue(o)}`),this.signExtend(6),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	cmp r6, #0"),this.W("	mvnmi r6, r6"),this.W("	sub r6, r6, #16384"),this.W(`	mov r${e-1}, r6, asl #1`),this.vol(e,l,d),this.instance++}funcOscPulse(e,r){const n=_e("{:d}, {}, {}, {}",r);if(n===null)throw ce("osc_pulse",r);const a=he(n[1]),o=be(n[1]),l=he(n[2]),d=be(n[2]),h=he(n[3]),m=be(n[3]);if(this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	adds r6, r6, r${a-1}`):this.W(`	adds r6, r6, #${Ue(o)}`),this.signExtend(6),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),h!==null)this.W(`	sub r4, r${h-1}, #63`),this.W("	mov r4, r4, asl #9");else{if(m===null)throw new Error("-arm: Nullable object must have a value.");const u=m-63<<9;u<0?this.W(`	mvn r4, #${-u-1}	; (${m}-63)<<9`):this.W(`	mov r4, #${u}	; (${m}-63)<<9`)}this.W("	cmp r6, r4"),this.W(`	mvnlt r${e-1}, r11	; #-32768`),this.W(`	movge r${e-1}, r11	; #32767`),this.vol(e,l,d),this.instance++}funcOscNoise(e,r){const n=he(r),a=be(r);this.W("	ldr r4, [r10, #AK_NOISESEEDS+0]"),this.W("	ldr r6, [r10, #AK_NOISESEEDS+4]"),this.W("	eor r4, r4, r6"),this.W("	str r4, [r10, #AK_NOISESEEDS+0]"),this.W("	ldr r12, [r10, #AK_NOISESEEDS+8]"),this.W("	add r12, r12, r6"),this.W("	str r12, [r10, #AK_NOISESEEDS+8]"),this.W("	add r6, r6, r4"),this.W("	str r6, [r10, #AK_NOISESEEDS+4]"),this.signExtend(12),this.volVar(e,13,n,a)}funcEnva(e,r){const n=_e("{:d}, {:d}, {:d}, {}",r);if(n===null)throw ce("enva",r);const a=he(n[3]),o=be(n[3]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W(`	mov r${e-1}, r6, asr #8`),this.W(`	mov r4, #${Hs(n[1])}`),this.W("	add r6, r6, r4"),this.W("	cmp r6, r11, asl #8"),this.W("	movgt r6, r11, asl #8"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.vol(e,a,o),this.instance++}funcEnvd(e,r){const n=_e("{:d}, {:d}, {:d}, {}",r);if(n===null)throw ce("envd",r);const a=he(n[3]),o=be(n[3]),l=ge(n[2]);this.W(`	mov r4, #${Hs(n[1])}`),this.W("	mul r6, r7, r4"),this.W("	subs r6, r11, r6, asr #8"),l!==0?(this.W(`	cmp r6, #${l<<8}`),this.W(`	movle r6, #${l<<8}`)):this.W("	movle r6, #0"),this.W(`	mov r${e-1}, r6`),this.vol(e,a,o)}funcClone(e,r){const n=_e("{},{:d}, {:d}, {}",r)??_e("{},{:d}, {:d}",r);if(n===null)throw ce("clone",r);const a=ge(n[1]),o=ge(n[2]);if(n.length>3&&n[3].trim()!=="0"){this.cloneTranspose(e,a,o,n[3].trim(),!1);return}o!==0?this.W(`	add r${e-1}, r7, #${o}`):this.W(`	mov r${e-1}, r7`),this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${a}]`),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${a}]`),this.W(`	cmp r${e-1}, r4`),this.W(`	movge r${e-1}, #0`),this.W(`	ldrltb r${e-1}, [r6, r${e-1}]`),this.W(`	mov r${e-1}, r${e-1}, asl #24`),this.W(`	mov r${e-1}, r${e-1}, asr #16`)}cloneTranspose(e,r,n,a,o){const l=he(a),d=be(a);if(l===null&&d===null)throw ce("clone: transpose",a);const h=e-1;l!==null?(this.W(`	mov r5, r${l-1}, asl #16`),this.W("	movs r5, r5, asr #16"),this.W("	addpl r5, r5, r5	; 2 * t for t >= 0"),this.W("	add r5, r5, #65536	; step")):this.const(5,65536+(d<0?d:2*d)|0,"step"),this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]	; position 16.16`),this.W(`	mov r${h}, r6, lsr #16`),n!==0&&this.W(`	add r${h}, r${h}, #${n}`),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${r}]`),this.W(`	ldr r12, [r10, #AK_SMPADDR+4*${r}]`),this.W(`	cmp r${h}, r4`),this.W(`	movge r${h}, #0`),this.W("	addlt r6, r6, r5"),this.W(`	strlt r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),o&&(this.W(`	sublt r${h}, r4, r${h}`),this.W(`	sublt r${h}, r${h}, #1`)),this.W(`	ldrltb r${h}, [r12, r${h}]`),this.W(`	mov r${h}, r${h}, asl #24`),this.W(`	mov r${h}, r${h}, asr #16`),this.instance++}funcImportedSample(e,r){const n=_e("{},{:d}",r);if(n===null)throw ce("imported_sample",r);const a=ge(n[1]);if(a<this.extAdpcm.length&&this.extAdpcm[a]){this.importedAdpcm(e,a);return}this.W(`	mov r${e-1}, r7`),this.W(`	ldr r6, [r10, #AK_EXTSMPADDR+4*${a}]`),this.W(`	ldr r4, [r10, #AK_EXTSMPLEN+4*${a}]`),this.W(`	cmp r${e-1}, r4`),this.W(`	movge r${e-1}, #0`),this.W(`	ldrltb r${e-1}, [r6, r${e-1}]`),this.W(`	mov r${e-1}, r${e-1}, asl #24`),this.W(`	mov r${e-1}, r${e-1}, asr #16`)}importedAdpcm(e,r){this.usedAdpcm=!0;const n=`AdpcmEnd_${this.instNr}_${this.labelNr++}`;this.W(`	mov r${e-1}, #0`),this.W(`	ldr r4, [r10, #AK_EXTSMPLEN+4*${r}]`),this.W("	cmp r7, r4"),this.W("	bge "+n),this.W(`	ldr r6, [r10, #AK_EXTSMPADDR+4*${r}]`),this.W(`	add r12, r10, #AK_OPINSTANCE+4*${this.instance}`),this.W("	bl AK_AdpcmNext"),this.W(`	bic r${e-1}, r4, #0xff`),this.W(n+":"),this.instance+=2}funcCloneReverse(e,r){const n=_e("{},{:d}, {:d}, {}",r)??_e("{},{:d}, {:d}",r);if(n===null)throw ce("clone_reverse",r);const a=ge(n[1]),o=ge(n[2]);if(n.length>3&&n[3].trim()!=="0"){this.cloneTranspose(e,a,o,n[3].trim(),!0);return}o!==0?this.W(`	adds r${e-1}, r7, #${o}`):this.W(`	movs r${e-1}, r7`),this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${a}]`),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${a}]`),this.W(`	cmp r${e-1}, r4`),this.W(`	movge r${e-1}, #0`),this.W(`	sublt r${e-1}, r4, r${e-1}`),this.W(`	sublt r${e-1}, r${e-1}, #1	; BUG FIX: -1 from length to avoid reading beyond end of sample`),this.W(`	ldrltb r${e-1}, [r6, r${e-1}]`),this.W(`	mov r${e-1}, r${e-1}, asl #24`),this.W(`	mov r${e-1}, r${e-1}, asr #16`)}funcCtrl(e,r){const n=he(r);if(n===null)throw ce("ctrl",r);this.W(`	mov r${e-1}, r${n-1}, asr #9`),this.signExtend(e-1),this.W(`	add r${e-1}, r${e-1}, #64`)}funcDlyCyc(e,r){const n=_e("{:d}, {}, {}, {}",r);if(n===null)throw ce("dly_cyc",r);const a=he(n[1]);if(a===null)throw ce("dly_cyc: a variable expected",r);const o=he(n[2]),l=be(n[2]),d=he(n[3]),h=be(n[3]);this.W(`	mov r4, r${a-1}`),this.vol(5,d,h),this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	str r4, [r9, r6, lsl #2]"),this.W("	add r6, r6, #1"),o!==null?this.W(`	cmp r6, r${o-1}`):(this.W(`	mov r14, #${Ue(l)}`),this.W("	cmp r6, r14")),this.W("	movge r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.instance++,this.W(`	ldr r${e-1}, [r9, r6, lsl #2]`),this.W("	add r9, r9, #2048*4	; next temp buffer."),this.buffers++}funcReverb(e,r){const n=_e("{}, {}, {}",r);if(n===null)throw ce("reverb",r);const a=[557,593,641,677,709,743,787,809];for(let o=0;o<8;o++)this.funcCmbFltN(13,`${16+o}, ${n[0]}, ${a[o]}, ${n[1]}, ${n[2]}`),o===0?this.W("	mov r5, r12"):o<7?this.W("	add r5, r5, r12"):this.W(`	add r${e-1}, r5, r12`);this.clamp(e)}funcCmbFltN(e,r){const n=_e("{:d}, {}, {}, {}, {}",r);if(n===null)throw ce("cmb_flt_n",r);const a=he(n[1]);if(a===null)throw ce("cmb_flt_n: a variable expected",r);const o=he(n[2]),l=be(n[2]),d=he(n[3]),h=be(n[3]),m=he(n[4]),u=be(n[4]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	ldr r4, [r9, r6, lsl #2]"),this.vol(5,d,h),this.signExtend(a-1),this.W(`	add r${e-1}, r${a-1}, r4`),this.clamp(e),this.W(`	str r${e-1}, [r9, r6, lsl #2]`),this.W("	add r6, r6, #1"),o!==null?this.W(`	cmp r6, r${o-1}`):(this.W(`	mov r14, #${Ue(l)}`),this.W("	cmp r6, r14")),this.W("	movge r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.instance++,this.vol(e,m,u),this.W("	add r9, r9, #2048*4	; next temp buffer."),this.buffers++}funcSvFltN(e,r){const n=_e("{:d}, {}, {}, {}, {}",r);if(n===null)throw ce("sv_flt_n",r);const a=he(n[1]);if(a===null)throw ce("sv_flt_n: a variable expected",r);const o=he(n[2]),l=be(n[2]),d=he(n[3]),h=be(n[3]),m=be(n[4]);if(m===null)throw ce("sv_flt_n: mode",r);const u=this.instance;this.W(`	add r14, r10, #AK_OPINSTANCE+4*(${u}+AK_LPF)`),this.W("	ldmia r14, {r4-r6}"),this.W("	mov r14, r6, asr #7"),o!==null?this.W(`	mla r4, r${o-1}, r14, r4`):(this.W(`	mov r12, #${Ue(l)}`),this.W("	mla r4, r14, r12, r4")),this.clamp(5),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*(${u}+AK_LPF)]`),d!==null?this.W(`	mul r14, r${d-1}, r14`):(this.W(`	mov r12, #${Ue(h)}`),this.W("	mul r14, r12, r14")),this.W(`	mov r12, r${a-1}`),this.W("	sub r12, r12, r4"),this.W("	sub r5, r12, r14"),this.clamp(6),this.W(`	str r5, [r10, #AK_OPINSTANCE+4*(${u}+AK_HPF)]`),this.W("	mov r14, r5, asr #7"),o!==null?this.W(`	mla r6, r${o-1}, r14, r6`):(this.W(`	mov r12, #${Ue(l)}`),this.W("	mla r6, r12, r14, r6")),this.clamp(7),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*(${u}+AK_BPF)]`),m===0?this.W(`	mov r${e-1}, r4`):m===1?this.W(`	mov r${e-1}, r5`):m===2?this.W(`	mov r${e-1}, r6`):m===3&&(this.W(`	add r${e-1}, r5, r6`),this.clamp(e)),this.instance+=3}chordNote(e,r,n,a,o,l){let d;if(e===a)d="AK_CHORD1";else if(r===a)d="AK_CHORD2";else if(n===a)d="AK_CHORD3";else return;this.W(`	ldr r5, [r10, #AK_OPINSTANCE+4*(${this.instance}+${d})]`),this.W(`	cmp r12, r5, lsr #${8+l}`),this.W(`	ldrgtb r14, [r4, r5, lsr #${8+l}]`),this.W("	movle r14, #0"),this.W(`	add r5, r5, #${o<<8}`),this.W(`	str r5, [r10, #AK_OPINSTANCE+4*(${this.instance}+${d})]`),this.W("	mov r14, r14, asl #24"),this.W("	add r6, r6, r14, asr #17")}funcChordgen(e,r){const n=_e("{:d}, {:d}, {:d}, {:d}, {:d}, {}",r);if(n===null)throw ce("chordgen",r);const a=ge(n[1]),o=ge(n[2]),l=ge(n[3]),d=ge(n[4]),h=he(n[5]),m=be(n[5]);this.W(`	ldr r4, [r10, #AK_SMPADDR+4*${a}]`),this.W(`	ldr r12, [r10, #AK_SMPLEN+4*${a}]`),this.W("	cmp r7, r12"),this.W("	ldrltb r6, [r4, r7]"),this.W("	movge r6, #0"),this.W("	mov r6, r6, asl #24"),this.W("	mov r6, r6, asr #17"),h!==null?(this.W(`	and r14, r${h-1}, #0xff`),this.W("	add r4, r4, r14"),this.W("	sub r12, r12, r14")):m!==0&&(this.W(`	add r4, r4, #${Ue(m)}`),this.W(`	sub r12, r12, #${Ue(m)}`));const u=[271,287,304,322,342,362,383,203,215,228,483,2],v=[8,8,8,8,8,8,8,7,7,7,8,0];for(let y=1;y<=12;y++)this.chordNote(o,l,d,y,u[y-1],v[y-1]);this.W(`	mov r${e-1}, r6`),this.clamp(e),this.instance+=3}funcDistortion(e,r){const n=_e("{}, {}",r);if(n===null)throw ce("distortion",r);const a=he(n[0]);if(a===null)throw ce("distortion: a variable expected",r);const o=he(n[1]),l=be(n[1]);o!==null?this.W(`	mul r14, r${a-1}, r${o-1}`):(this.W(`	mov r14, #${Ue(l)}`),this.W(`	mul r14, r${a-1}, r14`)),this.W("	mov r14, r14, asr #5"),this.clamp(15),this.W("	mov r14, r14, asr #1"),this.W("	movs r4, r14"),this.W("	rsbmi r4, r4, #0	; abs(val)"),this.W("	sub r4, r11, r4"),this.W("	mul r4, r14, r4"),this.W("	mov r4, r4, asr #16"),this.W(`	mov r${e-1}, r4, asl #3`)}funcOnepoleFlt(e,r){const n=_e("{:d}, {}, {}, {}",r);if(n===null)throw ce("onepole_flt",r);const a=he(n[1]);if(a===null)throw ce("onepole_flt: a variable expected",r);const o=he(n[2]),l=be(n[2]),d=be(n[3]);if(d===null)throw ce("onepole_flt: mode",r);this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${this.instance}]	; pole`),this.W("	mov r6, r4, asr #7"),this.W(`	mov r14, r${a-1}, asr #7`),o!==null?(this.W(`	mul r5, r${o-1}, r14`),this.W(`	mul r6, r${o-1}, r6`)):(this.W(`	mov r12, #${Ue(l)}`),this.W("	mul r5, r12, r14"),this.W("	mul r6, r12, r6")),this.W("	sub r4, r4, r6"),this.W("	add r4, r4, r5"),this.clamp(5),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${this.instance}]	; pole`),d===0?this.W(`	mov r${e-1}, r4`):d===1?(this.W(`	sub r${e-1}, r${a-1}, r4`),this.clamp(e)):this.W(`	mov r${e-1}, #0`),this.instance++}funcAdsr(e,r){const n=_e("{:d}, {:d}, {:d}, {:d}, {:d}, {:d}, {:d}",r);if(n===null)throw ce("adsr",r);this.adsrValues.push(n.map(ge));const a=this.adsrValues.length-1,o=this.instance,l=`${this.instNr}_${o}`;this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${o}]	; val`),this.W(`	ldrb r14, [r10, #AK_OPINSTANCE+4*${o+1}]	; mode`),this.W("	cmp r14, #ADSR_Decay"),this.W("	beq ADSR_D_"+l),this.W("	cmp r14, #ADSR_Sustain"),this.W("	beq ADSR_S_"+l),this.W("	cmp r14, #ADSR_Release"),this.W("	beq ADSR_R_"+l+`
`),this.W("ADSR_A_"+l+":	; Attack"),this.W(`	ldr r5, [r10, #AK_ADSRVALUES+24*${a}+4*0]	; attackAmount`),this.W("	add r4, r4, r5"),this.W(`	ldr r6, [r10, #AK_ADSRVALUES+24*${a}+4*5]	; peak`),this.W("	cmp r4, r6"),this.W("	movge r4, r6"),this.W("	movge r14, #ADSR_Decay"),this.W("	b ADSR_End_"+l+`
`),this.W("ADSR_D_"+l+":	; Decay"),this.W(`	ldr r5, [r10, #AK_ADSRVALUES+24*${a}+4*1]	; decayAmount`),this.W("	sub r4, r4, r5"),this.W(`	ldr r6, [r10, #AK_ADSRVALUES+24*${a}+4*2]	; sustainLevel`),this.W("	cmp r4, r6"),this.W("	movle r4, r6"),this.W("	movle r14, #ADSR_Sustain"),this.W("	b ADSR_End_"+l+`
`),this.W("ADSR_S_"+l+":	; Sustain"),this.W(`	ldr r5, [r10, #AK_OPINSTANCE+4*${o+2}]	; SustainCounter`),this.W("	add r5, r5, #1"),this.W(`	str r5, [r10, #AK_OPINSTANCE+4*${o+2}]	; SustainCounter`),this.W(`	ldr r6, [r10, #AK_ADSRVALUES+24*${a}+4*3]	; sustainLength`),this.W("	cmp r5, r6"),this.W("	movgt r14, #ADSR_Release"),this.W("	b ADSR_End_"+l+`
`),this.W("ADSR_R_"+l+":	; Release"),this.W(`	ldr r5, [r10, #AK_ADSRVALUES+24*${a}+4*4]	; releaseAmount`),this.W("	subs r4, r4, r5"),this.W(`	movle r4, #0
`),this.W("ADSR_End_"+l+":"),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${o}]	; val`),this.W(`	strb r14, [r10, #AK_OPINSTANCE+4*${o+1}]	; mode`),this.W(`	mov r${e-1}, r4, asr #8`),this.instance+=3}funcSampleMixer(e,r){let n;try{n=r.split(",").map(ge)}catch{throw ce("samplemixer",r)}if(n.length<3||n.length!==3+n[2]*5)throw ce("samplemixer",r);const a=n[1],o=n[2],l=this.instance,d=`${this.instNr}_${this.labelNr++}`,h=new Map,m=[!1,!1,!1,!1];for(let u=0;u<o;u++){const v=n.slice(3+u*5,3+u*5+5);if(v[1]<0||v[1]>3)throw ce("samplemixer: track",r);h.has(v[0])||h.set(v[0],[]),h.get(v[0]).push(v),m[v[1]]=!0}this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${l}]	; row counter`),this.W("	cmp r4, #0"),this.W("	bne MixNoRow_"+d),this.W(`	ldr r5, [r10, #AK_OPINSTANCE+4*${l+1}]	; row`),this.W("	cmp r5, #16"),this.W("	bhs MixNoRow_"+d),this.W("	add r6, r5, #1"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${l+1}]`),this.const(4,a,"row length");for(const u of[...h.keys()].sort((v,y)=>v-y)){this.W(`	cmp r5, #${u}`),this.W(`	bne MixRow${u}_${d}`);for(const v of h.get(u)){const y=l+2+v[1]*5;if(v[2]<0){this.W("	mov r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+1}]	; track ${v[1]+1} falls silent`);continue}this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${v[2]}]`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y}]	; track ${v[1]+1}: address`),this.W(`	ldr r6, [r10, #AK_SMPLEN+4*${v[2]}]`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+1}]	; length`),this.W("	mov r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+2}]	; position`),this.const(6,v[3],"step"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+3}]`),this.W(`	mov r6, #${v[4]}`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+4}]	; volume`)}this.W(`MixRow${u}_${d}:`)}this.W("MixNoRow_"+d+":"),this.W("	sub r4, r4, #1"),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${l}]`),this.W("	mov r5, #0	; sum");for(let u=0;u<4;u++)m[u]&&(this.W(`	add r14, r10, #AK_OPINSTANCE+4*${l+2+u*5}	; track ${u+1}`),this.W("	ldmia r14, {r4, r6, r12}	; address, length, position"),this.W("	cmp r6, r12, lsr #16"),this.W("	ldrhib r6, [r4, r12, lsr #16]"),this.W("	movls r6, #0	; behind the end of the source"),this.W("	ldrhi r4, [r14, #12]	; step"),this.W("	addhi r12, r12, r4"),this.W("	strhi r12, [r14, #8]"),this.W("	mov r6, r6, asl #24"),this.W("	mov r6, r6, asr #24"),this.W("	ldr r4, [r14, #16]	; volume"),this.W("	mla r5, r6, r4, r5"));this.W(`	mov r${e-1}, r5, asl #2`),this.clamp(e),this.instance+=22}funcBytebeat(e,r){const n=r.indexOf(",");if(n<0)throw ce("bytebeat",r);const a=r.substring(0,n).trim(),o=r.substring(n+1),l=Tn(o);if(!l.ok)throw ce("bytebeat formula ("+l.error+")",o);if(he(a)===null&&be(a)===null)throw ce("bytebeat: gain",a);this.bytebeatExpr(l.node),this.W("	mov r4, r4, asl #24"),this.W("	eor r4, r4, #0x80000000"),this.W("	mov r4, r4, asr #16	; the low byte, centred"),this.volVar(e,5,he(a),be(a))}mask16(){this.W("	mov r4, r4, lsl #16"),this.W("	mov r4, r4, lsr #16")}compare(e,r){this.W("	cmp r5, r4"),this.W("	mov"+e+" r4, #1"),this.W("	mov"+r+" r4, #0")}bytebeatExpr(e){switch(e.op){case"Const":if(e.value<=255){this.W(`	mov r4, #${e.value}`);return}this.W(`	mov r4, #0x${Vt(e.value&65280)}`),e.value&255&&this.W(`	orr r4, r4, #0x${Vt(e.value&255)}`);return;case"T":this.W("	mov r4, r7, lsl #16"),this.W("	mov r4, r4, lsr #16	; t");return;case"Neg":this.bytebeatExpr(e.a),this.W("	rsb r4, r4, #0"),this.mask16();return;case"Not":this.bytebeatExpr(e.a),this.W("	mvn r4, r4"),this.mask16();return;case"LogNot":this.bytebeatExpr(e.a),this.W("	cmp r4, #0"),this.W("	moveq r4, #1"),this.W("	movne r4, #0");return;case"Cond":{const r=`${this.instNr}_${this.labelNr++}`;this.bytebeatExpr(e.a),this.W("	cmp r4, #0"),this.W("	beq BBElse_"+r),this.bytebeatExpr(e.b),this.W("	b BBEnd_"+r),this.W("BBElse_"+r+":"),this.bytebeatExpr(e.c),this.W("BBEnd_"+r+":");return}}switch(this.bytebeatExpr(e.a),e.b.op==="Const"||e.b.op==="T"?(this.W("	mov r5, r4"),this.bytebeatExpr(e.b)):(this.W("	str r4, [sp, #-4]!"),this.bytebeatExpr(e.b),this.W("	ldr r5, [sp], #4")),e.op){case"Mul":this.W("	mul r4, r5, r4"),this.mask16();break;case"Div":this.usedDivide=!0,this.W("	bl AK_Divide");break;case"Mod":this.usedDivide=!0,this.W("	bl AK_Divide"),this.W("	mov r4, r5");break;case"Add":this.W("	add r4, r5, r4"),this.mask16();break;case"Sub":this.W("	sub r4, r5, r4"),this.mask16();break;case"Shl":case"Shr":this.W("	and r4, r4, #63"),this.W("	cmp r4, #16"),this.W(e.op==="Shl"?"	movlo r4, r5, lsl r4":"	movlo r4, r5, lsr r4"),this.W("	movhs r4, #0"),e.op==="Shl"&&this.mask16();break;case"Lt":this.compare("lo","hs");break;case"Le":this.compare("ls","hi");break;case"Gt":this.compare("hi","ls");break;case"Ge":this.compare("hs","lo");break;case"Eq":this.compare("eq","ne");break;case"Ne":this.compare("ne","eq");break;case"And":this.W("	and r4, r5, r4");break;case"Xor":this.W("	eor r4, r5, r4");break;case"Or":this.W("	orr r4, r5, r4");break;case"LogAnd":this.W("	cmp r5, #0"),this.W("	cmpne r4, #0"),this.W("	movne r4, #1"),this.W("	moveq r4, #0");break;default:this.W("	orrs r4, r5, r4"),this.W("	movne r4, #1");break}}dispatch(e,r,n){switch(r){case"add":this.funcAdd(e,n);break;case"mul":this.funcMul(e,n);break;case"osc_saw":this.funcOscSaw(e,n);break;case"sh":this.funcSh(e,n);break;case"osc_tri":this.funcOscTri(e,n);break;case"enva":this.funcEnva(e,n);break;case"envd":this.funcEnvd(e,n);break;case"osc_sine":this.funcOscSine(e,n);break;case"osc_pulse":this.funcOscPulse(e,n);break;case"osc_noise":this.funcOscNoise(e,n);break;case"clone":this.funcClone(e,n);break;case"clone_reverse":this.funcCloneReverse(e,n);break;case"ctrl":this.funcCtrl(e,n);break;case"dly_cyc":this.funcDlyCyc(e,n);break;case"cmb_flt_n":this.funcCmbFltN(e,n);break;case"sv_flt_n":this.funcSvFltN(e,n);break;case"chordgen":this.funcChordgen(e,n);break;case"reverb":this.funcReverb(e,n);break;case"imported_sample":this.funcImportedSample(e,n);break;case"vol":this.funcVol(e,n);break;case"distortion":this.funcDistortion(e,n);break;case"onepole_flt":this.funcOnepoleFlt(e,n);break;case"adsr":this.funcAdsr(e,n);break;case"samplemixer":this.funcSampleMixer(e,n);break;case"bytebeat":this.funcBytebeat(e,n);break;default:this.W("; TODO: Implement node command '"+r+"'.");break}}writeInstruments(){this.instNr=0,this.buffers=0;for(const e of this.instruments){this.instNr++,this.W(";----------------------------------------------------------------------------"),this.W(`; Instrument ${this.instNr} - '${e.name}'`),this.W(`;----------------------------------------------------------------------------
`),this.instNr===1?this.W("	mov r4, #AK_MaxTempBuffers	; buffers to clear"):this.W(`	mov r4, #${this.buffers}	; buffers to clear`),this.W("	bl AK_ResetVars"),this.W("	mov r7, #0	; Sample byte count"),this.W(`
	AK_PROGRESS
`),this.W(`Inst${this.instNr}Loop:`),this.instance=0,this.dvalue=0,this.buffers=0;for(const r of e.commands){const n=_e("v{:d} = {}({})",r);if(n===null)throw ce("node",r);const a=ge(n[0]);this.W("	; "+r+";"),this.dispatch(a,n[1],n[2]),this.W("")}this.maxInstances=Math.max(this.maxInstances,this.instance),this.maxDvalues=Math.max(this.maxDvalues,this.dvalue),this.maxBuffers=Math.max(this.maxBuffers,this.buffers),this.buffers>0&&this.W(`	sub r9, r9, #2048*4*${this.buffers}	; reset temp buffer base.`),this.W("	mov r4, r0, asr #8"),this.W("	strb r4, [r8], #1"),this.W(`
	AK_FINE_PROGRESS
`),this.W("	add r7, r7, #1"),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${this.instNr-1}]`),this.W("	cmp r7, r4"),this.W(`	blt Inst${this.instNr}Loop
`),e.loop&&this.loopGenerator(e)}this.W(`; ============================================================================
`),this.W(".if AK_CLEAR_FIRST_2_BYTES"),this.W("	; Clear first 2 bytes of each sample"),this.W("	adr r4, AK_SmpAddr"),this.W(`	mov r7, #${this.instruments.length}	; Num instruments.`),this.W("	mov r0, #0"),this.W(".0:"),this.W("	ldr r6, [r4], #4"),this.W("	strb r0, [r6]"),this.W("	strb r0, [r6, #1]"),this.W("	subs r7, r7, #1"),this.W("	bne .0"),this.W(`.endif
`),this.W(`	ldr pc, [sp], #4
`)}loopGenerator(e){this.W(";----------------------------------------------------------------------------"),this.W(`; Instrument ${this.instNr} - Loop Generator (Offset: ${e.repeatOffset} Length: ${e.repeatLength})`),this.W(`;----------------------------------------------------------------------------
`);const r=Math.min(e.repeatLength,e.repeatOffset);if(r<=0){this.W(`	; no crossfade: the loop starts at the beginning of the sample
`);return}const n=e.repeatOffset+e.repeatLength-r,a=Math.trunc(8388352/r);this.const(7,r,"samples to crossfade"),this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${this.instNr-1}]`),this.W(`	add r6, r6, #${n}	; src1: the end of the loop`),this.W(`	sub r4, r6, #${e.repeatLength}	; src2: the part in front of the loop`),this.const(5,a,`(32767<<8)/${r}`),this.W("	mov r14, #0	; rampup"),this.W("	mov r12, r11, lsl #8	; rampdown"),this.W(`LoopGen_${this.instNr}:`),this.W("	mov r3, r14, lsr #8"),this.W("	mov r2, r12, lsr #8"),this.W("	ldrb r1, [r6]"),this.W("	mov r1, r1, asl #24"),this.W("	mov r1, r1, asr #24"),this.W("	ldrb r0, [r4], #1"),this.W("	mov r0, r0, asl #24"),this.W("	mov r0, r0, asr #24"),this.W("	mul r0, r3, r0"),this.W("	mul r1, r2, r1"),this.W("	add r0, r0, r1"),this.W("	mov r0, r0, asr #15"),this.W("	strb r0, [r6], #1"),this.W("	add r14, r14, r5"),this.W("	sub r12, r12, r5"),this.W(`
	AK_FINE_PROGRESS
`),this.W("	subs r7, r7, #1"),this.W(`	bne LoopGen_${this.instNr}
`)}writeVars(){const e=r=>this.W(r);e(`; ============================================================================
`),e("AK_ResetVars:"),e("	mov r0, #0"),e("	mov r1, #0"),e("	mov r2, #0"),e("	mov r3, #0"),e("	movs r4, r4, lsl #9	; num_buffers * 2048 * 4 / 16 = num_buffers * 512"),e("	beq .2"),e("	mov r6, r9	; Clear temp buffers (delay loop)."),e(".1:"),e("	stmia r6!, {r0-r3}"),e("	subs r4, r4, #1"),e("	bne .1"),e(".2:"),e("	add r6, r10, #AK_OPINSTANCE"),e(`	.rept ${this.maxInstances}	; Max OpInstance values.`),e("	str r0, [r6], #4"),e("	.endr"),this.maxDvalues>0?(e("	mov r4, r11, lsl #16	; 32767<<16"),e(`	.rept ${this.maxDvalues}	; Max envd values.`),e("	str r4, [r6], #4"),e("	.endr")):e("	; No envd values to reset."),e(`	mov pc, lr
`),this.usedAdpcm&&(e("; ============================================================================"),e("; r6 = data, r7 = sample number, r12 = state (value, step - 127) -> r4 = 16 bit value; uses r4-r6"),e("AK_AdpcmNext:"),e("	str lr, [sp, #-4]!"),e("	ldrb r4, [r6, r7, lsr #1]"),e("	tst r7, #1"),e("	moveq r4, r4, lsr #4"),e("	and r4, r4, #15	; nibble"),e("	ldr r5, [r12, #4]"),e("	add r5, r5, #127	; step"),e("	and r6, r4, #7	; m"),e("	add r14, r6, r6"),e("	add r14, r14, #1"),e("	mul r14, r5, r14"),e("	mov r14, r14, lsr #3	; diff = ((2m + 1) * step) >> 3"),e("	tst r4, #8"),e("	rsbne r14, r14, #0"),e("	ldr r4, [r12]"),e("	add r4, r4, r14"),e("	cmp r4, r11		; #32767"),e("	movgt r4, r11"),e("	cmn r4, r11		; #-32768"),e("	mvnlt r4, r11"),e("	str r4, [r12]"),e("	adr r14, AK_AdpcmSteps"),e("	ldrb r14, [r14, r6]"),e("	mul r5, r14, r5"),e("	mov r5, r5, lsr #6	; step = step * steps[m] >> 6, 127..24576"),e("	cmp r5, #24576"),e("	movhi r5, #24576"),e("	cmp r5, #127"),e("	movlo r5, #127"),e("	sub r5, r5, #127"),e("	str r5, [r12, #4]"),e("	ldr pc, [sp], #4"),e("AK_AdpcmSteps:"),e(`	.byte 57,57,57,57,77,102,128,153
`)),this.usedDivide&&(e("; ============================================================================"),e("; r5 = a, r4 = b (0..65535) -> r4 = a / b, r5 = a % b, both 0 for b = 0; uses r6, r12"),e("AK_Divide:"),e("	movs r6, r4, lsl #15"),e("	mov r4, #0"),e("	moveq r5, #0"),e("	moveq pc, lr"),e("	mov r12, #16"),e("AK_DivideLoop:"),e("	cmp r5, r6"),e("	subhs r5, r5, r6"),e("	adc r4, r4, r4"),e("	mov r6, r6, lsr #1"),e("	subs r12, r12, #1"),e("	bne AK_DivideLoop"),e(`	mov pc, lr
`)),e(`; ============================================================================
`),e("AK_Vars:"),e("AK_SmpLen:"),this.instruments.forEach((r,n)=>e(`	.long 0x${Vt(r.length).padStart(8,"0")}	; Instrument ${n+1} Length`));for(let r=this.instruments.length+1;r<32;r++)e(`	.long 0x00000000	; Instrument ${r} Length`);e("AK_ExtSmpLen:");for(let r=1;r<=this.extSampleLens.length;r++)e(`	.long 0x${Vt(this.extSampleLens[r-1]).padStart(8,"0")}	; External Sample ${r} Length`+(this.extAdpcm[r-1]?" (4 bit ADPCM)":""));if(this.usedAdpcmSlots){e("AK_ExtSmpOffset:");let r=0,n=this.extDeltaLen;for(let a=0;a<this.extSampleLens.length;a++)e(`	.long ${this.extAdpcm[a]?n:r}	; External Sample ${a+1}`),this.extAdpcm[a]?n+=Math.trunc((this.extSampleLens[a]+1)/2):r+=this.extSampleLens[a]}e("AK_NoiseSeeds:"),e(`	.long 0x67452301
	.long 0xefcdab89
	.long 0x00000000`),e("AK_SmpAddr:"),e("	.skip AK_MaxInstruments*4"),e("AK_ExtSmpAddr:"),e("	.skip AK_MaxExtSamples*4"),e("AK_OpInstance:"),e(`	.skip ${this.maxInstances}*4`),e(`AK_EnvDValue:
	; NB. Must follow AK_OpInstance!`),this.maxDvalues>0&&e(`	.skip ${this.maxDvalues}*4`),e("AK_ADSRValues:");for(const r of this.adsrValues)e(`	.long ${r[1]}	; attackAmount`),e(`	.long ${r[2]}	; decayAmount`),e(`	.long ${r[3]}	; sustainLevel`),e(`	.long ${r[4]}	; sustainLength`),e(`	.long ${r[5]}	; releaseAmount`),e(`	.long ${r[6]}	; peak`);e(`
; ============================================================================
`),e(`.equ AK_MaxTempBuffers, ${this.maxBuffers}`),e(`.equ AK_TempBufferSize, ${this.maxBuffers*2048*4}`),e(`
; ============================================================================`)}writeHeader(){const e=r=>this.W(r);e("; ============================================================================"),e("; Generated with Aklang2Asm V1.22 (-arm), by Dan/Lemon."),e("; ARM code generator: Aklang2Acorn.py v1.0, by kieran/Bitshifters 2024 (https://github.com/kieranhj/archieklang)."),e("; Based on Alcatraz Amigaklang rendering core. (c) Jochen 'Virgill' Feldkötter 2020-2024."),e("; Input Aklang script = '"+this.source+"'"),e(";"),e("; Define macro 'AK_PROGRESS' for whatever per-instrument progress callback you require (if any)."),e("; Define macro 'AK_FINE_PROGRESS' for whatever per-byte progress callback you require (if any)."),e("; Define symbol 'AK_CLEAR_FIRST_2_BYTES' to true to zero out the first two bytes of each sample, Amiga style."),e("; Call 'AK_Generate' with the registers listed below."),e(`; ============================================================================
`),e(".equ AK_MaxInstruments,		31"),e(`.equ AK_MaxExtSamples,		${this.extSampleLens.length}
`),e(".equ AK_LPF,				0"),e(".equ AK_HPF,				1"),e(`.equ AK_BPF,				2
`),e(".equ AK_CHORD1,				0"),e(".equ AK_CHORD2,				1"),e(`.equ AK_CHORD3,				2
`),e(".equ ADSR_Attack,			0"),e(".equ ADSR_Decay,			1"),e(".equ ADSR_Sustain,			2"),e(`.equ ADSR_Release,			3
`),e(".equ AK_SMPLEN,				(AK_SmpLen-AK_Vars)"),e(".equ AK_EXTSMPLEN,			(AK_ExtSmpLen-AK_Vars)"),e(".equ AK_NOISESEEDS,			(AK_NoiseSeeds-AK_Vars)"),e(".equ AK_SMPADDR,			(AK_SmpAddr-AK_Vars)"),e(".equ AK_EXTSMPADDR,			(AK_ExtSmpAddr-AK_Vars)"),e(".equ AK_OPINSTANCE,			(AK_OpInstance-AK_Vars)"),e(".equ AK_ENVDVALUE,			(AK_EnvDValue-AK_Vars)"),e(`.equ AK_ADSRVALUES,			(AK_ADSRValues-AK_Vars)
`),e(`.equ AK_SMP_LEN,			${this.totalSmpLen}`),e(`.equ AK_EXT_SMP_LEN,		${this.totalExtSmpLen}`),e(`.equ AK_EXT_DELTA_LEN,		${this.extDeltaLen}	; delta coded part of the external samples (the rest is 4 bit ADPCM)`),e(`.equ AK_VERSION,			123
`),e("; ============================================================================"),e("; R8 = Sample Buffer Start Address (AK_SMP_LEN bytes)"),e("; R9 = Temporary Work Buffer Address (AK_MaxTempBuffers * 2048 * 4 = AK_TempBufferSize bytes) (can be freed after sample rendering complete)"),e("; R10 = External Samples Address (can be freed after sample rendering complete)"),e(`; ============================================================================
`),e("AK_Generate:"),e(`	str lr, [sp, #-4]!
`),e("	; Create sample & external sample base addresses"),e("	adr r4, AK_SmpAddr"),e("	adr r5, AK_SmpLen"),e("	mov r7, #AK_MaxInstruments"),e("	mov r0, r8"),e("SmpAdrLoop:"),e("	str r0, [r4], #4"),e("	ldr r1, [r5], #4"),e("	add r0, r0, r1"),e("	subs r7, r7, #1"),e("	bne SmpAdrLoop"),e("	mov r7, #AK_MaxExtSamples"),e("	adr r4, AK_ExtSmpAddr"),this.usedAdpcmSlots?(e("	adr r5, AK_ExtSmpOffset"),e("ExSmpAdrLoop:"),e("	ldr r1, [r5], #4"),e("	add r0, r10, r1"),e("	str r0, [r4], #4")):(e("	adr r5, AK_ExtSmpLen"),e("	mov r0, r10"),e("ExSmpAdrLoop:"),e("	str r0, [r4], #4"),e("	ldr r1, [r5], #4"),e("	add r0, r0, r1")),e("	subs r7, r7, #1"),e(`	bne ExSmpAdrLoop
`),e(".if AK_EXT_DELTA_LEN > 0"),e("	; Convert external samples from stored deltas"),e("	mov r7, #AK_EXT_DELTA_LEN"),e("	mov r6, r10"),e("	mov r0, #0"),e("DeltaLoop:"),e("	ldrb r1, [r6]"),e("	mov r1, r1, asl #24"),e("	mov r1, r1, asr #24"),e("	add r0, r0, r1"),e("	mov r0, r0, asl #24"),e("	mov r0, r0, asr #24"),e("	strb r0, [r6], #1"),e("	subs r7, r7, #1"),e("	bne DeltaLoop"),e(`.endif
`),e("; ============================================================================"),e("; r0 = v1 (final sample value)"),e("; r1 = v2"),e("; r2 = v3"),e("; r3 = v4"),e("; r4 = temp"),e("; r5 = temp"),e("; r6 = temp"),e("; r7 = Sample byte count"),e("; r8 = Sample Buffer Start Address"),e("; r9 = AK_MaxTempBuffers*2048 word (>=65536 byte) Temporary Work Buffer Address (can be freed after sample rendering complete)"),e("; r10 = Base of AK_Vars"),e("; r11 = 36767 (0x7fff)"),e("; r12 = temp"),e("; r14 = temp"),e(`; ============================================================================
`),e("	adr r10, AK_Vars"),e(`	mov r11, #32767	; const
`)}}function Ed(t,e="script.txt"){return new Ad(e).generate(ho(t))}function Mn(t){return bo(t,go())}function kd(t){const e=go();return e.useProgress=!1,e.useFineProgress=!1,e.wide=!0,e.unz=!0,bo(t,e)}function bo(t,e){const n=ho(t).split("$"),l=n.shift().replace(/\r/g,"").replace(/\n/g,"").replace(/ /g,"").split(",");for(const h of l){const m=h.endsWith("a"),u=parseInt(m?h.substring(0,h.length-1):h,10);e.externalSampleLength.push(String(u)),e.externalSampleLengthInt.push(u),e.externalSampleAdpcm.push(m&&u>0),m&&u>0?(e.externalAdpcm=!0,e.externalSampleTotalLength+=Math.trunc((u+1)/2)):(e.externalDeltaLength+=u,e.externalSampleTotalLength+=u)}if(e.externalSlots=Math.max(8,l.length),e.externalSlots>12)throw new Error("Error: more than 12 external samples");const d=[];for(let h=0;h<n.length;h++){const u=n[h].replace(/\r/g,"").replace(/\n/g,"").split("#"),y=u[0].replace(/ /g,"").split(",");let A=u[1].split(";");A=A.filter(E=>E.length>0),d.push({header:y,statements:A})}return yd(e,d,(h,m)=>{const u=m.substring(0,2),v=m.indexOf("(")+1,y=m.indexOf(")"),A=m.substring(v,y).replace(/ /g,"").split(",");return cd(h,m,u,A)})}const Sd="modulepreload",xd=function(t){return"/"+t},Gs={},yo=function(e,r,n){let a=Promise.resolve();if(r&&r.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),d=l?.nonce||l?.getAttribute("nonce");a=Promise.allSettled(r.map(h=>{if(h=xd(h),h in Gs)return;Gs[h]=!0;const m=h.endsWith(".css"),u=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${u}`))return;const v=document.createElement("link");if(v.rel=m?"stylesheet":Sd,m||(v.as="script"),v.crossOrigin="",v.href=h,d&&v.setAttribute("nonce",d),document.head.appendChild(v),m)return new Promise((y,A)=>{v.addEventListener("load",y),v.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(l){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=l,window.dispatchEvent(d),!d.defaultPrevented)throw l}return a.then(l=>{for(const d of l||[])d.status==="rejected"&&o(d.reason);return e().catch(o)})};async function Ld(t={}){var e,r=t,n=typeof window=="object",a=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(o){const{createRequire:c}=await yo(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var l=c(import.meta.url)}var d=[],h="./this.program",m=(c,s)=>{throw s},u=import.meta.url,v="";function y(c){return r.locateFile?r.locateFile(c,v):v+c}var A,E;if(o){var S=l("fs");u.startsWith("file:")&&(v=l("path").dirname(l("url").fileURLToPath(u))+"/"),E=c=>{c=W(c)?new URL(c):c;var s=S.readFileSync(c);return s},A=async(c,s=!0)=>{c=W(c)?new URL(c):c;var i=S.readFileSync(c,s?void 0:"utf8");return i},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(c,s)=>{throw process.exitCode=c,s}}else if(n||a){try{v=new URL(".",u).href}catch{}a&&(E=c=>{var s=new XMLHttpRequest;return s.open("GET",c,!1),s.responseType="arraybuffer",s.send(null),new Uint8Array(s.response)}),A=async c=>{if(W(c))return new Promise((i,f)=>{var g=new XMLHttpRequest;g.open("GET",c,!0),g.responseType="arraybuffer",g.onload=()=>{if(g.status==200||g.status==0&&g.response){i(g.response);return}f(g.status)},g.onerror=f,g.send(null)});var s=await fetch(c,{credentials:"same-origin"});if(s.ok)return s.arrayBuffer();throw new Error(s.status+" : "+s.url)}}var I=console.log.bind(console),$=console.error.bind(console),C,M=!1,P,W=c=>c.startsWith("file://"),ae,fe,B,X,F,K,x,T,D,J=!1;function ne(){var c=B.buffer;X=new Int8Array(c),K=new Int16Array(c),F=new Uint8Array(c),x=new Int32Array(c),T=new Uint32Array(c),D=new BigInt64Array(c),new BigUint64Array(c)}function de(){if(r.preRun)for(typeof r.preRun=="function"&&(r.preRun=[r.preRun]);r.preRun.length;)nt(r.preRun.shift());it(mt)}function Le(){J=!0,!r.noFSInit&&!w.initialized&&w.init(),zt.__wasm_call_ctors(),w.ignorePermissions=!1}function Ae(){hn(),w.quit()}function Me(){if(r.postRun)for(typeof r.postRun=="function"&&(r.postRun=[r.postRun]);r.postRun.length;)De(r.postRun.shift());it(ft)}var ue=0,ke=null;function U(c){ue++,r.monitorRunDependencies?.(ue)}function se(c){if(ue--,r.monitorRunDependencies?.(ue),ue==0&&ke){var s=ke;ke=null,s()}}function $e(c){r.onAbort?.(c),c="Aborted("+c+")",$(c),M=!0,c+=". Build with -sASSERTIONS for more info.";var s=new WebAssembly.RuntimeError(c);throw fe?.(s),s}var tt;function Fe(){return r.locateFile?y("vasm-m68k.wasm"):new URL("/assets/vasm-m68k-C1oaWw60.wasm",import.meta.url).href}function Nt(c){if(c==tt&&C)return new Uint8Array(C);if(E)return E(c);throw"both async and sync fetching of the wasm failed"}async function $t(c){if(!C)try{var s=await A(c);return new Uint8Array(s)}catch{}return Nt(c)}async function ut(c,s){try{var i=await $t(c),f=await WebAssembly.instantiate(i,s);return f}catch(g){$(`failed to asynchronously prepare wasm: ${g}`),$e(g)}}async function St(c,s,i){if(!c&&!W(s)&&!o)try{var f=fetch(s,{credentials:"same-origin"}),g=await WebAssembly.instantiateStreaming(f,i);return g}catch(b){$(`wasm streaming compile failed: ${b}`),$("falling back to ArrayBuffer instantiation")}return ut(s,i)}function gt(){return{env:Kn,wasi_snapshot_preview1:Kn}}async function xt(){function c(b,_){return zt=b.exports,B=zt.memory,ne(),Fn(zt),se(),zt}U();function s(b){return c(b.instance)}var i=gt();if(r.instantiateWasm)return new Promise((b,_)=>{r.instantiateWasm(i,(k,L)=>{b(c(k))})});tt??=Fe();var f=await St(C,tt,i),g=s(f);return g}class Ge{name="ExitStatus";constructor(s){this.message=`Program terminated with exit(${s})`,this.status=s}}var it=c=>{for(;c.length>0;)c.shift()(r)},ft=[],De=c=>ft.push(c),mt=[],nt=c=>mt.push(c),Te=!1,Ke=()=>{var c=x[+N.varargs>>2];return N.varargs+=4,c},Ve=Ke,me={isAbs:c=>c.charAt(0)==="/",splitPath:c=>{var s=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return s.exec(c).slice(1)},normalizeArray:(c,s)=>{for(var i=0,f=c.length-1;f>=0;f--){var g=c[f];g==="."?c.splice(f,1):g===".."?(c.splice(f,1),i++):i&&(c.splice(f,1),i--)}if(s)for(;i;i--)c.unshift("..");return c},normalize:c=>{var s=me.isAbs(c),i=c.slice(-1)==="/";return c=me.normalizeArray(c.split("/").filter(f=>!!f),!s).join("/"),!c&&!s&&(c="."),c&&i&&(c+="/"),(s?"/":"")+c},dirname:c=>{var s=me.splitPath(c),i=s[0],f=s[1];return!i&&!f?".":(f&&(f=f.slice(0,-1)),i+f)},basename:c=>c&&c.match(/([^\/]+|\/)\/*$/)[1],join:(...c)=>me.normalize(c.join("/")),join2:(c,s)=>me.normalize(c+"/"+s)},pe=()=>{if(o){var c=l("crypto");return s=>c.randomFillSync(s)}return s=>crypto.getRandomValues(s)},vt=c=>{(vt=pe())(c)},lt={resolve:(...c)=>{for(var s="",i=!1,f=c.length-1;f>=-1&&!i;f--){var g=f>=0?c[f]:w.cwd();if(typeof g!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!g)return"";s=g+"/"+s,i=me.isAbs(g)}return s=me.normalizeArray(s.split("/").filter(b=>!!b),!i).join("/"),(i?"/":"")+s||"."},relative:(c,s)=>{c=lt.resolve(c).slice(1),s=lt.resolve(s).slice(1);function i(V){for(var j=0;j<V.length&&V[j]==="";j++);for(var te=V.length-1;te>=0&&V[te]==="";te--);return j>te?[]:V.slice(j,te-j+1)}for(var f=i(c.split("/")),g=i(s.split("/")),b=Math.min(f.length,g.length),_=b,k=0;k<b;k++)if(f[k]!==g[k]){_=k;break}for(var L=[],k=_;k<f.length;k++)L.push("..");return L=L.concat(g.slice(_)),L.join("/")}},Pe=typeof TextDecoder<"u"?new TextDecoder:void 0,we=(c,s,i,f)=>{for(var g=s+i;c[s]&&!(s>=g);)++s;return s},Xe=(c,s=0,i,f)=>{var g=we(c,s,i);if(g-s>16&&c.buffer&&Pe)return Pe.decode(c.subarray(s,g));for(var b="";s<g;){var _=c[s++];if(!(_&128)){b+=String.fromCharCode(_);continue}var k=c[s++]&63;if((_&224)==192){b+=String.fromCharCode((_&31)<<6|k);continue}var L=c[s++]&63;if((_&240)==224?_=(_&15)<<12|k<<6|L:_=(_&7)<<18|k<<12|L<<6|c[s++]&63,_<65536)b+=String.fromCharCode(_);else{var V=_-65536;b+=String.fromCharCode(55296|V>>10,56320|V&1023)}}return b},We=[],ct=c=>{for(var s=0,i=0;i<c.length;++i){var f=c.charCodeAt(i);f<=127?s++:f<=2047?s+=2:f>=55296&&f<=57343?(s+=4,++i):s+=3}return s},Je=(c,s,i,f)=>{if(!(f>0))return 0;for(var g=i,b=i+f-1,_=0;_<c.length;++_){var k=c.codePointAt(_);if(k<=127){if(i>=b)break;s[i++]=k}else if(k<=2047){if(i+1>=b)break;s[i++]=192|k>>6,s[i++]=128|k&63}else if(k<=65535){if(i+2>=b)break;s[i++]=224|k>>12,s[i++]=128|k>>6&63,s[i++]=128|k&63}else{if(i+3>=b)break;s[i++]=240|k>>18,s[i++]=128|k>>12&63,s[i++]=128|k>>6&63,s[i++]=128|k&63,_++}}return s[i]=0,i-g},rt=(c,s,i)=>{var f=ct(c)+1,g=new Array(f),b=Je(c,g,0,g.length);return g.length=b,g},wt=()=>{if(!We.length){var c=null;if(o){var s=256,i=Buffer.alloc(s),f=0,g=process.stdin.fd;try{f=S.readSync(g,i,0,s)}catch(b){if(b.toString().includes("EOF"))f=0;else throw b}f>0&&(c=i.slice(0,f).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(c=window.prompt("Input: "),c!==null&&(c+=`
`));if(!c)return null;We=rt(c)}return We.shift()},je={ttys:[],init(){},shutdown(){},register(c,s){je.ttys[c]={input:[],output:[],ops:s},w.registerDevice(c,je.stream_ops)},stream_ops:{open(c){var s=je.ttys[c.node.rdev];if(!s)throw new w.ErrnoError(43);c.tty=s,c.seekable=!1},close(c){c.tty.ops.fsync(c.tty)},fsync(c){c.tty.ops.fsync(c.tty)},read(c,s,i,f,g){if(!c.tty||!c.tty.ops.get_char)throw new w.ErrnoError(60);for(var b=0,_=0;_<f;_++){var k;try{k=c.tty.ops.get_char(c.tty)}catch{throw new w.ErrnoError(29)}if(k===void 0&&b===0)throw new w.ErrnoError(6);if(k==null)break;b++,s[i+_]=k}return b&&(c.node.atime=Date.now()),b},write(c,s,i,f,g){if(!c.tty||!c.tty.ops.put_char)throw new w.ErrnoError(60);try{for(var b=0;b<f;b++)c.tty.ops.put_char(c.tty,s[i+b])}catch{throw new w.ErrnoError(29)}return f&&(c.node.mtime=c.node.ctime=Date.now()),b}},default_tty_ops:{get_char(c){return wt()},put_char(c,s){s===null||s===10?(I(Xe(c.output)),c.output=[]):s!=0&&c.output.push(s)},fsync(c){c.output?.length>0&&(I(Xe(c.output)),c.output=[])},ioctl_tcgets(c){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(c,s,i){return 0},ioctl_tiocgwinsz(c){return[24,80]}},default_tty1_ops:{put_char(c,s){s===null||s===10?($(Xe(c.output)),c.output=[]):s!=0&&c.output.push(s)},fsync(c){c.output?.length>0&&($(Xe(c.output)),c.output=[])}}},Ye=c=>{$e()},Q={ops_table:null,mount(c){return Q.createNode(null,"/",16895,0)},createNode(c,s,i,f){if(w.isBlkdev(i)||w.isFIFO(i))throw new w.ErrnoError(63);Q.ops_table||={dir:{node:{getattr:Q.node_ops.getattr,setattr:Q.node_ops.setattr,lookup:Q.node_ops.lookup,mknod:Q.node_ops.mknod,rename:Q.node_ops.rename,unlink:Q.node_ops.unlink,rmdir:Q.node_ops.rmdir,readdir:Q.node_ops.readdir,symlink:Q.node_ops.symlink},stream:{llseek:Q.stream_ops.llseek}},file:{node:{getattr:Q.node_ops.getattr,setattr:Q.node_ops.setattr},stream:{llseek:Q.stream_ops.llseek,read:Q.stream_ops.read,write:Q.stream_ops.write,mmap:Q.stream_ops.mmap,msync:Q.stream_ops.msync}},link:{node:{getattr:Q.node_ops.getattr,setattr:Q.node_ops.setattr,readlink:Q.node_ops.readlink},stream:{}},chrdev:{node:{getattr:Q.node_ops.getattr,setattr:Q.node_ops.setattr},stream:w.chrdev_stream_ops}};var g=w.createNode(c,s,i,f);return w.isDir(g.mode)?(g.node_ops=Q.ops_table.dir.node,g.stream_ops=Q.ops_table.dir.stream,g.contents={}):w.isFile(g.mode)?(g.node_ops=Q.ops_table.file.node,g.stream_ops=Q.ops_table.file.stream,g.usedBytes=0,g.contents=null):w.isLink(g.mode)?(g.node_ops=Q.ops_table.link.node,g.stream_ops=Q.ops_table.link.stream):w.isChrdev(g.mode)&&(g.node_ops=Q.ops_table.chrdev.node,g.stream_ops=Q.ops_table.chrdev.stream),g.atime=g.mtime=g.ctime=Date.now(),c&&(c.contents[s]=g,c.atime=c.mtime=c.ctime=g.atime),g},getFileDataAsTypedArray(c){return c.contents?c.contents.subarray?c.contents.subarray(0,c.usedBytes):new Uint8Array(c.contents):new Uint8Array(0)},expandFileStorage(c,s){var i=c.contents?c.contents.length:0;if(!(i>=s)){var f=1024*1024;s=Math.max(s,i*(i<f?2:1.125)>>>0),i!=0&&(s=Math.max(s,256));var g=c.contents;c.contents=new Uint8Array(s),c.usedBytes>0&&c.contents.set(g.subarray(0,c.usedBytes),0)}},resizeFileStorage(c,s){if(c.usedBytes!=s)if(s==0)c.contents=null,c.usedBytes=0;else{var i=c.contents;c.contents=new Uint8Array(s),i&&c.contents.set(i.subarray(0,Math.min(s,c.usedBytes))),c.usedBytes=s}},node_ops:{getattr(c){var s={};return s.dev=w.isChrdev(c.mode)?c.id:1,s.ino=c.id,s.mode=c.mode,s.nlink=1,s.uid=0,s.gid=0,s.rdev=c.rdev,w.isDir(c.mode)?s.size=4096:w.isFile(c.mode)?s.size=c.usedBytes:w.isLink(c.mode)?s.size=c.link.length:s.size=0,s.atime=new Date(c.atime),s.mtime=new Date(c.mtime),s.ctime=new Date(c.ctime),s.blksize=4096,s.blocks=Math.ceil(s.size/s.blksize),s},setattr(c,s){for(const i of["mode","atime","mtime","ctime"])s[i]!=null&&(c[i]=s[i]);s.size!==void 0&&Q.resizeFileStorage(c,s.size)},lookup(c,s){throw Q.doesNotExistError||(Q.doesNotExistError=new w.ErrnoError(44),Q.doesNotExistError.stack="<generic error, no stack>"),Q.doesNotExistError},mknod(c,s,i,f){return Q.createNode(c,s,i,f)},rename(c,s,i){var f;try{f=w.lookupNode(s,i)}catch{}if(f){if(w.isDir(c.mode))for(var g in f.contents)throw new w.ErrnoError(55);w.hashRemoveNode(f)}delete c.parent.contents[c.name],s.contents[i]=c,c.name=i,s.ctime=s.mtime=c.parent.ctime=c.parent.mtime=Date.now()},unlink(c,s){delete c.contents[s],c.ctime=c.mtime=Date.now()},rmdir(c,s){var i=w.lookupNode(c,s);for(var f in i.contents)throw new w.ErrnoError(55);delete c.contents[s],c.ctime=c.mtime=Date.now()},readdir(c){return[".","..",...Object.keys(c.contents)]},symlink(c,s,i){var f=Q.createNode(c,s,41471,0);return f.link=i,f},readlink(c){if(!w.isLink(c.mode))throw new w.ErrnoError(28);return c.link}},stream_ops:{read(c,s,i,f,g){var b=c.node.contents;if(g>=c.node.usedBytes)return 0;var _=Math.min(c.node.usedBytes-g,f);if(_>8&&b.subarray)s.set(b.subarray(g,g+_),i);else for(var k=0;k<_;k++)s[i+k]=b[g+k];return _},write(c,s,i,f,g,b){if(s.buffer===X.buffer&&(b=!1),!f)return 0;var _=c.node;if(_.mtime=_.ctime=Date.now(),s.subarray&&(!_.contents||_.contents.subarray)){if(b)return _.contents=s.subarray(i,i+f),_.usedBytes=f,f;if(_.usedBytes===0&&g===0)return _.contents=s.slice(i,i+f),_.usedBytes=f,f;if(g+f<=_.usedBytes)return _.contents.set(s.subarray(i,i+f),g),f}if(Q.expandFileStorage(_,g+f),_.contents.subarray&&s.subarray)_.contents.set(s.subarray(i,i+f),g);else for(var k=0;k<f;k++)_.contents[g+k]=s[i+k];return _.usedBytes=Math.max(_.usedBytes,g+f),f},llseek(c,s,i){var f=s;if(i===1?f+=c.position:i===2&&w.isFile(c.node.mode)&&(f+=c.node.usedBytes),f<0)throw new w.ErrnoError(28);return f},mmap(c,s,i,f,g){if(!w.isFile(c.node.mode))throw new w.ErrnoError(43);var b,_,k=c.node.contents;if(!(g&2)&&k&&k.buffer===X.buffer)_=!1,b=k.byteOffset;else{if(_=!0,b=Ye(),!b)throw new w.ErrnoError(48);k&&((i>0||i+s<k.length)&&(k.subarray?k=k.subarray(i,i+s):k=Array.prototype.slice.call(k,i,i+s)),X.set(k,b))}return{ptr:b,allocated:_}},msync(c,s,i,f,g){return Q.stream_ops.write(c,s,0,f,i,!1),0}}},ee=async c=>{var s=await A(c);return new Uint8Array(s)},st=(...c)=>w.createDataFile(...c),bt=[],yt=(c,s,i,f)=>{typeof Browser<"u"&&Browser.init();var g=!1;return bt.forEach(b=>{g||b.canHandle(s)&&(b.handle(c,s,i,f),g=!0)}),g},Lt=(c,s,i,f,g,b,_,k,L,V)=>{var j=s?lt.resolve(me.join2(c,s)):c;function te(Z){function z(q){V?.(),k||st(c,s,q,f,g,L),b?.(),se()}yt(Z,j,z,()=>{_?.(),se()})||z(Z)}U(),typeof i=="string"?ee(i).then(te,_):te(i)},pt=c=>{var s={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},i=s[c];if(typeof i>"u")throw new Error(`Unknown file open mode: ${c}`);return i},R=(c,s)=>{var i=0;return c&&(i|=365),s&&(i|=146),i},w={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(c){this.errno=c}},FSStream:class{shared={};get object(){return this.node}set object(c){this.node=c}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(c){this.shared.flags=c}get position(){return this.shared.position}set position(c){this.shared.position=c}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(c,s,i,f){c||(c=this),this.parent=c,this.mount=c.mount,this.id=w.nextInode++,this.name=s,this.mode=i,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(c){c?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(c){c?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return w.isDir(this.mode)}get isDevice(){return w.isChrdev(this.mode)}},lookupPath(c,s={}){if(!c)throw new w.ErrnoError(44);s.follow_mount??=!0,me.isAbs(c)||(c=w.cwd()+"/"+c);e:for(var i=0;i<40;i++){for(var f=c.split("/").filter(V=>!!V),g=w.root,b="/",_=0;_<f.length;_++){var k=_===f.length-1;if(k&&s.parent)break;if(f[_]!=="."){if(f[_]===".."){if(b=me.dirname(b),w.isRoot(g)){c=b+"/"+f.slice(_+1).join("/"),i--;continue e}else g=g.parent;continue}b=me.join2(b,f[_]);try{g=w.lookupNode(g,f[_])}catch(V){if(V?.errno===44&&k&&s.noent_okay)return{path:b};throw V}if(w.isMountpoint(g)&&(!k||s.follow_mount)&&(g=g.mounted.root),w.isLink(g.mode)&&(!k||s.follow)){if(!g.node_ops.readlink)throw new w.ErrnoError(52);var L=g.node_ops.readlink(g);me.isAbs(L)||(L=me.dirname(b)+"/"+L),c=L+"/"+f.slice(_+1).join("/");continue e}}}return{path:b,node:g}}throw new w.ErrnoError(32)},getPath(c){for(var s;;){if(w.isRoot(c)){var i=c.mount.mountpoint;return s?i[i.length-1]!=="/"?`${i}/${s}`:i+s:i}s=s?`${c.name}/${s}`:c.name,c=c.parent}},hashName(c,s){for(var i=0,f=0;f<s.length;f++)i=(i<<5)-i+s.charCodeAt(f)|0;return(c+i>>>0)%w.nameTable.length},hashAddNode(c){var s=w.hashName(c.parent.id,c.name);c.name_next=w.nameTable[s],w.nameTable[s]=c},hashRemoveNode(c){var s=w.hashName(c.parent.id,c.name);if(w.nameTable[s]===c)w.nameTable[s]=c.name_next;else for(var i=w.nameTable[s];i;){if(i.name_next===c){i.name_next=c.name_next;break}i=i.name_next}},lookupNode(c,s){var i=w.mayLookup(c);if(i)throw new w.ErrnoError(i);for(var f=w.hashName(c.id,s),g=w.nameTable[f];g;g=g.name_next){var b=g.name;if(g.parent.id===c.id&&b===s)return g}return w.lookup(c,s)},createNode(c,s,i,f){var g=new w.FSNode(c,s,i,f);return w.hashAddNode(g),g},destroyNode(c){w.hashRemoveNode(c)},isRoot(c){return c===c.parent},isMountpoint(c){return!!c.mounted},isFile(c){return(c&61440)===32768},isDir(c){return(c&61440)===16384},isLink(c){return(c&61440)===40960},isChrdev(c){return(c&61440)===8192},isBlkdev(c){return(c&61440)===24576},isFIFO(c){return(c&61440)===4096},isSocket(c){return(c&49152)===49152},flagsToPermissionString(c){var s=["r","w","rw"][c&3];return c&512&&(s+="w"),s},nodePermissions(c,s){return w.ignorePermissions?0:s.includes("r")&&!(c.mode&292)||s.includes("w")&&!(c.mode&146)||s.includes("x")&&!(c.mode&73)?2:0},mayLookup(c){if(!w.isDir(c.mode))return 54;var s=w.nodePermissions(c,"x");return s||(c.node_ops.lookup?0:2)},mayCreate(c,s){if(!w.isDir(c.mode))return 54;try{var i=w.lookupNode(c,s);return 20}catch{}return w.nodePermissions(c,"wx")},mayDelete(c,s,i){var f;try{f=w.lookupNode(c,s)}catch(b){return b.errno}var g=w.nodePermissions(c,"wx");if(g)return g;if(i){if(!w.isDir(f.mode))return 54;if(w.isRoot(f)||w.getPath(f)===w.cwd())return 10}else if(w.isDir(f.mode))return 31;return 0},mayOpen(c,s){return c?w.isLink(c.mode)?32:w.isDir(c.mode)&&(w.flagsToPermissionString(s)!=="r"||s&576)?31:w.nodePermissions(c,w.flagsToPermissionString(s)):44},checkOpExists(c,s){if(!c)throw new w.ErrnoError(s);return c},MAX_OPEN_FDS:4096,nextfd(){for(var c=0;c<=w.MAX_OPEN_FDS;c++)if(!w.streams[c])return c;throw new w.ErrnoError(33)},getStreamChecked(c){var s=w.getStream(c);if(!s)throw new w.ErrnoError(8);return s},getStream:c=>w.streams[c],createStream(c,s=-1){return c=Object.assign(new w.FSStream,c),s==-1&&(s=w.nextfd()),c.fd=s,w.streams[s]=c,c},closeStream(c){w.streams[c]=null},dupStream(c,s=-1){var i=w.createStream(c,s);return i.stream_ops?.dup?.(i),i},doSetAttr(c,s,i){var f=c?.stream_ops.setattr,g=f?c:s;f??=s.node_ops.setattr,w.checkOpExists(f,63),f(g,i)},chrdev_stream_ops:{open(c){var s=w.getDevice(c.node.rdev);c.stream_ops=s.stream_ops,c.stream_ops.open?.(c)},llseek(){throw new w.ErrnoError(70)}},major:c=>c>>8,minor:c=>c&255,makedev:(c,s)=>c<<8|s,registerDevice(c,s){w.devices[c]={stream_ops:s}},getDevice:c=>w.devices[c],getMounts(c){for(var s=[],i=[c];i.length;){var f=i.pop();s.push(f),i.push(...f.mounts)}return s},syncfs(c,s){typeof c=="function"&&(s=c,c=!1),w.syncFSRequests++,w.syncFSRequests>1&&$(`warning: ${w.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var i=w.getMounts(w.root.mount),f=0;function g(_){return w.syncFSRequests--,s(_)}function b(_){if(_)return b.errored?void 0:(b.errored=!0,g(_));++f>=i.length&&g(null)}i.forEach(_=>{if(!_.type.syncfs)return b(null);_.type.syncfs(_,c,b)})},mount(c,s,i){var f=i==="/",g=!i,b;if(f&&w.root)throw new w.ErrnoError(10);if(!f&&!g){var _=w.lookupPath(i,{follow_mount:!1});if(i=_.path,b=_.node,w.isMountpoint(b))throw new w.ErrnoError(10);if(!w.isDir(b.mode))throw new w.ErrnoError(54)}var k={type:c,opts:s,mountpoint:i,mounts:[]},L=c.mount(k);return L.mount=k,k.root=L,f?w.root=L:b&&(b.mounted=k,b.mount&&b.mount.mounts.push(k)),L},unmount(c){var s=w.lookupPath(c,{follow_mount:!1});if(!w.isMountpoint(s.node))throw new w.ErrnoError(28);var i=s.node,f=i.mounted,g=w.getMounts(f);Object.keys(w.nameTable).forEach(_=>{for(var k=w.nameTable[_];k;){var L=k.name_next;g.includes(k.mount)&&w.destroyNode(k),k=L}}),i.mounted=null;var b=i.mount.mounts.indexOf(f);i.mount.mounts.splice(b,1)},lookup(c,s){return c.node_ops.lookup(c,s)},mknod(c,s,i){var f=w.lookupPath(c,{parent:!0}),g=f.node,b=me.basename(c);if(!b)throw new w.ErrnoError(28);if(b==="."||b==="..")throw new w.ErrnoError(20);var _=w.mayCreate(g,b);if(_)throw new w.ErrnoError(_);if(!g.node_ops.mknod)throw new w.ErrnoError(63);return g.node_ops.mknod(g,b,s,i)},statfs(c){return w.statfsNode(w.lookupPath(c,{follow:!0}).node)},statfsStream(c){return w.statfsNode(c.node)},statfsNode(c){var s={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:w.nextInode,ffree:w.nextInode-1,fsid:42,flags:2,namelen:255};return c.node_ops.statfs&&Object.assign(s,c.node_ops.statfs(c.mount.opts.root)),s},create(c,s=438){return s&=4095,s|=32768,w.mknod(c,s,0)},mkdir(c,s=511){return s&=1023,s|=16384,w.mknod(c,s,0)},mkdirTree(c,s){var i=c.split("/"),f="";for(var g of i)if(g){(f||me.isAbs(c))&&(f+="/"),f+=g;try{w.mkdir(f,s)}catch(b){if(b.errno!=20)throw b}}},mkdev(c,s,i){return typeof i>"u"&&(i=s,s=438),s|=8192,w.mknod(c,s,i)},symlink(c,s){if(!lt.resolve(c))throw new w.ErrnoError(44);var i=w.lookupPath(s,{parent:!0}),f=i.node;if(!f)throw new w.ErrnoError(44);var g=me.basename(s),b=w.mayCreate(f,g);if(b)throw new w.ErrnoError(b);if(!f.node_ops.symlink)throw new w.ErrnoError(63);return f.node_ops.symlink(f,g,c)},rename(c,s){var i=me.dirname(c),f=me.dirname(s),g=me.basename(c),b=me.basename(s),_,k,L;if(_=w.lookupPath(c,{parent:!0}),k=_.node,_=w.lookupPath(s,{parent:!0}),L=_.node,!k||!L)throw new w.ErrnoError(44);if(k.mount!==L.mount)throw new w.ErrnoError(75);var V=w.lookupNode(k,g),j=lt.relative(c,f);if(j.charAt(0)!==".")throw new w.ErrnoError(28);if(j=lt.relative(s,i),j.charAt(0)!==".")throw new w.ErrnoError(55);var te;try{te=w.lookupNode(L,b)}catch{}if(V!==te){var Z=w.isDir(V.mode),z=w.mayDelete(k,g,Z);if(z)throw new w.ErrnoError(z);if(z=te?w.mayDelete(L,b,Z):w.mayCreate(L,b),z)throw new w.ErrnoError(z);if(!k.node_ops.rename)throw new w.ErrnoError(63);if(w.isMountpoint(V)||te&&w.isMountpoint(te))throw new w.ErrnoError(10);if(L!==k&&(z=w.nodePermissions(k,"w"),z))throw new w.ErrnoError(z);w.hashRemoveNode(V);try{k.node_ops.rename(V,L,b),V.parent=L}catch(q){throw q}finally{w.hashAddNode(V)}}},rmdir(c){var s=w.lookupPath(c,{parent:!0}),i=s.node,f=me.basename(c),g=w.lookupNode(i,f),b=w.mayDelete(i,f,!0);if(b)throw new w.ErrnoError(b);if(!i.node_ops.rmdir)throw new w.ErrnoError(63);if(w.isMountpoint(g))throw new w.ErrnoError(10);i.node_ops.rmdir(i,f),w.destroyNode(g)},readdir(c){var s=w.lookupPath(c,{follow:!0}),i=s.node,f=w.checkOpExists(i.node_ops.readdir,54);return f(i)},unlink(c){var s=w.lookupPath(c,{parent:!0}),i=s.node;if(!i)throw new w.ErrnoError(44);var f=me.basename(c),g=w.lookupNode(i,f),b=w.mayDelete(i,f,!1);if(b)throw new w.ErrnoError(b);if(!i.node_ops.unlink)throw new w.ErrnoError(63);if(w.isMountpoint(g))throw new w.ErrnoError(10);i.node_ops.unlink(i,f),w.destroyNode(g)},readlink(c){var s=w.lookupPath(c),i=s.node;if(!i)throw new w.ErrnoError(44);if(!i.node_ops.readlink)throw new w.ErrnoError(28);return i.node_ops.readlink(i)},stat(c,s){var i=w.lookupPath(c,{follow:!s}),f=i.node,g=w.checkOpExists(f.node_ops.getattr,63);return g(f)},fstat(c){var s=w.getStreamChecked(c),i=s.node,f=s.stream_ops.getattr,g=f?s:i;return f??=i.node_ops.getattr,w.checkOpExists(f,63),f(g)},lstat(c){return w.stat(c,!0)},doChmod(c,s,i,f){w.doSetAttr(c,s,{mode:i&4095|s.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(c,s,i){var f;if(typeof c=="string"){var g=w.lookupPath(c,{follow:!i});f=g.node}else f=c;w.doChmod(null,f,s,i)},lchmod(c,s){w.chmod(c,s,!0)},fchmod(c,s){var i=w.getStreamChecked(c);w.doChmod(i,i.node,s,!1)},doChown(c,s,i){w.doSetAttr(c,s,{timestamp:Date.now(),dontFollow:i})},chown(c,s,i,f){var g;if(typeof c=="string"){var b=w.lookupPath(c,{follow:!f});g=b.node}else g=c;w.doChown(null,g,f)},lchown(c,s,i){w.chown(c,s,i,!0)},fchown(c,s,i){var f=w.getStreamChecked(c);w.doChown(f,f.node,!1)},doTruncate(c,s,i){if(w.isDir(s.mode))throw new w.ErrnoError(31);if(!w.isFile(s.mode))throw new w.ErrnoError(28);var f=w.nodePermissions(s,"w");if(f)throw new w.ErrnoError(f);w.doSetAttr(c,s,{size:i,timestamp:Date.now()})},truncate(c,s){if(s<0)throw new w.ErrnoError(28);var i;if(typeof c=="string"){var f=w.lookupPath(c,{follow:!0});i=f.node}else i=c;w.doTruncate(null,i,s)},ftruncate(c,s){var i=w.getStreamChecked(c);if(s<0||!(i.flags&2097155))throw new w.ErrnoError(28);w.doTruncate(i,i.node,s)},utime(c,s,i){var f=w.lookupPath(c,{follow:!0}),g=f.node,b=w.checkOpExists(g.node_ops.setattr,63);b(g,{atime:s,mtime:i})},open(c,s,i=438){if(c==="")throw new w.ErrnoError(44);s=typeof s=="string"?pt(s):s,s&64?i=i&4095|32768:i=0;var f,g;if(typeof c=="object")f=c;else{g=c.endsWith("/");var b=w.lookupPath(c,{follow:!(s&131072),noent_okay:!0});f=b.node,c=b.path}var _=!1;if(s&64)if(f){if(s&128)throw new w.ErrnoError(20)}else{if(g)throw new w.ErrnoError(31);f=w.mknod(c,i|511,0),_=!0}if(!f)throw new w.ErrnoError(44);if(w.isChrdev(f.mode)&&(s&=-513),s&65536&&!w.isDir(f.mode))throw new w.ErrnoError(54);if(!_){var k=w.mayOpen(f,s);if(k)throw new w.ErrnoError(k)}s&512&&!_&&w.truncate(f,0),s&=-131713;var L=w.createStream({node:f,path:w.getPath(f),flags:s,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return L.stream_ops.open&&L.stream_ops.open(L),_&&w.chmod(f,i&511),r.logReadFiles&&!(s&1)&&(c in w.readFiles||(w.readFiles[c]=1)),L},close(c){if(w.isClosed(c))throw new w.ErrnoError(8);c.getdents&&(c.getdents=null);try{c.stream_ops.close&&c.stream_ops.close(c)}catch(s){throw s}finally{w.closeStream(c.fd)}c.fd=null},isClosed(c){return c.fd===null},llseek(c,s,i){if(w.isClosed(c))throw new w.ErrnoError(8);if(!c.seekable||!c.stream_ops.llseek)throw new w.ErrnoError(70);if(i!=0&&i!=1&&i!=2)throw new w.ErrnoError(28);return c.position=c.stream_ops.llseek(c,s,i),c.ungotten=[],c.position},read(c,s,i,f,g){if(f<0||g<0)throw new w.ErrnoError(28);if(w.isClosed(c))throw new w.ErrnoError(8);if((c.flags&2097155)===1)throw new w.ErrnoError(8);if(w.isDir(c.node.mode))throw new w.ErrnoError(31);if(!c.stream_ops.read)throw new w.ErrnoError(28);var b=typeof g<"u";if(!b)g=c.position;else if(!c.seekable)throw new w.ErrnoError(70);var _=c.stream_ops.read(c,s,i,f,g);return b||(c.position+=_),_},write(c,s,i,f,g,b){if(f<0||g<0)throw new w.ErrnoError(28);if(w.isClosed(c))throw new w.ErrnoError(8);if(!(c.flags&2097155))throw new w.ErrnoError(8);if(w.isDir(c.node.mode))throw new w.ErrnoError(31);if(!c.stream_ops.write)throw new w.ErrnoError(28);c.seekable&&c.flags&1024&&w.llseek(c,0,2);var _=typeof g<"u";if(!_)g=c.position;else if(!c.seekable)throw new w.ErrnoError(70);var k=c.stream_ops.write(c,s,i,f,g,b);return _||(c.position+=k),k},mmap(c,s,i,f,g){if(f&2&&!(g&2)&&(c.flags&2097155)!==2)throw new w.ErrnoError(2);if((c.flags&2097155)===1)throw new w.ErrnoError(2);if(!c.stream_ops.mmap)throw new w.ErrnoError(43);if(!s)throw new w.ErrnoError(28);return c.stream_ops.mmap(c,s,i,f,g)},msync(c,s,i,f,g){return c.stream_ops.msync?c.stream_ops.msync(c,s,i,f,g):0},ioctl(c,s,i){if(!c.stream_ops.ioctl)throw new w.ErrnoError(59);return c.stream_ops.ioctl(c,s,i)},readFile(c,s={}){if(s.flags=s.flags||0,s.encoding=s.encoding||"binary",s.encoding!=="utf8"&&s.encoding!=="binary")throw new Error(`Invalid encoding type "${s.encoding}"`);var i=w.open(c,s.flags),f=w.stat(c),g=f.size,b=new Uint8Array(g);return w.read(i,b,0,g,0),s.encoding==="utf8"&&(b=Xe(b)),w.close(i),b},writeFile(c,s,i={}){i.flags=i.flags||577;var f=w.open(c,i.flags,i.mode);if(typeof s=="string"&&(s=new Uint8Array(rt(s))),ArrayBuffer.isView(s))w.write(f,s,0,s.byteLength,void 0,i.canOwn);else throw new Error("Unsupported data type");w.close(f)},cwd:()=>w.currentPath,chdir(c){var s=w.lookupPath(c,{follow:!0});if(s.node===null)throw new w.ErrnoError(44);if(!w.isDir(s.node.mode))throw new w.ErrnoError(54);var i=w.nodePermissions(s.node,"x");if(i)throw new w.ErrnoError(i);w.currentPath=s.path},createDefaultDirectories(){w.mkdir("/tmp"),w.mkdir("/home"),w.mkdir("/home/web_user")},createDefaultDevices(){w.mkdir("/dev"),w.registerDevice(w.makedev(1,3),{read:()=>0,write:(f,g,b,_,k)=>_,llseek:()=>0}),w.mkdev("/dev/null",w.makedev(1,3)),je.register(w.makedev(5,0),je.default_tty_ops),je.register(w.makedev(6,0),je.default_tty1_ops),w.mkdev("/dev/tty",w.makedev(5,0)),w.mkdev("/dev/tty1",w.makedev(6,0));var c=new Uint8Array(1024),s=0,i=()=>(s===0&&(vt(c),s=c.byteLength),c[--s]);w.createDevice("/dev","random",i),w.createDevice("/dev","urandom",i),w.mkdir("/dev/shm"),w.mkdir("/dev/shm/tmp")},createSpecialDirectories(){w.mkdir("/proc");var c=w.mkdir("/proc/self");w.mkdir("/proc/self/fd"),w.mount({mount(){var s=w.createNode(c,"fd",16895,73);return s.stream_ops={llseek:Q.stream_ops.llseek},s.node_ops={lookup(i,f){var g=+f,b=w.getStreamChecked(g),_={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>b.path},id:g+1};return _.parent=_,_},readdir(){return Array.from(w.streams.entries()).filter(([i,f])=>f).map(([i,f])=>i.toString())}},s}},{},"/proc/self/fd")},createStandardStreams(c,s,i){c?w.createDevice("/dev","stdin",c):w.symlink("/dev/tty","/dev/stdin"),s?w.createDevice("/dev","stdout",null,s):w.symlink("/dev/tty","/dev/stdout"),i?w.createDevice("/dev","stderr",null,i):w.symlink("/dev/tty1","/dev/stderr"),w.open("/dev/stdin",0),w.open("/dev/stdout",1),w.open("/dev/stderr",1)},staticInit(){w.nameTable=new Array(4096),w.mount(Q,{},"/"),w.createDefaultDirectories(),w.createDefaultDevices(),w.createSpecialDirectories(),w.filesystems={MEMFS:Q}},init(c,s,i){w.initialized=!0,c??=r.stdin,s??=r.stdout,i??=r.stderr,w.createStandardStreams(c,s,i)},quit(){w.initialized=!1,gn(0);for(var c of w.streams)c&&w.close(c)},findObject(c,s){var i=w.analyzePath(c,s);return i.exists?i.object:null},analyzePath(c,s){try{var i=w.lookupPath(c,{follow:!s});c=i.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var i=w.lookupPath(c,{parent:!0});f.parentExists=!0,f.parentPath=i.path,f.parentObject=i.node,f.name=me.basename(c),i=w.lookupPath(c,{follow:!s}),f.exists=!0,f.path=i.path,f.object=i.node,f.name=i.node.name,f.isRoot=i.path==="/"}catch(g){f.error=g.errno}return f},createPath(c,s,i,f){c=typeof c=="string"?c:w.getPath(c);for(var g=s.split("/").reverse();g.length;){var b=g.pop();if(b){var _=me.join2(c,b);try{w.mkdir(_)}catch(k){if(k.errno!=20)throw k}c=_}}return _},createFile(c,s,i,f,g){var b=me.join2(typeof c=="string"?c:w.getPath(c),s),_=R(f,g);return w.create(b,_)},createDataFile(c,s,i,f,g,b){var _=s;c&&(c=typeof c=="string"?c:w.getPath(c),_=s?me.join2(c,s):c);var k=R(f,g),L=w.create(_,k);if(i){if(typeof i=="string"){for(var V=new Array(i.length),j=0,te=i.length;j<te;++j)V[j]=i.charCodeAt(j);i=V}w.chmod(L,k|146);var Z=w.open(L,577);w.write(Z,i,0,i.length,0,b),w.close(Z),w.chmod(L,k)}},createDevice(c,s,i,f){var g=me.join2(typeof c=="string"?c:w.getPath(c),s),b=R(!!i,!!f);w.createDevice.major??=64;var _=w.makedev(w.createDevice.major++,0);return w.registerDevice(_,{open(k){k.seekable=!1},close(k){f?.buffer?.length&&f(10)},read(k,L,V,j,te){for(var Z=0,z=0;z<j;z++){var q;try{q=i()}catch{throw new w.ErrnoError(29)}if(q===void 0&&Z===0)throw new w.ErrnoError(6);if(q==null)break;Z++,L[V+z]=q}return Z&&(k.node.atime=Date.now()),Z},write(k,L,V,j,te){for(var Z=0;Z<j;Z++)try{f(L[V+Z])}catch{throw new w.ErrnoError(29)}return j&&(k.node.mtime=k.node.ctime=Date.now()),Z}}),w.mkdev(g,b,_)},forceLoadFile(c){if(c.isDevice||c.isFolder||c.link||c.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{c.contents=E(c.url),c.usedBytes=c.contents.length}catch{throw new w.ErrnoError(29)}},createLazyFile(c,s,i,f,g){class b{lengthKnown=!1;chunks=[];get(z){if(!(z>this.length-1||z<0)){var q=z%this.chunkSize,re=z/this.chunkSize|0;return this.getter(re)[q]}}setDataGetter(z){this.getter=z}cacheLength(){var z=new XMLHttpRequest;if(z.open("HEAD",i,!1),z.send(null),!(z.status>=200&&z.status<300||z.status===304))throw new Error("Couldn't load "+i+". Status: "+z.status);var q=Number(z.getResponseHeader("Content-length")),re,Ne=(re=z.getResponseHeader("Accept-Ranges"))&&re==="bytes",Ce=(re=z.getResponseHeader("Content-Encoding"))&&re==="gzip",Re=1024*1024;Ne||(Re=q);var Ie=(Ze,qe)=>{if(Ze>qe)throw new Error("invalid range ("+Ze+", "+qe+") or no bytes requested!");if(qe>q-1)throw new Error("only "+q+" bytes available! programmer error!");var xe=new XMLHttpRequest;if(xe.open("GET",i,!1),q!==Re&&xe.setRequestHeader("Range","bytes="+Ze+"-"+qe),xe.responseType="arraybuffer",xe.overrideMimeType&&xe.overrideMimeType("text/plain; charset=x-user-defined"),xe.send(null),!(xe.status>=200&&xe.status<300||xe.status===304))throw new Error("Couldn't load "+i+". Status: "+xe.status);return xe.response!==void 0?new Uint8Array(xe.response||[]):rt(xe.responseText||"")},Be=this;Be.setDataGetter(Ze=>{var qe=Ze*Re,xe=(Ze+1)*Re-1;if(xe=Math.min(xe,q-1),typeof Be.chunks[Ze]>"u"&&(Be.chunks[Ze]=Ie(qe,xe)),typeof Be.chunks[Ze]>"u")throw new Error("doXHR failed!");return Be.chunks[Ze]}),(Ce||!q)&&(Re=q=1,q=this.getter(0).length,Re=q,I("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=q,this._chunkSize=Re,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!a)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var _=new b,k={isDevice:!1,contents:_}}else var k={isDevice:!1,url:i};var L=w.createFile(c,s,k,f,g);k.contents?L.contents=k.contents:k.url&&(L.contents=null,L.url=k.url),Object.defineProperties(L,{usedBytes:{get:function(){return this.contents.length}}});var V={},j=Object.keys(L.stream_ops);j.forEach(Z=>{var z=L.stream_ops[Z];V[Z]=(...q)=>(w.forceLoadFile(L),z(...q))});function te(Z,z,q,re,Ne){var Ce=Z.node.contents;if(Ne>=Ce.length)return 0;var Re=Math.min(Ce.length-Ne,re);if(Ce.slice)for(var Ie=0;Ie<Re;Ie++)z[q+Ie]=Ce[Ne+Ie];else for(var Ie=0;Ie<Re;Ie++)z[q+Ie]=Ce.get(Ne+Ie);return Re}return V.read=(Z,z,q,re,Ne)=>(w.forceLoadFile(L),te(Z,z,q,re,Ne)),V.mmap=(Z,z,q,re,Ne)=>{w.forceLoadFile(L);var Ce=Ye();if(!Ce)throw new w.ErrnoError(48);return te(Z,X,Ce,z,q),{ptr:Ce,allocated:!0}},L.stream_ops=V,L}},p=(c,s,i)=>c?Xe(F,c,s):"",N={DEFAULT_POLLMASK:5,calculateAt(c,s,i){if(me.isAbs(s))return s;var f;if(c===-100)f=w.cwd();else{var g=N.getStreamFromFD(c);f=g.path}if(s.length==0){if(!i)throw new w.ErrnoError(44);return f}return f+"/"+s},writeStat(c,s){x[c>>2]=s.dev,x[c+4>>2]=s.mode,T[c+8>>2]=s.nlink,x[c+12>>2]=s.uid,x[c+16>>2]=s.gid,x[c+20>>2]=s.rdev,D[c+24>>3]=BigInt(s.size),x[c+32>>2]=4096,x[c+36>>2]=s.blocks;var i=s.atime.getTime(),f=s.mtime.getTime(),g=s.ctime.getTime();return D[c+40>>3]=BigInt(Math.floor(i/1e3)),T[c+48>>2]=i%1e3*1e3*1e3,D[c+56>>3]=BigInt(Math.floor(f/1e3)),T[c+64>>2]=f%1e3*1e3*1e3,D[c+72>>3]=BigInt(Math.floor(g/1e3)),T[c+80>>2]=g%1e3*1e3*1e3,D[c+88>>3]=BigInt(s.ino),0},writeStatFs(c,s){x[c+4>>2]=s.bsize,x[c+60>>2]=s.bsize,D[c+8>>3]=BigInt(s.blocks),D[c+16>>3]=BigInt(s.bfree),D[c+24>>3]=BigInt(s.bavail),D[c+32>>3]=BigInt(s.files),D[c+40>>3]=BigInt(s.ffree),x[c+48>>2]=s.fsid,x[c+64>>2]=s.flags,x[c+56>>2]=s.namelen},doMsync(c,s,i,f,g){if(!w.isFile(s.node.mode))throw new w.ErrnoError(43);if(f&2)return 0;var b=F.slice(c,c+i);w.msync(s,b,g,i,f)},getStreamFromFD(c){var s=w.getStreamChecked(c);return s},varargs:void 0,getStr(c){var s=p(c);return s}};function O(c,s,i){N.varargs=i;try{var f=N.getStreamFromFD(c);switch(s){case 0:{var g=Ke();if(g<0)return-28;for(;w.streams[g];)g++;var b;return b=w.dupStream(f,g),b.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var g=Ke();return f.flags|=g,0}case 12:{var g=Ve(),_=0;return K[g+_>>1]=2,0}case 13:case 14:return 0}return-28}catch(k){if(typeof w>"u"||k.name!=="ErrnoError")throw k;return-k.errno}}var G=(c,s,i)=>Je(c,F,s,i);function ie(c,s){try{if(s===0)return-28;var i=w.cwd(),f=ct(i)+1;return s<f?-68:(G(i,c,s),f)}catch(g){if(typeof w>"u"||g.name!=="ErrnoError")throw g;return-g.errno}}function le(c,s,i){N.varargs=i;try{var f=N.getStreamFromFD(c);switch(s){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var g=f.tty.ops.ioctl_tcgets(f),b=Ve();x[b>>2]=g.c_iflag||0,x[b+4>>2]=g.c_oflag||0,x[b+8>>2]=g.c_cflag||0,x[b+12>>2]=g.c_lflag||0;for(var _=0;_<32;_++)X[b+_+17]=g.c_cc[_]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var b=Ve(),k=x[b>>2],L=x[b+4>>2],V=x[b+8>>2],j=x[b+12>>2],te=[],_=0;_<32;_++)te.push(X[b+_+17]);return f.tty.ops.ioctl_tcsets(f.tty,s,{c_iflag:k,c_oflag:L,c_cflag:V,c_lflag:j,c_cc:te})}return 0}case 21519:{if(!f.tty)return-59;var b=Ve();return x[b>>2]=0,0}case 21520:return f.tty?-28:-59;case 21537:case 21531:{var b=Ve();return w.ioctl(f,s,b)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var Z=f.tty.ops.ioctl_tiocgwinsz(f.tty),b=Ve();K[b>>1]=Z[0],K[b+2>>1]=Z[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(z){if(typeof w>"u"||z.name!=="ErrnoError")throw z;return-z.errno}}function ye(c,s,i,f){N.varargs=f;try{s=N.getStr(s),s=N.calculateAt(c,s);var g=f?Ke():0;return w.open(s,i,g).fd}catch(b){if(typeof w>"u"||b.name!=="ErrnoError")throw b;return-b.errno}}function ve(c){try{return c=N.getStr(c),w.rmdir(c),0}catch(s){if(typeof w>"u"||s.name!=="ErrnoError")throw s;return-s.errno}}function Se(c,s,i){try{if(s=N.getStr(s),s=N.calculateAt(c,s),!i)w.unlink(s);else if(i===512)w.rmdir(s);else return-28;return 0}catch(f){if(typeof w>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}var en=()=>Date.now(),Ct=()=>2147483648,qt=(c,s)=>Math.ceil(c/s)*s,tn=c=>{var s=B.buffer.byteLength,i=(c-s+65535)/65536|0;try{return B.grow(i),ne(),1}catch{}},Lr=c=>{var s=F.length;c>>>=0;var i=Ct();if(c>i)return!1;for(var f=1;f<=4;f*=2){var g=s*(1+.2/f);g=Math.min(g,c+100663296);var b=Math.min(i,qt(Math.max(c,g),65536)),_=tn(b);if(_)return!0}return!1},Rr=0,mn=()=>Te||Rr>0,Ir=c=>{P=c,mn()||(r.onExit?.(c),M=!0),m(c,new Ge(c))},pn=(c,s)=>{P=c,mn()||Ae(),Ir(c)},Nr=pn;function $r(c){try{var s=N.getStreamFromFD(c);return w.close(s),0}catch(i){if(typeof w>"u"||i.name!=="ErrnoError")throw i;return i.errno}}var Cr=(c,s,i,f)=>{for(var g=0,b=0;b<i;b++){var _=T[s>>2],k=T[s+4>>2];s+=8;var L=w.read(c,X,_,k,f);if(L<0)return-1;if(g+=L,L<k)break}return g};function Tr(c,s,i,f){try{var g=N.getStreamFromFD(c),b=Cr(g,s,i);return T[f>>2]=b,0}catch(_){if(typeof w>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var Or=9007199254740992,Mr=-9007199254740992,Pr=c=>c<Mr||c>Or?NaN:Number(c);function Dr(c,s,i,f){s=Pr(s);try{if(isNaN(s))return 61;var g=N.getStreamFromFD(c);return w.llseek(g,s,i),D[f>>3]=BigInt(g.position),g.getdents&&s===0&&i===0&&(g.getdents=null),0}catch(b){if(typeof w>"u"||b.name!=="ErrnoError")throw b;return b.errno}}var Vr=(c,s,i,f)=>{for(var g=0,b=0;b<i;b++){var _=T[s>>2],k=T[s+4>>2];s+=8;var L=w.write(c,X,_,k,f);if(L<0)return-1;if(g+=L,L<k)break}return g};function Wr(c,s,i,f){try{var g=N.getStreamFromFD(c),b=Vr(g,s,i);return T[f>>2]=b,0}catch(_){if(typeof w>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var Fr=c=>{if(c instanceof Ge||c=="unwind")return P;m(1,c)},Dn=c=>vn(c),Vn=c=>{var s=ct(c)+1,i=Dn(s);return G(c,i,s),i},Kr=(...c)=>w.createPath(...c),Br=(...c)=>w.unlink(...c),qr=(...c)=>w.createLazyFile(...c),zr=(...c)=>w.createDevice(...c);w.createPreloadedFile=Lt,w.staticInit(),r.noExitRuntime&&(Te=r.noExitRuntime),r.preloadPlugins&&(bt=r.preloadPlugins),r.print&&(I=r.print),r.printErr&&($=r.printErr),r.wasmBinary&&(C=r.wasmBinary),r.arguments&&(d=r.arguments),r.thisProgram&&(h=r.thisProgram),r.addRunDependency=U,r.removeRunDependency=se,r.callMain=Ut,r.FS_createPreloadedFile=Lt,r.FS_unlink=Br,r.FS_createPath=Kr,r.FS_createDevice=zr,r.FS=w,r.FS_createDataFile=st,r.FS_createLazyFile=qr;var Wn,hn,gn,vn;function Fn(c){r._main=Wn=c.__main_argc_argv,hn=c.__funcs_on_exit,gn=c.fflush,c._emscripten_stack_restore,vn=c._emscripten_stack_alloc,c.emscripten_stack_get_current}var Kn={__syscall_fcntl64:O,__syscall_getcwd:ie,__syscall_ioctl:le,__syscall_openat:ye,__syscall_rmdir:ve,__syscall_unlinkat:Se,emscripten_date_now:en,emscripten_resize_heap:Lr,exit:Nr,fd_close:$r,fd_read:Tr,fd_seek:Dr,fd_write:Wr},zt=await xt();function Ut(c=[]){var s=Wn;c.unshift(h);var i=c.length,f=Dn((i+1)*4),g=f;c.forEach(_=>{T[g>>2]=Vn(_),g+=4}),T[g>>2]=0;try{var b=s(i,f);return pn(b,!0),b}catch(_){return Fr(_)}}function wn(c=d){if(ue>0){ke=wn;return}if(de(),ue>0){ke=wn;return}function s(){r.calledRun=!0,!M&&(Le(),ae?.(r),r.onRuntimeInitialized?.(),r.noInitialRun,Me())}r.setStatus?(r.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>r.setStatus(""),1),s()},1)):s()}function bn(){if(r.preInit)for(typeof r.preInit=="function"&&(r.preInit=[r.preInit]);r.preInit.length>0;)r.preInit.shift()()}return bn(),wn(),J?e=r:e=new Promise((c,s)=>{ae=c,fe=s}),e}async function _o(t,e={}){const r=await Ld(),n=e.format==="hunk"?"hunk":"bin";r.FS.writeFile("/in.s",t);let a=0;try{r.callMain([`-F${n}`,e.cpu??"-m68000","-quiet","-o","/out","/in.s"])}catch(o){a=o&&typeof o=="object"&&"status"in o?Number(o.status):1}if(a!==0)return{ok:!1,error:`vasm exited with status ${a} (assembly error)`};try{return{ok:!0,bytes:r.FS.readFile("/out")}}catch{return{ok:!1,error:"vasm produced no output"}}}async function Rd(t={}){var e,r=t,n=typeof window=="object",a=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(o){const{createRequire:s}=await yo(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var l=s(import.meta.url)}var d=[],h="./this.program",m=(s,i)=>{throw i},u=import.meta.url,v="";function y(s){return r.locateFile?r.locateFile(s,v):v+s}var A,E;if(o){var S=l("fs");u.startsWith("file:")&&(v=l("path").dirname(l("url").fileURLToPath(u))+"/"),E=s=>{s=W(s)?new URL(s):s;var i=S.readFileSync(s);return i},A=async(s,i=!0)=>{s=W(s)?new URL(s):s;var f=S.readFileSync(s,i?void 0:"utf8");return f},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(s,i)=>{throw process.exitCode=s,i}}else if(n||a){try{v=new URL(".",u).href}catch{}a&&(E=s=>{var i=new XMLHttpRequest;return i.open("GET",s,!1),i.responseType="arraybuffer",i.send(null),new Uint8Array(i.response)}),A=async s=>{if(W(s))return new Promise((f,g)=>{var b=new XMLHttpRequest;b.open("GET",s,!0),b.responseType="arraybuffer",b.onload=()=>{if(b.status==200||b.status==0&&b.response){f(b.response);return}g(b.status)},b.onerror=g,b.send(null)});var i=await fetch(s,{credentials:"same-origin"});if(i.ok)return i.arrayBuffer();throw new Error(i.status+" : "+i.url)}}var I=console.log.bind(console),$=console.error.bind(console),C,M=!1,P,W=s=>s.startsWith("file://"),ae,fe,B,X,F,K,x,T,D,J=!1;function ne(){var s=B.buffer;X=new Int8Array(s),K=new Int16Array(s),F=new Uint8Array(s),x=new Int32Array(s),T=new Uint32Array(s),D=new BigInt64Array(s),new BigUint64Array(s)}function de(){if(r.preRun)for(typeof r.preRun=="function"&&(r.preRun=[r.preRun]);r.preRun.length;)nt(r.preRun.shift());it(mt)}function Le(){J=!0,!r.noFSInit&&!p.initialized&&p.init(),Ut.n(),p.ignorePermissions=!1}function Ae(){vn(),p.quit()}function Me(){if(r.postRun)for(typeof r.postRun=="function"&&(r.postRun=[r.postRun]);r.postRun.length;)De(r.postRun.shift());it(ft)}var ue=0,ke=null;function U(s){ue++,r.monitorRunDependencies?.(ue)}function se(s){if(ue--,r.monitorRunDependencies?.(ue),ue==0&&ke){var i=ke;ke=null,i()}}function $e(s){r.onAbort?.(s),s="Aborted("+s+")",$(s),M=!0,s+=". Build with -sASSERTIONS for more info.";var i=new WebAssembly.RuntimeError(s);throw fe?.(i),i}var tt;function Fe(){return r.locateFile?y("shrinkler.wasm"):new URL("/assets/shrinkler-VBvUquxn.wasm",import.meta.url).href}function Nt(s){if(s==tt&&C)return new Uint8Array(C);if(E)return E(s);throw"both async and sync fetching of the wasm failed"}async function $t(s){if(!C)try{var i=await A(s);return new Uint8Array(i)}catch{}return Nt(s)}async function ut(s,i){try{var f=await $t(s),g=await WebAssembly.instantiate(f,i);return g}catch(b){$(`failed to asynchronously prepare wasm: ${b}`),$e(b)}}async function St(s,i,f){if(!s&&!W(i)&&!o)try{var g=fetch(i,{credentials:"same-origin"}),b=await WebAssembly.instantiateStreaming(g,f);return b}catch(_){$(`wasm streaming compile failed: ${_}`),$("falling back to ArrayBuffer instantiation")}return ut(i,f)}function gt(){return{a:zt}}async function xt(){function s(_,k){return Ut=_.exports,B=Ut.m,ne(),Kn(Ut),se(),Ut}U();function i(_){return s(_.instance)}var f=gt();if(r.instantiateWasm)return new Promise((_,k)=>{r.instantiateWasm(f,(L,V)=>{_(s(L))})});tt??=Fe();var g=await St(C,tt,f),b=i(g);return b}class Ge{name="ExitStatus";constructor(i){this.message=`Program terminated with exit(${i})`,this.status=i}}var it=s=>{for(;s.length>0;)s.shift()(r)},ft=[],De=s=>ft.push(s),mt=[],nt=s=>mt.push(s),Te=!1;class Ke{constructor(i){this.excPtr=i,this.ptr=i-24}set_type(i){T[this.ptr+4>>2]=i}get_type(){return T[this.ptr+4>>2]}set_destructor(i){T[this.ptr+8>>2]=i}get_destructor(){return T[this.ptr+8>>2]}set_caught(i){i=i?1:0,X[this.ptr+12]=i}get_caught(){return X[this.ptr+12]!=0}set_rethrown(i){i=i?1:0,X[this.ptr+13]=i}get_rethrown(){return X[this.ptr+13]!=0}init(i,f){this.set_adjusted_ptr(0),this.set_type(i),this.set_destructor(f)}set_adjusted_ptr(i){T[this.ptr+16>>2]=i}get_adjusted_ptr(){return T[this.ptr+16>>2]}}var Ve=0,me=(s,i,f)=>{var g=new Ke(s);throw g.init(i,f),Ve=s,Ve},pe={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var i=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return i.exec(s).slice(1)},normalizeArray:(s,i)=>{for(var f=0,g=s.length-1;g>=0;g--){var b=s[g];b==="."?s.splice(g,1):b===".."?(s.splice(g,1),f++):f&&(s.splice(g,1),f--)}if(i)for(;f;f--)s.unshift("..");return s},normalize:s=>{var i=pe.isAbs(s),f=s.slice(-1)==="/";return s=pe.normalizeArray(s.split("/").filter(g=>!!g),!i).join("/"),!s&&!i&&(s="."),s&&f&&(s+="/"),(i?"/":"")+s},dirname:s=>{var i=pe.splitPath(s),f=i[0],g=i[1];return!f&&!g?".":(g&&(g=g.slice(0,-1)),f+g)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>pe.normalize(s.join("/")),join2:(s,i)=>pe.normalize(s+"/"+i)},vt=()=>{if(o){var s=l("crypto");return i=>s.randomFillSync(i)}return i=>crypto.getRandomValues(i)},lt=s=>{(lt=vt())(s)},Pe={resolve:(...s)=>{for(var i="",f=!1,g=s.length-1;g>=-1&&!f;g--){var b=g>=0?s[g]:p.cwd();if(typeof b!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!b)return"";i=b+"/"+i,f=pe.isAbs(b)}return i=pe.normalizeArray(i.split("/").filter(_=>!!_),!f).join("/"),(f?"/":"")+i||"."},relative:(s,i)=>{s=Pe.resolve(s).slice(1),i=Pe.resolve(i).slice(1);function f(j){for(var te=0;te<j.length&&j[te]==="";te++);for(var Z=j.length-1;Z>=0&&j[Z]==="";Z--);return te>Z?[]:j.slice(te,Z-te+1)}for(var g=f(s.split("/")),b=f(i.split("/")),_=Math.min(g.length,b.length),k=_,L=0;L<_;L++)if(g[L]!==b[L]){k=L;break}for(var V=[],L=k;L<g.length;L++)V.push("..");return V=V.concat(b.slice(k)),V.join("/")}},we=typeof TextDecoder<"u"?new TextDecoder:void 0,Xe=(s,i,f,g)=>{for(var b=i+f;s[i]&&!(i>=b);)++i;return i},We=(s,i=0,f,g)=>{var b=Xe(s,i,f);if(b-i>16&&s.buffer&&we)return we.decode(s.subarray(i,b));for(var _="";i<b;){var k=s[i++];if(!(k&128)){_+=String.fromCharCode(k);continue}var L=s[i++]&63;if((k&224)==192){_+=String.fromCharCode((k&31)<<6|L);continue}var V=s[i++]&63;if((k&240)==224?k=(k&15)<<12|L<<6|V:k=(k&7)<<18|L<<12|V<<6|s[i++]&63,k<65536)_+=String.fromCharCode(k);else{var j=k-65536;_+=String.fromCharCode(55296|j>>10,56320|j&1023)}}return _},ct=[],Je=s=>{for(var i=0,f=0;f<s.length;++f){var g=s.charCodeAt(f);g<=127?i++:g<=2047?i+=2:g>=55296&&g<=57343?(i+=4,++f):i+=3}return i},rt=(s,i,f,g)=>{if(!(g>0))return 0;for(var b=f,_=f+g-1,k=0;k<s.length;++k){var L=s.codePointAt(k);if(L<=127){if(f>=_)break;i[f++]=L}else if(L<=2047){if(f+1>=_)break;i[f++]=192|L>>6,i[f++]=128|L&63}else if(L<=65535){if(f+2>=_)break;i[f++]=224|L>>12,i[f++]=128|L>>6&63,i[f++]=128|L&63}else{if(f+3>=_)break;i[f++]=240|L>>18,i[f++]=128|L>>12&63,i[f++]=128|L>>6&63,i[f++]=128|L&63,k++}}return i[f]=0,f-b},wt=(s,i,f)=>{var g=Je(s)+1,b=new Array(g),_=rt(s,b,0,b.length);return b.length=_,b},je=()=>{if(!ct.length){var s=null;if(o){var i=256,f=Buffer.alloc(i),g=0,b=process.stdin.fd;try{g=S.readSync(b,f,0,i)}catch(_){if(_.toString().includes("EOF"))g=0;else throw _}g>0&&(s=f.slice(0,g).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;ct=wt(s)}return ct.shift()},Ye={ttys:[],init(){},shutdown(){},register(s,i){Ye.ttys[s]={input:[],output:[],ops:i},p.registerDevice(s,Ye.stream_ops)},stream_ops:{open(s){var i=Ye.ttys[s.node.rdev];if(!i)throw new p.ErrnoError(43);s.tty=i,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,i,f,g,b){if(!s.tty||!s.tty.ops.get_char)throw new p.ErrnoError(60);for(var _=0,k=0;k<g;k++){var L;try{L=s.tty.ops.get_char(s.tty)}catch{throw new p.ErrnoError(29)}if(L===void 0&&_===0)throw new p.ErrnoError(6);if(L==null)break;_++,i[f+k]=L}return _&&(s.node.atime=Date.now()),_},write(s,i,f,g,b){if(!s.tty||!s.tty.ops.put_char)throw new p.ErrnoError(60);try{for(var _=0;_<g;_++)s.tty.ops.put_char(s.tty,i[f+_])}catch{throw new p.ErrnoError(29)}return g&&(s.node.mtime=s.node.ctime=Date.now()),_}},default_tty_ops:{get_char(s){return je()},put_char(s,i){i===null||i===10?(I(We(s.output)),s.output=[]):i!=0&&s.output.push(i)},fsync(s){s.output?.length>0&&(I(We(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,i,f){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,i){i===null||i===10?($(We(s.output)),s.output=[]):i!=0&&s.output.push(i)},fsync(s){s.output?.length>0&&($(We(s.output)),s.output=[])}}},Q=s=>{$e()},ee={ops_table:null,mount(s){return ee.createNode(null,"/",16895,0)},createNode(s,i,f,g){if(p.isBlkdev(f)||p.isFIFO(f))throw new p.ErrnoError(63);ee.ops_table||={dir:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr,lookup:ee.node_ops.lookup,mknod:ee.node_ops.mknod,rename:ee.node_ops.rename,unlink:ee.node_ops.unlink,rmdir:ee.node_ops.rmdir,readdir:ee.node_ops.readdir,symlink:ee.node_ops.symlink},stream:{llseek:ee.stream_ops.llseek}},file:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr},stream:{llseek:ee.stream_ops.llseek,read:ee.stream_ops.read,write:ee.stream_ops.write,mmap:ee.stream_ops.mmap,msync:ee.stream_ops.msync}},link:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr,readlink:ee.node_ops.readlink},stream:{}},chrdev:{node:{getattr:ee.node_ops.getattr,setattr:ee.node_ops.setattr},stream:p.chrdev_stream_ops}};var b=p.createNode(s,i,f,g);return p.isDir(b.mode)?(b.node_ops=ee.ops_table.dir.node,b.stream_ops=ee.ops_table.dir.stream,b.contents={}):p.isFile(b.mode)?(b.node_ops=ee.ops_table.file.node,b.stream_ops=ee.ops_table.file.stream,b.usedBytes=0,b.contents=null):p.isLink(b.mode)?(b.node_ops=ee.ops_table.link.node,b.stream_ops=ee.ops_table.link.stream):p.isChrdev(b.mode)&&(b.node_ops=ee.ops_table.chrdev.node,b.stream_ops=ee.ops_table.chrdev.stream),b.atime=b.mtime=b.ctime=Date.now(),s&&(s.contents[i]=b,s.atime=s.mtime=s.ctime=b.atime),b},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,i){var f=s.contents?s.contents.length:0;if(!(f>=i)){var g=1024*1024;i=Math.max(i,f*(f<g?2:1.125)>>>0),f!=0&&(i=Math.max(i,256));var b=s.contents;s.contents=new Uint8Array(i),s.usedBytes>0&&s.contents.set(b.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,i){if(s.usedBytes!=i)if(i==0)s.contents=null,s.usedBytes=0;else{var f=s.contents;s.contents=new Uint8Array(i),f&&s.contents.set(f.subarray(0,Math.min(i,s.usedBytes))),s.usedBytes=i}},node_ops:{getattr(s){var i={};return i.dev=p.isChrdev(s.mode)?s.id:1,i.ino=s.id,i.mode=s.mode,i.nlink=1,i.uid=0,i.gid=0,i.rdev=s.rdev,p.isDir(s.mode)?i.size=4096:p.isFile(s.mode)?i.size=s.usedBytes:p.isLink(s.mode)?i.size=s.link.length:i.size=0,i.atime=new Date(s.atime),i.mtime=new Date(s.mtime),i.ctime=new Date(s.ctime),i.blksize=4096,i.blocks=Math.ceil(i.size/i.blksize),i},setattr(s,i){for(const f of["mode","atime","mtime","ctime"])i[f]!=null&&(s[f]=i[f]);i.size!==void 0&&ee.resizeFileStorage(s,i.size)},lookup(s,i){throw ee.doesNotExistError||(ee.doesNotExistError=new p.ErrnoError(44),ee.doesNotExistError.stack="<generic error, no stack>"),ee.doesNotExistError},mknod(s,i,f,g){return ee.createNode(s,i,f,g)},rename(s,i,f){var g;try{g=p.lookupNode(i,f)}catch{}if(g){if(p.isDir(s.mode))for(var b in g.contents)throw new p.ErrnoError(55);p.hashRemoveNode(g)}delete s.parent.contents[s.name],i.contents[f]=s,s.name=f,i.ctime=i.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,i){delete s.contents[i],s.ctime=s.mtime=Date.now()},rmdir(s,i){var f=p.lookupNode(s,i);for(var g in f.contents)throw new p.ErrnoError(55);delete s.contents[i],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,i,f){var g=ee.createNode(s,i,41471,0);return g.link=f,g},readlink(s){if(!p.isLink(s.mode))throw new p.ErrnoError(28);return s.link}},stream_ops:{read(s,i,f,g,b){var _=s.node.contents;if(b>=s.node.usedBytes)return 0;var k=Math.min(s.node.usedBytes-b,g);if(k>8&&_.subarray)i.set(_.subarray(b,b+k),f);else for(var L=0;L<k;L++)i[f+L]=_[b+L];return k},write(s,i,f,g,b,_){if(i.buffer===X.buffer&&(_=!1),!g)return 0;var k=s.node;if(k.mtime=k.ctime=Date.now(),i.subarray&&(!k.contents||k.contents.subarray)){if(_)return k.contents=i.subarray(f,f+g),k.usedBytes=g,g;if(k.usedBytes===0&&b===0)return k.contents=i.slice(f,f+g),k.usedBytes=g,g;if(b+g<=k.usedBytes)return k.contents.set(i.subarray(f,f+g),b),g}if(ee.expandFileStorage(k,b+g),k.contents.subarray&&i.subarray)k.contents.set(i.subarray(f,f+g),b);else for(var L=0;L<g;L++)k.contents[b+L]=i[f+L];return k.usedBytes=Math.max(k.usedBytes,b+g),g},llseek(s,i,f){var g=i;if(f===1?g+=s.position:f===2&&p.isFile(s.node.mode)&&(g+=s.node.usedBytes),g<0)throw new p.ErrnoError(28);return g},mmap(s,i,f,g,b){if(!p.isFile(s.node.mode))throw new p.ErrnoError(43);var _,k,L=s.node.contents;if(!(b&2)&&L&&L.buffer===X.buffer)k=!1,_=L.byteOffset;else{if(k=!0,_=Q(),!_)throw new p.ErrnoError(48);L&&((f>0||f+i<L.length)&&(L.subarray?L=L.subarray(f,f+i):L=Array.prototype.slice.call(L,f,f+i)),X.set(L,_))}return{ptr:_,allocated:k}},msync(s,i,f,g,b){return ee.stream_ops.write(s,i,0,g,f,!1),0}}},st=async s=>{var i=await A(s);return new Uint8Array(i)},bt=(...s)=>p.createDataFile(...s),yt=[],Lt=(s,i,f,g)=>{typeof Browser<"u"&&Browser.init();var b=!1;return yt.forEach(_=>{b||_.canHandle(i)&&(_.handle(s,i,f,g),b=!0)}),b},pt=(s,i,f,g,b,_,k,L,V,j)=>{var te=i?Pe.resolve(pe.join2(s,i)):s;function Z(z){function q(re){j?.(),L||bt(s,i,re,g,b,V),_?.(),se()}Lt(z,te,q,()=>{k?.(),se()})||q(z)}U(),typeof f=="string"?st(f).then(Z,k):Z(f)},R=s=>{var i={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},f=i[s];if(typeof f>"u")throw new Error(`Unknown file open mode: ${s}`);return f},w=(s,i)=>{var f=0;return s&&(f|=365),i&&(f|=146),f},p={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(s){this.errno=s}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,i,f,g){s||(s=this),this.parent=s,this.mount=s.mount,this.id=p.nextInode++,this.name=i,this.mode=f,this.rdev=g,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return p.isDir(this.mode)}get isDevice(){return p.isChrdev(this.mode)}},lookupPath(s,i={}){if(!s)throw new p.ErrnoError(44);i.follow_mount??=!0,pe.isAbs(s)||(s=p.cwd()+"/"+s);e:for(var f=0;f<40;f++){for(var g=s.split("/").filter(j=>!!j),b=p.root,_="/",k=0;k<g.length;k++){var L=k===g.length-1;if(L&&i.parent)break;if(g[k]!=="."){if(g[k]===".."){if(_=pe.dirname(_),p.isRoot(b)){s=_+"/"+g.slice(k+1).join("/"),f--;continue e}else b=b.parent;continue}_=pe.join2(_,g[k]);try{b=p.lookupNode(b,g[k])}catch(j){if(j?.errno===44&&L&&i.noent_okay)return{path:_};throw j}if(p.isMountpoint(b)&&(!L||i.follow_mount)&&(b=b.mounted.root),p.isLink(b.mode)&&(!L||i.follow)){if(!b.node_ops.readlink)throw new p.ErrnoError(52);var V=b.node_ops.readlink(b);pe.isAbs(V)||(V=pe.dirname(_)+"/"+V),s=V+"/"+g.slice(k+1).join("/");continue e}}}return{path:_,node:b}}throw new p.ErrnoError(32)},getPath(s){for(var i;;){if(p.isRoot(s)){var f=s.mount.mountpoint;return i?f[f.length-1]!=="/"?`${f}/${i}`:f+i:f}i=i?`${s.name}/${i}`:s.name,s=s.parent}},hashName(s,i){for(var f=0,g=0;g<i.length;g++)f=(f<<5)-f+i.charCodeAt(g)|0;return(s+f>>>0)%p.nameTable.length},hashAddNode(s){var i=p.hashName(s.parent.id,s.name);s.name_next=p.nameTable[i],p.nameTable[i]=s},hashRemoveNode(s){var i=p.hashName(s.parent.id,s.name);if(p.nameTable[i]===s)p.nameTable[i]=s.name_next;else for(var f=p.nameTable[i];f;){if(f.name_next===s){f.name_next=s.name_next;break}f=f.name_next}},lookupNode(s,i){var f=p.mayLookup(s);if(f)throw new p.ErrnoError(f);for(var g=p.hashName(s.id,i),b=p.nameTable[g];b;b=b.name_next){var _=b.name;if(b.parent.id===s.id&&_===i)return b}return p.lookup(s,i)},createNode(s,i,f,g){var b=new p.FSNode(s,i,f,g);return p.hashAddNode(b),b},destroyNode(s){p.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var i=["r","w","rw"][s&3];return s&512&&(i+="w"),i},nodePermissions(s,i){return p.ignorePermissions?0:i.includes("r")&&!(s.mode&292)||i.includes("w")&&!(s.mode&146)||i.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!p.isDir(s.mode))return 54;var i=p.nodePermissions(s,"x");return i||(s.node_ops.lookup?0:2)},mayCreate(s,i){if(!p.isDir(s.mode))return 54;try{var f=p.lookupNode(s,i);return 20}catch{}return p.nodePermissions(s,"wx")},mayDelete(s,i,f){var g;try{g=p.lookupNode(s,i)}catch(_){return _.errno}var b=p.nodePermissions(s,"wx");if(b)return b;if(f){if(!p.isDir(g.mode))return 54;if(p.isRoot(g)||p.getPath(g)===p.cwd())return 10}else if(p.isDir(g.mode))return 31;return 0},mayOpen(s,i){return s?p.isLink(s.mode)?32:p.isDir(s.mode)&&(p.flagsToPermissionString(i)!=="r"||i&576)?31:p.nodePermissions(s,p.flagsToPermissionString(i)):44},checkOpExists(s,i){if(!s)throw new p.ErrnoError(i);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=p.MAX_OPEN_FDS;s++)if(!p.streams[s])return s;throw new p.ErrnoError(33)},getStreamChecked(s){var i=p.getStream(s);if(!i)throw new p.ErrnoError(8);return i},getStream:s=>p.streams[s],createStream(s,i=-1){return s=Object.assign(new p.FSStream,s),i==-1&&(i=p.nextfd()),s.fd=i,p.streams[i]=s,s},closeStream(s){p.streams[s]=null},dupStream(s,i=-1){var f=p.createStream(s,i);return f.stream_ops?.dup?.(f),f},doSetAttr(s,i,f){var g=s?.stream_ops.setattr,b=g?s:i;g??=i.node_ops.setattr,p.checkOpExists(g,63),g(b,f)},chrdev_stream_ops:{open(s){var i=p.getDevice(s.node.rdev);s.stream_ops=i.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new p.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,i)=>s<<8|i,registerDevice(s,i){p.devices[s]={stream_ops:i}},getDevice:s=>p.devices[s],getMounts(s){for(var i=[],f=[s];f.length;){var g=f.pop();i.push(g),f.push(...g.mounts)}return i},syncfs(s,i){typeof s=="function"&&(i=s,s=!1),p.syncFSRequests++,p.syncFSRequests>1&&$(`warning: ${p.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var f=p.getMounts(p.root.mount),g=0;function b(k){return p.syncFSRequests--,i(k)}function _(k){if(k)return _.errored?void 0:(_.errored=!0,b(k));++g>=f.length&&b(null)}f.forEach(k=>{if(!k.type.syncfs)return _(null);k.type.syncfs(k,s,_)})},mount(s,i,f){var g=f==="/",b=!f,_;if(g&&p.root)throw new p.ErrnoError(10);if(!g&&!b){var k=p.lookupPath(f,{follow_mount:!1});if(f=k.path,_=k.node,p.isMountpoint(_))throw new p.ErrnoError(10);if(!p.isDir(_.mode))throw new p.ErrnoError(54)}var L={type:s,opts:i,mountpoint:f,mounts:[]},V=s.mount(L);return V.mount=L,L.root=V,g?p.root=V:_&&(_.mounted=L,_.mount&&_.mount.mounts.push(L)),V},unmount(s){var i=p.lookupPath(s,{follow_mount:!1});if(!p.isMountpoint(i.node))throw new p.ErrnoError(28);var f=i.node,g=f.mounted,b=p.getMounts(g);Object.keys(p.nameTable).forEach(k=>{for(var L=p.nameTable[k];L;){var V=L.name_next;b.includes(L.mount)&&p.destroyNode(L),L=V}}),f.mounted=null;var _=f.mount.mounts.indexOf(g);f.mount.mounts.splice(_,1)},lookup(s,i){return s.node_ops.lookup(s,i)},mknod(s,i,f){var g=p.lookupPath(s,{parent:!0}),b=g.node,_=pe.basename(s);if(!_)throw new p.ErrnoError(28);if(_==="."||_==="..")throw new p.ErrnoError(20);var k=p.mayCreate(b,_);if(k)throw new p.ErrnoError(k);if(!b.node_ops.mknod)throw new p.ErrnoError(63);return b.node_ops.mknod(b,_,i,f)},statfs(s){return p.statfsNode(p.lookupPath(s,{follow:!0}).node)},statfsStream(s){return p.statfsNode(s.node)},statfsNode(s){var i={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:p.nextInode,ffree:p.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(i,s.node_ops.statfs(s.mount.opts.root)),i},create(s,i=438){return i&=4095,i|=32768,p.mknod(s,i,0)},mkdir(s,i=511){return i&=1023,i|=16384,p.mknod(s,i,0)},mkdirTree(s,i){var f=s.split("/"),g="";for(var b of f)if(b){(g||pe.isAbs(s))&&(g+="/"),g+=b;try{p.mkdir(g,i)}catch(_){if(_.errno!=20)throw _}}},mkdev(s,i,f){return typeof f>"u"&&(f=i,i=438),i|=8192,p.mknod(s,i,f)},symlink(s,i){if(!Pe.resolve(s))throw new p.ErrnoError(44);var f=p.lookupPath(i,{parent:!0}),g=f.node;if(!g)throw new p.ErrnoError(44);var b=pe.basename(i),_=p.mayCreate(g,b);if(_)throw new p.ErrnoError(_);if(!g.node_ops.symlink)throw new p.ErrnoError(63);return g.node_ops.symlink(g,b,s)},rename(s,i){var f=pe.dirname(s),g=pe.dirname(i),b=pe.basename(s),_=pe.basename(i),k,L,V;if(k=p.lookupPath(s,{parent:!0}),L=k.node,k=p.lookupPath(i,{parent:!0}),V=k.node,!L||!V)throw new p.ErrnoError(44);if(L.mount!==V.mount)throw new p.ErrnoError(75);var j=p.lookupNode(L,b),te=Pe.relative(s,g);if(te.charAt(0)!==".")throw new p.ErrnoError(28);if(te=Pe.relative(i,f),te.charAt(0)!==".")throw new p.ErrnoError(55);var Z;try{Z=p.lookupNode(V,_)}catch{}if(j!==Z){var z=p.isDir(j.mode),q=p.mayDelete(L,b,z);if(q)throw new p.ErrnoError(q);if(q=Z?p.mayDelete(V,_,z):p.mayCreate(V,_),q)throw new p.ErrnoError(q);if(!L.node_ops.rename)throw new p.ErrnoError(63);if(p.isMountpoint(j)||Z&&p.isMountpoint(Z))throw new p.ErrnoError(10);if(V!==L&&(q=p.nodePermissions(L,"w"),q))throw new p.ErrnoError(q);p.hashRemoveNode(j);try{L.node_ops.rename(j,V,_),j.parent=V}catch(re){throw re}finally{p.hashAddNode(j)}}},rmdir(s){var i=p.lookupPath(s,{parent:!0}),f=i.node,g=pe.basename(s),b=p.lookupNode(f,g),_=p.mayDelete(f,g,!0);if(_)throw new p.ErrnoError(_);if(!f.node_ops.rmdir)throw new p.ErrnoError(63);if(p.isMountpoint(b))throw new p.ErrnoError(10);f.node_ops.rmdir(f,g),p.destroyNode(b)},readdir(s){var i=p.lookupPath(s,{follow:!0}),f=i.node,g=p.checkOpExists(f.node_ops.readdir,54);return g(f)},unlink(s){var i=p.lookupPath(s,{parent:!0}),f=i.node;if(!f)throw new p.ErrnoError(44);var g=pe.basename(s),b=p.lookupNode(f,g),_=p.mayDelete(f,g,!1);if(_)throw new p.ErrnoError(_);if(!f.node_ops.unlink)throw new p.ErrnoError(63);if(p.isMountpoint(b))throw new p.ErrnoError(10);f.node_ops.unlink(f,g),p.destroyNode(b)},readlink(s){var i=p.lookupPath(s),f=i.node;if(!f)throw new p.ErrnoError(44);if(!f.node_ops.readlink)throw new p.ErrnoError(28);return f.node_ops.readlink(f)},stat(s,i){var f=p.lookupPath(s,{follow:!i}),g=f.node,b=p.checkOpExists(g.node_ops.getattr,63);return b(g)},fstat(s){var i=p.getStreamChecked(s),f=i.node,g=i.stream_ops.getattr,b=g?i:f;return g??=f.node_ops.getattr,p.checkOpExists(g,63),g(b)},lstat(s){return p.stat(s,!0)},doChmod(s,i,f,g){p.doSetAttr(s,i,{mode:f&4095|i.mode&-4096,ctime:Date.now(),dontFollow:g})},chmod(s,i,f){var g;if(typeof s=="string"){var b=p.lookupPath(s,{follow:!f});g=b.node}else g=s;p.doChmod(null,g,i,f)},lchmod(s,i){p.chmod(s,i,!0)},fchmod(s,i){var f=p.getStreamChecked(s);p.doChmod(f,f.node,i,!1)},doChown(s,i,f){p.doSetAttr(s,i,{timestamp:Date.now(),dontFollow:f})},chown(s,i,f,g){var b;if(typeof s=="string"){var _=p.lookupPath(s,{follow:!g});b=_.node}else b=s;p.doChown(null,b,g)},lchown(s,i,f){p.chown(s,i,f,!0)},fchown(s,i,f){var g=p.getStreamChecked(s);p.doChown(g,g.node,!1)},doTruncate(s,i,f){if(p.isDir(i.mode))throw new p.ErrnoError(31);if(!p.isFile(i.mode))throw new p.ErrnoError(28);var g=p.nodePermissions(i,"w");if(g)throw new p.ErrnoError(g);p.doSetAttr(s,i,{size:f,timestamp:Date.now()})},truncate(s,i){if(i<0)throw new p.ErrnoError(28);var f;if(typeof s=="string"){var g=p.lookupPath(s,{follow:!0});f=g.node}else f=s;p.doTruncate(null,f,i)},ftruncate(s,i){var f=p.getStreamChecked(s);if(i<0||!(f.flags&2097155))throw new p.ErrnoError(28);p.doTruncate(f,f.node,i)},utime(s,i,f){var g=p.lookupPath(s,{follow:!0}),b=g.node,_=p.checkOpExists(b.node_ops.setattr,63);_(b,{atime:i,mtime:f})},open(s,i,f=438){if(s==="")throw new p.ErrnoError(44);i=typeof i=="string"?R(i):i,i&64?f=f&4095|32768:f=0;var g,b;if(typeof s=="object")g=s;else{b=s.endsWith("/");var _=p.lookupPath(s,{follow:!(i&131072),noent_okay:!0});g=_.node,s=_.path}var k=!1;if(i&64)if(g){if(i&128)throw new p.ErrnoError(20)}else{if(b)throw new p.ErrnoError(31);g=p.mknod(s,f|511,0),k=!0}if(!g)throw new p.ErrnoError(44);if(p.isChrdev(g.mode)&&(i&=-513),i&65536&&!p.isDir(g.mode))throw new p.ErrnoError(54);if(!k){var L=p.mayOpen(g,i);if(L)throw new p.ErrnoError(L)}i&512&&!k&&p.truncate(g,0),i&=-131713;var V=p.createStream({node:g,path:p.getPath(g),flags:i,seekable:!0,position:0,stream_ops:g.stream_ops,ungotten:[],error:!1});return V.stream_ops.open&&V.stream_ops.open(V),k&&p.chmod(g,f&511),r.logReadFiles&&!(i&1)&&(s in p.readFiles||(p.readFiles[s]=1)),V},close(s){if(p.isClosed(s))throw new p.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(i){throw i}finally{p.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,i,f){if(p.isClosed(s))throw new p.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new p.ErrnoError(70);if(f!=0&&f!=1&&f!=2)throw new p.ErrnoError(28);return s.position=s.stream_ops.llseek(s,i,f),s.ungotten=[],s.position},read(s,i,f,g,b){if(g<0||b<0)throw new p.ErrnoError(28);if(p.isClosed(s))throw new p.ErrnoError(8);if((s.flags&2097155)===1)throw new p.ErrnoError(8);if(p.isDir(s.node.mode))throw new p.ErrnoError(31);if(!s.stream_ops.read)throw new p.ErrnoError(28);var _=typeof b<"u";if(!_)b=s.position;else if(!s.seekable)throw new p.ErrnoError(70);var k=s.stream_ops.read(s,i,f,g,b);return _||(s.position+=k),k},write(s,i,f,g,b,_){if(g<0||b<0)throw new p.ErrnoError(28);if(p.isClosed(s))throw new p.ErrnoError(8);if(!(s.flags&2097155))throw new p.ErrnoError(8);if(p.isDir(s.node.mode))throw new p.ErrnoError(31);if(!s.stream_ops.write)throw new p.ErrnoError(28);s.seekable&&s.flags&1024&&p.llseek(s,0,2);var k=typeof b<"u";if(!k)b=s.position;else if(!s.seekable)throw new p.ErrnoError(70);var L=s.stream_ops.write(s,i,f,g,b,_);return k||(s.position+=L),L},mmap(s,i,f,g,b){if(g&2&&!(b&2)&&(s.flags&2097155)!==2)throw new p.ErrnoError(2);if((s.flags&2097155)===1)throw new p.ErrnoError(2);if(!s.stream_ops.mmap)throw new p.ErrnoError(43);if(!i)throw new p.ErrnoError(28);return s.stream_ops.mmap(s,i,f,g,b)},msync(s,i,f,g,b){return s.stream_ops.msync?s.stream_ops.msync(s,i,f,g,b):0},ioctl(s,i,f){if(!s.stream_ops.ioctl)throw new p.ErrnoError(59);return s.stream_ops.ioctl(s,i,f)},readFile(s,i={}){if(i.flags=i.flags||0,i.encoding=i.encoding||"binary",i.encoding!=="utf8"&&i.encoding!=="binary")throw new Error(`Invalid encoding type "${i.encoding}"`);var f=p.open(s,i.flags),g=p.stat(s),b=g.size,_=new Uint8Array(b);return p.read(f,_,0,b,0),i.encoding==="utf8"&&(_=We(_)),p.close(f),_},writeFile(s,i,f={}){f.flags=f.flags||577;var g=p.open(s,f.flags,f.mode);if(typeof i=="string"&&(i=new Uint8Array(wt(i))),ArrayBuffer.isView(i))p.write(g,i,0,i.byteLength,void 0,f.canOwn);else throw new Error("Unsupported data type");p.close(g)},cwd:()=>p.currentPath,chdir(s){var i=p.lookupPath(s,{follow:!0});if(i.node===null)throw new p.ErrnoError(44);if(!p.isDir(i.node.mode))throw new p.ErrnoError(54);var f=p.nodePermissions(i.node,"x");if(f)throw new p.ErrnoError(f);p.currentPath=i.path},createDefaultDirectories(){p.mkdir("/tmp"),p.mkdir("/home"),p.mkdir("/home/web_user")},createDefaultDevices(){p.mkdir("/dev"),p.registerDevice(p.makedev(1,3),{read:()=>0,write:(g,b,_,k,L)=>k,llseek:()=>0}),p.mkdev("/dev/null",p.makedev(1,3)),Ye.register(p.makedev(5,0),Ye.default_tty_ops),Ye.register(p.makedev(6,0),Ye.default_tty1_ops),p.mkdev("/dev/tty",p.makedev(5,0)),p.mkdev("/dev/tty1",p.makedev(6,0));var s=new Uint8Array(1024),i=0,f=()=>(i===0&&(lt(s),i=s.byteLength),s[--i]);p.createDevice("/dev","random",f),p.createDevice("/dev","urandom",f),p.mkdir("/dev/shm"),p.mkdir("/dev/shm/tmp")},createSpecialDirectories(){p.mkdir("/proc");var s=p.mkdir("/proc/self");p.mkdir("/proc/self/fd"),p.mount({mount(){var i=p.createNode(s,"fd",16895,73);return i.stream_ops={llseek:ee.stream_ops.llseek},i.node_ops={lookup(f,g){var b=+g,_=p.getStreamChecked(b),k={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>_.path},id:b+1};return k.parent=k,k},readdir(){return Array.from(p.streams.entries()).filter(([f,g])=>g).map(([f,g])=>f.toString())}},i}},{},"/proc/self/fd")},createStandardStreams(s,i,f){s?p.createDevice("/dev","stdin",s):p.symlink("/dev/tty","/dev/stdin"),i?p.createDevice("/dev","stdout",null,i):p.symlink("/dev/tty","/dev/stdout"),f?p.createDevice("/dev","stderr",null,f):p.symlink("/dev/tty1","/dev/stderr"),p.open("/dev/stdin",0),p.open("/dev/stdout",1),p.open("/dev/stderr",1)},staticInit(){p.nameTable=new Array(4096),p.mount(ee,{},"/"),p.createDefaultDirectories(),p.createDefaultDevices(),p.createSpecialDirectories(),p.filesystems={MEMFS:ee}},init(s,i,f){p.initialized=!0,s??=r.stdin,i??=r.stdout,f??=r.stderr,p.createStandardStreams(s,i,f)},quit(){p.initialized=!1,hn(0);for(var s of p.streams)s&&p.close(s)},findObject(s,i){var f=p.analyzePath(s,i);return f.exists?f.object:null},analyzePath(s,i){try{var f=p.lookupPath(s,{follow:!i});s=f.path}catch{}var g={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var f=p.lookupPath(s,{parent:!0});g.parentExists=!0,g.parentPath=f.path,g.parentObject=f.node,g.name=pe.basename(s),f=p.lookupPath(s,{follow:!i}),g.exists=!0,g.path=f.path,g.object=f.node,g.name=f.node.name,g.isRoot=f.path==="/"}catch(b){g.error=b.errno}return g},createPath(s,i,f,g){s=typeof s=="string"?s:p.getPath(s);for(var b=i.split("/").reverse();b.length;){var _=b.pop();if(_){var k=pe.join2(s,_);try{p.mkdir(k)}catch(L){if(L.errno!=20)throw L}s=k}}return k},createFile(s,i,f,g,b){var _=pe.join2(typeof s=="string"?s:p.getPath(s),i),k=w(g,b);return p.create(_,k)},createDataFile(s,i,f,g,b,_){var k=i;s&&(s=typeof s=="string"?s:p.getPath(s),k=i?pe.join2(s,i):s);var L=w(g,b),V=p.create(k,L);if(f){if(typeof f=="string"){for(var j=new Array(f.length),te=0,Z=f.length;te<Z;++te)j[te]=f.charCodeAt(te);f=j}p.chmod(V,L|146);var z=p.open(V,577);p.write(z,f,0,f.length,0,_),p.close(z),p.chmod(V,L)}},createDevice(s,i,f,g){var b=pe.join2(typeof s=="string"?s:p.getPath(s),i),_=w(!!f,!!g);p.createDevice.major??=64;var k=p.makedev(p.createDevice.major++,0);return p.registerDevice(k,{open(L){L.seekable=!1},close(L){g?.buffer?.length&&g(10)},read(L,V,j,te,Z){for(var z=0,q=0;q<te;q++){var re;try{re=f()}catch{throw new p.ErrnoError(29)}if(re===void 0&&z===0)throw new p.ErrnoError(6);if(re==null)break;z++,V[j+q]=re}return z&&(L.node.atime=Date.now()),z},write(L,V,j,te,Z){for(var z=0;z<te;z++)try{g(V[j+z])}catch{throw new p.ErrnoError(29)}return te&&(L.node.mtime=L.node.ctime=Date.now()),z}}),p.mkdev(b,_,k)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=E(s.url),s.usedBytes=s.contents.length}catch{throw new p.ErrnoError(29)}},createLazyFile(s,i,f,g,b){class _{lengthKnown=!1;chunks=[];get(q){if(!(q>this.length-1||q<0)){var re=q%this.chunkSize,Ne=q/this.chunkSize|0;return this.getter(Ne)[re]}}setDataGetter(q){this.getter=q}cacheLength(){var q=new XMLHttpRequest;if(q.open("HEAD",f,!1),q.send(null),!(q.status>=200&&q.status<300||q.status===304))throw new Error("Couldn't load "+f+". Status: "+q.status);var re=Number(q.getResponseHeader("Content-length")),Ne,Ce=(Ne=q.getResponseHeader("Accept-Ranges"))&&Ne==="bytes",Re=(Ne=q.getResponseHeader("Content-Encoding"))&&Ne==="gzip",Ie=1024*1024;Ce||(Ie=re);var Be=(qe,xe)=>{if(qe>xe)throw new Error("invalid range ("+qe+", "+xe+") or no bytes requested!");if(xe>re-1)throw new Error("only "+re+" bytes available! programmer error!");var ze=new XMLHttpRequest;if(ze.open("GET",f,!1),re!==Ie&&ze.setRequestHeader("Range","bytes="+qe+"-"+xe),ze.responseType="arraybuffer",ze.overrideMimeType&&ze.overrideMimeType("text/plain; charset=x-user-defined"),ze.send(null),!(ze.status>=200&&ze.status<300||ze.status===304))throw new Error("Couldn't load "+f+". Status: "+ze.status);return ze.response!==void 0?new Uint8Array(ze.response||[]):wt(ze.responseText||"")},Ze=this;Ze.setDataGetter(qe=>{var xe=qe*Ie,ze=(qe+1)*Ie-1;if(ze=Math.min(ze,re-1),typeof Ze.chunks[qe]>"u"&&(Ze.chunks[qe]=Be(xe,ze)),typeof Ze.chunks[qe]>"u")throw new Error("doXHR failed!");return Ze.chunks[qe]}),(Re||!re)&&(Ie=re=1,re=this.getter(0).length,Ie=re,I("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=re,this._chunkSize=Ie,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!a)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var k=new _,L={isDevice:!1,contents:k}}else var L={isDevice:!1,url:f};var V=p.createFile(s,i,L,g,b);L.contents?V.contents=L.contents:L.url&&(V.contents=null,V.url=L.url),Object.defineProperties(V,{usedBytes:{get:function(){return this.contents.length}}});var j={},te=Object.keys(V.stream_ops);te.forEach(z=>{var q=V.stream_ops[z];j[z]=(...re)=>(p.forceLoadFile(V),q(...re))});function Z(z,q,re,Ne,Ce){var Re=z.node.contents;if(Ce>=Re.length)return 0;var Ie=Math.min(Re.length-Ce,Ne);if(Re.slice)for(var Be=0;Be<Ie;Be++)q[re+Be]=Re[Ce+Be];else for(var Be=0;Be<Ie;Be++)q[re+Be]=Re.get(Ce+Be);return Ie}return j.read=(z,q,re,Ne,Ce)=>(p.forceLoadFile(V),Z(z,q,re,Ne,Ce)),j.mmap=(z,q,re,Ne,Ce)=>{p.forceLoadFile(V);var Re=Q();if(!Re)throw new p.ErrnoError(48);return Z(z,X,Re,q,re),{ptr:Re,allocated:!0}},V.stream_ops=j,V}},N=(s,i,f)=>s?We(F,s,i):"",O={DEFAULT_POLLMASK:5,calculateAt(s,i,f){if(pe.isAbs(i))return i;var g;if(s===-100)g=p.cwd();else{var b=O.getStreamFromFD(s);g=b.path}if(i.length==0){if(!f)throw new p.ErrnoError(44);return g}return g+"/"+i},writeStat(s,i){x[s>>2]=i.dev,x[s+4>>2]=i.mode,T[s+8>>2]=i.nlink,x[s+12>>2]=i.uid,x[s+16>>2]=i.gid,x[s+20>>2]=i.rdev,D[s+24>>3]=BigInt(i.size),x[s+32>>2]=4096,x[s+36>>2]=i.blocks;var f=i.atime.getTime(),g=i.mtime.getTime(),b=i.ctime.getTime();return D[s+40>>3]=BigInt(Math.floor(f/1e3)),T[s+48>>2]=f%1e3*1e3*1e3,D[s+56>>3]=BigInt(Math.floor(g/1e3)),T[s+64>>2]=g%1e3*1e3*1e3,D[s+72>>3]=BigInt(Math.floor(b/1e3)),T[s+80>>2]=b%1e3*1e3*1e3,D[s+88>>3]=BigInt(i.ino),0},writeStatFs(s,i){x[s+4>>2]=i.bsize,x[s+60>>2]=i.bsize,D[s+8>>3]=BigInt(i.blocks),D[s+16>>3]=BigInt(i.bfree),D[s+24>>3]=BigInt(i.bavail),D[s+32>>3]=BigInt(i.files),D[s+40>>3]=BigInt(i.ffree),x[s+48>>2]=i.fsid,x[s+64>>2]=i.flags,x[s+56>>2]=i.namelen},doMsync(s,i,f,g,b){if(!p.isFile(i.node.mode))throw new p.ErrnoError(43);if(g&2)return 0;var _=F.slice(s,s+f);p.msync(i,_,b,f,g)},getStreamFromFD(s){var i=p.getStreamChecked(s);return i},varargs:void 0,getStr(s){var i=N(s);return i}};function G(s,i){try{return s=O.getStr(s),p.chmod(s,i),0}catch(f){if(typeof p>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}var ie=()=>{var s=x[+O.varargs>>2];return O.varargs+=4,s},le=ie;function ye(s,i,f){O.varargs=f;try{var g=O.getStreamFromFD(s);switch(i){case 0:{var b=ie();if(b<0)return-28;for(;p.streams[b];)b++;var _;return _=p.dupStream(g,b),_.fd}case 1:case 2:return 0;case 3:return g.flags;case 4:{var b=ie();return g.flags|=b,0}case 12:{var b=le(),k=0;return K[b+k>>1]=2,0}case 13:case 14:return 0}return-28}catch(L){if(typeof p>"u"||L.name!=="ErrnoError")throw L;return-L.errno}}function ve(s,i,f){O.varargs=f;try{var g=O.getStreamFromFD(s);switch(i){case 21509:return g.tty?0:-59;case 21505:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tcgets){var b=g.tty.ops.ioctl_tcgets(g),_=le();x[_>>2]=b.c_iflag||0,x[_+4>>2]=b.c_oflag||0,x[_+8>>2]=b.c_cflag||0,x[_+12>>2]=b.c_lflag||0;for(var k=0;k<32;k++)X[_+k+17]=b.c_cc[k]||0;return 0}return 0}case 21510:case 21511:case 21512:return g.tty?0:-59;case 21506:case 21507:case 21508:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tcsets){for(var _=le(),L=x[_>>2],V=x[_+4>>2],j=x[_+8>>2],te=x[_+12>>2],Z=[],k=0;k<32;k++)Z.push(X[_+k+17]);return g.tty.ops.ioctl_tcsets(g.tty,i,{c_iflag:L,c_oflag:V,c_cflag:j,c_lflag:te,c_cc:Z})}return 0}case 21519:{if(!g.tty)return-59;var _=le();return x[_>>2]=0,0}case 21520:return g.tty?-28:-59;case 21537:case 21531:{var _=le();return p.ioctl(g,i,_)}case 21523:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tiocgwinsz){var z=g.tty.ops.ioctl_tiocgwinsz(g.tty),_=le();K[_>>1]=z[0],K[_+2>>1]=z[1]}return 0}case 21524:return g.tty?0:-59;case 21515:return g.tty?0:-59;default:return-28}}catch(q){if(typeof p>"u"||q.name!=="ErrnoError")throw q;return-q.errno}}function Se(s,i,f,g){O.varargs=g;try{i=O.getStr(i),i=O.calculateAt(s,i);var b=g?ie():0;return p.open(i,f,b).fd}catch(_){if(typeof p>"u"||_.name!=="ErrnoError")throw _;return-_.errno}}var en=()=>$e(""),Ct=()=>2147483648,qt=(s,i)=>Math.ceil(s/i)*i,tn=s=>{var i=B.buffer.byteLength,f=(s-i+65535)/65536|0;try{return B.grow(f),ne(),1}catch{}},Lr=s=>{var i=F.length;s>>>=0;var f=Ct();if(s>f)return!1;for(var g=1;g<=4;g*=2){var b=i*(1+.2/g);b=Math.min(b,s+100663296);var _=Math.min(f,qt(Math.max(s,b),65536)),k=tn(_);if(k)return!0}return!1},Rr=0,mn=()=>Te||Rr>0,Ir=s=>{P=s,mn()||(r.onExit?.(s),M=!0),m(s,new Ge(s))},pn=(s,i)=>{P=s,mn()||Ae(),Ir(s)},Nr=pn;function $r(s){try{var i=O.getStreamFromFD(s);return p.close(i),0}catch(f){if(typeof p>"u"||f.name!=="ErrnoError")throw f;return f.errno}}var Cr=(s,i,f,g)=>{for(var b=0,_=0;_<f;_++){var k=T[i>>2],L=T[i+4>>2];i+=8;var V=p.read(s,X,k,L,g);if(V<0)return-1;if(b+=V,V<L)break}return b};function Tr(s,i,f,g){try{var b=O.getStreamFromFD(s),_=Cr(b,i,f);return T[g>>2]=_,0}catch(k){if(typeof p>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var Or=9007199254740992,Mr=-9007199254740992,Pr=s=>s<Mr||s>Or?NaN:Number(s);function Dr(s,i,f,g){i=Pr(i);try{if(isNaN(i))return 61;var b=O.getStreamFromFD(s);return p.llseek(b,i,f),D[g>>3]=BigInt(b.position),b.getdents&&i===0&&f===0&&(b.getdents=null),0}catch(_){if(typeof p>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var Vr=(s,i,f,g)=>{for(var b=0,_=0;_<f;_++){var k=T[i>>2],L=T[i+4>>2];i+=8;var V=p.write(s,X,k,L,g);if(V<0)return-1;if(b+=V,V<L)break}return b};function Wr(s,i,f,g){try{var b=O.getStreamFromFD(s),_=Vr(b,i,f);return T[g>>2]=_,0}catch(k){if(typeof p>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var Fr=s=>{if(s instanceof Ge||s=="unwind")return P;m(1,s)},Dn=(s,i,f)=>rt(s,F,i,f),Vn=s=>Fn(s),Kr=s=>{var i=Je(s)+1,f=Vn(i);return Dn(s,f,i),f},Br=(...s)=>p.createPath(...s),qr=(...s)=>p.unlink(...s),zr=(...s)=>p.createLazyFile(...s),Wn=(...s)=>p.createDevice(...s);p.createPreloadedFile=pt,p.staticInit(),r.noExitRuntime&&(Te=r.noExitRuntime),r.preloadPlugins&&(yt=r.preloadPlugins),r.print&&(I=r.print),r.printErr&&($=r.printErr),r.wasmBinary&&(C=r.wasmBinary),r.arguments&&(d=r.arguments),r.thisProgram&&(h=r.thisProgram),r.addRunDependency=U,r.removeRunDependency=se,r.callMain=wn,r.FS_createPreloadedFile=pt,r.FS_unlink=qr,r.FS_createPath=Br,r.FS_createDevice=Wn,r.FS=p,r.FS_createDataFile=bt,r.FS_createLazyFile=zr;var hn,gn,vn,Fn;function Kn(s){hn=s.o,r._main=gn=s.p,vn=s.q,Fn=s.r}var zt={e:me,j:G,d:ye,h:ve,i:Se,k:en,l:Lr,a:Nr,b:$r,g:Tr,f:Dr,c:Wr},Ut=await xt();function wn(s=[]){var i=gn;s.unshift(h);var f=s.length,g=Vn((f+1)*4),b=g;s.forEach(k=>{T[b>>2]=Kr(k),b+=4}),T[b>>2]=0;try{var _=i(f,g);return pn(_,!0),_}catch(k){return Fr(k)}}function bn(s=d){if(ue>0){ke=bn;return}if(de(),ue>0){ke=bn;return}function i(){r.calledRun=!0,!M&&(Le(),ae?.(r),r.onRuntimeInitialized?.(),r.noInitialRun,Me())}r.setStatus?(r.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>r.setStatus(""),1),i()},1)):i()}function c(){if(r.preInit)for(typeof r.preInit=="function"&&(r.preInit=[r.preInit]);r.preInit.length>0;)r.preInit.shift()()}return c(),bn(),J?e=r:e=new Promise((s,i)=>{ae=s,fe=i}),e}async function Id(t){const e=await Rd();e.FS.writeFile("/in",t);let r=0;try{e.callMain(["-d","-b","/in","/out"])}catch(n){r=n&&typeof n=="object"&&"status"in n?Number(n.status):1}if(r!==0)return{ok:!1,error:`shrinkler exited with status ${r}`};try{const n=e.FS.readFile("/out");return{ok:!0,bytes:n,size:n.length}}catch{return{ok:!1,error:"shrinkler produced no output"}}}let Ht=null,Qr=!1,Nd=0;const kn=new Map,vs=new Map,qn=new Map,Xs=new Map,zn=new Map,$d=512;function Ao(t,e,r){if(t.set(e,r),t.size>$d){const n=t.keys().next().value;n!==void 0&&t.delete(n)}}async function Eo(t,e){const r=await _o(t,{format:"bin"});if(!r.ok)return{ok:!1,error:r.error??"assembly failed"};const n=r.bytes.length;if(!e)return{ok:!0,size:n};const a=await Id(r.bytes);return a.ok?{ok:!0,size:n,packed:a.size}:{ok:!0,size:n,error:a.error??"pack failed"}}function Cd(){if(Qr||typeof Worker>"u")return null;if(Ht)return Ht;try{return Ht=new Worker(new URL("/assets/size-worker-CBayUjmP.js",import.meta.url),{type:"module"}),Ht.onmessage=t=>{const e=t.data,r=kn.get(e.id);r&&(kn.delete(e.id),r.resolve(e))},Ht.onerror=()=>{Qr=!0,Ht=null;const t=Array.from(kn.values());kn.clear();for(const e of t)Eo(e.asm,e.packed).then(e.resolve)},Ht}catch{return Qr=!0,null}}function Td(t,e,r){return new Promise(n=>{const a=++Nd;kn.set(a,{resolve:n,asm:e,packed:r}),t.postMessage({id:a,asm:e,packed:r})})}function ko(t,e){const r=Cd();return r?Td(r,t,e):Eo(t,e)}async function Od(t){let e;try{e=Mn(t)}catch(o){return{ok:!1,error:o.message||"codegen failed"}}const r=vs.get(e);if(r)return r;const n=qn.get(e);if(n)return n;const a=ko(e,!1).then(o=>o.ok?{ok:!0,size:o.size}:{ok:!1,error:o.error??"assembly failed"}).then(o=>(Ao(vs,e,o),qn.delete(e),o)).catch(o=>(qn.delete(e),{ok:!1,error:String(o)}));return qn.set(e,a),a}async function ur(t){let e;try{e=Mn(t)}catch(o){return{ok:!1,error:o.message||"codegen failed"}}const r=Xs.get(e);if(r)return r;const n=zn.get(e);if(n)return n;const a=ko(e,!0).then(o=>o.ok&&o.packed!==void 0?{ok:!0,raw:o.size,packed:o.packed}:{ok:!1,error:o.error??"pack failed"}).then(o=>(Ao(Xs,e,o),zn.delete(e),o)).catch(o=>(zn.delete(e),{ok:!1,error:String(o)}));return zn.set(e,a),a}function Md(t){let e;try{e=Mn(t)}catch(r){return{ok:!1,error:r.message||"codegen failed"}}return vs.get(e)}function Ns(t){return structuredClone(t)}function So(t){const e=Bt(t.fn);if(e)for(const r of e.params)r.type.kind==="var-source"&&t[r.field]===0&&(t[r.field]=1);return t}function Pd(t,e,r){const n=Ns(t),a=n.instruments[e];return a&&a.slots[r]&&(a.slots[r]=Cn()),n}function Dd(t,e,r){const n=Ns(t),a=n.instruments[e];if(!a)return null;const o=a.slots.findIndex(m=>m.fn===0),l=o>=0?o:a.slots.length;if(o<0&&a.slots.length>=Ee)return null;const d=mo(a,l)||1,h=So(ka({...Cn(),fn:r,outVar:d},r));return o>=0?a.slots[o]=h:a.slots.push(h),n}async function $s(t,e){if(!e)return{ok:!1,error:"no variant"};const[r,n]=await Promise.all([ur(t),ur(e)]);return!r.ok||!n.ok?{ok:!1,error:r.error??n.error??"unavailable"}:{ok:!0,bytes:n.raw-r.raw,packed:n.packed-r.packed}}async function Vd(t,e,r){const n=await $s(t,Pd(t,e,r));return n.ok?{ok:!0,bytes:-n.bytes,packed:-n.packed}:n}async function Wd(t,e,r){return $s(t,Dd(t,e,r))}function Fd(t,e,r,n){const a=Ns(t),o=a.instruments[e],l=o?.slots[r];return!o||!l?null:(o.slots[r]=So(Sa(l,n)),a)}async function Kd(t,e,r,n){return $s(t,Fd(t,e,r,n))}function In(t){const e=new Int16Array(t.length);for(let r=0;r<t.length;r++)e[r]=t[r]<<8;return e}function Bd(t,e,r,n){if(r<=0||n<=0||e<0||e>=t.length)return In(t);const a=Math.min(t.length,e+r),o=Math.max(0,a-e);if(o===0)return In(t);const l=t.length+o*n,d=new Int16Array(l);for(let m=0;m<t.length;m++)d[m]=t[m]<<8;let h=t.length;for(let m=0;m<n;m++){for(let u=0;u<o;u++)d[h+u]=t[e+u]<<8;h+=o}return d}const Zn=[256,4096,32768];function qd(t){for(const e of Zn)if(t<=e)return e;return Zn[Zn.length-1]}function zd(t,e=0,r){if(!t||t.length===0)return null;const n=Math.max(0,e),a=Math.min(t.length,r??t.length);if(a<=n)return null;let o=t[n],l=t[n];for(let h=n+1;h<a;h++){const m=t[h];m<o&&(o=m),m>l&&(l=m)}const d=Math.max(1,Math.abs(o),Math.abs(l));return{min:o,max:l,peak:d,scale:qd(d)}}function fr(t,e,r={}){const n=r.width??t.width,a=r.height??t.height;t.width!==n&&(t.width=n),t.height!==a&&(t.height=a);const o=r.color??"#ffb14e",l=t.getContext("2d");if(!l||(l.fillStyle="#050507",l.fillRect(0,0,n,a),l.fillStyle="#2a2a3c",l.fillRect(0,a/2|0,n,1),!e||e.length===0))return null;const d=Math.max(0,r.start??0),h=Math.min(e.length,r.end??e.length),m=Math.max(1,h-d),u=a/2-1,v=zd(e,d,h),y=v?v.scale:Zn[0];if(r.loopRegion&&r.loopRegion.end>r.loopRegion.start){const E=(r.loopRegion.start-d)/m*n,S=(r.loopRegion.end-d)/m*n,I=Math.max(0,Math.min(n,E)),$=Math.max(0,Math.min(n,S));l.fillStyle="rgba(255,45,146,0.18)",l.fillRect(I,0,$-I,a),l.fillStyle="rgba(255,45,146,0.95)",l.fillRect(I,0,3,a),l.fillRect($-3,0,3,a)}l.strokeStyle=o,l.lineWidth=1,l.beginPath();const A=m/n;for(let E=0;E<n;E++){const S=d+Math.floor(E*A),I=Math.min(h,d+Math.floor((E+1)*A));let $=32767,C=-32768;for(let W=S;W<I;W++){const ae=e[W];ae<$&&($=ae),ae>C&&(C=ae)}$>C&&($=e[S]??0,C=$);const M=a/2-C/y*u,P=a/2-$/y*u;E===0?l.moveTo(E,M):l.lineTo(E,M),l.lineTo(E,P)}return l.stroke(),v}function Kt(t){t.addEventListener("wheel",e=>{if(t.disabled||t.options.length===0)return;e.preventDefault();const r=e.deltaY>0?1:-1;let n=t.selectedIndex;for(let a=t.selectedIndex+r;a>=0&&a<t.options.length;a+=r)if(!t.options[a].disabled){n=a;break}n!==t.selectedIndex&&(t.selectedIndex=n,t.dispatchEvent(new Event("change",{bubbles:!0})))},{passive:!1})}const Ud=["","","","","Acid","Atari","Amiga","Mega","Hyper","Cyber","Turbo","Neon","Plasma","Vector","Cracktro","Demo","Tracker","Future","Retro","Lo-Fi","Hi-NRG","Pixel","Glitch","Dr.","Mr.","Sgt.","Captain","DJ"],Hd=["Kick","Snare","Hat","Clap","Cymbal","Tom","Rim","Bass","Lead","Pad","Pluck","Arp","Stab","Bleep","Saw","Sine","Square","Pulse","Noise","Drone","Zap","Boom","Smash","Crunch","Buzz","Hum","Phaser","Chorus","Flanger","Reverb","Brass","String","Choir","Vox"],Gd=["","","","","!","!!","++","2k"," II"," III"," XL"," MK2",".wav",".exe",".lzh",".dms","/SCN","/AMI","/PC"];function Xd(){return Math.random()}function jd(t=Xd){const e=r=>r[Math.floor(t()*r.length)];return`${e(Ud)}${e(Hd)}${e(Gd)}`.trim()}function js(t,e,r){if(r<=0)return{kind:"normal"};let n=!1,a=-1;for(let o=0;o<t.slots.length;o++){const l=t.slots[o];l.fn!==0&&l.outVar===r&&(o<e&&(n=!0),a=o)}return a<0?{kind:"unset"}:n?{kind:"normal"}:{kind:"feedback",feedbackRow:Yd(t,a)}}function Yd(t,e){let r=0;for(let n=0;n<=e&&n<t.slots.length;n++)t.slots[n].fn!==0&&r++;return r}function xo(t,e){return e.kind==="unset"?`${t} (unset)`:e.kind==="feedback"?`${t} (feedback #${e.feedbackRow})`:t}const es=t=>t.toString(16).toUpperCase().padStart(2,"0"),Zd=`Formula over t (sample number 0, 1, 2 ...). Press Enter to apply.
Numbers: 0-65535 or hex 0x..; operators like in C: * / % + - << >> < <= > >= == != & ^ | && || ?: and unary - ~ !, parentheses.
16 bit without sign: overflow wraps, x/0 = 0, shifts by 16 or more give 0. The low byte of the result is the sample (8 bit, centered).`,Jd="Classic bytebeat formulas to start from.",Qd="What is wrong with the formula (the slot stays silent until it is fixed).",eu="Pattern of the sequencer this node mixes. funklang plays the patterns of a loaded AmigaKlang V1.5 patch but cannot edit them.",Ys=t=>{for(const e of["click","mousedown","dblclick","keydown"])t.addEventListener(e,r=>r.stopPropagation())};function tu(t,e,r,n){const a=document.createElement("div");a.className="param param-formula";const o=document.createElement("span");o.className="pname",o.textContent="formula",a.appendChild(o);const l=document.createElement("div");l.className="bytebeat-box";const d=document.createElement("input");d.type="text",d.className="bytebeat-formula",d.spellcheck=!1,d.autocomplete="off",d.maxLength=1e3,d.value=n.formula??"",d.title=Zd;const h=ba(n.formula);d.classList.toggle("bytebeat-bad",h!==null);const m=document.createElement("select");m.className="param-enum-select bytebeat-examples",m.title=Jd;const u=document.createElement("option");u.value="",u.textContent="examples…",m.appendChild(u),Ln.forEach((S,I)=>{const $=document.createElement("option");$.value=String(I+1),$.textContent=S,m.appendChild($)}),m.selectedIndex=Ln.indexOf(Aa(n.formula))+1;const v=document.createElement("div");v.className="bytebeat-error",v.title=Qd,v.textContent=h===null?"":`Error: ${h}`;const y=S=>{let I=S.trim();I.length>rr&&(I=I.substring(0,rr)),d.value=I,I!==(n.formula??"")&&(t.setSlotParam(e,r,"formula",I),t.events.emit({instrIdx:e,kind:"structure"}))};let A=!1;d.addEventListener("keydown",S=>{S.key==="Enter"?(S.preventDefault(),y(d.value)):S.key==="Escape"&&(S.preventDefault(),A=!0,d.value=n.formula??"",d.blur(),A=!1)}),d.addEventListener("blur",()=>{A||y(d.value)}),m.addEventListener("change",()=>{const S=parseInt(m.value,10);Number.isFinite(S)&&S>=1&&y(Ln[S-1])}),Ys(d),Ys(m);const E=document.createElement("div");return E.className="bytebeat-line",E.append(d,m),l.append(E,v),a.appendChild(l),a}function nu(t,e){const r=document.createElement("div");r.className="param param-pattern";const n=document.createElement("span");n.className="pname",n.textContent="pattern",r.appendChild(n);const a=Qt(e.gainVal),o=t.patch.patterns?.[a],l=document.createElement("span");l.className="mixer-pattern",l.title=eu;const d=new Set;for(const u of o?.rows??[])for(const v of u)v.instrument!==0&&d.add(v.instrument);const h=d.size===0?"The pattern is empty.":`instruments ${[...d].sort((u,v)=>u-v).map(es).join(" ")}`,m=o?.speed??6;return l.textContent=`${es(a)} · speed ${es(m)}, 16 rows = ${Pl(m)} samples · ${h}`,r.appendChild(l),r}function ru(t,e,r){if(r.fn===26)return null;const n=Is(t.patch,e,r);if(n===null)return null;const a=document.createElement("div");return a.className="slot-error",a.textContent=n,a}function su(t,e){return r=>Wd(t.patch,e,r).then(n=>n.ok?{cost:n.bytes,packed:n.packed}:null)}function au(t,e,r){return n=>Kd(t.patch,e,r,n).then(a=>a.ok?{cost:a.bytes,packed:a.packed}:null)}function ou(t){let e=-1;for(let r=0;r<t.slots.length;r++)t.slots[r].fn!==0&&(e=r);return e}function Lo(t){return t.slots.findIndex(e=>et(e.fn))}function Ro(t,e){return r=>{if(!et(r))return null;const n=Lo(t);return n>=0&&n!==e?"This instrument already has a loop_gen — only one is allowed.":e>=0&&e!==ou(t)?"loop_gen must be the last op — only the last slot can become loop_gen.":null}}const Zs=new WeakMap;function Js(t,e){const r=t.querySelector(":scope > .slots");if(!r)return;const n=r.querySelectorAll(":scope > .slot-wrap");for(const a of Array.from(n)){const l=a.querySelector(":scope > .slot");if(!l)continue;const d=l.dataset.modelSlot;if(d===void 0)continue;const h=parseInt(d,10);if(!Number.isFinite(h))continue;const m=l.querySelector("canvas[data-wave]");if(!m)continue;const u=e[h]??null,v=Math.max(64,m.clientWidth|0),y=Math.max(24,m.clientHeight|0),A=fr(m,u,{width:v,height:y}),E=l.querySelector("[data-wave-minmax]");E&&(E.textContent=A?`${A.max} / ${A.min}`:"")}}function iu(t){const e=[],r=t.querySelectorAll(".slots[data-instr]");for(const n of Array.from(r)){const a=n;if(parseInt(a.dataset.depth??"0",10)===0)continue;const l=parseInt(a.dataset.instr??"-1",10);if(l<0)continue;const d=a.parentElement;d&&e.push({instrIdx:l,host:d})}return e}function Io(t,e,r,n={}){const a=e.patch.instruments[r];if(!a){t.innerHTML="";return}const o=n.depth??0,d=a.slots.reduce((v,y)=>v+(y.fn!==0?1:0),0)>=Zt;t.innerHTML="";const h=document.createElement("div");h.className="grid-head",h.innerHTML=`
    <div style="text-align:right">#</div>
    <div>OUT</div>
    <div>FUNCTION</div>
    <div>PARAMETERS</div>
    <div>WAVEFORM</div>
  `,t.appendChild(h);const m=document.createElement("div");m.className="slots",m.dataset.instr=String(r),m.dataset.depth=String(o),t.appendChild(m);const u=[];for(let v=0;v<a.slots.length;v++)a.slots[v].fn!==0&&u.push(v);if(u.length===0){m.appendChild(lu(e,r,d)),Qs(t);return}for(let v=0;v<u.length;v++){const y=u[v],A=a.slots[y];m.appendChild(fu(e,r,y,v,A,n,{full:d,showInsertBefore:v===0}))}Qs(t)}function Qs(t){const e=t.querySelectorAll("button, select, input, textarea, a[href]");for(const r of e)r.matches(".param-ref-select")||r.setAttribute("tabindex","-1")}async function No(t,e,r){const n=t.patch.instruments[e],a=await fo(su(t,e),n?Ro(n,-1):void 0);if(a==null)return;const o=t.patch.instruments[e];if(!o)return;const l=o.slots.reduce((v,y)=>v+(y.fn!==0?1:0),0);if(l>=Zt||o.slots.length>=Ee)return;const d=o.slots.findIndex(v=>et(v.fn));if(et(a)){if(d>=0)return;r=o.slots.length}else d>=0&&r>d&&(r=d);const h=mo(o,r),m={...Cn(),fn:a,outVar:h},u=ka(m,a);l===0&&(o.sampleLength===0&&t.setInstrumentField(e,"sampleLength",fi),o.name||t.setInstrumentField(e,"name",jd())),t.insertSlot(e,r,u)}function ea(t,e,r,n,a){const o=document.createElement("button");o.className=`slot-corner-insert slot-corner-insert--${n}`,o.dataset[n==="before"?"insertBefore":"insertAfter"]=String(r),o.textContent="+";const l=!!a,d=typeof a=="string"?a:`Instrument is full (max ${Zt} slots)`;return o.title=l?d:n==="before"?"Insert slot before this row":"Insert slot after this row",l&&(o.disabled=!0),o.addEventListener("click",h=>{h.stopPropagation(),!l&&No(t,e,r)}),o.addEventListener("mousedown",h=>h.stopPropagation()),o}function lu(t,e,r){const n=document.createElement("div");n.className="slot empty-placeholder";const a=document.createElement("button");a.className="slot-corner-insert slot-corner-insert--empty",a.dataset.emptyInsert="0",a.textContent="+",a.title=r?`Instrument is full (max ${Zt} slots)`:"Add the first slot to this instrument",r&&(a.disabled=!0),a.addEventListener("click",l=>{l.stopPropagation(),!r&&No(t,e,0)}),n.appendChild(a);const o=document.createElement("span");return o.className="empty-placeholder-hint",o.dataset.emptyHint="1",o.textContent="Add the first slot to initialize this instrument — picks a name and an 8 KB sample length.",n.appendChild(o),n}function cu(t){const e=document.createElement("select");e.className="param-var-select",t.title&&(e.title=t.title);const r=[{value:0,text:"—"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}];for(const o of r){const l=document.createElement("option");l.value=String(o.value),l.textContent=xo(o.text,t.classify(o.value)),o.value===t.value&&(l.selected=!0),e.appendChild(l)}const n=t.value===0&&t.allowNone===!1,a=t.value>0?t.classify(t.value):{kind:"normal"};return e.classList.toggle("var-unset",a.kind==="unset"||n),e.classList.toggle("var-feedback",a.kind==="feedback"),n?e.title=(e.title?e.title+" — ":"")+"this op needs an input variable (the patch will not assemble until it is wired)":a.kind==="unset"?e.title=(e.title?e.title+" — ":"")+`v${t.value} is not written by any slot (silence)`:a.kind==="feedback"&&(e.title=(e.title?e.title+" — ":"")+`v${t.value} is feedback from phase ${a.feedbackRow} (previous-sample value)`),e.addEventListener("change",()=>{const o=parseInt(e.value,10);Number.isFinite(o)&&t.onChange(o)}),e.addEventListener("click",o=>o.stopPropagation()),e.addEventListener("mousedown",o=>o.stopPropagation()),Kt(e),e}function du(t){const e=document.createElement("select");e.className="param-enum-select",t.title&&(e.title=t.title);for(const r of t.options){const n=document.createElement("option");n.value=String(r.value),n.textContent=r.label,r.value===t.value&&(n.selected=!0),e.appendChild(n)}return e.addEventListener("change",()=>{const r=parseInt(e.value,10);Number.isFinite(r)&&t.onChange(r)}),e.addEventListener("click",r=>r.stopPropagation()),e.addEventListener("mousedown",r=>r.stopPropagation()),Kt(e),e}function ta(t){const e=document.createElement("select");e.className="param-ref-select",t.title&&(e.title=t.title);let r=!1;for(let n=0;n<t.count;n++){const a=t.validFor?t.validFor(n):!0;if(!a&&n!==t.value)continue;const o=document.createElement("option");o.value=String(n),o.textContent=a?t.labelFor(n):`${t.labelFor(n)} (invalid)`,n===t.value&&(o.selected=!0,a||(r=!0)),e.appendChild(o)}return r&&(e.classList.add("var-unset"),e.title=(e.title?e.title+" — ":"")+"current source is not a valid choice"),e.addEventListener("change",()=>{const n=parseInt(e.value,10);Number.isFinite(n)&&t.onChange(n)}),e.addEventListener("click",n=>n.stopPropagation()),e.addEventListener("mousedown",n=>n.stopPropagation()),Kt(e),e}function uu(t,e,r,n,a,o){const l=document.createElement("div");l.className="param";const d=m=>{t.setSlotParam(e,r,a.field,m)},h=o?()=>o(e,r,a.field):void 0;switch(a.type.kind){case"const-int":{const m=n.fn===17&&a.field==="val2Value",u=m?Math.max(2,(t.patch.instruments[n.gain]?.sampleLength??a.type.max)-2):a.type.max,v=ln({label:a.type.label,value:n[a.field],min:a.type.min,max:u,scale:a.type.scale,...m?{step:2}:{},defaultValue:0,onChange:d,onTouchTune:h});v.el.addEventListener("mousedown",y=>y.stopPropagation()),v.el.addEventListener("click",y=>y.stopPropagation()),v.el.addEventListener("dblclick",y=>y.stopPropagation()),l.appendChild(v.el);break}case"var-source":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=t.patch.instruments[e],v=cu({value:n[a.field],allowNone:a.type.allowNone??!0,classify:y=>js(u,r,y),title:a.type.label,onChange:y=>{d(y),t.events.emit({instrIdx:e,kind:"structure"})}});l.appendChild(v);break}case"var-or-const":{const m=a.selector;if(!m){l.textContent=`${a.type.label}: missing selector`;break}const u=document.createElement("span");u.className="pname",u.textContent=a.type.label,l.appendChild(u);const v=document.createElement("select");v.className="param-mode-select",v.title=`${a.type.label}: source`;const y=[{value:0,text:"const"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}],A=n[m],E=t.patch.instruments[e],S=P=>js(E,r,P);for(const P of y){const W=document.createElement("option");W.value=String(P.value),W.textContent=P.value===0?P.text:xo(P.text,S(P.value)),P.value===A&&(W.selected=!0),v.appendChild(W)}const I=A>0?S(A):{kind:"normal"};v.classList.toggle("var-unset",I.kind==="unset"),v.classList.toggle("var-feedback",I.kind==="feedback"),I.kind==="unset"?v.title+=` — v${A} is not written by any slot (silence)`:I.kind==="feedback"&&(v.title+=` — v${A} is feedback from phase ${I.feedbackRow}`),v.addEventListener("click",P=>P.stopPropagation()),v.addEventListener("mousedown",P=>P.stopPropagation()),Kt(v),l.appendChild(v);const $=ln({label:"",value:n[a.field],min:a.type.min,max:a.type.max,scale:a.type.scale,defaultValue:0,onChange:d,onTouchTune:h});$.el.classList.add("param-const-knob"),$.el.addEventListener("mousedown",P=>P.stopPropagation()),$.el.addEventListener("click",P=>P.stopPropagation()),$.el.addEventListener("dblclick",P=>P.stopPropagation()),l.appendChild($.el);let C=null;if(a.type.display==="fractional"){const P=document.createElement("input");P.type="text",P.className="param-mul-frac",C=P,P.title="val2Value / 32767 — same field, fractional view";let W=!1;const ae=()=>{P.value=((n.val2Value|0)/32767).toFixed(4)};ae();const fe=()=>{if(W)return;const F=parseFloat(P.value);if(!Number.isFinite(F)){ae();return}const K=Math.max(-1,Math.min(1,F)),x=Math.round(K*32767);d(x),ae()};P.addEventListener("keydown",F=>{F.key==="Enter"?(F.preventDefault(),fe(),P.blur()):F.key==="Escape"&&(F.preventDefault(),W=!0,ae(),P.blur(),W=!1)}),P.addEventListener("blur",fe);const B=t.events.on(F=>{F.kind==="param"&&F.instrIdx===e&&F.coalesceKey?.field==="val2Value"&&F.coalesceKey?.slotIdx===r&&ae()}),X=new MutationObserver(()=>{P.isConnected||(B(),X.disconnect())});X.observe(document.body,{childList:!0,subtree:!0}),l.appendChild(P)}const M=P=>{const W=P===0;$.el.classList.toggle("disabled",!W),C&&(C.disabled=!W,C.classList.toggle("disabled",!W))};M(A),v.addEventListener("change",()=>{const P=parseInt(v.value,10);Number.isFinite(P)&&(t.setSlotParam(e,r,m,P),M(P),t.events.emit({instrIdx:e,kind:"structure"}))});break}case"enum":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=du({value:n[a.field],options:a.type.options,title:a.type.label,onChange:d});l.appendChild(u);break}case"instr-ref":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=ta({value:n[a.field],count:Ft,labelFor:v=>{const A=(t.patch.instruments[v]?.name??"").trim();return A?`${String(v+1).padStart(2,"0")} ${A}`:String(v+1).padStart(2,"0")},validFor:v=>uo(e,v),title:a.type.label,onChange:v=>{if(n.fn===17&&a.field==="gain"){const y=t.patch.instruments[n.gain],A=t.patch.instruments[v];if(y&&A&&y.sampleLength>0&&A.sampleLength>0){const E=n.val2Value|0,S=Math.round(E*A.sampleLength/y.sampleLength),I=S-(S&1),$=Math.max(0,Math.min(A.sampleLength-2,I));$!==E&&t.setSlotParam(e,r,"val2Value",$)}}d(v),t.events.emit({instrIdx:e,kind:"structure"})}});l.appendChild(u);break}case"sample-ref":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=ta({value:n[a.field],count:Oe,labelFor:v=>{const y=t.patch.importedSamples[v],A=(y?.name??"").trim();return y&&y.data.length>0&&A?`${String(v+1)} ${A}`:`${String(v+1)} (empty)`},title:a.type.label,onChange:d});l.appendChild(u);break}}return l}function fu(t,e,r,n,a,o,l){const d=document.createElement("div");d.className="slot-wrap";const h=document.createElement("div");h.className="slot",h.dataset.slot=String(r),h.dataset.modelSlot=String(r),h.dataset.rowIdx=String(n),h.draggable=!et(a.fn),o.selectedSlot===r&&h.classList.add("selected","active");const m=o.outputSlot===r&&(o.outputInstr===void 0||o.outputInstr===e);m&&h.classList.add("output-target");const u=String(n+1).padStart(2,"0"),v=yc[a.fn]??`op${a.fn}`,y=m?'<span class="out-glyph" title="Playback output target">►</span>':"",E=`<button class="slot-output-btn${m?" active":""}" data-output-btn title="${m?"Currently the playback output":"Set as playback output"}">🔊</button>`,S=a.fn===17,I=S?'<button class="clone-toggle" data-clone-toggle title="Expand source">▶</button>':"";h.innerHTML=`
    <div class="col col-num">
      ${y}${u}
      <button class="slot-del" title="Delete this slot">✕</button>
    </div>
    <div class="col col-out">
      <select class="out-select" title="Output variable">
        <option value="0"${a.outVar===0?" selected":""}>·</option>
        <option value="1"${a.outVar===1?" selected":""}>v1</option>
        <option value="2"${a.outVar===2?" selected":""}>v2</option>
        <option value="3"${a.outVar===3?" selected":""}>v3</option>
        <option value="4"${a.outVar===4?" selected":""}>v4</option>
      </select>
    </div>
    <div class="col col-op">${I}<button class="op-name-btn" data-op-name title="Click to change op">${v}</button></div>
    <div class="col col-params"><div class="params" data-knobs></div></div>
    <div class="col wave-cell">
      <canvas class="wave" width="320" height="40" data-wave></canvas>
      <span class="wave-minmax" data-wave-minmax></span>
      ${E}
    </div>
  `;const $=h.querySelector(".out-select");$.addEventListener("change",B=>{B.stopPropagation();const X=parseInt($.value,10);Number.isFinite(X)&&(t.setSlotParam(e,r,"outVar",X),t.events.emit({instrIdx:e,kind:"structure"}))}),$.addEventListener("click",B=>B.stopPropagation()),Kt($),h.querySelector(".slot-del").addEventListener("click",B=>{B.stopPropagation(),t.removeSlot(e,r)}),h.querySelector("[data-op-name]").addEventListener("click",async B=>{B.stopPropagation();const X=t.patch.instruments[e];if(!X)return;const F=Ro(X,r),K=await fo(au(t,e,r),F);if(K==null||K===a.fn||F(K))return;const x=Sa(a,K),T=new Set([...Object.keys(a),...Object.keys(x)]);for(const D of T)x[D]!==a[D]&&t.setSlotParam(e,r,D,x[D])});const P=h.querySelector("[data-knobs]"),W=Bt(a.fn);if(W)for(const B of W.params)P.appendChild(B.type.kind==="pattern-info"?nu(t,a):uu(t,e,r,a,B,o.onTuneParam));a.fn===26&&P.appendChild(tu(t,e,r,a));const ae=ru(t,e,a);if(ae&&P.appendChild(ae),et(a.fn)){const B=t.patch.instruments[e];if(B){const X=hi(B.sampleLength),F=gi(B.sampleLength),K=document.createElement("div");K.className="param";const x=ln({label:"offset",value:B.loopOffset,min:X,max:F,defaultValue:X,step:2,onChange:T=>{const D=yr(B.sampleLength,T);D!==T&&x.setValue(D),D!==B.loopOffset&&t.setInstrumentField(e,"loopOffset",D);const J=As(B.sampleLength,D);J!==B.loopLength&&t.setInstrumentField(e,"loopLength",J)}});x.el.addEventListener("mousedown",T=>T.stopPropagation()),x.el.addEventListener("click",T=>T.stopPropagation()),x.el.addEventListener("dblclick",T=>T.stopPropagation()),K.appendChild(x.el),P.appendChild(K)}}if(o.onSelect){const B=o.onSelect;h.addEventListener("click",()=>B(r))}const fe=h.querySelector("[data-output-btn]");if(fe&&(fe.addEventListener("click",B=>{B.stopPropagation(),o.onSetOutput&&o.onSetOutput(e,r)}),fe.addEventListener("mousedown",B=>B.stopPropagation())),h.addEventListener("dragstart",B=>{B.dataTransfer?.setData("text/plain",String(r)),B.dataTransfer&&(B.dataTransfer.effectAllowed="move"),h.classList.add("dragging")}),h.addEventListener("dragend",()=>{h.classList.remove("dragging"),document.querySelectorAll(".slot.drop-above, .slot.drop-below").forEach(B=>B.classList.remove("drop-above","drop-below"))}),h.addEventListener("dragover",B=>{B.preventDefault(),B.dataTransfer&&(B.dataTransfer.dropEffect="move");const X=h.getBoundingClientRect(),F=et(a.fn)?!0:B.clientY-X.top<X.height/2;h.classList.toggle("drop-above",F),h.classList.toggle("drop-below",!F)}),h.addEventListener("dragleave",()=>{h.classList.remove("drop-above","drop-below")}),h.addEventListener("drop",B=>{B.preventDefault();const X=B.dataTransfer?.getData("text/plain");if(!X)return;const F=parseInt(X,10);if(!Number.isFinite(F))return;const K=h.getBoundingClientRect();let T=(et(a.fn)?!0:B.clientY-K.top<K.height/2)?r:r+1;if(F===T||F===T-1)return;T>F&&(T-=1);const D=t.patch.instruments[e];if(D){const J=Lo(D);if(J>=0&&!et(D.slots[F]?.fn??0)){const ne=F<J?J-1:J;T>ne&&(T=ne)}}t.moveSlot(e,F,T)}),l){l.showInsertBefore&&h.appendChild(ea(t,e,r,"before",l.full));const B=et(a.fn)?"loop_gen must stay in the last slot — insert above it":!!l.full;h.appendChild(ea(t,e,r+1,"after",B))}if(d.appendChild(h),S){const B=o.depth??0,X=a.gain,F=document.createElement("div");d.appendChild(F);const K=h.querySelector("[data-clone-toggle]");let x=Zs.get(a)??!1;const T=()=>{if(Zs.set(a,x),K.textContent=x?"▼":"▶",!x){F.innerHTML="";return}const D=t.patch.instruments[X];if(!D||X===e){F.innerHTML=`<div class="cycle-chip">invalid clone source ${X}</div>`;return}F.innerHTML="";const J=document.createElement("div");J.className="clone-block";const ne=document.createElement("div");ne.className="clone-block-title",ne.textContent=`↪ from instrument ${String(X+1).padStart(2,"0")} "${D.name||"(unnamed)"}"`,J.appendChild(ne);const de=document.createElement("div");J.appendChild(de),F.appendChild(J);try{Io(de,t,X,{depth:B+1,selectedSlot:o.selectedSlot,outputSlot:o.outputSlot,outputInstr:o.outputInstr,onSelect:o.onSelect,onSetOutput:o.onSetOutput})}catch{J.innerHTML+='<div class="cycle-chip">would create cycle</div>'}};K.addEventListener("click",D=>{D.stopPropagation(),x=!x,T()}),T()}return d}const mu=2108;function $o(t,e=mu){let r=0;for(const o of t.instruments)r+=Math.max(0,o.sampleLength|0);const n=Jt(t),a=e|0;return{sampleBytes:r,importBytes:n,modBytes:a,residentTotal:r+n+a}}function pu(t){const e=document.createElement("div");e.id="size-breakdown-overlay",e.className="size-breakdown-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),t.appendChild(e);let r=0;const n=()=>{r++,e.classList.add("hidden")},a=()=>!e.classList.contains("hidden");return e.addEventListener("click",l=>{l.target===e&&n()}),{open:l=>{const d=++r,h=$o(l),m=new Map;l.instruments.forEach((A,E)=>{A.slots.forEach((S,I)=>{if(S.fn===0)return;const $=m.get(E)??[];$.push({instr:E,slot:I,fn:S.fn,name:Bt(S.fn)?.name??`op${S.fn}`}),m.set(E,$)})});const u='<span class="size-spin" aria-label="computing">⟳</span>',v=A=>`bd-${A.instr}-${A.slot}`;let y="";for(const[A,E]of m){const S=l.instruments[A],I=(S.name??"").trim()||"(unnamed)";y+=`<tr class="bd-instr-head"><td>${String(A+1).padStart(2,"0")} ${I}</td><td class="num">${Rt(Math.max(0,S.sampleLength|0))} chip</td></tr>`;for(const $ of E)y+=`<tr><td>· ${$.name}</td><td class="num" id="${v($)}">${u}</td></tr>`}y||(y='<tr><td colspan="2">no phases</td></tr>'),e.innerHTML=`
      <div class="size-breakdown-inner" role="document">
        <header><h2>SIZE BREAKDOWN</h2><button id="size-breakdown-close" aria-label="Close">✕</button></header>
        <p class="size-breakdown-note">Exact .bin size assembled in-browser, with the Shrinkler-<strong>shrinkled</strong> (shipped) size after <code>→</code>. Each phase shows the bytes <strong>deleting it</strong> would free (raw → shrinkled). Every op is inlined per use, so each phase costs the same regardless of how many times that op appears. <code>clone</code>/<code>imported</code> emit no code — their cost is sample/chip bytes, so they free ~0.</p>
        <section>
          <table>
            <tr><td><strong>total .bin</strong></td><td class="num" id="bd-total">${u}</td></tr>
            <tr><td>chip-RAM (resident)</td><td class="num">${Rt(h.residentTotal)}</td></tr>
            <tr><td>· generated samples</td><td class="num">${Rt(h.sampleBytes)}</td></tr>
            <tr><td>· imported samples (ADPCM counts half)</td><td class="num">${Rt(h.importBytes)}</td></tr>
            <tr><td>· empty module</td><td class="num">${Rt(h.modBytes)}</td></tr>
          </table>
        </section>
        <section>
          <h3>Per phase — bytes freed by deleting it (raw → shrinkled)</h3>
          <table><tr><th>instrument / phase</th><th class="num">freed</th></tr>${y}</table>
        </section>
      </div>`,e.querySelector("#size-breakdown-close").addEventListener("click",n),e.classList.remove("hidden"),ur(l).then(A=>{if(d!==r)return;const E=e.querySelector("#bd-total");E&&(E.innerHTML=A.ok?`${A.raw} B <span class="size-dim">→ ${A.packed} B shrinkled</span>`:"unavailable")});for(const A of m.values())for(const E of A)Vd(l,E.instr,E.slot).then(S=>{if(d!==r)return;const I=e.querySelector(`#${v(E)}`);I&&(I.innerHTML=S.ok?`−${Rt(S.bytes)} <span class="size-dim">→ −${Rt(S.packed)}</span>`:"—")})},close:n,isOpen:a}}const hu=250;function gu(t,e,r){const n=t.querySelector("#size-status"),a=pu(t);let o=0,l=null;const d=()=>`chip ${Rt($o(e.patch).residentTotal)}`,h=()=>{n.innerHTML=`size <span class="size-spin" aria-label="computing">⟳</span> · ${d()}`,n.title="Assembling the exact .bin size…"},m=(y,A)=>{y.ok?(n.innerHTML=`size <span class="size-raw">${y.size} B</span>${A} · ${d()}`,n.title="Exact .bin size (assembled in-browser); → is the Shrinkler-packed (shrinkled) shipped size. Click for a per-phase breakdown."):(n.innerHTML=`<span class="size-warn">size unavailable</span> · ${d()}`,n.title=`This patch can't be assembled (${y.error??"unsupported op"}) — an instrument is flagged red. Chip-RAM is still exact.`)},u=(y,A)=>{if(!A.ok){m(A,"");return}m(A,' → <span class="size-spin" aria-label="shrinkling">⟳</span>');const E=r?.begin("SHRINKLING");ur(e.patch).then(S=>{E?.(),y===o&&m(A,S.ok?` → <span class="size-packed">${S.packed} B</span> <span class="size-dim">shrinkled</span>`:"")})},v=()=>{const y=++o;l&&(clearTimeout(l),l=null);const A=Md(e.patch);if(A){u(y,A);return}h(),l=setTimeout(()=>{const E=r?.begin("ASSEMBLING");Od(e.patch).then(S=>{E?.(),y===o&&u(y,S)})},hu)};return n.addEventListener("click",()=>a.open(e.patch)),e.events.on(()=>v()),v(),{refresh:v}}function vu(t){const e=t.querySelector(".footer-right"),r=e?.querySelector(".status-label"),n=new Map;let a=0;const o=()=>{if(!e)return;if(n.size===0){e.classList.remove("busy"),r&&(r.textContent="READY");return}e.classList.add("busy");let d="";for(const h of n.values())d=h;r&&(r.textContent=d)},l=d=>{const h=a++;n.set(h,d),o();let m=!1;return()=>{m||(m=!0,n.delete(h),o())}};return o(),{begin:l}}const na="examples/patches/",wu=t=>t.replace(/\.akp$/i,""),bu=t=>encodeURI(t).replace(/#/g,"%23").replace(/\?/g,"%3F");function yu(t,e){const r=t.querySelector("#load-example-btn"),n=t.querySelector("#example-list");if(!r||!n)return;const a=e.fetchImpl??((...E)=>fetch(...E));let o=null,l=!1;const d=()=>n.classList.remove("hidden"),h=()=>n.classList.add("hidden"),m=()=>!n.classList.contains("hidden"),u=(E,S)=>{n.innerHTML=`<div class="${E}">${S}</div>`},v=E=>{n.innerHTML="";for(const S of E){const I=document.createElement("button");I.className="example-row",I.type="button",I.textContent=wu(S.name),I.title=`Load the AmigaKlang example ${S.name}`,I.addEventListener("click",()=>{A(S,I)}),n.appendChild(I)}},y=async()=>{if(!l){l=!0,u("example-empty","loading…");try{const E=await a(`${na}index.json`);if(!E.ok)throw new Error(`HTTP ${E.status}`);o=(await E.json()).filter(I=>/\.akp$/i.test(I)).map(I=>({name:I,url:na+bu(I)})),v(o)}catch{o=null,u("example-error","Couldn’t load the example list (connection problem?). Click LOAD&nbsp;EXAMPLE to retry.")}finally{l=!1}}},A=async(E,S)=>{if(S.classList.contains("loading"))return;S.classList.add("loading");const I=e.status?.begin("LOADING");try{const $=await a(E.url);if(!$.ok)throw new Error(`HTTP ${$.status}`);const C=new Uint8Array(await $.arrayBuffer());e.onLoad(E.name,C),e.onAfterLoad?.()}catch{S.classList.remove("loading"),S.classList.add("row-error"),S.title="Failed to load — click to retry"}finally{I?.()}};r.addEventListener("click",()=>{if(m()){h();return}d(),o||y()})}class Yt extends Error{constructor(e){super(e),this.name="ModuleFormatError"}}const Co=(t,e,r)=>t.length>1083&&[...r].every((n,a)=>t[e+a]===n.charCodeAt(0)),_u=t=>Co(t,1080,"M.K."),Au=t=>Co(t,1080,"M!K!");function Eu(t){let e=0;for(let r=952;r<=1079;r++)t[r]>e&&(e=t[r]);return 1084+(e+1)*1024}const Jn=(t,e,r)=>{t[e]=r>>8&255,t[e+1]=r&255};function To(t,e=1){const r=new Uint8Array(1084+e*1024);for(let n=0;n<31;n++){const a=20+30*n,o=t.instruments[n]?.name??"";for(let l=0;l<22&&l<o.length;l++){const d=o.charCodeAt(l);r[a+l]=d<128?d:63}r[a+25]=64,Jn(r,a+28,1)}return r[950]=1,r[951]=127,r[1080]=77,r[1081]=46,r[1082]=75,r[1083]=46,r}function ku(t,e){for(let r=0;r<31;r++){const n=e.instruments[r],a=Math.max(0,n?.sampleLength??0);if(Jn(t,42+30*r,a>>1&65535),n&&Ar(n)){const o=dn(n.sampleLength,n.loopOffset);Jn(t,46+30*r,o.off>>1&65535),Jn(t,48+30*r,o.len>>1&65535)}}}function Cs(t,e,r){const n=t??To(e);if(!_u(n)&&!Au(n))throw new Yt("Not an Amiga mod file!!");const a=Eu(n),o=Array.from({length:31},(m,u)=>Math.max(0,e.instruments[u]?.sampleLength??0)),l=o.reduce((m,u)=>m+u,0),d=new Uint8Array(Math.max(n.length,a+l));d.set(n),ku(d,e);let h=a;for(let m=0;m<31;m++){const u=r[m];for(let v=0;v<o[m];v++)d[h+v]=(u?.[v]??0)&255;h+=o[m]}return d.slice(0,h)}const Rn=t=>lo(t).map(e=>e?.bytes??null);function Su(t){return Cs(null,t,Rn(t))}async function xu(t,e={}){const r=Mn(t),n=await _o(r,e);return n.ok?{ok:!0,asm:r,bytes:n.bytes,size:n.bytes.length}:{ok:!1,asm:r,error:n.error??"assembly failed"}}function Oo(t){const e=new Uint8Array(Jt(t));let r=0,n=0;for(let a=0;a<Oe;a++)if(!on(t,a))for(const o of t.importedSamples[a].data){const l=o&255;e[r++]=l-n&255,n=l}for(let a=0;a<Oe;a++){if(!on(t,a))continue;const o=Rs(t.importedSamples[a].data);e.set(o,r),r+=o.length}return e}function _n(t,e,r){const n=new Blob([e],{type:r}),a=URL.createObjectURL(n),o=document.createElement("a");o.href=a,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),0)}const mr=16574;function Lu(t,e,r,n=-1){const a=n>=0&&n<e,o=e+(e&1),l=a?60:0,d=new Uint8Array(44+o+(a?8+l:0)),h=new DataView(d.buffer),m=(u,v)=>{for(let y=0;y<4;y++)d[u+y]=v.charCodeAt(y)};m(0,"RIFF"),h.setInt32(4,36+o+(a?8+l:0),!0),m(8,"WAVE"),m(12,"fmt "),h.setInt32(16,16,!0),h.setUint16(20,1,!0),h.setUint16(22,1,!0),h.setInt32(24,r,!0),h.setInt32(28,r,!0),h.setUint16(32,1,!0),h.setUint16(34,8,!0),m(36,"data"),h.setInt32(40,e,!0);for(let u=0;u<e;u++)d[44+u]=((t[u]??0)^128)&255;if(a){const u=44+o;m(u,"smpl"),h.setInt32(u+4,l,!0),[0,0,Math.round(1e9/r),60,0,0,0,1,0,0,0,n,e-1,0,0].forEach((y,A)=>h.setInt32(u+8+4*A,y,!0))}return d}function Mo(t,e,r){const n=t.instruments[e],a=Math.max(0,n.sampleLength),o=Ar(n)?dn(n.sampleLength,n.loopOffset).off:-1;return Lu(r,a,mr,o)}function Po(t){return(t??"").replace(/["<>|:*?\\/\u0000-\u001f]/g,"_")}const pr=t=>(t+1).toString(16).toUpperCase().padStart(2,"0");function Ru(t,e,r="AmigaKlang"){const n=[];for(let a=0;a<31;a++){const o=t.instruments[a];!o||!Er(o)||n.push({name:`${r} ${pr(a)} ${Po(o.name)}.wav`,bytes:Mo(t,a,e[a]??new Int8Array(0))})}return n}let Un=null;function Iu(t){if(!Un){Un=new Uint32Array(256);for(let r=0;r<256;r++){let n=r;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;Un[r]=n>>>0}}let e=4294967295;for(let r=0;r<t.length;r++)e=Un[(e^t[r])&255]^e>>>8;return(e^4294967295)>>>0}const Nu=33;function Do(t){const e=new TextEncoder,r=t.map(u=>({name:e.encode(u.name),bytes:u.bytes,crc:Iu(u.bytes),offset:0})),n=r.reduce((u,v)=>u+30+v.name.length+v.bytes.length,0),a=r.reduce((u,v)=>u+46+v.name.length,0),o=new Uint8Array(n+a+22),l=new DataView(o.buffer);let d=0;const h=(u,v)=>{l.setUint16(u,20,!0),l.setUint16(u+2,2048,!0),l.setUint16(u+4,0,!0),l.setUint16(u+6,0,!0),l.setUint16(u+8,Nu,!0),l.setUint32(u+10,v.crc,!0),l.setUint32(u+14,v.bytes.length,!0),l.setUint32(u+18,v.bytes.length,!0),l.setUint16(u+22,v.name.length,!0),l.setUint16(u+24,0,!0)};for(const u of r)u.offset=d,l.setUint32(d,67324752,!0),h(d+4,u),o.set(u.name,d+30),o.set(u.bytes,d+30+u.name.length),d+=30+u.name.length+u.bytes.length;const m=d;for(const u of r)l.setUint32(d,33639248,!0),l.setUint16(d+4,20,!0),h(d+6,u),l.setUint32(d+42,u.offset,!0),o.set(u.name,d+46),d+=46+u.name.length;return l.setUint32(d,101010256,!0),l.setUint16(d+8,r.length,!0),l.setUint16(d+10,r.length,!0),l.setUint32(d+12,d-m,!0),l.setUint32(d+16,m,!0),o}const ts="010041010161010241010361010441010561010643010763010843010963010a43010b63010c43010d63010e44010f64011044011164011245011365011445011565011645011765011845011965011a45011b65011c47011d67011e47011f67012047012167012247012367012448012568012648012768012849012969012a49012b69012c49012d69012e49012f6901304901316901344a01356a01364b01376b01394c013a6c013b4c013c6c013d4c013e6c01414c01426c01434e01446e01454e01466e01474e01486e014c4f014d6f014e4f014f6f01504f01516f01524f01536f015452015572015652015772015852015972015a53015b73015c53015d73015e53015f73016053016173016254016374016454016574016654016774016855016975016a55016b75016c55016d75016e55016f7501705501717501725501737501745701757701765901777901785901795a017a7a017b5a017c7a017d5a017e7a018062018944019146019266019749019a6c019f4f01a04f01a16f01ab7401ae5401af5501b07501b67a01cd4101ce6101cf4901d06901d14f01d26f01d35501d47501d55501d67501d75501d87501d95501da7501db5501dc7501de4101df6101e44701e56701e64701e76701e84b01e96b01ea4f01eb6f01ec4f01ed6f01f06a02616702b92702ba2202bc2702c45e02c65e02c82702cb6002cd5f02dc7e03006003025e03037e030e2203315f03325f20002020012020022020032020042020052020062020102d20112d20132d20142d201827201927201a2c201c22201d22201e2220222e20262e20322720356020393c203a3e212254ff0121ff0222ff0323ff0424ff0525ff0626ff0727ff0828ff0929ff0a2aff0b2bff0c2cff0d2dff0e2eff0f2fff1030ff1131ff1232ff1333ff1434ff1535ff1636ff1737ff1838ff1939ff1a3aff1b3bff1c3cff1d3dff1e3eff2040ff2141ff2242ff2343ff2444ff2545ff2646ff2747ff2848ff2949ff2a4aff2b4bff2c4cff2d4dff2e4eff2f4fff3050ff3151ff3252ff3353ff3454ff3555ff3656ff3757ff3858ff3959ff3a5aff3b5bff3c5cff3d5dff3e5eff3f5fff4060ff4161ff4262ff4363ff4464ff4565ff4666ff4767ff4868ff4969ff4a6aff4b6bff4c6cff4d6dff4e6eff4f6fff5070ff5171ff5272ff5373ff5474ff5575ff5676ff5777ff5878ff5979ff5a7aff5b7bff5c7cff5d7dff5e7e";let Hn=null;function $u(t){if(!Hn){Hn=new Map;for(let r=0;r<ts.length;r+=6)Hn.set(parseInt(ts.slice(r,r+4),16),parseInt(ts.slice(r+4,r+6),16))}const e=new Uint8Array(t.length);for(let r=0;r<t.length;r++){const n=t.charCodeAt(r);e[r]=n<=255?n:Hn.get(n)??63}return e}const hr="Extended Module: ",Vo=260,Sn=(t,e)=>{if(e<0||e+2>t.length)throw new RangeError("xm");return t[e]|t[e+1]<<8},An=(t,e)=>{if(e<0||e+4>t.length)throw new RangeError("xm");return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},Qe=(t,e,r)=>{t[e]=r&255,t[e+1]=r>>8&255},Dt=(t,e,r)=>{Qe(t,e,r),Qe(t,e+2,r>>16)};function an(t,e,r,n){const a=$u(r??"");for(let o=0;o<n;o++)t[e+o]=o<a.length?a[o]:32}function Cu(t,e){return t.length<e+22?"":String.fromCharCode(...t.subarray(e,e+22)).replace(/[ \0]+$/,"")}function ns(t){if(t>2147483647)throw new RangeError("xm");return t}function rs(t,e,r){if(e<0||r<0||e+r>t.length)throw new RangeError("xm");return t.slice(e,e+r)}function Tu(t){if(!t||t.length<80)return!1;for(let e=0;e<hr.length;e++)if(t[e]!==hr.charCodeAt(e))return!1;return Sn(t,58)===Vo}function Ou(t){const e=[];try{let r=60+ns(An(t,60));const n=Sn(t,70),a=Sn(t,72);for(let l=0;l<n;l++)r=ns(r+ns(An(t,r))+Sn(t,r+7));const o=r;for(let l=0;l<a;l++){const d=An(t,r)|0;if(d<29)throw new Yt(`XM file: instrument ${l+1} has an unknown header`);const h={header:rs(t,r,d),samples:[]},m=Sn(t,r+27),u=m>0?An(t,r+29)|0:0;if(m>0&&u<18)throw new Yt(`XM file: instrument ${l+1} has an unknown sample header`);r+=d;for(let v=0;v<m;v++,r+=u)h.samples.push({header:rs(t,r,u),data:new Uint8Array(0)});for(const v of h.samples){const y=An(v.header,0)|0;v.data=rs(t,r,y),r+=y}e.push(h)}if(o>t.length||r>t.length)throw new RangeError("xm");return{songEnd:o,instruments:e,tail:r}}catch(r){throw r instanceof Yt?r:new Yt("XM file is damaged or not supported")}}function Mu(){const t=new Uint8Array(345);return an(t,0,hr,hr.length),an(t,17,"",20),t[37]=26,an(t,38,"AmigaKlang",20),Qe(t,58,Vo),Dt(t,60,276),Qe(t,64,1),Qe(t,66,0),Qe(t,68,12),Qe(t,70,1),Qe(t,72,0),Qe(t,74,0),Qe(t,76,6),Qe(t,78,125),Dt(t,336,9),Qe(t,341,64),Qe(t,343,0),t}function Pu(t){const e=new Uint8Array(263);return Dt(e,0,263),an(e,4,t,22),Qe(e,27,1),Dt(e,29,40),e}function Du(t){const e=new Uint8Array(33);return Dt(e,0,33),an(e,4,t,22),Dt(e,29,40),e}function Vu(t){const e=new Uint8Array(40);return e[12]=64,e[15]=128,an(e,18,t,22),e}function Wu(t,e){const r=new Uint8Array(e*2);let n=0;for(let a=0;a<e;a++){const o=t[a]??0,l=o-n&65535;r[2*a]=l&255,r[2*a+1]=l>>8,n=o}return r}function Wo(t,e,r){const n=t??Mu();if(!Tu(n))throw new Yt("Not an XM file (Extended Module 1.04)!!");const{songEnd:a,instruments:o,tail:l}=Ou(n),d=Ki(e);for(;o.length<d;)o.push({header:Du(e.instruments[o.length]?.name??""),samples:[]});let h=0;for(let y=0;y<31&&y<o.length;y++){const A=e.instruments[y],E=A?.sampleLength??0;if(!A||E<=2)continue;const S=o[y];if(S.samples.length===0){let M=Cu(S.header,4);M.length===0&&(M=A.name),S.header=Pu(M),S.samples.push({header:Vu(M),data:new Uint8Array(0)})}const I=S.samples[0],$=Ar(A),C=dn(A.sampleLength,A.loopOffset);Dt(I.header,0,E*2),Dt(I.header,4,$?C.off*2:0),Dt(I.header,8,$?C.len*2:0),I.header[14]=I.header[14]&-36|16|($?1:0),I.data=Wu(r[y]??new Int16Array(0),E),h++}const m=a+o.reduce((y,A)=>y+A.header.length+A.samples.reduce((E,S)=>E+S.header.length+S.data.length,0),0)+(n.length-l),u=new Uint8Array(m);u.set(n.subarray(0,a));let v=a;for(const y of o){u.set(y.header,v),v+=y.header.length;for(const A of y.samples)u.set(A.header,v),v+=A.header.length;for(const A of y.samples)u.set(A.data,v),v+=A.data.length}return u.set(n.subarray(l),v),Qe(u,72,o.length),{bytes:u,count:h}}function Fu(t){return Wo(null,t,co(t))}const Fo=64,Ku=64,Bu=50,ra=25,qu=214,zu=16574,Uu=t=>Math.ceil(t*Bu/zu);function Ko(t){const e=Fo*Ku,r=[],n=[];let a=0;for(let o=0;o<31;o++){const l=t.instruments[o];if(!l||!Er(l))continue;if(n.length){n.push(o);continue}const d=l.sampleLength>>1&65535,h=dn(l.sampleLength,l.loopOffset),m=h.off>>1&65535,u=h.len>>1&65535,v=Ar(l)&&u>1,y=v?(m+u)*2+2*u*2:d*2,A=Uu(y);if(a+A+ra>e){n.push(o);continue}r.push({instrument:o,triggerRow:a,cutRow:v?a+A:null}),a+=A+ra}return{events:r,totalRows:a,skipped:n}}function ss(t,e,r,n,a,o,l){const d=1084+(e>>6)*1024+(e&63)*16+r*4;t[d]=n&240|a>>8&15,t[d+1]=a&255,t[d+2]=(n&15)<<4|o&15,t[d+3]=l&255}function Hu(t){const e=Ko(t),r=Math.max(1,Math.ceil(e.totalRows/Fo)),n=To(t,r),a="funklang test";for(let o=0;o<a.length;o++)n[o]=a.charCodeAt(o);n[950]=r;for(let o=0;o<r;o++)n[952+o]=o;ss(n,0,1,0,0,15,1);for(const o of e.events)ss(n,o.triggerRow,0,o.instrument+1,qu,0,0),o.cutRow!==null&&ss(n,o.cutRow,0,0,0,12,0);return n}function Gu(t){const e=Ko(t);return{bytes:Cs(Hu(t),t,Rn(t)),skipped:e.skipped,played:e.events.length}}const as="application/octet-stream",sa=t=>t.instruments.filter(Er).length;function Xu(t,e){const r=t.instruments[e],n=!!r&&r.sampleLength>0;return`
        <section class="code-export-samples">
          <h3>Sample files</h3>
          <div class="code-export-row">
            <span>WAV: 8 bit, ${mr} Hz (C-3), loops in the smpl chunk</span>
            <span class="code-export-actions">
              <button id="dl-wav"${n?"":" disabled"} title="The current instrument (${pr(e)}) as a .wav">⬇ .wav (${pr(e)})</button>
              <button id="dl-wav-all" title="Every instrument longer than 2 samples, one .wav each, in a .zip">⬇ all .wav (.zip)</button>
            </span>
          </div>
          <div class="code-export-row">
            <span>ProTracker .mod: 8 bit. An existing module keeps its song; its samples are replaced</span>
            <span class="code-export-actions">
              <label class="code-export-upload" title="Pick a .mod: its sample data is overwritten, its song stays">.mod into existing…<input id="up-mod" type="file" accept=".mod,audio/x-mod,application/octet-stream"></label>
            </span>
          </div>
          <div class="code-export-row">
            <span>XM: 16 bit mono (C-5 = C-3 in ProTracker). An existing XM keeps its song and instrument settings</span>
            <span class="code-export-actions">
              <button id="dl-xm" title="A new 12-channel XM with every instrument">⬇ .xm</button>
              <label class="code-export-upload" title="Pick an .xm (FastTracker 2 / XM 1.04): its samples are replaced, its song stays">.xm into existing…<input id="up-xm" type="file" accept=".xm,audio/x-xm,application/octet-stream"></label>
            </span>
          </div>
          <div class="code-export-row">
            <span>test .mod: every instrument at C-3, one after the other (a looped one plays its loop twice), 0.5 s apart</span>
            <span class="code-export-actions"><button id="dl-test-mod" title="Play it in a tracker, or give it to the original AmigaKlang's Export Amiga Exe to hear the Amiga render the same samples">⬇ test .mod</button></span>
          </div>
          <p id="export-status" class="code-export-status" role="status"></p>
        </section>`}function ju(t){return typeof t.arrayBuffer=="function"?t.arrayBuffer():new Promise((e,r)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=()=>r(n.error),n.readAsArrayBuffer(t)})}const Yu=t=>t.length===1?`${t[0]+1}`:`${t[0]+1}–${t[t.length-1]+1}`;function Zu(t,e,r){const n=t.querySelector("#export-status"),a=(h,m=!1)=>{n.textContent=h,n.classList.toggle("code-export-error",m)},o=h=>{try{h()}catch(m){m instanceof Yt?a(m.message,!0):a(`export failed: ${m.message}`,!0)}},l=(h,m)=>{t.querySelector(`#${h}`)?.addEventListener("click",()=>o(m))};l("dl-wav",()=>{const h=e.instruments[r],m=Rn(e)[r]??new Int8Array(0),u=`${pr(r)} ${Po(h.name)}.wav`;_n(u,Mo(e,r,m),"audio/wav"),a(`${u}: ${Math.max(0,h.sampleLength)} samples, 8 bit, ${mr} Hz`)}),l("dl-wav-all",()=>{const h=Ru(e,Rn(e));_n("AmigaKlang-wav.zip",Do(h),"application/zip"),a(`${h.length} samples written to AmigaKlang-wav.zip (8 bit, ${mr} Hz = C-3, loops in the smpl chunk)`)}),t.querySelector("#dl-mod")?.addEventListener("click",()=>a(`created exemusic.mod — ${sa(e)} samples, 8 bit`)),l("dl-xm",()=>{const{bytes:h,count:m}=Fu(e);_n("exemusic.xm",h,as),a(`created exemusic.xm — ${m} samples, 16 bit mono (C-5 = C-3 in ProTracker)`)}),l("dl-test-mod",()=>{const h=Gu(e);_n("funklang-test.mod",h.bytes,as),a(`funklang-test.mod — ${h.played} instruments at C-3${h.skipped.length?`; not played (no room in 64 patterns): ${Yu(h.skipped)}`:""}`)});const d=(h,m)=>{const u=t.querySelector(`#${h}`);u?.addEventListener("change",()=>{const v=u.files?.[0];v&&(ju(v).then(y=>o(()=>{const A=m(new Uint8Array(y));_n(v.name,A.bytes,as),a(`updated ${v.name} — ${A.message}`)}),y=>a(`could not read ${v.name}: ${y.message}`,!0)),u.value="")})};d("up-mod",h=>({bytes:Cs(h,e,Rn(e)),message:`${sa(e)} samples, 8 bit`})),d("up-xm",h=>{const{bytes:m,count:u}=Wo(h,e,co(e));return{bytes:m,message:`${u} samples, 16 bit mono (C-5 = C-3 in ProTracker)`}})}const Ju=`/*
 * synthnodes.h -- the AmigaKlang synth functions, AmigaKlang V1.5 edition
 * (funklang C export).
 *
 * Derived from synthnodes.h of AmigaKlang V1.00 (exe_creator) by
 * Jochen "Virgill" Feldkoetter, with Dan/Lemon's sample & hold. funklang
 * (Mikael Lepistoe) updated it to sound exactly like the AmigaKlang V1.5
 * renderer (AmigaKlang.Core Dsp.cs / Renderer.cs), verified sample for sample
 * by compiling it natively against funklang's bit-exact engine. The synthesis
 * design is Virgill's.
 *
 * Changes against V1.00:
 *   - plain C99: no GNU nested functions (include it at file scope), all state
 *     here, 32-bit maths that wraps exactly where V1.5 wraps;
 *   - V1.5's decay table; enva / envd take their numbers as literals;
 *   - onepole_flt: unsigned cutoff, mode 1 clamped;
 *   - the delay / comb write positions (dci / cfi) and the noise generator run
 *     on from instrument to instrument (clr_buf leaves them; synth() seeds the
 *     noise once per pass);
 *   - dly_cyc has its own lines; a reverb has its own 8-comb bank (16 + slot*8);
 *   - chordgen: a voice at or past the end of its source is silent;
 *   - clone (16.16 phase, transpose, forward / reverse / hold) is a function;
 *   - imported_sample, the Sample Mixer (op 25) and bytebeat (op 26);
 *   - the V1.5 loop generator (crossfade min(loop length, loop offset) long,
 *     ending at the loop end);
 *   - V1.5's sample & hold (the counter form of Dsp.sh).
 *
 * Assumes what every mainstream compiler does: int of 32 bits or more, two's
 * complement, and >> of a negative value shifting arithmetically.
 */
#ifndef KLANG_SYNTHNODES_H
#define KLANG_SYNTHNODES_H

#include <stdint.h>
#include <string.h>

#ifndef KLANG_NO_TYPES /* define it when <exec/types.h> already has these */
typedef signed char BYTE;
typedef unsigned char UBYTE;
typedef short WORD;
typedef unsigned short UWORD;
#endif

typedef char klang_check_int[(sizeof(int) >= 4) ? 1 : -1];
typedef char klang_check_short[(sizeof(short) == 2) ? 1 : -1];
typedef char klang_check_shift[((-1 >> 1) == -1) ? 1 : -1];

/* ---- exact integer helpers ------------------------------------------- */

/* The low 16 bits as a signed value (C#'s (short) cast). */
static inline short w16(long x) {
	x &= 0xFFFFL;
	return (short)(x >= 0x8000L ? x - 0x10000L : x);
}
/* The low 8 bits as a signed value ((sbyte) / BYTE). */
static inline int sb8(long x) {
	x &= 0xFFL;
	return (int)(x >= 0x80L ? x - 0x100L : x);
}
/* a * b with 32-bit wrap-around (C# unchecked int maths). */
static inline int32_t mul32(int32_t a, int32_t b) {
	uint32_t p = (uint32_t)a * (uint32_t)b;
	return p >= 0x80000000UL ? -(int32_t)(~p) - 1 : (int32_t)p;
}
static inline short clamp(int32_t val) {
	val = val > 32767 ? 32767 : val;
	val = val < -32768 ? -32768 : val;
	return (short)val;
}
static inline int klang_abs(int val) { return val < 0 ? -val : val; }

/* ---- state ------------------------------------------------------------ */

static const short decayTable[128] = {
	32767, 32767, 32767, 16384, 10922, 8192, 6553, 4681, 3640, 2978, 2520, 2048, 1724, 1489, 1310, 1129,
	992, 885, 799, 712, 642, 585, 537, 489, 448, 414, 385, 356, 330, 309, 289, 270,
	254, 239, 225, 212, 201, 190, 181, 171, 163, 155, 148, 141, 134, 129, 123, 118,
	113, 108, 104, 100, 96, 93, 89, 86, 83, 80, 77, 75, 72, 70, 68, 65,
	63, 61, 60, 58, 56, 54, 53, 51, 50, 49, 47, 46, 45, 44, 43, 41,
	40, 39, 38, 38, 37, 36, 35, 34, 33, 33, 32, 31, 30, 30, 29, 29,
	28, 27, 27, 26, 26, 25, 25, 24, 24, 23, 23, 22, 22, 22, 21, 21,
	20, 20, 19, 19, 19, 18, 18, 18, 17, 17, 17, 17, 16, 16, 16, 16
};

#define KLANG_COMBS 144 /* 16 cmb_flt_n lines + a reverb bank per slot (16 + slot*8) */

static short counter_saw[16], counter_tri[16], counter_sine[16], counter_pulse[16];
static short counter_sh[16], buffer_sh[16];
static uint32_t g_x1, g_x2, g_x3;                /* noise: seeded once per pass */
static short dci[16];                            /* dly_cyc write positions: carried */
static short buffercyc[16][2048];
static short cfi[KLANG_COMBS];                   /* comb write positions: carried */
static short buffern[KLANG_COMBS][2048];
static short lpf[16], hpf[16], bpf[16], pole[16];
static long long clonepos[16];                   /* 16.16 */
static int mixsrc[16][4], mixstep[16][4], mixvol[16][4];
static long long mixpos[16][4];                  /* 16.16 */
static short ADSR_Mode[16];
static int32_t ADSR_Value[16], ADSR_SustainCounter[16];

/* Once per pass over the patch (V1.5 Renderer.RenderAll). */
static inline void klang_seed_noise(void) {
	g_x1 = 0x67452301UL; g_x2 = 0xEFCDAB89UL; g_x3 = 0;
}

/* Per instrument (V1.5 Dsp.Reset): everything but the noise and dci / cfi. */
static inline void clr_buf(void) {
	int l, k;
	memset(counter_saw, 0, sizeof counter_saw); memset(counter_tri, 0, sizeof counter_tri);
	memset(counter_sine, 0, sizeof counter_sine); memset(counter_pulse, 0, sizeof counter_pulse);
	memset(counter_sh, 0, sizeof counter_sh); memset(buffer_sh, 0, sizeof buffer_sh);
	memset(buffercyc, 0, sizeof buffercyc); memset(buffern, 0, sizeof buffern);
	memset(lpf, 0, sizeof lpf); memset(hpf, 0, sizeof hpf); memset(bpf, 0, sizeof bpf); memset(pole, 0, sizeof pole);
	memset(clonepos, 0, sizeof clonepos);
	memset(ADSR_Mode, 0, sizeof ADSR_Mode); memset(ADSR_Value, 0, sizeof ADSR_Value);
	memset(ADSR_SustainCounter, 0, sizeof ADSR_SustainCounter);
	for (l = 0; l < 16; l++)
		for (k = 0; k < 4; k++) { mixsrc[l][k] = -1; mixpos[l][k] = 0; mixstep[l][k] = 0; mixvol[l][k] = 0; }
}

/* ---- the ops (instance = the slot index) ------------------------------ */

static inline short vol(short val, int gain) {
	return w16(((int32_t)val * (gain & 0xFF)) >> 7);
}

static inline short distortion(short val, int gain) {
	int v = clamp(((int32_t)val * (gain & 0xFF)) >> 5);
	v >>= 1;
	return w16((long)w16(((int32_t)v * (32767 - klang_abs(v))) >> 16) * 8);
}

static inline short osc_saw(int instance, short freq, int gain) {
	counter_saw[instance] = w16((long)counter_saw[instance] + freq);
	return vol(counter_saw[instance], gain);
}

/* V1.5 sample & hold: the value is taken every step*step/4 + 1 samples. */
static inline short sh(int instance, short val1, int step) {
	short num = w16(((step & 0xFF) * (step & 0xFF)) >> 2);
	if (counter_sh[instance] == 0) buffer_sh[instance] = val1;
	if (counter_sh[instance] == num) counter_sh[instance] = -1;
	counter_sh[instance] = w16((long)counter_sh[instance] + 1);
	return buffer_sh[instance];
}

static inline short osc_tri(int instance, short freq, int gain) {
	short num = counter_tri[instance] = w16((long)counter_tri[instance] + freq);
	if (num < 0) num = w16(~(long)num);
	num = w16((long)num - 16384);
	num = w16((long)num * 2);
	return vol(num, gain);
}

static inline short osc_sine(int instance, short freq, int gain) {
	short num;
	counter_sine[instance] = w16((long)counter_sine[instance] + freq);
	num = w16((long)counter_sine[instance] - 16384);
	return vol(w16((long)w16(((int32_t)num * (32767 - klang_abs(num))) >> 16) * 8), gain);
}

static inline short osc_pulse(int instance, short freq, int gain, int dutycycle) {
	counter_pulse[instance] = w16((long)counter_pulse[instance] + freq);
	return vol(counter_pulse[instance] >= ((dutycycle & 0xFF) - 63) * 512 ? 32767 : -32768, gain);
}

static inline short osc_noise(int sample, int gain) {
	(void)sample;
	g_x1 ^= g_x2; g_x3 = (g_x3 + g_x2) & 0xFFFFFFFFUL; g_x2 = (g_x2 + g_x1) & 0xFFFFFFFFUL;
	return vol(w16((long)(g_x3 & 0xFFFFUL)), gain);
}

/* attack: 0..127 (funklang reads a larger one as 0; V1.5 would fail on it) */
static inline short enva(int sample, int attack, int sustain, int gain) {
	int a = sb8(attack);
	int32_t buf = mul32(sample, decayTable[a < 0 ? 0 : a]) >> 8;
	(void)sustain;
	if (buf > 32767) buf = 32767;
	return vol(w16(buf), gain);
}

static inline short envd(int sample, int decay, int sustain, int gain) {
	int d = sb8(decay);
	short sustain16 = w16((long)sb8(sustain) * 256);
	int32_t buf = 32767 - (mul32(sample, decayTable[d < 0 ? 0 : d]) >> 8);
	if (buf < sustain16) buf = sustain16;
	return vol(w16(buf), gain);
}

static inline short add(short val1, short val2) { return clamp((int32_t)val1 + val2); }

static inline short mul(short val1, short val2) { return w16(((int32_t)val1 * val2) >> 15); }

static inline short dly_cyc(int instance, short val, short delay, int gain) {
	if (delay > 2047) delay = 2047;
	buffercyc[instance][dci[instance]] = vol(val, gain);
	dci[instance] = w16((long)dci[instance] + 1);
	if (dci[instance] >= delay) dci[instance] = 0;
	return buffercyc[instance][dci[instance]];
}

static inline short cmb_flt_n(int instance, short val, short delay, int feedback, int gain) {
	short out;
	if (delay > 2047) delay = 2047;
	buffern[instance][cfi[instance]] = add(val, vol(buffern[instance][cfi[instance]], feedback));
	out = buffern[instance][cfi[instance]];
	cfi[instance] = w16((long)cfi[instance] + 1);
	if (cfi[instance] >= delay) cfi[instance] = 0;
	return vol(out, gain);
}

static inline short reverb(int instance, short val, int feedback, int gain) {
	int b = 16 + instance * 8;
	int32_t buf = cmb_flt_n(b, val, 557, feedback, gain);
	buf += cmb_flt_n(b + 1, val, 593, feedback, gain);
	buf += cmb_flt_n(b + 2, val, 641, feedback, gain);
	buf += cmb_flt_n(b + 3, val, 677, feedback, gain);
	buf += cmb_flt_n(b + 4, val, 709, feedback, gain);
	buf += cmb_flt_n(b + 5, val, 743, feedback, gain);
	buf += cmb_flt_n(b + 6, val, 787, feedback, gain);
	buf += cmb_flt_n(b + 7, val, 809, feedback, gain);
	return clamp(buf);
}

static inline short ctrl(short val) { return (short)((val >> 9) + 64); }

static inline short sv_flt_n(int instance, short val, short cutoff, int resonance, int mode) {
	int r = resonance & 0xFF;
	lpf[instance] = clamp((int32_t)lpf[instance] + (bpf[instance] >> 7) * cutoff);
	hpf[instance] = clamp((int32_t)val - lpf[instance] - (bpf[instance] >> 7) * r);
	bpf[instance] = clamp((int32_t)bpf[instance] + (hpf[instance] >> 7) * cutoff);
	switch (mode & 0xFF) {
	case 0: return lpf[instance];
	case 1: return hpf[instance];
	case 2: return bpf[instance];
	case 3: return clamp((int32_t)hpf[instance] + bpf[instance]);
	}
	return 0;
}

static inline short onepole_flt(int instance, short val, int cutoff, int mode) {
	int c = cutoff & 0xFF;
	pole[instance] = clamp((int32_t)pole[instance] - c * (pole[instance] >> 7) + c * (val >> 7));
	switch (mode & 0xFF) {
	case 0: return pole[instance];
	case 1: return clamp((int32_t)val - pole[instance]);
	}
	return 0;
}

static inline int32_t chord_at(const BYTE *src, int length, int32_t position) {
	return position >= length ? 0 : (int32_t)src[position] * 128;
}

/* Voices n1..n3 (1..12 semitones up) over source src (length samples). */
static inline short chordgen(int sample, const BYTE *src, int length, int n1, int n2, int n3, int shift) {
	static const int mult[12] = { 271, 287, 304, 322, 342, 362, 383, 203, 215, 228, 483, 2 };
	static const int shr[12] = { 8, 8, 8, 8, 8, 8, 8, 7, 7, 7, 8, 0 };
	int32_t buf = chord_at(src, length, sample);
	int n;
	n1 &= 0xFF; n2 &= 0xFF; n3 &= 0xFF; shift &= 0xFF;
	for (n = 1; n <= 12; n++)
		if (n1 == n || n2 == n || n3 == n)
			buf += chord_at(src, length, (((int32_t)sample * mult[n - 1]) >> shr[n - 1]) + shift);
	return clamp(buf);
}

/* Clone of instrument src: mode 0 forward, 1 reverse, else it holds \`hold\`.
 * transpose -32768 = one octave down, 0 = as is, 32767 = almost one up. */
static inline short clone(int instance, const BYTE *src, int length, int offset, short transpose, int mode, short hold) {
	long long pos = clonepos[instance] >> 16;
	long long o = offset & 0xFFFF;
	short out;
	if (src == 0 || pos + o >= length) return 0;
	if (mode == 0) out = w16((long)src[pos + o] * 256);
	else if (mode == 1) { long long r = length - pos - o; out = r < length ? w16((long)src[r] * 256) : 0; }
	else out = hold;
	clonepos[instance] += 65536 + (transpose < 0 ? transpose : 2 * (long)transpose);
	return out;
}

static inline short imported_sample(int sample, const BYTE *data, int length) {
	return data != 0 && sample < length ? w16((long)data[sample] * 256) : 0;
}

static inline short adsr(int instance, int32_t attackAmount, int32_t decayAmount, int32_t sustainLevel,
	int32_t sustainLength, int32_t releaseAmount, int32_t peak) {
	int32_t val = ADSR_Value[instance];
	switch (ADSR_Mode[instance]) {
	case 0: val += attackAmount; if (val >= peak) { val = peak; ADSR_Mode[instance] = 1; } break;
	case 1: val -= decayAmount; if (val <= sustainLevel) { val = sustainLevel; ADSR_Mode[instance] = 2; } break;
	case 2: ADSR_SustainCounter[instance]++; if (ADSR_SustainCounter[instance] > sustainLength) ADSR_Mode[instance] = 3; break;
	case 3: val -= releaseAmount; if (val < 0) val = 0; break;
	}
	ADSR_Value[instance] = val;
	return w16(val >> 8);
}

/* Sample Mixer: n events of (row, track, source, step, volume) -- a row of
 * rowLength samples starts the notes of that row; each track plays an earlier
 * instrument once at a 16.16 step. */
static inline short samplemixer(int instance, int sample, int rowLength, int n, const int *ev,
	BYTE *const *base, const int *lengths) {
	int row = sample / rowLength, e, j;
	int32_t sum = 0;
	if (row < 16 && sample % rowLength == 0)
		for (e = 0; e < n; e++) {
			const int *x = ev + 5 * e;
			if (x[0] != row) continue;
			mixsrc[instance][x[1]] = x[2];
			mixpos[instance][x[1]] = 0;
			mixstep[instance][x[1]] = x[3];
			mixvol[instance][x[1]] = x[4];
		}
	for (j = 0; j < 4; j++) {
		int src = mixsrc[instance][j];
		long long p;
		if (src < 0) continue;
		p = mixpos[instance][j] >> 16;
		if (p >= lengths[src]) { mixsrc[instance][j] = -1; continue; }
		sum += (int32_t)base[src][p] * mixvol[instance][j] * 4;
		mixpos[instance][j] += mixstep[instance][j];
	}
	return clamp(sum);
}

/* ---- bytebeat: 16-bit unsigned maths, x/0 = x%0 = 0, shifts of 16+ give 0 ---- */
static inline unsigned bb_neg(unsigned a) { return (0x10000UL - a) & 0xFFFFU; }
static inline unsigned bb_not(unsigned a) { return ~a & 0xFFFFU; }
static inline unsigned bb_lnot(unsigned a) { return a == 0; }
static inline unsigned bb_mul(unsigned a, unsigned b) { return (unsigned)(((unsigned long)a * b) & 0xFFFFUL); }
static inline unsigned bb_div(unsigned a, unsigned b) { return b ? a / b : 0; }
static inline unsigned bb_mod(unsigned a, unsigned b) { return b ? a % b : 0; }
static inline unsigned bb_add(unsigned a, unsigned b) { return (a + b) & 0xFFFFU; }
static inline unsigned bb_sub(unsigned a, unsigned b) { return (a + 0x10000UL - b) & 0xFFFFU; }
static inline unsigned bb_shl(unsigned a, unsigned b) { b &= 0x3F; return b < 16 ? (unsigned)(((unsigned long)a << b) & 0xFFFFUL) : 0; }
static inline unsigned bb_shr(unsigned a, unsigned b) { b &= 0x3F; return b < 16 ? a >> b : 0; }
static inline unsigned bb_lt(unsigned a, unsigned b) { return a < b; }
static inline unsigned bb_le(unsigned a, unsigned b) { return a <= b; }
static inline unsigned bb_gt(unsigned a, unsigned b) { return a > b; }
static inline unsigned bb_ge(unsigned a, unsigned b) { return a >= b; }
static inline unsigned bb_eq(unsigned a, unsigned b) { return a == b; }
static inline unsigned bb_ne(unsigned a, unsigned b) { return a != b; }
static inline unsigned bb_and(unsigned a, unsigned b) { return a & b; }
static inline unsigned bb_xor(unsigned a, unsigned b) { return a ^ b; }
static inline unsigned bb_or(unsigned a, unsigned b) { return a | b; }
static inline unsigned bb_land(unsigned a, unsigned b) { return a != 0 && b != 0; }
static inline unsigned bb_lor(unsigned a, unsigned b) { return a != 0 || b != 0; }

/* The formula's value as a sample (V1.5 Bytebeat.Sample). */
static inline short bytebeat(unsigned value, int gain) {
	short s = w16(((long)(value & 0xFF) - 128) * 256);
	return w16(((int32_t)s * (gain & 0xFF)) >> 7);
}

/* ---- after an instrument ------------------------------------------------ */

/* V1.5 loop generator: the last min(loopLength, loopOffset) samples of the loop
 * are crossfaded with the ones loopLength before them. */
static inline void loopgen(BYTE *smp, int length, int loopOffset, int loopLength) {
	int fd = loopLength < loopOffset ? loopLength : loopOffset, start, i;
	int32_t step, rise = 0, fall = 8388352;
	if (fd <= 0) return;
	start = loopOffset + loopLength - fd;
	step = 8388352 / fd;
	for (i = 0; i < fd; i++) {
		int a = start + i, b = a - loopLength;
		if (a >= 0 && a < length && b >= 0)
			smp[a] = (BYTE)sb8(((int32_t)smp[a] * (fall >> 8) + (int32_t)smp[b] * (rise >> 8)) * 2 >> 16);
		rise += step;
		fall -= step;
	}
}

/* V1.5 4-bit ADPCM (Adpcm.Decode): length 8-bit samples from (length+1)/2 bytes. */
static inline void adpcm_decode(const UBYTE *packed, int length, BYTE *out) {
	static const int steps[8] = { 57, 57, 57, 57, 77, 102, 128, 153 };
	int32_t value = 0, step = 127;
	int i;
	for (i = 0; i < length; i++) {
		int nib = (i & 1) == 0 ? packed[i >> 1] >> 4 : packed[i >> 1] & 0xF;
		int32_t d = ((2 * (nib & 7) + 1) * step) >> 3;
		value = (nib & 8) ? value - d : value + d;
		value = value < -32768 ? -32768 : value > 32767 ? 32767 : value;
		step = (step * steps[nib & 7]) >> 6;
		step = step < 127 ? 127 : step > 24576 ? 24576 : step;
		out[i] = (BYTE)sb8(value >> 8);
	}
}

#endif /* KLANG_SYNTHNODES_H */
`,Qu=`/*
 * synth.c -- renders every instrument of the patch, exactly like AmigaKlang V1.5
 * (funklang C export). The counterpart of synth() in AmigaKlang V1.00's
 * exe_creator/main-binary.c, with V1.5's whole-patch pass:
 *   - instruments render in order 0..numinstruments-1, each for exactly
 *     SmpLength samples, sample = (BYTE)(v1 >> 8);
 *   - the noise generator is seeded once per pass, the delay / comb write
 *     positions run on from instrument to instrument;
 *   - clone / chordgen read instruments rendered earlier (a later one reads
 *     silence, the instrument itself the samples written so far);
 *   - the loop generator runs after its instrument.
 *
 * synth(ModAdr, ImpAdr, progress):
 *   ModAdr   gen_length bytes (Iset.h); every instrument's 8-bit sample, one
 *            after the other (BaseAdr[k], SmpLength[k] after the call)
 *   ImpAdr   the imp_length bytes of Isamp.raw (unused when imp_length is 0)
 *   progress optional; receives the instrument being rendered
 */
#include "Iset.h"
#include "synthnodes.h"

int SmpLength[31];
int repeat_offset[31];
int repeat_length[31];
UBYTE samplename_flag[31];
const char *InstName[31];
int ImpLength[12];
UBYTE ImpAdpcm[12];
BYTE *BaseAdr[32];
const BYTE *BaseImpAdr[12];

static BYTE ImpPlay[imp_play_length + 1]; /* the decoded imports */

static void synth_imports(const UBYTE *src) {
	BYTE *slot[12], *dst = ImpPlay;
	long n = 0;
	UBYTE last = 0;
	int k, i;
	for (k = 0; k < 12; k++) { slot[k] = dst; BaseImpAdr[k] = dst; dst += ImpLength[k]; }
	for (k = 0; k < 12; k++) {       /* delta-coded, one running delta */
		if (ImpAdpcm[k]) continue;
		for (i = 0; i < ImpLength[k]; i++) {
			last = (UBYTE)((last + src[n++]) & 0xFF);
			slot[k][i] = (BYTE)sb8(last);
		}
	}
	for (k = 0; k < 12; k++) {       /* then the ADPCM data */
		if (!ImpAdpcm[k]) continue;
		adpcm_decode(src + n, ImpLength[k], slot[k]);
		n += (ImpLength[k] + 1) / 2;
	}
}

void synth(void *ModAdr, const void *ImpAdr, char *progress) {
	int instrument, smp, k;
	short v0, v1, v2, v3, v4;

	#include "Ilen.h"

	BaseAdr[0] = (BYTE *)ModAdr;
	for (k = 0; k < 31; k++) BaseAdr[k + 1] = BaseAdr[k] + SmpLength[k];
	if (gen_length > 0) memset(ModAdr, 0, (size_t)gen_length);
	synth_imports((const UBYTE *)ImpAdr);
	klang_seed_noise();

	for (instrument = 0; instrument < numinstruments; instrument++) {
		if (progress) *progress = (char)instrument;
		if (SmpLength[instrument] <= 0) continue;
		clr_buf();
		v0 = 0; v1 = 0; v2 = 0; v3 = 0; v4 = 0;
		for (smp = 0; smp < SmpLength[instrument]; smp++) {
			#include "Inst.h"
			BaseAdr[instrument][smp] = (BYTE)sb8(v1 >> 8);
		}
		if (samplename_flag[instrument] == 'l')
			loopgen(BaseAdr[instrument], SmpLength[instrument], repeat_offset[instrument], repeat_length[instrument]);
	}
	(void)v0; (void)v2; (void)v3; (void)v4;
}
`,ef=`/*
 * main.c -- funklang C export host renderer (portable C99).
 *
 *   cc -O2 -o render main.c
 *   ./render [-o DIR] [-i Isamp.raw]
 *
 * Renders the patch like AmigaKlang V1.5 and writes, per instrument,
 *   "AmigaKlang NN name.raw"  the 8-bit signed Amiga sample (every instrument with samples)
 *   "AmigaKlang NN name.wav"  V1.5's "Export all WAVs" file (instruments longer than 2 samples):
 *                             8-bit mono at 16574 Hz (C-3), the loop in a smpl chunk
 * NN is the instrument number in hex (01..1F).
 */
#include <stdio.h>
#include <stdlib.h>
#include "synth.c"

#define WAV_RATE 16574L      /* V1.5 Wav.ExportRate: Paula C-3 */
#define WAV_PERIOD_NS 60335L /* round(1e9 / WAV_RATE) */

static void put16(FILE *f, long v) { fputc((int)(v & 0xFF), f); fputc((int)((v >> 8) & 0xFF), f); }
static void put32(FILE *f, long v) { put16(f, v & 0xFFFF); put16(f, (v >> 16) & 0xFFFF); }
static void tag(FILE *f, const char *t) { fwrite(t, 1, 4, f); }

/* V1.5 Patch.NormalizeLoop: the loop start the WAV's smpl chunk gets. */
static long loop_start(long length, long offset) {
	long max = (length - 2 > 0 ? length - 2 : 0) & ~1L;
	long rounded = ((offset > 0 ? offset : 0) + 1) & ~1L;
	return rounded < max ? rounded : max;
}

/* V1.5 Wav.Write. */
static int write_wav(const char *path, const BYTE *smp, long length, long loop) {
	long padded = length + (length & 1), i, k;
	int has_loop = loop >= 0 && loop < length;
	long smpl = has_loop ? 60 : 0;
	FILE *f = fopen(path, "wb");
	if (!f) return 0;
	tag(f, "RIFF"); put32(f, 36 + padded + (has_loop ? 8 + smpl : 0));
	tag(f, "WAVE"); tag(f, "fmt "); put32(f, 16);
	put16(f, 1); put16(f, 1); put32(f, WAV_RATE); put32(f, WAV_RATE); put16(f, 1); put16(f, 8);
	tag(f, "data"); put32(f, length);
	for (i = 0; i < length; i++) fputc((smp[i] + 128) & 0xFF, f);
	if (length & 1) fputc(0, f);
	if (has_loop) {
		long fields[15] = { 0, 0, WAV_PERIOD_NS, 60, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0 };
		fields[11] = loop; fields[12] = length - 1;
		tag(f, "smpl"); put32(f, smpl);
		for (k = 0; k < 15; k++) put32(f, fields[k]);
	}
	return fclose(f) == 0;
}

static int write_raw(const char *path, const BYTE *smp, long length) {
	FILE *f = fopen(path, "wb");
	if (!f) return 0;
	if (length > 0 && fwrite(smp, 1, (size_t)length, f) != (size_t)length) { fclose(f); return 0; }
	return fclose(f) == 0;
}

/* "DIR/AmigaKlang NN name.ext", with V1.5's SafeFileName ("<>|:*?\\/ and controls -> _). */
static void file_name(char *out, size_t cap, const char *dir, int k, const char *ext) {
	char name[512];
	size_t i;
	snprintf(name, sizeof name, "%s", InstName[k] ? InstName[k] : "");
	for (i = 0; name[i]; i++) {
		unsigned char c = (unsigned char)name[i];
		if (c < 0x20 || strchr("\\"<>|:*?\\\\/", c)) name[i] = '_';
	}
	snprintf(out, cap, "%s/AmigaKlang %02X %s.%s", dir, k + 1, name, ext);
}

int main(int argc, char **argv) {
	const char *dir = ".", *isamp = "Isamp.raw";
	char path[1024];
	BYTE *mod;
	UBYTE *imp;
	int a, k, failed = 0;

	for (a = 1; a < argc; a++) {
		if (strcmp(argv[a], "-o") == 0 && a + 1 < argc) dir = argv[++a];
		else if (strcmp(argv[a], "-i") == 0 && a + 1 < argc) isamp = argv[++a];
		else { fprintf(stderr, "usage: %s [-o DIR] [-i Isamp.raw]\\n", argv[0]); return 2; }
	}
	mod = (BYTE *)calloc((size_t)gen_length + 1, 1);
	imp = (UBYTE *)calloc((size_t)imp_length + 1, 1);
	if (!mod || !imp) { fprintf(stderr, "out of memory\\n"); return 1; }
	if (imp_length > 0) {
		FILE *f = fopen(isamp, "rb");
		size_t got = f ? fread(imp, 1, (size_t)imp_length, f) : 0;
		if (f) fclose(f);
		if (got != (size_t)imp_length) {
			fprintf(stderr, "%s: need the %ld bytes of imported samples (use -i)\\n", isamp, (long)imp_length);
			return 1;
		}
	}

	synth(mod, imp, NULL);

	for (k = 0; k < numinstruments; k++) {
		long len = SmpLength[k];
		if (len <= 0) continue;
		file_name(path, sizeof path, dir, k, "raw");
		if (!write_raw(path, BaseAdr[k], len)) { perror(path); failed = 1; }
		if (len <= 2) continue;
		file_name(path, sizeof path, dir, k, "wav");
		if (!write_wav(path, BaseAdr[k], len,
			samplename_flag[k] == 'l' ? loop_start(len, repeat_offset[k]) : -1)) { perror(path); failed = 1; }
	}
	free(mod);
	free(imp);
	return failed;
}
`,tf=`# funklang C export: builds the host renderer (any C99 compiler).
render: main.c synth.c synthnodes.h Iset.h Ilen.h Inst.h
	$(CC) -O2 -o render main.c

clean:
	rm -f render
`,nf=`funklang C export -- AmigaKlang V1.5 instruments as portable C
==============================================================

This patch as C. Compiled with any C99 compiler, it renders every instrument
exactly like AmigaKlang V1.5 (sample for sample; funklang checks this by
compiling it natively against its bit-exact engine).

  make            (or: cc -O2 -o render main.c)
  ./render        writes "AmigaKlang NN name.raw" (8-bit signed) and .wav files

Files
  Inst.h        per instrument: if (instrument == k) { vN = op(args); }
  Ilen.h        sample lengths, loops, names, import lengths
  Iset.h        instrument count and memory sizes
  synthnodes.h  the synth functions (AmigaKlang V1.5 edition)
  synth.c       synth(ModAdr, ImpAdr, progress): renders all instruments
  main.c        host program: reads Isamp.raw, calls synth(), writes the files
  Isamp.raw     imported samples (only when the patch has some): V1.5's file,
                delta-coded imports then ADPCM data; synth() decodes it

To use the generators elsewhere (a demo, another platform), compile synth.c
and call synth() with gen_length bytes of memory: instrument k's sample is at
BaseAdr[k], SmpLength[k] bytes long. The layout is AmigaKlang V1.00's
exe_creator one (Iset.h / Ilen.h / Inst.h included by synth(), synthnodes.h
with the ops), so an Amiga gcc build can call synth() from a startup like
exe_creator's main-binary.c (a0 = sample memory, a2 = Isamp.raw).

Assumes int of 32 bits or more, two's complement and arithmetic >> of negative
values (every mainstream compiler). Memory: about 700 KB of static work buffers.

synthnodes.h is derived from AmigaKlang's by Jochen "Virgill" Feldkoetter;
the synthesis design is his. Generated by funklang (https://funklang.mkael.net).
`;class rf extends Error{}const Pn=31,sf=16,Bo=t=>t.toString(16).toUpperCase().padStart(2,"0");function qo(t){const e=[];for(let r=0;r<Math.min(sf,t.slots.length);r++){const n=t.slots[r];n.fn===0||n.fn===22||e.push({slot:n,j:r})}return e}function af(t){for(let e=0;e<Pn;e++){const r=t.instruments[e];if(!(!r||r.sampleLength<=0)){for(const{slot:n,j:a}of qo(r))if(n.fn===24)return`Instrument ${Bo(e+1)}, slot ${a+1}: the vocoder is not supported by funklang, so it has no C.`}}return null}function zo(t){let e=0;for(let r=0;r<Pn;r++)(t.instruments[r]?.sampleLength??0)>0&&(e=r+1);return e}function of(t){let e='"';for(const r of new TextEncoder().encode(t)){const n=String.fromCharCode(r);n==='"'||n==="\\"||n==="?"?e+=`\\${n}`:r>=32&&r<127?e+=n:e+=`\\${r.toString(8).padStart(3,"0")}`}return`${e}"`}const Uo=t=>(t??"").replace(/[\\?\u0000-\u001f\u007f]/g,"_"),lf=t=>`v${t>=0&&t<=4?t:0}`,_t=t=>t>=0&&t<=4?`v${t}`:"0",He=(t,e)=>t>0&&t<=4?`v${t}`:String(e),aa=t=>t>=0&&t<Pn?`BaseAdr[${t}], SmpLength[${t}]`:"0, 0",cf={Mul:"bb_mul",Div:"bb_div",Mod:"bb_mod",Add:"bb_add",Sub:"bb_sub",Shl:"bb_shl",Shr:"bb_shr",Lt:"bb_lt",Le:"bb_le",Gt:"bb_gt",Ge:"bb_ge",Eq:"bb_eq",Ne:"bb_ne",And:"bb_and",Xor:"bb_xor",Or:"bb_or",LogAnd:"bb_land",LogOr:"bb_lor"};function Ot(t){switch(t.op){case"Const":return String(t.value);case"T":return"t";case"Neg":return`bb_neg(${Ot(t.a)})`;case"Not":return`bb_not(${Ot(t.a)})`;case"LogNot":return`bb_lnot(${Ot(t.a)})`;case"Cond":return`(${Ot(t.a)} ? ${Ot(t.b)} : ${Ot(t.c)})`;default:return`${cf[t.op]}(${Ot(t.a)}, ${Ot(t.b)})`}}function df(t,e,r,n,a){const o=lf(n.outVar),l=He(n.gain,n.gainVal),d=h=>`${o} = ${h};`;switch(n.fn){case 1:return d(`vol(${_t(n.val1)}, ${l})`);case 2:return d(`osc_saw(${a}, ${He(n.freq,n.freqVal)}, ${l})`);case 3:return d(`osc_tri(${a}, ${He(n.freq,n.freqVal)}, ${l})`);case 4:return d(`osc_sine(${a}, ${He(n.freq,n.freqVal)}, ${l})`);case 5:return d(`osc_pulse(${a}, ${He(n.freq,n.freqVal)}, ${l}, ${He(n.width,n.widthVal)})`);case 6:return d(`osc_noise(smp, ${l})`);case 7:return d(`enva(smp, ${n.val1Value}, 0, ${l})`);case 8:return d(`envd(smp, ${n.val1Value}, ${n.val2Value}, ${l})`);case 9:return d(`add(${_t(n.val1)}, ${He(n.val2,n.val2Value)})`);case 10:return d(`mul(${_t(n.val1)}, ${He(n.val2,n.val2Value)})`);case 11:return d(`dly_cyc(${a}, ${_t(n.val1)}, ${He(n.freq,n.freqVal)}, ${l})`);case 12:return d(`cmb_flt_n(${a}, ${_t(n.val1)}, ${He(n.freq,n.freqVal)}, ${He(n.val2,n.val2Value)}, ${l})`);case 13:return d(`reverb(${a}, ${_t(n.val1)}, ${He(n.val2,n.val2Value)}, ${l})`);case 14:return d(`ctrl(${_t(n.val1)})`);case 15:return d(`sv_flt_n(${a}, ${_t(n.val1)}, ${He(n.freq,n.freqVal)}, ${He(n.val2,n.val2Value)}, ${n.gain})`);case 16:return d(`distortion(${_t(n.val1)}, ${l})`);case 17:return d(`clone(${a}, ${aa(n.gain)}, ${n.val2Value}, ${He(n.freq,n.freqVal)}, ${n.gainVal}, ${o})`);case 18:return d(`chordgen(smp, ${aa(n.gain)}, ${n.freq}, ${n.width}, ${n.val1}, ${He(n.val2,n.val2Value)})`);case 19:return d(`sh(${a}, ${_t(n.val1)}, ${l})`);case 20:return d(n.gain>=0&&n.gain<Oe?`imported_sample(smp, BaseImpAdr[${n.gain}], ImpLength[${n.gain}])`:"imported_sample(smp, 0, 0)");case 21:return d(`onepole_flt(${a}, ${_t(n.val1)}, ${He(n.freq,n.freqVal)}, ${n.gain})`);case 23:return d(`adsr(${po(n,a,r.sampleLength)})`);case 24:throw new rf(`Instrument ${Bo(e+1)}, slot ${a+1}: the vocoder is not supported by funklang, so it has no C.`);case 25:{const h=t.patterns[Qt(n.gainVal)];if(!h)return`${o} = 0; // samplemixer: no pattern`;const m=Za(h,e);return`{ static const int ev[] = { ${m.length===0?"0":m.map(v=>`${v.row}, ${v.track}, ${v.source}, ${v.step}, ${v.volume}`).join(", ")} }; ${o} = samplemixer(${a}, smp, ${Sr(h.speed)}, ${m.length}, ev, BaseAdr, SmpLength); }`}case 26:{const h=Tn(n.formula);if(!h.ok)return`${o} = 0; // bytebeat: the formula does not parse (silent, like V1.5)`;const m=n.gain>0?n.gain<=4?`v${n.gain}`:"0":String(n.gainVal),u=Ot(h.node);return/\bt\b/.test(u)?`{ unsigned t = (unsigned)smp & 0xFFFFu; ${o} = bytebeat(${u}, ${m}); }`:`${o} = bytebeat(${u}, ${m});`}default:return""}}function Ho(t){let e=`// Inst.h (funklang C export, AmigaKlang V1.5): included per sample in synth()
`;for(let r=0;r<Pn;r++){const n=t.instruments[r];if(!(!n||n.sampleLength<=0)){e+=`// ${Uo(n.name)}
if (instrument == ${r}) {
`;for(const{slot:a,j:o}of qo(n)){const l=df(t,r,n,a,o);l&&(e+=`${l}
`)}e+=`}
`}}return e}function uf(t){let e=`// Ilen.h (funklang C export, AmigaKlang V1.5): included at the start of synth()
`;const r=zo(t);for(let n=0;n<r;n++){const a=t.instruments[n],o=a.slots.some(l=>l.fn===22)?"l":" ";e+=`// ${Uo(a.name)}
`,e+=`SmpLength[${n}] = ${Math.max(0,a.sampleLength)};
`,e+=`repeat_offset[${n}] = ${a.loopOffset|0};
`,e+=`repeat_length[${n}] = ${a.loopLength|0};
`,e+=`samplename_flag[${n}] = '${o}';
`,e+=`InstName[${n}] = ${of(a.name??"")};

`}for(let n=0;n<Oe;n++)e+=`ImpLength[${n}] = ${t.importedSamples[n]?.data.length??0};
`,e+=`ImpAdpcm[${n}] = ${on(t,n)?1:0};
`;return e}function ff(t){let e=0;for(let n=0;n<Pn;n++)e+=Math.max(0,t.instruments[n]?.sampleLength??0);let r=0;for(let n=0;n<Oe;n++)r+=t.importedSamples[n]?.data.length??0;return`// Iset.h (funklang C export, AmigaKlang V1.5)
#define numinstruments ${zo(t)}
/* bytes of sample memory synth() fills (all instruments, one after the other) */
#define gen_length ${e}L
/* bytes of Isamp.raw (delta-coded imports, then ADPCM data; V1.5's file) */
#define imp_length ${Jt(t)}L
/* bytes of the decoded imports */
#define imp_play_length ${r}L
`}const Wt=t=>new TextEncoder().encode(t);function mf(t){const e=Ho(t),r=[{name:"README.txt",bytes:Wt(nf)},{name:"Makefile",bytes:Wt(tf)},{name:"main.c",bytes:Wt(ef)},{name:"synth.c",bytes:Wt(Qu)},{name:"synthnodes.h",bytes:Wt(Ju)},{name:"Iset.h",bytes:Wt(ff(t))},{name:"Ilen.h",bytes:Wt(uf(t))},{name:"Inst.h",bytes:Wt(e)}];return Jt(t)>0&&r.push({name:"Isamp.raw",bytes:Oo(t)}),r}function pf(t){return Do(mf(t))}function Gt(t,e,r){const n=new Blob([e],{type:r}),a=URL.createObjectURL(n),o=document.createElement("a");o.href=a,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),0)}function hf(t){const e=document.createElement("div");e.id="code-export-overlay",e.className="size-breakdown-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),t.appendChild(e);const r=()=>e.classList.add("hidden"),n=()=>!e.classList.contains("hidden");return e.addEventListener("click",o=>{o.target===e&&r()}),{open:(o,l=0)=>{const d=oc(o);let h="",m=d.length>0?`Error in instruments:
${d.join(`
`)}`:"";const u=Jt(o);if(!m&&u>Pt&&(m=`Sample block too big: ${u} bytes (max ${Pt}). Shorten, ADPCM or clear slots in SAMPLES.`),!m)try{h=Mn(o)}catch(P){m=P.message}const v=Jt(o);e.innerHTML=`
      <div class="size-breakdown-inner code-export-inner" role="document">
        <header><h2>EXPORT CODE</h2><button id="code-export-close" aria-label="Close">✕</button></header>
        <p class="size-breakdown-note">Generated entirely in the browser. The <strong>.bin</strong> is the byte-exact Amiga generation code (assembled by vasm); its size is exact. The <strong>.mod</strong> bakes every instrument's rendered sample into an empty ProTracker module so you can load them in a tracker.</p>
        <section>
          <div class="code-export-row">
            <span>exact .bin size: <strong id="code-export-size">computing…</strong></span>
            <span class="code-export-actions">
              <button id="dl-asm">⬇ .asm</button>
              <button id="dl-bin" disabled>⬇ .bin</button>
              <button id="dl-mod">⬇ .mod</button>
            </span>
          </div>
          <div class="code-export-row">
            <span>other aklang2asm 1.23 targets (asm text):</span>
            <span class="code-export-actions">
              <button id="dl-asm16">⬇ exemusic16.asm (UNZ 16-bit)</button>
              <button id="dl-asm-arm">⬇ arcmusic.asm (Archimedes)</button>
            </span>
          </div>
          <div class="code-export-row">
            <span>C (AmigaKlang V1.5): compiled with any C compiler it renders these exact samples</span>
            <span class="code-export-actions">
              <button id="dl-c-zip" title="Inst.h, Ilen.h, Iset.h, synthnodes.h, synth.c, a host main.c and Makefile (+ Isamp.raw)">⬇ C (.zip)</button>
              <button id="dl-inst-h" title="The per-instrument statements alone (upstream's exe_creator layout)">⬇ Inst.h</button>
            </span>
          </div>
          ${v>0?`<div class="code-export-row">
            <span>external samples (a2): <strong>${v} bytes</strong> — delta-coded imports, then ADPCM</span>
            <span class="code-export-actions"><button id="dl-isamp" title="The imported-sample data AK_Generate reads through a2 (AmigaKlang V1.5's Isamp.raw)">⬇ Isamp.raw</button></span>
          </div>`:""}
        </section>
        ${Xu(o,l)}
        <section>
          <h3>m68k assembly (AK_Generate)</h3>
          <pre class="code-export-pre" id="code-export-asm"></pre>
        </section>
      </div>`,e.querySelector("#code-export-asm").textContent=m||h,e.querySelector("#code-export-close").addEventListener("click",r);const y=e.querySelector("#dl-asm");m?y.disabled=!0:y.addEventListener("click",()=>Gt("exemusic.asm",h,"text/plain"));const A=(P,W,ae,fe)=>{const B=e.querySelector(P);let X="",F=m;if(!F)try{X=fe(o)}catch(K){F=K.message}if(F){B.disabled=!0,B.title=F;return}B.title=ae,B.addEventListener("click",()=>Gt(W,X,"text/plain"))};A("#dl-asm16","exemusic16.asm","aklang2asm -unz: 16-bit samples, one routine per instrument (Platon42's UNZ player)",kd),A("#dl-asm-arm","arcmusic.asm","aklang2asm -arm: ARM code for the Acorn Archimedes (vasm), 8-bit samples",P=>Ed(P));const E=af(o),S=e.querySelector("#dl-c-zip"),I=e.querySelector("#dl-inst-h");if(E)for(const P of[S,I])P.disabled=!0,P.title=E;else S.addEventListener("click",()=>Gt("exemusic-c.zip",pf(o),"application/zip")),I.addEventListener("click",()=>Gt("Inst.h",Ho(o),"text/plain"));e.querySelector("#dl-mod").addEventListener("click",()=>Gt("exemusic.mod",Su(o),"application/octet-stream")),Zu(e,o,l);const $=e.querySelector("#dl-isamp");$&&u>Pt?($.disabled=!0,$.title=m):$?.addEventListener("click",()=>Gt("Isamp.raw",Oo(o),"application/octet-stream")),e.classList.remove("hidden");const C=e.querySelector("#code-export-size"),M=e.querySelector("#dl-bin");if(m){C.textContent=u>Pt?"not available (sample block too big)":"not available (fix the red instruments)";return}xu(o,{format:"bin"}).then(P=>{n()&&(P.ok?(C.textContent=`${Rt(P.size)} (${P.size} bytes)`,M.disabled=!1,M.addEventListener("click",()=>Gt("exemusic.bin",P.bytes,"application/octet-stream"))):C.textContent=`assembly failed (${P.error??"?"})`)})},close:r,isOpen:n}}const os=800,Gn=140,Xn=12,gf=24,ws=16,vf=120;function Go(t,e,r){let n=Math.round(t),a=Math.round(e);return n<0&&(a-=n,n=0),a>r&&(n-=a-r,a=r),n<0&&(n=0),{start:n,end:a}}function wf(t,e,r,n,a,o){const l=t.end-t.start,d=t.start+r*l,h=Math.max(ws,e),m=Math.max(ws,Math.min(h,Math.round(l*Math.exp(a/o)))),u=d-r*m,v=n*m;return Go(u-v,u-v+m,e)}function Xo(t,e={}){const r=document.createElement("canvas");r.width=os,r.height=Gn,r.style.width="100%",r.style.height=`${Gn}px`;const n=document.createElement("div");n.className="wave-viewer-meta",n.textContent="(no sample)",t.innerHTML="",t.appendChild(r),t.appendChild(n);let a=null,o=0,l=0,d=!0,h=null;const m=!!e.trim;let u=null,v=0,y=0;const A=()=>a?.length??0,E=()=>{if(!a||a.length===0){fr(r,null,{width:os,height:Gn}),n.textContent="(no sample)";return}const x=fr(r,a,{width:os,height:Gn,start:v,end:y,loopRegion:m?u?{start:u.start,end:u.end}:void 0:d&&l>0?{start:o,end:o+l}:void 0}),T=h??a.length;n.textContent=`len ${T} · view ${v}–${y}`+(x?` · min ${x.min} max ${x.max}`:"")+(!m&&d&&l>0?` · loop ${o}+${l}`:"")+(m&&u?` · trim ${u.start}–${u.end} (${u.end-u.start})`:"")},S=x=>{const T=r.getBoundingClientRect(),D=(x-T.left)/T.width;return v+Math.round(D*(y-v))},I=x=>{const T=r.getBoundingClientRect();return(x-v)/Math.max(1,y-v)*T.width},$=(x,T)=>{if(!u)return null;const D=r.getBoundingClientRect(),J=x-D.left,ne=Math.abs(J-I(u.start)),de=Math.abs(J-I(u.end));return ne>T&&de>T?null:ne<=de?"start":"end"},C=x=>{if(!u)return!1;const T=x-r.getBoundingClientRect().left;return T>I(u.start)&&T<I(u.end)},M=(x,T)=>{const D=$(x,T);return D?D==="start"?"trim-start":"trim-end":C(x)?"trim-move":null},P=(x,T)=>{const D=x.startLoopOfs,J=x.startLoopLen;if(x.kind==="trim-move"){const Me=J-D,ue=Math.max(0,Math.min(A()-Me,Math.round(D+T))),ke=e.trim.onChange(ue,ue+Me,"move");ke&&(u=ke,E());return}const ne=x.kind==="trim-start"?"start":"end",de=ne==="start"?Math.round(D+T):D,Le=ne==="end"?Math.round(J+T):J,Ae=e.trim.onChange(de,Le,ne);Ae&&(u=Ae,E())};r.addEventListener("wheel",x=>{if(!a)return;x.preventDefault();const T=S(x.clientX),D=x.deltaY<0?.85:1.18,J=y-v,ne=Math.max(ws,Math.min(A(),Math.round(J*D))),de=(T-v)/Math.max(1,J),Le=T-de*ne,Ae=Go(Le,Le+ne,A());v=Ae.start,y=Ae.end,E()},{passive:!1});let W=null;r.addEventListener("mousemove",x=>{if(!W){if(!a){r.style.cursor="";return}if(m){r.style.cursor=$(x.clientX,Xn)?"ew-resize":C(x.clientX)?"grab":"";return}if(d&&l>0){const T=I(o),D=r.getBoundingClientRect(),J=x.clientX-D.left;r.style.cursor=Math.abs(J-T)<=Xn?"ew-resize":""}else r.style.cursor=""}}),r.addEventListener("mousedown",x=>{if(!a)return;x.preventDefault();const T=m?M(x.clientX,Xn):null;if(T&&u){T==="trim-move"&&(r.style.cursor="grabbing"),W={kind:T,startX:x.clientX,startStart:v,startEnd:y,startLoopOfs:u.start,startLoopLen:u.end};return}if(d&&l>0){const D=I(o),J=r.getBoundingClientRect(),ne=x.clientX-J.left;if(Math.abs(ne-D)<=Xn){W={kind:"loop-start",startX:x.clientX,startStart:v,startEnd:y,startLoopOfs:o,startLoopLen:l};return}}W={kind:"pan",startX:x.clientX,startStart:v,startEnd:y,startLoopOfs:o,startLoopLen:l}});const ae=x=>{if(!W||!a)return;const T=r.getBoundingClientRect(),D=W.startEnd-W.startStart,J=(x.clientX-W.startX)/T.width*D;if(W.kind==="trim-start"||W.kind==="trim-end"||W.kind==="trim-move")P(W,J);else if(W.kind==="pan"){let ne=Math.round(W.startStart-J),de=ne+D;ne<0&&(de-=ne,ne=0),de>A()&&(ne-=de-A(),de=A()),ne<0&&(ne=0),v=ne,y=de,E()}else if(W.kind==="loop-start"){const ne=Math.round(W.startLoopOfs+J),de=W.startLoopOfs+W.startLoopLen,Le=Math.max(0,Math.min(de-2,ne));o=Le,l=de-Le,E(),e.onLoopChange&&e.onLoopChange(o,l)}},fe=()=>{W?.kind==="loop-start"&&e.onLoopCommit&&e.onLoopCommit(),(W?.kind==="trim-start"||W?.kind==="trim-end"||W?.kind==="trim-move")&&e.trim?.onCommit&&e.trim.onCommit(),W?.kind==="trim-move"&&(r.style.cursor="grab"),W=null};document.addEventListener("mousemove",ae),document.addEventListener("mouseup",fe);let B=null;const X=x=>({x:(x[0].clientX+x[1].clientX)/2,y:(x[0].clientY+x[1].clientY)/2});let F=null;r.addEventListener("touchstart",x=>{if(m&&a&&u&&x.touches.length===1){const ne=x.touches[0],de=M(ne.clientX,gf);if(de){x.preventDefault(),F={kind:de,startX:ne.clientX,startStart:v,startEnd:y,startLoopOfs:u.start,startLoopLen:u.end};return}}if(F=null,!a||x.touches.length!==2)return;x.preventDefault();const T=r.getBoundingClientRect(),D=X(x.touches),J=Math.max(0,Math.min(1,(D.x-T.left)/Math.max(1,T.width)));B={startView:{start:v,end:y},focusFrac:J,startCx:D.x,startCy:D.y}},{passive:!1}),r.addEventListener("touchmove",x=>{if(F&&a&&x.touches.length===1){x.preventDefault();const Le=r.getBoundingClientRect(),Ae=F.startEnd-F.startStart;P(F,(x.touches[0].clientX-F.startX)/Le.width*Ae);return}if(!B||!a||x.touches.length!==2)return;x.preventDefault();const T=r.getBoundingClientRect(),D=X(x.touches),J=(D.x-B.startCx)/Math.max(1,T.width),ne=D.y-B.startCy,de=wf(B.startView,A(),B.focusFrac,J,ne,vf);v=de.start,y=de.end,E()},{passive:!1});const K=x=>{x.touches.length<2&&(B=null),x.touches.length===0&&(F&&e.trim?.onCommit&&e.trim.onCommit(),F=null)};return r.addEventListener("touchend",K),r.addEventListener("touchcancel",K),{setSample(x,T){const D=a==null;a=x,T?(o=T.loopOffset,l=T.loopLength,d=T.showLoop!==!1,h=T.instrumentLength??null):h=null,x&&(D||y<=v||y>x.length)&&(v=0,y=x.length),x||(v=0,y=0),E()},setTrim(x){u=x?{start:x.start,end:x.end}:null,E()},destroy(){document.removeEventListener("mousemove",ae),document.removeEventListener("mouseup",fe),t.innerHTML=""}}}const jo=[{name:"C-",period:856},{name:"C#",period:808},{name:"D-",period:762},{name:"D#",period:720},{name:"E-",period:678},{name:"F-",period:640},{name:"F#",period:604},{name:"G-",period:570},{name:"G#",period:538},{name:"A-",period:508},{name:"A#",period:480},{name:"B-",period:453}],bf=70937892e-1;function oa(t){return Math.round(bf/t*2)}function yf(){const t=[];for(let e=1;e<=3;e++)for(const r of jo)t.push(`${r.name}${e}`);return t}const Ts=yf(),Os="C-3";function bs(t){const e=t.slice(0,2),r=t.slice(2),n=parseInt(r,10),a=jo.find(l=>l.name===e);if(!a||!Number.isFinite(n))return oa(856);const o=oa(a.period);return n===1?Math.round(o/4):n===2?Math.round(o/2):o}function Yo(t){return Ts.map(e=>`<option value="${e}"${e===t?" selected":""}>${e}</option>`).join("")}function _f(t){const e=document.createElement("select");return e.className="note-select",t.id&&(e.id=t.id),t.title&&(e.title=t.title),e.innerHTML=Yo(t.value&&Ts.includes(t.value)?t.value:Os),e.addEventListener("change",()=>t.onChange(e.value)),Kt(e),e}function Af(t,e){return Number.isFinite(t)?Math.trunc(t/e):0}function Ef(t,e,r,n,a){const o=t+e*r;return Math.max(n,Math.min(a,o))}function kf(t,e){return Number.isFinite(t)?Math.trunc(t/e):0}const Sf=22,xf=48,Lf=8,Rf=[1,10,100];function Zo(t,e){const{params:r}=e;if(!r[e.activeIndex])return{close:()=>{},value:()=>0,index:()=>-1};let n=e.activeIndex,a=r[n],o=-1,l=null,d=null;const h=new Map,m=F=>h.has(F)?h.get(F):r[F].value,u=document.createElement("div");u.id="touch-tuner-overlay",u.className="touch-tuner-overlay",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.innerHTML=`
    <div class="tt-panel">
      <div class="tt-head">
        <span class="tt-title">${e.title}</span>
        <button class="tt-close" id="touch-tuner-close" aria-label="Done">Done</button>
      </div>
      <div class="tt-wave" data-tt-wave><canvas data-tt-wave-cv width="420" height="84"></canvas></div>
      <div class="tt-phase" data-tt-phase></div>
      <div class="tt-active-value" data-tt-value></div>
      <div class="tt-slider" data-tt-slider></div>
      <div class="tt-rollers" data-tt-rollers></div>
    </div>`,t.appendChild(u);const v=F=>u.querySelector(F),y=v("[data-tt-value]"),A=v("[data-tt-phase]"),E=v("[data-tt-slider]"),S=v("[data-tt-rollers]"),I=v("[data-tt-wave-cv]"),$=()=>{e.wave&&fr(I,e.wave(a),{width:I.width,height:I.height})},C=(F,K)=>{const x=Math.max(a.min,Math.min(a.max,F));x!==m(n)&&(h.set(n,x),y.textContent=sn(x),d&&(d.textContent=sn(x)),e.apply(a,x),!K&&l&&l.setValue(x),$())},M=F=>{const K=r.length;n=(F%K+K)%K,a=r[n];const x=m(n);A.innerHTML="",d=null;for(let T=0;T<K;T++){if(r[T].slotIdx!==a.slotIdx)continue;const D=document.createElement("div");D.className="tt-prow"+(T===n?" active":""),D.dataset.idx=String(T),D.innerHTML=`<span class="tt-prow-name">${r[T].label}</span>
        <span class="tt-prow-val">${sn(m(T))}</span>`,A.appendChild(D),T===n&&(d=D.querySelector(".tt-prow-val"))}y.textContent=sn(x),E.innerHTML="",l=ln({label:"",value:x,min:a.min,max:a.max,step:a.step,scale:a.scale,onChange:T=>C(T,!0)}),l.el.classList.add("tt-knob"),l.el.addEventListener("pointerup",()=>e.sealUndo()),l.el.addEventListener("pointercancel",()=>e.sealUndo()),E.appendChild(l.el),S.innerHTML="";for(const T of Rf)S.appendChild(If(T,()=>m(n),D=>C(D,!1),{min:a.min,max:a.max},e.sealUndo));$(),a.slotIdx!==o&&(o=a.slotIdx,e.onActiveChange?.(a.slotIdx))};let P=-1,W=0;A.addEventListener("pointerdown",F=>{P=F.pointerId,W=F.clientY;try{A.setPointerCapture(F.pointerId)}catch{}});const ae=F=>{if(F.pointerId!==P)return;P=-1;const K=W-F.clientY,x=kf(K,xf);if(x!==0){M(n+x);return}if(Math.abs(K)<=Lf){const D=F.target.closest(".tt-prow")?.dataset.idx;D!=null&&M(parseInt(D,10))}};A.addEventListener("pointerup",ae),A.addEventListener("pointercancel",ae);let fe=!1;const B=()=>{fe||(fe=!0,document.removeEventListener("keydown",X,!0),u.remove(),e.onClose?.())},X=F=>{F.key==="Escape"&&(F.preventDefault(),B())};return document.addEventListener("keydown",X,!0),u.addEventListener("pointerdown",F=>{F.target===u&&B()}),v("#touch-tuner-close").addEventListener("click",B),M(n),{close:B,value:()=>m(n),index:()=>n}}function If(t,e,r,n,a){const o=document.createElement("div");o.className="tt-roller",o.dataset.step=String(t),o.innerHTML=`<span class="tt-roller-up">▲</span>
    <span class="tt-roller-mag">±${t}</span>
    <span class="tt-roller-dn">▼</span>`;let l=!1,d=-1,h=0,m=0;o.addEventListener("pointerdown",v=>{l=!0,d=v.pointerId,h=v.clientY,m=e();try{o.setPointerCapture(v.pointerId)}catch{}v.preventDefault(),o.classList.add("active")}),o.addEventListener("pointermove",v=>{if(!l||v.pointerId!==d)return;const y=Af(h-v.clientY,Sf);r(Ef(m,y,t,n.min,n.max))});const u=v=>{v.pointerId===d&&(l=!1,d=-1,o.classList.remove("active"),a())};return o.addEventListener("pointerup",u),o.addEventListener("pointercancel",u),o}const It=Ls,Qn=2e3,gr=t=>Math.max(It,Math.round(t)),Mt=(t,e)=>String.fromCharCode(t[e],t[e+1],t[e+2],t[e+3]),ys=t=>t.length>=12&&Mt(t,0)==="RIFF"&&Mt(t,8)==="WAVE";function Nf(t){if(!ys(t))return null;const e=new DataView(t.buffer,t.byteOffset,t.byteLength);let r=0,n=0,a=0,o=0,l=0,d=null,h=12;for(;t.length-h>=8;){const $=Mt(t,h);let C=e.getUint32(h+4,!0);const M=h+8;C=Math.min(C,t.length-M),$==="fmt "&&C>=16?(r=e.getUint16(M,!0),n=e.getUint16(M+2,!0),a=e.getInt32(M+4,!0),l=e.getUint16(M+12,!0),o=e.getUint16(M+14,!0),r===65534&&C>=40&&(r=e.getUint16(M+24,!0))):$==="data"&&(d=t.subarray(M,M+C)),h=M+C+(C&1)}if(r===0||d===null)return null;const m=r===3;if(r!==1&&!m)return null;const u=m?o===32||o===64:o===8||o===16||o===24||o===32;if(n<1||!u||a<=0)return null;const v=o/8,y=Math.max(l,n*v),A=Math.floor(d.length/y),E=new DataView(d.buffer,d.byteOffset,d.byteLength),S=$=>{if(m)return o===32?E.getFloat32($,!0):E.getFloat64($,!0);switch(o){case 8:return(d[$]-128)/128;case 16:return E.getInt16($,!0)/32768;case 24:return((d[$]<<8|d[$+1]<<16|d[$+2]<<24)>>8)/8388608;default:return E.getInt32($,!0)/2147483648}},I=[];for(let $=0;$<n;$++){const C=new Float64Array(A);for(let M=0;M<A;M++)C[M]=S(M*y+$*v);I.push(C)}return{rate:a,channels:I}}function ia(t){const e=new Float64Array(t.length);for(let r=0;r<t.length;r++)e[r]=(t[r]<<24>>24)/128;return{rate:It,channels:[e]}}function $f(t){if(t.length>=22&&Mt(t,0)==="fLaC")return t[18]<<12|t[19]<<4|t[20]>>4||void 0;if(t.length>=40&&Mt(t,0)==="OggS"){for(let r=0;r+16<Math.min(t.length,512);r++){if(t[r]===1&&Mt(t,r+1)==="vorb"&&t[r+5]===105&&t[r+6]===115){const n=t[r+12]|t[r+13]<<8|t[r+14]<<16|t[r+15]<<24;return n>0?n:void 0}if(Mt(t,r)==="Opus"&&Mt(t,r+4)==="Head")return 48e3}return}let e=0;t.length>=10&&Mt(t,0).startsWith("ID3")&&(e=10+((t[6]&127)<<21|(t[7]&127)<<14|(t[8]&127)<<7|t[9]&127));for(let r=e;r+3<Math.min(t.length,e+4096);r++){if(t[r]!==255||(t[r+1]&224)!==224)continue;const n=t[r+1]>>3&3,a=t[r+1]>>1&3,o=t[r+2]>>2&3;if(n===1||a===0||o===3)continue;const l=[44100,48e3,32e3][o];return n===3?l:n===2?l/2:l/4}}const Cf=t=>async e=>{const r=globalThis,n=r.OfflineAudioContext??r.webkitOfflineAudioContext;if(!n)throw new Error("this browser cannot decode audio");const a=t&&t>=3e3&&t<=384e3?t:48e3;return new n(1,1,a).decodeAudioData(e)},Tf=t=>new Error(`Could not decode this file as audio, and it is too big for a RAW sample (${t} bytes, max. ${sr}).`);async function Of(t,e,r){if(/\.raw$/i.test(t))return ia(e);if(ys(e)){const a=Nf(e);if(a)return a}const n=r??Cf($f(e));try{const a=e.slice().buffer,o=await n(a),l=[];for(let d=0;d<o.numberOfChannels;d++)l.push(Float64Array.from(o.getChannelData(d)));return{rate:o.sampleRate,channels:l}}catch{if(ys(e))throw new Error(`${t}: this WAV format is not supported (PCM or float, like AmigaKlang V1.5) and the browser could not decode it.`);if(e.length<=sr)return ia(e);throw Tf(e.length)}}function Mf(t,e){const r=t.channels;if(r.length===0)return new Float64Array(0);if(e==="left"||r.length===1)return r[0];if(e==="right")return r[1];const n=r[0].length,a=new Float64Array(n);for(let o=0;o<n;o++){let l=0;for(const d of r)l+=d[o];a[o]=l/r.length}return a}const Pf=16,is=512;function Df(t,e,r){if(e===r||t.length===0)return Float64Array.from(t);const n=Math.floor(t.length*r/e),a=new Float64Array(n),o=e/r,l=.5*.9*Math.min(1,r/e),d=Pf/(2*l),h=Math.ceil(d*is)+2,m=new Float64Array(h);for(let v=0;v<h;v++){const y=v/is;if(y>=d)break;const A=2*Math.PI*l*y,E=y===0?1:Math.sin(A)/A,S=.42+.5*Math.cos(Math.PI*y/d)+.08*Math.cos(2*Math.PI*y/d);m[v]=E*S}const u=t.length;for(let v=0;v<n;v++){const y=v*o,A=Math.max(0,Math.ceil(y-d)),E=Math.min(u-1,Math.floor(y+d));let S=0,I=0;for(let $=A;$<=E;$++){const C=Math.abs($-y)*is,M=C|0,P=C-M,W=m[M]+(m[M+1]-m[M])*P;S+=t[$]*W,I+=W}a[v]=I!==0?S/I:0}return a}function Vf(t){const e=t*128,r=e<0?-Math.floor(-e+.5):Math.floor(e+.5);return r<-128?-128:r>127?127:r}function Wf(t,e,r){const n=Df(Mf(t,e),t.rate,r),a=new Int8Array(n.length);for(let o=0;o<n.length;o++)a[o]=Vf(n[o]);return a}function Ff(t,e){let r=Math.min(t,e);return r-=r&1,r<2?null:{start:0,end:r}}function vr(t,e,r,n,a){const o=Math.min(r,n-(n&1));if(o<2)return null;const l=(m,u,v)=>Math.min(v,Math.max(u,Math.round(m)));let d=l(t,0,r),h=l(e,0,r);return a==="start"?(h=Math.max(h,2),d=l(d,Math.max(0,h-o),h-2),h-d&1&&(d+=1)):(d=Math.min(d,r-2),h=l(h,d+2,Math.min(r,d+o)),h-d&1&&(h-=1)),{start:d,end:h}}const Kf=6,_s=new WeakMap,Bf=(t,e)=>`${t}@${e}`;function Ms(t,e,r){let n=_s.get(t);n||(n=new Map,_s.set(t,n));const a=Bf(e,r);let o=n.get(a);if(o)return n.delete(a),n.set(a,o),o;for(o=Wf(t,e,r),n.set(a,o);n.size>Kf;)n.delete(n.keys().next().value);return o}function qf(t,e,r){const n=Math.min(It,gr(e.rate)),a=Ms(e,"mix",n),o=Ff(a.length,r);return o?{source:{fileName:t,audio:e,channel:"mix",rate:n},full:a,trim:o}:null}function Jo(t){return{source:null,full:t,trim:{start:0,end:t.length}}}const jn=t=>t.full.slice(t.trim.start,t.trim.end),la=(t,e)=>({...t,trim:e}),Qo=t=>{if(!t.source)throw new Error("no original audio for this slot");return t.source};function zf(t,e,r){const n=Qo(t),a=Ms(n.audio,e,n.rate),o=vr(t.trim.start,t.trim.end,a.length,r,"both")??t.trim;return{source:{...n,channel:e},full:a,trim:o}}function Uf(t,e,r){const n=Qo(t),a=Math.min(gr(n.audio.rate),Math.max(Qn,Math.round(e))),o=Ms(n.audio,n.channel,a),l=t.full.length>0?o.length/t.full.length:1,d=vr(Math.round(t.trim.start*l),Math.round(t.trim.end*l),o.length,r,"both")??{start:0,end:Math.min(o.length,2)};return{source:{...n,rate:a},full:o,trim:d}}function ca(t,e,r){if(r<0||r+e.length>t.length)return!1;for(let n=0;n<e.length;n++)if(t[r+n]!==e[n])return!1;return!0}function da(t,e,r){if(e.length===0||e.length>t.length)return-1;if(ca(t,e,r))return r;const n=e[0];for(let a=0;a+e.length<=t.length;a++)if(t[a]===n&&ca(t,e,a))return a;return-1}function Hf(t,e){const r=da(t.full,e,t.trim.start);if(r>=0)return r===t.trim.start&&e.length===t.trim.end-t.trim.start?t:{...t,trim:{start:r,end:r+e.length}};if(!t.source)return null;const n=_s.get(t.source.audio);if(!n)return null;for(const[a,o]of[...n.entries()].reverse()){const l=da(o,e,0);if(l<0)continue;const[d,h]=a.split("@");return{source:{...t.source,channel:d,rate:Number(h)},full:o,trim:{start:l,end:l+e.length}}}return null}const ua=4;class Gf{slots=Array.from({length:Oe},()=>[]);current(e){return this.slots[e]?.[0]??null}remember(e,r){const n=this.slots[e];n[0]&&n[0].source===r.source&&n[0].full===r.full||n[0]&&n[0].source&&n[0].source.audio===r.source?.audio?n[0]=r:n.unshift(r),n.length=Math.min(n.length,ua)}reconcile(e,r){if(r.length===0)return null;const n=this.slots[e];for(let o=0;o<n.length;o++){const l=Hf(n[o],r);if(l)return n.splice(o,1),n.unshift(l),l}const a=Jo(r);return n.unshift(a),n.length=Math.min(n.length,ua),a}swap(e,r){const n=this.slots[e];this.slots[e]=this.slots[r],this.slots[r]=n}clear(e){this.slots[e]=[]}}const Xf=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ls=t=>{const e=new Int16Array(t.length);for(let r=0;r<t.length;r++)e[r]=t[r]<<8;return e},cs="load the original audio to change";function jf(){return`
    <div class="size-breakdown-inner samples-inner" role="document">
      <header><h2>SAMPLES</h2><button id="smp-close" aria-label="Close">✕</button></header>
      <section>
        <div id="smp-list" class="smp-list">
          <table class="smp-table">
            <thead><tr><th></th><th>#</th><th>name</th><th class="num">length</th><th>ADPCM</th><th class="num">bytes</th><th></th></tr></thead>
            <tbody id="smp-rows"></tbody>
          </table>
        </div>
        <div class="smp-budget-row">import budget: <strong id="smp-budget"></strong> <span class="size-dim">bytes (ADPCM counts half)</span></div>
        <div id="smp-over-msg" class="smp-error hidden" role="alert"></div>
      </section>
      <section class="smp-editor">
        <div class="smp-load-row">
          <label class="smp-load-btn" title="WAV, MP3, OGG, FLAC, M4A … (anything this browser can decode) or RAW (8-bit signed). Written to the slot at once">
            LOAD…<input id="smp-file" type="file" accept="audio/*,.wav,.raw,.mp3,.ogg,.oga,.flac,.m4a,.aac,.aif,.aiff,.opus,.webm">
          </label>
          <span>slot <strong id="smp-target">1</strong></span>
          <span id="smp-source" class="size-dim"></span>
        </div>
        <div id="smp-error" class="smp-error" role="alert"></div>
        <div class="smp-controls">
          <span class="smp-group smp-channel" title="Which channel of a multi-channel file to import">channel
            <label><input type="radio" name="smp-channel" value="mix" checked> mixed</label>
            <label><input type="radio" name="smp-channel" value="left"> left</label>
            <label><input type="radio" name="smp-channel" value="right"> right</label>
            <span id="smp-mono" class="size-dim hidden" title="The file has one channel">mono</span>
          </span>
          <span class="smp-group">name <input id="smp-name" type="text" maxlength="40" spellcheck="false"></span>
        </div>
        <div class="smp-controls smp-knobs smp-rate-row">
          <span id="smp-rate" class="smp-knob-host" title="The rate the sample is stored at (Hz). 16574 = its original pitch at C-3; lower = fewer bytes"></span>
        </div>
        <div id="smp-wave" class="smp-wave"></div>
        <div class="smp-controls smp-knobs">
          <span id="smp-start" class="smp-knob-host"></span>
          <span id="smp-end" class="smp-knob-host"></span>
          <button id="smp-trim" type="button" class="hidden" title="Cut the slot to the selection">✂ TRIM</button>
        </div>
        <div class="smp-controls">
          <span id="smp-len"></span>
          <span id="smp-max" class="size-dim"></span>
        </div>
        <div class="smp-controls">
          <button id="smp-play" type="button" class="smp-play" title="Play the slot as the Amiga will, at the note beside it (Space)">▶ play</button>
          <label class="smp-group" title="The note the preview plays at">note <span id="smp-note-host"></span></label>
        </div>
      </section>
    </div>`}function Yf(t,e){const{model:r}=e,n=()=>e.sealUndo?.(),a=document.createElement("div");a.id="samples-overlay",a.className="size-breakdown-overlay hidden",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.innerHTML=jf(),t.appendChild(a);const o=R=>a.querySelector(`#${R}`),l=o("smp-rows"),d=o("smp-list"),h=o("smp-budget"),m=o("smp-over-msg"),u=o("smp-file"),v=o("smp-target"),y=o("smp-source"),A=o("smp-error"),E=a.querySelector(".smp-channel"),S=o("smp-mono"),I=o("smp-rate"),$=o("smp-start"),C=o("smp-end"),M=o("smp-len"),P=o("smp-max"),W=o("smp-name"),ae=o("smp-play"),fe=o("smp-trim"),B=a.querySelector(".smp-rate-row"),X=[...a.querySelectorAll('input[name="smp-channel"]')],F=new Gf;let K=null,x=null,T=Os,D=!1;const J=R=>r.patch.importedSamples[R],ne=()=>{const R=r.patch.importedSamples.findIndex(w=>w.data.length===0);return R<0?0:R},de=()=>K??ne(),Le=sr-(sr&1),Ae=R=>Le,Me=R=>{A.textContent=R},ue=()=>{const R=r.patch;let w="";for(let N=0;N<Oe;N++){const O=R.importedSamples[N],G=O.data.length>0;w+=`<tr data-slot="${N}" class="${N===K?"smp-selected":""}">
        <td class="smp-drag" title="Drag to another slot to move (swaps with a full slot)" aria-label="Move slot ${N+1}">${G?"⠿":""}</td>
        <td>${N+1}</td>
        <td class="smp-name">${G?Xf(O.name):'<span class="size-dim">(empty)</span>'}</td>
        <td class="num">${G?O.data.length:""}</td>
        <td><input type="checkbox" class="smp-row-adpcm" aria-label="ADPCM slot ${N+1}"${O.adpcm?" checked":""}${G?"":" disabled"}></td>
        <td class="num">${G?$a(R,N):""}</td>
        <td class="smp-row-actions">${G?`<button type="button" class="smp-row-play" aria-label="Play slot ${N+1}">▶</button><button type="button" class="smp-row-clear" aria-label="Clear slot ${N+1}" title="Clear this slot">✕</button>`:""}</td>
      </tr>`}l.innerHTML=w;const p=Jt(R);h.textContent=`${p} / ${Pt}`,h.classList.toggle("smp-over",p>Pt),m.classList.toggle("hidden",p<=Pt),m.textContent=p>Pt?`Sample block too big: ${p} bytes (max ${Pt}). EXPORT refuses the code until you shorten, ADPCM or clear slots.`:"",v.textContent=String(de()+1)},ke=R=>{const w=l.querySelector(`tr[data-slot="${R}"]`),p=a.querySelector("#smp-list");if(!w||!p)return;const N=p.getBoundingClientRect(),O=p.querySelector("thead")?.getBoundingClientRect().height??0,G=w.getBoundingClientRect();G.top<N.top+O?p.scrollTop-=N.top+O-G.top:G.bottom>N.bottom&&(p.scrollTop+=G.bottom-N.bottom)},U=Xo(o("smp-wave"),{trim:{onChange:(R,w,p)=>{if(!x||K===null)return null;const N=vr(R,w,x.full.length,Ae(),p==="move"?"both":p);return N&&tt(N),N},onCommit:n}}),se=o("smp-wave").querySelector(".wave-viewer-meta");se&&(se.className="smp-wave-meta");const $e=(R,w,p,N,O,G,ie,le={})=>{const ye=ln({label:w,min:p,max:N,value:O,onChange:G,onTouchTune:ie,...le});return ye.el.addEventListener("pointerup",n),ye.el.addEventListener("pointercancel",n),ye.el.addEventListener("keydown",ve=>{ve.key==="Enter"&&queueMicrotask(n)}),ye.el.addEventListener("keyup",ve=>{ve.key.startsWith("Arrow")&&n()}),R.appendChild(ye.el),ye},tt=R=>{if(x){if(x.source){Ve(la(x,R),"trim");return}x=la(x,R),xt.setValue(R.start),Ge.setValue(R.end),Nt(),mt()}},Fe=R=>!!R&&(R.trim.start>0||R.trim.end<R.full.length),Nt=()=>{fe.classList.toggle("hidden",!x||!!x.source),fe.disabled=!Fe(x)},$t=R=>{!x?.source||K===null||(Ve(Uf(x,R,Ae()),"rate"),Te())},ut=(R,w)=>{if(!x||K===null)return;const p=w==="start"?R:x.trim.start,N=w==="end"?R:x.trim.end,O=vr(p,N,x.full.length,Ae(),w);O&&tt(O),Te()},St=R=>{if(!x||K===null)return;const w=(N,O,G,ie,le,ye)=>({slotIdx:0,field:N,label:O,min:G,max:ie,step:1,scale:ye,value:le}),p=R==="rate"?[w("gain","rate Hz",Qn,x.source?gr(x.source.audio.rate):It,x.source?.rate??It,"pow")]:[w("val1","start",0,x.full.length,x.trim.start,"linear"),w("val2","end",0,x.full.length,x.trim.end,"linear")];R==="rate"&&!x.source||Zo(t,{title:`SAMPLES · slot ${K+1}`,params:p,activeIndex:0,apply:(N,O)=>N.field==="gain"?$t(O):ut(O,N.field==="val1"?"start":"end"),sealUndo:n,wave:()=>ls(J(K).data)})},gt=$e(I,"rate",Qn,It,It,$t,()=>St("rate"),{scale:"pow",defaultValue:It}),xt=$e($,"start",0,2,0,R=>ut(R,"start"),()=>St("trim")),Ge=$e(C,"end",0,2,0,R=>ut(R,"end"),()=>St("trim")),it=_f({id:"smp-note",value:T,title:"The note the preview plays at",onChange:R=>{T=R,ft(),mt()}});o("smp-note-host").appendChild(it);const ft=()=>{ae.textContent="▶ play"},De=(R,w,p)=>{R.classList.toggle("smp-off",!w),R.title=w?R===I?"The rate the sample is stored at (Hz). 16574 = its original pitch at C-3; lower = fewer bytes":"":p;const N=R.querySelector(".kbar");N&&(N.tabIndex=w?0:-1)},mt=()=>{if(!x||K===null){M.textContent="",P.textContent="";return}const R=x.trim.end-x.trim.start,w=J(K).adpcm?no(R):R;M.textContent=`${R} samples · ${w} bytes · ${(R/bs(T)).toFixed(2)} s at ${T}`,P.textContent=`max ${Ae()}`};let nt=null;const Te=()=>{v.textContent=String(de()+1);const R=!!x&&K!==null,w=x?.source??null,p=x?.full??null;if(p!==nt&&((!p||!nt||p.length!==nt.length)&&U.setSample(null),U.setSample(p&&p.length?ls(p):null),nt=p),U.setTrim(x?x.trim:null),!x)y.textContent=K===null?"pick a slot or load a file":"empty — load a file";else if(w){const O=w.audio.channels;y.textContent=`${w.fileName} · ${w.audio.rate} Hz · ${O.length} ch · ${(O[0].length/w.audio.rate).toFixed(2)} s`,y.title=""}else y.textContent=`stored data · ${x.full.length} samples`,y.title=`No original audio for this slot in this session: ${cs} channel / rate`;const N=w?w.audio.channels.length:0;for(const O of X)O.checked=O.value===(w?.channel??"mix"),O.disabled=!w||N<2;S.classList.toggle("hidden",!w||N>=2),E.classList.toggle("hidden",!w),B.classList.toggle("hidden",!w),Nt(),E.title=R&&!w?cs:"Which channel of a multi-channel file to import",gt.setRange(Qn,w?gr(w.audio.rate):It),gt.setValue(w?.rate??It),De(I,!!w,R?cs:""),xt.setRange(0,x?.full.length??2),Ge.setRange(0,x?.full.length??2),xt.setValue(x?.trim.start??0),Ge.setValue(x?.trim.end??0),De($,R,""),De(C,R,""),W.disabled=!R,document.activeElement!==W&&(W.value=R?J(K).name:""),ae.disabled=!R,ft(),mt()},Ke=()=>{x=K===null?null:F.reconcile(K,J(K).data),Te()},Ve=(R,w)=>{if(K!==null){x=R,F.remember(K,R),D=!0;try{r.editImport(K,{data:jn(R)},w)}finally{D=!1}ue(),xt.setValue(R.trim.start),Ge.setValue(R.trim.end),mt()}},me=R=>{K=R,Me(""),ue(),Ke(),vt(R)};d.addEventListener("wheel",R=>{if(R.deltaY===0)return;R.preventDefault();const w=R.deltaY>0?1:-1,p=K===null?w>0?0:Oe-1:(K+w+Oe)%Oe;me(p),ke(p)},{passive:!1});const pe=(R,w)=>{D=!0;try{r.setImportAdpcm(R,w)}finally{D=!1}ue(),R===K&&Te()},vt=R=>{const w=R===K&&x&&!x.source&&Fe(x)?{...J(R),data:jn(x)}:J(R),p=so(w);p&&p.length>0&&e.play(ls(p),bs(T))};l.addEventListener("click",R=>{const w=R.target,p=w.closest("tr[data-slot]");if(!p||Xe)return;const N=Number(p.dataset.slot);if(w.closest(".smp-row-clear")){D=!0;try{r.clearImport(N)}finally{D=!1}F.clear(N),ue(),N===K&&Ke();return}if(w.closest(".smp-row-play")){vt(N);return}w.closest(".smp-row-adpcm")||N!==K&&me(N)}),l.addEventListener("change",R=>{const w=R.target;w.classList.contains("smp-row-adpcm")&&pe(Number(w.closest("tr[data-slot]").dataset.slot),w.checked)});const lt=async(R,w)=>{Me("");const p=de();y.textContent=`decoding ${R}…`;let N;try{N=await Of(R,w,e.decode)}catch(G){Te(),Me(G.message);return}if(N.channels.length===0||N.channels[0].length<2){Te(),Me(`${R}: no samples.`);return}const O=qf(R,N,Ae());if(!O){Te(),Me(`No room in the import budget for slot ${p+1}: clear a slot or switch one to ADPCM.`);return}K=p,x=O,F.remember(p,O),D=!0;try{r.setImport(p,{name:R.replace(/\.[^./\\]*$/,""),data:jn(O),adpcm:J(p).adpcm})}finally{D=!1}ue(),ke(p),Te()};u.addEventListener("change",()=>{const R=u.files?.[0];R&&(async()=>{try{await lt(R.name,new Uint8Array(await Zf(R)))}catch(w){Me(`${R.name}: ${w.message}`)}u.value=""})()}),a.addEventListener("change",R=>{const w=R.target;K===null||!x||(w.name==="smp-channel"&&x.source?(Ve(zf(x,w.value,Ae()),"channel"),n(),Te()):w===W&&(n(),W.value=J(K).name))}),W.addEventListener("input",()=>{if(!(K===null||!x)){D=!0;try{r.editImport(K,{name:W.value},"name")}finally{D=!1}ue()}}),ae.addEventListener("click",()=>{K!==null&&vt(K)}),fe.addEventListener("click",()=>{if(!x||x.source||K===null||!Fe(x))return;const R=jn(x);n(),x=Jo(R),F.remember(K,x),D=!0;try{r.editImport(K,{data:R},"trim")}finally{D=!1}n(),ue(),Te()});const Pe=4;let we=null,Xe=!1;const We=(R,w)=>{const N=document.elementFromPoint?.(R,w)?.closest?.("#smp-rows tr[data-slot]");return N?Number(N.dataset.slot):null},ct=R=>{for(const w of l.querySelectorAll("tr.smp-drop"))w.classList.remove("smp-drop");R!==null&&we&&R!==we.from&&l.querySelector(`tr[data-slot="${R}"]`)?.classList.add("smp-drop")};l.addEventListener("pointerdown",R=>{const w=R.target;if(R.button>0||we)return;const p=!!w.closest(".smp-drag");if(!p&&(R.pointerType!=="mouse"||w.closest("button, input")))return;const N=w.closest("tr[data-slot]");if(!N)return;const O=Number(N.dataset.slot);J(O).data.length!==0&&(p&&R.preventDefault(),we={from:O,pointerId:R.pointerId,over:null,active:p,x:R.clientX,y:R.clientY},p&&N.classList.add("smp-dragging"),document.addEventListener("pointermove",Je),document.addEventListener("pointerup",je),document.addEventListener("pointercancel",wt))});const Je=R=>{if(!we||R.pointerId!==we.pointerId)return;if(!we.active){if(Math.hypot(R.clientX-we.x,R.clientY-we.y)<Pe)return;we.active=!0,window.getSelection?.()?.removeAllRanges(),l.querySelector(`tr[data-slot="${we.from}"]`)?.classList.add("smp-dragging")}we.over=We(R.clientX,R.clientY),ct(we.over);const w=d.getBoundingClientRect();R.clientY<w.top+16?d.scrollTop-=8:R.clientY>w.bottom-16&&(d.scrollTop+=8)},rt=()=>{document.removeEventListener("pointermove",Je),document.removeEventListener("pointerup",je),document.removeEventListener("pointercancel",wt),we=null,ct(null);for(const R of l.querySelectorAll("tr.smp-dragging"))R.classList.remove("smp-dragging")},wt=R=>{we&&R.pointerId===we.pointerId&&rt()},je=R=>{if(!we||R.pointerId!==we.pointerId)return;if(!we.active){rt();return}const w=we.from,p=We(R.clientX,R.clientY)??we.over;rt(),!(p===null||p===w)&&(Ye(w,p),Xe=!0,setTimeout(()=>{Xe=!1},0))},Ye=(R,w)=>{D=!0;try{r.swapImports(R,w)}finally{D=!1}F.swap(R,w),K===R?K=w:K===w&&(K=R),ue(),Ke()},Q=()=>{D||!ee()||(ue(),we||Ke())},ee=()=>!a.classList.contains("hidden"),st=R=>R?R.tagName==="TEXTAREA"||R.tagName==="SELECT"||R.isContentEditable?!0:R.tagName==="INPUT"&&["text","number","search",""].includes(R.type):!1,bt=R=>{if(!(!ee()||document.getElementById("touch-tuner-overlay"))){if(R.key==="Escape"){R.preventDefault(),R.stopPropagation(),pt();return}(R.key===" "||R.code==="Space")&&!st(document.activeElement)&&!st(R.target)&&(R.preventDefault(),R.stopPropagation(),K!==null&&vt(K))}};let yt=null;const Lt=()=>{ue(),Ke(),a.classList.remove("hidden"),document.addEventListener("keydown",bt,!0),yt??=r.events.on(Q)},pt=()=>{a.classList.add("hidden"),document.removeEventListener("keydown",bt,!0),yt?.(),yt=null,we&&rt()};return o("smp-close").addEventListener("click",pt),a.addEventListener("click",R=>{R.target===a&&pt()}),{open:Lt,close:pt,isOpen:ee}}function Zf(t){return typeof t.arrayBuffer=="function"?t.arrayBuffer():new Promise((e,r)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=()=>r(n.error),n.readAsArrayBuffer(t)})}const Jf=`# Changelog

All notable changes to **funklang** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **Release process:** bump \`version\` in \`package.json\` and add a dated entry here
> *before* publishing (\`./deploy.sh\`). \`deploy.sh\` refuses to publish if the current
> \`package.json\` version has no matching \`## [x.y.z]\` heading in this file.

## [Unreleased]

## [1.5.0] — 2026-11-29

funklang now mirrors **AmigaKlang V1.5 / Aklang2Asm 1.23**: bit-exact audio, byte-exact \`.asm\` / \`.bin\`, V1.5's files, ops, sample library and exports (the version follows AmigaKlang's).

### Added
- **AmigaKlang V1.5 \`.akp\` / \`.aki\` files load and save intact.** The V1.5
  sections — Sample Mixer patterns, import slots 9–12 and their ADPCM flags,
  bytebeat formulas and the Amiga exe text — are read and written exactly as
  V1.5 does (only when needed, so V1.00 files are unchanged). A V1.5 \`.aki\` with
  bytebeat formulas imports and exports with them. Files from a newer AmigaKlang
  (or with unknown data) are refused with V1.5's message instead of being
  half-loaded.
- **12 import slots**, like V1.5: the imported-sample op can play slots 9–12, and
  the exported \`.asm\` / \`.bin\` handles more than 8 external samples (identical to
  Aklang2Asm 1.23).
- **Bytebeat** (AmigaKlang V1.5 op): a formula over the sample number t makes
  the sound. Formula box with V1.5's examples and error line; the audio, the
  dan-script and the exported \`.asm\` / \`.bin\` are identical to V1.5 / Aklang2Asm
  1.23. A formula that doesn't parse is silent and flags the instrument red.
- **Sample Mixer** (AmigaKlang V1.5 op) **playback**: a V1.5 patch's mixer slots
  render and export exactly like V1.5 (bit-exact audio, identical \`.asm\` /
  \`.bin\`). There is no pattern editor, so the op isn't offered in the picker; a
  mixer slot shows its pattern read-only, turns red when its pattern names an
  instrument that isn't rendered before it, and its pattern follows instruments
  you reorder.
- **SAMPLES — a sample library** (top menu; works on a phone): the patch's 12
  import slots with their names, lengths, ADPCM flags and the 32767-byte import
  budget, in a list the mouse wheel steps through slot by slot (like the
  instrument list; selecting a slot plays it), above an editor for the selected slot. Load any
  audio the browser can decode (WAV, MP3, OGG, FLAC, M4A …) or a RAW file and it
  is written into the selected slot at once; every edit then goes into the slot
  live, one undo step per gesture: left / right / mixed (a mono file says so),
  the rate on a slider (16574 Hz = original pitch at C-3; lower = smaller and
  duller), start / end trim handles in the wave view or sliders, or drag inside the
  band to move the whole selection (nothing is trimmed
  to fit the budget: over 32767 bytes the popup says the sample block is too big
  and EXPORT refuses the code), ADPCM and the name. Selecting a slot brings its settings back while
  the original audio is in memory. A slot from a patch file shows its stored data
  (channel and rate hidden): select a part and ✂ TRIM cuts the slot to it. ▶ /
  Space play the slot as the Amiga will, at the popup's own note. Drag a slot by
  its ⠿ handle (with a mouse, the whole row) to move or swap it; imported ops follow. The imported-sample op is
  now available in the op picker.
- **ADPCM imports** (AmigaKlang V1.5): an import slot flagged ADPCM plays its
  4-bit ADPCM-decoded sound, bit-exact with V1.5, and the exported \`.asm\` /
  \`.bin\` decodes it on the Amiga exactly like Aklang2Asm 1.23. It takes half the
  bytes: the size readout and the 32767-byte import budget count it half.
- **EXPORT offers \`Isamp.raw\`** when the patch has imports: the external sample
  data the \`.bin\`'s \`a2\` points at (delta-coded imports, then the ADPCM data —
  identical to V1.5's). Layout in \`docs/bin-format.md\`.
- **EXPORT · sample files** (AmigaKlang V1.5's sample exports, byte-identical to
  V1.5's files): the current instrument or all instruments as **WAV** (8 bit,
  16574 Hz = C-3, the loop in a \`smpl\` chunk; "all" is one \`.zip\`), **XM** with
  16-bit samples from V1.5's 16-bit render (a new 12-channel module, or upload an
  XM: its song and instrument settings stay, the samples are replaced), and
  **\`.mod\` into an existing module** (upload a \`.mod\`: its song stays, all sample
  data is replaced). V1.5's messages for files that aren't modules.
- **Test \`.mod\`** (funklang extra): EXPORT → ⬇ test .mod bakes the instruments
  like the \`.mod\` export and adds a song that plays them one by one at C-3
  (speed 1, 20 ms rows): once, a looped one then its loop twice before a C00 cut,
  0.5 s apart. Play it in any tracker, or feed it to the original AmigaKlang's
  *Export Amiga Exe* to hear the Amiga render the same sounds.
- Like V1.5, **EXPORT refuses the \`.asm\` / \`.bin\`** while a bytebeat formula
  doesn't parse or a mixer names a later instrument, and lists the errors.
- **EXPORT offers \`exemusic16.asm\` and \`arcmusic.asm\`**, AmigaKlang V1.5's
  "Export ASM Source (16 bit)" and "(Archimedes)": Aklang2Asm 1.23's \`-unz\`
  (16-bit samples, one routine per instrument, for Platon42's UNZ player) and
  \`-arm\` (ARM code for the Acorn Archimedes, by kieran/Bitshifters' ArchieKlang
  generator) output, identical to Aklang2Asm's, as text. Refused like the \`.asm\`
  while an instrument has an error, and where Aklang2Asm refuses the patch for
  that target (the button's tooltip says why).

- **The C export is back, updated to AmigaKlang V1.5** (funklang extra — V1.5
  itself dropped its C generators): EXPORT → **⬇ C (.zip)** is the patch as
  portable C99 that, compiled with any C compiler, renders every instrument sample
  for sample like AmigaKlang V1.5 — use the instruments on other platforms. Same
  file layout as the original AmigaKlang C framework (\`Inst.h\`, \`Ilen.h\`, \`Iset.h\`,
  a V1.5 \`synthnodes.h\` derived from Virgill's), plus \`synth.c\`, a host \`main.c\` +
  \`Makefile\` (\`make && ./render\` writes each instrument's \`.raw\` and V1.5's \`.wav\`)
  and \`Isamp.raw\` when there are imports. Every op is in: bytebeat, the Sample
  Mixer, clone with transpose / reverse, 12 imports with ADPCM. **⬇ Inst.h**
  downloads the per-instrument statements alone. Only the vocoder is refused.
  Checked by compiling it natively against funklang's engine and the real V1.5
  renderer.

### Changed
- **funklang now mirrors AmigaKlang V1.5** (October 2026) and its generator
  **Aklang2Asm 1.23**. The audio is bit-exact with the V1.5 renderer and the
  exported \`.asm\` / \`.bin\` is identical to Aklang2Asm 1.23 (header now carries
  \`AK_TMP_LEN\`, \`AK_VERSION equ 123\`, \`AK_16BIT\`). Existing patches sound as they
  do in V1.5, which differs from V1.00 for:
  - **loop generator** — the crossfade is \`min(loop length, loop offset)\` long and
    ends at the loop end; loop offsets are normalised on load (odd → even, e.g.
    4095 → 4096) and may now start anywhere from 0 (0 = no crossfade);
  - **instruments with two or more reverbs** — each reverb keeps its own state;
  - **chordgen** voices that run past the end of their source are silent;
  - **clone transpose** — now a real pitch (−32768 = one octave down, 32767 = one
    octave up), modulatable from v1–v4;
  - **noise / delay / comb** state carries from instrument to instrument (the whole
    patch renders in order), and the envelope decay table has V1.5's corrected
    values.
- **The \`.mod\` export writes V1.5's bytes** (\`ModFile.ExportSamples\`): every
  sample slot of a new module has volume 64 / loop length 1 (also the empty
  ones), an odd-length instrument keeps all its bytes, and name characters
  outside 7-bit ASCII become \`?\`.
- The sample-length / loop editor follows the V1.5 rule (any even loop offset from
  0; a new loop generator starts at half the sample).
- \`enva\` attack and \`envd\` decay / sustain are plain numbers (V1.5 ignores a
  v1–v4 wiring there), so the editor no longer offers v1–v4 for them.
- A clone of its own instrument reads the samples already rendered (feedback),
  like V1.5, instead of silence.
- Importing an \`.aki\` applies the V1.5 load rules (loop normalised).

### Fixed
- **Sample & hold with a changing step** and **reverb / comb filter with a
  variable gain above 128** now sound exactly like AmigaKlang V1.5 (found by the
  C export's random sweep against the real V1.5 renderer).
- A loop generator added in the editor is now in the exported \`.asm\` / \`.bin\` /
  \`.mod\` (and the size readout) straight away, not only after save + reload.

## [1.3.0] — 2026-11-29

### Fixed
- **LOAD EXAMPLE works again.** AmigaKlang's GitHub repository (where the examples
  were fetched from) is gone, so every click showed "Couldn't reach GitHub". The 17
  example patches now ship with funklang (with their authors' permission) and load
  from the site itself; the dead "AmigaKlang on GitHub" link is removed and the
  example authors are credited in ABOUT.

### Added
- **\`.mod\` export.** The EXPORT panel can now download an empty ProTracker
  module with every instrument's rendered 8-bit sample baked into the matching
  sample slot (name, length, volume, loop) — so the synthesized samples drop
  straight into a tracker. (\`src/codegen/mod.ts\`)

## [1.2.1] — 2026-06-11

### Added
- The footer shows the **build version** (e.g. \`v1.2.1\`), left-aligned at the
  start of the bar.

### Changed
- The top-menu **CODE** item is now **EXPORT**; **HELP** sits between EXPORT and
  ABOUT and reads as text (was a \`?\` icon).
- The **OUTPUT / MASTER V1** routing control moved from the top menu to the
  footer — a per-instrument toggle, now always visible (including on mobile).
- Lighter, more legible status-bar text.
- About modal links: label the Pouët link **AmigaKlang Pouët**, and link the
  **funklang source + issue tracker** repo (dropped the published-site link).
- Reworded the sample-import note: samples already in a loaded \`.akp\` are read,
  played, and exported — only importing a *new* sample (wav/raw/mic) isn't built
  in the editor yet.

### Fixed
- **AmigaKlang GitHub links** now point at the real source,
  \`github.com/virgill1974/AmigaKlang\` (they pointed at an Archimedes-family
  port). **LOAD EXAMPLE** fetches that repo's \`examples/patches\` folder.

## [1.2.0] — 2026-06-10

### Added
- **ABOUT / credits modal.** A new \`ABOUT\` item in the top menu opens a modal
  with the build version, a curated credits/links block, and the changelog
  rendered live from \`CHANGELOG.md\`. It also notes that other output routes
  (Amiga \`.exe\`, Atari \`.prg\`) are done by loading the \`.akp\` in the original
  AmigaKlang.
- **Touch waveform zoom/pan.** Two-finger drag on the top waveform now zooms
  (up/down, around the gesture centroid) and pans (side-to-side) — previously
  the waveform had no touch zoom/pan at all.

### Changed
- The **PLAY button is now always visible**, right-aligned in the header with a
  \`▶ PLAY\` label (it was a phone-only ▶ in the menu).

### Removed
- The footer's **selected-instrument / output readout** — it overflowed and
  broke the footer layout in narrow windows, and duplicated what the sidebar and
  OUTPUT chip already show.

### Fixed
- **Mobile audio (iOS).** Declared a \`'playback'\` audio session so sound plays
  through the phone speaker even with the hardware mute switch on — previously
  audio was audible only with headphones plugged in.
- The instrument length **knob bar no longer collapses to nothing** — it had
  shrunk to ~0px (only the label + number showed); it's a proper draggable bar
  again.

## [1.1.0] — 2026-06-10

### Added
- **Packed size.** Shrinkler (Blueberry's Amiga cruncher) is now compiled to
  WebAssembly and run in the size worker, so the footer shows the
  Shrinkler-packed \`.bin\` size (after \`→\`) next to the raw size — the rough
  shipped cost. Size-identical to native Shrinkler. (\`src/asm/shrinkler/\`)
  The **size breakdown** and the **op picker** now show the shrinkled delta too
  (raw → shrinkled) per phase / per op, not just the raw \`.bin\` delta.
- The op picker explains, in its description strip, **why** an op is disabled
  (e.g. loop_gen must be last / only one allowed).
- **More phone tuning.** Selected instrument stays centered in the collapsed
  rail (all 31 reachable); top waveform is shorter to free room for phases;
  \`dvh\` + safe-area inset so the last phase's \`[+]\` clears Safari's bottom bar;
  an always-visible ▶ play button in the top bar; auto-play forced on (the mute
  toggle is hidden on phones).
- **\`LICENSE\`** — MIT for funklang's own code (bundled vasm + the AmigaKlang/
  Aklang2Asm-derived parts stay under their own terms; see THIRD-PARTY-NOTICES).
  \`package.json\` license/author/description/keywords filled in.
- **Mobile / portrait support.** Added the \`viewport\` meta tag (which lets the
  existing editor container-queries and sidebar-collapse actually fire on a
  phone) and phone-tuned the surrounding chrome (footer, modals, touch targets).
- **LOAD EXAMPLE.** The help modal's intro box now has a \`LOAD EXAMPLE\` button
  that fetches the archieklang patches folder live from GitHub, lists the
  patches, and loads the chosen one straight into the editor — no
  download-then-OPEN PATCH round-trip. Lazy + session-cached; loading a remote
  patch shows on the footer activity light.
- **Footer activity light.** The bottom-right badge is now a real status light:
  it blinks \`ASSEMBLING\` / \`SHRINKLING\` while the \`.bin\` is built or packed,
  \`PLAYING\` while audio sounds, and rests at a steady \`READY\` when idle (it used
  to just blink \`READY\` meaninglessly).
- \`THIRD-PARTY-NOTICES.md\` — attribution + terms for vasm, the Emscripten runtime,
  and the reimplemented AmigaKlang/Aklang2Asm work.

### Changed
- **Footer size readout.** The exact and packed \`.bin\` figures now show plain
  byte counts (no redundant kB rounding), the packed figure is labelled
  **shrinkled**, and the two are colour-coded (amber = exact, green = shrinkled).
- New-instrument default sample length is now **8 KB** (was 12 KB).
- The op picker now **prefills every op's exact size delta** when it opens (was
  computed lazily on hover). When **changing** an existing slot's op it shows the
  signed delta of *replacing* it — so e.g. reverb → add reads as a **negative**
  value (the patch shrinks); inserting a new op is still add-only (≥0).
- Trimmed the help modal (it had grown very verbose).
- Renamed \`sizelab/\` → \`groundtruth/\` (it's the oracle/fixtures/verification layer
  now, not the deleted size estimator).
- Corrected the vasm license wording (source-available freeware, not "free for use").

### Removed
- The audio mute / autoplay toggle. **Audio now always plays on every edit**, on
  desktop and mobile alike (Space or the top-bar ▶ replay on demand).

### Fixed
- The collapsed top-menu (hamburger) dropdown now opens anchored to the ☰
  button instead of floating off in the top-right corner.
- A REQUIRED input left unwired (e.g. reverb/add/filters with no var-source) now
  flags the instrument red and the dropdown red — that patch can't assemble at
  all, so the size correctly reads "unavailable" rather than silently failing.
- Removed the misleading "· shared" tag from op costs. This build inlines each op
  at every use (no shared subroutines), so an op is *not* cheaper when already in
  the patch — e.g. each reverb costs ~485 B every time. The cost shown is simply
  that op's own size in context.
- Op-picker add-costs showed \`+0 B\` for every op (the trial slot lacked an output
  variable, so codegen skipped it). Now they reflect real byte deltas.
- Instruments using a feedback variable (read of a var written by a later slot) are
  no longer flagged red — only a variable no slot writes is invalid.
- loop_gen is enforced as the single, last op across insert / op-change / drag.

## [1.0.0] — 2026-06-09

First public release. A browser reimplementation of Jochen "Virgill"
Feldkötter's **AmigaKlang** synthesizer/editor.

### Added
- **Patch editor** — instruments × phases (ops) with live knobs, drag-reorder,
  clone expansion, per-note audition, autosave, undo/redo, \`.akp\`/\`.aki\`
  load & save. Hamburger menu collapse on narrow screens.
- **Bit-exact audio engine** (\`src/dsp/\`) — a from-scratch reimplementation of the
  AmigaKlang rendering core, verified sample-for-sample against reference renders.
- **In-browser Amiga code generation:**
  - \`emitAkGenerate\` (\`src/asm/akgen/\`) — a **byte-exact** TypeScript port of
    *Aklang2Asm V1.1 by Dan/Lemon*; produces the \`AK_Generate\` m68k routine.
  - **vasm-WebAssembly** (\`src/asm/vasm/\`) — vasm 2.0e compiled to WASM, assembles
    the m68k source to a raw \`.bin\` entirely client-side.
  - **CODE** export panel — downloads the \`.asm\`, the C generators, and the exact
    Amiga \`.bin\` for the current patch.
- **Exact size readout** — the footer shows the patch's real assembled \`.bin\`
  byte count (assembled off-thread in a Web Worker), not an estimate. Click for a
  per-phase breakdown ("bytes freed by deleting this phase"); the op picker shows
  each op's exact add-cost on hover. Unassemblable patches read "size unavailable".
- **Docs** — \`docs/bin-format.md\` (the \`.bin\` format + calling convention),
  \`docs/architecture.md\` (module map), \`docs/klang-behavior.md\`,
  \`docs/dsp-reference.md\`.

### Known limitations
- **No sample import.** funklang targets fully synthetic instruments; imported
  raw samples (\`.raw\` in the original tool) are not supported. The C/asm
  generators reference an external-samples pointer but the editor never populates
  it.
`,Qf=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function nn(t){let e=Qf(t);return e=e.replace(/`([^`]+)`/g,"<code>$1</code>"),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>'),e=e.replace(/\*([^*]+)\*/g,"<em>$1</em>"),e}function em(t){const e=t.split(`
`),r=e.findIndex(d=>/^## \[/.test(d)),n=r>=0?e.slice(r):e,a=[];let o=!1;const l=()=>{o&&(a.push("</ul>"),o=!1)};for(const d of n){const h=d.replace(/\s+$/,"");if(/^### /.test(h)){l(),a.push(`<h4>${nn(h.slice(4))}</h4>`);continue}if(/^## /.test(h)){l(),a.push(`<h3>${nn(h.slice(3))}</h3>`);continue}if(/^# /.test(h)){l(),a.push(`<h3>${nn(h.slice(2))}</h3>`);continue}if(/^[-*] /.test(h)){o||(a.push("<ul>"),o=!0),a.push(`<li>${nn(h.slice(2))}</li>`);continue}if(o&&/^\s+\S/.test(d)&&a.length){const m=a.length-1;a[m]=a[m].replace(/<\/li>$/,` ${nn(h.trim())}</li>`);continue}if(h.trim()===""){l();continue}l(),a.push(`<p>${nn(h.trim())}</p>`)}return l(),a.join(`
`)}const tm="1.5.0";function nm(){return`
    <div class="about-inner" role="document">
      <header>
        <h2>ABOUT</h2>
        <button id="about-close" aria-label="Close">✕</button>
      </header>

      <div class="about-head">
        <span class="about-title">FUNKLANG.WEB</span>
        <span class="about-version">v${tm}</span>
      </div>

      <section class="about-prose">
        <p>A browser reimplementation of <strong>AmigaKlang</strong> — design Commodore
        Amiga synth instruments and export the real, byte-identical Amiga code. The
        audio engine matches the original <em>sample-for-sample</em> and the exported
        <code>.bin</code> matches the original generator <em>byte-for-byte</em>;
        everything (preview, m68k assembly, the final <code>.bin</code>) runs entirely
        client-side — no server, no toolchain.</p>

        <h3>Exports</h3>
        <p><strong>EXPORT</strong> generates the m68k <code>.asm</code>, the exact
        <code>.bin</code> — here mainly so you can read the true ship size — and the
        instruments as portable C (AmigaKlang V1.5's sound, sample for sample, on any
        platform with a C compiler). For the original tool's other output routes (the Shrinkler-packed
        Amiga <code>.exe</code>, the Atari <code>.prg</code>, …), load your <code>.akp</code>
        in the original <strong>AmigaKlang</strong> and export from there.</p>

        <h3>Credits</h3>
        <p>funklang stands entirely on the AmigaKlang ecosystem and its authors — all
        synthesis design, the <code>.bin</code> format, and the code-generation approach
        are theirs. Full third-party terms are in <code>THIRD-PARTY-NOTICES.md</code>.</p>
        <ul class="about-credits">
          <li><strong>AmigaKlang &amp; its GUI</strong> — Jochen <strong>“Virgill” Feldkötter</strong> (Alcatraz / Haujobb / Maniacs of Noise): the synth, the editor, the rendering core, and the C synth functions (<code>synthnodes.h</code>) the C export derives from.</li>
          <li><strong>4Klang</strong> — <strong>Gopher</strong> / Alcatraz: the modular-synth lineage AmigaKlang follows.</li>
          <li><strong>Aklang2Asm</strong> — <strong>Dan / Lemon</strong>: the patch→m68k-asm generator (V1.23) reproduced byte-for-byte, with its 16-bit <code>-unz</code> output for <strong>Platon42</strong>'s UNZ player.</li>
          <li><strong>ArchieKlang</strong> — <strong>kieran / Bitshifters</strong>: the Acorn Archimedes ARM code generator (akp2arc.py) behind Aklang2Asm's <code>-arm</code> output (<code>arcmusic.asm</code>).</li>
          <li><strong>Shrinkler</strong> — <strong>Blueberry</strong>: the executable cruncher (the “shrinkled” size).</li>
          <li><strong>vasm</strong> — <strong>Volker Barthelmann &amp; Frank Wille</strong>: the m68k assembler, compiled here to WebAssembly unmodified.</li>
          <li><strong>Example patches</strong> (LOAD EXAMPLE) — AmigaKlang's examples by Virgill, JosSs, Juice, Nah-Kolor (Magnar &amp; Curt Cool), Tecon, Teo, Virgill &amp; Assassin and Virgill &amp; Maze, bundled with permission.</li>
        </ul>

        <h3>Links</h3>
        <ul class="about-links">
          <li><a href="https://funklang.mkael.net" target="_blank" rel="noopener">Live app — funklang.mkael.net</a></li>
          <li><a href="https://www.pouet.net/prod.php?which=85351" target="_blank" rel="noopener">AmigaKlang Pouët</a></li>
          <li><a href="https://github.com/elhigu/funklang" target="_blank" rel="noopener">funklang source and issue tracker on GitHub</a></li>
        </ul>
        <p class="about-by">Reimplementation by <strong>Mikael Lepistö</strong> (elhigu / funktion).
        AmigaKlang © Jochen “Virgill” Feldkötter.</p>
      </section>

      <section>
        <h3>Changelog</h3>
        <div class="about-changelog">${em(Jf)}</div>
      </section>
    </div>`}function rm(t){const e=document.createElement("div");e.id="about-overlay",e.className="about-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.innerHTML=nm(),t.appendChild(e);const r=()=>!e.classList.contains("hidden"),n=()=>e.classList.add("hidden"),a=()=>{e.classList.remove("hidden"),e.scrollTop=0};return e.querySelector("#about-close").addEventListener("click",n),e.addEventListener("click",o=>{o.target===e&&n()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&r()&&n()}),{open:a,close:n,isOpen:r}}async function er(t){return new Promise(e=>{const r=document.createElement("input");r.type="file",r.accept=t,r.onchange=async()=>{const n=r.files?.[0];if(!n)return e(null);e({name:n.name,bytes:new Uint8Array(await n.arrayBuffer())})},r.click()})}async function sm(t,e){const r=window;if(r.showOpenFilePicker){let a;try{a=(await r.showOpenFilePicker({multiple:!1,types:[{description:e,accept:{"application/octet-stream":[t]}}]}))[0]}catch(o){if(o.name==="AbortError")return null;console.warn("showOpenFilePicker failed, falling back to <input>:",o);const d=await er(t);return d?{name:d.name,bytes:d.bytes}:null}if(!a)return null;try{const o=await a.getFile(),l=new Uint8Array(await o.arrayBuffer());return{name:o.name,bytes:l,handle:a}}catch(o){console.warn("FSA read failed after a successful pick — opening the <input> fallback so the file still loads. The original error was:",o);const l=await er(t);return l?{name:l.name,bytes:l.bytes}:null}}const n=await er(t);return n?{name:n.name,bytes:n.bytes}:null}async function am(t,e){const r=new ArrayBuffer(e.byteLength);new Uint8Array(r).set(e);const n=await t.createWritable();await n.write(new Uint8Array(r)),await n.close()}async function ds(t,e,r){const n=window,a=new ArrayBuffer(t.byteLength);new Uint8Array(a).set(t);const o=new Uint8Array(a);if(n.showSaveFilePicker)try{const m=await n.showSaveFilePicker({suggestedName:e,types:[{description:r===".aki"?"Klang instrument":"Klang patch",accept:{"application/octet-stream":[r]}}]}),u=await m.createWritable();return await u.write(o),await u.close(),m}catch(m){if(m.name==="AbortError")return}const l=new Blob([o],{type:"application/octet-stream"}),d=URL.createObjectURL(l),h=document.createElement("a");h.href=d,h.download=e,document.body.appendChild(h),h.click(),document.body.removeChild(h),setTimeout(()=>URL.revokeObjectURL(d),1e3)}const ei="funklang.autosave.index",rn="funklang.autosave.",om=30,im=6e4,xr=()=>{try{return typeof localStorage>"u"?null:localStorage}catch{return null}};function ti(t){const e=t.getItem(ei);if(!e)return[];try{const r=JSON.parse(e);return Array.isArray(r)?r.filter(n=>typeof n=="number"):[]}catch{return[]}}function fa(t,e){t.setItem(ei,JSON.stringify(e))}function ma(t){let e="";for(let n=0;n<t.length;n+=32768)e+=String.fromCharCode(...t.subarray(n,n+32768));return typeof btoa=="function"?btoa(e):Buffer.from(e,"binary").toString("base64")}function ni(t){const e=typeof atob=="function"?atob(t):Buffer.from(t,"base64").toString("binary"),r=new Uint8Array(e.length);for(let n=0;n<e.length;n++)r[n]=e.charCodeAt(n);return r}function ri(t,e){if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function si(t,e=xr(),r=Date.now){if(!e)return null;const n=ar(t),a=ti(e);if(a.length>0){const l=a[a.length-1],d=e.getItem(rn+l);if(d)try{const h=ni(d);if(ri(h,n))return l}catch{}}const o=r();try{e.setItem(rn+o,ma(n))}catch{if(a.length>0){const l=a.shift();e.removeItem(rn+l),fa(e,a);try{e.setItem(rn+o,ma(n))}catch{return null}}else return null}for(a.push(o);a.length>om;){const l=a.shift();e.removeItem(rn+l)}return fa(e,a),o}function ai(t=xr()){if(!t)return[];const e=ti(t),r=[];for(const n of e){const a=t.getItem(rn+n);if(a)try{r.push({timestamp:n,bytes:ni(a)})}catch{}}return r.reverse(),r}function oi(t){return Ba(t.bytes)}function lm(t,e=xr(),r=im){if(!e)return()=>{};let n=null;const a=setInterval(()=>{try{const o=ar(t());if(n&&ri(n,o))return;si(t(),e)!=null&&(n=o)}catch{}},r);return()=>clearInterval(a)}function cm(t=xr()){return ai(t)[0]??null}function dm(t,e){const r=t.querySelector("#revert-panel"),n=t.querySelector("#revert-list"),a=t.querySelector("#revert-close"),o=t.querySelector("#btn-revert");let l=[];const d=()=>!r.classList.contains("hidden"),h=()=>{r.classList.add("hidden"),r.setAttribute("aria-hidden","true")},m=A=>{const E=l[A];if(E)try{e.onRestore(oi(E))}catch(S){console.error("Failed to restore autosave",S)}},u=A=>{const E=Array.from(n.querySelectorAll(".revert-row"));if(!(A<0||A>=E.length)){for(const S of E)S.classList.remove("active");E[A].classList.add("active"),E[A].scrollIntoView({block:"nearest"}),m(A)}},v=A=>{const E=Array.from(n.querySelectorAll(".revert-row"));if(E.length===0)return;const S=Math.max(0,E.findIndex($=>$.classList.contains("active"))),I=Math.max(0,Math.min(E.length-1,S+A));I!==S&&u(I)},y=()=>{si(e.getPatch()),l=ai(),n.innerHTML="",l.forEach((A,E)=>{const S=document.createElement("li");S.className="revert-row",E===0&&S.classList.add("active");const I=new Date(A.timestamp),$=E===0?"CURRENT":`${E} ${E===1?"save":"saves"} ago`;S.innerHTML=`<span class="revert-label">${$}</span><span class="revert-time">${I.toLocaleString()}</span>`,S.addEventListener("click",()=>u(E)),n.appendChild(S)}),r.classList.remove("hidden"),r.setAttribute("aria-hidden","false")};return o.addEventListener("click",y),a.addEventListener("click",h),document.addEventListener("keydown",A=>{if(d()){if(A.key==="Escape"){A.preventDefault(),h();return}A.key==="ArrowDown"?(A.preventDefault(),v(1)):A.key==="ArrowUp"&&(A.preventDefault(),v(-1))}}),r.addEventListener("wheel",A=>{d()&&(A.preventDefault(),v(A.deltaY>0?1:-1))},{passive:!1}),document.addEventListener("mousedown",A=>{if(!d())return;const E=A.target;r.contains(E)||o.contains(E)||h()}),{open:y,close:h,isOpen:d}}const um=1;function ii(t){return t.slots.some(e=>et(e.fn))}function pa(t,e){return ii(t)&&t.loopLength>0?Bd(e.bytes,t.loopOffset,t.loopLength,um):In(e.bytes)}function tr(t,e,r){const n=t.slots[r];return n&&et(n.fn)&&e.bytes.length>0?In(e.bytes):e.slotTaps[r]??new Int16Array(0)}function fm(t,e,r){if(r==null)return pa(t,e);const n=t.slots[r];return n&&et(n.fn)?pa(t,e):tr(t,e,r)}function mm(t){return{activeIdx:0,selection:{instrIdx:0,slotIdx:null},outputTarget:{instrIdx:0,slotIdx:null},previewNote:t,patchFileName:"",patchFileHandle:void 0}}function pm(t,e){const r=t.instruments[e];if(!r)return[];const n=[];for(let a=0;a<r.slots.length;a++){const o=r.slots[a];if(o.fn===0)continue;const l=Bt(o.fn);if(l)for(const d of l.params){const h=d.type;if(h.kind==="const-int"){const m=o.fn===17&&d.field==="val2Value",u=m?Math.max(2,(t.instruments[o.gain]?.sampleLength??h.max)-2):h.max;n.push({slotIdx:a,field:d.field,label:h.label,min:h.min,max:u,step:m?2:1,scale:h.scale??"linear",value:o[d.field]})}else if(h.kind==="var-or-const"){if((d.selector?o[d.selector]:0)!==0)continue;n.push({slotIdx:a,field:d.field,label:h.label,min:h.min,max:h.max,step:1,scale:h.scale??"linear",value:o[d.field]})}}}return n}function hm(t,e,r){return t.findIndex(n=>n.slotIdx===e&&n.field===r)}const gm=80,li="funklang.previewNote";function vm(){try{const t=localStorage.getItem(li);if(t&&Ts.includes(t))return t}catch{}return Os}function wm(t){try{localStorage.setItem(li,t)}catch{}}function bm(t){for(let e=0;e<t.patch.instruments.length;e++){const r=t.patch.instruments[e],n=r.slots.reduce((a,o)=>a+(o.fn!==0?1:0),0);n>Zt&&console.warn(`[funklang] instrument ${e+1} "${r.name}" has ${n} filled slots (editor cap is ${Zt}); existing slots remain editable but no new slots can be inserted until some are removed.`)}}function ym(t){const e=new $i(fs()),r=new Oi(e),n=new rc,a=mm(vm());let o=Bs(e.patch);const l=Yo(a.previewNote),d="1.5.0";t.innerHTML=`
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
          <button id="btn-samples" title="Sample library: load WAV / MP3 / OGG / FLAC / RAW … into the patch's 12 import slots — channel, rate, trim, ADPCM">SAMPLES</button>
          <button id="btn-export-code" title="The m68k asm and the exact Amiga .bin for this patch, and its samples as WAV / XM / .mod — entirely in the browser">EXPORT</button>
          <button id="btn-help" title="Keyboard shortcuts (?)">HELP</button>
          <button id="btn-about" title="Version, credits & changelog">ABOUT</button>
          <label class="base-toggle-wrap" title="Display numbers as decimal or hexadecimal everywhere">
            <span class="base-toggle-label">BASE</span>
            <select id="display-base">
              <option value="dec">DEC</option>
              <option value="hex">HEX</option>
            </select>
          </label>
          <label class="note-select-wrap" title="Audition note (playback rate)">
            <span class="note-select-label">NOTE</span>
            <select id="note-select" class="note-select">${l}</select>
          </label>
          </div>
        </div>
        <div class="file-info">
          <span class="file-name" id="file-name">(no patch)</span>
          <button id="btn-play" class="header-play" aria-label="Play" title="Play the selected output (Space)"><span aria-hidden="true">▶</span><span class="play-label">PLAY</span></button>
        </div>
      </header>
      ${dc()}
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-title" title="Instruments. On a narrow screen this collapses to a rail of numbers — drag to roll the selection, tap a number to pick it.">
          <span class="sb-title-full">PATCH · INSTRUMENTS</span>
        </div>
        <ul class="instr-list" id="instr-list"></ul>
      </aside>
      <main id="main-area"></main>
      <footer>
        <span class="footer-version" title="Build version">v${d}</span>
        <button id="size-status" class="size-status" title="Click for size breakdown">—</button>
        <div class="output-select-wrap" title="Which signal is sent to the audio output">
          <span class="output-select-label">OUTPUT</span>
          <button id="btn-output-master" class="output-master active" title="Route the active instrument's final v1 output to playback. Grayed out when a per-slot 🔊 is the current output.">MASTER&nbsp;V1</button>
        </div>
        <div class="footer-right" title="System activity — blinks while the .bin assembles/shrinks or audio plays, steady READY when idle"><span class="blink">●</span><span class="status-label">READY</span></div>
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
  `;const h=t.querySelector("#instr-list"),m=t.querySelector("#sidebar"),u=t.querySelector("#file-name"),v=t.querySelector("#main-area"),y=t.querySelector("#hidden-file-input"),A=t.querySelector("#btn-output-master"),E=()=>{if(!window.matchMedia?.("(max-width: 1000px)")?.matches)return;const p=m.querySelector(".instr-row.active");if(!p)return;const N=p.getBoundingClientRect(),O=m.getBoundingClientRect();m.scrollTop+=N.top-O.top-(O.height-N.height)/2},S=26;let I=-1,$=0,C=0,M=!1;m.addEventListener("pointerdown",p=>{if(p.pointerType==="touch"){I=p.pointerId,$=p.clientY,C=0,M=!1;try{m.setPointerCapture(p.pointerId)}catch{}}}),m.addEventListener("pointermove",p=>{if(p.pointerId!==I)return;Math.abs(p.clientY-$)>6&&(M=!0);const N=Math.round((p.clientY-$)/S),O=N-C;if(O===0)return;const G=O>0?1:-1;for(let ie=0;ie<Math.abs(O);ie++)ue(G,{play:!0});C=N,E()});const P=p=>{p.pointerId===I&&(I=-1)};m.addEventListener("pointerup",P),m.addEventListener("pointercancel",P),m.addEventListener("click",p=>{M&&(p.stopPropagation(),p.preventDefault(),M=!1)},!0);let W=null,ae=null,fe=null,B=null,X=null;const F=oo(),K=p=>ec(e.patch,p,F),x=()=>{o=Bs(e.patch)},T=()=>{const p=e.patch.instruments[a.outputTarget.instrIdx];if(!p){a.outputTarget={instrIdx:a.activeIdx,slotIdx:null};return}if(a.outputTarget.slotIdx!=null){const N=p.slots[a.outputTarget.slotIdx];(!N||N.fn===0)&&(a.outputTarget={instrIdx:a.outputTarget.instrIdx,slotIdx:null})}},D=(p,N,O)=>{const G=pm(e.patch,p),ie=hm(G,N,O);if(ie<0)return;const le=e.patch.instruments[p]?.slots[N],ye=le?Bt(le.fn)?.name??"":"";Zo(t,{title:`INSTR ${String(p+1).padStart(2,"0")} · ${ye}`,params:G,activeIndex:ie,apply:(ve,Se)=>e.setSlotParam(p,ve.slotIdx,ve.field,Se),sealUndo:()=>r.sealCoalesce(),wave:ve=>{const Se=e.patch.instruments[p];return Se?tr(Se,K(p),ve.slotIdx):new Int16Array(0)},onActiveChange:ve=>{a.selection={instrIdx:p,slotIdx:ve},de(),nt()}})},J=(p,N)=>{if(!N.contains(p))return null;const O=[];let G=p;for(;G&&G!==N;){let ie=G.tagName.toLowerCase();for(const le of Array.from(G.attributes))le.name.startsWith("data-")&&(ie+=`[${le.name}="${CSS.escape(le.value)}"]`);if(!ie.includes("[")&&G.classList.length>0)for(const le of Array.from(G.classList))ie+=`.${CSS.escape(le)}`;O.unshift(ie),G=G.parentElement}return O.join(" > ")},ne=()=>{const p=document.activeElement,N=p?J(p,v):null,G=B===a.activeIdx?W?.scrollTop??0:0;if(v.innerHTML="",!e.patch.instruments[a.activeIdx]){W=null,B=null,fe=null;return}const le=document.createElement("div");v.appendChild(le),vc(le,e,a.activeIdx,{onImportAki:()=>{U()},onExportAki:()=>{$e()},onRemove:()=>Nt(a.activeIdx)});const ye=document.createElement("div");ye.className="wave-viewer",v.appendChild(ye),fe=Xo(ye,{onLoopChange:(Se,en)=>{const Ct=e.patch.instruments[a.activeIdx];if(!Ct)return;const qt=yr(Ct.sampleLength,Se),tn=As(Ct.sampleLength,qt);qt!==Ct.loopOffset&&e.setInstrumentField(a.activeIdx,"loopOffset",qt),tn!==Ct.loopLength&&e.setInstrumentField(a.activeIdx,"loopLength",tn)},onLoopCommit:()=>{De({kind:"structure",instrIdx:a.activeIdx})}});const ve=document.createElement("div");if(ve.className="slot-grid-host",v.appendChild(ve),W=ve,B=a.activeIdx,Io(ve,e,a.activeIdx,{selectedSlot:a.selection.instrIdx===a.activeIdx?a.selection.slotIdx:null,outputSlot:a.outputTarget.slotIdx,outputInstr:a.outputTarget.instrIdx,onSelect:Se=>{a.selection={instrIdx:a.activeIdx,slotIdx:Se},de(),nt()},onSetOutput:(Se,en)=>{a.outputTarget={instrIdx:Se,slotIdx:en},Le(),Ae(),nt(),Ge(),it()},onTuneParam:D}),Ge(),Ae(),nt(),N){const Se=v.querySelector(N);Se&&Se.focus()}G>0&&W&&(W.scrollTop=G)},de=()=>{if(!W)return;const p=W.querySelectorAll(".slots > .slot-wrap > .slot");for(const N of Array.from(p)){const O=N,G=parseInt(O.dataset.slot??"-1",10),ie=a.selection.instrIdx===a.activeIdx&&G===a.selection.slotIdx;O.classList.toggle("selected",ie),O.classList.toggle("active",ie)}},Le=()=>{if(!W)return;const p=W.querySelectorAll(".slots > .slot-wrap > .slot");for(const N of Array.from(p)){const O=N,G=parseInt(O.dataset.slot??"-1",10),ie=a.outputTarget.instrIdx===a.activeIdx&&G===a.outputTarget.slotIdx;O.classList.toggle("output-target",ie);const le=O.querySelector(".col-num");if(le){const ve=le.querySelector(".out-glyph");if(ie&&!ve){const Se=document.createElement("span");Se.className="out-glyph",Se.title="Playback output target",Se.textContent="►",le.prepend(Se)}else!ie&&ve&&ve.remove()}const ye=O.querySelector("[data-output-btn]");ye&&(ye.classList.toggle("active",ie),ye.title=ie?"Currently the playback output":"Set as playback output")}},Ae=()=>{const p=a.outputTarget.instrIdx===a.activeIdx&&a.outputTarget.slotIdx==null;A.classList.toggle("active",p),A.classList.toggle("dimmed",!p)},Me=(p,N={})=>{const O=e.patch.instruments.length;let G=Math.max(0,Math.min(O-1,p));G!==a.activeIdx&&(a.activeIdx=G,a.selection={instrIdx:G,slotIdx:null},a.outputTarget={instrIdx:G,slotIdx:null},De({kind:"select"},{audition:N.play}))},ue=(p,N={})=>{const O=e.patch.instruments,G=O.length;if(G===0)return;const ie=p>0?1:-1;let le=a.activeIdx;for(let ye=0;ye<G;ye++){le=(le+ie+G)%G;const ve=O[le];if(ve&&ve.slots.some(Se=>Se.fn!==0)){Me(le,N);return}}};let ke=!1;const U=async()=>{if(!ke){ke=!0;try{const p=await er(".aki");if(!p)return;const N=rl(p.bytes),O=p.name.replace(/\.aki$/i,"");N.name||(N.name=O),e.patch.instruments[a.activeIdx]=N,De({kind:"structure",instrIdx:a.activeIdx})}finally{setTimeout(()=>{ke=!1},300)}}};let se=!1;const $e=async()=>{if(!se){se=!0;try{const p=e.patch.instruments[a.activeIdx];if(!p)return;const N=sl(p,a.activeIdx),O=(p.name||`instr_${a.activeIdx+1}`).replace(/[^\w.-]+/g,"_");await ds(N,`${O}.aki`,".aki")}finally{setTimeout(()=>{se=!1},300)}}},tt=()=>{if(a.patchFileName)return!0;for(const p of e.patch.instruments)if(p.slots.some(N=>N.fn!==0))return!0;return!1},Fe=()=>{const p=t.querySelector("#btn-close");p&&(p.disabled=!tt())},Nt=p=>{const N=e.patch.instruments[p];if(!N)return;const O=N.name||`instrument ${String(p+1).padStart(2,"0")}`;confirm(`Remove "${O}" — clears the name, sample length and all slots. Cannot be undone with Ctrl+Z. Continue?`)&&(e.patch.instruments[p]=br(),De({kind:"structure",instrIdx:p}))},$t=(p,N)=>{const O=G=>Ni(G,p,N);a.activeIdx=O(a.activeIdx),a.selection={instrIdx:O(a.selection.instrIdx),slotIdx:a.selection.slotIdx},a.outputTarget={instrIdx:O(a.outputTarget.instrIdx),slotIdx:a.outputTarget.slotIdx},e.moveInstrument(p,N)},ut=()=>{cc(h,e.patch,a.activeIdx,{onPick:p=>Me(p,{play:!0}),onDelete:Nt,onMove:$t}),E(),Fe()};h.addEventListener("wheel",p=>{p.preventDefault(),ue(p.deltaY>0?1:-1,{play:!0})},{passive:!1});function St(p,N){const O=new Array(N.slotTaps.length);for(let G=0;G<N.slotTaps.length;G++)O[G]=tr(p,N,G);return O}let gt=null;const xt=p=>{gt&&clearTimeout(gt),gt=setTimeout(()=>{gt=null,Ge(),p&&ft()},gm)},Ge=()=>{const p=e.patch.instruments[a.activeIdx];if(p){if(X=K(a.activeIdx),W&&X){Js(W,St(p,X));const N=iu(W),O=new Map;for(const{instrIdx:G,host:ie}of N){let le=O.get(G);if(!le){const ye=e.patch.instruments[G];if(!ye)continue;le=St(ye,K(G)),O.set(G,le)}Js(ie,le)}}if(fe){const N=X?In(X.bytes):null,O=a.outputTarget.instrIdx===a.activeIdx&&a.outputTarget.slotIdx!=null&&X?tr(p,X,a.outputTarget.slotIdx):N,G=ii(p);fe.setSample(O,{loopOffset:p.loopOffset,loopLength:p.loopLength,showLoop:G,instrumentLength:p.sampleLength})}}},it=()=>{let p=X,N=e.patch.instruments[a.activeIdx];if(a.outputTarget.instrIdx!==a.activeIdx){if(N=e.patch.instruments[a.outputTarget.instrIdx],!N)return;p=K(a.outputTarget.instrIdx)}if(!p||!N)return;const O=fm(N,p,a.outputTarget.slotIdx);!O||O.length===0||n.play(O,bs(a.previewNote))},ft=()=>it(),De=(p,N={})=>{switch(p.kind){case"reset":e.events.emit({instrIdx:-1,kind:"reset"});break;case"structure":e.events.emit({instrIdx:p.instrIdx,kind:"structure"});break;case"select":ne(),ut();break}N.audition&&ft()},mt=()=>{X||Ge(),it()},nt=()=>{ae?.refresh()};A.addEventListener("click",()=>{a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},Le(),Ae(),nt(),Ge(),it()});const Te=vu(t);let Ke=null;n.onStateChange=p=>{p?Ke||(Ke=Te.begin("PLAYING")):(Ke?.(),Ke=null)},ae=gu(t,e,Te),e.events.on(p=>{if(p.kind==="reset"){x(),T(),ne(),ut();return}p.kind==="structure"&&(x(),T(),ut()),p.kind==="meta"&&ut(),p.kind==="meta"&&p.instrIdx<0&&p.coalesceKey?.field==="import.name"&&ne(),(p.instrIdx<0||p.instrIdx===a.activeIdx||a.outputTarget.instrIdx===p.instrIdx||ac(o,p.instrIdx).has(a.activeIdx))&&(p.kind==="structure"&&ne(),xt(p.instrIdx>=0))}),r.on(()=>{});const Ve=uc(t),me=hf(t);t.querySelector("#btn-export-code")?.addEventListener("click",()=>me.open(e.patch,a.activeIdx));const pe=Yf(t,{model:e,play:(p,N)=>n.play(p,N),sealUndo:()=>r.sealCoalesce()});t.querySelector("#btn-samples")?.addEventListener("click",()=>pe.open());const vt=rm(t);t.querySelector("#btn-about")?.addEventListener("click",()=>vt.open());const lt=t.querySelector("header"),Pe=t.querySelector(".menu"),we=t.querySelector("#menu-toggle"),Xe=t.querySelector(".menu-items"),We=p=>{Pe.classList.toggle("open",p),we.setAttribute("aria-expanded",p?"true":"false")},ct=()=>{Pe.classList.remove("collapsed");const p=Xe.scrollWidth>Xe.clientWidth+1;Pe.classList.toggle("collapsed",p),p||We(!1)};we.addEventListener("click",p=>{p.stopPropagation(),We(!Pe.classList.contains("open"))}),Xe.addEventListener("click",p=>{Pe.classList.contains("collapsed")&&p.target.closest("button")&&We(!1)}),document.addEventListener("click",p=>{Pe.classList.contains("open")&&!Pe.contains(p.target)&&We(!1)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>ct()).observe(lt),ct();const Je=window;Je.__funklangKeydown&&document.removeEventListener("keydown",Je.__funklangKeydown),Je.__funklangBeforeUnload&&window.removeEventListener("beforeunload",Je.__funklangBeforeUnload);const rt=p=>{if(p.defaultPrevented)return;const N=document.activeElement,O=p.target,G=ve=>!!ve&&(ve.isContentEditable||ve.tagName==="INPUT"||ve.tagName==="TEXTAREA"||ve.tagName==="SELECT"),ie=G(N)||G(O);if(p.key==="Escape"&&Ve.isOpen()){p.preventDefault(),Ve.hide();return}if(p.key==="?"&&!ie&&!p.ctrlKey&&!p.metaKey){p.preventDefault(),Ve.toggle();return}if((p.key===" "||p.code==="Space")&&!ie){p.preventDefault(),mt();return}const le=!t.querySelector("#revert-panel")?.classList.contains("hidden");if(!ie&&!le&&(p.key==="ArrowUp"||p.key==="ArrowDown")){p.preventDefault(),ue(p.key==="ArrowDown"?1:-1,{play:!0});return}if(p.ctrlKey||p.metaKey){if(p.key==="s"||p.key==="S"){p.preventDefault(),p.shiftKey?yt():bt();return}ie||(p.key==="z"||p.key==="Z"?p.shiftKey?(p.preventDefault(),r.redo()):(p.preventDefault(),r.undo()):(p.key==="y"||p.key==="Y")&&(p.preventDefault(),r.redo()))}};Je.__funklangKeydown=rt,document.addEventListener("keydown",rt);const wt=p=>{(a.patchFileName!==""||e.patch.instruments.some(O=>O.slots.length>0))&&(p.preventDefault(),p.returnValue="")};Je.__funklangBeforeUnload=wt,window.addEventListener("beforeunload",wt);const je=(p,N,O)=>{e.patch=Ba(N),jr(e.patch),a.patchFileName=p,a.patchFileHandle=O,u.textContent=a.patchFileName,a.activeIdx=Ur(e.patch),a.selection={instrIdx:a.activeIdx,slotIdx:null},a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},bm(e),De({kind:"reset"})};y.addEventListener("change",async()=>{const p=y.files?.[0];p&&je(p.name,new Uint8Array(await p.arrayBuffer()),void 0)}),yu(t,{onLoad:(p,N)=>je(p,N,void 0),onAfterLoad:()=>Ve.hide(),status:Te});let Ye=!1;t.querySelector("#btn-open").addEventListener("click",async()=>{if(!Ye){Ye=!0;try{const p=await sm(".akp","Klang patch");if(!p)return;je(p.name,p.bytes,p.handle)}finally{setTimeout(()=>{Ye=!1},300)}}});const Q=t.querySelector("#btn-close");Q.addEventListener("click",()=>{if(Q.disabled)return;const p=a.patchFileName||"this patch";confirm(`Close ${p}? Unsaved changes will be lost. (Autosaves stay available under REVERT AUTOSAVE.)`)&&(e.patch=fs(),a.patchFileName="",a.patchFileHandle=void 0,u.textContent="(no patch)",a.activeIdx=0,a.selection={instrIdx:0,slotIdx:null},a.outputTarget={instrIdx:0,slotIdx:null},De({kind:"reset"}))}),t.querySelector("#btn-play")?.addEventListener("click",()=>it()),t.addEventListener("click",p=>{const N=p.target;if(!N)return;const O=N.closest("button");if(O&&O instanceof HTMLElement){queueMicrotask(()=>O.blur());return}N.tagName==="SELECT"&&queueMicrotask(()=>N.blur())});let st=!1;const bt=async()=>{if(!st){st=!0;try{const p=ar(e.patch);if(a.patchFileHandle)try{await am(a.patchFileHandle,p);return}catch{}const N=a.patchFileName||"patch.akp",O=await ds(p,N,".akp");if(O){a.patchFileHandle=O;try{const G=await O.getFile();a.patchFileName=G.name,u.textContent=a.patchFileName}catch{}}}finally{setTimeout(()=>{st=!1},300)}}},yt=async()=>{if(!st){st=!0;try{const p=ar(e.patch),N=a.patchFileName||"patch.akp",O=await ds(p,N,".akp");if(O){a.patchFileHandle=O;try{const G=await O.getFile();a.patchFileName=G.name,u.textContent=a.patchFileName}catch{}}}finally{setTimeout(()=>{st=!1},300)}}};t.querySelector("#btn-save-as").addEventListener("click",()=>{yt()}),t.querySelector("#btn-save").addEventListener("click",()=>{bt()});const Lt=t.querySelector("#note-select");Lt.addEventListener("change",()=>{a.previewNote=Lt.value,wm(a.previewNote),ft()}),Kt(Lt);const pt=cm();if(pt&&Di(e.patch))try{e.patch=oi(pt),jr(e.patch),a.activeIdx=Ur(e.patch),a.selection={instrIdx:a.activeIdx,slotIdx:null},a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},De({kind:"reset"})}catch{}lm(()=>e.patch),dm(t,{getPatch:()=>e.patch,onRestore:p=>{e.patch=p,jr(e.patch),Vi(e.patch,a.activeIdx)&&(a.activeIdx=Ur(e.patch)),a.selection={instrIdx:a.activeIdx,slotIdx:null},a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},De({kind:"reset"},{audition:!0})}});const R=t.querySelector("#display-base");R.value=fc(),R.addEventListener("change",()=>{mc(R.value==="hex"?"hex":"dec")}),Kt(R),pc(()=>{De({kind:"select"})}),De({kind:"select"});const w=Object.create(e);w.moveInstrument=$t,window.__funklangModel=w}ym(document.getElementById("app"));
