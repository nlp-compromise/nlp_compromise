import nlp = require('compromise')

type DatesPlugin = typeof import('../../plugins/dates/types/index.cjs')
type DateOptions = import('../../plugins/dates/types/index.cjs').DateOptions
declare const datesPlugin: DatesPlugin

const doc = nlp.extend(datesPlugin)('today')
const options: DateOptions = { today: [2016, 11, 3] }
doc.dates(options)
doc.dates({ today: { year: 2016, month: 11, date: 3 } })
doc.dates({ today: new Date('2016-12-03') })

// @ts-expect-error today must be a parsable date
doc.dates({ today: /regex/ })
