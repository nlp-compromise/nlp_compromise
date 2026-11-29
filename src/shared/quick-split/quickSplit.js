// roughly split each sentence into its clauses - at a comma, a colon or a semicolon
// (this is the preTagger's quickSplit, without its english words - for the i18n libraries)
const hasComma = /[,:;、，：；]/
const isNumber = /^[0-9]+$/

// is the comma before this term the end of a clause?
const isSplit = function (terms, i) {
  const term = terms[i]
  const before = terms[i - 1]
  // a place or a date goes on, over its comma - 'toronto, canada', 'tuesday, march 2nd'
  if (term.tags.has('Place') || term.tags.has('Date') || before.tags.has('Date')) {
    return false
  }
  // so does a list of adjectives - 'pretty, nice, and fun'
  if (term.tags.has('Adjective') || before.tags.has('Adjective')) {
    return false
  }
  // .. and a list of small numbers - '1, 2, 3'
  const len = term.normal.length
  if ((len === 1 || len === 2 || len === 4) && isNumber.test(term.normal)) {
    return false
  }
  return true
}

// turn a list of sentences into a list of clauses
const quickSplit = function (document) {
  const clauses = []
  document.forEach(terms => {
    let start = 0
    for (let i = 0; i < terms.length - 1; i += 1) {
      if (hasComma.test(terms[i].post) && isSplit(terms, i + 1)) {
        clauses.push(terms.slice(start, i + 1))
        start = i + 1
      }
    }
    if (start < terms.length) {
      clauses.push(terms.slice(start))
    }
  })
  return clauses
}

export default quickSplit
