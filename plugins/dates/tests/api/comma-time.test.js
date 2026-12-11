import test from 'tape'
import nlp from '../_lib.js'

const here = '[dates/api/comma-time] '
const context = { today: '2026-12-11', timezone: 'Etc/UTC' }

test(here + 'parses comma-separated clock times', function (t) {
  const arr = [
    ['5,30 pm', '5:30pm', '2026-12-11T17:30:00.000Z'],
    ['12,05 am', '12:05am', '2026-12-11T00:05:00.000Z'],
  ]
  arr.forEach(([str, time, start]) => {
    t.equal(nlp(str).times().get(0).time, time, str + ' times')
    t.equal(nlp(str).dates(context).get(0).start, start, str + ' dates')
  })
  t.end()
})

test(here + 'rejects malformed minutes', function (t) {
  const found = nlp('5,75 pm').times().get(0)
  t.notEqual(found.time, '5:75pm', 'does not create an invalid clock time')
  t.end()
})

test(here + 'preserves number parsing', function (t) {
  t.deepEqual(nlp('5,30').numbers().get(), [530], 'bare comma number')
  t.deepEqual(nlp('it cost 5,300 dollars').numbers().get(), [5300], 'thousands separator')
  t.end()
})
