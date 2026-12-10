import nlp = require('compromise')
import type { NormalizeOptions, NormalizePreset } from 'compromise/view/one'

const preset: NormalizePreset = 'light'
const options: NormalizeOptions = { punctuation: true }

nlp('Hello!').normalize(preset)
nlp('Hello!').normalize(options)
