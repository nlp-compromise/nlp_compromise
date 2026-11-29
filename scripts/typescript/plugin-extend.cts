// CommonJS consumers get the same typed extension.
import nlp = require('compromise')

declare const plugin: nlp.TypedPlugin<{ shout(): string }>
const extended: nlp.Extended<{ shout(): string }> = nlp.extend(plugin)
const loud: string = extended('hello').shout()
// @ts-expect-error undeclared plugin methods are not available
extended('hello').whisper()
