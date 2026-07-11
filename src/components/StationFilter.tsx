interface StationFilterProps {
  stations: string[];
  selectedStation: string | null;
  onSelect: (station: string | null) => void;
  onRefresh: () => void;
}

export function StationFilter({
  stations,
  selectedStation,
  onSelect,
  onRefresh,
}: StationFilterProps) {
  return (
    <div className="station-filter">
      <label className="station-filter__field">
        <span>Станция</span>
        <select
          value={selectedStation ?? ''}
          onChange={(e) => onSelect(e.target.value || null)}
        >
          <option value="">Все станции</option>
          {stations.map((station) => (
            <option key={station} value={station}>
              {station}
            </option>
          ))}
        </select>
      </label>
      <button type="button" className="station-filter__refresh" onClick={onRefresh}>
        Обновить
      </button>
    </div>
  );
}
