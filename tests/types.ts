import {BloomCharge} from '../controls/bloom-charge.js';
import {WarpPocket} from '../controls/warp-pocket.js';
import {PrismRelay} from '../controls/prism-relay.js';
import {TrailCompass} from '../controls/trail-compass.js';
import {ThumpHold} from '../controls/thump-hold.js';
import {RuneSorter} from '../controls/rune-sorter.js';
import {LanternChorus} from '../controls/lantern-chorus.js';
import {GlyphPress} from '../controls/glyph-press.js';
import {CometPage} from '../controls/comet-page.js';
import {TwinGate} from '../controls/twin-gate.js';

const bloom:BloomCharge=document.createElement('pv-bloom-charge');
bloom.value=70;
const committed:boolean=bloom.commit();
const draft:number=bloom.draft;
// @ts-expect-error Draft is read-only.
bloom.draft=0;
const warp:WarpPocket=document.createElement('pv-warp-pocket');
warp.value='orb';
// @ts-expect-error Invalid pocket.
warp.value='void';
const relay:PrismRelay=document.createElement('pv-prism-relay');
relay.checked=true;relay.value='linked';
const trail:TrailCompass=document.createElement('pv-trail-compass');
trail.value={x:3,y:1};
const thump:ThumpHold=document.createElement('pv-thump-hold');
thump.confirmed=false;thump.value='ready';
const sort:RuneSorter=document.createElement('pv-rune-sorter');
sort.value=['moss','ember','tide'];sort.selected='tide';
// @ts-expect-error Unsupported rune.
sort.selected='water';
const lantern:LanternChorus=document.createElement('pv-lantern-chorus');
lantern.value=['amber','signal'];
const glyph:GlyphPress=document.createElement('pv-glyph-press');
glyph.value=['wave','wave','sun'];
const page:CometPage=document.createElement('pv-comet-page');
page.pages=10;page.value=4;
const gate:TwinGate=document.createElement('pv-twin-gate');
gate.value={start:40,end:85};
// @ts-expect-error Missing numeric endpoint.
gate.value={start:0};
for(const control of [bloom,warp,relay,trail,thump,sort,lantern,glyph,page,gate])control.disabled=true;
void committed;void draft;
