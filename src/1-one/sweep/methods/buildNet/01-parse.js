import resolveAliases from './aliases.js'
import { canCheck, getBoundary } from './_lib.js'
import { isFixed } from '../../../match/methods/match/_fixed.js'
import { getMinLength } from '../../../match/methods/match/_lib.js'

// extract the clear needs for an individual match token
const getTokenNeeds = function (reg) {
  // negatives can't be cached, and a ~fuzzy~ word may be spelled differently
  if (reg.optional === true || reg.negative === true || reg.fuzzy === true) {
    return null
  }
  if (reg.tag) {
    return '#' + reg.tag
  }
  if (reg.word) {
    return reg.word
  }
  if (reg.switch) {
    return `%${reg.switch}%`
  }
  return null
}

// Only allow hooks that every successful match must contain. In particular,
// a word inside an optional or negative AND block is not a required hook.
const hasRequiredHook = function (regs, hook) {
  return regs.some(reg => {
    if (reg.optional || reg.negative) {
      return false
    }
    if (getTokenNeeds(reg) === hook) {
      return true
    }
    return reg.operator === 'and' && reg.choices &&
      reg.choices.some(side => hasRequiredHook(side, hook))
  })
}

const getNeeds = function (regs) {
  const needs = []
  regs.forEach(reg => {
    needs.push(getTokenNeeds(reg))
    // support AND (foo && tag) - but an optional or negative block requires nothing
    if (reg.operator === 'and' && reg.choices && !reg.optional && !reg.negative) {
      reg.choices.forEach(oneSide => {
        oneSide.forEach(r => {
          needs.push(getTokenNeeds(r))
        })
      })
    }
  })
  return needs.filter(str => str)
}

// the words or tags that show one side of an OR may be present
const getSideWants = function (side) {
  return side.flatMap(reg => {
    // a nested '{root}'
    if (reg.fastOr && !reg.optional && !reg.negative) {
      return Array.from(reg.fastOr)
    }
    return getTokenNeeds(reg) || []
  })
}

const getWants = function (regs) {
  const wants = []
  let count = 0
  regs.forEach(reg => {
    if (reg.operator === 'or' && !reg.optional && !reg.negative && !reg.fuzzy) {
      // add fast-or terms
      let found = Array.from(reg.fastOr || [])
      // add slow-or
      if (reg.choices) {
        const sides = reg.choices.map(getSideWants)
        // a side like '(.|foo)' or '(@isTitleCase|foo)' can match without a hint
        if (sides.some(side => side.length === 0)) {
          return
        }
        found = found.concat(sides.flat())
      }
      wants.push(...found)
      count += 1
    }
  })
  return { wants, count }
}

const parse = function (matches, world) {
  const parseMatch = world.methods.one.parseMatch
  matches.forEach(obj => {
    resolveAliases(obj, world.model.one.tagAliases)
    obj.regs = parseMatch(obj.match, {}, world)
    obj.fixed = isFixed(obj.regs)
    obj.checkFirst = canCheck(obj.regs[0])
    obj.startTerm = getBoundary(obj.regs[0], 'start')
    obj.endTerm = getBoundary(obj.regs[obj.regs.length - 1], 'end')
    if (obj.notIf) {
      obj.notIf = parseMatch(obj.notIf, {}, world)
    }
    // cache any requirements up-front 
    obj.needs = getNeeds(obj.regs)
    if (obj.hook !== undefined) {
      if (typeof obj.hook !== 'string' || !obj.needs.includes(obj.hook) || !hasRequiredHook(obj.regs, obj.hook)) {
        throw new Error(`Invalid hook "${obj.hook}" for match "${obj.match}": use a required word, #Tag, or %Switch%.`)
      }
    }
    const { wants, count } = getWants(obj.regs)
    obj.wants = wants
    obj.minWant = count
    // get rid of tiny sentences
    obj.minWords = obj.regs.filter(o => !o.optional).length
    // The matcher excludes negative tokens from its own minimum. Cache that
    // separately rather than changing the sweep's existing length filter.
    obj.minLength = getMinLength(obj.regs)
  })
  return matches
}

export default parse
