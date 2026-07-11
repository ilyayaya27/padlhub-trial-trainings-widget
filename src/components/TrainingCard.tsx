import type { TrialTraining } from '../data/trialTrainings';

const MONTHS = [
  'ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН',
  'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК',
];

function formatEndTime(time: string, durationMin: number) {
  const [h, m] = time.split(':').map(Number);
  const end = new Date(0, 0, 0, h, m + durationMin);
  return `${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`;
}

interface TrainingCardProps {
  training: TrialTraining;
}

export function TrainingCard({ training }: TrainingCardProps) {
  const [, month, day] = training.date.split('-').map(Number);
  const endTime = formatEndTime(training.time, training.durationMin);
  const spotsLeft = training.maxParticipants - training.currentParticipants;

  return (
    <article className="training-card">
      <div className="training-card__header">
        <div>
          <div className="training-card__coach">{training.coachName}</div>
          <div className="training-card__location">{training.location}</div>
        </div>
        <div className="training-card__more">...</div>
      </div>

      <div className="training-card__badges">
        <span className="training-card__type-badge">Первая пробная тренировка</span>
        <span className="training-card__date-badge">
          <span>{day}</span>
          <span>{MONTHS[month - 1]}</span>
        </span>
      </div>

      <h3 className="training-card__title">🎾 Первая пробная тренировка</h3>

      <div className="training-card__meta">
        <span>
          {training.dayLabel}, {training.time}-{endTime}
        </span>
        <span>{training.location}</span>
        {training.level && <span>{training.level}</span>}
      </div>

      <div className="training-card__participants">
        <span>
          {training.currentParticipants}/{training.maxParticipants} участников
        </span>
        <span>
          {spotsLeft > 0 ? `осталось: ${spotsLeft} мест` : 'осталось: 0 мест'}
        </span>
      </div>

      <div className="training-card__waitlist">
        <span>Лист ожидания: {training.waitlistCount}</span>
        <button type="button">Открыть</button>
      </div>
    </article>
  );
}
