import Storage from 'expo-sqlite/kv-store';

export type RecordPhoto = {
  uri: string;
  memo: string;
};

export type DayRecord = {
  photos: RecordPhoto[];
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
