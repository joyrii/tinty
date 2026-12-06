import { StyleSheet } from 'react-native';

import { CAPTURE_WIDTH } from '@/domains/grid/components/grid-capture/grid-capture.styles';
import { color, gridImage, space } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  capture: {
    position: 'absolute',
    top: 0,
    left: -CAPTURE_WIDTH * 2,
    width: CAPTURE_WIDTH,
    height: (CAPTURE_WIDTH * gridImage.height) / gridImage.width,
    justifyContent: 'center',
    paddingHorizontal: space.xl,
    backgroundColor: color.bg.canvas,
  },
});
