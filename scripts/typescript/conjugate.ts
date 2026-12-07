import nlp from 'compromise'
import type {
  AdjectiveConjugation,
  AdverbConjugation,
  NounConjugation,
  VerbConjugation,
} from 'compromise/view/three'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp('walk quickly and be unique')

const verbs = doc.verbs().conjugate()
type Verbs = Expect<Equal<typeof verbs, VerbConjugation[]>>
const infinitive: string = verbs[0].Infinitive
const pastTense: string = verbs[0].PastTense
const presentTense: string = verbs[0].PresentTense
const gerund: string = verbs[0].Gerund
type FutureTense = Expect<Equal<VerbConjugation['FutureTense'], string | undefined>>
type Participle = Expect<Equal<VerbConjugation['Participle'], string | undefined>>
doc.verbs().conjugate(0)
// @ts-expect-error conjugations do not have a misspelled tense
verbs[0].PastTenze

// @ts-expect-error Infinitive is required
const verbWithoutInfinitive: VerbConjugation = {
  PastTense: 'walked',
  PresentTense: 'walks',
  Gerund: 'walking',
}

const nouns = nlp('cats and sheep').nouns().conjugate()
type Nouns = Expect<Equal<typeof nouns, NounConjugation[]>>
const singular: string = nouns[0].Singular
type Plural = Expect<Equal<NounConjugation['Plural'], string | undefined>>
nlp('cat').nouns().conjugate(0)
// @ts-expect-error conjugations do not have a misspelled form
nouns[0].Singlar

// @ts-expect-error Singular is required
const nounWithoutSingular: NounConjugation = {}

const adjectives = doc.adjectives().conjugate()
type Adjectives = Expect<Equal<typeof adjectives, AdjectiveConjugation[]>>
const adjective: string = adjectives[0].Adjective
const comparative: string = adjectives[0].Comparative
const superlative: string = adjectives[0].Superlative
const adjectiveNoun: string = adjectives[0].Noun
const adjectiveAdverb: string = adjectives[0].Adverb
doc.adjectives().conjugate(0)
// @ts-expect-error conjugations do not have a misspelled form
adjectives[0].Superlativ

// @ts-expect-error Adverb is required
const adjectiveWithoutAdverb: AdjectiveConjugation = {
  Adjective: 'quick',
  Comparative: 'quicker',
  Superlative: 'quickest',
  Noun: 'quickness',
}

const adverbs = doc.adverbs().conjugate()
type Adverbs = Expect<Equal<typeof adverbs, AdverbConjugation[]>>
const adverb: string = adverbs[0].Adverb
const adverbAdjective: string = adverbs[0].Adjective
doc.adverbs().conjugate(0)
// @ts-expect-error conjugations do not have a misspelled form
adverbs[0].Adjectiv

// @ts-expect-error Adjective is required
const adverbWithoutAdjective: AdverbConjugation = {
  Adverb: 'quickly',
}

void [
  infinitive,
  pastTense,
  presentTense,
  gerund,
  verbWithoutInfinitive,
  singular,
  nounWithoutSingular,
  adjective,
  comparative,
  superlative,
  adjectiveNoun,
  adjectiveAdverb,
  adjectiveWithoutAdverb,
  adverb,
  adverbAdjective,
  adverbWithoutAdjective,
]
