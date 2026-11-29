import { doesOverlap, getExtent, indexN, uniquePtrs } from './_lib.js'

// a union is a + b, minus duplicates
const getUnion = function (a, b) {
  const both = a.concat(b)
  const byN = indexN(both)
  const groupByPtr = new Map()
  let res = []
  Object.values(byN).forEach(ptrs => {
    if (ptrs.length > 1) {
      // Sort once, then sweep this sentence.
      const sorted = ptrs.slice().sort((x, y) => x[1] - y[1] || y[2] - x[2])
      let group = null
      sorted.forEach(ptr => {
        if (!group || !doesOverlap(group.range, ptr)) {
          group = { range: getExtent([ptr]) }
        } else {
          group.range = getExtent([group.range, ptr])
        }
        groupByPtr.set(ptr, group)
      })
    }
  })
  both.forEach(ptr => {
    const [n] = ptr
    if (byN[n].length === 1) {
      // we're alone on this sentence, so we're good
      res.push(ptr)
      return
    }
    res.push(groupByPtr.get(ptr).range)
  })
  res = uniquePtrs(res)
  return res
}
export default getUnion

// two disjoint
// console.log(getUnion([[1, 3, 4]], [[0, 1, 2]]))
// two disjoint
// console.log(getUnion([[0, 3, 4]], [[0, 1, 2]]))
// overlap-plus
// console.log(getUnion([[0, 1, 4]], [[0, 2, 6]]))
// overlap
// console.log(getUnion([[0, 1, 4]], [[0, 2, 3]]))
// neighbours
// console.log(getUnion([[0, 1, 3]], [[0, 3, 5]]))
