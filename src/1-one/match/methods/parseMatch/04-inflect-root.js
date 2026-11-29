// add all inflections of this verb/noun/adjective
const inflect = function (token, world, kind, fallback) {
  const { all } = world.methods.two.transform[kind] || {}
  if (!all) {
    return fallback
  }
  return all(token.root, world.model)
}

// explicitly-set POS - '{sweet/adjective}'
const byPos = { Verb: 'verb', Noun: 'noun', Adjective: 'adjective' }

// '{walk/pres}' inflects as a verb
const getKind = function (pos, tagSet) {
  const found = Object.keys(byPos).find(tag => tag === pos || tagSet[pos]?.parents.includes(tag))
  return byPos[found]
}

// turn '{walk}' into 'walking', 'walked', etc
const inflectRoot = function (regs, world) {
  // do we have compromise/two?
  regs = regs.map(token => {
    // roots inside '({walk}|foo)'
    if (token.choices) {
      token.choices = token.choices.map(block => inflectRoot(block, world))
    }
    // a reg to convert '{foo}'
    if (token.root) {
      // check if compromise/two is loaded
      if (world.methods.two && world.methods.two.transform) {
        let choices = []
        const kind = token.pos && getKind(token.pos, world.model.one.tagSet)
        if (kind) {
          choices = inflect(token, world, kind, kind === 'verb' ? [] : [token.root])
        } else {
          // do verb/noun/adj by default
          choices = [
            ...inflect(token, world, 'verb', []),
            ...inflect(token, world, 'noun', [token.root]),
            ...inflect(token, world, 'adjective', [token.root]),
          ]
        }
        choices = choices.filter(str => str)
        if (choices.length > 0) {
          token.operator = 'or'
          token.fastOr = new Set(choices)
        }
      } else {
        // if no compromise/two, drop down into 'machine' lookup
        token.machine = token.root
        delete token.id
        delete token.root
      }
    }
    return token
  })

  return regs
}
export default inflectRoot
