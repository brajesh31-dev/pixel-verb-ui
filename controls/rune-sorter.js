/**
 * Rune Sorter — original pixel sorting mechanism, a finite ordered selection.
 * One standalone ES module; inline CSS and original pixel SVG. MIT.
 */
const items=['ember','moss','tide'];
const normalize=v=>Array.isArray(v)?[...new Set(v.filter(x=>items.includes(x))),...items.filter(x=>!v.includes(x))]:[...items];
const title=x=>x[0].toUpperCase()+x.slice(1);
class RuneSorter extends HTMLElement{
 static formAssociated=true;static observedAttributes=['order','disabled'];
 #internals=this.attachInternals();#order=[...items];#selected='ember';#fd=false;#init=false;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#e8dfc0;font:14px/1.4 system-ui,sans-serif}*{box-sizing:border-box}.frame{padding:12px;border:1px solid #90775e;background:#40362f;box-shadow:inset 0 0 0 4px #4d4035,4px 5px #252630}.top,.readout,.actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.top{font:700 10px ui-monospace,monospace;letter-spacing:.11em;color:#d0b999;margin:0 2px 10px}.stage{display:block;width:100%;aspect-ratio:2/1;height:auto;border:1px solid #a38c68;background:#322c2c;image-rendering:pixelated}.rune{transition:transform .3s steps(5)}.rune.selected .outline{opacity:1}.outline{opacity:0;transition:opacity .2s steps(3)}.rune.changed .spark{animation:spark .35s steps(4) both}.spark{opacity:0}@keyframes spark{0%{opacity:1}100%{opacity:0}}.readout{padding:10px 0 5px}.readout strong{font:750 23px/1.15 ui-monospace,monospace;color:#edcc81}.readout small{font:10px ui-monospace,monospace;color:#c4bca5}.selector{border:0;margin:0;padding:5px 0 0;min-width:0}.selector legend{font-size:11px;color:#ddc7a3;margin-bottom:5px}.options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.options label{position:relative}.options input{position:absolute;opacity:0;width:1px;height:1px}.options span{display:grid;place-items:center;text-align:center;min-height:35px;padding:4px;border:1px solid #977d61;background:#584637;cursor:pointer;font:650 10px ui-monospace,monospace;color:#e7d5ad}.options input:checked+span{background:#d6b16c;color:#2e2b2d;border-color:#edcb81}.options input:disabled+span{opacity:.5;cursor:not-allowed}.options input:focus-visible+span,button:focus-visible{outline:2px solid #f1d88a;outline-offset:2px}.actions{padding:8px 0 0}.actions button{min-height:35px;flex:1 1 auto;font:750 11px system-ui,sans-serif;background:#654e3d;border:1px solid #a98a61;color:#efd7a8;box-shadow:0 2px #2d2c30;cursor:pointer;padding:5px 8px}.actions button:disabled{opacity:.48;cursor:not-allowed}.hint{font:10px ui-monospace,monospace;color:#c8b69c;margin:8px 0 0}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="frame" part="frame"><div class="top"><span>PV / 06 &nbsp; // &nbsp; SORT</span><span>RUNE ORDER</span></div>
 <svg viewBox="0 0 160 80" part="scene" class="stage" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#322c31"/><path d="M0 0H160V6H0Z M0 68H160V80H0Z M0 6H8V68H0Z M152 6H160V68H152Z" fill="#51423b"/><path d="M8 6H152V8H8Z M9 8H12V68H9Z M148 8H151V68H148Z M0 70H160V72H0Z" fill="#887253"/>
 <path d="M14 12H146V24H14Z M14 24H146V25H14Z M14 64H146V66H14Z" fill="#5b4e43"/><path d="M16 13H144V14H16Z" fill="#ab946a"/>
 <path d="M19 17H32V20H19Z M47 17H64V20H47Z M80 17H96V20H80Z M112 17H141V20H112Z" fill="#aa9269"/>
 <path d="M13 30H58V62H13Z M58 30H102V62H58Z M102 30H147V62H102Z" fill="#3d3a3a" stroke="#826d55"/>
 <path d="M17 32H54V34H17Z M61 32H99V34H61Z M106 32H143V34H106Z" fill="#725b4f"/>
 <path d="M18 59H53V61H18Z M62 59H98V61H62Z M107 59H142V61H107Z" fill="#9c855d"/>
 <path d="M34 73H38V76H34Z M78 73H82V76H78Z M122 73H126V76H122Z" fill="#e0bd76"/>
 <g class="rune" data-id="ember"><path class="outline" d="M17 34H53V59H17Z" stroke="#e8cb7b" fill="none"/><path d="M24 37H27V34H43V37H47V54H43V57H27V54H24Z" fill="#8d594b"/><path d="M28 36H42V38H28Z M25 39H27V53H25Z" fill="#c28a6c"/><path d="M27 40H44V54H27Z" fill="#463739"/><path d="M32 43H35V39H38V44H41V50H38V53H32V50H29V46H32Z" fill="#e2a26c"/><path d="M34 46H37V50H34Z" fill="#f9d58b"/><path class="spark" d="M18 35H22V39H18Z M49 34H53V38H49Z" fill="#fbe09b"/></g>
 <g class="rune" data-id="moss"><path class="outline" d="M17 34H53V59H17Z" stroke="#e8cb7b" fill="none"/><path d="M24 37H27V34H43V37H47V54H43V57H27V54H24Z" fill="#627d5f"/><path d="M28 36H42V38H28Z M25 39H27V53H25Z" fill="#a0ac80"/><path d="M27 40H44V54H27Z" fill="#334b42"/><path d="M32 43H35V40H40V44H43V48H38V52H34V51H30V46H32Z" fill="#a7c07d"/><path d="M35 44H38V48H35Z M33 49H35V52H33Z" fill="#dcdf9a"/><path class="spark" d="M18 35H22V39H18Z M49 34H53V38H49Z" fill="#fbe09b"/></g>
 <g class="rune" data-id="tide"><path class="outline" d="M17 34H53V59H17Z" stroke="#e8cb7b" fill="none"/><path d="M24 37H27V34H43V37H47V54H43V57H27V54H24Z" fill="#648d92"/><path d="M28 36H42V38H28Z M25 39H27V53H25Z" fill="#a4bfc0"/><path d="M27 40H44V54H27Z" fill="#365260"/><path d="M29 48H33V45H36V42H39V45H42V48H40V51H30Z" fill="#a2c8c3"/><path d="M32 48H38V50H32Z M36 44H39V46H36Z" fill="#d8e6b1"/><path class="spark" d="M18 35H22V39H18Z M49 34H53V38H49Z" fill="#fbe09b"/></g>
 </svg><div class="readout"><strong class="position">01 / 03</strong><small>SELECTED RUNE POSITION</small></div>
 <fieldset class="selector"><legend>Select a rune to move</legend><div class="options">${items.map(x=>`<label><input type="radio" name="rune" value="${x}"><span>${x.toUpperCase()}</span></label>`).join('')}</div></fieldset>
 <div class="actions"><button class="left" type="button">← Move left</button><button class="right" type="button">Move right →</button><button class="reset" type="button">Restore order</button></div><p class="hint" role="status">Select a rune, then move its actual position.</p></section>`;
 s.addEventListener('input',e=>{if(e.target.matches('input'))e.stopPropagation();});s.addEventListener('change',e=>{if(e.target.matches('input')){e.stopPropagation();if(this.#inactive)return;this.#selected=e.target.value;this.#paint();}});
 s.querySelector('.left').addEventListener('click',()=>this.#shift(-1));s.querySelector('.right').addEventListener('click',()=>this.#shift(1));
 s.querySelector('.reset').addEventListener('click',()=>{if(this.#inactive)return;const next=this.#default();if(next.join()===this.#order.join())return;this.#order=next;this.#paint();this.#emit();});}
 #default(){return normalize((this.getAttribute('order')||'').split(','));}
 connectedCallback(){if(!this.#init){this.#order=this.#default();this.#init=true;}this.#paint();}
 attributeChangedCallback(n){if(n==='order')this.#order=this.#default();this.#paint();}
 get value(){return [...this.#order];}set value(v){this.#order=normalize(v);this.#paint();}
 get selected(){return this.#selected;}set selected(v){if(items.includes(v)){this.#selected=v;this.#paint();}}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get #inactive(){return this.disabled||this.#fd;}
 formDisabledCallback(v){this.#fd=v;this.#paint();}
 formResetCallback(){this.value=this.#default();}
 formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #shift(n){if(this.#inactive)return;const from=this.#order.indexOf(this.#selected),to=from+n;if(to<0||to>=this.#order.length)return;const moved=this.#order.splice(from,1)[0];this.#order.splice(to,0,moved);this.#paint();const r=this.shadowRoot.querySelector('.rune[data-id="'+moved+'"]');r.classList.remove('changed');void r.getBoundingClientRect();r.classList.add('changed');this.#emit();}
 #emit(){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}
 #paint(){const s=this.shadowRoot;if(!s)return;const i=this.#order.indexOf(this.#selected);s.querySelectorAll('.rune').forEach(g=>{g.style.transform='translateX('+this.#order.indexOf(g.dataset.id)*44+'px)';g.classList.toggle('selected',g.dataset.id===this.#selected)});s.querySelectorAll('input').forEach(r=>{r.checked=r.value===this.#selected;r.disabled=this.#inactive;});s.querySelector('.position').textContent=String(i+1).padStart(2,'0')+' / 03';s.querySelector('.left').disabled=this.#inactive||i===0;s.querySelector('.right').disabled=this.#inactive||i===2;s.querySelector('.reset').disabled=this.#inactive||this.#order.join()===this.#default().join();s.querySelector('.hint').textContent=title(this.#selected)+' occupies position '+(i+1)+'. Current order: '+this.#order.map(title).join(', ')+'.';this.#internals.setFormValue(JSON.stringify(this.value));}
}
if(!customElements.get('pv-rune-sorter'))customElements.define('pv-rune-sorter',RuneSorter);export{RuneSorter};
