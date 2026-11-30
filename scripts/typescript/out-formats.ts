import nlp from 'compromise'
import type View from 'compromise/view/one'
import type { outMethods } from 'compromise/misc'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T
type IsAny<T> = 0 extends (1 & T) ? true : false

const doc = nlp('Kermit walks to work')

type OutArgs = Parameters<typeof doc.out>
const noArgs: OutArgs = []
const undefinedArg: OutArgs = [undefined]
const knownArg: OutArgs = ['array']

const textResults = [
  doc.out(),
  doc.out('text'),
  doc.out('normal'),
  doc.out('root'),
  doc.out('machine'),
  doc.out('reduced'),
  doc.out('hash'),
  doc.out('md5'),
  doc.out('spec'),
  doc.out('best-tag'),
]
type TextResult = Expect<Equal<(typeof textResults)[number], string>>

declare const stringFormat: string
declare const knownFormat: outMethods
const dynamicStringResult = doc.out(stringFormat)
const dynamicKnownResult = doc.out(knownFormat)
function render(fmt?: outMethods) {
  return doc.out(fmt)
}
const optionalKnownResult = render()
type DynamicStringResult = Expect<IsAny<typeof dynamicStringResult>>
type DynamicKnownResult = Expect<IsAny<typeof dynamicKnownResult>>
type OptionalKnownResult = Expect<IsAny<typeof optionalKnownResult>>

// @ts-expect-error misspelled format names do not compile
doc.out('jsno')

const arrayResults = [doc.out('array'), doc.out('terms')]
type ArrayResult = Expect<Equal<(typeof arrayResults)[number], string[]>>

const frequencyResults = [doc.out('freq'), doc.out('frequency'), doc.out('topk')]
type FrequencyResult = Expect<Equal<(typeof frequencyResults)[number], { normal: string, count: number }[]>>

const tags = doc.out('tags')
type TagsResult = Expect<Equal<typeof tags, Record<string, string[]>[]>>

const jsonResults = [doc.out('json'), doc.out('offset'), doc.out('offsets')]
type JsonResult = Expect<Equal<(typeof jsonResults)[number], any[]>>

const debug = doc.out('debug')
type DebugResult = Expect<Equal<typeof debug, typeof doc>>
nlp('Kermit walks').out('debug').nouns()

const custom = doc.out({ '#Person': (match: View) => match.text() })
type CustomResult = Expect<Equal<typeof custom, string>>

// @ts-expect-error array output is not a number
const invalidNumber: number = doc.out('array')
