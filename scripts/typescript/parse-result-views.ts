import nlp from 'compromise'
import type Three from 'compromise/view/three'
import type {
  NounParse,
  Numbers,
  PeopleParse,
  SentenceParse,
  VerbParse,
} from 'compromise/view/three'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp('Dr. Ada Lovelace and three small cats quickly walked home.')

const noun: NounParse = doc.nouns().parse()[0]
type NounRoot = Expect<Equal<typeof noun.root, Three>>
type NounNumber = Expect<Equal<typeof noun.number, Numbers & Three>>
noun.determiner.determiners()
noun.adjectives.adverbs()
noun.number.get()
noun.number.toNumber()
noun.number.numbers()
noun.root.nouns()

const person: PeopleParse = doc.people().parse()[0]
type FirstName = Expect<Equal<typeof person.firstName, Three>>
person.firstName.people()
person.lastName.people()
person.honorific.honorifics()

const verb: VerbParse = doc.verbs().parse()[0]
type VerbRoot = Expect<Equal<typeof verb.root, Three>>
type PreAdverbs = Expect<Equal<typeof verb.adverbs.pre, Three>>
type PhrasalParticle = Expect<Equal<typeof verb.phrasal.particle, Three>>
verb.root.verbs()
verb.prefix.adverbs()
verb.adverbs.pre.adverbs()
verb.adverbs.post.adverbs()
verb.auxiliary.verbs()
verb.negative.adverbs()
verb.phrasal.verb.verbs()
verb.phrasal.particle.prepositions()

const sentence: SentenceParse = doc.sentences().parse()[0]
type Subject = Expect<Equal<typeof sentence.subj, Three>>
type SentenceVerb = Expect<Equal<typeof sentence.verb, Three>>
type SentencePredicate = Expect<Equal<typeof sentence.pred, Three>>
type SentenceTense = Expect<Equal<
  typeof sentence.grammar.tense,
  'PastTense' | 'PresentTense' | 'FutureTense' | null
>>
sentence.subj.nouns()
sentence.verb.verbs()
sentence.pred.nouns()
// @ts-expect-error sentence parse results use subj, not subject
sentence.subject
