import nlp from 'compromise'
type View = ReturnType<typeof nlp>

export type Payload<V = any, M = View> = { match: M, val: V }

export interface PayloadMethods {
  /** return any data on our given matches */
  getPayloads<T>(this: T): Payload<any, T>[]
  /** add data about our current matches, from a function called once per match (null or undefined stores nothing) */
  addPayload<T>(this: T, fn: (match: T) => unknown): T
  /** add data about our current matches */
  addPayload<T, V>(this: T, val: [V] extends [(...args: any[]) => any] ? never : V): T
  /** remove all payloads in match */
  clearPayloads<T>(this: T): T
}

/** extended compromise lib **/
declare const nlpPayload: nlp.TypedPlugin<PayloadMethods> & { version: string }

export default nlpPayload
