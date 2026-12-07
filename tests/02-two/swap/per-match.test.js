import test from 'tape'
import nlp from '../lib.js'
const here = '[two/swap/per-match] '

test('swap inflects each match separately', function (t) {
  let doc = nlp('the cats and the cat')
  let out = doc.swap('cat', 'dog')
  t.equal(doc.text(), 'the dogs and the dog', here + 'noun document')
  t.deepEqual(out.out('array'), ['dogs', 'dog'], here + 'noun result')

  doc = nlp('big and bigger')
  out = doc.swap('big', 'large')
  t.equal(doc.text(), 'large and larger', here + 'adjective document')
  t.deepEqual(out.out('array'), ['large', 'larger'], here + 'adjective result')

  doc = nlp('they walk on their walks')
  out = doc.swap('walk', 'run')
  t.equal(doc.text(), 'they run on their runs', here + 'mixed document')
  t.deepEqual(out.out('array'), ['run', 'runs'], here + 'mixed result')
  t.end()
})

test('swap returns current verb matches', function (t) {
  let doc = nlp('the cat sat and the dog sat')
  let out = doc.swap('sit', 'stand')
  t.equal(doc.text(), 'the cat stood and the dog stood', here + 'verb document')
  t.equal(out.text(), 'stood stood', here + 'verb result text')
  t.equal(out.length, 2, here + 'verb result length')

  doc = nlp('I walked and she walked')
  out = doc.swap('walk', 'run')
  t.equal(doc.text(), 'I ran and she ran', here + 'past document')
  t.equal(out.text(), 'ran ran', here + 'past result text')
  t.equal(out.length, 2, here + 'past result length')

  doc = nlp('I like it, like a dog')
  out = doc.swap('like', 'love')
  t.equal(doc.text(), 'I love it, love a dog', here + 'untagged document')
  t.deepEqual(out.out('array'), ['love', 'love'], here + 'untagged result')
  t.end()
})

test('single-match swap is unchanged', function (t) {
  const doc = nlp('the cat sat')
  const out = doc.swap('sit', 'stand')
  t.equal(doc.text(), 'the cat stood', here + 'document')
  t.equal(out.text(), 'stood', here + 'result text')
  t.equal(out.length, 1, here + 'result length')
  t.end()
})
