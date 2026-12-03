import nlp from 'compromise'
import type View from 'compromise/view/one'
import type { JsonResult } from 'compromise/misc'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp('Kermit walks to work')

const strings = doc.map((m, i) => {
  type Index = Expect<Equal<typeof i, number>>
  return m.text()
})
type Strings = Expect<Equal<typeof strings, string[] | View>>

const stringsWithEmpty = doc.map(m => m.text(), [])
type StringElement = Expect<Equal<(typeof stringsWithEmpty)[number], string>>
const stringArray: string[] = doc.map(m => m.text(), [])

const objects = doc.map(m => ({ text: m.text() }))
type Objects = Expect<Equal<typeof objects, { text: string }[] | View>>

const nulls = doc.map(() => null)
type Nulls = Expect<Equal<typeof nulls, null[] | View>>

const views = doc.map(m => m)
type Views = Expect<Equal<typeof views, View>>

const undefinedViews = doc.map(() => undefined)
type UndefinedViews = Expect<Equal<typeof undefinedViews, View>>

const voidViews = doc.map(() => {})
type VoidViews = Expect<Equal<typeof voidViews, View>>

const filtered = doc.filter((m, i) => {
  type Index = Expect<Equal<typeof i, number>>
  return m.found
})
type Filtered = Expect<Equal<typeof filtered, View>>

const found = doc.find((m, i) => {
  type Index = Expect<Equal<typeof i, number>>
  return m.found
})
type Found = Expect<Equal<typeof found, View>>

const some = doc.some((m, i) => {
  type Index = Expect<Equal<typeof i, number>>
  return m.found
})
type Some = Expect<Equal<typeof some, boolean>>

const money = nlp('$5 and $6').money()
const cheap = money.filter((m, i) => {
  type Index = Expect<Equal<typeof i, number>>
  type Item = Expect<Equal<typeof m, typeof money>>
  return m.found
})
type Cheap = Expect<Equal<typeof cheap, typeof money>>

const each = doc.forEach((m, i) => {
  type Index = Expect<Equal<typeof i, number>>
  m.text()
})
type Each = Expect<Equal<typeof each, View>>

// @ts-expect-error map callbacks cannot return numbers
doc.map(() => 1)
// @ts-expect-error map callbacks cannot return booleans
doc.map(() => true)
// @ts-expect-error map callbacks cannot return bigints
doc.map(() => 1n)
// @ts-expect-error map callbacks cannot return symbols
doc.map(() => Symbol('x'))
declare const unknownValue: unknown
// @ts-expect-error map callbacks cannot return unknown values
doc.map(() => unknownValue)

// a generic wrapper needs the same bound as map()
function mapAnything<T>(fn: (m: View) => T) {
  // @ts-expect-error an unconstrained generic result may be a number
  return doc.map(fn)
}
function mapSupported<T extends string | object | null | undefined>(fn: (m: View) => T) {
  return doc.map(fn)
}
const wrapped = mapSupported(m => m.text())
type Wrapped = Expect<Equal<typeof wrapped, string[] | View>>

// a truthy emptyResult comes back as is, a falsy one gives an empty view
const stringEmpty = doc.map(m => m.text(), 'none')
type StringEmpty = Expect<Equal<typeof stringEmpty, string | string[] | View>>
const numberEmpty = doc.map(m => m.text(), 0)
type NumberEmpty = Expect<Equal<typeof numberEmpty, number | string[] | View>>
const nullEmpty = doc.map(m => m.text(), null)
type NullEmpty = Expect<Equal<typeof nullEmpty, string[] | View>>
const booleanEmpty = doc.map(m => m.terms(), false)
type BooleanEmpty = Expect<Equal<typeof booleanEmpty, true | View>>
const symbolEmpty = doc.map(m => m.text(), Symbol('none'))
type SymbolEmpty = Expect<Equal<typeof symbolEmpty, symbol | string[]>>
const unknownEmpty = doc.map(m => m.text(), unknownValue)
type UnknownEmpty = Expect<Equal<typeof unknownEmpty, unknown>>
declare const voidValue: void
const voidEmpty = doc.map(m => m.text(), voidValue)
type VoidEmpty = Expect<Equal<typeof voidEmpty, void | string[] | View>>
function forwardGeneric<G>(empty: G) {
  return doc.map(m => m.text(), empty)
}

// a known limit: callbacks returning functions still compile, though map() can't collect them
const functions = doc.map(() => () => 1)
type Functions = Expect<Equal<typeof functions, (() => 1)[] | View>>

const maybeStrings = doc.map(m => (m.found ? m.text() : undefined))
type MaybeStrings = Expect<Equal<typeof maybeStrings, (string | View)[] | View>>

const undefinedEmpty = doc.map(m => m.text(), undefined)
type UndefinedEmpty = Expect<Equal<typeof undefinedEmpty, string[] | View>>

declare const optionalEmpty: string[] | undefined
const forwarded = doc.map(m => m.text(), optionalEmpty)
type Forwarded = Expect<Equal<typeof forwarded, string[] | View>>

const viewsUndefinedEmpty = doc.map(m => m.terms(), undefined)
type ViewsUndefinedEmpty = Expect<Equal<typeof viewsUndefinedEmpty, View>>

declare const input: string
const sentences: string[] = nlp(input).sentences().map(doc => doc.text(), [])

const json = doc.map(m => m.json())
type Json = Expect<Equal<typeof json, JsonResult[][] | View>>

const viewsWithEmpty = doc.map(m => m.terms(), [])
type ViewsWithEmpty = Expect<Equal<typeof viewsWithEmpty, View | never[]>>

