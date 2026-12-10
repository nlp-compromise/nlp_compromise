import nlp = require('compromise')
import type { TextFormat, TextOptions } from 'compromise/misc'

const format: TextFormat = 'clean'
const options: TextOptions = { keepPunct: false }

nlp('Kermit walks.').text(format)
nlp('Kermit walks.').text(options)
