// CommonJS consumers get the same typed plugin arrays.
import nlp = require('compromise')
import type { World } from 'compromise/misc'

declare const first: nlp.TypedPlugin<{ firstCustom(): string }>
declare const second: nlp.TypedPlugin<{ secondCustom(): number }>
type Inputs = nlp.PluginInput
type Folded = nlp.ExtendingAll<readonly [typeof first, typeof second], {}>
const inputs: Inputs = [first, second]
const folded: Folded = nlp.extend(inputs)
const extended = nlp.extend([first, second])
folded('hello').secondCustom()
const firstResult: string = extended('hello').firstCustom()
const secondResult: number = extended('hello').secondCustom()
const world: World = nlp.world()
world.model

// @ts-expect-error undeclared plugin methods are not available
extended('hello').third()
