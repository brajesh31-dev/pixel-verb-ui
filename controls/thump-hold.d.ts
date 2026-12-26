/** Optional TypeScript contract for the standalone runtime module. */
export interface ThumpHoldDetail {confirmed:boolean;value:string|null;}
export declare class ThumpHold extends HTMLElement {
  confirmed:boolean;
  value:string;
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-thump-hold": ThumpHold;
} }
