import test from 'tape'
import nlp from '../lib.js'
const here = '[three/adjectives/json-options] '

test('adjective and adverb json options are unchanged', t => {
  const adjectiveOpts = { normal: false, terms: false }
  const adjectiveSnapshot = { ...adjectiveOpts }
  const adjective = nlp('a happy dog').adjectives().json(adjectiveOpts)[0]
  t.deepEqual(adjectiveOpts, adjectiveSnapshot, here + 'adjective options')
  t.equal(adjective.normal, 'happy', here + 'adjective normal')
  t.ok(adjective.adjective, here + 'adjective fields')

  const adverbOpts = { normal: false, terms: false }
  const adverbSnapshot = { ...adverbOpts }
  const adverb = nlp('walk quickly').adverbs().json(adverbOpts)[0]
  t.deepEqual(adverbOpts, adverbSnapshot, here + 'adverb options')
  t.equal(adverb.normal, 'quickly', here + 'adverb normal')
  t.ok(adverb.adverb, here + 'adverb fields')
  t.end()
})

test('frozen json options work', t => {
  const opts = Object.freeze({ terms: false })
  let adjective = {}
  let adverb = {}
  t.doesNotThrow(() => {
    adjective = nlp('a happy dog').adjectives().json(opts)[0]
  }, here + 'frozen adjective options')
  t.equal(adjective.normal, 'happy', here + 'frozen adjective normal')
  t.ok(adjective.adjective, here + 'frozen adjective fields')
  t.doesNotThrow(() => {
    adverb = nlp('walk quickly').adverbs().json(opts)[0]
  }, here + 'frozen adverb options')
  t.equal(adverb.normal, 'quickly', here + 'frozen adverb normal')
  t.ok(adverb.adverb, here + 'frozen adverb fields')
  t.end()
})

test('json works without options', t => {
  const adjective = nlp('a happy dog').adjectives().json()[0]
  t.equal(adjective.normal, 'happy', here + 'default adjective normal')
  t.ok(adjective.adjective, here + 'default adjective fields')
  const adverb = nlp('walk quickly').adverbs().json()[0]
  t.equal(adverb.normal, 'quickly', here + 'default adverb normal')
  t.ok(adverb.adverb, here + 'default adverb fields')
  t.end()
})

test('json selects a numeric index', t => {
  const adjectives = nlp('a happy dog and a sad cat').adjectives()
  let secondAdjective = []
  t.doesNotThrow(() => {
    secondAdjective = adjectives.json(1)
  }, here + 'second adjective index')
  t.equal(secondAdjective.length, 1, here + 'one second adjective')
  t.equal(secondAdjective[0]?.normal, 'sad', here + 'second adjective normal')
  t.ok(secondAdjective[0]?.adjective, here + 'second adjective fields')
  let firstAdjective = []
  t.doesNotThrow(() => {
    firstAdjective = adjectives.json(0)
  }, here + 'first adjective index')
  t.equal(firstAdjective.length, 1, here + 'one first adjective')
  t.equal(firstAdjective[0]?.normal, 'happy', here + 'first adjective normal')

  const adverbs = nlp('walk quickly and talk slowly').adverbs()
  let secondAdverb = []
  t.doesNotThrow(() => {
    secondAdverb = adverbs.json(1)
  }, here + 'second adverb index')
  t.equal(secondAdverb.length, 1, here + 'one second adverb')
  t.equal(secondAdverb[0]?.normal, 'slowly', here + 'second adverb normal')
  t.ok(secondAdverb[0]?.adverb, here + 'second adverb fields')
  let firstAdverb = []
  t.doesNotThrow(() => {
    firstAdverb = adverbs.json(0)
  }, here + 'first adverb index')
  t.equal(firstAdverb.length, 1, here + 'one first adverb')
  t.equal(firstAdverb[0]?.normal, 'quickly', here + 'first adverb normal')
  t.end()
})

test('null json options return every match', t => {
  let adjectives = []
  t.doesNotThrow(() => {
    adjectives = nlp('a happy dog and a sad cat').adjectives().json(null)
  }, here + 'null adjective options')
  t.equal(adjectives.length, 2, here + 'all adjectives')
  t.deepEqual(adjectives.map(o => o.normal), ['happy', 'sad'], here + 'adjective normals')
  t.ok(adjectives.length > 0 && adjectives.every(o => o.adjective), here + 'adjective fields')

  let adverbs = []
  t.doesNotThrow(() => {
    adverbs = nlp('walk quickly and talk slowly').adverbs().json(null)
  }, here + 'null adverb options')
  t.equal(adverbs.length, 2, here + 'all adverbs')
  t.deepEqual(adverbs.map(o => o.normal), ['quickly', 'slowly'], here + 'adverb normals')
  t.ok(adverbs.length > 0 && adverbs.every(o => o.adverb), here + 'adverb fields')
  t.end()
})
