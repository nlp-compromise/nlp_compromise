import nlp from 'compromise'
import one from 'compromise/one'
import two from 'compromise/two'
import type { Plugin, World } from 'compromise/misc'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T
type IsAny<T> = 0 extends (1 & T) ? true : false

interface AlphaMethods {
  alpha(): 'alpha'
  shared(): string
}
interface BetaMethods {
  beta(): 'beta'
  shared(): number
}

declare const alpha: nlp.TypedPlugin<AlphaMethods>
declare const beta: nlp.TypedPlugin<BetaMethods>

const extended = nlp.extend([alpha, beta])
const alphaResult = extended('hello').alpha()
const betaResult = extended('hello').beta()
const sharedResult = extended('hello').shared()
type AlphaResult = Expect<Equal<typeof alphaResult, 'alpha'>>
type BetaResult = Expect<Equal<typeof betaResult, 'beta'>>
type SharedResult = Expect<Equal<typeof sharedResult, number>>

const empty = nlp.extend([])
empty('hello').verbs()
// @ts-expect-error an empty tuple adds no methods
empty('hello').alpha()

const chained = nlp.extend([alpha]).extend([beta])('hello')
type ChainedAlpha = Expect<Equal<ReturnType<typeof chained.alpha>, 'alpha'>>
type ChainedBeta = Expect<Equal<ReturnType<typeof chained.beta>, 'beta'>>

const plugged = nlp.plugin([alpha, beta])('hello')
type PluginAlpha = Expect<Equal<ReturnType<typeof plugged.alpha>, 'alpha'>>
type PluginBeta = Expect<Equal<ReturnType<typeof plugged.beta>, 'beta'>>
type PluginShared = Expect<Equal<ReturnType<typeof plugged.shared>, number>>

const untyped = nlp.extend([alpha, { api: () => {} }])
type UntypedResult = Expect<IsAny<typeof untyped>>
const untypedLegacy: { anything: true } = untyped
untypedLegacy.anything

declare const oneAlpha: one.TypedPlugin<AlphaMethods>
declare const twoBeta: two.TypedPlugin<BetaMethods>
const oneExtended = one.extend([oneAlpha, beta])('hello')
const twoExtended = two.plugin([alpha, twoBeta])('hello')
type OneAlpha = Expect<Equal<ReturnType<typeof oneExtended.alpha>, 'alpha'>>
type OneBeta = Expect<Equal<ReturnType<typeof oneExtended.beta>, 'beta'>>
type TwoAlpha = Expect<Equal<ReturnType<typeof twoExtended.alpha>, 'alpha'>>
type TwoBeta = Expect<Equal<ReturnType<typeof twoExtended.beta>, 'beta'>>

const readonlyTuple = [alpha, beta] as const
const readonlyShared = nlp.extend(readonlyTuple)('hello').shared()
type ReadonlyShared = Expect<Equal<typeof readonlyShared, number>>

declare const readonlyPlugins: readonly nlp.TypedPlugin<AlphaMethods>[]
const readonlyDynamic = nlp.extend(readonlyPlugins)
type ReadonlyDynamicResult = Expect<IsAny<typeof readonlyDynamic>>

declare const pluginArray: Plugin[]
const dynamic = nlp.extend(pluginArray)
type DynamicResult = Expect<IsAny<typeof dynamic>>

const mixed = nlp.extend([alpha, {}])
type MixedResult = Expect<IsAny<typeof mixed>>

// @ts-expect-error misspelled plugin keys keep the single-plugin diagnostic
nlp.extend({ methodz: {} })

const nested = nlp.extend([[alpha, beta]])
type NestedResult = Expect<IsAny<typeof nested>>

const afterArray = nlp.extend([alpha]).extend(beta)('hello').beta()
type AfterArray = Expect<Equal<typeof afterArray, 'beta'>>

const checked = { methods: { checked: () => true }, api: () => {} } satisfies nlp.TypedPlugin<{ checked(): boolean }>
const checkedResult = nlp.extend([checked])
type SatisfiesResult = Expect<IsAny<typeof checkedResult>>

const world: World = nlp.world()
const oneWorld: World = one.world()
const twoWorld: World = two.world()
world.methods
oneWorld.compute
twoWorld.hooks
type OneWorld = Expect<Equal<ReturnType<typeof one.world>, World>>
type TwoWorld = Expect<Equal<ReturnType<typeof two.world>, World>>
const currencies = nlp.world().model.three.decimalCurrencies
type Currencies = Expect<Equal<typeof currencies, Record<string, number>>>
