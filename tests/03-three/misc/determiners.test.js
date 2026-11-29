import test from 'tape'
import nlp from '../lib.js'
const here = '[three/misc/determiners] '

test('determiner selections', function (t) {
  let doc = nlp('The quick fox chased a rabbit through every field.')
  t.deepEqual(doc.determiners().out('array'), ['The', 'a', 'every'], here + 'all')
  t.equal(doc.determiners(1).text(), 'a', here + 'nth')

  doc = nlp('Cats run quickly.')
  t.equal(doc.determiners().length, 0, here + 'empty')

  doc = nlp('THE CAT CHASED A DOG THROUGH EVERY FIELD.')
  doc.determiners().toLowerCase()
  t.equal(doc.text(), 'the CAT CHASED a DOG THROUGH every FIELD.', here + 'lowercase')
  t.end()
})
