import nlp from 'compromise'
import type { NormalizeOptions, NormalizePreset } from 'compromise/view/one'

const doc = nlp('Dr. Björk bought two automobiles.')

doc.normalize()
doc.normalize('light')
doc.normalize('medium')
doc.normalize('heavy')

const preset: NormalizePreset = 'medium'
const options: NormalizeOptions = {
  case: true,
  unicode: true,
  whitespace: true,
  punctuation: true,
  contractions: true,
  emoji: true,
  honorifics: true,
  adverbs: true,
  nouns: true,
  verbs: true,
  numbers: true,
  debullet: true,
  acronyms: true,
  parentheses: true,
  possessives: true,
  quotations: true,
}

doc.normalize(preset)
doc.normalize(options)

// @ts-expect-error preset is misspelled
doc.normalize('medum')
// @ts-expect-error option is misspelled
doc.normalize({ punctation: true })
// @ts-expect-error option values must be boolean
doc.normalize({ verbs: 'yes' })
