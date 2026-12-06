export const toDateKey = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

export const formatFullDate = (date: Date) => {
  return date.toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });
};

export const getWeekdayIndex = (date: Date) => (date.getDay() + 6) % 7;

export const formatMonthDay = (date: Date) =>
  date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });

export const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(date.getDate() + days);
  return next;
};

export const getMonthStart = (date: Date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1);

export const formatYearMonth = (date: Date) =>
  date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' });

export const fromDateKey = (dateKey: string) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
};
