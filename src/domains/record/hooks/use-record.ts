import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import {
  deletePhoto,
  keepPhoto,
  type PickedPhoto,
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

  const keepPhotos = async (picked: PickedPhoto[]) => {
    if (picked.length === 0) return;

    const uris = await Promise.all(picked.map(keepPhoto));
    const added = uris.map((uri) => ({ uri, memo: '' }));
    update({ ...record, photos: [...record.photos, ...added] });
  };

  const addFromLibrary = async () => {
    await keepPhotos(await pickPhotos());
  };

  const addFromCamera = async (): Promise<CameraResult> => {
    if (!(await requestCamera())) return 'denied';

    await keepPhotos(await takePhoto());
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

  const reorderPhotos = (uris: string[]) => {
    const photos = uris
      .map((uri) => record.photos.find((photo) => photo.uri === uri))
      .filter((photo) => photo !== undefined);
    update({ ...record, photos });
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
    reorderPhotos,
    updateGrid,
    clear,
  };
};
