import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import {
  deletePhoto,
  keepPhoto,
  pickPhotos,
} from '@/domains/record/utils/photo-files';
import {
  type DayRecord,
  GridSettings,
  loadRecord,
  saveRecord,
} from '@/domains/record/utils/record-storage';

export const useRecord = (dateKey: string) => {
  const [record, setRecord] = useState(() => loadRecord(dateKey));

  useFocusEffect(
    useCallback(() => {
      setRecord(loadRecord(dateKey));
    }, [dateKey]),
  );

  const update = (next: DayRecord) => {
    saveRecord(dateKey, next);
    setRecord(next);
  };

  const addPhotos = async () => {
    const uris = await pickPhotos();
    if (uris.length === 0) return;

    const added = uris.map((uri) => ({ uri: keepPhoto(uri), memo: '' }));
    update({ ...record, photos: [...record.photos, ...added] });
  };

  const removePhoto = (uri: string) => {
    deletePhoto(uri);
    update({
      ...record,
      photos: record.photos.filter((photo) => photo.uri !== uri),
    });
  };

  const updateMemo = (uri: string, memo: string) => {
    update({
      ...record,
      photos: record.photos.map((photo) =>
        photo.uri === uri ? { ...photo, memo } : photo,
      ),
    });
  };

  const updateGrid = (grid: GridSettings) => {
    update({ ...record, grid });
  };

  const clear = () => {
    record.photos.forEach((photo) => deletePhoto(photo.uri));
    update({ photos: [] });
  };

  return {
    photos: record.photos,
    grid: record.grid,
    addPhotos,
    removePhoto,
    updateMemo,
    updateGrid,
    clear,
  };
};
