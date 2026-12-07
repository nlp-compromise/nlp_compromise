import test from 'tape'
import nlp from '../lib.js'
const here = '[two/contraction-two/adjacent] '

const contractions = str => nlp(str).contractions().map(m => m.text({ keepEndPunct: false }), [])

test('adjacent contractions stay separate', function (t) {
  t.deepEqual(contractions("I didn't, couldn't go"), ["didn't", "couldn't"], here + 'comma-separated')
  t.deepEqual(contractions("we can't won't"), ["can't", "won't"], here + 'space-separated')
  t.deepEqual(contractions("we can't won't shouldn't"), ["can't", "won't", "shouldn't"], here + 'three in a row')
  t.deepEqual(contractions("I'd've"), ["I'd've"], here + 'multi-part contraction')
  t.deepEqual(contractions("they'd've they'd've"), ["they'd've", "they'd've"], here + 'adjacent multi-part contractions')
  t.deepEqual(contractions("wanna can't"), ['wanna', "can't"], here + 'implicit multi-term contraction')
  t.end()
})

test('select and expand adjacent contractions', function (t) {
  const doc = nlp("I didn't, couldn't go")
  t.equal(doc.contractions(1).text(), "couldn't", here + 'select second')
  doc.contractions(1).expand()
  t.equal(doc.text(), "I didn't, could not go", here + 'expand second')

  const each = nlp("I didn't, couldn't go")
  const expanded = []
  each.contractions().forEach(m => {
    m.contractions().expand()
    expanded.push(m.text())
  })
  t.deepEqual(expanded, ['did not', 'could not'], here + 'expand each')
  t.equal(each.text(), 'I did not, could not go', here + 'expanded document')
  t.equal(nlp("I didn't go").match('did').contractions().text(), "didn't", here + 'contraction in narrowed view')
  t.end()
})

test('adjacent contraction variants', function (t) {
  t.deepEqual(contractions("Didn't, couldn't"), ["Didn't", "couldn't"], here + 'title-case')
  t.deepEqual(contractions('we can’t won’t'), ['can’t', 'won’t'], here + 'curly apostrophe')
  t.deepEqual(contractions("it's John's"), ["it's"], here + 'possessive')
  t.deepEqual(contractions('nothing here'), [], here + 'no contraction')
  t.end()
})

test('whole-document transforms', function (t) {
  const expanded = nlp("we can't won't")
  expanded.contractions().expand()
  t.equal(expanded.text(), 'we can not will not', here + 'expand all')

  const titled = nlp("Didn't, Couldn't go")
  titled.contractions().expand()
  t.equal(titled.text(), 'Did not, Could not go', here + 'expand title-case contractions')

  const contracted = nlp('we are and they will')
  contracted.contract()
  t.equal(contracted.text(), "we're and they'll", here + 'contract all')
  t.end()
})
