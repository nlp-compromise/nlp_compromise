import nlp from 'compromise'
import type View from 'compromise/view/two'
import type {
  FractionParse,
  NounParse,
  NumberParse,
  PeopleParse,
  VerbParse,
} from 'compromise/view/three'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp('Dr. Ada Lovelace counted three small cats and one half, then walked away.')

const nouns = doc.nouns().parse()
type Nouns = Expect<Equal<typeof nouns, NounParse[]>>
const nounResults: NounParse[] = nouns.map(p => p)
const nounRoot: View = nouns[0].root
const plural: boolean = nouns[0].isPlural
const nounObjects: object[] = nouns
const nounAnys: any[] = nouns
// @ts-expect-error noun parse results have no pluralized key
nouns[0].pluralized
// @ts-expect-error noun roots are views, not strings
const textRoot: string = nouns[0].root

const numbers = doc.numbers().parse()
type Numbers = Expect<Equal<typeof numbers, NumberParse[]>>
const value: number | null = numbers[0].num
const ordinal: boolean | undefined = numbers[0].isOrdinal
const numberObjects: object[] = numbers
const numberAnys: any[] = numbers
// @ts-expect-error number parse results have no misspelled suffix
numbers[0].sufix
// @ts-expect-error numeric values are not strings
const stringValue: string = numbers[0].num

const fractions = doc.fractions().parse()
type Fractions = Expect<Equal<typeof fractions, Array<FractionParse | null>>>
const fraction = fractions[0]
if (fraction !== null) {
  const numerator: number = fraction.numerator
  const decimal: number | undefined = fraction.decimal
  // @ts-expect-error fractions have no divisor key
  fraction.divisor
  // @ts-expect-error denominators are numbers
  const denominator: string = fraction.denominator
  void [numerator, decimal, denominator]
}

const people = doc.people().parse(0)
type People = Expect<Equal<typeof people, PeopleParse[]>>
const firstName: View = people[0].firstName
const peopleObjects: object[] = people
const peopleAnys: any[] = people
// @ts-expect-error people parse results have no middleName key
people[0].middleName
// @ts-expect-error names are views, not strings
const lastName: string = people[0].lastName

const verbs = doc.verbs().parse()
type Verbs = Expect<Equal<typeof verbs, VerbParse[]>>
const verbResults: VerbParse[] = verbs.map(p => p)
const auxiliary: View = verbs[0].auxiliary
const preAdverbs: View = verbs[0].adverbs.pre
const particle: View = verbs[0].phrasal.particle
const verbObjects: object[] = verbs
const verbAnys: any[] = verbs
// @ts-expect-error verb parse results have no tense key
verbs[0].tense
// @ts-expect-error auxiliary is a view, not a boolean
const hasAuxiliary: boolean = verbs[0].auxiliary

void [
  nounResults,
  nounRoot,
  plural,
  nounObjects,
  nounAnys,
  textRoot,
  value,
  ordinal,
  numberObjects,
  numberAnys,
  stringValue,
  firstName,
  peopleObjects,
  peopleAnys,
  lastName,
  verbResults,
  auxiliary,
  preAdverbs,
  particle,
  verbObjects,
  verbAnys,
  hasAuxiliary,
]
