import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { shareAsync } from 'expo-sharing';
import { type ComponentRef, useRef } from 'react';
import { type View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { gridImage } from '@/shared/styles/tokens';

const JPEG_QUALITY = 0.95;

export type SaveResult = 'saved' | 'denied' | 'failed';

export const useGridExport = () => {
  const captureTarget = useRef<ComponentRef<typeof View>>(null);

  const capture = () =>
    captureRef(captureTarget, {
      format: 'jpg',
      quality: JPEG_QUALITY,
      width: gridImage.width,
      height: gridImage.height,
      result: 'tmpfile',
    });

  const save = async (): Promise<SaveResult> => {
    try {
      const { granted } = await requestPermissionsAsync(true, ['photo']);
      if (!granted) return 'denied';

      await Asset.create(await capture());
      return 'saved';
    } catch {
      return 'failed';
    }
  };

  const share = async () => {
    await shareAsync(await capture(), { mimeType: 'image/jpeg' });
  };

  return { captureTarget, save, share };
};
