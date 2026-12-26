/** Optional TypeScript contract for the standalone rotary UI control. */
export interface OrbitDialDetail {value:number;}
export declare class OrbitDial extends HTMLElement {
  value:number;
  disabled:boolean;
}
declare global {interface HTMLElementTagNameMap {"pv-orbit-dial":OrbitDial;}}
