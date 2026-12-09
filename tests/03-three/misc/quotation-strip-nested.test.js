import test from 'tape'
import nlp from '../lib.js'

test('strip quotations preserves other punctuation', t => {
  const cases = [
    [`He said "she told me 'hi'" today`, `He said she told me 'hi' today`, 'nested straight and single'],
    [`He said "she told me “hi”" today`, `He said she told me “hi” today`, 'nested straight and curly'],
    [`"'hi'"`, `'hi'`, 'nested quotes on one term'],
    [`He said "hi" today`, `He said hi today`, 'same opening and closing mark'],
    [`He said "'hi'", today`, `He said 'hi', today`, 'closing mark before comma'],
    [`He said "hi." today`, `He said hi. today`, 'period before closing mark'],
    [`He said «she told me “hi”» today`, `He said she told me “hi” today`, 'nested guillemets'],
    [`He said “hi” today`, `He said hi today`, 'one-term curly quote'],
    [`He said "hi" and 'bye' today`, `He said hi and bye today`, 'two quotations'],
    [`He said hi" today`, `He said hi" today`, 'unmatched closer'],
    [`He said "hi today`, `He said "hi today`, 'unmatched opener'],
    [`He said "'hi' she said" today`, `He said 'hi' she said today`, 'inner quote at span start'],
  ]
  cases.forEach(([input, expected, message]) => {
    const doc = nlp(input)
    doc.quotations().strip()
    t.equal(doc.text(), expected, message)
  })
  t.end()
})

test('strip parentheses remains unchanged', t => {
  const doc = nlp('I like (some words) here')
  doc.parentheses().strip()
  t.equal(doc.text(), 'I like some words here', 'non-nested parentheses')
  t.end()
})

test('strip quotations twice is a no-op', t => {
  const doc = nlp(`He said "hi" today`)
  const quotations = doc.quotations()
  t.doesNotThrow(() => {
    quotations.strip()
    quotations.strip()
  }, 'does not throw when stripped twice')
  t.equal(doc.text(), 'He said hi today', 'keeps the once-stripped text')
  t.end()
})

test('strip parentheses twice is a no-op', t => {
  const doc = nlp('I like (some) words')
  const parentheses = doc.parentheses()
  t.doesNotThrow(() => {
    parentheses.strip()
    parentheses.strip()
  }, 'does not throw when stripped twice')
  t.equal(doc.text(), 'I like some words', 'keeps the once-stripped text')
  t.end()
})

test('strip quotations with a removed opener', t => {
  const doc = nlp(`He said "hi" today`)
  const quotations = doc.quotations()
  doc.match('hi').pre('')
  t.doesNotThrow(() => {
    quotations.strip()
  }, 'does not throw when the opener was removed')
  t.equal(doc.text(), 'He said hi today', 'removes the remaining closer')
  t.end()
})
