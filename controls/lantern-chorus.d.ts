/** Optional TypeScript contract for the standalone runtime module. */
export type Lantern = 'paper'|'signal'|'moon'|'amber';
export interface LanternChorusDetail {value:Lantern[];}
export declare class LanternChorus extends HTMLElement {
  get value():Lantern[];
  set value(value:Lantern[]);
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-lantern-chorus": LanternChorus;
} }
