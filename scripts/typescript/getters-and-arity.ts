import nlp from 'compromise'
import type View from 'compromise/view/one'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

const doc = nlp('cats')
const nouns = doc.nouns()

const preText = doc.pre()
type PreText = Expect<Equal<typeof preText, string>>

const postText = doc.post()
type PostText = Expect<Equal<typeof postText, string>>

const nounsPre = nouns.pre(' ')
type NounsPre = Expect<Equal<typeof nounsPre, typeof nouns>>
nounsPre.toPlural()

const nounsPost = nouns.post('!', true)
type NounsPost = Expect<Equal<typeof nounsPost, typeof nouns>>
nounsPost.toPlural()

declare const view: View
const viewPre = view.pre(' ')
type ViewPre = Expect<Equal<typeof viewPre, View>>

const viewPost = view.post('!', true)
type ViewPost = Expect<Equal<typeof viewPost, View>>

declare const maybeWhitespace: string | undefined
const maybePre = view.pre(maybeWhitespace)
type MaybePre = Expect<Equal<typeof maybePre, string | View>>

const maybePost = view.post(maybeWhitespace, true)
type MaybePost = Expect<Equal<typeof maybePost, string | View>>

const debuggedDoc = doc.debug('chunks')
type DebuggedDoc = Expect<Equal<typeof debuggedDoc, typeof doc>>

const debuggedNouns = nouns.debug('tags')
type DebuggedNouns = Expect<Equal<typeof debuggedNouns, typeof nouns>>

doc.debug('highlight')

const settled = nouns.settle()
type Settled = Expect<Equal<typeof settled, View>>

const complemented = doc.complement()
type Complemented = Expect<Equal<typeof complemented, View>>
