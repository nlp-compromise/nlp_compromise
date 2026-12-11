import type {
  Document,
  Pointer,
  Groups,
  JsonProps,
  JsonResult,
  JsonOffset,
  outMethods,
  matchOptions,
  Term,
  Net,
  ParsedMatch,
  TextFormat,
  TextOptions,
} from '../misc.d.ts'

export type Matchable = string | View | Net | ParsedMatch

export interface AgreeOptions {
  /** move capitals and punctuation, so the sentence still reads properly. default true */
  agree?: boolean
}

export interface ReplaceWithProps {
  /** keep the sentence's capital, and the punctuation around the old words. default true */
  agree?: boolean
  /** preserve the case of the original, ignoring the case of the replacement */
  case?: boolean
  /** preserve whether the original was a possessive */
  possessives?: boolean
  /** preserve all of the tags of the original, regardless of the tags of the replacement */
  tags?: boolean
}

/** create replacement content for each individual match */
export type ReplaceCallback = {
  callback(match: View, index: number): string | View | void
}['callback']

/** compare two matches for sort(), like an Array.prototype.sort() comparator */
export type SortCallback = {
  callback(a: View, b: View): number
}['callback']

export type NormalizePreset = 'light' | 'medium' | 'heavy'

/** normalize steps to run; a listed key runs even when its value is false */
export interface NormalizeOptions {
  /** remove letter casing */
  case?: boolean
  /** convert unicode characters to ascii */
  unicode?: boolean
  /** standardize spaces and line breaks */
  whitespace?: boolean
  /** remove non-sentence punctuation */
  punctuation?: boolean
  /** expand contractions */
  contractions?: boolean
  /** remove emoji */
  emoji?: boolean
  /** remove honorifics */
  honorifics?: boolean
  /** remove adverbs */
  adverbs?: boolean
  /** convert nouns to singular form */
  nouns?: boolean
  /** convert verbs to infinitive form */
  verbs?: boolean
  /** convert written numbers to numeric form */
  numbers?: boolean
  /** remove leading bullet characters */
  debullet?: boolean
  /** remove periods from acronyms */
  acronyms?: boolean
  /** remove parentheses */
  parentheses?: boolean
  /** remove possessive suffixes */
  possessives?: boolean
  /** remove quotation marks */
  quotations?: boolean
}

type Falsy = '' | 0 | 0n | false | null | undefined
/** what .map() returns when there are no matches: a truthy emptyResult, or an empty view */
type MapEmpty<E> = Exclude<E, Falsy> | ([Extract<Falsy, E>] extends [never] ? never : View)
/** a .map() array item: the callback's value, or an empty view where it returned nothing */
type MapItem<T> = Exclude<T, undefined> | (undefined extends T ? View : never)

declare class View {
  // Utils
  /** is this document empty? */
  found: boolean
  /** get a list of term objects for this view */
  docs: Document
  /** get the full parsed text */
  document: Document
  /** the indexes for the current view */
  pointer: Pointer[] | null
  /** explicit indexes for the current view */
  fullPointer: Pointer[]
  /** access internal library methods */
  methods: object
  /** access internal library data */
  model: object
  /** which compute methods run by default */
  hooks: string[]
  /** helper for detecting a compromise object */
  isView: boolean
  /** count the # of characters of each match */
  length: number

  /** create a new view, from this document */
  update: (pointer: Pointer | null) => View
  /** turn a Verb or Noun view into a normal one */
  toView: (pointer: Pointer | null) => View
  /** create a new document */
  fromText: (text: string) => View
  /** .docs [alias] */
  termList: () => Term[]

  /** run a named operation on the document */
  compute: (method: string | string[] | ((view: this, options?: any) => void), options?: any) => this
  /** deep-copy the document, so that no references remain */
  clone: (shallow?: boolean) => View

  // Loops
  /** run a function on each phrase, as an individual document */
  forEach: (fn: (m: View, i: number) => void) => View
  /** run each phrase through a function, and create a new document */
  map<E = undefined>(fn: (m: View, i: number) => View | void, ...rest: [] | [emptyResult: E]): View | MapEmpty<E>
  /** return callback strings or objects as an array (a phrase that returns nothing becomes an empty view); pass [] as emptyResult to always get an array */
  map<T extends string | object | null | undefined, E = undefined>(fn: (m: View, i: number) => T, ...rest: [] | [emptyResult: E]): MapItem<T>[] | MapEmpty<E>
  /** return only the phrases that return true */
  filter: (fn: (m: View, i: number) => boolean) => View
  /** return a document with only the first phrase that matches, or an empty view when nothing matches */
  find: (fn: (m: View, i: number) => boolean) => View
  /** return true or false if there is one matching phrase */
  some: (fn: (m: View, i: number) => boolean) => boolean
  /** sample a subset of the results */
  random: (n?: number) => View

