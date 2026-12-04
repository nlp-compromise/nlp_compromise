import test from 'tape'
import nlp from './_lib.js'
const here = '[paragraph/json] '

const txt = `one two. three four.

five six.`

test('paragraph-json-options', function (t) {
  const paragraphs = nlp(txt).paragraphs()
  const withoutTerms = paragraphs.json({ terms: false }).flat()
  t.equal(withoutTerms.length, 3, here + 'terms-false-rows')
  withoutTerms.forEach(row => {
    t.equal(row.terms, undefined, here + 'terms-false')
    t.ok(row.text, here + 'text')
  })

  const withOffsets = paragraphs.json({ offset: true }).flat()
  t.equal(withOffsets.length, 3, here + 'offset-rows')
  withOffsets.forEach(row => {
    t.ok(row.offset, here + 'offset')
  })

  const defaults = paragraphs.json()
  t.equal(defaults.length, 2, here + 'one-array-per-paragraph')
  defaults.forEach(paragraph => {
    t.ok(Array.isArray(paragraph), here + 'paragraph-array')
    paragraph.forEach(row => {
      t.ok(row.terms, here + 'default-terms')
    })
  })

  const second = paragraphs.json(1)
  t.deepEqual(second, defaults[1], here + 'second-paragraph')
  t.ok(Array.isArray(second), here + 'second-paragraph-array')
  t.equal(second.length, 1, here + 'second-paragraph-rows')
  t.equal(second[0].text, 'five six.', here + 'second-paragraph-text')
  t.equal(paragraphs.json(0).length, 2, here + 'first-paragraph-rows')
  t.equal(paragraphs.json(5), undefined, here + 'paragraph-out-of-range')
  t.end()
})
