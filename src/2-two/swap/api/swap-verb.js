const matchVerb = function (m, lemma) {
  const conjugate = m.methods.two.transform.verb.conjugate
  const all = conjugate(lemma, m.model)
  if (m.has('#Ger')) {
    return all.Gerund
  }
  if (m.has('#Past')) {
    return all.PastTense
  }
  if (m.has('#Pres')) {
    return all.PresentTense
  }
  return lemma
}

const swapVerb = function (vb, lemma) {
  const ptrs = []
  vb.forEach(m => {
    let str = lemma
    if (!m.has('#Inf')) {
      str = matchVerb(m, lemma)
    }
    const out = m.replaceWith(str)
    ptrs.push(...out.fullPointer)
  })
  vb.ptrs = ptrs
  return vb
}
export default swapVerb