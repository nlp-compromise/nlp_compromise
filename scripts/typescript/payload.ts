import nlp from 'compromise'
import one from 'compromise/one'
import two from 'compromise/two'
import type { Payload } from '../../plugins/payload/types/index.js'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T
type IsAny<T> = 0 extends (1 & T) ? true : false

type View = ReturnType<typeof nlp>
type PayloadPlugin = typeof import('../../plugins/payload/types/index.js').default
type ExportedPayload = Expect<Equal<Payload<string>['val'], string>>
type ExportedDefaultMatch = Expect<Equal<Payload<string>['match'], View>>

declare const payload: PayloadPlugin
const doc = nlp.extend(payload)('Kermit plays guitar')

const added = doc.addPayload(match => {
  type Match = Expect<Equal<typeof match, typeof doc>>
  return { name: match.text() }
})
type Added = Expect<Equal<typeof added, typeof doc>>

const valuePayloads = doc.addPayload({ instrument: 'guitar' }).getPayloads()
declare const unionValue: string | (() => number)
doc.addPayload(unionValue)
doc.addPayload('guitar')
doc.addPayload(42)
doc.addPayload(['guitar'])
doc.addPayload(match => match.getPayloads())
doc.getPayloads()[0].match.addPayload(1)
const cleared = doc.clearPayloads()
type Cleared = Expect<Equal<typeof cleared, typeof doc>>

const defaultPayloads = doc.getPayloads()
type DefaultValue = Expect<IsAny<(typeof defaultPayloads)[number]['val']>>
type PayloadMatch = Expect<Equal<(typeof defaultPayloads)[number]['match'], typeof doc>>
type ExportedPayloadMatch = Expect<Equal<Payload<string, typeof doc>['match'], typeof doc>>

interface OtherMethods {
  otherMethod(): number
}
declare const otherTypedPlugin: nlp.TypedPlugin<OtherMethods>
const chainedDoc = nlp.extend(payload).extend(otherTypedPlugin)('Kermit plays guitar')
const chainedAdded = chainedDoc.addPayload(match => {
  type Match = Expect<Equal<typeof match, typeof chainedDoc>>
  return match.otherMethod()
})
type ChainedAdded = Expect<Equal<typeof chainedAdded, typeof chainedDoc>>
chainedAdded.getPayloads()
chainedAdded.otherMethod()
chainedAdded.getPayloads()[0].match.otherMethod()

const oneExtended = one.extend(payload)
const oneDoc = oneExtended('x')
const oneCleared = one.extend(payload)('x').addPayload({ a: 1 }).clearPayloads()
type OneCleared = Expect<Equal<typeof oneCleared, typeof oneDoc>>

const twoExtended = two.extend(payload)
const twoDoc = twoExtended('x')
const twoAdded = two.extend(payload)('x').addPayload(1)
type TwoAdded = Expect<Equal<typeof twoAdded, typeof twoDoc>>

// @ts-expect-error callback parameters must be the caller's view type
doc.addPayload((match: string) => match.length)
// @ts-expect-error payload callbacks expose only real methods
doc.addPayload(match => match.notARealMethod())

void [valuePayloads, cleared, oneCleared, twoAdded]
