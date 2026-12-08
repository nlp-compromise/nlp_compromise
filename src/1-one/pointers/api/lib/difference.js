import { indexN } from './_lib.js'

const normalize = function (ptrs) {
  const sorted = ptrs.map(ptr => ptr.slice(0, 3)).sort((a, b) => a[1] - b[1])
  const res = []
  sorted.forEach(ptr => {
    const prev = res.at(-1)
    if (!prev || ptr[1] >= prev[2]) {
      res.push(ptr)
      return
    }
    if (ptr[2] > prev[2]) {
      prev[2] = ptr[2]
    }
  })
  return res
}

const subtract = function (refs, not) {
  const res = []
  const byN = indexN(not)
  refs.forEach(ref => {
    let matches = byN[ref[0]] || []
    matches = matches.filter(p => ref[1] <= p[1] && p[2] <= ref[2])
    if (matches.length === 0) {
      res.push(ref)
      return
    }
    if (matches.length > 1) {
      matches = normalize(matches)
    }
    const n = ref[0]
    let start = ref[1]
    matches.forEach(match => {
      if (match[1] > start) {
        res.push([n, start, match[1]])
      }
      start = match[2]
    })
    if (ref[2] > start) {
      res.push([n, start, ref[2]])
    }
  })
  return res
}
export default subtract

// console.log(subtract([[0, 0, 2]], [[0, 0, 1]]))
// console.log(subtract([[0, 0, 2]], [[0, 1, 2]]))
