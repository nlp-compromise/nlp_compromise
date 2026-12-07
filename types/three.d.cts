import type esmNlp from './three.d.ts' with { 'resolution-mode': 'import' }

declare const nlp: typeof esmNlp
declare namespace nlp {
  export type TypedPlugin<Methods extends object> = esmNlp.TypedPlugin<Methods>
  export type Extending<P extends esmNlp.TypedPlugin<object>, Methods extends object> = esmNlp.Extending<P, Methods>
  export type ExtendingAll<Ps extends readonly esmNlp.TypedPlugin<object>[], Methods extends object> = esmNlp.ExtendingAll<Ps, Methods>
  export type Extended<Methods extends object> = esmNlp.Extended<Methods>
  export type PluginInput = esmNlp.PluginInput
}

export = nlp
