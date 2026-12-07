import test from 'tape'
import nlp from './lib.js'
const here = '[three/parse-results] '

test('parse returns arrays:', function (t) {
  const emptyNouns = nlp('').nouns().parse()
  const missingNouns = nlp('run').nouns().parse()
  const emptyVerbs = nlp('the small cats').verbs().parse()

  t.ok(Array.isArray(emptyNouns), here + 'empty nouns are an array')
  t.equal(emptyNouns.length, 0, here + 'empty nouns have no results')
  t.ok(Array.isArray(missingNouns), here + 'missing nouns are an array')
  t.equal(missingNouns.length, 0, here + 'missing nouns have no results')
  t.ok(Array.isArray(emptyVerbs), here + 'empty verbs are an array')
  t.equal(emptyVerbs.length, 0, here + 'empty verbs have no results')

  const noun = nlp('the small cats').nouns().parse()[0]
  t.deepEqual(Object.keys(noun), [
    'determiner',
    'adjectives',
    'number',
    'isPlural',
    'isSubordinate',
    'root',
  ], here + 'noun result keys')

  const verb = nlp('cats sleep').verbs().parse()[0]
  t.deepEqual(Object.keys(verb), [
    'root',
    'prefix',
    'adverbs',
    'auxiliary',
    'negative',
    'phrasal',
  ], here + 'verb result keys')
  t.end()
})
