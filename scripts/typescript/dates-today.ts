import nlp from 'compromise'

type DatesPlugin = typeof import('../../plugins/dates/types/index.js').default
declare const datePlugin: DatesPlugin
const extended = nlp.extend(datePlugin)

extended('today').dates({ today: '2016-12-03' })
extended('today').dates({ today: 1480723200000 })
extended('today').dates({ today: new Date('2016-12-03') })
extended('today').dates({ today: [2016, 11, 3] })
extended('today').dates({ today: { year: 2016, month: 11, date: 3 } })

// @ts-expect-error today must be a parsable date
extended('today').dates({ today: /regex/ })
// @ts-expect-error today must contain date fields
extended('today').dates({ today: { foo: 1 } })
