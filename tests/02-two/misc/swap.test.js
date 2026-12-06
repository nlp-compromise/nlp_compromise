import test from 'tape'
import nlp from '../lib.js'
const here = '[two/misc/swap] '

test('swap-verb', function (t) {
  let doc = nlp('i strolled downtown').compute('root')
  doc.swap('stroll', 'walk')
  t.equal(doc.text(), 'i walked downtown', here + 'vb-past')

  doc = nlp('he strolls downtown').compute('root')
  doc.swap('stroll', 'walk')
  t.equal(doc.text(), 'he walks downtown', here + 'vb-present')

  doc = nlp('he will stroll downtown').compute('root')
  doc.swap('stroll', 'walk')
  t.equal(doc.text(), 'he will walk downtown', here + 'vb-future')

  doc = nlp('stroll downtown please').compute('root')
  doc.swap('stroll', 'walk')
  t.equal(doc.text(), 'walk downtown please', here + 'vb-imp')


  doc = nlp('i dug up the solution, while digging up treasure.')
  doc.compute('root')
  doc.swap('dig up', 'find')
  t.equal(doc.text(), 'i found the solution, while finding treasure.', here + 'vb-multi')

  t.end()
})


test('swap-noun', function (t) {
  let doc = nlp('a cute koala').compute('root')
  doc.swap('koala', 'giraffe')
  t.equal(doc.text(), 'a cute giraffe', here + 'nn-sing')

  doc = nlp('two cute koalas').compute('root')
  doc.swap('koala', 'giraffe')
  t.equal(doc.text(), 'two cute giraffes', here + 'nn-plur')


  doc = nlp('I am Cliff Clavin').compute('root')
  doc.swap('cliff', 'giraffe', '!#Person')
  t.equal(doc.text(), 'I am Cliff Clavin', here + 'nn-guard')

  doc = nlp('two hot dogs please').compute('root')
  doc.swap('hot dog', 'hamburger') //use singular-forms
  t.equal(doc.text(), 'two hamburgers please', here + 'multi-word')

  doc = nlp("Jeff's bikes")
  doc.swap('Jeff', 'John')
  t.equal(doc.text(), `John's bikes`, here + 'keep-possessive')

  doc = nlp("Spencer Kelly's superstore")
  doc.swap('Spencer Kelly', 'Sam Altman')
  t.equal(doc.text(), `Sam Altman's superstore`, here + 'keep-possessive 2-term')

  doc = nlp("it was Montreal's.")
  doc.swap('Montreal', 'Quebec City')
  t.equal(doc.text(), `it was Quebec City's.`, here + 'keep-possessive mismatch')

  t.end()
})

test('swap-adverb', function (t) {
  const doc = nlp('suddenly and heatedly').compute('root')
  doc.swap('heated', 'warm')
  doc.swap('sudden', 'immediate')
  t.equal(doc.text(), 'immediately and warmly', here + 'swap-adverb')
  t.end()
})

test('swap-adjective', function (t) {
  let doc = nlp('he was fast')
  doc.compute('root')
  doc.swap('fast', 'quick')
  t.equal(doc.text(), 'he was quick', here + 'swap-adj')

  doc = nlp('he ran faster than her')
  doc.compute('root')
  doc.swap('fast', 'quick')
  t.equal(doc.text(), 'he ran quicker than her', here + 'swap-comparative')

  doc = nlp('he was the fastest')
  doc.compute('root')
  doc.swap('fast', 'quick')
  t.equal(doc.text(), 'he was the quickest', here + 'swap-superlative')
  t.end()
})

test('swap returns a view', function (t) {
  let doc = nlp('the cat sat').compute('root')
  let res = doc.swap('cat', 'dog')
  t.ok(res && res.isView, here + 'noun returns view')
  t.equal(res.text(), 'dog', here + 'noun result text')
  t.equal(doc.text(), 'the dog sat', here + 'noun document text')

  doc = nlp('the cats sat').compute('root')
  res = doc.swap('cat', 'dog')
  t.ok(res && res.isView, here + 'plural noun returns view')
  t.equal(res.text(), 'dogs', here + 'plural noun result text')
  t.equal(doc.text(), 'the dogs sat', here + 'plural noun document text')

  doc = nlp('the cat sat and the cat ran').compute('root')
  res = doc.swap('cat', 'dog')
  t.deepEqual(res.out('array'), ['dog', 'dog'], here + 'two noun matches result')
  t.equal(doc.text(), 'the dog sat and the dog ran', here + 'two noun matches document text')

  doc = nlp('he ran quickly').compute('root')
  res = doc.swap('quick', 'slow')
  t.ok(res && res.isView, here + 'adverb returns view')
  t.equal(res.text(), 'slowly', here + 'adverb result text')
  t.equal(doc.text(), 'he ran slowly', here + 'adverb document text')

  doc = nlp('a big house').compute('root')
  res = doc.swap('big', 'small')
  t.ok(res && res.isView, here + 'adjective returns view')
  t.equal(res.text(), 'small', here + 'adjective result text')
  t.equal(doc.text(), 'a small house', here + 'adjective document text')

  doc = nlp('a bigger house').compute('root')
  res = doc.swap('big', 'small')
  t.ok(res && res.isView, here + 'comparative returns view')
  t.equal(res.text(), 'smaller', here + 'comparative result text')
  t.equal(doc.text(), 'a smaller house', here + 'comparative document text')

  doc = nlp('the cat sat').compute('root')
  res = doc.swap('sit', 'stand')
  t.ok(res && res.isView, here + 'verb returns view')
  t.equal(res.text(), 'stood', here + 'verb result text')
  t.equal(doc.text(), 'the cat stood', here + 'verb document text')

  doc = nlp('the cat sat').compute('root')
  res = doc.swap('bird', 'dog')
  t.ok(res && res.isView, here + 'no-match returns view')
  t.equal(doc.text(), 'the cat sat', here + 'no-match document text')
  t.end()
})
