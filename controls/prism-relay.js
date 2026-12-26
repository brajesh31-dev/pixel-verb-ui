/** Prism Relay — self-contained, form-associated pixel-art Boolean switch (MIT). */
class PrismRelay extends HTMLElement {
 static formAssociated=true;static observedAttributes=['checked','disabled','value'];
 #a=this.attachInternals();#checked=false;#fd=false;#ready=false;
 constructor(){super();const r=this.attachShadow({mode:'open'});r.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#e5dcbc;font:14px/1.4 system-ui,sans-serif}.panel{padding:12px;border:1px solid #665b79;background:#26283b;box-shadow:4px 5px 0 #101522,inset 0 0 0 4px #35324a}*{box-sizing:border-box}.top{display:flex;justify-content:space-between;gap:8px;color:#c5bddb;font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.12em;padding:0 2px 10px}.scene{display:block;width:100%;aspect-ratio:2/1;height:auto;border:1px solid #796f88;background:#181f30;image-rendering:pixelated}.gem-left,.gem-right{transition:transform .32s steps(5),opacity .32s steps(4);transform-box:fill-box;transform-origin:center}.gem-left{transform:translate(-12px,0)}.gem-right{transform:translate(12px,0)}.on .gem-left,.on .gem-right{transform:none}.beam{opacity:0;transition:opacity .25s steps(4)}.on .beam{opacity:1}.dim{transition:opacity .25s steps(4)}.on .dim{opacity:.2}.switch{width:100%;display:flex;align-items:center;justify-content:space-between;gap:9px;border:1px solid #9384a6;background:#3c3a53;color:#e8dcbd;font:650 13px system-ui,sans-serif;margin-top:12px;padding:9px 10px;min-height:45px;box-shadow:0 4px 0 #141829;cursor:pointer;text-align:left}.switch[aria-checked=true]{background:#494d4b;border-color:#b7ce9e}.switch:focus-visible{outline:3px solid #ecd481;outline-offset:3px}.switch:disabled{opacity:.5;cursor:not-allowed}.track{flex:0 0 58px;height:23px;background:#20263b;border:1px solid #897c98;position:relative;box-shadow:inset 0 3px 0 #131b2b}.thumb{position:absolute;left:2px;top:2px;width:24px;height:17px;background:#c6adcf;box-shadow:inset -3px -3px #9381b1;transition:transform .25s steps(4)}.switch[aria-checked=true] .thumb{transform:translateX(28px);background:#c9df99;box-shadow:inset -3px -3px #8ca36e}.read{font:10px ui-monospace,monospace;color:#c2bfd2;margin:10px 0 0}.state{font:700 15px ui-monospace,monospace;display:block;color:#ecd8a0}.state::first-letter{text-transform:uppercase}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="panel" part="frame"><div class="top"><span>PV / 03 &nbsp; // &nbsp; PRISM</span><span>RELAY</span></div>
 <svg class="scene" part="scene" viewBox="0 0 160 80" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#24243a"/>
 <path d="M0 0H160V6H0Z M0 6H8V56H0Z M152 6H160V56H152Z M0 56H160V80H0Z" fill="#41405b"/>
 <path d="M7 6H153V8H7Z M9 8H12V55H9Z M148 8H151V55H148Z" fill="#83718b"/>
 <path d="M16 11H40V42H16Z M120 11H144V42H120Z" fill="#292d43" stroke="#595675"/>
 <path d="M18 12H38V14H18Z M122 12H142V14H122Z" fill="#78728e"/>
 <path d="M21 17H26V20H28V26H24V30H21V26H23V22H21Z M33 17H35V20H33Z M129 17H134V20H136V26H132V30H129V26H131V22H129Z M141 17H143V20H141Z" fill="#a499b1"/>
 <path d="M46 39H52V15H59V10H101V15H108V39H114V55H46Z" fill="#33324a"/>
 <path d="M52 15H59V10H101V15H108V17H52Z M46 51H114V54H46Z" fill="#69617e"/>
 <path d="M58 13H102V14H58Z M56 18H58V38H56Z M102 18H104V38H102Z" fill="#a299b0"/>
 <path d="M0 60H160V80H0Z" fill="#30354c"/><path d="M0 65H160V67H0Z M0 73H160V75H0Z" fill="#222a40"/>
 <path d="M3 68H18V71H3Z M23 68H38V71H23Z M43 68H58V71H43Z M63 68H78V71H63Z M83 68H98V71H83Z M103 68H118V71H103Z M123 68H138V71H123Z M143 68H158V71H143Z" fill="#4d4e6b"/><path d="M0 63H160 M0 75H160" stroke="#66607d"/>
 <path d="M12 13H33V16H12Z M127 13H148V16H127Z M12 24H23V26H12Z M137 24H148V26H137Z" fill="#68647f"/>
 <path d="M6 47H28V42H40V51H28V55H6Z M154 47H132V42H120V51H132V55H154Z" fill="#64617e"/>
 <path d="M46 57H114V61H46Z M54 51H106V57H54Z" fill="#615b78"/>
 <path class="dim" d="M76 10H84V15H76Z M76 39H84V44H76Z" fill="#bf9bcb"/>
 <g class="gem-left"><path d="M79 16H69V20H65V24H61V36H65V40H69V46H79Z" fill="#78659a"/><path d="M78 18H70V22H66V28H74V25H78Z" fill="#ddc2e3"/><path d="M61 25H65V36H61Z M65 29H70V38H65Z M70 27H74V33H70Z" fill="#bda2ce"/><path d="M74 26H79V38H74Z M70 34H74V42H70Z" fill="#a18abb"/><path d="M65 36H70V40H65Z M74 38H79V46H74Z" fill="#544f80"/><path d="M76 19H78V24H76Z M67 26H70V29H67Z" fill="#f4d9f1"/></g>
 <g class="gem-right"><path d="M81 16H91V20H95V24H99V36H95V40H91V46H81Z" fill="#6d936b"/><path d="M82 18H90V22H94V28H86V25H82Z" fill="#e0eab8"/><path d="M95 25H99V36H95Z M90 29H95V38H90Z M86 27H90V33H86Z" fill="#b6d28e"/><path d="M81 26H86V38H81Z M86 34H90V42H86Z" fill="#9fba80"/><path d="M90 36H95V40H90Z M81 38H86V46H81Z" fill="#53745f"/><path d="M82 19H84V24H82Z M90 26H93V29H90Z" fill="#f3f0ca"/></g>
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
