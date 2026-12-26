/**
 * Bloom Charge — an original pixel-art, confirmable 0–100 range control.
 * Standalone custom element, no build step, framework, assets, or dependencies.
 * Copyright (c) 2026 Brajesh Kumar, MIT (software only).
 */
const lo=0, hi=100;
const bounded=n=>Number.isFinite(Number(n))?Math.min(hi,Math.max(lo,Math.round(Number(n)/5)*5)):lo;
class BloomCharge extends HTMLElement {
 static formAssociated=true;
 static observedAttributes=['value','disabled','name'];
 #internals=this.attachInternals();
 #committed=0; #draft=0; #formDisabled=false; #motion=0; #ready=false;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  :host{display:block;inline-size:100%;max-inline-size:460px;color:#efe6c9;font:14px/1.4 system-ui,sans-serif;--ink:#101e28;--glow:#f0d977;--accent:#74d8b1;--muted:#a9bcae;--edge:#4b6c65}
  *{box-sizing:border-box}button,input{font:inherit}button{cursor:pointer;color:inherit}button:disabled,input:disabled{cursor:not-allowed;opacity:.55}
  .machine{border:1px solid var(--edge);background:#12262c;box-shadow:inset 0 0 0 4px #192e33,4px 5px 0 #08151c;padding:12px;min-width:0}
  .top,.readout,.actions{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
  .top{font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.12em;color:#acc5ae;padding:0 3px 10px}
  .scene{display:block;width:100%;height:auto;aspect-ratio:2/1;border:1px solid #42605d;background:#0d1c25;image-rendering:pixelated}
  .petal{transform-box:fill-box;transform-origin:center;opacity:.15;transform:scale(.5);transition:opacity .16s steps(3),transform .19s steps(4)}
  .petal.on{opacity:1;transform:scale(1)}.energy{transition:width .16s steps(5)}.sprout{transform-box:fill-box;transform-origin:center;transition:transform .25s steps(4);transform:scaleY(var(--growth,0))}
  .scene.pop .halo{animation:halo .48s steps(5) both}.scene.pop .flower{animation:flower .48s steps(5)}
  @keyframes halo{0%{opacity:.9;transform:scale(.65)}100%{opacity:0;transform:scale(1.5)}}@keyframes flower{20%{transform:translateY(-3px)}60%{transform:translateY(1px)}100%{transform:none}}
  .halo{transform-box:fill-box;transform-origin:center;opacity:0}.readout{padding:12px 2px 6px}
  .readout strong{font:700 28px/1 ui-monospace,monospace;color:var(--glow);font-variant-numeric:tabular-nums}
  .readout small{color:var(--muted);font:600 11px ui-monospace,monospace}
  label{font-size:12px;color:#c7d6c7;display:block}input{inline-size:100%;accent-color:var(--accent);min-height:30px;margin:0}
  .actions{margin-top:7px}.actions button{border:1px solid #516f62;background:#213d3d;padding:8px 12px;min-height:38px;box-shadow:0 3px 0 #091d24}
  .actions button:first-child{background:#dcca73;color:#20312d;border-color:#e7d68a;font-weight:750}.actions button:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px 0 #091d24}
  :focus-visible{outline:3px solid #f3d875;outline-offset:2px}.hint{margin:10px 0 0;font:10px ui-monospace,monospace;color:#afc1ae}
  @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
  </style>
  <section class="machine" part="frame">
   <div class="top"><span>PV / 01 &nbsp; // &nbsp; BLOOM</span><span>ENERGY METER</span></div>
   <svg class="scene" part="scene" viewBox="0 0 160 80" aria-hidden="true" shape-rendering="crispEdges">
    <defs><pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#38514d" stroke-width=".35" opacity=".45"/></pattern></defs>
    <rect width="160" height="80" fill="#14242e"/><rect width="160" height="80" fill="url(#grid)"/>
    <path d="M0 65H160V80H0Z" fill="#223b39"/><path d="M0 65H160M16 70H45M115 70H147" stroke="#55776a" stroke-width="1"/>
    <path d="M48 62H112V65H48Z M54 58H106V62H54Z M61 53H99V58H61Z" fill="#345958"/>
    <path d="M64 52H96V55H64Z M57 59H103V61H57Z" fill="#9cd3ac"/>
    <g class="halo"><path d="M49 22H57V14H103V22H111V53H103V61H57V53H49Z" fill="none" stroke="#e9cf63" stroke-width="2"/></g>
    <g class="flower">
     <path class="sprout" d="M77 39H83V53H77Z M67 43H77V47H67Z M83 40H93V44H83Z" fill="#78d7a2"/>
     <g fill="#738e6c">
      <path class="petal" data-l="10" d="M74 29H86V40H74Z"/><path class="petal" data-l="20" d="M65 24H74V37H65Z"/>
      <path class="petal" data-l="30" d="M86 24H95V37H86Z"/><path class="petal" data-l="40" d="M76 17H84V29H76Z"/>
     </g><g fill="#dfb961">
      <path class="petal" data-l="50" d="M57 18H67V25H57Z M65 12H72V24H65Z"/>
      <path class="petal" data-l="60" d="M93 12H102V24H93Z M102 18H110V25H102Z"/>
      <path class="petal" data-l="70" d="M72 8H88V15H72Z"/>
     </g><g fill="#f1e09a">
      <path class="petal" data-l="80" d="M49 33H54V38H49Z M58 8H63V13H58Z"/>
      <path class="petal" data-l="90" d="M104 8H109V13H104Z M112 33H117V38H112Z"/>
      <path class="petal" data-l="100" d="M78 0H83V5H78Z M45 16H49V20H45Z M116 16H120V20H116Z"/>
     </g><path d="M77 29H83V35H77Z" fill="#f6d87e"/>
    </g>
    <path d="M7 8H45V15H7Z M115 8H153V15H115Z" fill="#36524d"/>
    <path d="M7 8H45V9H7Z M115 8H153V9H115Z" fill="#557268"/>
    <rect x="7" y="9" class="energy" width="0" height="5" fill="#7adeb3"/>
    <rect x="115" y="9" class="charge-fill" width="0" height="5" fill="#e7c569"/>
    <path d="M7 21H11V31H7Z M14 21H18V27H14Z M142 21H146V27H142Z M149 21H153V31H149Z" fill="#547b71"/>
   </svg>
   <div class="readout"><strong part="value"><span class="draft">0</span>%</strong><small>CONFIRMED: <span class="saved">0</span>%</small></div>
   <label for="charge">Set bloom charge</label><input id="charge" part="range" type="range" min="0" max="100" step="5" value="0">
   <div class="actions"><button type="button" part="confirm" class="confirm">Confirm bloom</button><button type="button" class="undo">Restore</button></div>
   <p class="hint" role="status">Set energy, then confirm to bloom.</p>
  </section>`;
  root.querySelector('input').addEventListener('input',e=>{e.stopPropagation();if(this.#inactive)return;this.#draft=bounded(e.target.value);this.#paint();this.dispatchEvent(new CustomEvent('preview',{bubbles:true,composed:true,detail:{value:this.#draft}}));});
  root.querySelector('input').addEventListener('change',e=>e.stopPropagation());
  root.querySelector('.confirm').addEventListener('click',()=>this.commit());
  root.querySelector('.undo').addEventListener('click',()=>{if(this.#inactive)return;this.#draft=this.#committed;this.#paint();this.#setHint('Previous confirmed energy restored.');});
 }
 connectedCallback(){if(!this.#ready){this.#committed=this.#draft=bounded(this.getAttribute('value')??0);this.#ready=true;}this.#paint();}
 attributeChangedCallback(name){if(name==='value'){this.#committed=this.#draft=bounded(this.getAttribute('value')??0);}this.#paint();}
 get #inactive(){return this.disabled||this.#formDisabled;}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get value(){return this.#committed;}set value(v){this.#committed=this.#draft=bounded(v);this.#paint();}
 get draft(){return this.#draft;}
 formDisabledCallback(v){this.#formDisabled=v;this.#paint();}
 formResetCallback(){this.value=bounded(this.getAttribute('value')??0);}
 formStateRestoreCallback(state){this.value=bounded(state);}
 disconnectedCallback(){cancelAnimationFrame(this.#motion);}
 commit(){if(this.#inactive||this.#draft===this.#committed)return false;this.#committed=this.#draft;this.#paint();this.#setHint('Bloom confirmed at '+this.value+' percent.');
 const scene=this.shadowRoot.querySelector('.scene');scene.classList.remove('pop');cancelAnimationFrame(this.#motion);this.#motion=requestAnimationFrame(()=>scene.classList.add('pop'));
 for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));return true;}
 #setHint(s){this.shadowRoot.querySelector('.hint').textContent=s;}
 #paint(){
 const s=this.shadowRoot;if(!s)return;
 const input=s.querySelector('input');input.value=String(this.#draft);input.disabled=this.#inactive;
 s.querySelector('.draft').textContent=this.#draft;s.querySelector('.saved').textContent=this.#committed;
 s.querySelector('.energy').setAttribute('width',String(38*this.#draft/100));s.querySelector('.charge-fill').setAttribute('width',String(38*this.#committed/100));
 s.querySelector('.scene').style.setProperty('--growth',String(.15+.85*this.#draft/100));
 s.querySelectorAll('.petal').forEach(p=>p.classList.toggle('on',Number(p.dataset.l)<=this.#draft));
 s.querySelector('.confirm').disabled=this.#inactive||this.#draft===this.#committed;
 s.querySelector('.undo').disabled=this.#inactive||this.#draft===this.#committed;
 this.#internals.setFormValue(String(this.#committed));
 }
}
if(!customElements.get('pv-bloom-charge'))customElements.define('pv-bloom-charge',BloomCharge);
export {BloomCharge};
