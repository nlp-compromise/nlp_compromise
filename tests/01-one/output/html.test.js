import test from 'tape'
import nlp from '../lib.js'
const here = '[one/output/html] '

test('html-match', function (t) {
  let doc = nlp(`match one two. one match two. one two match.`)
  let html = doc.html({ i: 'match' })
  t.equal(html, `<i>match</i> one two. one <i>match</i> two. one two <i>match</i>.`, here + 'html tag')

  doc = nlp(`match one two. one match two.`)
  html = doc.html({ '.foo': 'match' })
  t.equal(html, `<span class="foo">match</span> one two. one <span class="foo">match</span> two.`, here + 'html class')

  doc = nlp(`one match match two.`)
  html = doc.html({ '#foo': 'match+' })
  t.equal(html, `one <span id="foo">match match</span> two.`, here + 'html id')

  doc = nlp(`one match two.`)
  html = doc.html({ '.red': 'match+', '.blue': doc.match('two') })
  t.equal(html, `one <span class="red">match</span> <span class="blue">two</span>.`, here + 'html two classes')

  doc = nlp(`if i can recall, my grey dog loves pizza crusts (they are really good).`)
  html = doc.html({ '.red': 'my grey dog', '.blue': doc.match('loves') })
  t.equal(
    html,
    `if i can recall, <span class="red">my grey dog</span> <span class="blue">loves</span> pizza crusts (they are really good).`,
    here + 'html pre test'
  )

  t.end()
})

test('html-nest', function (t) {
  const doc = nlp(`one match two.`)
  let html = doc.html({
    i: 'match',
    b: 'one match two',
  })
  t.equal(html, `<b>one <i>match</i> two</b>.`, here + 'easy nest')

  html = doc.html({
    b: 'match two',
    i: 'match',
  })
  t.equal(html, `one <b><i>match</i> two</b>.`, here + 'hard nest')

  // html = doc.html({
  //   i: 'match',
  //   b: 'match two',
  // })
  // t.equal(html, `one <b><i>match</i> two</b>.`, here + 'harder nest')

  t.end()
})

test('html-paired-punctuation', function (t) {
  const stripTags = str => str.replace(/<[^<>]*>/g, '')
  const cases = []
  let doc = nlp(`This is a "test". Hello "World."`)
  let html = doc.html({ '.red': doc.match('(test|world)') })
  t.equal(
    html,
    `This is a <span class="red">"test"</span>. Hello <span class="red">"World."</span>`,
    here + 'quotation punctuation'
  )
  cases.push([doc, html])

  doc = nlp(`a “quote”.`)
  html = doc.html({ '.red': doc.match('quote') })
  t.equal(html, `a <span class="red">“quote”</span>.`, here + 'curly quotation')
  cases.push([doc, html])

  doc = nlp(`I think (they are really good).`)
  html = doc.html({ '.red': doc.match('they are really good') })
  t.equal(html, `I think <span class="red">(they are really good)</span>.`, here + 'parentheses')
  cases.push([doc, html])

  doc = nlp(`This is [also good].`)
  html = doc.html({ '.red': doc.match('also good') })
  t.equal(html, `This is <span class="red">[also good]</span>.`, here + 'brackets')
  cases.push([doc, html])

  doc = nlp(`"one two"`)
  html = doc.html({ '.red': doc.match('two') })
  t.equal(html, `"one <span class="red">two</span>"`, here + 'starts after opener')
  cases.push([doc, html])

  doc = nlp(`"one two`)
  html = doc.html({ '.red': doc.match('one two') })
  t.equal(html, `<span class="red">"one two</span>`, here + 'missing closer')
  cases.push([doc, html])

  doc = nlp(`"word"`)
  html = doc.html({ '.red': doc.match('word') })
  t.equal(html, `<span class="red">"word"</span>`, here + 'single term')
  cases.push([doc, html])

  doc = nlp(`he said "hi".`)
  html = doc.html({ i: doc.match('hi'), b: doc.match('said hi') })
  t.equal(html, `he <b>said <i>"hi"</i></b>.`, here + 'nested punctuation')
  cases.push([doc, html])

  html = doc.html({ b: doc.match('said hi'), i: doc.match('hi') })
  t.equal(html, `he <b>said <i>"hi"</i></b>.`, here + 'nested punctuation, outer key first')
  cases.push([doc, html])

  doc = nlp(`"one two" three`)
  html = doc.html({ '.r': doc.match('one two'), '.g': doc.match('two') })
  t.equal(html, `<span class="r">"one <span class="g">two</span>"</span> three`, here + 'inner span without the quote')
  cases.push([doc, html])

  doc = nlp(`it was "(one two)".`)
  html = doc.html({ '.r': doc.match('one two') })
  t.equal(html, `it was <span class="r">"(one two)"</span>.`, here + 'outermost pair')
  cases.push([doc, html])

  doc = nlp(`a ((x)) b`)
  html = doc.html({ '.r': doc.match('x') })
  t.equal(html, `a <span class="r">((x))</span> b`, here + 'repeated opener')
  cases.push([doc, html])

  doc = nlp(`a (x)) b`)
  html = doc.html({ '.r': doc.match('x') })
  t.equal(html, `a <span class="r">(x)</span>) b`, here + 'extra closer stays outside')
  cases.push([doc, html])

  doc = nlp(`"x" y`)
  html = doc.html({ b: doc.match('x'), i: doc.match('x') })
  t.equal(html, `<b><i>"x"</i></b> y`, here + 'same highlight twice')
  cases.push([doc, html])

  doc = nlp(`a «word» b`)
  html = doc.html({ '.r': doc.match('word') })
  t.equal(html, `a <span class="r">«word»</span> b`, here + 'guillemets')
  cases.push([doc, html])

  cases.forEach((arr, i) => {
    t.equal(stripTags(arr[1]), arr[0].text(), here + `keeps text ${i}`)
  })
  t.end()
})

test('html-implicit', function (t) {
  const doc = nlp(`he's cool`)
  const out = doc.html({ '.foo': '#Verb' })
  t.equal(out, `he's cool`, here + 'implict')
  t.end()
})
