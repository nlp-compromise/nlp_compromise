import test from 'tape'
import nlp from '../_lib.js'
const here = '[dates/parsing/inclusive-ranges] '

const today = '2026-01-01'
const timezone = 'UTC'

// with inclusive:true, the farthest unit is counted in full
const arr = [
  // future - the end widens
  { str: 'in 2 to 4 days', start: '2026-01-03', end: '2026-01-05', duration: { days: 3 } },
  { str: 'in 1 to 2 weeks', start: '2026-01-08', end: '2026-01-21', duration: { days: 14 } },
  { str: 'in 2 to 4 weeks', start: '2026-01-15', end: '2026-02-04', duration: { days: 21 } },
  { str: 'in 1 to 5 months', start: '2026-02-01', end: '2026-06-30', duration: { months: 5 } },
  { str: 'in 2 to 4 years', start: '2028-01-01', end: '2030-12-31', duration: { years: 3 } },
  { str: 'in 2-4 weeks', start: '2026-01-15', end: '2026-02-04', duration: { days: 21 } },
  // past - the start widens
  { str: '2 to 4 days ago', start: '2025-12-28', end: '2025-12-30', duration: { days: 3 } },
  { str: '1 to 2 weeks ago', start: '2025-12-12', end: '2025-12-25', duration: { days: 14 } },
  { str: '2 to 4 weeks ago', start: '2025-11-28', end: '2025-12-18', duration: { days: 21 } },
  { str: '1 to 5 months ago', start: '2025-07-02', end: '2025-12-01', duration: { months: 5 } },
  { str: '2 to 4 years ago', start: '2021-01-02', end: '2024-01-01', duration: { years: 3 } },
  { str: 'two to four weeks ago', start: '2025-11-28', end: '2025-12-18', duration: { days: 21 } },
]

const empty = { years: 0, months: 0, days: 0, hours: 0, minutes: 0 }

test(here + 'inclusive duration-ranges', function (t) {
  arr.forEach(obj => {
    const res = nlp(obj.str).dates({ today, timezone, inclusive: true }).get()[0] || {}
    t.equal(res.start, `${obj.start}T00:00:00.000Z`, `[start] ${obj.str}`)
    t.equal(res.end, `${obj.end}T23:59:59.999Z`, `[end] ${obj.str}`)
    t.deepEqual(res.duration, Object.assign({}, empty, obj.duration), `[duration] ${obj.str}`)
  })
  t.end()
})

test(here + 'inclusive is off by default', function (t) {
  const doc = nlp('in 1 to 5 months')
  let res = doc.dates({ today, timezone }).get()[0]
  t.equal(res.end, '2026-06-01T23:59:59.999Z', 'default end')
  res = doc.dates({ today, timezone, inclusive: false }).get()[0]
  t.equal(res.end, '2026-06-01T23:59:59.999Z', 'inclusive:false end')
  res = nlp('1 to 5 months ago').dates({ today, timezone }).get()[0]
  t.equal(res.start, '2025-08-01T00:00:00.000Z', 'default past start')
  t.end()
})
