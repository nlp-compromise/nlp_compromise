import type esmPlugin from './index.d.ts' with { 'resolution-mode': 'import' }
import type * as types from './index.d.ts' with { 'resolution-mode': 'import' }

declare const plugin: typeof esmPlugin
declare namespace plugin {
  export type SyllablesOptions = types.SyllablesOptions
  export type SpeechMethods = types.SpeechMethods
}

export = plugin
