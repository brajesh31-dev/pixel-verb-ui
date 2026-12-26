/** Optional TypeScript contract for the standalone runtime module. */
export interface CometPageDetail {value:number;pages:number;}
export declare class CometPage extends HTMLElement {
  value:number;
  pages:number;
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-comet-page": CometPage;
} }
