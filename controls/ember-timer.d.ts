/** Optional TypeScript contract for the standalone local countdown. */
export interface EmberTimerValue {duration:number;remaining:number;running:boolean;}
export declare class EmberTimer extends HTMLElement {
  get value():EmberTimerValue;
  /** Restores a paused snapshot. Host must use the native Start button to resume. */
  set value(value:EmberTimerValue);
  seconds:number;
  disabled:boolean;
}
declare global {interface HTMLElementTagNameMap {"pv-ember-timer":EmberTimer;}}
