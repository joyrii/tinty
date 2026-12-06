import { type DayState } from '@/domains/archive/components/day/day.styles';

const DAYS_IN_WEEK = 7;

export const getMonthWeeks = (month: Date) => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const blankCount = new Date(year, monthIndex, 1).getDay();
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();

  const cells: (Date | undefined)[] = [
    ...Array.from({ length: blankCount }, () => undefined),
    ...Array.from(
      { length: dayCount },
      (_, index) => new Date(year, monthIndex, index + 1),
    ),
  ];
  while (cells.length % DAYS_IN_WEEK) cells.push(undefined);

  return Array.from({ length: cells.length / DAYS_IN_WEEK }, (_, week) =>
    cells.slice(week * DAYS_IN_WEEK, (week + 1) * DAYS_IN_WEEK),
  );
};

export const getDayState = (
  dateKey: string,
  todayKey: string,
  recorded: boolean,
): DayState => {
  if (dateKey === todayKey) return recorded ? 'today' : 'todayEmpty';
  if (dateKey > todayKey) return 'future';
  if (recorded) return 'recorded';
  return 'empty';
};

export const toMonthKey = (dateKey: string) => dateKey.slice(0, 7);
