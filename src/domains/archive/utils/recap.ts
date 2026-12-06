import { loadRecord } from '@/domains/record/utils/record-storage';
import { loadTodayColor } from '@/domains/today-color/utils/today-color-storage';

export type RecapColor = {
  dateKey: string;
  day: number;
  hex: string;
};

export type Tone =
  'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'neutral';

const NEUTRAL_CHROMA = 0.12;

const toneRanges: [number, Tone][] = [
  [15, 'red'],
  [45, 'orange'],
  [70, 'yellow'],
  [165, 'green'],
  [255, 'blue'],
  [345, 'purple'],
  [360, 'red'],
];

export const loadRecordedColor = (dateKey: string) => {
  if (loadRecord(dateKey).photos.length === 0) return undefined;

  const todayColor = loadTodayColor(dateKey);
  if (!todayColor?.confirmed) return undefined;
  return todayColor.hex;
};

const getHue = (
  r: number,
  g: number,
  b: number,
  max: number,
  chroma: number,
) => {
  if (max === r) return (((g - b) / chroma) * 60 + 360) % 360;
  if (max === g) return ((b - r) / chroma) * 60 + 120;
  return ((r - g) / chroma) * 60 + 240;
};

export const getTone = (hex: string): Tone => {
  const value = parseInt(hex.slice(1), 16);
  const r = ((value >> 16) & 255) / 255;
  const g = ((value >> 8) & 255) / 255;
  const b = (value & 255) / 255;
  const max = Math.max(r, g, b);
  const chroma = max - Math.min(r, g, b);

  if (chroma < NEUTRAL_CHROMA) return 'neutral';

  const hue = getHue(r, g, b, max, chroma);
  return toneRanges.find(([end]) => hue < end)?.[1] ?? 'red';
};

export const getMainTone = (colors: RecapColor[]) => {
  const counts = new Map<Tone, number>();
  colors.forEach(({ hex }) => {
    const tone = getTone(hex);
    counts.set(tone, (counts.get(tone) ?? 0) + 1);
  });

  let main: Tone = 'neutral';
  let mainCount = 0;
  counts.forEach((count, tone) => {
    if (count <= mainCount) return;
    main = tone;
    mainCount = count;
  });
  return main;
};

export const getMainHex = (colors: RecapColor[]) => {
  const tone = getMainTone(colors);
  return colors.find(({ hex }) => getTone(hex) === tone)?.hex;
};

const getDayCount = (monthKey: string) => {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month, 0).getDate();
};

export const loadMonthColors = (monthKey: string) =>
  Array.from(
    { length: getDayCount(monthKey) },
    (_, index) => index + 1,
  ).flatMap((day): RecapColor[] => {
    const dateKey = `${monthKey}-${String(day).padStart(2, '0')}`;
    const hex = loadRecordedColor(dateKey);
    return hex ? [{ dateKey, day, hex }] : [];
  });
