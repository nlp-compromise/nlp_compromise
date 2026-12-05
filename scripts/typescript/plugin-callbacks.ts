import nlp from 'compromise'
import nlpOne from 'compromise/one'
import nlpThree from 'compromise/three'
import nlpTwo from 'compromise/two'
import type { Document, Plugin, Term } from 'compromise/misc'
import type ViewOne from 'compromise/view/one'
import type ViewThree from 'compromise/view/three'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

nlp.plugin({
  mutate: world => {
    world.model.one.lexicon.kermit = 'Frog'
    world.hooks.push('x')
  },
})

nlp.plugin({
  api: View => {
    type DefaultApiView = Expect<Equal<InstanceType<typeof View>, ViewThree>>
    View.prototype.shout = function () {
      return 'hi'
    }
    class Kermits extends View {
      go() {
        return this.nouns()
      }
    }
    const k = new Kermits()
    k.text()
    k.go()
    const apiViewMatchesDefault: DefaultApiView = true
    apiViewMatchesDefault
  },
})

nlpOne.plugin({
  api: View => {
    type OneApiView = Expect<Equal<InstanceType<typeof View>, ViewOne>>
    const view = new View()
    view.text()
    const apiViewMatchesOne: OneApiView = true
    apiViewMatchesOne
  },
})

type ApiViewInstance = Expect<Equal<InstanceType<Parameters<NonNullable<Plugin['api']>>[0]>, ViewOne>>

nlp.plugin({
  mutate: (world, n) => {
    world.compute.plugin = () => true
    n.addWords({ kermit: 'Frog' })
    n('x').nouns()
  },
})

nlp.plugin({
  irregulars: { get: { pastTense: 'gotten' } },
  onReplace: ({ oldTerms, newTerms, document }) => {
    const old: Term[] = oldTerms
    const replacement: Term[] = newTerms
    const doc: Document = document
    old.concat(replacement)
    doc.flat()
  },
})

declare const sharedPlugin: Plugin
nlpOne.plugin(sharedPlugin)
nlpTwo.plugin(sharedPlugin)
nlpThree.plugin(sharedPlugin)
nlp.plugin(sharedPlugin)
nlpOne.extend(sharedPlugin)
nlpTwo.extend(sharedPlugin)
nlpThree.extend(sharedPlugin)
nlp.extend(sharedPlugin)

nlp.plugin({ api: () => {} })

nlp.plugin({
  // @ts-expect-error World has no unknown top-level internals
  mutate: world => world.notThere.x,
})

// a plugin typed for one build is accepted by the others
declare const threePlugin: nlp.TypedPlugin<{ kermit(): string }>
nlpOne.plugin(threePlugin)
nlpTwo.extend(threePlugin)
declare const twoPlugin: nlpTwo.TypedPlugin<{ kermit(): string }>
nlpOne.plugin(twoPlugin)
nlp.plugin(twoPlugin)

// `this` in a method added to the prototype is the build's View
nlp.plugin({
  api: View => {
    View.prototype.loud = function () {
      const text: string = this.text()
      // @ts-expect-error text() returns a string, so `this` is not any
      const count: number = this.text()
      return text.toUpperCase() + count
    }
  },
})

nlp.plugin({
  // @ts-expect-error extend() reads only pastTense, presentTense, gerund, comparative and superlative
  irregulars: { get: { past: 'got' } },
})
