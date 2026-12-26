/** Optional TypeScript contract for the standalone runtime module. */
export type Pocket = 'leaf'|'spark'|'orb'|'shell';
export interface WarpPocketDetail {value:Pocket;}
export declare class WarpPocket extends HTMLElement {
  value:Pocket;
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-warp-pocket": WarpPocket;
} }
