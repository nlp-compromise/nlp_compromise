import nlp from 'compromise'
import type View from 'compromise/view/one'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const nouns = nlp('cats').nouns()

const lowerCased = nouns.toLowerCase()
type LowerCased = Expect<Equal<typeof lowerCased, typeof nouns>>
lowerCased.toPlural()

const upperCased = nouns.toUpperCase()
type UpperCased = Expect<Equal<typeof upperCased, typeof nouns>>
upperCased.toPlural()

const titleCased = nouns.toTitleCase()
type TitleCased = Expect<Equal<typeof titleCased, typeof nouns>>
titleCased.toPlural()

const camelCased = nouns.toCamelCase()
type CamelCased = Expect<Equal<typeof camelCased, typeof nouns>>
camelCased.toPlural()

const trimmed = nouns.trim()
type Trimmed = Expect<Equal<typeof trimmed, typeof nouns>>
trimmed.toPlural()

const hyphenated = nouns.hyphenate()
type Hyphenated = Expect<Equal<typeof hyphenated, typeof nouns>>
hyphenated.toPlural()

const dehyphenated = nouns.dehyphenate()
type Dehyphenated = Expect<Equal<typeof dehyphenated, typeof nouns>>
dehyphenated.toPlural()

const deHyphenated = nouns.deHyphenate()
type DeHyphenated = Expect<Equal<typeof deHyphenated, typeof nouns>>
deHyphenated.toPlural()

const quotations = nouns.toQuotations()
type Quotations = Expect<Equal<typeof quotations, typeof nouns>>
quotations.toPlural()

const quotation = nouns.toQuotation()
type Quotation = Expect<Equal<typeof quotation, typeof nouns>>
quotation.toPlural()

const parentheses = nouns.toParentheses()
type Parentheses = Expect<Equal<typeof parentheses, typeof nouns>>
parentheses.toPlural()

const debugged = nouns.debug()
type Debugged = Expect<Equal<typeof debugged, typeof nouns>>
debugged.toPlural()

declare const view: View
type PlainLowerCase = Expect<Equal<ReturnType<typeof view.toLowerCase>, View>>
type PlainUpperCase = Expect<Equal<ReturnType<typeof view.toUpperCase>, View>>
type PlainTitleCase = Expect<Equal<ReturnType<typeof view.toTitleCase>, View>>
type PlainCamelCase = Expect<Equal<ReturnType<typeof view.toCamelCase>, View>>
type PlainTrim = Expect<Equal<ReturnType<typeof view.trim>, View>>
type PlainHyphenate = Expect<Equal<ReturnType<typeof view.hyphenate>, View>>
type PlainDehyphenate = Expect<Equal<ReturnType<typeof view.dehyphenate>, View>>
type PlainDeHyphenate = Expect<Equal<ReturnType<typeof view.deHyphenate>, View>>
type PlainQuotations = Expect<Equal<ReturnType<typeof view.toQuotations>, View>>
type PlainQuotation = Expect<Equal<ReturnType<typeof view.toQuotation>, View>>
type PlainParentheses = Expect<Equal<ReturnType<typeof view.toParentheses>, View>>
type PlainDebug = Expect<Equal<ReturnType<typeof view.debug>, View>>
