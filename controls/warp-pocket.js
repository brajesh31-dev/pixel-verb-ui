/** Warp Pocket — one-file pixel-art segmented inventory selector, MIT software. */
const slots=['leaf','spark','orb','shell'];
const norm=v=>slots.includes(v)?v:'leaf';
class WarpPocket extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];
 #internals=this.attachInternals();#value='leaf';#formDisabled=false;#ready=false;
 constructor(){
  super();const s=this.attachShadow({mode:'open'});
  s.innerHTML=`<style>
  :host{display:block;max-width:460px;color:#efe6cb;font:14px/1.45 system-ui,sans-serif;--edge:#586a7d}.chassis{background:#192633;border:1px solid var(--edge);box-shadow:inset 0 0 0 4px #243040,4px 5px 0 #07161d;padding:12px}*{box-sizing:border-box}.top,.state{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}.top{padding:0 2px 10px;color:#c1cce0;font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.12em}svg{width:100%;display:block;aspect-ratio:2/1;height:auto;image-rendering:pixelated;border:1px solid #4c5a72}
  .runner{transition:transform .36s steps(6)}.runner.warp .flash{animation:flash .42s steps(4) both}@keyframes flash{0%{opacity:1;transform:scale(1.6)}75%{opacity:.5}100%{opacity:0;transform:scale(.8)}}.flash{opacity:0;transform-box:fill-box;transform-origin:center}
  .portal{opacity:.4}.portal.active{opacity:1;stroke:#f0cf7a}.state{padding:11px 1px 5px}.state strong{font:750 22px/1.1 ui-monospace,monospace;color:#f0d389;text-transform:uppercase}.state small{font:10px ui-monospace,monospace;color:#aec0d8}
  fieldset{border:0;margin:0;padding:4px 0 0;min-width:0}legend{font-size:11px;color:#b8c7db;margin-bottom:6px}.choices{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.choice{position:relative;min-width:0}.choice input{position:absolute;opacity:0;width:1px;height:1px}.choice span{min-height:40px;display:grid;place-items:center;padding:5px 2px;border:1px solid #5d6e86;background:#26364a;color:#bac9df;font:650 11px ui-monospace,monospace;box-shadow:0 3px 0 #101d2b;cursor:pointer}.choice input:checked+span{background:#cfbc79;border-color:#f6da8e;color:#182533}.choice input:focus-visible+span{outline:3px solid #f6da8e;outline-offset:2px}.choice input:disabled+span{opacity:.55;cursor:not-allowed}.status{font:10px ui-monospace,monospace;color:#b1bed1;margin:10px 0 0}
  @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
  </style><section class="chassis" part="frame"><div class="top"><span>PV / 02 &nbsp; // &nbsp; WARP</span><span>POCKET INDEX</span></div>
  <svg viewBox="0 0 160 80" part="scene" aria-hidden="true" shape-rendering="crispEdges">
  <rect width="160" height="80" fill="#111e32"/><path d="M0 0H160V8H0Z M0 8H160V10H0Z" fill="#263a4d"/>
 <path d="M0 16H160V18H0Z M0 63H160V80H0Z" fill="#29394f"/>
 <path d="M0 19H160V22H0Z M0 59H160V63H0Z" fill="#3c5062"/>
 <path d="M0 22H10V58H0Z M37 22H43V58H37Z M77 22H83V58H77Z M117 22H123V58H117Z M150 22H160V58H150Z" fill="#263649"/>
 <path d="M2 22H5V57H2Z M38 24H40V56H38Z M78 24H80V56H78Z M118 24H120V56H118Z M155 22H158V57H155Z" fill="#587181"/>
 <path d="M4 6H20V9H4Z M40 6H56V9H40Z M80 6H96V9H80Z M120 6H136V9H120Z" fill="#8c9c74"/>
 <path d="M0 70H160V72H0Z" fill="#111f2f"/><g fill="#6b8491"><path d="M4 66H14V68H4Z M24 66H34V68H24Z M44 66H54V68H44Z M64 66H74V68H64Z M84 66H94V68H84Z M104 66H114V68H104Z M124 66H134V68H124Z M144 66H154V68H144Z"/></g><path d="M0 65H160M0 74H160" stroke="#536883" stroke-width="1"/>
  <path d="M0 20H160 M0 40H160" stroke="#3b4b62" stroke-width=".5" stroke-dasharray="2 5"/>
  ${[20,60,100,140].map((x,i)=>`<g data-slot="${slots[i]}" class="portal" stroke="#7393a2"><path d="M${x-15} 26H${x+15}V30H${x+19}V62H${x-19}V30H${x-15}Z" fill="#223c50" stroke-width="1"/><path d="M${x-16} 58H${x+16}V61H${x-16}Z" fill="#7597ac" stroke="none"/></g>`).join('')}
  <g fill="#89c895"><path d="M13 46H17V38H21V44H25V34H30V43H26V49H17V53H13Z"/></g>
  <g fill="#edc271"><path d="M57 34H62V43H70V47H62V55H57V47H49V43H57Z"/><path d="M58 43H62V47H58Z" fill="#fff0b0"/></g>
  <g><path d="M95 37H106V41H110V51H106V55H95V51H91V41H95Z" fill="#82c9cc"/><path d="M95 41H99V45H95Z" fill="#d1ffdf"/></g>
  <g><path d="M135 38H145V43H150V54H130V43H135Z" fill="#dd9c9c"/><path d="M135 47H145V49H135Z" fill="#895e87"/></g>
  <g class="runner"><path class="flash" d="M10 6H30V10H34V22H30V27H10V22H6V10H10Z" fill="none" stroke="#e6da9d" stroke-width="2"/><path d="M15 7H25V9H27V12H29V18H27V21H25V24H15V21H13V18H11V12H13V9H15Z" fill="#b9a66e"/>
 <path d="M15 8H25V10H27V14H25V17H15V14H13V10H15Z" fill="#ebd88f"/>
 <path d="M16 11H18V14H16Z M22 11H24V14H22Z" fill="#223648"/>
 <path d="M18 15H22V17H18Z" fill="#8a6b56"/>
 <path d="M15 17H25V22H23V25H17V22H15Z" fill="#759ba2"/><path d="M16 18H18V22H16Z M22 18H24V22H22Z" fill="#b9d5c4"/>
 <path d="M14 22H17V25H14Z M23 22H26V25H23Z" fill="#5f7e87"/>
 <path d="M17 26H20V28H17Z M21 26H24V28H21Z" fill="#d1d1a0"/>
 <path d="M12 13H14V16H12Z M26 13H28V16H26Z" fill="#b27f6b"/></g>
  </svg><div class="state"><strong class="selected">LEAF</strong><small>SELECTED POCKET / <span class="number">01</span></small></div>
  <fieldset><legend>Choose an inventory pocket</legend><div class="choices">${slots.map((v,i)=>`<label class="choice"><input type="radio" name="pocket" value="${v}"><span>${v.toUpperCase()}</span></label>`).join('')}</div></fieldset>
  <p class="status" role="status">Leaf pocket selected.</p></section>`;
  s.addEventListener('change',e=>{if(e.target.matches('input[type=radio]')){e.stopPropagation();this.#select(e.target.value,true);}});
  s.addEventListener('input',e=>{if(e.target.matches('input[type=radio]'))e.stopPropagation();});
 }
 connectedCallback(){if(!this.#ready){this.#value=norm(this.getAttribute('value'));this.#ready=true;}this.#paint();}
 attributeChangedCallback(n){if(n==='value')this.#value=norm(this.getAttribute('value'));this.#paint();}
 get value(){return this.#value;}set value(v){this.#select(v,false);}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 formDisabledCallback(v){this.#formDisabled=v;this.#paint();}
 formResetCallback(){this.value=norm(this.getAttribute('value'));}
 formStateRestoreCallback(v){this.value=norm(v);}
 #select(v,user){if(user&&(this.disabled||this.#formDisabled))return;const next=norm(v),changed=next!==this.#value;this.#value=next;this.#paint();
 if(user&&changed){const r=this.shadowRoot.querySelector('.runner');r.classList.remove('warp');void r.getBoundingClientRect();r.classList.add('warp');for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}}
 #paint(){const s=this.shadowRoot;if(!s)return;const i=slots.indexOf(this.#value);s.querySelector('.runner').style.transform='translateX('+(i*40)+'px)';s.querySelector('.selected').textContent=this.value;s.querySelector('.number').textContent=String(i+1).padStart(2,'0');s.querySelector('.status').textContent=this.value[0].toUpperCase()+this.value.slice(1)+' pocket selected.';s.querySelectorAll('.portal').forEach(p=>p.classList.toggle('active',p.dataset.slot===this.value));s.querySelectorAll('input').forEach(r=>{r.checked=r.value===this.value;r.disabled=this.disabled||this.#formDisabled;});this.#internals.setFormValue(this.value);}
}
if(!customElements.get('pv-warp-pocket'))customElements.define('pv-warp-pocket',WarpPocket);export{WarpPocket};
