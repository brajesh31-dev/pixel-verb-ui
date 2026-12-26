/** Orbit Dial — a real rotary heading control with a pixel-art compass. MIT. */
const angle=v=>{if(v==null||v===''||!Number.isFinite(Number(v)))return 0;return (Math.round(Number(v)/5)*5%360+360)%360;};
class OrbitDial extends HTMLElement{
 static formAssociated=true;static observedAttributes=['heading','disabled'];
 #internals=this.attachInternals();#heading=0;#fd=false;#ready=false;#drag=null;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;max-width:460px;color:#e2d9bc;font:14px/1.4 system-ui,sans-serif}*{box-sizing:border-box}.panel{padding:12px;border:1px solid #82939b;background:#334353;box-shadow:inset 0 0 0 4px #425160,4px 5px #1d2939}.header,.read,.actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.header{margin:0 2px 9px;font:750 10px ui-monospace,monospace;letter-spacing:.1em;color:#bdcad1}.stage{position:relative;aspect-ratio:2/1;border:1px solid #8a9a9e;background:#263b54;overflow:hidden}.stage svg{position:absolute;inset:0;display:block;width:100%;height:100%;image-rendering:pixelated}.rotor{transform-origin:80px 41px;transition:transform .15s steps(4)}.stage.dragging .rotor{transition:none}.dial-hit{position:absolute;inset:8% 29% 7%;border:0;background:transparent;touch-action:none;cursor:crosshair;outline-offset:1px}.dial-hit:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #f2d790;outline-offset:2px}.dial-hit:disabled{cursor:not-allowed}.read{padding:9px 0 5px}.read strong{font:750 24px ui-monospace,monospace;color:#f0ce84}.read small{font:10px ui-monospace,monospace;color:#c2cfd3}.range{font:700 11px ui-monospace,monospace;color:#c5cbd0;display:grid;gap:4px}.range input{width:100%;min-width:0;margin:0;height:27px;accent-color:#cdb67e}.actions{margin-top:7px}.actions button{font:700 11px system-ui,sans-serif;color:#e8dbb7;background:#4c6170;border:1px solid #889b9f;min-height:35px;flex:1 1 auto;padding:5px 7px;cursor:pointer;box-shadow:0 2px #243245}.actions button:disabled,input:disabled{opacity:.5;cursor:not-allowed}.hint{margin:9px 0 0;font:10px ui-monospace,monospace;color:#bec9cd}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style><section class="panel" part="frame"><div class="header"><span>PV / 11 &nbsp; // &nbsp; ORBIT</span><span>ROTARY HEADING</span></div>
 <div class="stage" part="scene">
 <svg viewBox="0 0 160 80" aria-hidden="true" shape-rendering="crispEdges">
 <rect width="160" height="80" fill="#253e52"/><path d="M0 0H160V12H0Z M0 66H160V80H0Z" fill="#395665"/><path d="M0 12H160V14H0Z M0 66H160V68H0Z" fill="#9ba5a3"/>
 <path d="M4 17H14V60H4Z M146 17H156V60H146Z" fill="#5f7883"/><path d="M7 21H11V56H7Z M149 21H153V56H149Z" fill="#3e5768"/>
 <path d="M17 21H31V23H17Z M17 28H25V30H17Z M17 56H31V58H17Z M129 21H143V23H129Z M135 28H143V30H135Z M129 56H143V58H129Z" fill="#849aa2"/>
 <path d="M64 6H96V10H105V15H111V21H115V32H118V49H115V60H110V65H104V70H96V75H64V70H56V65H50V60H45V49H42V32H45V21H49V15H56V10H64Z" fill="#a29479"/>
 <path d="M65 10H95V14H104V20H110V30H114V52H110V60H103V66H95V71H65V66H57V60H50V52H46V30H50V20H56V14H65Z" fill="#c5b58b"/>
 <path d="M65 14H95V18H103V26H108V55H103V63H95V67H65V63H57V55H52V26H57V18H65Z" fill="#334f5f"/>
 <path d="M79 15H82V21H79Z M79 60H82V66H79Z M53 40H59V43H53Z M101 40H107V43H101Z M60 22H63V25H60Z M97 22H100V25H97Z M60 57H63V60H60Z M97 57H100V60H97Z" fill="#c7ccab"/>
 <path d="M80 21L85 36L100 41L85 46L80 61L75 46L60 41L75 36Z" fill="#516d76"/>
 <g class="rotor"><path d="M80 17L86 27L83 39L86 41L83 45L82 59H78L77 45L74 41L77 39L74 27Z" fill="#c89c68"/><path d="M80 17L83 28L81 39H79L77 28Z" fill="#f0d28d"/><path d="M78 45H82V59H78Z" fill="#879e99"/><path d="M77 38H83V44H77Z" fill="#a06955"/><path d="M79 39H81V42H79Z" fill="#f7dfa4"/></g>
 <path d="M19 39H31V42H19Z M129 39H141V42H129Z M0 73H160V75H0Z" fill="#7c9095"/>
 </svg><button type="button" class="dial-hit" part="dial" aria-label="Rotate compass by dragging. Arrow keys adjust five degrees."></button></div>
 <div class="read"><strong class="degrees">000°</strong><small class="direction">NORTH</small></div><label class="range">Heading angle <input type="range" min="0" max="355" step="5" value="0"></label><div class="actions"><button type="button" class="minus">− 15°</button><button type="button" class="plus">+ 15°</button><button type="button" class="north">North</button></div><p class="hint" role="status">Heading 0 degrees, north.</p></section>`;
 const hit=s.querySelector('.dial-hit'),stage=s.querySelector('.stage'),range=s.querySelector('input');
 const point=e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*160-80,y=(e.clientY-r.top)/r.height*80-41;if(Math.hypot(x,y)<3)return this.#heading;return angle(Math.atan2(x,-y)*180/Math.PI);};
 hit.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||this.#inactive)return;e.preventDefault();hit.focus({preventScroll:true});hit.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,initial:this.#heading};stage.classList.add('dragging');this.#move(point(e),true,false);});
 hit.addEventListener('pointermove',e=>{if(this.#drag?.id===e.pointerId)this.#move(point(e),true,false);});
 hit.addEventListener('pointerup',e=>{if(this.#drag?.id!==e.pointerId)return;const old=this.#drag.initial;this.#drag=null;stage.classList.remove('dragging');if(old!==this.#heading)this.#emit('change');});
 for(const name of ['pointercancel','lostpointercapture'])hit.addEventListener(name,e=>{if(this.#drag?.id===e.pointerId)this.#cancel();});
 hit.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key)){e.preventDefault();this.#move(e.key==='Home'?0:this.#heading+(['ArrowRight','ArrowUp'].includes(e.key)?5:-5),true,true);}});
 range.addEventListener('input',e=>{e.stopPropagation();this.#move(range.value,true,false)});range.addEventListener('change',e=>{e.stopPropagation();if(!this.#inactive)this.#emit('change');});
 s.querySelector('.minus').addEventListener('click',()=>this.#move(this.#heading-15,true,true));s.querySelector('.plus').addEventListener('click',()=>this.#move(this.#heading+15,true,true));s.querySelector('.north').addEventListener('click',()=>this.#move(0,true,true));}
 connectedCallback(){if(!this.#ready){this.#heading=angle(this.getAttribute('heading'));this.#ready=true;}this.#paint();}
 disconnectedCallback(){this.#cancel();}
 attributeChangedCallback(n){if(n==='heading'){this.#cancel();this.#heading=angle(this.getAttribute('heading'));}if(n==='disabled'&&this.disabled)this.#cancel();this.#paint();}
 get value(){return this.#heading;}set value(v){this.#cancel();this.#move(v,false,false);}
 get disabled(){return this.hasAttribute('disabled');}set disabled(v){this.toggleAttribute('disabled',Boolean(v));}
 get #inactive(){return this.disabled||this.#fd;}
 formDisabledCallback(v){this.#fd=v;if(v)this.#cancel();this.#paint();}
 formResetCallback(){this.value=angle(this.getAttribute('heading'));}
 formStateRestoreCallback(v){this.value=v;}
 #cancel(){if(!this.#drag)return;this.#heading=this.#drag.initial;this.#drag=null;this.shadowRoot.querySelector('.stage').classList.remove('dragging');this.#paint();}
 #move(v,user,commit){if(user&&this.#inactive)return;const n=angle(v),changed=n!==this.#heading;this.#heading=n;this.#paint();if(user&&changed){this.#emit('input');if(commit)this.#emit('change');}}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}
 #paint(){const s=this.shadowRoot;if(!s)return;const a=this.#heading,d=['NORTH','NORTHEAST','EAST','SOUTHEAST','SOUTH','SOUTHWEST','WEST','NORTHWEST'][Math.round(a/45)%8];s.querySelector('.rotor').style.transform='rotate('+a+'deg)';s.querySelector('.degrees').textContent=String(a).padStart(3,'0')+'°';s.querySelector('.direction').textContent=d;s.querySelector('.hint').textContent='Heading '+a+' degrees, '+d.toLowerCase()+'.';s.querySelector('.dial-hit').setAttribute('aria-label','Rotate compass, currently '+a+' degrees. Drag or use arrow keys.');s.querySelector('input').value=String(a);s.querySelectorAll('button,input').forEach(e=>e.disabled=this.#inactive);s.querySelector('.north').disabled=this.#inactive||a===0;this.#internals.setFormValue(String(a));}
}
if(!customElements.get('pv-orbit-dial'))customElements.define('pv-orbit-dial',OrbitDial);export{OrbitDial};
