import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';
import Storage from 'expo-sqlite/kv-store';
import { strToU8, type Zippable, zipSync } from 'fflate';

import { listPhotoFiles } from '@/domains/record/utils/photo-files';
import { toDateKey } from '@/shared/utils/date';

export type BackupResult = 'done' | 'empty';

const loadAllData = () =>
  Object.fromEntries(
    Storage.getAllKeysSync().map((key) => [key, Storage.getItemSync(key)]),
  );

const makeZip = () => {
  const entries: Zippable = {
    'data.json': strToU8(JSON.stringify(loadAllData(), null, 2)),
  };

  listPhotoFiles().forEach((photo) => {
    entries[`photos/${photo.name}`] = [photo.bytesSync(), { level: 0 }];
  });

  return zipSync(entries);
};

export const shareBackup = async (): Promise<BackupResult> => {
  if (listPhotoFiles().length === 0) return 'empty';

  const file = new File(Paths.cache, `tinty-${toDateKey(new Date())}.zip`);
  if (file.exists) file.delete();
  file.create();
  file.write(makeZip());

  await shareAsync(file.uri, { mimeType: 'application/zip' });
  return 'done';
};
