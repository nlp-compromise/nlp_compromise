import test from 'tape'
import nlp from '../lib.js'
const here = '[two/contraction-two/nth] '

test('select nth contraction', function (t) {
  const doc = nlp("we're ready and he'll go. I'm here.")

  t.deepEqual(doc.contractions().out('array'), ["we're", "he'll", "I'm"], here + 'all')
  t.equal(doc.contractions(0).text(), "we're", here + 'first')
  t.equal(doc.contractions(1).text(), "he'll", here + 'second')
  t.equal(doc.contractions(20).found, false, here + 'out of range')
  t.end()
})

test('contraction transforms return the same view', function (t) {
  const selection = nlp("we're ready").contractions()
  t.equal(selection.expand(), selection, here + 'expand')

  const contracted = nlp('we are ready').match('we are')
  t.equal(contracted.contract(), contracted, here + 'contract')
  t.end()
})
