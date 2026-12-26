/**
 * Glyph Press — a non-sensitive symbolic pattern input, with individual pixel
 * stamps appearing in ordered slots on actual user entry. One file, MIT.
 */
const set=['sun','leaf','wave','star'];
const norm=v=>Array.isArray(v)?v.filter(x=>set.includes(x)).slice(0,6):[];
const captions={sun:'Sun',leaf:'Leaf',wave:'Wave',star:'Star'};
const glyphs={sun:'M5 1H7V4H10V6H7V10H5V6H1V4H5Z M2 1H3V2H2Z M9 9H10V10H9Z',leaf:'M2 8V4H4V2H7V1H10V4H8V6H6V8H3V10H1V8Z M4 7H6V8H4Z',wave:'M1 5H3V3H6V5H8V7H11V9H8V7H5V5H3V7H1Z',star:'M5 1H7V4H10V6H8V8H9V10H6V8H5V10H2V8H3V6H1V4H5Z'};
class GlyphPress extends HTMLElement{
 static formAssociated=true;static observedAttributes=['pattern','disabled'];
 #internals=this.attachInternals();#code=[];#fd=false;#ready=false;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#eadab6;font:14px/1.4 system-ui,sans-serif}*{box-sizing:border-box}.frame{padding:12px;border:1px solid #897e81;background:#4b3b43;box-shadow:inset 0 0 0 4px #594650,4px 5px #23263a}.header,.read,.actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.header{font:750 10px/1.3 ui-monospace,monospace;letter-spacing:.1em;color:#d7bbc6;margin:0 2px 9px}.stage{width:100%;height:auto;aspect-ratio:2/1;display:block;border:1px solid #ad8d87;background:#473743;image-rendering:pixelated}.stamp{opacity:0;transition:opacity .15s steps(3)}.stamp.filled{opacity:1}.stamp.fresh .token{animation:imprint .25s steps(4) both}@keyframes imprint{0%{transform:translateY(-13px);opacity:.3}60%{transform:translateY(2px);opacity:1}100%{transform:none;opacity:1}}.stamp.fresh .dust{animation:dust .38s steps(4) both}.dust{opacity:0}@keyframes dust{0%{opacity:1}100%{opacity:0}}.read{padding:9px 0 4px}.read strong{font:750 23px ui-monospace,monospace;color:#f1c98e}.read small{color:#d4bfc7;font:10px ui-monospace,monospace}.keys-label{font-size:11px;color:#e1c9be;margin:2px 0 5px}.keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.key{display:grid;justify-items:center;gap:4px;min-height:46px;font:700 10px ui-monospace,monospace;color:#eccfc2;background:#68515b;border:1px solid #9e8188;box-shadow:0 3px #302d3c;padding:5px 2px;cursor:pointer}.key svg{display:block;width:18px;height:18px;fill:#e9c58c;image-rendering:pixelated}.key:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px #302d3c}.key:disabled,button:disabled{opacity:.5;cursor:not-allowed}.actions{margin-top:8px}.actions button{font:700 11px system-ui,sans-serif;min-height:34px;color:#ead0c1;background:#665057;border:1px solid #a08480;padding:5px 8px;flex:1 1 auto;cursor:pointer}.key:focus-visible,button:focus-visible{outline:2px solid #f0cc8c;outline-offset:2px}.status{font:10px ui-monospace,monospace;color:#d3bac5;margin:9px 0 0;min-height:2em}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="frame" part="frame"><div class="header"><span>PV / 08 &nbsp; // &nbsp; GLYPH</span><span>PATTERN PRESS</span></div>
 <svg class="stage" part="scene" viewBox="0 0 160 80" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#45363f"/><path d="M0 0H160V10H0Z M0 65H160V80H0Z M0 10H8V65H0Z M152 10H160V65H152Z" fill="#67505a"/>
 <path d="M8 10H152V12H8Z M10 12H12V63H10Z M148 12H150V63H148Z M0 67H160V69H0Z" fill="#a58c83"/>
 <path d="M15 17H145V61H15Z" fill="#a79780"/><path d="M17 19H143V59H17Z" fill="#d6c3a0"/><path d="M17 19H143V21H17Z M17 57H143V59H17Z" fill="#f1dbab"/>
 <path d="M20 23H140V26H20Z M20 52H140V55H20Z" fill="#b6a28a"/>
 <path d="M14 14H23V17H14Z M137 14H146V17H137Z M14 61H23V64H14Z M137 61H146V64H137Z" fill="#bba37e"/>
 <path d="M4 72H16V74H4Z M22 72H34V74H22Z M42 72H54V74H42Z M62 72H74V74H62Z M82 72H94V74H82Z M102 72H114V74H102Z M122 72H134V74H122Z M142 72H154V74H142Z" fill="#927f79"/>
 ${Array.from({length:6},(_,i)=>{const x=20+20*i;return `<path d="M${x} 28h18v22h-18Z" fill="#b9a487" stroke="#9a8974"/><path d="M${x+2} 30h14v18h-14Z" fill="#cbb899"/><g class="stamp" data-slot="${i}" transform="translate(${x+3},33)"><path class="dust" d="M-2 -3h2v2h-2Z M13 -3h2v2h-2Z M-2 13h2v2h-2Z M13 13h2v2h-2Z" fill="#8b615d"/><path class="token glyph" fill="#785255"/></g>`;}).join('')}
 </svg><div class="read"><strong class="count">00 / 06</strong><small>SYMBOL PATTERN</small></div><p class="keys-label">Enter a symbolic pattern</p><div class="keys">${set.map(x=>`<button type="button" class="key" data-id="${x}"><svg viewBox="0 0 12 12" aria-hidden="true" shape-rendering="crispEdges"><path d="${glyphs[x]}"/></svg><span>${captions[x]}</span></button>`).join('')}</div><div class="actions"><button type="button" class="back">Backspace</button><button type="button" class="clear">Clear pattern</button></div><p class="status" role="status">Empty pattern. Use keys or 1–4.</p></section>`;
 s.querySelectorAll('.key').forEach(b=>b.addEventListener('click',()=>this.#add(b.dataset.id)));s.querySelector('.back').addEventListener('click',()=>this.#erase());s.querySelector('.clear').addEventListener('click',()=>this.#commit([]));s.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||this.#inactive)return;if(/^[1-4]$/.test(e.key)){e.preventDefault();this.#add(set[Number(e.key)-1]);}else if(e.key==='Backspace'){e.preventDefault();this.#erase();}});}
 #default(){return norm((this.getAttribute('pattern')||'').split(','));}
 connectedCallback(){if(!this.#ready){this.#code=this.#default();this.#ready=true;}this.#paint();}
 attributeChangedCallback(n){if(n==='pattern')this.#code=this.#default();this.#paint();}
 get value(){return [...this.#code];}set value(v){this.#code=norm(v);this.#paint();}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get #inactive(){return this.disabled||this.#fd;}
 formDisabledCallback(v){this.#fd=v;this.#paint();}
 formResetCallback(){this.value=this.#default();}
 formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #add(id){if(!set.includes(id)||this.#code.length>=6)return;this.#commit([...this.#code,id],this.#code.length);}
 #erase(){if(this.#code.length)this.#commit(this.#code.slice(0,-1));}
 #commit(v,pulse=-1){if(this.#inactive)return;const next=norm(v);if(next.join()===this.#code.join())return;this.#code=next;this.#paint();if(pulse>=0){const st=this.shadowRoot.querySelector('.stamp[data-slot="'+pulse+'"]');st.classList.remove('fresh');void st.getBoundingClientRect();st.classList.add('fresh');}for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}
 #paint(){const s=this.shadowRoot;if(!s)return;s.querySelectorAll('.stamp').forEach((g,i)=>{const token=this.#code[i];g.classList.toggle('filled',Boolean(token));g.querySelector('.glyph').setAttribute('d',glyphs[token]||'');});s.querySelector('.count').textContent=String(this.#code.length).padStart(2,'0')+' / 06';s.querySelectorAll('.key').forEach(b=>b.disabled=this.#inactive||this.#code.length>=6);s.querySelector('.back').disabled=this.#inactive||!this.#code.length;s.querySelector('.clear').disabled=this.#inactive||!this.#code.length;s.querySelector('.status').textContent=this.#code.length?'Pattern: '+this.#code.map(x=>captions[x]).join(', ')+'.':'Empty pattern. Use keys or 1–4.';this.#internals.setFormValue(JSON.stringify(this.value));}
}
if(!customElements.get('pv-glyph-press'))customElements.define('pv-glyph-press',GlyphPress);export{GlyphPress};
