/**
 * Thump Hold — the original manga-inspired sound-effect lettering IS the native
 * hold button. A measured 700 ms press deliberately confirms a local form value.
 * No audio, external assets, dependencies or timers that survive disconnection.
 * Copyright (c) 2026 Brajesh Kumar. MIT original software.
 */
const duration=700;
class ThumpHold extends HTMLElement{
 static formAssociated=true;static observedAttributes=['confirmed','disabled','value'];
 #internals=this.attachInternals();#confirmed=false;#formDisabled=false;#init=false;#start=0;#frame=0;#active=null;#armed=false;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`
 <style>
 :host{display:block;max-width:460px;color:#261f2b;font:14px/1.4 system-ui,sans-serif;--paper:#e8dcb9;--ink:#282334;--mark:#d34d42}
 *{box-sizing:border-box}.panel{padding:12px;border:2px solid #4c3d43;background:#e9ddbd;box-shadow:5px 5px #302a38,inset 0 0 0 3px #ddcda6}.head,.state,.actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.head{font:800 10px ui-monospace,monospace;letter-spacing:.08em;color:#635e51;padding:0 2px 9px}
 .stage{height:auto;aspect-ratio:1.85;border:1px solid #72654f;position:relative;overflow:hidden;background:#dacba8;isolation:isolate}.stage svg{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated;pointer-events:none}.sfx{position:absolute;inset:17% 10% 12%;border:0;background:transparent;padding:0;cursor:pointer;touch-action:none;display:grid;place-content:center;overflow:visible;color:#272138;transform:translateY(calc(var(--p,0)*9px));transition:transform .08s linear}.sfx:focus-visible{outline:3px solid #a72d25;outline-offset:3px}.sfx:disabled{cursor:not-allowed}
 .word{display:flex;align-items:center;justify-content:center;gap:0;line-height:.87;transform:rotate(-7deg) skewX(-7deg) scale(calc(1 - var(--p,0)*.13));transition:transform .08s linear;font:1000 clamp(30px,10vw,65px)/.9 Impact,"Arial Black",system-ui,sans-serif;letter-spacing:-.08em;white-space:nowrap;text-shadow:3px 3px #f6e8b4,-2px -2px #f6e8b4,4px 4px #b64e3d;filter:drop-shadow(3px 3px 0 #4a3948)}
 .word span:nth-child(2n){transform:translateY(calc(var(--p,0)*4px))}.word span:nth-child(2n+1){transform:translateY(calc(var(--p,0)*-4px))}.word span:last-child{color:#b83e32;font-size:1.13em;padding-left:2px}.sub{font:800 9px ui-monospace,monospace;letter-spacing:.12em;margin-top:11px;text-shadow:1px 1px #f8ebc9}.sfx:active .word{text-shadow:2px 2px #f6e8b4,3px 3px #a43d31}.burst{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.65)}.stage[data-done=true] .burst{opacity:1;transform:scale(1)}.stage.done-pop .burst{animation:pop .35s steps(5) both}@keyframes pop{0%{opacity:.8;transform:scale(.5)}60%{opacity:1;transform:scale(1.2)}100%{opacity:1;transform:scale(1)}}
 .meter{height:9px;border:1px solid #7b6453;background:#b9a983;margin-top:9px;box-shadow:inset 0 2px #a08f73}.fill{height:100%;width:calc(var(--p,0)*100%);background:repeating-linear-gradient(90deg,#bc5243 0 7px,#d27057 7px 9px);box-shadow:inset 0 2px #e79b79}.state{padding:9px 0 7px}.state strong{font:800 18px ui-monospace,monospace;color:#352d3c}.state span{font:700 10px ui-monospace,monospace;color:#5f5445}.actions button{font:750 11px system-ui,sans-serif;background:#f0e2bd;color:#493a3f;border:1px solid #877055;box-shadow:0 2px #b6a282;padding:6px 8px;cursor:pointer;flex:1 1 auto;min-height:34px}.actions button:first-child{background:#52434a;color:#f2e6c4;border-color:#5e4548}.actions button:disabled{opacity:.5;cursor:not-allowed}.actions button:focus-visible{outline:2px solid #b64e3d;outline-offset:2px}.status{font:11px ui-monospace,monospace;color:#625447;margin:9px 0 0;min-height:2.8em}
 @media(max-width:390px){.word{font-size:clamp(28px,9.5vw,39px)}}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.sfx,.word,.word span{transform:none!important}.burst{transform:none!important}}
 </style>
 <section class="panel" part="frame"><div class="head"><span>PV / 05 &nbsp; // &nbsp; THUMP</span><span>HOLD TO CONFIRM</span></div>
 <div class="stage" part="scene" data-done="false">
 <svg viewBox="0 0 160 88" aria-hidden="true" shape-rendering="crispEdges">
 <defs><pattern id="inkdots" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h1v1H0Z M2 2h1v1H2Z" fill="#7e685e" opacity=".42"/></pattern></defs>
 <rect width="160" height="88" fill="#e3d3ac"/><path d="M0 0H160V12L135 16L130 26L158 28V88H0V0Z" fill="url(#inkdots)"/>
 <path d="M0 0H19L25 10L36 10L41 15L50 14L62 28L51 32L41 25L29 26L23 17L9 17L0 10Z M160 0H142L137 10L126 10L120 15L111 14L99 28L110 32L120 25L132 26L138 17L151 17L160 10Z" fill="#6d5c60"/>
 <path d="M0 83L23 70L26 59L33 62L24 77L11 88H0Z M160 83L137 70L134 59L127 62L136 77L149 88H160Z" fill="#5e4b52"/>
 <path d="M0 25L28 35L26 39L0 31Z M0 40L24 43L25 46L0 48Z M160 25L132 35L134 39L160 31Z M160 40L136 43L135 46L160 48Z" fill="#b26755"/>
 <path d="M0 0H160V2H0Z M0 86H160V88H0Z" fill="#5d4d50"/><path d="M8 6H23V8H8Z M137 6H152V8H137Z M8 79H23V81H8Z M137 79H152V81H137Z" fill="#e9c97c"/>
 <g class="burst"><path d="M79 3L86 15L96 9L97 22L113 19L109 31L127 35L115 43L132 50L115 57L123 69L105 68L105 82L92 75L87 88L78 77L67 88L64 74L49 81L50 68L32 68L44 56L27 48L44 41L32 31L50 29L45 16L62 20L65 9L74 16Z" fill="#bf5444" stroke="#604951" stroke-width="2"/><path d="M79 22L88 35L101 34L96 43L104 51L92 55L92 67L80 61L69 67L66 55L52 52L63 43L59 33L71 35Z" fill="#f4d195"/></g>
 </svg>
 <button class="sfx" type="button" part="hold" aria-label="Hold Thump for seven tenths of a second to confirm"><span class="word" aria-hidden="true"><span>T</span><span>H</span><span>U</span><span>M</span><span>P</span><span>!</span></span><span class="sub" aria-hidden="true">HOLD THIS LETTERING</span></button>
 </div>
 <div class="meter" role="progressbar" aria-label="Hold progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="fill"></div></div>
 <div class="state"><strong class="read">READY</strong><span>0.7 SECOND CONFIRMATION</span></div>
 <div class="actions"><button type="button" class="alternative">Confirm without holding</button><button type="button" class="clear">Reset</button></div><p class="status" role="status">Hold the expressive lettering. Release early to cancel.</p>
 </section>`;
 const b=s.querySelector('.sfx');
 b.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||this.#inactive||this.#confirmed)return;e.preventDefault();b.focus({preventScroll:true});b.setPointerCapture(e.pointerId);this.#begin({type:'pointer',id:e.pointerId});});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(this.#active?.type==='pointer'&&this.#active.id===e.pointerId)this.#cancel(true);});
 b.addEventListener('keydown',e=>{if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(!e.repeat)this.#begin({type:'key',id:e.key});});
 b.addEventListener('keyup',e=>{if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(this.#active?.type==='key'&&this.#active.id===e.key)this.#cancel(true);});
 b.addEventListener('blur',()=>{if(this.#active)this.#cancel(true);});
 b.addEventListener('contextmenu',e=>e.preventDefault());
 s.querySelector('.alternative').addEventListener('click',()=>{if(this.#inactive||this.#confirmed)return;this.#cancel(false);if(this.#armed)this.#finish();else{this.#armed=true;this.#paint();this.#status('Confirm again to apply.');}});
 s.querySelector('.clear').addEventListener('click',()=>{if(this.#inactive)return;const changed=this.#confirmed;this.#cancel(false);this.#armed=false;this.#confirmed=false;this.#paint();this.#status('Ready. Hold the sound effect to confirm.');if(changed)this.#emit();});
 }
 connectedCallback(){if(!this.#init){this.#confirmed=this.hasAttribute('confirmed');this.#init=true;}this.#paint();}
 disconnectedCallback(){this.#cancel(false);}
 attributeChangedCallback(name){if(name==='confirmed'){this.#cancel(false);this.#armed=false;this.#confirmed=this.hasAttribute('confirmed');}if(name==='disabled'&&this.disabled){this.#cancel(false);this.#armed=false;}this.#paint();}
 get confirmed(){return this.#confirmed;}set confirmed(v){this.#cancel(false);this.#armed=false;this.#confirmed=Boolean(v);this.#paint();}
 get value(){return this.getAttribute('value')||'confirmed';}set value(v){this.setAttribute('value',String(v));}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get #inactive(){return this.disabled||this.#formDisabled;}
 formDisabledCallback(v){this.#formDisabled=v;if(v){this.#cancel(false);this.#armed=false;}this.#paint();}
 formResetCallback(){this.confirmed=this.hasAttribute('confirmed');}
 formStateRestoreCallback(v){this.confirmed=v==='1';}
 #begin(active){if(this.#inactive||this.#confirmed||this.#active)return;this.#armed=false;this.#active=active;this.#start=performance.now();this.#status('Holding…');this.#tick(this.#start);}
 #tick(now){if(!this.#active||this.#inactive||!this.isConnected){this.#cancel(false);return;}const p=Math.min(1,(now-this.#start)/duration);this.#progress(p);if(p>=1){this.#finish();return;}this.#frame=requestAnimationFrame(t=>this.#tick(t));}
 #cancel(tell){const had=Boolean(this.#active);this.#active=null;this.#start=0;cancelAnimationFrame(this.#frame);this.#frame=0;if(this.shadowRoot)this.#progress(this.#confirmed?1:0);if(tell&&had&&!this.#confirmed){this.#paint();this.#status('Released early. Confirmation cancelled.');}}
 #finish(){if(this.#inactive||this.#confirmed)return;this.#cancel(false);this.#confirmed=true;this.#armed=false;this.#paint();this.#status('Confirmed. The form now contains your confirmation.');const st=this.shadowRoot.querySelector('.stage');st.classList.remove('done-pop');void st.getBoundingClientRect();st.classList.add('done-pop');this.#emit();}
 #emit(){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{confirmed:this.confirmed,value:this.confirmed?this.value:null}}));}
 #status(t){if(this.shadowRoot)this.shadowRoot.querySelector('.status').textContent=t;}
 #progress(p){const s=this.shadowRoot;if(!s)return;s.querySelector('.panel').style.setProperty('--p',String(p));s.querySelector('.meter').setAttribute('aria-valuenow',String(Math.round(p*100)));if(this.#active&&!this.#confirmed)s.querySelector('.read').textContent=Math.round(p*100)+'%';}
 #paint(){const s=this.shadowRoot;if(!s)return;this.#progress(this.#confirmed?1:0);s.querySelector('.stage').dataset.done=String(this.#confirmed);s.querySelector('.read').textContent=this.#confirmed?'CONFIRMED':this.#armed?'ARMED':'READY';s.querySelector('.sfx').disabled=this.#inactive||this.#confirmed;s.querySelector('.alternative').disabled=this.#inactive||this.#confirmed;s.querySelector('.alternative').textContent=this.#armed?'Confirm now':'Confirm without holding';s.querySelector('.clear').disabled=this.#inactive;s.querySelector('.sub').textContent=this.#confirmed?'COMMITTED': 'HOLD THIS LETTERING';this.#internals.setFormValue(this.#confirmed?this.value:null,this.#confirmed?'1':'0');}
}
if(!customElements.get('pv-thump-hold'))customElements.define('pv-thump-hold',ThumpHold);export{ThumpHold};
