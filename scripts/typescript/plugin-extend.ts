import nlp from 'compromise'
import one from 'compromise/one'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

interface DatesMethods {
  dates(): { get(): string[] }
}
interface StatsMethods {
  ngrams(): number[]
}
interface OneMethods {
  tokens(): string[]
}
interface MoreMethods {
  more(): boolean
}

declare const datesLike: nlp.TypedPlugin<DatesMethods>
declare const statsLike: nlp.TypedPlugin<StatsMethods>
declare const oneLike: one.TypedPlugin<OneMethods>

const extended = nlp.extend(datesLike)
const dates = extended('next friday').dates().get()
extended('walked').verbs()
const more = extended<MoreMethods>('hello').more()
const version = extended.version
extended.lazy('hello')
extended.world()
extended.addWords({ friday: 'Date' })
type DatesResult = Expect<Equal<typeof dates, string[]>>
type MoreResult = Expect<Equal<typeof more, boolean>>
type VersionResult = Expect<Equal<typeof version, string>>

const chained = extended.extend(statsLike)('hello')
const chainedDates = chained.dates().get()
const chainedNgrams = chained.ngrams()
type ChainedDatesResult = Expect<Equal<typeof chainedDates, string[]>>
type ChainedStatsResult = Expect<Equal<typeof chainedNgrams, number[]>>

const plugged = nlp.plugin(datesLike)('tomorrow').dates().get()
const pluginChained = extended.plugin(statsLike)('hello')
type PluginResult = Expect<Equal<typeof plugged, string[]>>
type PluginChainedDatesResult = Expect<Equal<ReturnType<typeof pluginChained.dates>['get'], () => string[]>>
type PluginChainedStatsResult = Expect<Equal<ReturnType<typeof pluginChained.ngrams>, number[]>>

const oneExtended = one.extend(oneLike)
const tokens = oneExtended('hello').tokens()
oneExtended.tokenize('hello')
type OneResult = Expect<Equal<typeof tokens, string[]>>

const untyped = nlp.extend({})
const legacy: { anything: true } = untyped
legacy.anything

// @ts-expect-error undeclared plugin methods are not available
extended('hello').ngrams()

// the published compromise-dates declarations
type DatesPlugin = typeof import('../../plugins/dates/types/index.js').default
declare const datePlugin: DatesPlugin
const realDates = nlp.extend(datePlugin)('the second monday of february').dates().get()
type RealDatesResult = Expect<Equal<typeof realDates, import('../../plugins/dates/types/index.js').DateJSON[]>>

// a plugin typed as any keeps the old any result
declare const anyPlugin: any
const anyExtended = nlp.extend(anyPlugin)
const anyLegacy: { anything: true } = anyExtended
anyLegacy.anything

// views from tokenize() and lazy() share the patched prototype
const tokenized = extended.tokenize('next friday').dates().get()
const lazied = extended.lazy('next friday').dates().get()
type TokenizeResult = Expect<Equal<typeof tokenized, string[]>>
type LazyResult = Expect<Equal<typeof lazied, string[]>>

// an untyped plugin with world methods still returns any
const worldMethods = nlp.extend({ methods: { one: { kermit: () => 1 } }, api: () => {} })
const worldLegacy: { anything: true } = worldMethods
worldLegacy.anything

// plugin objects are still checked against Plugin
// @ts-expect-error misspelled plugin keys are rejected
nlp.extend({ words: { kermit: 'FirstName' }, tagz: {} })

// plugin authors can still write a TypedPlugin object
const authored: nlp.TypedPlugin<{ shout(): string }> = { methods: { shout: () => 'HI' }, api: () => {} }
const shouted = nlp.extend(authored)('hi').shout()
type AuthoredResult = Expect<Equal<typeof shouted, string>>

// a later plugin replaces a same-named method, as the prototype patch does
declare const first: nlp.TypedPlugin<{ score(): string }>
declare const second: nlp.TypedPlugin<{ score(): number }>
const score = nlp.extend(first).extend(second)('hi').score()
type ScoreResult = Expect<Equal<typeof score, number>>

// with a union, only one branch is installed, so neither method is assumed
declare const either: nlp.TypedPlugin<{ a(): 1 }> | nlp.TypedPlugin<{ b(): 2 }>
// @ts-expect-error a() may not be installed
nlp.extend(either)('x').a()
