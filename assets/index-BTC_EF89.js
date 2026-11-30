(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();class mi{listeners=new Set;on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(e){for(const n of[...this.listeners])n(e)}}const ir=47110815,hs=ir+1,Gt=31,xe=20,rn=16,Fe=12,On=8,$n=t=>`Sample_${t+1}`,pi=16,Mn=16,Sr=4,wa=6,hi=31,ya=`AmigaKlang - (c) Virgill
Left mouse button quits.`;function Pn(){return{outVar:0,fn:0,instance:0,freq:0,freqVal:0,gain:0,gainVal:0,width:0,widthVal:0,val1:0,val1Value:0,val2:0,val2Value:0}}const gi=8*1024;function xr(t=""){return{name:t,sampleLength:0,loopOffset:0,loopLength:0,slots:[]}}function _a(t){return{name:$n(t),data:new Int8Array(0),adpcm:!1}}function vi(){return{note:0,instrument:0,volume:0}}function bi(){return{speed:wa,rows:Array.from({length:Mn},()=>Array.from({length:Sr},vi))}}function gs(){const t=[];for(let r=0;r<Gt;r++)t.push(xr());const e=[];for(let r=0;r<Fe;r++)e.push(_a(r));const n=[];for(let r=0;r<pi;r++)n.push(bi());return{instruments:t,importedSamples:e,patterns:n,exeText:ya}}function bn(t,e){const n=t|0,r=Math.max(0,n-2)&-2,a=Math.max(0,e|0)+1&-2,o=Math.min(Math.max(a,0),r);return{off:o,len:n-o}}function wi(t){return 0}function yi(t){return t<=2?0:t-2&-2}function Lr(t,e){return t<=2?0:bn(t,e).off}function xs(t,e){return Math.max(0,t-e)}const lr=120,Cn=["t*(t>>5|t>>8)","t*(42&t>>10)","t*((t>>12|t>>8)&63&t>>4)","(t*5&t>>7)|(t*3&t>>10)","t*(t>>11&t>>8&123&t>>3)","(t>>7|t|t>>6)*10+4*(t&t>>13|t>>6)"],_i=new RegExp("[\\t\\n\\v\\f\\r \\u0085\\u00a0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000]"),Ls=t=>_i.test(t),Vs=t=>/[\p{L}\p{Nd}]/u.test(t),Ai=t=>/\p{L}/u.test(t),Ei=t=>/\p{Nd}/u.test(t),ki=new Set(["<<",">>","<=",">=","==","!=","&&","||"]),Ws=[["||"],["&&"],["|"],["^"],["&"],["==","!="],["<","<=",">",">="],["<<",">>"],["+","-"],["*","/","%"]],Si={"||":"LogOr","&&":"LogAnd","|":"Or","^":"Xor","&":"And","==":"Eq","!=":"Ne","<":"Lt","<=":"Le",">":"Gt",">=":"Ge","<<":"Shl",">>":"Shr","+":"Add","-":"Sub","*":"Mul","/":"Div","%":"Mod"};class Aa extends Error{}function xi(t){if(!/^[0-9]+$/.test(t))return null;const e=Number(t.replace(/^0+(?=.)/,""));return e<=2147483647?e:null}function Li(t){if(!/^[0-9a-fA-F]+$/.test(t))return null;const e=t.replace(/^0+/,"");return e.length>8?null:e.length===0?0:parseInt(e,16)|0}class Ri{constructor(e){this.s=e}pos=0;fail(e){return new Aa(`${e} at ${this.start()+1}`)}start(){let e=this.pos;for(;e<this.s.length&&Ls(this.s[e]);)e++;return e}peek(){const e=this.start();if(e>=this.s.length)return"";const n=this.s[e];if(Vs(n)){let r=e;for(;r<this.s.length&&Vs(this.s[r]);)r++;return this.s.substring(e,r)}if(e+1<this.s.length){const r=this.s.substring(e,e+2);if(ki.has(r))return r}return n}accept(e){return this.peek()!==e?!1:(this.pos=this.start()+e.length,!0)}expect(e){if(!this.accept(e))throw this.fail(this.peek()===""?`'${e}' missing`:`'${e}' expected`)}conditional(){const e=this.binary(0);if(!this.accept("?"))return e;const n=this.conditional();return this.expect(":"),xn("Cond",e,n,this.conditional())}binary(e){if(e===Ws.length)return this.unary();let n=this.binary(e+1);for(;;){const r=this.peek();if(!Ws[e].includes(r))break;this.accept(r),n=xn(Si[r],n,this.binary(e+1))}return n}unary(){return this.accept("-")?xn("Neg",this.unary()):this.accept("~")?xn("Not",this.unary()):this.accept("!")?xn("LogNot",this.unary()):this.accept("+")?this.unary():this.primary()}primary(){const e=this.peek();if(e==="")throw this.fail("formula incomplete");if(this.accept("(")){const n=this.conditional();return this.expect(")"),n}if(e==="t")return this.accept(e),{op:"T",value:0};if(Ei(e[0])){let n;if(e.substring(0,2).toLowerCase()!=="0x"?n=xi(e):n=e.length>2?Li(e.substring(2)):null,n===null)throw this.fail(`bad number '${e}'`);if(n>65535)throw this.fail(`number '${e}' too big (max. 65535)`);return this.accept(e),{op:"Const",value:n&65535}}throw this.fail(Ai(e[0])?`unknown name '${e}' (only t)`:`unexpected '${e}'`)}}function xn(t,e,n,r){const a={op:t,value:0,a:e,...n?{b:n}:{},...r?{c:r}:{}};return e.op==="Const"&&(!n||n.op==="Const")&&(!r||r.op==="Const")?{op:"Const",value:en(a,0)}:a}function Dn(t){const e=t??"";if([...e].every(r=>r.length===1&&Ls(r)))return{ok:!1,error:"empty formula"};if(e.length>lr)return{ok:!1,error:`longer than ${lr} characters`};const n=new Ri(e);try{const r=n.conditional();if(n.peek()!=="")throw n.fail(`unexpected '${n.peek()}'`);return{ok:!0,node:r}}catch(r){if(r instanceof Aa)return{ok:!1,error:r.message};throw r}}function Ea(t){const e=Dn(t);return e.ok?null:e.error}function ka(t,e){switch(t){case"Neg":return-e&65535;case"Not":return~e&65535;default:return e===0?1:0}}function Sa(t,e,n){switch(t){case"Mul":return e*n&65535;case"Div":return n!==0?Math.floor(e/n):0;case"Mod":return n!==0?e%n:0;case"Add":return e+n&65535;case"Sub":return e-n&65535;case"Shl":return(n&63)<16?e<<(n&63)&65535:0;case"Shr":return(n&63)<16?e>>(n&63):0;case"Lt":return e<n?1:0;case"Le":return e<=n?1:0;case"Gt":return e>n?1:0;case"Ge":return e>=n?1:0;case"Eq":return e===n?1:0;case"Ne":return e!==n?1:0;case"And":return e&n;case"Xor":return e^n;case"Or":return e|n;case"LogAnd":return e!==0&&n!==0?1:0;default:return e!==0||n!==0?1:0}}function en(t,e){switch(t.op){case"Const":return t.value;case"T":return e&65535;case"Neg":case"Not":case"LogNot":return ka(t.op,en(t.a,e));case"Cond":return en(t.a,e)===0?en(t.c,e):en(t.b,e);default:return Sa(t.op,en(t.a,e),en(t.b,e))}}function tn(t){switch(t.op){case"Const":{const e=t.value;return()=>e}case"T":return e=>e&65535;case"Neg":case"Not":case"LogNot":{const e=t.op,n=tn(t.a);return r=>ka(e,n(r))}case"Cond":{const e=tn(t.a),n=tn(t.b),r=tn(t.c);return a=>e(a)===0?r(a):n(a)}default:{const e=t.op,n=tn(t.a),r=tn(t.b);return a=>Sa(e,n(a),r(a))}}}function Ii(t,e){return((t&255)-128<<8<<16>>16)*(e&255)>>7<<16>>16}function xa(t){let e="";for(const n of t??"")n.length===1&&Ls(n)||(e+=n);return e}const Ni=[{value:0,label:"LP"},{value:1,label:"HP"},{value:2,label:"BP"},{value:3,label:"Notch"}],$i=[{value:0,label:"LP"},{value:1,label:"HP"}],Ci=[{value:0,label:"fwd"},{value:1,label:"rev"}],Rs=[{code:1,name:"vol",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!0}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:255,label:"gain"}}]},{code:2,name:"osc_saw",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:3,name:"osc_tri",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:4,name:"osc_sine",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:5,name:"osc_pulse",category:"osc",params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:1e4,label:"freq",scale:"pow"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}},{field:"widthVal",selector:"width",type:{kind:"var-or-const",min:0,max:127,label:"duty"}}]},{code:6,name:"osc_noise",category:"osc",params:[{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:7,name:"enva",category:"env",params:[{field:"val1Value",type:{kind:"const-int",min:0,max:127,label:"attack"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:8,name:"envd",category:"env",params:[{field:"val1Value",type:{kind:"const-int",min:0,max:127,label:"decay"}},{field:"val2Value",type:{kind:"const-int",min:0,max:127,label:"sustain"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:9,name:"add",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2"}}]},{code:10,name:"mul",category:"mix",params:[{field:"val1",type:{kind:"var-source",label:"in1",allowNone:!0}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:-32768,max:32830,label:"in2",display:"fractional"}}]},{code:11,name:"dly_cyc",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:12,name:"cmb_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:2047,label:"delay"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:13,name:"reverb",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"feedback"}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]},{code:14,name:"ctrl",category:"ctrl",description:"Scales an audio signal (-32768..32767) down to a 0..127 control range — useful for feeding an oscillator output into a filter cutoff or similar param input.",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}}]},{code:15,name:"sv_flt_n",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"reso"}},{field:"gain",type:{kind:"enum",options:Ni,label:"mode"}}]},{code:16,name:"distortion",category:"fx",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"gain"}}]},{code:17,name:"clone",category:"cross",crossInstrument:!0,params:[{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:-32768,max:32767,label:"transpose"}},{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"gainVal",type:{kind:"enum",options:Ci,label:"dir"}},{field:"val2Value",type:{kind:"const-int",min:0,max:32767,label:"offset"}}]},{code:18,name:"chordgen",category:"cross",crossInstrument:!0,params:[{field:"gain",type:{kind:"instr-ref",label:"source"}},{field:"freq",type:{kind:"const-int",min:0,max:12,label:"note1"}},{field:"width",type:{kind:"const-int",min:0,max:12,label:"note2"}},{field:"val1",type:{kind:"const-int",min:0,max:12,label:"note3"}},{field:"val2Value",selector:"val2",type:{kind:"var-or-const",min:0,max:127,label:"shift"}}]},{code:19,name:"sample_hold",category:"ctrl",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:127,label:"step"}}]},{code:20,name:"imported",category:"cross",description:"Plays one of the patch's 12 imported samples (fill them from SAMPLES in the top menu).",params:[{field:"gain",type:{kind:"sample-ref",label:"sample"}}]},{code:21,name:"onepole_flt",category:"filter",params:[{field:"val1",type:{kind:"var-source",label:"in",allowNone:!1}},{field:"freqVal",selector:"freq",type:{kind:"var-or-const",min:0,max:127,label:"cutoff"}},{field:"gain",type:{kind:"enum",options:$i,label:"mode"}}]},{code:22,name:"loop_gen",category:"cross",postRender:!0,params:[]},{code:23,name:"adsr",category:"env",params:[{field:"val2Value",type:{kind:"const-int",min:0,max:255,label:"attack"}},{field:"val1Value",type:{kind:"const-int",min:0,max:255,label:"decay"}},{field:"widthVal",type:{kind:"const-int",min:0,max:127,label:"sustain"}},{field:"freqVal",type:{kind:"const-int",min:0,max:255,label:"release"}},{field:"gainVal",type:{kind:"const-int",min:0,max:128,label:"gain"}}]},{code:24,name:"vocoder",category:"cross",description:"Vocoder — modulator × carrier. NOT IMPLEMENTED in funklang (no codegen case in synthnodes.h either). Not planned.",unsupported:!0,params:[{field:"val1",type:{kind:"var-source",label:"mod",allowNone:!1}},{field:"val2",type:{kind:"var-source",label:"carrier",allowNone:!1}}]},{code:25,name:"samplemixer",category:"cross",notInPicker:!0,description:"Sample Mixer (AmigaKlang V1.5) — mixes a pattern of the sequencer into this sample: 4 tracks, each note plays an instrument once (pitch relative to C-3, volume 00-40). Only instruments before this one can be used. funklang plays the patterns of a loaded patch but has no pattern editor.",params:[{field:"gainVal",type:{kind:"pattern-info",label:"pattern"}}]},{code:26,name:"bytebeat",category:"osc",description:"Bytebeat (AmigaKlang V1.5) — experimental: a formula over the sample number t makes the sound, e.g. t*(t>>5|t>>8). The low byte of the result is the sample. Integers of 16 bit without sign (0-65535, overflow wraps).",params:[{field:"gainVal",selector:"gain",type:{kind:"var-or-const",min:0,max:128,label:"gain"}}]}],Rr=new Map;for(const t of Rs)Rr.set(t.code,t);function Xt(t){return Rr.get(t)}function La(t){return Rr.get(t)?.crossInstrument===!0}function at(t){return Rr.get(t)?.postRender===!0}const Ti={1:{gainVal:128},2:{freqVal:50,gainVal:64},3:{freqVal:50,gainVal:64},4:{freqVal:50,gainVal:64},5:{freqVal:50,gainVal:64,widthVal:63},6:{gainVal:64},7:{val1Value:16,gainVal:64},8:{val1Value:16,val2Value:64,gainVal:64},9:{val1:1,val2Value:0},11:{gainVal:128},12:{gainVal:64},13:{val2Value:64,gainVal:64},15:{freqVal:16,val2Value:16},16:{gainVal:64},19:{gainVal:8},26:{gainVal:128,formula:Cn[0]}};function Ra(t,e){const n=Ti[e];return n?{...t,...n}:t}function Ia(t,e){const n=Xt(e),r=["freq","freqVal","gain","gainVal","width","widthVal","val1","val1Value","val2","val2Value"],a=new Set;if(n)for(const l of n.params)a.add(l.field),l.selector&&a.add(l.selector);const o={...t,fn:e};for(const l of r)a.has(l)||(o[l]=0);return e===26?t.fn!==26&&(o.gain=0,o.gainVal=128,o.formula=Cn[0]):delete o.formula,o}function Oi(t,e,n){return e===n?t:t===e?n:e<t&&t<=n?t-1:n<=t&&t<e?t+1:t}class Mi{constructor(e){this.patch=e}events=new mi;setSlotParam(e,n,r,a){const o=this.instr(e),l=o.slots[n];if(!l)throw new RangeError(`slot index out of range: ${n}`);a===void 0?delete l[r]:l[r]=a,r==="fn"&&a===22&&this.defaultLoop(o),r==="fn"||r==="outVar"?this.events.emit({instrIdx:e,kind:"structure"}):this.events.emit({instrIdx:e,kind:"param",coalesceKey:{instrIdx:e,slotIdx:n,field:String(r)}})}insertSlot(e,n,r){const a=this.instr(e);if(a.slots.length>=xe)throw new RangeError(`cannot insert: instrument already has ${xe} slots`);const o=Math.max(0,Math.min(n,a.slots.length));a.slots.splice(o,0,r),r.fn===22&&this.defaultLoop(a),this.events.emit({instrIdx:e,kind:"structure"})}defaultLoop(e){const n=Math.max(0,e.sampleLength>>1)&-2;e.loopOffset=n,e.loopLength=Math.max(0,e.sampleLength-n)}removeSlot(e,n){const r=this.instr(e);n<0||n>=r.slots.length||(r.slots.splice(n,1),this.events.emit({instrIdx:e,kind:"structure"}))}moveSlot(e,n,r){const a=this.instr(e);if(n<0||n>=a.slots.length)return;const[o]=a.slots.splice(n,1);if(!o)return;const l=Math.max(0,Math.min(r,a.slots.length));a.slots.splice(l,0,o),this.events.emit({instrIdx:e,kind:"structure"})}setInstrumentField(e,n,r){const a=this.instr(e);if(n==="sampleLength"&&typeof r=="number"){const l=r|0;r=Math.max(0,l-(l&1))}const o=a.sampleLength;if(a[n]=r,n==="sampleLength"){const l=a.sampleLength;o>0&&l>0&&a.loopOffset>0&&o!==l&&(a.loopOffset=Math.round(a.loopOffset*l/o));const d=Lr(a.sampleLength,a.loopOffset);d!==a.loopOffset&&(a.loopOffset=d);const p=Math.max(0,a.sampleLength-a.loopOffset);p!==a.loopLength&&(a.loopLength=p)}this.events.emit({instrIdx:e,kind:"meta",coalesceKey:{instrIdx:e,slotIdx:-1,field:String(n)}})}moveInstrument(e,n){const r=this.patch.instruments.length;if(e<0||e>=r||n<0||n>=r||e===n)return;const a=this.patch.instruments.slice(),[o]=this.patch.instruments.splice(e,1);if(!o)return;this.patch.instruments.splice(n,0,o);const l=new Map;for(let d=0;d<r;d++)l.set(d,this.patch.instruments.indexOf(a[d]));for(let d=0;d<r;d++){const p=this.patch.instruments[d];for(const m of p.slots){if(!La(m.fn))continue;const u=l.get(m.gain)??m.gain;m.gain=u<d?u:0}}for(const d of this.patch.patterns??[])for(const p of d.rows)for(const m of p)m.instrument>0&&m.instrument<=r&&(m.instrument=(l.get(m.instrument-1)??m.instrument-1)+1);this.events.emit({instrIdx:n,kind:"structure"})}setImport(e,n){const r=this.importSlot(e);r.name=this.uniqueImportName(e,n.name),r.data=n.data,r.adpcm=n.adpcm,this.events.emit({instrIdx:-1,kind:"structure"})}editImport(e,n,r){const a=this.importSlot(e);n.data&&(a.data=n.data),n.name!==void 0&&(a.name=this.uniqueImportName(e,n.name)),this.events.emit({instrIdx:-1,kind:"meta",coalesceKey:{instrIdx:-1,slotIdx:e,field:`import.${r}`}})}swapImports(e,n){if(e===n)return;const r=this.importSlot(e),a=this.importSlot(n),o=(d,p,m)=>d.name===$n(p)?{...d,name:$n(m)}:d,l=this.patch.importedSamples;l[e]=o(a,n,e),l[n]=o(r,e,n);for(const d of[e,n])l[d].name=this.uniqueImportName(d,l[d].name);for(const d of this.patch.instruments)for(const p of d.slots)p.fn===20&&(p.gain===e?p.gain=n:p.gain===n&&(p.gain=e));this.events.emit({instrIdx:-1,kind:"structure"})}uniqueImportName(e,n){const r=n.trim()||$n(e),a=l=>this.patch.importedSamples.some((d,p)=>p!==e&&d.name===l);let o=r;for(let l=2;a(o);l++)o=`${r} ${l}`;return o}setImportAdpcm(e,n){this.importSlot(e).adpcm=n,this.events.emit({instrIdx:-1,kind:"structure"})}clearImport(e){this.importSlot(e),this.patch.importedSamples[e]=_a(e),this.events.emit({instrIdx:-1,kind:"structure"})}importSlot(e){const n=this.patch.importedSamples[e];if(!n)throw new RangeError(`import slot out of range: ${e}`);return n}instr(e){if(e<0||e>=Gt)throw new RangeError(`instrument index out of range: ${e}`);const n=this.patch.instruments[e];if(!n)throw new RangeError(`instrument missing at index: ${e}`);return n}}const Pi=600;function Di(t,e){return t.instrIdx===e.instrIdx&&t.slotIdx===e.slotIdx&&t.field===e.field}class Vi{constructor(e,n={}){this.model=e,this.coalesceWindowMs=n.coalesceWindowMs??Pi,this.now=n.now??(()=>Date.now()),this.baseline=structuredClone(e.patch),e.events.on(r=>this.onEvent(r))}past=[];future=[];baseline;lastKey=null;lastEventAt=0;restoring=!1;coalesceWindowMs;now;listeners=new Set;on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}notify(){for(const e of[...this.listeners])e()}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}onEvent(e){if(this.restoring)return;const n=e,r=this.now(),a=n.kind==="param"||n.kind==="meta",o=a?n.coalesceKey??null:null;let l=!0;a&&o&&this.lastKey&&Di(o,this.lastKey)&&r-this.lastEventAt<=this.coalesceWindowMs&&(l=!1),l?(this.past.push(this.baseline),this.baseline=structuredClone(this.model.patch),this.future=[],this.lastKey=o):this.baseline=structuredClone(this.model.patch),this.lastEventAt=r}sealCoalesce(){this.lastKey=null}undo(){if(!this.canUndo())return;const e=this.past.pop();this.future.push(structuredClone(this.model.patch)),this.restore(e),this.lastKey=null}redo(){if(!this.canRedo())return;const e=this.future.pop();this.past.push(structuredClone(this.model.patch)),this.restore(e),this.lastKey=null}restore(e){this.restoring=!0;try{this.model.patch=structuredClone(e),this.baseline=structuredClone(e),this.model.events.emit({instrIdx:-1,kind:"reset"})}finally{this.restoring=!1}this.notify()}}const Wi=new TextEncoder,Fi=new TextDecoder("utf-8",{fatal:!0});class Na{bytes;off;view;constructor(e){this.bytes=e,this.off=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength)}get length(){return this.bytes.length}get eof(){return this.off>=this.bytes.length}need(e){if(this.off+e>this.bytes.length)throw new RangeError(`unexpected EOF: needed ${e} bytes at offset ${this.off} (have ${this.bytes.length-this.off})`);const n=this.off;return this.off+=e,n}u8(){const e=this.need(1);return this.view.getUint8(e)}i8(){const e=this.need(1);return this.view.getInt8(e)}i16(){const e=this.need(2);return this.view.getInt16(e,!0)}u16(){const e=this.need(2);return this.view.getUint16(e,!0)}i32(){const e=this.need(4);return this.view.getInt32(e,!0)}u32(){const e=this.need(4);return this.view.getUint32(e,!0)}bytes_(e){const n=this.need(e);return this.bytes.slice(n,n+e)}cstr(){let e=0,n=0;for(;;){const a=this.u8();if(e|=(a&127)<<n,!(a&128))break;if(n+=7,n>35)throw new RangeError(`malformed 7-bit length prefix at offset ${this.off}`)}const r=this.need(e);return Fi.decode(this.bytes.subarray(r,r+e))}}class $a{chunks=[];len=0;get length(){return this.len}push(e){this.chunks.push(e),this.len+=e.length}u8(e){const n=new Uint8Array(1);n[0]=e&255,this.push(n)}i8(e){const n=new Uint8Array(1);new DataView(n.buffer).setInt8(0,e),this.push(n)}i16(e){const n=new Uint8Array(2);new DataView(n.buffer).setInt16(0,e,!0),this.push(n)}u16(e){const n=new Uint8Array(2);new DataView(n.buffer).setUint16(0,e,!0),this.push(n)}i32(e){const n=new Uint8Array(4);new DataView(n.buffer).setInt32(0,e,!0),this.push(n)}u32(e){const n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,e,!0),this.push(n)}bytes_(e){this.push(new Uint8Array(e))}cstr(e){const n=Wi.encode(e);let r=n.length;const a=[];for(;r>=128;)a.push(r&127|128),r>>>=7;a.push(r&127),this.push(new Uint8Array(a)),this.push(new Uint8Array(n))}toUint8(){const e=new Uint8Array(this.len);let n=0;for(const r of this.chunks)e.set(r,n),n+=r.length;return e}}function wn(t){const e=[];for(let r=0;r<xe;r++)e.push(Pn());const n=t.slots.findIndex(r=>at(r.fn));for(let r=0;r<Math.min(xe,t.slots.length);r++)r!==n&&(n>=0&&r===15||(e[r]=t.slots[r]));return n>=0&&(e[15]=t.slots[n]),e}function Ca(t,e){for(let r=0;r<e.length;r++)r!==15&&at(e[r].fn)&&(e[r]=Pn());const n=bn(t.sampleLength,t.loopOffset);t.loopOffset=n.off,t.loopLength=n.len}function Is(t){return t.slots.some(e=>e.fn!==0)}function jr(t){const e=t.instruments.findIndex(Is);return e<0?0:e}function Ki(t){return!t.instruments.some(Is)}function Bi(t,e){const n=t.instruments[e];return!n||!Is(n)}function qi(t){return t.speed===wa&&t.rows.every(e=>e.every(n=>n.note===0&&n.instrument===0&&n.volume===0))}function zi(t){return t.patterns.some(e=>!qi(e))}function pn(t,e){const n=t.importedSamples[e];return!!n&&n.adpcm&&n.data.length>0}function Ta(t){for(let e=0;e<Fe;e++){if(pn(t,e))return!0;const n=t.importedSamples[e];if(e>=On&&n&&(n.data.length>0||n.name!==$n(e)))return!0}return!1}function Oa(t){return wn(t).slice(0,16).some(e=>e.fn===26)}const Ft=32767,cr=65535;function Ma(t,e){const n=t.importedSamples[e]?.data.length??0;return pn(t,e)?Math.trunc((n+1)/2):n}function sn(t){let e=0;for(let n=0;n<Fe;n++)e+=Ma(t,n);return e}function Ir(t){return wn(t)[15]?.fn===22}const Nr=t=>!!t&&t.sampleLength>2;function Ui(t){let e=0;for(let n=0;n<31;n++)Nr(t.instruments[n])&&(e=n);return e+1}const Pa=1364413249,Da=1296649025,Ns=1111640897,Va=1481919297,Vn=1,Wa=16;function $r(t,e){const n=t.i32();if(n>Vn)throw new Error(`This patch needs a newer AmigaKlang (${e} format ${n})`)}function Fa(t,e){t.cstr(e.name),t.i32(e.data.length),e.data.length>0&&t.bytes_(new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength))}function Ka(t,e){e.name=t.cstr();const n=t.bytes_(t.i32());e.data=new Int8Array(n.buffer,n.byteOffset,n.byteLength)}function Hi(t,e){t.i32(Pa),t.i32(Vn);for(const n of e.patterns){t.u8(n.speed);for(let r=0;r<Mn;r++)for(let a=0;a<Sr;a++){const o=n.rows[r][a];t.u8(o.note),t.u8(o.instrument),t.u8(o.volume)}}}function Gi(t,e){$r(t,"pattern");for(const n of e.patterns){n.speed=Math.min(Math.max(t.u8(),1),hi);for(let r=0;r<Mn;r++)for(let a=0;a<Sr;a++){const o=t.u8(),l=t.u8(),d=t.u8();n.rows[r][a]={note:o<=36?o:0,instrument:l<=31?l:0,volume:Math.min(d,64)}}}}function Xi(t,e){t.i32(Da),t.i32(Vn);for(let n=0;n<Fe;n++)t.u8(e.importedSamples[n].adpcm?1:0);for(let n=On;n<Fe;n++)Fa(t,e.importedSamples[n])}function ji(t,e){$r(t,"import");for(let n=0;n<Fe;n++)e.importedSamples[n].adpcm=t.u8()!==0;for(let n=On;n<Fe;n++)Ka(t,e.importedSamples[n])}function Ba(t,e){t.i32(Ns),t.i32(Vn);const n=[];for(const[r,a]of e){const o=wn(a);for(let l=0;l<Wa;l++){const d=o[l];d.fn===26&&n.push([r,l,d.formula??""])}}t.i32(n.length);for(const[r,a,o]of n)t.u8(r),t.u8(a),t.cstr(o)}function qa(t,e,n=-1){$r(t,"formula");const r=t.i32();for(let a=0;a<r;a++){let o=t.u8();const l=t.u8(),d=t.cstr();n>=0&&(o=n),o<Gt&&l<Wa&&e(o,l,d)}}function za(t,e,n){const r=t[e];r&&(t[e]={...r,formula:n})}function Yi(t,e){t.i32(Va),t.i32(Vn),t.cstr(e.exeText)}function Zi(t,e){$r(t,"text"),e.exeText=t.cstr()}function Ji(t,e){zi(e)&&Hi(t,e),Ta(e)&&Xi(t,e),e.instruments.some(Oa)&&Ba(t,e.instruments.map((n,r)=>[r,n])),e.exeText!==ya&&Yi(t,e)}function Qi(t,e,n){for(;!t.eof;)switch(t.i32()){case Pa:Gi(t,e);break;case Da:ji(t,e);break;case Ns:qa(t,(a,o,l)=>za(n[a],o,l));break;case Va:Zi(t,e);break;default:throw new Error("Error, unknown data after the imported samples")}}function el(t,e){const n={outVar:t.i32(),fn:t.i32(),instance:t.u8(),freq:t.i16(),freqVal:t.i16(),gain:t.u8(),gainVal:t.u8(),width:t.u8(),widthVal:t.u8(),val1:t.i16(),val1Value:t.i16(),val2:t.i16(),val2Value:t.i16()};return e.loopOffset=t.i32(),e.loopLength=t.i32(),n}function tl(t,e,n){t.i32(e.outVar),t.i32(e.fn),t.u8(e.instance),t.i16(e.freq),t.i16(e.freqVal),t.u8(e.gain),t.u8(e.gainVal),t.u8(e.width),t.u8(e.widthVal),t.i16(e.val1),t.i16(e.val1Value),t.i16(e.val2),t.i16(e.val2Value),t.i32(n.loopOffset),t.i32(n.loopLength)}function nl(t){return t.outVar===0&&t.fn===0&&t.instance===0&&t.freq===0&&t.freqVal===0&&t.gain===0&&t.gainVal===0&&t.width===0&&t.widthVal===0&&t.val1===0&&t.val1Value===0&&t.val2===0&&t.val2Value===0}function rl(t){const e=xr(t.cstr());e.sampleLength=t.i32();const n=[];for(let r=0;r<xe;r++)n.push(el(t,e));return Ca(e,n),{ins:e,raw:n}}function Ua(t){let e=t.length;for(;e>0&&nl(t[e-1]);)e--;return t.slice(0,e)}function sl(t,e){t.cstr(e.name),t.i32(e.sampleLength);const n=wn(e);for(const r of n)tl(t,r,e)}function Ha(t){const e=new Na(t),n=e.i32();if(n!==ir)throw new Error(`bad magic: got 0x${(n>>>0).toString(16)} expected 0x${ir.toString(16)} (.akp)`);const r=gs(),a=[];for(let o=0;o<Gt;o++){const l=rl(e);r.instruments[o]=l.ins,a.push(l.raw)}if(!e.eof)for(let o=0;o<On;o++)Ka(e,r.importedSamples[o]);Qi(e,r,a);for(let o=0;o<Gt;o++)r.instruments[o].slots=Ua(a[o]);return r}function dr(t){const e=new $a;if(e.i32(ir),t.instruments.length!==Gt)throw new Error(`expected ${Gt} instruments, got ${t.instruments.length}`);for(const n of t.instruments)sl(e,n);if(t.importedSamples.length!==Fe)throw new Error(`expected ${Fe} imported samples, got ${t.importedSamples.length}`);for(let n=0;n<On;n++)Fa(e,t.importedSamples[n]);return Ji(e,t),e.toUint8()}const ur=8+xe*33;function al(t,e){const n={outVar:t.i32(),fn:t.i32(),instance:t.u8(),freq:t.i16(),freqVal:t.i16(),gain:t.u8(),gainVal:t.u8(),width:t.u8(),widthVal:t.u8(),val1:t.i16(),val1Value:t.i16(),val2:t.i16(),val2Value:t.i16()};return e.loopOffset=t.i32(),e.loopLength=t.i32(),n}function ol(t,e,n){t.i32(e.outVar),t.i32(e.fn),t.u8(e.instance),t.i16(e.freq),t.i16(e.freqVal),t.u8(e.gain),t.u8(e.gainVal),t.u8(e.width),t.u8(e.widthVal),t.i16(e.val1),t.i16(e.val1Value),t.i16(e.val2),t.i16(e.val2Value),t.i32(n.loopOffset),t.i32(n.loopLength)}function il(t){if(t.length<ur)throw new Error(`Error, wrong file or corrupted (.aki is ${t.length} bytes, needs at least ${ur})`);const e=new Na(t),n=e.i32();if(n!==hs)throw new Error(`bad magic: got 0x${(n>>>0).toString(16)} expected 0x${hs.toString(16)} (.aki)`);const r=xr("");r.sampleLength=e.i32();const a=[];for(let o=0;o<xe;o++)a.push(al(e,r));if(!e.eof){if(e.i32()!==Ns)throw new Error("Error, wrong file or corrupted (unknown data after the .aki body)");qa(e,(o,l,d)=>za(a,l,d),0)}return Ca(r,a),r.slots=Ua(a),r}function ll(t,e=0){const n=new $a;n.i32(hs),n.i32(t.sampleLength);for(const r of wn(t))ol(n,r,t);if(n.length!==ur)throw new Error(`serializeAki produced ${n.length} bytes, expected ${ur}`);return Oa(t)&&Ba(n,[[e,t]]),n.toUint8()}function bt(t){return t=t|0,t>32767?32767:t<-32768?-32768:t}function ce(t){return t<<16>>16}function Ga(t){return t<0?ce(-t):t}function ht(t,e){return Math.imul(ce(t),ce(e&255))>>7}function Rt(t,e,n){return t>0&&t<=4?n[t]:ce(e)}function ct(t,e,n){return t>0&&t<=4?n[t]&255:e&255}function It(t,e){return e>=0&&e<=4?t[e]:0}const cl=(t,e,n,r,a)=>{const o=It(n,r.val1),l=ct(r.gain,r.gainVal,n);return ht(o,l)},dl=(t,e,n,r,a)=>{const o=Rt(r.freq,r.freqVal,n),l=ct(r.gain,r.gainVal,n),d=ce(t.counter_saw[e]+o);return t.counter_saw[e]=d,ht(d,l)},ul=(t,e,n,r,a)=>{const o=Rt(r.freq,r.freqVal,n),l=ct(r.gain,r.gainVal,n),d=ce(t.counter_tri[e]+o);t.counter_tri[e]=d;let p=d;return p<0&&(p=ce(65535-p)),p=ce(p-16384),p=ce(p<<1),ht(p,l)},fl=(t,e,n,r,a)=>{const o=Rt(r.freq,r.freqVal,n),l=ct(r.gain,r.gainVal,n),d=ce(t.counter_sine[e]+o);t.counter_sine[e]=d;let p=ce(d-16384),u=Math.imul(p,32767-Ga(p))>>16;return u=ce(u<<3),ht(u,l)},ml=(t,e,n,r,a)=>{const o=Rt(r.freq,r.freqVal,n),l=ct(r.gain,r.gainVal,n),d=ct(r.width,r.widthVal,n),p=ce(t.counter_pulse[e]+o);t.counter_pulse[e]=p;const m=d-63<<9,u=p<m?-32768:32767;return ht(u,l)},pl=(t,e,n,r,a)=>{const o=ct(r.gain,r.gainVal,n);t.noise_x1=t.noise_x1^t.noise_x2|0,t.noise_x3=t.noise_x3+t.noise_x2|0,t.noise_x2=t.noise_x2+t.noise_x1|0;const l=ce(t.noise_x3);return ht(l,o)},Xa=new Int16Array([32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16,16]),hl=(t,e,n,r,a)=>{const o=r.val1Value,l=ce(o)<<24>>24,d=l<0?0:l>127?127:l,p=Xa[d],m=ct(r.gain,r.gainVal,n);let u=Math.imul(a,p)>>8;return u>32767&&(u=32767),ht(u,m)},gl=(t,e,n,r,a)=>{const o=r.val1Value,l=ce(o)<<24>>24,d=l<0?0:l>127?127:l,p=Xa[d],m=r.val2Value,u=ce(m)<<24>>24,g=ce(u<<8),y=ct(r.gain,r.gainVal,n);let _=32767-(Math.imul(a,p)>>8);return _<=g&&(_=g),ht(_,y)},vl=(t,e,n,r,a)=>{const o=It(n,r.val1),l=Rt(r.val2,r.val2Value,n);return bt(o+l)},bl=(t,e,n,r,a)=>{const o=It(n,r.val1),l=Rt(r.val2,r.val2Value,n);return Math.imul(ce(o),ce(l))>>15},wl=(t,e,n,r,a)=>{const o=It(n,r.val1);let l=Rt(r.freq,r.freqVal,n);l>2047&&(l=2047);const d=r.val2>0&&r.val2<=4?n[r.val2]&255:r.val2Value&255,p=ct(r.gain,r.gainVal,n),m=e,u=m*2048,g=t.cmb_flt_n_i[m],y=u+g,_=t.buffern[y],E=ce(ht(_,d)),S=bt(o+E);t.buffern[y]=S;const N=S;let $=ce(g+1);return $>=l&&($=0),t.cmb_flt_n_i[m]=$,ht(N,p)},yl=(t,e,n,r,a)=>{const d=(It(n,r.val1)>>9)+64<<24>>24;return ce(d)},_l=(t,e,n,r,a)=>{const o=It(n,r.val1),l=Rt(r.freq,r.freqVal,n),d=r.val2>0&&r.val2<=4?n[r.val2]&255:r.val2Value&255,p=r.gain<<24>>24,m=e<<2;let u=t.filterBuffer[m+0],g=t.filterBuffer[m+1],y=t.filterBuffer[m+2];switch(u=bt(u+Math.imul(ce(y>>7),ce(l))),g=bt(o-u-Math.imul(ce(y>>7),ce(d))),y=bt(y+Math.imul(ce(g>>7),ce(l))),t.filterBuffer[m+0]=u,t.filterBuffer[m+1]=g,t.filterBuffer[m+2]=y,p){case 0:return u;case 1:return g;case 2:return y;case 3:return bt(g+y);default:return 0}},Al=(t,e,n,r,a)=>{const o=It(n,r.val1),l=ct(r.gain,r.gainVal,n);let d=bt(Math.imul(o,l)>>5);d=d>>1;const p=ce(d),m=Ga(p);let g=Math.imul(p,32767-m)>>16;return g=ce(g<<3),g},El=(t,e,n,r,a)=>{const o=It(n,r.val1),l=ct(r.gain,r.gainVal,n),d=ce(Math.imul(l,l)>>2);let p=t.counter_sh[e];return p===0&&(t.buffer_sh[e]=ce(o)),p===d&&(p=-1),t.counter_sh[e]=ce(p+1),t.buffer_sh[e]},kl=(t,e,n,r,a)=>{const o=It(n,r.val1),d=(r.freq>0&&r.freq<=4?n[r.freq]:r.freqVal)&255,p=r.gain<<24>>24,m=e<<2;let u=t.filterBuffer[m+3];const g=Math.imul(u>>7,d),y=Math.imul(o>>7,d);switch(u=bt(u-g+y),t.filterBuffer[m+3]=u,p){case 0:return u;case 1:return bt(o-u);default:return 0}};function Yr(t,e){return Math.trunc(t/e)|0}const Sl=(t,e,n,r,a)=>{const o=(r.val2Value<<8)+1,l=(r.val1Value<<8)+1,d=(r.freqVal<<8)+1,p=t.sampleLength-o-l-d,m=r.gainVal&255,u=ce(r.widthVal<<8),g=Math.imul(32767,m)<<1|0,y=Math.imul(u,m)<<1|0,_=o!==0?Yr(g,o):0,E=l!==0?Yr(g-y,l):0,S=d!==0?Yr(y,d):0;let N=t.ADSR_Value[e];switch(t.ADSR_Mode[e]){case 0:N=N+_|0,N>=g&&(N=g,t.ADSR_Mode[e]=1);break;case 1:N=N-E|0,N<=y&&(N=y,t.ADSR_Mode[e]=2);break;case 2:t.ADSR_SustainCounter[e]=t.ADSR_SustainCounter[e]+1|0,t.ADSR_SustainCounter[e]>p&&(t.ADSR_Mode[e]=3);break;case 3:N=N-S|0,N<0&&(N=0);break}return t.ADSR_Value[e]=N,N>>8},xl=(t,e,n,r,a)=>{const o=It(n,r.val1);let l=Rt(r.freq,r.freqVal,n);l>2047&&(l=2047);const d=ct(r.gain,r.gainVal,n),p=e,m=p*2048,u=t.dly_cyc_i[p];t.buffercyc[m+u]=ce(ht(o,d));let g=ce(u+1);return g>=l&&(g=0),t.dly_cyc_i[p]=g,t.buffercyc[m+g]},vs=144,bs=16,Ll=[557,593,641,677,709,743,787,809],ja=t=>16+t*8;function Rl(t,e){if(t===12)return[e];if(t===13){const n=ja(e);return[n,n+1,n+2,n+3,n+4,n+5,n+6,n+7]}return[]}function Il(){return{counter_saw:new Int16Array(xe),counter_tri:new Int16Array(xe),counter_sine:new Int16Array(xe),counter_pulse:new Int16Array(xe),counter_sh:new Int16Array(xe),buffer_sh:new Int16Array(xe),noise_x1:1732584193,noise_x2:-271733879,noise_x3:0,ADSR_Mode:new Int16Array(xe),ADSR_Value:new Int32Array(xe),ADSR_SustainCounter:new Int32Array(xe),filterBuffer:new Int16Array(xe*4),buffern:new Int16Array(vs*2048),buffercyc:new Int16Array(bs*2048),cmb_flt_n_i:new Int16Array(vs),dly_cyc_i:new Int16Array(bs),sampleLength:0,cloneBuffers:new Map,clonepos:new Float64Array(xe),patterns:[],instrIdx:0,mixSources:[],mixer:{src:new Int32Array(xe*4).fill(-1),pos:new Float64Array(xe*4),step:new Int32Array(xe*4),vol:new Int32Array(xe*4),last:new Int32Array(xe*4)},bytebeat:[],importedSamples:[],cloneWide:new Map,mixSourcesWide:[]}}const Nl=(t,e,n,r,a)=>{const o=It(n,r.val1),l=r.val2>0&&r.val2<=4?n[r.val2]&255:r.val2Value&255,d=ct(r.gain,r.gainVal,n);let p=0;for(let m=0;m<8;m++){const u=ja(e)+m,g=Ll[m],y=u*2048,_=t.cmb_flt_n_i[u],E=y+_,S=t.buffern[E],N=ce(ht(S,l)),$=bt(o+N);t.buffern[E]=$;let C=ce(_+1);C>=g&&(C=0),t.cmb_flt_n_i[u]=C,p=p+ce(ht($,d))|0}return bt(p)},$l=[[1,271,8],[2,287,8],[3,304,8],[4,322,8],[5,342,8],[6,362,8],[7,383,8],[8,203,7],[9,215,7],[10,228,7],[11,483,8],[12,-1,0]];function Ya(t,e,n,r){const a=t.freq&255,o=t.width&255,l=t.val1&255,d=t.val2>0&&t.val2<=4?e[t.val2]&255:t.val2Value&255;let p=r(n);for(const[m,u,g]of $l){if(a!==m&&o!==m&&l!==m)continue;const y=u===-1?n<<1:Math.imul(n,u)>>g;p=p+r(y+d)|0}return bt(p)}const Cl=(t,e,n,r,a)=>{const o=t.cloneBuffers.get(r.gain);if(!o)return 0;const l=o.length;return Ya(r,n,a,d=>d>=l||d<0?0:o[d]<<7)},Tl=(t,e,n,r,a)=>{const o=t.cloneWide.get(r.gain);if(!o)return 0;const l=o.length;return Ya(r,n,a,d=>d>=l||d<0?0:o[d]>>1)},Za=t=>65536+(t<0?t:2*t),Ol=(t,e,n,r,a)=>{const o=t.cloneBuffers.get(r.gain),l=o?o.length:0,d=Rt(r.freq,r.freqVal,n),p=Math.floor(t.clonepos[e]/65536),m=r.val2Value&65535;if(!o||p+m>=l)return 0;let u;if(r.gainVal===0)u=o[p+m]<<8;else if(r.gainVal===1){const g=l-p-m;u=g<l?o[g]<<8:0}else u=r.outVar>=0&&r.outVar<=4?n[r.outVar]:0;return t.clonepos[e]=t.clonepos[e]+Za(d),u},Ml=(t,e,n,r,a)=>{const o=t.cloneWide.get(r.gain),l=o?o.length:0,d=Rt(r.freq,r.freqVal,n),p=Math.floor(t.clonepos[e]/65536),m=r.val2Value&65535;if(!o||p+m>=l)return 0;let u;return r.gainVal===0?u=o[p+m]:r.gainVal===1?u=o[l-p-m-1]:u=r.outVar>=0&&r.outVar<=4?n[r.outVar]:0,t.clonepos[e]=t.clonepos[e]+Za(d),u},Ja=(t,e,n,r,a)=>{const o=r.gain,l=t.importedSamples[o];if(!l)return 0;const d=l.data;return a<0||a>=d.length?0:ce(d[a]<<8)},Pl=(t,e,n,r,a)=>{const l=t.importedSamples[r.gain]?.wide;return l?a<0||a>=l.length?0:l[a]:Ja(t,e,n,r,a)},Dl=(t,e,n,r,a)=>{const o=t.bytebeat[e];if(!o)return 0;const l=r.gain>0?(n[r.gain]??0)&255:r.gainVal&255;return Ii(o(a&65535),l)},Vl=[856,808,762,720,678,640,604,570,538,508,480,453];function Qa(t){const e=t%12,n=Math.floor(t/12)+1;let r=Math.trunc(70937892e-1/Vl[e]*2);return n===1&&(r=Math.trunc(r/4)),n===2&&(r=Math.trunc(r/2)),r}const Wl=24,$s=Qa(Wl),Cr=t=>Math.trunc(Math.max(1,t)*$s/50),Fl=t=>Mn*Cr(t),eo=t=>Math.trunc(65536*Qa(t-1)/$s);function to(t,e){const n=[],r=[0,0,0,0];for(let a=0;a<Mn;a++)for(let o=0;o<Sr;o++){const l=t.rows[a][o];if(l.instrument!==0&&(r[o]=l.instrument),l.note!==0){const d=r[o]-1;n.push({row:a,track:o,source:d>=0&&d<e?d:-1,step:eo(l.note),volume:l.volume})}}return n}function Kl(t){let e=0;for(const n of t.rows)for(const r of n)r.instrument>e&&(e=r.instrument);return e}const an=t=>t%16,no=t=>t>32767?32767:t<-32768?-32768:t;function ro(t,e,n,r){const a=t.mixer,o=t.patterns[an(n)],l=e*4;if(!o)return;const d=Cr(o.speed),p=Math.floor(r/d);if(p<16&&r%d===0)for(let m=0;m<4;m++){const u=o.rows[p][m];if(u.instrument!==0&&(a.last[l+m]=u.instrument),u.note!==0){const g=a.last[l+m]-1;a.src[l+m]=g>=0&&g<t.instrIdx?g:-1,a.pos[l+m]=0,a.step[l+m]=eo(u.note),a.vol[l+m]=u.volume}}}function so(t,e,n,r){const a=t.mixer,o=e*4;let l=0;for(let d=0;d<4;d++){const p=a.src[o+d];if(p<0)continue;const m=Math.floor(a.pos[o+d]/65536),u=n[p];if(!u||m>=u.length){a.src[o+d]=-1;continue}l+=u[m]*a.vol[o+d]*r,a.pos[o+d]=a.pos[o+d]+a.step[o+d]}return l}const Bl=(t,e,n,r,a)=>(ro(t,e,r.gainVal,a),no(so(t,e,t.mixSources,4))),ql=(t,e,n,r,a)=>(ro(t,e,r.gainVal,a),no(so(t,e,t.mixSourcesWide,1)>>6)),ao={1:cl,2:dl,3:ul,4:fl,5:ml,6:pl,7:hl,8:gl,9:vl,10:bl,11:xl,12:wl,13:Nl,14:yl,15:_l,16:Al,17:Ol,18:Cl,19:El,20:Ja,21:kl,23:Sl,24:()=>0,25:Bl,26:Dl},zl={...ao,17:Ml,18:Tl,20:Pl,25:ql};function Ul(t,e,n){const r=n|0,a=Math.max(0,Math.min(r,e|0));if(a<=0)return;const o=(e|0)+r-a,l=8388352/a|0;let d=0,p=8388352;for(let m=0;m<a;m++){const u=o+m,g=u-r;if(u>=0&&u<t.length&&g>=0){const y=(Math.imul(t[u],p>>8<<16>>16)+Math.imul(t[g],d>>8<<16>>16))*2;t[u]=y>>16}d+=l,p-=l}}function Hl(t,e,n){const r=n|0,a=Math.max(0,Math.min(r,e|0));if(a<=0)return;const o=(e|0)+r-a,l=8388352/a|0;let d=0,p=8388352;for(let m=0;m<a;m++){const u=o+m,g=u-r;u>=0&&u<t.length&&g>=0&&(t[u]=Math.imul(t[u],p>>8<<16>>16)+Math.imul(t[g],d>>8<<16>>16)>>15),d+=l,p-=l}}function Gl(t){for(const e of t)if(e.fn===22)return!0;return!1}const Xl=[57,57,57,57,77,102,128,153],fr=127,Fs=24576,oo=t=>Math.trunc((t+1)/2),jl=Int32Array.from(Xl),tr=(t,e,n)=>{const r=(2*(n&7)+1)*e>>3,a=n&8?t-r:t+r;return a<-32768?-32768:a>32767?32767:a},ws=(t,e)=>{const n=t*jl[e&7]>>6;return n<fr?fr:n>Fs?Fs:n};function Cs(t,e=t.length){const n=new Uint8Array(oo(e)),r=new Int32Array(e);for(let p=0;p<e;p++)r[p]=(t[p]<<8)+128;const a=(p,m,u)=>{if(p>=e)return 0;const g=r[p];let y=1/0;for(let _=0;_<16;_++){const E=g-tr(m,u,_),S=E*E;S<y&&(y=S)}return y},o=(p,m,u)=>{if(p>=e)return 0;const g=r[p];let y=1/0;for(let _=0;_<16;_++){const E=tr(m,u,_),S=g-E;let N=S*S;N<y&&(N+=a(p+1,E,ws(u,_)),N<y&&(y=N))}return y};let l=0,d=fr;for(let p=0;p<e;p++){const m=r[p];let u=0,g=1/0,y=l,_=d;for(let E=0;E<16;E++){const S=tr(l,d,E),N=ws(d,E),$=m-S;let C=$*$;C<g&&(C+=o(p+1,S,N),C<g&&(g=C,u=E,y=S,_=N))}l=y,d=_,n[p>>1]|=p&1?u:u<<4}return n}function io(t,e,n){let r=0,a=fr;for(let o=0;o<e;o++){const l=t[o>>1]??0,d=o&1?l&15:l>>4;r=tr(r,a,d),a=ws(a,d),n(o,r)}}function Yl(t,e){const n=new Int16Array(e);return io(t,e,(r,a)=>{n[r]=a}),n}function Zl(t,e){const n=new Int8Array(e);return io(t,e,(r,a)=>{n[r]=a>>8}),n}function Jl(t){return Zl(Cs(t),t.length)}const Ks=new WeakMap;function lo(t){if(!t)return;if(!t.adpcm||t.data.length===0)return t.data;let e=Ks.get(t.data);return e||(e=Jl(t.data),Ks.set(t.data,e)),e}const Bs=new WeakMap;function Ql(t){if(!t||!t.adpcm||t.data.length===0)return;let e=Bs.get(t.data);return e||(e=Yl(Cs(t.data),t.data.length),Bs.set(t.data,e)),e}const Zr=[1732584193,-271733879,0],co=()=>({noise:[Zr[0],Zr[1],Zr[2]],dci:new Int16Array(bs),cfi:new Int16Array(vs)});function ec(t){const e={noise:!1,dci:[],cfi:[]};return t.slots.forEach((n,r)=>{r>=16||(n.fn===6?e.noise=!0:n.fn===11?e.dci.push(r):(n.fn===12||n.fn===13)&&e.cfi.push(...Rl(n.fn,r)))}),e}function uo(){return{entries:new Map}}let tc=1;const qs=new WeakMap,Jr=t=>{let e=qs.get(t);return e===void 0&&(e=tc++,qs.set(t,e)),e};function nc(t,e,n,r,a,o){const l=[],d=[],p=[];for(const u of n.slots){if(u.fn===25){const g=t.patterns[an(u.gainVal)];p.push(g??null);const y=new Set;for(const _ of g?.rows??[])for(const E of _)E.instrument>0&&y.add(E.instrument-1);for(const _ of[...y].sort((E,S)=>E-S)){if(_>=e)continue;const E=o[_];p.push(_,E?Jr(E):0,t.instruments[_]?.sampleLength??0)}}if(u.fn===17||u.fn===18){const g=u.gain,y=g<e?o[g]:null;l.push(g,y?Jr(y):0,t.instruments[g]?.sampleLength??0)}else if(u.fn===20){const g=t.importedSamples[u.gain],y=g?.data;d.push(u.gain,y?Jr(y):0,y?.length??0,g?.adpcm?1:0)}}const m=[r.noise?a.noise.join(","):"",r.dci.map(u=>a.dci[u]).join(","),r.cfi.map(u=>a.cfi[u]).join(",")].join("|");return JSON.stringify([n.sampleLength,n.loopOffset,n.loopLength,n.slots,l,d,p,m])}function fo(t,e,n,r,a,o=!1){const l=Math.max(0,n.sampleLength),d=new Int16Array(l),p=n.slots.map(()=>new Int16Array(l)),m=Il();m.sampleLength=n.sampleLength,m.importedSamples=t.importedSamples.map(C=>{const O=lo(C);if(!O)return;const V=o?Ql(C):void 0;return V?{data:O,wide:V}:{data:O}}),m.noise_x1=r.noise[0],m.noise_x2=r.noise[1],m.noise_x3=r.noise[2],m.dly_cyc_i=r.dci,m.cmb_flt_n_i=r.cfi;const u=new Int8Array(l);for(const C of n.slots){if(C.fn!==17&&C.fn!==18)continue;const O=C.gain;if(m.cloneBuffers.has(O))continue;if(O===e){m.cloneBuffers.set(O,u);continue}const V=O>=0&&O<e?a[O]:null;m.cloneBuffers.set(O,V?V.bytes:new Int8Array(Math.max(0,t.instruments[O]?.sampleLength??0)))}if(o)for(const C of n.slots){if(C.fn!==17&&C.fn!==18)continue;const O=C.gain;if(m.cloneWide.has(O))continue;if(O===e){m.cloneWide.set(O,d);continue}const V=O>=0&&O<e?a[O]:null;m.cloneWide.set(O,V?V.sample:new Int16Array(Math.max(0,t.instruments[O]?.sampleLength??0)))}n.slots.some(C=>C.fn===25)&&(m.patterns=t.patterns,m.instrIdx=e,m.mixSources=Array.from({length:e},(C,O)=>a[O]?.bytes??null),o&&(m.mixSourcesWide=Array.from({length:e},(C,O)=>a[O]?.sample??null))),m.bytebeat=n.slots.map(C=>{if(C.fn!==26)return null;const O=Dn(C.formula);return O.ok?tn(O.node):null});const g=new Int16Array(5),y=[],_=[],E=[],S=[],N=[];for(let C=0;C<n.slots.length&&C<16;C++){const O=n.slots[C];if(O.fn===0||O.fn===22)continue;const V=(o?zl:ao)[O.fn];V&&(y.push(V),_.push(O),E.push(C),S.push(O.outVar>=0&&O.outVar<=4?O.outVar:0),N.push(p[C]))}const $=y.length;for(let C=0;C<l;C++){for(let V=0;V<$;V++){const F=y[V](m,E[V],g,_[V],C)<<16>>16;g[S[V]]=F,N[V][C]=F}const O=g[1];d[C]=O,u[C]=O>>8}return r.noise[0]=m.noise_x1,r.noise[1]=m.noise_x2,r.noise[2]=m.noise_x3,Gl(n.slots)&&(Ul(u,n.loopOffset,n.loopLength),o&&Hl(d,n.loopOffset,n.loopLength)),{sample:d,slotTaps:p,bytes:u}}function mo(t,e=30,n=uo()){const r=co(),a=[],o=Math.min(e,t.instruments.length-1,30);for(let l=0;l<=o;l++){const d=t.instruments[l];if(!d||d.sampleLength<=0){a.push(null),n.entries.delete(l);continue}const p=ec(d),m=nc(t,l,d,p,r,a),u=n.entries.get(l);if(u&&u.key===m){u.outNoise&&(r.noise=[...u.outNoise]),p.dci.forEach((y,_)=>{r.dci[y]=u.outDci[_]}),p.cfi.forEach((y,_)=>{r.cfi[y]=u.outCfi[_]}),a.push(u.result);continue}const g=fo(t,l,d,r,a);n.entries.set(l,{key:m,result:g,outNoise:p.noise?[...r.noise]:null,outDci:p.dci.map(y=>r.dci[y]),outCfi:p.cfi.map(y=>r.cfi[y])}),a.push(g)}return a}function po(t){const e=co(),n=[];for(let r=0;r<31;r++){const a=t.instruments[r];n.push(!a||a.sampleLength<=0?null:fo(t,r,a,e,n,!0))}return n.map(r=>r?.sample??new Int16Array(0))}const rc={sample:new Int16Array(0),slotTaps:[],bytes:new Int8Array(0)};function sc(t,e,n){if(!t.instruments[e])throw new RangeError(`instrument ${e} does not exist`);return mo(t,e,n)[e]??rc}function ac(){const t=window;return t.AudioContext??t.webkitAudioContext}function oc(){const t=navigator;try{t.audioSession&&(t.audioSession.type="playback")}catch{}}class ic{ctx;gain;currentSrc=void 0;playing=!1;onStateChange;setPlaying(e){this.playing!==e&&(this.playing=e,this.onStateChange?.(e))}ensure(){if(!this.ctx){const e=ac();if(!e)throw new Error("Web Audio API not available");oc(),this.ctx=new e,this.gain=this.ctx.createGain(),this.gain.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMaster(e){this.gain&&(this.gain.gain.value=e)}isPlaying(){return this.playing}play(e,n,r){const a=this.ensure();this.stop();const o=a.createBuffer(1,e.length,n),l=new Float32Array(e.length);for(let p=0;p<e.length;p++)l[p]=e[p]/32768;o.copyToChannel(l,0);const d=a.createBufferSource();d.buffer=o,r&&r.end>r.start&&(d.loop=!0,d.loopStart=r.start/n,d.loopEnd=r.end/n),d.connect(this.gain),d.onended=()=>{this.currentSrc===d&&(this.currentSrc=void 0,this.setPlaying(!1))},d.start(),this.currentSrc=d,this.setPlaying(!0)}stop(){if(this.currentSrc){try{this.currentSrc.stop()}catch{}this.currentSrc=void 0}this.setPlaying(!1)}}function lc(t,e){if(La(e.fn))return[e.gain];if(e.fn===25){const n=new Set;for(const r of t.patterns?.[an(e.gainVal)]?.rows??[])for(const a of r)a.instrument>0&&n.add(a.instrument-1);return[...n]}return[]}function zs(t){const e=new Map,n=new Map;for(let r=0;r<t.instruments.length;r++){const a=t.instruments[r];for(const o of a.slots)for(const l of lc(t,o)){if(l<0||l>=t.instruments.length||l===r)continue;let d=e.get(r);d||(d=new Set,e.set(r,d)),d.add(l);let p=n.get(l);p||(p=new Set,n.set(l,p)),p.add(r)}}return{sources:e,dependents:n}}function ho(t,e){return e>=0&&e<t}function cc(t,e){const n=new Set,r=[e];for(;r.length>0;){const a=r.pop(),o=t.dependents.get(a);if(o)for(const l of o)n.has(l)||(n.add(l),r.push(l))}return n}function Qr(t){for(const e of t.instruments){if(e.sampleLength<0&&(e.sampleLength=0),e.sampleLength&1&&(e.sampleLength-=1),e.sampleLength<=0){e.loopOffset=0,e.loopLength=0;continue}e.loopOffset=Lr(e.sampleLength,e.loopOffset),e.loopLength=xs(e.sampleLength,e.loopOffset)}}const es=t=>t.toString(16).toUpperCase().padStart(2,"0");function Ts(t,e,n){if(n.fn===25){const r=an(n.gainVal),a=t.patterns?.[r],o=a?Kl(a):0;if(o>e)return e!==0?`Pattern ${es(r)} uses instrument ${es(o)}, which is rendered after this one. Use instruments 01-${es(e)}.`:"The Sample Mixer can only mix instruments rendered before it: not available in instrument 1."}if(n.fn===26){const r=Ea(n.formula);if(r!==null)return`Formula: ${r}.`}return null}function dc(t){const e=[];return t.instruments.forEach((n,r)=>{n.slots.forEach((a,o)=>{const l=Ts(t,r,a);l!==null&&e.push(`Instrument ${String(r+1).padStart(2,"0")}, slot ${o+1}: ${l}`)})}),e}function uc(t,e){const n=t.instruments[e];if(!n)return!0;const r=new Set;for(const a of n.slots)a.fn!==0&&a.outVar>0&&r.add(a.outVar);for(const a of n.slots)if(a.fn!==0&&(!fc(a,e,r)||Ts(t,e,a)!==null))return!1;return!0}function fc(t,e,n){const r=Xt(t.fn);if(!r)return!0;for(const a of r.params)switch(a.type.kind){case"var-source":{const o=t[a.field];if(o===0){if(a.type.allowNone===!1)return!1;break}if(!n.has(o))return!1;break}case"var-or-const":{if(!a.selector)break;const o=t[a.selector];if(o>0&&!n.has(o))return!1;break}case"instr-ref":{const o=t[a.field];if(!ho(e,o))return!1;break}}return!0}function mc(t,e,n,r){t.innerHTML="";let a=null;for(let o=0;o<e.instruments.length;o++){const l=e.instruments[o],d=l.slots.reduce((_,E)=>_+(E.fn!==0?1:0),0),p=d>0&&!uc(e,o),m=document.createElement("li"),u=o===n;m.className="instr-row"+(d===0?" empty":"")+(p?" invalid":"")+(u?" active":""),p&&(m.title="This instrument has unwired or invalid inputs — see red dropdowns inside.");const g=d>0&&r.onDelete?'<button class="instr-del" data-instr-del title="Reset this instrument">✕</button>':"";m.innerHTML=`<span class="num">${String(o+1).padStart(2,"0")}</span><span class="name">${l.name||"—"}</span>`+g,m.addEventListener("click",_=>{_.target.closest("[data-instr-del]")||r.onPick(o)});const y=m.querySelector("[data-instr-del]");y&&y.addEventListener("click",_=>{_.stopPropagation(),r.onDelete?.(o)}),r.onMove&&(d>0&&(m.draggable=!0,m.addEventListener("dragstart",_=>{_.dataTransfer?.setData("text/plain",String(o)),_.dataTransfer&&(_.dataTransfer.effectAllowed="move"),m.classList.add("dragging")}),m.addEventListener("dragend",()=>{m.classList.remove("dragging"),document.querySelectorAll(".instr-row.drop-above, .instr-row.drop-below").forEach(_=>_.classList.remove("drop-above","drop-below"))})),m.addEventListener("dragover",_=>{_.preventDefault(),_.dataTransfer&&(_.dataTransfer.dropEffect="move");const E=m.getBoundingClientRect(),S=_.clientY-E.top<E.height/2;m.classList.toggle("drop-above",S),m.classList.toggle("drop-below",!S)}),m.addEventListener("dragleave",()=>{m.classList.remove("drop-above","drop-below")}),m.addEventListener("drop",_=>{_.preventDefault();const E=_.dataTransfer?.getData("text/plain");if(!E)return;const S=parseInt(E,10);if(!Number.isFinite(S))return;const N=m.getBoundingClientRect();let C=_.clientY-N.top<N.height/2?o:o+1;S===C||S===C-1||(C>S&&(C-=1),r.onMove?.(S,C))})),t.appendChild(m),u&&(a=m)}a&&a.scrollIntoView({block:"nearest",inline:"nearest"})}function pc(){return`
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
              <tr><td><kbd>Z</kbd>…<kbd>M</kbd>, <kbd>Q</kbd>…<kbd>P</kbd></td><td>Play the instrument at a note, like AmigaKlang's keyboard: the lower row (Z S X D C V G B H N J M , L . ; /) starts at C of the top bar's <strong>OCT</strong> (1–3), the upper row (Q 2 W 3 E R 5 T 6 Y 7 U I 9 O 0 P) one octave higher; <kbd>,</kbd> is C-3 at OCT 2. Notes stop at B-3. The note becomes the top bar's NOTE, so Space replays it. A loop-generator instrument loops while the key is held; anything else plays once. Not while typing in a field or with a popup open</td></tr>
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
              <tr><td>⬇ .mod · .mod into existing… · example song</td><td>A new ProTracker module, or pick one of yours: its song stays and all its sample data is replaced by the 31 instruments (V1.5's <em>Export samples to amiga mod</em>; the download keeps your file's name). Or choose one of AmigaKlang's 15 <strong>example songs</strong> and press ⬇ into song (with an example patch loaded, its own song is preselected)</td></tr>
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
      </div>`}function hc(t){const e=t.querySelector("#help-overlay"),n=t.querySelector("#help-close"),r=()=>!e.classList.contains("hidden"),a=()=>e.classList.add("hidden"),o=()=>e.classList.remove("hidden"),l=()=>r()?a():o();return t.querySelector("#btn-help").addEventListener("click",l),n.addEventListener("click",a),e.addEventListener("click",d=>{d.target===e&&a()}),{toggle:l,hide:a,isOpen:r}}let mr="dec";const ys=new Set;function gc(){return mr}function vc(t){if(t!==mr){mr=t;for(const e of ys)e()}}function bc(t){return ys.add(t),()=>{ys.delete(t)}}function un(t){return mr==="hex"?t<0?`-0x${(-t).toString(16).toUpperCase()}`:`0x${t.toString(16).toUpperCase()}`:String(t)}function wc(t){const e=t.trim();if(e==="")return NaN;const n=/^([+-]?)0x([0-9a-fA-F]+)$/.exec(e);if(n)return(n[1]==="-"?-1:1)*parseInt(n[2],16);const r=parseInt(e,10);return Number.isFinite(r)?r:NaN}function Hn(t,e,n){return Math.max(e,Math.min(n,t))}function hn(t){let e=t.min??0,n=t.max??255;const r=t.defaultValue??0;let a=n-e;const o=Math.max(1,Math.round(t.step??1));let l=t.scale==="pow"&&e>=0&&n>e;const d=Math.max(1e-4,t.scalePow??2),p=q=>{if(a<=0)return 0;if(l){const le=(Math.max(e,Math.min(n,q))-e)/a;return Math.pow(le,1/d)}return Hn((q-e)/a,0,1)},m=q=>{const le=Hn(q,0,1);return l?e+a*Math.pow(le,d):e+le*a},u=q=>{const le=q-e,$e=e+Math.round(le/o)*o;return Hn($e,e,n)};let g=u(t.value);const y=document.createElement("div");y.className="knob",y.innerHTML=`
    <span class="klabel"></span>
    <span class="kbar" tabindex="0" role="slider"></span>
    <span class="kval"></span>
  `;const _=y.querySelector(".klabel"),E=y.querySelector(".kbar"),S=y.querySelector(".kval");_.textContent=t.label;const N=()=>{const q=p(g);E.style.setProperty("--fill",`${q*100}%`),E.setAttribute("aria-valuenow",String(g)),E.setAttribute("aria-valuemin",String(e)),E.setAttribute("aria-valuemax",String(n)),S.textContent=un(g);const le=g<e||g>n;S.classList.toggle("out-of-range",le)},$=q=>{const le=u(q);le!==g&&(g=le,N(),t.onChange(g))},C=64,O=1e3,V=16,F=q=>Math.max(o,Math.round(q/o)*o),j=()=>F(a*.03),he=()=>F(Math.abs(g)*.03),B=()=>a<C?o:a>O?he():j(),Z=()=>B(),D=()=>V*B(),K=()=>o,x=()=>V*o,T=()=>B(),M=()=>V*B(),te=q=>{q.preventDefault();const le=q.deltaY<0?1:-1,$e=q.shiftKey?D():Z();$(g+$e*le)};y.addEventListener("wheel",te,{passive:!1});const oe=q=>{q.key==="ArrowUp"?(q.preventDefault(),$(g+(q.shiftKey?x():K()))):q.key==="ArrowDown"?(q.preventDefault(),$(g-(q.shiftKey?x():K()))):q.key==="ArrowRight"?(q.preventDefault(),$(g+(q.shiftKey?M():T()))):q.key==="ArrowLeft"&&(q.preventDefault(),$(g-(q.shiftKey?M():T())))};E.addEventListener("keydown",oe);const de=q=>{const le=E.getBoundingClientRect();if(le.width<=0)return g;const $e=Hn((q-le.left)/le.width,0,1);return m($e)};let Ne=!1,Se=null;const Ve=q=>{!Ne||q.pointerId!==Se||$(de(q.clientX))},me=q=>{q.pointerId===Se&&(Ne=!1,Se=null,E.removeEventListener("pointermove",Ve),E.removeEventListener("pointerup",me),E.removeEventListener("pointercancel",me))};E.addEventListener("pointerdown",q=>{if(q.pointerType==="touch"&&t.onTouchTune){q.preventDefault(),t.onTouchTune();return}if(q.button===0){q.preventDefault(),E.focus(),Ne=!0,Se=q.pointerId;try{E.setPointerCapture(q.pointerId)}catch{}$(de(q.clientX)),E.addEventListener("pointermove",Ve),E.addEventListener("pointerup",me),E.addEventListener("pointercancel",me)}}),E.addEventListener("contextmenu",q=>{q.preventDefault(),$(r)});const Le=()=>{if(y.querySelector("input.kedit"))return;const q=document.createElement("input");q.className="kedit",q.type="text",q.value=un(g),S.style.display="none",y.appendChild(q),q.focus(),q.select();let le=!1;const $e=()=>{if(le)return;le=!0;const qe=wc(q.value);Number.isFinite(qe)&&$(qe),q.remove(),S.style.display=""},ot=()=>{le||(le=!0,q.remove(),S.style.display="")};q.addEventListener("blur",$e),q.addEventListener("keydown",qe=>{qe.key==="Enter"?(qe.preventDefault(),$e()):qe.key==="Escape"&&(qe.preventDefault(),ot())})};return S.addEventListener("dblclick",Le),E.addEventListener("dblclick",Le),N(),{el:y,setValue(q){const le=u(q);le!==g&&(g=le,N())},getValue(){return g},setRange(q,le){e=q,n=Math.max(q,le),a=n-e,l=t.scale==="pow"&&e>=0&&n>e,g=u(g),N()},destroy(){y.remove()}}}const yc=65534;function _c(t,e,n,r={}){const a=e.patch.instruments[n];if(!a){t.innerHTML="";return}const o=String(n+1).padStart(2,"0"),l=a.slots.reduce((C,O)=>C+(O.fn!==0?1:0),0),d=l===0&&!a.name&&a.sampleLength===0;t.innerHTML=`
    <div class="instr-header">
      <div class="instr-title">
        <span class="label">INSTRUMENT</span>
        <span class="label" data-id="instr-num">${o}</span>
        <input data-id="instr-name" class="instr-name-input" value="${Ec(a.name)}" />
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
        <span class="pair badge" data-id="slot-badge">${l}/${rn}</span>
      </div>
    </div>
  `;const p=t.querySelector("[data-id=instr-name]"),m=t.querySelector("[data-id=instr-len-host]"),u=t.querySelector("[data-id=instr-menu]"),g=t.querySelector("[data-id=instr-menu-toggle]"),y=t.querySelector("[data-id=aki-import]"),_=t.querySelector("[data-id=aki-export]"),E=t.querySelector("[data-id=instr-remove]"),S=C=>{u.classList.toggle("open",C),g.setAttribute("aria-expanded",C?"true":"false"),C?document.addEventListener("pointerdown",N,!0):document.removeEventListener("pointerdown",N,!0)};function N(C){u.contains(C.target)||S(!1)}g.addEventListener("click",C=>{C.stopPropagation(),S(!u.classList.contains("open"))}),p.addEventListener("input",()=>{e.setInstrumentField(n,"name",p.value)}),Ac(p);const $=hn({label:"length",value:a.sampleLength,min:0,max:yc,step:2,onChange:C=>e.setInstrumentField(n,"sampleLength",C)});d&&($.el.classList.add("knob-disabled"),$.el.querySelector(".kbar")?.setAttribute("tabindex","-1"),$.el.style.pointerEvents="none"),m.appendChild($.el),r.onImportAki?y.addEventListener("click",()=>r.onImportAki?.()):y.disabled=!0,r.onExportAki?_.addEventListener("click",()=>r.onExportAki?.()):_.disabled=!0,r.onRemove?(E.addEventListener("click",()=>r.onRemove?.()),!a.slots.some(O=>O.fn!==0)&&!a.name&&a.sampleLength===0&&(E.disabled=!0)):E.disabled=!0}function Ac(t){t.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),t.blur())})}function Ec(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function Ct(t){const e=Math.round(t);return e<1024?`${e} B`:`${(e/1024).toFixed(1)} kB`}const kc=(()=>{const t={};for(const e of Rs)t[e.code]=e.name;return t})(),Sc={osc:"Oscillators",mix:"Mix",env:"Envelopes",filter:"Filters",fx:"FX",ctrl:"Control",cross:"Cross-instrument"},xc=["osc","mix","env","filter","fx","ctrl","cross"];function Lc(){const t=new Map;for(const e of Rs){if(e.notInPicker)continue;const n=t.get(e.category)??[];n.push(e),t.set(e.category,n)}return xc.map(e=>({title:Sc[e],defs:t.get(e)??[]})).filter(e=>e.defs.length>0)}function go(t,e){return new Promise(n=>{const r=document.createElement("div");r.className="op-picker-overlay";let a=!1;const o=y=>{a||(a=!0,document.removeEventListener("keydown",l),r.remove(),n(y))},l=y=>{y.key==="Escape"&&o(null)},d=document.createElement("div");d.className="op-picker",d.innerHTML='<div class="op-picker-title">PICK OPERATOR</div>';const p=document.createElement("div");p.className="op-picker-detail";const m="Hover an operator for details.";p.textContent=m;const u=(y,_)=>{if(p.classList.toggle("op-picker-detail-blocked",_!=null),_){p.textContent=`${y.name} — ✕ ${_}`;return}p.textContent=y.description?`${y.name} — ${y.description}`:y.name};for(const y of Lc()){const _=document.createElement("div");_.className="op-picker-group";const E=document.createElement("div");E.className="op-picker-group-title",E.textContent=y.title,_.appendChild(E);const S=document.createElement("div");S.className="op-picker-grid";for(const N of y.defs){const $=document.createElement("button");$.className="op-picker-btn",$.setAttribute("data-op-code",String(N.code));const C=document.createElement("span");C.className="op-picker-name",C.textContent=N.name,$.appendChild(C);const O=N.unsupported?null:e?.(N.code)??null,V=N.unsupported||O!=null;if(t&&!V){const F=document.createElement("span");F.className="op-picker-cost size-spin",F.textContent="⟳",$.appendChild(F),t(N.code).then(j=>{if(F.classList.remove("size-spin"),!j){F.textContent="";return}const he=B=>`${B<0?"−":"+"}${Ct(Math.abs(B))}`;F.innerHTML=`${he(j.cost)} <span class="size-dim">→ ${he(j.packed)}</span>`,F.title=`code ${he(j.cost)}, shrinkled ${he(j.packed)} — net change if you choose this op (each op is inlined per use).`}).catch(()=>{F.classList.remove("size-spin"),F.textContent=""})}N.description&&($.dataset.opDesc=N.description,$.title=N.description),V&&($.disabled=!0,$.classList.add("op-picker-card-unsupported"),O&&($.title=O)),$.addEventListener("mouseenter",()=>u(N,O)),$.addEventListener("focus",()=>u(N,O)),$.addEventListener("click",F=>{F.stopPropagation(),!V&&o(N.code)}),S.appendChild($)}_.appendChild(S),d.appendChild(_)}d.appendChild(p);const g=document.createElement("button");g.className="op-picker-cancel",g.textContent="Cancel",g.addEventListener("click",y=>{y.stopPropagation(),o(null)}),d.appendChild(g),r.appendChild(d),d.addEventListener("click",y=>y.stopPropagation()),r.addEventListener("click",()=>o(null)),document.addEventListener("keydown",l),document.body.appendChild(r)})}function vo(t,e){const n=new Set,r=new Set;for(let a=0;a<e&&a<t.slots.length;a++){const o=t.slots[a];if(o.fn===0)continue;o.outVar>0&&n.add(o.outVar);const l=Xt(o.fn);if(l){for(const d of l.params)if(d.type.kind==="var-source"){const p=o[d.field];p>0&&r.add(p)}else if(d.type.kind==="var-or-const"&&d.selector){const p=o[d.selector];p>0&&r.add(p)}}}for(let a=1;a<=4;a++)if(r.has(a))return a;for(let a=1;a<=4;a++)if(!n.has(a))return a;return 1}const Rc=["","vol","osc_saw","osc_tri","osc_sine","osc_pulse","osc_noise","enva","envd","add","mul","dly_cyc","cmb_flt_n","reverb","ctrl","sv_flt_n","distortion","","chordgen","sh","","onepole_flt","","adsr","vocoder","samplemixer","bytebeat"],Ic=["","v1","v2","v3","v4"],xt=t=>Ic[t]??"",Rn=(t,e)=>t<=0?String(e):xt(t);function Nc(t){let e=0;for(let n=0;n<31;n++)(t.instruments[n]?.sampleLength??0)>2&&(e=n);return e+1}function bo(t,e,n){const r=(t.val2Value<<8)+1,a=(t.val1Value<<8)+1,o=(t.freqVal<<8)+1,l=n-r-a-o,d=t.gainVal&255,p=t.widthVal<<8<<16>>16,m=32767*d<<1,u=p*d<<1,g=Math.trunc(m/r),y=Math.trunc((m-u)/a),_=Math.trunc(u/o);return`${e}, ${g}, ${y}, ${u}, ${l}, ${_}, ${m}`}function $c(t,e,n,r){const a=t.patterns[an(n.gainVal)],o=to(a,e);let l=`${r}, ${Cr(a.speed)}, ${o.length}`;for(const d of o)l+=`, ${d.row}, ${d.track}, ${d.source}, ${d.step}, ${d.volume}`;return l}function Cc(t,e,n){const r=Rn(t.gain,t.gainVal),a=Rn(t.freq,t.freqVal),o=Rn(t.val2,t.val2Value);switch(t.fn){case 1:case 16:return`${xt(t.val1)}, ${r}`;case 2:case 3:case 4:return`${e}, ${a}, ${r}`;case 5:return`${e}, ${a}, ${r}, ${Rn(t.width,t.widthVal)}`;case 6:return r;case 7:return`${e}, ${t.val1Value}, 0, ${r}`;case 8:return`${e}, ${t.val1Value}, ${t.val2Value}, ${r}`;case 9:case 10:return`${xt(t.val1)}, ${o}`;case 11:return`${e}, ${xt(t.val1)}, ${a}, ${r}`;case 12:return`${e}, ${xt(t.val1)}, ${a}, ${o}, ${r}`;case 13:return`${xt(t.val1)}, ${o}, ${r}`;case 14:return xt(t.val1);case 15:return`${e}, ${xt(t.val1)}, ${a}, ${o}, ${t.gain}`;case 18:return`${e}, ${t.gain}, ${t.freq}, ${t.width}, ${t.val1}, ${o}`;case 19:return`${e}, ${xt(t.val1)}, ${r}`;case 21:return`${e}, ${xt(t.val1)}, ${a}, ${t.gain}`;case 23:return bo(t,e,n);case 26:return`${r}, ${xa(t.formula)}`;default:return null}}const Tc=t=>t.freq<=0?t.freqVal!==0:!0;function wo(t){const e=Ta(t)?12:8;let r=Array.from({length:e},(o,l)=>`${t.importedSamples[l]?.data.length??0}${pn(t,l)?"a":""}`).join(", ")+`\r
`;const a=Nc(t);for(let o=0;o<a;o++){const l=t.instruments[o],d=wn(l),p=d[15]?.fn===22?"Y":"N";r+=`$ ${l.name}, ${l.sampleLength}, ${l.loopOffset}, ${l.loopLength}, ${p}\r
#\r
`;for(let m=0;m<16;m++){const u=d[m];if(!u||u.outVar===0||u.fn===22)continue;const g=`${xt(u.outVar)} = ${Rc[u.fn]??""}`;if(u.fn===17){const _=u.gainVal===0?"clone":"clone_reverse";r+=`${g}${_}(smp,${u.gain}, ${u.val2Value}`,Tc(u)&&(r+=`, ${Rn(u.freq,u.freqVal)}`),r+=`);\r
`;continue}if(u.fn===20){r+=`${g}imported_sample(smp,${u.gain});\r
`;continue}const y=u.fn===25?$c(t,o,u,m):Cc(u,m,l.sampleLength);if(y===null)throw new Error(`unsupported op fn=${u.fn} (instrument ${o+1}, slot ${m+1})`);r+=`${g}(${y});\r
`}r+=`\r
`}return r}function yo(){return{mulRightShifts:{"#64":"#1","#32":"#2","#16":"#3","#8":"#4","#4":"#5","#2":"#6","#1":"#7"},mulLeftShifts:{"#256":"#8","#128":"#7","#64":"#6","#32":"#5","#16":"#4","#8":"#3","#4":"#2","#2":"#1"},localLabel:"",instrumentName:[],instrumentLength:[],instrumentLengthInt:[],instrumentRepeatOffset:[],instrumentRepeatLength:[],instrumentLoop:[],sampleTotalLength:0,fineProgressLength:0,externalSampleLength:[],externalSampleLengthInt:[],externalSampleTotalLength:0,externalSampleAdpcm:[],externalDeltaLength:0,externalAdpcm:!1,usedAdpcm:!1,externalSlots:8,currentLargeBufferInstance:0,maxLargeBufferInstance:0,currentWordInstance:0,maxWordInstance:0,currentEnvDInstance:0,maxEnvdInstance:0,usedNoise:!1,useProgress:!0,useFineProgress:!0,wide:!1,unz:!1,unzInstruments:[],unzDepends:new Map}}function lt(){return`;----------------------------------------------------------------------------
`}function G(t){switch(t){case"v1":return"d0";case"v2":return"d1";case"v3":return"d2";case"v4":return"d3";case"smp":return"d7";default:return"#"+t}}function yn(t,e){const n=Number(t);return Number.isInteger(n)&&/^[+-]?\d+$/.test(t.trim())?String(n*e):"0"}const Oc=[32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16];function _o(t){return"#"+(Oc[t]<<8)}const Mc=[0,69376,73472,77824,82432,87552,92672,98048,103936,110080,116736,123648,131072];function ts(t){return"#"+Mc[t]}function pr(t){return(t>>>0).toString(16).padStart(8,"0")}function Pc(t,e,n){const r=G(e),a=G(n[0]),o=G(n[1]),l=Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?t.mulRightShifts[o]:"";let d="";return r!==a&&(d+=`				move.w	@VAL,@OR
`),o!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?d+=`				asr.w	@GS,@OR
`:(o.includes("#")||(d+=`				move.w	@GN,@TR1
`,d+=`				and.w	#255,@TR1
`),d+=`				muls	@TR1,@OR
`,d+=`				asr.l	#7,@OR
`)),d=o.includes("#")?d.replaceAll("@TR1",o):d.replaceAll("@TR1","d4"),d=d.replaceAll("@VAL",a),d=d.replaceAll("@GN",o),d=d.replaceAll("@GS",l),d.replaceAll("@OR",r)}function Dc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=G(n[1]),l=G(n[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"";let p="";return p+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l==="#128"?p+=`				move.w	AK_OpInstance+@IN(a5),@OR
`:Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?(p+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,p+=`				asr.w	@GS,@OR
`):(l.includes("#")||(p+=`				move.w	@GN,@TR1
`,p+=`				and.w	#255,@TR1
`),p+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,p+=`				muls	@TR1,@OR
`,p+=`				asr.l	#7,@OR
`),p=l.includes("#")?p.replaceAll("@TR1",l):p.replaceAll("@TR1","d4"),p=p.replaceAll("@IN",a),p=p.replaceAll("@FR",o),p=p.replaceAll("@GN",l),p=p.replaceAll("@GS",d),p=p.replaceAll("@OR",r),t.currentWordInstance++,p}function Vc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=G(n[1]),l=G(n[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"";let p="";return p+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l.includes("#")||(p+=`				move.w	@GN,@TR1
`,p+=`				and.w	#255,@TR1
`),p+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,p+="				bge.s	.TriNoInvert_"+t.localLabel+`
`,p+=`				not.w	@OR
`,p+=".TriNoInvert_"+t.localLabel+`
`,p+=`				sub.w	#16384,@OR
`,p+=`				add.w	@OR,@OR
`,l!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?p+=`				asr.w	@GS,@OR
`:(p+=`				muls	@TR1,@OR
`,p+=`				asr.l	#7,@OR
`)),p=l.includes("#")?p.replaceAll("@TR1",l):p.replaceAll("@TR1","d4"),p=p.replaceAll("@IN",a),p=p.replaceAll("@FR",o),p=p.replaceAll("@GN",l),p=p.replaceAll("@GS",d),p=p.replaceAll("@OR",r),t.currentWordInstance++,p}function Wc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=G(n[1]),l=G(n[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"";let p="";return p+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l.includes("#")||(p+=`				move.w	@GN,@TR1
`,p+=`				and.w	#255,@TR1
`),p+=`				move.w	AK_OpInstance+@IN(a5),@OR
`,p+=`				sub.w	#16384,@OR
`,p+=`				move.w	@OR,d5
`,p+="				bge.s	.SineNoAbs_"+t.localLabel+`
`,p+=`				neg.w	d5
`,p+=".SineNoAbs_"+t.localLabel+`
`,p+=`				move.w	#32767,d6
`,p+=`				sub.w	d5,d6
`,p+=`				muls	d6,@OR
`,p+=`				swap	@OR
`,p+=`				asl.w	#3,@OR
`,l!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?p+=`				asr.w	@GS,@OR
`:(p+=`				muls	@TR1,@OR
`,p+=`				asr.l	#7,@OR
`)),p=l.includes("#")?p.replaceAll("@TR1",l):p.replaceAll("@TR1","d4"),p=p.replaceAll("@IN",a),p=p.replaceAll("@FR",o),p=p.replaceAll("@GN",l),p=p.replaceAll("@GS",d),p=p.replaceAll("@OR",r),t.currentWordInstance++,p}function Fc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=G(n[1]),l=G(n[2]),d=Object.prototype.hasOwnProperty.call(t.mulRightShifts,l)?t.mulRightShifts[l]:"",p=G(n[3]);let m="";if(m+=`				add.w	@FR,AK_OpInstance+@IN(a5)
`,l.includes("#")||(m+=`				move.w	@GN,@TR2
`,m+=`				and.w	#255,@TR2
`),p.includes("#")){if(Number.parseInt(p.replace("#",""),10)!==63){const u=p.indexOf("#");m+="				cmp.w	#(("+(p.slice(0,u)+p.slice(u+1))+`-63)<<9),AK_OpInstance+@IN(a5)
`}}else p===l?m+=`				move.w	@TR2,@TR1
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
`)),m=m.replaceAll("@TR1","d4"),m=l.includes("#")?m.replaceAll("@TR2",l):m.replaceAll("@TR2","d5"),m=m.replaceAll("@IN",a),m=m.replaceAll("@FR",o),m=m.replaceAll("@DC",p),m=m.replaceAll("@GN",l),m=m.replaceAll("@GS",d),m=m.replaceAll("@OR",r),t.currentWordInstance++,m}function Kc(t,e,n){const r=G(e),a=G(n[0]),o=Object.prototype.hasOwnProperty.call(t.mulRightShifts,a)?t.mulRightShifts[a]:"";let l="";return l+=`				move.l	AK_NoiseSeeds+0(a5),d4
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
`)),l=a.includes("#")?l.replaceAll("@TR1",a):l.replaceAll("@TR1","d4"),l=l.replaceAll("@GN",a),l=l.replaceAll("@GS",o),l=l.replaceAll("@OR",r),t.usedNoise=!0,l}function Bc(t,e,n){const r=G(e),a=G(n[0]),o=G(n[1]);let l="";return r===a?l+=`				add.w	@V2,@OR
`:r===o?l+=`				add.w	@V1,@OR
`:(l+=`				move.w	@V1,@OR
`,l+=`				add.w	@V2,@OR
`),l=l+"				bvc.s	.AddNoClamp_"+t.localLabel+`
`,l+=`				spl		@OR
`,l+=`				ext.w	@OR
`,l+=`				eor.w	#$7fff,@OR
`,l=l+".AddNoClamp_"+t.localLabel+`
`,l=l.replaceAll("@OR",r),l=l.replaceAll("@V1",a),l.replaceAll("@V2",o)}function qc(t,e,n){const r=G(e),a=G(n[0]),o=G(n[1]);let l="";return r===a?l+=`				muls	@V2,@OR
`:r===o?l+=`				muls	@V1,@OR
`:(l+=`				move.w	@V1,@OR
`,l+=`				muls	@V2,@OR
`),l+=`				add.l	@OR,@OR
`,l+=`				swap	@OR
`,l=l.replaceAll("@OR",r),l=l.replaceAll("@V1",a),l.replaceAll("@V2",o)}function zc(t,e,n){const r=G(e),a=G(n[0]);let o="";return r!==a&&(o+=`				move.w	@IR,@OR
`),o+=`				moveq	#9,d4
`,o+=`				asr.w	d4,@OR
`,o+=`				add.w	#64,@OR
`,o=o.replaceAll("@OR",r),o.replaceAll("@IR",a)}function Uc(t,e,n){const r=G(e),a=String(t.currentEnvDInstance*4),o=_o(Number.parseInt(n[1],10)),l=Number.parseInt(n[2],10)<<24,d="#"+(Number.parseInt(n[2],10)<<24),p=G(n[3]),m=Object.prototype.hasOwnProperty.call(t.mulRightShifts,p)?t.mulRightShifts[p]:"";let u="";return p.includes("#")||(u+=`				move.w	@GN,@TR1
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
`,p!=="#128"&&(Object.prototype.hasOwnProperty.call(t.mulRightShifts,p)?u+=`				asr.w	@GS,@OR
`:(u+=`				muls	@TR1,@OR
`,u+=`				asr.l	#7,@OR
`)),u=p.includes("#")?u.replaceAll("@TR1",p):u.replaceAll("@TR1","d4"),u=u.replaceAll("@IN",a),u=u.replaceAll("@GN",p),u=u.replaceAll("@GS",m),u=u.replaceAll("@OR",r),u=u.replaceAll("@DV",o),u=u.replaceAll("@SV",d),t.currentEnvDInstance++,u}function Hc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=_o(Number.parseInt(n[1],10)),l="#"+(Number.parseInt(n[2],10)<<24),d=G(n[3]),p=Object.prototype.hasOwnProperty.call(t.mulRightShifts,d)?t.mulRightShifts[d]:"";let m="";return d.includes("#")||(m+=`				move.w	@GN,@TR1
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
`)),m=d.includes("#")?m.replaceAll("@TR1",d):m.replaceAll("@TR1","d4"),m=m.replaceAll("@IN",a),m=m.replaceAll("@GN",d),m=m.replaceAll("@GS",p),m=m.replaceAll("@OR",r),m=m.replaceAll("@AV",o),m=m.replaceAll("@SV",l),t.currentWordInstance+=2,m}function Gc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=G(n[1]),l=G(n[2]),d=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?t.mulLeftShifts[l]:"",p=G(n[3]),m=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,p)?t.mulLeftShifts[p]:"",u=n[4];let g="";switch(g+=`				move.w	AK_OpInstance+AK_BPF+@IN(a5),d5
`,g+=`				asr.w	#7,d5
`,g+=`				move.w	d5,d6
`,g=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?g+`				asl.w	@CS,d5
`:(l.includes("#"),g+`				muls	@CO,d5
`),g+=`				move.w	AK_OpInstance+AK_LPF+@IN(a5),d4
`,g+=`				add.w	d5,d4
`,g=g+"				bvc.s	.NoClampLPF_"+t.localLabel+`
`,g+=`				spl		d4
`,g+=`				ext.w	d4
`,g+=`				eor.w	#$7fff,d4
`,g=g+".NoClampLPF_"+t.localLabel+`
`,g+=`				move.w	d4,AK_OpInstance+AK_LPF+@IN(a5)
`,Object.prototype.hasOwnProperty.call(t.mulLeftShifts,p)?(g+=`				asl.w	@RS,d6
`,g+=`				ext.l	d6
`):p.includes("#")?g+=`				muls	@RE,d6
`:(g+=`				move.w	@RE,d5
`,g+=`				and.w	#255,d5
`,g+=`				muls	d5,d6
`),g+=`				move.w	@VL,d5
`,g+=`				ext.l	d5
`,g+=`				ext.l	d4
`,g+=`				sub.l	d4,d5
`,g+=`				sub.l	d6,d5
`,g+=`				cmp.l	#32767,d5
`,g=g+"				ble.s	.NoClampMaxHPF_"+t.localLabel+`
`,g+=`				move.w	#32767,d5
`,g=g+"				bra.s	.NoClampMinHPF_"+t.localLabel+`
`,g=g+".NoClampMaxHPF_"+t.localLabel+`
`,g+=`				cmp.l	#-32768,d5
`,g=g+"				bge.s	.NoClampMinHPF_"+t.localLabel+`
`,g+=`				move.w	#-32768,d5
`,g=g+".NoClampMinHPF_"+t.localLabel+`
`,g+=`				move.w	d5,AK_OpInstance+AK_HPF+@IN(a5)
`,g+=`				asr.w	#7,d5
`,g=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?g+`				asl.w	@CS,d5
`:(l.includes("#"),g+`				muls	@CO,d5
`),g+=`				add.w	AK_OpInstance+AK_BPF+@IN(a5),d5
`,g=g+"				bvc.s	.NoClampBPF_"+t.localLabel+`
`,g+=`				spl		d5
`,g+=`				ext.w	d5
`,g+=`				eor.w	#$7fff,d5
`,g=g+".NoClampBPF_"+t.localLabel+`
`,g+=`				move.w	d5,AK_OpInstance+AK_BPF+@IN(a5)
`,u){case"0":g+=`				move.w	AK_OpInstance+AK_LPF+@IN(a5),@OR
`;break;case"1":g+=`				move.w	AK_OpInstance+AK_HPF+@IN(a5),@OR
`;break;case"2":g+=`				move.w	d5,@OR
`;break;case"3":g+=`				move.w	AK_OpInstance+AK_HPF+@IN(a5),@OR
`,g+=`				add.w	@OR,@OR
`,g=g+"				bvc.s	.NoClampMode3_"+t.localLabel+`
`,g+=`				spl		@OR
`,g+=`				ext.w	@OR
`,g+=`				eor.w	#$7fff,@OR
`,g=g+".NoClampMode3_"+t.localLabel+`
`;break}return g=g.replaceAll("@IN",a),g=g.replaceAll("@VL",o),g=g.replaceAll("@CO",l),g=g.replaceAll("@CS",d),g=g.replaceAll("@RE",p),g=g.replaceAll("@RS",m),g=g.replaceAll("@OR",r),t.currentWordInstance+=3,g}function Xc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=G(n[1]),l=G(n[2]),d=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,l)?t.mulLeftShifts[l]:"",p=n[3];let m="";return m+=`				move.w	AK_OpInstance+@IN(a5),d5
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
`,p==="0"?m+=`				move.w	d5,@OR
`:p==="1"&&(o!==r&&(m+=`				move.w	@VL,@OR
`),m+=`				sub.w	d5,@OR
`,m=m+"				bvc.s	.NoClampOPFMode1_"+t.localLabel+`
`,m+=`				spl		@OR
`,m+=`				ext.w	@OR
`,m+=`				eor.w	#$7fff,@OR
`,m=m+".NoClampOPFMode1_"+t.localLabel+`
`),m=m.replaceAll("@IN",a),m=m.replaceAll("@VL",o),m=m.replaceAll("@CO",l),m=m.replaceAll("@CS",d),m=m.replaceAll("@OR",r),t.currentWordInstance++,m}function jc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=t.currentLargeBufferInstance*4096,l=String(o),d=G(n[1]),p=G(n[2]),m=p.includes("#"),u=G(n[3]),g=Object.prototype.hasOwnProperty.call(t.mulRightShifts,u)?t.mulRightShifts[u]:"";let y="";return y+=`				move.w	@VL,d4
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
`),y=y.replaceAll("@IN1",a),y=y.replaceAll("@IN2",l),y=y.replaceAll("@VL",d),y=y.replaceAll("@DL",p),y=y.replaceAll("@GN",u),y=y.replaceAll("@GS",g),y=y.replaceAll("@OR",r),t.currentLargeBufferInstance++,t.currentWordInstance++,y}function Yc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=t.currentLargeBufferInstance*4096,l=String(o),d=G(n[1]),p=G(n[2]),m=p.includes("#"),u=G(n[3]),g=Object.prototype.hasOwnProperty.call(t.mulRightShifts,u)?t.mulRightShifts[u]:"",y=G(n[4]),_=Object.prototype.hasOwnProperty.call(t.mulRightShifts,y)?t.mulRightShifts[y]:"";let E="";return o===0?E+=`				move.l	a1,a4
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
`,E=E.replaceAll("@IN1",a),E=E.replaceAll("@IN2",l),E=E.replaceAll("@VL",d),E=E.replaceAll("@DL",p),E=E.replaceAll("@GN",y),E=E.replaceAll("@GS",_),E=E.replaceAll("@FB",u),E=E.replaceAll("@FS",g),E=E.replaceAll("@OR",r),t.currentLargeBufferInstance++,t.currentWordInstance++,E}function Zc(t,e,n){const r=G(e),a=G(n[0]),o=G(n[1]),l=Object.prototype.hasOwnProperty.call(t.mulRightShifts,o)?t.mulRightShifts[o]:"",d=G(n[2]),p=Object.prototype.hasOwnProperty.call(t.mulRightShifts,d)?t.mulRightShifts[d]:"",m=[557,593,641,677,709,743,787,809];let u="";u+=`				move.l	d7,-(sp)
`,u+=`				sub.l	a6,a6
`;for(let g=0;g<8;g++){const y=String(t.currentWordInstance*2),_=t.currentLargeBufferInstance*4096,E=String(_),S="#"+m[g];_===0?u+=`				move.l	a1,a4
`:_<32767?u+=`				lea		@IN2(a1),a4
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
`,u=u+"				bvc.s	.ReverbAddNoClamp_"+t.localLabel+"_"+g+`
`,u+=`				spl		d4
`,u+=`				ext.w	d4
`,u+=`				eor.w	#$7fff,d4
`,u=u+".ReverbAddNoClamp_"+t.localLabel+"_"+g+`
`,u+=`				move.w	d4,(a4,d5.w)
`,u+=`				addq.w	#2,d5
`,u+=`				cmp.w	@DL<<1,d5
`,u=u+"				ble.s	.NoReverbReset_"+t.localLabel+"_"+g+`
`,u+=`				moveq	#0,d5
`,u=u+".NoReverbReset_"+t.localLabel+"_"+g+`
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
`,u=u.replaceAll("@IN1",y),u=u.replaceAll("@IN2",E),u=u.replaceAll("@VL",a),u=u.replaceAll("@DL",S),u=u.replaceAll("@GN",d),u=u.replaceAll("@GS",p),u=u.replaceAll("@FB",o),u=u.replaceAll("@FS",l),u=u.replaceAll("@OR",r),t.currentLargeBufferInstance++,t.currentWordInstance++}return u+=`				move.l	a6,d7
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
`,u.replaceAll("@OR",r)}function Jc(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=String(t.currentWordInstance*2+2),l=G(n[1]),d=G(n[2]);let p="";const m=d.includes("#");let u="";if(!m)u+=`				move.w	@STR,d4
`,u+=`				and.w	#255,d4
`,u+=`				muls	d4,d4
`,u+=`				asr.l	#2,d4
`;else{const g=Number.parseInt(n[2],10);p="#"+(g*g>>2)}return u+=`				sub.w	#1,AK_OpInstance+@IN1(a5)
`,u=u+"				bge.s	.SHNoStore_"+t.localLabel+`
`,u+=`				move.w	@VL,AK_OpInstance+@IN2(a5)
`,u=m?u+`				move.w	@STI,AK_OpInstance+@IN1(a5)
`:u+`				move.w	d4,AK_OpInstance+@IN1(a5)
`,u=u+".SHNoStore_"+t.localLabel+`
`,u+=`				move.w	AK_OpInstance+@IN2(a5),@OR
`,u=u.replaceAll("@IN1",a),u=u.replaceAll("@IN2",o),u=u.replaceAll("@STR",d),u=u.replaceAll("@STI",p),u=u.replaceAll("@VL",l),u=u.replaceAll("@OR",r),t.currentWordInstance+=2,u}function Qc(t,e,n){const r=G(e),a=G(n[0]),o=G(n[1]),l=Object.prototype.hasOwnProperty.call(t.mulLeftShifts,o)?t.mulLeftShifts[o]:"";let d="";return d+=`				move.w	@VL,d5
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
`,d=d.replaceAll("@VL",a),d=d.replaceAll("@GN",o),d=d.replaceAll("@GS",l),d.replaceAll("@OR",r)}function ed(t,e,n){const r=t.currentWordInstance*2,a=String(r),o=String(r+4),l=String(r+6),d=G(e),p=G(n[1]),m=G(n[2]),u=G(n[3]),g=G(n[4]),y=G(n[5]),_=G(n[6]),E=t.localLabel;let S="";return S+=`				move.l	AK_OpInstance+@IN1(a5),@OR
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
`,S=S.replaceAll("@IN1",a),S=S.replaceAll("@IN2",o),S=S.replaceAll("@IN3",l),S=S.replaceAll("@AA",p),S=S.replaceAll("@DA",m),S=S.replaceAll("@SLEV",u),S=S.replaceAll("@SLEN",g),S=S.replaceAll("@RA",y),S=S.replaceAll("@PV",_),S=S.replaceAll("@OR",d),t.currentWordInstance+=5,S}function td(t,e,n){const r=G(e),a=String(t.currentWordInstance*2),o=yn(n[1],4),l=ts(Number.parseInt(n[2],10)),d=ts(Number.parseInt(n[3],10)),p=ts(Number.parseInt(n[4],10)),m=G(n[5]),u=m.includes("#")?Number.parseInt(n[5],10):0,g=rd(t,n[1],[Number.parseInt(n[2],10),Number.parseInt(n[3],10),Number.parseInt(n[4],10)],m),y=g[1]||g[2]||g[3];if(t.wide)return nd(t,r,a,o,[l,d,p],m,u,g);let _="";_+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,(g[0]||y)&&(_+=`				move.l	AK_SmpLen+@BS(a5),a6
`),g[0]&&(_+=`				moveq	#0,d6
`,_+=`				cmp.l	a6,d7
`,_=_+"				bge.s	.ChordEnd0_"+t.localLabel+`
`),_+=`				move.b	(a4,d7.l),d6
`,_+=`				ext.w	d6
`,g[0]&&(_=_+".ChordEnd0_"+t.localLabel+`
`),m.includes("#")?u!==0&&(u<=8?(_+=`				addq.w	@SH,a4
`,y&&(_+=`				subq.w	@SH,a6
`)):(_+=`				add.w	@SH,a4
`,y&&(_+=`				sub.w	@SH,a6
`))):(_+=`				move.w	@SH,d4
`,_+=`				and.w	#255,d4
`,_+=`				add.w	d4,a4
`,y&&(_+=`				sub.w	d4,a6
`)),_+=`				moveq	#0,d4
`;const E=(S,N)=>{_+=`				move.w	AK_OpInstance+AK_CHORD${S}+@IN(a5),d4
`,_+=`				add.l	@N${S},AK_OpInstance+AK_CHORD${S}+@IN(a5)
`,N&&(_+=`				cmp.l	a6,d4
`,_=_+`				bge.s	.ChordEnd${S}_`+t.localLabel+`
`),_+=`				move.b	(a4,d4.l),d5
`,_+=`				ext.w	d5
`,_+=`				add.w	d5,d6
`,N&&(_=_+`.ChordEnd${S}_`+t.localLabel+`
`)};return l!=="#0"&&E(1,g[1]),d!=="#0"&&d!==l&&E(2,g[2]),p!=="#0"&&p!==l&&p!==d&&E(3,g[3]),_+=`				move.w	#255,d5
`,_+=`				cmp.w	d5,d6
`,_=_+"				blt.s	.NoClampMaxChord_"+t.localLabel+`
`,_+=`				move.w	d5,d6
`,_=_+"				bra.s	.NoClampMinChord_"+t.localLabel+`
`,_=_+".NoClampMaxChord_"+t.localLabel+`
`,_+=`				not.w	d5
`,_+=`				cmp.w	d5,d6
`,_=_+"				bge.s	.NoClampMinChord_"+t.localLabel+`
`,_+=`				move.w	d5,d6
`,_=_+".NoClampMinChord_"+t.localLabel+`
`,_+=`				asl.w	#7,d6
`,_+=`				move.w	d6,@OR
`,_=_.replaceAll("@OR",r),_=_.replaceAll("@IN",a),_=_.replaceAll("@BS",o),_=_.replaceAll("@SH",m),_=_.replaceAll("@N1",l),_=_.replaceAll("@N2",d),_=_.replaceAll("@N3",p),t.currentWordInstance+=6,_}function nd(t,e,n,r,a,o,l,d){const p=d[1]||d[2]||d[3];let m="";m+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,(d[0]||p)&&(m+=`				move.l	AK_SmpLen+@BS(a5),a6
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
`,p&&(m+="				sub.w	#"+l+`,a6
`)):(m+=`				move.w	@SH,d4
`,m+=`				and.w	#255,d4
`,m+=`				add.w	d4,a4
`,m+=`				add.w	d4,a4
`,p&&(m+=`				sub.w	d4,a6
`));for(let u=0;u<3;u++){if(a[u]==="#0"||u>=1&&a[u]===a[0]||u===2&&a[u]===a[1])continue;const g="AK_OpInstance+AK_CHORD"+(u+1)+"+@IN(a5)";m+=`				moveq	#0,d4
`,m+="				move.w	"+g+`,d4
`,m+="				add.l	"+a[u]+","+g+`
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
`,m=m.replaceAll("@OR",e),m=m.replaceAll("@IN",n),m=m.replaceAll("@BS",r),m=m.replaceAll("@SH",o),t.currentWordInstance+=6,m}function rd(t,e,n,r){const a=[0,271,287,304,322,342,362,383,406,430,456,483,512],o=[!0,!0,!0,!0],l=t.instrumentLengthInt.length-1,d=/^-?\d+$/.test(e)?Number.parseInt(e,10):-1;if(d<0||d>=l)return o;const p=t.instrumentLengthInt[l],m=t.instrumentLengthInt[d],u=r.includes("#")?Number.parseInt(r.substring(1),10):255;o[0]=p>m;for(let g=0;g<3;g++)o[g+1]=Math.trunc((p-1)*a[n[g]]/256)>=m-u;return o}function hr(t,e,n,r){return t.wide?"				add.l	"+e+`,a4
				move.w	`+(n===""?"":String(Number.parseInt(n,10)*2))+"(a4,"+e+".l),"+r+`
`:"				move.b	"+n+"(a4,"+e+".l),"+r+`
				asl.w	#8,`+r+`
`}function sd(t,e,n){if(n.length>3&&n[3]!=="0")return Ao(t,e,n,!1);const r=G(e),a=yn(n[1],4),o=G(n[2]),l=o.includes("#")?Number.parseInt(n[2],10):0;let d="";return l>0&&(d+=`				move.l	d7,d6
`,d=l>8?d+`				add.l	@OS,d6
`:d+`				addq.l	@OS,d6
`),d+=`				moveq	#0,@OR
`,d=l<=0?d+`				cmp.l	AK_SmpLen+@BS(a5),d7
`:d+`				cmp.l	AK_SmpLen+@BS(a5),d6
`,d=d+"				bge.s	.NoClone_"+t.localLabel+`
`,d+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,d+=hr(t,l>0?"d6":"d7","","@OR"),d=d+".NoClone_"+t.localLabel+`
`,d=d.replaceAll("@OR",r),d=d.replaceAll("@BS",a),d.replaceAll("@OS",o)}function ad(t,e,n){if(n.length>3&&n[3]!=="0")return Ao(t,e,n,!0);const r=G(e),a=yn(n[1],4),o=G(n[2]),l=o.includes("#")?Number.parseInt(n[2],10):0;let d="";return d+=`				move.l	d7,d6
`,l>0&&(d=l>8?d+`				add.l	@OS,d6
`:d+`				addq.l	@OS,d6
`),d+=`				moveq	#0,@OR
`,d+=`				cmp.l	AK_SmpLen+@BS(a5),d6
`,d=d+"				bge.s	.NoCloneR_"+t.localLabel+`
`,d+=`				move.l	AK_SmpAddr+@BS+4(a5),a4
`,d+=`				neg.l	d6
`,d+=hr(t,"d6","-1","@OR"),d=d+".NoCloneR_"+t.localLabel+`
`,d=d.replaceAll("@OR",r),d=d.replaceAll("@BS",a),d.replaceAll("@OS",o)}function Ao(t,e,n,r){const a=G(e),o=yn(n[1],4),l=G(n[2]),d=l.includes("#")?Number.parseInt(n[2],10):0,p=G(n[3]),m=String(t.currentWordInstance*2);let u="";if(p.includes("#")||(u+=`				move.w	@TR,d5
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
`,!p.includes("#"))u+=`				add.l	d5,AK_OpInstance+@IN(a5)
`;else{const g=Number.parseInt(n[3],10);u=u+"				add.l	#"+(65536+(g<0?g:2*g))+`,AK_OpInstance+@IN(a5)
`}return r?(u+=`				move.l	AK_SmpAddr+@BS+4(a5),a4
`,u+=`				neg.l	d6
`,u+=hr(t,"d6","-1","@OR")):(u+=`				move.l	AK_SmpAddr+@BS(a5),a4
`,u+=hr(t,"d6","","@OR")),u=u+".NoCloneT_"+t.localLabel+`
`,u=u.replaceAll("@OR",a),u=u.replaceAll("@BS",o),u=u.replaceAll("@OS",l),u=u.replaceAll("@TR",p),u=u.replaceAll("@IN",m),t.currentWordInstance+=2,u}function od(t,e,n){const r=G(e),a=yn(n[1],4),o=parseInt(n[1],10);if(o<t.externalSampleAdpcm.length&&t.externalSampleAdpcm[o])return id(t,r,a);let l="";return l+=`				moveq	#0,@OR
`,l+=`				cmp.l	AK_ExtSmpLen+@BS(a5),d7
`,l=l+"				bge.s	.NoCloneIS_"+t.localLabel+`
`,l+=`				move.l	AK_ExtSmpAddr+@BS(a5),a4
`,l+=`				move.b	(a4,d7.l),@OR
`,l+=`				asl.w	#8,@OR
`,l=l+".NoCloneIS_"+t.localLabel+`
`,l=l.replaceAll("@OR",r),l.replaceAll("@BS",a)}function id(t,e,n){const r=t.currentWordInstance*2;t.usedAdpcm=!0;let a="";return a+=`				moveq	#0,@OR
`,a+=`				cmp.l	AK_ExtSmpLen+@BS(a5),d7
`,a=a+"				bge.s	.NoAdpcmIS_"+t.localLabel+`
`,a+=`				move.l	AK_ExtSmpAddr+@BS(a5),a4
`,a+=`				lea		AK_OpInstance+@IN(a5),a6
`,a+=`				bsr		AK_AdpcmNext
`,a+=`				move.w	d6,@OR
`,t.wide||(a+=`				clr.b	@OR
`),a=a+".NoAdpcmIS_"+t.localLabel+`
`,a=a.replaceAll("@OR",e),a=a.replaceAll("@BS",n),a=a.replaceAll("@IN",String(r)),t.currentWordInstance+=2,a}function ld(t,e,n,r){const a=yn(r,4),o=Number.parseInt(e,10),l=Number.parseInt(n,10),d=Math.min(o,l);if(d<=0)return`				; no crossfade: the loop starts at the beginning of the sample
`;const p=l+o-d,m=Math.trunc(8388352/d);t.fineProgressLength+=d;let u="";u+=d<=127?`				moveq	#@FD,d7
`:`				move.l	#@FD,d7
`,u+=`				move.l	AK_SmpAddr+@IN(a5),a0
`;const g=t.wide?p*2:p,y=t.wide?o*2:o;return u=g>=32768?u+`				add.l	#@ST,a0
`:u+`				lea		@ST(a0),a0
`,y<=32768?u+=`				lea		-@RL(a0),a1
`:(u+=`				move.l	a0,a1
`,u+=`				sub.l	#@RL,a1
`),u+=`				moveq	#0,d4
`,u+=`				move.l	#32767<<8,d5
`,u+=`				move.l	#@DT,d6
`,u=u+".LoopGen_"+r+`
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
`,u=u+"				bne.s	.LoopGen_"+r+`
`,u=u.replaceAll("@IN",a),u=u.replaceAll("@FD",String(d)),u=u.replaceAll("@ST",String(g)),u=u.replaceAll("@RL",String(y)),u.replaceAll("@DT",String(m))}function cd(t,e,n){const r=G(e),a=parseInt(n[1],10),o=parseInt(n[2],10),l=t.currentWordInstance*2,d=y=>"AK_OpInstance+"+(l+y)+"(a5)",p=y=>4+y*20,m=new Map,u=[!1,!1,!1,!1];for(let y=0;y<o;y++){const _=3+y*5,E=[0,1,2,3,4].map(S=>parseInt(n[_+S],10));m.has(E[0])||m.set(E[0],[]),m.get(E[0]).push(E),u[E[1]]=!0}let g="";g+="				tst.w	"+d(0)+`
`,g+="				bne.w	.MixNoRow_"+t.localLabel+`
`,g+="				move.w	"+d(2)+`,d4
`,g+=`				cmp.w	#16,d4
`,g+="				bhs.w	.MixNoRow_"+t.localLabel+`
`,g+="				addq.w	#1,"+d(2)+`
`,g+="				move.w	#"+a+","+d(0)+`
`;for(const y of[...m.keys()].sort((_,E)=>_-E)){g+="				cmp.w	#"+y+`,d4
`,g+="				bne.w	.MixRow"+y+"_"+t.localLabel+`
`;for(const _ of m.get(y)){const E=p(_[1]);if(_[2]<0){g+="				clr.l	"+d(E+4)+`
`;continue}g+="				move.l	AK_SmpAddr+"+_[2]*4+"(a5),"+d(E)+`
`,g+="				move.l	AK_SmpLen+"+_[2]*4+"(a5),"+d(E+4)+`
`,g+="				clr.l	"+d(E+8)+`
`,g+="				move.l	#"+_[3]+","+d(E+12)+`
`,g+="				move.w	#"+_[4]+","+d(E+16)+`
`}g+=".MixRow"+y+"_"+t.localLabel+`
`}g+=".MixNoRow_"+t.localLabel+`
`,g+="				subq.w	#1,"+d(0)+`
`,g+=`				moveq	#0,d5
`;for(let y=0;y<4;y++){if(!u[y])continue;const _=p(y);g+="				move.l	"+d(_+8)+`,d6
`,g+=`				clr.w	d6
`,g+=`				swap	d6
`,g+="				cmp.l	"+d(_+4)+`,d6
`,g+="				bge.s	.MixVoice"+y+"_"+t.localLabel+`
`,g+="				move.l	"+d(_)+`,a4
`,t.wide?(g+=`				add.l	d6,a4
`,g+=`				move.w	(a4,d6.l),d4
`):(g+=`				move.b	(a4,d6.l),d4
`,g+=`				ext.w	d4
`),g+="				muls	"+d(_+16)+`,d4
`,g+=`				add.l	d4,d5
`,g+="				move.l	"+d(_+12)+`,d6
`,g+="				add.l	d6,"+d(_+8)+`
`,g+=".MixVoice"+y+"_"+t.localLabel+`
`}return g+=t.wide?`				asr.l	#6,d5
`:`				asl.l	#2,d5
`,g+=`				cmp.l	#32767,d5
`,g+="				ble.s	.MixNoMax_"+t.localLabel+`
`,g+=`				move.w	#32767,d5
`,g+="				bra.s	.MixDone_"+t.localLabel+`
`,g+=".MixNoMax_"+t.localLabel+`
`,g+=`				cmp.l	#-32768,d5
`,g+="				bge.s	.MixDone_"+t.localLabel+`
`,g+=`				move.w	#-32768,d5
`,g+=".MixDone_"+t.localLabel+`
`,g+=`				move.w	d5,@OR
`,g=g.replaceAll("@OR",r),t.currentWordInstance+=42,g}const Q=t=>"				"+t+`
`;function dd(t,e,n,r){const a=r.indexOf("("),o=r.lastIndexOf(")"),l=r.substring(a+1,o),d=l.indexOf(","),p=G(l.substring(0,d).trim()),m=l.substring(d+1),u=Dn(m);if(!u.ok)throw new Error(`Error in bytebeat formula '${m}': ${u.error}`);const g=G(e),y={n:0},_=S=>".BB"+S+"_"+t.localLabel+"_"+y.n++;let E=Dt(u.node,_);return E+=Q("lsl.w	#8,d4"),E+=Q("eor.w	#$8000,d4"),p==="#128"?E+Q("move.w	d4,"+g):Object.prototype.hasOwnProperty.call(t.mulRightShifts,p)?(E+=Q("asr.w	"+t.mulRightShifts[p]+",d4"),E+Q("move.w	d4,"+g)):(p.includes("#")?E+=Q("muls	"+p+",d4"):(E+=Q("move.w	"+p+",d5"),E+=Q("and.w	#255,d5"),E+=Q("muls	d5,d4")),E+=Q("asr.l	#7,d4"),E+Q("move.w	d4,"+g))}function ud(t){return t.op==="Const"?"#"+t.value:t.op==="T"?"d7":null}function Dt(t,e){switch(t.op){case"Const":return Q(t.value<128?"moveq	#"+t.value+",d4":"move.w	#"+t.value+",d4");case"T":return Q("move.w	d7,d4");case"Neg":return Dt(t.a,e)+Q("neg.w	d4");case"Not":return Dt(t.a,e)+Q("not.w	d4");case"LogNot":return Dt(t.a,e)+Q("tst.w	d4")+Q("seq	d4")+Q("and.w	#1,d4");case"Cond":{const n=e("Else"),r=e("End");let a=Dt(t.a,e)+Q("tst.w	d4")+Q("beq	"+n);return a=a+Dt(t.b,e)+Q("bra	"+r),a+n+`
`+Dt(t.c,e)+r+`
`}default:{let n=ud(t.b),r=Dt(t.a,e);n===null&&(r+=Q("move.w	d4,-(sp)"),r+=Dt(t.b,e),r+=Q("move.w	d4,d5"),r+=Q("move.w	(sp)+,d4"),n="d5");const a=n.startsWith("#"),o=a?t.b.value:0;switch(t.op){case"Add":return r+Q("add.w	"+n+",d4");case"Sub":return r+Q("sub.w	"+n+",d4");case"Mul":return r+Q("mulu.w	"+n+",d4");case"And":return r+Q("and.w	"+n+",d4");case"Or":return r+Q("or.w	"+n+",d4");case"Xor":return r+Q("eor.w	"+n+",d4");case"Shl":case"Shr":{const l=t.op==="Shl"?"lsl.w	":"lsr.w	";if(!a)return r+Q(l+n+",d4");let d=o&63;if(d===0)return r;if(d>=16)return r+Q("moveq	#0,d4");for(;d>8;)r+=Q(l+"#8,d4"),d-=8;return r+Q(l+"#"+d+",d4")}case"Div":case"Mod":{const l=(t.op==="Mod"?Q("swap	d6"):"")+Q("move.w	d6,d4"),d=Q("moveq	#0,d6")+Q("move.w	d4,d6")+Q("divu.w	"+n+",d6")+l;if(a)return r+(o===0?Q("moveq	#0,d4"):d);const p=e("Div0"),m=e("DivEnd");return r=r+Q("tst.w	"+n)+Q("beq.s	"+p)+d+Q("bra.s	"+m),r+p+`
`+Q("moveq	#0,d4")+m+`
`}case"LogAnd":case"LogOr":{const l=t.op==="LogAnd";return a?l&&o===0?r+Q("moveq	#0,d4"):!l&&o!==0?r+Q("moveq	#1,d4"):r+Q("tst.w	d4")+Q("sne	d4")+Q("and.w	#1,d4"):(r=r+Q("tst.w	d4")+Q("sne	d6")+Q("tst.w	"+n)+Q("sne	d4"),r+Q((l?"and.b	":"or.b	")+"d6,d4")+Q("and.w	#1,d4"))}default:{const l=t.op==="Lt"?"scs":t.op==="Le"?"sls":t.op==="Gt"?"shi":t.op==="Ge"?"scc":t.op==="Eq"?"seq":"sne";return r+Q("cmp.w	"+n+",d4")+Q(l+"	d4")+Q("and.w	#1,d4")}}}}}const fd=[{match:"bytebeat(",gen:dd},{match:"vol(",gen:Pc},{match:"osc_saw(",gen:Dc},{match:"osc_tri(",gen:Vc},{match:"osc_sine(",gen:Wc},{match:"osc_pulse(",gen:Fc},{match:"osc_noise(",gen:Kc},{match:"sh(",gen:Jc},{match:"envd(",gen:Uc},{match:"enva(",gen:Hc},{match:"mul(",gen:qc},{match:"add(",gen:Bc},{match:"ctrl(",gen:zc},{match:"dly_cyc(",gen:jc},{match:"cmb_flt_n(",gen:Yc},{match:"reverb(",gen:Zc},{match:"sv_flt_n(",gen:Gc},{match:"onepole_flt(",gen:Xc},{match:"chordgen(",gen:td},{match:"clone(",gen:sd},{match:"clone_reverse(",gen:ad},{match:"samplemixer(",gen:cd},{match:"imported_sample(",gen:od},{match:"distortion(",gen:Qc},{match:"adsr(",gen:ed}];function md(t,e,n,r){for(const{match:a,gen:o}of fd)if(e.includes(a))return o(t,n,r,e);return""}function pd(t){let e="";if(e+=`; Option -unz: 16 bit samples (signed words), one routine per instrument.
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
`;let n=0,r=t.externalDeltaLength;for(let a=0;a<t.externalSampleLengthInt.length;a++){const o=t.externalSampleLengthInt[a];if(o===0)continue;const l=t.externalSampleAdpcm[a],d=l?Math.trunc((o+1)/2):o;e+="; "+(a+1)+": offset "+(l?r:n)+", "+d+" bytes"+(l?" (4 bit ADPCM, "+o+" samples)":"")+`
`,l?r+=d:n+=d}e+=`;
`}return e+=lt(),e+=`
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
`}function ns(t,e){const n=Math.trunc(Number.parseInt(e,10)/4);return n>=t.length?0:t[n]}const gn="[\\p{L}\\p{Mn}\\p{Nd}\\p{Pc}]",hd=new RegExp(`(?<![${gn.slice(1,-1)}$.])a[23](?!${gn})`,"u"),gd=new RegExp(`(?<![${gn.slice(1,-1)}$.])a6(?!${gn})`,"gu"),vd=new RegExp(`(?<![${gn.slice(1,-1)}$.])a5(?!${gn})`,"gu");function bd(t,e){const n=[];let r=0;for(const a of e.split(`
`)){let o=a;const l=o.trim();if(r>0){l.startsWith("ifne")||l.startsWith("ifeq")?r++:l==="endif"&&r--;continue}if(l.startsWith("ifne")&&l.endsWith("AK_USE_PROGRESS")){r=1;continue}if(!l.startsWith(";")){if(hd.test(o))throw new Error("-unz: a2/a3 is used by the generated code: "+l);if(o=o.replace(gd,"a3"),o=o.replace(vd,"a6"),o=o.replace(/^(\s*)move\.l\tAK_SmpAddr\+(\d+)\+4\(a6\),(a\d)$/u,(d,p,m,u)=>p+"move.l	AK_SmpAddr+"+m+"(a6),"+u+`
`+p+"add.l	#"+ns(t.instrumentLengthInt,m)*2+","+u),o=o.replace(/AK_SmpAddr\+(\d+)\(a6\)/gu,(d,p)=>"pd_VirtInstTable+"+Math.trunc(Number.parseInt(p,10)/4)+"*4(a6)"),o=o.replace(/AK_ExtSmpAddr\+(\d+)\(a6\)/gu,(d,p)=>"pd_ExtSampleTable+"+Math.trunc(Number.parseInt(p,10)/4)+"*4(a6)"),o=o.replace(/AK_SmpLen\+(\d+)\(a6\)/gu,(d,p)=>"#"+ns(t.instrumentLengthInt,p)),o=o.replace(/AK_ExtSmpLen\+(\d+)\(a6\)/gu,(d,p)=>"#"+ns(t.externalSampleLengthInt,p)),o.includes("AK_SmpAddr")||o.includes("AK_SmpLen")||o.includes("AK_ExtSmp"))throw new Error("-unz: not mapped: "+l)}n.push(o)}return n.join(`
`)}function wd(t){let e="";e+=`				rsreset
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
`;for(let n=0;n<31;n++){const r=n<t.instrumentLengthInt.length?t.instrumentLengthInt[n]:0;e+="				dc.l	$"+pr(r)+"*2		; Instrument "+(n+1)+` Length 
`}for(let n=0;n<t.externalSlots;n++){const r=n<t.externalSampleLengthInt.length?t.externalSampleLengthInt[n]:0;e+="				dc.l	$"+pr(r)+"*2		; External Sample "+(n+1)+` Length 
`}return e}function yd(t){let e="";e+=`				IF	0	; copy to where you want to have it!
`,e+=`AK_SampleGenerators:
`;for(const n of t.unzInstruments){e+="				dc.w	"+n+",ak_generate_instrument_"+n+"-AK_SampleGenerators";const r=t.unzDepends.get(n);r.length>0&&(e+="	; Depending on "+r.join(", ")),e+=`
`}for(let n=0;n<t.unzInstruments.length;n+=8)e+="				dc.w	"+t.unzInstruments.slice(n,n+8).map(r=>String(-r)).join(",")+`
`;return e+=`				dc.w	0
`,e+`				ENDC
`}function _d(){return`AK_AdpcmNext:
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

`}function Ad(t){let e="";if(e+=`AK_ResetVars:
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
`),t.maxWordInstance>0)for(let n=0;n<Math.floor(t.maxWordInstance/2);n++)e+=`				move.l	d0,(a6)+
`;if(t.maxEnvdInstance>0)if(t.maxEnvdInstance===1)e+=`				move.l  #32767<<16,(a6)+
`;else{e+=`				move.l  #32767<<16,d6
`;for(let n=0;n<t.maxEnvdInstance;n++)e+=`				move.l	d6,(a6)+
`}return e+`				rts
`}function Ed(t){let e="";e+=`				rsreset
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
`;for(let n=0;n<31;n++)n>=t.instrumentLength.length?e+="				dc.l	$00000000		; Instrument "+(n+1)+` Length 
`:e+="				dc.l	$"+pr(t.instrumentLengthInt[n])+"		; Instrument "+(n+1)+` Length 
`;for(let n=0;n<t.externalSlots;n++)n>=t.externalSampleLength.length?e+="				dc.l	$00000000		; External Sample "+(n+1)+` Length 
`:e+="				dc.l	$"+pr(t.externalSampleLengthInt[n])+"		; External Sample "+(n+1)+` Length 
`;return t.usedNoise&&(e+=`				dc.l	$67452301		; AK_NoiseSeed1
`,e+=`				dc.l	$efcdab89		; AK_NoiseSeed2
`,e+=`				dc.l	$00000000		; AK_NoiseSeed3
`),e+`				ds.b	AK_VarSize-AK_SmpAddr
`}function kd(t,e,n){let r="";if(r+=lt(),r+=`;
`,r+=`; Generated with Aklang2Asm V1.23, by Dan/Lemon. 2021-2024.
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
`,r+=`; What's new in V1.11?
`,r+=`; - Added value clamping to mode 1 of one-pole filter
`,r+=`;
`,r+=`; What's new in V1.12?
`,r+=`; - Clone sample: optional transpose (-32768..32767 = -1..+1 octave, immediate or V1-V4)
`,r+=`;
`,r+=`; What's new in V1.13?
`,r+=`; - Sample mixer: plays a 4 track pattern of other instruments into a sample
`,r+=`;
`,r+=`; What's new in V1.14?
`,r+=`; - Loop generator: the loop may be longer than the part in front of it (crossfade =
`,r+=`;   min(repeat length, repeat offset)), constant step instead of divs (no overflow below 257)
`,r+=`;
`,r+=`; What's new in V1.15?
`,r+=`; - Up to 12 external samples; "<length>a" in the script = 4 bit ADPCM (Yamaha style),
`,r+=`;   stored after the delta samples and decoded while imported_sample plays it
`,r+=`;
`,r+=`; What's new in V1.16?
`,r+=`; - AK_TMP_LEN: size of the temporary work buffer (a1)
`,r+=`; - Option -e (early play): the first word of each sample is cleared right after it is
`,r+=`;   rendered, so a player can start before all samples are rendered
`,r+=`;
`,r+=`; What's new in V1.17?
`,r+=`; - bytebeat(gain, formula): an unsigned 16 bit formula over t (the sample number) makes
`,r+=`;   the sample, the low byte of the result is played (experimental)
`,r+=`; - AK_VERSION (117) for players that need a minimum version; unknown operators give a warning
`,r+=`;
`,r+=`; What's new in V1.18?
`,r+=`; - Option -16: AK_Generate renders 16 bit samples (signed words, AK_16BIT equ 1). The
`,r+=`;   sample buffer is twice as large (AK_SMP_LEN), clone, chord generator, sample mixer and
`,r+=`;   loop generator work on the 16 bit samples, the first word of a sample is not cleared.
`,r+=`;   External samples stay 8 bit. Lengths (AK_SmpLen, progress) count samples in both modes.
`,r+=`;
`,r+=`; What's new in V1.19?
`,r+=`; - Option -unz: 16 bit samples for the UNZ player of Platon42: one routine per instrument
`,r+=`;   (ak_generate_instrument_N), variables and sample addresses in the structure of the player
`,r+=`;
`,r+=`; What's new in V1.20?
`,r+=`; - 16 bit samples (-16, -unz): an ADPCM imported sample is the 16 bit value of the decoder
`,r+=`;   (the 8 bit code takes its high byte as before)
`,r+=`;
`,r+=`; What's new in V1.22?
`,r+=`; - Option -arm: ARM code for the Acorn Archimedes (a port of akp2arc.py by kieran/Bitshifters)
`,r+=`;
`,r+=`; What's new in V1.21?
`,r+=`; - Chord generator: a voice that has passed the end of the source sample is silent (it read
`,r+=`;   the memory behind the sample, i.e. the next instrument). -unz did that already.
`,r+=`;
`,r+=`; What's new in V1.23?
`,r+=`; - Delay with a gain of 1, 2, 4 ... 64: the shift wrote 'asr.w #n,@d4' (thanks Platon42)
`,r+=`; - Chord generator: the end check of V1.21 only for the voices that can reach the end of
`,r+=`;   their source (known from the lengths); 16 bit: shorter limit to a word
`,r+=`;
`,t.unz)r+=pd(t);else{if(r+=`; Call 'AK_Generate' with the following registers set:
`,r+=`; a0 = Sample Buffer Start Address (AK_SMP_LEN bytes)
`,r+=`; a1 = %LARGEBUFFSIZE% Bytes Temporary Work Buffer Address (can be freed after sample rendering complete)
`,r+=`; a2 = External Samples Address (need not be in chip memory, and can be freed after sample rendering complete)
`,r+=`; a3 = Rendering Progress Address (2 modes available... see below)
`,r+=`;
`,r+=`; AK_FINE_PROGRESS equ 0 = rendering progress as a byte (current instrument number)
`,r+=`; AK_FINE_PROGRESS equ 1 = rendering progress as a long (current sample byte)
`,r+=`;
`,r+=lt(),r+=`
`,r+="AK_USE_PROGRESS			equ "+(t.useProgress?"1":"0")+`
`,r+="AK_FINE_PROGRESS		equ "+(t.useFineProgress?"1":"0")+`
`,r+=`AK_FINE_PROGRESS_LEN	equ %FINEPROGRESSLEN%
`,r+=`AK_SMP_LEN				equ %SAMPLESIZE%
`,r+="AK_EXT_SMP_LEN			equ "+t.externalSampleTotalLength+`
`,r+=`AK_TMP_LEN				equ %LARGEBUFFSIZE%
`,r+=`AK_VERSION				equ 123
`,r+="AK_16BIT				equ "+(t.wide?"1":"0")+`		; 1 = 16 bit samples (signed words)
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
`,t.wide&&(r+=`				add.l	(a6),d0			; 16 bit: two bytes per sample
`),r+=`				add.l	(a6)+,d0
`,r+=`				dbra	d7,.SmpAdrLoop
`,!t.externalAdpcm)r+=`				move.l	a2,d0
`,r+="				moveq	#"+t.externalSlots+`-1,d7
`,r+=`.ExtSmpAdrLoop	move.l	d0,(a4)+
`,r+=`				add.l	(a6)+,d0
`,r+=`				dbra	d7,.ExtSmpAdrLoop
`;else{let a=0,o=t.externalDeltaLength;for(let l=0;l<t.externalSampleLengthInt.length;l++){const d=t.externalSampleLengthInt[l];if(d===0)continue;const p=t.externalSampleAdpcm[l]?o:a;t.externalSampleAdpcm[l]?o+=Math.trunc((d+1)/2):a+=d,p<32768?r+="				lea		"+p+`(a2),a6
`:(r+=`				move.l	a2,a6
`,r+="				add.l	#"+p+`,a6
`),r+="				move.l	a6,AK_ExtSmpAddr+"+l*4+`(a5)
`}}r+=`
`,t.externalDeltaLength>0&&(r+=`				; Convert external samples from stored deltas
`,r+=`				move.l	a2,a6
`,r+=t.externalAdpcm?"				move.w	#"+t.externalDeltaLength+`-1,d7
`:`				move.w	#AK_EXT_SMP_LEN-1,d7
`,r+=`				moveq	#0,d0
`,r+=`.DeltaLoop		add.b	(a6),d0
`,r+=`				move.b	d0,(a6)+
`,r+=`				dbra	d7,.DeltaLoop
`,r+=`
`)}for(let a=0;a<e.length;a++){const{header:o,statements:l}=e[a];if(t.instrumentName.push(o[0]),t.instrumentLength.push(o[1]),t.instrumentLengthInt.push(parseInt(o[1],10)),t.sampleTotalLength+=parseInt(o[1],10),t.fineProgressLength+=parseInt(o[1],10),t.instrumentRepeatOffset.push(o[2]),t.instrumentRepeatLength.push(o[3]),t.instrumentLoop.push(o[4]),l.length===0&&t.unz){t.instrumentLengthInt[a]=0;continue}if(l.length===0){r+=lt(),r+=`; Empty Instrument
`,r+=lt(),r+=`
`;const m=parseInt(t.instrumentLength[a],10);if(m!==0){const u=t.wide?m*2:m;u<=8?r+="				addq.w	#"+u+`,a0
`:u>32767?r+="				add.l	#"+u+`,a0
`:r+="				lea		"+u+`(a0),a0
`,m<=8?(r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						addq.b	#1,(a3)
`,r+=`					else
`,r+="						addq.l	#"+t.instrumentLength[a]+`,(a3)
`,r+=`					endif
`,r+=`				endif
`):(r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						addq.b	#1,(a3)
`,r+=`					else
`,r+="						add.l	#"+t.instrumentLength[a]+`,(a3)
`,r+=`					endif
`,r+=`				endif
`),r+=`
`}continue}const d=r.length;t.unz&&(r+="ak_generate_instrument_"+(a+1)+`:
`),r+=lt(),r+="; Instrument "+(a+1)+" - "+t.instrumentName[a]+`
`,r+=lt(),r+=`
`,r+=t.unz?`				moveq	#%UNZBUFFERS%,d0
`:a!==0?"				moveq	#"+t.currentLargeBufferInstance+`,d0
`:`				moveq	#%MAXLARGEBUFFERINSTANCES%,d0
`,r+=`				bsr		AK_ResetVars
`,r+=`				moveq	#0,d7
`,r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifeq	AK_FINE_PROGRESS
`,r+=`						addq.b	#1,(a3)
`,r+=`					endif
`,r+=`				endif
`,r+=".Inst"+(a+1)+`Loop
`,t.currentLargeBufferInstance=0,t.currentWordInstance=0,t.currentEnvDInstance=0;for(let m=0;m<l.length;m++){const u=l[m];t.localLabel=a+1+"_"+(m+1),r+="				; "+u+`
`,r+=n(t,u),r+=`
`}if(t.wide?r+=`				move.w	d0,(a0)+
`:(r+=`				asr.w	#8,d0
`,r+=`				move.b	d0,(a0)+
`),r+=`				ifne	AK_USE_PROGRESS
`,r+=`					ifne	AK_FINE_PROGRESS
`,r+=`						addq.l	#1,(a3)
`,r+=`					endif
`,r+=`				endif
`,r+=`				addq.l	#1,d7
`,r+="				cmp.l	AK_SmpLen+"+(a<<2)+`(a5),d7
`,r+="				blt		.Inst"+(a+1)+`Loop
`,r+=`
`,t.unz&&(r=r.substring(0,d)+r.substring(d).replaceAll("%UNZBUFFERS%",String(t.currentLargeBufferInstance))),t.instrumentLoop[a]==="Y"&&!t.unz&&(r+=`				movem.l a0-a1,-(sp)	;Stash sample base address & large buffer address for loop generator
`),t.currentLargeBufferInstance>t.maxLargeBufferInstance&&(t.maxLargeBufferInstance=t.currentLargeBufferInstance),t.currentWordInstance>t.maxWordInstance&&(t.maxWordInstance=t.currentWordInstance),t.currentEnvDInstance>t.maxEnvdInstance&&(t.maxEnvdInstance=t.currentEnvDInstance),t.instrumentLoop[a]==="Y"&&(r+=`
`,r+=lt(),r+="; Instrument "+(a+1)+" - Loop Generator (Offset: "+t.instrumentRepeatOffset[a]+" Length: "+t.instrumentRepeatLength[a]+`
`,r+=lt(),r+=`
`,r+=ld(t,t.instrumentRepeatLength[a],t.instrumentRepeatOffset[a],String(a)),r+=`
`,t.unz||(r+=`				movem.l (sp)+,a0-a1	;Restore sample base address & large buffer address after loop generator
`,r+=`
`)),!t.unz)continue;t.instrumentLoop[a]!=="Y"&&r.endsWith(`

`)&&(r=r.substring(0,r.length-1));const p=new Set;for(const m of r.substring(d).matchAll(/AK_SmpAddr\+(\d+)/g)){const u=Math.trunc(Number.parseInt(m[1],10)/4)+1;u!==a+1&&p.add(u)}t.unzInstruments.push(a+1),t.unzDepends.set(a+1,[...p].sort((m,u)=>m-u)),r+=`				rts
`,r+=`
`}return(t.maxWordInstance&1)===1&&t.maxWordInstance++,r+=`
`,r+=lt(),r+=`
`,!t.wide&&!t.unz&&(r+=`				; Clear first 2 bytes of each sample
`,r+=`				lea		AK_SmpAddr(a5),a6
`,r+=`				moveq	#0,d0
`,r+=`				moveq	#31-1,d7
`,r+=`.SmpClrLoop		move.l	(a6)+,a4
`,r+=`				move.b	d0,(a4)+
`,r+=`				move.b	d0,(a4)+
`,r+=`				dbra	d7,.SmpClrLoop
`),t.unz||(r+=`
`,r+=`				rts
`,r+=`
`,r+=lt(),r+=`
`),r+=Ad(t),t.usedAdpcm&&(r+=`
`,r+=_d()),r+=`
`,r+=lt(),r+=`
`,t.unz?(r=bd(t,r),r+=wd(t),r+=`
`,r+=lt(),r+=yd(t)):(r+=Ed(t),r+=`
`,r+=lt()),r=r.replaceAll("%SAMPLESIZE%",String(t.wide?t.sampleTotalLength*2:t.sampleTotalLength)),r=r.replaceAll("%FINEPROGRESSLEN%",String(t.fineProgressLength)),r=r.replaceAll("%LARGEBUFFSIZE%",String(t.maxLargeBufferInstance*4096)),r=r.replaceAll("%MAXLARGEBUFFERINSTANCES%",String(t.maxLargeBufferInstance)),r=r.replaceAll("%MAXWORDINSTANCES%",String(t.maxWordInstance)),r=r.replaceAll("%MAXENVDINSTANCES%",String(t.maxEnvdInstance)),r}const Us=[32767,32767,32767,16384,10922,8192,6553,4681,3640,2978,2520,2048,1724,1489,1310,1129,992,885,799,712,642,585,537,489,448,414,385,356,330,309,289,270,254,239,225,212,201,190,181,171,163,155,148,141,134,129,123,118,113,108,104,100,96,93,89,86,83,80,77,75,72,70,68,65,63,61,60,58,56,54,53,51,50,49,47,46,45,44,43,41,40,39,38,38,37,36,35,34,33,33,32,31,30,30,29,29,28,27,27,26,26,25,25,24,24,23,23,22,22,22,21,21,20,20,20,19,19,19,18,18,18,17,17,17,17,16,16,16],Xe=t=>t===null?"":String(t),Ut=t=>(t>>>0).toString(16),ue=(t,e)=>new Error(`-arm: ${t}: '${e}'`);function be(t){const e=t.trim().replace(/^\++/,"");if(!/^\s*[-+]?\d+\s*$/.test(e))throw new Error(`-arm: Input string was not in a correct format: '${t}'`);const n=Number.parseInt(e,10);if(n>2147483647||n<-2147483648)throw new Error(`-arm: Value was either too large or too small for an Int32: '${t}'`);return n}const Sd=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function Ae(t,e){let n="^";for(const a of t.split(/(\{[^}]*\})/))if(a.length!==0)if(a[0]==="{"){const o=a.includes(":")?a.substring(a.indexOf(":")+1).replace(/\}+$/,""):"";n+=o==="d"?"([-+ ]?\\d+)":o==="S"?"(\\S+)":"(.+?)"}else n+=Sd(a);n+="$";const r=new RegExp(n,"is").exec(e);return r?r.slice(1).map(a=>a??""):null}const ve=t=>{const e=Ae("v{:d}",t);return e?be(e[0]):null},_e=t=>{const e=Ae("{:d}",t);return e?be(e[0]):null};function Hs(t){t>>>=0;for(let e=0;e<32;e+=2)if((t<<e|t>>>32-e)>>>0<=255)return!0;return!1}function Gs(t){if(t<0)throw new Error("-arm: negative power of two");let e=-1;for(;t!==0;)t>>=1,e++;return e}const Xs=t=>{const e=be(t);if(e<0||e>=Us.length)throw new Error("-arm: Index was outside the bounds of the array.");return Us[e]};class xd{constructor(e){this.source=e}out="";instruments=[];extSampleLens=[];extAdpcm=[];extDeltaLen=0;totalSmpLen=0;totalExtSmpLen=0;usedAdpcm=!1;usedDivide=!1;labelNr=0;instNr=0;instance=0;dvalue=0;buffers=0;maxInstances=0;maxDvalues=0;maxBuffers=0;adsrValues=[];get usedAdpcmSlots(){return this.extAdpcm.some(e=>e)}generate(e){return this.parseScript(e),this.writeHeader(),this.writeInstruments(),this.writeVars(),this.out}W(e){this.out+=e+`
`}parseScript(e){const n=e.split("$"),r=n.shift().replace(/\r/g,"").replace(/\n/g,""),a=r.split(",").map(o=>o.trim());if(a.length<8||a.length>12)throw ue("8 to 12 external sample lengths expected",r);this.extSampleLens=new Array(a.length).fill(0),this.extAdpcm=new Array(a.length).fill(!1);for(let o=0;o<a.length;o++){const l=a[o].endsWith("a"),d=l?a[o].substring(0,a[o].length-1):a[o];if(_e(d)===null)throw ue("external sample length",a[o]);if(this.extSampleLens[o]=be(d),this.extAdpcm[o]=l&&this.extSampleLens[o]>0,this.extAdpcm[o]){this.totalExtSmpLen+=Math.trunc((this.extSampleLens[o]+1)/2);continue}this.extDeltaLen+=this.extSampleLens[o],this.totalExtSmpLen+=this.extSampleLens[o]}for(const o of n){if(this.instruments.length>=32)break;const l=o.replace(/\r/g,"").replace(/\n/g,""),d=l.indexOf("#"),p=d<0?l:l.substring(0,d),m=p.indexOf(",");if(m<0)break;const u=Ae("{:d}, {:d}, {:d}, {:S}",p.substring(m+1).trim());if(u===null)break;const g=Math.min(1,m),y={name:p.substring(g,m),length:be(u[0]),repeatOffset:be(u[1]),repeatLength:be(u[2]),loop:u[3]==="Y",commands:[]};if(d>=0)for(const _ of l.substring(d+1).split(";"))_.trim().length>0&&y.commands.push(_.trim());this.instruments.push(y),this.totalSmpLen+=y.length}}signExtend(e){this.W(`	mov r${e}, r${e}, asl #16`),this.W(`	mov r${e}, r${e}, asr #16	; Sign extend word to long.`)}clamp(e){e>4?this.W(`	; r${e-1} = clamp(r${e-1})`):this.W(`	; v${e} = clamp(v${e})`),this.W(`	cmp r${e-1}, r11		; #32767`),this.W(`	movgt r${e-1}, r11	; #32767`),this.W(`	cmn r${e-1}, r11		; #-32768`),this.W(`	mvnlt r${e-1}, r11	; #-32768`)}const(e,n,r){const a="	; "+r;if(Hs(n)){this.W(`	mov r${e}, #0x${Ut(n)}${a}`);return}if(Hs(~n)){this.W(`	mvn r${e}, #0x${Ut(~n)}${a}`);return}let o=!0;for(let l=0;l<32;l+=8){const d=(n&255<<l)>>>0;d!==0&&(this.W(o?`	mov r${e}, #0x${Ut(d)}${a}`:`	orr r${e}, r${e}, #0x${Ut(d)}`),o=!1)}}volVar(e,n,r,a){if(r!==null){e>4?this.W(`	; r${e-1} = vol(r${n-1}, v${r})`):this.W(`	; v${e} = vol(v${n}, v${r})`),this.W(`	and r14, r${r-1}, #0xff`),this.W(`	mul r${e-1}, r14, r${n-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #7`),this.signExtend(e-1);return}if(e>4?this.W(`	; r${e-1} = vol(r${n-1}, ${Xe(a)})`):this.W(`	; v${e} = vol(v${n}, ${Xe(a)})`),a===null)throw new Error("-arm: Nullable object must have a value.");const o=a;if(o&o-1)this.W(`	mov r14, #${a}`),this.W(`	mul r${e-1}, r14, r${n-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #7`),this.signExtend(e-1);else{const l=Gs(o)-7;l===0?n===e?this.W(`	; NOOP -- val<<${l+7}>>7`):this.W(`	mov r${e-1}, r${n-1}	; NOOP -- val<<${l+7}>>7`):l<0?this.W(`	mov r${e-1}, r${n-1}, asr #${-l}	; val<<${l+7}>>7`):this.W(`	mov r${e-1}, r${n-1}, asl #${l}	; val<<${l+7}>>7`)}}vol(e,n,r){this.volVar(e,e,n,r)}funcAdd(e,n){const r=Ae("v{:d}, v{:d}",n),a=Ae("v{:d}, {:d}",n);if(r!==null)this.signExtend(be(r[0])-1),this.signExtend(be(r[1])-1),this.W(`	add r${e-1}, r${be(r[0])-1}, r${be(r[1])-1}`);else{if(a===null)throw ue("add",n);this.signExtend(be(a[0])-1),be(a[1])<0?this.W(`	mvn r14, #${-be(a[1])-1}`):this.W(`	mov r14, #${be(a[1])}`),this.W(`	add r${e-1}, r${be(a[0])-1}, r14`)}this.clamp(e)}funcVol(e,n){const r=Ae("v{:d}, {:S}",n);if(r===null)throw ue("vol",n);this.volVar(e,be(r[0]),ve(r[1]),_e(r[1]))}funcMul(e,n){const r=Ae("v{:d}, v{:d}",n),a=Ae("v{:d}, {:d}",n);if(r!==null){const d=be(r[0]),p=be(r[1]);d===p?(this.W(`	mov r14, r${p-1}`),this.W(`	mul r${e-1}, r14, r${d-1}`)):e===d?this.W(`	mul r${e-1}, r${p-1}, r${d-1}`):this.W(`	mul r${e-1}, r${d-1}, r${p-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #15`),this.signExtend(e-1);return}if(a===null)throw ue("mul",n);const o=be(a[0]),l=be(a[1]);if(l&l-1)l<0?this.W(`	mvn r14, #${-l-1}`):this.W(`	mov r14, #${l}`),this.W(`	mul r${e-1}, r14, r${o-1}`),this.W(`	mov r${e-1}, r${e-1}, asr #15`),this.signExtend(e-1);else{const d=Gs(l)-15;d===0?this.W(`	; NOOP -- val<<${d+15}>>15`):d<0?this.W(`	mov r${e-1}, r${o-1}, asr #${-d}	; val<<${d+15}>>15`):this.W(`	mov r${e-1}, r${o-1}, asl #${d}	; val<<${d+15}>>15`)}}funcOscSaw(e,n){const r=Ae("{:d}, {}, {}",n);if(r===null)throw ue("osc_saw",n);const a=ve(r[1]),o=_e(r[1]),l=ve(r[2]),d=_e(r[2]);this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	add r4, r4, r${a-1}`):this.W(`	add r4, r4, #${Xe(o)}`),this.signExtend(4),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${this.instance}]	`),this.volVar(e,5,l,d),this.instance++}funcSh(e,n){const r=Ae("{:d}, {}, {}",n);if(r===null)throw ue("sh",n);const a=ve(r[1]),o=_e(r[1]),l=ve(r[2]),d=_e(r[2]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	subs r6, r6, #1"),a!==null?this.W(`	strlt r${a-1}, [r10, #AK_OPINSTANCE+4*${this.instance+1}]`):(this.W(`	movlt r14, #${Xe(o)}`),this.W(`	strlt r14, [r10, #AK_OPINSTANCE+4*${this.instance+1}]`)),l!==null?(this.W(`	movlt r14, r${l-1}, asl #24`),this.W("	movlt r14, r14, asr #24"),this.W("	movlt r4, r14"),this.W("	mullt r14, r4, r14"),this.W("	movlt r6, r14, asr #2")):this.W(`	movlt r6, #${Xe(d===null?null:Math.imul(d,d)>>2)}`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W(`	ldr r${e-1}, [r10, #AK_OPINSTANCE+4*${this.instance+1}]`),this.instance+=2}funcOscSine(e,n){const r=Ae("{:d}, {}, {}",n);if(r===null)throw ue("osc_sine",n);const a=ve(r[1]),o=_e(r[1]),l=ve(r[2]),d=_e(r[2]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	add r6, r6, r${a-1}`):this.W(`	add r6, r6, #${Xe(o)}`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	sub r6, r6, #16384"),this.signExtend(6),this.W("	movs r4, r6"),this.W("	rsblt r4, r4, #0"),this.W("	sub r4, r11, r4	; #32767"),this.W("	mul r4, r6, r4"),this.W("	mov r4, r4, asr #16"),this.W("	mov r4, r4, asl #3"),this.volVar(e,5,l,d),this.instance++}funcOscTri(e,n){const r=Ae("{:d}, {}, {}",n);if(r===null)throw ue("osc_tri",n);const a=ve(r[1]),o=_e(r[1]),l=ve(r[2]),d=_e(r[2]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	add r6, r6, r${a-1}`):this.W(`	add r6, r6, #${Xe(o)}`),this.signExtend(6),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	cmp r6, #0"),this.W("	mvnmi r6, r6"),this.W("	sub r6, r6, #16384"),this.W(`	mov r${e-1}, r6, asl #1`),this.vol(e,l,d),this.instance++}funcOscPulse(e,n){const r=Ae("{:d}, {}, {}, {}",n);if(r===null)throw ue("osc_pulse",n);const a=ve(r[1]),o=_e(r[1]),l=ve(r[2]),d=_e(r[2]),p=ve(r[3]),m=_e(r[3]);if(this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),a!==null?this.W(`	adds r6, r6, r${a-1}`):this.W(`	adds r6, r6, #${Xe(o)}`),this.signExtend(6),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),p!==null)this.W(`	sub r4, r${p-1}, #63`),this.W("	mov r4, r4, asl #9");else{if(m===null)throw new Error("-arm: Nullable object must have a value.");const u=m-63<<9;u<0?this.W(`	mvn r4, #${-u-1}	; (${m}-63)<<9`):this.W(`	mov r4, #${u}	; (${m}-63)<<9`)}this.W("	cmp r6, r4"),this.W(`	mvnlt r${e-1}, r11	; #-32768`),this.W(`	movge r${e-1}, r11	; #32767`),this.vol(e,l,d),this.instance++}funcOscNoise(e,n){const r=ve(n),a=_e(n);this.W("	ldr r4, [r10, #AK_NOISESEEDS+0]"),this.W("	ldr r6, [r10, #AK_NOISESEEDS+4]"),this.W("	eor r4, r4, r6"),this.W("	str r4, [r10, #AK_NOISESEEDS+0]"),this.W("	ldr r12, [r10, #AK_NOISESEEDS+8]"),this.W("	add r12, r12, r6"),this.W("	str r12, [r10, #AK_NOISESEEDS+8]"),this.W("	add r6, r6, r4"),this.W("	str r6, [r10, #AK_NOISESEEDS+4]"),this.signExtend(12),this.volVar(e,13,r,a)}funcEnva(e,n){const r=Ae("{:d}, {:d}, {:d}, {}",n);if(r===null)throw ue("enva",n);const a=ve(r[3]),o=_e(r[3]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W(`	mov r${e-1}, r6, asr #8`),this.W(`	mov r4, #${Xs(r[1])}`),this.W("	add r6, r6, r4"),this.W("	cmp r6, r11, asl #8"),this.W("	movgt r6, r11, asl #8"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.vol(e,a,o),this.instance++}funcEnvd(e,n){const r=Ae("{:d}, {:d}, {:d}, {}",n);if(r===null)throw ue("envd",n);const a=ve(r[3]),o=_e(r[3]),l=be(r[2]);this.W(`	mov r4, #${Xs(r[1])}`),this.W("	mul r6, r7, r4"),this.W("	subs r6, r11, r6, asr #8"),l!==0?(this.W(`	cmp r6, #${l<<8}`),this.W(`	movle r6, #${l<<8}`)):this.W("	movle r6, #0"),this.W(`	mov r${e-1}, r6`),this.vol(e,a,o)}funcClone(e,n){const r=Ae("{},{:d}, {:d}, {}",n)??Ae("{},{:d}, {:d}",n);if(r===null)throw ue("clone",n);const a=be(r[1]),o=be(r[2]);if(r.length>3&&r[3].trim()!=="0"){this.cloneTranspose(e,a,o,r[3].trim(),!1);return}o!==0?this.W(`	add r${e-1}, r7, #${o}`):this.W(`	mov r${e-1}, r7`),this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${a}]`),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${a}]`),this.W(`	cmp r${e-1}, r4`),this.W(`	movge r${e-1}, #0`),this.W(`	ldrltb r${e-1}, [r6, r${e-1}]`),this.W(`	mov r${e-1}, r${e-1}, asl #24`),this.W(`	mov r${e-1}, r${e-1}, asr #16`)}cloneTranspose(e,n,r,a,o){const l=ve(a),d=_e(a);if(l===null&&d===null)throw ue("clone: transpose",a);const p=e-1;l!==null?(this.W(`	mov r5, r${l-1}, asl #16`),this.W("	movs r5, r5, asr #16"),this.W("	addpl r5, r5, r5	; 2 * t for t >= 0"),this.W("	add r5, r5, #65536	; step")):this.const(5,65536+(d<0?d:2*d)|0,"step"),this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]	; position 16.16`),this.W(`	mov r${p}, r6, lsr #16`),r!==0&&this.W(`	add r${p}, r${p}, #${r}`),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${n}]`),this.W(`	ldr r12, [r10, #AK_SMPADDR+4*${n}]`),this.W(`	cmp r${p}, r4`),this.W(`	movge r${p}, #0`),this.W("	addlt r6, r6, r5"),this.W(`	strlt r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),o&&(this.W(`	sublt r${p}, r4, r${p}`),this.W(`	sublt r${p}, r${p}, #1`)),this.W(`	ldrltb r${p}, [r12, r${p}]`),this.W(`	mov r${p}, r${p}, asl #24`),this.W(`	mov r${p}, r${p}, asr #16`),this.instance++}funcImportedSample(e,n){const r=Ae("{},{:d}",n);if(r===null)throw ue("imported_sample",n);const a=be(r[1]);if(a<this.extAdpcm.length&&this.extAdpcm[a]){this.importedAdpcm(e,a);return}this.W(`	mov r${e-1}, r7`),this.W(`	ldr r6, [r10, #AK_EXTSMPADDR+4*${a}]`),this.W(`	ldr r4, [r10, #AK_EXTSMPLEN+4*${a}]`),this.W(`	cmp r${e-1}, r4`),this.W(`	movge r${e-1}, #0`),this.W(`	ldrltb r${e-1}, [r6, r${e-1}]`),this.W(`	mov r${e-1}, r${e-1}, asl #24`),this.W(`	mov r${e-1}, r${e-1}, asr #16`)}importedAdpcm(e,n){this.usedAdpcm=!0;const r=`AdpcmEnd_${this.instNr}_${this.labelNr++}`;this.W(`	mov r${e-1}, #0`),this.W(`	ldr r4, [r10, #AK_EXTSMPLEN+4*${n}]`),this.W("	cmp r7, r4"),this.W("	bge "+r),this.W(`	ldr r6, [r10, #AK_EXTSMPADDR+4*${n}]`),this.W(`	add r12, r10, #AK_OPINSTANCE+4*${this.instance}`),this.W("	bl AK_AdpcmNext"),this.W(`	bic r${e-1}, r4, #0xff`),this.W(r+":"),this.instance+=2}funcCloneReverse(e,n){const r=Ae("{},{:d}, {:d}, {}",n)??Ae("{},{:d}, {:d}",n);if(r===null)throw ue("clone_reverse",n);const a=be(r[1]),o=be(r[2]);if(r.length>3&&r[3].trim()!=="0"){this.cloneTranspose(e,a,o,r[3].trim(),!0);return}o!==0?this.W(`	adds r${e-1}, r7, #${o}`):this.W(`	movs r${e-1}, r7`),this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${a}]`),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${a}]`),this.W(`	cmp r${e-1}, r4`),this.W(`	movge r${e-1}, #0`),this.W(`	sublt r${e-1}, r4, r${e-1}`),this.W(`	sublt r${e-1}, r${e-1}, #1	; BUG FIX: -1 from length to avoid reading beyond end of sample`),this.W(`	ldrltb r${e-1}, [r6, r${e-1}]`),this.W(`	mov r${e-1}, r${e-1}, asl #24`),this.W(`	mov r${e-1}, r${e-1}, asr #16`)}funcCtrl(e,n){const r=ve(n);if(r===null)throw ue("ctrl",n);this.W(`	mov r${e-1}, r${r-1}, asr #9`),this.signExtend(e-1),this.W(`	add r${e-1}, r${e-1}, #64`)}funcDlyCyc(e,n){const r=Ae("{:d}, {}, {}, {}",n);if(r===null)throw ue("dly_cyc",n);const a=ve(r[1]);if(a===null)throw ue("dly_cyc: a variable expected",n);const o=ve(r[2]),l=_e(r[2]),d=ve(r[3]),p=_e(r[3]);this.W(`	mov r4, r${a-1}`),this.vol(5,d,p),this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	str r4, [r9, r6, lsl #2]"),this.W("	add r6, r6, #1"),o!==null?this.W(`	cmp r6, r${o-1}`):(this.W(`	mov r14, #${Xe(l)}`),this.W("	cmp r6, r14")),this.W("	movge r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.instance++,this.W(`	ldr r${e-1}, [r9, r6, lsl #2]`),this.W("	add r9, r9, #2048*4	; next temp buffer."),this.buffers++}funcReverb(e,n){const r=Ae("{}, {}, {}",n);if(r===null)throw ue("reverb",n);const a=[557,593,641,677,709,743,787,809];for(let o=0;o<8;o++)this.funcCmbFltN(13,`${16+o}, ${r[0]}, ${a[o]}, ${r[1]}, ${r[2]}`),o===0?this.W("	mov r5, r12"):o<7?this.W("	add r5, r5, r12"):this.W(`	add r${e-1}, r5, r12`);this.clamp(e)}funcCmbFltN(e,n){const r=Ae("{:d}, {}, {}, {}, {}",n);if(r===null)throw ue("cmb_flt_n",n);const a=ve(r[1]);if(a===null)throw ue("cmb_flt_n: a variable expected",n);const o=ve(r[2]),l=_e(r[2]),d=ve(r[3]),p=_e(r[3]),m=ve(r[4]),u=_e(r[4]);this.W(`	ldr r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.W("	ldr r4, [r9, r6, lsl #2]"),this.vol(5,d,p),this.signExtend(a-1),this.W(`	add r${e-1}, r${a-1}, r4`),this.clamp(e),this.W(`	str r${e-1}, [r9, r6, lsl #2]`),this.W("	add r6, r6, #1"),o!==null?this.W(`	cmp r6, r${o-1}`):(this.W(`	mov r14, #${Xe(l)}`),this.W("	cmp r6, r14")),this.W("	movge r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${this.instance}]`),this.instance++,this.vol(e,m,u),this.W("	add r9, r9, #2048*4	; next temp buffer."),this.buffers++}funcSvFltN(e,n){const r=Ae("{:d}, {}, {}, {}, {}",n);if(r===null)throw ue("sv_flt_n",n);const a=ve(r[1]);if(a===null)throw ue("sv_flt_n: a variable expected",n);const o=ve(r[2]),l=_e(r[2]),d=ve(r[3]),p=_e(r[3]),m=_e(r[4]);if(m===null)throw ue("sv_flt_n: mode",n);const u=this.instance;this.W(`	add r14, r10, #AK_OPINSTANCE+4*(${u}+AK_LPF)`),this.W("	ldmia r14, {r4-r6}"),this.W("	mov r14, r6, asr #7"),o!==null?this.W(`	mla r4, r${o-1}, r14, r4`):(this.W(`	mov r12, #${Xe(l)}`),this.W("	mla r4, r14, r12, r4")),this.clamp(5),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*(${u}+AK_LPF)]`),d!==null?this.W(`	mul r14, r${d-1}, r14`):(this.W(`	mov r12, #${Xe(p)}`),this.W("	mul r14, r12, r14")),this.W(`	mov r12, r${a-1}`),this.W("	sub r12, r12, r4"),this.W("	sub r5, r12, r14"),this.clamp(6),this.W(`	str r5, [r10, #AK_OPINSTANCE+4*(${u}+AK_HPF)]`),this.W("	mov r14, r5, asr #7"),o!==null?this.W(`	mla r6, r${o-1}, r14, r6`):(this.W(`	mov r12, #${Xe(l)}`),this.W("	mla r6, r12, r14, r6")),this.clamp(7),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*(${u}+AK_BPF)]`),m===0?this.W(`	mov r${e-1}, r4`):m===1?this.W(`	mov r${e-1}, r5`):m===2?this.W(`	mov r${e-1}, r6`):m===3&&(this.W(`	add r${e-1}, r5, r6`),this.clamp(e)),this.instance+=3}chordNote(e,n,r,a,o,l){let d;if(e===a)d="AK_CHORD1";else if(n===a)d="AK_CHORD2";else if(r===a)d="AK_CHORD3";else return;this.W(`	ldr r5, [r10, #AK_OPINSTANCE+4*(${this.instance}+${d})]`),this.W(`	cmp r12, r5, lsr #${8+l}`),this.W(`	ldrgtb r14, [r4, r5, lsr #${8+l}]`),this.W("	movle r14, #0"),this.W(`	add r5, r5, #${o<<8}`),this.W(`	str r5, [r10, #AK_OPINSTANCE+4*(${this.instance}+${d})]`),this.W("	mov r14, r14, asl #24"),this.W("	add r6, r6, r14, asr #17")}funcChordgen(e,n){const r=Ae("{:d}, {:d}, {:d}, {:d}, {:d}, {}",n);if(r===null)throw ue("chordgen",n);const a=be(r[1]),o=be(r[2]),l=be(r[3]),d=be(r[4]),p=ve(r[5]),m=_e(r[5]);this.W(`	ldr r4, [r10, #AK_SMPADDR+4*${a}]`),this.W(`	ldr r12, [r10, #AK_SMPLEN+4*${a}]`),this.W("	cmp r7, r12"),this.W("	ldrltb r6, [r4, r7]"),this.W("	movge r6, #0"),this.W("	mov r6, r6, asl #24"),this.W("	mov r6, r6, asr #17"),p!==null?(this.W(`	and r14, r${p-1}, #0xff`),this.W("	add r4, r4, r14"),this.W("	sub r12, r12, r14")):m!==0&&(this.W(`	add r4, r4, #${Xe(m)}`),this.W(`	sub r12, r12, #${Xe(m)}`));const u=[271,287,304,322,342,362,383,203,215,228,483,2],g=[8,8,8,8,8,8,8,7,7,7,8,0];for(let y=1;y<=12;y++)this.chordNote(o,l,d,y,u[y-1],g[y-1]);this.W(`	mov r${e-1}, r6`),this.clamp(e),this.instance+=3}funcDistortion(e,n){const r=Ae("{}, {}",n);if(r===null)throw ue("distortion",n);const a=ve(r[0]);if(a===null)throw ue("distortion: a variable expected",n);const o=ve(r[1]),l=_e(r[1]);o!==null?this.W(`	mul r14, r${a-1}, r${o-1}`):(this.W(`	mov r14, #${Xe(l)}`),this.W(`	mul r14, r${a-1}, r14`)),this.W("	mov r14, r14, asr #5"),this.clamp(15),this.W("	mov r14, r14, asr #1"),this.W("	movs r4, r14"),this.W("	rsbmi r4, r4, #0	; abs(val)"),this.W("	sub r4, r11, r4"),this.W("	mul r4, r14, r4"),this.W("	mov r4, r4, asr #16"),this.W(`	mov r${e-1}, r4, asl #3`)}funcOnepoleFlt(e,n){const r=Ae("{:d}, {}, {}, {}",n);if(r===null)throw ue("onepole_flt",n);const a=ve(r[1]);if(a===null)throw ue("onepole_flt: a variable expected",n);const o=ve(r[2]),l=_e(r[2]),d=_e(r[3]);if(d===null)throw ue("onepole_flt: mode",n);this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${this.instance}]	; pole`),this.W("	mov r6, r4, asr #7"),this.W(`	mov r14, r${a-1}, asr #7`),o!==null?(this.W(`	mul r5, r${o-1}, r14`),this.W(`	mul r6, r${o-1}, r6`)):(this.W(`	mov r12, #${Xe(l)}`),this.W("	mul r5, r12, r14"),this.W("	mul r6, r12, r6")),this.W("	sub r4, r4, r6"),this.W("	add r4, r4, r5"),this.clamp(5),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${this.instance}]	; pole`),d===0?this.W(`	mov r${e-1}, r4`):d===1?(this.W(`	sub r${e-1}, r${a-1}, r4`),this.clamp(e)):this.W(`	mov r${e-1}, #0`),this.instance++}funcAdsr(e,n){const r=Ae("{:d}, {:d}, {:d}, {:d}, {:d}, {:d}, {:d}",n);if(r===null)throw ue("adsr",n);this.adsrValues.push(r.map(be));const a=this.adsrValues.length-1,o=this.instance,l=`${this.instNr}_${o}`;this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${o}]	; val`),this.W(`	ldrb r14, [r10, #AK_OPINSTANCE+4*${o+1}]	; mode`),this.W("	cmp r14, #ADSR_Decay"),this.W("	beq ADSR_D_"+l),this.W("	cmp r14, #ADSR_Sustain"),this.W("	beq ADSR_S_"+l),this.W("	cmp r14, #ADSR_Release"),this.W("	beq ADSR_R_"+l+`
`),this.W("ADSR_A_"+l+":	; Attack"),this.W(`	ldr r5, [r10, #AK_ADSRVALUES+24*${a}+4*0]	; attackAmount`),this.W("	add r4, r4, r5"),this.W(`	ldr r6, [r10, #AK_ADSRVALUES+24*${a}+4*5]	; peak`),this.W("	cmp r4, r6"),this.W("	movge r4, r6"),this.W("	movge r14, #ADSR_Decay"),this.W("	b ADSR_End_"+l+`
`),this.W("ADSR_D_"+l+":	; Decay"),this.W(`	ldr r5, [r10, #AK_ADSRVALUES+24*${a}+4*1]	; decayAmount`),this.W("	sub r4, r4, r5"),this.W(`	ldr r6, [r10, #AK_ADSRVALUES+24*${a}+4*2]	; sustainLevel`),this.W("	cmp r4, r6"),this.W("	movle r4, r6"),this.W("	movle r14, #ADSR_Sustain"),this.W("	b ADSR_End_"+l+`
`),this.W("ADSR_S_"+l+":	; Sustain"),this.W(`	ldr r5, [r10, #AK_OPINSTANCE+4*${o+2}]	; SustainCounter`),this.W("	add r5, r5, #1"),this.W(`	str r5, [r10, #AK_OPINSTANCE+4*${o+2}]	; SustainCounter`),this.W(`	ldr r6, [r10, #AK_ADSRVALUES+24*${a}+4*3]	; sustainLength`),this.W("	cmp r5, r6"),this.W("	movgt r14, #ADSR_Release"),this.W("	b ADSR_End_"+l+`
`),this.W("ADSR_R_"+l+":	; Release"),this.W(`	ldr r5, [r10, #AK_ADSRVALUES+24*${a}+4*4]	; releaseAmount`),this.W("	subs r4, r4, r5"),this.W(`	movle r4, #0
`),this.W("ADSR_End_"+l+":"),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${o}]	; val`),this.W(`	strb r14, [r10, #AK_OPINSTANCE+4*${o+1}]	; mode`),this.W(`	mov r${e-1}, r4, asr #8`),this.instance+=3}funcSampleMixer(e,n){let r;try{r=n.split(",").map(be)}catch{throw ue("samplemixer",n)}if(r.length<3||r.length!==3+r[2]*5)throw ue("samplemixer",n);const a=r[1],o=r[2],l=this.instance,d=`${this.instNr}_${this.labelNr++}`,p=new Map,m=[!1,!1,!1,!1];for(let u=0;u<o;u++){const g=r.slice(3+u*5,3+u*5+5);if(g[1]<0||g[1]>3)throw ue("samplemixer: track",n);p.has(g[0])||p.set(g[0],[]),p.get(g[0]).push(g),m[g[1]]=!0}this.W(`	ldr r4, [r10, #AK_OPINSTANCE+4*${l}]	; row counter`),this.W("	cmp r4, #0"),this.W("	bne MixNoRow_"+d),this.W(`	ldr r5, [r10, #AK_OPINSTANCE+4*${l+1}]	; row`),this.W("	cmp r5, #16"),this.W("	bhs MixNoRow_"+d),this.W("	add r6, r5, #1"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${l+1}]`),this.const(4,a,"row length");for(const u of[...p.keys()].sort((g,y)=>g-y)){this.W(`	cmp r5, #${u}`),this.W(`	bne MixRow${u}_${d}`);for(const g of p.get(u)){const y=l+2+g[1]*5;if(g[2]<0){this.W("	mov r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+1}]	; track ${g[1]+1} falls silent`);continue}this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${g[2]}]`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y}]	; track ${g[1]+1}: address`),this.W(`	ldr r6, [r10, #AK_SMPLEN+4*${g[2]}]`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+1}]	; length`),this.W("	mov r6, #0"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+2}]	; position`),this.const(6,g[3],"step"),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+3}]`),this.W(`	mov r6, #${g[4]}`),this.W(`	str r6, [r10, #AK_OPINSTANCE+4*${y+4}]	; volume`)}this.W(`MixRow${u}_${d}:`)}this.W("MixNoRow_"+d+":"),this.W("	sub r4, r4, #1"),this.W(`	str r4, [r10, #AK_OPINSTANCE+4*${l}]`),this.W("	mov r5, #0	; sum");for(let u=0;u<4;u++)m[u]&&(this.W(`	add r14, r10, #AK_OPINSTANCE+4*${l+2+u*5}	; track ${u+1}`),this.W("	ldmia r14, {r4, r6, r12}	; address, length, position"),this.W("	cmp r6, r12, lsr #16"),this.W("	ldrhib r6, [r4, r12, lsr #16]"),this.W("	movls r6, #0	; behind the end of the source"),this.W("	ldrhi r4, [r14, #12]	; step"),this.W("	addhi r12, r12, r4"),this.W("	strhi r12, [r14, #8]"),this.W("	mov r6, r6, asl #24"),this.W("	mov r6, r6, asr #24"),this.W("	ldr r4, [r14, #16]	; volume"),this.W("	mla r5, r6, r4, r5"));this.W(`	mov r${e-1}, r5, asl #2`),this.clamp(e),this.instance+=22}funcBytebeat(e,n){const r=n.indexOf(",");if(r<0)throw ue("bytebeat",n);const a=n.substring(0,r).trim(),o=n.substring(r+1),l=Dn(o);if(!l.ok)throw ue("bytebeat formula ("+l.error+")",o);if(ve(a)===null&&_e(a)===null)throw ue("bytebeat: gain",a);this.bytebeatExpr(l.node),this.W("	mov r4, r4, asl #24"),this.W("	eor r4, r4, #0x80000000"),this.W("	mov r4, r4, asr #16	; the low byte, centred"),this.volVar(e,5,ve(a),_e(a))}mask16(){this.W("	mov r4, r4, lsl #16"),this.W("	mov r4, r4, lsr #16")}compare(e,n){this.W("	cmp r5, r4"),this.W("	mov"+e+" r4, #1"),this.W("	mov"+n+" r4, #0")}bytebeatExpr(e){switch(e.op){case"Const":if(e.value<=255){this.W(`	mov r4, #${e.value}`);return}this.W(`	mov r4, #0x${Ut(e.value&65280)}`),e.value&255&&this.W(`	orr r4, r4, #0x${Ut(e.value&255)}`);return;case"T":this.W("	mov r4, r7, lsl #16"),this.W("	mov r4, r4, lsr #16	; t");return;case"Neg":this.bytebeatExpr(e.a),this.W("	rsb r4, r4, #0"),this.mask16();return;case"Not":this.bytebeatExpr(e.a),this.W("	mvn r4, r4"),this.mask16();return;case"LogNot":this.bytebeatExpr(e.a),this.W("	cmp r4, #0"),this.W("	moveq r4, #1"),this.W("	movne r4, #0");return;case"Cond":{const n=`${this.instNr}_${this.labelNr++}`;this.bytebeatExpr(e.a),this.W("	cmp r4, #0"),this.W("	beq BBElse_"+n),this.bytebeatExpr(e.b),this.W("	b BBEnd_"+n),this.W("BBElse_"+n+":"),this.bytebeatExpr(e.c),this.W("BBEnd_"+n+":");return}}switch(this.bytebeatExpr(e.a),e.b.op==="Const"||e.b.op==="T"?(this.W("	mov r5, r4"),this.bytebeatExpr(e.b)):(this.W("	str r4, [sp, #-4]!"),this.bytebeatExpr(e.b),this.W("	ldr r5, [sp], #4")),e.op){case"Mul":this.W("	mul r4, r5, r4"),this.mask16();break;case"Div":this.usedDivide=!0,this.W("	bl AK_Divide");break;case"Mod":this.usedDivide=!0,this.W("	bl AK_Divide"),this.W("	mov r4, r5");break;case"Add":this.W("	add r4, r5, r4"),this.mask16();break;case"Sub":this.W("	sub r4, r5, r4"),this.mask16();break;case"Shl":case"Shr":this.W("	and r4, r4, #63"),this.W("	cmp r4, #16"),this.W(e.op==="Shl"?"	movlo r4, r5, lsl r4":"	movlo r4, r5, lsr r4"),this.W("	movhs r4, #0"),e.op==="Shl"&&this.mask16();break;case"Lt":this.compare("lo","hs");break;case"Le":this.compare("ls","hi");break;case"Gt":this.compare("hi","ls");break;case"Ge":this.compare("hs","lo");break;case"Eq":this.compare("eq","ne");break;case"Ne":this.compare("ne","eq");break;case"And":this.W("	and r4, r5, r4");break;case"Xor":this.W("	eor r4, r5, r4");break;case"Or":this.W("	orr r4, r5, r4");break;case"LogAnd":this.W("	cmp r5, #0"),this.W("	cmpne r4, #0"),this.W("	movne r4, #1"),this.W("	moveq r4, #0");break;default:this.W("	orrs r4, r5, r4"),this.W("	movne r4, #1");break}}dispatch(e,n,r){switch(n){case"add":this.funcAdd(e,r);break;case"mul":this.funcMul(e,r);break;case"osc_saw":this.funcOscSaw(e,r);break;case"sh":this.funcSh(e,r);break;case"osc_tri":this.funcOscTri(e,r);break;case"enva":this.funcEnva(e,r);break;case"envd":this.funcEnvd(e,r);break;case"osc_sine":this.funcOscSine(e,r);break;case"osc_pulse":this.funcOscPulse(e,r);break;case"osc_noise":this.funcOscNoise(e,r);break;case"clone":this.funcClone(e,r);break;case"clone_reverse":this.funcCloneReverse(e,r);break;case"ctrl":this.funcCtrl(e,r);break;case"dly_cyc":this.funcDlyCyc(e,r);break;case"cmb_flt_n":this.funcCmbFltN(e,r);break;case"sv_flt_n":this.funcSvFltN(e,r);break;case"chordgen":this.funcChordgen(e,r);break;case"reverb":this.funcReverb(e,r);break;case"imported_sample":this.funcImportedSample(e,r);break;case"vol":this.funcVol(e,r);break;case"distortion":this.funcDistortion(e,r);break;case"onepole_flt":this.funcOnepoleFlt(e,r);break;case"adsr":this.funcAdsr(e,r);break;case"samplemixer":this.funcSampleMixer(e,r);break;case"bytebeat":this.funcBytebeat(e,r);break;default:this.W("; TODO: Implement node command '"+n+"'.");break}}writeInstruments(){this.instNr=0,this.buffers=0;for(const e of this.instruments){this.instNr++,this.W(";----------------------------------------------------------------------------"),this.W(`; Instrument ${this.instNr} - '${e.name}'`),this.W(`;----------------------------------------------------------------------------
`),this.instNr===1?this.W("	mov r4, #AK_MaxTempBuffers	; buffers to clear"):this.W(`	mov r4, #${this.buffers}	; buffers to clear`),this.W("	bl AK_ResetVars"),this.W("	mov r7, #0	; Sample byte count"),this.W(`
	AK_PROGRESS
`),this.W(`Inst${this.instNr}Loop:`),this.instance=0,this.dvalue=0,this.buffers=0;for(const n of e.commands){const r=Ae("v{:d} = {}({})",n);if(r===null)throw ue("node",n);const a=be(r[0]);this.W("	; "+n+";"),this.dispatch(a,r[1],r[2]),this.W("")}this.maxInstances=Math.max(this.maxInstances,this.instance),this.maxDvalues=Math.max(this.maxDvalues,this.dvalue),this.maxBuffers=Math.max(this.maxBuffers,this.buffers),this.buffers>0&&this.W(`	sub r9, r9, #2048*4*${this.buffers}	; reset temp buffer base.`),this.W("	mov r4, r0, asr #8"),this.W("	strb r4, [r8], #1"),this.W(`
	AK_FINE_PROGRESS
`),this.W("	add r7, r7, #1"),this.W(`	ldr r4, [r10, #AK_SMPLEN+4*${this.instNr-1}]`),this.W("	cmp r7, r4"),this.W(`	blt Inst${this.instNr}Loop
`),e.loop&&this.loopGenerator(e)}this.W(`; ============================================================================
`),this.W(".if AK_CLEAR_FIRST_2_BYTES"),this.W("	; Clear first 2 bytes of each sample"),this.W("	adr r4, AK_SmpAddr"),this.W(`	mov r7, #${this.instruments.length}	; Num instruments.`),this.W("	mov r0, #0"),this.W(".0:"),this.W("	ldr r6, [r4], #4"),this.W("	strb r0, [r6]"),this.W("	strb r0, [r6, #1]"),this.W("	subs r7, r7, #1"),this.W("	bne .0"),this.W(`.endif
`),this.W(`	ldr pc, [sp], #4
`)}loopGenerator(e){this.W(";----------------------------------------------------------------------------"),this.W(`; Instrument ${this.instNr} - Loop Generator (Offset: ${e.repeatOffset} Length: ${e.repeatLength})`),this.W(`;----------------------------------------------------------------------------
`);const n=Math.min(e.repeatLength,e.repeatOffset);if(n<=0){this.W(`	; no crossfade: the loop starts at the beginning of the sample
`);return}const r=e.repeatOffset+e.repeatLength-n,a=Math.trunc(8388352/n);this.const(7,n,"samples to crossfade"),this.W(`	ldr r6, [r10, #AK_SMPADDR+4*${this.instNr-1}]`),this.W(`	add r6, r6, #${r}	; src1: the end of the loop`),this.W(`	sub r4, r6, #${e.repeatLength}	; src2: the part in front of the loop`),this.const(5,a,`(32767<<8)/${n}`),this.W("	mov r14, #0	; rampup"),this.W("	mov r12, r11, lsl #8	; rampdown"),this.W(`LoopGen_${this.instNr}:`),this.W("	mov r3, r14, lsr #8"),this.W("	mov r2, r12, lsr #8"),this.W("	ldrb r1, [r6]"),this.W("	mov r1, r1, asl #24"),this.W("	mov r1, r1, asr #24"),this.W("	ldrb r0, [r4], #1"),this.W("	mov r0, r0, asl #24"),this.W("	mov r0, r0, asr #24"),this.W("	mul r0, r3, r0"),this.W("	mul r1, r2, r1"),this.W("	add r0, r0, r1"),this.W("	mov r0, r0, asr #15"),this.W("	strb r0, [r6], #1"),this.W("	add r14, r14, r5"),this.W("	sub r12, r12, r5"),this.W(`
	AK_FINE_PROGRESS
`),this.W("	subs r7, r7, #1"),this.W(`	bne LoopGen_${this.instNr}
`)}writeVars(){const e=n=>this.W(n);e(`; ============================================================================
`),e("AK_ResetVars:"),e("	mov r0, #0"),e("	mov r1, #0"),e("	mov r2, #0"),e("	mov r3, #0"),e("	movs r4, r4, lsl #9	; num_buffers * 2048 * 4 / 16 = num_buffers * 512"),e("	beq .2"),e("	mov r6, r9	; Clear temp buffers (delay loop)."),e(".1:"),e("	stmia r6!, {r0-r3}"),e("	subs r4, r4, #1"),e("	bne .1"),e(".2:"),e("	add r6, r10, #AK_OPINSTANCE"),e(`	.rept ${this.maxInstances}	; Max OpInstance values.`),e("	str r0, [r6], #4"),e("	.endr"),this.maxDvalues>0?(e("	mov r4, r11, lsl #16	; 32767<<16"),e(`	.rept ${this.maxDvalues}	; Max envd values.`),e("	str r4, [r6], #4"),e("	.endr")):e("	; No envd values to reset."),e(`	mov pc, lr
`),this.usedAdpcm&&(e("; ============================================================================"),e("; r6 = data, r7 = sample number, r12 = state (value, step - 127) -> r4 = 16 bit value; uses r4-r6"),e("AK_AdpcmNext:"),e("	str lr, [sp, #-4]!"),e("	ldrb r4, [r6, r7, lsr #1]"),e("	tst r7, #1"),e("	moveq r4, r4, lsr #4"),e("	and r4, r4, #15	; nibble"),e("	ldr r5, [r12, #4]"),e("	add r5, r5, #127	; step"),e("	and r6, r4, #7	; m"),e("	add r14, r6, r6"),e("	add r14, r14, #1"),e("	mul r14, r5, r14"),e("	mov r14, r14, lsr #3	; diff = ((2m + 1) * step) >> 3"),e("	tst r4, #8"),e("	rsbne r14, r14, #0"),e("	ldr r4, [r12]"),e("	add r4, r4, r14"),e("	cmp r4, r11		; #32767"),e("	movgt r4, r11"),e("	cmn r4, r11		; #-32768"),e("	mvnlt r4, r11"),e("	str r4, [r12]"),e("	adr r14, AK_AdpcmSteps"),e("	ldrb r14, [r14, r6]"),e("	mul r5, r14, r5"),e("	mov r5, r5, lsr #6	; step = step * steps[m] >> 6, 127..24576"),e("	cmp r5, #24576"),e("	movhi r5, #24576"),e("	cmp r5, #127"),e("	movlo r5, #127"),e("	sub r5, r5, #127"),e("	str r5, [r12, #4]"),e("	ldr pc, [sp], #4"),e("AK_AdpcmSteps:"),e(`	.byte 57,57,57,57,77,102,128,153
`)),this.usedDivide&&(e("; ============================================================================"),e("; r5 = a, r4 = b (0..65535) -> r4 = a / b, r5 = a % b, both 0 for b = 0; uses r6, r12"),e("AK_Divide:"),e("	movs r6, r4, lsl #15"),e("	mov r4, #0"),e("	moveq r5, #0"),e("	moveq pc, lr"),e("	mov r12, #16"),e("AK_DivideLoop:"),e("	cmp r5, r6"),e("	subhs r5, r5, r6"),e("	adc r4, r4, r4"),e("	mov r6, r6, lsr #1"),e("	subs r12, r12, #1"),e("	bne AK_DivideLoop"),e(`	mov pc, lr
`)),e(`; ============================================================================
`),e("AK_Vars:"),e("AK_SmpLen:"),this.instruments.forEach((n,r)=>e(`	.long 0x${Ut(n.length).padStart(8,"0")}	; Instrument ${r+1} Length`));for(let n=this.instruments.length+1;n<32;n++)e(`	.long 0x00000000	; Instrument ${n} Length`);e("AK_ExtSmpLen:");for(let n=1;n<=this.extSampleLens.length;n++)e(`	.long 0x${Ut(this.extSampleLens[n-1]).padStart(8,"0")}	; External Sample ${n} Length`+(this.extAdpcm[n-1]?" (4 bit ADPCM)":""));if(this.usedAdpcmSlots){e("AK_ExtSmpOffset:");let n=0,r=this.extDeltaLen;for(let a=0;a<this.extSampleLens.length;a++)e(`	.long ${this.extAdpcm[a]?r:n}	; External Sample ${a+1}`),this.extAdpcm[a]?r+=Math.trunc((this.extSampleLens[a]+1)/2):n+=this.extSampleLens[a]}e("AK_NoiseSeeds:"),e(`	.long 0x67452301
	.long 0xefcdab89
	.long 0x00000000`),e("AK_SmpAddr:"),e("	.skip AK_MaxInstruments*4"),e("AK_ExtSmpAddr:"),e("	.skip AK_MaxExtSamples*4"),e("AK_OpInstance:"),e(`	.skip ${this.maxInstances}*4`),e(`AK_EnvDValue:
	; NB. Must follow AK_OpInstance!`),this.maxDvalues>0&&e(`	.skip ${this.maxDvalues}*4`),e("AK_ADSRValues:");for(const n of this.adsrValues)e(`	.long ${n[1]}	; attackAmount`),e(`	.long ${n[2]}	; decayAmount`),e(`	.long ${n[3]}	; sustainLevel`),e(`	.long ${n[4]}	; sustainLength`),e(`	.long ${n[5]}	; releaseAmount`),e(`	.long ${n[6]}	; peak`);e(`
; ============================================================================
`),e(`.equ AK_MaxTempBuffers, ${this.maxBuffers}`),e(`.equ AK_TempBufferSize, ${this.maxBuffers*2048*4}`),e(`
; ============================================================================`)}writeHeader(){const e=n=>this.W(n);e("; ============================================================================"),e("; Generated with Aklang2Asm V1.22 (-arm), by Dan/Lemon."),e("; ARM code generator: Aklang2Acorn.py v1.0, by kieran/Bitshifters 2024 (https://github.com/kieranhj/archieklang)."),e("; Based on Alcatraz Amigaklang rendering core. (c) Jochen 'Virgill' Feldkötter 2020-2024."),e("; Input Aklang script = '"+this.source+"'"),e(";"),e("; Define macro 'AK_PROGRESS' for whatever per-instrument progress callback you require (if any)."),e("; Define macro 'AK_FINE_PROGRESS' for whatever per-byte progress callback you require (if any)."),e("; Define symbol 'AK_CLEAR_FIRST_2_BYTES' to true to zero out the first two bytes of each sample, Amiga style."),e("; Call 'AK_Generate' with the registers listed below."),e(`; ============================================================================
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
`)}}function Ld(t,e="script.txt"){return new xd(e).generate(wo(t))}function Wn(t){return Eo(t,yo())}function Rd(t){const e=yo();return e.useProgress=!1,e.useFineProgress=!1,e.wide=!0,e.unz=!0,Eo(t,e)}function Eo(t,e){const r=wo(t).split("$"),l=r.shift().replace(/\r/g,"").replace(/\n/g,"").replace(/ /g,"").split(",");for(const p of l){const m=p.endsWith("a"),u=parseInt(m?p.substring(0,p.length-1):p,10);e.externalSampleLength.push(String(u)),e.externalSampleLengthInt.push(u),e.externalSampleAdpcm.push(m&&u>0),m&&u>0?(e.externalAdpcm=!0,e.externalSampleTotalLength+=Math.trunc((u+1)/2)):(e.externalDeltaLength+=u,e.externalSampleTotalLength+=u)}if(e.externalSlots=Math.max(8,l.length),e.externalSlots>12)throw new Error("Error: more than 12 external samples");const d=[];for(let p=0;p<r.length;p++){const u=r[p].replace(/\r/g,"").replace(/\n/g,"").split("#"),y=u[0].replace(/ /g,"").split(",");let _=u[1].split(";");_=_.filter(E=>E.length>0),d.push({header:y,statements:_})}return kd(e,d,(p,m)=>{const u=m.substring(0,2),g=m.indexOf("(")+1,y=m.indexOf(")"),_=m.substring(g,y).replace(/ /g,"").split(",");return md(p,m,u,_)})}const Id="modulepreload",Nd=function(t){return"/"+t},js={},ko=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),d=l?.nonce||l?.getAttribute("nonce");a=Promise.allSettled(n.map(p=>{if(p=Nd(p),p in js)return;js[p]=!0;const m=p.endsWith(".css"),u=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${u}`))return;const g=document.createElement("link");if(g.rel=m?"stylesheet":Id,m||(g.as="script"),g.crossOrigin="",g.href=p,d&&g.setAttribute("nonce",d),document.head.appendChild(g),m)return new Promise((y,_)=>{g.addEventListener("load",y),g.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${p}`)))})}))}function o(l){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=l,window.dispatchEvent(d),!d.defaultPrevented)throw l}return a.then(l=>{for(const d of l||[])d.status==="rejected"&&o(d.reason);return e().catch(o)})};async function $d(t={}){var e,n=t,r=typeof window=="object",a=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(o){const{createRequire:c}=await ko(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var l=c(import.meta.url)}var d=[],p="./this.program",m=(c,s)=>{throw s},u=import.meta.url,g="";function y(c){return n.locateFile?n.locateFile(c,g):g+c}var _,E;if(o){var S=l("fs");u.startsWith("file:")&&(g=l("path").dirname(l("url").fileURLToPath(u))+"/"),E=c=>{c=F(c)?new URL(c):c;var s=S.readFileSync(c);return s},_=async(c,s=!0)=>{c=F(c)?new URL(c):c;var i=S.readFileSync(c,s?void 0:"utf8");return i},process.argv.length>1&&(p=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(c,s)=>{throw process.exitCode=c,s}}else if(r||a){try{g=new URL(".",u).href}catch{}a&&(E=c=>{var s=new XMLHttpRequest;return s.open("GET",c,!1),s.responseType="arraybuffer",s.send(null),new Uint8Array(s.response)}),_=async c=>{if(F(c))return new Promise((i,f)=>{var h=new XMLHttpRequest;h.open("GET",c,!0),h.responseType="arraybuffer",h.onload=()=>{if(h.status==200||h.status==0&&h.response){i(h.response);return}f(h.status)},h.onerror=f,h.send(null)});var s=await fetch(c,{credentials:"same-origin"});if(s.ok)return s.arrayBuffer();throw new Error(s.status+" : "+s.url)}}var N=console.log.bind(console),$=console.error.bind(console),C,O=!1,V,F=c=>c.startsWith("file://"),j,he,B,Z,D,K,x,T,M,te=!1;function oe(){var c=B.buffer;Z=new Int8Array(c),K=new Int16Array(c),D=new Uint8Array(c),x=new Int32Array(c),T=new Uint32Array(c),M=new BigInt64Array(c),new BigUint64Array(c)}function de(){if(n.preRun)for(typeof n.preRun=="function"&&(n.preRun=[n.preRun]);n.preRun.length;)$t(n.preRun.shift());ut(Pe)}function Ne(){te=!0,!n.noFSInit&&!v.initialized&&v.init(),Yt.__wasm_call_ctors(),v.ignorePermissions=!1}function Se(){_n(),v.quit()}function Ve(){if(n.postRun)for(typeof n.postRun=="function"&&(n.postRun=[n.postRun]);n.postRun.length;)wt(n.postRun.shift());ut(Qe)}var me=0,Le=null;function q(c){me++,n.monitorRunDependencies?.(me)}function le(c){if(me--,n.monitorRunDependencies?.(me),me==0&&Le){var s=Le;Le=null,s()}}function $e(c){n.onAbort?.(c),c="Aborted("+c+")",$(c),O=!0,c+=". Build with -sASSERTIONS for more info.";var s=new WebAssembly.RuntimeError(c);throw he?.(s),s}var ot;function qe(){return n.locateFile?y("vasm-m68k.wasm"):new URL("/assets/vasm-m68k-C1oaWw60.wasm",import.meta.url).href}function Bt(c){if(c==ot&&C)return new Uint8Array(C);if(E)return E(c);throw"both async and sync fetching of the wasm failed"}async function Ot(c){if(!C)try{var s=await _(c);return new Uint8Array(s)}catch{}return Bt(c)}async function Nt(c,s){try{var i=await Ot(c),f=await WebAssembly.instantiate(i,s);return f}catch(h){$(`failed to asynchronously prepare wasm: ${h}`),$e(h)}}async function gt(c,s,i){if(!c&&!F(s)&&!o)try{var f=fetch(s,{credentials:"same-origin"}),h=await WebAssembly.instantiateStreaming(f,i);return h}catch(w){$(`wasm streaming compile failed: ${w}`),$("falling back to ArrayBuffer instantiation")}return Nt(s,i)}function Mt(){return{env:Un,wasi_snapshot_preview1:Un}}async function dt(){function c(w,A){return Yt=w.exports,B=Yt.memory,oe(),zn(Yt),le(),Yt}q();function s(w){return c(w.instance)}var i=Mt();if(n.instantiateWasm)return new Promise((w,A)=>{n.instantiateWasm(i,(k,R)=>{w(c(k))})});ot??=qe();var f=await gt(C,ot,i),h=s(f);return h}class vt{name="ExitStatus";constructor(s){this.message=`Program terminated with exit(${s})`,this.status=s}}var ut=c=>{for(;c.length>0;)c.shift()(n)},Qe=[],wt=c=>Qe.push(c),Pe=[],$t=c=>Pe.push(c),Oe=!1,Ye=()=>{var c=x[+X.varargs>>2];return X.varargs+=4,c},Ke=Ye,fe={isAbs:c=>c.charAt(0)==="/",splitPath:c=>{var s=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return s.exec(c).slice(1)},normalizeArray:(c,s)=>{for(var i=0,f=c.length-1;f>=0;f--){var h=c[f];h==="."?c.splice(f,1):h===".."?(c.splice(f,1),i++):i&&(c.splice(f,1),i--)}if(s)for(;i;i--)c.unshift("..");return c},normalize:c=>{var s=fe.isAbs(c),i=c.slice(-1)==="/";return c=fe.normalizeArray(c.split("/").filter(f=>!!f),!s).join("/"),!c&&!s&&(c="."),c&&i&&(c+="/"),(s?"/":"")+c},dirname:c=>{var s=fe.splitPath(c),i=s[0],f=s[1];return!i&&!f?".":(f&&(f=f.slice(0,-1)),i+f)},basename:c=>c&&c.match(/([^\/]+|\/)\/*$/)[1],join:(...c)=>fe.normalize(c.join("/")),join2:(c,s)=>fe.normalize(c+"/"+s)},ge=()=>{if(o){var c=l("crypto");return s=>c.randomFillSync(s)}return s=>crypto.getRandomValues(s)},yt=c=>{(yt=ge())(c)},ft={resolve:(...c)=>{for(var s="",i=!1,f=c.length-1;f>=-1&&!i;f--){var h=f>=0?c[f]:v.cwd();if(typeof h!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!h)return"";s=h+"/"+s,i=fe.isAbs(h)}return s=fe.normalizeArray(s.split("/").filter(w=>!!w),!i).join("/"),(i?"/":"")+s||"."},relative:(c,s)=>{c=ft.resolve(c).slice(1),s=ft.resolve(s).slice(1);function i(P){for(var Y=0;Y<P.length&&P[Y]==="";Y++);for(var ae=P.length-1;ae>=0&&P[ae]==="";ae--);return Y>ae?[]:P.slice(Y,ae-Y+1)}for(var f=i(c.split("/")),h=i(s.split("/")),w=Math.min(f.length,h.length),A=w,k=0;k<w;k++)if(f[k]!==h[k]){A=k;break}for(var R=[],k=A;k<f.length;k++)R.push("..");return R=R.concat(h.slice(A)),R.join("/")}},mt=typeof TextDecoder<"u"?new TextDecoder:void 0,pe=(c,s,i,f)=>{for(var h=s+i;c[s]&&!(s>=h);)++s;return s},et=(c,s=0,i,f)=>{var h=pe(c,s,i);if(h-s>16&&c.buffer&&mt)return mt.decode(c.subarray(s,h));for(var w="";s<h;){var A=c[s++];if(!(A&128)){w+=String.fromCharCode(A);continue}var k=c[s++]&63;if((A&224)==192){w+=String.fromCharCode((A&31)<<6|k);continue}var R=c[s++]&63;if((A&240)==224?A=(A&15)<<12|k<<6|R:A=(A&7)<<18|k<<12|R<<6|c[s++]&63,A<65536)w+=String.fromCharCode(A);else{var P=A-65536;w+=String.fromCharCode(55296|P>>10,56320|P&1023)}}return w},ze=[],tt=c=>{for(var s=0,i=0;i<c.length;++i){var f=c.charCodeAt(i);f<=127?s++:f<=2047?s+=2:f>=55296&&f<=57343?(s+=4,++i):s+=3}return s},_t=(c,s,i,f)=>{if(!(f>0))return 0;for(var h=i,w=i+f-1,A=0;A<c.length;++A){var k=c.codePointAt(A);if(k<=127){if(i>=w)break;s[i++]=k}else if(k<=2047){if(i+1>=w)break;s[i++]=192|k>>6,s[i++]=128|k&63}else if(k<=65535){if(i+2>=w)break;s[i++]=224|k>>12,s[i++]=128|k>>6&63,s[i++]=128|k&63}else{if(i+3>=w)break;s[i++]=240|k>>18,s[i++]=128|k>>12&63,s[i++]=128|k>>6&63,s[i++]=128|k&63,A++}}return s[i]=0,i-h},Be=(c,s,i)=>{var f=tt(c)+1,h=new Array(f),w=_t(c,h,0,h.length);return h.length=w,h},At=()=>{if(!ze.length){var c=null;if(o){var s=256,i=Buffer.alloc(s),f=0,h=process.stdin.fd;try{f=S.readSync(h,i,0,s)}catch(w){if(w.toString().includes("EOF"))f=0;else throw w}f>0&&(c=i.slice(0,f).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(c=window.prompt("Input: "),c!==null&&(c+=`
`));if(!c)return null;ze=Be(c)}return ze.shift()},nt={ttys:[],init(){},shutdown(){},register(c,s){nt.ttys[c]={input:[],output:[],ops:s},v.registerDevice(c,nt.stream_ops)},stream_ops:{open(c){var s=nt.ttys[c.node.rdev];if(!s)throw new v.ErrnoError(43);c.tty=s,c.seekable=!1},close(c){c.tty.ops.fsync(c.tty)},fsync(c){c.tty.ops.fsync(c.tty)},read(c,s,i,f,h){if(!c.tty||!c.tty.ops.get_char)throw new v.ErrnoError(60);for(var w=0,A=0;A<f;A++){var k;try{k=c.tty.ops.get_char(c.tty)}catch{throw new v.ErrnoError(29)}if(k===void 0&&w===0)throw new v.ErrnoError(6);if(k==null)break;w++,s[i+A]=k}return w&&(c.node.atime=Date.now()),w},write(c,s,i,f,h){if(!c.tty||!c.tty.ops.put_char)throw new v.ErrnoError(60);try{for(var w=0;w<f;w++)c.tty.ops.put_char(c.tty,s[i+w])}catch{throw new v.ErrnoError(29)}return f&&(c.node.mtime=c.node.ctime=Date.now()),w}},default_tty_ops:{get_char(c){return At()},put_char(c,s){s===null||s===10?(N(et(c.output)),c.output=[]):s!=0&&c.output.push(s)},fsync(c){c.output?.length>0&&(N(et(c.output)),c.output=[])},ioctl_tcgets(c){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(c,s,i){return 0},ioctl_tiocgwinsz(c){return[24,80]}},default_tty1_ops:{put_char(c,s){s===null||s===10?($(et(c.output)),c.output=[]):s!=0&&c.output.push(s)},fsync(c){c.output?.length>0&&($(et(c.output)),c.output=[])}}},Ze=c=>{$e()},ne={ops_table:null,mount(c){return ne.createNode(null,"/",16895,0)},createNode(c,s,i,f){if(v.isBlkdev(i)||v.isFIFO(i))throw new v.ErrnoError(63);ne.ops_table||={dir:{node:{getattr:ne.node_ops.getattr,setattr:ne.node_ops.setattr,lookup:ne.node_ops.lookup,mknod:ne.node_ops.mknod,rename:ne.node_ops.rename,unlink:ne.node_ops.unlink,rmdir:ne.node_ops.rmdir,readdir:ne.node_ops.readdir,symlink:ne.node_ops.symlink},stream:{llseek:ne.stream_ops.llseek}},file:{node:{getattr:ne.node_ops.getattr,setattr:ne.node_ops.setattr},stream:{llseek:ne.stream_ops.llseek,read:ne.stream_ops.read,write:ne.stream_ops.write,mmap:ne.stream_ops.mmap,msync:ne.stream_ops.msync}},link:{node:{getattr:ne.node_ops.getattr,setattr:ne.node_ops.setattr,readlink:ne.node_ops.readlink},stream:{}},chrdev:{node:{getattr:ne.node_ops.getattr,setattr:ne.node_ops.setattr},stream:v.chrdev_stream_ops}};var h=v.createNode(c,s,i,f);return v.isDir(h.mode)?(h.node_ops=ne.ops_table.dir.node,h.stream_ops=ne.ops_table.dir.stream,h.contents={}):v.isFile(h.mode)?(h.node_ops=ne.ops_table.file.node,h.stream_ops=ne.ops_table.file.stream,h.usedBytes=0,h.contents=null):v.isLink(h.mode)?(h.node_ops=ne.ops_table.link.node,h.stream_ops=ne.ops_table.link.stream):v.isChrdev(h.mode)&&(h.node_ops=ne.ops_table.chrdev.node,h.stream_ops=ne.ops_table.chrdev.stream),h.atime=h.mtime=h.ctime=Date.now(),c&&(c.contents[s]=h,c.atime=c.mtime=c.ctime=h.atime),h},getFileDataAsTypedArray(c){return c.contents?c.contents.subarray?c.contents.subarray(0,c.usedBytes):new Uint8Array(c.contents):new Uint8Array(0)},expandFileStorage(c,s){var i=c.contents?c.contents.length:0;if(!(i>=s)){var f=1024*1024;s=Math.max(s,i*(i<f?2:1.125)>>>0),i!=0&&(s=Math.max(s,256));var h=c.contents;c.contents=new Uint8Array(s),c.usedBytes>0&&c.contents.set(h.subarray(0,c.usedBytes),0)}},resizeFileStorage(c,s){if(c.usedBytes!=s)if(s==0)c.contents=null,c.usedBytes=0;else{var i=c.contents;c.contents=new Uint8Array(s),i&&c.contents.set(i.subarray(0,Math.min(s,c.usedBytes))),c.usedBytes=s}},node_ops:{getattr(c){var s={};return s.dev=v.isChrdev(c.mode)?c.id:1,s.ino=c.id,s.mode=c.mode,s.nlink=1,s.uid=0,s.gid=0,s.rdev=c.rdev,v.isDir(c.mode)?s.size=4096:v.isFile(c.mode)?s.size=c.usedBytes:v.isLink(c.mode)?s.size=c.link.length:s.size=0,s.atime=new Date(c.atime),s.mtime=new Date(c.mtime),s.ctime=new Date(c.ctime),s.blksize=4096,s.blocks=Math.ceil(s.size/s.blksize),s},setattr(c,s){for(const i of["mode","atime","mtime","ctime"])s[i]!=null&&(c[i]=s[i]);s.size!==void 0&&ne.resizeFileStorage(c,s.size)},lookup(c,s){throw ne.doesNotExistError||(ne.doesNotExistError=new v.ErrnoError(44),ne.doesNotExistError.stack="<generic error, no stack>"),ne.doesNotExistError},mknod(c,s,i,f){return ne.createNode(c,s,i,f)},rename(c,s,i){var f;try{f=v.lookupNode(s,i)}catch{}if(f){if(v.isDir(c.mode))for(var h in f.contents)throw new v.ErrnoError(55);v.hashRemoveNode(f)}delete c.parent.contents[c.name],s.contents[i]=c,c.name=i,s.ctime=s.mtime=c.parent.ctime=c.parent.mtime=Date.now()},unlink(c,s){delete c.contents[s],c.ctime=c.mtime=Date.now()},rmdir(c,s){var i=v.lookupNode(c,s);for(var f in i.contents)throw new v.ErrnoError(55);delete c.contents[s],c.ctime=c.mtime=Date.now()},readdir(c){return[".","..",...Object.keys(c.contents)]},symlink(c,s,i){var f=ne.createNode(c,s,41471,0);return f.link=i,f},readlink(c){if(!v.isLink(c.mode))throw new v.ErrnoError(28);return c.link}},stream_ops:{read(c,s,i,f,h){var w=c.node.contents;if(h>=c.node.usedBytes)return 0;var A=Math.min(c.node.usedBytes-h,f);if(A>8&&w.subarray)s.set(w.subarray(h,h+A),i);else for(var k=0;k<A;k++)s[i+k]=w[h+k];return A},write(c,s,i,f,h,w){if(s.buffer===Z.buffer&&(w=!1),!f)return 0;var A=c.node;if(A.mtime=A.ctime=Date.now(),s.subarray&&(!A.contents||A.contents.subarray)){if(w)return A.contents=s.subarray(i,i+f),A.usedBytes=f,f;if(A.usedBytes===0&&h===0)return A.contents=s.slice(i,i+f),A.usedBytes=f,f;if(h+f<=A.usedBytes)return A.contents.set(s.subarray(i,i+f),h),f}if(ne.expandFileStorage(A,h+f),A.contents.subarray&&s.subarray)A.contents.set(s.subarray(i,i+f),h);else for(var k=0;k<f;k++)A.contents[h+k]=s[i+k];return A.usedBytes=Math.max(A.usedBytes,h+f),f},llseek(c,s,i){var f=s;if(i===1?f+=c.position:i===2&&v.isFile(c.node.mode)&&(f+=c.node.usedBytes),f<0)throw new v.ErrnoError(28);return f},mmap(c,s,i,f,h){if(!v.isFile(c.node.mode))throw new v.ErrnoError(43);var w,A,k=c.node.contents;if(!(h&2)&&k&&k.buffer===Z.buffer)A=!1,w=k.byteOffset;else{if(A=!0,w=Ze(),!w)throw new v.ErrnoError(48);k&&((i>0||i+s<k.length)&&(k.subarray?k=k.subarray(i,i+s):k=Array.prototype.slice.call(k,i,i+s)),Z.set(k,w))}return{ptr:w,allocated:A}},msync(c,s,i,f,h){return ne.stream_ops.write(c,s,0,f,i,!1),0}}},re=async c=>{var s=await _(c);return new Uint8Array(s)},qt=(...c)=>v.createDataFile(...c),rt=[],Et=(c,s,i,f)=>{typeof Browser<"u"&&Browser.init();var h=!1;return rt.forEach(w=>{h||w.canHandle(s)&&(w.handle(c,s,i,f),h=!0)}),h},Pt=(c,s,i,f,h,w,A,k,R,P)=>{var Y=s?ft.resolve(fe.join2(c,s)):c;function ae(ee){function H(z){P?.(),k||qt(c,s,z,f,h,R),w?.(),le()}Et(ee,Y,H,()=>{A?.(),le()})||H(ee)}q(),typeof i=="string"?re(i).then(ae,A):ae(i)},it=c=>{var s={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},i=s[c];if(typeof i>"u")throw new Error(`Unknown file open mode: ${c}`);return i},I=(c,s)=>{var i=0;return c&&(i|=365),s&&(i|=146),i},v={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(c){this.errno=c}},FSStream:class{shared={};get object(){return this.node}set object(c){this.node=c}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(c){this.shared.flags=c}get position(){return this.shared.position}set position(c){this.shared.position=c}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(c,s,i,f){c||(c=this),this.parent=c,this.mount=c.mount,this.id=v.nextInode++,this.name=s,this.mode=i,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(c){c?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(c){c?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return v.isDir(this.mode)}get isDevice(){return v.isChrdev(this.mode)}},lookupPath(c,s={}){if(!c)throw new v.ErrnoError(44);s.follow_mount??=!0,fe.isAbs(c)||(c=v.cwd()+"/"+c);e:for(var i=0;i<40;i++){for(var f=c.split("/").filter(P=>!!P),h=v.root,w="/",A=0;A<f.length;A++){var k=A===f.length-1;if(k&&s.parent)break;if(f[A]!=="."){if(f[A]===".."){if(w=fe.dirname(w),v.isRoot(h)){c=w+"/"+f.slice(A+1).join("/"),i--;continue e}else h=h.parent;continue}w=fe.join2(w,f[A]);try{h=v.lookupNode(h,f[A])}catch(P){if(P?.errno===44&&k&&s.noent_okay)return{path:w};throw P}if(v.isMountpoint(h)&&(!k||s.follow_mount)&&(h=h.mounted.root),v.isLink(h.mode)&&(!k||s.follow)){if(!h.node_ops.readlink)throw new v.ErrnoError(52);var R=h.node_ops.readlink(h);fe.isAbs(R)||(R=fe.dirname(w)+"/"+R),c=R+"/"+f.slice(A+1).join("/");continue e}}}return{path:w,node:h}}throw new v.ErrnoError(32)},getPath(c){for(var s;;){if(v.isRoot(c)){var i=c.mount.mountpoint;return s?i[i.length-1]!=="/"?`${i}/${s}`:i+s:i}s=s?`${c.name}/${s}`:c.name,c=c.parent}},hashName(c,s){for(var i=0,f=0;f<s.length;f++)i=(i<<5)-i+s.charCodeAt(f)|0;return(c+i>>>0)%v.nameTable.length},hashAddNode(c){var s=v.hashName(c.parent.id,c.name);c.name_next=v.nameTable[s],v.nameTable[s]=c},hashRemoveNode(c){var s=v.hashName(c.parent.id,c.name);if(v.nameTable[s]===c)v.nameTable[s]=c.name_next;else for(var i=v.nameTable[s];i;){if(i.name_next===c){i.name_next=c.name_next;break}i=i.name_next}},lookupNode(c,s){var i=v.mayLookup(c);if(i)throw new v.ErrnoError(i);for(var f=v.hashName(c.id,s),h=v.nameTable[f];h;h=h.name_next){var w=h.name;if(h.parent.id===c.id&&w===s)return h}return v.lookup(c,s)},createNode(c,s,i,f){var h=new v.FSNode(c,s,i,f);return v.hashAddNode(h),h},destroyNode(c){v.hashRemoveNode(c)},isRoot(c){return c===c.parent},isMountpoint(c){return!!c.mounted},isFile(c){return(c&61440)===32768},isDir(c){return(c&61440)===16384},isLink(c){return(c&61440)===40960},isChrdev(c){return(c&61440)===8192},isBlkdev(c){return(c&61440)===24576},isFIFO(c){return(c&61440)===4096},isSocket(c){return(c&49152)===49152},flagsToPermissionString(c){var s=["r","w","rw"][c&3];return c&512&&(s+="w"),s},nodePermissions(c,s){return v.ignorePermissions?0:s.includes("r")&&!(c.mode&292)||s.includes("w")&&!(c.mode&146)||s.includes("x")&&!(c.mode&73)?2:0},mayLookup(c){if(!v.isDir(c.mode))return 54;var s=v.nodePermissions(c,"x");return s||(c.node_ops.lookup?0:2)},mayCreate(c,s){if(!v.isDir(c.mode))return 54;try{var i=v.lookupNode(c,s);return 20}catch{}return v.nodePermissions(c,"wx")},mayDelete(c,s,i){var f;try{f=v.lookupNode(c,s)}catch(w){return w.errno}var h=v.nodePermissions(c,"wx");if(h)return h;if(i){if(!v.isDir(f.mode))return 54;if(v.isRoot(f)||v.getPath(f)===v.cwd())return 10}else if(v.isDir(f.mode))return 31;return 0},mayOpen(c,s){return c?v.isLink(c.mode)?32:v.isDir(c.mode)&&(v.flagsToPermissionString(s)!=="r"||s&576)?31:v.nodePermissions(c,v.flagsToPermissionString(s)):44},checkOpExists(c,s){if(!c)throw new v.ErrnoError(s);return c},MAX_OPEN_FDS:4096,nextfd(){for(var c=0;c<=v.MAX_OPEN_FDS;c++)if(!v.streams[c])return c;throw new v.ErrnoError(33)},getStreamChecked(c){var s=v.getStream(c);if(!s)throw new v.ErrnoError(8);return s},getStream:c=>v.streams[c],createStream(c,s=-1){return c=Object.assign(new v.FSStream,c),s==-1&&(s=v.nextfd()),c.fd=s,v.streams[s]=c,c},closeStream(c){v.streams[c]=null},dupStream(c,s=-1){var i=v.createStream(c,s);return i.stream_ops?.dup?.(i),i},doSetAttr(c,s,i){var f=c?.stream_ops.setattr,h=f?c:s;f??=s.node_ops.setattr,v.checkOpExists(f,63),f(h,i)},chrdev_stream_ops:{open(c){var s=v.getDevice(c.node.rdev);c.stream_ops=s.stream_ops,c.stream_ops.open?.(c)},llseek(){throw new v.ErrnoError(70)}},major:c=>c>>8,minor:c=>c&255,makedev:(c,s)=>c<<8|s,registerDevice(c,s){v.devices[c]={stream_ops:s}},getDevice:c=>v.devices[c],getMounts(c){for(var s=[],i=[c];i.length;){var f=i.pop();s.push(f),i.push(...f.mounts)}return s},syncfs(c,s){typeof c=="function"&&(s=c,c=!1),v.syncFSRequests++,v.syncFSRequests>1&&$(`warning: ${v.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var i=v.getMounts(v.root.mount),f=0;function h(A){return v.syncFSRequests--,s(A)}function w(A){if(A)return w.errored?void 0:(w.errored=!0,h(A));++f>=i.length&&h(null)}i.forEach(A=>{if(!A.type.syncfs)return w(null);A.type.syncfs(A,c,w)})},mount(c,s,i){var f=i==="/",h=!i,w;if(f&&v.root)throw new v.ErrnoError(10);if(!f&&!h){var A=v.lookupPath(i,{follow_mount:!1});if(i=A.path,w=A.node,v.isMountpoint(w))throw new v.ErrnoError(10);if(!v.isDir(w.mode))throw new v.ErrnoError(54)}var k={type:c,opts:s,mountpoint:i,mounts:[]},R=c.mount(k);return R.mount=k,k.root=R,f?v.root=R:w&&(w.mounted=k,w.mount&&w.mount.mounts.push(k)),R},unmount(c){var s=v.lookupPath(c,{follow_mount:!1});if(!v.isMountpoint(s.node))throw new v.ErrnoError(28);var i=s.node,f=i.mounted,h=v.getMounts(f);Object.keys(v.nameTable).forEach(A=>{for(var k=v.nameTable[A];k;){var R=k.name_next;h.includes(k.mount)&&v.destroyNode(k),k=R}}),i.mounted=null;var w=i.mount.mounts.indexOf(f);i.mount.mounts.splice(w,1)},lookup(c,s){return c.node_ops.lookup(c,s)},mknod(c,s,i){var f=v.lookupPath(c,{parent:!0}),h=f.node,w=fe.basename(c);if(!w)throw new v.ErrnoError(28);if(w==="."||w==="..")throw new v.ErrnoError(20);var A=v.mayCreate(h,w);if(A)throw new v.ErrnoError(A);if(!h.node_ops.mknod)throw new v.ErrnoError(63);return h.node_ops.mknod(h,w,s,i)},statfs(c){return v.statfsNode(v.lookupPath(c,{follow:!0}).node)},statfsStream(c){return v.statfsNode(c.node)},statfsNode(c){var s={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:v.nextInode,ffree:v.nextInode-1,fsid:42,flags:2,namelen:255};return c.node_ops.statfs&&Object.assign(s,c.node_ops.statfs(c.mount.opts.root)),s},create(c,s=438){return s&=4095,s|=32768,v.mknod(c,s,0)},mkdir(c,s=511){return s&=1023,s|=16384,v.mknod(c,s,0)},mkdirTree(c,s){var i=c.split("/"),f="";for(var h of i)if(h){(f||fe.isAbs(c))&&(f+="/"),f+=h;try{v.mkdir(f,s)}catch(w){if(w.errno!=20)throw w}}},mkdev(c,s,i){return typeof i>"u"&&(i=s,s=438),s|=8192,v.mknod(c,s,i)},symlink(c,s){if(!ft.resolve(c))throw new v.ErrnoError(44);var i=v.lookupPath(s,{parent:!0}),f=i.node;if(!f)throw new v.ErrnoError(44);var h=fe.basename(s),w=v.mayCreate(f,h);if(w)throw new v.ErrnoError(w);if(!f.node_ops.symlink)throw new v.ErrnoError(63);return f.node_ops.symlink(f,h,c)},rename(c,s){var i=fe.dirname(c),f=fe.dirname(s),h=fe.basename(c),w=fe.basename(s),A,k,R;if(A=v.lookupPath(c,{parent:!0}),k=A.node,A=v.lookupPath(s,{parent:!0}),R=A.node,!k||!R)throw new v.ErrnoError(44);if(k.mount!==R.mount)throw new v.ErrnoError(75);var P=v.lookupNode(k,h),Y=ft.relative(c,f);if(Y.charAt(0)!==".")throw new v.ErrnoError(28);if(Y=ft.relative(s,i),Y.charAt(0)!==".")throw new v.ErrnoError(55);var ae;try{ae=v.lookupNode(R,w)}catch{}if(P!==ae){var ee=v.isDir(P.mode),H=v.mayDelete(k,h,ee);if(H)throw new v.ErrnoError(H);if(H=ae?v.mayDelete(R,w,ee):v.mayCreate(R,w),H)throw new v.ErrnoError(H);if(!k.node_ops.rename)throw new v.ErrnoError(63);if(v.isMountpoint(P)||ae&&v.isMountpoint(ae))throw new v.ErrnoError(10);if(R!==k&&(H=v.nodePermissions(k,"w"),H))throw new v.ErrnoError(H);v.hashRemoveNode(P);try{k.node_ops.rename(P,R,w),P.parent=R}catch(z){throw z}finally{v.hashAddNode(P)}}},rmdir(c){var s=v.lookupPath(c,{parent:!0}),i=s.node,f=fe.basename(c),h=v.lookupNode(i,f),w=v.mayDelete(i,f,!0);if(w)throw new v.ErrnoError(w);if(!i.node_ops.rmdir)throw new v.ErrnoError(63);if(v.isMountpoint(h))throw new v.ErrnoError(10);i.node_ops.rmdir(i,f),v.destroyNode(h)},readdir(c){var s=v.lookupPath(c,{follow:!0}),i=s.node,f=v.checkOpExists(i.node_ops.readdir,54);return f(i)},unlink(c){var s=v.lookupPath(c,{parent:!0}),i=s.node;if(!i)throw new v.ErrnoError(44);var f=fe.basename(c),h=v.lookupNode(i,f),w=v.mayDelete(i,f,!1);if(w)throw new v.ErrnoError(w);if(!i.node_ops.unlink)throw new v.ErrnoError(63);if(v.isMountpoint(h))throw new v.ErrnoError(10);i.node_ops.unlink(i,f),v.destroyNode(h)},readlink(c){var s=v.lookupPath(c),i=s.node;if(!i)throw new v.ErrnoError(44);if(!i.node_ops.readlink)throw new v.ErrnoError(28);return i.node_ops.readlink(i)},stat(c,s){var i=v.lookupPath(c,{follow:!s}),f=i.node,h=v.checkOpExists(f.node_ops.getattr,63);return h(f)},fstat(c){var s=v.getStreamChecked(c),i=s.node,f=s.stream_ops.getattr,h=f?s:i;return f??=i.node_ops.getattr,v.checkOpExists(f,63),f(h)},lstat(c){return v.stat(c,!0)},doChmod(c,s,i,f){v.doSetAttr(c,s,{mode:i&4095|s.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(c,s,i){var f;if(typeof c=="string"){var h=v.lookupPath(c,{follow:!i});f=h.node}else f=c;v.doChmod(null,f,s,i)},lchmod(c,s){v.chmod(c,s,!0)},fchmod(c,s){var i=v.getStreamChecked(c);v.doChmod(i,i.node,s,!1)},doChown(c,s,i){v.doSetAttr(c,s,{timestamp:Date.now(),dontFollow:i})},chown(c,s,i,f){var h;if(typeof c=="string"){var w=v.lookupPath(c,{follow:!f});h=w.node}else h=c;v.doChown(null,h,f)},lchown(c,s,i){v.chown(c,s,i,!0)},fchown(c,s,i){var f=v.getStreamChecked(c);v.doChown(f,f.node,!1)},doTruncate(c,s,i){if(v.isDir(s.mode))throw new v.ErrnoError(31);if(!v.isFile(s.mode))throw new v.ErrnoError(28);var f=v.nodePermissions(s,"w");if(f)throw new v.ErrnoError(f);v.doSetAttr(c,s,{size:i,timestamp:Date.now()})},truncate(c,s){if(s<0)throw new v.ErrnoError(28);var i;if(typeof c=="string"){var f=v.lookupPath(c,{follow:!0});i=f.node}else i=c;v.doTruncate(null,i,s)},ftruncate(c,s){var i=v.getStreamChecked(c);if(s<0||!(i.flags&2097155))throw new v.ErrnoError(28);v.doTruncate(i,i.node,s)},utime(c,s,i){var f=v.lookupPath(c,{follow:!0}),h=f.node,w=v.checkOpExists(h.node_ops.setattr,63);w(h,{atime:s,mtime:i})},open(c,s,i=438){if(c==="")throw new v.ErrnoError(44);s=typeof s=="string"?it(s):s,s&64?i=i&4095|32768:i=0;var f,h;if(typeof c=="object")f=c;else{h=c.endsWith("/");var w=v.lookupPath(c,{follow:!(s&131072),noent_okay:!0});f=w.node,c=w.path}var A=!1;if(s&64)if(f){if(s&128)throw new v.ErrnoError(20)}else{if(h)throw new v.ErrnoError(31);f=v.mknod(c,i|511,0),A=!0}if(!f)throw new v.ErrnoError(44);if(v.isChrdev(f.mode)&&(s&=-513),s&65536&&!v.isDir(f.mode))throw new v.ErrnoError(54);if(!A){var k=v.mayOpen(f,s);if(k)throw new v.ErrnoError(k)}s&512&&!A&&v.truncate(f,0),s&=-131713;var R=v.createStream({node:f,path:v.getPath(f),flags:s,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return R.stream_ops.open&&R.stream_ops.open(R),A&&v.chmod(f,i&511),n.logReadFiles&&!(s&1)&&(c in v.readFiles||(v.readFiles[c]=1)),R},close(c){if(v.isClosed(c))throw new v.ErrnoError(8);c.getdents&&(c.getdents=null);try{c.stream_ops.close&&c.stream_ops.close(c)}catch(s){throw s}finally{v.closeStream(c.fd)}c.fd=null},isClosed(c){return c.fd===null},llseek(c,s,i){if(v.isClosed(c))throw new v.ErrnoError(8);if(!c.seekable||!c.stream_ops.llseek)throw new v.ErrnoError(70);if(i!=0&&i!=1&&i!=2)throw new v.ErrnoError(28);return c.position=c.stream_ops.llseek(c,s,i),c.ungotten=[],c.position},read(c,s,i,f,h){if(f<0||h<0)throw new v.ErrnoError(28);if(v.isClosed(c))throw new v.ErrnoError(8);if((c.flags&2097155)===1)throw new v.ErrnoError(8);if(v.isDir(c.node.mode))throw new v.ErrnoError(31);if(!c.stream_ops.read)throw new v.ErrnoError(28);var w=typeof h<"u";if(!w)h=c.position;else if(!c.seekable)throw new v.ErrnoError(70);var A=c.stream_ops.read(c,s,i,f,h);return w||(c.position+=A),A},write(c,s,i,f,h,w){if(f<0||h<0)throw new v.ErrnoError(28);if(v.isClosed(c))throw new v.ErrnoError(8);if(!(c.flags&2097155))throw new v.ErrnoError(8);if(v.isDir(c.node.mode))throw new v.ErrnoError(31);if(!c.stream_ops.write)throw new v.ErrnoError(28);c.seekable&&c.flags&1024&&v.llseek(c,0,2);var A=typeof h<"u";if(!A)h=c.position;else if(!c.seekable)throw new v.ErrnoError(70);var k=c.stream_ops.write(c,s,i,f,h,w);return A||(c.position+=k),k},mmap(c,s,i,f,h){if(f&2&&!(h&2)&&(c.flags&2097155)!==2)throw new v.ErrnoError(2);if((c.flags&2097155)===1)throw new v.ErrnoError(2);if(!c.stream_ops.mmap)throw new v.ErrnoError(43);if(!s)throw new v.ErrnoError(28);return c.stream_ops.mmap(c,s,i,f,h)},msync(c,s,i,f,h){return c.stream_ops.msync?c.stream_ops.msync(c,s,i,f,h):0},ioctl(c,s,i){if(!c.stream_ops.ioctl)throw new v.ErrnoError(59);return c.stream_ops.ioctl(c,s,i)},readFile(c,s={}){if(s.flags=s.flags||0,s.encoding=s.encoding||"binary",s.encoding!=="utf8"&&s.encoding!=="binary")throw new Error(`Invalid encoding type "${s.encoding}"`);var i=v.open(c,s.flags),f=v.stat(c),h=f.size,w=new Uint8Array(h);return v.read(i,w,0,h,0),s.encoding==="utf8"&&(w=et(w)),v.close(i),w},writeFile(c,s,i={}){i.flags=i.flags||577;var f=v.open(c,i.flags,i.mode);if(typeof s=="string"&&(s=new Uint8Array(Be(s))),ArrayBuffer.isView(s))v.write(f,s,0,s.byteLength,void 0,i.canOwn);else throw new Error("Unsupported data type");v.close(f)},cwd:()=>v.currentPath,chdir(c){var s=v.lookupPath(c,{follow:!0});if(s.node===null)throw new v.ErrnoError(44);if(!v.isDir(s.node.mode))throw new v.ErrnoError(54);var i=v.nodePermissions(s.node,"x");if(i)throw new v.ErrnoError(i);v.currentPath=s.path},createDefaultDirectories(){v.mkdir("/tmp"),v.mkdir("/home"),v.mkdir("/home/web_user")},createDefaultDevices(){v.mkdir("/dev"),v.registerDevice(v.makedev(1,3),{read:()=>0,write:(f,h,w,A,k)=>A,llseek:()=>0}),v.mkdev("/dev/null",v.makedev(1,3)),nt.register(v.makedev(5,0),nt.default_tty_ops),nt.register(v.makedev(6,0),nt.default_tty1_ops),v.mkdev("/dev/tty",v.makedev(5,0)),v.mkdev("/dev/tty1",v.makedev(6,0));var c=new Uint8Array(1024),s=0,i=()=>(s===0&&(yt(c),s=c.byteLength),c[--s]);v.createDevice("/dev","random",i),v.createDevice("/dev","urandom",i),v.mkdir("/dev/shm"),v.mkdir("/dev/shm/tmp")},createSpecialDirectories(){v.mkdir("/proc");var c=v.mkdir("/proc/self");v.mkdir("/proc/self/fd"),v.mount({mount(){var s=v.createNode(c,"fd",16895,73);return s.stream_ops={llseek:ne.stream_ops.llseek},s.node_ops={lookup(i,f){var h=+f,w=v.getStreamChecked(h),A={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>w.path},id:h+1};return A.parent=A,A},readdir(){return Array.from(v.streams.entries()).filter(([i,f])=>f).map(([i,f])=>i.toString())}},s}},{},"/proc/self/fd")},createStandardStreams(c,s,i){c?v.createDevice("/dev","stdin",c):v.symlink("/dev/tty","/dev/stdin"),s?v.createDevice("/dev","stdout",null,s):v.symlink("/dev/tty","/dev/stdout"),i?v.createDevice("/dev","stderr",null,i):v.symlink("/dev/tty1","/dev/stderr"),v.open("/dev/stdin",0),v.open("/dev/stdout",1),v.open("/dev/stderr",1)},staticInit(){v.nameTable=new Array(4096),v.mount(ne,{},"/"),v.createDefaultDirectories(),v.createDefaultDevices(),v.createSpecialDirectories(),v.filesystems={MEMFS:ne}},init(c,s,i){v.initialized=!0,c??=n.stdin,s??=n.stdout,i??=n.stderr,v.createStandardStreams(c,s,i)},quit(){v.initialized=!1,An(0);for(var c of v.streams)c&&v.close(c)},findObject(c,s){var i=v.analyzePath(c,s);return i.exists?i.object:null},analyzePath(c,s){try{var i=v.lookupPath(c,{follow:!s});c=i.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var i=v.lookupPath(c,{parent:!0});f.parentExists=!0,f.parentPath=i.path,f.parentObject=i.node,f.name=fe.basename(c),i=v.lookupPath(c,{follow:!s}),f.exists=!0,f.path=i.path,f.object=i.node,f.name=i.node.name,f.isRoot=i.path==="/"}catch(h){f.error=h.errno}return f},createPath(c,s,i,f){c=typeof c=="string"?c:v.getPath(c);for(var h=s.split("/").reverse();h.length;){var w=h.pop();if(w){var A=fe.join2(c,w);try{v.mkdir(A)}catch(k){if(k.errno!=20)throw k}c=A}}return A},createFile(c,s,i,f,h){var w=fe.join2(typeof c=="string"?c:v.getPath(c),s),A=I(f,h);return v.create(w,A)},createDataFile(c,s,i,f,h,w){var A=s;c&&(c=typeof c=="string"?c:v.getPath(c),A=s?fe.join2(c,s):c);var k=I(f,h),R=v.create(A,k);if(i){if(typeof i=="string"){for(var P=new Array(i.length),Y=0,ae=i.length;Y<ae;++Y)P[Y]=i.charCodeAt(Y);i=P}v.chmod(R,k|146);var ee=v.open(R,577);v.write(ee,i,0,i.length,0,w),v.close(ee),v.chmod(R,k)}},createDevice(c,s,i,f){var h=fe.join2(typeof c=="string"?c:v.getPath(c),s),w=I(!!i,!!f);v.createDevice.major??=64;var A=v.makedev(v.createDevice.major++,0);return v.registerDevice(A,{open(k){k.seekable=!1},close(k){f?.buffer?.length&&f(10)},read(k,R,P,Y,ae){for(var ee=0,H=0;H<Y;H++){var z;try{z=i()}catch{throw new v.ErrnoError(29)}if(z===void 0&&ee===0)throw new v.ErrnoError(6);if(z==null)break;ee++,R[P+H]=z}return ee&&(k.node.atime=Date.now()),ee},write(k,R,P,Y,ae){for(var ee=0;ee<Y;ee++)try{f(R[P+ee])}catch{throw new v.ErrnoError(29)}return Y&&(k.node.mtime=k.node.ctime=Date.now()),ee}}),v.mkdev(h,w,A)},forceLoadFile(c){if(c.isDevice||c.isFolder||c.link||c.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{c.contents=E(c.url),c.usedBytes=c.contents.length}catch{throw new v.ErrnoError(29)}},createLazyFile(c,s,i,f,h){class w{lengthKnown=!1;chunks=[];get(H){if(!(H>this.length-1||H<0)){var z=H%this.chunkSize,ie=H/this.chunkSize|0;return this.getter(ie)[z]}}setDataGetter(H){this.getter=H}cacheLength(){var H=new XMLHttpRequest;if(H.open("HEAD",i,!1),H.send(null),!(H.status>=200&&H.status<300||H.status===304))throw new Error("Couldn't load "+i+". Status: "+H.status);var z=Number(H.getResponseHeader("Content-length")),ie,Me=(ie=H.getResponseHeader("Accept-Ranges"))&&ie==="bytes",De=(ie=H.getResponseHeader("Content-Encoding"))&&ie==="gzip",Ce=1024*1024;Me||(Ce=z);var Te=(Je,He)=>{if(Je>He)throw new Error("invalid range ("+Je+", "+He+") or no bytes requested!");if(He>z-1)throw new Error("only "+z+" bytes available! programmer error!");var Ie=new XMLHttpRequest;if(Ie.open("GET",i,!1),z!==Ce&&Ie.setRequestHeader("Range","bytes="+Je+"-"+He),Ie.responseType="arraybuffer",Ie.overrideMimeType&&Ie.overrideMimeType("text/plain; charset=x-user-defined"),Ie.send(null),!(Ie.status>=200&&Ie.status<300||Ie.status===304))throw new Error("Couldn't load "+i+". Status: "+Ie.status);return Ie.response!==void 0?new Uint8Array(Ie.response||[]):Be(Ie.responseText||"")},Ue=this;Ue.setDataGetter(Je=>{var He=Je*Ce,Ie=(Je+1)*Ce-1;if(Ie=Math.min(Ie,z-1),typeof Ue.chunks[Je]>"u"&&(Ue.chunks[Je]=Te(He,Ie)),typeof Ue.chunks[Je]>"u")throw new Error("doXHR failed!");return Ue.chunks[Je]}),(De||!z)&&(Ce=z=1,z=this.getter(0).length,Ce=z,N("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=z,this._chunkSize=Ce,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!a)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var A=new w,k={isDevice:!1,contents:A}}else var k={isDevice:!1,url:i};var R=v.createFile(c,s,k,f,h);k.contents?R.contents=k.contents:k.url&&(R.contents=null,R.url=k.url),Object.defineProperties(R,{usedBytes:{get:function(){return this.contents.length}}});var P={},Y=Object.keys(R.stream_ops);Y.forEach(ee=>{var H=R.stream_ops[ee];P[ee]=(...z)=>(v.forceLoadFile(R),H(...z))});function ae(ee,H,z,ie,Me){var De=ee.node.contents;if(Me>=De.length)return 0;var Ce=Math.min(De.length-Me,ie);if(De.slice)for(var Te=0;Te<Ce;Te++)H[z+Te]=De[Me+Te];else for(var Te=0;Te<Ce;Te++)H[z+Te]=De.get(Me+Te);return Ce}return P.read=(ee,H,z,ie,Me)=>(v.forceLoadFile(R),ae(ee,H,z,ie,Me)),P.mmap=(ee,H,z,ie,Me)=>{v.forceLoadFile(R);var De=Ze();if(!De)throw new v.ErrnoError(48);return ae(ee,Z,De,H,z),{ptr:De,allocated:!0}},R.stream_ops=P,R}},b=(c,s,i)=>c?et(D,c,s):"",X={DEFAULT_POLLMASK:5,calculateAt(c,s,i){if(fe.isAbs(s))return s;var f;if(c===-100)f=v.cwd();else{var h=X.getStreamFromFD(c);f=h.path}if(s.length==0){if(!i)throw new v.ErrnoError(44);return f}return f+"/"+s},writeStat(c,s){x[c>>2]=s.dev,x[c+4>>2]=s.mode,T[c+8>>2]=s.nlink,x[c+12>>2]=s.uid,x[c+16>>2]=s.gid,x[c+20>>2]=s.rdev,M[c+24>>3]=BigInt(s.size),x[c+32>>2]=4096,x[c+36>>2]=s.blocks;var i=s.atime.getTime(),f=s.mtime.getTime(),h=s.ctime.getTime();return M[c+40>>3]=BigInt(Math.floor(i/1e3)),T[c+48>>2]=i%1e3*1e3*1e3,M[c+56>>3]=BigInt(Math.floor(f/1e3)),T[c+64>>2]=f%1e3*1e3*1e3,M[c+72>>3]=BigInt(Math.floor(h/1e3)),T[c+80>>2]=h%1e3*1e3*1e3,M[c+88>>3]=BigInt(s.ino),0},writeStatFs(c,s){x[c+4>>2]=s.bsize,x[c+60>>2]=s.bsize,M[c+8>>3]=BigInt(s.blocks),M[c+16>>3]=BigInt(s.bfree),M[c+24>>3]=BigInt(s.bavail),M[c+32>>3]=BigInt(s.files),M[c+40>>3]=BigInt(s.ffree),x[c+48>>2]=s.fsid,x[c+64>>2]=s.flags,x[c+56>>2]=s.namelen},doMsync(c,s,i,f,h){if(!v.isFile(s.node.mode))throw new v.ErrnoError(43);if(f&2)return 0;var w=D.slice(c,c+i);v.msync(s,w,h,i,f)},getStreamFromFD(c){var s=v.getStreamChecked(c);return s},varargs:void 0,getStr(c){var s=b(c);return s}};function se(c,s,i){X.varargs=i;try{var f=X.getStreamFromFD(c);switch(s){case 0:{var h=Ye();if(h<0)return-28;for(;v.streams[h];)h++;var w;return w=v.dupStream(f,h),w.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var h=Ye();return f.flags|=h,0}case 12:{var h=Ke(),A=0;return K[h+A>>1]=2,0}case 13:case 14:return 0}return-28}catch(k){if(typeof v>"u"||k.name!=="ErrnoError")throw k;return-k.errno}}var ke=(c,s,i)=>_t(c,D,s,i);function pt(c,s){try{if(s===0)return-28;var i=v.cwd(),f=tt(i)+1;return s<f?-68:(ke(i,c,s),f)}catch(h){if(typeof v>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function L(c,s,i){X.varargs=i;try{var f=X.getStreamFromFD(c);switch(s){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var h=f.tty.ops.ioctl_tcgets(f),w=Ke();x[w>>2]=h.c_iflag||0,x[w+4>>2]=h.c_oflag||0,x[w+8>>2]=h.c_cflag||0,x[w+12>>2]=h.c_lflag||0;for(var A=0;A<32;A++)Z[w+A+17]=h.c_cc[A]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var w=Ke(),k=x[w>>2],R=x[w+4>>2],P=x[w+8>>2],Y=x[w+12>>2],ae=[],A=0;A<32;A++)ae.push(Z[w+A+17]);return f.tty.ops.ioctl_tcsets(f.tty,s,{c_iflag:k,c_oflag:R,c_cflag:P,c_lflag:Y,c_cc:ae})}return 0}case 21519:{if(!f.tty)return-59;var w=Ke();return x[w>>2]=0,0}case 21520:return f.tty?-28:-59;case 21537:case 21531:{var w=Ke();return v.ioctl(f,s,w)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var ee=f.tty.ops.ioctl_tiocgwinsz(f.tty),w=Ke();K[w>>1]=ee[0],K[w+2>>1]=ee[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(H){if(typeof v>"u"||H.name!=="ErrnoError")throw H;return-H.errno}}function W(c,s,i,f){X.varargs=f;try{s=X.getStr(s),s=X.calculateAt(c,s);var h=f?Ye():0;return v.open(s,i,h).fd}catch(w){if(typeof v>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function U(c){try{return c=X.getStr(c),v.rmdir(c),0}catch(s){if(typeof v>"u"||s.name!=="ErrnoError")throw s;return-s.errno}}function J(c,s,i){try{if(s=X.getStr(s),s=X.calculateAt(c,s),!i)v.unlink(s);else if(i===512)v.rmdir(s);else return-28;return 0}catch(f){if(typeof v>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}var we=()=>Date.now(),ye=()=>2147483648,We=(c,s)=>Math.ceil(c/s)*s,Ee=c=>{var s=B.buffer.byteLength,i=(c-s+65535)/65536|0;try{return B.grow(i),oe(),1}catch{}},Re=c=>{var s=D.length;c>>>=0;var i=ye();if(c>i)return!1;for(var f=1;f<=4;f*=2){var h=s*(1+.2/f);h=Math.min(h,c+100663296);var w=Math.min(i,We(Math.max(c,h),65536)),A=Ee(w);if(A)return!0}return!1},on=0,kt=()=>Oe||on>0,jt=c=>{V=c,kt()||(n.onExit?.(c),O=!0),m(c,new vt(c))},zt=(c,s)=>{V=c,kt()||Se(),jt(c)},Or=zt;function Mr(c){try{var s=X.getStreamFromFD(c);return v.close(s),0}catch(i){if(typeof v>"u"||i.name!=="ErrnoError")throw i;return i.errno}}var Pr=(c,s,i,f)=>{for(var h=0,w=0;w<i;w++){var A=T[s>>2],k=T[s+4>>2];s+=8;var R=v.read(c,Z,A,k,f);if(R<0)return-1;if(h+=R,R<k)break}return h};function Dr(c,s,i,f){try{var h=X.getStreamFromFD(c),w=Pr(h,s,i);return T[f>>2]=w,0}catch(A){if(typeof v>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var Vr=9007199254740992,Wr=-9007199254740992,Fr=c=>c<Wr||c>Vr?NaN:Number(c);function Kr(c,s,i,f){s=Fr(s);try{if(isNaN(s))return 61;var h=X.getStreamFromFD(c);return v.llseek(h,s,i),M[f>>3]=BigInt(h.position),h.getdents&&s===0&&i===0&&(h.getdents=null),0}catch(w){if(typeof v>"u"||w.name!=="ErrnoError")throw w;return w.errno}}var Br=(c,s,i,f)=>{for(var h=0,w=0;w<i;w++){var A=T[s>>2],k=T[s+4>>2];s+=8;var R=v.write(c,Z,A,k,f);if(R<0)return-1;if(h+=R,R<k)break}return h};function qr(c,s,i,f){try{var h=X.getStreamFromFD(c),w=Br(h,s,i);return T[f>>2]=w,0}catch(A){if(typeof v>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var zr=c=>{if(c instanceof vt||c=="unwind")return V;m(1,c)},Kn=c=>En(c),Bn=c=>{var s=tt(c)+1,i=Kn(s);return ke(c,i,s),i},Ur=(...c)=>v.createPath(...c),Hr=(...c)=>v.unlink(...c),Gr=(...c)=>v.createLazyFile(...c),Xr=(...c)=>v.createDevice(...c);v.createPreloadedFile=Pt,v.staticInit(),n.noExitRuntime&&(Oe=n.noExitRuntime),n.preloadPlugins&&(rt=n.preloadPlugins),n.print&&(N=n.print),n.printErr&&($=n.printErr),n.wasmBinary&&(C=n.wasmBinary),n.arguments&&(d=n.arguments),n.thisProgram&&(p=n.thisProgram),n.addRunDependency=q,n.removeRunDependency=le,n.callMain=Zt,n.FS_createPreloadedFile=Pt,n.FS_unlink=Hr,n.FS_createPath=Ur,n.FS_createDevice=Xr,n.FS=v,n.FS_createDataFile=qt,n.FS_createLazyFile=Gr;var qn,_n,An,En;function zn(c){n._main=qn=c.__main_argc_argv,_n=c.__funcs_on_exit,An=c.fflush,c._emscripten_stack_restore,En=c._emscripten_stack_alloc,c.emscripten_stack_get_current}var Un={__syscall_fcntl64:se,__syscall_getcwd:pt,__syscall_ioctl:L,__syscall_openat:W,__syscall_rmdir:U,__syscall_unlinkat:J,emscripten_date_now:we,emscripten_resize_heap:Re,exit:Or,fd_close:Mr,fd_read:Dr,fd_seek:Kr,fd_write:qr},Yt=await dt();function Zt(c=[]){var s=qn;c.unshift(p);var i=c.length,f=Kn((i+1)*4),h=f;c.forEach(A=>{T[h>>2]=Bn(A),h+=4}),T[h>>2]=0;try{var w=s(i,f);return zt(w,!0),w}catch(A){return zr(A)}}function kn(c=d){if(me>0){Le=kn;return}if(de(),me>0){Le=kn;return}function s(){n.calledRun=!0,!O&&(Ne(),j?.(n),n.onRuntimeInitialized?.(),n.noInitialRun,Ve())}n.setStatus?(n.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>n.setStatus(""),1),s()},1)):s()}function Sn(){if(n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.shift()()}return Sn(),kn(),te?e=n:e=new Promise((c,s)=>{j=c,he=s}),e}async function So(t,e={}){const n=await $d(),r=e.format==="hunk"?"hunk":"bin";n.FS.writeFile("/in.s",t);let a=0;try{n.callMain([`-F${r}`,e.cpu??"-m68000","-quiet","-o","/out","/in.s"])}catch(o){a=o&&typeof o=="object"&&"status"in o?Number(o.status):1}if(a!==0)return{ok:!1,error:`vasm exited with status ${a} (assembly error)`};try{return{ok:!0,bytes:n.FS.readFile("/out")}}catch{return{ok:!1,error:"vasm produced no output"}}}async function Cd(t={}){var e,n=t,r=typeof window=="object",a=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(o){const{createRequire:s}=await ko(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var l=s(import.meta.url)}var d=[],p="./this.program",m=(s,i)=>{throw i},u=import.meta.url,g="";function y(s){return n.locateFile?n.locateFile(s,g):g+s}var _,E;if(o){var S=l("fs");u.startsWith("file:")&&(g=l("path").dirname(l("url").fileURLToPath(u))+"/"),E=s=>{s=F(s)?new URL(s):s;var i=S.readFileSync(s);return i},_=async(s,i=!0)=>{s=F(s)?new URL(s):s;var f=S.readFileSync(s,i?void 0:"utf8");return f},process.argv.length>1&&(p=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(s,i)=>{throw process.exitCode=s,i}}else if(r||a){try{g=new URL(".",u).href}catch{}a&&(E=s=>{var i=new XMLHttpRequest;return i.open("GET",s,!1),i.responseType="arraybuffer",i.send(null),new Uint8Array(i.response)}),_=async s=>{if(F(s))return new Promise((f,h)=>{var w=new XMLHttpRequest;w.open("GET",s,!0),w.responseType="arraybuffer",w.onload=()=>{if(w.status==200||w.status==0&&w.response){f(w.response);return}h(w.status)},w.onerror=h,w.send(null)});var i=await fetch(s,{credentials:"same-origin"});if(i.ok)return i.arrayBuffer();throw new Error(i.status+" : "+i.url)}}var N=console.log.bind(console),$=console.error.bind(console),C,O=!1,V,F=s=>s.startsWith("file://"),j,he,B,Z,D,K,x,T,M,te=!1;function oe(){var s=B.buffer;Z=new Int8Array(s),K=new Int16Array(s),D=new Uint8Array(s),x=new Int32Array(s),T=new Uint32Array(s),M=new BigInt64Array(s),new BigUint64Array(s)}function de(){if(n.preRun)for(typeof n.preRun=="function"&&(n.preRun=[n.preRun]);n.preRun.length;)$t(n.preRun.shift());ut(Pe)}function Ne(){te=!0,!n.noFSInit&&!b.initialized&&b.init(),Zt.n(),b.ignorePermissions=!1}function Se(){En(),b.quit()}function Ve(){if(n.postRun)for(typeof n.postRun=="function"&&(n.postRun=[n.postRun]);n.postRun.length;)wt(n.postRun.shift());ut(Qe)}var me=0,Le=null;function q(s){me++,n.monitorRunDependencies?.(me)}function le(s){if(me--,n.monitorRunDependencies?.(me),me==0&&Le){var i=Le;Le=null,i()}}function $e(s){n.onAbort?.(s),s="Aborted("+s+")",$(s),O=!0,s+=". Build with -sASSERTIONS for more info.";var i=new WebAssembly.RuntimeError(s);throw he?.(i),i}var ot;function qe(){return n.locateFile?y("shrinkler.wasm"):new URL("/assets/shrinkler-VBvUquxn.wasm",import.meta.url).href}function Bt(s){if(s==ot&&C)return new Uint8Array(C);if(E)return E(s);throw"both async and sync fetching of the wasm failed"}async function Ot(s){if(!C)try{var i=await _(s);return new Uint8Array(i)}catch{}return Bt(s)}async function Nt(s,i){try{var f=await Ot(s),h=await WebAssembly.instantiate(f,i);return h}catch(w){$(`failed to asynchronously prepare wasm: ${w}`),$e(w)}}async function gt(s,i,f){if(!s&&!F(i)&&!o)try{var h=fetch(i,{credentials:"same-origin"}),w=await WebAssembly.instantiateStreaming(h,f);return w}catch(A){$(`wasm streaming compile failed: ${A}`),$("falling back to ArrayBuffer instantiation")}return Nt(i,f)}function Mt(){return{a:Yt}}async function dt(){function s(A,k){return Zt=A.exports,B=Zt.m,oe(),Un(Zt),le(),Zt}q();function i(A){return s(A.instance)}var f=Mt();if(n.instantiateWasm)return new Promise((A,k)=>{n.instantiateWasm(f,(R,P)=>{A(s(R))})});ot??=qe();var h=await gt(C,ot,f),w=i(h);return w}class vt{name="ExitStatus";constructor(i){this.message=`Program terminated with exit(${i})`,this.status=i}}var ut=s=>{for(;s.length>0;)s.shift()(n)},Qe=[],wt=s=>Qe.push(s),Pe=[],$t=s=>Pe.push(s),Oe=!1;class Ye{constructor(i){this.excPtr=i,this.ptr=i-24}set_type(i){T[this.ptr+4>>2]=i}get_type(){return T[this.ptr+4>>2]}set_destructor(i){T[this.ptr+8>>2]=i}get_destructor(){return T[this.ptr+8>>2]}set_caught(i){i=i?1:0,Z[this.ptr+12]=i}get_caught(){return Z[this.ptr+12]!=0}set_rethrown(i){i=i?1:0,Z[this.ptr+13]=i}get_rethrown(){return Z[this.ptr+13]!=0}init(i,f){this.set_adjusted_ptr(0),this.set_type(i),this.set_destructor(f)}set_adjusted_ptr(i){T[this.ptr+16>>2]=i}get_adjusted_ptr(){return T[this.ptr+16>>2]}}var Ke=0,fe=(s,i,f)=>{var h=new Ye(s);throw h.init(i,f),Ke=s,Ke},ge={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var i=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return i.exec(s).slice(1)},normalizeArray:(s,i)=>{for(var f=0,h=s.length-1;h>=0;h--){var w=s[h];w==="."?s.splice(h,1):w===".."?(s.splice(h,1),f++):f&&(s.splice(h,1),f--)}if(i)for(;f;f--)s.unshift("..");return s},normalize:s=>{var i=ge.isAbs(s),f=s.slice(-1)==="/";return s=ge.normalizeArray(s.split("/").filter(h=>!!h),!i).join("/"),!s&&!i&&(s="."),s&&f&&(s+="/"),(i?"/":"")+s},dirname:s=>{var i=ge.splitPath(s),f=i[0],h=i[1];return!f&&!h?".":(h&&(h=h.slice(0,-1)),f+h)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>ge.normalize(s.join("/")),join2:(s,i)=>ge.normalize(s+"/"+i)},yt=()=>{if(o){var s=l("crypto");return i=>s.randomFillSync(i)}return i=>crypto.getRandomValues(i)},ft=s=>{(ft=yt())(s)},mt={resolve:(...s)=>{for(var i="",f=!1,h=s.length-1;h>=-1&&!f;h--){var w=h>=0?s[h]:b.cwd();if(typeof w!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!w)return"";i=w+"/"+i,f=ge.isAbs(w)}return i=ge.normalizeArray(i.split("/").filter(A=>!!A),!f).join("/"),(f?"/":"")+i||"."},relative:(s,i)=>{s=mt.resolve(s).slice(1),i=mt.resolve(i).slice(1);function f(Y){for(var ae=0;ae<Y.length&&Y[ae]==="";ae++);for(var ee=Y.length-1;ee>=0&&Y[ee]==="";ee--);return ae>ee?[]:Y.slice(ae,ee-ae+1)}for(var h=f(s.split("/")),w=f(i.split("/")),A=Math.min(h.length,w.length),k=A,R=0;R<A;R++)if(h[R]!==w[R]){k=R;break}for(var P=[],R=k;R<h.length;R++)P.push("..");return P=P.concat(w.slice(k)),P.join("/")}},pe=typeof TextDecoder<"u"?new TextDecoder:void 0,et=(s,i,f,h)=>{for(var w=i+f;s[i]&&!(i>=w);)++i;return i},ze=(s,i=0,f,h)=>{var w=et(s,i,f);if(w-i>16&&s.buffer&&pe)return pe.decode(s.subarray(i,w));for(var A="";i<w;){var k=s[i++];if(!(k&128)){A+=String.fromCharCode(k);continue}var R=s[i++]&63;if((k&224)==192){A+=String.fromCharCode((k&31)<<6|R);continue}var P=s[i++]&63;if((k&240)==224?k=(k&15)<<12|R<<6|P:k=(k&7)<<18|R<<12|P<<6|s[i++]&63,k<65536)A+=String.fromCharCode(k);else{var Y=k-65536;A+=String.fromCharCode(55296|Y>>10,56320|Y&1023)}}return A},tt=[],_t=s=>{for(var i=0,f=0;f<s.length;++f){var h=s.charCodeAt(f);h<=127?i++:h<=2047?i+=2:h>=55296&&h<=57343?(i+=4,++f):i+=3}return i},Be=(s,i,f,h)=>{if(!(h>0))return 0;for(var w=f,A=f+h-1,k=0;k<s.length;++k){var R=s.codePointAt(k);if(R<=127){if(f>=A)break;i[f++]=R}else if(R<=2047){if(f+1>=A)break;i[f++]=192|R>>6,i[f++]=128|R&63}else if(R<=65535){if(f+2>=A)break;i[f++]=224|R>>12,i[f++]=128|R>>6&63,i[f++]=128|R&63}else{if(f+3>=A)break;i[f++]=240|R>>18,i[f++]=128|R>>12&63,i[f++]=128|R>>6&63,i[f++]=128|R&63,k++}}return i[f]=0,f-w},At=(s,i,f)=>{var h=_t(s)+1,w=new Array(h),A=Be(s,w,0,w.length);return w.length=A,w},nt=()=>{if(!tt.length){var s=null;if(o){var i=256,f=Buffer.alloc(i),h=0,w=process.stdin.fd;try{h=S.readSync(w,f,0,i)}catch(A){if(A.toString().includes("EOF"))h=0;else throw A}h>0&&(s=f.slice(0,h).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;tt=At(s)}return tt.shift()},Ze={ttys:[],init(){},shutdown(){},register(s,i){Ze.ttys[s]={input:[],output:[],ops:i},b.registerDevice(s,Ze.stream_ops)},stream_ops:{open(s){var i=Ze.ttys[s.node.rdev];if(!i)throw new b.ErrnoError(43);s.tty=i,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,i,f,h,w){if(!s.tty||!s.tty.ops.get_char)throw new b.ErrnoError(60);for(var A=0,k=0;k<h;k++){var R;try{R=s.tty.ops.get_char(s.tty)}catch{throw new b.ErrnoError(29)}if(R===void 0&&A===0)throw new b.ErrnoError(6);if(R==null)break;A++,i[f+k]=R}return A&&(s.node.atime=Date.now()),A},write(s,i,f,h,w){if(!s.tty||!s.tty.ops.put_char)throw new b.ErrnoError(60);try{for(var A=0;A<h;A++)s.tty.ops.put_char(s.tty,i[f+A])}catch{throw new b.ErrnoError(29)}return h&&(s.node.mtime=s.node.ctime=Date.now()),A}},default_tty_ops:{get_char(s){return nt()},put_char(s,i){i===null||i===10?(N(ze(s.output)),s.output=[]):i!=0&&s.output.push(i)},fsync(s){s.output?.length>0&&(N(ze(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,i,f){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,i){i===null||i===10?($(ze(s.output)),s.output=[]):i!=0&&s.output.push(i)},fsync(s){s.output?.length>0&&($(ze(s.output)),s.output=[])}}},ne=s=>{$e()},re={ops_table:null,mount(s){return re.createNode(null,"/",16895,0)},createNode(s,i,f,h){if(b.isBlkdev(f)||b.isFIFO(f))throw new b.ErrnoError(63);re.ops_table||={dir:{node:{getattr:re.node_ops.getattr,setattr:re.node_ops.setattr,lookup:re.node_ops.lookup,mknod:re.node_ops.mknod,rename:re.node_ops.rename,unlink:re.node_ops.unlink,rmdir:re.node_ops.rmdir,readdir:re.node_ops.readdir,symlink:re.node_ops.symlink},stream:{llseek:re.stream_ops.llseek}},file:{node:{getattr:re.node_ops.getattr,setattr:re.node_ops.setattr},stream:{llseek:re.stream_ops.llseek,read:re.stream_ops.read,write:re.stream_ops.write,mmap:re.stream_ops.mmap,msync:re.stream_ops.msync}},link:{node:{getattr:re.node_ops.getattr,setattr:re.node_ops.setattr,readlink:re.node_ops.readlink},stream:{}},chrdev:{node:{getattr:re.node_ops.getattr,setattr:re.node_ops.setattr},stream:b.chrdev_stream_ops}};var w=b.createNode(s,i,f,h);return b.isDir(w.mode)?(w.node_ops=re.ops_table.dir.node,w.stream_ops=re.ops_table.dir.stream,w.contents={}):b.isFile(w.mode)?(w.node_ops=re.ops_table.file.node,w.stream_ops=re.ops_table.file.stream,w.usedBytes=0,w.contents=null):b.isLink(w.mode)?(w.node_ops=re.ops_table.link.node,w.stream_ops=re.ops_table.link.stream):b.isChrdev(w.mode)&&(w.node_ops=re.ops_table.chrdev.node,w.stream_ops=re.ops_table.chrdev.stream),w.atime=w.mtime=w.ctime=Date.now(),s&&(s.contents[i]=w,s.atime=s.mtime=s.ctime=w.atime),w},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,i){var f=s.contents?s.contents.length:0;if(!(f>=i)){var h=1024*1024;i=Math.max(i,f*(f<h?2:1.125)>>>0),f!=0&&(i=Math.max(i,256));var w=s.contents;s.contents=new Uint8Array(i),s.usedBytes>0&&s.contents.set(w.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,i){if(s.usedBytes!=i)if(i==0)s.contents=null,s.usedBytes=0;else{var f=s.contents;s.contents=new Uint8Array(i),f&&s.contents.set(f.subarray(0,Math.min(i,s.usedBytes))),s.usedBytes=i}},node_ops:{getattr(s){var i={};return i.dev=b.isChrdev(s.mode)?s.id:1,i.ino=s.id,i.mode=s.mode,i.nlink=1,i.uid=0,i.gid=0,i.rdev=s.rdev,b.isDir(s.mode)?i.size=4096:b.isFile(s.mode)?i.size=s.usedBytes:b.isLink(s.mode)?i.size=s.link.length:i.size=0,i.atime=new Date(s.atime),i.mtime=new Date(s.mtime),i.ctime=new Date(s.ctime),i.blksize=4096,i.blocks=Math.ceil(i.size/i.blksize),i},setattr(s,i){for(const f of["mode","atime","mtime","ctime"])i[f]!=null&&(s[f]=i[f]);i.size!==void 0&&re.resizeFileStorage(s,i.size)},lookup(s,i){throw re.doesNotExistError||(re.doesNotExistError=new b.ErrnoError(44),re.doesNotExistError.stack="<generic error, no stack>"),re.doesNotExistError},mknod(s,i,f,h){return re.createNode(s,i,f,h)},rename(s,i,f){var h;try{h=b.lookupNode(i,f)}catch{}if(h){if(b.isDir(s.mode))for(var w in h.contents)throw new b.ErrnoError(55);b.hashRemoveNode(h)}delete s.parent.contents[s.name],i.contents[f]=s,s.name=f,i.ctime=i.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,i){delete s.contents[i],s.ctime=s.mtime=Date.now()},rmdir(s,i){var f=b.lookupNode(s,i);for(var h in f.contents)throw new b.ErrnoError(55);delete s.contents[i],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,i,f){var h=re.createNode(s,i,41471,0);return h.link=f,h},readlink(s){if(!b.isLink(s.mode))throw new b.ErrnoError(28);return s.link}},stream_ops:{read(s,i,f,h,w){var A=s.node.contents;if(w>=s.node.usedBytes)return 0;var k=Math.min(s.node.usedBytes-w,h);if(k>8&&A.subarray)i.set(A.subarray(w,w+k),f);else for(var R=0;R<k;R++)i[f+R]=A[w+R];return k},write(s,i,f,h,w,A){if(i.buffer===Z.buffer&&(A=!1),!h)return 0;var k=s.node;if(k.mtime=k.ctime=Date.now(),i.subarray&&(!k.contents||k.contents.subarray)){if(A)return k.contents=i.subarray(f,f+h),k.usedBytes=h,h;if(k.usedBytes===0&&w===0)return k.contents=i.slice(f,f+h),k.usedBytes=h,h;if(w+h<=k.usedBytes)return k.contents.set(i.subarray(f,f+h),w),h}if(re.expandFileStorage(k,w+h),k.contents.subarray&&i.subarray)k.contents.set(i.subarray(f,f+h),w);else for(var R=0;R<h;R++)k.contents[w+R]=i[f+R];return k.usedBytes=Math.max(k.usedBytes,w+h),h},llseek(s,i,f){var h=i;if(f===1?h+=s.position:f===2&&b.isFile(s.node.mode)&&(h+=s.node.usedBytes),h<0)throw new b.ErrnoError(28);return h},mmap(s,i,f,h,w){if(!b.isFile(s.node.mode))throw new b.ErrnoError(43);var A,k,R=s.node.contents;if(!(w&2)&&R&&R.buffer===Z.buffer)k=!1,A=R.byteOffset;else{if(k=!0,A=ne(),!A)throw new b.ErrnoError(48);R&&((f>0||f+i<R.length)&&(R.subarray?R=R.subarray(f,f+i):R=Array.prototype.slice.call(R,f,f+i)),Z.set(R,A))}return{ptr:A,allocated:k}},msync(s,i,f,h,w){return re.stream_ops.write(s,i,0,h,f,!1),0}}},qt=async s=>{var i=await _(s);return new Uint8Array(i)},rt=(...s)=>b.createDataFile(...s),Et=[],Pt=(s,i,f,h)=>{typeof Browser<"u"&&Browser.init();var w=!1;return Et.forEach(A=>{w||A.canHandle(i)&&(A.handle(s,i,f,h),w=!0)}),w},it=(s,i,f,h,w,A,k,R,P,Y)=>{var ae=i?mt.resolve(ge.join2(s,i)):s;function ee(H){function z(ie){Y?.(),R||rt(s,i,ie,h,w,P),A?.(),le()}Pt(H,ae,z,()=>{k?.(),le()})||z(H)}q(),typeof f=="string"?qt(f).then(ee,k):ee(f)},I=s=>{var i={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},f=i[s];if(typeof f>"u")throw new Error(`Unknown file open mode: ${s}`);return f},v=(s,i)=>{var f=0;return s&&(f|=365),i&&(f|=146),f},b={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(s){this.errno=s}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,i,f,h){s||(s=this),this.parent=s,this.mount=s.mount,this.id=b.nextInode++,this.name=i,this.mode=f,this.rdev=h,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return b.isDir(this.mode)}get isDevice(){return b.isChrdev(this.mode)}},lookupPath(s,i={}){if(!s)throw new b.ErrnoError(44);i.follow_mount??=!0,ge.isAbs(s)||(s=b.cwd()+"/"+s);e:for(var f=0;f<40;f++){for(var h=s.split("/").filter(Y=>!!Y),w=b.root,A="/",k=0;k<h.length;k++){var R=k===h.length-1;if(R&&i.parent)break;if(h[k]!=="."){if(h[k]===".."){if(A=ge.dirname(A),b.isRoot(w)){s=A+"/"+h.slice(k+1).join("/"),f--;continue e}else w=w.parent;continue}A=ge.join2(A,h[k]);try{w=b.lookupNode(w,h[k])}catch(Y){if(Y?.errno===44&&R&&i.noent_okay)return{path:A};throw Y}if(b.isMountpoint(w)&&(!R||i.follow_mount)&&(w=w.mounted.root),b.isLink(w.mode)&&(!R||i.follow)){if(!w.node_ops.readlink)throw new b.ErrnoError(52);var P=w.node_ops.readlink(w);ge.isAbs(P)||(P=ge.dirname(A)+"/"+P),s=P+"/"+h.slice(k+1).join("/");continue e}}}return{path:A,node:w}}throw new b.ErrnoError(32)},getPath(s){for(var i;;){if(b.isRoot(s)){var f=s.mount.mountpoint;return i?f[f.length-1]!=="/"?`${f}/${i}`:f+i:f}i=i?`${s.name}/${i}`:s.name,s=s.parent}},hashName(s,i){for(var f=0,h=0;h<i.length;h++)f=(f<<5)-f+i.charCodeAt(h)|0;return(s+f>>>0)%b.nameTable.length},hashAddNode(s){var i=b.hashName(s.parent.id,s.name);s.name_next=b.nameTable[i],b.nameTable[i]=s},hashRemoveNode(s){var i=b.hashName(s.parent.id,s.name);if(b.nameTable[i]===s)b.nameTable[i]=s.name_next;else for(var f=b.nameTable[i];f;){if(f.name_next===s){f.name_next=s.name_next;break}f=f.name_next}},lookupNode(s,i){var f=b.mayLookup(s);if(f)throw new b.ErrnoError(f);for(var h=b.hashName(s.id,i),w=b.nameTable[h];w;w=w.name_next){var A=w.name;if(w.parent.id===s.id&&A===i)return w}return b.lookup(s,i)},createNode(s,i,f,h){var w=new b.FSNode(s,i,f,h);return b.hashAddNode(w),w},destroyNode(s){b.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var i=["r","w","rw"][s&3];return s&512&&(i+="w"),i},nodePermissions(s,i){return b.ignorePermissions?0:i.includes("r")&&!(s.mode&292)||i.includes("w")&&!(s.mode&146)||i.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!b.isDir(s.mode))return 54;var i=b.nodePermissions(s,"x");return i||(s.node_ops.lookup?0:2)},mayCreate(s,i){if(!b.isDir(s.mode))return 54;try{var f=b.lookupNode(s,i);return 20}catch{}return b.nodePermissions(s,"wx")},mayDelete(s,i,f){var h;try{h=b.lookupNode(s,i)}catch(A){return A.errno}var w=b.nodePermissions(s,"wx");if(w)return w;if(f){if(!b.isDir(h.mode))return 54;if(b.isRoot(h)||b.getPath(h)===b.cwd())return 10}else if(b.isDir(h.mode))return 31;return 0},mayOpen(s,i){return s?b.isLink(s.mode)?32:b.isDir(s.mode)&&(b.flagsToPermissionString(i)!=="r"||i&576)?31:b.nodePermissions(s,b.flagsToPermissionString(i)):44},checkOpExists(s,i){if(!s)throw new b.ErrnoError(i);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=b.MAX_OPEN_FDS;s++)if(!b.streams[s])return s;throw new b.ErrnoError(33)},getStreamChecked(s){var i=b.getStream(s);if(!i)throw new b.ErrnoError(8);return i},getStream:s=>b.streams[s],createStream(s,i=-1){return s=Object.assign(new b.FSStream,s),i==-1&&(i=b.nextfd()),s.fd=i,b.streams[i]=s,s},closeStream(s){b.streams[s]=null},dupStream(s,i=-1){var f=b.createStream(s,i);return f.stream_ops?.dup?.(f),f},doSetAttr(s,i,f){var h=s?.stream_ops.setattr,w=h?s:i;h??=i.node_ops.setattr,b.checkOpExists(h,63),h(w,f)},chrdev_stream_ops:{open(s){var i=b.getDevice(s.node.rdev);s.stream_ops=i.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new b.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,i)=>s<<8|i,registerDevice(s,i){b.devices[s]={stream_ops:i}},getDevice:s=>b.devices[s],getMounts(s){for(var i=[],f=[s];f.length;){var h=f.pop();i.push(h),f.push(...h.mounts)}return i},syncfs(s,i){typeof s=="function"&&(i=s,s=!1),b.syncFSRequests++,b.syncFSRequests>1&&$(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var f=b.getMounts(b.root.mount),h=0;function w(k){return b.syncFSRequests--,i(k)}function A(k){if(k)return A.errored?void 0:(A.errored=!0,w(k));++h>=f.length&&w(null)}f.forEach(k=>{if(!k.type.syncfs)return A(null);k.type.syncfs(k,s,A)})},mount(s,i,f){var h=f==="/",w=!f,A;if(h&&b.root)throw new b.ErrnoError(10);if(!h&&!w){var k=b.lookupPath(f,{follow_mount:!1});if(f=k.path,A=k.node,b.isMountpoint(A))throw new b.ErrnoError(10);if(!b.isDir(A.mode))throw new b.ErrnoError(54)}var R={type:s,opts:i,mountpoint:f,mounts:[]},P=s.mount(R);return P.mount=R,R.root=P,h?b.root=P:A&&(A.mounted=R,A.mount&&A.mount.mounts.push(R)),P},unmount(s){var i=b.lookupPath(s,{follow_mount:!1});if(!b.isMountpoint(i.node))throw new b.ErrnoError(28);var f=i.node,h=f.mounted,w=b.getMounts(h);Object.keys(b.nameTable).forEach(k=>{for(var R=b.nameTable[k];R;){var P=R.name_next;w.includes(R.mount)&&b.destroyNode(R),R=P}}),f.mounted=null;var A=f.mount.mounts.indexOf(h);f.mount.mounts.splice(A,1)},lookup(s,i){return s.node_ops.lookup(s,i)},mknod(s,i,f){var h=b.lookupPath(s,{parent:!0}),w=h.node,A=ge.basename(s);if(!A)throw new b.ErrnoError(28);if(A==="."||A==="..")throw new b.ErrnoError(20);var k=b.mayCreate(w,A);if(k)throw new b.ErrnoError(k);if(!w.node_ops.mknod)throw new b.ErrnoError(63);return w.node_ops.mknod(w,A,i,f)},statfs(s){return b.statfsNode(b.lookupPath(s,{follow:!0}).node)},statfsStream(s){return b.statfsNode(s.node)},statfsNode(s){var i={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:b.nextInode,ffree:b.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(i,s.node_ops.statfs(s.mount.opts.root)),i},create(s,i=438){return i&=4095,i|=32768,b.mknod(s,i,0)},mkdir(s,i=511){return i&=1023,i|=16384,b.mknod(s,i,0)},mkdirTree(s,i){var f=s.split("/"),h="";for(var w of f)if(w){(h||ge.isAbs(s))&&(h+="/"),h+=w;try{b.mkdir(h,i)}catch(A){if(A.errno!=20)throw A}}},mkdev(s,i,f){return typeof f>"u"&&(f=i,i=438),i|=8192,b.mknod(s,i,f)},symlink(s,i){if(!mt.resolve(s))throw new b.ErrnoError(44);var f=b.lookupPath(i,{parent:!0}),h=f.node;if(!h)throw new b.ErrnoError(44);var w=ge.basename(i),A=b.mayCreate(h,w);if(A)throw new b.ErrnoError(A);if(!h.node_ops.symlink)throw new b.ErrnoError(63);return h.node_ops.symlink(h,w,s)},rename(s,i){var f=ge.dirname(s),h=ge.dirname(i),w=ge.basename(s),A=ge.basename(i),k,R,P;if(k=b.lookupPath(s,{parent:!0}),R=k.node,k=b.lookupPath(i,{parent:!0}),P=k.node,!R||!P)throw new b.ErrnoError(44);if(R.mount!==P.mount)throw new b.ErrnoError(75);var Y=b.lookupNode(R,w),ae=mt.relative(s,h);if(ae.charAt(0)!==".")throw new b.ErrnoError(28);if(ae=mt.relative(i,f),ae.charAt(0)!==".")throw new b.ErrnoError(55);var ee;try{ee=b.lookupNode(P,A)}catch{}if(Y!==ee){var H=b.isDir(Y.mode),z=b.mayDelete(R,w,H);if(z)throw new b.ErrnoError(z);if(z=ee?b.mayDelete(P,A,H):b.mayCreate(P,A),z)throw new b.ErrnoError(z);if(!R.node_ops.rename)throw new b.ErrnoError(63);if(b.isMountpoint(Y)||ee&&b.isMountpoint(ee))throw new b.ErrnoError(10);if(P!==R&&(z=b.nodePermissions(R,"w"),z))throw new b.ErrnoError(z);b.hashRemoveNode(Y);try{R.node_ops.rename(Y,P,A),Y.parent=P}catch(ie){throw ie}finally{b.hashAddNode(Y)}}},rmdir(s){var i=b.lookupPath(s,{parent:!0}),f=i.node,h=ge.basename(s),w=b.lookupNode(f,h),A=b.mayDelete(f,h,!0);if(A)throw new b.ErrnoError(A);if(!f.node_ops.rmdir)throw new b.ErrnoError(63);if(b.isMountpoint(w))throw new b.ErrnoError(10);f.node_ops.rmdir(f,h),b.destroyNode(w)},readdir(s){var i=b.lookupPath(s,{follow:!0}),f=i.node,h=b.checkOpExists(f.node_ops.readdir,54);return h(f)},unlink(s){var i=b.lookupPath(s,{parent:!0}),f=i.node;if(!f)throw new b.ErrnoError(44);var h=ge.basename(s),w=b.lookupNode(f,h),A=b.mayDelete(f,h,!1);if(A)throw new b.ErrnoError(A);if(!f.node_ops.unlink)throw new b.ErrnoError(63);if(b.isMountpoint(w))throw new b.ErrnoError(10);f.node_ops.unlink(f,h),b.destroyNode(w)},readlink(s){var i=b.lookupPath(s),f=i.node;if(!f)throw new b.ErrnoError(44);if(!f.node_ops.readlink)throw new b.ErrnoError(28);return f.node_ops.readlink(f)},stat(s,i){var f=b.lookupPath(s,{follow:!i}),h=f.node,w=b.checkOpExists(h.node_ops.getattr,63);return w(h)},fstat(s){var i=b.getStreamChecked(s),f=i.node,h=i.stream_ops.getattr,w=h?i:f;return h??=f.node_ops.getattr,b.checkOpExists(h,63),h(w)},lstat(s){return b.stat(s,!0)},doChmod(s,i,f,h){b.doSetAttr(s,i,{mode:f&4095|i.mode&-4096,ctime:Date.now(),dontFollow:h})},chmod(s,i,f){var h;if(typeof s=="string"){var w=b.lookupPath(s,{follow:!f});h=w.node}else h=s;b.doChmod(null,h,i,f)},lchmod(s,i){b.chmod(s,i,!0)},fchmod(s,i){var f=b.getStreamChecked(s);b.doChmod(f,f.node,i,!1)},doChown(s,i,f){b.doSetAttr(s,i,{timestamp:Date.now(),dontFollow:f})},chown(s,i,f,h){var w;if(typeof s=="string"){var A=b.lookupPath(s,{follow:!h});w=A.node}else w=s;b.doChown(null,w,h)},lchown(s,i,f){b.chown(s,i,f,!0)},fchown(s,i,f){var h=b.getStreamChecked(s);b.doChown(h,h.node,!1)},doTruncate(s,i,f){if(b.isDir(i.mode))throw new b.ErrnoError(31);if(!b.isFile(i.mode))throw new b.ErrnoError(28);var h=b.nodePermissions(i,"w");if(h)throw new b.ErrnoError(h);b.doSetAttr(s,i,{size:f,timestamp:Date.now()})},truncate(s,i){if(i<0)throw new b.ErrnoError(28);var f;if(typeof s=="string"){var h=b.lookupPath(s,{follow:!0});f=h.node}else f=s;b.doTruncate(null,f,i)},ftruncate(s,i){var f=b.getStreamChecked(s);if(i<0||!(f.flags&2097155))throw new b.ErrnoError(28);b.doTruncate(f,f.node,i)},utime(s,i,f){var h=b.lookupPath(s,{follow:!0}),w=h.node,A=b.checkOpExists(w.node_ops.setattr,63);A(w,{atime:i,mtime:f})},open(s,i,f=438){if(s==="")throw new b.ErrnoError(44);i=typeof i=="string"?I(i):i,i&64?f=f&4095|32768:f=0;var h,w;if(typeof s=="object")h=s;else{w=s.endsWith("/");var A=b.lookupPath(s,{follow:!(i&131072),noent_okay:!0});h=A.node,s=A.path}var k=!1;if(i&64)if(h){if(i&128)throw new b.ErrnoError(20)}else{if(w)throw new b.ErrnoError(31);h=b.mknod(s,f|511,0),k=!0}if(!h)throw new b.ErrnoError(44);if(b.isChrdev(h.mode)&&(i&=-513),i&65536&&!b.isDir(h.mode))throw new b.ErrnoError(54);if(!k){var R=b.mayOpen(h,i);if(R)throw new b.ErrnoError(R)}i&512&&!k&&b.truncate(h,0),i&=-131713;var P=b.createStream({node:h,path:b.getPath(h),flags:i,seekable:!0,position:0,stream_ops:h.stream_ops,ungotten:[],error:!1});return P.stream_ops.open&&P.stream_ops.open(P),k&&b.chmod(h,f&511),n.logReadFiles&&!(i&1)&&(s in b.readFiles||(b.readFiles[s]=1)),P},close(s){if(b.isClosed(s))throw new b.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(i){throw i}finally{b.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,i,f){if(b.isClosed(s))throw new b.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new b.ErrnoError(70);if(f!=0&&f!=1&&f!=2)throw new b.ErrnoError(28);return s.position=s.stream_ops.llseek(s,i,f),s.ungotten=[],s.position},read(s,i,f,h,w){if(h<0||w<0)throw new b.ErrnoError(28);if(b.isClosed(s))throw new b.ErrnoError(8);if((s.flags&2097155)===1)throw new b.ErrnoError(8);if(b.isDir(s.node.mode))throw new b.ErrnoError(31);if(!s.stream_ops.read)throw new b.ErrnoError(28);var A=typeof w<"u";if(!A)w=s.position;else if(!s.seekable)throw new b.ErrnoError(70);var k=s.stream_ops.read(s,i,f,h,w);return A||(s.position+=k),k},write(s,i,f,h,w,A){if(h<0||w<0)throw new b.ErrnoError(28);if(b.isClosed(s))throw new b.ErrnoError(8);if(!(s.flags&2097155))throw new b.ErrnoError(8);if(b.isDir(s.node.mode))throw new b.ErrnoError(31);if(!s.stream_ops.write)throw new b.ErrnoError(28);s.seekable&&s.flags&1024&&b.llseek(s,0,2);var k=typeof w<"u";if(!k)w=s.position;else if(!s.seekable)throw new b.ErrnoError(70);var R=s.stream_ops.write(s,i,f,h,w,A);return k||(s.position+=R),R},mmap(s,i,f,h,w){if(h&2&&!(w&2)&&(s.flags&2097155)!==2)throw new b.ErrnoError(2);if((s.flags&2097155)===1)throw new b.ErrnoError(2);if(!s.stream_ops.mmap)throw new b.ErrnoError(43);if(!i)throw new b.ErrnoError(28);return s.stream_ops.mmap(s,i,f,h,w)},msync(s,i,f,h,w){return s.stream_ops.msync?s.stream_ops.msync(s,i,f,h,w):0},ioctl(s,i,f){if(!s.stream_ops.ioctl)throw new b.ErrnoError(59);return s.stream_ops.ioctl(s,i,f)},readFile(s,i={}){if(i.flags=i.flags||0,i.encoding=i.encoding||"binary",i.encoding!=="utf8"&&i.encoding!=="binary")throw new Error(`Invalid encoding type "${i.encoding}"`);var f=b.open(s,i.flags),h=b.stat(s),w=h.size,A=new Uint8Array(w);return b.read(f,A,0,w,0),i.encoding==="utf8"&&(A=ze(A)),b.close(f),A},writeFile(s,i,f={}){f.flags=f.flags||577;var h=b.open(s,f.flags,f.mode);if(typeof i=="string"&&(i=new Uint8Array(At(i))),ArrayBuffer.isView(i))b.write(h,i,0,i.byteLength,void 0,f.canOwn);else throw new Error("Unsupported data type");b.close(h)},cwd:()=>b.currentPath,chdir(s){var i=b.lookupPath(s,{follow:!0});if(i.node===null)throw new b.ErrnoError(44);if(!b.isDir(i.node.mode))throw new b.ErrnoError(54);var f=b.nodePermissions(i.node,"x");if(f)throw new b.ErrnoError(f);b.currentPath=i.path},createDefaultDirectories(){b.mkdir("/tmp"),b.mkdir("/home"),b.mkdir("/home/web_user")},createDefaultDevices(){b.mkdir("/dev"),b.registerDevice(b.makedev(1,3),{read:()=>0,write:(h,w,A,k,R)=>k,llseek:()=>0}),b.mkdev("/dev/null",b.makedev(1,3)),Ze.register(b.makedev(5,0),Ze.default_tty_ops),Ze.register(b.makedev(6,0),Ze.default_tty1_ops),b.mkdev("/dev/tty",b.makedev(5,0)),b.mkdev("/dev/tty1",b.makedev(6,0));var s=new Uint8Array(1024),i=0,f=()=>(i===0&&(ft(s),i=s.byteLength),s[--i]);b.createDevice("/dev","random",f),b.createDevice("/dev","urandom",f),b.mkdir("/dev/shm"),b.mkdir("/dev/shm/tmp")},createSpecialDirectories(){b.mkdir("/proc");var s=b.mkdir("/proc/self");b.mkdir("/proc/self/fd"),b.mount({mount(){var i=b.createNode(s,"fd",16895,73);return i.stream_ops={llseek:re.stream_ops.llseek},i.node_ops={lookup(f,h){var w=+h,A=b.getStreamChecked(w),k={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>A.path},id:w+1};return k.parent=k,k},readdir(){return Array.from(b.streams.entries()).filter(([f,h])=>h).map(([f,h])=>f.toString())}},i}},{},"/proc/self/fd")},createStandardStreams(s,i,f){s?b.createDevice("/dev","stdin",s):b.symlink("/dev/tty","/dev/stdin"),i?b.createDevice("/dev","stdout",null,i):b.symlink("/dev/tty","/dev/stdout"),f?b.createDevice("/dev","stderr",null,f):b.symlink("/dev/tty1","/dev/stderr"),b.open("/dev/stdin",0),b.open("/dev/stdout",1),b.open("/dev/stderr",1)},staticInit(){b.nameTable=new Array(4096),b.mount(re,{},"/"),b.createDefaultDirectories(),b.createDefaultDevices(),b.createSpecialDirectories(),b.filesystems={MEMFS:re}},init(s,i,f){b.initialized=!0,s??=n.stdin,i??=n.stdout,f??=n.stderr,b.createStandardStreams(s,i,f)},quit(){b.initialized=!1,_n(0);for(var s of b.streams)s&&b.close(s)},findObject(s,i){var f=b.analyzePath(s,i);return f.exists?f.object:null},analyzePath(s,i){try{var f=b.lookupPath(s,{follow:!i});s=f.path}catch{}var h={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var f=b.lookupPath(s,{parent:!0});h.parentExists=!0,h.parentPath=f.path,h.parentObject=f.node,h.name=ge.basename(s),f=b.lookupPath(s,{follow:!i}),h.exists=!0,h.path=f.path,h.object=f.node,h.name=f.node.name,h.isRoot=f.path==="/"}catch(w){h.error=w.errno}return h},createPath(s,i,f,h){s=typeof s=="string"?s:b.getPath(s);for(var w=i.split("/").reverse();w.length;){var A=w.pop();if(A){var k=ge.join2(s,A);try{b.mkdir(k)}catch(R){if(R.errno!=20)throw R}s=k}}return k},createFile(s,i,f,h,w){var A=ge.join2(typeof s=="string"?s:b.getPath(s),i),k=v(h,w);return b.create(A,k)},createDataFile(s,i,f,h,w,A){var k=i;s&&(s=typeof s=="string"?s:b.getPath(s),k=i?ge.join2(s,i):s);var R=v(h,w),P=b.create(k,R);if(f){if(typeof f=="string"){for(var Y=new Array(f.length),ae=0,ee=f.length;ae<ee;++ae)Y[ae]=f.charCodeAt(ae);f=Y}b.chmod(P,R|146);var H=b.open(P,577);b.write(H,f,0,f.length,0,A),b.close(H),b.chmod(P,R)}},createDevice(s,i,f,h){var w=ge.join2(typeof s=="string"?s:b.getPath(s),i),A=v(!!f,!!h);b.createDevice.major??=64;var k=b.makedev(b.createDevice.major++,0);return b.registerDevice(k,{open(R){R.seekable=!1},close(R){h?.buffer?.length&&h(10)},read(R,P,Y,ae,ee){for(var H=0,z=0;z<ae;z++){var ie;try{ie=f()}catch{throw new b.ErrnoError(29)}if(ie===void 0&&H===0)throw new b.ErrnoError(6);if(ie==null)break;H++,P[Y+z]=ie}return H&&(R.node.atime=Date.now()),H},write(R,P,Y,ae,ee){for(var H=0;H<ae;H++)try{h(P[Y+H])}catch{throw new b.ErrnoError(29)}return ae&&(R.node.mtime=R.node.ctime=Date.now()),H}}),b.mkdev(w,A,k)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=E(s.url),s.usedBytes=s.contents.length}catch{throw new b.ErrnoError(29)}},createLazyFile(s,i,f,h,w){class A{lengthKnown=!1;chunks=[];get(z){if(!(z>this.length-1||z<0)){var ie=z%this.chunkSize,Me=z/this.chunkSize|0;return this.getter(Me)[ie]}}setDataGetter(z){this.getter=z}cacheLength(){var z=new XMLHttpRequest;if(z.open("HEAD",f,!1),z.send(null),!(z.status>=200&&z.status<300||z.status===304))throw new Error("Couldn't load "+f+". Status: "+z.status);var ie=Number(z.getResponseHeader("Content-length")),Me,De=(Me=z.getResponseHeader("Accept-Ranges"))&&Me==="bytes",Ce=(Me=z.getResponseHeader("Content-Encoding"))&&Me==="gzip",Te=1024*1024;De||(Te=ie);var Ue=(He,Ie)=>{if(He>Ie)throw new Error("invalid range ("+He+", "+Ie+") or no bytes requested!");if(Ie>ie-1)throw new Error("only "+ie+" bytes available! programmer error!");var Ge=new XMLHttpRequest;if(Ge.open("GET",f,!1),ie!==Te&&Ge.setRequestHeader("Range","bytes="+He+"-"+Ie),Ge.responseType="arraybuffer",Ge.overrideMimeType&&Ge.overrideMimeType("text/plain; charset=x-user-defined"),Ge.send(null),!(Ge.status>=200&&Ge.status<300||Ge.status===304))throw new Error("Couldn't load "+f+". Status: "+Ge.status);return Ge.response!==void 0?new Uint8Array(Ge.response||[]):At(Ge.responseText||"")},Je=this;Je.setDataGetter(He=>{var Ie=He*Te,Ge=(He+1)*Te-1;if(Ge=Math.min(Ge,ie-1),typeof Je.chunks[He]>"u"&&(Je.chunks[He]=Ue(Ie,Ge)),typeof Je.chunks[He]>"u")throw new Error("doXHR failed!");return Je.chunks[He]}),(Ce||!ie)&&(Te=ie=1,ie=this.getter(0).length,Te=ie,N("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=ie,this._chunkSize=Te,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!a)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var k=new A,R={isDevice:!1,contents:k}}else var R={isDevice:!1,url:f};var P=b.createFile(s,i,R,h,w);R.contents?P.contents=R.contents:R.url&&(P.contents=null,P.url=R.url),Object.defineProperties(P,{usedBytes:{get:function(){return this.contents.length}}});var Y={},ae=Object.keys(P.stream_ops);ae.forEach(H=>{var z=P.stream_ops[H];Y[H]=(...ie)=>(b.forceLoadFile(P),z(...ie))});function ee(H,z,ie,Me,De){var Ce=H.node.contents;if(De>=Ce.length)return 0;var Te=Math.min(Ce.length-De,Me);if(Ce.slice)for(var Ue=0;Ue<Te;Ue++)z[ie+Ue]=Ce[De+Ue];else for(var Ue=0;Ue<Te;Ue++)z[ie+Ue]=Ce.get(De+Ue);return Te}return Y.read=(H,z,ie,Me,De)=>(b.forceLoadFile(P),ee(H,z,ie,Me,De)),Y.mmap=(H,z,ie,Me,De)=>{b.forceLoadFile(P);var Ce=ne();if(!Ce)throw new b.ErrnoError(48);return ee(H,Z,Ce,z,ie),{ptr:Ce,allocated:!0}},P.stream_ops=Y,P}},X=(s,i,f)=>s?ze(D,s,i):"",se={DEFAULT_POLLMASK:5,calculateAt(s,i,f){if(ge.isAbs(i))return i;var h;if(s===-100)h=b.cwd();else{var w=se.getStreamFromFD(s);h=w.path}if(i.length==0){if(!f)throw new b.ErrnoError(44);return h}return h+"/"+i},writeStat(s,i){x[s>>2]=i.dev,x[s+4>>2]=i.mode,T[s+8>>2]=i.nlink,x[s+12>>2]=i.uid,x[s+16>>2]=i.gid,x[s+20>>2]=i.rdev,M[s+24>>3]=BigInt(i.size),x[s+32>>2]=4096,x[s+36>>2]=i.blocks;var f=i.atime.getTime(),h=i.mtime.getTime(),w=i.ctime.getTime();return M[s+40>>3]=BigInt(Math.floor(f/1e3)),T[s+48>>2]=f%1e3*1e3*1e3,M[s+56>>3]=BigInt(Math.floor(h/1e3)),T[s+64>>2]=h%1e3*1e3*1e3,M[s+72>>3]=BigInt(Math.floor(w/1e3)),T[s+80>>2]=w%1e3*1e3*1e3,M[s+88>>3]=BigInt(i.ino),0},writeStatFs(s,i){x[s+4>>2]=i.bsize,x[s+60>>2]=i.bsize,M[s+8>>3]=BigInt(i.blocks),M[s+16>>3]=BigInt(i.bfree),M[s+24>>3]=BigInt(i.bavail),M[s+32>>3]=BigInt(i.files),M[s+40>>3]=BigInt(i.ffree),x[s+48>>2]=i.fsid,x[s+64>>2]=i.flags,x[s+56>>2]=i.namelen},doMsync(s,i,f,h,w){if(!b.isFile(i.node.mode))throw new b.ErrnoError(43);if(h&2)return 0;var A=D.slice(s,s+f);b.msync(i,A,w,f,h)},getStreamFromFD(s){var i=b.getStreamChecked(s);return i},varargs:void 0,getStr(s){var i=X(s);return i}};function ke(s,i){try{return s=se.getStr(s),b.chmod(s,i),0}catch(f){if(typeof b>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}var pt=()=>{var s=x[+se.varargs>>2];return se.varargs+=4,s},L=pt;function W(s,i,f){se.varargs=f;try{var h=se.getStreamFromFD(s);switch(i){case 0:{var w=pt();if(w<0)return-28;for(;b.streams[w];)w++;var A;return A=b.dupStream(h,w),A.fd}case 1:case 2:return 0;case 3:return h.flags;case 4:{var w=pt();return h.flags|=w,0}case 12:{var w=L(),k=0;return K[w+k>>1]=2,0}case 13:case 14:return 0}return-28}catch(R){if(typeof b>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function U(s,i,f){se.varargs=f;try{var h=se.getStreamFromFD(s);switch(i){case 21509:return h.tty?0:-59;case 21505:{if(!h.tty)return-59;if(h.tty.ops.ioctl_tcgets){var w=h.tty.ops.ioctl_tcgets(h),A=L();x[A>>2]=w.c_iflag||0,x[A+4>>2]=w.c_oflag||0,x[A+8>>2]=w.c_cflag||0,x[A+12>>2]=w.c_lflag||0;for(var k=0;k<32;k++)Z[A+k+17]=w.c_cc[k]||0;return 0}return 0}case 21510:case 21511:case 21512:return h.tty?0:-59;case 21506:case 21507:case 21508:{if(!h.tty)return-59;if(h.tty.ops.ioctl_tcsets){for(var A=L(),R=x[A>>2],P=x[A+4>>2],Y=x[A+8>>2],ae=x[A+12>>2],ee=[],k=0;k<32;k++)ee.push(Z[A+k+17]);return h.tty.ops.ioctl_tcsets(h.tty,i,{c_iflag:R,c_oflag:P,c_cflag:Y,c_lflag:ae,c_cc:ee})}return 0}case 21519:{if(!h.tty)return-59;var A=L();return x[A>>2]=0,0}case 21520:return h.tty?-28:-59;case 21537:case 21531:{var A=L();return b.ioctl(h,i,A)}case 21523:{if(!h.tty)return-59;if(h.tty.ops.ioctl_tiocgwinsz){var H=h.tty.ops.ioctl_tiocgwinsz(h.tty),A=L();K[A>>1]=H[0],K[A+2>>1]=H[1]}return 0}case 21524:return h.tty?0:-59;case 21515:return h.tty?0:-59;default:return-28}}catch(z){if(typeof b>"u"||z.name!=="ErrnoError")throw z;return-z.errno}}function J(s,i,f,h){se.varargs=h;try{i=se.getStr(i),i=se.calculateAt(s,i);var w=h?pt():0;return b.open(i,f,w).fd}catch(A){if(typeof b>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}var we=()=>$e(""),ye=()=>2147483648,We=(s,i)=>Math.ceil(s/i)*i,Ee=s=>{var i=B.buffer.byteLength,f=(s-i+65535)/65536|0;try{return B.grow(f),oe(),1}catch{}},Re=s=>{var i=D.length;s>>>=0;var f=ye();if(s>f)return!1;for(var h=1;h<=4;h*=2){var w=i*(1+.2/h);w=Math.min(w,s+100663296);var A=Math.min(f,We(Math.max(s,w),65536)),k=Ee(A);if(k)return!0}return!1},on=0,kt=()=>Oe||on>0,jt=s=>{V=s,kt()||(n.onExit?.(s),O=!0),m(s,new vt(s))},zt=(s,i)=>{V=s,kt()||Se(),jt(s)},Or=zt;function Mr(s){try{var i=se.getStreamFromFD(s);return b.close(i),0}catch(f){if(typeof b>"u"||f.name!=="ErrnoError")throw f;return f.errno}}var Pr=(s,i,f,h)=>{for(var w=0,A=0;A<f;A++){var k=T[i>>2],R=T[i+4>>2];i+=8;var P=b.read(s,Z,k,R,h);if(P<0)return-1;if(w+=P,P<R)break}return w};function Dr(s,i,f,h){try{var w=se.getStreamFromFD(s),A=Pr(w,i,f);return T[h>>2]=A,0}catch(k){if(typeof b>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var Vr=9007199254740992,Wr=-9007199254740992,Fr=s=>s<Wr||s>Vr?NaN:Number(s);function Kr(s,i,f,h){i=Fr(i);try{if(isNaN(i))return 61;var w=se.getStreamFromFD(s);return b.llseek(w,i,f),M[h>>3]=BigInt(w.position),w.getdents&&i===0&&f===0&&(w.getdents=null),0}catch(A){if(typeof b>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var Br=(s,i,f,h)=>{for(var w=0,A=0;A<f;A++){var k=T[i>>2],R=T[i+4>>2];i+=8;var P=b.write(s,Z,k,R,h);if(P<0)return-1;if(w+=P,P<R)break}return w};function qr(s,i,f,h){try{var w=se.getStreamFromFD(s),A=Br(w,i,f);return T[h>>2]=A,0}catch(k){if(typeof b>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var zr=s=>{if(s instanceof vt||s=="unwind")return V;m(1,s)},Kn=(s,i,f)=>Be(s,D,i,f),Bn=s=>zn(s),Ur=s=>{var i=_t(s)+1,f=Bn(i);return Kn(s,f,i),f},Hr=(...s)=>b.createPath(...s),Gr=(...s)=>b.unlink(...s),Xr=(...s)=>b.createLazyFile(...s),qn=(...s)=>b.createDevice(...s);b.createPreloadedFile=it,b.staticInit(),n.noExitRuntime&&(Oe=n.noExitRuntime),n.preloadPlugins&&(Et=n.preloadPlugins),n.print&&(N=n.print),n.printErr&&($=n.printErr),n.wasmBinary&&(C=n.wasmBinary),n.arguments&&(d=n.arguments),n.thisProgram&&(p=n.thisProgram),n.addRunDependency=q,n.removeRunDependency=le,n.callMain=kn,n.FS_createPreloadedFile=it,n.FS_unlink=Gr,n.FS_createPath=Hr,n.FS_createDevice=qn,n.FS=b,n.FS_createDataFile=rt,n.FS_createLazyFile=Xr;var _n,An,En,zn;function Un(s){_n=s.o,n._main=An=s.p,En=s.q,zn=s.r}var Yt={e:fe,j:ke,d:W,h:U,i:J,k:we,l:Re,a:Or,b:Mr,g:Dr,f:Kr,c:qr},Zt=await dt();function kn(s=[]){var i=An;s.unshift(p);var f=s.length,h=Bn((f+1)*4),w=h;s.forEach(k=>{T[w>>2]=Ur(k),w+=4}),T[w>>2]=0;try{var A=i(f,h);return zt(A,!0),A}catch(k){return zr(k)}}function Sn(s=d){if(me>0){Le=Sn;return}if(de(),me>0){Le=Sn;return}function i(){n.calledRun=!0,!O&&(Ne(),j?.(n),n.onRuntimeInitialized?.(),n.noInitialRun,Ve())}n.setStatus?(n.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>n.setStatus(""),1),i()},1)):i()}function c(){if(n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.shift()()}return c(),Sn(),te?e=n:e=new Promise((s,i)=>{j=s,he=i}),e}async function Td(t){const e=await Cd();e.FS.writeFile("/in",t);let n=0;try{e.callMain(["-d","-b","/in","/out"])}catch(r){n=r&&typeof r=="object"&&"status"in r?Number(r.status):1}if(n!==0)return{ok:!1,error:`shrinkler exited with status ${n}`};try{const r=e.FS.readFile("/out");return{ok:!0,bytes:r,size:r.length}}catch{return{ok:!1,error:"shrinkler produced no output"}}}let Jt=null,rs=!1,Od=0;const In=new Map,_s=new Map,Gn=new Map,Ys=new Map,Xn=new Map,Md=512;function xo(t,e,n){if(t.set(e,n),t.size>Md){const r=t.keys().next().value;r!==void 0&&t.delete(r)}}async function Lo(t,e){const n=await So(t,{format:"bin"});if(!n.ok)return{ok:!1,error:n.error??"assembly failed"};const r=n.bytes.length;if(!e)return{ok:!0,size:r};const a=await Td(n.bytes);return a.ok?{ok:!0,size:r,packed:a.size}:{ok:!0,size:r,error:a.error??"pack failed"}}function Pd(){if(rs||typeof Worker>"u")return null;if(Jt)return Jt;try{return Jt=new Worker(new URL("/assets/size-worker-CBayUjmP.js",import.meta.url),{type:"module"}),Jt.onmessage=t=>{const e=t.data,n=In.get(e.id);n&&(In.delete(e.id),n.resolve(e))},Jt.onerror=()=>{rs=!0,Jt=null;const t=Array.from(In.values());In.clear();for(const e of t)Lo(e.asm,e.packed).then(e.resolve)},Jt}catch{return rs=!0,null}}function Dd(t,e,n){return new Promise(r=>{const a=++Od;In.set(a,{resolve:r,asm:e,packed:n}),t.postMessage({id:a,asm:e,packed:n})})}function Ro(t,e){const n=Pd();return n?Dd(n,t,e):Lo(t,e)}async function Vd(t){let e;try{e=Wn(t)}catch(o){return{ok:!1,error:o.message||"codegen failed"}}const n=_s.get(e);if(n)return n;const r=Gn.get(e);if(r)return r;const a=Ro(e,!1).then(o=>o.ok?{ok:!0,size:o.size}:{ok:!1,error:o.error??"assembly failed"}).then(o=>(xo(_s,e,o),Gn.delete(e),o)).catch(o=>(Gn.delete(e),{ok:!1,error:String(o)}));return Gn.set(e,a),a}async function gr(t){let e;try{e=Wn(t)}catch(o){return{ok:!1,error:o.message||"codegen failed"}}const n=Ys.get(e);if(n)return n;const r=Xn.get(e);if(r)return r;const a=Ro(e,!0).then(o=>o.ok&&o.packed!==void 0?{ok:!0,raw:o.size,packed:o.packed}:{ok:!1,error:o.error??"pack failed"}).then(o=>(xo(Ys,e,o),Xn.delete(e),o)).catch(o=>(Xn.delete(e),{ok:!1,error:String(o)}));return Xn.set(e,a),a}function Wd(t){let e;try{e=Wn(t)}catch(n){return{ok:!1,error:n.message||"codegen failed"}}return _s.get(e)}function Os(t){return structuredClone(t)}function Io(t){const e=Xt(t.fn);if(e)for(const n of e.params)n.type.kind==="var-source"&&t[n.field]===0&&(t[n.field]=1);return t}function Fd(t,e,n){const r=Os(t),a=r.instruments[e];return a&&a.slots[n]&&(a.slots[n]=Pn()),r}function Kd(t,e,n){const r=Os(t),a=r.instruments[e];if(!a)return null;const o=a.slots.findIndex(m=>m.fn===0),l=o>=0?o:a.slots.length;if(o<0&&a.slots.length>=xe)return null;const d=vo(a,l)||1,p=Io(Ra({...Pn(),fn:n,outVar:d},n));return o>=0?a.slots[o]=p:a.slots.push(p),r}async function Ms(t,e){if(!e)return{ok:!1,error:"no variant"};const[n,r]=await Promise.all([gr(t),gr(e)]);return!n.ok||!r.ok?{ok:!1,error:n.error??r.error??"unavailable"}:{ok:!0,bytes:r.raw-n.raw,packed:r.packed-n.packed}}async function Bd(t,e,n){const r=await Ms(t,Fd(t,e,n));return r.ok?{ok:!0,bytes:-r.bytes,packed:-r.packed}:r}async function qd(t,e,n){return Ms(t,Kd(t,e,n))}function zd(t,e,n,r){const a=Os(t),o=a.instruments[e],l=o?.slots[n];return!o||!l?null:(o.slots[n]=Io(Ia(l,r)),a)}async function Ud(t,e,n,r){return Ms(t,zd(t,e,n,r))}function vn(t){const e=new Int16Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]<<8;return e}function Hd(t,e,n,r){if(n<=0||r<=0||e<0||e>=t.length)return vn(t);const a=Math.min(t.length,e+n),o=Math.max(0,a-e);if(o===0)return vn(t);const l=t.length+o*r,d=new Int16Array(l);for(let m=0;m<t.length;m++)d[m]=t[m]<<8;let p=t.length;for(let m=0;m<r;m++){for(let u=0;u<o;u++)d[p+u]=t[e+u]<<8;p+=o}return d}const nr=[256,4096,32768];function Gd(t){for(const e of nr)if(t<=e)return e;return nr[nr.length-1]}function Xd(t,e=0,n){if(!t||t.length===0)return null;const r=Math.max(0,e),a=Math.min(t.length,n??t.length);if(a<=r)return null;let o=t[r],l=t[r];for(let p=r+1;p<a;p++){const m=t[p];m<o&&(o=m),m>l&&(l=m)}const d=Math.max(1,Math.abs(o),Math.abs(l));return{min:o,max:l,peak:d,scale:Gd(d)}}function vr(t,e,n={}){const r=n.width??t.width,a=n.height??t.height;t.width!==r&&(t.width=r),t.height!==a&&(t.height=a);const o=n.color??"#ffb14e",l=t.getContext("2d");if(!l||(l.fillStyle="#050507",l.fillRect(0,0,r,a),l.fillStyle="#2a2a3c",l.fillRect(0,a/2|0,r,1),!e||e.length===0))return null;const d=Math.max(0,n.start??0),p=Math.min(e.length,n.end??e.length),m=Math.max(1,p-d),u=a/2-1,g=Xd(e,d,p),y=g?g.scale:nr[0];if(n.loopRegion&&n.loopRegion.end>n.loopRegion.start){const E=(n.loopRegion.start-d)/m*r,S=(n.loopRegion.end-d)/m*r,N=Math.max(0,Math.min(r,E)),$=Math.max(0,Math.min(r,S));l.fillStyle="rgba(255,45,146,0.18)",l.fillRect(N,0,$-N,a),l.fillStyle="rgba(255,45,146,0.95)",l.fillRect(N,0,3,a),l.fillRect($-3,0,3,a)}l.strokeStyle=o,l.lineWidth=1,l.beginPath();const _=m/r;for(let E=0;E<r;E++){const S=d+Math.floor(E*_),N=Math.min(p,d+Math.floor((E+1)*_));let $=32767,C=-32768;for(let F=S;F<N;F++){const j=e[F];j<$&&($=j),j>C&&(C=j)}$>C&&($=e[S]??0,C=$);const O=a/2-C/y*u,V=a/2-$/y*u;E===0?l.moveTo(E,O):l.lineTo(E,O),l.lineTo(E,V)}return l.stroke(),g}function Lt(t){t.addEventListener("wheel",e=>{if(t.disabled||t.options.length===0)return;e.preventDefault();const n=e.deltaY>0?1:-1;let r=t.selectedIndex;for(let a=t.selectedIndex+n;a>=0&&a<t.options.length;a+=n)if(!t.options[a].disabled){r=a;break}r!==t.selectedIndex&&(t.selectedIndex=r,t.dispatchEvent(new Event("change",{bubbles:!0})))},{passive:!1})}const jd=["","","","","Acid","Atari","Amiga","Mega","Hyper","Cyber","Turbo","Neon","Plasma","Vector","Cracktro","Demo","Tracker","Future","Retro","Lo-Fi","Hi-NRG","Pixel","Glitch","Dr.","Mr.","Sgt.","Captain","DJ"],Yd=["Kick","Snare","Hat","Clap","Cymbal","Tom","Rim","Bass","Lead","Pad","Pluck","Arp","Stab","Bleep","Saw","Sine","Square","Pulse","Noise","Drone","Zap","Boom","Smash","Crunch","Buzz","Hum","Phaser","Chorus","Flanger","Reverb","Brass","String","Choir","Vox"],Zd=["","","","","!","!!","++","2k"," II"," III"," XL"," MK2",".wav",".exe",".lzh",".dms","/SCN","/AMI","/PC"];function Jd(){return Math.random()}function Qd(t=Jd){const e=n=>n[Math.floor(t()*n.length)];return`${e(jd)}${e(Yd)}${e(Zd)}`.trim()}function Zs(t,e,n){if(n<=0)return{kind:"normal"};let r=!1,a=-1;for(let o=0;o<t.slots.length;o++){const l=t.slots[o];l.fn!==0&&l.outVar===n&&(o<e&&(r=!0),a=o)}return a<0?{kind:"unset"}:r?{kind:"normal"}:{kind:"feedback",feedbackRow:eu(t,a)}}function eu(t,e){let n=0;for(let r=0;r<=e&&r<t.slots.length;r++)t.slots[r].fn!==0&&n++;return n}function No(t,e){return e.kind==="unset"?`${t} (unset)`:e.kind==="feedback"?`${t} (feedback #${e.feedbackRow})`:t}const ss=t=>t.toString(16).toUpperCase().padStart(2,"0"),tu=`Formula over t (sample number 0, 1, 2 ...). Press Enter to apply.
Numbers: 0-65535 or hex 0x..; operators like in C: * / % + - << >> < <= > >= == != & ^ | && || ?: and unary - ~ !, parentheses.
16 bit without sign: overflow wraps, x/0 = 0, shifts by 16 or more give 0. The low byte of the result is the sample (8 bit, centered).`,nu="Classic bytebeat formulas to start from.",ru="What is wrong with the formula (the slot stays silent until it is fixed).",su="Pattern of the sequencer this node mixes. funklang plays the patterns of a loaded AmigaKlang V1.5 patch but cannot edit them.",Js=t=>{for(const e of["click","mousedown","dblclick","keydown"])t.addEventListener(e,n=>n.stopPropagation())};function au(t,e,n,r){const a=document.createElement("div");a.className="param param-formula";const o=document.createElement("span");o.className="pname",o.textContent="formula",a.appendChild(o);const l=document.createElement("div");l.className="bytebeat-box";const d=document.createElement("input");d.type="text",d.className="bytebeat-formula",d.spellcheck=!1,d.autocomplete="off",d.maxLength=1e3,d.value=r.formula??"",d.title=tu;const p=Ea(r.formula);d.classList.toggle("bytebeat-bad",p!==null);const m=document.createElement("select");m.className="param-enum-select bytebeat-examples",m.title=nu;const u=document.createElement("option");u.value="",u.textContent="examples…",u.disabled=!0,m.appendChild(u),Cn.forEach((S,N)=>{const $=document.createElement("option");$.value=String(N+1),$.textContent=S,m.appendChild($)}),m.selectedIndex=Cn.indexOf(xa(r.formula))+1;const g=document.createElement("div");g.className="bytebeat-error",g.title=ru,g.textContent=p===null?"":`Error: ${p}`;const y=S=>{let N=S.trim();N.length>lr&&(N=N.substring(0,lr)),d.value=N,N!==(r.formula??"")&&(t.setSlotParam(e,n,"formula",N),t.events.emit({instrIdx:e,kind:"structure"}))};let _=!1;d.addEventListener("keydown",S=>{S.key==="Enter"?(S.preventDefault(),y(d.value)):S.key==="Escape"&&(S.preventDefault(),_=!0,d.value=r.formula??"",d.blur(),_=!1)}),d.addEventListener("blur",()=>{_||y(d.value)}),m.addEventListener("change",()=>{const S=parseInt(m.value,10);Number.isFinite(S)&&S>=1&&y(Cn[S-1])}),Js(d),Js(m),Lt(m);const E=document.createElement("div");return E.className="bytebeat-line",E.append(d,m),l.append(E,g),a.appendChild(l),a}function ou(t,e){const n=document.createElement("div");n.className="param param-pattern";const r=document.createElement("span");r.className="pname",r.textContent="pattern",n.appendChild(r);const a=an(e.gainVal),o=t.patch.patterns?.[a],l=document.createElement("span");l.className="mixer-pattern",l.title=su;const d=new Set;for(const u of o?.rows??[])for(const g of u)g.instrument!==0&&d.add(g.instrument);const p=d.size===0?"The pattern is empty.":`instruments ${[...d].sort((u,g)=>u-g).map(ss).join(" ")}`,m=o?.speed??6;return l.textContent=`${ss(a)} · speed ${ss(m)}, 16 rows = ${Fl(m)} samples · ${p}`,n.appendChild(l),n}function iu(t,e,n){if(n.fn===26)return null;const r=Ts(t.patch,e,n);if(r===null)return null;const a=document.createElement("div");return a.className="slot-error",a.textContent=r,a}function lu(t,e){return n=>qd(t.patch,e,n).then(r=>r.ok?{cost:r.bytes,packed:r.packed}:null)}function cu(t,e,n){return r=>Ud(t.patch,e,n,r).then(a=>a.ok?{cost:a.bytes,packed:a.packed}:null)}function du(t){let e=-1;for(let n=0;n<t.slots.length;n++)t.slots[n].fn!==0&&(e=n);return e}function $o(t){return t.slots.findIndex(e=>at(e.fn))}function Co(t,e){return n=>{if(!at(n))return null;const r=$o(t);return r>=0&&r!==e?"This instrument already has a loop_gen — only one is allowed.":e>=0&&e!==du(t)?"loop_gen must be the last op — only the last slot can become loop_gen.":null}}const Qs=new WeakMap;function ea(t,e){const n=t.querySelector(":scope > .slots");if(!n)return;const r=n.querySelectorAll(":scope > .slot-wrap");for(const a of Array.from(r)){const l=a.querySelector(":scope > .slot");if(!l)continue;const d=l.dataset.modelSlot;if(d===void 0)continue;const p=parseInt(d,10);if(!Number.isFinite(p))continue;const m=l.querySelector("canvas[data-wave]");if(!m)continue;const u=e[p]??null,g=Math.max(64,m.clientWidth|0),y=Math.max(24,m.clientHeight|0),_=vr(m,u,{width:g,height:y}),E=l.querySelector("[data-wave-minmax]");E&&(E.textContent=_?`${_.max} / ${_.min}`:"")}}function uu(t){const e=[],n=t.querySelectorAll(".slots[data-instr]");for(const r of Array.from(n)){const a=r;if(parseInt(a.dataset.depth??"0",10)===0)continue;const l=parseInt(a.dataset.instr??"-1",10);if(l<0)continue;const d=a.parentElement;d&&e.push({instrIdx:l,host:d})}return e}function To(t,e,n,r={}){const a=e.patch.instruments[n];if(!a){t.innerHTML="";return}const o=r.depth??0,d=a.slots.reduce((g,y)=>g+(y.fn!==0?1:0),0)>=rn;t.innerHTML="";const p=document.createElement("div");p.className="grid-head",p.innerHTML=`
    <div style="text-align:right">#</div>
    <div>OUT</div>
    <div>FUNCTION</div>
    <div>PARAMETERS</div>
    <div>WAVEFORM</div>
  `,t.appendChild(p);const m=document.createElement("div");m.className="slots",m.dataset.instr=String(n),m.dataset.depth=String(o),t.appendChild(m);const u=[];for(let g=0;g<a.slots.length;g++)a.slots[g].fn!==0&&u.push(g);if(u.length===0){m.appendChild(fu(e,n,d)),ta(t);return}for(let g=0;g<u.length;g++){const y=u[g],_=a.slots[y];m.appendChild(gu(e,n,y,g,_,r,{full:d,showInsertBefore:g===0}))}ta(t)}function ta(t){const e=t.querySelectorAll("button, select, input, textarea, a[href]");for(const n of e)n.matches(".param-ref-select")||n.setAttribute("tabindex","-1")}async function Oo(t,e,n){const r=t.patch.instruments[e],a=await go(lu(t,e),r?Co(r,-1):void 0);if(a==null)return;const o=t.patch.instruments[e];if(!o)return;const l=o.slots.reduce((g,y)=>g+(y.fn!==0?1:0),0);if(l>=rn||o.slots.length>=xe)return;const d=o.slots.findIndex(g=>at(g.fn));if(at(a)){if(d>=0)return;n=o.slots.length}else d>=0&&n>d&&(n=d);const p=vo(o,n),m={...Pn(),fn:a,outVar:p},u=Ra(m,a);l===0&&(o.sampleLength===0&&t.setInstrumentField(e,"sampleLength",gi),o.name||t.setInstrumentField(e,"name",Qd())),t.insertSlot(e,n,u)}function na(t,e,n,r,a){const o=document.createElement("button");o.className=`slot-corner-insert slot-corner-insert--${r}`,o.dataset[r==="before"?"insertBefore":"insertAfter"]=String(n),o.textContent="+";const l=!!a,d=typeof a=="string"?a:`Instrument is full (max ${rn} slots)`;return o.title=l?d:r==="before"?"Insert slot before this row":"Insert slot after this row",l&&(o.disabled=!0),o.addEventListener("click",p=>{p.stopPropagation(),!l&&Oo(t,e,n)}),o.addEventListener("mousedown",p=>p.stopPropagation()),o}function fu(t,e,n){const r=document.createElement("div");r.className="slot empty-placeholder";const a=document.createElement("button");a.className="slot-corner-insert slot-corner-insert--empty",a.dataset.emptyInsert="0",a.textContent="+",a.title=n?`Instrument is full (max ${rn} slots)`:"Add the first slot to this instrument",n&&(a.disabled=!0),a.addEventListener("click",l=>{l.stopPropagation(),!n&&Oo(t,e,0)}),r.appendChild(a);const o=document.createElement("span");return o.className="empty-placeholder-hint",o.dataset.emptyHint="1",o.textContent="Add the first slot to initialize this instrument — picks a name and an 8 KB sample length.",r.appendChild(o),r}function mu(t){const e=document.createElement("select");e.className="param-var-select",t.title&&(e.title=t.title);const n=[{value:0,text:"—"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}];for(const o of n){const l=document.createElement("option");l.value=String(o.value),l.textContent=No(o.text,t.classify(o.value)),o.value===t.value&&(l.selected=!0),e.appendChild(l)}const r=t.value===0&&t.allowNone===!1,a=t.value>0?t.classify(t.value):{kind:"normal"};return e.classList.toggle("var-unset",a.kind==="unset"||r),e.classList.toggle("var-feedback",a.kind==="feedback"),r?e.title=(e.title?e.title+" — ":"")+"this op needs an input variable (the patch will not assemble until it is wired)":a.kind==="unset"?e.title=(e.title?e.title+" — ":"")+`v${t.value} is not written by any slot (silence)`:a.kind==="feedback"&&(e.title=(e.title?e.title+" — ":"")+`v${t.value} is feedback from phase ${a.feedbackRow} (previous-sample value)`),e.addEventListener("change",()=>{const o=parseInt(e.value,10);Number.isFinite(o)&&t.onChange(o)}),e.addEventListener("click",o=>o.stopPropagation()),e.addEventListener("mousedown",o=>o.stopPropagation()),Lt(e),e}function pu(t){const e=document.createElement("select");e.className="param-enum-select",t.title&&(e.title=t.title);for(const n of t.options){const r=document.createElement("option");r.value=String(n.value),r.textContent=n.label,n.value===t.value&&(r.selected=!0),e.appendChild(r)}return e.addEventListener("change",()=>{const n=parseInt(e.value,10);Number.isFinite(n)&&t.onChange(n)}),e.addEventListener("click",n=>n.stopPropagation()),e.addEventListener("mousedown",n=>n.stopPropagation()),Lt(e),e}function ra(t){const e=document.createElement("select");e.className="param-ref-select",t.title&&(e.title=t.title);let n=!1;for(let r=0;r<t.count;r++){const a=t.validFor?t.validFor(r):!0;if(!a&&r!==t.value)continue;const o=document.createElement("option");o.value=String(r),o.textContent=a?t.labelFor(r):`${t.labelFor(r)} (invalid)`,r===t.value&&(o.selected=!0,a||(n=!0)),e.appendChild(o)}return n&&(e.classList.add("var-unset"),e.title=(e.title?e.title+" — ":"")+"current source is not a valid choice"),e.addEventListener("change",()=>{const r=parseInt(e.value,10);Number.isFinite(r)&&t.onChange(r)}),e.addEventListener("click",r=>r.stopPropagation()),e.addEventListener("mousedown",r=>r.stopPropagation()),Lt(e),e}function hu(t,e,n,r,a,o){const l=document.createElement("div");l.className="param";const d=m=>{t.setSlotParam(e,n,a.field,m)},p=o?()=>o(e,n,a.field):void 0;switch(a.type.kind){case"const-int":{const m=r.fn===17&&a.field==="val2Value",u=m?Math.max(2,(t.patch.instruments[r.gain]?.sampleLength??a.type.max)-2):a.type.max,g=hn({label:a.type.label,value:r[a.field],min:a.type.min,max:u,scale:a.type.scale,...m?{step:2}:{},defaultValue:0,onChange:d,onTouchTune:p});g.el.addEventListener("mousedown",y=>y.stopPropagation()),g.el.addEventListener("click",y=>y.stopPropagation()),g.el.addEventListener("dblclick",y=>y.stopPropagation()),l.appendChild(g.el);break}case"var-source":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=t.patch.instruments[e],g=mu({value:r[a.field],allowNone:a.type.allowNone??!0,classify:y=>Zs(u,n,y),title:a.type.label,onChange:y=>{d(y),t.events.emit({instrIdx:e,kind:"structure"})}});l.appendChild(g);break}case"var-or-const":{const m=a.selector;if(!m){l.textContent=`${a.type.label}: missing selector`;break}const u=document.createElement("span");u.className="pname",u.textContent=a.type.label,l.appendChild(u);const g=document.createElement("select");g.className="param-mode-select",g.title=`${a.type.label}: source`;const y=[{value:0,text:"const"},{value:1,text:"v1"},{value:2,text:"v2"},{value:3,text:"v3"},{value:4,text:"v4"}],_=r[m],E=t.patch.instruments[e],S=V=>Zs(E,n,V);for(const V of y){const F=document.createElement("option");F.value=String(V.value),F.textContent=V.value===0?V.text:No(V.text,S(V.value)),V.value===_&&(F.selected=!0),g.appendChild(F)}const N=_>0?S(_):{kind:"normal"};g.classList.toggle("var-unset",N.kind==="unset"),g.classList.toggle("var-feedback",N.kind==="feedback"),N.kind==="unset"?g.title+=` — v${_} is not written by any slot (silence)`:N.kind==="feedback"&&(g.title+=` — v${_} is feedback from phase ${N.feedbackRow}`),g.addEventListener("click",V=>V.stopPropagation()),g.addEventListener("mousedown",V=>V.stopPropagation()),Lt(g),l.appendChild(g);const $=hn({label:"",value:r[a.field],min:a.type.min,max:a.type.max,scale:a.type.scale,defaultValue:0,onChange:d,onTouchTune:p});$.el.classList.add("param-const-knob"),$.el.addEventListener("mousedown",V=>V.stopPropagation()),$.el.addEventListener("click",V=>V.stopPropagation()),$.el.addEventListener("dblclick",V=>V.stopPropagation()),l.appendChild($.el);let C=null;if(a.type.display==="fractional"){const V=document.createElement("input");V.type="text",V.className="param-mul-frac",C=V,V.title="val2Value / 32767 — same field, fractional view";let F=!1;const j=()=>{V.value=((r.val2Value|0)/32767).toFixed(4)};j();const he=()=>{if(F)return;const D=parseFloat(V.value);if(!Number.isFinite(D)){j();return}const K=Math.max(-1,Math.min(1,D)),x=Math.round(K*32767);d(x),j()};V.addEventListener("keydown",D=>{D.key==="Enter"?(D.preventDefault(),he(),V.blur()):D.key==="Escape"&&(D.preventDefault(),F=!0,j(),V.blur(),F=!1)}),V.addEventListener("blur",he);const B=t.events.on(D=>{D.kind==="param"&&D.instrIdx===e&&D.coalesceKey?.field==="val2Value"&&D.coalesceKey?.slotIdx===n&&j()}),Z=new MutationObserver(()=>{V.isConnected||(B(),Z.disconnect())});Z.observe(document.body,{childList:!0,subtree:!0}),l.appendChild(V)}const O=V=>{const F=V===0;$.el.classList.toggle("disabled",!F),C&&(C.disabled=!F,C.classList.toggle("disabled",!F))};O(_),g.addEventListener("change",()=>{const V=parseInt(g.value,10);Number.isFinite(V)&&(t.setSlotParam(e,n,m,V),O(V),t.events.emit({instrIdx:e,kind:"structure"}))});break}case"enum":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=pu({value:r[a.field],options:a.type.options,title:a.type.label,onChange:d});l.appendChild(u);break}case"instr-ref":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=ra({value:r[a.field],count:Gt,labelFor:g=>{const _=(t.patch.instruments[g]?.name??"").trim();return _?`${String(g+1).padStart(2,"0")} ${_}`:String(g+1).padStart(2,"0")},validFor:g=>ho(e,g),title:a.type.label,onChange:g=>{if(r.fn===17&&a.field==="gain"){const y=t.patch.instruments[r.gain],_=t.patch.instruments[g];if(y&&_&&y.sampleLength>0&&_.sampleLength>0){const E=r.val2Value|0,S=Math.round(E*_.sampleLength/y.sampleLength),N=S-(S&1),$=Math.max(0,Math.min(_.sampleLength-2,N));$!==E&&t.setSlotParam(e,n,"val2Value",$)}}d(g),t.events.emit({instrIdx:e,kind:"structure"})}});l.appendChild(u);break}case"sample-ref":{const m=document.createElement("span");m.className="pname",m.textContent=a.type.label,l.appendChild(m);const u=ra({value:r[a.field],count:Fe,labelFor:g=>{const y=t.patch.importedSamples[g],_=(y?.name??"").trim();return y&&y.data.length>0&&_?`${String(g+1)} ${_}`:`${String(g+1)} (empty)`},title:a.type.label,onChange:d});l.appendChild(u);break}}return l}function gu(t,e,n,r,a,o,l){const d=document.createElement("div");d.className="slot-wrap";const p=document.createElement("div");p.className="slot",p.dataset.slot=String(n),p.dataset.modelSlot=String(n),p.dataset.rowIdx=String(r),p.draggable=!at(a.fn),o.selectedSlot===n&&p.classList.add("selected","active");const m=o.outputSlot===n&&(o.outputInstr===void 0||o.outputInstr===e);m&&p.classList.add("output-target");const u=String(r+1).padStart(2,"0"),g=kc[a.fn]??`op${a.fn}`,y=m?'<span class="out-glyph" title="Playback output target">►</span>':"",E=`<button class="slot-output-btn${m?" active":""}" data-output-btn title="${m?"Currently the playback output":"Set as playback output"}">🔊</button>`,S=a.fn===17,N=S?'<button class="clone-toggle" data-clone-toggle title="Expand source">▶</button>':"";p.innerHTML=`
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
    <div class="col col-op">${N}<button class="op-name-btn" data-op-name title="Click to change op">${g}</button></div>
    <div class="col col-params"><div class="params" data-knobs></div></div>
    <div class="col wave-cell">
      <canvas class="wave" width="320" height="40" data-wave></canvas>
      <span class="wave-minmax" data-wave-minmax></span>
      ${E}
    </div>
  `;const $=p.querySelector(".out-select");$.addEventListener("change",B=>{B.stopPropagation();const Z=parseInt($.value,10);Number.isFinite(Z)&&(t.setSlotParam(e,n,"outVar",Z),t.events.emit({instrIdx:e,kind:"structure"}))}),$.addEventListener("click",B=>B.stopPropagation()),Lt($),p.querySelector(".slot-del").addEventListener("click",B=>{B.stopPropagation(),t.removeSlot(e,n)}),p.querySelector("[data-op-name]").addEventListener("click",async B=>{B.stopPropagation();const Z=t.patch.instruments[e];if(!Z)return;const D=Co(Z,n),K=await go(cu(t,e,n),D);if(K==null||K===a.fn||D(K))return;const x=Ia(a,K),T=new Set([...Object.keys(a),...Object.keys(x)]);for(const M of T)x[M]!==a[M]&&t.setSlotParam(e,n,M,x[M])});const V=p.querySelector("[data-knobs]"),F=Xt(a.fn);if(F)for(const B of F.params)V.appendChild(B.type.kind==="pattern-info"?ou(t,a):hu(t,e,n,a,B,o.onTuneParam));a.fn===26&&V.appendChild(au(t,e,n,a));const j=iu(t,e,a);if(j&&V.appendChild(j),at(a.fn)){const B=t.patch.instruments[e];if(B){const Z=wi(B.sampleLength),D=yi(B.sampleLength),K=document.createElement("div");K.className="param";const x=hn({label:"offset",value:B.loopOffset,min:Z,max:D,defaultValue:Z,step:2,onChange:T=>{const M=Lr(B.sampleLength,T);M!==T&&x.setValue(M),M!==B.loopOffset&&t.setInstrumentField(e,"loopOffset",M);const te=xs(B.sampleLength,M);te!==B.loopLength&&t.setInstrumentField(e,"loopLength",te)}});x.el.addEventListener("mousedown",T=>T.stopPropagation()),x.el.addEventListener("click",T=>T.stopPropagation()),x.el.addEventListener("dblclick",T=>T.stopPropagation()),K.appendChild(x.el),V.appendChild(K)}}if(o.onSelect){const B=o.onSelect;p.addEventListener("click",()=>B(n))}const he=p.querySelector("[data-output-btn]");if(he&&(he.addEventListener("click",B=>{B.stopPropagation(),o.onSetOutput&&o.onSetOutput(e,n)}),he.addEventListener("mousedown",B=>B.stopPropagation())),p.addEventListener("dragstart",B=>{B.dataTransfer?.setData("text/plain",String(n)),B.dataTransfer&&(B.dataTransfer.effectAllowed="move"),p.classList.add("dragging")}),p.addEventListener("dragend",()=>{p.classList.remove("dragging"),document.querySelectorAll(".slot.drop-above, .slot.drop-below").forEach(B=>B.classList.remove("drop-above","drop-below"))}),p.addEventListener("dragover",B=>{B.preventDefault(),B.dataTransfer&&(B.dataTransfer.dropEffect="move");const Z=p.getBoundingClientRect(),D=at(a.fn)?!0:B.clientY-Z.top<Z.height/2;p.classList.toggle("drop-above",D),p.classList.toggle("drop-below",!D)}),p.addEventListener("dragleave",()=>{p.classList.remove("drop-above","drop-below")}),p.addEventListener("drop",B=>{B.preventDefault();const Z=B.dataTransfer?.getData("text/plain");if(!Z)return;const D=parseInt(Z,10);if(!Number.isFinite(D))return;const K=p.getBoundingClientRect();let T=(at(a.fn)?!0:B.clientY-K.top<K.height/2)?n:n+1;if(D===T||D===T-1)return;T>D&&(T-=1);const M=t.patch.instruments[e];if(M){const te=$o(M);if(te>=0&&!at(M.slots[D]?.fn??0)){const oe=D<te?te-1:te;T>oe&&(T=oe)}}t.moveSlot(e,D,T)}),l){l.showInsertBefore&&p.appendChild(na(t,e,n,"before",l.full));const B=at(a.fn)?"loop_gen must stay in the last slot — insert above it":!!l.full;p.appendChild(na(t,e,n+1,"after",B))}if(d.appendChild(p),S){const B=o.depth??0,Z=a.gain,D=document.createElement("div");d.appendChild(D);const K=p.querySelector("[data-clone-toggle]");let x=Qs.get(a)??!1;const T=()=>{if(Qs.set(a,x),K.textContent=x?"▼":"▶",!x){D.innerHTML="";return}const M=t.patch.instruments[Z];if(!M||Z===e){D.innerHTML=`<div class="cycle-chip">invalid clone source ${Z}</div>`;return}D.innerHTML="";const te=document.createElement("div");te.className="clone-block";const oe=document.createElement("div");oe.className="clone-block-title",oe.textContent=`↪ from instrument ${String(Z+1).padStart(2,"0")} "${M.name||"(unnamed)"}"`,te.appendChild(oe);const de=document.createElement("div");te.appendChild(de),D.appendChild(te);try{To(de,t,Z,{depth:B+1,selectedSlot:o.selectedSlot,outputSlot:o.outputSlot,outputInstr:o.outputInstr,onSelect:o.onSelect,onSetOutput:o.onSetOutput})}catch{te.innerHTML+='<div class="cycle-chip">would create cycle</div>'}};K.addEventListener("click",M=>{M.stopPropagation(),x=!x,T()}),T()}return d}const vu=2108;function Mo(t,e=vu){let n=0;for(const o of t.instruments)n+=Math.max(0,o.sampleLength|0);const r=sn(t),a=e|0;return{sampleBytes:n,importBytes:r,modBytes:a,residentTotal:n+r+a}}function bu(t){const e=document.createElement("div");e.id="size-breakdown-overlay",e.className="size-breakdown-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),t.appendChild(e);let n=0;const r=()=>{n++,e.classList.add("hidden")},a=()=>!e.classList.contains("hidden");return e.addEventListener("click",l=>{l.target===e&&r()}),{open:l=>{const d=++n,p=Mo(l),m=new Map;l.instruments.forEach((_,E)=>{_.slots.forEach((S,N)=>{if(S.fn===0)return;const $=m.get(E)??[];$.push({instr:E,slot:N,fn:S.fn,name:Xt(S.fn)?.name??`op${S.fn}`}),m.set(E,$)})});const u='<span class="size-spin" aria-label="computing">⟳</span>',g=_=>`bd-${_.instr}-${_.slot}`;let y="";for(const[_,E]of m){const S=l.instruments[_],N=(S.name??"").trim()||"(unnamed)";y+=`<tr class="bd-instr-head"><td>${String(_+1).padStart(2,"0")} ${N}</td><td class="num">${Ct(Math.max(0,S.sampleLength|0))} chip</td></tr>`;for(const $ of E)y+=`<tr><td>· ${$.name}</td><td class="num" id="${g($)}">${u}</td></tr>`}y||(y='<tr><td colspan="2">no phases</td></tr>'),e.innerHTML=`
      <div class="size-breakdown-inner" role="document">
        <header><h2>SIZE BREAKDOWN</h2><button id="size-breakdown-close" aria-label="Close">✕</button></header>
        <p class="size-breakdown-note">Exact .bin size assembled in-browser, with the Shrinkler-<strong>shrinkled</strong> (shipped) size after <code>→</code>. Each phase shows the bytes <strong>deleting it</strong> would free (raw → shrinkled). Every op is inlined per use, so each phase costs the same regardless of how many times that op appears. <code>clone</code>/<code>imported</code> emit no code — their cost is sample/chip bytes, so they free ~0.</p>
        <section>
          <table>
            <tr><td><strong>total .bin</strong></td><td class="num" id="bd-total">${u}</td></tr>
            <tr><td>chip-RAM (resident)</td><td class="num">${Ct(p.residentTotal)}</td></tr>
            <tr><td>· generated samples</td><td class="num">${Ct(p.sampleBytes)}</td></tr>
            <tr><td>· imported samples (ADPCM counts half)</td><td class="num">${Ct(p.importBytes)}</td></tr>
            <tr><td>· empty module</td><td class="num">${Ct(p.modBytes)}</td></tr>
          </table>
        </section>
        <section>
          <h3>Per phase — bytes freed by deleting it (raw → shrinkled)</h3>
          <table><tr><th>instrument / phase</th><th class="num">freed</th></tr>${y}</table>
        </section>
      </div>`,e.querySelector("#size-breakdown-close").addEventListener("click",r),e.classList.remove("hidden"),gr(l).then(_=>{if(d!==n)return;const E=e.querySelector("#bd-total");E&&(E.innerHTML=_.ok?`${_.raw} B <span class="size-dim">→ ${_.packed} B shrinkled</span>`:"unavailable")});for(const _ of m.values())for(const E of _)Bd(l,E.instr,E.slot).then(S=>{if(d!==n)return;const N=e.querySelector(`#${g(E)}`);N&&(N.innerHTML=S.ok?`−${Ct(S.bytes)} <span class="size-dim">→ −${Ct(S.packed)}</span>`:"—")})},close:r,isOpen:a}}const wu=250;function yu(t,e,n){const r=t.querySelector("#size-status"),a=bu(t);let o=0,l=null;const d=()=>`chip ${Ct(Mo(e.patch).residentTotal)}`,p=()=>{r.innerHTML=`size <span class="size-spin" aria-label="computing">⟳</span> · ${d()}`,r.title="Assembling the exact .bin size…"},m=(y,_)=>{y.ok?(r.innerHTML=`size <span class="size-raw">${y.size} B</span>${_} · ${d()}`,r.title="Exact .bin size (assembled in-browser); → is the Shrinkler-packed (shrinkled) shipped size. Click for a per-phase breakdown."):(r.innerHTML=`<span class="size-warn">size unavailable</span> · ${d()}`,r.title=`This patch can't be assembled (${y.error??"unsupported op"}) — an instrument is flagged red. Chip-RAM is still exact.`)},u=(y,_)=>{if(!_.ok){m(_,"");return}m(_,' → <span class="size-spin" aria-label="shrinkling">⟳</span>');const E=n?.begin("SHRINKLING");gr(e.patch).then(S=>{E?.(),y===o&&m(_,S.ok?` → <span class="size-packed">${S.packed} B</span> <span class="size-dim">shrinkled</span>`:"")})},g=()=>{const y=++o;l&&(clearTimeout(l),l=null);const _=Wd(e.patch);if(_){u(y,_);return}p(),l=setTimeout(()=>{const E=n?.begin("ASSEMBLING");Vd(e.patch).then(S=>{E?.(),y===o&&u(y,S)})},wu)};return r.addEventListener("click",()=>a.open(e.patch)),e.events.on(()=>g()),g(),{refresh:g}}function _u(t){const e=t.querySelector(".footer-right"),n=e?.querySelector(".status-label"),r=new Map;let a=0;const o=()=>{if(!e)return;if(r.size===0){e.classList.remove("busy"),n&&(n.textContent="READY");return}e.classList.add("busy");let d="";for(const p of r.values())d=p;n&&(n.textContent=d)},l=d=>{const p=a++;r.set(p,d),o();let m=!1;return()=>{m||(m=!0,r.delete(p),o())}};return o(),{begin:l}}const sa="examples/patches/",Au=t=>t.replace(/\.akp$/i,""),Eu=t=>encodeURI(t).replace(/#/g,"%23").replace(/\?/g,"%3F");function ku(t,e){const n=t.querySelector("#load-example-btn"),r=t.querySelector("#example-list");if(!n||!r)return;const a=e.fetchImpl??((...E)=>fetch(...E));let o=null,l=!1;const d=()=>r.classList.remove("hidden"),p=()=>r.classList.add("hidden"),m=()=>!r.classList.contains("hidden"),u=(E,S)=>{r.innerHTML=`<div class="${E}">${S}</div>`},g=E=>{r.innerHTML="";for(const S of E){const N=document.createElement("button");N.className="example-row",N.type="button",N.textContent=Au(S.name),N.title=`Load the AmigaKlang example ${S.name}`,N.addEventListener("click",()=>{_(S,N)}),r.appendChild(N)}},y=async()=>{if(!l){l=!0,u("example-empty","loading…");try{const E=await a(`${sa}index.json`);if(!E.ok)throw new Error(`HTTP ${E.status}`);o=(await E.json()).filter(N=>/\.akp$/i.test(N)).map(N=>({name:N,url:sa+Eu(N)})),g(o)}catch{o=null,u("example-error","Couldn’t load the example list (connection problem?). Click LOAD&nbsp;EXAMPLE to retry.")}finally{l=!1}}},_=async(E,S)=>{if(S.classList.contains("loading"))return;S.classList.add("loading");const N=e.status?.begin("LOADING");try{const $=await a(E.url);if(!$.ok)throw new Error(`HTTP ${$.status}`);const C=new Uint8Array(await $.arrayBuffer());e.onLoad(E.name,C),e.onAfterLoad?.()}catch{S.classList.remove("loading"),S.classList.add("row-error"),S.title="Failed to load — click to retry"}finally{N?.()}};n.addEventListener("click",()=>{if(m()){p();return}d(),o||y()})}class nn extends Error{constructor(e){super(e),this.name="ModuleFormatError"}}const Po=(t,e,n)=>t.length>1083&&[...n].every((r,a)=>t[e+a]===r.charCodeAt(0)),Su=t=>Po(t,1080,"M.K."),xu=t=>Po(t,1080,"M!K!");function Lu(t){let e=0;for(let n=952;n<=1079;n++)t[n]>e&&(e=t[n]);return 1084+(e+1)*1024}const rr=(t,e,n)=>{t[e]=n>>8&255,t[e+1]=n&255};function Do(t,e=1){const n=new Uint8Array(1084+e*1024);for(let r=0;r<31;r++){const a=20+30*r,o=t.instruments[r]?.name??"";for(let l=0;l<22&&l<o.length;l++){const d=o.charCodeAt(l);n[a+l]=d<128?d:63}n[a+25]=64,rr(n,a+28,1)}return n[950]=1,n[951]=127,n[1080]=77,n[1081]=46,n[1082]=75,n[1083]=46,n}function Ru(t,e){for(let n=0;n<31;n++){const r=e.instruments[n],a=Math.max(0,r?.sampleLength??0);if(rr(t,42+30*n,a>>1&65535),r&&Ir(r)){const o=bn(r.sampleLength,r.loopOffset);rr(t,46+30*n,o.off>>1&65535),rr(t,48+30*n,o.len>>1&65535)}}}function br(t,e,n){const r=t??Do(e);if(!Su(r)&&!xu(r))throw new nn("Not an Amiga mod file!!");const a=Lu(r),o=Array.from({length:31},(m,u)=>Math.max(0,e.instruments[u]?.sampleLength??0)),l=o.reduce((m,u)=>m+u,0),d=new Uint8Array(Math.max(r.length,a+l));d.set(r),Ru(d,e);let p=a;for(let m=0;m<31;m++){const u=n[m];for(let g=0;g<o[m];g++)d[p+g]=(u?.[g]??0)&255;p+=o[m]}return d.slice(0,p)}const fn=t=>mo(t).map(e=>e?.bytes??null);function Iu(t){return br(null,t,fn(t))}async function Nu(t,e={}){const n=Wn(t),r=await So(n,e);return r.ok?{ok:!0,asm:n,bytes:r.bytes,size:r.bytes.length}:{ok:!1,asm:n,error:r.error??"assembly failed"}}function Vo(t){const e=new Uint8Array(sn(t));let n=0,r=0;for(let a=0;a<Fe;a++)if(!pn(t,a))for(const o of t.importedSamples[a].data){const l=o&255;e[n++]=l-r&255,r=l}for(let a=0;a<Fe;a++){if(!pn(t,a))continue;const o=Cs(t.importedSamples[a].data);e.set(o,n),n+=o.length}return e}function ln(t,e,n){const r=new Blob([e],{type:n}),a=URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),0)}const wr=16574;function $u(t,e,n,r=-1){const a=r>=0&&r<e,o=e+(e&1),l=a?60:0,d=new Uint8Array(44+o+(a?8+l:0)),p=new DataView(d.buffer),m=(u,g)=>{for(let y=0;y<4;y++)d[u+y]=g.charCodeAt(y)};m(0,"RIFF"),p.setInt32(4,36+o+(a?8+l:0),!0),m(8,"WAVE"),m(12,"fmt "),p.setInt32(16,16,!0),p.setUint16(20,1,!0),p.setUint16(22,1,!0),p.setInt32(24,n,!0),p.setInt32(28,n,!0),p.setUint16(32,1,!0),p.setUint16(34,8,!0),m(36,"data"),p.setInt32(40,e,!0);for(let u=0;u<e;u++)d[44+u]=((t[u]??0)^128)&255;if(a){const u=44+o;m(u,"smpl"),p.setInt32(u+4,l,!0),[0,0,Math.round(1e9/n),60,0,0,0,1,0,0,0,r,e-1,0,0].forEach((y,_)=>p.setInt32(u+8+4*_,y,!0))}return d}function Wo(t,e,n){const r=t.instruments[e],a=Math.max(0,r.sampleLength),o=Ir(r)?bn(r.sampleLength,r.loopOffset).off:-1;return $u(n,a,wr,o)}function Fo(t){return(t??"").replace(/["<>|:*?\\/\u0000-\u001f]/g,"_")}const yr=t=>(t+1).toString(16).toUpperCase().padStart(2,"0");function Cu(t,e,n="AmigaKlang"){const r=[];for(let a=0;a<31;a++){const o=t.instruments[a];!o||!Nr(o)||r.push({name:`${n} ${yr(a)} ${Fo(o.name)}.wav`,bytes:Wo(t,a,e[a]??new Int8Array(0))})}return r}let jn=null;function Tu(t){if(!jn){jn=new Uint32Array(256);for(let n=0;n<256;n++){let r=n;for(let a=0;a<8;a++)r=r&1?3988292384^r>>>1:r>>>1;jn[n]=r>>>0}}let e=4294967295;for(let n=0;n<t.length;n++)e=jn[(e^t[n])&255]^e>>>8;return(e^4294967295)>>>0}const Ou=33;function Ko(t){const e=new TextEncoder,n=t.map(u=>({name:e.encode(u.name),bytes:u.bytes,crc:Tu(u.bytes),offset:0})),r=n.reduce((u,g)=>u+30+g.name.length+g.bytes.length,0),a=n.reduce((u,g)=>u+46+g.name.length,0),o=new Uint8Array(r+a+22),l=new DataView(o.buffer);let d=0;const p=(u,g)=>{l.setUint16(u,20,!0),l.setUint16(u+2,2048,!0),l.setUint16(u+4,0,!0),l.setUint16(u+6,0,!0),l.setUint16(u+8,Ou,!0),l.setUint32(u+10,g.crc,!0),l.setUint32(u+14,g.bytes.length,!0),l.setUint32(u+18,g.bytes.length,!0),l.setUint16(u+22,g.name.length,!0),l.setUint16(u+24,0,!0)};for(const u of n)u.offset=d,l.setUint32(d,67324752,!0),p(d+4,u),o.set(u.name,d+30),o.set(u.bytes,d+30+u.name.length),d+=30+u.name.length+u.bytes.length;const m=d;for(const u of n)l.setUint32(d,33639248,!0),l.setUint16(d+4,20,!0),p(d+6,u),l.setUint32(d+42,u.offset,!0),o.set(u.name,d+46),d+=46+u.name.length;return l.setUint32(d,101010256,!0),l.setUint16(d+8,n.length,!0),l.setUint16(d+10,n.length,!0),l.setUint32(d+12,d-m,!0),l.setUint32(d+16,m,!0),o}const as="010041010161010241010361010441010561010643010763010843010963010a43010b63010c43010d63010e44010f64011044011164011245011365011445011565011645011765011845011965011a45011b65011c47011d67011e47011f67012047012167012247012367012448012568012648012768012849012969012a49012b69012c49012d69012e49012f6901304901316901344a01356a01364b01376b01394c013a6c013b4c013c6c013d4c013e6c01414c01426c01434e01446e01454e01466e01474e01486e014c4f014d6f014e4f014f6f01504f01516f01524f01536f015452015572015652015772015852015972015a53015b73015c53015d73015e53015f73016053016173016254016374016454016574016654016774016855016975016a55016b75016c55016d75016e55016f7501705501717501725501737501745701757701765901777901785901795a017a7a017b5a017c7a017d5a017e7a018062018944019146019266019749019a6c019f4f01a04f01a16f01ab7401ae5401af5501b07501b67a01cd4101ce6101cf4901d06901d14f01d26f01d35501d47501d55501d67501d75501d87501d95501da7501db5501dc7501de4101df6101e44701e56701e64701e76701e84b01e96b01ea4f01eb6f01ec4f01ed6f01f06a02616702b92702ba2202bc2702c45e02c65e02c82702cb6002cd5f02dc7e03006003025e03037e030e2203315f03325f20002020012020022020032020042020052020062020102d20112d20132d20142d201827201927201a2c201c22201d22201e2220222e20262e20322720356020393c203a3e212254ff0121ff0222ff0323ff0424ff0525ff0626ff0727ff0828ff0929ff0a2aff0b2bff0c2cff0d2dff0e2eff0f2fff1030ff1131ff1232ff1333ff1434ff1535ff1636ff1737ff1838ff1939ff1a3aff1b3bff1c3cff1d3dff1e3eff2040ff2141ff2242ff2343ff2444ff2545ff2646ff2747ff2848ff2949ff2a4aff2b4bff2c4cff2d4dff2e4eff2f4fff3050ff3151ff3252ff3353ff3454ff3555ff3656ff3757ff3858ff3959ff3a5aff3b5bff3c5cff3d5dff3e5eff3f5fff4060ff4161ff4262ff4363ff4464ff4565ff4666ff4767ff4868ff4969ff4a6aff4b6bff4c6cff4d6dff4e6eff4f6fff5070ff5171ff5272ff5373ff5474ff5575ff5676ff5777ff5878ff5979ff5a7aff5b7bff5c7cff5d7dff5e7e";let Yn=null;function Mu(t){if(!Yn){Yn=new Map;for(let n=0;n<as.length;n+=6)Yn.set(parseInt(as.slice(n,n+4),16),parseInt(as.slice(n+4,n+6),16))}const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++){const r=t.charCodeAt(n);e[n]=r<=255?r:Yn.get(r)??63}return e}const _r="Extended Module: ",Bo=260,Nn=(t,e)=>{if(e<0||e+2>t.length)throw new RangeError("xm");return t[e]|t[e+1]<<8},Ln=(t,e)=>{if(e<0||e+4>t.length)throw new RangeError("xm");return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},st=(t,e,n)=>{t[e]=n&255,t[e+1]=n>>8&255},Kt=(t,e,n)=>{st(t,e,n),st(t,e+2,n>>16)};function mn(t,e,n,r){const a=Mu(n??"");for(let o=0;o<r;o++)t[e+o]=o<a.length?a[o]:32}function Pu(t,e){return t.length<e+22?"":String.fromCharCode(...t.subarray(e,e+22)).replace(/[ \0]+$/,"")}function os(t){if(t>2147483647)throw new RangeError("xm");return t}function is(t,e,n){if(e<0||n<0||e+n>t.length)throw new RangeError("xm");return t.slice(e,e+n)}function Du(t){if(!t||t.length<80)return!1;for(let e=0;e<_r.length;e++)if(t[e]!==_r.charCodeAt(e))return!1;return Nn(t,58)===Bo}function Vu(t){const e=[];try{let n=60+os(Ln(t,60));const r=Nn(t,70),a=Nn(t,72);for(let l=0;l<r;l++)n=os(n+os(Ln(t,n))+Nn(t,n+7));const o=n;for(let l=0;l<a;l++){const d=Ln(t,n)|0;if(d<29)throw new nn(`XM file: instrument ${l+1} has an unknown header`);const p={header:is(t,n,d),samples:[]},m=Nn(t,n+27),u=m>0?Ln(t,n+29)|0:0;if(m>0&&u<18)throw new nn(`XM file: instrument ${l+1} has an unknown sample header`);n+=d;for(let g=0;g<m;g++,n+=u)p.samples.push({header:is(t,n,u),data:new Uint8Array(0)});for(const g of p.samples){const y=Ln(g.header,0)|0;g.data=is(t,n,y),n+=y}e.push(p)}if(o>t.length||n>t.length)throw new RangeError("xm");return{songEnd:o,instruments:e,tail:n}}catch(n){throw n instanceof nn?n:new nn("XM file is damaged or not supported")}}function Wu(){const t=new Uint8Array(345);return mn(t,0,_r,_r.length),mn(t,17,"",20),t[37]=26,mn(t,38,"AmigaKlang",20),st(t,58,Bo),Kt(t,60,276),st(t,64,1),st(t,66,0),st(t,68,12),st(t,70,1),st(t,72,0),st(t,74,0),st(t,76,6),st(t,78,125),Kt(t,336,9),st(t,341,64),st(t,343,0),t}function Fu(t){const e=new Uint8Array(263);return Kt(e,0,263),mn(e,4,t,22),st(e,27,1),Kt(e,29,40),e}function Ku(t){const e=new Uint8Array(33);return Kt(e,0,33),mn(e,4,t,22),Kt(e,29,40),e}function Bu(t){const e=new Uint8Array(40);return e[12]=64,e[15]=128,mn(e,18,t,22),e}function qu(t,e){const n=new Uint8Array(e*2);let r=0;for(let a=0;a<e;a++){const o=t[a]??0,l=o-r&65535;n[2*a]=l&255,n[2*a+1]=l>>8,r=o}return n}function qo(t,e,n){const r=t??Wu();if(!Du(r))throw new nn("Not an XM file (Extended Module 1.04)!!");const{songEnd:a,instruments:o,tail:l}=Vu(r),d=Ui(e);for(;o.length<d;)o.push({header:Ku(e.instruments[o.length]?.name??""),samples:[]});let p=0;for(let y=0;y<31&&y<o.length;y++){const _=e.instruments[y],E=_?.sampleLength??0;if(!_||E<=2)continue;const S=o[y];if(S.samples.length===0){let O=Pu(S.header,4);O.length===0&&(O=_.name),S.header=Fu(O),S.samples.push({header:Bu(O),data:new Uint8Array(0)})}const N=S.samples[0],$=Ir(_),C=bn(_.sampleLength,_.loopOffset);Kt(N.header,0,E*2),Kt(N.header,4,$?C.off*2:0),Kt(N.header,8,$?C.len*2:0),N.header[14]=N.header[14]&-36|16|($?1:0),N.data=qu(n[y]??new Int16Array(0),E),p++}const m=a+o.reduce((y,_)=>y+_.header.length+_.samples.reduce((E,S)=>E+S.header.length+S.data.length,0),0)+(r.length-l),u=new Uint8Array(m);u.set(r.subarray(0,a));let g=a;for(const y of o){u.set(y.header,g),g+=y.header.length;for(const _ of y.samples)u.set(_.header,g),g+=_.header.length;for(const _ of y.samples)u.set(_.data,g),g+=_.data.length}return u.set(r.subarray(l),g),st(u,72,o.length),{bytes:u,count:p}}function zu(t){return qo(null,t,po(t))}const zo=64,Uu=64,Hu=50,aa=25,Gu=214,Xu=16574,ju=t=>Math.ceil(t*Hu/Xu);function Uo(t){const e=zo*Uu,n=[],r=[];let a=0;for(let o=0;o<31;o++){const l=t.instruments[o];if(!l||!Nr(l))continue;if(r.length){r.push(o);continue}const d=l.sampleLength>>1&65535,p=bn(l.sampleLength,l.loopOffset),m=p.off>>1&65535,u=p.len>>1&65535,g=Ir(l)&&u>1,y=g?(m+u)*2+2*u*2:d*2,_=ju(y);if(a+_+aa>e){r.push(o);continue}n.push({instrument:o,triggerRow:a,cutRow:g?a+_:null}),a+=_+aa}return{events:n,totalRows:a,skipped:r}}function ls(t,e,n,r,a,o,l){const d=1084+(e>>6)*1024+(e&63)*16+n*4;t[d]=r&240|a>>8&15,t[d+1]=a&255,t[d+2]=(r&15)<<4|o&15,t[d+3]=l&255}function Yu(t){const e=Uo(t),n=Math.max(1,Math.ceil(e.totalRows/zo)),r=Do(t,n),a="funklang test";for(let o=0;o<a.length;o++)r[o]=a.charCodeAt(o);r[950]=n;for(let o=0;o<n;o++)r[952+o]=o;ls(r,0,1,0,0,15,1);for(const o of e.events)ls(r,o.triggerRow,0,o.instrument+1,Gu,0,0),o.cutRow!==null&&ls(r,o.cutRow,0,0,0,12,0);return r}function Zu(t){const e=Uo(t);return{bytes:br(Yu(t),t,fn(t)),skipped:e.skipped,played:e.events.length}}const oa="examples/songs/",Ju=t=>encodeURI(t).replace(/#/g,"%23").replace(/\?/g,"%3F"),Zn="application/octet-stream",cs=t=>t.instruments.filter(Nr).length;function Qu(t,e){const n=t.instruments[e],r=!!n&&n.sampleLength>0;return`
        <section class="code-export-samples">
          <h3>Sample files</h3>
          <div class="code-export-row">
            <span>WAV: 8 bit, ${wr} Hz (C-3), loops in the smpl chunk</span>
            <span class="code-export-actions">
              <button id="dl-wav"${r?"":" disabled"} title="The current instrument (${yr(e)}) as a .wav">⬇ .wav (${yr(e)})</button>
              <button id="dl-wav-all" title="Every instrument longer than 2 samples, one .wav each, in a .zip">⬇ all .wav (.zip)</button>
            </span>
          </div>
          <div class="code-export-row">
            <span>ProTracker .mod: 8 bit. An existing module keeps its song; its samples are replaced</span>
            <span class="code-export-actions">
              <label class="code-export-upload" title="Pick a .mod: its sample data is overwritten, its song stays">.mod into existing…<input id="up-mod" type="file" accept=".mod,audio/x-mod,application/octet-stream"></label>
              <select id="ex-song" class="param-enum-select" title="AmigaKlang's example songs (one per example patch)"><option value="" disabled selected>example song…</option></select>
              <button id="dl-ex-song" disabled title="Write this patch's samples into the chosen example song and download it">⬇ into song</button>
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
        </section>`}function ef(t){return typeof t.arrayBuffer=="function"?t.arrayBuffer():new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=()=>n(r.error),r.readAsArrayBuffer(t)})}const tf=t=>t.length===1?`${t[0]+1}`:`${t[0]+1}–${t[t.length-1]+1}`;function nf(t,e,n,r={}){const a=t.querySelector("#export-status"),o=(y,_=!1)=>{a.textContent=y,a.classList.toggle("code-export-error",_)},l=y=>{try{y()}catch(_){_ instanceof nn?o(_.message,!0):o(`export failed: ${_.message}`,!0)}},d=(y,_)=>{t.querySelector(`#${y}`)?.addEventListener("click",()=>l(_))};d("dl-wav",()=>{const y=e.instruments[n],_=fn(e)[n]??new Int8Array(0),E=`${yr(n)} ${Fo(y.name)}.wav`;ln(E,Wo(e,n,_),"audio/wav"),o(`${E}: ${Math.max(0,y.sampleLength)} samples, 8 bit, ${wr} Hz`)}),d("dl-wav-all",()=>{const y=Cu(e,fn(e));ln("AmigaKlang-wav.zip",Ko(y),"application/zip"),o(`${y.length} samples written to AmigaKlang-wav.zip (8 bit, ${wr} Hz = C-3, loops in the smpl chunk)`)}),t.querySelector("#dl-mod")?.addEventListener("click",()=>o(`created exemusic.mod — ${cs(e)} samples, 8 bit`)),d("dl-xm",()=>{const{bytes:y,count:_}=zu(e);ln("exemusic.xm",y,Zn),o(`created exemusic.xm — ${_} samples, 16 bit mono (C-5 = C-3 in ProTracker)`)}),d("dl-test-mod",()=>{const y=Zu(e);ln("funklang-test.mod",y.bytes,Zn),o(`funklang-test.mod — ${y.played} instruments at C-3${y.skipped.length?`; not played (no room in 64 patterns): ${tf(y.skipped)}`:""}`)});const p=(y,_)=>{const E=t.querySelector(`#${y}`);E?.addEventListener("change",()=>{const S=E.files?.[0];S&&(ef(S).then(N=>l(()=>{const $=_(new Uint8Array(N));ln(S.name,$.bytes,Zn),o(`updated ${S.name} — ${$.message}`)}),N=>o(`could not read ${S.name}: ${N.message}`,!0)),E.value="")})},m=r.fetchImpl??((...y)=>fetch(...y)),u=t.querySelector("#ex-song"),g=t.querySelector("#dl-ex-song");u&&g&&(Lt(u),u.addEventListener("change",()=>{g.disabled=!u.value}),m(`${oa}index.json`).then(y=>y.ok?y.json():[]).then(y=>{for(const E of y){const S=document.createElement("option");S.value=E.song,S.textContent=E.song.replace(/\.mod$/i,""),u.appendChild(S)}const _=y.find(E=>E.patch===r.patchFileName);_&&(u.value=_.song),g.disabled=!u.value},()=>{u.disabled=!0}),g.addEventListener("click",()=>{const y=u.value;y&&(o(`loading ${y}…`),m(`${oa}${Ju(y)}`).then(_=>{if(!_.ok)throw new Error(`HTTP ${_.status}`);return _.arrayBuffer()}).then(_=>l(()=>{ln(y,br(new Uint8Array(_),e,fn(e)),Zn),o(`updated ${y} — ${cs(e)} samples, 8 bit`)}),_=>o(`could not load ${y}: ${_.message}`,!0)))})),p("up-mod",y=>({bytes:br(y,e,fn(e)),message:`${cs(e)} samples, 8 bit`})),p("up-xm",y=>{const{bytes:_,count:E}=qo(y,e,po(e));return{bytes:_,message:`${E} samples, 16 bit mono (C-5 = C-3 in ProTracker)`}})}const rf=`/*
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
`,sf=`/*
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
`,af=`/*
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
`,of=`# funklang C export: builds the host renderer (any C99 compiler).
render: main.c synth.c synthnodes.h Iset.h Ilen.h Inst.h
	$(CC) -O2 -o render main.c

clean:
	rm -f render
`,lf=`funklang C export -- AmigaKlang V1.5 instruments as portable C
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
`;class cf extends Error{}const Fn=31,df=16,Ho=t=>t.toString(16).toUpperCase().padStart(2,"0");function Go(t){const e=[];for(let n=0;n<Math.min(df,t.slots.length);n++){const r=t.slots[n];r.fn===0||r.fn===22||e.push({slot:r,j:n})}return e}function uf(t){for(let e=0;e<Fn;e++){const n=t.instruments[e];if(!(!n||n.sampleLength<=0)){for(const{slot:r,j:a}of Go(n))if(r.fn===24)return`Instrument ${Ho(e+1)}, slot ${a+1}: the vocoder is not supported by funklang, so it has no C.`}}return null}function Xo(t){let e=0;for(let n=0;n<Fn;n++)(t.instruments[n]?.sampleLength??0)>0&&(e=n+1);return e}function ff(t){let e='"';for(const n of new TextEncoder().encode(t)){const r=String.fromCharCode(n);r==='"'||r==="\\"||r==="?"?e+=`\\${r}`:n>=32&&n<127?e+=r:e+=`\\${n.toString(8).padStart(3,"0")}`}return`${e}"`}const jo=t=>(t??"").replace(/[\\?\u0000-\u001f\u007f]/g,"_"),mf=t=>`v${t>=0&&t<=4?t:0}`,St=t=>t>=0&&t<=4?`v${t}`:"0",je=(t,e)=>t>0&&t<=4?`v${t}`:String(e),ia=t=>t>=0&&t<Fn?`BaseAdr[${t}], SmpLength[${t}]`:"0, 0",pf={Mul:"bb_mul",Div:"bb_div",Mod:"bb_mod",Add:"bb_add",Sub:"bb_sub",Shl:"bb_shl",Shr:"bb_shr",Lt:"bb_lt",Le:"bb_le",Gt:"bb_gt",Ge:"bb_ge",Eq:"bb_eq",Ne:"bb_ne",And:"bb_and",Xor:"bb_xor",Or:"bb_or",LogAnd:"bb_land",LogOr:"bb_lor"};function Vt(t){switch(t.op){case"Const":return String(t.value);case"T":return"t";case"Neg":return`bb_neg(${Vt(t.a)})`;case"Not":return`bb_not(${Vt(t.a)})`;case"LogNot":return`bb_lnot(${Vt(t.a)})`;case"Cond":return`(${Vt(t.a)} ? ${Vt(t.b)} : ${Vt(t.c)})`;default:return`${pf[t.op]}(${Vt(t.a)}, ${Vt(t.b)})`}}function hf(t,e,n,r,a){const o=mf(r.outVar),l=je(r.gain,r.gainVal),d=p=>`${o} = ${p};`;switch(r.fn){case 1:return d(`vol(${St(r.val1)}, ${l})`);case 2:return d(`osc_saw(${a}, ${je(r.freq,r.freqVal)}, ${l})`);case 3:return d(`osc_tri(${a}, ${je(r.freq,r.freqVal)}, ${l})`);case 4:return d(`osc_sine(${a}, ${je(r.freq,r.freqVal)}, ${l})`);case 5:return d(`osc_pulse(${a}, ${je(r.freq,r.freqVal)}, ${l}, ${je(r.width,r.widthVal)})`);case 6:return d(`osc_noise(smp, ${l})`);case 7:return d(`enva(smp, ${r.val1Value}, 0, ${l})`);case 8:return d(`envd(smp, ${r.val1Value}, ${r.val2Value}, ${l})`);case 9:return d(`add(${St(r.val1)}, ${je(r.val2,r.val2Value)})`);case 10:return d(`mul(${St(r.val1)}, ${je(r.val2,r.val2Value)})`);case 11:return d(`dly_cyc(${a}, ${St(r.val1)}, ${je(r.freq,r.freqVal)}, ${l})`);case 12:return d(`cmb_flt_n(${a}, ${St(r.val1)}, ${je(r.freq,r.freqVal)}, ${je(r.val2,r.val2Value)}, ${l})`);case 13:return d(`reverb(${a}, ${St(r.val1)}, ${je(r.val2,r.val2Value)}, ${l})`);case 14:return d(`ctrl(${St(r.val1)})`);case 15:return d(`sv_flt_n(${a}, ${St(r.val1)}, ${je(r.freq,r.freqVal)}, ${je(r.val2,r.val2Value)}, ${r.gain})`);case 16:return d(`distortion(${St(r.val1)}, ${l})`);case 17:return d(`clone(${a}, ${ia(r.gain)}, ${r.val2Value}, ${je(r.freq,r.freqVal)}, ${r.gainVal}, ${o})`);case 18:return d(`chordgen(smp, ${ia(r.gain)}, ${r.freq}, ${r.width}, ${r.val1}, ${je(r.val2,r.val2Value)})`);case 19:return d(`sh(${a}, ${St(r.val1)}, ${l})`);case 20:return d(r.gain>=0&&r.gain<Fe?`imported_sample(smp, BaseImpAdr[${r.gain}], ImpLength[${r.gain}])`:"imported_sample(smp, 0, 0)");case 21:return d(`onepole_flt(${a}, ${St(r.val1)}, ${je(r.freq,r.freqVal)}, ${r.gain})`);case 23:return d(`adsr(${bo(r,a,n.sampleLength)})`);case 24:throw new cf(`Instrument ${Ho(e+1)}, slot ${a+1}: the vocoder is not supported by funklang, so it has no C.`);case 25:{const p=t.patterns[an(r.gainVal)];if(!p)return`${o} = 0; // samplemixer: no pattern`;const m=to(p,e);return`{ static const int ev[] = { ${m.length===0?"0":m.map(g=>`${g.row}, ${g.track}, ${g.source}, ${g.step}, ${g.volume}`).join(", ")} }; ${o} = samplemixer(${a}, smp, ${Cr(p.speed)}, ${m.length}, ev, BaseAdr, SmpLength); }`}case 26:{const p=Dn(r.formula);if(!p.ok)return`${o} = 0; // bytebeat: the formula does not parse (silent, like V1.5)`;const m=r.gain>0?r.gain<=4?`v${r.gain}`:"0":String(r.gainVal),u=Vt(p.node);return/\bt\b/.test(u)?`{ unsigned t = (unsigned)smp & 0xFFFFu; ${o} = bytebeat(${u}, ${m}); }`:`${o} = bytebeat(${u}, ${m});`}default:return""}}function Yo(t){let e=`// Inst.h (funklang C export, AmigaKlang V1.5): included per sample in synth()
`;for(let n=0;n<Fn;n++){const r=t.instruments[n];if(!(!r||r.sampleLength<=0)){e+=`// ${jo(r.name)}
if (instrument == ${n}) {
`;for(const{slot:a,j:o}of Go(r)){const l=hf(t,n,r,a,o);l&&(e+=`${l}
`)}e+=`}
`}}return e}function gf(t){let e=`// Ilen.h (funklang C export, AmigaKlang V1.5): included at the start of synth()
`;const n=Xo(t);for(let r=0;r<n;r++){const a=t.instruments[r],o=a.slots.some(l=>l.fn===22)?"l":" ";e+=`// ${jo(a.name)}
`,e+=`SmpLength[${r}] = ${Math.max(0,a.sampleLength)};
`,e+=`repeat_offset[${r}] = ${a.loopOffset|0};
`,e+=`repeat_length[${r}] = ${a.loopLength|0};
`,e+=`samplename_flag[${r}] = '${o}';
`,e+=`InstName[${r}] = ${ff(a.name??"")};

`}for(let r=0;r<Fe;r++)e+=`ImpLength[${r}] = ${t.importedSamples[r]?.data.length??0};
`,e+=`ImpAdpcm[${r}] = ${pn(t,r)?1:0};
`;return e}function vf(t){let e=0;for(let r=0;r<Fn;r++)e+=Math.max(0,t.instruments[r]?.sampleLength??0);let n=0;for(let r=0;r<Fe;r++)n+=t.importedSamples[r]?.data.length??0;return`// Iset.h (funklang C export, AmigaKlang V1.5)
#define numinstruments ${Xo(t)}
/* bytes of sample memory synth() fills (all instruments, one after the other) */
#define gen_length ${e}L
/* bytes of Isamp.raw (delta-coded imports, then ADPCM data; V1.5's file) */
#define imp_length ${sn(t)}L
/* bytes of the decoded imports */
#define imp_play_length ${n}L
`}const Ht=t=>new TextEncoder().encode(t);function bf(t){const e=Yo(t),n=[{name:"README.txt",bytes:Ht(lf)},{name:"Makefile",bytes:Ht(of)},{name:"main.c",bytes:Ht(af)},{name:"synth.c",bytes:Ht(sf)},{name:"synthnodes.h",bytes:Ht(rf)},{name:"Iset.h",bytes:Ht(vf(t))},{name:"Ilen.h",bytes:Ht(gf(t))},{name:"Inst.h",bytes:Ht(e)}];return sn(t)>0&&n.push({name:"Isamp.raw",bytes:Vo(t)}),n}function wf(t){return Ko(bf(t))}function Qt(t,e,n){const r=new Blob([e],{type:n}),a=URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),0)}function yf(t,e={}){const n=document.createElement("div");n.id="code-export-overlay",n.className="size-breakdown-overlay hidden",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),t.appendChild(n);const r=()=>n.classList.add("hidden"),a=()=>!n.classList.contains("hidden");return n.addEventListener("click",l=>{l.target===n&&r()}),{open:(l,d=0,p="")=>{const m=dc(l);let u="",g=m.length>0?`Error in instruments:
${m.join(`
`)}`:"";const y=sn(l);if(!g&&y>Ft&&(g=`Sample block too big: ${y} bytes (max ${Ft}). Shorten, ADPCM or clear slots in SAMPLES.`),!g)try{u=Wn(l)}catch(j){g=j.message}const _=sn(l);n.innerHTML=`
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
          ${_>0?`<div class="code-export-row">
            <span>external samples (a2): <strong>${_} bytes</strong> — delta-coded imports, then ADPCM</span>
            <span class="code-export-actions"><button id="dl-isamp" title="The imported-sample data AK_Generate reads through a2 (AmigaKlang V1.5's Isamp.raw)">⬇ Isamp.raw</button></span>
          </div>`:""}
        </section>
        ${Qu(l,d)}
        <section>
          <h3>m68k assembly (AK_Generate)</h3>
          <pre class="code-export-pre" id="code-export-asm"></pre>
        </section>
      </div>`,n.querySelector("#code-export-asm").textContent=g||u,n.querySelector("#code-export-close").addEventListener("click",r);const E=n.querySelector("#dl-asm");g?E.disabled=!0:E.addEventListener("click",()=>Qt("exemusic.asm",u,"text/plain"));const S=(j,he,B,Z)=>{const D=n.querySelector(j);let K="",x=g;if(!x)try{K=Z(l)}catch(T){x=T.message}if(x){D.disabled=!0,D.title=x;return}D.title=B,D.addEventListener("click",()=>Qt(he,K,"text/plain"))};S("#dl-asm16","exemusic16.asm","aklang2asm -unz: 16-bit samples, one routine per instrument (Platon42's UNZ player)",Rd),S("#dl-asm-arm","arcmusic.asm","aklang2asm -arm: ARM code for the Acorn Archimedes (vasm), 8-bit samples",j=>Ld(j));const N=uf(l),$=n.querySelector("#dl-c-zip"),C=n.querySelector("#dl-inst-h");if(N)for(const j of[$,C])j.disabled=!0,j.title=N;else $.addEventListener("click",()=>Qt("exemusic-c.zip",wf(l),"application/zip")),C.addEventListener("click",()=>Qt("Inst.h",Yo(l),"text/plain"));n.querySelector("#dl-mod").addEventListener("click",()=>Qt("exemusic.mod",Iu(l),"application/octet-stream")),nf(n,l,d,{patchFileName:p,fetchImpl:e.fetchImpl});const O=n.querySelector("#dl-isamp");O&&y>Ft?(O.disabled=!0,O.title=g):O?.addEventListener("click",()=>Qt("Isamp.raw",Vo(l),"application/octet-stream")),n.classList.remove("hidden");const V=n.querySelector("#code-export-size"),F=n.querySelector("#dl-bin");if(g){V.textContent=y>Ft?"not available (sample block too big)":"not available (fix the red instruments)";return}Nu(l,{format:"bin"}).then(j=>{a()&&(j.ok?(V.textContent=`${Ct(j.size)} (${j.size} bytes)`,F.disabled=!1,F.addEventListener("click",()=>Qt("exemusic.bin",j.bytes,"application/octet-stream"))):V.textContent=`assembly failed (${j.error??"?"})`)})},close:r,isOpen:a}}const ds=800,Jn=140,Qn=12,_f=24,As=16,Af=120;function Zo(t,e,n){let r=Math.round(t),a=Math.round(e);return r<0&&(a-=r,r=0),a>n&&(r-=a-n,a=n),r<0&&(r=0),{start:r,end:a}}function Ef(t,e,n,r,a,o){const l=t.end-t.start,d=t.start+n*l,p=Math.max(As,e),m=Math.max(As,Math.min(p,Math.round(l*Math.exp(a/o)))),u=d-n*m,g=r*m;return Zo(u-g,u-g+m,e)}function Jo(t,e={}){const n=document.createElement("canvas");n.width=ds,n.height=Jn,n.style.width="100%",n.style.height=`${Jn}px`;const r=document.createElement("div");r.className="wave-viewer-meta",r.textContent="(no sample)",t.innerHTML="",t.appendChild(n),t.appendChild(r);let a=null,o=0,l=0,d=!0,p=null;const m=!!e.trim;let u=null,g=0,y=0;const _=()=>a?.length??0,E=()=>{if(!a||a.length===0){vr(n,null,{width:ds,height:Jn}),r.textContent="(no sample)";return}const x=vr(n,a,{width:ds,height:Jn,start:g,end:y,loopRegion:m?u?{start:u.start,end:u.end}:void 0:d&&l>0?{start:o,end:o+l}:void 0}),T=p??a.length;r.textContent=`len ${T} · view ${g}–${y}`+(x?` · min ${x.min} max ${x.max}`:"")+(!m&&d&&l>0?` · loop ${o}+${l}`:"")+(m&&u?` · trim ${u.start}–${u.end} (${u.end-u.start})`:"")},S=x=>{const T=n.getBoundingClientRect(),M=(x-T.left)/T.width;return g+Math.round(M*(y-g))},N=x=>{const T=n.getBoundingClientRect();return(x-g)/Math.max(1,y-g)*T.width},$=(x,T)=>{if(!u)return null;const M=n.getBoundingClientRect(),te=x-M.left,oe=Math.abs(te-N(u.start)),de=Math.abs(te-N(u.end));return oe>T&&de>T?null:oe<=de?"start":"end"},C=x=>{if(!u)return!1;const T=x-n.getBoundingClientRect().left;return T>N(u.start)&&T<N(u.end)},O=(x,T)=>{const M=$(x,T);return M?M==="start"?"trim-start":"trim-end":C(x)?"trim-move":null},V=(x,T)=>{const M=x.startLoopOfs,te=x.startLoopLen;if(x.kind==="trim-move"){const Ve=te-M,me=Math.max(0,Math.min(_()-Ve,Math.round(M+T))),Le=e.trim.onChange(me,me+Ve,"move");Le&&(u=Le,E());return}const oe=x.kind==="trim-start"?"start":"end",de=oe==="start"?Math.round(M+T):M,Ne=oe==="end"?Math.round(te+T):te,Se=e.trim.onChange(de,Ne,oe);Se&&(u=Se,E())};n.addEventListener("wheel",x=>{if(!a)return;x.preventDefault();const T=S(x.clientX),M=x.deltaY<0?.85:1.18,te=y-g,oe=Math.max(As,Math.min(_(),Math.round(te*M))),de=(T-g)/Math.max(1,te),Ne=T-de*oe,Se=Zo(Ne,Ne+oe,_());g=Se.start,y=Se.end,E()},{passive:!1});let F=null;n.addEventListener("mousemove",x=>{if(!F){if(!a){n.style.cursor="";return}if(m){n.style.cursor=$(x.clientX,Qn)?"ew-resize":C(x.clientX)?"grab":"";return}if(d&&l>0){const T=N(o),M=n.getBoundingClientRect(),te=x.clientX-M.left;n.style.cursor=Math.abs(te-T)<=Qn?"ew-resize":""}else n.style.cursor=""}}),n.addEventListener("mousedown",x=>{if(!a)return;x.preventDefault();const T=m?O(x.clientX,Qn):null;if(T&&u){T==="trim-move"&&(n.style.cursor="grabbing"),F={kind:T,startX:x.clientX,startStart:g,startEnd:y,startLoopOfs:u.start,startLoopLen:u.end};return}if(d&&l>0){const M=N(o),te=n.getBoundingClientRect(),oe=x.clientX-te.left;if(Math.abs(oe-M)<=Qn){F={kind:"loop-start",startX:x.clientX,startStart:g,startEnd:y,startLoopOfs:o,startLoopLen:l};return}}F={kind:"pan",startX:x.clientX,startStart:g,startEnd:y,startLoopOfs:o,startLoopLen:l}});const j=x=>{if(!F||!a)return;const T=n.getBoundingClientRect(),M=F.startEnd-F.startStart,te=(x.clientX-F.startX)/T.width*M;if(F.kind==="trim-start"||F.kind==="trim-end"||F.kind==="trim-move")V(F,te);else if(F.kind==="pan"){let oe=Math.round(F.startStart-te),de=oe+M;oe<0&&(de-=oe,oe=0),de>_()&&(oe-=de-_(),de=_()),oe<0&&(oe=0),g=oe,y=de,E()}else if(F.kind==="loop-start"){const oe=Math.round(F.startLoopOfs+te),de=F.startLoopOfs+F.startLoopLen,Ne=Math.max(0,Math.min(de-2,oe));o=Ne,l=de-Ne,E(),e.onLoopChange&&e.onLoopChange(o,l)}},he=()=>{F?.kind==="loop-start"&&e.onLoopCommit&&e.onLoopCommit(),(F?.kind==="trim-start"||F?.kind==="trim-end"||F?.kind==="trim-move")&&e.trim?.onCommit&&e.trim.onCommit(),F?.kind==="trim-move"&&(n.style.cursor="grab"),F=null};document.addEventListener("mousemove",j),document.addEventListener("mouseup",he);let B=null;const Z=x=>({x:(x[0].clientX+x[1].clientX)/2,y:(x[0].clientY+x[1].clientY)/2});let D=null;n.addEventListener("touchstart",x=>{if(m&&a&&u&&x.touches.length===1){const oe=x.touches[0],de=O(oe.clientX,_f);if(de){x.preventDefault(),D={kind:de,startX:oe.clientX,startStart:g,startEnd:y,startLoopOfs:u.start,startLoopLen:u.end};return}}if(D=null,!a||x.touches.length!==2)return;x.preventDefault();const T=n.getBoundingClientRect(),M=Z(x.touches),te=Math.max(0,Math.min(1,(M.x-T.left)/Math.max(1,T.width)));B={startView:{start:g,end:y},focusFrac:te,startCx:M.x,startCy:M.y}},{passive:!1}),n.addEventListener("touchmove",x=>{if(D&&a&&x.touches.length===1){x.preventDefault();const Ne=n.getBoundingClientRect(),Se=D.startEnd-D.startStart;V(D,(x.touches[0].clientX-D.startX)/Ne.width*Se);return}if(!B||!a||x.touches.length!==2)return;x.preventDefault();const T=n.getBoundingClientRect(),M=Z(x.touches),te=(M.x-B.startCx)/Math.max(1,T.width),oe=M.y-B.startCy,de=Ef(B.startView,_(),B.focusFrac,te,oe,Af);g=de.start,y=de.end,E()},{passive:!1});const K=x=>{x.touches.length<2&&(B=null),x.touches.length===0&&(D&&e.trim?.onCommit&&e.trim.onCommit(),D=null)};return n.addEventListener("touchend",K),n.addEventListener("touchcancel",K),{setSample(x,T){const M=a==null;a=x,T?(o=T.loopOffset,l=T.loopLength,d=T.showLoop!==!1,p=T.instrumentLength??null):p=null,x&&(M||y<=g||y>x.length)&&(g=0,y=x.length),x||(g=0,y=0),E()},setTrim(x){u=x?{start:x.start,end:x.end}:null,E()},destroy(){document.removeEventListener("mousemove",j),document.removeEventListener("mouseup",he),t.innerHTML=""}}}const Qo=[{name:"C-",period:856},{name:"C#",period:808},{name:"D-",period:762},{name:"D#",period:720},{name:"E-",period:678},{name:"F-",period:640},{name:"F#",period:604},{name:"G-",period:570},{name:"G#",period:538},{name:"A-",period:508},{name:"A#",period:480},{name:"B-",period:453}],kf=70937892e-1;function la(t){return Math.trunc(kf/Math.fround(t)*2)}function Sf(){const t=[];for(let e=1;e<=3;e++)for(const n of Qo)t.push(`${n.name}${e}`);return t}const Tn=Sf(),Ps="C-3";function Ar(t){const e=t.slice(0,2),n=t.slice(2),r=parseInt(n,10),a=Qo.find(l=>l.name===e);if(!a||!Number.isFinite(r))return la(856);const o=la(a.period);return r===1?Math.trunc(o/4):r===2?Math.trunc(o/2):o}function ei(t){return Tn.map(e=>`<option value="${e}"${e===t?" selected":""}>${e}</option>`).join("")}function xf(t){const e=document.createElement("select");return e.className="note-select",t.id&&(e.id=t.id),t.title&&(e.title=t.title),e.innerHTML=ei(t.value&&Tn.includes(t.value)?t.value:Ps),e.addEventListener("change",()=>t.onChange(e.value)),Lt(e),e}function Lf(t,e){return Number.isFinite(t)?Math.trunc(t/e):0}function Rf(t,e,n,r,a){const o=t+e*n;return Math.max(r,Math.min(a,o))}function If(t,e){return Number.isFinite(t)?Math.trunc(t/e):0}const Nf=22,$f=48,Cf=8,Tf=[1,10,100];function ti(t,e){const{params:n}=e;if(!n[e.activeIndex])return{close:()=>{},value:()=>0,index:()=>-1};let r=e.activeIndex,a=n[r],o=-1,l=null,d=null;const p=new Map,m=D=>p.has(D)?p.get(D):n[D].value,u=document.createElement("div");u.id="touch-tuner-overlay",u.className="touch-tuner-overlay",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.innerHTML=`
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
    </div>`,t.appendChild(u);const g=D=>u.querySelector(D),y=g("[data-tt-value]"),_=g("[data-tt-phase]"),E=g("[data-tt-slider]"),S=g("[data-tt-rollers]"),N=g("[data-tt-wave-cv]"),$=()=>{e.wave&&vr(N,e.wave(a),{width:N.width,height:N.height})},C=(D,K)=>{const x=Math.max(a.min,Math.min(a.max,D));x!==m(r)&&(p.set(r,x),y.textContent=un(x),d&&(d.textContent=un(x)),e.apply(a,x),!K&&l&&l.setValue(x),$())},O=D=>{const K=n.length;r=(D%K+K)%K,a=n[r];const x=m(r);_.innerHTML="",d=null;for(let T=0;T<K;T++){if(n[T].slotIdx!==a.slotIdx)continue;const M=document.createElement("div");M.className="tt-prow"+(T===r?" active":""),M.dataset.idx=String(T),M.innerHTML=`<span class="tt-prow-name">${n[T].label}</span>
        <span class="tt-prow-val">${un(m(T))}</span>`,_.appendChild(M),T===r&&(d=M.querySelector(".tt-prow-val"))}y.textContent=un(x),E.innerHTML="",l=hn({label:"",value:x,min:a.min,max:a.max,step:a.step,scale:a.scale,onChange:T=>C(T,!0)}),l.el.classList.add("tt-knob"),l.el.addEventListener("pointerup",()=>e.sealUndo()),l.el.addEventListener("pointercancel",()=>e.sealUndo()),E.appendChild(l.el),S.innerHTML="";for(const T of Tf)S.appendChild(Of(T,()=>m(r),M=>C(M,!1),{min:a.min,max:a.max},e.sealUndo));$(),a.slotIdx!==o&&(o=a.slotIdx,e.onActiveChange?.(a.slotIdx))};let V=-1,F=0;_.addEventListener("pointerdown",D=>{V=D.pointerId,F=D.clientY;try{_.setPointerCapture(D.pointerId)}catch{}});const j=D=>{if(D.pointerId!==V)return;V=-1;const K=F-D.clientY,x=If(K,$f);if(x!==0){O(r+x);return}if(Math.abs(K)<=Cf){const M=D.target.closest(".tt-prow")?.dataset.idx;M!=null&&O(parseInt(M,10))}};_.addEventListener("pointerup",j),_.addEventListener("pointercancel",j);let he=!1;const B=()=>{he||(he=!0,document.removeEventListener("keydown",Z,!0),u.remove(),e.onClose?.())},Z=D=>{D.key==="Escape"&&(D.preventDefault(),B())};return document.addEventListener("keydown",Z,!0),u.addEventListener("pointerdown",D=>{D.target===u&&B()}),g("#touch-tuner-close").addEventListener("click",B),O(r),{close:B,value:()=>m(r),index:()=>r}}function Of(t,e,n,r,a){const o=document.createElement("div");o.className="tt-roller",o.dataset.step=String(t),o.innerHTML=`<span class="tt-roller-up">▲</span>
    <span class="tt-roller-mag">±${t}</span>
    <span class="tt-roller-dn">▼</span>`;let l=!1,d=-1,p=0,m=0;o.addEventListener("pointerdown",g=>{l=!0,d=g.pointerId,p=g.clientY,m=e();try{o.setPointerCapture(g.pointerId)}catch{}g.preventDefault(),o.classList.add("active")}),o.addEventListener("pointermove",g=>{if(!l||g.pointerId!==d)return;const y=Lf(p-g.clientY,Nf);n(Rf(m,y,t,r.min,r.max))});const u=g=>{g.pointerId===d&&(l=!1,d=-1,o.classList.remove("active"),a())};return o.addEventListener("pointerup",u),o.addEventListener("pointercancel",u),o}const Tt=$s,sr=2e3,Er=t=>Math.max(Tt,Math.round(t)),Wt=(t,e)=>String.fromCharCode(t[e],t[e+1],t[e+2],t[e+3]),Es=t=>t.length>=12&&Wt(t,0)==="RIFF"&&Wt(t,8)==="WAVE";function Mf(t){if(!Es(t))return null;const e=new DataView(t.buffer,t.byteOffset,t.byteLength);let n=0,r=0,a=0,o=0,l=0,d=null,p=12;for(;t.length-p>=8;){const $=Wt(t,p);let C=e.getUint32(p+4,!0);const O=p+8;C=Math.min(C,t.length-O),$==="fmt "&&C>=16?(n=e.getUint16(O,!0),r=e.getUint16(O+2,!0),a=e.getInt32(O+4,!0),l=e.getUint16(O+12,!0),o=e.getUint16(O+14,!0),n===65534&&C>=40&&(n=e.getUint16(O+24,!0))):$==="data"&&(d=t.subarray(O,O+C)),p=O+C+(C&1)}if(n===0||d===null)return null;const m=n===3;if(n!==1&&!m)return null;const u=m?o===32||o===64:o===8||o===16||o===24||o===32;if(r<1||!u||a<=0)return null;const g=o/8,y=Math.max(l,r*g),_=Math.floor(d.length/y),E=new DataView(d.buffer,d.byteOffset,d.byteLength),S=$=>{if(m)return o===32?E.getFloat32($,!0):E.getFloat64($,!0);switch(o){case 8:return(d[$]-128)/128;case 16:return E.getInt16($,!0)/32768;case 24:return((d[$]<<8|d[$+1]<<16|d[$+2]<<24)>>8)/8388608;default:return E.getInt32($,!0)/2147483648}},N=[];for(let $=0;$<r;$++){const C=new Float64Array(_);for(let O=0;O<_;O++)C[O]=S(O*y+$*g);N.push(C)}return{rate:a,channels:N}}function ca(t){const e=new Float64Array(t.length);for(let n=0;n<t.length;n++)e[n]=(t[n]<<24>>24)/128;return{rate:Tt,channels:[e]}}function Pf(t){if(t.length>=22&&Wt(t,0)==="fLaC")return t[18]<<12|t[19]<<4|t[20]>>4||void 0;if(t.length>=40&&Wt(t,0)==="OggS"){for(let n=0;n+16<Math.min(t.length,512);n++){if(t[n]===1&&Wt(t,n+1)==="vorb"&&t[n+5]===105&&t[n+6]===115){const r=t[n+12]|t[n+13]<<8|t[n+14]<<16|t[n+15]<<24;return r>0?r:void 0}if(Wt(t,n)==="Opus"&&Wt(t,n+4)==="Head")return 48e3}return}let e=0;t.length>=10&&Wt(t,0).startsWith("ID3")&&(e=10+((t[6]&127)<<21|(t[7]&127)<<14|(t[8]&127)<<7|t[9]&127));for(let n=e;n+3<Math.min(t.length,e+4096);n++){if(t[n]!==255||(t[n+1]&224)!==224)continue;const r=t[n+1]>>3&3,a=t[n+1]>>1&3,o=t[n+2]>>2&3;if(r===1||a===0||o===3)continue;const l=[44100,48e3,32e3][o];return r===3?l:r===2?l/2:l/4}}const Df=t=>async e=>{const n=globalThis,r=n.OfflineAudioContext??n.webkitOfflineAudioContext;if(!r)throw new Error("this browser cannot decode audio");const a=t&&t>=3e3&&t<=384e3?t:48e3;return new r(1,1,a).decodeAudioData(e)},Vf=t=>new Error(`Could not decode this file as audio, and it is too big for a RAW sample (${t} bytes, max. ${cr}).`);async function Wf(t,e,n){if(/\.raw$/i.test(t))return ca(e);if(Es(e)){const a=Mf(e);if(a)return a}const r=n??Df(Pf(e));try{const a=e.slice().buffer,o=await r(a),l=[];for(let d=0;d<o.numberOfChannels;d++)l.push(Float64Array.from(o.getChannelData(d)));return{rate:o.sampleRate,channels:l}}catch{if(Es(e))throw new Error(`${t}: this WAV format is not supported (PCM or float, like AmigaKlang V1.5) and the browser could not decode it.`);if(e.length<=cr)return ca(e);throw Vf(e.length)}}function Ff(t,e){const n=t.channels;if(n.length===0)return new Float64Array(0);if(e==="left"||n.length===1)return n[0];if(e==="right")return n[1];const r=n[0].length,a=new Float64Array(r);for(let o=0;o<r;o++){let l=0;for(const d of n)l+=d[o];a[o]=l/n.length}return a}const Kf=16,us=512;function Bf(t,e,n){if(e===n||t.length===0)return Float64Array.from(t);const r=Math.floor(t.length*n/e),a=new Float64Array(r),o=e/n,l=.5*.9*Math.min(1,n/e),d=Kf/(2*l),p=Math.ceil(d*us)+2,m=new Float64Array(p);for(let g=0;g<p;g++){const y=g/us;if(y>=d)break;const _=2*Math.PI*l*y,E=y===0?1:Math.sin(_)/_,S=.42+.5*Math.cos(Math.PI*y/d)+.08*Math.cos(2*Math.PI*y/d);m[g]=E*S}const u=t.length;for(let g=0;g<r;g++){const y=g*o,_=Math.max(0,Math.ceil(y-d)),E=Math.min(u-1,Math.floor(y+d));let S=0,N=0;for(let $=_;$<=E;$++){const C=Math.abs($-y)*us,O=C|0,V=C-O,F=m[O]+(m[O+1]-m[O])*V;S+=t[$]*F,N+=F}a[g]=N!==0?S/N:0}return a}function qf(t){const e=t*128,n=e<0?-Math.floor(-e+.5):Math.floor(e+.5);return n<-128?-128:n>127?127:n}function zf(t,e,n){const r=Bf(Ff(t,e),t.rate,n),a=new Int8Array(r.length);for(let o=0;o<r.length;o++)a[o]=qf(r[o]);return a}function Uf(t,e){let n=Math.min(t,e);return n-=n&1,n<2?null:{start:0,end:n}}function kr(t,e,n,r,a){const o=Math.min(n,r-(r&1));if(o<2)return null;const l=(m,u,g)=>Math.min(g,Math.max(u,Math.round(m)));let d=l(t,0,n),p=l(e,0,n);return a==="start"?(p=Math.max(p,2),d=l(d,Math.max(0,p-o),p-2),p-d&1&&(d+=1)):(d=Math.min(d,n-2),p=l(p,d+2,Math.min(n,d+o)),p-d&1&&(p-=1)),{start:d,end:p}}const Hf=6,ks=new WeakMap,Gf=(t,e)=>`${t}@${e}`;function Ds(t,e,n){let r=ks.get(t);r||(r=new Map,ks.set(t,r));const a=Gf(e,n);let o=r.get(a);if(o)return r.delete(a),r.set(a,o),o;for(o=zf(t,e,n),r.set(a,o);r.size>Hf;)r.delete(r.keys().next().value);return o}function Xf(t,e,n){const r=Math.min(Tt,Er(e.rate)),a=Ds(e,"mix",r),o=Uf(a.length,n);return o?{source:{fileName:t,audio:e,channel:"mix",rate:r},full:a,trim:o}:null}function ni(t){return{source:null,full:t,trim:{start:0,end:t.length}}}const er=t=>t.full.slice(t.trim.start,t.trim.end),da=(t,e)=>({...t,trim:e}),ri=t=>{if(!t.source)throw new Error("no original audio for this slot");return t.source};function jf(t,e,n){const r=ri(t),a=Ds(r.audio,e,r.rate),o=kr(t.trim.start,t.trim.end,a.length,n,"both")??t.trim;return{source:{...r,channel:e},full:a,trim:o}}function Yf(t,e,n){const r=ri(t),a=Math.min(Er(r.audio.rate),Math.max(sr,Math.round(e))),o=Ds(r.audio,r.channel,a),l=t.full.length>0?o.length/t.full.length:1,d=kr(Math.round(t.trim.start*l),Math.round(t.trim.end*l),o.length,n,"both")??{start:0,end:Math.min(o.length,2)};return{source:{...r,rate:a},full:o,trim:d}}function ua(t,e,n){if(n<0||n+e.length>t.length)return!1;for(let r=0;r<e.length;r++)if(t[n+r]!==e[r])return!1;return!0}function fa(t,e,n){if(e.length===0||e.length>t.length)return-1;if(ua(t,e,n))return n;const r=e[0];for(let a=0;a+e.length<=t.length;a++)if(t[a]===r&&ua(t,e,a))return a;return-1}function Zf(t,e){const n=fa(t.full,e,t.trim.start);if(n>=0)return n===t.trim.start&&e.length===t.trim.end-t.trim.start?t:{...t,trim:{start:n,end:n+e.length}};if(!t.source)return null;const r=ks.get(t.source.audio);if(!r)return null;for(const[a,o]of[...r.entries()].reverse()){const l=fa(o,e,0);if(l<0)continue;const[d,p]=a.split("@");return{source:{...t.source,channel:d,rate:Number(p)},full:o,trim:{start:l,end:l+e.length}}}return null}const ma=4;class Jf{slots=Array.from({length:Fe},()=>[]);current(e){return this.slots[e]?.[0]??null}remember(e,n){const r=this.slots[e];r[0]&&r[0].source===n.source&&r[0].full===n.full||r[0]&&r[0].source&&r[0].source.audio===n.source?.audio?r[0]=n:r.unshift(n),r.length=Math.min(r.length,ma)}reconcile(e,n){if(n.length===0)return null;const r=this.slots[e];for(let o=0;o<r.length;o++){const l=Zf(r[o],n);if(l)return r.splice(o,1),r.unshift(l),l}const a=ni(n);return r.unshift(a),r.length=Math.min(r.length,ma),a}swap(e,n){const r=this.slots[e];this.slots[e]=this.slots[n],this.slots[n]=r}clear(e){this.slots[e]=[]}}const Qf=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),fs=t=>{const e=new Int16Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]<<8;return e},ms="load the original audio to change";function em(){return`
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
    </div>`}function tm(t,e){const{model:n}=e,r=()=>e.sealUndo?.(),a=document.createElement("div");a.id="samples-overlay",a.className="size-breakdown-overlay hidden",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.innerHTML=em(),t.appendChild(a);const o=I=>a.querySelector(`#${I}`),l=o("smp-rows"),d=o("smp-list"),p=o("smp-budget"),m=o("smp-over-msg"),u=o("smp-file"),g=o("smp-target"),y=o("smp-source"),_=o("smp-error"),E=a.querySelector(".smp-channel"),S=o("smp-mono"),N=o("smp-rate"),$=o("smp-start"),C=o("smp-end"),O=o("smp-len"),V=o("smp-max"),F=o("smp-name"),j=o("smp-play"),he=o("smp-trim"),B=a.querySelector(".smp-rate-row"),Z=[...a.querySelectorAll('input[name="smp-channel"]')],D=new Jf;let K=null,x=null,T=Ps,M=!1;const te=I=>n.patch.importedSamples[I],oe=()=>{const I=n.patch.importedSamples.findIndex(v=>v.data.length===0);return I<0?0:I},de=()=>K??oe(),Ne=cr-(cr&1),Se=I=>Ne,Ve=I=>{_.textContent=I},me=()=>{const I=n.patch;let v="";for(let X=0;X<Fe;X++){const se=I.importedSamples[X],ke=se.data.length>0;v+=`<tr data-slot="${X}" class="${X===K?"smp-selected":""}">
        <td class="smp-drag" title="Drag to another slot to move (swaps with a full slot)" aria-label="Move slot ${X+1}">${ke?"⠿":""}</td>
        <td>${X+1}</td>
        <td class="smp-name">${ke?Qf(se.name):'<span class="size-dim">(empty)</span>'}</td>
        <td class="num">${ke?se.data.length:""}</td>
        <td><input type="checkbox" class="smp-row-adpcm" aria-label="ADPCM slot ${X+1}"${se.adpcm?" checked":""}${ke?"":" disabled"}></td>
        <td class="num">${ke?Ma(I,X):""}</td>
        <td class="smp-row-actions">${ke?`<button type="button" class="smp-row-play" aria-label="Play slot ${X+1}">▶</button><button type="button" class="smp-row-clear" aria-label="Clear slot ${X+1}" title="Clear this slot">✕</button>`:""}</td>
      </tr>`}l.innerHTML=v;const b=sn(I);p.textContent=`${b} / ${Ft}`,p.classList.toggle("smp-over",b>Ft),m.classList.toggle("hidden",b<=Ft),m.textContent=b>Ft?`Sample block too big: ${b} bytes (max ${Ft}). EXPORT refuses the code until you shorten, ADPCM or clear slots.`:"",g.textContent=String(de()+1)},Le=I=>{const v=l.querySelector(`tr[data-slot="${I}"]`),b=a.querySelector("#smp-list");if(!v||!b)return;const X=b.getBoundingClientRect(),se=b.querySelector("thead")?.getBoundingClientRect().height??0,ke=v.getBoundingClientRect();ke.top<X.top+se?b.scrollTop-=X.top+se-ke.top:ke.bottom>X.bottom&&(b.scrollTop+=ke.bottom-X.bottom)},q=Jo(o("smp-wave"),{trim:{onChange:(I,v,b)=>{if(!x||K===null)return null;const X=kr(I,v,x.full.length,Se(),b==="move"?"both":b);return X&&ot(X),X},onCommit:r}}),le=o("smp-wave").querySelector(".wave-viewer-meta");le&&(le.className="smp-wave-meta");const $e=(I,v,b,X,se,ke,pt,L={})=>{const W=hn({label:v,min:b,max:X,value:se,onChange:ke,onTouchTune:pt,...L});return W.el.addEventListener("pointerup",r),W.el.addEventListener("pointercancel",r),W.el.addEventListener("keydown",U=>{U.key==="Enter"&&queueMicrotask(r)}),W.el.addEventListener("keyup",U=>{U.key.startsWith("Arrow")&&r()}),I.appendChild(W.el),W},ot=I=>{if(x){if(x.source){Ke(da(x,I),"trim");return}x=da(x,I),dt.setValue(I.start),vt.setValue(I.end),Bt(),Pe()}},qe=I=>!!I&&(I.trim.start>0||I.trim.end<I.full.length),Bt=()=>{he.classList.toggle("hidden",!x||!!x.source),he.disabled=!qe(x)},Ot=I=>{!x?.source||K===null||(Ke(Yf(x,I,Se()),"rate"),Oe())},Nt=(I,v)=>{if(!x||K===null)return;const b=v==="start"?I:x.trim.start,X=v==="end"?I:x.trim.end,se=kr(b,X,x.full.length,Se(),v);se&&ot(se),Oe()},gt=I=>{if(!x||K===null)return;const v=(X,se,ke,pt,L,W)=>({slotIdx:0,field:X,label:se,min:ke,max:pt,step:1,scale:W,value:L}),b=I==="rate"?[v("gain","rate Hz",sr,x.source?Er(x.source.audio.rate):Tt,x.source?.rate??Tt,"pow")]:[v("val1","start",0,x.full.length,x.trim.start,"linear"),v("val2","end",0,x.full.length,x.trim.end,"linear")];I==="rate"&&!x.source||ti(t,{title:`SAMPLES · slot ${K+1}`,params:b,activeIndex:0,apply:(X,se)=>X.field==="gain"?Ot(se):Nt(se,X.field==="val1"?"start":"end"),sealUndo:r,wave:()=>fs(te(K).data)})},Mt=$e(N,"rate",sr,Tt,Tt,Ot,()=>gt("rate"),{scale:"pow",defaultValue:Tt}),dt=$e($,"start",0,2,0,I=>Nt(I,"start"),()=>gt("trim")),vt=$e(C,"end",0,2,0,I=>Nt(I,"end"),()=>gt("trim")),ut=xf({id:"smp-note",value:T,title:"The note the preview plays at",onChange:I=>{T=I,Qe(),Pe()}});o("smp-note-host").appendChild(ut);const Qe=()=>{j.textContent="▶ play"},wt=(I,v,b)=>{I.classList.toggle("smp-off",!v),I.title=v?I===N?"The rate the sample is stored at (Hz). 16574 = its original pitch at C-3; lower = fewer bytes":"":b;const X=I.querySelector(".kbar");X&&(X.tabIndex=v?0:-1)},Pe=()=>{if(!x||K===null){O.textContent="",V.textContent="";return}const I=x.trim.end-x.trim.start,v=te(K).adpcm?oo(I):I;O.textContent=`${I} samples · ${v} bytes · ${(I/Ar(T)).toFixed(2)} s at ${T}`,V.textContent=`max ${Se()}`};let $t=null;const Oe=()=>{g.textContent=String(de()+1);const I=!!x&&K!==null,v=x?.source??null,b=x?.full??null;if(b!==$t&&((!b||!$t||b.length!==$t.length)&&q.setSample(null),q.setSample(b&&b.length?fs(b):null),$t=b),q.setTrim(x?x.trim:null),!x)y.textContent=K===null?"pick a slot or load a file":"empty — load a file";else if(v){const se=v.audio.channels;y.textContent=`${v.fileName} · ${v.audio.rate} Hz · ${se.length} ch · ${(se[0].length/v.audio.rate).toFixed(2)} s`,y.title=""}else y.textContent=`stored data · ${x.full.length} samples`,y.title=`No original audio for this slot in this session: ${ms} channel / rate`;const X=v?v.audio.channels.length:0;for(const se of Z)se.checked=se.value===(v?.channel??"mix"),se.disabled=!v||X<2;S.classList.toggle("hidden",!v||X>=2),E.classList.toggle("hidden",!v),B.classList.toggle("hidden",!v),Bt(),E.title=I&&!v?ms:"Which channel of a multi-channel file to import",Mt.setRange(sr,v?Er(v.audio.rate):Tt),Mt.setValue(v?.rate??Tt),wt(N,!!v,I?ms:""),dt.setRange(0,x?.full.length??2),vt.setRange(0,x?.full.length??2),dt.setValue(x?.trim.start??0),vt.setValue(x?.trim.end??0),wt($,I,""),wt(C,I,""),F.disabled=!I,document.activeElement!==F&&(F.value=I?te(K).name:""),j.disabled=!I,Qe(),Pe()},Ye=()=>{x=K===null?null:D.reconcile(K,te(K).data),Oe()},Ke=(I,v)=>{if(K!==null){x=I,D.remember(K,I),M=!0;try{n.editImport(K,{data:er(I)},v)}finally{M=!1}me(),dt.setValue(I.trim.start),vt.setValue(I.trim.end),Pe()}},fe=I=>{K=I,Ve(""),me(),Ye(),yt(I)};d.addEventListener("wheel",I=>{if(I.deltaY===0)return;I.preventDefault();const v=I.deltaY>0?1:-1,b=K===null?v>0?0:Fe-1:(K+v+Fe)%Fe;fe(b),Le(b)},{passive:!1});const ge=(I,v)=>{M=!0;try{n.setImportAdpcm(I,v)}finally{M=!1}me(),I===K&&Oe()},yt=I=>{const v=I===K&&x&&!x.source&&qe(x)?{...te(I),data:er(x)}:te(I),b=lo(v);b&&b.length>0&&e.play(fs(b),Ar(T))};l.addEventListener("click",I=>{const v=I.target,b=v.closest("tr[data-slot]");if(!b||et)return;const X=Number(b.dataset.slot);if(v.closest(".smp-row-clear")){M=!0;try{n.clearImport(X)}finally{M=!1}D.clear(X),me(),X===K&&Ye();return}if(v.closest(".smp-row-play")){yt(X);return}v.closest(".smp-row-adpcm")||X!==K&&fe(X)}),l.addEventListener("change",I=>{const v=I.target;v.classList.contains("smp-row-adpcm")&&ge(Number(v.closest("tr[data-slot]").dataset.slot),v.checked)});const ft=async(I,v)=>{Ve("");const b=de();y.textContent=`decoding ${I}…`;let X;try{X=await Wf(I,v,e.decode)}catch(ke){Oe(),Ve(ke.message);return}if(X.channels.length===0||X.channels[0].length<2){Oe(),Ve(`${I}: no samples.`);return}const se=Xf(I,X,Se());if(!se){Oe(),Ve(`No room in the import budget for slot ${b+1}: clear a slot or switch one to ADPCM.`);return}K=b,x=se,D.remember(b,se),M=!0;try{n.setImport(b,{name:I.replace(/\.[^./\\]*$/,""),data:er(se),adpcm:te(b).adpcm})}finally{M=!1}me(),Le(b),Oe()};u.addEventListener("change",()=>{const I=u.files?.[0];I&&(async()=>{try{await ft(I.name,new Uint8Array(await nm(I)))}catch(v){Ve(`${I.name}: ${v.message}`)}u.value=""})()}),a.addEventListener("change",I=>{const v=I.target;K===null||!x||(v.name==="smp-channel"&&x.source?(Ke(jf(x,v.value,Se()),"channel"),r(),Oe()):v===F&&(r(),F.value=te(K).name))}),F.addEventListener("input",()=>{if(!(K===null||!x)){M=!0;try{n.editImport(K,{name:F.value},"name")}finally{M=!1}me()}}),j.addEventListener("click",()=>{K!==null&&yt(K)}),he.addEventListener("click",()=>{if(!x||x.source||K===null||!qe(x))return;const I=er(x);r(),x=ni(I),D.remember(K,x),M=!0;try{n.editImport(K,{data:I},"trim")}finally{M=!1}r(),me(),Oe()});const mt=4;let pe=null,et=!1;const ze=(I,v)=>{const X=document.elementFromPoint?.(I,v)?.closest?.("#smp-rows tr[data-slot]");return X?Number(X.dataset.slot):null},tt=I=>{for(const v of l.querySelectorAll("tr.smp-drop"))v.classList.remove("smp-drop");I!==null&&pe&&I!==pe.from&&l.querySelector(`tr[data-slot="${I}"]`)?.classList.add("smp-drop")};l.addEventListener("pointerdown",I=>{const v=I.target;if(I.button>0||pe)return;const b=!!v.closest(".smp-drag");if(!b&&(I.pointerType!=="mouse"||v.closest("button, input")))return;const X=v.closest("tr[data-slot]");if(!X)return;const se=Number(X.dataset.slot);te(se).data.length!==0&&(b&&I.preventDefault(),pe={from:se,pointerId:I.pointerId,over:null,active:b,x:I.clientX,y:I.clientY},b&&X.classList.add("smp-dragging"),document.addEventListener("pointermove",_t),document.addEventListener("pointerup",nt),document.addEventListener("pointercancel",At))});const _t=I=>{if(!pe||I.pointerId!==pe.pointerId)return;if(!pe.active){if(Math.hypot(I.clientX-pe.x,I.clientY-pe.y)<mt)return;pe.active=!0,window.getSelection?.()?.removeAllRanges(),l.querySelector(`tr[data-slot="${pe.from}"]`)?.classList.add("smp-dragging")}pe.over=ze(I.clientX,I.clientY),tt(pe.over);const v=d.getBoundingClientRect();I.clientY<v.top+16?d.scrollTop-=8:I.clientY>v.bottom-16&&(d.scrollTop+=8)},Be=()=>{document.removeEventListener("pointermove",_t),document.removeEventListener("pointerup",nt),document.removeEventListener("pointercancel",At),pe=null,tt(null);for(const I of l.querySelectorAll("tr.smp-dragging"))I.classList.remove("smp-dragging")},At=I=>{pe&&I.pointerId===pe.pointerId&&Be()},nt=I=>{if(!pe||I.pointerId!==pe.pointerId)return;if(!pe.active){Be();return}const v=pe.from,b=ze(I.clientX,I.clientY)??pe.over;Be(),!(b===null||b===v)&&(Ze(v,b),et=!0,setTimeout(()=>{et=!1},0))},Ze=(I,v)=>{M=!0;try{n.swapImports(I,v)}finally{M=!1}D.swap(I,v),K===I?K=v:K===v&&(K=I),me(),Ye()},ne=()=>{M||!re()||(me(),pe||Ye())},re=()=>!a.classList.contains("hidden"),qt=I=>I?I.tagName==="TEXTAREA"||I.tagName==="SELECT"||I.isContentEditable?!0:I.tagName==="INPUT"&&["text","number","search",""].includes(I.type):!1,rt=I=>{if(!(!re()||document.getElementById("touch-tuner-overlay"))){if(I.key==="Escape"){I.preventDefault(),I.stopPropagation(),it();return}(I.key===" "||I.code==="Space")&&!qt(document.activeElement)&&!qt(I.target)&&(I.preventDefault(),I.stopPropagation(),K!==null&&yt(K))}};let Et=null;const Pt=()=>{me(),Ye(),a.classList.remove("hidden"),document.addEventListener("keydown",rt,!0),Et??=n.events.on(ne)},it=()=>{a.classList.add("hidden"),document.removeEventListener("keydown",rt,!0),Et?.(),Et=null,pe&&Be()};return o("smp-close").addEventListener("click",it),a.addEventListener("click",I=>{I.target===a&&it()}),{open:Pt,close:it,isOpen:re}}function nm(t){return typeof t.arrayBuffer=="function"?t.arrayBuffer():new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=()=>n(r.error),r.readAsArrayBuffer(t)})}const rm=`# Changelog

All notable changes to **funklang** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **Release process:** bump \`version\` in \`package.json\` and add a dated entry here
> *before* publishing (\`./deploy.sh\`). \`deploy.sh\` refuses to publish if the current
> \`package.json\` version has no matching \`## [x.y.z]\` heading in this file.

## [Unreleased]

## [1.5.1] — 2026-11-30

### Added
- **Keyboard playback like AmigaKlang's:** Z…M and Q…P play the instrument at a
  note (the lower row from C of the new top-bar **OCT** 1–3, the upper row one
  octave higher; "," is C-3 at OCT 2). A loop-generator instrument loops while
  the key is held. The played note becomes NOTE, so Space replays it.
- **AmigaKlang's 15 example songs** ship with funklang: EXPORT → .mod row →
  **example song** + ⬇ into song writes the patch's samples into the chosen song
  (the loaded example patch's own song is preselected), as V1.5's *Export samples
  to amiga mod* does with a song.

### Fixed
- Note playback rates are exactly AmigaKlang V1.5's (\`Paula.Rate\` truncates):
  20 of the 36 notes were 1 Hz high.
- The mouse wheel steps through the bytebeat **examples** list like every other
  select (it skips the "examples…" label).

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
`,sm=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function cn(t){let e=sm(t);return e=e.replace(/`([^`]+)`/g,"<code>$1</code>"),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>'),e=e.replace(/\*([^*]+)\*/g,"<em>$1</em>"),e}function am(t){const e=t.split(`
`),n=e.findIndex(d=>/^## \[/.test(d)),r=n>=0?e.slice(n):e,a=[];let o=!1;const l=()=>{o&&(a.push("</ul>"),o=!1)};for(const d of r){const p=d.replace(/\s+$/,"");if(/^### /.test(p)){l(),a.push(`<h4>${cn(p.slice(4))}</h4>`);continue}if(/^## /.test(p)){l(),a.push(`<h3>${cn(p.slice(3))}</h3>`);continue}if(/^# /.test(p)){l(),a.push(`<h3>${cn(p.slice(2))}</h3>`);continue}if(/^[-*] /.test(p)){o||(a.push("<ul>"),o=!0),a.push(`<li>${cn(p.slice(2))}</li>`);continue}if(o&&/^\s+\S/.test(d)&&a.length){const m=a.length-1;a[m]=a[m].replace(/<\/li>$/,` ${cn(p.trim())}</li>`);continue}if(p.trim()===""){l();continue}l(),a.push(`<p>${cn(p.trim())}</p>`)}return l(),a.join(`
`)}const om="1.5.1";function im(){return`
    <div class="about-inner" role="document">
      <header>
        <h2>ABOUT</h2>
        <button id="about-close" aria-label="Close">✕</button>
      </header>

      <div class="about-head">
        <span class="about-title">FUNKLANG.WEB</span>
        <span class="about-version">v${om}</span>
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
          <li><strong>Example patches and songs</strong> (LOAD EXAMPLE; EXPORT → example song) — AmigaKlang's examples by Virgill, JosSs, Juice, Nah-Kolor (Magnar &amp; Curt Cool), Tecon, Teo, Virgill &amp; Assassin and Virgill &amp; Maze, bundled with permission.</li>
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
        <div class="about-changelog">${am(rm)}</div>
      </section>
    </div>`}function lm(t){const e=document.createElement("div");e.id="about-overlay",e.className="about-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.innerHTML=im(),t.appendChild(e);const n=()=>!e.classList.contains("hidden"),r=()=>e.classList.add("hidden"),a=()=>{e.classList.remove("hidden"),e.scrollTop=0};return e.querySelector("#about-close").addEventListener("click",r),e.addEventListener("click",o=>{o.target===e&&r()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&n()&&r()}),{open:a,close:r,isOpen:n}}async function ar(t){return new Promise(e=>{const n=document.createElement("input");n.type="file",n.accept=t,n.onchange=async()=>{const r=n.files?.[0];if(!r)return e(null);e({name:r.name,bytes:new Uint8Array(await r.arrayBuffer())})},n.click()})}async function cm(t,e){const n=window;if(n.showOpenFilePicker){let a;try{a=(await n.showOpenFilePicker({multiple:!1,types:[{description:e,accept:{"application/octet-stream":[t]}}]}))[0]}catch(o){if(o.name==="AbortError")return null;console.warn("showOpenFilePicker failed, falling back to <input>:",o);const d=await ar(t);return d?{name:d.name,bytes:d.bytes}:null}if(!a)return null;try{const o=await a.getFile(),l=new Uint8Array(await o.arrayBuffer());return{name:o.name,bytes:l,handle:a}}catch(o){console.warn("FSA read failed after a successful pick — opening the <input> fallback so the file still loads. The original error was:",o);const l=await ar(t);return l?{name:l.name,bytes:l.bytes}:null}}const r=await ar(t);return r?{name:r.name,bytes:r.bytes}:null}async function dm(t,e){const n=new ArrayBuffer(e.byteLength);new Uint8Array(n).set(e);const r=await t.createWritable();await r.write(new Uint8Array(n)),await r.close()}async function ps(t,e,n){const r=window,a=new ArrayBuffer(t.byteLength);new Uint8Array(a).set(t);const o=new Uint8Array(a);if(r.showSaveFilePicker)try{const m=await r.showSaveFilePicker({suggestedName:e,types:[{description:n===".aki"?"Klang instrument":"Klang patch",accept:{"application/octet-stream":[n]}}]}),u=await m.createWritable();return await u.write(o),await u.close(),m}catch(m){if(m.name==="AbortError")return}const l=new Blob([o],{type:"application/octet-stream"}),d=URL.createObjectURL(l),p=document.createElement("a");p.href=d,p.download=e,document.body.appendChild(p),p.click(),document.body.removeChild(p),setTimeout(()=>URL.revokeObjectURL(d),1e3)}const si="funklang.autosave.index",dn="funklang.autosave.",um=30,fm=6e4,Tr=()=>{try{return typeof localStorage>"u"?null:localStorage}catch{return null}};function ai(t){const e=t.getItem(si);if(!e)return[];try{const n=JSON.parse(e);return Array.isArray(n)?n.filter(r=>typeof r=="number"):[]}catch{return[]}}function pa(t,e){t.setItem(si,JSON.stringify(e))}function ha(t){let e="";for(let r=0;r<t.length;r+=32768)e+=String.fromCharCode(...t.subarray(r,r+32768));return typeof btoa=="function"?btoa(e):Buffer.from(e,"binary").toString("base64")}function oi(t){const e=typeof atob=="function"?atob(t):Buffer.from(t,"base64").toString("binary"),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);return n}function ii(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function li(t,e=Tr(),n=Date.now){if(!e)return null;const r=dr(t),a=ai(e);if(a.length>0){const l=a[a.length-1],d=e.getItem(dn+l);if(d)try{const p=oi(d);if(ii(p,r))return l}catch{}}const o=n();try{e.setItem(dn+o,ha(r))}catch{if(a.length>0){const l=a.shift();e.removeItem(dn+l),pa(e,a);try{e.setItem(dn+o,ha(r))}catch{return null}}else return null}for(a.push(o);a.length>um;){const l=a.shift();e.removeItem(dn+l)}return pa(e,a),o}function ci(t=Tr()){if(!t)return[];const e=ai(t),n=[];for(const r of e){const a=t.getItem(dn+r);if(a)try{n.push({timestamp:r,bytes:oi(a)})}catch{}}return n.reverse(),n}function di(t){return Ha(t.bytes)}function mm(t,e=Tr(),n=fm){if(!e)return()=>{};let r=null;const a=setInterval(()=>{try{const o=dr(t());if(r&&ii(r,o))return;li(t(),e)!=null&&(r=o)}catch{}},n);return()=>clearInterval(a)}function pm(t=Tr()){return ci(t)[0]??null}function hm(t,e){const n=t.querySelector("#revert-panel"),r=t.querySelector("#revert-list"),a=t.querySelector("#revert-close"),o=t.querySelector("#btn-revert");let l=[];const d=()=>!n.classList.contains("hidden"),p=()=>{n.classList.add("hidden"),n.setAttribute("aria-hidden","true")},m=_=>{const E=l[_];if(E)try{e.onRestore(di(E))}catch(S){console.error("Failed to restore autosave",S)}},u=_=>{const E=Array.from(r.querySelectorAll(".revert-row"));if(!(_<0||_>=E.length)){for(const S of E)S.classList.remove("active");E[_].classList.add("active"),E[_].scrollIntoView({block:"nearest"}),m(_)}},g=_=>{const E=Array.from(r.querySelectorAll(".revert-row"));if(E.length===0)return;const S=Math.max(0,E.findIndex($=>$.classList.contains("active"))),N=Math.max(0,Math.min(E.length-1,S+_));N!==S&&u(N)},y=()=>{li(e.getPatch()),l=ci(),r.innerHTML="",l.forEach((_,E)=>{const S=document.createElement("li");S.className="revert-row",E===0&&S.classList.add("active");const N=new Date(_.timestamp),$=E===0?"CURRENT":`${E} ${E===1?"save":"saves"} ago`;S.innerHTML=`<span class="revert-label">${$}</span><span class="revert-time">${N.toLocaleString()}</span>`,S.addEventListener("click",()=>u(E)),r.appendChild(S)}),n.classList.remove("hidden"),n.setAttribute("aria-hidden","false")};return o.addEventListener("click",y),a.addEventListener("click",p),document.addEventListener("keydown",_=>{if(d()){if(_.key==="Escape"){_.preventDefault(),p();return}_.key==="ArrowDown"?(_.preventDefault(),g(1)):_.key==="ArrowUp"&&(_.preventDefault(),g(-1))}}),n.addEventListener("wheel",_=>{d()&&(_.preventDefault(),g(_.deltaY>0?1:-1))},{passive:!1}),document.addEventListener("mousedown",_=>{if(!d())return;const E=_.target;n.contains(E)||o.contains(E)||p()}),{open:y,close:p,isOpen:d}}const gm=1;function Ss(t){return t.slots.some(e=>at(e.fn))}function ga(t,e){return Ss(t)&&t.loopLength>0?Hd(e.bytes,t.loopOffset,t.loopLength,gm):vn(e.bytes)}function or(t,e,n){const r=t.slots[n];return r&&at(r.fn)&&e.bytes.length>0?vn(e.bytes):e.slotTaps[n]??new Int16Array(0)}function vm(t,e,n){if(n==null)return ga(t,e);const r=t.slots[n];return r&&at(r.fn)?ga(t,e):or(t,e,n)}function bm(t){return{activeIdx:0,selection:{instrIdx:0,slotIdx:null},outputTarget:{instrIdx:0,slotIdx:null},previewNote:t,patchFileName:"",patchFileHandle:void 0}}function wm(t,e){const n=t.instruments[e];if(!n)return[];const r=[];for(let a=0;a<n.slots.length;a++){const o=n.slots[a];if(o.fn===0)continue;const l=Xt(o.fn);if(l)for(const d of l.params){const p=d.type;if(p.kind==="const-int"){const m=o.fn===17&&d.field==="val2Value",u=m?Math.max(2,(t.instruments[o.gain]?.sampleLength??p.max)-2):p.max;r.push({slotIdx:a,field:d.field,label:p.label,min:p.min,max:u,step:m?2:1,scale:p.scale??"linear",value:o[d.field]})}else if(p.kind==="var-or-const"){if((d.selector?o[d.selector]:0)!==0)continue;r.push({slotIdx:a,field:d.field,label:p.label,min:p.min,max:p.max,step:1,scale:p.scale??"linear",value:o[d.field]})}}}return r}function ym(t,e,n){return t.findIndex(r=>r.slotIdx===e&&r.field===n)}const _m={KeyZ:0,KeyS:1,KeyX:2,KeyD:3,KeyC:4,KeyV:5,KeyG:6,KeyB:7,KeyH:8,KeyN:9,KeyJ:10,KeyM:11,Comma:12,KeyL:13,Period:14,Semicolon:15,Slash:16,KeyQ:12,Digit2:13,KeyW:14,Digit3:15,KeyE:16,KeyR:17,Digit5:18,KeyT:19,Digit6:20,KeyY:21,Digit7:22,KeyU:23,KeyI:24,Digit9:25,KeyO:26,Digit0:27,KeyP:28},Am=2;function Em(t,e){const n=_m[t];if(n===void 0)return null;const r=(e-1)*12+n;return r<Tn.length?Tn[r]:null}const va=t=>{const e=t;return!!e&&(e.isContentEditable||e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT")};function km(t,e){let n=null;const r=o=>{if(o.ctrlKey||o.altKey||o.metaKey||o.shiftKey||va(o.target)||va(t.activeElement)||e.blocked())return;const l=Em(o.code,e.octave());l&&(o.preventDefault(),!o.repeat&&(n=o.code,e.onNote(l)))},a=o=>{n!==null&&o.code===n&&(n=null,e.onRelease())};return t.addEventListener("keydown",r),t.addEventListener("keyup",a),()=>{t.removeEventListener("keydown",r),t.removeEventListener("keyup",a)}}const Sm=80,ui="funklang.previewNote",fi="funklang.keyboardOctave";function xm(){try{const t=Number(localStorage.getItem(fi));if(t===1||t===2||t===3)return t}catch{}return Am}function Lm(){try{const t=localStorage.getItem(ui);if(t&&Tn.includes(t))return t}catch{}return Ps}function ba(t){try{localStorage.setItem(ui,t)}catch{}}function Rm(t){for(let e=0;e<t.patch.instruments.length;e++){const n=t.patch.instruments[e],r=n.slots.reduce((a,o)=>a+(o.fn!==0?1:0),0);r>rn&&console.warn(`[funklang] instrument ${e+1} "${n.name}" has ${r} filled slots (editor cap is ${rn}); existing slots remain editable but no new slots can be inserted until some are removed.`)}}function Im(t){const e=new Mi(gs()),n=new Vi(e),r=new ic,a=bm(Lm());let o=zs(e.patch);const l=ei(a.previewNote);let d=xm();const p="1.5.1";t.innerHTML=`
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
          <label class="note-select-wrap" title="Keyboard: Z…M plays this octave, Q…P (and , L . ; /) one octave higher, like AmigaKlang">
            <span class="note-select-label">OCT</span>
            <select id="oct-select" class="note-select">${[1,2,3].map(L=>`<option value="${L}"${L===d?" selected":""}>${L}</option>`).join("")}</select>
          </label>
          </div>
        </div>
        <div class="file-info">
          <span class="file-name" id="file-name">(no patch)</span>
          <button id="btn-play" class="header-play" aria-label="Play" title="Play the selected output (Space)"><span aria-hidden="true">▶</span><span class="play-label">PLAY</span></button>
        </div>
      </header>
      ${pc()}
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-title" title="Instruments. On a narrow screen this collapses to a rail of numbers — drag to roll the selection, tap a number to pick it.">
          <span class="sb-title-full">PATCH · INSTRUMENTS</span>
        </div>
        <ul class="instr-list" id="instr-list"></ul>
      </aside>
      <main id="main-area"></main>
      <footer>
        <span class="footer-version" title="Build version">v${p}</span>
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
  `;const m=t.querySelector("#instr-list"),u=t.querySelector("#sidebar"),g=t.querySelector("#file-name"),y=t.querySelector("#main-area"),_=t.querySelector("#hidden-file-input"),E=t.querySelector("#btn-output-master"),S=()=>{if(!window.matchMedia?.("(max-width: 1000px)")?.matches)return;const L=u.querySelector(".instr-row.active");if(!L)return;const W=L.getBoundingClientRect(),U=u.getBoundingClientRect();u.scrollTop+=W.top-U.top-(U.height-W.height)/2},N=26;let $=-1,C=0,O=0,V=!1;u.addEventListener("pointerdown",L=>{if(L.pointerType==="touch"){$=L.pointerId,C=L.clientY,O=0,V=!1;try{u.setPointerCapture(L.pointerId)}catch{}}}),u.addEventListener("pointermove",L=>{if(L.pointerId!==$)return;Math.abs(L.clientY-C)>6&&(V=!0);const W=Math.round((L.clientY-C)/N),U=W-O;if(U===0)return;const J=U>0?1:-1;for(let we=0;we<Math.abs(U);we++)Le(J,{play:!0});O=W,S()});const F=L=>{L.pointerId===$&&($=-1)};u.addEventListener("pointerup",F),u.addEventListener("pointercancel",F),u.addEventListener("click",L=>{V&&(L.stopPropagation(),L.preventDefault(),V=!1)},!0);let j=null,he=null,B=null,Z=null,D=null;const K=uo(),x=L=>sc(e.patch,L,K),T=()=>{o=zs(e.patch)},M=()=>{const L=e.patch.instruments[a.outputTarget.instrIdx];if(!L){a.outputTarget={instrIdx:a.activeIdx,slotIdx:null};return}if(a.outputTarget.slotIdx!=null){const W=L.slots[a.outputTarget.slotIdx];(!W||W.fn===0)&&(a.outputTarget={instrIdx:a.outputTarget.instrIdx,slotIdx:null})}},te=(L,W,U)=>{const J=wm(e.patch,L),we=ym(J,W,U);if(we<0)return;const ye=e.patch.instruments[L]?.slots[W],We=ye?Xt(ye.fn)?.name??"":"";ti(t,{title:`INSTR ${String(L+1).padStart(2,"0")} · ${We}`,params:J,activeIndex:we,apply:(Ee,Re)=>e.setSlotParam(L,Ee.slotIdx,Ee.field,Re),sealUndo:()=>n.sealCoalesce(),wave:Ee=>{const Re=e.patch.instruments[L];return Re?or(Re,x(L),Ee.slotIdx):new Int16Array(0)},onActiveChange:Ee=>{a.selection={instrIdx:L,slotIdx:Ee},Ne(),Oe()}})},oe=(L,W)=>{if(!W.contains(L))return null;const U=[];let J=L;for(;J&&J!==W;){let we=J.tagName.toLowerCase();for(const ye of Array.from(J.attributes))ye.name.startsWith("data-")&&(we+=`[${ye.name}="${CSS.escape(ye.value)}"]`);if(!we.includes("[")&&J.classList.length>0)for(const ye of Array.from(J.classList))we+=`.${CSS.escape(ye)}`;U.unshift(we),J=J.parentElement}return U.join(" > ")},de=()=>{const L=document.activeElement,W=L?oe(L,y):null,J=Z===a.activeIdx?j?.scrollTop??0:0;if(y.innerHTML="",!e.patch.instruments[a.activeIdx]){j=null,Z=null,B=null;return}const ye=document.createElement("div");y.appendChild(ye),_c(ye,e,a.activeIdx,{onImportAki:()=>{le()},onExportAki:()=>{ot()},onRemove:()=>Ot(a.activeIdx)});const We=document.createElement("div");We.className="wave-viewer",y.appendChild(We),B=Jo(We,{onLoopChange:(Re,on)=>{const kt=e.patch.instruments[a.activeIdx];if(!kt)return;const jt=Lr(kt.sampleLength,Re),zt=xs(kt.sampleLength,jt);jt!==kt.loopOffset&&e.setInstrumentField(a.activeIdx,"loopOffset",jt),zt!==kt.loopLength&&e.setInstrumentField(a.activeIdx,"loopLength",zt)},onLoopCommit:()=>{Pe({kind:"structure",instrIdx:a.activeIdx})}});const Ee=document.createElement("div");if(Ee.className="slot-grid-host",y.appendChild(Ee),j=Ee,Z=a.activeIdx,To(Ee,e,a.activeIdx,{selectedSlot:a.selection.instrIdx===a.activeIdx?a.selection.slotIdx:null,outputSlot:a.outputTarget.slotIdx,outputInstr:a.outputTarget.instrIdx,onSelect:Re=>{a.selection={instrIdx:a.activeIdx,slotIdx:Re},Ne(),Oe()},onSetOutput:(Re,on)=>{a.outputTarget={instrIdx:Re,slotIdx:on},Se(),Ve(),Oe(),ut(),Qe()},onTuneParam:te}),ut(),Ve(),Oe(),W){const Re=y.querySelector(W);Re&&Re.focus()}J>0&&j&&(j.scrollTop=J)},Ne=()=>{if(!j)return;const L=j.querySelectorAll(".slots > .slot-wrap > .slot");for(const W of Array.from(L)){const U=W,J=parseInt(U.dataset.slot??"-1",10),we=a.selection.instrIdx===a.activeIdx&&J===a.selection.slotIdx;U.classList.toggle("selected",we),U.classList.toggle("active",we)}},Se=()=>{if(!j)return;const L=j.querySelectorAll(".slots > .slot-wrap > .slot");for(const W of Array.from(L)){const U=W,J=parseInt(U.dataset.slot??"-1",10),we=a.outputTarget.instrIdx===a.activeIdx&&J===a.outputTarget.slotIdx;U.classList.toggle("output-target",we);const ye=U.querySelector(".col-num");if(ye){const Ee=ye.querySelector(".out-glyph");if(we&&!Ee){const Re=document.createElement("span");Re.className="out-glyph",Re.title="Playback output target",Re.textContent="►",ye.prepend(Re)}else!we&&Ee&&Ee.remove()}const We=U.querySelector("[data-output-btn]");We&&(We.classList.toggle("active",we),We.title=we?"Currently the playback output":"Set as playback output")}},Ve=()=>{const L=a.outputTarget.instrIdx===a.activeIdx&&a.outputTarget.slotIdx==null;E.classList.toggle("active",L),E.classList.toggle("dimmed",!L)},me=(L,W={})=>{const U=e.patch.instruments.length;let J=Math.max(0,Math.min(U-1,L));J!==a.activeIdx&&(a.activeIdx=J,a.selection={instrIdx:J,slotIdx:null},a.outputTarget={instrIdx:J,slotIdx:null},Pe({kind:"select"},{audition:W.play}))},Le=(L,W={})=>{const U=e.patch.instruments,J=U.length;if(J===0)return;const we=L>0?1:-1;let ye=a.activeIdx;for(let We=0;We<J;We++){ye=(ye+we+J)%J;const Ee=U[ye];if(Ee&&Ee.slots.some(Re=>Re.fn!==0)){me(ye,W);return}}};let q=!1;const le=async()=>{if(!q){q=!0;try{const L=await ar(".aki");if(!L)return;const W=il(L.bytes),U=L.name.replace(/\.aki$/i,"");W.name||(W.name=U),e.patch.instruments[a.activeIdx]=W,Pe({kind:"structure",instrIdx:a.activeIdx})}finally{setTimeout(()=>{q=!1},300)}}};let $e=!1;const ot=async()=>{if(!$e){$e=!0;try{const L=e.patch.instruments[a.activeIdx];if(!L)return;const W=ll(L,a.activeIdx),U=(L.name||`instr_${a.activeIdx+1}`).replace(/[^\w.-]+/g,"_");await ps(W,`${U}.aki`,".aki")}finally{setTimeout(()=>{$e=!1},300)}}},qe=()=>{if(a.patchFileName)return!0;for(const L of e.patch.instruments)if(L.slots.some(W=>W.fn!==0))return!0;return!1},Bt=()=>{const L=t.querySelector("#btn-close");L&&(L.disabled=!qe())},Ot=L=>{const W=e.patch.instruments[L];if(!W)return;const U=W.name||`instrument ${String(L+1).padStart(2,"0")}`;confirm(`Remove "${U}" — clears the name, sample length and all slots. Cannot be undone with Ctrl+Z. Continue?`)&&(e.patch.instruments[L]=xr(),Pe({kind:"structure",instrIdx:L}))},Nt=(L,W)=>{const U=J=>Oi(J,L,W);a.activeIdx=U(a.activeIdx),a.selection={instrIdx:U(a.selection.instrIdx),slotIdx:a.selection.slotIdx},a.outputTarget={instrIdx:U(a.outputTarget.instrIdx),slotIdx:a.outputTarget.slotIdx},e.moveInstrument(L,W)},gt=()=>{mc(m,e.patch,a.activeIdx,{onPick:L=>me(L,{play:!0}),onDelete:Ot,onMove:Nt}),S(),Bt()};m.addEventListener("wheel",L=>{L.preventDefault(),Le(L.deltaY>0?1:-1,{play:!0})},{passive:!1});function Mt(L,W){const U=new Array(W.slotTaps.length);for(let J=0;J<W.slotTaps.length;J++)U[J]=or(L,W,J);return U}let dt=null;const vt=L=>{dt&&clearTimeout(dt),dt=setTimeout(()=>{dt=null,ut(),L&&wt()},Sm)},ut=()=>{const L=e.patch.instruments[a.activeIdx];if(L){if(D=x(a.activeIdx),j&&D){ea(j,Mt(L,D));const W=uu(j),U=new Map;for(const{instrIdx:J,host:we}of W){let ye=U.get(J);if(!ye){const We=e.patch.instruments[J];if(!We)continue;ye=Mt(We,x(J)),U.set(J,ye)}ea(we,ye)}}if(B){const W=D?vn(D.bytes):null,U=a.outputTarget.instrIdx===a.activeIdx&&a.outputTarget.slotIdx!=null&&D?or(L,D,a.outputTarget.slotIdx):W,J=Ss(L);B.setSample(U,{loopOffset:L.loopOffset,loopLength:L.loopLength,showLoop:J,instrumentLength:L.sampleLength})}}},Qe=()=>{let L=D,W=e.patch.instruments[a.activeIdx];if(a.outputTarget.instrIdx!==a.activeIdx){if(W=e.patch.instruments[a.outputTarget.instrIdx],!W)return;L=x(a.outputTarget.instrIdx)}if(!L||!W)return;const U=vm(W,L,a.outputTarget.slotIdx);!U||U.length===0||r.play(U,Ar(a.previewNote))},wt=()=>Qe(),Pe=(L,W={})=>{switch(L.kind){case"reset":e.events.emit({instrIdx:-1,kind:"reset"});break;case"structure":e.events.emit({instrIdx:L.instrIdx,kind:"structure"});break;case"select":de(),gt();break}W.audition&&wt()},$t=()=>{D||ut(),Qe()},Oe=()=>{he?.refresh()};E.addEventListener("click",()=>{a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},Se(),Ve(),Oe(),ut(),Qe()});const Ye=_u(t);let Ke=null;r.onStateChange=L=>{L?Ke||(Ke=Ye.begin("PLAYING")):(Ke?.(),Ke=null)},he=yu(t,e,Ye),e.events.on(L=>{if(L.kind==="reset"){T(),M(),de(),gt();return}L.kind==="structure"&&(T(),M(),gt()),L.kind==="meta"&&gt(),L.kind==="meta"&&L.instrIdx<0&&L.coalesceKey?.field==="import.name"&&de(),(L.instrIdx<0||L.instrIdx===a.activeIdx||a.outputTarget.instrIdx===L.instrIdx||cc(o,L.instrIdx).has(a.activeIdx))&&(L.kind==="structure"&&de(),vt(L.instrIdx>=0))}),n.on(()=>{});const fe=hc(t),ge=yf(t);t.querySelector("#btn-export-code")?.addEventListener("click",()=>ge.open(e.patch,a.activeIdx,a.patchFileName));const yt=tm(t,{model:e,play:(L,W)=>r.play(L,W),sealUndo:()=>n.sealCoalesce()});t.querySelector("#btn-samples")?.addEventListener("click",()=>yt.open());const ft=lm(t);t.querySelector("#btn-about")?.addEventListener("click",()=>ft.open());const mt=t.querySelector("header"),pe=t.querySelector(".menu"),et=t.querySelector("#menu-toggle"),ze=t.querySelector(".menu-items"),tt=L=>{pe.classList.toggle("open",L),et.setAttribute("aria-expanded",L?"true":"false")},_t=()=>{pe.classList.remove("collapsed");const L=ze.scrollWidth>ze.clientWidth+1;pe.classList.toggle("collapsed",L),L||tt(!1)};et.addEventListener("click",L=>{L.stopPropagation(),tt(!pe.classList.contains("open"))}),ze.addEventListener("click",L=>{pe.classList.contains("collapsed")&&L.target.closest("button")&&tt(!1)}),document.addEventListener("click",L=>{pe.classList.contains("open")&&!pe.contains(L.target)&&tt(!1)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>_t()).observe(mt),_t();const Be=window;Be.__funklangKeydown&&document.removeEventListener("keydown",Be.__funklangKeydown),Be.__funklangBeforeUnload&&window.removeEventListener("beforeunload",Be.__funklangBeforeUnload);const At=L=>{if(L.defaultPrevented)return;const W=document.activeElement,U=L.target,J=Ee=>!!Ee&&(Ee.isContentEditable||Ee.tagName==="INPUT"||Ee.tagName==="TEXTAREA"||Ee.tagName==="SELECT"),we=J(W)||J(U);if(L.key==="Escape"&&fe.isOpen()){L.preventDefault(),fe.hide();return}if(L.key==="?"&&!we&&!L.ctrlKey&&!L.metaKey){L.preventDefault(),fe.toggle();return}if((L.key===" "||L.code==="Space")&&!we){L.preventDefault(),$t();return}const ye=!t.querySelector("#revert-panel")?.classList.contains("hidden");if(!we&&!ye&&(L.key==="ArrowUp"||L.key==="ArrowDown")){L.preventDefault(),Le(L.key==="ArrowDown"?1:-1,{play:!0});return}if(L.ctrlKey||L.metaKey){if(L.key==="s"||L.key==="S"){L.preventDefault(),L.shiftKey?Pt():Et();return}we||(L.key==="z"||L.key==="Z"?L.shiftKey?(L.preventDefault(),n.redo()):(L.preventDefault(),n.undo()):(L.key==="y"||L.key==="Y")&&(L.preventDefault(),n.redo()))}};Be.__funklangKeydown=At,document.addEventListener("keydown",At);const nt=L=>{(a.patchFileName!==""||e.patch.instruments.some(U=>U.slots.length>0))&&(L.preventDefault(),L.returnValue="")};Be.__funklangBeforeUnload=nt,window.addEventListener("beforeunload",nt);const Ze=(L,W,U)=>{e.patch=Ha(W),Qr(e.patch),a.patchFileName=L,a.patchFileHandle=U,g.textContent=a.patchFileName,a.activeIdx=jr(e.patch),a.selection={instrIdx:a.activeIdx,slotIdx:null},a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},Rm(e),Pe({kind:"reset"})};_.addEventListener("change",async()=>{const L=_.files?.[0];L&&Ze(L.name,new Uint8Array(await L.arrayBuffer()),void 0)}),ku(t,{onLoad:(L,W)=>Ze(L,W,void 0),onAfterLoad:()=>fe.hide(),status:Ye});let ne=!1;t.querySelector("#btn-open").addEventListener("click",async()=>{if(!ne){ne=!0;try{const L=await cm(".akp","Klang patch");if(!L)return;Ze(L.name,L.bytes,L.handle)}finally{setTimeout(()=>{ne=!1},300)}}});const re=t.querySelector("#btn-close");re.addEventListener("click",()=>{if(re.disabled)return;const L=a.patchFileName||"this patch";confirm(`Close ${L}? Unsaved changes will be lost. (Autosaves stay available under REVERT AUTOSAVE.)`)&&(e.patch=gs(),a.patchFileName="",a.patchFileHandle=void 0,g.textContent="(no patch)",a.activeIdx=0,a.selection={instrIdx:0,slotIdx:null},a.outputTarget={instrIdx:0,slotIdx:null},Pe({kind:"reset"}))}),t.querySelector("#btn-play")?.addEventListener("click",()=>Qe()),t.addEventListener("click",L=>{const W=L.target;if(!W)return;const U=W.closest("button");if(U&&U instanceof HTMLElement){queueMicrotask(()=>U.blur());return}W.tagName==="SELECT"&&queueMicrotask(()=>W.blur())});let rt=!1;const Et=async()=>{if(!rt){rt=!0;try{const L=dr(e.patch);if(a.patchFileHandle)try{await dm(a.patchFileHandle,L);return}catch{}const W=a.patchFileName||"patch.akp",U=await ps(L,W,".akp");if(U){a.patchFileHandle=U;try{const J=await U.getFile();a.patchFileName=J.name,g.textContent=a.patchFileName}catch{}}}finally{setTimeout(()=>{rt=!1},300)}}},Pt=async()=>{if(!rt){rt=!0;try{const L=dr(e.patch),W=a.patchFileName||"patch.akp",U=await ps(L,W,".akp");if(U){a.patchFileHandle=U;try{const J=await U.getFile();a.patchFileName=J.name,g.textContent=a.patchFileName}catch{}}}finally{setTimeout(()=>{rt=!1},300)}}};t.querySelector("#btn-save-as").addEventListener("click",()=>{Pt()}),t.querySelector("#btn-save").addEventListener("click",()=>{Et()});const it=t.querySelector("#note-select");it.addEventListener("change",()=>{a.previewNote=it.value,ba(a.previewNote),wt()}),Lt(it);const I=t.querySelector("#oct-select");I.addEventListener("change",()=>{d=Number(I.value);try{localStorage.setItem(fi,String(d))}catch{}}),Lt(I);let v=!1;km(document,{octave:()=>d,blocked:()=>!!t.querySelector(".size-breakdown-overlay:not(.hidden), .help-overlay:not(.hidden), .about-overlay:not(.hidden), .op-picker-overlay, .touch-tuner-overlay")||t.querySelector("#revert-panel")?.classList.contains("hidden")===!1,onNote:L=>{a.previewNote=L,it.value=L,ba(L);const W=e.patch.instruments[a.outputTarget.instrIdx],U=a.outputTarget.instrIdx===a.activeIdx?D:x(a.outputTarget.instrIdx);if(v=!1,W&&U&&a.outputTarget.slotIdx===null&&Ss(W)&&W.loopLength>0){const J=Math.min(U.bytes.length,W.loopOffset+W.loopLength);r.play(vn(U.bytes.subarray(0,J)),Ar(L),{start:W.loopOffset,end:J}),v=!0;return}Qe()},onRelease:()=>{v&&(r.stop(),v=!1)}});const se=pm();if(se&&Ki(e.patch))try{e.patch=di(se),Qr(e.patch),a.activeIdx=jr(e.patch),a.selection={instrIdx:a.activeIdx,slotIdx:null},a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},Pe({kind:"reset"})}catch{}mm(()=>e.patch),hm(t,{getPatch:()=>e.patch,onRestore:L=>{e.patch=L,Qr(e.patch),Bi(e.patch,a.activeIdx)&&(a.activeIdx=jr(e.patch)),a.selection={instrIdx:a.activeIdx,slotIdx:null},a.outputTarget={instrIdx:a.activeIdx,slotIdx:null},Pe({kind:"reset"},{audition:!0})}});const ke=t.querySelector("#display-base");ke.value=gc(),ke.addEventListener("change",()=>{vc(ke.value==="hex"?"hex":"dec")}),Lt(ke),bc(()=>{Pe({kind:"select"})}),Pe({kind:"select"});const pt=Object.create(e);pt.moveInstrument=Nt,window.__funklangModel=pt}Im(document.getElementById("app"));
