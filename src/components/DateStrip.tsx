const MONTHS = [
  'ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН',
  'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК',
];

interface DateStripProps {
  dates: string[];
  dayLabels: Map<string, string>;
  selectedDate: string | null;
  onSelect: (date: string) => void;
}

function formatDay(date: string) {
  const [, month, day] = date.split('-').map(Number);
  return { month: MONTHS[month - 1], day };
}

export function DateStrip({ dates, dayLabels, selectedDate, onSelect }: DateStripProps) {
  return (
    <div className="date-strip">
      {dates.map((date) => {
        const { month, day } = formatDay(date);
        const isActive = date === selectedDate;
        return (
          <div key={date} className="date-strip__item">
            <span className="date-strip__weekday">{dayLabels.get(date)}</span>
            <button
              type="button"
              className={`date-strip__button${isActive ? ' date-strip__button--active' : ''}`}
              onClick={() => onSelect(date)}
            >
              <span className="date-strip__month">{month}</span>
              <span className="date-strip__day">{day}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
