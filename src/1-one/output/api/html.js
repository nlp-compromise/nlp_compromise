import eachTerm from '../../tokenize/compute/_lib.js'
const isClass = /^\../
const isId = /^#./

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
const escapeXml = str => str.replace(/[&<>"']/g, c => escapes[c])
const pairs = { '(': ')', '[': ']', '"': '"', '“': '”', '‘': '’', '«': '»' }

const getPostEnd = function (terms) {
  const pre = terms[0].pre || ''
  const post = terms.at(-1).post || ''
  // close as many as were opened - '((x))'
  let end = 0
  Object.keys(pairs).forEach(ch => {
    let n = pre.split(ch).length - 1
    let i = 0
    while (n > 0 && post.indexOf(pairs[ch], i) !== -1) {
      i = post.indexOf(pairs[ch], i) + 1
      n -= 1
    }
    end = Math.max(end, i)
  })
  return end
}

// interpret .class, #id, tagName
const toTag = function (k) {
  let start = ''
  let end = '</span>'
  k = escapeXml(k)
  if (isClass.test(k)) {
    start = `<span class="${k.replace(/^\./, '')}"`
  } else if (isId.test(k)) {
    start = `<span id="${k.replace(/^#/, '')}"`
  } else {
    start = `<${k}`
    end = `</${k}>`
  }
  start += '>'
  return { start, end }
}

const getIndex = function (doc, obj) {
  const starts = {}
  const ends = {}
  Object.keys(obj).forEach(k => {
    let res = obj[k]
    const tag = toTag(k)
    if (typeof res === 'string') {
      res = doc.match(res)
    }
    res.docs.forEach(terms => {
      // don't highlight implicit terms
      if (terms.every(t => t.implicit)) {
        return
      }
      const a = terms[0].id
      starts[a] ||= []
      starts[a].push(tag.start)
      const b = terms.at(-1).id
      ends[b] ||= []
      ends[b].push({ end: tag.end, postEnd: getPostEnd(terms), len: terms.length, n: ends[b].length })
    })
  })
  return { starts, ends }
}

const html = function (obj) {
  // index ids to highlight
  const { starts, ends } = getIndex(this, obj)
  // create the text output
  let out = ''
  eachTerm(this.docs, t => {
    // do a span tag
    if (Object.hasOwn(starts, t.id)) {
      out += starts[t.id].join('')
    }
    out += t.pre || ''
    out += t.text || ''
    if (Object.hasOwn(ends, t.id)) {
      // inner highlights close first - shorter, or opened later
      const tags = ends[t.id].slice().sort((x, y) => x.len - y.len || y.n - x.n)
      if (tags.some(tag => tag.postEnd)) {
        const post = t.post || ''
        let emitted = 0
        tags.forEach(tag => {
          if (tag.postEnd > emitted) {
            out += post.slice(emitted, tag.postEnd)
            emitted = tag.postEnd
          }
          out += tag.end
        })
        out += post.slice(emitted)
        return
      }
      out += tags.map(tag => tag.end).join('')
    }
    out += t.post || ''
  })
  return out
}
export default { html }
