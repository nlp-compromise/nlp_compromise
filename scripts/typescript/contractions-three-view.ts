import nlp from 'compromise'
import three from 'compromise/three'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const contractions = nlp("we're ready").contractions()
contractions.nouns()
contractions.sentences()
contractions.verbs().toPastTense()

const expanded = contractions.expand()
type Expanded = Expect<Equal<typeof expanded, typeof contractions>>
expanded.nouns()

const contracted = contractions.contract()
type Contracted = Expect<Equal<typeof contracted, typeof contractions>>
contracted.nouns()

const nth = nlp("we're ready and they're waiting").contractions(1)
nth.verbs()

three("we're ready").contractions().sentences()

// @ts-expect-error
contractions.toPastTense()

// @ts-expect-error
contractions.notAMethod()
void [expanded, contracted, nth]
