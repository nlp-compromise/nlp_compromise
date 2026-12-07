import type { Lexicon, Plugin, TypeaheadOptions, VerboseMode, VerboseOptions, matchOptions, Match, Net, World } from './misc.d.ts'
import type View from './view/three.d.ts'

/** parse a given text */
declare function nlp<PluginTypes = {}>(text: string, lexicon?: Lexicon): View & PluginTypes

// Constructor
declare namespace nlp {
  /** interpret text without tagging */
  export function tokenize(text: string, lexicon?: Lexicon): View
  /** scan through text with minimal analysis */
  export function lazy(text: string, match?: string): View
  /** mix in a compromise-plugin */
  export function plugin<P extends readonly TypedPlugin<object>[]>(plugin: readonly [...P]): ExtendingAll<P, {}>
  export function plugin(plugin: readonly PluginInput[]): any
  export function plugin<P extends TypedPlugin<object>>(plugin: P): Extending<P, {}>
  export function plugin(plugin: Plugin<View, typeof nlp>): any
  /** mix-in a compromise plugin */
  export function extend<P extends readonly TypedPlugin<object>[]>(plugin: readonly [...P]): ExtendingAll<P, {}>
  export function extend(plugin: readonly PluginInput[]): any
  export function extend<P extends TypedPlugin<object>>(plugin: P): Extending<P, {}>
  export function extend(plugin: Plugin<View, typeof nlp>): any
  /** turn a match-string into json */
  export function parseMatch(match: string, opts?: matchOptions): object[]
  /** grab library internals */
  export function world(): World & {
    model: {
      one: object
      two: object
      three: { decimalCurrencies: Record<string, number>; [key: string]: unknown }
    }
  }
  /** grab library metadata */
  export function model(): object
  /** grab exposed library methods */
  export function methods(): object
  /** which compute functions run automatically */
  export function hooks(): string[]
  /**  log our decision-making for debugging: all of it, or one VerboseMode */
  export function verbose<T extends object>(this: T, toLog?: boolean | VerboseMode, options?: VerboseOptions): T
  /**  current semver version of the library */
  export const version: string
  /** connect new tags to tagset graph */
  export function addTags<T extends object>(this: T, tags: object): T
  /** add new words to internal lexicon */
  export function addWords(words: Lexicon, isFrozen?: boolean): void
  /** turn a list of words into a searchable graph */
  export function buildTrie(words: string[]): object
  /** compile a set of match objects to a more optimized form */
  export function buildNet(matches: Match[]): Net
  /** add words to the autoFill dictionary */
  export function typeahead<T extends object>(this: T, words?: string[] | Lexicon, options?: TypeaheadOptions): T
  /** export library for extending with plugins */
  export interface TypedPlugin<Methods extends object> extends Plugin<View, typeof nlp> {
    methods: Methods
    /** type-only: the View methods this plugin adds */
    readonly __viewMethods?: Methods
  }
  export type PluginInput = Plugin<View, typeof nlp> | readonly PluginInput[]
  /** what plugin() returns: typed for a declared TypedPlugin, any otherwise (a later plugin's methods replace same-named ones) */
  export type Extending<P extends TypedPlugin<object>, Methods extends object> = 0 extends (1 & P) ? any
    : '__viewMethods' extends keyof P
      ? Extended<Omit<Methods, keyof P['methods']> & P['methods']>
      : any
  /** fold a tuple of typed plugins from left to right */
  export type ExtendingAll<Ps extends readonly TypedPlugin<object>[], Methods extends object> = number extends Ps['length'] ? any
    : Ps extends readonly [infer P, ...infer Rest]
      ? P extends TypedPlugin<object>
        ? 0 extends (1 & P) ? any
          : '__viewMethods' extends keyof P
            ? Rest extends readonly TypedPlugin<object>[]
              ? ExtendingAll<Rest, Omit<Methods, keyof P['methods']> & P['methods']>
              : any
            : any
        : any
      : Extended<Methods>
  /** compromise extended with typed plugin methods */
  export type Extended<Methods extends object> = Omit<typeof nlp, 'plugin' | 'extend' | 'tokenize' | 'lazy'> & {
    <PluginTypes = {}>(text: string, lexicon?: Lexicon): View & Methods & PluginTypes
    tokenize(text: string, lexicon?: Lexicon): View & Methods
    lazy(text: string, match?: string): View & Methods
    plugin<P extends readonly TypedPlugin<object>[]>(plugin: readonly [...P]): ExtendingAll<P, Methods>
    plugin(plugin: readonly PluginInput[]): any
    plugin<P extends TypedPlugin<object>>(plugin: P): Extending<P, Methods>
    plugin(plugin: Plugin<View, typeof nlp>): any
    extend<P extends readonly TypedPlugin<object>[]>(plugin: readonly [...P]): ExtendingAll<P, Methods>
    extend(plugin: readonly PluginInput[]): any
    extend<P extends TypedPlugin<object>>(plugin: P): Extending<P, Methods>
    extend(plugin: Plugin<View, typeof nlp>): any
  }
}

export default nlp

