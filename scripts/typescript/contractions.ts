import nlp from 'compromise'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp("we're ready")
const contractions = doc.contractions()

const nth = doc.contractions(0)
type NthContraction = Expect<Equal<typeof nth, typeof contractions>>

const expanded = contractions.expand()
type Expanded = Expect<Equal<typeof expanded, typeof contractions>>

const sentences = nlp('we are ready.').sentences()
const contracted = sentences.contract()
type Contracted = Expect<Equal<typeof contracted, typeof sentences>>

contracted.toPastTense()
