import test from 'tape'
import nlp from '../lib.js'
const here = '[one/pointers/difference-nested] '

const cases = [
  {
    name: 'not-nested-outer-first',
    text: 'zero one two three four five six',
    excludes: ['one two three four', 'one two'],
    method: 'not',
    expected: ['zero', 'five six'],
  },
  {
    name: 'not-nested-inner-first',
    text: 'zero one two three four five six',
    excludes: ['one two', 'one two three four'],
    method: 'not',
    expected: ['zero', 'five six'],
  },
  {
    name: 'difference-nested-outer-first',
    text: 'zero one two three four five six',
    excludes: ['one two three four', 'two'],
    method: 'difference',
    expected: ['zero', 'five six'],
  },
  {
    name: 'difference-nested-inner-first',
    text: 'zero one two three four five six',
    excludes: ['two', 'one two three four'],
    method: 'difference',
    expected: ['zero', 'five six'],
  },
  {
    name: 'nested-at-start',
    text: 'one two three four five',
    excludes: ['one two three four', 'two'],
    method: 'not',
    expected: ['five'],
  },
  {
    name: 'overlap-forward',
    text: 'zero one two three four five six',
    excludes: ['one two three', 'three four five'],
    method: 'difference',
    expected: ['zero', 'six'],
  },
  {
    name: 'overlap-reverse',
    text: 'zero one two three four five six',
    excludes: ['three four five', 'one two three'],
    method: 'not',
    expected: ['zero', 'six'],
  },
  {
    name: 'nested-across-sentences',
    text: 'zero one two three four five. alpha one two three four omega.',
    excludes: ['one two three four', 'two'],
    method: 'difference',
    expected: ['zero', 'five.', 'alpha', 'omega.'],
  },
  {
    name: 'adjacent',
    text: 'zero one two three four five six',
    excludes: ['one two', 'three four'],
    method: 'not',
    expected: ['zero', 'five six'],
  },
  {
    name: 'whole-doc-with-nested',
    text: 'zero one two three four five six',
    excludes: ['zero one two three four five six', 'two'],
    method: 'difference',
    expected: [],
  },
]

test('difference with nested exclusions :', function (t) {
  cases.forEach(o => {
    const doc = nlp(o.text)
    const ex = doc.match(o.excludes[0]).concat(doc.match(o.excludes[1]))
    const res = doc[o.method](ex)
    t.deepEqual(res.out('array'), o.expected, here + o.name)
    if (o.name === 'not-nested-outer-first') {
      t.deepEqual(res.match('five six').fullPointer, doc.match('five six').fullPointer, here + 'term-ids')
    }
  })
  t.end()
})

test('difference normalizes exclusions per reference :', function (t) {
  let doc = nlp('zero one two three four')
  let ex = doc.match('one two').concat(doc.match('two three'))
  let res = doc.match('two three four').not(ex)
  t.deepEqual(res.out('array'), ['four'], here + 'filter before merging')

  doc = nlp('zero one two three four')
  ex = doc.match('one').concat(doc.match('one two'))
  res = doc.terms().not(ex)
  t.deepEqual(res.out('array'), ['zero', 'two', 'three', 'four'], here + 'single-term references')

  doc = nlp('zero one two three four')
  ex = doc.match('one two').concat(doc.match('two three'))
  res = doc.match('zero one two').concat(doc.match('two three four')).not(ex)
  t.deepEqual(res.out('array'), ['zero', 'four'], here + 'overlapping references')

  doc = nlp('zero one two three four')
  ex = doc.match('one two three').concat(doc.match('two'))
  res = doc.match('one two three').concat(doc.match('four')).not(ex)
  t.deepEqual(res.out('array'), ['four'], here + 'nested pair in one sub-reference')
  t.end()
})
