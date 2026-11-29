import test from 'tape'
import nlp from '../lib.js'
const here = '[one/sweep/sweep-or-wants] '

// a net must find whatever a plain match finds
test(here + 'an OR side with no word or tag', t => {
  const arr = [
    ['(@isTitleCase|foo)', 'Hello World now', 2],
    ['(/colou?r/|foo)', 'color colour', 2],
    ['(.|foo) sat', 'the cat sat', 1],
    ['(!the|foo)', 'the cat sat', 2],
    ['(cat?|dog) sat', 'the cat sat', 1],
    ['(~organization~|foo)', 'the organisation', 1],
    // sides with a hint still filter
    ['(the cat|foo) sat', 'the cat sat', 1],
    ['(dog|foo) sat', 'the cat sat', 0],
    ['(#Noun|foo) sat', 'the cat sat', 1],
  ]
  arr.forEach(([match, str, want]) => {
    const doc = nlp(str)
    doc.match('cat').tag('Noun')
    const found = doc.match(nlp.buildNet([{ match }])).length
    t.equal(found, doc.match(match).length, here + `parity '${match}'`)
    t.equal(found, want, here + `count '${match}'`)
  })
  t.end()
})

test(here + 'fuzzy words are not hooks', t => {
  const net = nlp.buildNet([{ match: '~organization~' }, { match: '~organization~ rocks' }])
  t.equal(nlp('the organisation').match(net).text(), 'organisation', here + 'fuzzy alone')
  t.equal(nlp('the organisation rocks').match(net).length, 1, here + 'fuzzy, then a word')
  t.equal(net.hooks.organization, undefined, here + 'no fuzzy hook')
  t.deepEqual(net.always.map(o => o.match), ['~organization~'], here + 'fuzzy-only rule always runs')
  t.end()
})
