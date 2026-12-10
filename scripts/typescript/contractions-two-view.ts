import nlp from 'compromise'
import one from 'compromise/one'
import two from 'compromise/two'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const contractions = nlp("we're ready").contractions()
const contracted = contractions.contract()
type Contracted = Expect<Equal<typeof contracted, typeof contractions>>
const expanded = contractions.expand()
type Expanded = Expect<Equal<typeof expanded, typeof contractions>>
const nested = contractions.contractions()
type Nested = Expect<Equal<typeof nested, typeof contractions>>
const confidence: number = contractions.confidence()
const swapped: string = contractions.swap('be', 'seem').text()

const twoContractions = two("we're ready").contractions()
const twoContracted = twoContractions.contract()
type TwoContracted = Expect<Equal<typeof twoContracted, typeof twoContractions>>
twoContractions.confidence()
twoContractions.swap('be', 'seem')

// @ts-expect-error
one("we're ready").contractions()
void [contracted, expanded, nested, confidence, swapped, twoContracted]
