import nlp from 'compromise'
import type { CompiledMatch, Match, Net } from 'compromise/misc'

const rules: Match[] = [
  { match: 'walks', tag: 'Verb', reason: 'walking' },
  { match: '#Person', hook: '#Person' },
]
const net = nlp.buildNet(rules)

const hooks: CompiledMatch[] | undefined = net.hooks.walks
const hookOrder: number | undefined = net.hookOrder?.walks
const always: CompiledMatch[] = net.always
const entries = net.index?.walks

if (entries) {
  const rule: CompiledMatch = entries[0].rule
  const order: number = entries[0].order
  const rank: number = entries[0].rank
  const earlier: string[] = entries[0].earlier
  const needs: string[] | undefined = entries[0].needs
  const single: boolean | undefined = entries[0].single
  void [rule, order, rank, earlier, needs, single]
}

nlp('Kermit walks').sweep(net)
void [hooks, hookOrder, always]

// Common buildNet and sweep patterns from the docs and runtime tests.
const reusable = nlp.buildNet([{ match: 'mary' }, { match: 'john' }])
const reusableMatches: string[] = nlp('mary and john').sweep(reusable).view.out('array')
const matchableNet = nlp('one two').match(nlp.buildNet([{ match: 'one' }]))
const grouped = nlp('red car').sweep(nlp.buildNet([{ match: '[red] car', group: 0 }])).view
const hooked = nlp('Kermit walks').sweep(nlp.buildNet([{ match: '#Person walks', hook: '#Person' }]))
const tagged = nlp('clinic').sweep(nlp.buildNet([{ match: 'clinic', tag: 'Organization' }]))
const untagged = nlp('clinic').sweep(nlp.buildNet([{ match: 'clinic', unTag: ['Noun', 'Singular'] }]))
const frozen = nlp('Leeland Inc').sweep(nlp.buildNet([{ match: '. of leeland', tag: 'Organization', freeze: true }]))
const firstMatch = nlp('one one').sweep(nlp.buildNet([{ match: 'one' }]), { matchOne: true })
void [reusableMatches, matchableNet, grouped, hooked, tagged, untagged, frozen, firstMatch]

// Older compiled nets rebuild hook order and skip the index.
const legacyNet: Net = {
  hooks: reusable.hooks,
  always: reusable.always,
  isNet: true,
}
nlp('mary').sweep(legacyNet)
nlp('mary').match(legacyNet)

const compiledRule = reusable.always[0] || reusable.hooks.mary?.[0]
if (compiledRule) {
  // Older compiled rules omit matcher caches that the runtime recomputes.
  const { minLength, ...olderCompiledRule } = compiledRule
  const olderRuleNet: Net = {
    hooks: { mary: [olderCompiledRule] },
    always: [],
    isNet: true,
  }
  nlp('mary').sweep(olderRuleNet)
  void minLength

  // Older index entries fall back to rule.needs and do not require single.
  const olderIndexNet: Net = {
    ...reusable,
    index: {
      mary: [{ rule: compiledRule, order: 0, rank: 0, earlier: [] }],
    },
  }
  nlp('mary').sweep(olderIndexNet)
}

// @ts-expect-error always is an array of compiled rules
net.always = 'walks'
// @ts-expect-error hook order values are numeric
net.hookOrder = { walks: 'first' }
// @ts-expect-error indexed entries require ordering metadata
net.index = { walks: [{ rule: rules[0] }] }
// @ts-expect-error hook lists require compiled rules, not raw matches
net.hooks.walks = [{ match: 'walks' }]
