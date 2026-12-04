export type Document = Term[][]

export type Pointer = [n?: number, start?: number, end?: number, startId?: string, endId?: string]

export type outMethods =
  'text' | 'normal' | 'root' | 'machine' | 'reduced' | 'hash' | 'md5' | 'spec' | 'best-tag' |
  'array' | 'terms' | 'freq' | 'frequency' | 'topk' | 'tags' | 'json' | 'offset' | 'offsets' | 'debug'

export type Groups = object

export interface Term {
  text: string
  pre: string
  post: string
  normal: string

  // in /two
  tags?: Set<string>
  index?: [n?: number, start?: number]
  id?: string
  chunk?: string
  dirty?: boolean

  // other things you may find...
  syllables?: string[]
}

// possible values to .json()
export interface JsonProps {
  /**  a perfect copy of the input text */
  text?: boolean
  /** normalized whitespace, case, unicode, punctuation */
  normal?: boolean
  /** lowercase, trimmed, contractions expanded. */
  reduced?: boolean
  /** cleanup whitespace */
  trim?: boolean
  /** character-position where this begins */
  offset?: boolean
  /** frequency of this match in the document */
  count?: boolean
  /**  remove duplicate results*/
  unique?: boolean
  /** starting term # in document */
  index?: boolean
  /** options for each term */
  terms?: {
    text?: boolean
    normal?: boolean
    clean?: boolean
    implicit?: boolean
    tags?: boolean
    whitespace?: boolean
    id?: boolean
    offset?: boolean
    bestTag?: boolean
  }
}

/** character position of a result or term */
export interface JsonOffset {
  index: number
  start: number
  length: number
}

/** structured term returned by .json() */
export interface JsonTerm {
  text: string
  pre: string
  post: string
  normal: string
  tags: string[]
  /** additional term metadata */
  [key: string]: any
}

/** structured match returned by .json() */
export interface JsonResult {
  /** present by default; missing with { text: false } */
  text: string
  /** one entry per term; present by default */
  terms: JsonTerm[]
  /** additional result metadata */
  [key: string]: any
}

// a key-value object of words, terms
export interface Lexicon {
  [key: string]: string
}

export interface Plugin {
  methods?: object
  model?: object
  compute?: object
  hooks?: string[]
  tags?: object
  words?: object
  frozen?: { [key: string]: string }
  lib?: object
  api?: (fn: (view: any) => {}) => void //should be View
  mutate?: (fn: (world: object) => {}) => void
}

export interface matchOptions {
  fuzzy?: number
  caseSensitive?: boolean
  noRegex?: boolean
}

export interface Match {
  match: string
  /** Required word, #Tag, or %Switch% to use instead of automatic hook selection. */
  hook?: string
  tag?: string | string[]
  unTag?: string | string[]
  group?: string | number
  reason?: string
  freeze?: boolean
}

export interface Net {
  hooks: object
  always?: any
  isNet: boolean
}

export type ParsedMatch = object[]

export interface VerboseOptions {
  word?: string
  pattern?: string
}

/** which part of the decision-making nlp.verbose() logs */
export type VerboseMode = 'match' | 'hooks' | 'contractions' | 'tagger' | 'spec'

export interface TypeaheadOptions {
  safe?: boolean
  min?: number
  max?: number
}
