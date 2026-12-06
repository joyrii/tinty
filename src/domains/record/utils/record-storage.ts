import Storage from 'expo-sqlite/kv-store';

import { type GridBorder } from '@/domains/grid/utils/grid-border';
import { type GridLayout } from '@/domains/grid/utils/grid-layout';

export type RecordPhoto = {
  uri: string;
  memo: string;
};

export type GridSettings = {
  layout: GridLayout;
  border: GridBorder;
  dayLine: string;
};

export type DayRecord = {
  photos: RecordPhoto[];
  grid?: GridSettings;
};

const getKey = (dateKey: string) => `record:${dateKey}`;

export const loadRecord = (dateKey: string): DayRecord => {
  const saved = Storage.getItemSync(getKey(dateKey));
  if (!saved) return { photos: [] };
  return JSON.parse(saved) as DayRecord;
};

export const saveRecord = (dateKey: string, value: DayRecord) => {
  Storage.setItemSync(getKey(dateKey), JSON.stringify(value));
};
