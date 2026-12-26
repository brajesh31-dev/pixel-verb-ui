/** Optional TypeScript contract for the standalone runtime module. */
export type Glyph = 'sun'|'leaf'|'wave'|'star';
export interface GlyphPressDetail {value:Glyph[];}
export declare class GlyphPress extends HTMLElement {
  get value():Glyph[];
  set value(value:Glyph[]);
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-glyph-press": GlyphPress;
} }
