/** Optional TypeScript contract for the standalone runtime module. */
export interface GateInterval {start:number;end:number;}
export declare class TwinGate extends HTMLElement {
  get value():GateInterval;
  set value(value:GateInterval);
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-twin-gate": TwinGate;
} }
