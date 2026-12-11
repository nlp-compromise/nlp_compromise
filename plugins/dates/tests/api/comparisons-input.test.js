import test from 'tape'
import nlp from '../_lib.js'
const here = '[dates/api/comparisons-input] '

const text = 'i went on march 2nd 2020 and june 5th 2024'
const opts = { today: '2022-01-01' }
const dates = () => nlp(text).dates(opts)

test(here + 'epoch number pivots', function (t) {
  const before = Date.parse('2010-01-01')
  const between = Date.parse('2022-01-01')
  const after = Date.parse('2025-01-01')

  t.deepEqual(dates().isBefore(before).out('array'), [], here + 'before both')
  t.deepEqual(dates().isAfter(before).out('array'), ['march 2nd 2020', 'june 5th 2024'], here + 'after pivot before both')
  t.deepEqual(dates().isBefore(between).out('array'), ['march 2nd 2020'], here + 'before middle')
  t.deepEqual(dates().isAfter(between).out('array'), ['june 5th 2024'], here + 'after middle')
  t.deepEqual(dates().isBefore(after).out('array'), ['march 2nd 2020', 'june 5th 2024'], here + 'before pivot after both')
  t.deepEqual(dates().isAfter(after).out('array'), [], here + 'after both')
  t.deepEqual(dates().isSame('year', Date.parse('2024-06-01')).out('array'), ['june 5th 2024'], here + 'same year')
  t.end()
})

test(here + 'base-compatible pivots', function (t) {
  const localDate = new Date(2010, 0, 1)

  t.deepEqual(dates().isBefore(2022).out('array'), ['march 2nd 2020'], here + 'before year number')
  t.deepEqual(dates().isAfter(2022).out('array'), ['june 5th 2024'], here + 'after year number')
  t.deepEqual(dates().isSame('year', 2024).out('array'), ['june 5th 2024'], here + 'same year number')
  t.deepEqual(dates().isAfter(localDate).out('array'), ['march 2nd 2020', 'june 5th 2024'], here + 'Date object')
  t.deepEqual(dates().isBefore(NaN).out('array'), ['march 2nd 2020'], here + 'before NaN')
  t.deepEqual(dates().isAfter(NaN).out('array'), ['june 5th 2024'], here + 'after NaN')
  t.deepEqual(dates().isSame('year', NaN).out('array'), [], here + 'same NaN')
  t.end()
})

test(here + 'timezone options', function (t) {
  const pivot = Date.parse('2020-01-01T02:00:00Z')
  const doc = nlp('december 31st 2019 and january 1st 2020')

  t.deepEqual(doc.dates({ timezone: 'America/New_York' }).isSame('day', pivot).out('array'), ['december 31st 2019'], here + 'named timezone')
  t.deepEqual(doc.dates({ timezone: false }).isSame('day', pivot).out('array'), ['january 1st 2020'], here + 'timezone false')
  t.end()
})

test(here + 'string pivots', function (t) {
  t.deepEqual(dates().isBefore('2022-01-01').out('array'), ['march 2nd 2020'], here + 'before string')
  t.deepEqual(dates().isAfter('2022-01-01').out('array'), ['june 5th 2024'], here + 'after string')
  t.deepEqual(dates().isSame('year', '2024-01-01').out('array'), ['june 5th 2024'], here + 'same string')
  t.end()
})