  // Accessors
  /** split-up results by each individual term */
  terms: (n?: number) => View
  /** grab a specific named capture group */
  groups: (name?: string) => View | Groups
  /** use only the nth result */
  eq: (n: number) => View
  /** use only the first result(s) */
  first: (n?: number) => View
  /** use only the last result(s) */
  last: (n?: number) => View
  /** get the first word in each match */
  firstTerms: () => View
  /** get the end word in each match */
  lastTerms: () => View
  /** grab a subset of the results */
  slice: (start: number, end?: number) => View
  /** return the whole original document ('zoom out') */
  all: () => View
  /** return the full original sentence for each match */
  fullSentences: () => View
  /** return an empty view */
  none: () => View
  /** are these two views of the same document? */
  isDoc: (view?: View) => boolean
  /** count the # of terms in each match */
  wordCount: () => number

  // Match
  /** return matching patterns in this doc */
  match: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** return only the first match */
  matchOne: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** Return a boolean if this match exists */
  has: (match: Matchable, group?: string | number, options?: matchOptions) => boolean
  /** return each current phrase, only if it contains this match */
  if: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** Filter-out any current phrases that have this match */
  ifNo: (match: Matchable, group?: string | number, options?: matchOptions) => View

  /** return the terms before each match */
  before: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** return the terms after each match */
  after: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** alias of .before() */
  lookBehind: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** alias of .before() */
  lookBefore: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** alias of .after() */
  lookAhead: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** alias of .after() */
  lookAfter: (match: Matchable, group?: string | number, options?: matchOptions) => View

  /** add any immediately-preceding matches to the view*/
  growLeft: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** add any immediately-following matches to the view*/
  growRight: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** expand the view with any left-or-right matches*/
  grow: (match: Matchable, group?: string | number, options?: matchOptions) => View
  /** apply a sequence of match objects to the document */
  sweep: (match: Net, opts?: object) => { view: View; found: object[] }

  /** .split() [alias] */
  splitOn: (match?: Matchable, group?: string | number) => View
  /** separate everything after the match as a new phrase */
  splitBefore: (match?: Matchable, group?: string | number) => View
  /** separate everything before the word, as a new phrase */
  splitAfter: (match?: Matchable, group?: string | number) => View
  /** splitAfter() alias */
  split: (match?: Matchable, group?: string | number) => View
  // merge any neighbouring terms in the match
  join: () => View
  // merge any neighbouring terms that match conditions
  joinIf: (leftMatch?: Matchable, rightMatch?: Matchable) => View

  // Case
  /** turn every letter of every term to lower-cse */
  toLowerCase: () => this
  /** turn every letter of every term to upper case */
  toUpperCase: () => this
  /** upper-case the first letter of each term */
  toTitleCase: () => this
  /** remove whitespace and title-case each term */
  toCamelCase: () => this

  // Insert
  /** add these new things to the end */
  concat: (input: string | View) => View
  /** add these words before each match */
  insertBefore: (input: string | View, opts?: AgreeOptions) => View
  /** insertBefore() alias */
  prepend: (input: string | View, opts?: AgreeOptions) => View
  /** add these words after each match */
  insertAfter: (text: string | View, opts?: AgreeOptions) => View
  /** insertAfter() alias */
  append: (text: string | View, opts?: AgreeOptions) => View
  /** insertAfter() alias */
  insert: (text: string | View, opts?: AgreeOptions) => View
  /** fully remove these terms from the document */
  remove: (match?: Matchable | AgreeOptions, opts?: AgreeOptions) => View
  /** alias for .remove() */
  delete: (match?: Matchable | AgreeOptions, opts?: AgreeOptions) => View
  /** search and replace match with new content */
  replace: (from: string | View, to?: string | View | ReplaceCallback, keep?: ReplaceWithProps | boolean) => View
  /** substitute-in new content */
  replaceWith: (to: string | View | ReplaceCallback, keep?: ReplaceWithProps | boolean) => View

