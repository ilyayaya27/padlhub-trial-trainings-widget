import type { TrialTraining } from '../data/trialTrainings';
import { TrainingCard } from './TrainingCard';

interface TrainingListProps {
  trainings: TrialTraining[];
}

export function TrainingList({ trainings }: TrainingListProps) {
  if (trainings.length === 0) {
    return <p className="training-list__empty">На выбранную дату и станцию тренировок нет.</p>;
  }

  return (
    <div className="training-list">
      {trainings.map((training) => (
        <TrainingCard key={training.id} training={training} />
      ))}
    </div>
  );
}
