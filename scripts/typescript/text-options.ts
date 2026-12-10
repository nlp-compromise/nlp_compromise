import nlp from 'compromise'
import type { TextFormat, TextOptions } from 'compromise/misc'

const doc = nlp('Kermit walks to work.')

const formats: TextFormat[] = ['text', 'normal', 'machine', 'root', 'implicit', 'clean', 'reduced']
formats.forEach(format => doc.text(format))

const options: TextOptions = {
  form: 'normal',
  whitespace: 'some',
  punctuation: 'some',
  keepSpace: true,
  keepPunct: false,
  keepEndPunct: true,
  lowerCase: true,
  cleanWhitespace: true,
}
doc.text(options)
doc.text({ form: 'custom' })

declare const dynamicFormat: string
doc.text(dynamicFormat)
declare const either: string | TextOptions
doc.text(either)
const widened = { punctuation: 'some', keepPunct: false }
doc.text(widened)

// @ts-expect-error option name is misspelled
doc.text({ keepPunctuation: true })
// @ts-expect-error keepPunct must be boolean
doc.text({ keepPunct: 'yes' })
