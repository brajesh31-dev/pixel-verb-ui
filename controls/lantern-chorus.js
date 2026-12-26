/**
 * Lantern Chorus — a genuine native multi-selection whose independent lanterns
 * physically illuminate corresponding sections of an original pixel-art street.
 * Standalone ES module, no external assets/dependencies. MIT original code.
 */
const ids=['paper','signal','moon','amber'];
const names={paper:'Paper',signal:'Signal',moon:'Moon',amber:'Amber'};
const normalize=v=>Array.isArray(v)?ids.filter(x=>v.includes(x)):[];
class LanternChorus extends HTMLElement{
 static formAssociated=true;static observedAttributes=['selected','disabled'];
 #internals=this.attachInternals();#selected=[];#fd=false;#ready=false;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#e6d8bc;font:14px/1.4 system-ui,sans-serif}*{box-sizing:border-box}.panel{padding:12px;border:1px solid #787188;background:#2d2b40;box-shadow:inset 0 0 0 4px #39344b,4px 5px #1d2033}.top,.readout,.actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.top{font:700 10px ui-monospace,monospace;letter-spacing:.12em;color:#c6bbd2;margin:0 2px 10px}.stage{display:block;width:100%;aspect-ratio:2/1;height:auto;border:1px solid #81778d;background:#232740;image-rendering:pixelated}.glow,.light,.cast{transition:opacity .23s steps(4)}.glow,.light,.cast{opacity:.13}.lantern.on .glow{opacity:.55}.lantern.on .light,.lantern.on .cast{opacity:1}.hang{transform-box:fill-box;transform-origin:top center}.lantern.chime .hang{animation:sway .5s steps(5) both}@keyframes sway{0%{transform:rotate(-7deg)}35%{transform:rotate(6deg)}70%{transform:rotate(-2deg)}100%{transform:none}}.readout{padding:9px 0 5px}.readout strong{font:750 24px ui-monospace,monospace;color:#efd58b}.readout small{font:10px ui-monospace,monospace;color:#bcbbce}fieldset{border:0;padding:4px 0 0;margin:0;min-width:0}legend{font-size:11px;color:#c8bfd3;margin-bottom:5px}.choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.choice{min-width:0;display:flex;gap:6px;align-items:center;border:1px solid #756984;background:#3b344e;padding:6px 8px;font:700 11px ui-monospace,monospace;color:#dfd1e0;cursor:pointer;min-height:34px}.choice:has(input:checked){background:#56494e;border-color:#d1b67a;color:#f2dfb2}.choice input{accent-color:#d5bb83;min-width:15px;min-height:15px;margin:0}.choice input:focus-visible,button:focus-visible{outline:2px solid #f3d18e;outline-offset:2px}.choice:has(input:disabled){opacity:.5;cursor:not-allowed}.actions{padding:8px 0 0}.actions button{flex:1 1 auto;background:#494057;border:1px solid #8f7e93;color:#e9d9da;font:700 11px system-ui,sans-serif;min-height:35px;padding:5px 8px;cursor:pointer;box-shadow:0 2px #21263b}.actions button:disabled{opacity:.45;cursor:not-allowed}.hint{font:10px ui-monospace,monospace;color:#c0b5c7;margin:8px 0 0}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="panel" part="frame"><div class="top"><span>PV / 07 &nbsp; // &nbsp; CHORUS</span><span>LIGHT SELECTION</span></div>
 <svg class="stage" part="scene" viewBox="0 0 160 80" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#263046"/><path d="M0 0H160V25H0Z" fill="#353a52"/>
 <path d="M0 22H14V14H28V21H35V33H42V29H53V20H65V15H77V23H87V31H92V19H101V14H112V23H118V34H125V24H138V16H149V22H160V62H0Z" fill="#242c41"/>
 <path d="M0 34H30V39H38V66H0Z M42 38H77V34H84V66H42Z M87 34H121V39H127V66H87Z M130 39H160V66H130Z" fill="#4b4055"/>
 <path d="M0 34H30V36H0Z M43 38H76V40H43Z M87 34H120V37H87Z M130 39H160V41H130Z M0 63H160V68H0Z" fill="#807087"/>
 <path d="M8 45H18V58H8Z M48 44H59V59H48Z M98 45H109V58H98Z M140 44H151V58H140Z" fill="#282d44"/>
 <path d="M0 69H160V80H0Z" fill="#423c50"/><path d="M0 71H160V72H0Z M0 77H160V78H0Z" fill="#6f627b"/>
 <path d="M3 74H15V76H3Z M22 74H34V76H22Z M42 74H54V76H42Z M62 74H74V76H62Z M82 74H94V76H82Z M102 74H114V76H102Z M122 74H134V76H122Z M142 74H154V76H142Z" fill="#51495f"/>
 <path d="M0 8H160V9H0Z" fill="#a59b9b"/><path d="M0 10H160V11H0Z" fill="#5f627b"/>
 ${ids.map((id,i)=>{const x=20+40*i,c=['#e6a277','#a8d5c0','#c9c0e0','#e8bb6d'][i],highlight=['#ffd4ad','#e5f2c4','#f3e1e8','#fff0a8'][i];return `<g class="lantern" data-id="${id}"><path class="glow" d="M${x-15} 17H${x+15}V26H${x+19}V43H${x+15}V55H${x-15}V43H${x-19}V26H${x-15}Z" fill="${c}"/><path class="cast" d="M${x-12} 67H${x+12}V70H${x+17}V73H${x-17}V70H${x-12}Z" fill="${c}"/><g class="hang"><path d="M${x-1} 10h2v10h-2Z" fill="#bcb0a6"/><path d="M${x-9} 20h18v3h3v22h-3v4h-18v-4h-3v-22h3Z" fill="#66576e"/><path d="M${x-8} 23h16v20h-16Z" fill="#443d55"/><path class="light" d="M${x-7} 24h14v18h-14Z" fill="${c}"/><path class="light" d="M${x-5} 25h2v16h-2Z M${x+3} 25h2v16h-2Z" fill="${highlight}"/><path d="M${x-10} 21h20v2h-20Z M${x-10} 43h20v3h-20Z" fill="#948275"/><path d="M${x-6} 49h12v2h-12Z M${x-1} 51h2v6h-2Z" fill="#b5a08d"/><path d="M${x-2} 56h4v2h-4Z" fill="${c}"/></g></g>`;}).join('')}
 </svg><div class="readout"><strong class="count">00 / 04</strong><small>ILLUMINATED LANTERNS</small></div>
 <fieldset><legend>Choose any combination</legend><div class="choices">${ids.map(id=>`<label class="choice"><input type="checkbox" value="${id}"><span>${names[id]}</span></label>`).join('')}</div></fieldset><div class="actions"><button type="button" class="all">Light all</button><button type="button" class="clear">Extinguish all</button></div><p class="hint" role="status">No lanterns illuminated.</p></section>`;
 s.addEventListener('input',e=>{if(e.target.matches('input'))e.stopPropagation()});s.addEventListener('change',e=>{if(e.target.matches('input')){e.stopPropagation();if(this.#inactive)return;const id=e.target.value,next=e.target.checked?[...this.#selected,id]:this.#selected.filter(x=>x!==id);this.#commit(next,id);}});
 s.querySelector('.all').addEventListener('click',()=>this.#commit(ids));s.querySelector('.clear').addEventListener('click',()=>this.#commit([]));}
 #default(){return normalize((this.getAttribute('selected')||'').split(','));}
 connectedCallback(){if(!this.#ready){this.#selected=this.#default();this.#ready=true;}this.#paint();}
 attributeChangedCallback(n){if(n==='selected')this.#selected=this.#default();this.#paint();}
 get value(){return [...this.#selected];}set value(v){this.#selected=normalize(v);this.#paint();}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get #inactive(){return this.disabled||this.#fd;}
 formDisabledCallback(v){this.#fd=v;this.#paint();}
 formResetCallback(){this.value=this.#default();}
 formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #commit(v,id){if(this.#inactive)return;const normalized=normalize(v);if(normalized.join()===this.#selected.join())return;this.#selected=normalized;this.#paint();if(id){const g=this.shadowRoot.querySelector('.lantern[data-id="'+id+'"]');g.classList.remove('chime');void g.getBoundingClientRect();g.classList.add('chime');}for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}
 #paint(){const s=this.shadowRoot;if(!s)return;s.querySelectorAll('input').forEach(el=>{el.checked=this.#selected.includes(el.value);el.disabled=this.#inactive;});s.querySelectorAll('.lantern').forEach(g=>g.classList.toggle('on',this.#selected.includes(g.dataset.id)));s.querySelector('.count').textContent=String(this.#selected.length).padStart(2,'0')+' / 04';s.querySelector('.all').disabled=this.#inactive||this.#selected.length===4;s.querySelector('.clear').disabled=this.#inactive||this.#selected.length===0;s.querySelector('.hint').textContent=this.#selected.length?this.#selected.map(id=>names[id]).join(', ')+' illuminated.':'No lanterns illuminated.';this.#internals.setFormValue(JSON.stringify(this.value));}
}
if(!customElements.get('pv-lantern-chorus'))customElements.define('pv-lantern-chorus',LanternChorus);export{LanternChorus};
