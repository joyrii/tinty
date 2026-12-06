import { PixelRatio, StyleSheet } from 'react-native';

import { gridImage } from '@/shared/styles/tokens';

export const CAPTURE_WIDTH = gridImage.width / PixelRatio.get();

export const styles = StyleSheet.create({
  capture: {
    position: 'absolute',
    top: 0,
    left: -CAPTURE_WIDTH * 2,
  },
});
