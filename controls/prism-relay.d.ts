/** Optional TypeScript contract for the standalone runtime module. */
export interface PrismRelayDetail {checked:boolean;}
export declare class PrismRelay extends HTMLElement {
  checked:boolean;
  value:string;
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-prism-relay": PrismRelay;
} }
