import test from 'tape'
import nlp from '../lib.js'
const here = '[three/quotation-strip] '

test('quotations.strip returns its view', t => {
  const doc = nlp('He said "hello".')
  const quotes = doc.quotations()
  const result = quotes.strip()

  t.equal(result, quotes, here + 'returns the quotation view')
  t.equal(result?.text(), 'hello.', here + 'returned view is chainable')
  t.equal(doc.text(), 'He said hello.', here + 'strips the source document')
  t.end()
})
