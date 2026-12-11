import nlp = require('compromise')
import type View from 'compromise/view/one'
import type { ReplaceCallback } from 'compromise/view/one'
import type Three from 'compromise/view/three'

const doc = nlp('Tom and Sue ran')

doc.replace('#Person', (match, index) => {
  const text: string = match.text()
  const position: number = index
  return `${position}:${text}`
})

doc.match('#Person').replaceWith((match, index) => {
  const selected: View = match
  return index === 0 ? selected : undefined
}, true)

const optionalReplacement: ReplaceCallback = (match, index) => {
  return match.found && index > 0 ? match.text() : undefined
}
doc.replaceWith(optionalReplacement, { tags: true })

const untypedCallback: any = (match: any) => match.text()
doc.replaceWith(untypedCallback)

doc.replaceWith(() => undefined)
doc.replaceWith(() => {})
doc.replace('#Person', match => {
  if (match.found) {
    return match.text()
  }
})
doc.replaceWith(() => nlp('replacement'))
doc.replace('#Person', 'replacement', true)
doc.replace('#Person', nlp('replacement'))
doc.replaceWith(nlp('replacement'))
doc.replace('#Person', (match: Three) => match.nouns().text())

// @ts-expect-error replacement callbacks cannot return numbers
doc.replaceWith(() => 42)
// @ts-expect-error replacement callbacks receive a View, not a string
doc.replaceWith((match: string) => match)
// @ts-expect-error async replacement callbacks return unsupported Promises
doc.replace('#Person', async match => match.text())
// @ts-expect-error null replacement inputs throw at runtime
doc.replaceWith(null)

const empty = nlp('').match('missing')
empty.replaceWith((match, index) => `${index}:${match.text()}`)

void [doc, empty]
