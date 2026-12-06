import { Asset } from 'expo-asset';

import { recommendLayout } from '@/domains/grid/utils/grid-layout';
import {
  MOCK_PHOTO_SIZE,
  mockDayLines,
  mockMemos,
  mockPhotos,
} from '@/domains/mock/utils/mock-photos';
import { keepPhoto } from '@/domains/record/utils/photo-files';
import { loadRecord, saveRecord } from '@/domains/record/utils/record-storage';
import { saveTodayColor } from '@/domains/today-color/utils/today-color-storage';
import { addDays, toDateKey } from '@/shared/utils/date';

const MOCK_DAYS = 60;
const RECORD_RATE = 0.7;
const MEMO_RATE = 0.4;
const MAX_PHOTOS = 6;

const randomIndex = (length: number) => Math.floor(Math.random() * length);
const pick = <T>(items: T[]) => items[randomIndex(items.length)];

const copyMockPhoto = async (index: number) => {
  const [asset] = await Asset.loadAsync(mockPhotos[index].source);
  return keepPhoto({ uri: asset.localUri ?? asset.uri, ...MOCK_PHOTO_SIZE });
};

const seedDay = async (dateKey: string) => {
  const main = randomIndex(mockPhotos.length);
  const count = 1 + randomIndex(MAX_PHOTOS);
  const photos = [];

  for (let offset = 0; offset < count; offset += 1) {
    const uri = await copyMockPhoto((main + offset) % mockPhotos.length);
    const memo = Math.random() < MEMO_RATE ? pick(mockMemos) : '';
    photos.push({ uri, memo });
  }

  saveTodayColor(dateKey, {
    hex: mockPhotos[main].hex,
    rerolled: false,
    confirmed: true,
  });
  saveRecord(dateKey, {
    photos,
    grid: {
      layout: recommendLayout(count),
      border: 'daily',
      dayLine: pick(mockDayLines),
    },
  });
};

export const seedMockData = async () => {
  const today = new Date();
  const dateKeys = Array.from({ length: MOCK_DAYS }, (_, index) =>
    toDateKey(addDays(today, -(index + 1))),
  ).filter(
    (dateKey) =>
      loadRecord(dateKey).photos.length === 0 && Math.random() < RECORD_RATE,
  );

  for (const dateKey of dateKeys) {
    await seedDay(dateKey);
  }

  return dateKeys.length;
};
