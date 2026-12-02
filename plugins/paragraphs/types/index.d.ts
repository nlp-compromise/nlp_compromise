import nlp from 'compromise'
type View = ReturnType<typeof nlp>

interface ParagraphView extends View {
  /** one array of match results per paragraph (left untyped, so a paragraph view is still a View) */
  json: (...args: Parameters<View['json']>) => any
}

export interface ParagraphMethods {
  /**  */
  paragraphs(): ParagraphView
}

/** extended compromise lib **/
declare const nlpParagraphs: nlp.TypedPlugin<ParagraphMethods> & { version: string }

export default nlpParagraphs
