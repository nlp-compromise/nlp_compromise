import test from 'tape'
import nlp from '../lib.js'
const here = '[one/match/bracket-spaces] '

test(here + 'spaces inside capture brackets', t => {
  const arr = [
    ['[a b] c', 0, 'a b'],
    ['[ a b] c', 0, 'a b'],
    ['[a b ] c', 0, 'a b'],
    ['[ a b ] c', 0, 'a b'],
    ['[ a ] b', 0, 'a'],
    ['a [ (b|x) ] c', 0, 'b'],
    ['[<n> a] b', 'n', 'a'],
    ['a [<n> b c ]', 'n', 'b c'],
    ['a [<n> . ] c', 'n', 'b'],
    ['[a] [ b ]', 1, 'b'],
  ]
  arr.forEach(([reg, group, want]) => {
    t.equal(nlp.tokenize('a b c d').match(reg, group).text(), want, here + reg)
  })
  t.end()
})

test(here + '@hasHyphen', t => {
  const arr = [
    ['a re-do now', ['re-do']],
    ['the co-founder left', ['co-founder']],
    ['a well-known fact', ['well-']],
    ['he said - no', []],
    ['the cat sat', []],
  ]
  arr.forEach(([str, want]) => {
    t.deepEqual(nlp.tokenize(str).match('@hasHyphen').out('array'), want, here + str)
  })
  t.end()
})
