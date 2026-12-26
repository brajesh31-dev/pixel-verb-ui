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
    <rect width="160" height="80" fill="#14242e"/><path d="M0 0H160V28H0Z" fill="#213d40"/><rect width="160" height="80" fill="url(#grid)"/>
    <!-- Hand-authored terraced glasshouse and side collections. -->
    <path d="M0 34H25V31H34V37H41V51H49V63H0Z M160 34H135V31H126V37H119V51H111V63H160Z" fill="#203e3b"/>
    <path d="M0 47H22V41H29V44H38V54H42V63H0Z M160 47H138V41H131V44H122V54H118V63H160Z" fill="#385747"/>
    <path d="M0 54H18V51H29V55H35V63H0Z M160 54H142V51H131V55H125V63H160Z" fill="#466c50"/>
    <path d="M8 33H11V49H17V51H11V56H8Z M18 39H20V46H24V48H20V51H18Z M152 33H149V49H143V51H149V56H152Z M142 39H140V46H136V48H140V51H142Z" fill="#8bb179"/>
    <path d="M11 34H17V37H11Z M20 36H24V40H20Z M143 34H149V37H143Z M136 36H140V40H136Z" fill="#d7c77a"/>
    <path d="M0 2H52V4H0Z M108 2H160V4H108Z M39 4H42V20H39Z M118 4H121V20H118Z" fill="#526d58"/>
    <path d="M31 19H42V21H31Z M118 19H129V21H118Z M33 22H38V26H33Z M122 22H127V26H122Z" fill="#e0bf70"/>
    <g fill="#8c9f73" opacity=".7"><path d="M4 59h3v1H4Z M12 57h2v1h-2Z M27 60h4v1h-4Z M32 63h2v1h-2Z M153 59h3v1h-3Z M146 57h2v1h-2Z M129 60h4v1h-4Z M126 63h2v1h-2Z"/></g>
    <path d="M0 65H160V80H0Z" fill="#223b39"/><path d="M0 65H160M16 70H45M115 70H147" stroke="#55776a" stroke-width="1"/>
    <path d="M45 62H115V65H45Z M51 58H109V62H51Z M59 51H101V58H59Z" fill="#2f4842"/>
    <path d="M48 63H112V69H48Z M55 68H105V72H55Z" fill="#3f5c54"/><path d="M50 65H110V66H50Z M54 68H106V69H54Z" fill="#bac197"/>
    <path d="M61 54H99V56H61Z M63 56H97V58H63Z" fill="#8a9a69"/>
    <path d="M53 67h4v2h-4Z M63 67h4v2h-4Z M73 67h4v2h-4Z M83 67h4v2h-4Z M93 67h4v2h-4Z M103 67h4v2h-4Z" fill="#172f33"/>
    <path d="M64 52H96V55H64Z M57 59H103V61H57Z" fill="#9cd3ac"/>
    <g class="halo"><path d="M49 22H57V14H103V22H111V53H103V61H57V53H49Z" fill="none" stroke="#e9cf63" stroke-width="2"/></g>
    <g class="flower">
     <g class="sprout"><path d="M78 37H82V53H78Z M72 44H78V48H72Z M82 40H88V44H82Z" fill="#79c38d"/><path d="M80 37H82V53H80Z M68 42H72V44H68Z M72 42H75V46H72Z M87 39H94V42H87Z M89 42H93V44H89Z" fill="#4d966f"/><path d="M69 41H74V43H69Z M90 37H94V39H90Z" fill="#b1e4a2"/><path d="M77 49H78V53H77Z" fill="#e4e3a0"/></g>
     <g fill="#738e6c">
      <g class="petal" data-l="10"><path d="M74 29H86V40H74Z" fill="#a0a66b"/><path d="M76 30H84V33H76Z" fill="#e3bc61"/><path d="M75 35H78V39H75Z M84 35H86V39H84Z" fill="#627c58"/></g><g class="petal" data-l="20"><path d="M63 24H70V27H74V37H67V33H63Z" fill="#8ca66a"/><path d="M64 25H69V27H64Z M68 28H70V32H68Z" fill="#c0c37c"/><path d="M71 31H74V36H71Z" fill="#577c54"/></g>
      <g class="petal" data-l="30"><path d="M90 24H97V33H93V37H86V27H90Z" fill="#8ca66a"/><path d="M91 25H96V27H91Z M90 28H92V32H90Z" fill="#c0c37c"/><path d="M86 31H89V36H86Z" fill="#577c54"/></g><g class="petal" data-l="40"><path d="M76 16H84V19H87V27H84V30H76V27H73V19H76Z" fill="#d2b96e"/><path d="M77 17H83V19H77Z M74 20H77V25H74Z" fill="#f0df91"/><path d="M83 25H86V27H83Z" fill="#9b8754"/></g>
     </g><g fill="#dfb961">
      <g class="petal" data-l="50"><path d="M56 16H63V19H68V12H72V25H64V28H58V24H56Z" fill="#dbb25c"/><path d="M57 17H62V19H57Z M64 21H67V23H64Z M69 13H71V20H69Z" fill="#f4d98a"/><path d="M59 24H64V26H59Z" fill="#9a814d"/></g>
      <g class="petal" data-l="60"><path d="M88 12H95V20H102V16H109V24H103V28H96V25H88Z" fill="#dbb25c"/><path d="M89 13H92V20H89Z M103 17H108V19H103Z M99 22H102V24H99Z" fill="#f4d98a"/><path d="M96 25H102V27H96Z" fill="#9a814d"/></g>
      <g class="petal" data-l="70"><path d="M72 8H76V5H84V8H88V15H84V17H76V15H72Z" fill="#e0c26f"/><path d="M77 6H83V8H77Z M73 9H76V12H73Z M84 9H87V11H84Z" fill="#ffebad"/><path d="M77 14H83V16H77Z" fill="#ac8b54"/></g>
     </g><g fill="#f1e09a">
      <g class="petal" data-l="80"><path d="M49 31H52V33H55V36H52V39H49V36H46V33H49Z M59 7H62V9H64V12H62V15H59V12H57V9H59Z" fill="#ffedac"/><path d="M49 34H52V36H49Z M59 10H62V12H59Z" fill="#fff8cc"/></g>
      <g class="petal" data-l="90"><path d="M105 7H108V9H111V12H108V15H105V12H103V9H105Z M113 31H116V33H119V36H116V39H113V36H110V33H113Z" fill="#ffedac"/><path d="M105 10H108V12H105Z M113 34H116V36H113Z" fill="#fff8cc"/></g>
      <g class="petal" data-l="100"><path d="M79 0H82V2H85V5H82V7H79V5H76V2H79Z M45 14H48V17H51V20H48V23H45V20H42V17H45Z M116 14H119V17H122V20H119V23H116V20H113V17H116Z" fill="#f9e6a3"/><path d="M79 3H82V5H79Z M45 18H48V20H45Z M116 18H119V20H116Z" fill="#fff8cc"/></g>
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
