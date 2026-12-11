import nlp from 'compromise'
import type View from 'compromise/view/one'
import type { SortCallback } from 'compromise/view/one'
import type Three from 'compromise/view/three'

const doc = nlp('Eeny, meeny, miny, moe')

doc.terms().sort((a, b) => {
  const left: string = a.text('normal')
  const right: string = b.text('normal')
  return right.length - left.length
})

const byWords: SortCallback = (a, b) => b.wordCount() - a.wordCount()
const sorted: View = doc.terms().sort(byWords)

doc.terms().sort((a: Three, b: Three) => a.nouns().length - b.nouns().length)

const untypedComparator: any = (a: any, b: any) => a.text().localeCompare(b.text())
doc.terms().sort(untypedComparator)

doc.terms().sort()
doc.terms().sort('alpha')
doc.terms().sort('freq')

// @ts-expect-error comparators receive Views, not strings
doc.terms().sort((a: string, b: string) => a.length - b.length)
// @ts-expect-error comparators must return a number
doc.terms().sort((a, b) => a.text() > b.text())
// @ts-expect-error comparators take two matches
doc.terms().sort((a, b, c: View) => 0)

void sorted
