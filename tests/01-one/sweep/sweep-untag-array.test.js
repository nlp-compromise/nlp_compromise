import test from 'tape'
import nlp from '../lib.js'
const here = '[one/sweep/sweep-untag-array] '

test(here + 'sweep supports unTag arrays', t => {
  const model = nlp.world().model.one
  const { tagSet, tagAliases } = model
  t.teardown(() => {
    model.tagSet = tagSet
    model.tagAliases = tagAliases
  })
  nlp.addTags({
    SweepRemoveOne: {},
    SweepRemoveTwo: { aliases: ['SweepRemoveShort'] },
    SweepKeep: {},
    SweepAdded: {},
  })

  const array = nlp.tokenize('clinic').tag(['SweepRemoveOne', 'SweepRemoveTwo', 'SweepKeep'])
  array.sweep(nlp.buildNet([{ match: 'clinic', unTag: ['SweepRemoveOne', 'SweepRemoveTwo'] }]))
  t.notOk(array.has('#SweepRemoveOne'), 'removes first tag')
  t.notOk(array.has('#SweepRemoveTwo'), 'removes second tag')
  t.ok(array.has('#SweepKeep'), 'keeps other tags')

  const formats = ['#SweepRemoveOne', 'SweepRemoveShort']
  formats.forEach(input => {
    const tag = input === '#SweepRemoveOne' ? 'SweepRemoveOne' : 'SweepRemoveTwo'
    const single = nlp.tokenize('clinic').tag(tag)
    single.sweep(nlp.buildNet([{ match: 'clinic', unTag: input }]))
    t.notOk(single.has('#' + tag), input + ' string works')
    const listed = nlp.tokenize('clinic').tag(tag)
    listed.sweep(nlp.buildNet([{ match: 'clinic', unTag: [input] }]))
    t.notOk(listed.has('#' + tag), input + ' array works')
  })

  const both = nlp.tokenize('clinic').tag(['SweepRemoveOne', 'SweepRemoveTwo'])
  both.sweep(nlp.buildNet([{
    match: 'clinic',
    tag: 'SweepAdded',
    unTag: ['SweepRemoveOne', 'SweepRemoveTwo'],
  }]))
  t.notOk(both.has('(#SweepRemoveOne|#SweepRemoveTwo)'), 'removes both tags')
  t.ok(both.has('#SweepAdded'), 'also applies tag')
  t.end()
})
