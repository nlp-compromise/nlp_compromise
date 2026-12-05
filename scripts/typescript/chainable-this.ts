import nlp from 'compromise'
import type View from 'compromise/view/one'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const nouns = nlp('cats').nouns()
const tagged = nouns.tag('Animal')
type Tagged = Expect<Equal<typeof tagged, typeof nouns>>
tagged.toPlural()

const safelyTagged = nouns.tagSafe('Animal')
type SafelyTagged = Expect<Equal<typeof safelyTagged, typeof nouns>>
safelyTagged.toPlural()

const untagged = nouns.unTag('Animal')
type Untagged = Expect<Equal<typeof untagged, typeof nouns>>
untagged.toPlural()

const computed = nouns.compute('normal')
type Computed = Expect<Equal<typeof computed, typeof nouns>>
computed.toPlural()

const cached = nouns.cache()
type Cached = Expect<Equal<typeof cached, typeof nouns>>
cached.toPlural()

const uncached = nouns.uncache()
type Uncached = Expect<Equal<typeof uncached, typeof nouns>>
uncached.toPlural()

const frozen = nouns.freeze()
type Frozen = Expect<Equal<typeof frozen, typeof nouns>>
frozen.toPlural()

const verbs = nlp('walks').verbs()
verbs.forEach((m, i) => {
  type Match = Expect<Equal<typeof m, View>>
  type Index = Expect<Equal<typeof i, number>>
  m.text()
})

declare const view: View
type PlainTag = Expect<Equal<ReturnType<typeof view.tag>, View>>
type PlainTagSafe = Expect<Equal<ReturnType<typeof view.tagSafe>, View>>
type PlainUnTag = Expect<Equal<ReturnType<typeof view.unTag>, View>>
type PlainCompute = Expect<Equal<ReturnType<typeof view.compute>, View>>
type PlainCache = Expect<Equal<ReturnType<typeof view.cache>, View>>
type PlainUncache = Expect<Equal<ReturnType<typeof view.uncache>, View>>
type PlainFreeze = Expect<Equal<ReturnType<typeof view.freeze>, View>>

interface PluginMethods {
  pluginMethod(): string
}
declare const plugin: nlp.TypedPlugin<PluginMethods>
const pluginView = nlp.extend(plugin)('cats').tag('Animal')
type PluginView = Expect<Equal<ReturnType<typeof pluginView.pluginMethod>, string>>
pluginView.pluginMethod()
