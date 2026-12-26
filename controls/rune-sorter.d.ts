/** Optional TypeScript contract for the standalone runtime module. */
export type Rune = 'ember'|'moss'|'tide';
export interface RuneSorterDetail {value:Rune[];}
export declare class RuneSorter extends HTMLElement {
  get value():Rune[];
  set value(value:Rune[]);
  selected:Rune;
  disabled:boolean;
}
declare global { interface HTMLElementTagNameMap {
  "pv-rune-sorter": RuneSorter;
} }
