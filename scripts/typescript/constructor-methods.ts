import nlp from 'compromise'
import one from 'compromise/one'
import two from 'compromise/two'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const nlpTags = nlp.addTags({ Muppet: { isA: 'Person' } })
const nlpVerbose = nlp.verbose(false)
const nlpTypeahead = nlp.typeahead(['kermit'])
type NlpTags = Expect<Equal<typeof nlpTags, typeof nlp>>
type NlpVerbose = Expect<Equal<typeof nlpVerbose, typeof nlp>>
type NlpTypeahead = Expect<Equal<typeof nlpTypeahead, typeof nlp>>

const oneTags = one.addTags({ Muppet: { isA: 'Person' } })
const oneVerbose = one.verbose(false)
const oneTypeahead = one.typeahead(['kermit'])
type OneTags = Expect<Equal<typeof oneTags, typeof one>>
type OneVerbose = Expect<Equal<typeof oneVerbose, typeof one>>
type OneTypeahead = Expect<Equal<typeof oneTypeahead, typeof one>>

const twoTags = two.addTags({ Muppet: { isA: 'Person' } })
const twoVerbose = two.verbose(false)
const twoTypeahead = two.typeahead(['kermit'])
type TwoTags = Expect<Equal<typeof twoTags, typeof two>>
type TwoVerbose = Expect<Equal<typeof twoVerbose, typeof two>>
type TwoTypeahead = Expect<Equal<typeof twoTypeahead, typeof two>>

const chained = nlp.addTags({}).typeahead(['x'])
type Chained = Expect<Equal<typeof chained, typeof nlp>>

interface PluginMethods {
  shout(): string
}
declare const typedPlugin: nlp.TypedPlugin<PluginMethods>
const extended = nlp.extend(typedPlugin)
const extendedTags = extended.addTags({})
const extendedVerbose = extended.verbose(false)
type ExtendedTags = Expect<Equal<typeof extendedTags, typeof extended>>
type ExtendedVerbose = Expect<Equal<typeof extendedVerbose, typeof extended>>
extendedTags('hello').shout()
extendedVerbose('hello').shout()

nlp.typeahead(['one', 'two'], { safe: false, min: 2 })
one.typeahead({ kermit: 'FirstName' }, { safe: true })
two.typeahead(['three'], { min: 1 })
nlp.typeahead(['kermit'], { max: 4 })
const noWords = nlp.typeahead()
type NoWords = Expect<Equal<typeof noWords, typeof nlp>>

// @ts-expect-error min must be a number
nlp.typeahead(['x'], { min: 'x' })

const addWordsResult = nlp.addWords({ kermit: 'FirstName' })
// @ts-expect-error addWords returns void, not the nlp constructor
addWordsResult('hello')

const { addTags } = nlp
// @ts-expect-error addTags needs nlp as its this
addTags({})
