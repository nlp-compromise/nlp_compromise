import nlp from 'compromise'
import type View from 'compromise/view/one'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp('cats')
const nouns = doc.nouns()

const unfrozenNouns = nouns.unfreeze()
type UnfrozenNouns = Expect<Equal<typeof unfrozenNouns, typeof nouns>>
unfrozenNouns.toPlural()

const notX = doc.not('x')
type NotX = Expect<Equal<typeof notX, View>>

const differenceX = doc.difference('x', {})
type DifferenceX = Expect<Equal<typeof differenceX, View>>

const customCompute = doc.compute((v) => {
  v.text()
})
type CustomCompute = Expect<Equal<typeof customCompute, typeof doc>>

const namedCompute = doc.compute('freeze')
type NamedCompute = Expect<Equal<typeof namedCompute, typeof doc>>

// @ts-expect-error compute requires a method name, list, or function
doc.compute(5)

const nounsCompute = nouns.compute((v) => {
  v.toPlural()
})
type NounsCompute = Expect<Equal<typeof nounsCompute, typeof nouns>>

// a subclass view is still assignable to View
const asView: View = nouns.unfreeze()
asView.text()