  /** remove any duplicate matches */
  unique: () => View
  /**reverse the order of the matches, but not the words */
  reverse: () => View
  /**re-arrange the order of the matches (in place) */
  sort: (method?: string | SortCallback) => View
  /**cleanup various aspects of the words*/
  normalize: (options?: NormalizePreset | NormalizeOptions) => View

  // Whitespace
  /** return the text before the first match */
  pre(): string
  /** add this punctuation or whitespace before each match */
  pre(str: string, concat?: boolean): this
  pre(str?: string, concat?: boolean): string | this
  /** return the text after the last match */
  post(): string
  /** add this punctuation or whitespace after each match */
  post(str: string, concat?: boolean): this
  post(str?: string, concat?: boolean): string | this
  /** remove start and end whitespace */
  trim: () => this
  /** connect words with hyphen, and remove whitespace */
  hyphenate: () => this
  /** remove hyphens between words, and set whitespace */
  dehyphenate: () => this
  /** alias for .dehyphenate() */
  deHyphenate: () => this
  /** add quotation marks around selections */
  toQuotations: (start?: string, end?: string) => this
  /** alias for toQuotations() */
  toQuotation: (start?: string, end?: string) => this
  /** add parentheses around selections */
  toParentheses: (start?: string, end?: string) => this

  // Output
  /** return the document as text */
  text: {
    (options?: TextFormat | (string & {})): string
    (options: TextOptions): string
    (options?: string | TextOptions): string
  }
  /** pull out desired metadata from the document (pass a row type, or assign to one, to describe option or plugin keys; it is not checked) */
  json: {
    <T extends object = JsonResult>(options?: JsonProps | string): T[]
    // keeps ReturnType<View['json']> as JsonResult[]
    (options?: JsonProps | string): JsonResult[]
  }
  /** pretty-print using tags, chunks, highlight, freeze, or frozen; unknown formats print tags */
  debug: (format?: 'tags' | 'chunks' | 'highlight' | 'freeze' | 'frozen' | (string & {})) => this
  /** return the document in a named or custom format */
  out(format: 'array' | 'terms'): string[]
  out(format: 'freq' | 'frequency' | 'topk'): { normal: string, count: number }[]
  out(format: 'tags'): Record<string, string[]>[]
  out(format: 'json'): JsonResult[]
  out(format: 'offset' | 'offsets'): (JsonResult & { offset: JsonOffset })[]
  out(format: 'debug'): this
  out(format: object): string
  out(format?: 'text' | 'normal' | 'root' | 'machine' | 'reduced' | 'hash' | 'md5' | 'spec' | 'best-tag'): string
  /** a format only known at run time keeps the old `any` */
  out<T extends string>(format: string extends T ? T : never): any
  out(format?: outMethods): any
  /** produce an html string */
  html: (toHighlight: object) => string
  /** produce an html string */
  wrap: (matches: object) => string

  // ### Pointers
  /** return all matches without duplicates */
  union: (match: Matchable) => View
  /** .union() alias */
  and: (match: Matchable) => View
  /** return only duplicate matches */
  intersection: (match: Matchable) => View
  /** return all results except for this; the options argument is ignored */
  not: (match: Matchable, options?: unknown) => View
  /** .not() alias; the options argument is ignored */
  difference: (match: Matchable, options?: unknown) => View
  /** get everything that is not a match; the argument is ignored */
  complement: (match?: Matchable) => View
  /** remove overlaps in matches; the argument is ignored */
  settle: (match?: Matchable) => View

  // Tag
  /** Give all terms the given tag */
  tag: (tag: string, reason?: string) => this
  /** Only apply tag to terms if it is consistent with current tags */
  tagSafe: (tag: string, reason?: string) => this
  /** Remove this term from the given terms */
  unTag: (tag: string, reason?: string) => this
  /** return only the terms that can be this tag */
  canBe: (tag: string) => View

  // Cache
  /** freeze the current state of the document, for speed-purposes */
  cache: (options?: object) => this
  /** un-freezes the current state of the document, so it may be transformed */
  uncache: (options?: object) => this

  /** prevent current tags from being removed */
  freeze: () => this
  /** allow current tags to be changed [default] */
  unfreeze: () => this

  /** quick find for an array of string matches */
  lookup: (trie: object | string[], opts?: object) => View
  /** assume any type-ahead prefixes */
  autoFill: () => View
}

export default View
