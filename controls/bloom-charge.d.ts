/** Optional TypeScript contract for the standalone runtime module. */
export interface BloomChargeDetail {value:number;}
export interface BloomChargePreviewDetail {value:number;}
export declare class BloomCharge extends HTMLElement {
  value:number;
  readonly draft:number;
  disabled:boolean;
  commit():boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-bloom-charge": BloomCharge;
} }
