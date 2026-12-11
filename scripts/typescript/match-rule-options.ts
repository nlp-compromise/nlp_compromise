import nlp from 'compromise'
import type { CompiledMatch, Match } from 'compromise/misc'

const rules: Match[] = [
  { match: 'the #Noun', ifNo: 'sleeps' },
  { match: 'the #Noun', ifNo: ['#PastTense', '%Noun|Verb%'] },
  { match: 'the #Noun', notIf: 'cat' },
  { match: 'dog', tag: 'Verb', safe: true },
]
const found: string[] = nlp('the dog runs. the cat sleeps').sweep(nlp.buildNet(rules)).view.out('array')

const compiled = nlp.buildNet([{ match: 'the #Noun', ifNo: '#Verb', notIf: 'cat' }]).hooks.the?.[0]
if (compiled) {
  const ifNo: string[] | undefined = compiled.ifNo
  const notIf: object[] | undefined = compiled.notIf
  void [ifNo, notIf]
}

// buildNet() parses notIf with parseMatch(), so it must be a match string
// @ts-expect-error
const parsedNotIf: Match = { match: 'the #Noun', notIf: nlp.parseMatch('cat') }
// @ts-expect-error
const numericIfNo: Match = { match: 'the #Noun', ifNo: 1 }
// @ts-expect-error
const stringSafe: Match = { match: 'dog', tag: 'Verb', safe: 'yes' }

const rule: CompiledMatch | undefined = compiled
void [found, rule, parsedNotIf, numericIfNo, stringSafe]
