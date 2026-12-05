import test from 'tape'
import nlp from '../lib.js'
import parse from '../../../src/3-three/numbers/numbers/parse/index.js'
const here = '[three/numbers/range-units] '

const cases = [
  ['3 to 5 years old', ['years', 'years'], 'years', 2],
  ['5-10 kg', ['kg', 'kg'], 'kg', 2],
  ['3–5 kg', ['kg', 'kg'], 'kg', 2],
  ['3 - 5 kg', ['kg', 'kg'], 'kg', 2],
  ['between 3 and 5 km', ['km', 'km'], 'km', 2],
  ['one or two cups', ['cups', 'cups'], 'cups', 2],
  ['3 through 5 km', ['km', 'km'], 'km', 2],
  ['1 to 2 percent', ['percent', 'percent'], 'percent', 2],
  ['3 to 5 hundred kg', ['kg', 'kg'], 'kg', 2],
  ['3 to five million kg', ['kg', 'kg'], 'kg', 2],
  ['from 3 to 5 feet', ['feet', 'feet'], 'feet', 2],
  ['5 dogs and 3 km', ['', 'km'], 'km', 1],
  ['I ran 3 and then 5 km', ['', 'km'], 'km', 1],
  ['10, 5 kg', ['', 'kg'], 'kg', 1],
  ['5 or 6, 7 kg', ['', '', 'kg'], 'kg', 1],
  ['5, to 6 kg', ['', 'kg'], 'kg', 1],
  ['3 kg to 5 kg', ['kg', 'kg'], 'kg', 2],
  ['2 kg to 5', ['kg', ''], 'kg', 1],
  ['5', [''], 'kg', 0],
  ['5 kg', ['kg'], 'kg', 1],
  ['We drove 3; or 5 km', ['', 'km'], 'km', 1],
  ['3: to 5 kg', ['', 'kg'], 'kg', 1],
  ['you need 2 - or 3 kg', ['', 'kg'], 'kg', 1],
  ['3 to; 5 kg', ['', 'kg'], 'kg', 1],
  ['3 to: 5 kg', ['', 'kg'], 'kg', 1],
  ['3 through; 5 km', ['', 'km'], 'km', 1],
  ['the year 2020 to 5 km', ['', 'km'], 'km', 1],
  ['in 2019 or 2020 km', ['', 'km'], 'km', 1],
  ['3 to $5 dollars', ['', 'dollars'], 'dollars', 1],
  ['3 to 1/2 cups', ['', 'cups'], 'cups', 1],
  ['from 3 to 2020 km', ['', 'km'], 'km', 1],
  ['$3 to $5 dollars', ['', 'dollars'], 'dollars', 1],
  ['1/2 to 3/4 cups', ['', 'cups'], 'cups', 1],
]

test('range units:', function (t) {
  cases.forEach(a => {
    const [str, units, unit, count] = a
    const numbers = nlp(str).numbers()
    const found = numbers.json().map(o => o.number.unit)
    t.deepEqual(found, units, here + 'json - ' + str)
    t.equal(numbers.isUnit(unit).length, count, here + 'isUnit - ' + str)
  })
  t.end()
})

test('range units - empty view:', function (t) {
  t.equal(parse(nlp('5 kg').none()).unit, '', here + 'empty view')
  t.end()
})
