import find from './find/index.js'
import parseDates from './parse/index.js'
import toJSON from './toJSON.js'
import arithmetic from './arithmetic/index.js'
import spacetime from 'spacetime'

const quickDate = function (view, str) {
  // keep year-sized numbers on the existing parser
  if (typeof str === 'number' && Number.isFinite(str) && Math.abs(str) >= 10000) {
    let timezone = view.opts && view.opts.timezone
    if (timezone === false) {
      timezone = 'UTC'
    }
    const d = spacetime(str, timezone)
    return d.isValid() ? d : null
  }
  const tmp = view.fromText(str)
  const found = parseDates(tmp, view.opts)[0]
  if (!found || !found.start || !found.start.d) {
    return null
  }
  return found.start.d
}

const api = function (View) {
  class Dates extends View {
    constructor(document, pointer, groups, opts = {}) {
      super(document, pointer, groups)
      this.viewType = 'Dates'
      this.opts = { ...opts }
    }

    get(n) {
      const all = []
      this.forEach(m => {
        parseDates(m, this.opts).forEach(res => {
          const json = toJSON(res)
          // keep repeating-dates, like 'every tuesday', too
          if (json.start || json.repeat) {
            all.push(json)
          }
        })
      })
      if (typeof n === 'number') {
        return all[n]
      }
      return all
    }

    json(opts = {}) {
      return this.map(m => {
        const json = m.toView().json(opts)[0] || {}
        if (opts && opts.dates !== false) {
          const parsed = parseDates(m, this.opts)
          if (parsed.length > 0) {
            json.dates = toJSON(parsed[0])
          }
        }
        return json
      }, [])
    }

    /** replace date terms with a formatted date */
    format(fmt) {
      const found = this
      const res = found.map(m => {
        const obj = parseDates(m, this.opts)[0] || {}
        if (obj.start) {
          const start = obj.start.d
          let str = start.format(fmt)
          if (obj.end) {
            const end = obj.end.d
            if (start.isSame(end, 'day') === false) {
              str += ' to ' + end.format(fmt)
            }
          }
          m.replaceWith(str)
        }
        return m
      })
      return new Dates(this.document, res.pointer, null, this.opts)
    }

    add(amount, unit = 'day') {
      const res = arithmetic(this, amount, unit)
      return new Dates(this.document, res.pointer, null, this.opts)
    }

    subtract(amount, unit = 'day') {
      if (!Number.isFinite(amount)) {
        return this
      }
      const res = arithmetic(this, amount, unit, true)
      return new Dates(this.document, res.pointer, null, this.opts)
    }

    // .filter() returns a plain View - keep our class and opts, so results chain
    filterDates(fn) {
      const res = this.filter(fn)
      return new Dates(this.document, res.pointer, null, this.opts)
    }
    /** drop matches that do not parse to a date - like 'february 222' or 'someday' */
    isValid() {
      return this.filterDates(m => {
        return parseDates(m, this.opts).some(obj => obj.start || obj.repeat)
      })
    }
    /** return only dates occuring before a given date  */
    isBefore(iso) {
      const pivot = quickDate(this, iso)
      return this.filterDates(m => {
        const obj = parseDates(m, this.opts)[0] || {}
        return obj.start && obj.start.d && obj.start.d.isBefore(pivot)
      })
    }
    /** return only dates occuring after a given date  */
    isAfter(iso) {
      const pivot = quickDate(this, iso)
      return this.filterDates(m => {
        const obj = parseDates(m, this.opts)[0] || {}
        return obj.start && obj.start.d && obj.start.d.isAfter(pivot)
      })
    }
    /** return only dates occuring after a given date  */
    isSame(unit, iso) {
      const pivot = quickDate(this, iso)
      return this.filterDates(m => {
        const obj = parseDates(m, this.opts)[0] || {}
        return obj.start && obj.start.d && obj.start.d.isSame(pivot, unit)
      })
    }
  }

  View.prototype.dates = function (opts) {
    const m = find(this)
    return new Dates(this.document, m.pointer, null, opts)
  }
}

export default api
