export interface TrialTraining {
  id: string;
  date: string; // ISO date, e.g. "2026-07-11"
  dayLabel: string; // "СБ", "ВС", ...
  time: string; // "15:00"
  durationMin: number;
  coachName: string;
  location: string;
  level?: string;
  maxParticipants: number;
  currentParticipants: number;
  waitlistCount: number;
}

export const trialTrainings: TrialTraining[] = [
  {
    id: 't1',
    date: '2026-07-11',
    dayLabel: 'СБ',
    time: '15:00',
    durationMin: 60,
    coachName: 'Подофедова Таисия',
    location: 'Сколково',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 5,
    waitlistCount: 0,
  },
  {
    id: 't2',
    date: '2026-07-11',
    dayLabel: 'СБ',
    time: '16:00',
    durationMin: 60,
    coachName: 'Какулия Лука',
    location: 'Нагатинская',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 8,
    waitlistCount: 2,
  },
  {
    id: 't3',
    date: '2026-07-12',
    dayLabel: 'ВС',
    time: '13:00',
    durationMin: 60,
    coachName: 'Антон Колядин',
    location: 'Селигерская',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 10,
    currentParticipants: 7,
    waitlistCount: 0,
  },
  {
    id: 't4',
    date: '2026-07-12',
    dayLabel: 'ВС',
    time: '17:00',
    durationMin: 90,
    coachName: 'Самохвалов Сергей',
    location: 'Нагатинская Премиум',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 8,
    waitlistCount: 1,
  },
  {
    id: 't5',
    date: '2026-07-13',
    dayLabel: 'ПН',
    time: '19:00',
    durationMin: 60,
    coachName: 'Никитченко Артем',
    location: 'Терехово',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 3,
    waitlistCount: 0,
  },
  {
    id: 't6',
    date: '2026-07-13',
    dayLabel: 'ПН',
    time: '20:00',
    durationMin: 60,
    coachName: 'Казакова Надежда',
    location: 'Нагатинская',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 6,
    waitlistCount: 0,
  },
  {
    id: 't7',
    date: '2026-07-14',
    dayLabel: 'ВТ',
    time: '18:00',
    durationMin: 60,
    coachName: 'Рембо Олег',
    location: 'Сколково',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 8,
    waitlistCount: 0,
  },
  {
    id: 't8',
    date: '2026-07-14',
    dayLabel: 'ВТ',
    time: '15:00',
    durationMin: 60,
    coachName: 'Твердохлеб Кирилл',
    location: 'Селигерская',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 4,
    waitlistCount: 0,
  },
  {
    id: 't9',
    date: '2026-07-15',
    dayLabel: 'СР',
    time: '16:00',
    durationMin: 60,
    coachName: 'Белокопытов Иван',
    location: 'Терехово',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 8,
    waitlistCount: 3,
  },
  {
    id: 't10',
    date: '2026-07-15',
    dayLabel: 'СР',
    time: '19:00',
    durationMin: 60,
    coachName: 'Николаев Степан',
    location: 'Нагатинская Премиум',
    level: 'D1/D1 · М/Ж',
    maxParticipants: 8,
    currentParticipants: 2,
    waitlistCount: 0,
  },
];

export const stations = Array.from(
  new Set(trialTrainings.map((t) => t.location)),
).sort();

export const dates = Array.from(
  new Set(trialTrainings.map((t) => t.date)),
).sort();
