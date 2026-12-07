// spoken times of day, and the clock-time we assume for them
const knownTimes = {
  daybreak: '7:00am', //ergh
  breakfast: '8:00am',
  'breakfast time': '8:00am',
  'lunch time': '12:00pm',
  'dinner time': '6:00pm',
  'early morning': '7:00am',
  'late night': '11:00pm',
  morning: '9:00am',
  noon: '12:00pm',
  midday: '12:00pm',
  afternoon: '2:00pm',
  lunchtime: '12:00pm',
  evening: '6:00pm',
  dinnertime: '6:00pm',
  night: '8:00pm',
  eod: '10:00pm',
  midnight: '12:00am',
  am: '9:00am', //tomorow am
  pm: '5:00pm',
  'early day': '8:00am',
  'late at night': '11:00pm'
}

// 'q1 next year', 'christmas last year' - the year a trailing relative year points at
const relativeYear = function (doc, context) {
  const m = doc.match('[<rel>(this|next|last|current)] year$')
  if (!m.found) {
    return null
  }
  const rel = m.groups('rel').text('reduced')
  const year = context.today.year()
  if (rel === 'next') {
    return year + 1
  }
  if (rel === 'last') {
    return year - 1
  }
  return year
}

export { knownTimes, relativeYear }
