import test from 'tape'
import nlp from '../lib.js'
const here = '[one/change/pre-post-getters] '

test('pre/post getters', function (t) {
  const match = nlp('the cats, here!').match('cats')
  t.equal(match.pre(), '', here + 'found pre')
  t.equal(match.post(), ', ', here + 'found post')

  const empty = nlp('the cats, here!').match('dogs')
  t.equal(empty.pre(), '', here + 'empty pre')
  t.equal(empty.post(), '', here + 'empty post')
  t.end()
})

test('pre/post setters', function (t) {
  const match = nlp('the cats, here!').match('cats')
  t.equal(match.pre('before'), match, here + 'pre returns view')
  t.equal(match.post('after'), match, here + 'post returns view')
  t.equal(match.pre(' plus', true), match, here + 'pre concat returns view')
  t.equal(match.post(' plus', true), match, here + 'post concat returns view')
  t.equal(match.pre(), 'before plus', here + 'pre concat appends')
  t.equal(match.post(), 'after plus', here + 'post concat appends')
  t.end()
})
