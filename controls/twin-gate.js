/**
 * Twin Gate — two ordered native range handles controlling one bounded interval.
 * The original pixel-art gate posts move to the actual lower and upper limits.
 * Independent ES module; inline CSS/SVG; MIT original code.
 */
const clamp=(n,fallback)=>n==null||n===''||!Number.isFinite(Number(n))?fallback:Math.max(0,Math.min(100,Math.round(Number(n)/5)*5));
const normalize=(v)=>{const a=clamp(v?.start,20),b=clamp(v?.end,80);return{start:Math.min(a,b),end:Math.max(a,b)}};
class TwinGate extends HTMLElement{
 static formAssociated=true;static observedAttributes=['start','end','disabled'];
 #internals=this.attachInternals();#start=20;#end=80;#ready=false;#fd=false;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#e5dfc0;font:14px/1.4 system-ui,sans-serif}*{box-sizing:border-box}.shell{padding:12px;border:1px solid #8b8d70;background:#41483a;box-shadow:inset 0 0 0 4px #4d5543,4px 5px #222d30}.top,.read{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.top{color:#c5c9a5;font:750 10px ui-monospace,monospace;letter-spacing:.1em;margin:0 2px 9px}.stage{display:block;width:100%;height:auto;aspect-ratio:2/1;image-rendering:pixelated;border:1px solid #9a9d7c;background:#334b48}.gate{transition:transform .18s steps(4)}.read{padding:10px 0 6px}.read strong{color:#f0d28b;font:750 23px ui-monospace,monospace}.read small{color:#c8cbb0;font:10px ui-monospace,monospace}.ranges{display:grid;gap:6px}.ranges label{font:700 11px ui-monospace,monospace;color:#e1d7b2;display:grid;gap:3px}.ranges input{width:100%;min-width:0;height:25px;margin:0;accent-color:#c4ae79}.ranges label:last-child input{accent-color:#a1c38c}.ranges input:focus-visible,button:focus-visible{outline:2px solid #eed18a;outline-offset:2px}.actions{display:flex;justify-content:space-between;gap:7px;margin-top:8px}.actions button{flex:1 1 auto;min-height:35px;background:#56604b;color:#e7dab0;border:1px solid #929b72;font:700 11px system-ui,sans-serif;cursor:pointer;padding:5px 7px;box-shadow:0 2px #323d38}.actions button:disabled,input:disabled{opacity:.5;cursor:not-allowed}.hint{margin:9px 0 0;color:#c7c8a9;font:10px ui-monospace,monospace}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="shell" part="frame"><div class="top"><span>PV / 10 &nbsp; // &nbsp; TWIN GATE</span><span>INTERVAL</span></div>
 <svg class="stage" viewBox="0 0 160 80" part="scene" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#34554e"/><path d="M0 0H160V17H0Z" fill="#466b60"/>
 <path d="M0 20H18V14H31V21H44V26H58V20H70V15H84V21H95V28H107V22H116V14H130V20H143V25H160V54H0Z" fill="#3b584f"/>
 <path d="M0 36H22V31H42V35H55V42H69V37H87V33H106V38H121V32H139V38H160V62H0Z" fill="#58735b"/>
 <path d="M0 57H160V80H0Z" fill="#4f604f"/><path d="M0 64H160V66H0Z M0 75H160V76H0Z" fill="#8a9270"/>
 <path d="M7 48H153V56H7Z M7 49H153V51H7Z" fill="#343f3e"/><path d="M8 48H152V49H8Z M8 55H152V56H8Z" fill="#c0b78a"/>
 <path d="M10 53H150V54H10Z" fill="#919c76"/><rect class="interval" x="36" y="48" width="84" height="8" fill="#a5bf86"/>
 <g class="gate low"><path d="M8 24H24V28H27V48H24V57H9V48H6V28H8Z" fill="#9f815b"/><path d="M9 25H23V28H9Z M7 29H10V47H7Z" fill="#d0b784"/><path d="M10 30H23V45H10Z" fill="#735c4f"/><path d="M14 32H19V43H14Z M12 36H21V39H12Z" fill="#dfc48a"/><path d="M11 48H22V54H11Z" fill="#725b4d"/><path d="M8 56H25V58H8Z" fill="#d2b47c"/></g>
 <g class="gate high"><path d="M8 24H24V28H27V48H24V57H9V48H6V28H8Z" fill="#6f9368"/><path d="M9 25H23V28H9Z M7 29H10V47H7Z" fill="#b9cc89"/><path d="M10 30H23V45H10Z" fill="#466758"/><path d="M14 32H19V43H14Z M12 36H21V39H12Z" fill="#cedb99"/><path d="M11 48H22V54H11Z" fill="#4c6b55"/><path d="M8 56H25V58H8Z" fill="#bdcb8e"/></g>
 <path d="M4 69H16V71H4Z M24 69H36V71H24Z M44 69H56V71H44Z M64 69H76V71H64Z M84 69H96V71H84Z M104 69H116V71H104Z M124 69H136V71H124Z M144 69H156V71H144Z" fill="#647d63"/>
 </svg><div class="read"><strong><span class="start">20</span>—<span class="end">80</span></strong><small>SPAN / <span class="span">60</span></small></div><div class="ranges"><label>Lower limit <input class="lower" type="range" min="0" max="100" step="5" value="20"></label><label>Upper limit <input class="upper" type="range" min="0" max="100" step="5" value="80"></label></div><div class="actions"><button type="button" class="full">Full interval</button><button type="button" class="center">Restore bounds</button></div><p class="hint" role="status">The interval contains values between 20 and 80.</p></section>`;
 for(const [selector,key] of [['.lower','start'],['.upper','end']]){const input=s.querySelector(selector);input.addEventListener('input',e=>{e.stopPropagation();if(this.#inactive)return;const v=clamp(input.value,key==='start'?this.#start:this.#end);if(key==='start')this.#start=Math.min(v,this.#end);else this.#end=Math.max(v,this.#start);this.#paint();this.#emit('input');});input.addEventListener('change',e=>{e.stopPropagation();if(!this.#inactive)this.#emit('change');});}
 s.querySelector('.full').addEventListener('click',()=>this.#commit({start:0,end:100}));s.querySelector('.center').addEventListener('click',()=>this.#commit(this.#default()));}
 #default(){return normalize({start:this.getAttribute('start'),end:this.getAttribute('end')});}
 connectedCallback(){if(!this.#ready){const v=this.#default();this.#start=v.start;this.#end=v.end;this.#ready=true;}this.#paint();}
 attributeChangedCallback(n){if(n==='start'||n==='end'){const v=this.#default();this.#start=v.start;this.#end=v.end;}this.#paint();}
 get value(){return{start:this.#start,end:this.#end};}set value(v){const n=normalize(v);this.#start=n.start;this.#end=n.end;this.#paint();}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get #inactive(){return this.disabled||this.#fd;}
 formDisabledCallback(v){this.#fd=v;this.#paint();}
 formResetCallback(){this.value=this.#default();}
 formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #commit(v){if(this.#inactive)return;const n=normalize(v);if(n.start===this.#start&&n.end===this.#end)return;this.value=n;this.#emit('input');this.#emit('change');}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:this.value}));}
 #paint(){const s=this.shadowRoot;if(!s)return;const a=this.#start,b=this.#end,x=16+128*a/100,w=128*(b-a)/100;s.querySelector('.low').style.transform='translateX('+128*a/100+'px)';s.querySelector('.high').style.transform='translateX('+128*b/100+'px)';const fill=s.querySelector('.interval');fill.setAttribute('x',String(x));fill.setAttribute('width',String(w));s.querySelector('.start').textContent=a;s.querySelector('.end').textContent=b;s.querySelector('.span').textContent=b-a;const low=s.querySelector('.lower'),high=s.querySelector('.upper');low.max=String(b);low.value=String(a);high.min=String(a);high.value=String(b);low.disabled=this.#inactive;high.disabled=this.#inactive;s.querySelector('.full').disabled=this.#inactive||(a===0&&b===100);const d=this.#default();s.querySelector('.center').disabled=this.#inactive||(a===d.start&&b===d.end);s.querySelector('.hint').textContent='The interval contains values between '+a+' and '+b+'.';this.#internals.setFormValue(JSON.stringify(this.value));}
}
if(!customElements.get('pv-twin-gate'))customElements.define('pv-twin-gate',TwinGate);export{TwinGate};
