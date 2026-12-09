import test from 'tape'
import nlp from '../lib.js'
const here = '[three/sentences/parse] '

test('parse sentences', function (t) {
  const sentences = nlp('Zoë walks home! Bob slept.').sentences()
  const parsed = sentences.parse()
  t.equal(parsed.length, 2, here + 'one result per sentence')
  t.equal(parsed[0].subj.text(), 'Zoë', here + 'unicode subject')
  t.equal(parsed[0].verb.text('normal'), 'walks', here + 'present verb')
  t.equal(parsed[0].pred.text('normal'), 'home', here + 'punctuated predicate')
  t.equal(parsed[1].subj.text('normal'), 'bob', here + 'second subject')
  t.equal(parsed[1].verb.text('normal'), 'slept', here + 'past verb')
  t.equal(parsed[1].grammar.tense, 'PastTense', here + 'grammar')
  t.end()
})

test('parse sentence selection', function (t) {
  const sentences = nlp('Ada runs. Lin walks.').sentences()
  const parsed = sentences.parse(1)
  t.equal(parsed.length, 1, here + 'nth result')
  t.equal(parsed[0].subj.text('normal'), 'lin', here + 'nth subject')
  t.deepEqual(sentences.parse(5), [], here + 'out-of-range selection')
  t.deepEqual(nlp('').sentences().parse(), [], here + 'empty document')
  t.deepEqual(sentences.none().parse(), [], here + 'empty selection')
  t.end()
})

test('parse relative subject', function (t) {
  const doc = nlp('The boy who you saw at the store committed a robbery.')
  const sentence = doc.sentences().json()[0].sentence
  const parsed = doc.sentences().parse()[0]
  t.equal(sentence.subject, 'the boy', here + 'json subject')
  t.equal(parsed.subj.text('normal'), sentence.subject, here + 'relative subject')
  t.equal(parsed.verb.text('normal'), sentence.verb, here + 'main verb')
  t.equal(parsed.verb.text('normal'), 'committed', here + 'expected main verb')
  t.end()
})
