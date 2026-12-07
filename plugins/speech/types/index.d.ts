import nlp from 'compromise'

/** Options for syllable splitting. */
export interface SyllablesOptions {
  normalize?: boolean
}

export interface SpeechMethods {
  /** Estimate spoken syllables. */
  syllables(options?: SyllablesOptions): string[][]
  /** Estimate pronunciation. */
  soundsLike(): string[][]
}

/** extended compromise lib **/
declare const nlpSpeech: nlp.TypedPlugin<SpeechMethods> & { version: string }

export default nlpSpeech
