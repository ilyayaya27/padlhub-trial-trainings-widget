function parseISODate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatMonthDay(date: string) {
  const d = parseISODate(date);
  return {
    month: new Intl.DateTimeFormat('ru', { month: 'long' }).format(d).slice(0, 3).toUpperCase(),
    day: d.getDate(),
  };
}

export function formatWeekday(date: string) {
  return new Intl.DateTimeFormat('ru', { weekday: 'short' }).format(parseISODate(date)).toUpperCase();
}
