import { useMemo, useState } from 'react';
import { dates, stations, trialTrainings } from './data/trialTrainings';
import { DateStrip } from './components/DateStrip';
import { StationFilter } from './components/StationFilter';
import { TrainingList } from './components/TrainingList';
import './App.css';

const dayLabels = new Map(trialTrainings.map((t) => [t.date, t.dayLabel]));

function App() {
  const [selectedDate, setSelectedDate] = useState<string | null>(dates[0] ?? null);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      trialTrainings.filter(
        (t) =>
          (selectedDate === null || t.date === selectedDate) &&
          (selectedStation === null || t.location === selectedStation),
      ),
    [selectedDate, selectedStation],
  );

  return (
    <div className="widget">
      <header className="widget__header">
        <h1>Первые пробные тренировки</h1>
      </header>

      <DateStrip
        dates={dates}
        dayLabels={dayLabels}
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
      />

      <StationFilter
        stations={stations}
        selectedStation={selectedStation}
        onSelect={setSelectedStation}
        onRefresh={() => {
          setSelectedDate(dates[0] ?? null);
          setSelectedStation(null);
        }}
      />

      <TrainingList trainings={filtered} />
    </div>
  );
}

export default App;
