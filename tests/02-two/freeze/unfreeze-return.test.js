import test from 'tape'
import nlp from '../lib.js'
import nlpThree from '../../03-three/lib.js'
const here = '[two/freeze/unfreeze-return] '

test('unfreeze returns the same view', function (t) {
  const doc = nlp('x runs')
  const m = doc.match('x').freeze()
  t.equal(m.unfreeze(), m, here + 'same view')
  t.end()
})

test('unfreeze is chainable', function (t) {
  const doc = nlp('x runs')
  doc.match('x').freeze()
  const result = doc.unfreeze().tag('Verb')
  t.equal(result, doc, here + 'same document')
  t.equal(doc.isFrozen().found, false, here + 'terms are unfrozen')
  t.equal(doc.match('x').has('#Verb'), true, here + 'transform runs')
  t.end()
})

test('unfreeze preserves subclass views', function (t) {
  const doc = nlpThree('cats')
  const nouns = doc.nouns()
  t.equal(nouns.unfreeze(), nouns, here + 'same nouns view')
  t.equal(typeof nouns.unfreeze().toPlural, 'function', here + 'noun method')
  t.end()
})

test('unfreeze returns an empty match', function (t) {
  const empty = nlp('cats').match('dogs')
  t.equal(empty.unfreeze(), empty, here + 'same empty view')
  t.end()
})
