/** Prism Relay — self-contained, form-associated pixel-art Boolean switch (MIT). */
class PrismRelay extends HTMLElement {
 static formAssociated=true;static observedAttributes=['checked','disabled','value'];
 #a=this.attachInternals();#checked=false;#fd=false;#ready=false;
 constructor(){super();const r=this.attachShadow({mode:'open'});r.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#e5dcbc;font:14px/1.4 system-ui,sans-serif}.panel{padding:12px;border:1px solid #665b79;background:#26283b;box-shadow:4px 5px 0 #101522,inset 0 0 0 4px #35324a}*{box-sizing:border-box}.top{display:flex;justify-content:space-between;gap:8px;color:#c5bddb;font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.12em;padding:0 2px 10px}.scene{display:block;width:100%;aspect-ratio:2/1;height:auto;border:1px solid #796f88;background:#181f30;image-rendering:pixelated}.gem-left,.gem-right{transition:transform .32s steps(5),opacity .32s steps(4);transform-box:fill-box;transform-origin:center}.gem-left{transform:translate(-12px,0)}.gem-right{transform:translate(12px,0)}.on .gem-left,.on .gem-right{transform:none}.beam{opacity:0;transition:opacity .25s steps(4)}.on .beam{opacity:1}.dim{transition:opacity .25s steps(4)}.on .dim{opacity:.2}.switch{width:100%;display:flex;align-items:center;justify-content:space-between;gap:9px;border:1px solid #9384a6;background:#3c3a53;color:#e8dcbd;font:650 13px system-ui,sans-serif;margin-top:12px;padding:9px 10px;min-height:45px;box-shadow:0 4px 0 #141829;cursor:pointer;text-align:left}.switch[aria-checked=true]{background:#494d4b;border-color:#b7ce9e}.switch:focus-visible{outline:3px solid #ecd481;outline-offset:3px}.switch:disabled{opacity:.5;cursor:not-allowed}.track{flex:0 0 58px;height:23px;background:#20263b;border:1px solid #897c98;position:relative;box-shadow:inset 0 3px 0 #131b2b}.thumb{position:absolute;left:2px;top:2px;width:24px;height:17px;background:#c6adcf;box-shadow:inset -3px -3px #9381b1;transition:transform .25s steps(4)}.switch[aria-checked=true] .thumb{transform:translateX(28px);background:#c9df99;box-shadow:inset -3px -3px #8ca36e}.read{font:10px ui-monospace,monospace;color:#c2bfd2;margin:10px 0 0}.state{font:700 15px ui-monospace,monospace;display:block;color:#ecd8a0}.state::first-letter{text-transform:uppercase}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="panel" part="frame"><div class="top"><span>PV / 03 &nbsp; // &nbsp; PRISM</span><span>RELAY</span></div>
 <svg class="scene" part="scene" viewBox="0 0 160 80" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#1c2236"/><path d="M0 59H160V80H0Z" fill="#30354c"/><path d="M0 63H160 M0 75H160" stroke="#66607d"/>
 <path d="M12 13H33V16H12Z M127 13H148V16H127Z M12 24H23V26H12Z M137 24H148V26H137Z" fill="#68647f"/>
 <path d="M6 47H28V42H40V51H28V55H6Z M154 47H132V42H120V51H132V55H154Z" fill="#64617e"/>
 <path d="M46 57H114V61H46Z M54 51H106V57H54Z" fill="#615b78"/>
 <path class="dim" d="M76 10H84V15H76Z M76 39H84V44H76Z" fill="#bf9bcb"/>
 <g class="gem-left"><path d="M79 17H69V23H61V37H69V46H79Z" fill="#aa92c7"/><path d="M69 23H73V27H69Z M66 28H70V40H66Z" fill="#dfc6e2"/><path d="M74 37H79V46H74Z" fill="#76699d"/></g>
 <g class="gem-right"><path d="M81 17H91V23H99V37H91V46H81Z" fill="#b2cb88"/><path d="M91 23H95V27H91Z M91 28H95V40H91Z" fill="#d9e8b3"/><path d="M81 37H86V46H81Z" fill="#6f926a"/></g>
 <g class="beam" fill="#e7e7a5"><path d="M79 2H81V17H79Z M79 46H81V59H79Z M40 30H60V33H40Z M100 30H120V33H100Z"/><path d="M48 16H53V20H48Z M107 16H112V20H107Z M48 42H53V46H48Z M107 42H112V46H107Z" fill="#e8c87e"/><path d="M75 28H85V35H75Z" fill="#f7f1c1"/></g>
 </svg><button class="switch" type="button" role="switch" aria-checked="false" part="switch"><span>Prism relay<span class="state">open</span></span><span aria-hidden="true" class="track"><i class="thumb"></i></span></button><p class="read" role="status">Open — crystal halves separated.</p></section>`;
 r.querySelector('button').addEventListener('click',()=>{if(this.disabled||this.#fd)return;this.checked=!this.checked;for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{checked:this.checked}}));});}
 connectedCallback(){if(!this.#ready){this.#checked=this.hasAttribute('checked');this.#ready=true;}this.#paint();}
 attributeChangedCallback(name){if(name==='checked')this.#checked=this.hasAttribute('checked');this.#paint();}
 get checked(){return this.#checked;}set checked(v){this.#checked=Boolean(v);this.#paint();}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get value(){return this.getAttribute('value')||'on';}set value(v){this.setAttribute('value',String(v));}
 formDisabledCallback(v){this.#fd=v;this.#paint();}
 formResetCallback(){this.checked=this.hasAttribute('checked');}
 formStateRestoreCallback(v){this.checked=v==='1';}
 #paint(){const s=this.shadowRoot;if(!s)return;const b=s.querySelector('button');b.disabled=this.disabled||this.#fd;b.setAttribute('aria-checked',String(this.checked));s.querySelector('.scene').classList.toggle('on',this.checked);s.querySelector('.state').textContent=this.checked?'linked':'open';s.querySelector('.read').textContent=this.checked?'Linked — crystal halves joined.':'Open — crystal halves separated.';this.#a.setFormValue(this.checked?this.value:null,this.checked?'1':'0');}
}
if(!customElements.get('pv-prism-relay'))customElements.define('pv-prism-relay',PrismRelay);export{PrismRelay};
