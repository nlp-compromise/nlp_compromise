import nlp from 'compromise'

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

type SpeechPlugin = typeof import('../../plugins/speech/types/index.js').default
type SyllablesOptions = import('../../plugins/speech/types/index.js').SyllablesOptions
declare const speechPlugin: SpeechPlugin

const doc = nlp.extend(speechPlugin)('BACK to Winnipeg!')
const syllables = doc.syllables()
const normalized = doc.syllables({ normalize: true })
const sounds = doc.soundsLike()
const options: SyllablesOptions = { normalize: false }
doc.syllables(options)

type SyllablesResult = Expect<Equal<typeof syllables, string[][]>>
type NormalizedResult = Expect<Equal<typeof normalized, string[][]>>
type SoundsResult = Expect<Equal<typeof sounds, string[][]>>

// @ts-expect-error unknown syllable options are rejected
doc.syllables({ normalise: true })
