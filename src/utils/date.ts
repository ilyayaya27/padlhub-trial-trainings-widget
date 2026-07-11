export const MONTHS = [
  'ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН',
  'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК',
];

export function formatMonthDay(date: string) {
  const [, month, day] = date.split('-').map(Number);
  return { month: MONTHS[month - 1], day };
}
