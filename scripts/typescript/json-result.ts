import nlp from 'compromise'
import type { JsonOffset, JsonProps, JsonResult, JsonTerm } from 'compromise/misc'
import type { MoneyJson } from 'compromise/view/three'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T
type IsAny<T> = 0 extends (1 & T) ? true : false

const doc = nlp('Kermit walks to work')
const result = doc.json()
type Result = Expect<Equal<typeof result, JsonResult[]>>
type ResultIsNotAny = Expect<Equal<IsAny<typeof result>, false>>
type ElementIsNotAny = Expect<Equal<IsAny<(typeof result)[number]>, false>>
type Text = Expect<Equal<(typeof result)[number]['text'], string>>
type Terms = Expect<Equal<(typeof result)[number]['terms'], JsonTerm[]>>
type Tags = Expect<Equal<(typeof result)[number]['terms'][number]['tags'], string[]>>
type TermText = Expect<Equal<(typeof result)[number]['terms'][number]['text'], string>>
type TermPre = Expect<Equal<(typeof result)[number]['terms'][number]['pre'], string>>
type TermPost = Expect<Equal<(typeof result)[number]['terms'][number]['post'], string>>
type TermNormal = Expect<Equal<(typeof result)[number]['terms'][number]['normal'], string>>

const stringResult = doc.json('text')
type StringResult = Expect<Equal<typeof stringResult, JsonResult[]>>
const undefinedResult = doc.json(undefined)
type UndefinedResult = Expect<Equal<typeof undefinedResult, JsonResult[]>>

function forward(options?: JsonProps) {
  return doc.json(options)
}
type ForwardedResult = Expect<Equal<ReturnType<typeof forward>, JsonResult[]>>

declare const unionOptions: JsonProps | string
const unionResult = doc.json(unionOptions)
type UnionResult = Expect<Equal<typeof unionResult, JsonResult[]>>

// @ts-expect-error text is not a number
const invalidText: number = result[0].text
// @ts-expect-error term tags are arrays, not Sets
result[0].terms[0].tags.has('Noun')

const options = { offset: true }
doc.json(options)[0].offset.start
doc.sentences().json()[0].sentence.subject
const reduced: string = doc.json({ reduced: true })[0].reduced
const normal: string = doc.adjectives().json()[0].normal
doc.nouns().json()[0].noun.adjectives
doc.json()[0].terms[0].index[0]

// results can still be given your own row type, which the call infers from the target
const rows: { normal: string }[] = doc.json({ normal: true })
const sentenceRows: { sentence: { subject: string } }[] = doc.sentences().json()
function normals(): { normal: string }[] {
  return doc.json({ normal: true })
}
const explicitRows = doc.json<{ normal: string }>({ normal: true })
type ExplicitRows = Expect<Equal<typeof explicitRows, { normal: string }[]>>
// @ts-expect-error a result is an object, not a string
const notObjects: string[] = doc.json()
// a row type written on a callback is not inferred: pass it to json() instead
doc.json<{ normal: string }>({ normal: true }).map((o: { normal: string }) => o.normal)
// @ts-expect-error JsonResult does not declare normal
doc.json({ normal: true }).map((o: { normal: string }) => o.normal)
type JsonReturn = Expect<Equal<ReturnType<typeof doc.json>, JsonResult[]>>
type MoneyReturn = Expect<Equal<ReturnType<ReturnType<typeof doc.money>['json']>, MoneyJson[]>>
type ReturnText = Expect<Equal<ReturnType<typeof doc.json>[number]['text'], string>>
const mapped = doc.map(m => m.json(), [])
type Mapped = Expect<Equal<typeof mapped, JsonResult[][] | never[]>>

const outJson = doc.out('json')
type OutJson = Expect<Equal<typeof outJson, JsonResult[]>>
const outOffset = doc.out('offset')
type OutOffset = Expect<Equal<(typeof outOffset)[number]['offset'], JsonOffset>>

const moneyJson = doc.money().json()
type MoneyDefault = Expect<Equal<typeof moneyJson, MoneyJson[]>>
const moneyResults: JsonResult[] = moneyJson
const money: { money: { currency: string, num: number } }[] = moneyJson
type MoneyText = Expect<Equal<(typeof moneyJson)[number]['text'], string>>
const moneyText: string = doc.money().json()[0].text
const moneyRows: { text: string, money: { num: number } }[] = doc.money().json()
// @ts-expect-error extra MoneyJson keys remain unknown
doc.money().json()[0].mony.num

type ParagraphsPlugin = typeof import('../../plugins/paragraphs/types/index.js').default
declare const paragraphsPlugin: ParagraphsPlugin
const paragraphJson = nlp.extend(paragraphsPlugin)('one\n\ntwo').paragraphs().json()
// paragraphs().json() returns one array per paragraph, so it stays loose
type ParagraphJson = Expect<IsAny<typeof paragraphJson>>
// a paragraph view is still a View
const paragraphView: ReturnType<typeof nlp> = nlp.extend(paragraphsPlugin)('one\n\ntwo').paragraphs()

void [invalidText, reduced, normal, moneyResults, money, moneyText, paragraphView, rows, sentenceRows, normals, notObjects, moneyRows]
