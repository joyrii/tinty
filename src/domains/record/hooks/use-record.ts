import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import {
  deletePhoto,
  keepPhoto,
  pickPhotos,
  requestCamera,
  takePhoto,
} from '@/domains/record/utils/photo-files';
import {
  type DayRecord,
  GridSettings,
  loadRecord,
  saveRecord,
} from '@/domains/record/utils/record-storage';

export type CameraResult = 'done' | 'denied';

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

  const keepPhotos = (uris: string[]) => {
    if (uris.length === 0) return;

    const added = uris.map((uri) => ({ uri: keepPhoto(uri), memo: '' }));
    update({ ...record, photos: [...record.photos, ...added] });
  };

  const addFromLibrary = async () => {
    keepPhotos(await pickPhotos());
  };

  const addFromCamera = async (): Promise<CameraResult> => {
    if (!(await requestCamera())) return 'denied';

    keepPhotos(await takePhoto());
    return 'done';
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
    addFromLibrary,
    addFromCamera,
    removePhoto,
    updateMemo,
    updateGrid,
    clear,
  };
};
