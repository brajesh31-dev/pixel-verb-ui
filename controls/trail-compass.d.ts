/** Optional TypeScript contract for the standalone runtime module. */
export interface TrailCoordinate {x:number;y:number;}
export declare class TrailCompass extends HTMLElement {
  get value():TrailCoordinate;
  set value(value:TrailCoordinate);
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-trail-compass": TrailCompass;
} }
