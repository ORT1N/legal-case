const calendar = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Almaty',
  calendar: 'gregory',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

export function dailyCaseIndex(date, count) {
  if (count === 0) return -1;
  const fields = Object.fromEntries(calendar.formatToParts(date).map(({type, value}) => [type, Number(value)]));
  const day = Date.UTC(fields.year, fields.month - 1, fields.day) / 86400000;
  return ((day % count) + count) % count;
}
