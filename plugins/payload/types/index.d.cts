import type esmPlugin from './index.d.ts' with { 'resolution-mode': 'import' }
import type * as types from './index.d.ts' with { 'resolution-mode': 'import' }

declare const plugin: typeof esmPlugin
declare namespace plugin {
  export type Payload<V = any, M = types.Payload['match']> = types.Payload<V, M>
  export type PayloadMethods = types.PayloadMethods
}

export = plugin
